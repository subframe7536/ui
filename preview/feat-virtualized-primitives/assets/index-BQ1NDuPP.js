import{a as e,o as t,s as n,t as r}from"./mdx-components-DqEE0gln.js";import{$ as i,D as a,L as o,M as s,Mt as c,N as l,O as u,Q as d,U as f,X as p,d as m,dt as h,ft as ee,g,h as _,j as v,lt as te,m as y,q as b,rt as x,u as S,ut as ne,w as C,z as w}from"./base-B64p495L.js";import{t as T}from"./createTypes-BZjX-te2.js";import{t as E}from"./create-context-provider-DpGELmUU.js";import{n as re}from"./direction-context-D5ktl5cs.js";import{t as D}from"./event-details-bAch4_7V.js";import{t as O}from"./reasons-9a1L_1WR.js";import{s as ie,t as ae}from"./render-BXvV9AM4.js";import{t as k}from"./events-BSruqs-s.js";import{t as A}from"./event-listener-DF01zb1S.js";var j=10**-6;function M(e,t=-1/0,n=1/0){return Math.min(Math.max(e,t),n)}function N(e){return typeof e==`number`&&Number.isFinite(e)}function P(e,t){return Math.abs(e-t)<=j}function F(e){return Number.parseFloat(e.toFixed(6))}function I(e){return N(e)?Math.max(0,e):0}function L(e,t){let n=e.length-1,r=F(1-t);e[n]=F((e[n]??0)+r)}function R(e){let t=e.length;if(t===0)return[];let n=[],r=0;for(let i=0;i<t;i+=1){let t=e[i],a=N(t)?Math.max(0,t):0;n[i]=a,r+=a}if(r<=j){let e=F(1/t),r=0;for(let i=0;i<t;i+=1)n[i]=e,r+=e;return L(n,r),n}let i=0;for(let e=0;e<t;e+=1){let t=F((n[e]??0)/r);n[e]=t,i+=t}return L(n,i),n}function z(e,t,n){return Math.min(n,Math.max(t,e))}function B(e){let t=0;for(let n of e)t+=n;return t}function V(e){let t=[],n=[];for(let r=0;r<e.panelCount;r+=1){let i=e.panelMinSizes?.[r],a=e.panelMaxSizes?.[r],o=N(i)?z(i,0,1):0,s=N(a)?z(a,0,1):1,c=Math.max(o,s);t[r]=o,n[r]=c}return{minSizes:t,maxSizes:n}}function H(e){let t=e.sizes.map((t,n)=>z(t,e.minSizes[n]??0,e.maxSizes[n]??1)),n=[0,1,2],r=F(1-B(t)),i=0;for(;Math.abs(r)>j&&i<30;){let a=r>0,o=!1;for(let i of n){let n=Math.abs(r);for(;n>j;){let r=[];for(let n=0;n<t.length;n+=1)(e.priorities[n]??0)===i&&(a?(e.maxSizes[n]??1)-(t[n]??0):(t[n]??0)-(e.minSizes[n]??0))>j&&r.push(n);if(r.length===0)break;let s=n/r.length,c=0;for(let n of r){let r=a?(e.maxSizes[n]??1)-(t[n]??0):(t[n]??0)-(e.minSizes[n]??0),i=Math.min(r,s);i<=j||(t[n]=F(a?(t[n]??0)+i:(t[n]??0)-i),c+=i)}if(c<=j)break;o=!0,n=F(n-c)}if(r=F(1-B(t)),Math.abs(r)<=j)break}if(!o)break;r=F(1-B(t)),i+=1}return t}function oe(e){let{panelCount:t,panelInitialSizes:n,controlledSizes:r}=e;if(t===0)return[];let{minSizes:i,maxSizes:a}=V({panelCount:t,panelMinSizes:e.panelMinSizes,panelMaxSizes:e.panelMaxSizes}),o=[];if(r&&r.length>0){let e=[],s=0,c=0;for(let i=0;i<t;i+=1){let t=r[i];if(t===void 0){let t=n[i];if(t!==void 0){e[i]=I(t),o[i]=1,s+=e[i]??0;continue}e[i]=0,o[i]=0,c+=1;continue}let a=I(t);e[i]=a,o[i]=2,s+=a}if(c>0){let n=1-s,r=n>j?n/c:0;for(let n=0;n<t;n+=1)o[n]===0&&(e[n]=r)}return H({sizes:R(e),minSizes:i,maxSizes:a,priorities:o})}let s=[],c=0,l=0;for(let e=0;e<t;e+=1){let t=n[e];if(t===void 0){s[e]=0,o[e]=0,l+=1;continue}let r=I(t);s[e]=r,o[e]=1,c+=r}if(l>0){let e=1-c,n=e>j?e/l:1/t;for(let e=0;e<t;e+=1)o[e]===0&&(s[e]=n)}return H({sizes:R(s),minSizes:i,maxSizes:a,priorities:o})}function se(e){return typeof e==`number`&&Number.isFinite(e)}var ce=1,U=2;function W(e,t){return e<t||P(e,t)}function G(e,t){return t.collapsible&&W(e,t.collapsedSize)}function le(e,t){let n=!1,r=e.map((e,r)=>{let i=t[r]??0;return!e.collapsible||e.min<=e.collapsedSize||!W(i,e.collapsedSize)?e:(n=!0,{...e,min:e.collapsedSize})});return n?r:e}function ue(e,t){let n=0;return e===1&&(n|=ce),e===1==t>=0&&(n|=U),n}function de(e){return(e&ce)!==0}function fe(e){return(e&U)!==0}function K(e){let t=F(e.desiredPercentage),{start:n,end:r}=e.range;if(r<n)return 0;let i=ue(e.side,t),a=de(i),o=fe(i),s=0;for(let i=a?r:n;a?i>=n:i<=r;i+=a?-1:1){let n=e.panels[i],r=e.sizes[i]??0;if(!n||n.resizable===!1)continue;let c=F(t-s);if(P(c,0))break;let l=o?n.max:n.min,u=a?c:-c,d=o?Math.min(l,r+u):Math.max(l,r+u);e.sizes[i]=d;let f=d-r;s+=a?f:-f}return F(s)}function q(e){if(e.actions.length===0)return 0;let t=e.desiredPercentage>=0?1/0:-1/0,n=[...e.initialSizes];for(let r of e.actions){let i=r.negate?-e.desiredPercentage:e.desiredPercentage,a=K({desiredPercentage:i,side:1,range:r.precedingRange,sizes:n,panels:e.panels}),o=K({desiredPercentage:i,side:2,range:r.followingRange,sizes:n,panels:e.panels});r.negate&&(a=-a,o=-o),t=e.desiredPercentage>=0?Math.min(t,Math.min(a,o)):Math.max(t,Math.max(a,o))}return Number.isFinite(t)?F(t):0}function pe(e){let t=[...e.initialSizes];for(let n of e.actions){let r=n.negate?-e.distributablePercentage:e.distributablePercentage;K({desiredPercentage:r,side:1,range:n.precedingRange,sizes:t,panels:e.panels}),K({desiredPercentage:r,side:2,range:n.followingRange,sizes:t,panels:e.panels})}return R(t)}function me(e){return pe({distributablePercentage:q(e),initialSizes:e.initialSizes,panels:e.panels,actions:e.actions})}function he(e){let t=le(e.panels,e.initialSizes),n=t.length;if(n<=1||e.handleIndex<0||e.handleIndex>=n-1)return R(e.initialSizes);if(!e.altKey&&n===2&&e.handleIndex===0)return ge({panelIndex:0,deltaPercentage:e.deltaPercentage,strategy:2,initialSizes:e.initialSizes,panels:t});if(e.altKey&&n>2){let r=e.handleIndex,i=e.deltaPercentage;r===0&&(r+=1,i=-i);let a=t[r];if(!a)return e.initialSizes;let o=e.initialSizes[r]??0,s=a.min-o,c=a.max-o;return me({desiredPercentage:M(i*2,s,c)/2,initialSizes:e.initialSizes,panels:t,actions:[{precedingRange:{start:0,end:r},followingRange:{start:r+1,end:n-1}},{precedingRange:{start:0,end:r-1},followingRange:{start:r,end:n-1},negate:!0}]})}return me({desiredPercentage:e.deltaPercentage,initialSizes:e.initialSizes,panels:t,actions:[{precedingRange:{start:0,end:e.handleIndex},followingRange:{start:e.handleIndex+1,end:n-1}}]})}function ge(e){let t=e.panels.length;if(!e.panels[e.panelIndex])return R(e.initialSizes);let n=e.strategy;e.panelIndex===0?n=2:e.panelIndex===t-1&&(n=1);let r={start:0,end:e.panelIndex-1},i={start:e.panelIndex+1,end:t-1};if(n===3)return me({desiredPercentage:e.deltaPercentage/2,initialSizes:e.initialSizes,panels:e.panels,actions:[{precedingRange:{start:0,end:e.panelIndex},followingRange:i},{precedingRange:r,followingRange:{start:e.panelIndex,end:t-1},negate:!0}]});let a=e.deltaPercentage,o=n===1?r:{start:0,end:e.panelIndex},s=n===2?i:{start:e.panelIndex,end:t-1};return n===1&&(a=-a),me({desiredPercentage:a,initialSizes:e.initialSizes,panels:e.panels,actions:[{precedingRange:o,followingRange:s}]})}function _e(e){let t=e.panels[e.panelIndex];if(!t)return R(e.initialSizes);let n=M(se(e.size)?e.size:0,t.min,t.max)-(e.initialSizes[e.panelIndex]??0);return ge({panelIndex:e.panelIndex,deltaPercentage:n,strategy:e.strategy,initialSizes:e.initialSizes,panels:e.panels})}function ve(e,t,n){return e.map((e,r)=>r===t?{...e,min:n}:e)}function ye(e){let t=e.panels[e.panelIndex];if(!t)return R(e.initialSizes);let n=e.initialSizes[e.panelIndex]??0;if(!t.collapsible||W(n,t.collapsedSize))return R(e.initialSizes);let r=ve(e.panels,e.panelIndex,t.collapsedSize);return ge({panelIndex:e.panelIndex,deltaPercentage:t.collapsedSize-n,strategy:e.strategy,initialSizes:e.initialSizes,panels:r})}function be(e){let t=e.panels[e.panelIndex];if(!t)return 0;let n=e.expandedSize??t.max;return M(Number.isFinite(n)?n:t.max,t.min,t.max)}function xe(e){let t=e.panels[e.panelIndex];if(!t)return R(e.initialSizes);let n=e.initialSizes[e.panelIndex]??0;if(!t.collapsible||!W(n,t.collapsedSize))return R(e.initialSizes);let r=be(e);return ge({panelIndex:e.panelIndex,deltaPercentage:r-n,strategy:e.strategy,initialSizes:e.initialSizes,panels:e.panels})}function Se(e,t){let n=e[t],r=e[t+1];return n?.collapsible===!0?t:r?.collapsible===!0?t+1:-1}function Ce(e){let t=e.panels[e.panelIndex];return t?.collapsible?W(e.initialSizes[e.panelIndex]??0,t.collapsedSize)?xe(e):ye(e):R(e.initialSizes)}function we(e){let t=Se(e.panels,e.handleIndex);return t<0?R(e.initialSizes):Ce({panelIndex:t,strategy:2,initialSizes:e.initialSizes,panels:e.panels,expandedSize:e.expandedSizes?.[t]})}var[Te,Ee]=E(`Resizable.Root`),De=10;function Oe(e,t){return e.length!==t.length||t.some((t,n)=>Math.abs(t-(e[n]??0))>j)}function ke(e){return e.collapsedSize()/100}function Ae(e){return i(e)}function je(e,t){if(t===`rtl`)return!0;let n=e?.closest?.(`[dir]`);return n?n.getAttribute(`dir`)?.toLowerCase()===`rtl`:!1}function Me(e,t){let n=ke(e),r=t?.[e.id()];return e.collapsible()&&r!==void 0&&r/100<=n+j?n:e.min()/100}function Ne(e,t){let n=e.length;if(n===0)return[];let r=[],i=0,a=0;for(let n of e){let e=t?.[n.id()];if(e===void 0)r.push(void 0),a+=1;else{let t=e/100;r.push(t),i+=t}}let o=1-i,s=a===0?0:o>j?o/a:1/n;return oe({panelCount:n,panelInitialSizes:r.map(e=>e===void 0?s:void 0),panelMinSizes:e.map(e=>Me(e,t)),panelMaxSizes:e.map(e=>Math.max(e.min(),e.max())/100),controlledSizes:r})}function Pe(e,t,n){let r=e;for(let e=0;e<4;e+=1){let e=new Map;if(n.forEach((n,i)=>{if(!n.collapsible||n.min<=n.collapsedSize+j)return;let a=(n.min+n.collapsedSize)/2,o=(t[i]??0)<=n.collapsedSize+j,s=r[i]??0;o?s<=a+j?e.set(i,n.collapsedSize):s<n.min-j&&e.set(i,n.min):s<a-j?e.set(i,n.collapsedSize):s<n.min-j&&e.set(i,n.min)}),e.size===0)return r;let i=n.map(e=>({...e,min:e.collapsible?e.collapsedSize:e.min})).map((t,n)=>{let r=e.get(n);return r!==void 0&&(t.min=r,t.max=r),t}),a=r;for(let[t,n]of e)a=_e({panelIndex:t,size:n,strategy:2,initialSizes:a,panels:i});if(!Oe(r,a))return a;r=a}return r}function J(e){let t=re(),n=()=>e.orientation??`horizontal`,r=()=>!!e.disabled,i=()=>e.step??De,[a,o]=x(!1),[s,l]=x(!1),[u,f]=x([]),[m,h]=x([]),g=m,[_,v]=x(c(()=>e.defaultValue?{...e.defaultValue}:void 0)),y=0,b=null,S,C,w=new Map,T=new Map;ee(()=>{o(!0)});let E=()=>{let e=g();return!a()||e.length<2?e:[...e].sort((e,t)=>{let n=e.kind===`panel`?e.panel.element():e.handle.element(),r=t.kind===`panel`?t.panel.element():t.handle.element();return n&&r&&n!==r?n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1:e.seq-t.seq})},ie=()=>k().flatMap(e=>e.kind===`panel`?[e.panel]:[]),k=Ae(E),A=Ae(ie),N=()=>e.value??_(),P=Ae(()=>{let e=A(),t=N();return t!==void 0&&t===S&&C&&C.length===e.length?C:Ne(e,t)});function I(e=!1){return A().map(t=>{let n=t.min()/100,r=ke(t);return{panelId:t.id(),min:e&&t.collapsible()?r:n,max:Math.max(n,t.max()/100),resizable:t.resizable(),collapsible:t.collapsible(),collapsedSize:r}})}function L(e){let t={};return A().forEach((n,r)=>{t[n.id()]=F((e[r]??0)*100)}),t}function R(t,n,r){if(!Oe(P(),t))return!1;let i=L(t),a=D(n,r);return e.onValueChange?.(i,a),!a.isCanceled&&(e.value===void 0&&(S=i,C=t,v(i)),!0)}function z(t,n,r){let i=D(n,r);e.onValueCommitted?.(L(t),i)}function B(e){f(t=>t.includes(e)?t:[...t,e])}function V(e){return A().indexOf(e)}function H(e){return A().findIndex(t=>t.id()===e)}function oe(){let e=0;for(let t of A()){let r=t.element();if(!r)continue;let i=r.getBoundingClientRect();e+=n()===`horizontal`?i.width:i.height}return e}function se(e,t,n,r){let i=A();if(i.length<=1||e<0||e>=i.length)return;if(!b||b.panelIndex!==e||b.altKey!==n){let t=P().slice(),r=I(),i=I(!0);b={panelIndex:e,altKey:n,started:b?.started??!1,commitBaseline:b?.started===!0?b.commitBaseline:t,deltaPx:0,panelSpacePx:Math.max(oe(),1),initialSizes:t,lastSizes:t,specs:r,floorSpecs:i,hasCollapsible:r.some(e=>e.collapsible)}}b.deltaPx+=t;let a=he({handleIndex:e,deltaPercentage:b.deltaPx/b.panelSpacePx,altKey:n,initialSizes:b.initialSizes,panels:b.floorSpecs}),o=b.hasCollapsible?Pe(a,b.lastSizes,b.specs):a;Oe(b.lastSizes,o)&&(b.lastSizes=o,R(o,O.pointer,r)&&(b.started||(b.started=!0,l(!0))))}function ce(e){let t=b;b=null,l(!1),t?.started&&Oe(t.commitBaseline,t.lastSizes)&&z(t.lastSizes,O.pointer,e)}function U(e,t,n,r){let i=I();if(i.length<=1||e<0||e>=i.length)return;let a=he({handleIndex:e,deltaPercentage:t,altKey:n,initialSizes:P(),panels:i});Oe(P(),a)&&(R(a,O.keyboard,r)&&z(a,O.keyboard,r),r.preventDefault())}function W(e,t){let n=I();if(n.length<=1||e<0||e>=n.length)return!1;let r=P(),i=we({handleIndex:e,initialSizes:r,panels:n,expandedSizes:n.map((e,t)=>w.get(e.panelId)??r[t]??0)});if(!R(i,O.keyboard,t))return!1;let a=n.findIndex((e,t)=>G(r[t]??0,e)!==G(i[t]??0,e)),o=a>=0?n[a]:void 0;return o&&B(o.panelId),z(i,O.keyboard,t),!0}function le(e,r){if(e<0)return;let a=n()===`horizontal`,o=a&&je(r.currentTarget instanceof Element?r.currentTarget:null,t()),s=a?o?`ArrowRight`:`ArrowLeft`:`ArrowUp`,c=a?o?`ArrowLeft`:`ArrowRight`:`ArrowDown`;r.key===`Enter`?W(e,r)&&r.preventDefault():r.key===s?U(e,r.shiftKey?-1:-(i()/100),r.altKey,r):r.key===c?U(e,r.shiftKey?1:i()/100,r.altKey,r):r.key===`Home`?U(e,-1,r.altKey,r):r.key===`End`&&U(e,1,r.altKey,r)}function ue(e){let t=H(e);if(t<0)return;let n=ye({panelIndex:t,strategy:2,initialSizes:P(),panels:I()});R(n,O.imperativeAction)&&(B(e),z(n,O.imperativeAction))}function de(e){let t=H(e);if(t<0)return;let n=I(),r=n[t];if(!r)return;let i=xe({panelIndex:t,strategy:2,initialSizes:P(),panels:n,expandedSize:w.get(e)??r.min});R(i,O.imperativeAction)&&(B(e),z(i,O.imperativeAction))}function fe(e,t){let n=H(e);if(n<0)return;let r=_e({panelIndex:n,size:t/100,strategy:2,initialSizes:P(),panels:I()});R(r,O.imperativeAction)&&z(r,O.imperativeAction)}d(()=>{let e=A();if(!e.some(e=>e.collapsible()))return[];let t=P();return e.map((e,n)=>({panel:e,id:e.id(),size:t[n]??0,collapsedSize:ke(e),collapsible:e.collapsible()}))},e=>{e.forEach(({panel:e,id:t,size:n,collapsedSize:r,collapsible:i})=>{let a=G(n,{collapsible:i,collapsedSize:r}),o=T.get(t);o!==void 0&&o!==a&&(a?e.onCollapse():e.onExpand()),!a&&n>r+j&&w.set(t,n),T.set(t,a)})});function K(e){e.seq=y,y+=1;let t=e,n=!1,r=!1;return d(()=>void 0,()=>{if(!r)return n=!0,h(e=>[...e,t]),()=>{n=!1,h(e=>e.filter(e=>e!==t)),t.kind===`panel`&&(T.delete(t.panel.id()),w.delete(t.panel.id()))}},{transparent:!0}),()=>{r=!0,n&&(n=!1,h(e=>e.filter(e=>e!==t)),t.kind===`panel`&&(T.delete(t.panel.id()),w.delete(t.panel.id())))}}function q(e){let t=N()?.[e.id()];if(t!==void 0)return e.collapsible()&&t<=e.collapsedSize()+j?e.collapsedSize():F(M(t,e.min(),e.max()))}function pe(e){if(!a())return q(e);let t=V(e);if(!(t<0))return F((P()[t]??0)*100)}function me(e){if(!a()){let t=q(e);return t!==void 0&&G(t/100,{collapsible:e.collapsible(),collapsedSize:ke(e)})}let t=V(e);return t<0?!1:G(P()[t]??0,{collapsible:e.collapsible(),collapsedSize:ke(e)})}let ge={orientation:n,disabled:r,settled:a,resizing:s,registerItem:K,orderedItems:k,orderedPanels:A,panelIndex:V,panelSize:pe,panelPreSettleBasis:q,panelCollapsed:me,panelTransitioning:e=>u().includes(e.id()),clearPanelTransition:e=>f(t=>t.filter(t=>t!==e)),dragHandle:se,endHandleDrag:ce,handleKeyDown:le,collapsePanel:ue,expandPanel:de,resizePanel:fe},ve={get orientation(){return n()},get disabled(){return r()},get resizing(){return s()}},be=ne(e,`value`,`defaultValue`,`onValueChange`,`onValueCommitted`,`orientation`,`step`,`disabled`,`children`);return p(Te,{value:ge,get children(){return p(ae,te({defaultTag:`div`,state:ve},be,{get baseStyle(){return{display:`flex`,"flex-direction":n()===`horizontal`?`row`:`column`}},"data-resizable-root":``,get"data-orientation"(){return n()},get"data-disabled"(){return r()?``:void 0},get"data-resizing"(){return s()?``:void 0},get children(){return e.children}}))}})}var[Fe,Ie]=E(`Resizable.Panel`);function Y(e){let t=Ee(),[n,r]=x(),i=ie(()=>e.id,`resizable-panel`),a=()=>M(e.min??0,0,100),o={id:i,element:n,min:a,max:()=>Math.max(a(),M(e.max??100,0,100)),resizable:()=>e.resizable!==!1,collapsible:()=>e.collapsible===!0,collapsedSize:()=>M(e.collapsedSize??0,0,a()),onCollapse:()=>c(()=>e.onCollapse)?.(),onExpand:()=>c(()=>e.onExpand)?.()},s={kind:`panel`,seq:0,panel:o};h(t.registerItem(s));let l=()=>t.panelSize(o),u=()=>t.panelCollapsed(o),f=()=>o.collapsible()&&!u(),m=()=>t.panelTransitioning(o),ee=()=>{if(!t.settled()){let e=t.panelPreSettleBasis(o);return e===void 0?{"flex-grow":1,"flex-shrink":1,"flex-basis":`0%`,"min-width":0,"min-height":0}:{"flex-grow":0,"flex-shrink":1,"flex-basis":`${e}%`,"min-width":0,"min-height":0}}return{"flex-grow":0,"flex-shrink":1,"flex-basis":`${F(l()??0)}%`,"min-width":0,"min-height":0}},g={collapse:()=>t.collapsePanel(i()),expand:()=>t.expandPanel(i()),resize:e=>t.resizePanel(i(),e),getSize:()=>l()??0,isCollapsed:u};d(()=>e.actionsRef,e=>{typeof e==`function`&&e(g)});let _={get id(){return i()},size:()=>l()??0,collapsed:u,collapse:g.collapse,expand:g.expand,resize:g.resize},v={get orientation(){return t.orientation()},get size(){return l()??0},get collapsed(){return u()},get expanded(){return f()},get resizing(){return t.resizing()},get transitioning(){return m()}},y=e=>{e.propertyName===`flex-basis`&&e.target===e.currentTarget&&t.clearPanelTransition(i())},b=e=>{e.target===e.currentTarget&&t.clearPanelTransition(i())},S=ne(e,`id`,`min`,`max`,`resizable`,`collapsible`,`collapsedSize`,`onCollapse`,`onExpand`,`actionsRef`,`ref`,`onTransitionEnd`,`onTransitionCancel`,`children`);return p(ae,te({defaultTag:`div`,state:v},S,{get id(){return i()},ref:[e.ref,r],get baseStyle(){return ee()},get"data-orientation"(){return t.orientation()},get"data-collapsed"(){return u()?``:void 0},get"data-expanded"(){return f()?``:void 0},get"data-resizing"(){return t.resizing()?``:void 0},get"data-transitioning"(){return m()?``:void 0},get onTransitionEnd(){return k(e.onTransitionEnd,y)},get onTransitionCancel(){return k(e.onTransitionCancel,b)},get children(){return p(Fe,{value:_,get children(){return e.children}})}}))}var Le=`resizable-root`,Re=`resizable-start-target`,ze=`resizable-end-target`,Be=`[data-${Le}]`,Ve=`[data-${Re}], [data-${ze}]`,He=4,X=12,Z=new Map,Q=new Map,Ue=!1,We=new Map;function Ge(e,t){return Math.abs(e-t)<=He}function Ke(e,t){return typeof e.pointerId!=`number`||typeof t.pointerId!=`number`||t.pointerId===e.pointerId}function qe(e,t){let n=We.get(e.id)??0,r=t?n+1:Math.max(0,n-1);r===0?We.delete(e.id):We.set(e.id,r),e.setCrossHovered(r>0)}function Je(e){if(e.selectionSnapshot)return;let t=e.ownerDocument.body;if(!t)return;let n=t.style;e.selectionSnapshot={userSelect:n.userSelect,webkitUserSelect:n.webkitUserSelect},n.userSelect=`none`,n.webkitUserSelect=`none`}function Ye(e){if(!e.selectionSnapshot)return;let t=e.ownerDocument.body;if(!t){e.selectionSnapshot=void 0;return}let n=t.style;n.userSelect=e.selectionSnapshot.userSelect,n.webkitUserSelect=e.selectionSnapshot.webkitUserSelect,e.selectionSnapshot=void 0}function Xe(e){if(e.hasPointerCapture&&e.captureElement&&typeof e.pointerId==`number`&&typeof e.captureElement.releasePointerCapture==`function`)try{(typeof e.captureElement.hasPointerCapture!=`function`||e.captureElement.hasPointerCapture(e.pointerId))&&e.captureElement.releasePointerCapture(e.pointerId)}catch{}}function Ze(e,t,n,r,i){if(t!==0||n!==0)for(let a of e.handles){let e=a.orientation===`horizontal`?t:n;e!==0&&a.handle.onDrag(e,r,i)}}function Qe(e){e.rafId!==null&&((0,e.ownerDocument.defaultView?.cancelAnimationFrame)?.(e.rafId),e.rafId=null);let t=e.pendingDeltaX,n=e.pendingDeltaY,r=e.pendingEvent;e.pendingDeltaX=0,e.pendingDeltaY=0,e.pendingEvent=null,r&&(t!==0||n!==0)&&Ze(e,t,n,e.pendingAltKey,r)}function $e(){Ue=!1,_t()}function et(){Ue||(Ue=!0,queueMicrotask($e))}function tt(e,t){let n=Q.get(e);if(n){Qe(n),Q.delete(e),n.cleanup(),Xe(n),Ye(n);for(let e of n.handles)e.handle.setDragging(!1),e.handle.onDragEnd(t)}}function nt(e,t){let n=Q.get(e);if(!n||!Ke(n,t))return;t.cancelable&&t.preventDefault();let r=t.clientX-n.lastX,i=t.clientY-n.lastY;if(r===0&&i===0)return;n.lastX=t.clientX,n.lastY=t.clientY;let a=e.defaultView?.requestAnimationFrame;typeof a==`function`?n.rafId===null?(Ze(n,r,i,t.altKey,t),n.rafId=a(()=>{n.rafId=null;let e=n.pendingDeltaX,t=n.pendingDeltaY,r=n.pendingEvent;n.pendingDeltaX=0,n.pendingDeltaY=0,n.pendingEvent=null,r&&(e!==0||t!==0)&&Ze(n,e,t,n.pendingAltKey,r)})):(n.pendingDeltaX+=r,n.pendingDeltaY+=i,n.pendingAltKey=t.altKey,n.pendingEvent=t):Ze(n,r,i,t.altKey,t)}function rt(e,t){let n=Q.get(e);n&&Ke(n,t)&&tt(e,t)}function it(e){e.cancelable&&e.preventDefault()}function at(e){let t=e.getRootElement();if(!t)return;let n=t.parentElement?.closest(Be);for(;n;)t=n,n=t.parentElement?.closest(Be);return t}function ot(e){if(e.rootElement&&e.rootElement.isConnected)return e.rootElement;let t=at(e.handle);return e.rootElement=t,t}function st(e){return e.getElement()?.ownerDocument}function ct(e){return new((e.defaultView?.MouseEvent)??MouseEvent)(`mouseup`)}function lt(e,t){let n=e.getElement();if(!n)return null;let r=n.getBoundingClientRect();return e.getOrientation()===`horizontal`?t.clientY-r.top<=X?`start`:r.bottom-t.clientY<=X?`end`:null:t.clientX-r.left<=X?`start`:r.right-t.clientX<=X?`end`:null}function ut(e,t){if(!e.getStartIntersectionEnabled()&&!e.getEndIntersectionEnabled())return null;let n=e.getOrientation();for(let r of Z.values()){if(r.startIntersection?.id!==e.id&&r.endIntersection?.id!==e.id)continue;let i=r.handle.getElement();if(!i)continue;let a=i.getBoundingClientRect();if(n===`horizontal`){if(t.clientY>=a.top-X&&t.clientY<=a.bottom+X)return r.handle}else if(t.clientX>=a.left-X&&t.clientX<=a.right+X)return r.handle}return null}function dt(e,t){let n=Z.get(e.id);return n?t===`start`?n.startIntersection:n.endIntersection:t===`start`?e.getStartIntersection():e.getEndIntersection()}function ft(e,t,n){let r=t===`handle`?lt(e,n):t;return(r===null?null:dt(e,r))||(t===`handle`?ut(e,n):null)}function pt(e,t,n){let r=st(e),i=ft(e,t,n);return!i||i.id===e.id||st(i)!==r||i.getOrientation()===e.getOrientation()?[e]:[e,i]}function mt(e,t,n,r){return!(e>r)&&!(t<n)}function ht(e,t,n){let r=Z.get(e.id);t===`start`?e.getStartIntersectionEnabled()&&(r&&(r.startIntersection=n),e.setStartIntersection(n)):e.getEndIntersectionEnabled()&&(r&&(r.endIntersection=n),e.setEndIntersection(n))}function gt(e){for(let t of e)for(let n of e)if(t.orientation!==n.orientation){if(t.orientation===`horizontal`){if(!mt(t.rect.left,t.rect.right,n.rect.left,n.rect.right))continue;Ge(t.rect.top,n.rect.bottom)&&ht(t.handle,`start`,n.handle),Ge(t.rect.bottom,n.rect.top)&&ht(t.handle,`end`,n.handle)}else mt(t.rect.top,t.rect.bottom,n.rect.top,n.rect.bottom)&&(Ge(t.rect.left,n.rect.right)&&ht(t.handle,`start`,n.handle),Ge(t.rect.right,n.rect.left)&&ht(t.handle,`end`,n.handle))}}function _t(){for(let e of Z.values())e.startIntersection=null,e.endIntersection=null,e.handle.setStartIntersection(null),e.handle.setEndIntersection(null);let e=new Map;for(let t of Z.values()){let n=t.handle.getElement();if(!n)continue;let r=ot(t);if(!r)continue;let i=e.get(n.ownerDocument)??new Map,a=i.get(r)??[];a.push({handle:t.handle,orientation:t.handle.getOrientation(),rect:n.getBoundingClientRect()}),i.set(r,a),e.set(n.ownerDocument,i)}for(let t of e.values())for(let e of t.values())gt(e)}function vt(e){return Z.set(e.id,{handle:e,rootElement:at(e),startIntersection:null,endIntersection:null}),et(),()=>{We.delete(e.id),Z.delete(e.id);for(let[t,n]of Q)n.handles.some(t=>t.handle.id===e.id)&&tt(t,ct(t));et()}}function yt(e,t,n){qe(e,n);let r=dt(e,t);r&&r.id!==e.id&&qe(r,n)}function bt(e,t,n,r){if(t.pointerType===`mouse`&&t.button!==0||t.pointerType===`touch`&&t.isPrimary===!1)return;t.cancelable&&t.preventDefault();let i=pt(e,n,t);if(i.some(e=>!e.getElement()))return;let a=st(e)??r?.ownerDocument;if(!a||i.some(e=>st(e)!==a))return;Q.get(a)&&tt(a,t);let o=typeof t.pointerId==`number`?t.pointerId:void 0,s=!1;if(r&&typeof o==`number`&&typeof r.setPointerCapture==`function`)try{r.setPointerCapture(o),s=!0}catch{s=!1}let c=i.map(e=>({handle:e,orientation:e.getOrientation()})),l=[];s&&r&&l.push(A(r,`lostpointercapture`,e=>rt(a,e)));let u=a.defaultView??a;l.push(A(u,`pointermove`,e=>nt(a,e)),A(u,`pointerup`,e=>rt(a,e)),A(u,`pointercancel`,e=>rt(a,e)),A(u,`contextmenu`,e=>tt(a,e)),A(a,`touchmove`,it,{passive:!1}));let d={ownerDocument:a,handles:c,pointerId:o,hasPointerCapture:s,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,rafId:null,pendingDeltaX:0,pendingDeltaY:0,pendingAltKey:!1,pendingEvent:null,captureElement:r,cleanup:()=>{for(let e of l)e()}};Q.set(a,d),Je(d);for(let e of c)e.handle.setDragging(!0)}var xt=w(`<div data-resizable-start-target>`),St=w(`<div data-resizable-end-target>`),Ct=`data-${Re}`,wt=`data-${ze}`,Tt={position:`relative`,"flex-shrink":0,"touch-action":`none`,"user-select":`none`,"-webkit-user-select":`none`};function Et(e,t){return e===`horizontal`?{position:`absolute`,"aspect-ratio":`1 / 1`,top:t===`start`?0:void 0,bottom:t===`end`?0:void 0,left:`50%`,width:`100%`,"min-width":`16px`,"min-height":`16px`,transform:t===`start`?`translate3d(-50%, -50%, 0)`:`translate3d(-50%, 50%, 0)`,"touch-action":`none`,"z-index":2}:{position:`absolute`,"aspect-ratio":`1 / 1`,top:`50%`,left:t===`start`?0:void 0,right:t===`end`?0:void 0,height:`100%`,"min-width":`16px`,"min-height":`16px`,transform:t===`start`?`translate3d(-50%, -50%, 0)`:`translate3d(50%, -50%, 0)`,"touch-action":`none`,"z-index":2}}function Dt(e,t){if(t===`rtl`)return!0;let n=e?.closest?.(`[dir]`);return n?n.getAttribute(`dir`)?.toLowerCase()===`rtl`:!1}function $(e){let t=Ee(),n=re(),[r,s]=x(),c={kind:`handle`,seq:0,handle:{element:r}};h(t.registerItem(c));let l=i(()=>{let e=t.orderedItems(),n=e.indexOf(c),r,i;if(n>=0){for(let t=n-1;t>=0;--t){let n=e[t];if(n?.kind===`panel`){r=n.panel;break}}for(let t=n+1;t<e.length;t+=1){let n=e[t];if(n?.kind===`panel`){i=n.panel;break}}}return{preceding:r,following:i,precedingIndex:r?t.panelIndex(r):-1}}),f=()=>l().preceding,m=()=>l().following,ee=()=>l().precedingIndex,g=i(()=>{if(t.disabled()||e.disabled===!0)return!0;let n=f(),r=m();return!n||!r?t.settled():!n.resizable()||!r.resizable()}),v=()=>(g(),!1),S=()=>(g(),null),[C,w]=x(v),[T,E]=x(v),[D,O]=x(v),[ie,A]=x(v),[j,M]=x(S),[N,P]=x(S),I=i(()=>C()||T()||D()||ie()),L=Symbol(`resizable-handle`),R=null,z=!1;d(()=>[r(),g()],([r,i])=>{if(!r||i)return;R={id:L,getElement:()=>r,getRootElement:()=>r.closest(`[data-resizable-root]`)??void 0,getOrientation:t.orientation,getStartIntersectionEnabled:()=>e.intersection===!0,getEndIntersectionEnabled:()=>e.intersection===!0,getStartIntersection:j,getEndIntersection:N,setStartIntersection:M,setEndIntersection:P,setDragging:e=>{e&&(z=t.orientation()===`horizontal`&&Dt(r,n())),O(e)},setCrossHovered:A,onDrag:(e,n,r)=>{t.dragHandle(ee(),z?-e:e,n,r)},onDragEnd:e=>{t.endHandleDrag(e)}};let a=vt(R);return()=>{a(),R=null}}),d(()=>[t.orientation(),e.intersection],()=>{et()});let B=i(()=>{let e=f();if(e?.collapsible())return e;let t=m();return t?.collapsible()?t:void 0}),V=()=>{let e=B();return e!==void 0&&t.panelCollapsed(e)},H=i(()=>{let e=f();return e?{controls:e.id(),valueNow:F(t.panelSize(e)??0),valueMin:F(e.collapsible()?e.collapsedSize():e.min()),valueMax:F(e.max())}:{controls:void 0,valueNow:void 0,valueMin:void 0,valueMax:void 0}}),oe=()=>{g()||(w(!0),et())},se=()=>{g()||w(!1)},ce=()=>{g()||E(!0)},U=()=>{g()||E(!1)},W=e=>{g()||D()||t.handleKeyDown(ee(),e)},G=e=>{if(g()||!R)return;let t=e.currentTarget,n=e.target?.closest(Ve),r=`handle`;n?.hasAttribute(Ct)?r=`start`:n?.hasAttribute(wt)&&(r=`end`),_t(),bt(R,e,r,t)};function le(e){!g()&&R&&(w(!0),yt(R,e,!0))}function ue(e){if(g())return;if(R){let t=e.currentTarget,n=t?.hasAttribute(Ct)?`start`:t?.hasAttribute(wt)?`end`:null;n!==null&&yt(R,n,!1)}let t=r(),n=e.relatedTarget;t?.contains(n)?w(!0):w(!1)}let de=()=>!g()&&j()!==null,fe=()=>!g()&&N()!==null,K={get orientation(){return t.orientation()},get disabled(){return g()},get active(){return I()},get dragging(){return D()},get crossHovered(){return ie()},get canCollapse(){return B()!==void 0},get collapsed(){return V()}},q=ne(e,`intersection`,`disabled`,`ref`,`onMouseEnter`,`onMouseLeave`,`onFocus`,`onBlur`,`onKeyDown`,`onPointerDown`,`children`);return p(ae,te({defaultTag:`div`,state:K},q,{baseStyle:Tt,role:`separator`,get"aria-orientation"(){return t.orientation()===`horizontal`?`vertical`:`horizontal`},get"aria-controls"(){return H().controls},get"aria-valuenow"(){return H().valueNow},get"aria-valuemin"(){return H().valueMin},get"aria-valuemax"(){return H().valueMax},get"aria-disabled"(){return g()?`true`:void 0},get tabindex(){return g()?-1:0},ref:[e.ref,s],get"data-orientation"(){return t.orientation()},get"data-disabled"(){return g()?``:void 0},get"data-active"(){return I()?``:void 0},get"data-dragging"(){return D()?``:void 0},get"data-cross"(){return ie()?``:void 0},get"data-collapsed"(){return V()?``:void 0},get onMouseEnter(){return k(e.onMouseEnter,oe)},get onMouseLeave(){return k(e.onMouseLeave,se)},get onFocus(){return k(e.onFocus,ce)},get onBlur(){return k(e.onBlur,U)},get onKeyDown(){return k(e.onKeyDown,W)},get onPointerDown(){return k(e.onPointerDown,G)},get children(){return[p(b,{get when(){return de()},get children(){var e=_(xt);return e.addEventListener(`mouseleave`,ue),e.addEventListener(`mouseenter`,()=>le(`start`)),y(()=>u(Et(t.orientation(),`start`)),(t,n)=>{o(e,t,n)}),e}}),a(()=>e.children),p(b,{get when(){return fe()},get children(){var e=_(St);return e.addEventListener(`mouseleave`,ue),e.addEventListener(`mouseenter`,()=>le(`end`)),y(()=>u(Et(t.orientation(),`end`)),(t,n)=>{o(e,t,n)}),e}})]}}))}function Ot(){return Ie()}var kt=w(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),At=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function jt(){var e=_(kt);return C(e,p(J,{defaultValue:{sidebar:35,content:65},class:`h-full w-full`,get children(){return[p(Y,{id:`sidebar`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Sidebar`}),p($,{class:At}),p(Y,{id:`content`,min:30,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Content`})]}})),e}var Mt=w(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><path d="M2.5 7.25 8 2.5l5.5 4.75"></path><path d="M4 6.5v6.5h8V6.5">`),Nt=w(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><rect x=2 y=3 width=12 height=10 rx=1.5></rect><path d="M2 9.5h3.25l1.25 1.75h3l1.25-1.75H14">`),Pt=w(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.8l1.4 1.5h4.8A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z">`),Ft=w(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><circle cx=8 cy=8 r=2.25></circle><path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.76 3.76l1.06 1.06M11.18 11.18l1.06 1.06M12.24 3.76l-1.06 1.06M4.82 11.18l-1.06 1.06">`),It=w(`<svg viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round class="size-4 shrink-0"aria-hidden=true><rect x=2 y=2.5 width=12 height=11 rx=1.5></rect><path d="M6 2.5v11"></path><!$><!/>`),Lt=w(`<svg><path d="M9.5 6.5 11 8l-1.5 1.5"></svg>`,2),Rt=w(`<svg><path d="M11 6.5 9.5 8l1.5 1.5"></svg>`,2),zt=w(`<div class="flex h-full w-full flex-col bg-neutral-50 p-1.5 dark:bg-neutral-900"><div><!$><!/><button type=button class="flex size-8 shrink-0 items-center justify-center rounded text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"></button></div><nav aria-label=Sidebar class="flex flex-1 flex-col gap-0.5">`),Bt=w(`<span class="truncate text-xs font-semibold text-neutral-900 dark:text-neutral-100">Workspace`),Vt=w(`<button type=button><!$><!/><!$><!/>`),Ht=w(`<span class=truncate>`),Ut=w(`<span class="text-sm font-medium text-neutral-900 dark:text-neutral-100">`),Wt=w(`<span class="text-xs text-neutral-500 dark:text-neutral-400">Drag handle or toggle to collapse to icons`),Gt=w(`<div class="h-56 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Kt=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`,qt=[{id:`home`,label:`Home`,icon:()=>_(Mt)},{id:`inbox`,label:`Inbox`,icon:()=>_(Nt)},{id:`projects`,label:`Projects`,icon:()=>_(Pt)},{id:`settings`,label:`Settings`,icon:()=>_(Ft)}];function Jt(e){var t=_(It),n=t.firstChild.nextSibling.nextSibling,[r,i]=g(n.nextSibling);return C(t,s((()=>{var t=a(()=>!!e.collapsed);return()=>t()?_(Lt):_(Rt)})()),r,i),t}function Yt(e){let t=Ot();var n=_(zt),r=n.firstChild,i=r.firstChild,[o,c]=g(i.nextSibling),d=o.nextSibling,m=r.nextSibling;return C(r,s((()=>{var e=a(()=>!t.collapsed());return()=>e()?_(Bt):void 0})()),o,c),d._$$click=()=>t.collapsed()?t.expand():t.collapse(),C(d,p(Jt,{get collapsed(){return t.collapsed()}})),C(m,p(f,{each:qt,children:n=>{let r=()=>e.active===n.id;var i=_(Vt),o=i.firstChild,[c,d]=g(o.nextSibling),f=c.nextSibling,[p,m]=g(f.nextSibling);return i._$$click=()=>e.onSelect(n.id),C(i,s(()=>n.icon()),c,d),C(i,s((()=>{var e=a(()=>!t.collapsed());return()=>e()?(()=>{var e=_(Ht);return C(e,s(()=>n.label)),e})():void 0})()),p,m),y(()=>({e:n.label,t:t.collapsed()?n.label:void 0,a:r()?`page`:void 0,o:u([`flex h-8 w-full items-center gap-2 overflow-hidden rounded px-2 text-xs font-medium transition-colors`,r()?`bg-neutral-200 text-neutral-950 dark:bg-neutral-800 dark:text-white`:`text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-100`])}),({e,t,a:n,o:r},a)=>{e!==a?.e&&l(i,`title`,e),t!==a?.t&&l(i,`aria-label`,t),n!==a?.a&&l(i,`aria-current`,n),S(i,r,a?.o)}),v(),i}})),y(()=>({e:u([`mb-1.5 flex h-8 items-center`,t.collapsed()?`justify-start`:`justify-between pl-2`]),t:t.collapsed()?`Expand sidebar`:`Collapse sidebar`,a:t.collapsed()?`Expand sidebar`:`Collapse sidebar`}),({e,t,a:n},i)=>{S(r,e,i?.e),t!==i?.t&&l(d,`aria-label`,t),n!==i?.a&&l(d,`title`,n)}),v(),n}function Xt(){let[e,t]=x(`home`),n=()=>qt.find(t=>t.id===e())??qt[0];var r=_(Gt);return C(r,p(J,{defaultValue:{sidebar:32,main:68},class:`h-full w-full`,get children(){return[p(Y,{id:`sidebar`,min:24,max:45,collapsible:!0,collapsedSize:9,class:`overflow-hidden`,get children(){return p(Yt,{get active(){return e()},onSelect:t})}}),p($,{class:Kt}),p(Y,{id:`main`,min:40,class:`flex flex-col items-center justify-center gap-1 bg-white p-4 text-center dark:bg-neutral-950`,get children(){return[(()=>{var e=_(Ut);return C(e,s(()=>n().label)),e})(),_(Wt)]}})]}})),r}m([`click`]);var Zt=w(`<div class="flex w-full max-w-lg flex-col gap-3"><div class="flex flex-wrap items-center gap-2"><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">30 / 70</button><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">50 / 50</button><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">70 / 30</button><span class="ml-auto text-xs text-neutral-500 dark:text-neutral-400"><!$><!/>% / <!$><!/>%</span></div><div class="h-48 w-full overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Qt=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function $t(){let[e,t]=x({editor:40,preview:60});var n=_(Zt),r=n.firstChild,i=r.firstChild,a=i.nextSibling,o=a.nextSibling,c=o.nextSibling,l=c.firstChild,[u,d]=g(l.nextSibling),f=u.nextSibling.nextSibling,[m,h]=g(f.nextSibling),ee=r.nextSibling;return i._$$click=()=>t({editor:30,preview:70}),a._$$click=()=>t({editor:50,preview:50}),o._$$click=()=>t({editor:70,preview:30}),C(c,s(()=>Math.round(e().editor??0)),u,d),C(c,s(()=>Math.round(e().preview??0)),m,h),C(ee,p(J,{get value(){return e()},onValueChange:t,class:`h-full w-full`,get children(){return[p(Y,{id:`editor`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Editor`}),p($,{class:Qt}),p(Y,{id:`preview`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Preview`})]}})),v(),n}m([`click`]);var en=w(`<div class="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center"><span class="text-sm font-medium text-neutral-900 dark:text-neutral-100"><!$><!/> (<!$><!/>%)</span><!$><!/>`),tn=w(`<span class="text-xs text-neutral-500 dark:text-neutral-400">`),nn=w(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),rn=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function an(e){let t=Ot();var n=_(en),r=n.firstChild,i=r.firstChild,[o,c]=g(i.nextSibling),l=o.nextSibling.nextSibling,[u,d]=g(l.nextSibling),f=r.nextSibling,[p,m]=g(f.nextSibling);return C(r,s(()=>e.label),o,c),C(r,s(()=>Math.round(t.size())),u,d),C(n,s((()=>{var t=a(()=>!!e.hint);return()=>t()?(()=>{var t=_(tn);return C(t,s(()=>e.hint)),t})():void 0})()),p,m),n}function on(){var e=_(nn);return C(e,p(J,{defaultValue:{constrained:35,flexible:65},class:`h-full w-full`,get children(){return[p(Y,{id:`constrained`,min:20,max:50,class:`bg-neutral-50 dark:bg-neutral-900`,get children(){return p(an,{label:`Panel A`,hint:`min 20% / max 50%`})}}),p($,{class:rn}),p(Y,{id:`flexible`,min:30,class:`bg-white dark:bg-neutral-950`,get children(){return p(an,{label:`Panel B`,hint:`min 30%`})}})]}})),e}var sn=w(`<div class="h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),cn=`w-1.5 shrink-0 cursor-ew-resize data-[cross]:cursor-move [&>[data-resizable-start-target]]:cursor-move [&>[data-resizable-end-target]]:cursor-move bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white`,ln=`h-1.5 shrink-0 cursor-ns-resize data-[cross]:cursor-move [&>[data-resizable-start-target]]:cursor-move [&>[data-resizable-end-target]]:cursor-move bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white`;function un(){var e=_(sn);return C(e,p(J,{defaultValue:{explorer:32,workspace:68},class:`h-full w-full`,get children(){return[p(Y,{id:`explorer`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Explorer`}),p($,{intersection:!0,class:cn}),p(Y,{id:`workspace`,min:35,get children(){return p(J,{orientation:`vertical`,defaultValue:{editor:60,terminal:40},class:`h-full w-full`,get children(){return[p(Y,{id:`editor`,min:25,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Editor`}),p($,{intersection:!0,class:ln}),p(Y,{id:`terminal`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Terminal`})]}})}})]}})),e}var dn=w(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),fn=`w-1.5 shrink-0 cursor-ew-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function pn(){var e=_(dn);return C(e,p(J,{defaultValue:{left:25,center:50,right:25},class:`h-full w-full`,get children(){return[p(Y,{id:`left`,min:15,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Left`}),p($,{class:fn}),p(Y,{id:`center`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Center`}),p($,{class:fn}),p(Y,{id:`right`,min:15,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Right`})]}})),e}var mn=w(`<div class="h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),hn=`h-1.5 shrink-0 cursor-ns-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function gn(){var e=_(mn);return C(e,p(J,{orientation:`vertical`,defaultValue:{top:40,bottom:60},class:`h-full w-full`,get children(){return[p(Y,{id:`top`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Top`}),p($,{class:hn}),p(Y,{id:`bottom`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Bottom`})]}})),e}var _n=T("# Resizable\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the resizable split layout.\nRenders a `<div>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| value | `ResizableLayout` | - | Controlled layout keyed by panel id (percent 0-100). When provided, the component is controlled: user resizing calls `onValueChange` and panels follow whatever `value` is passed back. |\n| defaultValue | `ResizableLayout` | - | Initial layout keyed by panel id (percent 0-100) for uncontrolled usage. Panels without an entry share the remaining space. |\n| onValueChange | `((layout: ResizableLayout, eventDetails: ResizableRootChangeEventDetails) => void)` | - | Event handler called on every layout change, including each step while a drag is in progress. Call `eventDetails.cancel()` to prevent uncontrolled state updates. |\n| onValueCommitted | `((layout: ResizableLayout, eventDetails: ResizableRootChangeEventDetails) => void)` | - | Event handler called once per completed interaction with the final layout record: at drag end (only when the layout changed), on keyboard steps, on collapse toggles, and on imperative panel calls. |\n| orientation | `Orientation` | `'horizontal'` | The layout axis of the resizable group. |\n| step | `number` | `10` | Percent of the group a handle moves per `Arrow` key press. `Shift` + `Arrow`, `Home`, and `End` move the handle as far as panel constraints allow. |\n| disabled | `boolean` | `false` | Whether pointer and keyboard resizing are disabled for every handle in the group. Panel sizes can still change through `value` or imperative panel methods. |\n| class | `ClassValue \\| ((state: ResizableRoot.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: ResizableRoot.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, ResizableRoot.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the layout axis of the resizable group (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the resizable group is disabled. |\n| data-resizing | - | Present while a handle drag is actively resizing panels in the group. |\n\n### Panel\n\nA resizable content pane inside `Resizable.Root`.\nRenders a `<div>` element.\n\n**Panel Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | Panel id. Used as the key in layout records and as the DOM id. Generated automatically when omitted. |\n| min | `number` | `0` | Minimum size as a percentage of the group (0-100). |\n| max | `number` | `100` | Maximum size as a percentage of the group (0-100). Never smaller than `min`. |\n| resizable | `boolean` | `true` | Whether the panel can be resized by handle interactions. When `false`, adjacent handles are disabled. |\n| collapsible | `boolean` | `false` | Whether the panel can collapse to `collapsedSize`. |\n| collapsedSize | `number` | `0` | Size in percent applied when the panel is collapsed. Clamped between `0` and `min`. |\n| onCollapse | `(() => void)` | - | Callback fired when the panel transitions to collapsed. Not called for the initial layout. |\n| onExpand | `(() => void)` | - | Callback fired when the panel transitions out of collapsed. Not called for the initial layout. |\n| actionsRef | `((actions: ResizablePanelActions) => void)` | - | A ref callback receiving imperative panel actions. |\n| class | `ClassValue \\| ((state: ResizablePanel.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: ResizablePanel.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, ResizablePanel.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Panel Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the layout axis of the owning resizable group (`'horizontal'` or `'vertical'`). |\n| data-collapsed | - | Present when a collapsible panel is currently collapsed to its `collapsedSize`. |\n| data-expanded | - | Present when a collapsible panel is currently expanded. |\n| data-resizing | - | Present while a handle drag is actively resizing panels in the group. |\n| data-transitioning | - | Present while the panel is transitioning after a collapse or expand toggle. |\n\n### Handle\n\nDraggable and keyboard-accessible divider between two `Resizable.Panel` siblings.\nRenders a `<div>` element with `role=\"separator\"`.\n\n**Handle Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| intersection | `boolean` | `false` | Extends the hit target to crossing handles of nested resizable groups so the junction drags on both axes at once. |\n| disabled | `boolean` | `false` | Whether this handle ignores user interaction. |\n| class | `ClassValue \\| ((state: ResizableHandle.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: ResizableHandle.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, ResizableHandle.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Handle Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the layout axis of the owning resizable group (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the handle is disabled. |\n| data-active | - | Present when the handle is hovered, focused, cross-hovered, or being dragged. |\n| data-dragging | - | Present while a pointer drag on this handle is in progress. |\n| data-cross | - | Present when hovering a nested intersection junction involving this handle. |\n| data-collapsed | - | Present when the collapsible neighbor toggled by this handle is currently collapsed. |\n\n### usePanel\n\nReturns the imperative panel API for the nearest enclosing `Resizable.Panel`.\nThrows when called outside a `Resizable.Panel`.\n",[`Root`,`Panel`,`Handle`,`usePanel`]);function vn(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||bn(`Demo`,!0),o||bn(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(jt,{}),title:`Resizable.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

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
`,t(_n.usePanel,{})]})}function yn(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(vn,e)})):vn(e)}function bn(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var xn=e=>t(yn,Object.assign({frontmatter:Cn,headings:wn,routePath:`/components/resizable`,path:`components/resizable/index`},e)),Sn={info:{title:`Resizable`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,section:`Components`},metadata:{title:`Resizable — @subf/ui`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,meta:[{property:`og:title`,content:`Resizable — @subf/ui`},{property:`og:description`,content:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`},{property:`og:url`,content:`https://ui.subf.dev/components/resizable`},{name:`twitter:title`,content:`Resizable — @subf/ui`},{name:`twitter:description`,content:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/resizable`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/resizable`},{rel:`alternate`,href:`/preview/feat-virtualized-primitives/components/resizable.md`}]}},Cn={title:`Resizable`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,section:`Components`,package:`@subf/ui/resizable`},wn=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Vertical orientation`,slug:`vertical-orientation`},{depth:3,text:`Three panels`,slug:`three-panels`},{depth:3,text:`Min and max constraints`,slug:`min-and-max-constraints`},{depth:3,text:`Controlled layout`,slug:`controlled-layout`},{depth:3,text:`Collapsible panel`,slug:`collapsible-panel`},{depth:3,text:`Nested layout`,slug:`nested-layout`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Panel`,slug:`panel`},{depth:3,text:`Handle`,slug:`handle`},{depth:3,text:`usePanel`,slug:`use-panel`}];export{xn as default,Cn as frontmatter,wn as headings,Sn as route};