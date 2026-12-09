import{a as e,o as t,s as n,t as r}from"./mdx-components-CaFiCV5x.js";import{At as i,D as a,J as o,K as s,L as c,M as l,N as u,O as d,U as f,X as p,Z as m,ct as ee,d as h,g,h as _,j as v,lt as te,m as y,st as ne,tt as b,u as x,ut as re,w as S,z as C}from"./base-DM2bulnY.js";import{t as w}from"./createTypes-DwHLxg7B.js";import{t as ie}from"./create-context-provider-BqJ4c8D_.js";import{n as ae}from"./direction-context-BF2zp0YQ.js";import{t as T}from"./event-details-bAch4_7V.js";import{t as E}from"./reasons-9a1L_1WR.js";import{o as D,t as oe}from"./render-BLBv9dtq.js";import{t as O}from"./events-DPxidD37.js";import{t as k}from"./event-listener-DF01zb1S.js";var A=10**-6;function j(e,t=-1/0,n=1/0){return Math.min(Math.max(e,t),n)}function M(e){return typeof e==`number`&&Number.isFinite(e)}function N(e,t){return Math.abs(e-t)<=A}function P(e){return Number.parseFloat(e.toFixed(6))}function F(e){return M(e)?Math.max(0,e):0}function I(e,t){let n=e.length-1,r=P(1-t);e[n]=P((e[n]??0)+r)}function L(e){let t=e.length;if(t===0)return[];let n=[],r=0;for(let i=0;i<t;i+=1){let t=e[i],a=M(t)?Math.max(0,t):0;n[i]=a,r+=a}if(r<=A){let e=P(1/t),r=0;for(let i=0;i<t;i+=1)n[i]=e,r+=e;return I(n,r),n}let i=0;for(let e=0;e<t;e+=1){let t=P((n[e]??0)/r);n[e]=t,i+=t}return I(n,i),n}function R(e,t,n){return Math.min(n,Math.max(t,e))}function z(e){let t=0;for(let n of e)t+=n;return t}function B(e){let t=[],n=[];for(let r=0;r<e.panelCount;r+=1){let i=e.panelMinSizes?.[r],a=e.panelMaxSizes?.[r],o=M(i)?R(i,0,1):0,s=M(a)?R(a,0,1):1,c=Math.max(o,s);t[r]=o,n[r]=c}return{minSizes:t,maxSizes:n}}function V(e){let t=e.sizes.map((t,n)=>R(t,e.minSizes[n]??0,e.maxSizes[n]??1)),n=[0,1,2],r=P(1-z(t)),i=0;for(;Math.abs(r)>A&&i<30;){let a=r>0,o=!1;for(let i of n){let n=Math.abs(r);for(;n>A;){let r=[];for(let n=0;n<t.length;n+=1)(e.priorities[n]??0)===i&&(a?(e.maxSizes[n]??1)-(t[n]??0):(t[n]??0)-(e.minSizes[n]??0))>A&&r.push(n);if(r.length===0)break;let s=n/r.length,c=0;for(let n of r){let r=a?(e.maxSizes[n]??1)-(t[n]??0):(t[n]??0)-(e.minSizes[n]??0),i=Math.min(r,s);i<=A||(t[n]=P(a?(t[n]??0)+i:(t[n]??0)-i),c+=i)}if(c<=A)break;o=!0,n=P(n-c)}if(r=P(1-z(t)),Math.abs(r)<=A)break}if(!o)break;r=P(1-z(t)),i+=1}return t}function se(e){let{panelCount:t,panelInitialSizes:n,controlledSizes:r}=e;if(t===0)return[];let{minSizes:i,maxSizes:a}=B({panelCount:t,panelMinSizes:e.panelMinSizes,panelMaxSizes:e.panelMaxSizes}),o=[];if(r&&r.length>0){let e=[],s=0,c=0;for(let i=0;i<t;i+=1){let t=r[i];if(t===void 0){let t=n[i];if(t!==void 0){e[i]=F(t),o[i]=1,s+=e[i]??0;continue}e[i]=0,o[i]=0,c+=1;continue}let a=F(t);e[i]=a,o[i]=2,s+=a}if(c>0){let n=1-s,r=n>A?n/c:0;for(let n=0;n<t;n+=1)o[n]===0&&(e[n]=r)}return V({sizes:L(e),minSizes:i,maxSizes:a,priorities:o})}let s=[],c=0,l=0;for(let e=0;e<t;e+=1){let t=n[e];if(t===void 0){s[e]=0,o[e]=0,l+=1;continue}let r=F(t);s[e]=r,o[e]=1,c+=r}if(l>0){let e=1-c,n=e>A?e/l:1/t;for(let e=0;e<t;e+=1)o[e]===0&&(s[e]=n)}return V({sizes:L(s),minSizes:i,maxSizes:a,priorities:o})}function ce(e){return typeof e==`number`&&Number.isFinite(e)}var le=1,H=2;function U(e,t){return e<t||N(e,t)}function W(e,t){return t.collapsible&&U(e,t.collapsedSize)}function ue(e,t){let n=!1,r=e.map((e,r)=>{let i=t[r]??0;return!e.collapsible||e.min<=e.collapsedSize||!U(i,e.collapsedSize)?e:(n=!0,{...e,min:e.collapsedSize})});return n?r:e}function de(e,t){let n=0;return e===1&&(n|=le),e===1==t>=0&&(n|=H),n}function fe(e){return(e&le)!==0}function pe(e){return(e&H)!==0}function G(e){let t=P(e.desiredPercentage),{start:n,end:r}=e.range;if(r<n)return 0;let i=de(e.side,t),a=fe(i),o=pe(i),s=0;for(let i=a?r:n;a?i>=n:i<=r;i+=a?-1:1){let n=e.panels[i],r=e.sizes[i]??0;if(!n||n.resizable===!1)continue;let c=P(t-s);if(N(c,0))break;let l=o?n.max:n.min,u=a?c:-c,d=o?Math.min(l,r+u):Math.max(l,r+u);e.sizes[i]=d;let f=d-r;s+=a?f:-f}return P(s)}function K(e){if(e.actions.length===0)return 0;let t=e.desiredPercentage>=0?1/0:-1/0,n=[...e.initialSizes];for(let r of e.actions){let i=r.negate?-e.desiredPercentage:e.desiredPercentage,a=G({desiredPercentage:i,side:1,range:r.precedingRange,sizes:n,panels:e.panels}),o=G({desiredPercentage:i,side:2,range:r.followingRange,sizes:n,panels:e.panels});r.negate&&(a=-a,o=-o),t=e.desiredPercentage>=0?Math.min(t,Math.min(a,o)):Math.max(t,Math.max(a,o))}return Number.isFinite(t)?P(t):0}function me(e){let t=[...e.initialSizes];for(let n of e.actions){let r=n.negate?-e.distributablePercentage:e.distributablePercentage;G({desiredPercentage:r,side:1,range:n.precedingRange,sizes:t,panels:e.panels}),G({desiredPercentage:r,side:2,range:n.followingRange,sizes:t,panels:e.panels})}return L(t)}function q(e){return me({distributablePercentage:K(e),initialSizes:e.initialSizes,panels:e.panels,actions:e.actions})}function he(e){let t=ue(e.panels,e.initialSizes),n=t.length;if(n<=1||e.handleIndex<0||e.handleIndex>=n-1)return L(e.initialSizes);if(!e.altKey&&n===2&&e.handleIndex===0)return ge({panelIndex:0,deltaPercentage:e.deltaPercentage,strategy:2,initialSizes:e.initialSizes,panels:t});if(e.altKey&&n>2){let r=e.handleIndex,i=e.deltaPercentage;r===0&&(r+=1,i=-i);let a=t[r];if(!a)return e.initialSizes;let o=e.initialSizes[r]??0,s=a.min-o,c=a.max-o;return q({desiredPercentage:j(i*2,s,c)/2,initialSizes:e.initialSizes,panels:t,actions:[{precedingRange:{start:0,end:r},followingRange:{start:r+1,end:n-1}},{precedingRange:{start:0,end:r-1},followingRange:{start:r,end:n-1},negate:!0}]})}return q({desiredPercentage:e.deltaPercentage,initialSizes:e.initialSizes,panels:t,actions:[{precedingRange:{start:0,end:e.handleIndex},followingRange:{start:e.handleIndex+1,end:n-1}}]})}function ge(e){let t=e.panels.length;if(!e.panels[e.panelIndex])return L(e.initialSizes);let n=e.strategy;e.panelIndex===0?n=2:e.panelIndex===t-1&&(n=1);let r={start:0,end:e.panelIndex-1},i={start:e.panelIndex+1,end:t-1};if(n===3)return q({desiredPercentage:e.deltaPercentage/2,initialSizes:e.initialSizes,panels:e.panels,actions:[{precedingRange:{start:0,end:e.panelIndex},followingRange:i},{precedingRange:r,followingRange:{start:e.panelIndex,end:t-1},negate:!0}]});let a=e.deltaPercentage,o=n===1?r:{start:0,end:e.panelIndex},s=n===2?i:{start:e.panelIndex,end:t-1};return n===1&&(a=-a),q({desiredPercentage:a,initialSizes:e.initialSizes,panels:e.panels,actions:[{precedingRange:o,followingRange:s}]})}function _e(e){let t=e.panels[e.panelIndex];if(!t)return L(e.initialSizes);let n=j(ce(e.size)?e.size:0,t.min,t.max)-(e.initialSizes[e.panelIndex]??0);return ge({panelIndex:e.panelIndex,deltaPercentage:n,strategy:e.strategy,initialSizes:e.initialSizes,panels:e.panels})}function ve(e,t,n){return e.map((e,r)=>r===t?{...e,min:n}:e)}function ye(e){let t=e.panels[e.panelIndex];if(!t)return L(e.initialSizes);let n=e.initialSizes[e.panelIndex]??0;if(!t.collapsible||U(n,t.collapsedSize))return L(e.initialSizes);let r=ve(e.panels,e.panelIndex,t.collapsedSize);return ge({panelIndex:e.panelIndex,deltaPercentage:t.collapsedSize-n,strategy:e.strategy,initialSizes:e.initialSizes,panels:r})}function be(e){let t=e.panels[e.panelIndex];if(!t)return 0;let n=e.expandedSize??t.max;return j(Number.isFinite(n)?n:t.max,t.min,t.max)}function xe(e){let t=e.panels[e.panelIndex];if(!t)return L(e.initialSizes);let n=e.initialSizes[e.panelIndex]??0;if(!t.collapsible||!U(n,t.collapsedSize))return L(e.initialSizes);let r=be(e);return ge({panelIndex:e.panelIndex,deltaPercentage:r-n,strategy:e.strategy,initialSizes:e.initialSizes,panels:e.panels})}function Se(e,t){let n=e[t],r=e[t+1];return n?.collapsible===!0?t:r?.collapsible===!0?t+1:-1}function Ce(e){let t=e.panels[e.panelIndex];return t?.collapsible?U(e.initialSizes[e.panelIndex]??0,t.collapsedSize)?xe(e):ye(e):L(e.initialSizes)}function we(e){let t=Se(e.panels,e.handleIndex);return t<0?L(e.initialSizes):Ce({panelIndex:t,strategy:2,initialSizes:e.initialSizes,panels:e.panels,expandedSize:e.expandedSizes?.[t]})}var[Te,Ee]=ie(`Resizable.Root`),De=10;function Oe(e,t){return e.length!==t.length||t.some((t,n)=>Math.abs(t-(e[n]??0))>A)}function ke(e){return e.collapsedSize()/100}function Ae(e){return m(e)}function je(e,t){if(t===`rtl`)return!0;let n=e?.closest?.(`[dir]`);return n?n.getAttribute(`dir`)?.toLowerCase()===`rtl`:!1}function Me(e,t){let n=ke(e),r=t?.[e.id()];return e.collapsible()&&r!==void 0&&r/100<=n+A?n:e.min()/100}function Ne(e,t){let n=e.length;if(n===0)return[];let r=[],i=0,a=0;for(let n of e){let e=t?.[n.id()];if(e===void 0)r.push(void 0),a+=1;else{let t=e/100;r.push(t),i+=t}}let o=1-i,s=a===0?0:o>A?o/a:1/n;return se({panelCount:n,panelInitialSizes:r.map(e=>e===void 0?s:void 0),panelMinSizes:e.map(e=>Me(e,t)),panelMaxSizes:e.map(e=>Math.max(e.min(),e.max())/100),controlledSizes:r})}function Pe(e,t,n){let r=e;for(let e=0;e<4;e+=1){let e=new Map;if(n.forEach((n,i)=>{if(!n.collapsible||n.min<=n.collapsedSize+A)return;let a=(n.min+n.collapsedSize)/2,o=(t[i]??0)<=n.collapsedSize+A,s=r[i]??0;o?s<=a+A?e.set(i,n.collapsedSize):s<n.min-A&&e.set(i,n.min):s<a-A?e.set(i,n.collapsedSize):s<n.min-A&&e.set(i,n.min)}),e.size===0)return r;let i=n.map(e=>({...e,min:e.collapsible?e.collapsedSize:e.min})).map((t,n)=>{let r=e.get(n);return r!==void 0&&(t.min=r,t.max=r),t}),a=r;for(let[t,n]of e)a=_e({panelIndex:t,size:n,strategy:2,initialSizes:a,panels:i});if(!Oe(r,a))return a;r=a}return r}function J(e){let t=ae(),n=()=>e.orientation??`horizontal`,r=()=>!!e.disabled,a=()=>e.step??De,[s,c]=b(!1),[l,u]=b(!1),[d,f]=b([]),[m,h]=b([]),g=m,[_,v]=b(i(()=>e.defaultValue?{...e.defaultValue}:void 0)),te=0,y=null,x,S,C=new Map,w=new Map;re(()=>{c(!0)});let ie=()=>{let e=g();return!s()||e.length<2?e:[...e].sort((e,t)=>{let n=e.kind===`panel`?e.panel.element():e.handle.element(),r=t.kind===`panel`?t.panel.element():t.handle.element();return n&&r&&n!==r?n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1:e.seq-t.seq})},D=()=>O().flatMap(e=>e.kind===`panel`?[e.panel]:[]),O=Ae(ie),k=Ae(D),M=()=>e.value??_(),N=Ae(()=>{let e=k(),t=M();return t!==void 0&&t===x&&S&&S.length===e.length?S:Ne(e,t)});function F(e=!1){return k().map(t=>{let n=t.min()/100,r=ke(t);return{panelId:t.id(),min:e&&t.collapsible()?r:n,max:Math.max(n,t.max()/100),resizable:t.resizable(),collapsible:t.collapsible(),collapsedSize:r}})}function I(e){let t={};return k().forEach((n,r)=>{t[n.id()]=P((e[r]??0)*100)}),t}function L(t,n,r){if(!Oe(N(),t))return!1;let i=I(t),a=T(n,r);return e.onValueChange?.(i,a),!a.isCanceled&&(e.value===void 0&&(x=i,S=t,v(i)),!0)}function R(t,n,r){let i=T(n,r);e.onValueCommitted?.(I(t),i)}function z(e){f(t=>t.includes(e)?t:[...t,e])}function B(e){return k().indexOf(e)}function V(e){return k().findIndex(t=>t.id()===e)}function se(){let e=0;for(let t of k()){let r=t.element();if(!r)continue;let i=r.getBoundingClientRect();e+=n()===`horizontal`?i.width:i.height}return e}function ce(e,t,n,r){let i=k();if(i.length<=1||e<0||e>=i.length)return;if(!y||y.panelIndex!==e||y.altKey!==n){let t=N().slice(),r=F(),i=F(!0);y={panelIndex:e,altKey:n,started:y?.started??!1,commitBaseline:y?.started===!0?y.commitBaseline:t,deltaPx:0,panelSpacePx:Math.max(se(),1),initialSizes:t,lastSizes:t,specs:r,floorSpecs:i,hasCollapsible:r.some(e=>e.collapsible)}}y.deltaPx+=t;let a=he({handleIndex:e,deltaPercentage:y.deltaPx/y.panelSpacePx,altKey:n,initialSizes:y.initialSizes,panels:y.floorSpecs}),o=y.hasCollapsible?Pe(a,y.lastSizes,y.specs):a;Oe(y.lastSizes,o)&&(y.lastSizes=o,L(o,E.pointer,r)&&(y.started||(y.started=!0,u(!0))))}function le(e){let t=y;y=null,u(!1),t?.started&&Oe(t.commitBaseline,t.lastSizes)&&R(t.lastSizes,E.pointer,e)}function H(e,t,n,r){let i=F();if(i.length<=1||e<0||e>=i.length)return;let a=he({handleIndex:e,deltaPercentage:t,altKey:n,initialSizes:N(),panels:i});Oe(N(),a)&&(L(a,E.keyboard,r)&&R(a,E.keyboard,r),r.preventDefault())}function U(e,t){let n=F();if(n.length<=1||e<0||e>=n.length)return!1;let r=N(),i=we({handleIndex:e,initialSizes:r,panels:n,expandedSizes:n.map((e,t)=>C.get(e.panelId)??r[t]??0)});if(!L(i,E.keyboard,t))return!1;let a=n.findIndex((e,t)=>W(r[t]??0,e)!==W(i[t]??0,e)),o=a>=0?n[a]:void 0;return o&&z(o.panelId),R(i,E.keyboard,t),!0}function ue(e,r){if(e<0)return;let i=n()===`horizontal`,o=i&&je(r.currentTarget instanceof Element?r.currentTarget:null,t()),s=i?o?`ArrowRight`:`ArrowLeft`:`ArrowUp`,c=i?o?`ArrowLeft`:`ArrowRight`:`ArrowDown`;r.key===`Enter`?U(e,r)&&r.preventDefault():r.key===s?H(e,r.shiftKey?-1:-(a()/100),r.altKey,r):r.key===c?H(e,r.shiftKey?1:a()/100,r.altKey,r):r.key===`Home`?H(e,-1,r.altKey,r):r.key===`End`&&H(e,1,r.altKey,r)}function de(e){let t=V(e);if(t<0)return;let n=ye({panelIndex:t,strategy:2,initialSizes:N(),panels:F()});L(n,E.imperativeAction)&&(z(e),R(n,E.imperativeAction))}function fe(e){let t=V(e);if(t<0)return;let n=F(),r=n[t];if(!r)return;let i=xe({panelIndex:t,strategy:2,initialSizes:N(),panels:n,expandedSize:C.get(e)??r.min});L(i,E.imperativeAction)&&(z(e),R(i,E.imperativeAction))}function pe(e,t){let n=V(e);if(n<0)return;let r=_e({panelIndex:n,size:t/100,strategy:2,initialSizes:N(),panels:F()});L(r,E.imperativeAction)&&R(r,E.imperativeAction)}p(()=>{let e=k();if(!e.some(e=>e.collapsible()))return[];let t=N();return e.map((e,n)=>({panel:e,id:e.id(),size:t[n]??0,collapsedSize:ke(e),collapsible:e.collapsible()}))},e=>{e.forEach(({panel:e,id:t,size:n,collapsedSize:r,collapsible:i})=>{let a=W(n,{collapsible:i,collapsedSize:r}),o=w.get(t);o!==void 0&&o!==a&&(a?e.onCollapse():e.onExpand()),!a&&n>r+A&&C.set(t,n),w.set(t,a)})});function G(e){e.seq=te,te+=1;let t=e,n=!1,r=!1;return p(()=>void 0,()=>{if(!r)return n=!0,h(e=>[...e,t]),()=>{n=!1,h(e=>e.filter(e=>e!==t)),t.kind===`panel`&&(w.delete(t.panel.id()),C.delete(t.panel.id()))}},{transparent:!0}),()=>{r=!0,n&&(n=!1,h(e=>e.filter(e=>e!==t)),t.kind===`panel`&&(w.delete(t.panel.id()),C.delete(t.panel.id())))}}function K(e){let t=M()?.[e.id()];if(t!==void 0)return e.collapsible()&&t<=e.collapsedSize()+A?e.collapsedSize():P(j(t,e.min(),e.max()))}function me(e){if(!s())return K(e);let t=B(e);if(!(t<0))return P((N()[t]??0)*100)}function q(e){if(!s()){let t=K(e);return t!==void 0&&W(t/100,{collapsible:e.collapsible(),collapsedSize:ke(e)})}let t=B(e);return t<0?!1:W(N()[t]??0,{collapsible:e.collapsible(),collapsedSize:ke(e)})}let ge={orientation:n,disabled:r,settled:s,resizing:l,registerItem:G,orderedItems:O,orderedPanels:k,panelIndex:B,panelSize:me,panelPreSettleBasis:K,panelCollapsed:q,panelTransitioning:e=>d().includes(e.id()),clearPanelTransition:e=>f(t=>t.filter(t=>t!==e)),dragHandle:ce,endHandleDrag:le,handleKeyDown:ue,collapsePanel:de,expandPanel:fe,resizePanel:pe},ve={get orientation(){return n()},get disabled(){return r()},get resizing(){return l()}},be=ee(e,`value`,`defaultValue`,`onValueChange`,`onValueCommitted`,`orientation`,`step`,`disabled`,`children`);return o(Te,{value:ge,get children(){return o(oe,ne({defaultTag:`div`,state:ve},be,{get baseStyle(){return{display:`flex`,"flex-direction":n()===`horizontal`?`row`:`column`}},"data-resizable-root":``,get"data-orientation"(){return n()},get"data-disabled"(){return r()?``:void 0},get"data-resizing"(){return l()?``:void 0},get children(){return e.children}}))}})}var[Fe,Ie]=ie(`Resizable.Panel`);function Y(e){let t=Ee(),[n,r]=b(),a=D(()=>e.id,`resizable-panel`),s=()=>j(e.min??0,0,100),c={id:a,element:n,min:s,max:()=>Math.max(s(),j(e.max??100,0,100)),resizable:()=>e.resizable!==!1,collapsible:()=>e.collapsible===!0,collapsedSize:()=>j(e.collapsedSize??0,0,s()),onCollapse:()=>i(()=>e.onCollapse)?.(),onExpand:()=>i(()=>e.onExpand)?.()},l={kind:`panel`,seq:0,panel:c};te(t.registerItem(l));let u=()=>t.panelSize(c),d=()=>t.panelCollapsed(c),f=()=>c.collapsible()&&!d(),m=()=>t.panelTransitioning(c),h=()=>{if(!t.settled()){let e=t.panelPreSettleBasis(c);return e===void 0?{"flex-grow":1,"flex-shrink":1,"flex-basis":`0%`,"min-width":0,"min-height":0}:{"flex-grow":0,"flex-shrink":1,"flex-basis":`${e}%`,"min-width":0,"min-height":0}}return{"flex-grow":0,"flex-shrink":1,"flex-basis":`${P(u()??0)}%`,"min-width":0,"min-height":0}},g={collapse:()=>t.collapsePanel(a()),expand:()=>t.expandPanel(a()),resize:e=>t.resizePanel(a(),e),getSize:()=>u()??0,isCollapsed:d};p(()=>e.actionsRef,e=>{typeof e==`function`&&e(g)});let _={get id(){return a()},size:()=>u()??0,collapsed:d,collapse:g.collapse,expand:g.expand,resize:g.resize},v={get orientation(){return t.orientation()},get size(){return u()??0},get collapsed(){return d()},get expanded(){return f()},get resizing(){return t.resizing()},get transitioning(){return m()}},y=e=>{e.propertyName===`flex-basis`&&e.target===e.currentTarget&&t.clearPanelTransition(a())},x=e=>{e.target===e.currentTarget&&t.clearPanelTransition(a())},re=ee(e,`id`,`min`,`max`,`resizable`,`collapsible`,`collapsedSize`,`onCollapse`,`onExpand`,`actionsRef`,`ref`,`onTransitionEnd`,`onTransitionCancel`,`children`);return o(oe,ne({defaultTag:`div`,state:v},re,{get id(){return a()},ref:[e.ref,r],get baseStyle(){return h()},get"data-orientation"(){return t.orientation()},get"data-collapsed"(){return d()?``:void 0},get"data-expanded"(){return f()?``:void 0},get"data-resizing"(){return t.resizing()?``:void 0},get"data-transitioning"(){return m()?``:void 0},get onTransitionEnd(){return O(e.onTransitionEnd,y)},get onTransitionCancel(){return O(e.onTransitionCancel,x)},get children(){return o(Fe,{value:_,get children(){return e.children}})}}))}var Le=`resizable-root`,Re=`resizable-start-target`,ze=`resizable-end-target`,Be=`[data-${Le}]`,Ve=`[data-${Re}], [data-${ze}]`,He=4,X=12,Z=new Map,Q=new Map,Ue=!1,We=new Map;function Ge(e,t){return Math.abs(e-t)<=He}function Ke(e,t){return typeof e.pointerId!=`number`||typeof t.pointerId!=`number`||t.pointerId===e.pointerId}function qe(e,t){let n=We.get(e.id)??0,r=t?n+1:Math.max(0,n-1);r===0?We.delete(e.id):We.set(e.id,r),e.setCrossHovered(r>0)}function Je(e){if(e.selectionSnapshot)return;let t=e.ownerDocument.body;if(!t)return;let n=t.style;e.selectionSnapshot={userSelect:n.userSelect,webkitUserSelect:n.webkitUserSelect},n.userSelect=`none`,n.webkitUserSelect=`none`}function Ye(e){if(!e.selectionSnapshot)return;let t=e.ownerDocument.body;if(!t){e.selectionSnapshot=void 0;return}let n=t.style;n.userSelect=e.selectionSnapshot.userSelect,n.webkitUserSelect=e.selectionSnapshot.webkitUserSelect,e.selectionSnapshot=void 0}function Xe(e){if(e.hasPointerCapture&&e.captureElement&&typeof e.pointerId==`number`&&typeof e.captureElement.releasePointerCapture==`function`)try{(typeof e.captureElement.hasPointerCapture!=`function`||e.captureElement.hasPointerCapture(e.pointerId))&&e.captureElement.releasePointerCapture(e.pointerId)}catch{}}function Ze(e,t,n,r,i){if(t!==0||n!==0)for(let a of e.handles){let e=a.orientation===`horizontal`?t:n;e!==0&&a.handle.onDrag(e,r,i)}}function Qe(e){e.rafId!==null&&((0,e.ownerDocument.defaultView?.cancelAnimationFrame)?.(e.rafId),e.rafId=null);let t=e.pendingDeltaX,n=e.pendingDeltaY,r=e.pendingEvent;e.pendingDeltaX=0,e.pendingDeltaY=0,e.pendingEvent=null,r&&(t!==0||n!==0)&&Ze(e,t,n,e.pendingAltKey,r)}function $e(){Ue=!1,_t()}function et(){Ue||(Ue=!0,queueMicrotask($e))}function tt(e,t){let n=Q.get(e);if(n){Qe(n),Q.delete(e),n.cleanup(),Xe(n),Ye(n);for(let e of n.handles)e.handle.setDragging(!1),e.handle.onDragEnd(t)}}function nt(e,t){let n=Q.get(e);if(!n||!Ke(n,t))return;t.cancelable&&t.preventDefault();let r=t.clientX-n.lastX,i=t.clientY-n.lastY;if(r===0&&i===0)return;n.lastX=t.clientX,n.lastY=t.clientY;let a=e.defaultView?.requestAnimationFrame;typeof a==`function`?n.rafId===null?(Ze(n,r,i,t.altKey,t),n.rafId=a(()=>{n.rafId=null;let e=n.pendingDeltaX,t=n.pendingDeltaY,r=n.pendingEvent;n.pendingDeltaX=0,n.pendingDeltaY=0,n.pendingEvent=null,r&&(e!==0||t!==0)&&Ze(n,e,t,n.pendingAltKey,r)})):(n.pendingDeltaX+=r,n.pendingDeltaY+=i,n.pendingAltKey=t.altKey,n.pendingEvent=t):Ze(n,r,i,t.altKey,t)}function rt(e,t){let n=Q.get(e);n&&Ke(n,t)&&tt(e,t)}function it(e){e.cancelable&&e.preventDefault()}function at(e){let t=e.getRootElement();if(!t)return;let n=t.parentElement?.closest(Be);for(;n;)t=n,n=t.parentElement?.closest(Be);return t}function ot(e){if(e.rootElement&&e.rootElement.isConnected)return e.rootElement;let t=at(e.handle);return e.rootElement=t,t}function st(e){return e.getElement()?.ownerDocument}function ct(e){return new((e.defaultView?.MouseEvent)??MouseEvent)(`mouseup`)}function lt(e,t){let n=e.getElement();if(!n)return null;let r=n.getBoundingClientRect();return e.getOrientation()===`horizontal`?t.clientY-r.top<=X?`start`:r.bottom-t.clientY<=X?`end`:null:t.clientX-r.left<=X?`start`:r.right-t.clientX<=X?`end`:null}function ut(e,t){if(!e.getStartIntersectionEnabled()&&!e.getEndIntersectionEnabled())return null;let n=e.getOrientation();for(let r of Z.values()){if(r.startIntersection?.id!==e.id&&r.endIntersection?.id!==e.id)continue;let i=r.handle.getElement();if(!i)continue;let a=i.getBoundingClientRect();if(n===`horizontal`){if(t.clientY>=a.top-X&&t.clientY<=a.bottom+X)return r.handle}else if(t.clientX>=a.left-X&&t.clientX<=a.right+X)return r.handle}return null}function dt(e,t){let n=Z.get(e.id);return n?t===`start`?n.startIntersection:n.endIntersection:t===`start`?e.getStartIntersection():e.getEndIntersection()}function ft(e,t,n){let r=t===`handle`?lt(e,n):t;return(r===null?null:dt(e,r))||(t===`handle`?ut(e,n):null)}function pt(e,t,n){let r=st(e),i=ft(e,t,n);return!i||i.id===e.id||st(i)!==r||i.getOrientation()===e.getOrientation()?[e]:[e,i]}function mt(e,t,n,r){return!(e>r)&&!(t<n)}function ht(e,t,n){let r=Z.get(e.id);t===`start`?e.getStartIntersectionEnabled()&&(r&&(r.startIntersection=n),e.setStartIntersection(n)):e.getEndIntersectionEnabled()&&(r&&(r.endIntersection=n),e.setEndIntersection(n))}function gt(e){for(let t of e)for(let n of e)if(t.orientation!==n.orientation){if(t.orientation===`horizontal`){if(!mt(t.rect.left,t.rect.right,n.rect.left,n.rect.right))continue;Ge(t.rect.top,n.rect.bottom)&&ht(t.handle,`start`,n.handle),Ge(t.rect.bottom,n.rect.top)&&ht(t.handle,`end`,n.handle)}else mt(t.rect.top,t.rect.bottom,n.rect.top,n.rect.bottom)&&(Ge(t.rect.left,n.rect.right)&&ht(t.handle,`start`,n.handle),Ge(t.rect.right,n.rect.left)&&ht(t.handle,`end`,n.handle))}}function _t(){for(let e of Z.values())e.startIntersection=null,e.endIntersection=null,e.handle.setStartIntersection(null),e.handle.setEndIntersection(null);let e=new Map;for(let t of Z.values()){let n=t.handle.getElement();if(!n)continue;let r=ot(t);if(!r)continue;let i=e.get(n.ownerDocument)??new Map,a=i.get(r)??[];a.push({handle:t.handle,orientation:t.handle.getOrientation(),rect:n.getBoundingClientRect()}),i.set(r,a),e.set(n.ownerDocument,i)}for(let t of e.values())for(let e of t.values())gt(e)}function vt(e){return Z.set(e.id,{handle:e,rootElement:at(e),startIntersection:null,endIntersection:null}),et(),()=>{We.delete(e.id),Z.delete(e.id);for(let[t,n]of Q)n.handles.some(t=>t.handle.id===e.id)&&tt(t,ct(t));et()}}function yt(e,t,n){qe(e,n);let r=dt(e,t);r&&r.id!==e.id&&qe(r,n)}function bt(e,t,n,r){if(t.pointerType===`mouse`&&t.button!==0||t.pointerType===`touch`&&t.isPrimary===!1)return;t.cancelable&&t.preventDefault();let i=pt(e,n,t);if(i.some(e=>!e.getElement()))return;let a=st(e)??r?.ownerDocument;if(!a||i.some(e=>st(e)!==a))return;Q.get(a)&&tt(a,t);let o=typeof t.pointerId==`number`?t.pointerId:void 0,s=!1;if(r&&typeof o==`number`&&typeof r.setPointerCapture==`function`)try{r.setPointerCapture(o),s=!0}catch{s=!1}let c=i.map(e=>({handle:e,orientation:e.getOrientation()})),l=[];s&&r&&l.push(k(r,`lostpointercapture`,e=>rt(a,e)));let u=a.defaultView??a;l.push(k(u,`pointermove`,e=>nt(a,e)),k(u,`pointerup`,e=>rt(a,e)),k(u,`pointercancel`,e=>rt(a,e)),k(u,`contextmenu`,e=>tt(a,e)),k(a,`touchmove`,it,{passive:!1}));let d={ownerDocument:a,handles:c,pointerId:o,hasPointerCapture:s,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,rafId:null,pendingDeltaX:0,pendingDeltaY:0,pendingAltKey:!1,pendingEvent:null,captureElement:r,cleanup:()=>{for(let e of l)e()}};Q.set(a,d),Je(d);for(let e of c)e.handle.setDragging(!0)}var xt=C(`<div data-resizable-start-target>`),St=C(`<div data-resizable-end-target>`),Ct=`data-${Re}`,wt=`data-${ze}`,Tt={position:`relative`,"flex-shrink":0,"touch-action":`none`,"user-select":`none`,"-webkit-user-select":`none`};function Et(e,t){return e===`horizontal`?{position:`absolute`,"aspect-ratio":`1 / 1`,top:t===`start`?0:void 0,bottom:t===`end`?0:void 0,left:`50%`,width:`100%`,"min-width":`16px`,"min-height":`16px`,transform:t===`start`?`translate3d(-50%, -50%, 0)`:`translate3d(-50%, 50%, 0)`,"touch-action":`none`,"z-index":2}:{position:`absolute`,"aspect-ratio":`1 / 1`,top:`50%`,left:t===`start`?0:void 0,right:t===`end`?0:void 0,height:`100%`,"min-width":`16px`,"min-height":`16px`,transform:t===`start`?`translate3d(-50%, -50%, 0)`:`translate3d(50%, -50%, 0)`,"touch-action":`none`,"z-index":2}}function Dt(e,t){if(t===`rtl`)return!0;let n=e?.closest?.(`[dir]`);return n?n.getAttribute(`dir`)?.toLowerCase()===`rtl`:!1}function $(e){let t=Ee(),n=ae(),[r,i]=b(),l={kind:`handle`,seq:0,handle:{element:r}};te(t.registerItem(l));let u=m(()=>{let e=t.orderedItems(),n=e.indexOf(l),r,i;if(n>=0){for(let t=n-1;t>=0;--t){let n=e[t];if(n?.kind===`panel`){r=n.panel;break}}for(let t=n+1;t<e.length;t+=1){let n=e[t];if(n?.kind===`panel`){i=n.panel;break}}}return{preceding:r,following:i,precedingIndex:r?t.panelIndex(r):-1}}),f=()=>u().preceding,h=()=>u().following,g=()=>u().precedingIndex,v=m(()=>{if(t.disabled()||e.disabled===!0)return!0;let n=f(),r=h();return!n||!r?t.settled():!n.resizable()||!r.resizable()}),x=()=>(v(),!1),re=()=>(v(),null),[S,C]=b(x),[w,ie]=b(x),[T,E]=b(x),[D,k]=b(x),[A,j]=b(re),[M,N]=b(re),F=m(()=>S()||w()||T()||D()),I=Symbol(`resizable-handle`),L=null,R=!1;p(()=>[r(),v()],([r,i])=>{if(!r||i)return;L={id:I,getElement:()=>r,getRootElement:()=>r.closest(`[data-resizable-root]`)??void 0,getOrientation:t.orientation,getStartIntersectionEnabled:()=>e.intersection===!0,getEndIntersectionEnabled:()=>e.intersection===!0,getStartIntersection:A,getEndIntersection:M,setStartIntersection:j,setEndIntersection:N,setDragging:e=>{e&&(R=t.orientation()===`horizontal`&&Dt(r,n())),E(e)},setCrossHovered:k,onDrag:(e,n,r)=>{t.dragHandle(g(),R?-e:e,n,r)},onDragEnd:e=>{t.endHandleDrag(e)}};let a=vt(L);return()=>{a(),L=null}}),p(()=>[t.orientation(),e.intersection],()=>{et()});let z=m(()=>{let e=f();if(e?.collapsible())return e;let t=h();return t?.collapsible()?t:void 0}),B=()=>{let e=z();return e!==void 0&&t.panelCollapsed(e)},V=m(()=>{let e=f();return e?{controls:e.id(),valueNow:P(t.panelSize(e)??0),valueMin:P(e.collapsible()?e.collapsedSize():e.min()),valueMax:P(e.max())}:{controls:void 0,valueNow:void 0,valueMin:void 0,valueMax:void 0}}),se=()=>{v()||(C(!0),et())},ce=()=>{v()||C(!1)},le=()=>{v()||ie(!0)},H=()=>{v()||ie(!1)},U=e=>{v()||T()||t.handleKeyDown(g(),e)},W=e=>{if(v()||!L)return;let t=e.currentTarget,n=e.target?.closest(Ve),r=`handle`;n?.hasAttribute(Ct)?r=`start`:n?.hasAttribute(wt)&&(r=`end`),_t(),bt(L,e,r,t)};function ue(e){!v()&&L&&(C(!0),yt(L,e,!0))}function de(e){if(v())return;if(L){let t=e.currentTarget,n=t?.hasAttribute(Ct)?`start`:t?.hasAttribute(wt)?`end`:null;n!==null&&yt(L,n,!1)}let t=r(),n=e.relatedTarget;t?.contains(n)?C(!0):C(!1)}let fe=()=>!v()&&A()!==null,pe=()=>!v()&&M()!==null,G={get orientation(){return t.orientation()},get disabled(){return v()},get active(){return F()},get dragging(){return T()},get crossHovered(){return D()},get canCollapse(){return z()!==void 0},get collapsed(){return B()}},K=ee(e,`intersection`,`disabled`,`ref`,`onMouseEnter`,`onMouseLeave`,`onFocus`,`onBlur`,`onKeyDown`,`onPointerDown`,`children`);return o(oe,ne({defaultTag:`div`,state:G},K,{baseStyle:Tt,role:`separator`,get"aria-orientation"(){return t.orientation()===`horizontal`?`vertical`:`horizontal`},get"aria-controls"(){return V().controls},get"aria-valuenow"(){return V().valueNow},get"aria-valuemin"(){return V().valueMin},get"aria-valuemax"(){return V().valueMax},get"aria-disabled"(){return v()?`true`:void 0},get tabindex(){return v()?-1:0},ref:[e.ref,i],get"data-orientation"(){return t.orientation()},get"data-disabled"(){return v()?``:void 0},get"data-active"(){return F()?``:void 0},get"data-dragging"(){return T()?``:void 0},get"data-cross"(){return D()?``:void 0},get"data-collapsed"(){return B()?``:void 0},get onMouseEnter(){return O(e.onMouseEnter,se)},get onMouseLeave(){return O(e.onMouseLeave,ce)},get onFocus(){return O(e.onFocus,le)},get onBlur(){return O(e.onBlur,H)},get onKeyDown(){return O(e.onKeyDown,U)},get onPointerDown(){return O(e.onPointerDown,W)},get children(){return[o(s,{get when(){return fe()},get children(){var e=_(xt);return e.addEventListener(`mouseleave`,de),e.addEventListener(`mouseenter`,()=>ue(`start`)),y(()=>d(Et(t.orientation(),`start`)),(t,n)=>{c(e,t,n)}),e}}),a(()=>e.children),o(s,{get when(){return pe()},get children(){var e=_(St);return e.addEventListener(`mouseleave`,de),e.addEventListener(`mouseenter`,()=>ue(`end`)),y(()=>d(Et(t.orientation(),`end`)),(t,n)=>{c(e,t,n)}),e}})]}}))}function Ot(){return Ie()}var kt=C(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),At=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function jt(){var e=_(kt);return S(e,o(J,{defaultValue:{sidebar:35,content:65},class:`h-full w-full`,get children(){return[o(Y,{id:`sidebar`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Sidebar`}),o($,{class:At}),o(Y,{id:`content`,min:30,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Content`})]}})),e}var Mt=C(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><path d="M2.5 7.25 8 2.5l5.5 4.75"></path><path d="M4 6.5v6.5h8V6.5">`),Nt=C(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><rect x=2 y=3 width=12 height=10 rx=1.5></rect><path d="M2 9.5h3.25l1.25 1.75h3l1.25-1.75H14">`),Pt=C(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.8l1.4 1.5h4.8A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z">`),Ft=C(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><circle cx=8 cy=8 r=2.25></circle><path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.76 3.76l1.06 1.06M11.18 11.18l1.06 1.06M12.24 3.76l-1.06 1.06M4.82 11.18l-1.06 1.06">`),It=C(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><rect x=2 y=2.5 width=12 height=11 rx=1.5></rect><path d="M6 2.5v11"></path><!$><!/>`),Lt=C(`<svg><path d="M9.5 6.5 11 8l-1.5 1.5"></svg>`,2),Rt=C(`<svg><path d="M11 6.5 9.5 8l1.5 1.5"></svg>`,2),zt=C(`<div class="flex h-full w-full flex-col bg-neutral-50 p-1.5 dark:bg-neutral-900"><div><!$><!/><button type=button class="flex size-8 shrink-0 items-center justify-center rounded text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"></button></div><nav aria-label=Sidebar class="flex flex-1 flex-col gap-0.5">`),Bt=C(`<span class="truncate text-xs font-semibold text-neutral-900 dark:text-neutral-100">Workspace`),Vt=C(`<button type=button><!$><!/><!$><!/>`),Ht=C(`<span class=truncate>`),Ut=C(`<span class="text-sm font-medium text-neutral-900 dark:text-neutral-100">`),Wt=C(`<span class="text-xs text-neutral-500 dark:text-neutral-400">Drag handle or toggle to collapse to icons`),Gt=C(`<div class="h-56 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Kt=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`,qt=[{id:`home`,label:`Home`,icon:()=>_(Mt)},{id:`inbox`,label:`Inbox`,icon:()=>_(Nt)},{id:`projects`,label:`Projects`,icon:()=>_(Pt)},{id:`settings`,label:`Settings`,icon:()=>_(Ft)}];function Jt(e){var t=_(It),n=t.firstChild.nextSibling.nextSibling,[r,i]=g(n.nextSibling);return S(t,l((()=>{var t=a(()=>!!e.collapsed);return()=>t()?_(Lt):_(Rt)})()),r,i),t}function Yt(e){let t=Ot();var n=_(zt),r=n.firstChild,i=r.firstChild,[s,c]=g(i.nextSibling),p=s.nextSibling,m=r.nextSibling;return S(r,l((()=>{var e=a(()=>!t.collapsed());return()=>e()?_(Bt):void 0})()),s,c),p._$$click=()=>t.collapsed()?t.expand():t.collapse(),S(p,o(Jt,{get collapsed(){return t.collapsed()}})),S(m,o(f,{each:qt,children:n=>{let r=()=>e.active===n.id;var i=_(Vt),o=i.firstChild,[s,c]=g(o.nextSibling),f=s.nextSibling,[p,m]=g(f.nextSibling);return i._$$click=()=>e.onSelect(n.id),S(i,l(()=>n.icon()),s,c),S(i,l((()=>{var e=a(()=>!t.collapsed());return()=>e()?(()=>{var e=_(Ht);return S(e,l(()=>n.label)),e})():void 0})()),p,m),y(()=>({e:n.label,t:t.collapsed()?n.label:void 0,a:r()?`page`:void 0,o:d([`flex h-8 w-full items-center gap-2 overflow-hidden rounded px-2 text-xs font-medium transition-colors`,r()?`bg-neutral-200 text-neutral-950 dark:bg-neutral-800 dark:text-white`:`text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-100`])}),({e,t,a:n,o:r},a)=>{e!==a?.e&&u(i,`title`,e),t!==a?.t&&u(i,`aria-label`,t),n!==a?.a&&u(i,`aria-current`,n),x(i,r,a?.o)}),v(),i}})),y(()=>({e:d([`mb-1.5 flex h-8 items-center`,t.collapsed()?`justify-start`:`justify-between pl-2`]),t:t.collapsed()?`Expand sidebar`:`Collapse sidebar`,a:t.collapsed()?`Expand sidebar`:`Collapse sidebar`}),({e,t,a:n},i)=>{x(r,e,i?.e),t!==i?.t&&u(p,`aria-label`,t),n!==i?.a&&u(p,`title`,n)}),v(),n}function Xt(){let[e,t]=b(`home`),n=()=>qt.find(t=>t.id===e())??qt[0];var r=_(Gt);return S(r,o(J,{defaultValue:{sidebar:32,main:68},class:`h-full w-full`,get children(){return[o(Y,{id:`sidebar`,min:24,max:45,collapsible:!0,collapsedSize:9,class:`overflow-hidden`,get children(){return o(Yt,{get active(){return e()},onSelect:t})}}),o($,{class:Kt}),o(Y,{id:`main`,min:40,class:`flex flex-col items-center justify-center gap-1 bg-white p-4 text-center dark:bg-neutral-950`,get children(){return[(()=>{var e=_(Ut);return S(e,l(()=>n().label)),e})(),_(Wt)]}})]}})),r}h([`click`]);var Zt=C(`<div class="flex w-full max-w-lg flex-col gap-3"><div class="flex flex-wrap items-center gap-2"><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">30 / 70</button><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">50 / 50</button><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">70 / 30</button><span class="ml-auto text-xs text-neutral-500 dark:text-neutral-400"><!$><!/>% / <!$><!/>%</span></div><div class="h-48 w-full overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Qt=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function $t(){let[e,t]=b({editor:40,preview:60});var n=_(Zt),r=n.firstChild,i=r.firstChild,a=i.nextSibling,s=a.nextSibling,c=s.nextSibling,u=c.firstChild,[d,f]=g(u.nextSibling),p=d.nextSibling.nextSibling,[m,ee]=g(p.nextSibling),h=r.nextSibling;return i._$$click=()=>t({editor:30,preview:70}),a._$$click=()=>t({editor:50,preview:50}),s._$$click=()=>t({editor:70,preview:30}),S(c,l(()=>Math.round(e().editor??0)),d,f),S(c,l(()=>Math.round(e().preview??0)),m,ee),S(h,o(J,{get value(){return e()},onValueChange:t,class:`h-full w-full`,get children(){return[o(Y,{id:`editor`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Editor`}),o($,{class:Qt}),o(Y,{id:`preview`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Preview`})]}})),v(),n}h([`click`]);var en=C(`<div class="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center"><span class="text-sm font-medium text-neutral-900 dark:text-neutral-100"><!$><!/> (<!$><!/>%)</span><!$><!/>`),tn=C(`<span class="text-xs text-neutral-500 dark:text-neutral-400">`),nn=C(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),rn=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function an(e){let t=Ot();var n=_(en),r=n.firstChild,i=r.firstChild,[o,s]=g(i.nextSibling),c=o.nextSibling.nextSibling,[u,d]=g(c.nextSibling),f=r.nextSibling,[p,m]=g(f.nextSibling);return S(r,l(()=>e.label),o,s),S(r,l(()=>Math.round(t.size())),u,d),S(n,l((()=>{var t=a(()=>!!e.hint);return()=>t()?(()=>{var t=_(tn);return S(t,l(()=>e.hint)),t})():void 0})()),p,m),n}function on(){var e=_(nn);return S(e,o(J,{defaultValue:{constrained:35,flexible:65},class:`h-full w-full`,get children(){return[o(Y,{id:`constrained`,min:20,max:50,class:`bg-neutral-50 dark:bg-neutral-900`,get children(){return o(an,{label:`Panel A`,hint:`min 20% / max 50%`})}}),o($,{class:rn}),o(Y,{id:`flexible`,min:30,class:`bg-white dark:bg-neutral-950`,get children(){return o(an,{label:`Panel B`,hint:`min 30%`})}})]}})),e}var sn=C(`<div class="h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),cn=`w-1.5 shrink-0 cursor-ew-resize data-[cross]:cursor-move [&>[data-resizable-start-target]]:cursor-move [&>[data-resizable-end-target]]:cursor-move bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white`,ln=`h-1.5 shrink-0 cursor-ns-resize data-[cross]:cursor-move [&>[data-resizable-start-target]]:cursor-move [&>[data-resizable-end-target]]:cursor-move bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white`;function un(){var e=_(sn);return S(e,o(J,{defaultValue:{explorer:32,workspace:68},class:`h-full w-full`,get children(){return[o(Y,{id:`explorer`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Explorer`}),o($,{intersection:!0,class:cn}),o(Y,{id:`workspace`,min:35,get children(){return o(J,{orientation:`vertical`,defaultValue:{editor:60,terminal:40},class:`h-full w-full`,get children(){return[o(Y,{id:`editor`,min:25,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Editor`}),o($,{intersection:!0,class:ln}),o(Y,{id:`terminal`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Terminal`})]}})}})]}})),e}var dn=C(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),fn=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function pn(){var e=_(dn);return S(e,o(J,{defaultValue:{left:25,center:50,right:25},class:`h-full w-full`,get children(){return[o(Y,{id:`left`,min:15,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Left`}),o($,{class:fn}),o(Y,{id:`center`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Center`}),o($,{class:fn}),o(Y,{id:`right`,min:15,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Right`})]}})),e}var mn=C(`<div class="h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),hn=`h-1.5 shrink-0 cursor-ns-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function gn(){var e=_(mn);return S(e,o(J,{orientation:`vertical`,defaultValue:{top:40,bottom:60},class:`h-full w-full`,get children(){return[o(Y,{id:`top`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Top`}),o($,{class:hn}),o(Y,{id:`bottom`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Bottom`})]}})),e}var _n=w("# Resizable\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the resizable split layout.\nRenders a `<div>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| value | `ResizableLayout` | - | Controlled layout keyed by panel id (percent 0-100). When provided, the component is controlled: user resizing calls `onValueChange` and panels follow whatever `value` is passed back. |\n| defaultValue | `ResizableLayout` | - | Initial layout keyed by panel id (percent 0-100) for uncontrolled usage. Panels without an entry share the remaining space. |\n| onValueChange | `((layout: ResizableLayout, eventDetails: ResizableRootChangeEventDetails) => void)` | - | Event handler called on every layout change, including each step while a drag is in progress. Call `eventDetails.cancel()` to prevent uncontrolled state updates. |\n| onValueCommitted | `((layout: ResizableLayout, eventDetails: ResizableRootChangeEventDetails) => void)` | - | Event handler called once per completed interaction with the final layout record: at drag end (only when the layout changed), on keyboard steps, on collapse toggles, and on imperative panel calls. |\n| orientation | `Orientation` | `'horizontal'` | The layout axis of the resizable group. |\n| step | `number` | `10` | Percent of the group a handle moves per `Arrow` key press. `Shift` + `Arrow`, `Home`, and `End` move the handle as far as panel constraints allow. |\n| disabled | `boolean` | `false` | Whether pointer and keyboard resizing are disabled for every handle in the group. Panel sizes can still change through `value` or imperative panel methods. |\n| class | `ClassValue \\| ((state: ResizableRoot.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: ResizableRoot.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, ResizableRoot.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the layout axis of the resizable group (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the resizable group is disabled. |\n| data-resizing | - | Present while a handle drag is actively resizing panels in the group. |\n\n### Panel\n\nA resizable content pane inside `Resizable.Root`.\nRenders a `<div>` element.\n\n**Panel Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | Panel id. Used as the key in layout records and as the DOM id. Generated automatically when omitted. |\n| min | `number` | `0` | Minimum size as a percentage of the group (0-100). |\n| max | `number` | `100` | Maximum size as a percentage of the group (0-100). Never smaller than `min`. |\n| resizable | `boolean` | `true` | Whether the panel can be resized by handle interactions. When `false`, adjacent handles are disabled. |\n| collapsible | `boolean` | `false` | Whether the panel can collapse to `collapsedSize`. |\n| collapsedSize | `number` | `0` | Size in percent applied when the panel is collapsed. Clamped between `0` and `min`. |\n| onCollapse | `(() => void)` | - | Callback fired when the panel transitions to collapsed. Not called for the initial layout. |\n| onExpand | `(() => void)` | - | Callback fired when the panel transitions out of collapsed. Not called for the initial layout. |\n| actionsRef | `((actions: ResizablePanelActions) => void)` | - | A ref callback receiving imperative panel actions. |\n| class | `ClassValue \\| ((state: ResizablePanel.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: ResizablePanel.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, ResizablePanel.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Panel Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the layout axis of the owning resizable group (`'horizontal'` or `'vertical'`). |\n| data-collapsed | - | Present when a collapsible panel is currently collapsed to its `collapsedSize`. |\n| data-expanded | - | Present when a collapsible panel is currently expanded. |\n| data-resizing | - | Present while a handle drag is actively resizing panels in the group. |\n| data-transitioning | - | Present while the panel is transitioning after a collapse or expand toggle. |\n\n### Handle\n\nDraggable and keyboard-accessible divider between two `Resizable.Panel` siblings.\nRenders a `<div>` element with `role=\"separator\"`.\n\n**Handle Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| intersection | `boolean` | `false` | Extends the hit target to crossing handles of nested resizable groups so the junction drags on both axes at once. |\n| disabled | `boolean` | `false` | Whether this handle ignores user interaction. |\n| class | `ClassValue \\| ((state: ResizableHandle.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: ResizableHandle.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, ResizableHandle.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Handle Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the layout axis of the owning resizable group (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the handle is disabled. |\n| data-active | - | Present when the handle is hovered, focused, cross-hovered, or being dragged. |\n| data-dragging | - | Present while a pointer drag on this handle is in progress. |\n| data-cross | - | Present when hovering a nested intersection junction involving this handle. |\n| data-collapsed | - | Present when the collapsible neighbor toggled by this handle is currently collapsed. |\n\n### usePanel\n\nReturns the imperative panel API for the nearest enclosing `Resizable.Panel`.\nThrows when called outside a `Resizable.Panel`.\n",[`Root`,`Panel`,`Handle`,`usePanel`]);function vn(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||bn(`Demo`,!0),o||bn(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(jt,{}),title:`Resizable.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

export function ResizableBasicDemo() {
  return (
    <div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">
      <Resizable.Root defaultValue={{ sidebar: 35, content: 65 }} class="h-full w-full">
        <Resizable.Panel
          id="sidebar"
          min={20}
          class="flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
        >
          Sidebar
        </Resizable.Panel>
        <Resizable.Handle class={HANDLE_CLASS} />
        <Resizable.Panel
          id="content"
          min={30}
          class="flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"
        >
          Content
        </Resizable.Panel>
      </Resizable.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ResizableBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ sidebar: </span><span class="__shiki_1xjoh3">35</span><span class="__shiki_1zt9fc">, content: </span><span class="__shiki_1xjoh3">65</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sidebar"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Sidebar</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"content"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Content</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and place `,t(a.code,{children:`Resizable.Panel`}),` and `,t(a.code,{children:`Resizable.Handle`}),` inside `,t(a.code,{children:`Resizable.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ sidebar: </span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1zt9fc">, content: </span><span class="__shiki_1xjoh3">70</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sidebar"</span><span class="__shiki_29s5v0"> min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Sidebar</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"content"</span><span class="__shiki_29s5v0"> min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Content</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Resizable } from '@subf/ui/resizable'

export default () => (
  <Resizable.Root defaultValue={{ sidebar: 30, content: 70 }}>
    <Resizable.Panel id="sidebar" min={20}>
      Sidebar
    </Resizable.Panel>
    <Resizable.Handle />
    <Resizable.Panel id="content" min={30}>
      Content
    </Resizable.Panel>
  </Resizable.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`vertical-orientation`,children:`Vertical orientation`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`orientation="vertical"`}),` on `,t(a.code,{children:`Resizable.Root`}),` to stack panels vertically.`]}),`
`,t(s,{preview:t(gn,{}),title:`ResizableVertical.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const VERTICAL_HANDLE_CLASS =
  "h-1.5 shrink-0 cursor-ns-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

export function ResizableVerticalDemo() {
  return (
    <div class="h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">
      <Resizable.Root
        orientation="vertical"
        defaultValue={{ top: 40, bottom: 60 }}
        class="h-full w-full"
      >
        <Resizable.Panel
          id="top"
          min={20}
          class="flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
        >
          Top
        </Resizable.Panel>
        <Resizable.Handle class={VERTICAL_HANDLE_CLASS} />
        <Resizable.Panel
          id="bottom"
          min={20}
          class="flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"
        >
          Bottom
        </Resizable.Panel>
      </Resizable.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> VERTICAL_HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "h-1.5 shrink-0 cursor-ns-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ResizableVerticalDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span></span>
<span class="line"><span class="__shiki_29s5v0">        defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ top: </span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1zt9fc">, bottom: </span><span class="__shiki_1xjoh3">60</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"top"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Top</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">VERTICAL_HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bottom"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Bottom</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`three-panels`,children:`Three panels`}),`
`,n(a.p,{children:[`Add multiple `,t(a.code,{children:`Resizable.Panel`}),` and `,t(a.code,{children:`Resizable.Handle`}),` pairs inside `,t(a.code,{children:`Resizable.Root`}),`.`]}),`
`,t(s,{preview:t(pn,{}),title:`ResizableThreePanels.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

export function ResizableThreePanelsDemo() {
  return (
    <div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">
      <Resizable.Root defaultValue={{ left: 25, center: 50, right: 25 }} class="h-full w-full">
        <Resizable.Panel
          id="left"
          min={15}
          class="flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
        >
          Left
        </Resizable.Panel>
        <Resizable.Handle class={HANDLE_CLASS} />
        <Resizable.Panel
          id="center"
          min={20}
          class="flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"
        >
          Center
        </Resizable.Panel>
        <Resizable.Handle class={HANDLE_CLASS} />
        <Resizable.Panel
          id="right"
          min={15}
          class="flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
        >
          Right
        </Resizable.Panel>
      </Resizable.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ResizableThreePanelsDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ left: </span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1zt9fc">, center: </span><span class="__shiki_1xjoh3">50</span><span class="__shiki_1zt9fc">, right: </span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"left"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">15</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Left</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"center"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Center</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"right"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">15</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Right</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`min-and-max-constraints`,children:`Min and max constraints`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`min`}),` and `,t(a.code,{children:`max`}),` percentages on `,t(a.code,{children:`Resizable.Panel`}),` to bound how far a panel can shrink or grow.`]}),`
`,t(s,{preview:t(on,{}),title:`ResizableMinMax.tsx`,code:`import { Resizable } from '@subf/ui/resizable'
import { Show } from 'solid-js'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

function PanelSizeLabel(props: { label: string; hint?: string }) {
  const panel = Resizable.usePanel()

  return (
    <div class="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center">
      <span class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
        {props.label} ({Math.round(panel.size())}%)
      </span>
      <Show when={props.hint}>
        <span class="text-xs text-neutral-500 dark:text-neutral-400">{props.hint}</span>
      </Show>
    </div>
  )
}

export function ResizableMinMaxDemo() {
  return (
    <div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">
      <Resizable.Root defaultValue={{ constrained: 35, flexible: 65 }} class="h-full w-full">
        <Resizable.Panel
          id="constrained"
          min={20}
          max={50}
          class="bg-neutral-50 dark:bg-neutral-900"
        >
          <PanelSizeLabel label="Panel A" hint="min 20% / max 50%" />
        </Resizable.Panel>
        <Resizable.Handle class={HANDLE_CLASS} />
        <Resizable.Panel id="flexible" min={30} class="bg-white dark:bg-neutral-950">
          <PanelSizeLabel label="Panel B" hint="min 30%" />
        </Resizable.Panel>
      </Resizable.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> PanelSizeLabel</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">; </span><span class="__shiki_2c9pt5">hint</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> panel</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Resizable.</span><span class="__shiki_27bdsv">usePanel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-medium text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">props.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">Math.</span><span class="__shiki_27bdsv">round</span><span class="__shiki_1zt9fc">(panel.</span><span class="__shiki_27bdsv">size</span><span class="__shiki_1zt9fc">())</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">%)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.hint</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.hint</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ResizableMinMaxDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ constrained: </span><span class="__shiki_1xjoh3">35</span><span class="__shiki_1zt9fc">, flexible: </span><span class="__shiki_1xjoh3">65</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"constrained"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          max</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">50</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-50 dark:bg-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PanelSizeLabel</span><span class="__shiki_29s5v0"> label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Panel A"</span><span class="__shiki_29s5v0"> hint</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min 20% / max 50%"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flexible"</span><span class="__shiki_29s5v0"> min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-white dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PanelSizeLabel</span><span class="__shiki_29s5v0"> label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Panel B"</span><span class="__shiki_29s5v0"> hint</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min 30%"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`controlled-layout`,children:`Controlled layout`}),`
`,n(a.p,{children:[`Control panel sizes externally with `,t(a.code,{children:`value`}),` and `,t(a.code,{children:`onValueChange`}),`.`]}),`
`,t(s,{preview:t($t,{}),title:`ResizableControlled.tsx`,code:`import { Resizable } from '@subf/ui/resizable'
import type { ResizableLayout } from '@subf/ui/resizable'
import { createSignal } from 'solid-js'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

const BUTTON_CLASS =
  'border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800'

export function ResizableControlledDemo() {
  const [layout, setLayout] = createSignal<ResizableLayout>({ editor: 40, preview: 60 })

  return (
    <div class="flex w-full max-w-lg flex-col gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class={BUTTON_CLASS}
          onClick={() => setLayout({ editor: 30, preview: 70 })}
        >
          30 / 70
        </button>
        <button
          type="button"
          class={BUTTON_CLASS}
          onClick={() => setLayout({ editor: 50, preview: 50 })}
        >
          50 / 50
        </button>
        <button
          type="button"
          class={BUTTON_CLASS}
          onClick={() => setLayout({ editor: 70, preview: 30 })}
        >
          70 / 30
        </button>
        <span class="ml-auto text-xs text-neutral-500 dark:text-neutral-400">
          {Math.round(layout().editor ?? 0)}% / {Math.round(layout().preview ?? 0)}%
        </span>
      </div>
      <div class="h-48 w-full overflow-hidden border border-neutral-300 dark:border-neutral-700">
        <Resizable.Root value={layout()} onValueChange={setLayout} class="h-full w-full">
          <Resizable.Panel
            id="editor"
            min={20}
            class="flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
          >
            Editor
          </Resizable.Panel>
          <Resizable.Handle class={HANDLE_CLASS} />
          <Resizable.Panel
            id="preview"
            min={20}
            class="flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"
          >
            Preview
          </Resizable.Panel>
        </Resizable.Root>
      </div>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { ResizableLayout } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ResizableControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">layout</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setLayout</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ResizableLayout</span><span class="__shiki_1zt9fc">>({ editor: </span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1zt9fc">, preview: </span><span class="__shiki_1xjoh3">60</span><span class="__shiki_1zt9fc"> })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-lg flex-col gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setLayout</span><span class="__shiki_1zt9fc">({ editor: </span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1zt9fc">, preview: </span><span class="__shiki_1xjoh3">70</span><span class="__shiki_1zt9fc"> })</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          30 / 70</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setLayout</span><span class="__shiki_1zt9fc">({ editor: </span><span class="__shiki_1xjoh3">50</span><span class="__shiki_1zt9fc">, preview: </span><span class="__shiki_1xjoh3">50</span><span class="__shiki_1zt9fc"> })</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          50 / 50</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setLayout</span><span class="__shiki_1zt9fc">({ editor: </span><span class="__shiki_1xjoh3">70</span><span class="__shiki_1zt9fc">, preview: </span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1zt9fc"> })</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          70 / 30</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-auto text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">Math.</span><span class="__shiki_27bdsv">round</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">layout</span><span class="__shiki_1zt9fc">().editor </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">% / </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">Math.</span><span class="__shiki_27bdsv">round</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">layout</span><span class="__shiki_1zt9fc">().preview </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">%</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-48 w-full overflow-hidden border border-neutral-300 dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">layout</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setLayout</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"editor"</span></span>
<span class="line"><span class="__shiki_29s5v0">            min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Editor</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"preview"</span></span>
<span class="line"><span class="__shiki_29s5v0">            min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Preview</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`collapsible-panel`,children:`Collapsible panel`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`collapsible`}),` on a `,t(a.code,{children:`Resizable.Panel`}),` to allow collapsing it by dragging past the midpoint between `,t(a.code,{children:`min`}),` and `,t(a.code,{children:`collapsedSize`}),`, pressing `,t(a.code,{children:`Enter`}),` on a neighboring handle, or calling `,t(a.code,{children:`Resizable.usePanel()`}),`.`]}),`
`,t(s,{preview:t(Xt,{}),title:`ResizableCollapsible.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Resizable } from '@subf/ui/resizable'
import { createSignal, Show, For } from 'solid-js'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

interface NavItem {
  id: string
  label: string
  icon: () => JSX.Element
}

const NAV_ITEMS: Array<NavItem> = [
  {
    id: 'home',
    label: 'Home',
    icon: () => (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M2.5 7.25 8 2.5l5.5 4.75" />
        <path d="M4 6.5v6.5h8V6.5" />
      </svg>
    ),
  },
  {
    id: 'inbox',
    label: 'Inbox',
    icon: () => (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="2" y="3" width="12" height="10" rx="1.5" />
        <path d="M2 9.5h3.25l1.25 1.75h3l1.25-1.75H14" />
      </svg>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: () => (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.8l1.4 1.5h4.8A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z" />
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: () => (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4 shrink-0"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="2.25" />
        <path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.76 3.76l1.06 1.06M11.18 11.18l1.06 1.06M12.24 3.76l-1.06 1.06M4.82 11.18l-1.06 1.06" />
      </svg>
    ),
  },
]

function SidebarToggleIcon(props: { collapsed: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="size-4 shrink-0"
      aria-hidden="true"
    >
      <rect x="2" y="2.5" width="12" height="11" rx="1.5" />
      <path d="M6 2.5v11" />
      <Show when={props.collapsed} fallback={<path d="M11 6.5 9.5 8l1.5 1.5" />}>
        <path d="M9.5 6.5 11 8l-1.5 1.5" />
      </Show>
    </svg>
  )
}

function CollapsibleSidebar(props: { active: string; onSelect: (id: string) => void }) {
  const panel = Resizable.usePanel()

  return (
    <div class="flex h-full w-full flex-col bg-neutral-50 p-1.5 dark:bg-neutral-900">
      <div
        class={[
          'mb-1.5 flex h-8 items-center',
          panel.collapsed() ? 'justify-start' : 'justify-between pl-2',
        ]}
      >
        <Show when={!panel.collapsed()}>
          <span class="truncate text-xs font-semibold text-neutral-900 dark:text-neutral-100">
            Workspace
          </span>
        </Show>
        <button
          type="button"
          onClick={() => (panel.collapsed() ? panel.expand() : panel.collapse())}
          aria-label={panel.collapsed() ? 'Expand sidebar' : 'Collapse sidebar'}
          title={panel.collapsed() ? 'Expand sidebar' : 'Collapse sidebar'}
          class="flex size-8 shrink-0 items-center justify-center rounded text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
        >
          <SidebarToggleIcon collapsed={panel.collapsed()} />
        </button>
      </div>

      <nav aria-label="Sidebar" class="flex flex-1 flex-col gap-0.5">
        <For each={NAV_ITEMS}>
          {(item) => {
            const isActive = () => props.active === item.id
            return (
              <button
                type="button"
                onClick={() => props.onSelect(item.id)}
                title={item.label}
                aria-label={panel.collapsed() ? item.label : undefined}
                aria-current={isActive() ? 'page' : undefined}
                class={[
                  'flex h-8 w-full items-center gap-2 overflow-hidden rounded px-2 text-xs font-medium transition-colors',
                  isActive()
                    ? 'bg-neutral-200 text-neutral-950 dark:bg-neutral-800 dark:text-white'
                    : 'text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-100',
                ]}
              >
                {item.icon()}
                <Show when={!panel.collapsed()}>
                  <span class="truncate">{item.label}</span>
                </Show>
              </button>
            )
          }}
        </For>
      </nav>
    </div>
  )
}

export function ResizableCollapsibleDemo() {
  const [active, setActive] = createSignal('home')
  const activeItem = () => NAV_ITEMS.find((item) => item.id === active()) ?? NAV_ITEMS[0]!

  return (
    <div class="h-56 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">
      <Resizable.Root defaultValue={{ sidebar: 32, main: 68 }} class="h-full w-full">
        <Resizable.Panel
          id="sidebar"
          min={24}
          max={45}
          collapsible
          collapsedSize={9}
          class="overflow-hidden"
        >
          <CollapsibleSidebar active={active()} onSelect={setActive} />
        </Resizable.Panel>
        <Resizable.Handle class={HANDLE_CLASS} />
        <Resizable.Panel
          id="main"
          min={40}
          class="flex flex-col items-center justify-center gap-1 bg-white p-4 text-center dark:bg-neutral-950"
        >
          <span class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            {activeItem().label}
          </span>
          <span class="text-xs text-neutral-500 dark:text-neutral-400">
            Drag handle or toggle to collapse to icons
          </span>
        </Resizable.Panel>
      </Resizable.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, Show, For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> NavItem</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_27bdsv">  icon</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_ITEMS</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">NavItem</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'home'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Home'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">    icon</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">        viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">        fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 shrink-0"</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2.5 7.25 8 2.5l5.5 4.75"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M4 6.5v6.5h8V6.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    ),</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'inbox'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Inbox'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">    icon</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">        viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">        fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 shrink-0"</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">rect</span><span class="__shiki_29s5v0"> x</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span><span class="__shiki_29s5v0"> y</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"3"</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"10"</span><span class="__shiki_29s5v0"> rx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2 9.5h3.25l1.25 1.75h3l1.25-1.75H14"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    ),</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'projects'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Projects'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">    icon</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">        viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">        fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 shrink-0"</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2 4.5A1.5 1.5 0 0 1 3.5 3h2.8l1.4 1.5h4.8A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    ),</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'settings'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Settings'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">    icon</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">        viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">        fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 shrink-0"</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2.25"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.76 3.76l1.06 1.06M11.18 11.18l1.06 1.06M12.24 3.76l-1.06 1.06M4.82 11.18l-1.06 1.06"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    ),</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> SidebarToggleIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">collapsed</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 shrink-0"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">rect</span><span class="__shiki_29s5v0"> x</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span><span class="__shiki_29s5v0"> y</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2.5"</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"11"</span><span class="__shiki_29s5v0"> rx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 2.5v11"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.collapsed</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M11 6.5 9.5 8l1.5 1.5"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M9.5 6.5 11 8l-1.5 1.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CollapsibleSidebar</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">active</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">; </span><span class="__shiki_27bdsv">onSelect</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> void</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> panel</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Resizable.</span><span class="__shiki_27bdsv">usePanel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-full w-full flex-col bg-neutral-50 p-1.5 dark:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span></span>
<span class="line"><span class="__shiki_141hbl">          'mb-1.5 flex h-8 items-center'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">          panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'justify-start'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'justify-between pl-2'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"truncate text-xs font-semibold text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Workspace</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> panel.</span><span class="__shiki_27bdsv">expand</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> panel.</span><span class="__shiki_27bdsv">collapse</span><span class="__shiki_1zt9fc">())</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Expand sidebar'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Collapse sidebar'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          title</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Expand sidebar'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Collapse sidebar'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-8 shrink-0 items-center justify-center rounded text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SidebarToggleIcon</span><span class="__shiki_29s5v0"> collapsed</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">nav</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Sidebar"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-1 flex-col gap-0.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">            const</span><span class="__shiki_27bdsv"> isActive</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> props.active </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> item.id</span></span>
<span class="line"><span class="__shiki_1k5ro0">            return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">                type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">                onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> props.</span><span class="__shiki_27bdsv">onSelect</span><span class="__shiki_1zt9fc">(item.id)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                title</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> item.label </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-current</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">isActive</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span></span>
<span class="line"><span class="__shiki_141hbl">                  'flex h-8 w-full items-center gap-2 overflow-hidden rounded px-2 text-xs font-medium transition-colors'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">                  isActive</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">                    ?</span><span class="__shiki_141hbl"> 'bg-neutral-200 text-neutral-950 dark:bg-neutral-800 dark:text-white'</span></span>
<span class="line"><span class="__shiki_1k5ro0">                    :</span><span class="__shiki_141hbl"> 'text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-100'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">item.</span><span class="__shiki_27bdsv">icon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"truncate"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">nav</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ResizableCollapsibleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">active</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setActive</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'home'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> activeItem</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> NAV_ITEMS</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_27bdsv">find</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> item.id </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_27bdsv"> active</span><span class="__shiki_1zt9fc">()) </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> NAV_ITEMS</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-56 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ sidebar: </span><span class="__shiki_1xjoh3">32</span><span class="__shiki_1zt9fc">, main: </span><span class="__shiki_1xjoh3">68</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sidebar"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">24</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          max</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">45</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          collapsible</span></span>
<span class="line"><span class="__shiki_29s5v0">          collapsedSize</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"overflow-hidden"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">CollapsibleSidebar</span><span class="__shiki_29s5v0"> active</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">active</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onSelect</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setActive</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"main"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center justify-center gap-1 bg-white p-4 text-center dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-medium text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_27bdsv">activeItem</span><span class="__shiki_1zt9fc">().label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Drag handle or toggle to collapse to icons</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`nested-layout`,children:`Nested layout`}),`
`,n(a.p,{children:[`Nest a `,t(a.code,{children:`Resizable.Root`}),` inside any `,t(a.code,{children:`Resizable.Panel`}),` to compose multi-axis layouts. Pass `,t(a.code,{children:`intersection`}),` to `,t(a.code,{children:`Resizable.Handle`}),` so dragging the junction resizes both axes at once.`]}),`
`,n(a.p,{children:[`When an intersection is detected, `,t(a.code,{children:`Resizable.Handle`}),` renders hit-target elements with `,t(a.code,{children:`data-resizable-start-target`}),` and `,t(a.code,{children:`data-resizable-end-target`}),`, and sets `,t(a.code,{children:`data-cross`}),` on both crossing handles while the junction is hovered (useful for applying `,t(a.code,{children:`cursor-move`}),` or shared highlight styles).`]}),`
`,t(s,{preview:t(un,{}),title:`ResizableNested.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const HORIZONTAL_HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-ew-resize data-[cross]:cursor-move [&>[data-resizable-start-target]]:cursor-move [&>[data-resizable-end-target]]:cursor-move bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white"

const VERTICAL_HANDLE_CLASS =
  "h-1.5 shrink-0 cursor-ns-resize data-[cross]:cursor-move [&>[data-resizable-start-target]]:cursor-move [&>[data-resizable-end-target]]:cursor-move bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white"

export function ResizableNestedDemo() {
  return (
    <div class="h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">
      <Resizable.Root defaultValue={{ explorer: 32, workspace: 68 }} class="h-full w-full">
        <Resizable.Panel
          id="explorer"
          min={20}
          class="flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
        >
          Explorer
        </Resizable.Panel>
        <Resizable.Handle intersection class={HORIZONTAL_HANDLE_CLASS} />
        <Resizable.Panel id="workspace" min={35}>
          <Resizable.Root
            orientation="vertical"
            defaultValue={{ editor: 60, terminal: 40 }}
            class="h-full w-full"
          >
            <Resizable.Panel
              id="editor"
              min={25}
              class="flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"
            >
              Editor
            </Resizable.Panel>
            <Resizable.Handle intersection class={VERTICAL_HANDLE_CLASS} />
            <Resizable.Panel
              id="terminal"
              min={20}
              class="flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
            >
              Terminal
            </Resizable.Panel>
          </Resizable.Root>
        </Resizable.Panel>
      </Resizable.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> HORIZONTAL_HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-ew-resize data-[cross]:cursor-move [&#x26;>[data-resizable-start-target]]:cursor-move [&#x26;>[data-resizable-end-target]]:cursor-move bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> VERTICAL_HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "h-1.5 shrink-0 cursor-ns-resize data-[cross]:cursor-move [&#x26;>[data-resizable-start-target]]:cursor-move [&#x26;>[data-resizable-end-target]]:cursor-move bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ResizableNestedDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ explorer: </span><span class="__shiki_1xjoh3">32</span><span class="__shiki_1zt9fc">, workspace: </span><span class="__shiki_1xjoh3">68</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"explorer"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Explorer</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> intersection</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">HORIZONTAL_HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"workspace"</span><span class="__shiki_29s5v0"> min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">35</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">            orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span></span>
<span class="line"><span class="__shiki_29s5v0">            defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ editor: </span><span class="__shiki_1xjoh3">60</span><span class="__shiki_1zt9fc">, terminal: </span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">              id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"editor"</span></span>
<span class="line"><span class="__shiki_29s5v0">              min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Editor</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> intersection</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">VERTICAL_HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">              id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"terminal"</span></span>
<span class="line"><span class="__shiki_29s5v0">              min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Terminal</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(_n.Root,{}),`
`,t(a.h3,{id:`panel`,children:`Panel`}),`
`,t(_n.Panel,{}),`
`,t(a.h3,{id:`handle`,children:`Handle`}),`
`,t(_n.Handle,{}),`
`,t(a.h3,{id:`use-panel`,children:`usePanel`}),`
`,t(_n.usePanel,{})]})}function yn(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(vn,e)})):vn(e)}function bn(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var xn=e=>t(yn,Object.assign({frontmatter:Cn,headings:wn,routePath:`/components/resizable`,path:`components/resizable/index`},e)),Sn={info:{title:`Resizable`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,section:`Components`},metadata:{title:`Resizable — @subf/ui`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,links:[{rel:`alternate`,href:`/preview/feat-tree/components/resizable.md`}]}},Cn={title:`Resizable`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,section:`Components`,package:`@subf/ui/resizable`},wn=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Vertical orientation`,slug:`vertical-orientation`},{depth:3,text:`Three panels`,slug:`three-panels`},{depth:3,text:`Min and max constraints`,slug:`min-and-max-constraints`},{depth:3,text:`Controlled layout`,slug:`controlled-layout`},{depth:3,text:`Collapsible panel`,slug:`collapsible-panel`},{depth:3,text:`Nested layout`,slug:`nested-layout`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Panel`,slug:`panel`},{depth:3,text:`Handle`,slug:`handle`},{depth:3,text:`usePanel`,slug:`use-panel`}];export{xn as default,Cn as frontmatter,wn as headings,Sn as route};