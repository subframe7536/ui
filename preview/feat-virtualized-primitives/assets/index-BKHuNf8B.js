import{a as e,o as t,s as n,t as r}from"./mdx-components-DqEE0gln.js";import{$ as i,D as a,G as o,I as s,J as c,M as l,Mt as u,Q as d,U as f,X as p,d as m,et as h,ft as g,g as _,h as v,j as y,lt as b,q as x,rt as S,ut as C,w,z as T}from"./base-B64p495L.js";import{t as E}from"./createTypes-BZjX-te2.js";import{t as D}from"./create-context-provider-DpGELmUU.js";import{a as O,n as k,r as A}from"./CollapsiblePanel-C6IZwF8M.js";import{t as j}from"./render-BXvV9AM4.js";import{t as M}from"./events-BSruqs-s.js";import{n as ee}from"./direction-context-D5ktl5cs.js";import{n as te,t as ne}from"./event-details-bAch4_7V.js";import{t as re}from"./event-listener-DF01zb1S.js";import{t as N}from"./reasons-9a1L_1WR.js";import{t as ie}from"./typeahead-BOOFtHmZ.js";import{t as ae}from"./controllable-value-Dl3i6cHN.js";var[P,F]=D(`Tree.Item`),[I,oe]=D(`Tree.Root`),L=`--tree-group-height`,se=`--tree-group-width`;function R(e){let t=oe(),n=F(),r=()=>e.hiddenUntilFound??t.hiddenUntilFound(),i=()=>e.keepMounted??t.keepMounted(),o=O({open:()=>n.item.open,defaultOpen:()=>!1,disabled:()=>n.item.disabled,onOpenChange:e=>{e?n.item.expand():n.item.collapse()}}),s=k({context:o,id:()=>e.id,hiddenUntilFound:r,keepMounted:i,heightVar:L,resetDimensionsOnIdle:!0}),c=()=>!t.virtualized()&&n.item.hasChildren&&s.shouldRender(),l={get open(){return o.open()},get disabled(){return o.disabled()},get transitionStatus(){return o.transitionStatus()}},u=C(e,`keepMounted`,`hiddenUntilFound`,`ref`,`children`),d=()=>{let t=e.children;return typeof t==`function`?p(f,{get each(){return n.item.children},children:e=>t(e)}):t};return a(()=>a(()=>!!c())()?p(j,b({defaultTag:`div`,state:l,role:`group`,get hidden(){return a(()=>!!s.isHidden())()?!r()||`until-found`:void 0}},u,{get baseStyle(){return A(L,se,s.dimensions())},get"data-open"(){return o.open()?``:void 0},get"data-closed"(){return o.open()?void 0:``},get"data-disabled"(){return o.disabled()?``:void 0},get"data-starting-style"(){return o.transitionStatus()===`starting`||s.persistStartingStyle()?``:void 0},get"data-ending-style"(){return o.transitionStatus()===`ending`?``:void 0},ref:[e.ref,e=>s.setPanelEl(e)],get children(){return d()}})):void 0)}function z(e){let t=F(),n=i(()=>Array.from({length:Math.max(0,t.item.level-1)},(e,t)=>t)),r=C(e,`children`);return p(f,{get each(){return n()},children:n=>p(j,b({defaultTag:`span`,state:{get level(){return t.item.level},depth:n,get open(){return t.item.open},get selected(){return t.item.selected},get disabled(){return t.item.disabled},get leaf(){return t.item.leaf}},"aria-hidden":`true`},r,{"data-tree-indent-guide":``,"data-depth":n,get"data-level"(){return t.item.level},get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-selected"(){return t.item.selected?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get children(){return e.children}}))})}function ce(e){let t=oe(),n=F(),r=()=>e.nativeButton!==!1,i=()=>n.item.checkedState===`checked`,o=()=>n.item.checkedState===`indeterminate`,s=()=>n.item.checkedState===`unchecked`,c={get checkedState(){return n.item.checkedState},get checked(){return i()},get indeterminate(){return o()},get disabled(){return n.item.disabled}},l=e=>{e.preventDefault(),t.state.setChecked(n.item.value,!i(),e)},u=C(e,`nativeButton`,`onClick`,`children`);return a(()=>a(()=>!!t.state.options.checkable())()?p(j,b({defaultTag:`button`,state:c,get type(){return r()?`button`:void 0}},u,{"aria-hidden":`true`,tabindex:-1,get disabled(){return a(()=>!!r())()&&n.item.disabled||void 0},"data-tree-checkbox":``,get"data-checked"(){return i()?``:void 0},get"data-unchecked"(){return s()?``:void 0},get"data-indeterminate"(){return o()?``:void 0},get"data-disabled"(){return n.item.disabled?``:void 0},get onClick(){return M(e.onClick,l)},get children(){return e.children}})):void 0)}function B(e){let t=F(),n={get open(){return t.item.open},get leaf(){return t.item.leaf},get loading(){return t.item.loading},get disabled(){return t.item.disabled}},r=C(e,`children`);return p(j,b({defaultTag:`span`,state:n},r,{"aria-hidden":`true`,get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-leaf"(){return t.item.leaf?``:void 0},get"data-loading"(){return t.item.loading?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get children(){return e.children}}))}function V(e){let t=F(),n={get selected(){return t.item.selected},get disabled(){return t.item.disabled},get open(){return t.item.open}},r=C(e,`children`);return p(j,b({defaultTag:`span`,state:n},r,{get children(){return p(x,{get when(){return e.children!==void 0},get fallback(){return t.item.label},get children(){return e.children}})}}))}function H(e){let t=F(),n={get level(){return t.item.level},get open(){return t.item.open},get selected(){return t.item.selected},get checkedState(){return t.item.checkedState},get disabled(){return t.item.disabled},get leaf(){return t.item.leaf},get loading(){return t.item.loading},get focused(){return t.item.focused}},r=C(e,`children`);return p(j,b({defaultTag:`div`,state:n},r,{get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-selected"(){return t.item.selected?``:void 0},get"data-checked"(){return t.item.checkedState===`checked`?``:void 0},get"data-indeterminate"(){return t.item.checkedState===`indeterminate`?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get"data-leaf"(){return t.item.leaf?``:void 0},get"data-loading"(){return t.item.loading?``:void 0},get"data-focused"(){return t.item.focused?``:void 0},get children(){return e.children}}))}function U(e){let t=F(),n={get open(){return t.item.open},get leaf(){return t.item.leaf},get loading(){return t.item.loading},get disabled(){return t.item.disabled}},r=e=>{e.preventDefault(),t.item.toggle()},i=C(e,`onClick`,`children`);return p(j,b({defaultTag:`span`,state:n},i,{"aria-hidden":`true`,"data-tree-trigger":``,get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-leaf"(){return t.item.leaf?``:void 0},get"data-loading"(){return t.item.loading?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get onClick(){return M(e.onClick,r)},get children(){return e.children}}))}var le=function(e){return e.level=`--tree-level`,e}({}),ue=`[data-tree-action]`,W=`a, button, input, select, textarea, label, [role="checkbox"], [data-tree-trigger], [data-tree-checkbox], ${ue}`,de=`button, input[type="checkbox"], input[type="radio"], [role="checkbox"], [role="radio"], [data-tree-trigger], [data-tree-checkbox]`;function fe(e){let t=e.currentTarget,n=e.target instanceof Element?e.target:null;if(!(t instanceof Element)||!n||n.closest(`[role="treeitem"]`)!==t)return!1;let r=n.closest(`[role="group"]`);return!r||!t.contains(r)}function G(e,t){let n=e.currentTarget,r=e.target instanceof Element?e.target.closest(t):null;return n instanceof Element&&!!r&&r!==n&&n.contains(r)}function K(e){let t=oe(),[n,r]=S();d(()=>[n(),e.item.value],([e,n])=>{if(e)return t.state.navigation.registerElement(n,e)});let i={get level(){return e.item.level},get open(){return e.item.open},get selected(){return e.item.selected},get checkedState(){return e.item.checkedState},get disabled(){return e.item.disabled},get leaf(){return e.item.leaf},get loading(){return e.item.loading},get focused(){return e.item.focused}},o=n=>{fe(n)&&!G(n,W)&&!e.item.disabled&&t.state.handleClick(n,e.item.value)},s=n=>{t.state.navigation.onKeyDown(n,e.item.value)},c=n=>{fe(n)&&!e.item.disabled&&t.state.setFocusedKey(e.item.value)},l=t=>{!fe(t)||e.item.disabled||G(t,ue)||(G(t,de)||!G(t,W)&&(t.detail>1||t.shiftKey))&&(t.preventDefault(),t.currentTarget instanceof HTMLElement&&t.currentTarget.focus())},u=C(e,`item`,`ref`,`onClick`,`onKeyDown`,`onFocusIn`,`onMouseDown`,`children`);return p(P,{value:{get item(){return e.item}},get children(){return p(j,b({defaultTag:`div`,state:i,role:`treeitem`,get"aria-label"(){return e.item.label}},u,{get baseStyle(){return{[le.level]:String(e.item.level-1)}},get tabindex(){return a(()=>!!e.item.disabled)()?void 0:t.state.navigation.isTabStop(e.item.value)?0:-1},get"aria-level"(){return e.item.level},get"aria-posinset"(){return e.item.posInSet},get"aria-setsize"(){return e.item.setSize},get"aria-expanded"(){return a(()=>!!e.item.hasChildren)()?e.item.open?`true`:`false`:void 0},get"aria-selected"(){return a(()=>t.state.selectionMode()===`none`)()?void 0:e.item.selected?`true`:`false`},get"aria-checked"(){return a(()=>!!t.state.options.checkable())()?a(()=>e.item.checkedState===`indeterminate`)()?`mixed`:e.item.checkedState===`checked`?`true`:`false`:void 0},get"aria-disabled"(){return e.item.disabled?`true`:void 0},get"aria-busy"(){return e.item.loading?`true`:void 0},get"data-open"(){return e.item.open?``:void 0},get"data-closed"(){return e.item.hasChildren&&!e.item.open?``:void 0},get"data-selected"(){return e.item.selected?``:void 0},get"data-checked"(){return e.item.checkedState===`checked`?``:void 0},get"data-indeterminate"(){return e.item.checkedState===`indeterminate`?``:void 0},get"data-disabled"(){return e.item.disabled?``:void 0},get"data-leaf"(){return e.item.leaf?``:void 0},get"data-loading"(){return e.item.loading?``:void 0},get"data-focused"(){return e.item.focused?``:void 0},ref:[e.ref,r],get onClick(){return M(e.onClick,o)},get onKeyDown(){return M(e.onKeyDown,s)},get onFocusIn(){return M(e.onFocusIn,c)},get onMouseDown(){return M(e.onMouseDown,l)},get children(){return e.children}}))}})}function q(e){return typeof e==`object`&&!!e}function pe(e,t){if(typeof e==`string`)return e;if(q(e)){if(typeof e.id==`string`||typeof e.id==`number`)return String(e.id);if(typeof e.value==`string`||typeof e.value==`number`)return String(e.value)}return t}function me(e,t){if(typeof e==`string`)return e;if(q(e)){if(typeof e.label==`string`)return e.label;if(typeof e.name==`string`)return e.name}return t}function he(e){if(q(e)&&Array.isArray(e.children))return e.children}function ge(e){return q(e)&&e.disabled===!0}function _e(e,t,n){let r=new Map,i=!!t.loadChildren,a=!!t.disabled;function o(e,s,c,l){let u=[],d=e.length;return e.forEach((e,f)=>{let p=l?`${l}.${f}`:String(f),m=t.itemToStringValue?t.itemToStringValue(e):pe(e,p);if(r.has(m))return;let h=n[m],g=(t.getItemChildren?t.getItemChildren(e):he(e))??(h?.raw===e?h.children:void 0),_=g===void 0&&i&&!t.isItemLeaf?.(e),v=a||(t.isItemDisabled?!!t.isItemDisabled(e):ge(e)),y=t.itemToStringLabel?t.itemToStringLabel(e)??m:me(e,m),b={key:m,raw:e,parentKey:s,childrenKeys:[],posInSet:f+1,setSize:d,level:c,hasChildren:g?g.length>0:_,needsLoad:_,disabled:v,label:y};r.set(m,b),u.push(m),g?.length&&(b.childrenKeys=o(g,m,c+1,p))}),u}return{nodes:r,rootKeys:o(e,void 0,1,``)}}function ve(e,t){let n=[];function r(i){for(let a of i){n.push(a);let i=e.nodes.get(a);i&&i.childrenKeys.length>0&&t(a)&&r(i.childrenKeys)}}return r(e.rootKeys),n}function ye(e,t){let n=[],r=e.nodes.get(t)?.parentKey;for(;r!==void 0;)n.push(r),r=e.nodes.get(r)?.parentKey;return n}function be(e,t){let n=[];function r(t){for(let i of t){n.push(i);let t=e.nodes.get(i);t&&r(t.childrenKeys)}}return r(e.nodes.get(t)?.childrenKeys??[]),n}function xe(e,t){let n=e.nodes.get(t)?.parentKey;return n===void 0?e.rootKeys:e.nodes.get(n)?.childrenKeys??[]}function J(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function Se(e,t,n){let r=new Map;if(!n){for(let n of e.nodes.keys())r.set(n,t.has(n)?`checked`:`unchecked`);return r}function i(n,a){let o=e.nodes.get(n);if(!o)return;let s=!o.disabled&&a||t.has(n);if(r.set(n,s?`checked`:`unchecked`),o.childrenKeys.length===0)return;let c=0,l=0,u=0;for(let t of o.childrenKeys){if(i(t,s),e.nodes.get(t)?.disabled)continue;u+=1;let n=r.get(t);n===`checked`?c+=1:n===`unchecked`&&(l+=1)}u>0&&r.set(n,c===u?`checked`:l===u?`unchecked`:`indeterminate`)}for(let t of e.rootKeys)i(t,!1);return r}function Ce(e){let t=[];for(let[n,r]of e)r===`checked`&&t.push(n);return t}var Y=1e3;function we(e){let t=ee(),n=new Map,r,a,o,s=t=>!!e.registry().nodes.get(t)?.disabled,c=i(()=>new Set(e.flattenedKeys())),l=i(()=>e.flattenedKeys().filter(e=>!s(e))),d=i(()=>{let t=e.getFocusedKey();for(;t!==void 0&&(!c().has(t)||s(t));)t=e.registry().nodes.get(t)?.parentKey;if(t!==void 0)return t;let n=l(),r=new Set(e.selectedKeys());return n.find(e=>r.has(e))??n[0]}),[f,p]=S(!1),m=i(()=>{if(e.getFocusedKey()===void 0)return;let t=d();if(t!==void 0)return f()||!r?t:void 0}),_,v=h(e=>{let t=d();_!==void 0&&_!==t&&delete e[_],t!==void 0&&(e[t]=!0),_=t},{}),y=e=>v[e]===!0,b,x=h(e=>{let t=m();b!==void 0&&b!==t&&delete e[b],t!==void 0&&(e[t]=!0),b=t},{}),C=e=>x[e]===!0;function w(){return!!r&&r.contains(r.ownerDocument.activeElement)}function T(t,r){let i=u(e.registry).nodes.get(t);if(!i||i.disabled)return;if(e.setFocusedKey(t),e.onItemFocused){let n=u(e.flattenedKeys).indexOf(t),i=r?.reason??N.imperativeAction;e.onItemFocused(e.getItem(t),te(i,r?.event,{index:n}))}if(r?.dom===!1)return;let a=n.get(t);a?.isConnected?(o=void 0,a.focus(),p(w())):(o={key:t,expires:Date.now()+Y},p(!0))}function E(e,t){return n.set(e,t),o?.key===e&&o.expires>Date.now()&&n.get(e)===t&&t.isConnected&&(o=void 0,t.focus(),p(w())),()=>{n.get(e)===t&&n.delete(e)}}function D(t,n,r,i){n&&e.selectRange(t,r,i),T(t,{reason:N.keyboard,event:i})}function O(t,n,r,i){let a=e.flattenedKeys();if(a.length===0)return;let o=a.indexOf(t),c=o+n;for(;c>=0&&c<a.length;){let e=a[c];if(e===void 0||!s(e))break;c+=n}let l=a[c];if(l===void 0&&e.loopFocus()){let e=n===1?0:a.length-1;for(;e>=0&&e<a.length&&e!==o;){let t=a[e];if(t!==void 0&&!s(t)){l=t;break}e+=n}}l!==void 0&&D(l,r,t,i)}function k(e,t,n,r){let i=l(),a=i[n?i.length-1:0];a!==void 0&&D(a,t,e,r)}function A(t,n){s(t)||e.expandMany(xe(e.registry(),t).filter(e=>!s(e)),n)}function j(t,n){let r=u(e.registry).nodes.get(t);if(!r||r.disabled)return;e.getSelectionMode()===`none`?r.hasChildren&&e.toggle(t,n):e.selectOnly(t,n);let i=e.getItem(t);i&&e.onAction(i)}function M(t,n){s(t)||(e.isCheckable()?e.toggleCheck(t,n):e.getSelectionMode()===`multiple`?e.toggleSelect(t,n):e.select(t,n))}let ne=ie({items:l,getActiveIndex:()=>l().indexOf(d()??``),getText:t=>e.registry().nodes.get(t)?.label??t,onMatch:e=>T(e,{reason:N.keyboard})});function ae(n,r){if(n.target!==n.currentTarget||n.altKey||!e.registry().nodes.has(r))return;let i=t()===`rtl`||n.currentTarget instanceof Element&&n.currentTarget.closest(`[dir]`)?.getAttribute(`dir`)?.toLowerCase()===`rtl`,a=i?`ArrowLeft`:`ArrowRight`,o=i?`ArrowRight`:`ArrowLeft`;if(n.key===`ArrowDown`)n.preventDefault(),O(r,1,n.shiftKey,n);else if(n.key===`ArrowUp`)n.preventDefault(),O(r,-1,n.shiftKey,n);else if(n.key===`Home`)n.preventDefault(),k(r,n.shiftKey,!1,n);else if(n.key===`End`)n.preventDefault(),k(r,n.shiftKey,!0,n);else if(n.key===`Enter`)n.preventDefault(),j(r,n);else if(n.key===` `)n.preventDefault(),M(r,n);else if(n.key===`*`)n.preventDefault(),A(r,n);else if((n.key===`a`||n.key===`A`)&&(n.ctrlKey||n.metaKey)&&e.getSelectionMode()===`multiple`)n.preventDefault(),e.selectAll(n);else if(n.key===a){let t=u(e.registry).nodes.get(r);if(!t?.hasChildren)return;if(n.preventDefault(),!e.isExpanded(r)){e.expand(r,n);return}let i=t.childrenKeys.find(e=>!s(e));i!==void 0&&T(i,{reason:N.keyboard,event:n})}else if(n.key===o){let t=u(e.registry).nodes.get(r);if(!t)return;if(t.hasChildren&&e.isExpanded(r)&&!t.disabled){n.preventDefault(),e.collapse(r,n);return}let i=t.parentKey;for(;i!==void 0&&s(i);)i=e.registry().nodes.get(i)?.parentKey;i!==void 0&&(n.preventDefault(),T(i,{reason:N.keyboard,event:n}))}else e.isTypeaheadEnabled()&&ne.handleKeyDown(n)}return g(()=>()=>{a?.(),a=void 0,n.clear(),o=void 0}),{tabStopKey:d,focusedKey:m,isTabStop:y,isFocused:C,focus:T,onKeyDown:ae,registerElement:E,registerRoot:e=>{a?.(),r=e,p(e.contains(e.ownerDocument.activeElement));let t=re(e,`focusin`,()=>p(!0)),n=re(e,`focusout`,t=>{e.contains(t.relatedTarget)||p(!1)}),i=()=>{t(),n()};return a=i,()=>{i(),a===i&&(a=void 0,r=void 0,p(!1))}},isFocusWithin:()=>f()||w()}}var Te=class{value;getState;lastNode;constructor(e,t){this.getState=e,this.value=t.key,this.lastNode=t}get state(){return this.getState()}get node(){let e=this.state.registry().nodes.get(this.value);return e&&(this.lastNode=e),this.lastNode}get raw(){return this.node.raw}get level(){return this.node.level}get posInSet(){return this.node.posInSet}get setSize(){return this.node.setSize}get hasChildren(){return this.node.hasChildren}get leaf(){return!this.node.hasChildren}get lastChild(){let e=this.node;return e.posInSet===e.setSize}get parentValue(){return this.node.parentKey}get children(){return this.node.childrenKeys.flatMap(e=>this.state.getItem(e)??[])}get label(){return this.node.label}get disabled(){return this.node.disabled}get open(){return this.state.isExpanded(this.value)}get selected(){return this.state.isSelected(this.value)}get loading(){return this.state.isLoading(this.value)}get focused(){return this.state.navigation.isFocused(this.value)}get checkedState(){return this.state.getCheckedState(this.value)}expand(){this.state.expand(this.value)}collapse(){this.state.collapse(this.value)}toggle(){this.state.toggle(this.value)}select(){this.state.select(this.value)}toggleSelect(){this.state.toggleSelect(this.value)}toggleCheck(){this.state.toggleCheck(this.value)}focus(){this.state.focus(this.value)}};function Ee(e){return e?typeof KeyboardEvent<`u`&&e instanceof KeyboardEvent?N.keyboard:N.pointer:N.imperativeAction}function De(e){if(e!==void 0)return e===null?[]:typeof e==`string`?[e]:e}function Oe(e){let[t,n]=S(),[r,a]=S([]),[o,s]=S({}),c=new Map,l=new Map,f=i(()=>e.items()),p=i(()=>{let t=_e(f(),{itemToStringValue:e.itemToStringValue,getItemChildren:e.getItemChildren,itemToStringLabel:e.itemToStringLabel,isItemDisabled:e.isItemDisabled,isItemLeaf:e.isItemLeaf,loadChildren:e.loadChildren,disabled:e.disabled()},o());for(let e of l.keys())t.nodes.has(e)||l.delete(e);return t}),m=e=>!!Q.registry().nodes.get(e)?.disabled,_=new Set,v=h(e=>{let t=new Set(r());for(let n of t)_.has(n)||(e[n]=!0);for(let n of _)t.has(n)||delete e[n];_=t},{}),y=!1;g(()=>()=>{y=!0});async function b(t,n,r){let i;try{i=await r(n)}catch(r){return y||(a(e=>e.filter(e=>e!==t)),e.onLoadChildrenError?.({item:n,error:r})),!1}finally{c.delete(t)}return!y&&(s(e=>({...e,[t]:{raw:n,children:i}})),a(e=>e.filter(e=>e!==t)),e.onLoadChildrenSuccess?.({item:n,children:i}),!0)}function x(t){let n=e.loadChildren;if(!t||!n)return Promise.resolve(!1);if(!t.needsLoad)return Promise.resolve(!0);let r=c.get(t.key);if(r)return r;a(e=>[...e,t.key]);let i=b(t.key,t.raw,n);return c.set(t.key,i),i}let[C,w]=ae({value:e.expandedValue,defaultValue:()=>e.defaultExpandedValue()??[],equals:J,onChange:(t,n)=>{n&&e.onExpandedValueChange?.([...t],n)}});function T(e,t){let n=ne(Ee(t),t);w(e,n)}let E=i(()=>new Set(C())),D=new Set,O=h(e=>{let t=E();for(let n of D)t.has(n)||delete e[n];for(let n of t)D.has(n)||(e[n]=!0);D=t},{}),k=e=>O[e]===!0;function A(e,t){T(t=>{let n=new Set(t),r=e.filter(e=>!n.has(e));return r.length>0?[...t,...r]:t},t)}function j(e,t){let n=p().nodes.get(e);!n?.hasChildren||n.disabled||k(e)||(n.needsLoad?x(n).then(n=>{n&&Q.registry().nodes.get(e)?.hasChildren&&A([e],t)}):A([e],t))}function M(e,t){let n=p().nodes,r=[];for(let i of e){let e=n.get(i);!e?.hasChildren||e.disabled||k(i)||(e.needsLoad?x(e).then(e=>{e&&Q.registry().nodes.get(i)?.hasChildren&&A([i],t)}):r.push(i))}r.length>0&&A(r,t)}function ee(e,t){k(e)&&!m(e)&&T(t=>t.filter(t=>t!==e),t)}function te(e,t){k(e)?ee(e,t):j(e,t)}function re(){let e=[];for(let t of p().nodes.values())t.hasChildren&&!t.disabled&&e.push(t.key);A(e)}function N(){C().some(e=>!m(e))&&T(e=>e.filter(e=>m(e)))}function ie(e){A(ye(p(),e).filter(e=>!m(e)))}let P=i(()=>{let e=E();return ve(p(),t=>e.has(t))},{equals:J}),F=()=>e.selectionMode(),[I,oe]=ae({value:()=>De(e.value()),defaultValue:()=>De(e.defaultValue())??[],equals:J,onChange:(t,n)=>{if(n){let r=F()===`multiple`?[...t]:t[0]??null;e.onValueChange?.(r,n)}}});function L(e,t){let n=ne(Ee(t),t);oe(e,n)}let se=i(()=>new Set(I())),R=new Set,z=h(e=>{let t=se();for(let n of R)t.has(n)||delete e[n];for(let n of t)R.has(n)||(e[n]=!0);R=t},{}),ce=e=>z[e]===!0,B,V=new Set,H=e=>{let t=p().nodes.get(e);return F()!==`none`&&!!t&&!t.disabled};function U(e,t){H(e)&&(B=e,V=new Set([...I(),e]),F()===`multiple`?L(t=>t.includes(e)?t:[...t,e],t):L(()=>[e],t))}function le(e,t){H(e)&&(B=e,V=new Set,L(()=>[e],t))}function ue(e,t){m(e)||(B=e,V.delete(e),L(t=>t.includes(e)?t.filter(t=>t!==e):t,t))}function W(e,t){se().has(e)?ue(e,t):U(e,t)}function de(e){if(F()!==`multiple`)return;let t=[];for(let e of p().nodes.values())e.disabled||t.push(e.key);L(()=>t,e),V=new Set(t)}function fe(){B=void 0,V=new Set,L(()=>[])}function G(e,t,n){if(F()!==`multiple`)return;let r=P(),i=B??t;if(i===void 0||!r.includes(i)||m(i)){if(i=r.includes(e)&&!m(e)?e:void 0,i===void 0)return;B=i,V=new Set(I())}else B===void 0&&(B=i,V=new Set(I()));let a=r.indexOf(i),o=r.indexOf(e);if(a===-1||o===-1)return;let s=Math.min(a,o),c=Math.max(a,o),l=new Set(V);for(let e=s;e<=c;e+=1){let t=r[e];t!==void 0&&!m(t)&&l.add(t)}L(()=>[...l],n)}let[K,q]=ae({value:e.checkedValue,defaultValue:()=>e.defaultCheckedValue()??[],equals:J,onChange:(t,n)=>{n&&e.onCheckedValueChange?.([...t],n)}});function pe(e,t){let n=ne(Ee(t),t);q(e,n)}let me=i(()=>Se(p(),new Set(K()),e.checkCascade())),he=()=>{let e=p().nodes;return K().filter(t=>!e.has(t))},ge=i(()=>[...Ce(me()),...he()],{equals:J}),xe=e=>me().get(e)??`unchecked`;function Y(t,n,r){let i=p(),a=i.nodes.get(t);if(!a||a.disabled)return;if(!e.checkCascade()){pe(e=>n?e.includes(t)?e:[...e,t]:e.filter(e=>e!==t),r);return}let o=he(),s=new Set(Ce(me())),c=[t,...be(i,t).filter(e=>!i.nodes.get(e)?.disabled)];if(n)for(let e of c)s.add(e);else for(let e of[...c,...ye(i,t)])s.delete(e);let l=Se(i,s,!0);pe(()=>[...Ce(l),...o],r)}let Oe=()=>Q;function X(e){let t=p().nodes.get(e);if(!t)return;let n=l.get(e);return n||(n=new Te(Oe,t),l.set(e,n)),n}let Z=we({getSelectionMode:F,isCheckable:e.checkable,isTypeaheadEnabled:e.typeahead,loopFocus:e.loopFocus,onAction:t=>e.onAction?.(t),onItemFocused:(t,n)=>e.onItemFocused?.(t,n),registry:p,flattenedKeys:P,selectedKeys:I,getFocusedKey:t,setFocusedKey:n,isExpanded:k,expand:j,expandMany:M,collapse:ee,toggle:te,select:U,selectOnly:le,toggleSelect:W,selectAll:de,selectRange:G,toggleCheck:(e,t)=>Y(e,xe(e)!==`checked`,t),getItem:X});d(()=>[P(),p()],([e,{nodes:n}])=>{let r=u(t);if(r===void 0||e.includes(r)&&!n.get(r)?.disabled)return;let i=u(Z.tabStopKey);i!==void 0&&i!==r&&Z.focus(i,{dom:u(Z.isFocusWithin)})},{defer:!0}),d(()=>[p(),C()],([e,t])=>{for(let n of t){let t=e.nodes.get(n);t?.needsLoad&&x(t).then(e=>{let t=Q.registry().nodes.get(n);(!e||t&&!t.hasChildren)&&T(e=>e.filter(e=>e!==n))})}});function ke(t,n){let r=t.ctrlKey||t.metaKey,i=F();i!==`none`&&(r?W(n,t):t.shiftKey&&i===`multiple`?G(n,Z.tabStopKey()??n,t):le(n,t)),!r&&!t.shiftKey&&e.expandOnClick()&&p().nodes.get(n)?.hasChildren&&te(n,t)}let Ae=i(()=>p().rootKeys.flatMap(e=>X(e)??[]),{equals:(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n])}),Q={options:e,registry:p,expandedKeys:C,selectedKeys:I,checkedKeys:ge,loadingKeys:r,flattenedKeys:P,flattenedItems:i(()=>P().flatMap(e=>X(e)??[])),rootItems:Ae,selectionMode:F,navigation:Z,isExpanded:k,isSelected:ce,isLoading:e=>v[e]===!0,getCheckedState:xe,setChecked:Y,setFocusedKey:n,handleClick:ke,expand:j,collapse:ee,toggle:te,expandAll:re,collapseAll:N,expandTo:ie,select:U,deselect:ue,toggleSelect:W,selectAll:de,clearSelection:fe,check:(e,t)=>Y(e,!0,t),uncheck:(e,t)=>Y(e,!1,t),toggleCheck:(e,t)=>Y(e,xe(e)!==`checked`,t),focus:e=>{let t=X(e);if(!t||t.disabled)return;let n=ye(p(),e),r=n.some(e=>!E().has(e));ie(e),n.every(e=>!m(e))&&(r?queueMicrotask(()=>{y||Z.focus(e)}):Z.focus(e))},getItem:X};return Q}function X(e){return p(K,{get item(){return e.item},get children(){return[p(H,{get children(){return[p(z,{}),p(U,{get children(){return p(B,{})}}),p(ce,{}),p(V,{})]}}),p(R,{children:e=>p(X,{item:e})})]}})}function Z(e){let[t,n]=S(),r=Oe({items:()=>e.items,get itemToStringValue(){return e.itemToStringValue},get getItemChildren(){return e.getItemChildren},get itemToStringLabel(){return e.itemToStringLabel},get isItemDisabled(){return e.isItemDisabled},get isItemLeaf(){return e.isItemLeaf},get loadChildren(){return e.loadChildren},onLoadChildrenSuccess:t=>e.onLoadChildrenSuccess?.(t),onLoadChildrenError:t=>e.onLoadChildrenError?.(t),disabled:()=>!!e.disabled,loopFocus:()=>!!e.loopFocus,expandedValue:()=>e.expandedValue,defaultExpandedValue:()=>e.defaultExpandedValue,onExpandedValueChange:(t,n)=>e.onExpandedValueChange?.(t,n),expandOnClick:()=>e.expandOnClick!==!1,selectionMode:()=>e.selectionMode??`single`,value:()=>e.value,defaultValue:()=>e.defaultValue,onValueChange:(t,n)=>e.onValueChange?.(t,n),checkable:()=>!!e.checkable,checkCascade:()=>e.checkCascade!==!1,checkedValue:()=>e.checkedValue,defaultCheckedValue:()=>e.defaultCheckedValue,onCheckedValueChange:(t,n)=>e.onCheckedValueChange?.(t,n),typeahead:()=>e.typeahead!==!1,onAction:t=>e.onAction?.(t),onItemFocused:(t,n)=>e.onItemFocused?.(t,n)});d(t,e=>{if(e)return r.navigation.registerRoot(e)});let i={expand:e=>r.expand(e),collapse:e=>r.collapse(e),toggle:e=>r.toggle(e),expandAll:()=>r.expandAll(),collapseAll:()=>r.collapseAll(),expandTo:e=>r.expandTo(e),select:e=>r.select(e),deselect:e=>r.deselect(e),toggleSelect:e=>r.toggleSelect(e),selectAll:()=>r.selectAll(),clearSelection:()=>r.clearSelection(),check:e=>r.check(e),uncheck:e=>r.uncheck(e),toggleCheck:e=>r.toggleCheck(e),focus:e=>r.focus(e),getItem:e=>r.getItem(e),isLoading:e=>r.isLoading(e),getExpandedValue:()=>r.expandedKeys(),getValue:()=>r.selectedKeys(),getCheckedValue:()=>r.checkedKeys(),getFocusedValue:()=>r.navigation.focusedKey(),getFlattenedItems:()=>r.flattenedItems()};d(()=>e.actionsRef,e=>{typeof e==`function`&&e(i)});let a={get disabled(){return!!e.disabled},get selectionMode(){return r.selectionMode()},get checkable(){return!!e.checkable}},s=C(e,`items`,`itemToStringValue`,`itemToStringLabel`,`getItemChildren`,`isItemDisabled`,`isItemLeaf`,`loadChildren`,`onLoadChildrenSuccess`,`onLoadChildrenError`,`disabled`,`loopFocus`,`expandedValue`,`defaultExpandedValue`,`onExpandedValueChange`,`expandOnClick`,`selectionMode`,`value`,`defaultValue`,`onValueChange`,`checkable`,`checkCascade`,`checkedValue`,`defaultCheckedValue`,`onCheckedValueChange`,`typeahead`,`onAction`,`onItemFocused`,`virtualized`,`keepMounted`,`hiddenUntilFound`,`actionsRef`,`ref`,`children`);return p(I,{value:{state:r,keepMounted:()=>!!e.keepMounted,hiddenUntilFound:()=>!!e.hiddenUntilFound,virtualized:()=>!!e.virtualized},get children(){return p(j,b({defaultTag:`div`,state:a,role:`tree`,get"aria-disabled"(){return e.disabled?`true`:void 0},get"aria-multiselectable"(){return r.selectionMode()===`multiple`?`true`:void 0}},s,{ref:[e.ref,n],get"data-disabled"(){return e.disabled?``:void 0},get"data-selection-mode"(){return r.selectionMode()},get"data-checkable"(){return e.checkable?``:void 0},get children(){return(()=>{let t=e.children;return p(c,{get fallback(){return p(f,{get each(){return r.rootItems()},children:e=>p(X,{item:e})})},get children(){return[p(o,{get when(){return typeof t==`function`&&t.length>0},get children(){return p(f,{get each(){return r.rootItems()},children:e=>t(e)})}}),p(o,{when:t!==void 0,children:t})]}})})()}}))}})}var ke=T(`<svg><path d="m6 4 4 4-4 4">`),Ae=T(`<svg><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z">`),Q=T(`<svg><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2">`),je=T(`<svg><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4">`),Me=[{id:`src`,name:`src`,children:[{id:`components`,name:`components`,children:[{id:`button`,name:`Button.tsx`},{id:`tree`,name:`Tree.tsx`}]},{id:`index`,name:`index.ts`}]},{id:`package`,name:`package.json`},{id:`readme`,name:`README.md`}];function Ne(){let e=t=>p(K,{item:t,class:`outline-none`,get children(){return[p(H,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[p(z,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),p(B,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return p(Pe,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}}),p(c,{get fallback(){return p(Le,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})},get children(){return[p(o,{get when(){return a(()=>!t.leaf)()&&t.open},get children(){return p(Ie,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})}}),p(o,{get when(){return!t.leaf},get children(){return p(Fe,{class:`ml-1.5 size-4 shrink-0 text-neutral-500`})}})]}}),p(V,{class:`ml-1.5 truncate`})]}}),p(R,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:e})]}});return p(Z,{"aria-label":`Project files`,items:Me,defaultExpandedValue:[`src`,`components`],class:`w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100`,children:e})}function Pe(e){var t=v(ke);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}function Fe(e){var t=v(Ae);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}function Ie(e){var t=v(Q);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}function Le(e){var t=v(je);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}var Re=T(`<svg><path d="m6 4 4 4-4 4">`),ze=T(`<svg><path d="m3 8.5 3.5 3.5 6.5-8">`),Be=T(`<svg><path d="M3.5 8h9">`),Ve=[{id:`repo`,name:`Repository`,children:[{id:`repo:read`,name:`Read`},{id:`repo:write`,name:`Write`},{id:`repo:admin`,name:`Admin`}]},{id:`issues`,name:`Issues`,children:[{id:`issues:read`,name:`Read`},{id:`issues:write`,name:`Write`}]}];function He(){let e=t=>p(K,{item:t,class:`outline-none`,get children(){return[p(H,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:[:focus-visible>&]:outline-white`,get children(){return[p(z,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),p(U,{class:`inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return p(B,{class:`group inline-flex items-center justify-center`,get children(){return p(Ue,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}})}}),p(ce,{class:`ml-1.5 inline-flex size-4 shrink-0 items-center justify-center rounded-xs border border-neutral-400 bg-white text-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-950 dark:data-[checked]:border-white dark:data-[checked]:bg-white dark:data-[indeterminate]:border-white dark:data-[indeterminate]:bg-white`,get children(){return p(c,{get children(){return[p(o,{get when(){return t.checkedState===`checked`},get children(){return p(We,{class:`size-3`})}}),p(o,{get when(){return t.checkedState===`indeterminate`},get children(){return p(Ge,{class:`size-3`})}})]}})}}),p(V,{class:`ml-2 truncate`})]}}),p(R,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:e})]}});return p(Z,{"aria-label":`Permissions`,items:Ve,defaultExpandedValue:[`repo`,`issues`],defaultCheckedValue:[`repo:read`,`issues`],checkable:!0,class:`w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100`,children:e})}function Ue(e){var t=v(Re);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}function We(e){var t=v(ze);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}function Ge(e){var t=v(Be);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}var Ke=T(`<div class="flex w-full max-w-xs flex-col gap-3"><div class="flex flex-wrap gap-1.5"><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Expand all</button><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Collapse all</button><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Clear selection</button></div><!$><!/><div class="flex flex-col gap-0.5 text-xs text-neutral-500 dark:text-neutral-400"><div>Selected: <!$><!/></div><div>Expanded: <!$><!/>`),qe=T(`<svg><path d="m6 4 4 4-4 4">`),Je=[{id:`guides`,name:`Guides`,children:[{id:`getting-started`,name:`Getting Started`},{id:`styling`,name:`Styling`}]},{id:`components`,name:`Components`,children:[{id:`accordion`,name:`Accordion`},{id:`tree`,name:`Tree`}]}];function Ye(){let[e,t]=S([`guides`]),[n,r]=S(`getting-started`),i,o=e=>p(K,{item:e,class:`outline-none`,get children(){return[p(H,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[p(z,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),p(B,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return p(Xe,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}}),p(V,{class:`ml-1.5 truncate`})]}}),p(R,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:o})]}});var s=v(Ke),c=s.firstChild,u=c.firstChild,d=u.nextSibling,f=d.nextSibling,m=c.nextSibling,[h,g]=_(m.nextSibling),b=h.nextSibling.firstChild,x=b.firstChild.nextSibling,[C,T]=_(x.nextSibling),E=b.nextSibling,D=E.firstChild.nextSibling,[O,k]=_(D.nextSibling);return u._$$click=()=>i?.expandAll(),d._$$click=()=>i?.collapseAll(),f._$$click=()=>r(null),w(s,p(Z,{"aria-label":`Documentation`,items:Je,get expandedValue(){return e()},onExpandedValueChange:t,get value(){return n()},onValueChange:r,actionsRef:e=>{i=e},class:`w-full text-sm text-neutral-900 select-none dark:text-neutral-100`,children:o}),h,g),w(b,l(()=>n()??`none`),C,T),w(E,l((()=>{var t=a(()=>e().length>0);return()=>t()?e().join(`, `):`none`})()),O,k),y(),s}function Xe(e){var t=v(qe);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}m([`click`]);var Ze=T(`<div class="flex w-full max-w-xs flex-col gap-3"><div><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"></button></div><!$><!/>`),Qe=T(`<svg><path d="m6 4 4 4-4 4">`),$e=[{id:`workspace`,name:`Workspace`,children:[{id:`general`,name:`General`},{id:`billing`,name:`Billing (Admin only)`,disabled:!0},{id:`members`,name:`Members`}]},{id:`security`,name:`Security (Locked)`,disabled:!0,children:[{id:`sso`,name:`SSO`}]},{id:`notifications`,name:`Notifications`}];function et(){let[e,t]=S(!1),n=e=>p(K,{item:e,class:`outline-none`,get children(){return[p(H,{class:`group/row flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:hover:bg-transparent data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[disabled]:hover:bg-transparent dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[p(z,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),p(B,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[disabled]:opacity-40 data-[leaf]:invisible`,get children(){return p(tt,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}}),p(V,{class:`ml-1.5 truncate group-data-[disabled]/row:opacity-40`})]}}),p(R,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:n})]}});var r=v(Ze),i=r.firstChild,a=i.firstChild,o=i.nextSibling,[s,c]=_(o.nextSibling);return a._$$click=()=>t(e=>!e),w(a,()=>e()?`Enable tree`:`Disable entire tree`),w(r,p(Z,{"aria-label":`Settings`,items:$e,defaultExpandedValue:[`workspace`],get disabled(){return e()},class:`w-full text-sm text-neutral-900 select-none dark:text-neutral-100`,children:n}),s,c),y(),r}function tt(e){var t=v(Qe);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}m([`click`]);var nt=T(`<div class="flex w-full max-w-xs flex-col gap-3"><div><button type=button class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus-visible:outline-white">expandOnClick: <!$><!/></button></div><!$><!/><div class="text-xs text-neutral-500 dark:text-neutral-400">Selected: <!$><!/>`),rt=T(`<svg><path d="m6 4 4 4-4 4">`),it=[{id:`workspace`,name:`Workspace`,children:[{id:`packages`,name:`packages`,children:[{id:`core`,name:`core`},{id:`ui`,name:`ui`}]},{id:`docs`,name:`docs`}]},{id:`scripts`,name:`scripts`,children:[{id:`build`,name:`build.mjs`},{id:`release`,name:`release.mjs`}]},{id:`readme`,name:`README.md`}];function at(){let[e,t]=S(!1),[n,r]=S(`workspace`),i=e=>p(K,{item:e,class:`outline-none`,get children(){return[p(H,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[p(z,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),p(U,{class:`inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-neutral-500 hover:bg-neutral-200/80 hover:text-neutral-900 data-[leaf]:invisible dark:hover:bg-neutral-700/80 dark:hover:text-neutral-100`,get children(){return p(B,{class:`group inline-flex items-center justify-center`,get children(){return p(ot,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}})}}),p(V,{class:`ml-1 truncate`})]}}),p(R,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:i})]}});var a=v(nt),o=a.firstChild,s=o.firstChild,c=s.firstChild.nextSibling,[u,d]=_(c.nextSibling),f=o.nextSibling,[m,h]=_(f.nextSibling),g=m.nextSibling,b=g.firstChild.nextSibling,[x,C]=_(b.nextSibling);return s._$$click=()=>t(e=>!e),w(s,l(()=>String(e())),u,d),w(a,p(Z,{"aria-label":`Workspace folders`,items:it,get expandOnClick(){return e()},defaultExpandedValue:[`workspace`],get value(){return n()},onValueChange:r,class:`w-full text-sm text-neutral-900 select-none dark:text-neutral-100`,children:i}),m,h),w(g,l(()=>n()??`none`),x,C),y(),a}function ot(e){var t=v(rt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}m([`click`]);var st=T(`<svg><path d="m6 4 4 4-4 4">`),ct=T(`<svg><path d="M21 12a9 9 0 1 1-6.219-8.56">`),lt=[{id:`packages`,name:`packages`},{id:`scripts`,name:`scripts`},{id:`package.json`,name:`package.json`,isLeaf:!0}],ut={packages:[{id:`packages/core`,name:`core`},{id:`packages/utils`,name:`utils`}],"packages/core":[{id:`packages/core/index.ts`,name:`index.ts`,isLeaf:!0},{id:`packages/core/tree.ts`,name:`tree.ts`,isLeaf:!0}],"packages/utils":[{id:`packages/utils/format.ts`,name:`format.ts`,isLeaf:!0}],scripts:[{id:`scripts/build.ts`,name:`build.ts`,isLeaf:!0},{id:`scripts/release.ts`,name:`release.ts`,isLeaf:!0}]};async function dt(e){return await new Promise(e=>{setTimeout(e,600)}),ut[e.id]??[]}function ft(){let e=t=>p(K,{item:t,class:`outline-none`,get children(){return[p(H,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[p(z,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),p(B,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return p(c,{get fallback(){return p(pt,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})},get children(){return p(o,{get when(){return t.loading},get children(){return p(mt,{class:`size-3.5 animate-spin`})}})}})}}),p(V,{class:`ml-1.5 truncate`})]}}),p(R,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:e})]}});return p(Z,{"aria-label":`Remote repository`,items:lt,isItemLeaf:e=>e.isLeaf===!0,loadChildren:dt,class:`w-full max-w-xs text-sm text-neutral-900 select-none dark:text-neutral-100`,children:e})}function pt(e){var t=v(st);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}function mt(e){var t=v(ct);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}var ht=T(`<div class="flex w-full max-w-xs flex-col gap-3"><!$><!/><div class="flex flex-col gap-0.5 text-xs text-neutral-500 dark:text-neutral-400"><div>Selected (<!$><!/>): <!$><!/></div><div>Use Cmd/Ctrl+Click, Shift+Click, or Cmd/Ctrl+A.`),gt=T(`<svg><path d="m6 4 4 4-4 4">`),_t=[{id:`engineering`,name:`Engineering`,children:[{id:`frontend`,name:`Frontend`},{id:`backend`,name:`Backend`},{id:`infra`,name:`Infrastructure`}]},{id:`design`,name:`Design`,children:[{id:`brand`,name:`Brand`},{id:`product`,name:`Product`}]}];function vt(){let[e,t]=S([`frontend`,`product`]),n=e=>p(K,{item:e,class:`outline-none`,get children(){return[p(H,{class:`flex h-7 w-full cursor-pointer items-center px-2 hover:bg-neutral-100 data-[selected]:bg-neutral-200 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:[:focus-visible>&]:outline-white`,get children(){return[p(z,{class:`inline-flex w-4 shrink-0 self-stretch items-stretch justify-center before:w-px before:bg-neutral-200 before:content-[''] dark:before:bg-neutral-800`}),p(U,{class:`inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return p(B,{class:`group inline-flex items-center justify-center`,get children(){return p(yt,{class:`size-3.5 transition-transform duration-100 group-data-[open]:rotate-90`})}})}}),p(V,{class:`ml-1.5 truncate`})]}}),p(R,{class:`h-(--tree-group-height) overflow-hidden transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,children:n})]}});var r=v(ht),i=r.firstChild,[a,o]=_(i.nextSibling),s=a.nextSibling.firstChild,c=s.firstChild.nextSibling,[u,d]=_(c.nextSibling),f=u.nextSibling.nextSibling,[m,h]=_(f.nextSibling);return w(r,p(Z,{"aria-label":`Teams`,items:_t,selectionMode:`multiple`,expandOnClick:!1,defaultExpandedValue:[`engineering`,`design`],get value(){return e()},onValueChange:t,class:`w-full text-sm text-neutral-900 select-none dark:text-neutral-100`,children:n}),a,o),w(s,l(()=>e().length),u,d),w(s,l(()=>e().join(`, `)||`none`),m,h),r}function yt(e){var t=v(gt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),y(),t}var $=E("# Tree\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of an accessible hierarchical tree view with keyboard navigation,\nexpansion, single/multi selection, cascading checkboxes, and lazy loading.\nRenders a `<div>` element with `role=\"tree\"`.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| items* | `ReadonlyArray<T>` | - | The root items to render in the tree. |\n| itemToStringValue | `((item: T) => string)` | - | Converts an item to its unique string identifier. Defaults to the item itself when it is a string, otherwise `item.id`, `item.value`, or its index path. |\n| itemToStringLabel | `((item: T) => string)` | - | Converts an item to its accessible label and typeahead string. Defaults to the item itself when it is a string, otherwise `item.label`, `item.name`, or its value. |\n| getItemChildren | `((item: T) => ReadonlyArray<T>)` | - | Returns the children of an item. Defaults to `item.children` when present. Return `undefined` with `loadChildren` set to mark an item as a lazy branch. |\n| isItemDisabled | `((item: T) => boolean)` | - | Returns whether an item is disabled. Defaults to `Boolean(item.disabled)`. |\n| isItemLeaf | `((item: T) => boolean)` | - | Marks an item as a leaf so it is never treated as a lazy branch when `loadChildren` is set. |\n| loadChildren | `((item: T) => Promise<ReadonlyArray<T>>)` | - | Loads the children of a lazy branch on demand. |\n| onLoadChildrenSuccess | `((details: { item: T; children: ReadonlyArray<T> }) => void)` | - | Callback fired after `loadChildren` resolves for an item. |\n| onLoadChildrenError | `((details: { item: T; error: unknown }) => void)` | - | Callback fired when `loadChildren` rejects or throws for an item. |\n| disabled | `boolean` | `false` | Whether the entire tree should ignore user interaction. |\n| loopFocus | `boolean` | `false` | Whether arrow-key navigation loops from the last visible item back to the first and vice versa. |\n| expandedValue | `ReadonlyArray<string>` | - | Controlled values of open branches. |\n| defaultExpandedValue | `ReadonlyArray<string>` | `[]` | Initial values of open branches for uncontrolled usage. |\n| onExpandedValueChange | `((value: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the open branches change. |\n| expandOnClick | `boolean` | `true` | Whether clicking a branch row toggles its open state. |\n| selectionMode | `Mode` | `'single'` | How many items can be selected (`'none'`, `'single'`, or `'multiple'`). |\n| value | `TreeRootValue<Mode>` | - | Controlled selected value (`string \\| null` in `'single'` mode, `ReadonlyArray<string>` in `'multiple'` mode). |\n| defaultValue | `TreeRootValue<Mode>` | - | Initial selected value for uncontrolled usage (`string \\| null` in `'single'` mode, `ReadonlyArray<string>` in `'multiple'` mode). |\n| onValueChange | `((value: TreeRootOutputValue<Mode>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the selected value changes. |\n| checkable | `boolean` | `false` | Whether items expose a check state (`aria-checked` and `Tree.ItemCheckbox`). |\n| checkCascade | `boolean` | `true` | Whether checking a branch cascades to enabled descendants and derives indeterminate state. |\n| checkedValue | `ReadonlyArray<string>` | - | Controlled values of checked items. |\n| defaultCheckedValue | `ReadonlyArray<string>` | `[]` | Initial values of checked items for uncontrolled usage. |\n| onCheckedValueChange | `((value: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the checked values change. |\n| typeahead | `boolean` | `true` | Whether typing characters moves focus to the next matching visible item. |\n| onAction | `((item: TreeItemInstance<T>) => void)` | - | Callback fired when an item is activated with `Enter`. |\n| onItemFocused | `((item: TreeItemInstance<T>, eventDetails: TreeRootFocusEventDetails) => void)` | - | Callback fired when keyboard navigation or imperative focus moves to an item, providing its flattened pre-order index for external virtualization. |\n| virtualized | `boolean` | `false` | Whether the tree rows are rendered by an external virtualizer. When `true`, nested `Tree.Group` containers are skipped so flattened items can be positioned directly. |\n| keepMounted | `boolean` | `false` | Whether closed branches keep their child `role=\"group\"` mounted in the DOM. |\n| hiddenUntilFound | `boolean` | `false` | Allows the browser's built-in page search to find and expand closed branch contents using `hidden=\"until-found\"`. |\n| children | `JSX.Element \\| ((item: TreeItemInstance<T>) => JSX.Element)` | - | Render function for each visible item, or custom JSX children (such as a virtualized list reading `Tree.useFlattenedItems()`). Defaults to a `Tree.Item` with `Tree.ItemRow`, `Tree.IndentGuide`, `Tree.ItemTrigger`, `Tree.ItemIndicator`, `Tree.ItemCheckbox`, `Tree.ItemLabel`, and `Tree.Group`. |\n| actionsRef | `((actions: TreeRootActions<T>) => void)` | - | A ref callback receiving imperative tree actions. |\n| class | `ClassValue \\| ((state: TreeRoot.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeRoot.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeRoot.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the tree is disabled. |\n| data-selection-mode | - | Indicates the active selection mode (`'none'`, `'single'`, or `'multiple'`). |\n| data-checkable | - | Present when checkboxes are enabled on tree items. |\n\n### Item\n\nRenders a single `role=\"treeitem\"` node containing its `Tree.ItemRow` and, for branches,\nan explicit `Tree.Group`.\nRenders a `<div>` element.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| item* | `TreeItemInstance<T>` | - | The tree item instance received from `Tree.Root`'s `children` render function. |\n| class | `ClassValue \\| ((state: TreeItem.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItem.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItem.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the branch item is open. |\n| data-closed | - | Present when the branch item is closed. |\n| data-selected | - | Present when the item is selected. |\n| data-checked | - | Present when the item's check state is `'checked'`. |\n| data-indeterminate | - | Present when the item's check state is `'indeterminate'`. |\n| data-disabled | - | Present when the item is disabled. |\n| data-leaf | - | Present when the item has no children and cannot load any. |\n| data-loading | - | Present while a lazy branch item is loading its children. |\n| data-focused | - | Present when the item currently holds focus within the tree. |\n\n**Item CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --tree-level | - | Zero-based nesting depth of the tree item (`level - 1`). |\n\n### ItemRow\n\nRow container for a `Tree.Item` that carries the item's own state attributes\n(`data-selected`, `data-focused`, `data-open`, etc.) without leaking to nested children.\nRenders a `<div>` element.\n\n**ItemRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemRow.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemRow.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemRow.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemRow Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the branch item is open. |\n| data-closed | - | Present when the branch item is closed. |\n| data-selected | - | Present when the item is selected. |\n| data-checked | - | Present when the item's check state is `'checked'`. |\n| data-indeterminate | - | Present when the item's check state is `'indeterminate'`. |\n| data-disabled | - | Present when the item is disabled. |\n| data-leaf | - | Present when the item has no children and cannot load any. |\n| data-loading | - | Present while a lazy branch item is loading its children. |\n| data-focused | - | Present when the item currently holds focus within the tree. |\n\n### Group\n\nRenders the nested `role=\"group\"` child container of a `Tree.Item` with height transition support.\nRequires explicit `children` (either JSX elements or a child render function).\nRenders a `<div>` element.\n\n**Group Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children* | `JSX.Element \\| ((item: TreeItemInstance<T>) => JSX.Element)` | - | Explicit nested children to render inside the group. Accepts either JSX children or a render function receiving each child `TreeItemInstance`. |\n| keepMounted | `boolean` | - | Whether to keep the nested child group mounted in the DOM while closed. Overrides `keepMounted` on `Tree.Root`. |\n| hiddenUntilFound | `boolean` | - | Allows the browser's built-in page search to find and expand closed branch contents using `hidden=\"until-found\"`. Overrides `hiddenUntilFound` on `Tree.Root`. |\n| class | `ClassValue \\| ((state: TreeGroup.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeGroup.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeGroup.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Group Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-disabled | - | Present when the owning branch item is disabled. |\n| data-starting-style | - | Present when the group begins animating in. |\n| data-ending-style | - | Present when the group is animating out. |\n\n**Group CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --tree-group-height | number | The tree group's height. |\n| --tree-group-width | number | The tree group's width. |\n\n### IndentGuide\n\nRenders one indent guide segment per ancestor depth of the surrounding `Tree.Item`,\nallowing full-width item rows without padding-based indentation.\nRenders zero or more `<span>` elements.\n\n**IndentGuide Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeIndentGuide.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeIndentGuide.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeIndentGuide.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**IndentGuide Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-depth | - | Zero-based ancestor depth represented by this guide segment. |\n| data-level | - | One-based level of the owning tree item. |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-selected | - | Present when the owning item is selected. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemTrigger\n\nExpand/collapse trigger for a `Tree.Item`. Clicking it toggles the branch without\nadding an extra tab stop (the `treeitem` owns keyboard focus and expansion).\nRenders a `<span>` element.\n\n**ItemTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemTrigger.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemTrigger.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemTrigger.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-leaf | - | Present when the owning item is a leaf with no children. |\n| data-loading | - | Present while the owning lazy branch is loading its children. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemIndicator\n\nPure visual expand/collapse state indicator (e.g. a chevron or spinner icon) for a `Tree.Item`.\nDoes not bind click handlers on its own; wrap it in `Tree.ItemTrigger` when using\n`expandOnClick={false}` to restrict branch toggling to the trigger.\nRenders a `<span>` element.\n\n**ItemIndicator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemIndicator.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemIndicator.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemIndicator.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemIndicator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-leaf | - | Present when the owning item has no children and cannot load any. |\n| data-loading | - | Present while a lazy branch item is loading its children. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemCheckbox\n\nCheckbox control bound to the check state of the surrounding `Tree.Item`.\nRenders nothing unless `checkable` is enabled on `Tree.Root`.\nRenders a `<button>` element.\n\n**ItemCheckbox Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| class | `ClassValue \\| ((state: TreeItemCheckbox.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemCheckbox.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemCheckbox.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemCheckbox Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-checked | - | Present when the owning item is checked. |\n| data-unchecked | - | Present when the owning item is unchecked. |\n| data-indeterminate | - | Present when the owning item's check state is indeterminate. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemLabel\n\nDisplays the text label of the surrounding `Tree.Item`, defaulting to `item.label`\nwhen no `children` are provided.\nRenders a `<span>` element.\n\n**ItemLabel Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemLabel.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemLabel.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemLabel.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### ItemAction\n\nContainer for trailing interactive actions inside a `Tree.Item`.\nClicks inside `Tree.ItemAction` never select or expand the owning item.\nRenders a `<div>` element.\n\n**ItemAction Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemAction.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemAction.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemAction.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### useItem\n\nReturns the `TreeItemInstance` of the nearest enclosing `Tree.Item`.\nThrows when called outside a `Tree.Item`.\n\n### useFlattenedItems\n\nReturns the currently visible flattened tree items in pre-order.\nTreat the result as read-only: intended for custom or virtualized rendering inside `Tree.Root`.\n",[`Root`,`Item`,`ItemRow`,`Group`,`IndentGuide`,`ItemTrigger`,`ItemIndicator`,`ItemCheckbox`,`ItemLabel`,`ItemAction`,`useItem`,`useFlattenedItems`]);function bt(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||St(`Demo`,!0),o||St(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(Ne,{}),title:`Tree.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Provide an accessible name`}),`: Always label `,t(a.code,{children:`<Tree.Root>`}),` with `,t(a.code,{children:`aria-label`}),` or `,t(a.code,{children:`aria-labelledby`}),` so assistive technologies announce the purpose of the tree view.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Avoid for site navigation`}),`: A `,t(a.code,{children:`role="tree"`}),` widget is designed for hierarchical data browsers (such as file explorers, outlines, or permission pickers) with arrow-key roving focus. For primary website navigation, use `,t(a.a,{href:`/components/navigation-menu`,children:`Navigation Menu`}),` or nested links instead.`]}),`
`,n(a.li,{children:[n(a.strong,{children:[`Style rows on `,t(a.code,{children:`<Tree.ItemRow>`})]}),`: Apply hover, selection, and focus styles to `,t(a.code,{children:`<Tree.ItemRow>`}),` rather than `,t(a.code,{children:`<Tree.Item>`}),`. Because `,t(a.code,{children:`<Tree.Item>`}),` wraps both the row and its nested `,t(a.code,{children:`<Tree.Group>`}),`, styling `,t(a.code,{children:`<Tree.ItemRow>`}),` keeps state attributes (`,t(a.code,{children:`data-selected`}),`, `,t(a.code,{children:`data-disabled`}),`, `,t(a.code,{children:`data-open`}),`) scoped to that row without leaking to descendants.`]}),`
`,n(a.li,{children:[n(a.strong,{children:[`Choose between `,t(a.code,{children:`<Tree.ItemIndicator>`}),` and `,t(a.code,{children:`<Tree.ItemTrigger>`})]}),`: Render `,t(a.code,{children:`<Tree.ItemIndicator>`}),` directly when clicking anywhere on a branch row should toggle expansion (`,t(a.code,{children:`expandOnClick={true}`}),`, the default). When setting `,t(a.code,{children:`expandOnClick={false}`}),` so clicking a row only selects it, wrap `,t(a.code,{children:`<Tree.ItemIndicator>`}),` in `,t(a.code,{children:`<Tree.ItemTrigger>`}),` to provide a dedicated expand/collapse control.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Isolate inline row actions`}),`: Wrap secondary buttons or menus inside `,t(a.code,{children:`<Tree.ItemRow>`}),` with `,t(a.code,{children:`<Tree.ItemAction>`}),` so pointer interactions do not trigger row selection or branch expansion.`]}),`
`,n(a.li,{children:[n(a.strong,{children:[`Animating `,t(a.code,{children:`<Tree.Group>`})]}),`: Animate branch height using `,t(a.code,{children:`var(--tree-group-height)`}),` with `,t(a.code,{children:`overflow: hidden`}),`, setting `,t(a.code,{children:`height: 0`}),` on `,t(a.code,{children:`[data-starting-style]`}),` and `,t(a.code,{children:`[data-ending-style]`}),`. `,t(a.code,{children:`<Tree.Group>`}),` remains mounted until its closing animation completes.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose custom full-width item rows inside `,t(a.code,{children:`Tree.Root`}),`'s `,t(a.code,{children:`children`}),` render function, passing explicit children to `,t(a.code,{children:`Tree.Group`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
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
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`expand-on-click`,children:`Expand on click`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`expandOnClick={false}`}),` and wrap `,t(a.code,{children:`Tree.ItemIndicator`}),` inside `,t(a.code,{children:`Tree.ItemTrigger`}),` so clicking an item row only selects it while clicking the trigger toggles branch expansion.`]}),`
`,t(s,{preview:t(at,{}),title:`TreeExpandOnClick.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,t(a.h3,{id:`controlled`,children:`Controlled`}),`
`,n(a.p,{children:[`Control expansion and selection externally with `,t(a.code,{children:`expandedValue`}),` / `,t(a.code,{children:`onExpandedValueChange`}),` and `,t(a.code,{children:`value`}),` / `,t(a.code,{children:`onValueChange`}),`, or invoke imperative helpers via `,t(a.code,{children:`actionsRef`}),`.`]}),`
`,t(s,{preview:t(Ye,{}),title:`TreeControlled.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,t(a.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`selectionMode="multiple"`}),` to narrow `,t(a.code,{children:`value`}),` and `,t(a.code,{children:`onValueChange`}),` to `,t(a.code,{children:`string[]`}),`, enabling `,t(a.code,{children:`Cmd/Ctrl+Click`}),`, `,t(a.code,{children:`Shift+Click`}),`, and `,t(a.code,{children:`Cmd/Ctrl+A`}),`. Combine with `,t(a.code,{children:`expandOnClick={false}`}),` and `,t(a.code,{children:`Tree.ItemTrigger`}),` so clicking a row selects it while only clicking the trigger toggles expansion.`]}),`
`,t(s,{preview:t(vt,{}),title:`TreeMultiple.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,t(a.h3,{id:`cascading-checkboxes`,children:`Cascading checkboxes`}),`
`,n(a.p,{children:[`Enable `,t(a.code,{children:`checkable`}),` to expose `,t(a.code,{children:`aria-checked`}),` and render `,t(a.code,{children:`Tree.ItemCheckbox`}),`. By default `,t(a.code,{children:`checkCascade`}),` is `,t(a.code,{children:`true`}),`, so checking a branch checks its enabled descendants and derives `,t(a.code,{children:`indeterminate`}),` state on partially checked parents.`]}),`
`,t(s,{preview:t(He,{}),title:`TreeCheckboxes.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,t(a.h3,{id:`lazy-loading`,children:`Lazy loading`}),`
`,n(a.p,{children:[`Provide `,t(a.code,{children:`loadChildren`}),` and `,t(a.code,{children:`isItemLeaf`}),` to load branch children asynchronously when a branch is opened.`]}),`
`,t(s,{preview:t(ft,{}),title:`TreeLazyLoad.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,t(a.h3,{id:`disabled`,children:`Disabled`}),`
`,n(a.p,{children:[`Disable individual items via `,t(a.code,{children:`item.disabled`}),` (or `,t(a.code,{children:`isItemDisabled`}),`) or disable the entire tree with `,t(a.code,{children:`disabled`}),` on `,t(a.code,{children:`Tree.Root`}),`. Disabled items are skipped during keyboard navigation.`]}),`
`,t(s,{preview:t(et,{}),title:`TreeDisabled.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t($.Item,{}),`
`,t(a.h3,{id:`item-row`,children:`ItemRow`}),`
`,t($.ItemRow,{}),`
`,t(a.h3,{id:`indent-guide`,children:`IndentGuide`}),`
`,t($.IndentGuide,{}),`
`,t(a.h3,{id:`group`,children:`Group`}),`
`,t($.Group,{}),`
`,t(a.h3,{id:`item-trigger`,children:`ItemTrigger`}),`
`,t($.ItemTrigger,{}),`
`,t(a.h3,{id:`item-indicator`,children:`ItemIndicator`}),`
`,t($.ItemIndicator,{}),`
`,t(a.h3,{id:`item-checkbox`,children:`ItemCheckbox`}),`
`,t($.ItemCheckbox,{}),`
`,t(a.h3,{id:`item-label`,children:`ItemLabel`}),`
`,t($.ItemLabel,{}),`
`,t(a.h3,{id:`item-action`,children:`ItemAction`}),`
`,t($.ItemAction,{})]})}function xt(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(bt,e)})):bt(e)}function St(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ct=e=>t(xt,Object.assign({frontmatter:Tt,headings:Et,routePath:`/components/tree`,path:`components/tree/index`},e)),wt={info:{title:`Tree`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,section:`Components`},metadata:{title:`Tree — @subf/ui`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,meta:[{property:`og:title`,content:`Tree — @subf/ui`},{property:`og:description`,content:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`},{property:`og:url`,content:`https://ui.subf.dev/components/tree`},{name:`twitter:title`,content:`Tree — @subf/ui`},{name:`twitter:description`,content:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/tree`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/tree`},{rel:`alternate`,href:`/preview/feat-virtualized-primitives/components/tree.md`}]}},Tt={title:`Tree`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,section:`Components`,package:`@subf/ui/tree`},Et=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Expand on click`,slug:`expand-on-click`},{depth:3,text:`Controlled`,slug:`controlled`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Cascading checkboxes`,slug:`cascading-checkboxes`},{depth:3,text:`Lazy loading`,slug:`lazy-loading`},{depth:3,text:`Disabled`,slug:`disabled`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemRow`,slug:`item-row`},{depth:3,text:`IndentGuide`,slug:`indent-guide`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`ItemTrigger`,slug:`item-trigger`},{depth:3,text:`ItemIndicator`,slug:`item-indicator`},{depth:3,text:`ItemCheckbox`,slug:`item-checkbox`},{depth:3,text:`ItemLabel`,slug:`item-label`},{depth:3,text:`ItemAction`,slug:`item-action`}];export{Ct as default,Tt as frontmatter,Et as headings,wt as route};