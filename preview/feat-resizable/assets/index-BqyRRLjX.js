import{a as e,o as t,s as n,t as r}from"./mdx-components-BDF_-myU.js";import{D as i,J as a,K as o,L as s,M as c,O as l,X as u,Z as d,ct as f,d as p,et as m,g as h,h as g,j as _,kt as v,lt as y,m as b,ot as ee,st as te,w as x,z as S}from"./base-PrvXYE15.js";import{t as C}from"./createTypes-CyMmwwew.js";import{t as w}from"./create-context-provider-C8f8PZ46.js";import{n as ne}from"./direction-context-XAM2gi9D.js";import{t as T}from"./event-details-bAch4_7V.js";import{t as E}from"./reasons-9a1L_1WR.js";import{o as re,t as ie}from"./render-wB1XxW_C.js";import{t as D}from"./events-CZ_-HvA4.js";import{t as O}from"./event-listener-DF01zb1S.js";var k=10**-6;function A(e,t=-1/0,n=1/0){return Math.min(Math.max(e,t),n)}function j(e){return typeof e==`number`&&Number.isFinite(e)}function M(e,t){return Math.abs(e-t)<=k}function N(e){return Number.parseFloat(e.toFixed(6))}function P(e){return j(e)?Math.max(0,e):0}function F(e,t){let n=e.length-1,r=N(1-t);e[n]=N((e[n]??0)+r)}function I(e){let t=e.length;if(t===0)return[];let n=[],r=0;for(let i=0;i<t;i+=1){let t=e[i],a=j(t)?Math.max(0,t):0;n[i]=a,r+=a}if(r<=k){let e=N(1/t),r=0;for(let i=0;i<t;i+=1)n[i]=e,r+=e;return F(n,r),n}let i=0;for(let e=0;e<t;e+=1){let t=N((n[e]??0)/r);n[e]=t,i+=t}return F(n,i),n}function L(e,t,n){return Math.min(n,Math.max(t,e))}function R(e){let t=0;for(let n of e)t+=n;return t}function z(e){let t=[],n=[];for(let r=0;r<e.panelCount;r+=1){let i=e.panelMinSizes?.[r],a=e.panelMaxSizes?.[r],o=j(i)?L(i,0,1):0,s=j(a)?L(a,0,1):1,c=Math.max(o,s);t[r]=o,n[r]=c}return{minSizes:t,maxSizes:n}}function B(e){let t=e.sizes.map((t,n)=>L(t,e.minSizes[n]??0,e.maxSizes[n]??1)),n=[0,1,2],r=N(1-R(t)),i=0;for(;Math.abs(r)>k&&i<30;){let a=r>0,o=!1;for(let i of n){let n=Math.abs(r);for(;n>k;){let r=[];for(let n=0;n<t.length;n+=1)(e.priorities[n]??0)===i&&(a?(e.maxSizes[n]??1)-(t[n]??0):(t[n]??0)-(e.minSizes[n]??0))>k&&r.push(n);if(r.length===0)break;let s=n/r.length,c=0;for(let n of r){let r=a?(e.maxSizes[n]??1)-(t[n]??0):(t[n]??0)-(e.minSizes[n]??0),i=Math.min(r,s);i<=k||(t[n]=N(a?(t[n]??0)+i:(t[n]??0)-i),c+=i)}if(c<=k)break;o=!0,n=N(n-c)}if(r=N(1-R(t)),Math.abs(r)<=k)break}if(!o)break;r=N(1-R(t)),i+=1}return t}function V(e){let{panelCount:t,panelInitialSizes:n,controlledSizes:r}=e;if(t===0)return[];let{minSizes:i,maxSizes:a}=z({panelCount:t,panelMinSizes:e.panelMinSizes,panelMaxSizes:e.panelMaxSizes}),o=[];if(r&&r.length>0){let e=[],s=0,c=0;for(let i=0;i<t;i+=1){let t=r[i];if(t===void 0){let t=n[i];if(t!==void 0){e[i]=P(t),o[i]=1,s+=e[i]??0;continue}e[i]=0,o[i]=0,c+=1;continue}let a=P(t);e[i]=a,o[i]=2,s+=a}if(c>0){let n=1-s,r=n>k?n/c:0;for(let n=0;n<t;n+=1)o[n]===0&&(e[n]=r)}return B({sizes:I(e),minSizes:i,maxSizes:a,priorities:o})}let s=[],c=0,l=0;for(let e=0;e<t;e+=1){let t=n[e];if(t===void 0){s[e]=0,o[e]=0,l+=1;continue}let r=P(t);s[e]=r,o[e]=1,c+=r}if(l>0){let e=1-c,n=e>k?e/l:1/t;for(let e=0;e<t;e+=1)o[e]===0&&(s[e]=n)}return B({sizes:I(s),minSizes:i,maxSizes:a,priorities:o})}function H(e){return typeof e==`number`&&Number.isFinite(e)}var ae=1,oe=2;function U(e,t){return e<t||M(e,t)}function W(e,t){return t.collapsible&&U(e,t.collapsedSize)}function se(e,t){let n=!1,r=e.map((e,r)=>{let i=t[r]??0;return!e.collapsible||e.min<=e.collapsedSize||!U(i,e.collapsedSize)?e:(n=!0,{...e,min:e.collapsedSize})});return n?r:e}function ce(e,t){let n=0;return e===1&&(n|=ae),e===1==t>=0&&(n|=oe),n}function le(e){return(e&ae)!==0}function ue(e){return(e&oe)!==0}function G(e){let t=N(e.desiredPercentage),{start:n,end:r}=e.range;if(r<n)return 0;let i=ce(e.side,t),a=le(i),o=ue(i),s=0;for(let i=a?r:n;a?i>=n:i<=r;i+=a?-1:1){let n=e.panels[i],r=e.sizes[i]??0;if(!n||n.resizable===!1)continue;let c=N(t-s);if(M(c,0))break;let l=o?n.max:n.min,u=a?c:-c,d=o?Math.min(l,r+u):Math.max(l,r+u);e.sizes[i]=d;let f=d-r;s+=a?f:-f}return N(s)}function de(e){if(e.actions.length===0)return 0;let t=e.desiredPercentage>=0?1/0:-1/0,n=[...e.initialSizes];for(let r of e.actions){let i=r.negate?-e.desiredPercentage:e.desiredPercentage,a=G({desiredPercentage:i,side:1,range:r.precedingRange,sizes:n,panels:e.panels}),o=G({desiredPercentage:i,side:2,range:r.followingRange,sizes:n,panels:e.panels});r.negate&&(a=-a,o=-o),t=e.desiredPercentage>=0?Math.min(t,Math.min(a,o)):Math.max(t,Math.max(a,o))}return Number.isFinite(t)?N(t):0}function K(e){let t=[...e.initialSizes];for(let n of e.actions){let r=n.negate?-e.distributablePercentage:e.distributablePercentage;G({desiredPercentage:r,side:1,range:n.precedingRange,sizes:t,panels:e.panels}),G({desiredPercentage:r,side:2,range:n.followingRange,sizes:t,panels:e.panels})}return I(t)}function q(e){return K({distributablePercentage:de(e),initialSizes:e.initialSizes,panels:e.panels,actions:e.actions})}function fe(e){let t=se(e.panels,e.initialSizes),n=t.length;if(n<=1||e.handleIndex<0||e.handleIndex>=n-1)return I(e.initialSizes);if(!e.altKey&&n===2&&e.handleIndex===0)return J({panelIndex:0,deltaPercentage:e.deltaPercentage,strategy:2,initialSizes:e.initialSizes,panels:t});if(e.altKey&&n>2){let r=e.handleIndex,i=e.deltaPercentage;r===0&&(r+=1,i=-i);let a=t[r];if(!a)return e.initialSizes;let o=e.initialSizes[r]??0,s=a.min-o,c=a.max-o;return q({desiredPercentage:A(i*2,s,c)/2,initialSizes:e.initialSizes,panels:t,actions:[{precedingRange:{start:0,end:r},followingRange:{start:r+1,end:n-1}},{precedingRange:{start:0,end:r-1},followingRange:{start:r,end:n-1},negate:!0}]})}return q({desiredPercentage:e.deltaPercentage,initialSizes:e.initialSizes,panels:t,actions:[{precedingRange:{start:0,end:e.handleIndex},followingRange:{start:e.handleIndex+1,end:n-1}}]})}function J(e){let t=e.panels.length;if(!e.panels[e.panelIndex])return I(e.initialSizes);let n=e.strategy;e.panelIndex===0?n=2:e.panelIndex===t-1&&(n=1);let r={start:0,end:e.panelIndex-1},i={start:e.panelIndex+1,end:t-1};if(n===3)return q({desiredPercentage:e.deltaPercentage/2,initialSizes:e.initialSizes,panels:e.panels,actions:[{precedingRange:{start:0,end:e.panelIndex},followingRange:i},{precedingRange:r,followingRange:{start:e.panelIndex,end:t-1},negate:!0}]});let a=e.deltaPercentage,o=n===1?r:{start:0,end:e.panelIndex},s=n===2?i:{start:e.panelIndex,end:t-1};return n===1&&(a=-a),q({desiredPercentage:a,initialSizes:e.initialSizes,panels:e.panels,actions:[{precedingRange:o,followingRange:s}]})}function pe(e){let t=e.panels[e.panelIndex];if(!t)return I(e.initialSizes);let n=A(H(e.size)?e.size:0,t.min,t.max)-(e.initialSizes[e.panelIndex]??0);return J({panelIndex:e.panelIndex,deltaPercentage:n,strategy:e.strategy,initialSizes:e.initialSizes,panels:e.panels})}function me(e,t,n){return e.map((e,r)=>r===t?{...e,min:n}:e)}function he(e){let t=e.panels[e.panelIndex];if(!t)return I(e.initialSizes);let n=e.initialSizes[e.panelIndex]??0;if(!t.collapsible||U(n,t.collapsedSize))return I(e.initialSizes);let r=me(e.panels,e.panelIndex,t.collapsedSize);return J({panelIndex:e.panelIndex,deltaPercentage:t.collapsedSize-n,strategy:e.strategy,initialSizes:e.initialSizes,panels:r})}function ge(e){let t=e.panels[e.panelIndex];if(!t)return 0;let n=e.expandedSize??t.max;return A(Number.isFinite(n)?n:t.max,t.min,t.max)}function _e(e){let t=e.panels[e.panelIndex];if(!t)return I(e.initialSizes);let n=e.initialSizes[e.panelIndex]??0;if(!t.collapsible||!U(n,t.collapsedSize))return I(e.initialSizes);let r=ge(e);return J({panelIndex:e.panelIndex,deltaPercentage:r-n,strategy:e.strategy,initialSizes:e.initialSizes,panels:e.panels})}function ve(e,t){let n=e[t],r=e[t+1];return n?.collapsible===!0?t:r?.collapsible===!0?t+1:-1}function ye(e){let t=e.panels[e.panelIndex];return t?.collapsible?U(e.initialSizes[e.panelIndex]??0,t.collapsedSize)?_e(e):he(e):I(e.initialSizes)}function be(e){let t=ve(e.panels,e.handleIndex);return t<0?I(e.initialSizes):ye({panelIndex:t,strategy:2,initialSizes:e.initialSizes,panels:e.panels,expandedSize:e.expandedSizes?.[t]})}var[xe,Se]=w(`Resizable.Root`),Ce=10;function we(e,t){return e.length!==t.length||t.some((t,n)=>Math.abs(t-(e[n]??0))>k)}function Te(e){return e.collapsedSize()/100}function Ee(e){return d(e)}function De(e,t){if(t===`rtl`)return!0;let n=e?.closest?.(`[dir]`);return n?n.getAttribute(`dir`)?.toLowerCase()===`rtl`:!1}function Oe(e,t){let n=Te(e),r=t?.[e.id()];return e.collapsible()&&r!==void 0&&r/100<=n+k?n:e.min()/100}function ke(e,t){let n=e.length;if(n===0)return[];let r=[],i=0,a=0;for(let n of e){let e=t?.[n.id()];if(e===void 0)r.push(void 0),a+=1;else{let t=e/100;r.push(t),i+=t}}let o=1-i,s=a===0?0:o>k?o/a:1/n;return V({panelCount:n,panelInitialSizes:r.map(e=>e===void 0?s:void 0),panelMinSizes:e.map(e=>Oe(e,t)),panelMaxSizes:e.map(e=>Math.max(e.min(),e.max())/100),controlledSizes:r})}function Ae(e,t,n){let r=e;for(let e=0;e<4;e+=1){let e=new Map;if(n.forEach((n,i)=>{if(!n.collapsible||n.min<=n.collapsedSize+k)return;let a=(n.min+n.collapsedSize)/2,o=(t[i]??0)<=n.collapsedSize+k,s=r[i]??0;o?s<=a+k?e.set(i,n.collapsedSize):s<n.min-k&&e.set(i,n.min):s<a-k?e.set(i,n.collapsedSize):s<n.min-k&&e.set(i,n.min)}),e.size===0)return r;let i=n.map(e=>({...e,min:e.collapsible?e.collapsedSize:e.min})).map((t,n)=>{let r=e.get(n);return r!==void 0&&(t.min=r,t.max=r),t}),a=r;for(let[t,n]of e)a=pe({panelIndex:t,size:n,strategy:2,initialSizes:a,panels:i});if(!we(r,a))return a;r=a}return r}function Y(e){let t=ne(),n=()=>e.orientation??`horizontal`,r=()=>!!e.disabled,i=()=>e.step??Ce,[o,s]=m(!1),[c,l]=m(!1),[d,f]=m([]),[p,h]=m([]),g=p,[_,b]=m(v(()=>e.defaultValue?{...e.defaultValue}:void 0)),x=0,S=null,C=new Map,w=new Map;y(()=>{s(!0)});let re=()=>{let e=g();return!o()||e.length<2?e:[...e].sort((e,t)=>{let n=e.kind===`panel`?e.panel.element():e.handle.element(),r=t.kind===`panel`?t.panel.element():t.handle.element();return n&&r&&n!==r?n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1:e.seq-t.seq})},D=()=>O().flatMap(e=>e.kind===`panel`?[e.panel]:[]),O=Ee(re),j=Ee(D),M=()=>e.value??_(),P=Ee(()=>ke(j(),M()));function F(e=!1){return j().map(t=>{let n=t.min()/100,r=Te(t);return{panelId:t.id(),min:e&&t.collapsible()?r:n,max:Math.max(n,t.max()/100),resizable:t.resizable(),collapsible:t.collapsible(),collapsedSize:r}})}function I(e){let t={};return j().forEach((n,r)=>{t[n.id()]=N((e[r]??0)*100)}),t}function L(t,n,r){if(!we(P(),t))return!1;let i=I(t),a=T(n,r);return e.onValueChange?.(i,a),!a.isCanceled&&(e.value===void 0&&b(i),!0)}function R(t,n,r){let i=T(n,r);e.onValueCommitted?.(I(t),i)}function z(e){f(t=>t.includes(e)?t:[...t,e])}function B(e){return j().indexOf(e)}function V(e){return j().findIndex(t=>t.id()===e)}function H(){let e=0;for(let t of j()){let r=t.element();if(!r)continue;let i=r.getBoundingClientRect();e+=n()===`horizontal`?i.width:i.height}return e}function ae(e,t,n,r){let i=j();if(i.length<=1||e<0||e>=i.length)return;if(!S||S.panelIndex!==e||S.altKey!==n){let t=P().slice();S={panelIndex:e,altKey:n,started:S?.started??!1,commitBaseline:S?.started===!0?S.commitBaseline:t,deltaPx:0,panelSpacePx:Math.max(H(),1),initialSizes:t,lastSizes:t}}S.deltaPx+=t;let a=Ae(fe({handleIndex:e,deltaPercentage:S.deltaPx/S.panelSpacePx,altKey:n,initialSizes:S.initialSizes,panels:F(!0)}),S.lastSizes,F());we(S.lastSizes,a)&&(S.lastSizes=a,L(a,E.pointer,r)&&(S.started=!0,l(!0)))}function oe(e){let t=S;S=null,l(!1),t?.started&&we(t.commitBaseline,t.lastSizes)&&R(t.lastSizes,E.pointer,e)}function U(e,t,n,r){let i=F();if(i.length<=1||e<0||e>=i.length)return;let a=fe({handleIndex:e,deltaPercentage:t,altKey:n,initialSizes:P(),panels:i});we(P(),a)&&(L(a,E.keyboard,r)&&R(a,E.keyboard,r),r.preventDefault())}function se(e,t){let n=F();if(n.length<=1||e<0||e>=n.length)return!1;let r=P(),i=be({handleIndex:e,initialSizes:r,panels:n,expandedSizes:n.map((e,t)=>C.get(e.panelId)??r[t]??0)});if(!L(i,E.keyboard,t))return!1;let a=n.findIndex((e,t)=>W(r[t]??0,e)!==W(i[t]??0,e)),o=a>=0?n[a]:void 0;return o&&z(o.panelId),R(i,E.keyboard,t),!0}function ce(e,r){if(e<0)return;let a=n()===`horizontal`,o=a&&De(r.currentTarget instanceof Element?r.currentTarget:null,t()),s=a?o?`ArrowRight`:`ArrowLeft`:`ArrowUp`,c=a?o?`ArrowLeft`:`ArrowRight`:`ArrowDown`;r.key===`Enter`?se(e,r)&&r.preventDefault():r.key===s?U(e,r.shiftKey?-1:-(i()/100),r.altKey,r):r.key===c?U(e,r.shiftKey?1:i()/100,r.altKey,r):r.key===`Home`?U(e,-1,r.altKey,r):r.key===`End`&&U(e,1,r.altKey,r)}function le(e){let t=V(e);if(t<0)return;let n=he({panelIndex:t,strategy:2,initialSizes:P(),panels:F()});L(n,E.imperativeAction)&&(z(e),R(n,E.imperativeAction))}function ue(e){let t=V(e);if(t<0)return;let n=F(),r=n[t];if(!r)return;let i=_e({panelIndex:t,strategy:2,initialSizes:P(),panels:n,expandedSize:C.get(e)??r.min});L(i,E.imperativeAction)&&(z(e),R(i,E.imperativeAction))}function G(e,t){let n=V(e);if(n<0)return;let r=pe({panelIndex:n,size:t/100,strategy:2,initialSizes:P(),panels:F()});L(r,E.imperativeAction)&&R(r,E.imperativeAction)}u(()=>{let e=P();return j().map((t,n)=>({panel:t,id:t.id(),size:e[n]??0,collapsedSize:Te(t),collapsible:t.collapsible()}))},e=>{e.forEach(({panel:e,id:t,size:n,collapsedSize:r,collapsible:i})=>{let a=W(n,{collapsible:i,collapsedSize:r}),o=w.get(t);o!==void 0&&o!==a&&(a?e.onCollapse():e.onExpand()),!a&&n>r+k&&C.set(t,n),w.set(t,a)})});function de(e){e.seq=x,x+=1;let t=e,n=!1,r=!1;return u(()=>void 0,()=>{if(!r)return n=!0,h(e=>[...e,t]),()=>{n=!1,h(e=>e.filter(e=>e!==t)),t.kind===`panel`&&(w.delete(t.panel.id()),C.delete(t.panel.id()))}},{transparent:!0}),()=>{r=!0,n&&(n=!1,h(e=>e.filter(e=>e!==t)),t.kind===`panel`&&(w.delete(t.panel.id()),C.delete(t.panel.id())))}}function K(e){let t=M()?.[e.id()];if(t!==void 0)return e.collapsible()&&t<=e.collapsedSize()+k?e.collapsedSize():N(A(t,e.min(),e.max()))}function q(e){if(!o())return K(e);let t=B(e);if(!(t<0))return N((P()[t]??0)*100)}function J(e){if(!o()){let t=K(e);return t!==void 0&&W(t/100,{collapsible:e.collapsible(),collapsedSize:Te(e)})}let t=B(e);return t<0?!1:W(P()[t]??0,{collapsible:e.collapsible(),collapsedSize:Te(e)})}let me={orientation:n,disabled:r,settled:o,resizing:c,registerItem:de,orderedItems:O,orderedPanels:j,panelIndex:B,panelSize:q,panelPreSettleBasis:K,panelCollapsed:J,panelTransitioning:e=>d().includes(e.id()),clearPanelTransition:e=>f(t=>t.filter(t=>t!==e)),dragHandle:ae,endHandleDrag:oe,handleKeyDown:ce,collapsePanel:le,expandPanel:ue,resizePanel:G},ge={get orientation(){return n()},get disabled(){return r()},get resizing(){return c()}},ve=te(e,`value`,`defaultValue`,`onValueChange`,`onValueCommitted`,`orientation`,`step`,`disabled`,`children`);return a(xe,{value:me,get children(){return a(ie,ee({defaultTag:`div`,state:ge},ve,{get baseStyle(){return{display:`flex`,"flex-direction":n()===`horizontal`?`row`:`column`}},"data-resizable-root":``,get"data-orientation"(){return n()},get"data-disabled"(){return r()?``:void 0},get"data-resizing"(){return c()?``:void 0},get children(){return e.children}}))}})}var[je,Me]=w(`Resizable.Panel`);function X(e){let t=Se(),[n,r]=m(),i=re(()=>e.id,`resizable-panel`),o=()=>A(e.min??0,0,100),s={id:i,element:n,min:o,max:()=>Math.max(o(),A(e.max??100,0,100)),resizable:()=>e.resizable!==!1,collapsible:()=>e.collapsible===!0,collapsedSize:()=>A(e.collapsedSize??0,0,o()),onCollapse:()=>v(()=>e.onCollapse)?.(),onExpand:()=>v(()=>e.onExpand)?.()},c={kind:`panel`,seq:0,panel:s};f(t.registerItem(c));let l=()=>t.panelSize(s),d=()=>t.panelCollapsed(s),p=()=>s.collapsible()&&!d(),h=()=>t.panelTransitioning(s),g=()=>{if(!t.settled()){let e=t.panelPreSettleBasis(s);return e===void 0?{"flex-grow":1,"flex-shrink":1,"flex-basis":`0%`,"min-width":0,"min-height":0}:{"flex-grow":0,"flex-shrink":1,"flex-basis":`${e}%`,"min-width":0,"min-height":0}}return{"flex-grow":0,"flex-shrink":1,"flex-basis":`${N(l()??0)}%`,"min-width":0,"min-height":0}},_={collapse:()=>t.collapsePanel(i()),expand:()=>t.expandPanel(i()),resize:e=>t.resizePanel(i(),e),getSize:()=>l()??0,isCollapsed:d};u(()=>e.actionsRef,e=>{typeof e==`function`&&e(_)});let y={get id(){return i()},size:()=>l()??0,collapsed:d,collapse:_.collapse,expand:_.expand,resize:_.resize},b={get orientation(){return t.orientation()},get size(){return l()??0},get collapsed(){return d()},get expanded(){return p()},get resizing(){return t.resizing()},get transitioning(){return h()}},x=e=>{e.propertyName===`flex-basis`&&e.target===e.currentTarget&&t.clearPanelTransition(i())},S=e=>{e.target===e.currentTarget&&t.clearPanelTransition(i())},C=te(e,`id`,`min`,`max`,`resizable`,`collapsible`,`collapsedSize`,`onCollapse`,`onExpand`,`actionsRef`,`ref`,`onTransitionEnd`,`onTransitionCancel`,`children`);return a(ie,ee({defaultTag:`div`,state:b},C,{get id(){return i()},ref:[e.ref,r],get baseStyle(){return g()},get"data-orientation"(){return t.orientation()},get"data-collapsed"(){return d()?``:void 0},get"data-expanded"(){return p()?``:void 0},get"data-resizing"(){return t.resizing()?``:void 0},get"data-transitioning"(){return h()?``:void 0},get onTransitionEnd(){return D(e.onTransitionEnd,x)},get onTransitionCancel(){return D(e.onTransitionCancel,S)},get children(){return a(je,{value:y,get children(){return e.children}})}}))}var Ne=`resizable-root`,Pe=`resizable-start-target`,Fe=`resizable-end-target`,Ie=`[data-${Ne}]`,Le=`[data-${Pe}], [data-${Fe}]`,Re=4,ze=10,Z=new Map,Q=new Map,Be=!1,Ve=new Map;function He(e,t){return Math.abs(e-t)<=Re}function Ue(e,t){return typeof e.pointerId!=`number`||typeof t.pointerId!=`number`||t.pointerId===e.pointerId}function We(e,t){let n=Ve.get(e.id)??0,r=t?n+1:Math.max(0,n-1);r===0?Ve.delete(e.id):Ve.set(e.id,r),e.setCrossHovered(r>0)}function Ge(e){if(e.selectionSnapshot)return;let t=e.ownerDocument.body;if(!t)return;let n=t.style;e.selectionSnapshot={userSelect:n.userSelect,webkitUserSelect:n.webkitUserSelect},n.userSelect=`none`,n.webkitUserSelect=`none`}function Ke(e){if(!e.selectionSnapshot)return;let t=e.ownerDocument.body;if(!t){e.selectionSnapshot=void 0;return}let n=t.style;n.userSelect=e.selectionSnapshot.userSelect,n.webkitUserSelect=e.selectionSnapshot.webkitUserSelect,e.selectionSnapshot=void 0}function qe(e){if(e.hasPointerCapture&&e.captureElement&&typeof e.pointerId==`number`&&typeof e.captureElement.releasePointerCapture==`function`)try{(typeof e.captureElement.hasPointerCapture!=`function`||e.captureElement.hasPointerCapture(e.pointerId))&&e.captureElement.releasePointerCapture(e.pointerId)}catch{}}function Je(){Be=!1,dt()}function Ye(){Be||(Be=!0,queueMicrotask(Je))}function Xe(e,t){let n=Q.get(e);if(n){Q.delete(e),n.cleanup(),qe(n),Ke(n);for(let e of n.handles)e.handle.setDragging(!1),e.handle.onDragEnd(t)}}function Ze(e,t){let n=Q.get(e);if(!n||!Ue(n,t))return;t.cancelable&&t.preventDefault();let r=t.clientX-n.lastX,i=t.clientY-n.lastY;n.lastX=t.clientX,n.lastY=t.clientY;for(let e of n.handles){let n=e.orientation===`horizontal`?r:i;e.handle.onDrag(n,t.altKey,t)}}function Qe(e,t){let n=Q.get(e);n&&Ue(n,t)&&Xe(e,t)}function $e(e){e.cancelable&&e.preventDefault()}function et(e){let t=e.getRootElement();if(!t)return;let n=t.parentElement?.closest(Ie);for(;n;)t=n,n=t.parentElement?.closest(Ie);return t}function tt(e){if(e.rootElement&&e.rootElement.isConnected)return e.rootElement;let t=et(e.handle);return e.rootElement=t,t}function nt(e){return e.getElement()?.ownerDocument}function rt(e){return new((e.defaultView?.MouseEvent)??MouseEvent)(`mouseup`)}function it(e,t){let n=e.getElement();if(!n)return null;let r=n.getBoundingClientRect();return e.getOrientation()===`horizontal`?t.clientY-r.top<=ze?`start`:r.bottom-t.clientY<=ze?`end`:null:t.clientX-r.left<=ze?`start`:r.right-t.clientX<=ze?`end`:null}function at(e,t){let n=Z.get(e.id);return n?t===`start`?n.startIntersection:n.endIntersection:t===`start`?e.getStartIntersection():e.getEndIntersection()}function ot(e,t,n){let r=t===`handle`?it(e,n):t;return r===null?null:at(e,r)}function st(e,t,n){let r=nt(e),i=ot(e,t,n);return!i||i.id===e.id||nt(i)!==r||i.getOrientation()===e.getOrientation()?[e]:[e,i]}function ct(e,t,n,r){return!(e>r)&&!(t<n)}function lt(e,t,n){let r=Z.get(e.id);t===`start`?e.getStartIntersectionEnabled()&&(r&&(r.startIntersection=n),e.setStartIntersection(n)):e.getEndIntersectionEnabled()&&(r&&(r.endIntersection=n),e.setEndIntersection(n))}function ut(e){for(let t of e)for(let n of e)if(t.orientation!==n.orientation){if(t.orientation===`horizontal`){if(!ct(t.rect.left,t.rect.right,n.rect.left,n.rect.right))continue;He(t.rect.top,n.rect.bottom)&&lt(t.handle,`start`,n.handle),He(t.rect.bottom,n.rect.top)&&lt(t.handle,`end`,n.handle)}else ct(t.rect.top,t.rect.bottom,n.rect.top,n.rect.bottom)&&(He(t.rect.left,n.rect.right)&&lt(t.handle,`start`,n.handle),He(t.rect.right,n.rect.left)&&lt(t.handle,`end`,n.handle))}}function dt(){for(let e of Z.values())e.startIntersection=null,e.endIntersection=null,e.handle.setStartIntersection(null),e.handle.setEndIntersection(null);let e=new Map;for(let t of Z.values()){let n=t.handle.getElement();if(!n)continue;let r=tt(t);if(!r)continue;let i=e.get(n.ownerDocument)??new Map,a=i.get(r)??[];a.push({handle:t.handle,orientation:t.handle.getOrientation(),rect:n.getBoundingClientRect()}),i.set(r,a),e.set(n.ownerDocument,i)}for(let t of e.values())for(let e of t.values())ut(e)}function ft(e){return Z.set(e.id,{handle:e,rootElement:et(e),startIntersection:null,endIntersection:null}),Ye(),()=>{Ve.delete(e.id),Z.delete(e.id);for(let[t,n]of Q)n.handles.some(t=>t.handle.id===e.id)&&Xe(t,rt(t));Ye()}}function pt(e,t,n){We(e,n);let r=at(e,t);r&&r.id!==e.id&&We(r,n)}function mt(e,t,n,r){if(t.pointerType===`mouse`&&t.button!==0||t.pointerType===`touch`&&t.isPrimary===!1)return;t.cancelable&&t.preventDefault();let i=st(e,n,t);if(i.some(e=>!e.getElement()))return;let a=nt(e)??r?.ownerDocument;if(!a||i.some(e=>nt(e)!==a))return;Q.get(a)&&Xe(a,t);let o=typeof t.pointerId==`number`?t.pointerId:void 0,s=!1;if(r&&typeof o==`number`&&typeof r.setPointerCapture==`function`)try{r.setPointerCapture(o),s=!0}catch{s=!1}let c=i.map(e=>({handle:e,orientation:e.getOrientation()})),l=[];s&&r&&l.push(O(r,`lostpointercapture`,e=>Qe(a,e)));let u=a.defaultView??a;l.push(O(u,`pointermove`,e=>Ze(a,e)),O(u,`pointerup`,e=>Qe(a,e)),O(u,`pointercancel`,e=>Qe(a,e)),O(u,`contextmenu`,e=>Xe(a,e)),O(a,`touchmove`,$e,{passive:!1}));let d={ownerDocument:a,handles:c,pointerId:o,hasPointerCapture:s,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,captureElement:r,cleanup:()=>{for(let e of l)e()}};Q.set(a,d),Ge(d);for(let e of c)e.handle.setDragging(!0)}var ht=S(`<div data-resizable-start-target>`),gt=S(`<div data-resizable-end-target>`),_t=`data-${Pe}`,vt=`data-${Fe}`,yt={position:`relative`,"flex-shrink":0,"touch-action":`none`,"user-select":`none`,"-webkit-user-select":`none`};function bt(e,t){return e===`horizontal`?{position:`absolute`,"aspect-ratio":`1 / 1`,top:t===`start`?0:void 0,bottom:t===`end`?0:void 0,left:`50%`,width:`100%`,"min-width":`16px`,"min-height":`16px`,transform:t===`start`?`translate3d(-50%, -50%, 0)`:`translate3d(-50%, 50%, 0)`,"touch-action":`none`,"z-index":1}:{position:`absolute`,"aspect-ratio":`1 / 1`,top:`50%`,left:t===`start`?0:void 0,right:t===`end`?0:void 0,height:`100%`,"min-width":`16px`,"min-height":`16px`,transform:t===`start`?`translate3d(-50%, -50%, 0)`:`translate3d(50%, -50%, 0)`,"touch-action":`none`,"z-index":1}}function xt(e,t){if(t===`rtl`)return!0;let n=e?.closest?.(`[dir]`);return n?n.getAttribute(`dir`)?.toLowerCase()===`rtl`:!1}function $(e){let t=Se(),n=ne(),[r,c]=m(),p={kind:`handle`,seq:0,handle:{element:r}};f(t.registerItem(p));let h=d(()=>{let e=t.orderedItems(),n=e.indexOf(p),r,i;if(n>=0){for(let t=n-1;t>=0;--t){let n=e[t];if(n?.kind===`panel`){r=n.panel;break}}for(let t=n+1;t<e.length;t+=1){let n=e[t];if(n?.kind===`panel`){i=n.panel;break}}}return{preceding:r,following:i,precedingIndex:r?t.panelIndex(r):-1}}),_=()=>h().preceding,v=()=>h().following,y=()=>h().precedingIndex,x=d(()=>{if(t.disabled()||e.disabled===!0)return!0;let n=_(),r=v();return!n||!r?t.settled():!n.resizable()||!r.resizable()}),S=()=>(x(),!1),C=()=>(x(),null),[w,T]=m(S),[E,re]=m(S),[O,k]=m(S),[A,j]=m(S),[M,P]=m(C),[F,I]=m(C),L=d(()=>w()||E()||O()||A()),R=Symbol(`resizable-handle`),z=null;u(()=>[r(),x()],([r,i])=>{if(!r||i)return;z={id:R,getElement:()=>r,getRootElement:()=>r.closest(`[data-resizable-root]`)??void 0,getOrientation:t.orientation,getStartIntersectionEnabled:()=>e.intersection===!0,getEndIntersectionEnabled:()=>e.intersection===!0,getStartIntersection:M,getEndIntersection:F,setStartIntersection:P,setEndIntersection:I,setDragging:k,setCrossHovered:j,onDrag:(e,i,a)=>{let o=t.orientation()===`horizontal`&&xt(r,n());t.dragHandle(y(),o?-e:e,i,a)},onDragEnd:e=>{t.endHandleDrag(e)}};let a=ft(z);return()=>{a(),z=null}}),u(()=>[t.orientation(),e.intersection],()=>{Ye()});let B=d(()=>{let e=_();if(e?.collapsible())return e;let t=v();return t?.collapsible()?t:void 0}),V=()=>{let e=B();return e!==void 0&&t.panelCollapsed(e)},H=d(()=>{let e=_();return e?{controls:e.id(),valueNow:N(t.panelSize(e)??0),valueMin:N(e.collapsible()?e.collapsedSize():e.min()),valueMax:N(e.max())}:{controls:void 0,valueNow:void 0,valueMin:void 0,valueMax:void 0}}),ae=()=>{x()||(T(!0),Ye())},oe=()=>{x()||T(!1)},U=()=>{x()||re(!0)},W=()=>{x()||re(!1)},se=e=>{x()||O()||t.handleKeyDown(y(),e)},ce=e=>{if(x()||!z)return;let t=e.currentTarget,n=e.target?.closest(Le),r=`handle`;n?.hasAttribute(_t)?r=`start`:n?.hasAttribute(vt)&&(r=`end`),dt(),mt(z,e,r,t)};function le(e){!x()&&z&&(T(!0),pt(z,e,!0))}function ue(e){if(x())return;if(z){let t=e.currentTarget,n=t?.hasAttribute(_t)?`start`:t?.hasAttribute(vt)?`end`:null;n!==null&&pt(z,n,!1)}let t=r(),n=e.relatedTarget;t?.contains(n)?T(!0):T(!1)}let G=()=>!x()&&M()!==null,de=()=>!x()&&F()!==null,K={get orientation(){return t.orientation()},get disabled(){return x()},get active(){return L()},get dragging(){return O()},get crossHovered(){return A()},get canCollapse(){return B()!==void 0},get collapsed(){return V()}},q=te(e,`intersection`,`disabled`,`ref`,`onMouseEnter`,`onMouseLeave`,`onFocus`,`onBlur`,`onKeyDown`,`onPointerDown`,`children`);return a(ie,ee({defaultTag:`div`,state:K},q,{baseStyle:yt,role:`separator`,get"aria-orientation"(){return t.orientation()===`horizontal`?`vertical`:`horizontal`},get"aria-controls"(){return H().controls},get"aria-valuenow"(){return H().valueNow},get"aria-valuemin"(){return H().valueMin},get"aria-valuemax"(){return H().valueMax},get"aria-disabled"(){return x()?`true`:void 0},get tabindex(){return x()?-1:0},ref:[e.ref,c],get"data-orientation"(){return t.orientation()},get"data-disabled"(){return x()?``:void 0},get"data-active"(){return L()?``:void 0},get"data-dragging"(){return O()?``:void 0},get"data-cross"(){return A()?``:void 0},get"data-collapsed"(){return V()?``:void 0},get onMouseEnter(){return D(e.onMouseEnter,ae)},get onMouseLeave(){return D(e.onMouseLeave,oe)},get onFocus(){return D(e.onFocus,U)},get onBlur(){return D(e.onBlur,W)},get onKeyDown(){return D(e.onKeyDown,se)},get onPointerDown(){return D(e.onPointerDown,ce)},get children(){return[a(o,{get when(){return G()},get children(){var e=g(ht);return e.addEventListener(`mouseleave`,ue),e.addEventListener(`mouseenter`,()=>le(`start`)),b(()=>l(bt(t.orientation(),`start`)),(t,n)=>{s(e,t,n)}),e}}),i(()=>e.children),a(o,{get when(){return de()},get children(){var e=g(gt);return e.addEventListener(`mouseleave`,ue),e.addEventListener(`mouseenter`,()=>le(`end`)),b(()=>l(bt(t.orientation(),`end`)),(t,n)=>{s(e,t,n)}),e}})]}}))}function St(){return Me()}var Ct=S(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),wt=`w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function Tt(){var e=g(Ct);return x(e,a(Y,{defaultValue:{sidebar:35,content:65},class:`h-full w-full`,get children(){return[a(X,{id:`sidebar`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Sidebar`}),a($,{class:wt}),a(X,{id:`content`,min:30,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Content`})]}})),e}var Et=S(`<div class="flex h-full w-full flex-col items-center justify-center gap-2 p-2"><span class="text-xs font-medium text-neutral-600 dark:text-neutral-400"></span><button type=button class="border border-neutral-300 bg-white px-2 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">`),Dt=S(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Ot=`w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function kt(){let e=St();var t=g(Et),n=t.firstChild,r=n.nextSibling;return x(n,(()=>{var t=i(()=>!!e.collapsed());return()=>t()?`Collapsed`:`${Math.round(e.size())}%`})()),r._$$click=()=>e.collapsed()?e.expand():e.collapse(),x(r,()=>e.collapsed()?`Expand`:`Collapse`),_(),t}function At(){var e=g(Dt);return x(e,a(Y,{defaultValue:{nav:30,main:70},class:`h-full w-full`,get children(){return[a(X,{id:`nav`,min:20,collapsible:!0,collapsedSize:10,class:`overflow-hidden bg-neutral-50 dark:bg-neutral-900`,get children(){return a(kt,{})}}),a($,{class:Ot}),a(X,{id:`main`,min:30,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Main`})]}})),e}p([`click`]);var jt=S(`<div class="flex w-full max-w-lg flex-col gap-3"><div class="flex flex-wrap items-center gap-2"><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">30 / 70</button><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">50 / 50</button><button type=button class="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">70 / 30</button><span class="ml-auto text-xs text-neutral-500 dark:text-neutral-400"><!$><!/>% / <!$><!/>%</span></div><div class="h-48 w-full overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Mt=`w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function Nt(){let[e,t]=m({editor:40,preview:60});var n=g(jt),r=n.firstChild,i=r.firstChild,o=i.nextSibling,s=o.nextSibling,l=s.nextSibling,u=l.firstChild,[d,f]=h(u.nextSibling),p=d.nextSibling.nextSibling,[v,y]=h(p.nextSibling),b=r.nextSibling;return i._$$click=()=>t({editor:30,preview:70}),o._$$click=()=>t({editor:50,preview:50}),s._$$click=()=>t({editor:70,preview:30}),x(l,c(()=>Math.round(e().editor??0)),d,f),x(l,c(()=>Math.round(e().preview??0)),v,y),x(b,a(Y,{get value(){return e()},onValueChange:t,class:`h-full w-full`,get children(){return[a(X,{id:`editor`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Editor`}),a($,{class:Mt}),a(X,{id:`preview`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Preview`})]}})),_(),n}p([`click`]);var Pt=S(`<div class="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center"><span class="text-sm font-medium text-neutral-900 dark:text-neutral-100"><!$><!/> (<!$><!/>%)</span><!$><!/>`),Ft=S(`<span class="text-xs text-neutral-500 dark:text-neutral-400">`),It=S(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Lt=`w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function Rt(e){let t=St();var n=g(Pt),r=n.firstChild,a=r.firstChild,[o,s]=h(a.nextSibling),l=o.nextSibling.nextSibling,[u,d]=h(l.nextSibling),f=r.nextSibling,[p,m]=h(f.nextSibling);return x(r,c(()=>e.label),o,s),x(r,c(()=>Math.round(t.size())),u,d),x(n,c((()=>{var t=i(()=>!!e.hint);return()=>t()?(()=>{var t=g(Ft);return x(t,c(()=>e.hint)),t})():void 0})()),p,m),n}function zt(){var e=g(It);return x(e,a(Y,{defaultValue:{constrained:35,flexible:65},class:`h-full w-full`,get children(){return[a(X,{id:`constrained`,min:20,max:50,class:`bg-neutral-50 dark:bg-neutral-900`,get children(){return a(Rt,{label:`Panel A`,hint:`min 20% / max 50%`})}}),a($,{class:Lt}),a(X,{id:`flexible`,min:30,class:`bg-white dark:bg-neutral-950`,get children(){return a(Rt,{label:`Panel B`,hint:`min 30%`})}})]}})),e}var Bt=S(`<div class="h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Vt=`w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white`,Ht=`h-1.5 shrink-0 cursor-row-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white`;function Ut(){var e=g(Bt);return x(e,a(Y,{defaultValue:{explorer:32,workspace:68},class:`h-full w-full`,get children(){return[a(X,{id:`explorer`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Explorer`}),a($,{intersection:!0,class:Vt}),a(X,{id:`workspace`,min:35,class:`overflow-hidden`,get children(){return a(Y,{orientation:`vertical`,defaultValue:{editor:60,terminal:40},class:`h-full w-full`,get children(){return[a(X,{id:`editor`,min:25,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Editor`}),a($,{intersection:!0,class:Ht}),a(X,{id:`terminal`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Terminal`})]}})}})]}})),e}var Wt=S(`<div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Gt=`w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function Kt(){var e=g(Wt);return x(e,a(Y,{defaultValue:{left:25,center:50,right:25},class:`h-full w-full`,get children(){return[a(X,{id:`left`,min:15,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Left`}),a($,{class:Gt}),a(X,{id:`center`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Center`}),a($,{class:Gt}),a(X,{id:`right`,min:15,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Right`})]}})),e}var qt=S(`<div class="h-64 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">`),Jt=`h-1.5 shrink-0 cursor-row-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white`;function Yt(){var e=g(qt);return x(e,a(Y,{orientation:`vertical`,defaultValue:{top:40,bottom:60},class:`h-full w-full`,get children(){return[a(X,{id:`top`,min:20,class:`flex items-center justify-center bg-neutral-50 text-sm font-medium text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100`,children:`Top`}),a($,{class:Jt}),a(X,{id:`bottom`,min:20,class:`flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100`,children:`Bottom`})]}})),e}var Xt=C("# Resizable\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the resizable split layout.\nRenders a `<div>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| value | `ResizableLayout` | - | Controlled layout keyed by panel id (percent 0-100). When provided, the component is controlled: user resizing calls `onValueChange` and panels follow whatever `value` is passed back. |\n| defaultValue | `ResizableLayout` | - | Initial layout keyed by panel id (percent 0-100) for uncontrolled usage. Panels without an entry share the remaining space. |\n| onValueChange | `((layout: ResizableLayout, eventDetails: ResizableRootChangeEventDetails) => void)` | - | Event handler called on every layout change, including each step while a drag is in progress. Call `eventDetails.cancel()` to prevent uncontrolled state updates. |\n| onValueCommitted | `((layout: ResizableLayout, eventDetails: ResizableRootChangeEventDetails) => void)` | - | Event handler called once per completed interaction with the final layout record: at drag end (only when the layout changed), on keyboard steps, on collapse toggles, and on imperative panel calls. |\n| orientation | `Orientation` | `'horizontal'` | The layout axis of the resizable group. |\n| step | `number` | `10` | Percent of the group a handle moves per `Arrow` key press. `Shift` + `Arrow`, `Home`, and `End` move the handle as far as panel constraints allow. |\n| disabled | `boolean` | `false` | Whether pointer and keyboard resizing are disabled for every handle in the group. Panel sizes can still change through `value` or imperative panel methods. |\n| class | `ClassValue \\| ((state: ResizableRoot.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: ResizableRoot.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, ResizableRoot.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the layout axis of the resizable group (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the resizable group is disabled. |\n| data-resizing | - | Present while a handle drag is actively resizing panels in the group. |\n\n### Panel\n\nA resizable content pane inside `Resizable.Root`.\nRenders a `<div>` element.\n\n**Panel Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | Panel id. Used as the key in layout records and as the DOM id. Generated automatically when omitted. |\n| min | `number` | `0` | Minimum size as a percentage of the group (0-100). |\n| max | `number` | `100` | Maximum size as a percentage of the group (0-100). Never smaller than `min`. |\n| resizable | `boolean` | `true` | Whether the panel can be resized by handle interactions. When `false`, adjacent handles are disabled. |\n| collapsible | `boolean` | `false` | Whether the panel can collapse to `collapsedSize`. |\n| collapsedSize | `number` | `0` | Size in percent applied when the panel is collapsed. Clamped between `0` and `min`. |\n| onCollapse | `(() => void)` | - | Callback fired when the panel transitions to collapsed. Not called for the initial layout. |\n| onExpand | `(() => void)` | - | Callback fired when the panel transitions out of collapsed. Not called for the initial layout. |\n| actionsRef | `((actions: ResizablePanelActions) => void)` | - | A ref callback receiving imperative panel actions. |\n| class | `ClassValue \\| ((state: ResizablePanel.State) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: ResizablePanel.State) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, ResizablePanel.State>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Panel Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the layout axis of the owning resizable group (`'horizontal'` or `'vertical'`). |\n| data-collapsed | - | Present when a collapsible panel is currently collapsed to its `collapsedSize`. |\n| data-expanded | - | Present when a collapsible panel is currently expanded. |\n| data-resizing | - | Present while a handle drag is actively resizing panels in the group. |\n| data-transitioning | - | Present while the panel is transitioning after a collapse or expand toggle. |\n\n### Handle\n\nDraggable and keyboard-accessible divider between two `Resizable.Panel` siblings.\nRenders a `<div>` element with `role=\"separator\"`.\n\n**Handle Parameters:**\n\n| Parameter | Type | Default | Description |\n| :-------- | :--- | :------ | :---------- |\n| props* | `ResizableHandleProps` | - | - |\n\n### usePanel\n\nReturns the imperative panel API for the nearest enclosing `Resizable.Panel`.\nThrows when called outside a `Resizable.Panel`.\n",[`Root`,`Panel`,`Handle`,`usePanel`]);function Zt(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||$t(`Demo`,!0),o||$t(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(Tt,{}),title:`Resizable.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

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
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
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
`,t(s,{preview:t(Yt,{}),title:`ResizableVertical.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const VERTICAL_HANDLE_CLASS =
  "h-1.5 shrink-0 cursor-row-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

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
<span class="line"><span class="__shiki_141hbl">  "h-1.5 shrink-0 cursor-row-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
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
`,t(s,{preview:t(Kt,{}),title:`ResizableThreePanels.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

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
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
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
`,t(s,{preview:t(zt,{}),title:`ResizableMinMax.tsx`,code:`import { Resizable } from '@subf/ui/resizable'
import { Show } from 'solid-js'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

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
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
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
`,t(s,{preview:t(Nt,{}),title:`ResizableControlled.tsx`,code:`import { Resizable } from '@subf/ui/resizable'
import type { ResizableLayout } from '@subf/ui/resizable'
import { createSignal } from 'solid-js'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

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
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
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
`,t(s,{preview:t(At,{}),title:`ResizableCollapsible.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

function CollapsibleSidebar() {
  const panel = Resizable.usePanel()

  return (
    <div class="flex h-full w-full flex-col items-center justify-center gap-2 p-2">
      <span class="text-xs font-medium text-neutral-600 dark:text-neutral-400">
        {panel.collapsed() ? 'Collapsed' : \`\${Math.round(panel.size())}%\`}
      </span>
      <button
        type="button"
        onClick={() => (panel.collapsed() ? panel.expand() : panel.collapse())}
        class="border border-neutral-300 bg-white px-2 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
      >
        {panel.collapsed() ? 'Expand' : 'Collapse'}
      </button>
    </div>
  )
}

export function ResizableCollapsibleDemo() {
  return (
    <div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">
      <Resizable.Root defaultValue={{ nav: 30, main: 70 }} class="h-full w-full">
        <Resizable.Panel
          id="nav"
          min={20}
          collapsible
          collapsedSize={10}
          class="overflow-hidden bg-neutral-50 dark:bg-neutral-900"
        >
          <CollapsibleSidebar />
        </Resizable.Panel>
        <Resizable.Handle class={HANDLE_CLASS} />
        <Resizable.Panel
          id="main"
          min={30}
          class="flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"
        >
          Main
        </Resizable.Panel>
      </Resizable.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Resizable } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/resizable'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CollapsibleSidebar</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> panel</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Resizable.</span><span class="__shiki_27bdsv">usePanel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-full w-full flex-col items-center justify-center gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Collapsed'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">Math</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">round</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">panel</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">size</span><span class="__shiki_141hbl">())</span><span class="__shiki_141hbl">}%\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">        type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">        onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> panel.</span><span class="__shiki_27bdsv">expand</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> panel.</span><span class="__shiki_27bdsv">collapse</span><span class="__shiki_1zt9fc">())</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border border-neutral-300 bg-white px-2 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">panel.</span><span class="__shiki_27bdsv">collapsed</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Expand'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Collapse'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ResizableCollapsibleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ nav: </span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1zt9fc">, main: </span><span class="__shiki_1xjoh3">70</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"nav"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          collapsible</span></span>
<span class="line"><span class="__shiki_29s5v0">          collapsedSize</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"overflow-hidden bg-neutral-50 dark:bg-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">CollapsibleSidebar</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Handle</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">HANDLE_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"main"</span></span>
<span class="line"><span class="__shiki_29s5v0">          min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Main</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Resizable.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`nested-layout`,children:`Nested layout`}),`
`,n(a.p,{children:[`Nest a `,t(a.code,{children:`Resizable.Root`}),` inside any `,t(a.code,{children:`Resizable.Panel`}),` to compose multi-axis layouts. Pass `,t(a.code,{children:`intersection`}),` to `,t(a.code,{children:`Resizable.Handle`}),` so dragging the junction resizes both axes at once.`]}),`
`,t(s,{preview:t(Ut,{}),title:`ResizableNested.tsx`,code:`import { Resizable } from '@subf/ui/resizable'

const HORIZONTAL_HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white"

const VERTICAL_HANDLE_CLASS =
  "h-1.5 shrink-0 cursor-row-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white"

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
        <Resizable.Panel id="workspace" min={35} class="overflow-hidden">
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
<span class="line"><span class="__shiki_141hbl">  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> VERTICAL_HANDLE_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "h-1.5 shrink-0 cursor-row-resize bg-neutral-200 transition-colors after:absolute after:-inset-y-2 after:inset-x-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 data-[cross]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:data-[cross]:bg-neutral-400 dark:focus-visible:outline-white"</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Resizable.Panel</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"workspace"</span><span class="__shiki_29s5v0"> min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">35</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"overflow-hidden"</span><span class="__shiki_1zt9fc">></span></span>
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
`,t(Xt.Root,{}),`
`,t(a.h3,{id:`panel`,children:`Panel`}),`
`,t(Xt.Panel,{}),`
`,t(a.h3,{id:`handle`,children:`Handle`}),`
`,t(Xt.Handle,{})]})}function Qt(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Zt,e)})):Zt(e)}function $t(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var en=e=>t(Qt,Object.assign({frontmatter:nn,headings:rn,routePath:`/components/resizable`,path:`components/resizable/index`},e)),tn={info:{title:`Resizable`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,section:`Components`},metadata:{title:`Resizable — @subf/ui`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,links:[{rel:`alternate`,href:`/preview/feat-resizable/components/resizable.md`}]}},nn={title:`Resizable`,description:`A split layout of draggable, keyboard-accessible panels for multi-pane interfaces.`,section:`Components`,package:`@subf/ui/resizable`},rn=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Vertical orientation`,slug:`vertical-orientation`},{depth:3,text:`Three panels`,slug:`three-panels`},{depth:3,text:`Min and max constraints`,slug:`min-and-max-constraints`},{depth:3,text:`Controlled layout`,slug:`controlled-layout`},{depth:3,text:`Collapsible panel`,slug:`collapsible-panel`},{depth:3,text:`Nested layout`,slug:`nested-layout`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Panel`,slug:`panel`},{depth:3,text:`Handle`,slug:`handle`}];export{en as default,nn as frontmatter,rn as headings,tn as route};