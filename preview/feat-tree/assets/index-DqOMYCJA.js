import{a as e,o as t,s as n,t as r}from"./mdx-components-0LiZlV6m.js";import{$ as i,D as a,G as o,I as s,J as c,Mt as l,N as u,Q as d,U as f,X as p,et as m,ft as h,g,h as _,j as v,lt as y,m as b,q as x,rt as S,ut as C,w,z as T}from"./base-CwQhToQ_.js";import{t as E}from"./createTypes-B1HM1HGT.js";import{t as D}from"./create-context-provider-BXXyFt_N.js";import{t as ee}from"./event-listener-DF01zb1S.js";import{t as O}from"./render-CY7QomNa.js";import{t as k}from"./events-BaLBf7KP.js";import{n as A}from"./direction-context-Db-vnyKs.js";import{t as j}from"./typeahead-D_tl6iJJ.js";import{t as M}from"./controllable-value-Bdtkp7q5.js";import{t as N}from"./event-details-bAch4_7V.js";import{t as P}from"./reasons-9a1L_1WR.js";var[te,F]=D(`Tree.Item`),[ne,I]=D(`Tree.Root`);function L(e){let t=I(),n=F(),[r,i]=S();n.markGroupRendered();let o=()=>e.hiddenUntilFound??t.hiddenUntilFound(),s=()=>e.keepMounted??t.keepMounted(),c=()=>n.item.hasChildren&&(n.item.open||s()||o());d(()=>[r(),o()],([e,t])=>{if(e&&t)return ee(e,`beforematch`,()=>{!n.item.open&&!n.item.disabled&&n.item.expand()})});let l={get open(){return n.item.open},get disabled(){return n.item.disabled}},u=C(e,`keepMounted`,`hiddenUntilFound`,`ref`,`children`);return a(()=>a(()=>!!c())()?p(O,y({defaultTag:`ul`,state:l,role:`group`,get hidden(){return a(()=>!!n.item.open)()?void 0:!o()||`until-found`}},u,{get"data-open"(){return n.item.open?``:void 0},get"data-closed"(){return n.item.open?void 0:``},get"data-disabled"(){return n.item.disabled?``:void 0},ref:[e.ref,i],get children(){return[p(f,{get each(){return n.item.children},children:e=>t.renderItem(e)}),a(()=>e.children)]}})):void 0)}function R(e){let t=I(),n=F(),r=()=>e.nativeButton!==!1,i=()=>n.item.checkedState===`checked`,o=()=>n.item.checkedState===`indeterminate`,s=()=>n.item.checkedState===`unchecked`,c={get checkedState(){return n.item.checkedState},get checked(){return i()},get indeterminate(){return o()},get disabled(){return n.item.disabled}},l=e=>{e.preventDefault(),t.state.setChecked(n.item.value,!i(),e)},u=C(e,`nativeButton`,`onClick`,`children`);return a(()=>a(()=>!!t.state.options.checkable())()?p(O,y({defaultTag:`button`,state:c,get type(){return r()?`button`:void 0}},u,{"aria-hidden":`true`,tabindex:-1,get disabled(){return a(()=>!!r())()&&n.item.disabled||void 0},"data-tree-checkbox":``,get"data-checked"(){return i()?``:void 0},get"data-unchecked"(){return s()?``:void 0},get"data-indeterminate"(){return o()?``:void 0},get"data-disabled"(){return n.item.disabled?``:void 0},get onClick(){return k(e.onClick,l)},get children(){return e.children}})):void 0)}function re(e){let t=F(),n={get level(){return t.item.level},get open(){return t.item.open},get selected(){return t.item.selected},get checkedState(){return t.item.checkedState},get disabled(){return t.item.disabled},get leaf(){return t.item.leaf},get loading(){return t.item.loading},get focused(){return t.item.focused}},r=C(e,`children`);return p(O,y({defaultTag:`div`,state:n},r,{get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-selected"(){return t.item.selected?``:void 0},get"data-checked"(){return t.item.checkedState===`checked`?``:void 0},get"data-indeterminate"(){return t.item.checkedState===`indeterminate`?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get"data-leaf"(){return t.item.leaf?``:void 0},get"data-loading"(){return t.item.loading?``:void 0},get"data-focused"(){return t.item.focused?``:void 0},get children(){return e.children}}))}function z(e){let t=F(),n={get selected(){return t.item.selected},get disabled(){return t.item.disabled},get open(){return t.item.open}},r=C(e,`children`);return p(O,y({defaultTag:`span`,state:n},r,{get children(){return p(x,{get when(){return e.children!==void 0},get fallback(){return t.item.label},get children(){return e.children}})}}))}function B(e){let t=F(),n={get open(){return t.item.open},get leaf(){return t.item.leaf},get loading(){return t.item.loading},get disabled(){return t.item.disabled}},r=e=>{e.preventDefault(),t.item.toggle()},i=C(e,`onClick`,`children`);return p(O,y({defaultTag:`span`,state:n},i,{"aria-hidden":`true`,"data-tree-trigger":``,get"data-open"(){return t.item.open?``:void 0},get"data-closed"(){return t.item.hasChildren&&!t.item.open?``:void 0},get"data-leaf"(){return t.item.leaf?``:void 0},get"data-loading"(){return t.item.loading?``:void 0},get"data-disabled"(){return t.item.disabled?``:void 0},get onClick(){return k(e.onClick,r)},get children(){return e.children}}))}var V=function(e){return e.level=`--tree-level`,e}({}),ie=`[data-tree-action]`,ae=`a, button, input, select, textarea, label, [role="checkbox"], [data-tree-trigger], [data-tree-checkbox], ${ie}`,H=`button, input[type="checkbox"], input[type="radio"], [role="checkbox"], [role="radio"], [data-tree-trigger], [data-tree-checkbox]`;function U(e){let t=e.currentTarget,n=e.target instanceof Element?e.target:null;if(!(t instanceof Element)||!n||n.closest(`[role="treeitem"]`)!==t)return!1;let r=n.closest(`[role="group"]`);return!r||!t.contains(r)}function W(e,t){let n=e.currentTarget,r=e.target instanceof Element?e.target.closest(t):null;return n instanceof Element&&!!r&&r!==n&&n.contains(r)}function G(e){let t=I(),[n,r]=S(),i=!1;d(()=>[n(),e.item.value],([e,n])=>{if(e)return t.state.navigation.registerElement(n,e)});let o={get level(){return e.item.level},get open(){return e.item.open},get selected(){return e.item.selected},get checkedState(){return e.item.checkedState},get disabled(){return e.item.disabled},get leaf(){return e.item.leaf},get loading(){return e.item.loading},get focused(){return e.item.focused}},s=n=>{U(n)&&!W(n,ae)&&!e.item.disabled&&t.state.handleClick(n,e.item.value)},c=n=>{t.state.navigation.onKeyDown(n,e.item.value)},l=n=>{U(n)&&!e.item.disabled&&t.state.setFocusedKey(e.item.value)},u=t=>{!U(t)||e.item.disabled||W(t,ie)||(W(t,H)||!W(t,ae)&&(t.detail>1||t.shiftKey))&&(t.preventDefault(),t.currentTarget instanceof HTMLElement&&t.currentTarget.focus())},f=C(e,`item`,`ref`,`onClick`,`onKeyDown`,`onFocusIn`,`onMouseDown`,`children`);return p(te,{value:{get item(){return e.item},markGroupRendered(){i=!0}},get children(){return p(O,y({defaultTag:`li`,state:o,role:`treeitem`,get"aria-label"(){return e.item.label}},f,{get baseStyle(){return{[V.level]:String(e.item.level-1)}},get tabindex(){return a(()=>!!e.item.disabled)()?void 0:t.state.navigation.isTabStop(e.item.value)?0:-1},get"aria-level"(){return e.item.level},get"aria-posinset"(){return e.item.posInSet},get"aria-setsize"(){return e.item.setSize},get"aria-expanded"(){return a(()=>!!e.item.hasChildren)()?e.item.open?`true`:`false`:void 0},get"aria-selected"(){return a(()=>t.state.selectionMode()===`none`)()?void 0:e.item.selected?`true`:`false`},get"aria-checked"(){return a(()=>!!t.state.options.checkable())()?a(()=>e.item.checkedState===`indeterminate`)()?`mixed`:e.item.checkedState===`checked`?`true`:`false`:void 0},get"aria-disabled"(){return e.item.disabled?`true`:void 0},get"aria-busy"(){return e.item.loading?`true`:void 0},get"data-open"(){return e.item.open?``:void 0},get"data-closed"(){return e.item.hasChildren&&!e.item.open?``:void 0},get"data-selected"(){return e.item.selected?``:void 0},get"data-checked"(){return e.item.checkedState===`checked`?``:void 0},get"data-indeterminate"(){return e.item.checkedState===`indeterminate`?``:void 0},get"data-disabled"(){return e.item.disabled?``:void 0},get"data-leaf"(){return e.item.leaf?``:void 0},get"data-loading"(){return e.item.loading?``:void 0},get"data-focused"(){return e.item.focused?``:void 0},ref:[e.ref,r],get onClick(){return k(e.onClick,s)},get onKeyDown(){return k(e.onKeyDown,c)},get onFocusIn(){return k(e.onFocusIn,l)},get onMouseDown(){return k(e.onMouseDown,u)},get children(){return[a(()=>e.children),p(x,{get when(){return!i&&e.item.hasChildren},get children(){return p(L,{})}})]}}))}})}function K(e){return typeof e==`object`&&!!e}function oe(e,t){if(typeof e==`string`)return e;if(K(e)){if(typeof e.id==`string`||typeof e.id==`number`)return String(e.id);if(typeof e.value==`string`||typeof e.value==`number`)return String(e.value)}return t}function se(e,t){if(typeof e==`string`)return e;if(K(e)){if(typeof e.label==`string`)return e.label;if(typeof e.name==`string`)return e.name}return t}function ce(e){if(K(e)&&Array.isArray(e.children))return e.children}function le(e){return K(e)&&e.disabled===!0}function ue(e,t,n){let r=new Map,i=!!t.loadChildren,a=!!t.disabled;function o(e,s,c,l){let u=[],d=e.length;return e.forEach((e,f)=>{let p=l?`${l}.${f}`:String(f),m=t.itemToStringValue?t.itemToStringValue(e):oe(e,p);if(r.has(m))return;let h=n[m],g=(t.getItemChildren?t.getItemChildren(e):ce(e))??(h?.raw===e?h.children:void 0),_=g===void 0&&i&&!t.isItemLeaf?.(e),v=a||(t.isItemDisabled?!!t.isItemDisabled(e):le(e)),y=t.itemToStringLabel?t.itemToStringLabel(e)??m:se(e,m),b={key:m,raw:e,parentKey:s,childrenKeys:[],posInSet:f+1,setSize:d,level:c,hasChildren:g?g.length>0:_,needsLoad:_,disabled:v,label:y};r.set(m,b),u.push(m),g?.length&&(b.childrenKeys=o(g,m,c+1,p))}),u}return{nodes:r,rootKeys:o(e,void 0,1,``)}}function de(e,t){let n=[];function r(i){for(let a of i){n.push(a);let i=e.nodes.get(a);i&&i.childrenKeys.length>0&&t(a)&&r(i.childrenKeys)}}return r(e.rootKeys),n}function fe(e,t){let n=[],r=e.nodes.get(t)?.parentKey;for(;r!==void 0;)n.push(r),r=e.nodes.get(r)?.parentKey;return n}function pe(e,t){let n=[];function r(t){for(let i of t){n.push(i);let t=e.nodes.get(i);t&&r(t.childrenKeys)}}return r(e.nodes.get(t)?.childrenKeys??[]),n}function me(e,t){let n=e.nodes.get(t)?.parentKey;return n===void 0?e.rootKeys:e.nodes.get(n)?.childrenKeys??[]}function q(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function he(e,t,n){let r=new Map;if(!n){for(let n of e.nodes.keys())r.set(n,t.has(n)?`checked`:`unchecked`);return r}function i(n,a){let o=e.nodes.get(n);if(!o)return;let s=!o.disabled&&a||t.has(n);if(r.set(n,s?`checked`:`unchecked`),o.childrenKeys.length===0)return;let c=0,l=0,u=0;for(let t of o.childrenKeys){if(i(t,s),e.nodes.get(t)?.disabled)continue;u+=1;let n=r.get(t);n===`checked`?c+=1:n===`unchecked`&&(l+=1)}u>0&&r.set(n,c===u?`checked`:l===u?`unchecked`:`indeterminate`)}for(let t of e.rootKeys)i(t,!1);return r}function ge(e){let t=[];for(let[n,r]of e)r===`checked`&&t.push(n);return t}var _e=1e3;function ve(e){let t=A(),n=new Map,r,a,o,s=t=>!!e.registry().nodes.get(t)?.disabled,c=i(()=>new Set(e.flattenedKeys())),u=i(()=>e.flattenedKeys().filter(e=>!s(e))),d=i(()=>{let t=e.getFocusedKey();for(;t!==void 0&&(!c().has(t)||s(t));)t=e.registry().nodes.get(t)?.parentKey;if(t!==void 0)return t;let n=u(),r=new Set(e.selectedKeys());return n.find(e=>r.has(e))??n[0]}),[f,p]=S(!1),g=i(()=>{if(e.getFocusedKey()===void 0)return;let t=d();if(t!==void 0)return f()||!r?t:void 0}),_,v=m(e=>{let t=d();_!==void 0&&_!==t&&delete e[_],t!==void 0&&(e[t]=!0),_=t},{}),y=e=>v[e]===!0,b,x=m(e=>{let t=g();b!==void 0&&b!==t&&delete e[b],t!==void 0&&(e[t]=!0),b=t},{}),C=e=>x[e]===!0;function w(){return!!r&&r.contains(r.ownerDocument.activeElement)}function T(t,r){let i=l(e.registry).nodes.get(t);if(!i||i.disabled||(e.setFocusedKey(t),r?.dom===!1))return;let a=n.get(t);a?.isConnected?(o=void 0,a.focus(),p(w())):(o={key:t,expires:Date.now()+_e},p(!0))}function E(e,t){return n.set(e,t),o?.key===e&&o.expires>Date.now()&&n.get(e)===t&&t.isConnected&&(o=void 0,t.focus(),p(w())),()=>{n.get(e)===t&&n.delete(e)}}function D(t,n,r,i){n&&e.selectRange(t,r,i),T(t)}function O(t,n,r,i){let a=e.flattenedKeys();if(a.length===0)return;let o=a.indexOf(t),c=o+n;for(;c>=0&&c<a.length;){let e=a[c];if(e===void 0||!s(e))break;c+=n}let l=a[c];if(l===void 0&&e.loopFocus()){let e=n===1?0:a.length-1;for(;e>=0&&e<a.length&&e!==o;){let t=a[e];if(t!==void 0&&!s(t)){l=t;break}e+=n}}l!==void 0&&D(l,r,t,i)}function k(e,t,n,r){let i=u(),a=i[n?i.length-1:0];a!==void 0&&D(a,t,e,r)}function M(t,n){if(!s(t))for(let r of me(e.registry(),t))s(r)||e.expand(r,n)}function N(t,n){let r=l(e.registry).nodes.get(t);if(!r||r.disabled)return;e.getSelectionMode()===`none`?r.hasChildren&&e.toggle(t,n):e.selectOnly(t,n);let i=e.getItem(t);i&&e.onAction(i)}function P(t,n){s(t)||(e.isCheckable()?e.toggleCheck(t,n):e.getSelectionMode()===`multiple`?e.toggleSelect(t,n):e.select(t,n))}let te=j({items:u,getActiveIndex:()=>u().indexOf(d()??``),getText:t=>e.registry().nodes.get(t)?.label??t,onMatch:e=>T(e)});function F(n,r){if(n.target!==n.currentTarget||n.altKey||!e.registry().nodes.has(r))return;let i=t()===`rtl`||n.currentTarget instanceof Element&&n.currentTarget.closest(`[dir]`)?.getAttribute(`dir`)?.toLowerCase()===`rtl`,a=i?`ArrowLeft`:`ArrowRight`,o=i?`ArrowRight`:`ArrowLeft`;if(n.key===`ArrowDown`)n.preventDefault(),O(r,1,n.shiftKey,n);else if(n.key===`ArrowUp`)n.preventDefault(),O(r,-1,n.shiftKey,n);else if(n.key===`Home`)n.preventDefault(),k(r,n.shiftKey,!1,n);else if(n.key===`End`)n.preventDefault(),k(r,n.shiftKey,!0,n);else if(n.key===`Enter`)n.preventDefault(),N(r,n);else if(n.key===` `)n.preventDefault(),P(r,n);else if(n.key===`*`)n.preventDefault(),M(r,n);else if((n.key===`a`||n.key===`A`)&&(n.ctrlKey||n.metaKey)&&e.getSelectionMode()===`multiple`)n.preventDefault(),e.selectAll(n);else if(n.key===a){let t=l(e.registry).nodes.get(r);if(!t?.hasChildren)return;if(n.preventDefault(),!e.isExpanded(r)){e.expand(r,n);return}let i=t.childrenKeys.find(e=>!s(e));i!==void 0&&T(i)}else if(n.key===o){let t=l(e.registry).nodes.get(r);if(!t)return;if(t.hasChildren&&e.isExpanded(r)&&!t.disabled){n.preventDefault(),e.collapse(r,n);return}let i=t.parentKey;for(;i!==void 0&&s(i);)i=e.registry().nodes.get(i)?.parentKey;i!==void 0&&(n.preventDefault(),T(i))}else e.isTypeaheadEnabled()&&te.handleKeyDown(n)}return h(()=>()=>{a?.(),a=void 0,n.clear(),o=void 0}),{tabStopKey:d,focusedKey:g,isTabStop:y,isFocused:C,focus:T,onKeyDown:F,registerElement:E,registerRoot:e=>{a?.(),r=e,p(e.contains(e.ownerDocument.activeElement));let t=ee(e,`focusin`,()=>p(!0)),n=ee(e,`focusout`,t=>{e.contains(t.relatedTarget)||p(!1)}),i=()=>{t(),n()};return a=i,()=>{i(),a===i&&(a=void 0,r=void 0,p(!1))}},isFocusWithin:()=>f()||w()}}var ye=class{value;getState;lastNode;constructor(e,t){this.getState=e,this.value=t.key,this.lastNode=t}get state(){return this.getState()}get node(){let e=this.state.registry().nodes.get(this.value);return e&&(this.lastNode=e),this.lastNode}get raw(){return this.node.raw}get level(){return this.node.level}get posInSet(){return this.node.posInSet}get setSize(){return this.node.setSize}get hasChildren(){return this.node.hasChildren}get leaf(){return!this.node.hasChildren}get lastChild(){let e=this.node;return e.posInSet===e.setSize}get parentValue(){return this.node.parentKey}get children(){return this.node.childrenKeys.flatMap(e=>this.state.getItem(e)??[])}get label(){return this.node.label}get disabled(){return this.node.disabled}get open(){return this.state.isExpanded(this.value)}get selected(){return this.state.isSelected(this.value)}get loading(){return this.state.isLoading(this.value)}get focused(){return this.state.navigation.isFocused(this.value)}get checkedState(){return this.state.getCheckedState(this.value)}expand(){this.state.expand(this.value)}collapse(){this.state.collapse(this.value)}toggle(){this.state.toggle(this.value)}select(){this.state.select(this.value)}toggleSelect(){this.state.toggleSelect(this.value)}toggleCheck(){this.state.toggleCheck(this.value)}focus(){this.state.focus(this.value)}};function be(e){return e?typeof KeyboardEvent<`u`&&e instanceof KeyboardEvent?P.keyboard:P.pointer:P.imperativeAction}function xe(e){if(e!==void 0)return e===null?[]:typeof e==`string`?[e]:e}function Se(e){let[t,n]=S(),[r,a]=S([]),[o,s]=S({}),c=new Map,u=new Map,f=i(()=>e.items()),p=i(()=>{let t=ue(f(),{itemToStringValue:e.itemToStringValue,getItemChildren:e.getItemChildren,itemToStringLabel:e.itemToStringLabel,isItemDisabled:e.isItemDisabled,isItemLeaf:e.isItemLeaf,loadChildren:e.loadChildren,disabled:e.disabled()},o());for(let e of u.keys())t.nodes.has(e)||u.delete(e);return t}),g=e=>!!Q.registry().nodes.get(e)?.disabled,_=new Set,v=m(e=>{let t=new Set(r());for(let n of t)_.has(n)||(e[n]=!0);for(let n of _)t.has(n)||delete e[n];_=t},{}),y=!1;h(()=>()=>{y=!0});async function b(t,n,r){let i;try{i=await r(n)}catch(r){return y||(a(e=>e.filter(e=>e!==t)),e.onLoadChildrenError?.({item:n,error:r})),!1}finally{c.delete(t)}return!y&&(s(e=>({...e,[t]:{raw:n,children:i}})),a(e=>e.filter(e=>e!==t)),e.onLoadChildrenSuccess?.({item:n,children:i}),!0)}function x(t){let n=e.loadChildren;if(!t||!n)return Promise.resolve(!1);if(!t.needsLoad)return Promise.resolve(!0);let r=c.get(t.key);if(r)return r;a(e=>[...e,t.key]);let i=b(t.key,t.raw,n);return c.set(t.key,i),i}let[C,w]=M({value:e.expandedValue,defaultValue:()=>e.defaultExpandedValue()??[],onChange:(t,n)=>{n&&e.onExpandedValueChange?.([...t],n)}});function T(e,t){let n=C(),r=e(n);if(q(n,r))return;let i=N(be(t),t);w(r,i)}let E=i(()=>new Set(C())),D=new Set,ee=m(e=>{let t=E();for(let n of D)t.has(n)||delete e[n];for(let n of t)D.has(n)||(e[n]=!0);D=t},{}),O=e=>ee[e]===!0;function k(e,t){T(t=>{let n=new Set(t),r=e.filter(e=>!n.has(e));return r.length>0?[...t,...r]:t},t)}function A(e,t){let n=p().nodes.get(e);!n?.hasChildren||n.disabled||O(e)||(n.needsLoad?x(n).then(n=>{n&&Q.registry().nodes.get(e)?.hasChildren&&k([e],t)}):k([e],t))}function j(e,t){O(e)&&!g(e)&&T(t=>t.filter(t=>t!==e),t)}function P(e,t){O(e)?j(e,t):A(e,t)}function te(){let e=[];for(let t of p().nodes.values())t.hasChildren&&!t.disabled&&e.push(t.key);k(e)}function F(){C().some(e=>!g(e))&&T(e=>e.filter(e=>g(e)))}function ne(e){k(fe(p(),e).filter(e=>!g(e)))}let I=i(()=>{let e=E();return de(p(),t=>e.has(t))},{equals:q}),L=()=>e.selectionMode(),[R,re]=M({value:()=>xe(e.value()),defaultValue:()=>xe(e.defaultValue())??[],onChange:(t,n)=>{if(n){let r=L()===`multiple`?[...t]:t[0]??null;e.onValueChange?.(r,n)}}});function z(e,t){let n=R(),r=e(n);if(q(n,r))return;let i=N(be(t),t);re(r,i)}let B=i(()=>new Set(R())),V=new Set,ie=m(e=>{let t=B();for(let n of V)t.has(n)||delete e[n];for(let n of t)V.has(n)||(e[n]=!0);V=t},{}),ae=e=>ie[e]===!0,H,U=new Set,W=e=>{let t=p().nodes.get(e);return L()!==`none`&&!!t&&!t.disabled};function G(e,t){W(e)&&(H=e,U=new Set([...R(),e]),L()===`multiple`?z(t=>t.includes(e)?t:[...t,e],t):z(()=>[e],t))}function K(e,t){W(e)&&(H=e,U=new Set,z(()=>[e],t))}function oe(e,t){g(e)||(H=e,U.delete(e),z(t=>t.includes(e)?t.filter(t=>t!==e):t,t))}function se(e,t){B().has(e)?oe(e,t):G(e,t)}function ce(e){if(L()!==`multiple`)return;let t=[];for(let e of p().nodes.values())e.disabled||t.push(e.key);z(()=>t,e),U=new Set(t)}function le(){H=void 0,U=new Set,z(()=>[])}function me(e,t,n){if(L()!==`multiple`)return;let r=I(),i=H??t;if(i===void 0||!r.includes(i)||g(i)){if(i=r.includes(e)&&!g(e)?e:void 0,i===void 0)return;H=i,U=new Set(R())}else H===void 0&&(H=i,U=new Set(R()));let a=r.indexOf(i),o=r.indexOf(e);if(a===-1||o===-1)return;let s=Math.min(a,o),c=Math.max(a,o),l=new Set(U);for(let e=s;e<=c;e+=1){let t=r[e];t!==void 0&&!g(t)&&l.add(t)}z(()=>[...l],n)}let[_e,Se]=M({value:e.checkedValue,defaultValue:()=>e.defaultCheckedValue()??[],onChange:(t,n)=>{n&&e.onCheckedValueChange?.([...t],n)}});function Ce(e,t){let n=_e(),r=e(n);if(q(n,r))return;let i=N(be(t),t);Se(r,i)}let J=i(()=>he(p(),new Set(_e()),e.checkCascade())),we=()=>{let e=p().nodes;return _e().filter(t=>!e.has(t))},Te=i(()=>[...ge(J()),...we()],{equals:q}),Ee=e=>J().get(e)??`unchecked`;function Y(t,n,r){let i=p(),a=i.nodes.get(t);if(!a||a.disabled)return;if(!e.checkCascade()){Ce(e=>n?e.includes(t)?e:[...e,t]:e.filter(e=>e!==t),r);return}let o=we(),s=new Set(ge(J())),c=[t,...pe(i,t).filter(e=>!i.nodes.get(e)?.disabled)];if(n)for(let e of c)s.add(e);else for(let e of[...c,...fe(i,t)])s.delete(e);let l=he(i,s,!0);Ce(()=>[...ge(l),...o],r)}let De=()=>Q;function X(e){let t=p().nodes.get(e);if(!t)return;let n=u.get(e);return n||(n=new ye(De,t),u.set(e,n)),n}let Z=ve({getSelectionMode:L,isCheckable:e.checkable,isTypeaheadEnabled:e.typeahead,loopFocus:e.loopFocus,onAction:t=>e.onAction?.(t),registry:p,flattenedKeys:I,selectedKeys:R,getFocusedKey:t,setFocusedKey:n,isExpanded:O,expand:A,collapse:j,toggle:P,select:G,selectOnly:K,toggleSelect:se,selectAll:ce,selectRange:me,toggleCheck:(e,t)=>Y(e,Ee(e)!==`checked`,t),getItem:X});d(()=>[I(),p()],([e,{nodes:n}])=>{let r=l(t);if(r===void 0||e.includes(r)&&!n.get(r)?.disabled)return;let i=l(Z.tabStopKey);i!==void 0&&i!==r&&Z.focus(i,{dom:l(Z.isFocusWithin)})},{defer:!0}),d(()=>[p(),C()],([e,t])=>{for(let n of t){let t=e.nodes.get(n);t?.needsLoad&&x(t).then(e=>{let t=Q.registry().nodes.get(n);(!e||t&&!t.hasChildren)&&T(e=>e.filter(e=>e!==n))})}});function Oe(t,n){let r=t.ctrlKey||t.metaKey,i=L();i!==`none`&&(r?se(n,t):t.shiftKey&&i===`multiple`?me(n,Z.tabStopKey()??n,t):K(n,t)),!r&&!t.shiftKey&&e.expandOnClick()&&p().nodes.get(n)?.hasChildren&&P(n,t)}let ke=i(()=>p().rootKeys.flatMap(e=>X(e)??[]),{equals:(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n])}),Q={options:e,registry:p,expandedKeys:C,selectedKeys:R,checkedKeys:Te,loadingKeys:r,flattenedKeys:I,flattenedItems:i(()=>I().flatMap(e=>X(e)??[])),rootItems:ke,selectionMode:L,navigation:Z,isExpanded:O,isSelected:ae,isLoading:e=>v[e]===!0,getCheckedState:Ee,setChecked:Y,setFocusedKey:n,handleClick:Oe,expand:A,collapse:j,toggle:P,expandAll:te,collapseAll:F,expandTo:ne,select:G,deselect:oe,toggleSelect:se,selectAll:ce,clearSelection:le,check:(e,t)=>Y(e,!0,t),uncheck:(e,t)=>Y(e,!1,t),toggleCheck:(e,t)=>Y(e,Ee(e)!==`checked`,t),focus:e=>{let t=X(e);if(!t||t.disabled)return;let n=fe(p(),e),r=n.some(e=>!E().has(e));ne(e),n.every(e=>!g(e))&&(r?queueMicrotask(()=>{y||Z.focus(e)}):Z.focus(e))},getItem:X};return Q}function Ce(e){return p(G,{get item(){return e.item},get children(){return[p(re,{get children(){return[p(B,{}),p(R,{}),p(z,{})]}}),p(L,{})]}})}function J(e){let[t,n]=S(),r=Se({items:()=>e.items,get itemToStringValue(){return e.itemToStringValue},get getItemChildren(){return e.getItemChildren},get itemToStringLabel(){return e.itemToStringLabel},get isItemDisabled(){return e.isItemDisabled},get isItemLeaf(){return e.isItemLeaf},get loadChildren(){return e.loadChildren},onLoadChildrenSuccess:t=>e.onLoadChildrenSuccess?.(t),onLoadChildrenError:t=>e.onLoadChildrenError?.(t),disabled:()=>!!e.disabled,loopFocus:()=>!!e.loopFocus,expandedValue:()=>e.expandedValue,defaultExpandedValue:()=>e.defaultExpandedValue,onExpandedValueChange:(t,n)=>e.onExpandedValueChange?.(t,n),expandOnClick:()=>e.expandOnClick!==!1,selectionMode:()=>e.selectionMode??`single`,value:()=>e.value,defaultValue:()=>e.defaultValue,onValueChange:(t,n)=>e.onValueChange?.(t,n),checkable:()=>!!e.checkable,checkCascade:()=>e.checkCascade!==!1,checkedValue:()=>e.checkedValue,defaultCheckedValue:()=>e.defaultCheckedValue,onCheckedValueChange:(t,n)=>e.onCheckedValueChange?.(t,n),typeahead:()=>e.typeahead!==!1,onAction:t=>e.onAction?.(t)});d(t,e=>{if(e)return r.navigation.registerRoot(e)});let i={expand:e=>r.expand(e),collapse:e=>r.collapse(e),toggle:e=>r.toggle(e),expandAll:()=>r.expandAll(),collapseAll:()=>r.collapseAll(),expandTo:e=>r.expandTo(e),select:e=>r.select(e),deselect:e=>r.deselect(e),toggleSelect:e=>r.toggleSelect(e),selectAll:()=>r.selectAll(),clearSelection:()=>r.clearSelection(),check:e=>r.check(e),uncheck:e=>r.uncheck(e),toggleCheck:e=>r.toggleCheck(e),focus:e=>r.focus(e),getItem:e=>r.getItem(e),isLoading:e=>r.isLoading(e),getExpandedValue:()=>r.expandedKeys(),getValue:()=>r.selectedKeys(),getCheckedValue:()=>r.checkedKeys(),getFocusedValue:()=>r.navigation.focusedKey(),getFlattenedItems:()=>r.flattenedItems()};d(()=>e.actionsRef,e=>{typeof e==`function`&&e(i)});let a=t=>{let n=e.children;return typeof n==`function`?n(t):p(Ce,{item:t})},o={get disabled(){return!!e.disabled},get selectionMode(){return r.selectionMode()},get checkable(){return!!e.checkable}},s=C(e,`items`,`itemToStringValue`,`itemToStringLabel`,`getItemChildren`,`isItemDisabled`,`isItemLeaf`,`loadChildren`,`onLoadChildrenSuccess`,`onLoadChildrenError`,`disabled`,`loopFocus`,`expandedValue`,`defaultExpandedValue`,`onExpandedValueChange`,`expandOnClick`,`selectionMode`,`value`,`defaultValue`,`onValueChange`,`checkable`,`checkCascade`,`checkedValue`,`defaultCheckedValue`,`onCheckedValueChange`,`typeahead`,`onAction`,`keepMounted`,`hiddenUntilFound`,`actionsRef`,`ref`,`children`);return p(ne,{value:{state:r,keepMounted:()=>!!e.keepMounted,hiddenUntilFound:()=>!!e.hiddenUntilFound,renderItem:a},get children(){return p(O,y({defaultTag:`ul`,state:o,role:`tree`,get"aria-disabled"(){return e.disabled?`true`:void 0},get"aria-multiselectable"(){return r.selectionMode()===`multiple`?`true`:void 0}},s,{ref:[e.ref,n],get"data-disabled"(){return e.disabled?``:void 0},get"data-selection-mode"(){return r.selectionMode()},get"data-checkable"(){return e.checkable?``:void 0},get children(){return p(f,{get each(){return r.rootItems()},children:e=>a(e)})}}))}})}var we=T(`<div class="flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 hover:bg-neutral-100 data-[selected]:bg-neutral-200 data-[focused]:outline-2 data-[focused]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:data-[focused]:outline-white"><!$><!/><!$><!/><!$><!/>`),Te=T(`<svg><path d="m6 4 4 4-4 4">`),Ee=T(`<svg><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z">`),Y=T(`<svg><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2">`),De=T(`<svg><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4">`),X=[{id:`src`,name:`src`,children:[{id:`components`,name:`components`,children:[{id:`button`,name:`Button.tsx`},{id:`tree`,name:`Tree.tsx`}]},{id:`index`,name:`index.ts`}]},{id:`package`,name:`package.json`},{id:`readme`,name:`README.md`}];function Z(){return p(J,{"aria-label":`Project files`,items:X,getKey:e=>e.id,getChildren:e=>e.children,getItemLabel:e=>e.name,defaultExpandedKeys:[`src`,`components`],class:`w-full max-w-xs list-none p-0 text-sm text-neutral-900 select-none dark:text-neutral-100`,renderItem:e=>p(G,{item:e,class:`list-none outline-none [&>ul]:list-none [&>ul]:pl-4`,get children(){var t=_(we),n=t.firstChild,[r,i]=g(n.nextSibling),s=r.nextSibling,[l,d]=g(s.nextSibling),f=l.nextSibling,[m,h]=g(f.nextSibling);return w(t,p(B,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return p(Oe,{class:`size-3.5 transition-transform duration-100 group-data-[expanded]:rotate-90`})}}),r,i),w(t,p(c,{get fallback(){return p(Ae,{class:`size-4 shrink-0 text-neutral-500`})},get children(){return[p(o,{get when(){return a(()=>!e.leaf)()&&e.expanded},get children(){return p(Q,{class:`size-4 shrink-0 text-neutral-500`})}}),p(o,{get when(){return!e.leaf},get children(){return p(ke,{class:`size-4 shrink-0 text-neutral-500`})}})]}}),l,d),w(t,p(z,{}),m,h),b(()=>({e:e.selected?``:void 0,t:e.focused?``:void 0}),({e,t:n},r)=>{e!==r?.e&&u(t,`data-selected`,e),n!==r?.t&&u(t,`data-focused`,n)}),t}})})}function Oe(e){var t=_(Te);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),v(),t}function ke(e){var t=_(Ee);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),v(),t}function Q(e){var t=_(Y);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),v(),t}function Ae(e){var t=_(De);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),v(),t}var je=T(`<div class="flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-neutral-100 data-[focused]:outline-2 data-[focused]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[focused]:outline-white"><!$><!/><!$><!/><!$><!/>`),Me=T(`<svg><path d="m6 4 4 4-4 4">`),Ne=T(`<svg><path d="m3 8.5 3.5 3.5 6.5-8">`),Pe=T(`<svg><path d="M3.5 8h9">`),Fe=[{id:`repo`,name:`Repository`,children:[{id:`repo:read`,name:`Read`},{id:`repo:write`,name:`Write`},{id:`repo:admin`,name:`Admin`}]},{id:`issues`,name:`Issues`,children:[{id:`issues:read`,name:`Read`},{id:`issues:write`,name:`Write`}]}];function Ie(){return p(J,{"aria-label":`Permissions`,items:Fe,getKey:e=>e.id,getChildren:e=>e.children,getItemLabel:e=>e.name,defaultExpandedKeys:[`repo`,`issues`],defaultCheckedKeys:[`repo:read`,`issues`],checkable:!0,class:`w-full max-w-xs list-none p-0 text-sm text-neutral-900 select-none dark:text-neutral-100`,renderItem:e=>p(G,{item:e,class:`list-none outline-none [&>ul]:list-none [&>ul]:pl-4`,get children(){var t=_(je),n=t.firstChild,[r,i]=g(n.nextSibling),a=r.nextSibling,[s,l]=g(a.nextSibling),d=s.nextSibling,[f,m]=g(d.nextSibling);return w(t,p(B,{class:`group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible`,get children(){return p(Le,{class:`size-3.5 transition-transform duration-100 group-data-[expanded]:rotate-90`})}}),r,i),w(t,p(R,{class:`inline-flex size-4 shrink-0 items-center justify-center border border-neutral-400 bg-white text-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-950 dark:data-[checked]:border-white dark:data-[checked]:bg-white dark:data-[indeterminate]:border-white dark:data-[indeterminate]:bg-white`,get children(){return p(c,{get children(){return[p(o,{get when(){return e.checkedState===`checked`},get children(){return p(Re,{class:`size-3`})}}),p(o,{get when(){return e.checkedState===`indeterminate`},get children(){return p(ze,{class:`size-3`})}})]}})}}),s,l),w(t,p(z,{}),f,m),b(()=>e.focused?``:void 0,e=>{u(t,`data-focused`,e)}),t}})})}function Le(e){var t=_(Me);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),v(),t}function Re(e){var t=_(Ne);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),v(),t}function ze(e){var t=_(Pe);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`},e,{get class(){return[`block`,e.class]}}],!0),v(),t}var $=E("# Tree\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of an accessible hierarchical tree view with keyboard navigation,\nexpansion, single/multi selection, cascading checkboxes, and lazy loading.\nRenders a `<ul>` element with `role=\"tree\"`.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| items* | `ReadonlyArray<T>` | - | The root items to render in the tree. |\n| itemToStringValue | `((item: T) => string)` | - | Converts an item to its unique string identifier. Defaults to the item itself when it is a string, otherwise `item.id`, `item.value`, or its index path. |\n| itemToStringLabel | `((item: T) => string)` | - | Converts an item to its accessible label and typeahead string. Defaults to the item itself when it is a string, otherwise `item.label`, `item.name`, or its value. |\n| getItemChildren | `((item: T) => ReadonlyArray<T>)` | - | Returns the children of an item. Defaults to `item.children` when present. Return `undefined` with `loadChildren` set to mark an item as a lazy branch. |\n| isItemDisabled | `((item: T) => boolean)` | - | Returns whether an item is disabled. Defaults to `Boolean(item.disabled)`. |\n| isItemLeaf | `((item: T) => boolean)` | - | Marks an item as a leaf so it is never treated as a lazy branch when `loadChildren` is set. |\n| loadChildren | `((item: T) => Promise<ReadonlyArray<T>>)` | - | Loads the children of a lazy branch on demand. |\n| onLoadChildrenSuccess | `((details: { item: T; children: ReadonlyArray<T> }) => void)` | - | Callback fired after `loadChildren` resolves for an item. |\n| onLoadChildrenError | `((details: { item: T; error: unknown }) => void)` | - | Callback fired when `loadChildren` rejects or throws for an item. |\n| disabled | `boolean` | `false` | Whether the entire tree should ignore user interaction. |\n| loopFocus | `boolean` | `false` | Whether arrow-key navigation loops from the last visible item back to the first and vice versa. |\n| expandedValue | `ReadonlyArray<string>` | - | Controlled values of open branches. |\n| defaultExpandedValue | `ReadonlyArray<string>` | `[]` | Initial values of open branches for uncontrolled usage. |\n| onExpandedValueChange | `((value: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the open branches change. |\n| expandOnClick | `boolean` | `true` | Whether clicking a branch row toggles its open state. |\n| selectionMode | `Mode` | `'single'` | How many items can be selected (`'none'`, `'single'`, or `'multiple'`). |\n| value | `TreeRootValue<Mode>` | - | Controlled selected value (`string \\| null` in `'single'` mode, `ReadonlyArray<string>` in `'multiple'` mode). |\n| defaultValue | `TreeRootValue<Mode>` | - | Initial selected value for uncontrolled usage (`string \\| null` in `'single'` mode, `ReadonlyArray<string>` in `'multiple'` mode). |\n| onValueChange | `((value: TreeRootOutputValue<Mode>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the selected value changes. |\n| checkable | `boolean` | `false` | Whether items expose a check state (`aria-checked` and `Tree.ItemCheckbox`). |\n| checkCascade | `boolean` | `true` | Whether checking a branch cascades to enabled descendants and derives indeterminate state. |\n| checkedValue | `ReadonlyArray<string>` | - | Controlled values of checked items. |\n| defaultCheckedValue | `ReadonlyArray<string>` | `[]` | Initial values of checked items for uncontrolled usage. |\n| onCheckedValueChange | `((value: Array<string>, eventDetails: TreeRootChangeEventDetails) => void)` | - | Event handler called when the checked values change. |\n| typeahead | `boolean` | `true` | Whether typing characters moves focus to the next matching visible item. |\n| onAction | `((item: TreeItemInstance<T>) => void)` | - | Callback fired when an item is activated with `Enter`. |\n| keepMounted | `boolean` | `false` | Whether closed branches keep their child `role=\"group\"` mounted in the DOM. |\n| hiddenUntilFound | `boolean` | `false` | Allows the browser's built-in page search to find and expand closed branch contents using `hidden=\"until-found\"`. |\n| children | `((item: TreeItemInstance<T>) => JSX.Element)` | - | Render function for each visible item. Defaults to a `Tree.Item` with `Tree.ItemContent`, `Tree.ItemTrigger`, `Tree.ItemCheckbox`, `Tree.ItemLabel`, and `Tree.Group`. |\n| actionsRef | `((actions: TreeRootActions<T>) => void)` | - | A ref callback receiving imperative tree actions. |\n| class | `ClassValue \\| ((state: TreeRoot.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeRoot.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeRoot.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the tree is disabled. |\n| data-selection-mode | - | Indicates the active selection mode (`'none'`, `'single'`, or `'multiple'`). |\n| data-checkable | - | Present when checkboxes are enabled on tree items. |\n\n### Item\n\nRenders a single `role=\"treeitem\"` node and, for open branches, its nested\n`role=\"group\"` child list (automatically unless a `Tree.Group` child is provided).\nRenders an `<li>` element.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| item* | `TreeItemInstance<T>` | - | The tree item instance received from `Tree.Root`'s `children` render function. |\n| class | `ClassValue \\| ((state: TreeItem.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItem.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItem.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the branch item is open. |\n| data-closed | - | Present when the branch item is closed. |\n| data-selected | - | Present when the item is selected. |\n| data-checked | - | Present when the item's check state is `'checked'`. |\n| data-indeterminate | - | Present when the item's check state is `'indeterminate'`. |\n| data-disabled | - | Present when the item is disabled. |\n| data-leaf | - | Present when the item has no children and cannot load any. |\n| data-loading | - | Present while a lazy branch item is loading its children. |\n| data-focused | - | Present when the item currently holds focus within the tree. |\n\n**Item CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --tree-level | - | Zero-based nesting depth of the tree item (`level - 1`). |\n\n### ItemContent\n\nRow container for a `Tree.Item` that carries the item's own state attributes\n(`data-selected`, `data-focused`, `data-open`, etc.) without leaking to nested children.\nRenders a `<div>` element.\n\n**ItemContent Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemContent.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemContent.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemContent.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemContent Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the branch item is open. |\n| data-closed | - | Present when the branch item is closed. |\n| data-selected | - | Present when the item is selected. |\n| data-checked | - | Present when the item's check state is `'checked'`. |\n| data-indeterminate | - | Present when the item's check state is `'indeterminate'`. |\n| data-disabled | - | Present when the item is disabled. |\n| data-leaf | - | Present when the item has no children and cannot load any. |\n| data-loading | - | Present while a lazy branch item is loading its children. |\n| data-focused | - | Present when the item currently holds focus within the tree. |\n\n### Group\n\nRenders the nested `role=\"group\"` child list of a `Tree.Item`.\nOptional: when omitted inside `Tree.Item`, a default `role=\"group\"` list is rendered automatically.\nRenders a `<ul>` element.\n\n**Group Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| keepMounted | `boolean` | - | Whether to keep the nested child group mounted in the DOM while closed. Overrides `keepMounted` on `Tree.Root`. |\n| hiddenUntilFound | `boolean` | - | Allows the browser's built-in page search to find and expand closed branch contents using `hidden=\"until-found\"`. Overrides `hiddenUntilFound` on `Tree.Root`. |\n| class | `ClassValue \\| ((state: TreeGroup.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeGroup.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeGroup.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Group Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-disabled | - | Present when the owning branch item is disabled. |\n\n### ItemTrigger\n\nExpand/collapse trigger for a `Tree.Item`. Clicking it toggles the branch without\nadding an extra tab stop (the `treeitem` owns keyboard focus and expansion).\nRenders a `<span>` element.\n\n**ItemTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemTrigger.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemTrigger.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemTrigger.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the owning branch item is open. |\n| data-closed | - | Present when the owning branch item is closed. |\n| data-leaf | - | Present when the owning item is a leaf with no children. |\n| data-loading | - | Present while the owning lazy branch is loading its children. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemCheckbox\n\nCheckbox control bound to the check state of the surrounding `Tree.Item`.\nRenders nothing unless `checkable` is enabled on `Tree.Root`.\nRenders a `<button>` element.\n\n**ItemCheckbox Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| class | `ClassValue \\| ((state: TreeItemCheckbox.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemCheckbox.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemCheckbox.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ItemCheckbox Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-checked | - | Present when the owning item is checked. |\n| data-unchecked | - | Present when the owning item is unchecked. |\n| data-indeterminate | - | Present when the owning item's check state is indeterminate. |\n| data-disabled | - | Present when the owning item is disabled. |\n\n### ItemLabel\n\nDisplays the text label of the surrounding `Tree.Item`, defaulting to `item.label`\nwhen no `children` are provided.\nRenders a `<span>` element.\n\n**ItemLabel Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemLabel.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemLabel.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemLabel.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### ItemAction\n\nContainer for trailing interactive actions inside a `Tree.Item`.\nClicks inside `Tree.ItemAction` never select or expand the owning item.\nRenders a `<div>` element.\n\n**ItemAction Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TreeItemAction.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TreeItemAction.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TreeItemAction.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### useItem\n\nReturns the `TreeItemInstance` of the nearest enclosing `Tree.Item`.\nThrows when called outside a `Tree.Item`.\n",[`Root`,`Item`,`ItemContent`,`Group`,`ItemTrigger`,`ItemCheckbox`,`ItemLabel`,`ItemAction`,`useItem`]);function Be(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||He(`Demo`,!0),o||He(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(Z,{}),title:`Tree.tsx`,code:`import type { JSX } from '@solidjs/web'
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
  return (
    <Tree.Root
      aria-label="Project files"
      items={FILES}
      getKey={(node) => node.id}
      getChildren={(node) => node.children}
      getItemLabel={(node) => node.name}
      defaultExpandedKeys={['src', 'components']}
      class="w-full max-w-xs list-none p-0 text-sm text-neutral-900 select-none dark:text-neutral-100"
      renderItem={(item) => (
        <Tree.Item item={item} class="list-none outline-none [&>ul]:list-none [&>ul]:pl-4">
          <div
            data-selected={item.selected ? '' : undefined}
            data-focused={item.focused ? '' : undefined}
            class="flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 hover:bg-neutral-100 data-[selected]:bg-neutral-200 data-[focused]:outline-2 data-[focused]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:data-[focused]:outline-white"
          >
            <Tree.ItemTrigger class="group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible">
              <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[expanded]:rotate-90" />
            </Tree.ItemTrigger>
            <Switch fallback={<FileIcon class="size-4 shrink-0 text-neutral-500" />}>
              <Match when={!item.leaf && item.expanded}>
                <FolderOpenIcon class="size-4 shrink-0 text-neutral-500" />
              </Match>
              <Match when={!item.leaf}>
                <FolderIcon class="size-4 shrink-0 text-neutral-500" />
              </Match>
            </Switch>
            <Tree.ItemLabel />
          </div>
        </Tree.Item>
      )}
    />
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
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Project files"</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FILES</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      getKey</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">node</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> node.id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      getChildren</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">node</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> node.children</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      getItemLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">node</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> node.name</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultExpandedKeys</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'src'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'components'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-xs list-none p-0 text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_29s5v0">      renderItem</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"list-none outline-none [&#x26;>ul]:list-none [&#x26;>ul]:pl-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span></span>
<span class="line"><span class="__shiki_29s5v0">            data-selected</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.selected </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            data-focused</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.focused </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 hover:bg-neutral-100 data-[selected]:bg-neutral-200 data-[focused]:outline-2 data-[focused]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[selected]:bg-neutral-700 dark:data-[focused]:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[expanded]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">FileIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">item.leaf </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1zt9fc"> item.expanded</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">FolderOpenIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">item.leaf</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">FolderIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 shrink-0 text-neutral-500"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    /></span></span>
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
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose custom item rows inside `,t(a.code,{children:`Tree.Root`}),`'s `,t(a.code,{children:`renderItem`}),` prop:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tree } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tree'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">    aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Files"</span></span>
<span class="line"><span class="__shiki_29s5v0">    items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">items</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">    getKey</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> item.id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">    getChildren</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> item.children</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">    renderItem</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemCheckbox</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemAction</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1mh1ba">  /></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Tree } from '@subf/ui/tree'

export default () => (
  <Tree.Root
    aria-label="Files"
    items={items}
    getKey={(item) => item.id}
    getChildren={(item) => item.children}
    renderItem={(item) => (
      <Tree.Item item={item}>
        <Tree.ItemTrigger />
        <Tree.ItemCheckbox />
        <Tree.ItemLabel />
        <Tree.ItemAction />
      </Tree.Item>
    )}
  />
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`cascading-checkboxes`,children:`Cascading checkboxes`}),`
`,n(a.p,{children:[`Enable `,t(a.code,{children:`checkable`}),` to expose `,t(a.code,{children:`aria-checked`}),` and render `,t(a.code,{children:`Tree.ItemCheckbox`}),`. By default `,t(a.code,{children:`checkCascade`}),` is `,t(a.code,{children:`true`}),`, so checking a branch checks its enabled descendants and derives `,t(a.code,{children:`indeterminate`}),` state on partially checked parents.`]}),`
`,t(s,{preview:t(Ie,{}),title:`TreeCheckboxes.tsx`,code:`import type { JSX } from '@solidjs/web'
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
  return (
    <Tree.Root
      aria-label="Permissions"
      items={PERMISSIONS}
      getKey={(node) => node.id}
      getChildren={(node) => node.children}
      getItemLabel={(node) => node.name}
      defaultExpandedKeys={['repo', 'issues']}
      defaultCheckedKeys={['repo:read', 'issues']}
      checkable
      class="w-full max-w-xs list-none p-0 text-sm text-neutral-900 select-none dark:text-neutral-100"
      renderItem={(item) => (
        <Tree.Item item={item} class="list-none outline-none [&>ul]:list-none [&>ul]:pl-4">
          <div
            data-focused={item.focused ? '' : undefined}
            class="flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-neutral-100 data-[focused]:outline-2 data-[focused]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[focused]:outline-white"
          >
            <Tree.ItemTrigger class="group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible">
              <ChevronRightIcon class="size-3.5 transition-transform duration-100 group-data-[expanded]:rotate-90" />
            </Tree.ItemTrigger>
            <Tree.ItemCheckbox class="inline-flex size-4 shrink-0 items-center justify-center border border-neutral-400 bg-white text-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-950 dark:data-[checked]:border-white dark:data-[checked]:bg-white dark:data-[indeterminate]:border-white dark:data-[indeterminate]:bg-white">
              <Switch>
                <Match when={item.checkedState === 'checked'}>
                  <CheckIcon class="size-3" />
                </Match>
                <Match when={item.checkedState === 'indeterminate'}>
                  <MinusIcon class="size-3" />
                </Match>
              </Switch>
            </Tree.ItemCheckbox>
            <Tree.ItemLabel />
          </div>
        </Tree.Item>
      )}
    />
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
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tree.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Permissions"</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PERMISSIONS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      getKey</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">node</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> node.id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      getChildren</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">node</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> node.children</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      getItemLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">node</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> node.name</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultExpandedKeys</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'repo'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'issues'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultCheckedKeys</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'repo:read'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'issues'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      checkable</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-xs list-none p-0 text-sm text-neutral-900 select-none dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_29s5v0">      renderItem</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"list-none outline-none [&#x26;>ul]:list-none [&#x26;>ul]:pl-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span></span>
<span class="line"><span class="__shiki_29s5v0">            data-focused</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.focused </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-neutral-100 data-[focused]:outline-2 data-[focused]:outline-neutral-950 dark:hover:bg-neutral-800 dark:data-[focused]:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group inline-flex size-4 shrink-0 items-center justify-center text-neutral-500 data-[leaf]:invisible"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 transition-transform duration-100 group-data-[expanded]:rotate-90"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemCheckbox</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-4 shrink-0 items-center justify-center border border-neutral-400 bg-white text-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-950 dark:data-[checked]:border-white dark:data-[checked]:bg-white dark:data-[indeterminate]:border-white dark:data-[indeterminate]:bg-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.checkedState </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'checked'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.checkedState </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'indeterminate'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">MinusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Match</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Switch</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tree.ItemCheckbox</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tree.ItemLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tree.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    /></span></span>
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
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t($.Item,{}),`
`,t(a.h3,{id:`item-trigger`,children:`ItemTrigger`}),`
`,t($.ItemTrigger,{}),`
`,t(a.h3,{id:`item-checkbox`,children:`ItemCheckbox`}),`
`,t($.ItemCheckbox,{}),`
`,t(a.h3,{id:`item-label`,children:`ItemLabel`}),`
`,t($.ItemLabel,{}),`
`,t(a.h3,{id:`item-action`,children:`ItemAction`}),`
`,t($.ItemAction,{})]})}function Ve(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Be,e)})):Be(e)}function He(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ue=e=>t(Ve,Object.assign({frontmatter:Ge,headings:Ke,routePath:`/components/tree`,path:`components/tree/index`},e)),We={info:{title:`Tree`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,section:`Components`},metadata:{title:`Tree — @subf/ui`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,links:[{rel:`alternate`,href:`/preview/feat-tree/components/tree.md`}]}},Ge={title:`Tree`,description:`An accessible hierarchical tree view with keyboard navigation, selection, cascading checkboxes, and lazy loading.`,section:`Components`,package:`@subf/ui/tree`},Ke=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Cascading checkboxes`,slug:`cascading-checkboxes`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemTrigger`,slug:`item-trigger`},{depth:3,text:`ItemCheckbox`,slug:`item-checkbox`},{depth:3,text:`ItemLabel`,slug:`item-label`},{depth:3,text:`ItemAction`,slug:`item-action`}];export{Ue as default,Ge as frontmatter,Ke as headings,We as route};