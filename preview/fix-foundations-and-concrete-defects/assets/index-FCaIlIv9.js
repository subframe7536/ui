import{c as e,o as t,s as n,t as r}from"./mdx-components-BbH3qtJV.js";import{$ as i,D as a,F as o,G as s,I as c,J as l,M as u,Nt as d,Q as f,U as p,X as m,Zt as h,c as g,d as _,dt as v,et as y,g as b,h as x,it as S,j as C,lt as w,m as T,pt as ee,q as E,rt as D,ut as O,w as k,z as A}from"./base-C12oLAEZ.js";import{i as te,n as j,r as ne,t as re}from"./esm-0WUJvpSt.js";import{t as ie}from"./createTypes-CSe1Q0b4.js";import{Cr as M,F as N,I as P,Ir as F,Sn as ae,dr as I,fr as L,gr as oe,hr as se,ir as ce,ut as le,z as ue}from"./DocsLayout-D_V3thOv.js";import{t as R}from"./typeahead-3YA6elQo.js";var[z,B]=F(`Tree.Item`),[de,V]=F(`Tree.Root`),fe=`--tree-group-height`,pe=`--tree-group-width`;function H(e){let t=V(),n=B(),r=()=>e.hiddenUntilFound??t.hiddenUntilFound(),i=()=>e.keepMounted??t.keepMounted(),o=ue({open:()=>n.item.open,defaultOpen:()=>!1,disabled:()=>n.item.disabled,onOpenChange:e=>{e?n.item.expand():n.item.collapse()}}),s=N({context:o,id:()=>e.id,hiddenUntilFound:r,keepMounted:i,heightVar:fe,resetDimensionsOnIdle:!0}),c=()=>!t.virtualized()&&n.item.hasChildren&&s.shouldRender(),l={get open(){return o.open()},get disabled(){return o.disabled()},get transitionStatus(){return o.transitionStatus()}},u=O(e,`keepMounted`,`hiddenUntilFound`,`ref`,`children`),d=()=>{let t=e.children;return typeof t==`function`?m(p,{get each(){return n.item.children},children:e=>t(e)}):t};return a(()=>a(()=>!!c())()?m(M,w({defaultTag:`div`,state:l,role:`group`,get hidden(){return a(()=>!!s.isHidden())()?!r()||`until-found`:void 0}},u,{get baseStyle(){return P(fe,pe,s.dimensions())},get"data-open"(){return o.open()?``:void 0},get"data-closed"(){return o.open()?void 0:``},get"data-disabled"(){return o.disabled()?``:void 0},get"data-starting-style"(){return o.transitionStatus()===`starting`||s.persistStartingStyle()?``:void 0},get"data-ending-style"(){return o.transitionStatus()===`ending`?``:void 0},ref:[e.ref,e=>s.setPanelEl(e)],get children(){return d()}})):void 0)}function U(e){let t=B(),n=i(()=>Array.from({length:Math.max(0,t.item.level-1)},(e,t)=>t)),r=O(e,`children`);return m(p,{get each(){return n()},children:n=>m(M,w({defaultTag:`span`,state:{get level(){return t.item.level},depth:n,get open(){return t.item.open},get selected(){return t.item.selected},get disabled(){return t.item.disabled},get leaf(){return t.item.leaf}},"aria-hidden":`true`},r,{"data-tree-indent-guide":``,"data-depth":n,get"data-level"(){return t.item.level},get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-selected"(){return t.item.selected?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get children(){return e.children}}))})}function me(e){let t=V(),n=B(),r=()=>e.nativeButton!==!1,i=()=>n.item.checkedState===`checked`,o=()=>n.item.checkedState===`indeterminate`,s=()=>n.item.checkedState===`unchecked`,c={get checkedState(){return n.item.checkedState},get checked(){return i()},get indeterminate(){return o()},get disabled(){return n.item.disabled}},l=e=>{e.preventDefault(),t.state.setChecked(n.item.value,!i(),e)},u=O(e,`nativeButton`,`onClick`,`children`);return a(()=>a(()=>!!t.state.options.checkable())()?m(M,w({defaultTag:`button`,state:c,get type(){return r()?`button`:void 0}},u,{"aria-hidden":`true`,tabindex:-1,get disabled(){return a(()=>!!r())()&&n.item.disabled||void 0},"data-tree-checkbox":``,get"data-checked"(){return i()?``:void 0},get"data-unchecked"(){return s()?``:void 0},get"data-indeterminate"(){return o()?``:void 0},get"data-disabled"(){return n.item.disabled?``:void 0},get onClick(){return L(e.onClick,l)},get children(){return e.children}})):void 0)}function W(e){let t=B(),n={get open(){return t.item.open},get leaf(){return t.item.leaf},get loading(){return t.item.loading},get disabled(){return t.item.disabled}},r=O(e,`children`);return m(M,w({defaultTag:`span`,state:n},r,{"aria-hidden":`true`,get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-leaf"(){return t.item.leaf?``:void 0},get"data-loading"(){return t.item.loading?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get children(){return e.children}}))}function G(e){let t=B(),n={get selected(){return t.item.selected},get disabled(){return t.item.disabled},get open(){return t.item.open}},r=O(e,`children`);return m(M,w({defaultTag:`span`,state:n},r,{get children(){return m(E,{get when(){return e.children!==void 0},get fallback(){return t.item.label},get children(){return e.children}})}}))}function K(e){let t=B(),n={get level(){return t.item.level},get open(){return t.item.open},get selected(){return t.item.selected},get checkedState(){return t.item.checkedState},get disabled(){return t.item.disabled},get leaf(){return t.item.leaf},get loading(){return t.item.loading},get focused(){return t.item.focused}},r=O(e,`children`);return m(M,w({defaultTag:`div`,state:n},r,{get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-selected"(){return t.item.selected?``:void 0},get"data-checked"(){return t.item.checkedState===`checked`?``:void 0},get"data-indeterminate"(){return t.item.checkedState===`indeterminate`?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get"data-leaf"(){return t.item.leaf?``:void 0},get"data-loading"(){return t.item.loading?``:void 0},get"data-focused"(){return t.item.focused?``:void 0},get children(){return e.children}}))}function q(e){let t=B(),n={get open(){return t.item.open},get leaf(){return t.item.leaf},get loading(){return t.item.loading},get disabled(){return t.item.disabled}},r=e=>{e.preventDefault(),t.item.toggle()},i=O(e,`onClick`,`children`);return m(M,w({defaultTag:`span`,state:n},i,{"aria-hidden":`true`,"data-tree-trigger":``,get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-leaf"(){return t.item.leaf?``:void 0},get"data-loading"(){return t.item.loading?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get onClick(){return L(e.onClick,r)},get children(){return e.children}}))}var he=function(e){return e.level=`--tree-level`,e}({}),ge=`[data-tree-action]`,_e=`a, button, input, select, textarea, label, [role="checkbox"], [data-tree-trigger], [data-tree-checkbox], ${ge}`,J=`button, input[type="checkbox"], input[type="radio"], [role="checkbox"], [role="radio"], [data-tree-trigger], [data-tree-checkbox]`;function ve(e){let t=e.currentTarget,n=e.target instanceof Element?e.target:null;if(!(t instanceof Element)||!n||n.closest(`[role="treeitem"]`)!==t)return!1;let r=n.closest(`[role="group"]`);return!r||!t.contains(r)}function Y(e,t){let n=e.currentTarget,r=e.target instanceof Element?e.target.closest(t):null;return n instanceof Element&&!!r&&r!==n&&n.contains(r)}function X(e){let t=V(),[n,r]=D();f(()=>[n(),e.item.value],([e,n])=>{if(e)return t.state.navigation.registerElement(n,e)});let i={get level(){return e.item.level},get open(){return e.item.open},get selected(){return e.item.selected},get checkedState(){return e.item.checkedState},get disabled(){return e.item.disabled},get leaf(){return e.item.leaf},get loading(){return e.item.loading},get focused(){return e.item.focused}},o=n=>{ve(n)&&!Y(n,_e)&&!e.item.disabled&&t.state.handleClick(n,e.item.value)},s=n=>{t.state.navigation.onKeyDown(n,e.item.value)},c=n=>{ve(n)&&!e.item.disabled&&t.state.setFocusedKey(e.item.value)},l=t=>{!ve(t)||e.item.disabled||Y(t,ge)||(Y(t,J)||!Y(t,_e)&&(t.detail>1||t.shiftKey))&&(t.preventDefault(),t.currentTarget instanceof HTMLElement&&t.currentTarget.focus())},u=O(e,`item`,`ref`,`onClick`,`onKeyDown`,`onFocusIn`,`onMouseDown`,`children`);return m(z,{value:{get item(){return e.item}},get children(){return m(M,w({defaultTag:`div`,state:i,role:`treeitem`,get"aria-label"(){return e.item.label}},u,{get baseStyle(){return{[he.level]:String(e.item.level-1)}},get tabindex(){return a(()=>!!e.item.disabled)()?void 0:t.state.navigation.isTabStop(e.item.value)?0:-1},get"aria-level"(){return e.item.level},get"aria-posinset"(){return e.item.posInSet},get"aria-setsize"(){return e.item.setSize},get"aria-expanded"(){return a(()=>!!e.item.hasChildren)()?e.item.open?`true`:`false`:void 0},get"aria-selected"(){return a(()=>t.state.selectionMode()===`none`)()?void 0:e.item.selected?`true`:`false`},get"aria-checked"(){return a(()=>!!t.state.options.checkable())()?a(()=>e.item.checkedState===`indeterminate`)()?`mixed`:e.item.checkedState===`checked`?`true`:`false`:void 0},get"aria-disabled"(){return e.item.disabled?`true`:void 0},get"aria-busy"(){return e.item.loading?`true`:void 0},get"data-open"(){return e.item.open?``:void 0},get"data-closed"(){return e.item.hasChildren&&!e.item.open?``:void 0},get"data-selected"(){return e.item.selected?``:void 0},get"data-checked"(){return e.item.checkedState===`checked`?``:void 0},get"data-indeterminate"(){return e.item.checkedState===`indeterminate`?``:void 0},get"data-disabled"(){return e.item.disabled?``:void 0},get"data-leaf"(){return e.item.leaf?``:void 0},get"data-loading"(){return e.item.loading?``:void 0},get"data-focused"(){return e.item.focused?``:void 0},ref:[e.ref,r],get onClick(){return L(e.onClick,o)},get onKeyDown(){return L(e.onKeyDown,s)},get onFocusIn(){return L(e.onFocusIn,c)},get onMouseDown(){return L(e.onMouseDown,l)},get children(){return e.children}}))}})}function ye(e){return typeof e==`object`&&!!e}function be(e,t){if(typeof e==`string`)return e;if(ye(e)){if(typeof e.id==`string`||typeof e.id==`number`)return String(e.id);if(typeof e.value==`string`||typeof e.value==`number`)return String(e.value)}return t}function Z(e,t){if(typeof e==`string`)return e;if(ye(e)){if(typeof e.label==`string`)return e.label;if(typeof e.name==`string`)return e.name}return t}function xe(e){if(ye(e)&&Array.isArray(e.children))return e.children}function Se(e){return ye(e)&&e.disabled===!0}function Ce(e,t,n){let r=new Map,i=!!t.loadChildren,a=!!t.disabled;function o(e,s,c,l){let u=[],d=e.length;return e.forEach((e,f)=>{let p=l?`${l}.${f}`:String(f),m=t.itemToStringValue?t.itemToStringValue(e):be(e,p);if(r.has(m))return;let h=n[m],g=(t.getItemChildren?t.getItemChildren(e):xe(e))??(h?.raw===e?h.children:void 0),_=g===void 0&&i&&!t.isItemLeaf?.(e),v=a||(t.isItemDisabled?!!t.isItemDisabled(e):Se(e)),y=t.itemToStringLabel?t.itemToStringLabel(e)??m:Z(e,m),b={key:m,raw:e,parentKey:s,childrenKeys:[],posInSet:f+1,setSize:d,level:c,hasChildren:g?g.length>0:_,needsLoad:_,disabled:v,label:y};r.set(m,b),u.push(m),g?.length&&(b.childrenKeys=o(g,m,c+1,p))}),u}return{nodes:r,rootKeys:o(e,void 0,1,``)}}function we(e,t){let n=[];function r(i){for(let a of i){n.push(a);let i=e.nodes.get(a);i&&i.childrenKeys.length>0&&t(a)&&r(i.childrenKeys)}}return r(e.rootKeys),n}function Te(e,t){let n=[],r=e.nodes.get(t)?.parentKey;for(;r!==void 0;)n.push(r),r=e.nodes.get(r)?.parentKey;return n}function Ee(e,t){let n=[];function r(t){for(let i of t){n.push(i);let t=e.nodes.get(i);t&&r(t.childrenKeys)}}return r(e.nodes.get(t)?.childrenKeys??[]),n}function De(e,t){let n=e.nodes.get(t)?.parentKey;return n===void 0?e.rootKeys:e.nodes.get(n)?.childrenKeys??[]}function Oe(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function ke(e,t,n){let r=new Map;if(!n){for(let n of e.nodes.keys())r.set(n,t.has(n)?`checked`:`unchecked`);return r}function i(n,a){let o=e.nodes.get(n);if(!o)return;let s=!o.disabled&&a||t.has(n);if(r.set(n,s?`checked`:`unchecked`),o.childrenKeys.length===0)return;let c=0,l=0,u=0;for(let t of o.childrenKeys){if(i(t,s),e.nodes.get(t)?.disabled)continue;u+=1;let n=r.get(t);n===`checked`?c+=1:n===`unchecked`&&(l+=1)}u>0&&r.set(n,c===u?`checked`:l===u?`unchecked`:`indeterminate`)}for(let t of e.rootKeys)i(t,!1);return r}function Ae(e){let t=[];for(let[n,r]of e)r===`checked`&&t.push(n);return t}var je=1e3;function Me(e){let t=le(),n=new Map,r,a,o,s=t=>!!e.registry().nodes.get(t)?.disabled,c=i(()=>new Set(e.flattenedKeys())),l=i(()=>e.flattenedKeys().filter(e=>!s(e))),u=i(()=>{let t=e.getFocusedKey();for(;t!==void 0&&(!c().has(t)||s(t));)t=e.registry().nodes.get(t)?.parentKey;if(t!==void 0)return t;let n=l(),r=new Set(e.selectedKeys());return n.find(e=>r.has(e))??n[0]}),[f,p]=D(!1),m=i(()=>{if(e.getFocusedKey()===void 0)return;let t=u();if(t!==void 0)return f()||!r?t:void 0}),h,g=y(e=>{let t=u();h!==void 0&&h!==t&&delete e[h],t!==void 0&&(e[t]=!0),h=t},{}),_=e=>g[e]===!0,v,b=y(e=>{let t=m();v!==void 0&&v!==t&&delete e[v],t!==void 0&&(e[t]=!0),v=t},{}),x=e=>b[e]===!0;function S(){return!!r&&r.contains(r.ownerDocument.activeElement)}function C(t,r){let i=d(e.registry).nodes.get(t);if(!i||i.disabled)return;if(e.setFocusedKey(t),e.onItemFocused){let n=d(e.flattenedKeys).indexOf(t),i=r?.reason??I.imperativeAction;e.onItemFocused(e.getItem(t),oe(i,r?.event,{index:n}))}if(r?.dom===!1)return;let a=n.get(t);a?.isConnected?(o=void 0,a.focus(),p(S())):(o={key:t,expires:Date.now()+je},p(!0))}function w(e,t){return n.set(e,t),o?.key===e&&o.expires>Date.now()&&n.get(e)===t&&t.isConnected&&(o=void 0,t.focus(),p(S())),()=>{n.get(e)===t&&n.delete(e)}}function T(t,n,r,i){n&&e.selectRange(t,r,i),C(t,{reason:I.keyboard,event:i})}function E(t,n,r,i){let a=e.flattenedKeys();if(a.length===0)return;let o=a.indexOf(t),c=o+n;for(;c>=0&&c<a.length;){let e=a[c];if(e===void 0||!s(e))break;c+=n}let l=a[c];if(l===void 0&&e.loopFocus()){let e=n===1?0:a.length-1;for(;e>=0&&e<a.length&&e!==o;){let t=a[e];if(t!==void 0&&!s(t)){l=t;break}e+=n}}l!==void 0&&T(l,r,t,i)}function O(e,t,n,r){let i=l(),a=i[n?i.length-1:0];a!==void 0&&T(a,t,e,r)}function k(t,n){s(t)||e.expandMany(De(e.registry(),t).filter(e=>!s(e)),n)}function A(t,n){let r=d(e.registry).nodes.get(t);if(!r||r.disabled)return;e.getSelectionMode()===`none`?r.hasChildren&&e.toggle(t,n):e.selectOnly(t,n);let i=e.getItem(t);i&&e.onAction(i)}function te(t,n){s(t)||(e.isCheckable()?e.toggleCheck(t,n):e.getSelectionMode()===`multiple`?e.toggleSelect(t,n):e.select(t,n))}let j=R({items:l,getActiveIndex:()=>l().indexOf(u()??``),getText:t=>e.registry().nodes.get(t)?.label??t,onMatch:e=>C(e,{reason:I.keyboard})});function ne(n,r){if(n.target!==n.currentTarget||n.altKey||!e.registry().nodes.has(r))return;let i=t()===`rtl`||n.currentTarget instanceof Element&&n.currentTarget.closest(`[dir]`)?.getAttribute(`dir`)?.toLowerCase()===`rtl`,a=i?`ArrowLeft`:`ArrowRight`,o=i?`ArrowRight`:`ArrowLeft`;if(n.key===`ArrowDown`)n.preventDefault(),E(r,1,n.shiftKey,n);else if(n.key===`ArrowUp`)n.preventDefault(),E(r,-1,n.shiftKey,n);else if(n.key===`Home`)n.preventDefault(),O(r,n.shiftKey,!1,n);else if(n.key===`End`)n.preventDefault(),O(r,n.shiftKey,!0,n);else if(n.key===`Enter`)n.preventDefault(),A(r,n);else if(n.key===` `)n.preventDefault(),te(r,n);else if(n.key===`*`)n.preventDefault(),k(r,n);else if((n.key===`a`||n.key===`A`)&&(n.ctrlKey||n.metaKey)&&e.getSelectionMode()===`multiple`)n.preventDefault(),e.selectAll(n);else if(n.key===a){let t=d(e.registry).nodes.get(r);if(!t?.hasChildren)return;if(n.preventDefault(),!e.isExpanded(r)){e.expand(r,n);return}let i=t.childrenKeys.find(e=>!s(e));i!==void 0&&C(i,{reason:I.keyboard,event:n})}else if(n.key===o){let t=d(e.registry).nodes.get(r);if(!t)return;if(t.hasChildren&&e.isExpanded(r)&&!t.disabled){n.preventDefault(),e.collapse(r,n);return}let i=t.parentKey;for(;i!==void 0&&s(i);)i=e.registry().nodes.get(i)?.parentKey;i!==void 0&&(n.preventDefault(),C(i,{reason:I.keyboard,event:n}))}else e.isTypeaheadEnabled()&&j.handleKeyDown(n)}return ee(()=>()=>{a?.(),a=void 0,n.clear(),o=void 0}),{tabStopKey:u,focusedKey:m,isTabStop:_,isFocused:x,focus:C,onKeyDown:ne,registerElement:w,registerRoot:e=>{a?.(),r=e;let t=!0;queueMicrotask(()=>{t&&r===e&&p(e.contains(e.ownerDocument.activeElement))});let n=ce(e,`focusin`,()=>p(!0)),i=ce(e,`focusout`,t=>{e.contains(t.relatedTarget)||p(!1)}),o=()=>{t=!1,n(),i()};return a=o,()=>{o(),a===o&&(a=void 0,r=void 0,p(!1))}},isFocusWithin:()=>f()||S()}}var Ne=class{value;getState;lastNode;constructor(e,t){this.getState=e,this.value=t.key,this.lastNode=t}get state(){return this.getState()}get node(){let e=this.state.registry().nodes.get(this.value);return e&&(this.lastNode=e),this.lastNode}get raw(){return this.node.raw}get level(){return this.node.level}get posInSet(){return this.node.posInSet}get setSize(){return this.node.setSize}get hasChildren(){return this.node.hasChildren}get leaf(){return!this.node.hasChildren}get lastChild(){let e=this.node;return e.posInSet===e.setSize}get parentValue(){return this.node.parentKey}get children(){return this.node.childrenKeys.flatMap(e=>this.state.getItem(e)??[])}get label(){return this.node.label}get disabled(){return this.node.disabled}get open(){return this.state.isExpanded(this.value)}get selected(){return this.state.isSelected(this.value)}get loading(){return this.state.isLoading(this.value)}get focused(){return this.state.navigation.isFocused(this.value)}get checkedState(){return this.state.getCheckedState(this.value)}expand(){this.state.expand(this.value)}collapse(){this.state.collapse(this.value)}toggle(){this.state.toggle(this.value)}select(){this.state.select(this.value)}toggleSelect(){this.state.toggleSelect(this.value)}toggleCheck(){this.state.toggleCheck(this.value)}focus(){this.state.focus(this.value)}};function Pe(e){return e?typeof KeyboardEvent<`u`&&e instanceof KeyboardEvent?I.keyboard:I.pointer:I.imperativeAction}function Fe(e){if(e!==void 0)return e===null?[]:typeof e==`string`?[e]:e}function Ie(e){let[t,n]=D(),[r,a]=D([]),[o,s]=D({}),c=new Map,l=new Map,u=i(()=>e.items()),p=i(()=>{let t=Ce(u(),{itemToStringValue:e.itemToStringValue,getItemChildren:e.getItemChildren,itemToStringLabel:e.itemToStringLabel,isItemDisabled:e.isItemDisabled,isItemLeaf:e.isItemLeaf,loadChildren:e.loadChildren,disabled:e.disabled()},o());for(let e of l.keys())t.nodes.has(e)||l.delete(e);return t}),m=e=>!!Z.registry().nodes.get(e)?.disabled,h=new Set,g=y(e=>{let t=new Set(r());for(let n of t)h.has(n)||(e[n]=!0);for(let n of h)t.has(n)||delete e[n];h=t},{}),_=!1;ee(()=>()=>{_=!0});async function v(t,n,r){let i;try{i=await r(n)}catch(r){return _||(a(e=>e.filter(e=>e!==t)),e.onLoadChildrenError?.({item:n,error:r})),!1}finally{c.delete(t)}return!_&&(s(e=>({...e,[t]:{raw:n,children:i}})),a(e=>e.filter(e=>e!==t)),e.onLoadChildrenSuccess?.({item:n,children:i}),!0)}function b(t){let n=e.loadChildren;if(!t||!n)return Promise.resolve(!1);if(!t.needsLoad)return Promise.resolve(!0);let r=c.get(t.key);if(r)return r;a(e=>[...e,t.key]);let i=v(t.key,t.raw,n);return c.set(t.key,i),i}let[x,S]=ae({value:e.expandedValue,defaultValue:()=>e.defaultExpandedValue()??[],equals:Oe,onChange:(t,n)=>{n&&e.onExpandedValueChange?.([...t],n)}});function C(e,t){let n=se(Pe(t),t);S(e,n)}let w=i(()=>new Set(x())),T=new Set,E=y(e=>{let t=w();for(let n of T)t.has(n)||delete e[n];for(let n of t)T.has(n)||(e[n]=!0);T=t},{}),O=e=>E[e]===!0;function k(e,t){C(t=>{let n=new Set(t),r=e.filter(e=>!n.has(e));return r.length>0?[...t,...r]:t},t)}function A(e,t){let n=p().nodes.get(e);!n?.hasChildren||n.disabled||O(e)||(n.needsLoad?b(n).then(n=>{n&&Z.registry().nodes.get(e)?.hasChildren&&k([e],t)}):k([e],t))}function te(e,t){let n=p().nodes,r=[];for(let i of e){let e=n.get(i);!e?.hasChildren||e.disabled||O(i)||(e.needsLoad?b(e).then(e=>{e&&Z.registry().nodes.get(i)?.hasChildren&&k([i],t)}):r.push(i))}r.length>0&&k(r,t)}function j(e,t){O(e)&&!m(e)&&C(t=>t.filter(t=>t!==e),t)}function ne(e,t){O(e)?j(e,t):A(e,t)}function re(){let e=[];for(let t of p().nodes.values())t.hasChildren&&!t.disabled&&e.push(t.key);k(e)}function ie(){x().some(e=>!m(e))&&C(e=>e.filter(e=>m(e)))}function M(e){k(Te(p(),e).filter(e=>!m(e)))}let N=i(()=>{let e=w();return we(p(),t=>e.has(t))},{equals:Oe}),P=()=>e.selectionMode(),[F,I]=ae({value:()=>Fe(e.value()),defaultValue:()=>Fe(e.defaultValue())??[],equals:Oe,onChange:(t,n)=>{if(n){let r=P()===`multiple`?[...t]:t[0]??null;e.onValueChange?.(r,n)}}});function L(e,t){let n=se(Pe(t),t);I(e,n)}let oe=i(()=>new Set(F())),ce=new Set,le=y(e=>{let t=oe();for(let n of ce)t.has(n)||delete e[n];for(let n of t)ce.has(n)||(e[n]=!0);ce=t},{}),ue=e=>le[e]===!0,R,z=new Set,B=e=>{let t=p().nodes.get(e);return P()!==`none`&&!!t&&!t.disabled};function de(e,t){B(e)&&(R=e,z=new Set([...F(),e]),P()===`multiple`?L(t=>t.includes(e)?t:[...t,e],t):L(()=>[e],t))}function V(e,t){B(e)&&(R=e,z=new Set,L(()=>[e],t))}function fe(e,t){m(e)||(R=e,z.delete(e),L(t=>t.includes(e)?t.filter(t=>t!==e):t,t))}function pe(e,t){oe().has(e)?fe(e,t):de(e,t)}function H(e){if(P()!==`multiple`)return;let t=[];for(let e of p().nodes.values())e.disabled||t.push(e.key);L(()=>t,e),z=new Set(t)}function U(){R=void 0,z=new Set,L(()=>[])}function me(e,t,n){if(P()!==`multiple`)return;let r=N(),i=R??t;if(i===void 0||!r.includes(i)||m(i)){if(i=r.includes(e)&&!m(e)?e:void 0,i===void 0)return;R=i,z=new Set(F())}else R===void 0&&(R=i,z=new Set(F()));let a=r.indexOf(i),o=r.indexOf(e);if(a===-1||o===-1)return;let s=Math.min(a,o),c=Math.max(a,o),l=new Set(z);for(let e=s;e<=c;e+=1){let t=r[e];t!==void 0&&!m(t)&&l.add(t)}L(()=>[...l],n)}let[W,G]=ae({value:e.checkedValue,defaultValue:()=>e.defaultCheckedValue()??[],equals:Oe,onChange:(t,n)=>{n&&e.onCheckedValueChange?.([...t],n)}});function K(e,t){let n=se(Pe(t),t);G(e,n)}let q=i(()=>ke(p(),new Set(W()),e.checkCascade())),he=()=>{let e=p().nodes;return W().filter(t=>!e.has(t))},ge=i(()=>[...Ae(q()),...he()],{equals:Oe}),_e=e=>q().get(e)??`unchecked`;function J(t,n,r){let i=p(),a=i.nodes.get(t);if(!a||a.disabled)return;if(!e.checkCascade()){K(e=>n?e.includes(t)?e:[...e,t]:e.filter(e=>e!==t),r);return}let o=he(),s=new Set(Ae(q())),c=[t,...Ee(i,t).filter(e=>!i.nodes.get(e)?.disabled)];if(n)for(let e of c)s.add(e);else for(let e of[...c,...Te(i,t)])s.delete(e);let l=ke(i,s,!0);K(()=>[...Ae(l),...o],r)}let ve=()=>Z;function Y(e){let t=p().nodes.get(e);if(!t)return;let n=l.get(e);return n||(n=new Ne(ve,t),l.set(e,n)),n}let X=Me({getSelectionMode:P,isCheckable:e.checkable,isTypeaheadEnabled:e.typeahead,loopFocus:e.loopFocus,onAction:t=>e.onAction?.(t),onItemFocused:(t,n)=>e.onItemFocused?.(t,n),registry:p,flattenedKeys:N,selectedKeys:F,getFocusedKey:t,setFocusedKey:n,isExpanded:O,expand:A,expandMany:te,collapse:j,toggle:ne,select:de,selectOnly:V,toggleSelect:pe,selectAll:H,selectRange:me,toggleCheck:(e,t)=>J(e,_e(e)!==`checked`,t),getItem:Y});f(()=>[N(),p()],([e,{nodes:n}])=>{let r=d(t);if(r===void 0||e.includes(r)&&!n.get(r)?.disabled)return;let i=d(X.tabStopKey);i!==void 0&&i!==r&&d(()=>{X.focus(i,{dom:X.isFocusWithin()})})},{defer:!0}),f(()=>[p(),x()],([e,t])=>{let n=[];for(let r of t){let t=e.nodes.get(r);t?.needsLoad&&n.push(t)}if(n.length===0)return;let r=!1;return queueMicrotask(()=>{if(!(r||_))for(let e of n){let t=e.key;b(e).then(e=>{if(_)return;let n=Z.registry().nodes.get(t);(!e||n&&!n.hasChildren)&&C(e=>e.filter(e=>e!==t))})}}),()=>{r=!0}});function ye(t,n){let r=t.ctrlKey||t.metaKey,i=P();i!==`none`&&(r?pe(n,t):t.shiftKey&&i===`multiple`?me(n,X.tabStopKey()??n,t):V(n,t)),!r&&!t.shiftKey&&e.expandOnClick()&&p().nodes.get(n)?.hasChildren&&ne(n,t)}let be=i(()=>p().rootKeys.flatMap(e=>Y(e)??[]),{equals:(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n])}),Z={options:e,registry:p,expandedKeys:x,selectedKeys:F,checkedKeys:ge,loadingKeys:r,flattenedKeys:N,flattenedItems:i(()=>N().flatMap(e=>Y(e)??[])),rootItems:be,selectionMode:P,navigation:X,isExpanded:O,isSelected:ue,isLoading:e=>g[e]===!0,getCheckedState:_e,setChecked:J,setFocusedKey:n,handleClick:ye,expand:A,collapse:j,toggle:ne,expandAll:re,collapseAll:ie,expandTo:M,select:de,deselect:fe,toggleSelect:pe,selectAll:H,clearSelection:U,check:(e,t)=>J(e,!0,t),uncheck:(e,t)=>J(e,!1,t),toggleCheck:(e,t)=>J(e,_e(e)!==`checked`,t),focus:e=>{let t=Y(e);if(!t||t.disabled)return;let n=Te(p(),e),r=n.some(e=>!w().has(e));M(e),n.every(e=>!m(e))&&(r?queueMicrotask(()=>{_||X.focus(e)}):X.focus(e))},getItem:Y};return Z}function Le(e){return m(X,{get item(){return e.item},get children(){return[m(K,{get children(){return[m(U,{}),m(q,{get children(){return m(W,{})}}),m(me,{}),m(G,{})]}}),m(H,{children:e=>m(Le,{item:e})})]}})}function Q(e){let[t,n]=D(),r=Ie({items:()=>e.items,get itemToStringValue(){return e.itemToStringValue},get getItemChildren(){return e.getItemChildren},get itemToStringLabel(){return e.itemToStringLabel},get isItemDisabled(){return e.isItemDisabled},get isItemLeaf(){return e.isItemLeaf},get loadChildren(){return e.loadChildren},onLoadChildrenSuccess:t=>e.onLoadChildrenSuccess?.(t),onLoadChildrenError:t=>e.onLoadChildrenError?.(t),disabled:()=>!!e.disabled,loopFocus:()=>!!e.loopFocus,expandedValue:()=>e.expandedValue,defaultExpandedValue:()=>e.defaultExpandedValue,onExpandedValueChange:(t,n)=>e.onExpandedValueChange?.(t,n),expandOnClick:()=>e.expandOnClick!==!1,selectionMode:()=>e.selectionMode??`single`,value:()=>e.value,defaultValue:()=>e.defaultValue,onValueChange:(t,n)=>e.onValueChange?.(t,n),checkable:()=>!!e.checkable,checkCascade:()=>e.checkCascade!==!1,checkedValue:()=>e.checkedValue,defaultCheckedValue:()=>e.defaultCheckedValue,onCheckedValueChange:(t,n)=>e.onCheckedValueChange?.(t,n),typeahead:()=>e.typeahead!==!1,onAction:t=>e.onAction?.(t),onItemFocused:(t,n)=>e.onItemFocused?.(t,n)});f(t,e=>{if(e)return r.navigation.registerRoot(e)});let i={expand:e=>r.expand(e),collapse:e=>r.collapse(e),toggle:e=>r.toggle(e),expandAll:()=>r.expandAll(),collapseAll:()=>r.collapseAll(),expandTo:e=>r.expandTo(e),select:e=>r.select(e),deselect:e=>r.deselect(e),toggleSelect:e=>r.toggleSelect(e),selectAll:()=>r.selectAll(),clearSelection:()=>r.clearSelection(),check:e=>r.check(e),uncheck:e=>r.uncheck(e),toggleCheck:e=>r.toggleCheck(e),focus:e=>r.focus(e),getItem:e=>r.getItem(e),isLoading:e=>r.isLoading(e),getExpandedValue:()=>r.expandedKeys(),getValue:()=>r.selectedKeys(),getCheckedValue:()=>r.checkedKeys(),getFocusedValue:()=>r.navigation.focusedKey(),getFlattenedItems:()=>r.flattenedItems()};f(()=>e.actionsRef,e=>{typeof e==`function`&&e(i)});let a={get disabled(){return!!e.disabled},get selectionMode(){return r.selectionMode()},get checkable(){return!!e.checkable}},o=O(e,`items`,`itemToStringValue`,`itemToStringLabel`,`getItemChildren`,`isItemDisabled`,`isItemLeaf`,`loadChildren`,`onLoadChildrenSuccess`,`onLoadChildrenError`,`disabled`,`loopFocus`,`expandedValue`,`defaultExpandedValue`,`onExpandedValueChange`,`expandOnClick`,`selectionMode`,`value`,`defaultValue`,`onValueChange`,`checkable`,`checkCascade`,`checkedValue`,`defaultCheckedValue`,`onCheckedValueChange`,`typeahead`,`onAction`,`onItemFocused`,`virtualized`,`keepMounted`,`hiddenUntilFound`,`actionsRef`,`ref`,`children`);return m(de,{value:{state:r,keepMounted:()=>!!e.keepMounted,hiddenUntilFound:()=>!!e.hiddenUntilFound,virtualized:()=>!!e.virtualized},get children(){return m(M,w({defaultTag:`div`,state:a,role:`tree`,get"aria-disabled"(){return e.disabled?`true`:void 0},get"aria-multiselectable"(){return r.selectionMode()===`multiple`?`true`:void 0}},o,{ref:[e.ref,n],get"data-disabled"(){return e.disabled?``:void 0},get"data-selection-mode"(){return r.selectionMode()},get"data-checkable"(){return e.checkable?``:void 0},get children(){return(()=>{let t=e.children;return m(l,{get fallback(){return m(p,{get each(){return r.rootItems()},children:e=>m(Le,{item:e})})},get children(){return[m(s,{get when(){return typeof t==`function`&&t.length>0},get children(){return m(p,{get each(){return r.rootItems()},children:e=>t(e)})}}),m(s,{when:t!==void 0,children:t})]}})})()}}))}})}function Re(){return V().state.flattenedItems()}var ze=A(`<svg><path d="m6 4 4 4-4 4">`),Be=A(`<svg><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z">`),Ve=A(`<svg><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2">`),He=A(`<svg><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4">`),Ue=[{id:`src`,name:`src`,children:[{id:`components`,name:`components`,children:[{id:`button`,name:`Button.tsx`},{id:`tree`,name:`Tree.tsx`}]},{id:`index`,name:`index.ts`}]},{id:`package`,name:`package.json`},{id:`readme`,name:`README.md`}];function We(){let e=t=>m(X,{item:t,class:`outline-none`,get children(){return[m(K,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[m(U,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),m(W,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return m(Ge,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}}),m(l,{get fallback(){return m(Je,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})},get children(){return[m(s,{get when(){return a(()=>!t.leaf)()&&t.open},get children(){return m(qe,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})}}),m(s,{get when(){return!t.leaf},get children(){return m(Ke,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})}})]}}),m(G,{class:`ml-1.5 truncate`})]}}),m(H,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:e})]}});return m(Q,{"aria-label":`Project files`,items:Ue,defaultExpandedValue:[`src`,`components`],class:`w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100`,children:e})}function Ge(e){var t=x(ze);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function Ke(e){var t=x(Be);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function qe(e){var t=x(Ve);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function Je(e){var t=x(He);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}var Ye=A(`<svg><path d="m6 4 4 4-4 4">`),Xe=A(`<svg><path d="m3 8.5 3.5 3.5 6.5-8">`),Ze=A(`<svg><path d="M3.5 8h9">`),Qe=[{id:`repo`,name:`Repository`,children:[{id:`repo:read`,name:`Read`},{id:`repo:write`,name:`Write`},{id:`repo:admin`,name:`Admin`}]},{id:`issues`,name:`Issues`,children:[{id:`issues:read`,name:`Read`},{id:`issues:write`,name:`Write`}]}];function $e(){let e=t=>m(X,{item:t,class:`outline-none`,get children(){return[m(K,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:[:focus-visible>&]:outline-white`,get children(){return[m(U,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),m(q,{class:`inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return m(W,{class:`group inline-flex items-center justify-center`,get children(){return m(et,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}})}}),m(me,{class:`ml-1.5 inline-flex size-4 shrink-0 items-center justify-center rounded-xs border border-neutral-400 bg-white text-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-950 dark:data-[checked]:border-white dark:data-[checked]:bg-white dark:data-[indeterminate]:border-white dark:data-[indeterminate]:bg-white`,get children(){return m(l,{get children(){return[m(s,{get when(){return t.checkedState===`checked`},get children(){return m(tt,{class:`size-3`})}}),m(s,{get when(){return t.checkedState===`indeterminate`},get children(){return m(nt,{class:`size-3`})}})]}})}}),m(G,{class:`ml-2 truncate`})]}}),m(H,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:e})]}});return m(Q,{"aria-label":`Permissions`,items:Qe,defaultExpandedValue:[`repo`,`issues`],defaultCheckedValue:[`repo:read`,`issues`],checkable:!0,class:`w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100`,children:e})}function et(e){var t=x(Ye);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function tt(e){var t=x(Xe);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function nt(e){var t=x(Ze);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}var rt=A(`<div class="flex w-full max-w-xs flex-col gap-3"><div class="flex flex-wrap gap-1.5"><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Expand all</button><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Collapse all</button><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Clear selection</button></div><!$><!/><div class="flex flex-col gap-0.5 text-xs text-neutral-500 dark:text-neutral-400"><div>Selected: <!$><!/></div><div>Expanded: <!$><!/>`),it=A(`<svg><path d="m6 4 4 4-4 4">`),at=[{id:`guides`,name:`Guides`,children:[{id:`getting-started`,name:`Getting Started`},{id:`styling`,name:`Styling`}]},{id:`components`,name:`Components`,children:[{id:`accordion`,name:`Accordion`},{id:`tree`,name:`Tree`}]}];function ot(){let[e,t]=D([`guides`]),[n,r]=D(`getting-started`),i,o=e=>m(X,{item:e,class:`outline-none`,get children(){return[m(K,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[m(U,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),m(W,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return m(st,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}}),m(G,{class:`ml-1.5 truncate`})]}}),m(H,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:o})]}});var s=x(rt),c=s.firstChild,l=c.firstChild,d=l.nextSibling,f=d.nextSibling,p=c.nextSibling,[h,g]=b(p.nextSibling),_=h.nextSibling.firstChild,v=_.firstChild.nextSibling,[y,S]=b(v.nextSibling),w=_.nextSibling,T=w.firstChild.nextSibling,[ee,E]=b(T.nextSibling);return l._$$click=()=>i?.expandAll(),d._$$click=()=>i?.collapseAll(),f._$$click=()=>r(null),k(s,m(Q,{"aria-label":`Documentation`,items:at,get expandedValue(){return e()},onExpandedValueChange:t,get value(){return n()},onValueChange:r,actionsRef:e=>{i=e},class:`w-full text-sm text-neutral-900 select-none dark:text-neutral-100`,children:o}),h,g),k(_,u(()=>n()??`none`),y,S),k(w,u((()=>{var t=a(()=>e().length>0);return()=>t()?e().join(`, `):`none`})()),ee,E),C(),s}function st(e){var t=x(it);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}_([`click`]);var ct=A(`<div class="flex w-full max-w-xs flex-col gap-3"><div><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"></button></div><!$><!/>`),lt=A(`<svg><path d="m6 4 4 4-4 4">`),ut=[{id:`workspace`,name:`Workspace`,children:[{id:`general`,name:`General`},{id:`billing`,name:`Billing (Admin only)`,disabled:!0},{id:`members`,name:`Members`}]},{id:`security`,name:`Security (Locked)`,disabled:!0,children:[{id:`sso`,name:`SSO`}]},{id:`notifications`,name:`Notifications`}];function dt(){let[e,t]=D(!1),n=e=>m(X,{item:e,class:`outline-none`,get children(){return[m(K,{class:`group/row flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:hover:bg-transparent data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[disabled]:hover:bg-transparent dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[m(U,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),m(W,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[disabled]:opacity-40 data-[leaf]:invisible`,get children(){return m(ft,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}}),m(G,{class:`ml-1.5 truncate group-data-[disabled]/row:opacity-40`})]}}),m(H,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:n})]}});var r=x(ct),i=r.firstChild,a=i.firstChild,o=i.nextSibling,[s,c]=b(o.nextSibling);return a._$$click=()=>t(e=>!e),k(a,()=>e()?`Enable tree`:`Disable entire tree`),k(r,m(Q,{"aria-label":`Settings`,items:ut,defaultExpandedValue:[`workspace`],get disabled(){return e()},class:`w-full text-sm text-neutral-900 select-none dark:text-neutral-100`,children:n}),s,c),C(),r}function ft(e){var t=x(lt);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}_([`click`]);var pt=A(`<div class="flex w-full max-w-xs flex-col gap-3"><div><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white">expandOnClick: <!$><!/></button></div><!$><!/><div class="text-xs text-neutral-500 dark:text-neutral-400">Selected: <!$><!/>`),mt=A(`<svg><path d="m6 4 4 4-4 4">`),ht=[{id:`workspace`,name:`Workspace`,children:[{id:`packages`,name:`packages`,children:[{id:`core`,name:`core`},{id:`ui`,name:`ui`}]},{id:`docs`,name:`docs`}]},{id:`scripts`,name:`scripts`,children:[{id:`build`,name:`build.mjs`},{id:`release`,name:`release.mjs`}]},{id:`readme`,name:`README.md`}];function gt(){let[e,t]=D(!1),[n,r]=D(`workspace`),i=e=>m(X,{item:e,class:`outline-none`,get children(){return[m(K,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[m(U,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),m(q,{class:`inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-neutral-500 hover:bg-neutral-200/80 hover:text-neutral-900 data-[leaf]:invisible dark:hover:bg-neutral-700/80 dark:hover:text-neutral-100`,get children(){return m(W,{class:`group inline-flex items-center justify-center`,get children(){return m(_t,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}})}}),m(G,{class:`ml-1 truncate`})]}}),m(H,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:i})]}});var a=x(pt),o=a.firstChild,s=o.firstChild,c=s.firstChild.nextSibling,[l,d]=b(c.nextSibling),f=o.nextSibling,[p,h]=b(f.nextSibling),g=p.nextSibling,_=g.firstChild.nextSibling,[v,y]=b(_.nextSibling);return s._$$click=()=>t(e=>!e),k(s,u(()=>String(e())),l,d),k(a,m(Q,{"aria-label":`Workspace folders`,items:ht,get expandOnClick(){return e()},defaultExpandedValue:[`workspace`],get value(){return n()},onValueChange:r,class:`w-full text-sm text-neutral-900 select-none dark:text-neutral-100`,children:i}),p,h),k(g,u(()=>n()??`none`),v,y),C(),a}function _t(e){var t=x(mt);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}_([`click`]);var vt=A(`<svg><path d="m6 4 4 4-4 4">`),yt=A(`<svg><path d="M21 12a9 9 0 1 1-6.219-8.56">`),bt=[{id:`packages`,name:`packages`},{id:`scripts`,name:`scripts`},{id:`package.json`,name:`package.json`,isLeaf:!0}],xt={packages:[{id:`packages/core`,name:`core`},{id:`packages/utils`,name:`utils`}],"packages/core":[{id:`packages/core/index.ts`,name:`index.ts`,isLeaf:!0},{id:`packages/core/tree.ts`,name:`tree.ts`,isLeaf:!0}],"packages/utils":[{id:`packages/utils/format.ts`,name:`format.ts`,isLeaf:!0}],scripts:[{id:`scripts/build.ts`,name:`build.ts`,isLeaf:!0},{id:`scripts/release.ts`,name:`release.ts`,isLeaf:!0}]};async function St(e){return await new Promise(e=>{setTimeout(e,600)}),xt[e.id]??[]}function Ct(){let e=t=>m(X,{item:t,class:`outline-none`,get children(){return[m(K,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[m(U,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),m(W,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return m(l,{get fallback(){return m(wt,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})},get children(){return m(s,{get when(){return t.loading},get children(){return m(Tt,{class:`size-3.5 animate-spin`})}})}})}}),m(G,{class:`ml-1.5 truncate`})]}}),m(H,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:e})]}});return m(Q,{"aria-label":`Remote repository`,items:bt,isItemLeaf:e=>e.isLeaf===!0,loadChildren:St,class:`w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100`,children:e})}function wt(e){var t=x(vt);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function Tt(e){var t=x(yt);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}var Et=A(`<div class="flex w-full max-w-xs flex-col gap-3"><!$><!/><div class="flex flex-col gap-0.5 text-xs text-neutral-500 dark:text-neutral-400"><div>Selected (<!$><!/>): <!$><!/></div><div>Use Cmd/Ctrl+Click, Shift+Click, or Cmd/Ctrl+A.`),Dt=A(`<svg><path d="m6 4 4 4-4 4">`),Ot=[{id:`engineering`,name:`Engineering`,children:[{id:`frontend`,name:`Frontend`},{id:`backend`,name:`Backend`},{id:`infra`,name:`Infrastructure`}]},{id:`design`,name:`Design`,children:[{id:`brand`,name:`Brand`},{id:`product`,name:`Product`}]}];function kt(){let[e,t]=D([`frontend`,`product`]),n=e=>m(X,{item:e,class:`outline-none`,get children(){return[m(K,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[m(U,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),m(q,{class:`inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return m(W,{class:`group inline-flex items-center justify-center`,get children(){return m(At,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}})}}),m(G,{class:`ml-1.5 truncate`})]}}),m(H,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:n})]}});var r=x(Et),i=r.firstChild,[a,o]=b(i.nextSibling),s=a.nextSibling.firstChild,c=s.firstChild.nextSibling,[l,d]=b(c.nextSibling),f=l.nextSibling.nextSibling,[p,h]=b(f.nextSibling);return k(r,m(Q,{"aria-label":`Teams`,items:Ot,selectionMode:`multiple`,expandOnClick:!1,defaultExpandedValue:[`engineering`,`design`],get value(){return e()},onValueChange:t,class:`w-full text-sm text-neutral-900 select-none dark:text-neutral-100`,children:n}),a,o),k(s,u(()=>e().length),l,d),k(s,u(()=>e().join(`, `)||`none`),p,h),r}function At(e){var t=x(Dt);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}var jt=A(`<div class="w-full max-w-xs space-y-2"><!$><!/><p class="text-xs text-neutral-500 dark:text-neutral-400">Expand any group to flatten its 50 children into the same virtualized list.`),Mt=A(`<div role=presentation class="relative w-full">`),Nt=A(`<svg><path d="m6 4 4 4-4 4">`),Pt=A(`<svg><path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.38a1.5 1.5 0 0 1 1.06.44l.87.87c.28.28.66.44 1.06.44H12.5A1.5 1.5 0 0 1 14 6.25v5.25A1.5 1.5 0 0 1 12.5 13h-9A1.5 1.5 0 0 1 2 11.5v-7Z">`),Ft=A(`<svg><path d="M2 11.5v-7A1.5 1.5 0 0 1 3.5 3h2.38a1.5 1.5 0 0 1 1.06.44l.87.87c.28.28.66.44 1.06.44H12.5A1.5 1.5 0 0 1 14 6.25V7"></path><path d="M2 11.5 3.6 7.4A1 1 0 0 1 4.53 6.75h9.2a.75.75 0 0 1 .72.97l-1.35 4.28A1.5 1.5 0 0 1 11.67 13H3.5A1.5 1.5 0 0 1 2 11.5Z">`),It=A(`<svg><path d="M4.5 2h4.75L12.5 5.25V13a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z"></path><path d="M9 2v3.5h3.5">`),Lt=Array.from({length:200},(e,t)=>({id:`group-${t}`,name:`Group ${t+1}`,children:Array.from({length:50},(e,n)=>({id:`group-${t}-item-${n}`,name:`Item ${t+1}.${n+1}`}))}));function Rt(){let[e,t]=D(null),n=null;var r=x(jt),i=r.firstChild,[a,o]=b(i.nextSibling);return k(r,m(Q,{virtualized:!0,"aria-label":`Ten thousand rows`,items:Lt,defaultExpandedValue:[`group-0`],ref:e=>t(e),onItemFocused:(e,{index:t})=>{t>=0&&n?.scrollToIndex(t)},class:`h-72 overflow-auto border border-neutral-200 p-1 text-sm text-neutral-900 select-none dark:border-neutral-800 dark:text-neutral-100`,get children(){return m(zt,{scrollElement:e,onVirtualizer:e=>{n=e}})}}),a,o),r}function zt(e){let t=i(()=>Re()),n=Bt({count:()=>t().length,getScrollElement:()=>e.scrollElement(),estimateSize:()=>28,overscan:8});f(()=>e.onVirtualizer,e=>(e(n),()=>{e(null)}));var r=x(Mt);return k(r,m(p,{get each(){return n.virtualItems},children:e=>{let r=()=>t()[e.index];return m(E,{get when(){return r()},children:t=>m(X,{get item(){return t()},get"data-index"(){return e.index},ref(e){var t=n.measureElement;typeof t==`function`||Array.isArray(t)?g(t,e):n.measureElement=e},class:`outline-none`,get style(){return{position:`absolute`,top:`0px`,left:`0px`,width:`100%`,height:`${e.size}px`,transform:`translateY(${e.start}px)`}},get children(){return m(K,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[m(U,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),m(W,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return m(Vt,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}}),m(l,{get fallback(){return m(Wt,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})},get children(){return[m(s,{get when(){return a(()=>!t().leaf)()&&t().open},get children(){return m(Ut,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})}}),m(s,{get when(){return!t().leaf},get children(){return m(Ht,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})}})]}}),m(G,{class:`ml-1.5 truncate`})]}})}})})}})),T(()=>`${n.totalSize()}px`,e=>{o(r,`height`,e)}),r}function Bt(e){let[t,n]=D(!1),[r,i]=S([]),[a,o]=D(0),s=!1,c=e=>{i(v(e.getVirtualItems(),`index`)),o(e.getTotalSize())},l=new re({count:0,getScrollElement:()=>null,estimateSize:e.estimateSize,observeElementRect:te,observeElementOffset:ne,scrollToFn:j});return f(()=>({count:e.count(),scrollElement:t()?e.getScrollElement():null}),({count:t,scrollElement:n})=>{s=!0,l.setOptions({...e,count:t,getScrollElement:()=>n,observeElementRect:te,observeElementOffset:ne,scrollToFn:j,onChange:e=>{s||c(e)}}),n&&l._willUpdate(),s=!1,c(l)}),ee(()=>{let e=l._didMount(),t=!0;return queueMicrotask(()=>{t&&h(()=>n(!0))}),()=>{t=!1,e()}}),{virtualItems:r,totalSize:a,count:e.count,measureElement:e=>l.measureElement(e),scrollToIndex:l.scrollToIndex.bind(l)}}function Vt(e){var t=x(Nt);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function Ht(e){var t=x(Pt);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function Ut(e){var t=x(Ft);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}function Wt(e){var t=x(It);return c(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),C(),t}var $=ie("# Tree\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of an accessible hierarchical tree view with keyboard navigation,\nexpansion, single/multi selection, cascading checkboxes, and lazy loading.\nRenders a `<div>` element with `role=\"tree\"`.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| items* | `ReadonlyArray<T>` | - | The root items to render in the tree. |\n| itemToStringValue | `((item: T) => string)` | - | Converts an item to its unique string identifier. Defaults to the item itself when it is a string, otherwise `item.id`, `item.value`, or its index path. |\n| itemToStringLabel | `((item: T) => string)` | - | Converts an item to its accessible label and typeahead string. Defaults to the item itself when it is a string, otherwise `item.label`, `item.name`, or its value. |\n| getItemChildren | `((item: T) => ReadonlyArray<T>)` | - | Returns the children of an item. Defaults to `item.children` when present. Return `undefined` with `loadChildren` set to mark an item as a lazy branch. |\n| isItemDisabled | `((item: T) => boolean)` | - | Returns whether an item is disabled. Defaults to `Boolean(item.disabled)`. |\n| isItemLeaf | `((item: T) => boolean)` | - | Marks an item as a leaf so it is never treated as a lazy branch when `loadChildren` is set. |\n| loadChildren | `((item: T) => Promise<ReadonlyArray<T>>)` | - | Loads the children of a lazy branch on demand. |\n| onLoadChildrenSuccess | `((details: { item: T; children: ReadonlyArray<T> }) => void)` | - | Callback fired after `loadChildren` resolves for an item. |\n| onLoadChildrenError | `((details: { item: T; error: unknown }) => void)` | - | Callback fired when `loadChildren` rejects or throws for an item. |\n| disabled | `boolean` | `false` | Whether the entire tree should ignore user interaction. |\n| loopFocus | `boolean` | `false` | Whether arrow-key navigation loops from the last visible item back to the first and vice versa. |\n| expandedValue | `ReadonlyArray<string>` | - | Controlled values of open branches. |\n| defaultExpandedValue | `ReadonlyArray<string>` | `[]` | Initial values of open branches for uncontrolled usage. |\n| onExpandedValueChange | `((value: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the open branches change. |\n| expandOnClick | `boolean` | `true` | Whether clicking a branch row toggles its open state. |\n| selectionMode | `Mode` | `'single'` | How many items can be selected (`'none'`, `'single'`, or `'multiple'`). |\n| value | `TreeRootValue<Mode>` | - | Controlled selected value (`string \\| null` in `'single'` mode, `ReadonlyArray<string>` in `'multiple'` mode). |\n| defaultValue | `TreeRootValue<Mode>` | - | Initial selected value for uncontrolled usage (`string \\| null` in `'single'` mode, `ReadonlyArray<string>` in `'multiple'` mode). |\n| onValueChange | `((value: TreeRootOutputValue<Mode>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the selected value changes. |\n| checkable | `boolean` | `false` | Whether items expose a check state (`aria-checked` and `Tree.ItemCheckbox`). |\n| checkCascade | `boolean` | `true` | Whether checking a branch cascades to enabled descendants and derives indeterminate state. |\n| checkedValue | `ReadonlyArray<string>` | - | Controlled values of checked items. |\n| defaultCheckedValue | `ReadonlyArray<string>` | `[]` | Initial values of checked items for uncontrolled usage. |\n| onCheckedValueChange | `((value: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the checked values change. |\n| typeahead | `boolean` | `true` | Whether typing characters moves focus to the next matching visible item. |\n| onAction | `((item: TreeItemInstance<T>) => void)` | - | Callback fired when an item is activated with `Enter`. |\n| onItemFocused | `((item: TreeItemInstance<T>, eventDetails: TreeRootFocusEventDetails) => void)` | - | Callback fired when keyboard navigation or imperative focus moves to an item, providing its flattened pre-order index for external virtualization. |\n| virtualized | `boolean` | `false` | Whether the tree rows are rendered by an external virtualizer. When `true`, nested `Tree.Group` containers are skipped so flattened items can be positioned directly. |\n| keepMounted | `boolean` | `false` | Whether closed branches keep their child `role=\"group\"` mounted in the DOM. |\n| hiddenUntilFound | `boolean` | `false` | Allows the browser's built-in page search to find and expand closed branch contents using `hidden=\"until-found\"`. |\n| children | `JSX.Element \\| ((item: TreeItemInstance<T>) => JSX.Element)` | - | Render function for each visible item, or custom JSX children (such as a virtualized list reading `Tree.useFlattenedItems()`). Defaults to a `Tree.Item` with `Tree.ItemRow`, `Tree.IndentGuide`, `Tree.ItemTrigger`, `Tree.ItemIndicator`, `Tree.ItemCheckbox`, `Tree.ItemLabel`, and `Tree.Group`. |\n| actionsRef | `((actions: TreeRootActions<T>) => void)` | - | A ref callback receiving imperative tree actions. |\n| class | `ClassValue \\| ((state: TreeRoot.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeRoot.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeRoot.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the tree is disabled. |\n| data-selection-mode | - | Indicates the active selection mode (`'none'`, `'single'`, or `'multiple'`). |\n| data-checkable | - | Present when checkboxes are enabled on tree items. |\n\n### Item\n\nRenders a single `role=\"treeitem\"` node containing its `Tree.ItemRow` and, for branches,\nan explicit `Tree.Group`.\nRenders a `<div>` element.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| item* | `TreeItemInstance<T>` | - | The tree item instance received from `Tree.Root`'s `children` render function. |\n| class | `ClassValue \\| ((state: TreeItem.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItem.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItem.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the branch item is open. |\n| data-closed | - | Present when the branch item is closed. |\n| data-selected | - | Present when the item is selected. |\n| data-checked | - | Present when the item's check state is `'checked'`. |\n| data-indeterminate | - | Present when the item's check state is `'indeterminate'`. |\n| data-disabled | - | Present when the item is disabled. |\n| data-leaf | - | Present when the item has no children and cannot load any. |\n| data-loading | - | Present while a lazy branch item is loading its children. |\n| data-focused | - | Present when the item currently holds focus within the tree. |\n\n**Item CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --tree-level | - | Zero-based nesting depth of the tree item (`level - 1`). |\n\n### ItemRow\n\nRow container for a `Tree.Item` that carries the item's own state attributes\n(`data-selected`, `data-focused`, `data-open`, etc.) without leaking to nested children.\nRenders a `<div>` element.\n\n**ItemRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemRow.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemRow.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemRow.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemRow Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the branch item is open. |\n| data-closed | - | Present when the branch item is closed. |\n| data-selected | - | Present when the item is selected. |\n| data-checked | - | Present when the item's check state is `'checked'`. |\n| data-indeterminate | - | Present when the item's check state is `'indeterminate'`. |\n| data-disabled | - | Present when the item is disabled. |\n| data-leaf | - | Present when the item has no children and cannot load any. |\n| data-loading | - | Present while a lazy branch item is loading its children. |\n| data-focused | - | Present when the item currently holds focus within the tree. |\n\n### Group\n\nRenders the nested `role=\"group\"` child container of a `Tree.Item` with height transition support.\nRequires explicit `children` (either JSX elements or a child render function).\nRenders a `<div>` element.\n\n**Group Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children* | `JSX.Element \\| ((item: TreeItemInstance<T>) => JSX.Element)` | - | Explicit nested children to render inside the group. Accepts either JSX children or a render function receiving each child `TreeItemInstance`. |\n| keepMounted | `boolean` | - | Whether to keep the nested child group mounted in the DOM while closed. Overrides `keepMounted` on `Tree.Root`. |\n| hiddenUntilFound | `boolean` | - | Allows the browser's built-in page search to find and expand closed branch contents using `hidden=\"until-found\"`. Overrides `hiddenUntilFound` on `Tree.Root`. |\n| class | `ClassValue \\| ((state: TreeGroup.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeGroup.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeGroup.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Group Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-disabled | - | Present when the owning branch item is disabled. |\n| data-starting-style | - | Present when the group begins animating in. |\n| data-ending-style | - | Present when the group is animating out. |\n\n**Group CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --tree-group-height | number | The tree group's height. |\n| --tree-group-width | number | The tree group's width. |\n\n### IndentGuide\n\nRenders one indent guide segment per ancestor depth of the surrounding `Tree.Item`,\nallowing full-width item rows without padding-based indentation.\nRenders zero or more `<span>` elements.\n\n**IndentGuide Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeIndentGuide.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeIndentGuide.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeIndentGuide.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**IndentGuide Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-depth | - | Zero-based ancestor depth represented by this guide segment. |\n| data-level | - | One-based level of the owning tree item. |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-selected | - | Present when the owning item is selected. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemTrigger\n\nExpand/collapse trigger for a `Tree.Item`. Clicking it toggles the branch without\nadding an extra tab stop (the `treeitem` owns keyboard focus and expansion).\nRenders a `<span>` element.\n\n**ItemTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemTrigger.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemTrigger.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemTrigger.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-leaf | - | Present when the owning item is a leaf with no children. |\n| data-loading | - | Present while the owning lazy branch is loading its children. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemIndicator\n\nPure visual expand/collapse state indicator (e.g. a chevron or spinner icon) for a `Tree.Item`.\nDoes not bind click handlers on its own; wrap it in `Tree.ItemTrigger` when using\n`expandOnClick={false}` to restrict branch toggling to the trigger.\nRenders a `<span>` element.\n\n**ItemIndicator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemIndicator.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemIndicator.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemIndicator.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemIndicator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-leaf | - | Present when the owning item has no children and cannot load any. |\n| data-loading | - | Present while a lazy branch item is loading its children. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemCheckbox\n\nCheckbox control bound to the check state of the surrounding `Tree.Item`.\nRenders nothing unless `checkable` is enabled on `Tree.Root`.\nRenders a `<button>` element.\n\n**ItemCheckbox Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| class | `ClassValue \\| ((state: TreeItemCheckbox.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemCheckbox.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemCheckbox.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemCheckbox Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-checked | - | Present when the owning item is checked. |\n| data-unchecked | - | Present when the owning item is unchecked. |\n| data-indeterminate | - | Present when the owning item's check state is indeterminate. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemLabel\n\nDisplays the text label of the surrounding `Tree.Item`, defaulting to `item.label`\nwhen no `children` are provided.\nRenders a `<span>` element.\n\n**ItemLabel Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemLabel.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemLabel.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemLabel.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### ItemAction\n\nContainer for trailing interactive actions inside a `Tree.Item`.\nClicks inside `Tree.ItemAction` never select or expand the owning item.\nRenders a `<div>` element.\n\n**ItemAction Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemAction.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemAction.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemAction.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### useItem\n\nReturns the `TreeItemInstance` of the nearest enclosing `Tree.Item`.\nThrows when called outside a `Tree.Item`.\n\n### useFlattenedItems\n\nReturns the currently visible flattened tree items in pre-order.\nTreat the result as read-only: intended for custom or virtualized rendering inside `Tree.Root`.\n",[`Root`,`Item`,`ItemRow`,`Group`,`IndentGuide`,`ItemTrigger`,`ItemIndicator`,`ItemCheckbox`,`ItemLabel`,`ItemAction`,`useItem`,`useFlattenedItems`]);function Gt(i){let a=Object.assign({a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||qt(`Demo`,!0),o||qt(`CodeBlock`,!0),e(t,{children:[e(a.blockquote,{children:[`
`,e(a.p,{children:[n(a.strong,{children:`Note:`}),` Tree is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,n(s,{preview:n(We,{}),title:`Tree.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Tree } from '@subf/ui/tree'
import { Match, Switch } from 'solid-js'

interface FileNode {
  id: string
  name: string
  children?: Array<FileNode>
}

const FILES: Array<FileNode> = [
  {
    id: 'src',
    name: 'src',
    children: [
      {
        id: 'components',
        name: 'components',
        children: [
          { id: 'button', name: 'Button.tsx' },
          { id: 'tree', name: 'Tree.tsx' },
        ],
      },
      { id: 'index', name: 'index.ts' },
    ],
  },
  { id: 'package', name: 'package.json' },
  { id: 'readme', name: 'README.md' },
]

export function TreeBasicDemo() {
  const renderItem = (item: Tree.Root.ItemInstance<FileNode>) => (
    <Tree.Item item={item} class="outline-none">
      <Tree.ItemRow class="flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white">
        <Tree.IndentGuide class="inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800" />
        <Tree.ItemIndicator class="group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible">
          <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[open]:rotate-90" />
        </Tree.ItemIndicator>
        <Switch fallback={<FileIcon class="ml-1.5 size-4 shrink-0 text-neutral-500" />}>
          <Match when={!item.leaf && item.open}>
            <FolderOpenIcon class="ml-1.5 size-4 shrink-0 text-neutral-500" />
          </Match>
          <Match when={!item.leaf}>
            <FolderIcon class="ml-1.5 size-4 shrink-0 text-neutral-500" />
          </Match>
        </Switch>
        <Tree.ItemLabel class="ml-1.5 truncate" />
      </Tree.ItemRow>
      <Tree.Group class="h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
        {renderItem}
      </Tree.Group>
    </Tree.Item>
  )

  return (
    <Tree.Root
      aria-label="Project files"
      items={FILES}
      defaultExpandedValue={['src', 'components']}
      class="w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100"
    >
      {renderItem}
    </Tree.Root>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  )
}

function FolderIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </svg>
  )
}

function FolderOpenIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
    </svg>
  )
}

function FileIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Match, Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> FileNode</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  children</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FileNode</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FILES</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FileNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'src'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'src'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        id: </span><span class="__shiki_141hbl">'components'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        name: </span><span class="__shiki_141hbl">'components'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">          { id: </span><span class="__shiki_141hbl">'button'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Button.tsx'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">          { id: </span><span class="__shiki_141hbl">'tree'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Tree.tsx'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'index'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'index.ts'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'package'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'package.json'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'readme'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'README.md'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TreeBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> renderItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tree</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ItemInstance</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FileNode</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&#x26;]:outline-2 [:focus-visible>&#x26;]:-outline-offset-2 [:focus-visible>&#x26;]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&#x26;]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[open]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">FileIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">item.leaf </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1zt9fc"> item.open</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">FolderOpenIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">item.leaf</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">FolderIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 truncate"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Project files"</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FILES</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultExpandedValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'src'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'components'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 4 4 4-4 4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FolderIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.75"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FolderOpenIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.75"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FileIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.75"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M14 2v4a2 2 0 0 0 2 2h4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Provide an accessible name`}),`: Always label `,n(a.code,{children:`<Tree.Root>`}),` with `,n(a.code,{children:`aria-label`}),` or `,n(a.code,{children:`aria-labelledby`}),` so assistive technologies announce the purpose of the tree view.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Avoid for site navigation`}),`: A `,n(a.code,{children:`role="tree"`}),` widget is designed for hierarchical data browsers (such as file explorers, outlines, or permission pickers) with arrow-key roving focus. For primary website navigation, use `,n(a.a,{href:`/components/navigation-menu`,children:`Navigation Menu`}),` or nested links instead.`]}),`
`,e(a.li,{children:[e(a.strong,{children:[`Style rows on `,n(a.code,{children:`<Tree.ItemRow>`})]}),`: Apply hover, selection, and focus styles to `,n(a.code,{children:`<Tree.ItemRow>`}),` rather than `,n(a.code,{children:`<Tree.Item>`}),`. Because `,n(a.code,{children:`<Tree.Item>`}),` wraps both the row and its nested `,n(a.code,{children:`<Tree.Group>`}),`, styling `,n(a.code,{children:`<Tree.ItemRow>`}),` keeps state attributes (`,n(a.code,{children:`data-selected`}),`, `,n(a.code,{children:`data-disabled`}),`, `,n(a.code,{children:`data-open`}),`) scoped to that row without leaking to descendants.`]}),`
`,e(a.li,{children:[e(a.strong,{children:[`Choose between `,n(a.code,{children:`<Tree.ItemIndicator>`}),` and `,n(a.code,{children:`<Tree.ItemTrigger>`})]}),`: Render `,n(a.code,{children:`<Tree.ItemIndicator>`}),` directly when clicking anywhere on a branch row should toggle expansion (`,n(a.code,{children:`expandOnClick={true}`}),`, the default). When setting `,n(a.code,{children:`expandOnClick={false}`}),` so clicking a row only selects it, wrap `,n(a.code,{children:`<Tree.ItemIndicator>`}),` in `,n(a.code,{children:`<Tree.ItemTrigger>`}),` to provide a dedicated expand/collapse control.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Isolate inline row actions`}),`: Wrap secondary buttons or menus inside `,n(a.code,{children:`<Tree.ItemRow>`}),` with `,n(a.code,{children:`<Tree.ItemAction>`}),` so pointer interactions do not trigger row selection or branch expansion.`]}),`
`,e(a.li,{children:[e(a.strong,{children:[`Animating `,n(a.code,{children:`<Tree.Group>`})]}),`: Animate branch height using `,n(a.code,{children:`var(--tree-group-height)`}),` with `,n(a.code,{children:`overflow: hidden`}),`, setting `,n(a.code,{children:`height: 0`}),` on `,n(a.code,{children:`[data-starting-style]`}),` and `,n(a.code,{children:`[data-ending-style]`}),`. `,n(a.code,{children:`<Tree.Group>`}),` remains mounted until its closing animation completes.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import the component parts and compose custom full-width item rows inside `,n(a.code,{children:`Tree.Root`}),`'s `,n(a.code,{children:`children`}),` render function, passing explicit children to `,n(a.code,{children:`Tree.Group`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> renderItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tree</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ItemInstance</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Node</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemCheckbox</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemAction</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Files"</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Tree } from '@subf/ui/tree'

export default () => {
  const renderItem = (item: Tree.Root.ItemInstance<Node>) => (
    <Tree.Item item={item}>
      <Tree.ItemRow>
        <Tree.IndentGuide />
        <Tree.ItemTrigger>
          <Tree.ItemIndicator />
        </Tree.ItemTrigger>
        <Tree.ItemCheckbox />
        <Tree.ItemLabel />
        <Tree.ItemAction />
      </Tree.ItemRow>
      <Tree.Group>{renderItem}</Tree.Group>
    </Tree.Item>
  )

  return (
    <Tree.Root aria-label="Files" items={items}>
      {renderItem}
    </Tree.Root>
  )
}`,title:`Anatomy`}),`
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`expand-on-click`,children:`Expand on click`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`expandOnClick={false}`}),` and wrap `,n(a.code,{children:`Tree.ItemIndicator`}),` inside `,n(a.code,{children:`Tree.ItemTrigger`}),` so clicking an item row only selects it while clicking the trigger toggles branch expansion.`]}),`
`,n(s,{preview:n(gt,{}),title:`TreeExpandOnClick.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Tree } from '@subf/ui/tree'
import { createSignal } from 'solid-js'

interface FolderNode {
  id: string
  name: string
  children?: Array<FolderNode>
}

const FOLDERS: Array<FolderNode> = [
  {
    id: 'workspace',
    name: 'Workspace',
    children: [
      {
        id: 'packages',
        name: 'packages',
        children: [
          { id: 'core', name: 'core' },
          { id: 'ui', name: 'ui' },
        ],
      },
      { id: 'docs', name: 'docs' },
    ],
  },
  {
    id: 'scripts',
    name: 'scripts',
    children: [
      { id: 'build', name: 'build.mjs' },
      { id: 'release', name: 'release.mjs' },
    ],
  },
  { id: 'readme', name: 'README.md' },
]

export function TreeExpandOnClickDemo() {
  const [expandOnClick, setExpandOnClick] = createSignal(false)
  const [selected, setSelected] = createSignal<string | null>('workspace')

  const renderItem = (item: Tree.Root.ItemInstance<FolderNode>) => (
    <Tree.Item item={item} class="outline-none">
      <Tree.ItemRow class="flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white">
        <Tree.IndentGuide class="inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800" />
        <Tree.ItemTrigger class="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-neutral-500 hover:bg-neutral-200/80 hover:text-neutral-900 data-[leaf]:invisible dark:hover:bg-neutral-700/80 dark:hover:text-neutral-100">
          <Tree.ItemIndicator class="group inline-flex items-center justify-center">
            <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[open]:rotate-90" />
          </Tree.ItemIndicator>
        </Tree.ItemTrigger>
        <Tree.ItemLabel class="ml-1 truncate" />
      </Tree.ItemRow>
      <Tree.Group class="h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
        {renderItem}
      </Tree.Group>
    </Tree.Item>
  )

  return (
    <div class="flex w-full max-w-xs flex-col gap-3">
      <div>
        <button
          type="button"
          onClick={() => setExpandOnClick((prev) => !prev)}
          class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
        >
          expandOnClick: {String(expandOnClick())}
        </button>
      </div>

      <Tree.Root
        aria-label="Workspace folders"
        items={FOLDERS}
        expandOnClick={expandOnClick()}
        defaultExpandedValue={['workspace']}
        value={selected()}
        onValueChange={setSelected}
        class="w-full text-sm text-neutral-900 select-none dark:text-neutral-100"
      >
        {renderItem}
      </Tree.Root>

      <div class="text-xs text-neutral-500 dark:text-neutral-400">
        Selected: {selected() ?? 'none'}
      </div>
    </div>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> FolderNode</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  children</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FolderNode</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FOLDERS</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FolderNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'workspace'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Workspace'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        id: </span><span class="__shiki_141hbl">'packages'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        name: </span><span class="__shiki_141hbl">'packages'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">          { id: </span><span class="__shiki_141hbl">'core'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'core'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">          { id: </span><span class="__shiki_141hbl">'ui'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'ui'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'docs'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'docs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'scripts'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'scripts'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'build'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'build.mjs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'release'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'release.mjs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'readme'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'README.md'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TreeExpandOnClickDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">expandOnClick</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setExpandOnClick</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">selected</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSelected</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_141hbl">'workspace'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> renderItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tree</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ItemInstance</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FolderNode</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&#x26;]:outline-2 [:focus-visible>&#x26;]:-outline-offset-2 [:focus-visible>&#x26;]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&#x26;]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-neutral-500 hover:bg-neutral-200/80 hover:text-neutral-900 data-[leaf]:invisible dark:hover:bg-neutral-700/80 dark:hover:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[open]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1 truncate"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-xs flex-col gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setExpandOnClick</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">prev</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_1zt9fc">prev)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          expandOnClick: </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">String</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">expandOnClick</span><span class="__shiki_1zt9fc">())</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Workspace folders"</span></span>
<span class="line"><span class="__shiki_29s5v0">        items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FOLDERS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        expandOnClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">expandOnClick</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        defaultExpandedValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'workspace'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selected</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setSelected</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Selected: </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selected</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> 'none'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 4 4 4-4 4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`controlled`,children:`Controlled`}),`
`,e(a.p,{children:[`Control expansion and selection externally with `,n(a.code,{children:`expandedValue`}),` / `,n(a.code,{children:`onExpandedValueChange`}),` and `,n(a.code,{children:`value`}),` / `,n(a.code,{children:`onValueChange`}),`, or invoke imperative helpers via `,n(a.code,{children:`actionsRef`}),`.`]}),`
`,n(s,{preview:n(ot,{}),title:`TreeControlled.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Tree } from '@subf/ui/tree'
import type { TreeRootActions } from '@subf/ui/tree'
import { createSignal } from 'solid-js'

interface DocNode {
  id: string
  name: string
  children?: Array<DocNode>
}

const DOCS: Array<DocNode> = [
  {
    id: 'guides',
    name: 'Guides',
    children: [
      { id: 'getting-started', name: 'Getting Started' },
      { id: 'styling', name: 'Styling' },
    ],
  },
  {
    id: 'components',
    name: 'Components',
    children: [
      { id: 'accordion', name: 'Accordion' },
      { id: 'tree', name: 'Tree' },
    ],
  },
]

export function TreeControlledDemo() {
  const [expandedValue, setExpandedValue] = createSignal<Array<string>>(['guides'])
  const [value, setValue] = createSignal<string | null>('getting-started')
  let actions: TreeRootActions<DocNode> | undefined

  const renderItem = (item: Tree.Root.ItemInstance<DocNode>) => (
    <Tree.Item item={item} class="outline-none">
      <Tree.ItemRow class="flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white">
        <Tree.IndentGuide class="inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800" />
        <Tree.ItemIndicator class="group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible">
          <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[open]:rotate-90" />
        </Tree.ItemIndicator>
        <Tree.ItemLabel class="ml-1.5 truncate" />
      </Tree.ItemRow>
      <Tree.Group class="h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
        {renderItem}
      </Tree.Group>
    </Tree.Item>
  )

  return (
    <div class="flex w-full max-w-xs flex-col gap-3">
      <div class="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => actions?.expandAll()}
          class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
        >
          Expand all
        </button>
        <button
          type="button"
          onClick={() => actions?.collapseAll()}
          class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
        >
          Collapse all
        </button>
        <button
          type="button"
          onClick={() => setValue(null)}
          class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
        >
          Clear selection
        </button>
      </div>

      <Tree.Root
        aria-label="Documentation"
        items={DOCS}
        expandedValue={expandedValue()}
        onExpandedValueChange={setExpandedValue}
        value={value()}
        onValueChange={setValue}
        actionsRef={(instance) => {
          actions = instance
        }}
        class="w-full text-sm text-neutral-900 select-none dark:text-neutral-100"
      >
        {renderItem}
      </Tree.Root>

      <div class="flex flex-col gap-0.5 text-xs text-neutral-500 dark:text-neutral-400">
        <div>Selected: {value() ?? 'none'}</div>
        <div>Expanded: {expandedValue().length > 0 ? expandedValue().join(', ') : 'none'}</div>
      </div>
    </div>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { TreeRootActions } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> DocNode</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  children</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DocNode</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> DOCS</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DocNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'guides'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Guides'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'getting-started'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Getting Started'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'styling'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Styling'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'components'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Components'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'accordion'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Accordion'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'tree'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Tree'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TreeControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">expandedValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setExpandedValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([</span><span class="__shiki_141hbl">'guides'</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_141hbl">'getting-started'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> actions</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> TreeRootActions</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DocNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">|</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> renderItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tree</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ItemInstance</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DocNode</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&#x26;]:outline-2 [:focus-visible>&#x26;]:-outline-offset-2 [:focus-visible>&#x26;]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&#x26;]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[open]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 truncate"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-xs flex-col gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> actions?.</span><span class="__shiki_27bdsv">expandAll</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Expand all</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> actions?.</span><span class="__shiki_27bdsv">collapseAll</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Collapse all</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setValue</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Clear selection</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Documentation"</span></span>
<span class="line"><span class="__shiki_29s5v0">        items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">DOCS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        expandedValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">expandedValue</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onExpandedValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setExpandedValue</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setValue</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        actionsRef</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">instance</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          actions </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> instance</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-0.5 text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">>Selected: </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> 'none'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">>Expanded: </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">expandedValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_27bdsv"> expandedValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">join</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">', '</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> 'none'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 4 4 4-4 4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`selectionMode="multiple"`}),` to narrow `,n(a.code,{children:`value`}),` and `,n(a.code,{children:`onValueChange`}),` to `,n(a.code,{children:`string[]`}),`, enabling `,n(a.code,{children:`Cmd/Ctrl+Click`}),`, `,n(a.code,{children:`Shift+Click`}),`, and `,n(a.code,{children:`Cmd/Ctrl+A`}),`. Combine with `,n(a.code,{children:`expandOnClick={false}`}),` and `,n(a.code,{children:`Tree.ItemTrigger`}),` so clicking a row selects it while only clicking the trigger toggles expansion.`]}),`
`,n(s,{preview:n(kt,{}),title:`TreeMultiple.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Tree } from '@subf/ui/tree'
import { createSignal } from 'solid-js'

interface TeamNode {
  id: string
  name: string
  children?: Array<TeamNode>
}

const TEAMS: Array<TeamNode> = [
  {
    id: 'engineering',
    name: 'Engineering',
    children: [
      { id: 'frontend', name: 'Frontend' },
      { id: 'backend', name: 'Backend' },
      { id: 'infra', name: 'Infrastructure' },
    ],
  },
  {
    id: 'design',
    name: 'Design',
    children: [
      { id: 'brand', name: 'Brand' },
      { id: 'product', name: 'Product' },
    ],
  },
]

export function TreeMultipleDemo() {
  const [selected, setSelected] = createSignal<Array<string>>(['frontend', 'product'])

  const renderItem = (item: Tree.Root.ItemInstance<TeamNode>) => (
    <Tree.Item item={item} class="outline-none">
      <Tree.ItemRow class="flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white">
        <Tree.IndentGuide class="inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800" />
        <Tree.ItemTrigger class="inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible">
          <Tree.ItemIndicator class="group inline-flex items-center justify-center">
            <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[open]:rotate-90" />
          </Tree.ItemIndicator>
        </Tree.ItemTrigger>
        <Tree.ItemLabel class="ml-1.5 truncate" />
      </Tree.ItemRow>
      <Tree.Group class="h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
        {renderItem}
      </Tree.Group>
    </Tree.Item>
  )

  return (
    <div class="flex w-full max-w-xs flex-col gap-3">
      <Tree.Root
        aria-label="Teams"
        items={TEAMS}
        selectionMode="multiple"
        expandOnClick={false}
        defaultExpandedValue={['engineering', 'design']}
        value={selected()}
        onValueChange={setSelected}
        class="w-full text-sm text-neutral-900 select-none dark:text-neutral-100"
      >
        {renderItem}
      </Tree.Root>

      <div class="flex flex-col gap-0.5 text-xs text-neutral-500 dark:text-neutral-400">
        <div>
          Selected ({selected().length}): {selected().join(', ') || 'none'}
        </div>
        <div>Use Cmd/Ctrl+Click, Shift+Click, or Cmd/Ctrl+A.</div>
      </div>
    </div>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> TeamNode</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  children</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">TeamNode</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TEAMS</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">TeamNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'engineering'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Engineering'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'frontend'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Frontend'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'backend'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Backend'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'infra'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Infrastructure'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'design'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Design'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'brand'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Brand'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'product'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Product'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TreeMultipleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">selected</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSelected</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([</span><span class="__shiki_141hbl">'frontend'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'product'</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> renderItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tree</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ItemInstance</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">TeamNode</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&#x26;]:outline-2 [:focus-visible>&#x26;]:-outline-offset-2 [:focus-visible>&#x26;]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&#x26;]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[open]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 truncate"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-xs flex-col gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Teams"</span></span>
<span class="line"><span class="__shiki_29s5v0">        items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TEAMS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        selectionMode</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"multiple"</span></span>
<span class="line"><span class="__shiki_29s5v0">        expandOnClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        defaultExpandedValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'engineering'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'design'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selected</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setSelected</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-0.5 text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Selected (</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selected</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">): </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selected</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">join</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">', '</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_141hbl"> 'none'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">>Use Cmd/Ctrl+Click, Shift+Click, or Cmd/Ctrl+A.&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 4 4 4-4 4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`cascading-checkboxes`,children:`Cascading checkboxes`}),`
`,e(a.p,{children:[`Enable `,n(a.code,{children:`checkable`}),` to expose `,n(a.code,{children:`aria-checked`}),` and render `,n(a.code,{children:`Tree.ItemCheckbox`}),`. By default `,n(a.code,{children:`checkCascade`}),` is `,n(a.code,{children:`true`}),`, so checking a branch checks its enabled descendants and derives `,n(a.code,{children:`indeterminate`}),` state on partially checked parents.`]}),`
`,n(s,{preview:n($e,{}),title:`TreeCheckboxes.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Tree } from '@subf/ui/tree'
import { Match, Switch } from 'solid-js'

interface PermissionNode {
  id: string
  name: string
  children?: Array<PermissionNode>
}

const PERMISSIONS: Array<PermissionNode> = [
  {
    id: 'repo',
    name: 'Repository',
    children: [
      { id: 'repo:read', name: 'Read' },
      { id: 'repo:write', name: 'Write' },
      { id: 'repo:admin', name: 'Admin' },
    ],
  },
  {
    id: 'issues',
    name: 'Issues',
    children: [
      { id: 'issues:read', name: 'Read' },
      { id: 'issues:write', name: 'Write' },
    ],
  },
]

export function TreeCheckboxesDemo() {
  const renderItem = (item: Tree.Root.ItemInstance<PermissionNode>) => (
    <Tree.Item item={item} class="outline-none">
      <Tree.ItemRow class="flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:[:focus-visible>&]:outline-white">
        <Tree.IndentGuide class="inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800" />
        <Tree.ItemTrigger class="inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible">
          <Tree.ItemIndicator class="group inline-flex items-center justify-center">
            <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[open]:rotate-90" />
          </Tree.ItemIndicator>
        </Tree.ItemTrigger>
        <Tree.ItemCheckbox class="ml-1.5 inline-flex size-4 shrink-0 items-center justify-center rounded-xs border border-neutral-400 bg-white text-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-950 dark:data-[checked]:border-white dark:data-[checked]:bg-white dark:data-[indeterminate]:border-white dark:data-[indeterminate]:bg-white">
          <Switch>
            <Match when={item.checkedState === 'checked'}>
              <CheckIcon class="size-3" />
            </Match>
            <Match when={item.checkedState === 'indeterminate'}>
              <MinusIcon class="size-3" />
            </Match>
          </Switch>
        </Tree.ItemCheckbox>
        <Tree.ItemLabel class="ml-2 truncate" />
      </Tree.ItemRow>
      <Tree.Group class="h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
        {renderItem}
      </Tree.Group>
    </Tree.Item>
  )

  return (
    <Tree.Root
      aria-label="Permissions"
      items={PERMISSIONS}
      defaultExpandedValue={['repo', 'issues']}
      defaultCheckedValue={['repo:read', 'issues']}
      checkable
      class="w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100"
    >
      {renderItem}
    </Tree.Root>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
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
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m3 8.5 3.5 3.5 6.5-8" />
    </svg>
  )
}

function MinusIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="M3.5 8h9" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Match, Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> PermissionNode</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  children</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">PermissionNode</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> PERMISSIONS</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">PermissionNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'repo'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Repository'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'repo:read'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Read'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'repo:write'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Write'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'repo:admin'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Admin'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'issues'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Issues'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'issues:read'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Read'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'issues:write'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Write'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TreeCheckboxesDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> renderItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tree</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ItemInstance</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">PermissionNode</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 [:focus-visible>&#x26;]:outline-2 [:focus-visible>&#x26;]:-outline-offset-2 [:focus-visible>&#x26;]:outline-neutral-950 dark:hover:bg-neutral-800 dark:[:focus-visible>&#x26;]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[open]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemCheckbox</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 inline-flex size-4 shrink-0 items-center justify-center rounded-xs border border-neutral-400 bg-white text-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-950 dark:data-[checked]:border-white dark:data-[checked]:bg-white dark:data-[indeterminate]:border-white dark:data-[indeterminate]:bg-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.checkedState </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'checked'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.checkedState </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'indeterminate'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">MinusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemCheckbox</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-2 truncate"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Permissions"</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PERMISSIONS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultExpandedValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'repo'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'issues'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultCheckedValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'repo:read'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'issues'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      checkable</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 4 4 4-4 4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m3 8.5 3.5 3.5 6.5-8"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> MinusIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M3.5 8h9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`lazy-loading`,children:`Lazy loading`}),`
`,e(a.p,{children:[`Provide `,n(a.code,{children:`loadChildren`}),` and `,n(a.code,{children:`isItemLeaf`}),` to load branch children asynchronously when a branch is opened.`]}),`
`,n(s,{preview:n(Ct,{}),title:`TreeLazyLoad.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Tree } from '@subf/ui/tree'
import { Match, Switch } from 'solid-js'

interface RemoteNode {
  id: string
  name: string
  isLeaf?: boolean
}

const ROOT_NODES: Array<RemoteNode> = [
  { id: 'packages', name: 'packages' },
  { id: 'scripts', name: 'scripts' },
  { id: 'package.json', name: 'package.json', isLeaf: true },
]

const REMOTE_CHILDREN: Record<string, Array<RemoteNode>> = {
  packages: [
    { id: 'packages/core', name: 'core' },
    { id: 'packages/utils', name: 'utils' },
  ],
  'packages/core': [
    { id: 'packages/core/index.ts', name: 'index.ts', isLeaf: true },
    { id: 'packages/core/tree.ts', name: 'tree.ts', isLeaf: true },
  ],
  'packages/utils': [{ id: 'packages/utils/format.ts', name: 'format.ts', isLeaf: true }],
  scripts: [
    { id: 'scripts/build.ts', name: 'build.ts', isLeaf: true },
    { id: 'scripts/release.ts', name: 'release.ts', isLeaf: true },
  ],
}

async function fetchChildren(node: RemoteNode): Promise<ReadonlyArray<RemoteNode>> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 600)
  })
  return REMOTE_CHILDREN[node.id] ?? []
}

export function TreeLazyLoadDemo() {
  const renderItem = (item: Tree.Root.ItemInstance<RemoteNode>) => (
    <Tree.Item item={item} class="outline-none">
      <Tree.ItemRow class="flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white">
        <Tree.IndentGuide class="inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800" />
        <Tree.ItemIndicator class="group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible">
          <Switch
            fallback={
              <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[open]:rotate-90" />
            }
          >
            <Match when={item.loading}>
              <SpinnerIcon class="size-3.5 animate-spin" />
            </Match>
          </Switch>
        </Tree.ItemIndicator>
        <Tree.ItemLabel class="ml-1.5 truncate" />
      </Tree.ItemRow>
      <Tree.Group class="h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
        {renderItem}
      </Tree.Group>
    </Tree.Item>
  )

  return (
    <Tree.Root
      aria-label="Remote repository"
      items={ROOT_NODES}
      isItemLeaf={(node) => node.isLeaf === true}
      loadChildren={fetchChildren}
      class="w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100"
    >
      {renderItem}
    </Tree.Root>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  )
}

function SpinnerIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Match, Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> RemoteNode</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  isLeaf</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> boolean</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ROOT_NODES</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">RemoteNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'packages'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'packages'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'scripts'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'scripts'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'package.json'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'package.json'</span><span class="__shiki_1zt9fc">, isLeaf: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> REMOTE_CHILDREN</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Record</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">RemoteNode</span><span class="__shiki_1zt9fc">>> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  packages: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { id: </span><span class="__shiki_141hbl">'packages/core'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'core'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { id: </span><span class="__shiki_141hbl">'packages/utils'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'utils'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ],</span></span>
<span class="line"><span class="__shiki_141hbl">  'packages/core'</span><span class="__shiki_1zt9fc">: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { id: </span><span class="__shiki_141hbl">'packages/core/index.ts'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'index.ts'</span><span class="__shiki_1zt9fc">, isLeaf: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { id: </span><span class="__shiki_141hbl">'packages/core/tree.ts'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'tree.ts'</span><span class="__shiki_1zt9fc">, isLeaf: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ],</span></span>
<span class="line"><span class="__shiki_141hbl">  'packages/utils'</span><span class="__shiki_1zt9fc">: [{ id: </span><span class="__shiki_141hbl">'packages/utils/format.ts'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'format.ts'</span><span class="__shiki_1zt9fc">, isLeaf: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> }],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  scripts: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { id: </span><span class="__shiki_141hbl">'scripts/build.ts'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'build.ts'</span><span class="__shiki_1zt9fc">, isLeaf: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { id: </span><span class="__shiki_141hbl">'scripts/release.ts'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'release.ts'</span><span class="__shiki_1zt9fc">, isLeaf: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> fetchChildren</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">node</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> RemoteNode</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Promise</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ReadonlyArray</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">RemoteNode</span><span class="__shiki_1zt9fc">>> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  await</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">void</span><span class="__shiki_1zt9fc">>((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTimeout</span><span class="__shiki_1zt9fc">(resolve, </span><span class="__shiki_1xjoh3">600</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1xjoh3"> REMOTE_CHILDREN</span><span class="__shiki_1zt9fc">[node.id] </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1zt9fc"> []</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TreeLazyLoadDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> renderItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tree</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ItemInstance</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">RemoteNode</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&#x26;]:outline-2 [:focus-visible>&#x26;]:-outline-offset-2 [:focus-visible>&#x26;]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&#x26;]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Switch</span></span>
<span class="line"><span class="__shiki_29s5v0">            fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[open]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1lq1vq">            }</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.loading</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">SpinnerIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 animate-spin"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 truncate"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Remote repository"</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ROOT_NODES</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      isItemLeaf</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">node</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> node.isLeaf </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> true</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      loadChildren</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">fetchChildren</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 4 4 4-4 4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> SpinnerIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M21 12a9 9 0 1 1-6.219-8.56"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`disabled`,children:`Disabled`}),`
`,e(a.p,{children:[`Disable individual items via `,n(a.code,{children:`item.disabled`}),` (or `,n(a.code,{children:`isItemDisabled`}),`) or disable the entire tree with `,n(a.code,{children:`disabled`}),` on `,n(a.code,{children:`Tree.Root`}),`. Disabled items are skipped during keyboard navigation.`]}),`
`,n(s,{preview:n(dt,{}),title:`TreeDisabled.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Tree } from '@subf/ui/tree'
import { createSignal } from 'solid-js'

interface SettingNode {
  id: string
  name: string
  disabled?: boolean
  children?: Array<SettingNode>
}

const SETTINGS: Array<SettingNode> = [
  {
    id: 'workspace',
    name: 'Workspace',
    children: [
      { id: 'general', name: 'General' },
      { id: 'billing', name: 'Billing (Admin only)', disabled: true },
      { id: 'members', name: 'Members' },
    ],
  },
  {
    id: 'security',
    name: 'Security (Locked)',
    disabled: true,
    children: [{ id: 'sso', name: 'SSO' }],
  },
  { id: 'notifications', name: 'Notifications' },
]

export function TreeDisabledDemo() {
  const [disabled, setDisabled] = createSignal(false)

  const renderItem = (item: Tree.Root.ItemInstance<SettingNode>) => (
    <Tree.Item item={item} class="outline-none">
      <Tree.ItemRow class="group/row flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:hover:bg-transparent data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[disabled]:hover:bg-transparent dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white">
        <Tree.IndentGuide class="inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800" />
        <Tree.ItemIndicator class="group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[disabled]:opacity-40 data-[leaf]:invisible">
          <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[open]:rotate-90" />
        </Tree.ItemIndicator>
        <Tree.ItemLabel class="ml-1.5 truncate group-data-[disabled]/row:opacity-40" />
      </Tree.ItemRow>
      <Tree.Group class="h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
        {renderItem}
      </Tree.Group>
    </Tree.Item>
  )

  return (
    <div class="flex w-full max-w-xs flex-col gap-3">
      <div>
        <button
          type="button"
          onClick={() => setDisabled((prev) => !prev)}
          class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
        >
          {disabled() ? 'Enable tree' : 'Disable entire tree'}
        </button>
      </div>

      <Tree.Root
        aria-label="Settings"
        items={SETTINGS}
        defaultExpandedValue={['workspace']}
        disabled={disabled()}
        class="w-full text-sm text-neutral-900 select-none dark:text-neutral-100"
      >
        {renderItem}
      </Tree.Root>
    </div>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> SettingNode</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  disabled</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> boolean</span></span>
<span class="line"><span class="__shiki_2c9pt5">  children</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SettingNode</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SETTINGS</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SettingNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'workspace'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Workspace'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'general'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'General'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'billing'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Billing (Admin only)'</span><span class="__shiki_1zt9fc">, disabled: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { id: </span><span class="__shiki_141hbl">'members'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Members'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'security'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Security (Locked)'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    disabled: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    children: [{ id: </span><span class="__shiki_141hbl">'sso'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'SSO'</span><span class="__shiki_1zt9fc"> }],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'notifications'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Notifications'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TreeDisabledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">disabled</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setDisabled</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> renderItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tree</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ItemInstance</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SettingNode</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group/row flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:hover:bg-transparent data-[selected]:bg-neutral-200 [:focus-visible>&#x26;]:outline-2 [:focus-visible>&#x26;]:-outline-offset-2 [:focus-visible>&#x26;]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[disabled]:hover:bg-transparent dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&#x26;]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[disabled]:opacity-40 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[open]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 truncate group-data-[disabled]/row:opacity-40"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-xs flex-col gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setDisabled</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">prev</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_1zt9fc">prev)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_27bdsv">disabled</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Enable tree'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Disable entire tree'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Settings"</span></span>
<span class="line"><span class="__shiki_29s5v0">        items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SETTINGS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        defaultExpandedValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'workspace'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        disabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">disabled</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">renderItem</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 4 4 4-4 4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`virtualized`,children:`Virtualized`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`virtualized`}),` on `,n(a.code,{children:`Tree.Root`}),` and read `,n(a.code,{children:`Tree.useFlattenedItems()`}),` inside custom JSX children to render large trees with any external virtualizer (such as `,n(a.code,{children:`@tanstack/virtual-core`}),`). Use `,n(a.code,{children:`onItemFocused`}),` to scroll keyboard-focused items into view.`]}),`
`,n(s,{preview:n(Rt,{}),title:`TreeVirtualized.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Tree } from '@subf/ui/tree'
import {
  Virtualizer,
  elementScroll,
  observeElementOffset,
  observeElementRect,
} from '@tanstack/virtual-core'
import type { VirtualItem } from '@tanstack/virtual-core'
import {
  For,
  Match,
  Show,
  Switch,
  createEffect,
  createMemo,
  createSignal,
  createStore,
  flush,
  onSettled,
  reconcile,
} from 'solid-js'

type DemoVirtualizer = ReturnType<typeof createVirtualizer>

interface VirtualNode {
  id: string
  name: string
  children?: Array<VirtualNode>
}

const GROUPS: Array<VirtualNode> = Array.from({ length: 200 }, (_, group) => ({
  id: \`group-\${group}\`,
  name: \`Group \${group + 1}\`,
  children: Array.from({ length: 50 }, (_, index) => ({
    id: \`group-\${group}-item-\${index}\`,
    name: \`Item \${group + 1}.\${index + 1}\`,
  })),
}))

export function TreeVirtualizedDemo(): JSX.Element {
  const [scrollElement, setScrollElement] = createSignal<HTMLDivElement | null>(null)
  let virtualizer: DemoVirtualizer | null = null

  return (
    <div class="w-full max-w-xs space-y-2">
      <Tree.Root
        virtualized
        aria-label="Ten thousand rows"
        items={GROUPS}
        defaultExpandedValue={['group-0']}
        ref={(el) => setScrollElement(el)}
        onItemFocused={(_item, { index }) => {
          if (index >= 0) {
            virtualizer?.scrollToIndex(index)
          }
        }}
        class="h-72 overflow-auto border border-neutral-200 p-1 text-sm text-neutral-900 select-none dark:border-neutral-800 dark:text-neutral-100"
      >
        <VirtualizedTreeBody
          scrollElement={scrollElement}
          onVirtualizer={(v) => {
            virtualizer = v
          }}
        />
      </Tree.Root>
      <p class="text-xs text-neutral-500 dark:text-neutral-400">
        Expand any group to flatten its 50 children into the same virtualized list.
      </p>
    </div>
  )
}

function VirtualizedTreeBody(props: {
  scrollElement: () => HTMLDivElement | null
  onVirtualizer: (virtualizer: DemoVirtualizer | null) => void
}) {
  const flattened = createMemo(() => Tree.useFlattenedItems<VirtualNode>())

  const virtualizer = createVirtualizer({
    count: () => flattened().length,
    getScrollElement: () => props.scrollElement(),
    estimateSize: () => 28,
    overscan: 8,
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
    <div
      role="presentation"
      class="relative w-full"
      style={{ height: \`\${virtualizer.totalSize()}px\` }}
    >
      <For each={virtualizer.virtualItems}>
        {(virtualItem) => {
          const item = () => flattened()[virtualItem.index]
          return (
            <Show when={item()}>
              {(resolvedItem) => (
                <Tree.Item
                  item={resolvedItem()}
                  data-index={virtualItem.index}
                  ref={virtualizer.measureElement}
                  class="outline-none"
                  style={{
                    position: 'absolute',
                    top: '0px',
                    left: '0px',
                    width: '100%',
                    height: \`\${virtualItem.size}px\`,
                    transform: \`translateY(\${virtualItem.start}px)\`,
                  }}
                >
                  <Tree.ItemRow class="flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white">
                    <Tree.IndentGuide class="inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800" />
                    <Tree.ItemIndicator class="group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible">
                      <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[open]:rotate-90" />
                    </Tree.ItemIndicator>
                    <Switch fallback={<FileIcon class="ml-1.5 size-4 shrink-0 text-neutral-500" />}>
                      <Match when={!resolvedItem().leaf && resolvedItem().open}>
                        <FolderOpenIcon class="ml-1.5 size-4 shrink-0 text-neutral-500" />
                      </Match>
                      <Match when={!resolvedItem().leaf}>
                        <FolderIcon class="ml-1.5 size-4 shrink-0 text-neutral-500" />
                      </Match>
                    </Switch>
                    <Tree.ItemLabel class="ml-1.5 truncate" />
                  </Tree.ItemRow>
                </Tree.Item>
              )}
            </Show>
          )
        }}
      </For>
    </div>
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

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  )
}

function FolderIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.38a1.5 1.5 0 0 1 1.06.44l.87.87c.28.28.66.44 1.06.44H12.5A1.5 1.5 0 0 1 14 6.25v5.25A1.5 1.5 0 0 1 12.5 13h-9A1.5 1.5 0 0 1 2 11.5v-7Z" />
    </svg>
  )
}

function FolderOpenIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="M2 11.5v-7A1.5 1.5 0 0 1 3.5 3h2.38a1.5 1.5 0 0 1 1.06.44l.87.87c.28.28.66.44 1.06.44H12.5A1.5 1.5 0 0 1 14 6.25V7" />
      <path d="M2 11.5 3.6 7.4A1 1 0 0 1 4.53 6.75h9.2a.75.75 0 0 1 .72.97l-1.35 4.28A1.5 1.5 0 0 1 11.67 13H3.5A1.5 1.5 0 0 1 2 11.5Z" />
    </svg>
  )
}

function FileIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      {...props}
      class={['block', props.class]}
    >
      <path d="M4.5 2h4.75L12.5 5.25V13a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z" />
      <path d="M9 2v3.5h3.5" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Virtualizer,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  elementScroll,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  observeElementOffset,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  observeElementRect,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@tanstack/virtual-core'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { VirtualItem } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@tanstack/virtual-core'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  For,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Match,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Show,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Switch,</span></span>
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
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> VirtualNode</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  children</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">VirtualNode</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> GROUPS</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">VirtualNode</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">200</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> ({</span></span>
<span class="line"><span class="__shiki_1zt9fc">  id: </span><span class="__shiki_141hbl">\`group-\${</span><span class="__shiki_1zt9fc">group</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  name: </span><span class="__shiki_141hbl">\`Group \${</span><span class="__shiki_1zt9fc">group</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  children: Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">50</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> ({</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">\`group-\${</span><span class="__shiki_1zt9fc">group</span><span class="__shiki_141hbl">}-item-\${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">\`Item \${</span><span class="__shiki_1zt9fc">group</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">}.\${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })),</span></span>
<span class="line"><span class="__shiki_1zt9fc">}))</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TreeVirtualizedDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">scrollElement</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setScrollElement</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">HTMLDivElement</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> virtualizer</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> DemoVirtualizer</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-xs space-y-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        virtualized</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Ten thousand rows"</span></span>
<span class="line"><span class="__shiki_29s5v0">        items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">GROUPS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        defaultExpandedValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'group-0'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        ref</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">el</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setScrollElement</span><span class="__shiki_1zt9fc">(el)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onItemFocused</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">_item</span><span class="__shiki_1zt9fc">, { </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          if</span><span class="__shiki_1zt9fc"> (index </span><span class="__shiki_1k5ro0">>=</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">            virtualizer?.</span><span class="__shiki_27bdsv">scrollToIndex</span><span class="__shiki_1zt9fc">(index)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-72 overflow-auto border border-neutral-200 p-1 text-sm text-neutral-900 select-none dark:border-neutral-800 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">VirtualizedTreeBody</span></span>
<span class="line"><span class="__shiki_29s5v0">          scrollElement</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">scrollElement</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onVirtualizer</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">v</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">            virtualizer </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> v</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Expand any group to flatten its 50 children into the same virtualized list.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> VirtualizedTreeBody</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">  scrollElement</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_11u7pd"> HTMLDivElement</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_27bdsv">  onVirtualizer</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">virtualizer</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> DemoVirtualizer</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> void</span></span>
<span class="line"><span class="__shiki_1zt9fc">}) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> flattened</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> Tree.</span><span class="__shiki_27bdsv">useFlattenedItems</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">VirtualNode</span><span class="__shiki_1zt9fc">>())</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> virtualizer</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createVirtualizer</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_27bdsv">    count</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> flattened</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">    getScrollElement</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> props.</span><span class="__shiki_27bdsv">scrollElement</span><span class="__shiki_1zt9fc">(),</span></span>
<span class="line"><span class="__shiki_27bdsv">    estimateSize</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> 28</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    overscan: </span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1zt9fc">,</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span></span>
<span class="line"><span class="__shiki_29s5v0">      role</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"presentation"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative w-full"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ height: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">virtualizer</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">totalSize</span><span class="__shiki_141hbl">()</span><span class="__shiki_141hbl">}px\`</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualizer.virtualItems</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">virtualItem</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          const</span><span class="__shiki_27bdsv"> item</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> flattened</span><span class="__shiki_1zt9fc">()[virtualItem.index]</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">item</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">resolvedItem</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">resolvedItem</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  data-index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualItem.index</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  ref</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualizer.measureElement</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    position: </span><span class="__shiki_141hbl">'absolute'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    top: </span><span class="__shiki_141hbl">'0px'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    left: </span><span class="__shiki_141hbl">'0px'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    width: </span><span class="__shiki_141hbl">'100%'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    height: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">virtualItem</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">size</span><span class="__shiki_141hbl">}px\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    transform: </span><span class="__shiki_141hbl">\`translateY(\${</span><span class="__shiki_1zt9fc">virtualItem</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">start</span><span class="__shiki_141hbl">}px)\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&#x26;]:outline-2 [:focus-visible>&#x26;]:-outline-offset-2 [:focus-visible>&#x26;]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&#x26;]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Tree.IndentGuide</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[open]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">FileIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_27bdsv">resolvedItem</span><span class="__shiki_1zt9fc">().leaf </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_27bdsv"> resolvedItem</span><span class="__shiki_1zt9fc">().open</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">FolderOpenIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_27bdsv">resolvedItem</span><span class="__shiki_1zt9fc">().leaf</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">FolderIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-1.5 truncate"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m6 4 4 4-4 4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FolderIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2 4.5A1.5 1.5 0 0 1 3.5 3h2.38a1.5 1.5 0 0 1 1.06.44l.87.87c.28.28.66.44 1.06.44H12.5A1.5 1.5 0 0 1 14 6.25v5.25A1.5 1.5 0 0 1 12.5 13h-9A1.5 1.5 0 0 1 2 11.5v-7Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FolderOpenIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2 11.5v-7A1.5 1.5 0 0 1 3.5 3h2.38a1.5 1.5 0 0 1 1.06.44l.87.87c.28.28.66.44 1.06.44H12.5A1.5 1.5 0 0 1 14 6.25V7"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2 11.5 3.6 7.4A1 1 0 0 1 4.53 6.75h9.2a.75.75 0 0 1 .72.97l-1.35 4.28A1.5 1.5 0 0 1 11.67 13H3.5A1.5 1.5 0 0 1 2 11.5Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FileIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M4.5 2h4.75L12.5 5.25V13a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M9 2v3.5h3.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`item`,children:`Item`}),`
`,n($.Item,{}),`
`,n(a.h3,{id:`item-row`,children:`ItemRow`}),`
`,n($.ItemRow,{}),`
`,n(a.h3,{id:`indent-guide`,children:`IndentGuide`}),`
`,n($.IndentGuide,{}),`
`,n(a.h3,{id:`group`,children:`Group`}),`
`,n($.Group,{}),`
`,n(a.h3,{id:`item-trigger`,children:`ItemTrigger`}),`
`,n($.ItemTrigger,{}),`
`,n(a.h3,{id:`item-indicator`,children:`ItemIndicator`}),`
`,n($.ItemIndicator,{}),`
`,n(a.h3,{id:`item-checkbox`,children:`ItemCheckbox`}),`
`,n($.ItemCheckbox,{}),`
`,n(a.h3,{id:`item-label`,children:`ItemLabel`}),`
`,n($.ItemLabel,{}),`
`,n(a.h3,{id:`item-action`,children:`ItemAction`}),`
`,n($.ItemAction,{})]})}function Kt(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(Gt,e)})):Gt(e)}function qt(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Jt=e=>n(Kt,Object.assign({frontmatter:Xt,headings:Zt,routePath:`/components/tree`,path:`components/tree/index`},e)),Yt={info:{title:`Tree`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,section:`Components`},metadata:{title:`Tree — @subf/ui`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,meta:[{property:`og:title`,content:`Tree — @subf/ui`},{property:`og:description`,content:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`},{property:`og:url`,content:`https://ui.subf.dev/components/tree`},{name:`twitter:title`,content:`Tree — @subf/ui`},{name:`twitter:description`,content:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/tree`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/tree`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/tree.md`}]}},Xt={title:`Tree`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,section:`Components`,package:`@subf/ui/tree`},Zt=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Expand on click`,slug:`expand-on-click`},{depth:3,text:`Controlled`,slug:`controlled`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Cascading checkboxes`,slug:`cascading-checkboxes`},{depth:3,text:`Lazy loading`,slug:`lazy-loading`},{depth:3,text:`Disabled`,slug:`disabled`},{depth:3,text:`Virtualized`,slug:`virtualized`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemRow`,slug:`item-row`},{depth:3,text:`IndentGuide`,slug:`indent-guide`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`ItemTrigger`,slug:`item-trigger`},{depth:3,text:`ItemIndicator`,slug:`item-indicator`},{depth:3,text:`ItemCheckbox`,slug:`item-checkbox`},{depth:3,text:`ItemLabel`,slug:`item-label`},{depth:3,text:`ItemAction`,slug:`item-action`}];export{Jt as default,Xt as frontmatter,Zt as headings,Yt as route};