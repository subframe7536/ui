import{a as e,o as t,s as n,t as r}from"./mdx-components-C5P1-gaV.js";import{$ as i,D as a,I as o,M as s,Nt as c,P as l,Q as u,U as d,X as f,c as p,d as m,ft as h,g,h as _,j as v,lt as y,m as b,q as x,rt as S,ut as C,w,z as T}from"./base-BqWMJBv3.js";import{t as ee}from"./Button-BCNMfTBd.js";import{t as te}from"./Form-CtK0tjpG.js";import{t as ne}from"./createTypes-C7M3PeAx.js";import{n as E,r as D,t as O}from"./FieldRoot-CxSpA7vf.js";import{t as k}from"./FieldDescription-DTaluncE.js";import{t as A}from"./FieldError-DV3QqSXV.js";import{$ as re,$n as j,Cr as ie,Ht as ae,Ut as oe,ar as M,dr as N,er as P,gr as F,rr as I,un as se}from"./DocsLayout-CW6KDJ0a.js";var[ce,L]=ie(`StepperRoot`),le=`--stepper-index`,ue=`--stepper-count`,de=`--stepper-progress`;function fe(e){return e!==null&&(typeof e==`object`||typeof e==`function`)&&typeof e.then==`function`}function R(e){let t=c(()=>e.defaultValue===void 0?0:e.defaultValue),n=F(()=>e.id,`stepper`),r=()=>e.orientation??`horizontal`,a=()=>!!e.disabled,o=()=>!!e.linear,s=()=>e.loopFocus??!0,l=()=>!!e.activateOnFocus,[u,d]=se({value:()=>e.value,defaultValue:()=>t}),m=oe(),h=oe(),[g,_]=S(new Map),[v,b]=S(new Set),x=0,w=i(()=>{let e=u();return m.items().findIndex(t=>Object.is(t.value(),e))}),T=()=>m.items().length,ee=()=>{let e=T(),t=w();return e<=1?+(e===1&&t>=0):t<0?0:Math.max(0,Math.min(1,t/(e-1)))},te=i(()=>{let e=new Map;for(let t of h.items()){let n=t.value();e.has(n)||e.set(n,t)}return e}),ne=e=>v().has(e),E=t=>!!e.canSkipStep?.(t),D=e=>{b(t=>{if(t.has(e))return t;let n=new Set(t);return n.add(e),n})},O=e=>{b(t=>{if(!t.has(e))return t;let n=new Set(t);return n.delete(e),n})},k=(t,n,r)=>{if(c(()=>e.onValueChange?.(t,n)),!n.isCanceled){for(let t of r)c(()=>e.onStepComplete?.(t.value,n,t.skip));d(()=>t)}},A={id:n,value:u,requestValueChange:(t,n)=>{if(c(a))return;let r=c(u);if(Object.is(r,t))return;let i=c(m.items),s=i.findIndex(e=>Object.is(c(e.value),r)),l=i.findIndex(e=>Object.is(c(e.value),t)),d=s>=0&&l>s,f=[];if(d){let t=c(o);for(let n=s+1;n<l;n+=1){let r=i[n];if(!r||c(r.disabled)||c(r.completed)===!0)continue;let a=c(r.value);if(c(()=>!!e.canSkipStep?.(a)))f.push({value:a,skip:!0});else if(t)return}}let p=++x,h=c(()=>e.validateStep);if(!d){k(t,n,[]);return}if(!h){O(r),k(t,n,[{value:r,skip:!1},...f]);return}let g=i=>{p===x&&!c(a)&&Object.is(c(u),r)&&(i?(O(r),k(t,n,[{value:r,skip:!1},...f])):c(()=>!!e.canSkipStep?.(r))?(O(r),k(t,n,[{value:r,skip:!0},...f])):(D(r),c(()=>e.onStepInvalid?.(r,n,void 0))))},_=t=>{p===x&&!c(a)&&Object.is(c(u),r)&&(D(r),c(()=>e.onStepInvalid?.(r,n,t)))};try{let e=c(()=>h(r,t));fe(e)?e.then(g,_):g(!!e)}catch(e){_(e)}},orientation:r,disabled:a,linear:o,loopFocus:s,activateOnFocus:l,isStepInvalid:ne,isStepSkippable:E,items:m.items,registerItem:m.registerItem,getItemIndex:e=>m.items().indexOf(e),activeIndex:w,count:T,triggersCollection:h,getStatusByValue:e=>{if(Object.is(e,u()))return`active`;let t=m.items(),n=t.findIndex(t=>Object.is(t.value(),e));if(n<0)return`incomplete`;let r=t[n]?.completed();if(r!==void 0)return r?`completed`:`incomplete`;let i=w();return i>=0&&n<i?`completed`:`incomplete`},getContentIdByValue:e=>g().get(e),registerMountedContent:(e,t)=>(_(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{_(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})}),getTriggerIdByValue:e=>te().get(e)?.id()},re={get orientation(){return r()},get disabled(){return a()},get linear(){return o()},get activeIndex(){return w()},get count(){return T()}},j=C(e,`id`,`value`,`defaultValue`,`onValueChange`,`validateStep`,`canSkipStep`,`onStepInvalid`,`onStepComplete`,`linear`,`orientation`,`disabled`,`loopFocus`,`activateOnFocus`,`ref`);return f(ce,{value:A,get children(){return f(N,y({defaultTag:`div`,state:re,get id(){return n()},get"data-orientation"(){return r()},get"data-disabled"(){return a()},get"data-linear"(){return o()},get baseStyle(){return{[le]:String(Math.max(0,w())),[ue]:String(T()),[de]:String(ee())}}},j,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}})}var[pe,me]=ie(`StepperList`);function z(e){let t=L(),n=re(),r=ae({collection:t.triggersCollection,orientation:t.orientation,direction:n,loop:t.loopFocus,manageFocus:()=>!0,defaultActiveIndex:e=>{let n=t.value();return e.findIndex(e=>Object.is(e.value(),n)&&!e.disabled())}}),i=e=>{e.defaultPrevented||r.handleKeyDown(e)},a={registerCompositeItem:r.registerItem,getItemTabIndex:r.getItemTabIndex,activeIndex:r.activeIndex,setActiveIndex:r.setActiveIndex,compositeItems:r.items},o={get orientation(){return t.orientation()},get disabled(){return t.disabled()},get linear(){return t.linear()}},s=C(e,`ref`,`onKeyDown`);return f(pe,{value:a,get children(){return f(N,y({defaultTag:`div`,state:o,role:`list`,get"aria-orientation"(){return t.orientation()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()},get"data-linear"(){return t.linear()}},s,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t},get onKeyDown(){return P(e.onKeyDown,i)}}))}})}var[he,B]=ie(`StepperItem`);function V(e){let t=L(),n=()=>e.value,r=()=>!!(e.disabled||t.disabled()),i=()=>e.invalid===void 0?t.isStepInvalid(n()):!!e.invalid,o=()=>t.isStepSkippable(n()),[s,c]=S(null),l={element:()=>s()??void 0,value:n,disabled:r,completed:()=>e.completed,invalid:i};u(()=>s(),e=>{if(e)return t.registerItem(l)});let d=()=>t.getItemIndex(l),p=()=>Object.is(n(),t.value()),m=()=>{if(e.completed!==void 0)return!!e.completed;let n=t.activeIndex(),r=d();return n>=0&&r>=0&&r<n},h=()=>p()?`active`:m()?`completed`:`incomplete`,g=()=>{if(!t.linear())return!1;let e=t.activeIndex(),n=d();if(e<0||n<0||n<=e||m())return!1;let r=t.items();for(let i=e;i<n;i+=1){let e=r[i];if(!e||!(e.disabled()||e.completed()===!0||t.isStepSkippable(e.value())))return!0}return!1},_=()=>r()||g(),v={get orientation(){return t.orientation()},get status(){return h()},get active(){return p()},get completed(){return m()},get invalid(){return i()},get skippable(){return o()},get disabled(){return r()},get index(){return d()}},b={value:n,index:d,status:h,active:p,completed:m,invalid:i,skippable:o,disabled:r,blocked:g,triggerDisabled:_,state:v},x=C(e,`value`,`disabled`,`completed`,`invalid`,`ref`);return f(he,{value:b,get children(){return f(N,y({defaultTag:`div`,state:v,role:`listitem`,get"data-status"(){return h()},get"data-active"(){return p()},get"data-completed"(){return m()},get"data-invalid"(){return i()},get"data-skippable"(){return o()},get"data-disabled"(){return r()},get"data-orientation"(){return t.orientation()},get"data-index"(){return a(()=>d()>=0)()?d():void 0}},x,{ref:[e.ref,e=>c(e)]}))}})}function H(e){let t=L(),n=me(),r=B(),i=()=>!!(e.disabled||r.triggerDisabled()),a=()=>e.nativeButton??!0,o=F(()=>e.id??`${t.id()}-trigger-${String(r.value())}`,`stepper-trigger`),[s,l]=S(null),d={element:()=>s()??void 0,disabled:i,id:o,value:r.value};u(()=>s(),e=>{if(e)return n.registerCompositeItem(d)});let p=!1,m=!1,g;h(()=>{g?.(),g=void 0});let _=M({disabled:i,nativeButton:a,focusableWhenDisabled:()=>!0,tabIndex:()=>(e.tabindex===!1?void 0:e.tabindex)??n.getItemTabIndex(d),type:()=>e.type}),v=e=>{_.handleClick(e,e=>{if(c(r.active))return;let n=e.currentTarget instanceof Element?e.currentTarget:void 0;t.requestValueChange(c(r.value),I(j.triggerPress,e,n))})},b=e=>{if(!c(i)){let e=c(n.compositeItems).indexOf(d);e>-1&&n.setActiveIndex(e)}if(!(c(r.active)||c(i))&&c(t.activateOnFocus)&&(!p||m)){let n=e.currentTarget instanceof Element?e.currentTarget:void 0;t.requestValueChange(c(r.value),I(j.keyboard,e,n))}},x=e=>{if(c(r.active)||c(i))return;p=!0,m=e.button===0;let t=e.currentTarget instanceof Node?e.currentTarget.ownerDocument??document:document;g?.();let n=()=>{p=!1,m=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n),g=void 0};t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n),g=n},w={get orientation(){return t.orientation()},get status(){return r.status()},get active(){return r.active()},get completed(){return r.completed()},get invalid(){return r.invalid()},get disabled(){return i()},get index(){return r.index()}},T=C(e,`disabled`,`nativeButton`,`id`,`type`,`tabindex`,`ref`,`onClick`,`onFocus`,`onPointerDown`,`onKeyDown`,`onKeyUp`);return f(N,y({defaultTag:`button`,state:w,get id(){return o()},get type(){return _.type()},get role(){return _.role()},get disabled(){return _.disabled()},get"aria-current"(){return r.active()?`step`:void 0},get"aria-controls"(){return t.getContentIdByValue(r.value())},get"aria-disabled"(){return _.ariaDisabled()},get"aria-invalid"(){return r.invalid()?`true`:void 0},get tabindex(){return _.tabIndex()},get"data-status"(){return r.status()},get"data-active"(){return r.active()},get"data-completed"(){return r.completed()},get"data-invalid"(){return r.invalid()},get"data-disabled"(){return _.dataDisabled()},get"data-orientation"(){return t.orientation()}},T,{ref:[e.ref,e=>l(e)],get onClick(){return P(e.onClick,v)},get onFocus(){return P(e.onFocus,b)},get onPointerDown(){return P(e.onPointerDown,x)},get onKeyDown(){return P(e.onKeyDown,_.handleKeyDown)},get onKeyUp(){return P(e.onKeyUp,_.handleKeyUp)}}))}function U(e){let t=L(),n=B(),r=C(e,`ref`);return f(N,y({defaultTag:`span`,get state(){return n.state},get"data-status"(){return n.status()},get"data-active"(){return n.active()},get"data-completed"(){return n.completed()},get"data-invalid"(){return n.invalid()},get"data-disabled"(){return n.disabled()},get"data-orientation"(){return t.orientation()}},r,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}function W(e){let t=B(),n=C(e,`ref`);return f(N,y({defaultTag:`span`,get state(){return t.state}},n,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}function G(e){let t=B(),n=C(e,`ref`);return f(N,y({defaultTag:`span`,get state(){return t.state}},n,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}function K(e){let t=L(),n=B(!0),r=()=>e.completed===void 0?n?n.completed():!1:!!e.completed,i=()=>n?n.disabled():t.disabled(),a={get completed(){return r()},get orientation(){return t.orientation()},get disabled(){return i()}},o=C(e,`completed`,`ref`);return f(N,y({defaultTag:`div`,state:a,"aria-hidden":`true`,get"data-completed"(){return r()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return i()}},o,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}function q(e){let t=L(),n=F(()=>e.id??`${t.id()}-content-${String(e.value)}`,`stepper-content`),r=()=>Object.is(e.value,t.value()),i=()=>!r(),o=()=>!!e.keepMounted,s=()=>o()||r(),c=()=>t.getStatusByValue(e.value);u(()=>({contentId:n(),stepValue:e.value,shouldRegister:s()}),({contentId:e,stepValue:n,shouldRegister:r})=>{if(r&&e)return t.registerMountedContent(n,e)});let l={get hidden(){return i()},get orientation(){return t.orientation()},get status(){return c()},get active(){return r()}},d=C(e,`value`,`keepMounted`,`id`,`ref`);return a(()=>a(()=>!!s())()?f(N,y({defaultTag:`div`,state:l,role:`region`,get id(){return n()},get"aria-labelledby"(){return t.getTriggerIdByValue(e.value)},get hidden(){return i()},get"data-hidden"(){return i()},get"data-status"(){return c()},get"data-active"(){return r()},get"data-orientation"(){return t.orientation()}},d,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}})):void 0)}function J(e){let t=L(),n=i(()=>{let e=t.items(),n=t.activeIndex();if(!(n<=0))for(let t=n-1;t>=0;--t){let n=e[t];if(n&&!n.disabled())return n}}),r=()=>!!(e.disabled||t.disabled()||n()===void 0),a=M({disabled:r,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),o=e=>{a.handleClick(e,e=>{let r=c(n);if(!r)return;let i=e.currentTarget instanceof Element?e.currentTarget:void 0;t.requestValueChange(c(r.value),I(j.triggerPress,e,i))})},s={get disabled(){return r()},get orientation(){return t.orientation()}},l=C(e,`disabled`,`nativeButton`,`type`,`tabindex`,`ref`,`onClick`,`onKeyDown`,`onKeyUp`);return f(N,y({defaultTag:`button`,state:s,get type(){return a.type()},get role(){return a.role()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get tabindex(){return a.tabIndex()},get"data-disabled"(){return a.dataDisabled()},get"data-orientation"(){return t.orientation()}},l,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t},get onClick(){return P(e.onClick,o)},get onKeyDown(){return P(e.onKeyDown,a.handleKeyDown)},get onKeyUp(){return P(e.onKeyUp,a.handleKeyUp)}}))}function Y(e){let t=L(),n=i(()=>{let e=t.items(),n=t.activeIndex();if(!(n<0||n>=e.length-1))for(let t=n+1;t<e.length;t+=1){let n=e[t];if(n&&!n.disabled())return n}}),r=()=>!!(e.disabled||t.disabled()||n()===void 0),a=M({disabled:r,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),o=e=>{a.handleClick(e,e=>{let r=c(n);if(!r)return;let i=e.currentTarget instanceof Element?e.currentTarget:void 0;t.requestValueChange(c(r.value),I(j.triggerPress,e,i))})},s={get disabled(){return r()},get orientation(){return t.orientation()}},l=C(e,`disabled`,`nativeButton`,`type`,`tabindex`,`ref`,`onClick`,`onKeyDown`,`onKeyUp`);return f(N,y({defaultTag:`button`,state:s,get type(){return a.type()},get role(){return a.role()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get tabindex(){return a.tabIndex()},get"data-disabled"(){return a.dataDisabled()},get"data-orientation"(){return t.orientation()}},l,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t},get onClick(){return P(e.onClick,o)},get onKeyDown(){return P(e.onKeyDown,a.handleKeyDown)},get onKeyUp(){return P(e.onKeyUp,a.handleKeyUp)}}))}var ge=T(`<div class="h-1 w-full bg-neutral-200 dark:bg-neutral-800"><div class="h-full w-full origin-left scale-x-(--stepper-progress) bg-neutral-950 transition-transform duration-200 dark:bg-white">`),_e=T(`<div class="border border-neutral-300 bg-neutral-50 p-4 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">`),ve=T(`<div class="flex items-center justify-between gap-2"><!$><!/><!$><!/>`),ye=T(`<div class="flex flex-col"><!$><!/><!$><!/>`),be=T(`<span>`),xe=T(`<p class=m-0>`),Se=T(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=2 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 8.5 6.5 11.5 12.5 4.5">`),X=[{value:`account`,title:`Account`,description:`Set up login details`,content:`Choose your username and email address to create your workspace account.`},{value:`workspace`,title:`Workspace`,description:`Name your team`,content:`Pick a workspace name and default region for your projects.`},{value:`review`,title:`Review`,description:`Confirm and launch`,content:`Everything looks ready. Review your settings and finish onboarding.`}],Ce=`inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function we(){return f(R,{defaultValue:`account`,linear:!0,class:`w-full max-w-lg space-y-5`,get children(){return[_(ge),f(z,{class:`flex items-start`,get children(){return f(d,{each:X,children:(e,t)=>f(V,{get value(){return e.value},class:`flex flex-1 items-center last:flex-none`,get children(){return[f(H,{class:`group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed`,get children(){return[f(U,{class:`inline-flex size-8 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-600 transition-colors group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-400 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950`,render:(e,n)=>(()=>{var r=_(be);return o(r,e,!0),w(r,s((()=>{var e=a(()=>!!n.completed);return()=>e()?f(Te,{}):t()+1})())),v(),r})()}),(()=>{var t=_(ye),n=t.firstChild,[r,i]=g(n.nextSibling),a=r.nextSibling,[o,s]=g(a.nextSibling);return w(t,f(W,{class:`text-xs font-medium text-neutral-950 dark:text-white`,get children(){return e.title}}),r,i),w(t,f(G,{class:`hidden text-[11px] text-neutral-500 sm:block dark:text-neutral-400`,get children(){return e.description}}),o,s),t})()]}}),f(x,{get when(){return t()<X.length-1},get children(){return f(K,{class:`mx-2 mb-5 h-px flex-1 bg-neutral-300 transition-colors data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white`})}})]}})})}}),(()=>{var e=_(_e);return w(e,f(d,{each:X,children:e=>f(q,{get value(){return e.value},get children(){var t=_(xe);return w(t,s(()=>e.content)),t}})})),e})(),(()=>{var e=_(ve),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(J,{class:Ce,children:`Previous`}),n,r),w(e,f(Y,{class:`inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400`,children:`Next`}),a,o),e})()]}})}function Te(){return _(Se)}var Ee=T(`<div class="flex flex-col"><!$><!/><!$><!/>`),De=T(`<p class="m-0 font-medium text-neutral-950 dark:text-white">Review your details`),Oe=T(`<dl class="m-0 grid grid-cols-[80px_1fr] gap-y-1 text-neutral-700 dark:text-neutral-300"><dt class="text-neutral-500 dark:text-neutral-400">Email</dt><dd class="m-0 font-medium text-neutral-950 dark:text-white"></dd><dt class="text-neutral-500 dark:text-neutral-400">Username</dt><dd class="m-0 font-medium text-neutral-950 dark:text-white"></dd><dt class="text-neutral-500 dark:text-neutral-400">Bio</dt><dd class="m-0 font-medium text-neutral-950 dark:text-white">`),ke=T(`<div class="border border-neutral-300 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900"><!$><!/><!$><!/><!$><!/>`),Ae=T(`<div class="flex items-center justify-between gap-2"><!$><!/><!$><!/>`),je=T(`<span>`),Me=T(`<p class="m-0 text-xs text-neutral-600 dark:text-neutral-400">`),Ne=T(`<p class="m-0 border border-neutral-950 bg-white px-3 py-2 text-xs text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white">Submitted account for <span class=font-semibold></span>.`),Pe=T(`<svg width=12 height=12 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=2 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 8.5 6.5 11.5 12.5 4.5">`),Z=`h-8 w-full border border-neutral-950 bg-white px-2.5 text-xs font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 data-[invalid]:border-red-600 dark:border-white dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-400 dark:focus:outline-white dark:data-[invalid]:border-red-500`,Fe=`inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`,Ie=`inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400`,Q=`inline-flex size-7 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-600 transition-colors group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-400 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white`;function Le(){let e,[t,n]=S(`account`),[r,i]=S(``),[c,l]=S(``),[u,d]=S(``),[p,m]=S(null),[h,y]=S(null),b=t=>t===`account`?(e?.validate(`email`),e?.validate(`username`),r().includes(`@`)&&c().trim().length>=3):t!==`profile`||u().trim().length>0;return f(te,{class:`w-full max-w-lg`,actionsRef:t=>{e=t},onFormSubmit:e=>{y(e),m(null)},get children(){return f(R,{id:`onboarding-stepper`,linear:!0,get value(){return t()},onValueChange:e=>{n(e),y(null)},validateStep:b,canSkipStep:e=>e===`profile`,onStepInvalid:e=>{m(`Please fix the errors in the "${String(e)}" step.`)},onStepComplete:(e,t,n)=>{m(n?`Skipped optional "${String(e)}" step.`:null)},class:`space-y-5`,get children(){return[f(z,{class:`flex items-start`,get children(){return[f(V,{value:`account`,class:`flex flex-1 items-center`,get children(){return[f(H,{class:`group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none`,get children(){return[f(U,{class:Q,render:(e,t)=>(()=>{var n=_(je);return o(n,e,!0),w(n,s((()=>{var e=a(()=>!!t.completed);return()=>e()?f(Re,{}):t.invalid?`!`:`1`})())),v(),n})()}),f(W,{class:`text-xs font-medium text-neutral-950 dark:text-white`,children:`Account`})]}}),f(K,{class:`mx-2 mb-5 h-px flex-1 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white`})]}}),f(V,{value:`profile`,class:`flex flex-1 items-center`,get children(){return[f(H,{class:`group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50`,get children(){return[f(U,{class:Q,render:(e,t)=>(()=>{var n=_(je);return o(n,e,!0),w(n,f(x,{get when(){return t.completed},fallback:`2`,get children(){return f(Re,{})}})),v(),n})()}),(()=>{var e=_(Ee),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(W,{class:`text-xs font-medium text-neutral-950 dark:text-white`,children:`Profile`}),n,r),w(e,f(G,{class:`text-[11px] text-neutral-500 dark:text-neutral-400`,children:`Optional`}),a,o),e})()]}}),f(K,{class:`mx-2 mb-5 h-px flex-1 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white`})]}}),f(V,{value:`confirm`,class:`flex flex-none items-center`,get children(){return f(H,{class:`group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50`,get children(){return[f(U,{class:Q,children:`3`}),f(W,{class:`text-xs font-medium text-neutral-950 dark:text-white`,children:`Confirm`})]}})}})]}}),(()=>{var e=_(ke),t=e.firstChild,[n,a]=g(t.nextSibling),o=n.nextSibling,[p,h]=g(o.nextSibling),v=p.nextSibling,[y,b]=g(v.nextSibling);return w(e,f(q,{value:`account`,keepMounted:!0,class:`space-y-3`,get children(){return[f(O,{name:`email`,class:`flex flex-col items-start gap-1`,get children(){return[f(E,{class:`text-xs font-semibold text-neutral-950 dark:text-white`,children:`Email`}),f(D,{type:`email`,required:!0,get value(){return r()},onValueChange:e=>{i(e),m(null)},placeholder:`you@example.com`,class:Z}),f(A,{match:`valueMissing`,class:`text-xs text-red-700 dark:text-red-400`,children:`Email is required.`}),f(A,{match:`typeMismatch`,class:`text-xs text-red-700 dark:text-red-400`,children:`Enter a valid email address.`})]}}),f(O,{name:`username`,validate:e=>String(e??``).trim().length>=3?null:`Username must be at least 3 characters.`,class:`flex flex-col items-start gap-1`,get children(){return[f(E,{class:`text-xs font-semibold text-neutral-950 dark:text-white`,children:`Username`}),f(D,{required:!0,get value(){return c()},onValueChange:e=>{l(e),m(null)},placeholder:`subframe`,class:Z}),f(A,{class:`text-xs text-red-700 dark:text-red-400`})]}})]}}),n,a),w(e,f(q,{value:`profile`,keepMounted:!0,class:`space-y-2`,get children(){return f(O,{name:`bio`,class:`flex flex-col items-start gap-1`,get children(){return[f(E,{class:`text-xs font-semibold text-neutral-950 dark:text-white`,children:`Bio (optional)`}),f(D,{get value(){return u()},onValueChange:e=>{d(e),m(null)},placeholder:`Tell us about yourself`,class:Z}),f(k,{class:`text-xs text-neutral-500 dark:text-neutral-400`,children:`Leave empty and click Next to skip this step.`})]}})}}),p,h),w(e,f(q,{value:`confirm`,keepMounted:!0,class:`space-y-2 text-xs`,get children(){return[_(De),(()=>{var e=_(Oe),t=e.firstChild.nextSibling,n=t.nextSibling.nextSibling,i=n.nextSibling.nextSibling;return w(t,s(()=>r()||`-`)),w(n,s(()=>c()||`-`)),w(i,s(()=>u().trim()||`Skipped`)),e})()]}}),y,b),e})(),f(x,{get when(){return p()},children:e=>(()=>{var t=_(Me);return w(t,s(()=>e())),t})()}),f(x,{get when(){return h()},children:e=>(()=>{var t=_(Ne),n=t.firstChild.nextSibling;return w(n,s(()=>String(e().email))),t})()}),(()=>{var e=_(Ae),n=e.firstChild,[r,i]=g(n.nextSibling),o=r.nextSibling,[c,l]=g(o.nextSibling);return w(e,f(J,{class:Fe,children:`Previous`}),r,i),w(e,s((()=>{var e=a(()=>t()===`confirm`);return()=>e()?f(ee,{type:`submit`,class:Ie,children:`Submit`}):f(Y,{class:Ie,get children(){return t()===`profile`&&!u().trim()?`Skip`:`Next`}})})()),c,l),e})()]}})}})}function Re(){return _(Pe)}var ze=T(`<div class="flex flex-col"><!$><!/><!$><!/>`),Be=T(`<input type=email placeholder=you@example.com class="h-8 w-full border border-neutral-400 bg-white px-2.5 text-xs text-neutral-950 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:focus-visible:outline-white">`),Ve=T(`<div class="ml-3.5 flex gap-4 py-2"><!$><!/><!$><!/>`),He=T(`<span class="font-medium text-neutral-950 dark:text-white">`),Ue=T(`<div class="flex items-center gap-2 pt-1"><!$><!/><!$><!/>`),We=T(`<span>`),Ge=T(`<p class="m-0 text-xs text-red-600 dark:text-red-400">`),Ke=T(`<svg width=12 height=12 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=2 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 8.5 6.5 11.5 12.5 4.5">`);function qe(){let[e,t]=S(0),[n,r]=S(``),[i,c]=S(null);return f(R,{orientation:`vertical`,linear:!0,get value(){return e()},onValueChange:e=>{c(null),t(e)},validateStep:e=>e!==0||n().includes(`@`),onStepInvalid:()=>{c(`Enter a valid email address before continuing.`)},class:`w-full max-w-md space-y-4`,get children(){return[f(z,{class:`flex flex-col`,get children(){return[f(V,{value:0,class:`flex flex-col`,get children(){return[f(H,{class:`group flex items-start gap-3 text-left focus-visible:outline-none`,get children(){return[f(U,{class:`inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white`,render:(e,t)=>(()=>{var n=_(We);return o(n,e,!0),w(n,s((()=>{var e=a(()=>!!t.invalid);return()=>e()?`!`:a(()=>!!t.completed)()?f(Je,{}):`1`})())),v(),n})()}),(()=>{var e=_(ze),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(W,{class:`text-sm font-medium text-neutral-950 dark:text-white`,children:`Contact email`}),n,r),w(e,f(G,{class:`text-xs text-neutral-500 dark:text-neutral-400`,children:`Required before advancing to notifications`}),a,o),e})()]}}),(()=>{var e=_(Ve),t=e.firstChild,[a,o]=g(t.nextSibling),u=a.nextSibling,[d,p]=g(u.nextSibling);return w(e,f(K,{class:`w-px shrink-0 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white`}),a,o),w(e,f(q,{value:0,class:`flex-1 space-y-2 pb-2 pl-3`,get children(){return[(()=>{var e=_(Be);return e._$$input=e=>{r(e.currentTarget.value),i()&&c(null)},b(()=>n(),t=>{l(e,`value`,t)}),v(),e})(),f(x,{get when(){return i()},children:e=>(()=>{var t=_(Ge);return w(t,s(()=>e())),t})()})]}}),d,p),e})()]}}),f(V,{value:1,class:`flex flex-col`,get children(){return[f(H,{class:`group flex items-start gap-3 text-left focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50`,get children(){return[f(U,{class:`inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950`,get children(){return a(()=>a(()=>Number(e())>1)()?f(Je,{}):`2`)}}),(()=>{var e=_(ze),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(W,{class:`text-sm font-medium text-neutral-950 dark:text-white`,children:`Notifications`}),n,r),w(e,f(G,{class:`text-xs text-neutral-500 dark:text-neutral-400`,children:`Choose how you receive updates`}),a,o),e})()]}}),(()=>{var e=_(Ve),t=e.firstChild,[r,i]=g(t.nextSibling),a=r.nextSibling,[o,c]=g(a.nextSibling);return w(e,f(K,{class:`w-px shrink-0 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white`}),r,i),w(e,f(q,{value:1,class:`flex-1 pb-2 pl-3 text-xs text-neutral-600 dark:text-neutral-300`,get children(){return[`Updates will be sent to`,` `,(()=>{var e=_(He);return w(e,s(()=>n())),e})(),`.`]}}),o,c),e})()]}}),f(V,{value:2,class:`flex flex-col`,get children(){return[f(H,{class:`group flex items-start gap-3 text-left focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50`,get children(){return[f(U,{class:`inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950`,children:`3`}),(()=>{var e=_(ze),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(W,{class:`text-sm font-medium text-neutral-950 dark:text-white`,children:`Complete`}),n,r),w(e,f(G,{class:`text-xs text-neutral-500 dark:text-neutral-400`,children:`All steps verified`}),a,o),e})()]}}),f(q,{value:2,class:`pt-2 pl-10 text-xs text-neutral-600 dark:text-neutral-300`,get children(){return[`Setup complete for`,` `,(()=>{var e=_(He);return w(e,s(()=>n())),e})(),`.`]}})]}})]}}),(()=>{var e=_(Ue),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(J,{class:`inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`,children:`Back`}),n,r),w(e,f(Y,{class:`inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:not-data-[disabled]:bg-neutral-800 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400`,children:`Continue`}),a,o),e})()]}})}function Je(){return _(Ke)}m([`input`]);var $=ne(`# Stepper

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups the step list, step content panels, and navigation triggers.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| id | \`string\` | - | The \`id\` attribute for the root element, also used as a prefix for generated child trigger and content IDs. |
| value | \`StepperValue\` | - | The value of the currently active step. Use when the component is controlled. |
| defaultValue | \`StepperValue\` | \`0\` | The default active step value. Use when the component is uncontrolled. |
| onValueChange | \`((value: StepperValue, eventDetails: StepperRootChangeEventDetails) => void)\` | - | Callback invoked when the active step is about to change. Call \`eventDetails.cancel()\` to prevent the transition. |
| validateStep | \`((currentValue: StepperValue, nextValue: StepperValue) => boolean \\| Promise<boolean>)\` | - | Validation function executed before advancing forward from the current step. Return \`true\` (or a Promise resolving to \`true\`) to allow advancing, or \`false\` to fail validation. When validation returns \`false\` on a step where \`canSkipStep(currentValue)\` returns \`true\`, the step is skipped instead. |
| canSkipStep | \`((value: StepperValue) => boolean)\` | - | Predicate returning whether a step can be skipped. Skippable steps can be bypassed in \`linear\` mode or when \`validateStep\` returns \`false\`. |
| onStepInvalid | \`((value: StepperValue, eventDetails: StepperRootChangeEventDetails, error?: unknown) => void)\` | - | Callback invoked when \`validateStep\` returns \`false\` on a non-skippable step, or when \`validateStep\` throws/rejects. |
| onStepComplete | \`((value: StepperValue, eventDetails: StepperRootChangeEventDetails, skip: boolean) => void)\` | - | Callback invoked when a step is completed or skipped during a forward transition. \`skip\` is \`true\` when the step was skipped via \`canSkipStep\`, or \`false\` when completed normally. |
| linear | \`boolean\` | \`false\` | Whether to prevent jumping ahead to uncompleted steps. |
| orientation | \`StepperRootOrientation\` | \`'horizontal'\` | The component orientation (layout flow direction). |
| disabled | \`boolean\` | \`false\` | Whether the stepper and all its interactive controls should ignore user interaction. |
| loopFocus | \`boolean\` | \`true\` | Whether to loop keyboard focus back to the first or last step trigger when the end of the list is reached while using the arrow keys. |
| activateOnFocus | \`boolean\` | \`false\` | Whether to automatically activate a step when its trigger receives keyboard focus. Otherwise, steps are activated using \`Enter\`, \`Space\`, or pointer click. |
| class | \`ClassValue \\| ((state: StepperRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |
| data-disabled | - | Present when the stepper is disabled. |
| data-linear | - | Present when the stepper enforces linear progression. |

**Root CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --stepper-index | number | The zero-based index of the currently active step. |
| --stepper-count | number | The total number of registered steps. |
| --stepper-progress | number | The normalized completion progress ratio between \`0\` and \`1\`. |

### List

Container for the step headers that manages roving tabindex and arrow-key navigation.
Renders a \`<div>\` element with \`role="list"\`.

**List Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: StepperListState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperListState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperListState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**List Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |
| data-disabled | - | Present when the stepper is disabled. |
| data-linear | - | Present when the stepper enforces linear progression. |

### Item

Wraps a single step header, including its trigger, indicator, title, description, and optional separator.
Renders a \`<div>\` element with \`role="listitem"\`.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value* | \`StepperValue\` | - | The unique value that identifies this step. |
| disabled | \`boolean\` | \`false\` | Whether this step should ignore user interaction. |
| completed | \`boolean\` | - | Explicitly overrides whether this step is marked as completed. When omitted, steps positioned before the active step are automatically treated as completed. |
| invalid | \`boolean\` | - | Explicitly overrides whether this step is in an invalid / error state. When omitted, reflects validation errors tracked by \`Stepper.Root\`'s \`validateStep\` callback. |
| class | \`ClassValue \\| ((state: StepperItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperItemState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Item Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-status | 'completed' \\| 'active' \\| 'incomplete' | Indicates the current status of the step. |
| data-active | - | Present when the step is currently active. |
| data-completed | - | Present when the step is completed. |
| data-invalid | - | Present when the step is in an invalid state. |
| data-skippable | - | Present when the step can be skipped via \`Stepper.Root\`'s \`canSkipStep\` predicate. |
| data-disabled | - | Present when the step is disabled. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |

### Trigger

An interactive button that activates its enclosing step.
Renders a \`<button>\` element.

**Trigger Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether this trigger should ignore user interaction. |
| class | \`ClassValue \\| ((state: StepperTriggerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperTriggerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperTriggerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-status | 'completed' \\| 'active' \\| 'incomplete' | Indicates the current status of the step. |
| data-active | - | Present when the step is currently active. |
| data-completed | - | Present when the step is completed. |
| data-invalid | - | Present when the step is in an invalid state. |
| data-disabled | - | Present when the step trigger is disabled or blocked by linear progression. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |

### Indicator

Displays the step number, icon, or completion indicator inside a step item.
Renders a \`<span>\` element.

**Indicator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: StepperIndicatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperIndicatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperIndicatorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Indicator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-status | 'completed' \\| 'active' \\| 'incomplete' | Indicates the current status of the step. |
| data-active | - | Present when the step is currently active. |
| data-completed | - | Present when the step is completed. |
| data-invalid | - | Present when the step is in an invalid state. |
| data-disabled | - | Present when the step is disabled. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |

### Title

Displays the heading or label for a step.
Renders a \`<span>\` element.

**Title Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: StepperTitleState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperTitleState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperTitleState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Description

Displays supporting text or a subtitle for a step.
Renders a \`<span>\` element.

**Description Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: StepperDescriptionState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperDescriptionState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperDescriptionState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Separator

A decorative visual connector between adjacent steps.
Renders a \`<div>\` element with \`aria-hidden="true"\`.

**Separator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| completed | \`boolean\` | - | Explicitly overrides whether the separator reflects a completed state. When rendered inside a \`Stepper.Item\`, defaults to that item's \`completed\` state. |
| class | \`ClassValue \\| ((state: StepperSeparatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperSeparatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperSeparatorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Separator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-completed | - | Present when the associated step is completed. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |
| data-disabled | - | Present when the associated step or stepper is disabled. |

### Content

A content panel displayed when the corresponding step is active.
Renders a \`<div>\` element with \`role="region"\`.

**Content Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value* | \`StepperValue\` | - | The value of the step this content panel corresponds to. |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the HTML element mounted in the DOM while the panel is hidden. |
| class | \`ClassValue \\| ((state: StepperContentState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperContentState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperContentState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Content Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-hidden | - | Present when the step content panel is hidden. |
| data-status | 'completed' \\| 'active' \\| 'incomplete' | Indicates the current status of the corresponding step. |
| data-active | - | Present when the corresponding step is currently active. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |

### Previous

A button that navigates to the previous enabled step.
Automatically disabled when already on the first enabled step or when the stepper is disabled.
Renders a \`<button>\` element.

**Previous Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the button should ignore user interaction. |
| class | \`ClassValue \\| ((state: StepperPreviousState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperPreviousState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperPreviousState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Previous Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the previous button is disabled or at the first step. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |

### Next

A button that navigates to the next enabled step.
Automatically disabled when already on the last enabled step or when the stepper is disabled.
Renders a \`<button>\` element.

**Next Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the button should ignore user interaction. |
| class | \`ClassValue \\| ((state: StepperNextState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: StepperNextState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, StepperNextState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Next Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the next button is disabled or at the last step. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the stepper. |
`,[`Root`,`List`,`Item`,`Trigger`,`Indicator`,`Title`,`Description`,`Separator`,`Content`,`Previous`,`Next`]);function Ye(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Ze(`Demo`,!0),o||Ze(`CodeBlock`,!0),n(e,{children:[n(a.blockquote,{children:[`
`,n(a.p,{children:[t(a.strong,{children:`Note:`}),` Stepper is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,t(s,{preview:t(we,{}),title:`Stepper.tsx`,code:`import { Stepper } from '@subf/ui/stepper'
import { For, Show } from 'solid-js'

const STEPS = [
  {
    value: 'account',
    title: 'Account',
    description: 'Set up login details',
    content: 'Choose your username and email address to create your workspace account.',
  },
  {
    value: 'workspace',
    title: 'Workspace',
    description: 'Name your team',
    content: 'Pick a workspace name and default region for your projects.',
  },
  {
    value: 'review',
    title: 'Review',
    description: 'Confirm and launch',
    content: 'Everything looks ready. Review your settings and finish onboarding.',
  },
] as const

const NAV_BUTTON_CLASS =
  'inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'

export function StepperBasicDemo() {
  return (
    <Stepper.Root defaultValue="account" linear class="w-full max-w-lg space-y-5">
      <div class="h-1 w-full bg-neutral-200 dark:bg-neutral-800">
        <div class="h-full w-full origin-left scale-x-(--stepper-progress) bg-neutral-950 transition-transform duration-200 dark:bg-white" />
      </div>

      <Stepper.List class="flex items-start">
        <For each={STEPS}>
          {(step, idx) => (
            <Stepper.Item value={step.value} class="flex flex-1 items-center last:flex-none">
              <Stepper.Trigger class="group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed">
                <Stepper.Indicator
                  class="inline-flex size-8 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-600 transition-colors group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-400 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950"
                  render={(props, state) => (
                    <span {...props}>
                      <Show when={state.completed} fallback={idx() + 1}>
                        <CheckIcon />
                      </Show>
                    </span>
                  )}
                />
                <div class="flex flex-col">
                  <Stepper.Title class="text-xs font-medium text-neutral-950 dark:text-white">
                    {step.title}
                  </Stepper.Title>
                  <Stepper.Description class="hidden text-[11px] text-neutral-500 sm:block dark:text-neutral-400">
                    {step.description}
                  </Stepper.Description>
                </div>
              </Stepper.Trigger>
              <Show when={idx() < STEPS.length - 1}>
                <Stepper.Separator class="mx-2 mb-5 h-px flex-1 bg-neutral-300 transition-colors data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white" />
              </Show>
            </Stepper.Item>
          )}
        </For>
      </Stepper.List>

      <div class="border border-neutral-300 bg-neutral-50 p-4 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
        <For each={STEPS}>
          {(step) => (
            <Stepper.Content value={step.value}>
              <p class="m-0">{step.content}</p>
            </Stepper.Content>
          )}
        </For>
      </div>

      <div class="flex items-center justify-between gap-2">
        <Stepper.Previous class={NAV_BUTTON_CLASS}>Previous</Stepper.Previous>
        <Stepper.Next class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400">
          Next
        </Stepper.Next>
      </div>
    </Stepper.Root>
  )
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Stepper } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/stepper'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> STEPS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'account'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Account'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Set up login details'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content: </span><span class="__shiki_141hbl">'Choose your username and email address to create your workspace account.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'workspace'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Workspace'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Name your team'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content: </span><span class="__shiki_141hbl">'Pick a workspace name and default region for your projects.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'review'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Review'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Confirm and launch'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content: </span><span class="__shiki_141hbl">'Everything looks ready. Review your settings and finish onboarding.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StepperBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"account"</span><span class="__shiki_29s5v0"> linear</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-lg space-y-5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-1 w-full bg-neutral-200 dark:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full origin-left scale-x-(--stepper-progress) bg-neutral-950 transition-transform duration-200 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">STEPS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">step</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">idx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">step.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-1 items-center last:flex-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-8 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-600 transition-colors group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-400 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.completed</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">step.title</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"hidden text-[11px] text-neutral-500 sm:block dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">step.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1xjoh3"> STEPS</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Stepper.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-2 mb-5 h-px flex-1 bg-neutral-300 transition-colors data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border border-neutral-300 bg-neutral-50 p-4 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">STEPS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">step</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">step.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">step.content</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Previous&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Next</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M3.5 8.5 6.5 11.5 12.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Linear vs. non-linear flows`}),`: Set `,t(a.code,{children:`linear`}),` on `,t(a.code,{children:`Stepper.Root`}),` to prevent users from jumping ahead to uncompleted steps via `,t(a.code,{children:`Stepper.Trigger`}),` while still allowing backward navigation and `,t(a.code,{children:`Stepper.Next`}),` progression.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Built-in validation and skipping`}),`: Configure `,t(a.code,{children:`validateStep`}),` and `,t(a.code,{children:`canSkipStep`}),` on `,t(a.code,{children:`Stepper.Root`}),` together with `,t(a.code,{children:`onStepInvalid`}),` and `,t(a.code,{children:`onStepComplete`}),`. Failed steps automatically receive `,t(a.code,{children:`data-invalid`}),` and `,t(a.code,{children:`aria-invalid="true"`}),`, while skippable steps receive `,t(a.code,{children:`data-skippable`}),` and can be bypassed.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Deterministic IDs`}),`: Pass `,t(a.code,{children:`id`}),` to `,t(a.code,{children:`Stepper.Root`}),` to assign a predictable root ID and derive deterministic `,t(a.code,{children:`id`}),` attributes for child `,t(a.code,{children:`Stepper.Trigger`}),` and `,t(a.code,{children:`Stepper.Content`}),` elements.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Preserving form state across steps`}),`: Set `,t(a.code,{children:`keepMounted`}),` on `,t(a.code,{children:`Stepper.Content`}),` when integrating with `,t(a.code,{children:`Form`}),` and `,t(a.code,{children:`Field`}),` so hidden step controls stay mounted and participate in form submission.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Progress styling`}),`: Read `,t(a.code,{children:`--stepper-index`}),`, `,t(a.code,{children:`--stepper-count`}),`, and `,t(a.code,{children:`--stepper-progress`}),` on `,t(a.code,{children:`Stepper.Root`}),` to drive animated progress bars without duplicating state.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose them inside `,t(a.code,{children:`Stepper.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Stepper } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/stepper'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Stepper.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_1zt9fc">>1&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">>Account&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_1zt9fc">>Create login details&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_1zt9fc">>2&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">>Review&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Step 1 content&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Step 2 content&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.Previous</span><span class="__shiki_1zt9fc">>Previous&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.Next</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Stepper } from '@subf/ui/stepper'

export default () => (
  <Stepper.Root defaultValue={0}>
    <Stepper.List>
      <Stepper.Item value={0}>
        <Stepper.Trigger>
          <Stepper.Indicator>1</Stepper.Indicator>
          <Stepper.Title>Account</Stepper.Title>
          <Stepper.Description>Create login details</Stepper.Description>
        </Stepper.Trigger>
        <Stepper.Separator />
      </Stepper.Item>
      <Stepper.Item value={1}>
        <Stepper.Trigger>
          <Stepper.Indicator>2</Stepper.Indicator>
          <Stepper.Title>Review</Stepper.Title>
        </Stepper.Trigger>
      </Stepper.Item>
    </Stepper.List>

    <Stepper.Content value={0}>Step 1 content</Stepper.Content>
    <Stepper.Content value={1}>Step 2 content</Stepper.Content>

    <Stepper.Previous>Previous</Stepper.Previous>
    <Stepper.Next>Next</Stepper.Next>
  </Stepper.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`vertical-stepper-with-validation`,children:`Vertical stepper with validation`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`orientation="vertical"`}),`, `,t(a.code,{children:`validateStep`}),`, and `,t(a.code,{children:`onStepInvalid`}),` on `,t(a.code,{children:`Stepper.Root`}),` to block progression and mark the current step invalid until validation succeeds.`]}),`
`,t(s,{preview:t(qe,{}),title:`StepperVerticalValidation.tsx`,code:`import { Stepper } from '@subf/ui/stepper'
import type { StepperValue } from '@subf/ui/stepper'
import { Show, createSignal } from 'solid-js'

export function StepperVerticalValidationDemo() {
  const [step, setStep] = createSignal<StepperValue>(0)
  const [email, setEmail] = createSignal('')
  const [error, setError] = createSignal<string | null>(null)

  return (
    <Stepper.Root
      orientation="vertical"
      linear
      value={step()}
      onValueChange={(nextValue) => {
        setError(null)
        setStep(nextValue)
      }}
      validateStep={(currentValue) => {
        if (currentValue === 0) {
          return email().includes('@')
        }
        return true
      }}
      onStepInvalid={() => {
        setError('Enter a valid email address before continuing.')
      }}
      class="w-full max-w-md space-y-4"
    >
      <Stepper.List class="flex flex-col">
        <Stepper.Item value={0} class="flex flex-col">
          <Stepper.Trigger class="group flex items-start gap-3 text-left focus-visible:outline-none">
            <Stepper.Indicator
              class="inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white"
              render={(props, state) => (
                <span {...props}>
                  <Show when={state.invalid} fallback={state.completed ? <CheckIcon /> : '1'}>
                    !
                  </Show>
                </span>
              )}
            />
            <div class="flex flex-col">
              <Stepper.Title class="text-sm font-medium text-neutral-950 dark:text-white">
                Contact email
              </Stepper.Title>
              <Stepper.Description class="text-xs text-neutral-500 dark:text-neutral-400">
                Required before advancing to notifications
              </Stepper.Description>
            </div>
          </Stepper.Trigger>
          <div class="ml-3.5 flex gap-4 py-2">
            <Stepper.Separator class="w-px shrink-0 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white" />
            <Stepper.Content value={0} class="flex-1 space-y-2 pb-2 pl-3">
              <input
                type="email"
                value={email()}
                onInput={(e) => {
                  setEmail(e.currentTarget.value)
                  if (error()) {
                    setError(null)
                  }
                }}
                placeholder="you@example.com"
                class="h-8 w-full border border-neutral-400 bg-white px-2.5 text-xs text-neutral-950 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:focus-visible:outline-white"
              />
              <Show when={error()}>
                {(message) => <p class="m-0 text-xs text-red-600 dark:text-red-400">{message()}</p>}
              </Show>
            </Stepper.Content>
          </div>
        </Stepper.Item>

        <Stepper.Item value={1} class="flex flex-col">
          <Stepper.Trigger class="group flex items-start gap-3 text-left focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50">
            <Stepper.Indicator class="inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950">
              <Show when={Number(step()) > 1} fallback={'2'}>
                <CheckIcon />
              </Show>
            </Stepper.Indicator>
            <div class="flex flex-col">
              <Stepper.Title class="text-sm font-medium text-neutral-950 dark:text-white">
                Notifications
              </Stepper.Title>
              <Stepper.Description class="text-xs text-neutral-500 dark:text-neutral-400">
                Choose how you receive updates
              </Stepper.Description>
            </div>
          </Stepper.Trigger>
          <div class="ml-3.5 flex gap-4 py-2">
            <Stepper.Separator class="w-px shrink-0 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white" />
            <Stepper.Content
              value={1}
              class="flex-1 pb-2 pl-3 text-xs text-neutral-600 dark:text-neutral-300"
            >
              Updates will be sent to{' '}
              <span class="font-medium text-neutral-950 dark:text-white">{email()}</span>.
            </Stepper.Content>
          </div>
        </Stepper.Item>

        <Stepper.Item value={2} class="flex flex-col">
          <Stepper.Trigger class="group flex items-start gap-3 text-left focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50">
            <Stepper.Indicator class="inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950">
              3
            </Stepper.Indicator>
            <div class="flex flex-col">
              <Stepper.Title class="text-sm font-medium text-neutral-950 dark:text-white">
                Complete
              </Stepper.Title>
              <Stepper.Description class="text-xs text-neutral-500 dark:text-neutral-400">
                All steps verified
              </Stepper.Description>
            </div>
          </Stepper.Trigger>
          <Stepper.Content
            value={2}
            class="pt-2 pl-10 text-xs text-neutral-600 dark:text-neutral-300"
          >
            Setup complete for{' '}
            <span class="font-medium text-neutral-950 dark:text-white">{email()}</span>.
          </Stepper.Content>
        </Stepper.Item>
      </Stepper.List>

      <div class="flex items-center gap-2 pt-1">
        <Stepper.Previous class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600">
          Back
        </Stepper.Previous>
        <Stepper.Next class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:not-data-[disabled]:bg-neutral-800 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400">
          Continue
        </Stepper.Next>
      </div>
    </Stepper.Root>
  )
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Stepper } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/stepper'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { StepperValue } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/stepper'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StepperVerticalValidationDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">step</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setStep</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">StepperValue</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">email</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setEmail</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">error</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setError</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span></span>
<span class="line"><span class="__shiki_29s5v0">      linear</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextValue</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setStep</span><span class="__shiki_1zt9fc">(nextValue)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      validateStep</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">currentValue</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (currentValue </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span><span class="__shiki_27bdsv"> email</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'@'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1k5ro0">        return</span><span class="__shiki_1xjoh3"> true</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onStepInvalid</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Enter a valid email address before continuing.'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md space-y-4"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex items-start gap-3 text-left focus-visible:outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.invalid</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.completed </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /> </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> '1'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    !</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Contact email</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Required before advancing to notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-3.5 flex gap-4 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-px shrink-0 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex-1 space-y-2 pb-2 pl-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">input</span></span>
<span class="line"><span class="__shiki_29s5v0">                type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"email"</span></span>
<span class="line"><span class="__shiki_29s5v0">                value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">email</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onInput</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">e</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setEmail</span><span class="__shiki_1zt9fc">(e.currentTarget.value)</span></span>
<span class="line"><span class="__shiki_1k5ro0">                  if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">error</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_27bdsv">                    setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">                }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"you@example.com"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-full border border-neutral-400 bg-white px-2.5 text-xs text-neutral-950 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">error</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">message</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-xs text-red-600 dark:text-red-400"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">message</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex items-start gap-3 text-left focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">Number</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">()) </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">'2'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Choose how you receive updates</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-3.5 flex gap-4 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-px shrink-0 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span></span>
<span class="line"><span class="__shiki_29s5v0">              value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex-1 pb-2 pl-3 text-xs text-neutral-600 dark:text-neutral-300"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Updates will be sent to</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">email</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">>.</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex items-start gap-3 text-left focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              3</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Complete</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                All steps verified</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span></span>
<span class="line"><span class="__shiki_29s5v0">            value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"pt-2 pl-10 text-xs text-neutral-600 dark:text-neutral-300"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Setup complete for</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">email</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">>.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 pt-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Back</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:not-data-[disabled]:bg-neutral-800 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Continue</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M3.5 8.5 6.5 11.5 12.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`form-and-field-integration`,children:`Form and Field integration`}),`
`,n(a.p,{children:[`Combine `,t(a.code,{children:`Stepper`}),` with `,t(a.code,{children:`Form`}),` and `,t(a.code,{children:`Field`}),` using `,t(a.code,{children:`keepMounted`}),` on `,t(a.code,{children:`Stepper.Content`}),`, `,t(a.code,{children:`validateStep`}),`, `,t(a.code,{children:`canSkipStep`}),`, `,t(a.code,{children:`onStepInvalid`}),`, and `,t(a.code,{children:`onStepComplete`}),` to build multi-step forms with optional steps.`]}),`
`,t(s,{preview:t(Le,{}),title:`StepperForm.tsx`,code:`import { Button } from '@subf/ui/button'
import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import type { FormActions, FormValues } from '@subf/ui/form'
import { Stepper } from '@subf/ui/stepper'
import type { StepperValue } from '@subf/ui/stepper'
import { Show, createSignal } from 'solid-js'

const INPUT_CLASS =
  'h-8 w-full border border-neutral-950 bg-white px-2.5 text-xs font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 data-[invalid]:border-red-600 dark:border-white dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-400 dark:focus:outline-white dark:data-[invalid]:border-red-500'

const SECONDARY_BUTTON_CLASS =
  'inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'

const PRIMARY_BUTTON_CLASS =
  'inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400'

const INDICATOR_CLASS =
  'inline-flex size-7 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-600 transition-colors group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-400 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white'

export function StepperFormDemo() {
  let formActions: FormActions | undefined

  const [step, setStep] = createSignal<StepperValue>('account')
  const [email, setEmail] = createSignal('')
  const [username, setUsername] = createSignal('')
  const [bio, setBio] = createSignal('')
  const [statusMessage, setStatusMessage] = createSignal<string | null>(null)
  const [submitted, setSubmitted] = createSignal<FormValues | null>(null)

  const validateStep = (currentValue: StepperValue): boolean => {
    if (currentValue === 'account') {
      formActions?.validate('email')
      formActions?.validate('username')
      return email().includes('@') && username().trim().length >= 3
    }
    if (currentValue === 'profile') {
      return bio().trim().length > 0
    }
    return true
  }

  return (
    <Form
      class="w-full max-w-lg"
      actionsRef={(actions) => {
        formActions = actions
      }}
      onFormSubmit={(formValues) => {
        setSubmitted(formValues)
        setStatusMessage(null)
      }}
    >
      <Stepper.Root
        id="onboarding-stepper"
        linear
        value={step()}
        onValueChange={(nextValue) => {
          setStep(nextValue)
          setSubmitted(null)
        }}
        validateStep={validateStep}
        canSkipStep={(value) => value === 'profile'}
        onStepInvalid={(failedStep) => {
          setStatusMessage(\`Please fix the errors in the "\${String(failedStep)}" step.\`)
        }}
        onStepComplete={(completedStep, _details, skip) => {
          if (skip) {
            setStatusMessage(\`Skipped optional "\${String(completedStep)}" step.\`)
          } else {
            setStatusMessage(null)
          }
        }}
        class="space-y-5"
      >
        <Stepper.List class="flex items-start">
          <Stepper.Item value="account" class="flex flex-1 items-center">
            <Stepper.Trigger class="group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none">
              <Stepper.Indicator
                class={INDICATOR_CLASS}
                render={(props, state) => (
                  <span {...props}>
                    <Show when={state.completed} fallback={state.invalid ? '!' : '1'}>
                      <CheckIcon />
                    </Show>
                  </span>
                )}
              />
              <Stepper.Title class="text-xs font-medium text-neutral-950 dark:text-white">
                Account
              </Stepper.Title>
            </Stepper.Trigger>
            <Stepper.Separator class="mx-2 mb-5 h-px flex-1 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white" />
          </Stepper.Item>

          <Stepper.Item value="profile" class="flex flex-1 items-center">
            <Stepper.Trigger class="group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50">
              <Stepper.Indicator
                class={INDICATOR_CLASS}
                render={(props, state) => (
                  <span {...props}>
                    <Show when={state.completed} fallback="2">
                      <CheckIcon />
                    </Show>
                  </span>
                )}
              />
              <div class="flex flex-col">
                <Stepper.Title class="text-xs font-medium text-neutral-950 dark:text-white">
                  Profile
                </Stepper.Title>
                <Stepper.Description class="text-[11px] text-neutral-500 dark:text-neutral-400">
                  Optional
                </Stepper.Description>
              </div>
            </Stepper.Trigger>
            <Stepper.Separator class="mx-2 mb-5 h-px flex-1 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white" />
          </Stepper.Item>

          <Stepper.Item value="confirm" class="flex flex-none items-center">
            <Stepper.Trigger class="group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50">
              <Stepper.Indicator class={INDICATOR_CLASS}>3</Stepper.Indicator>
              <Stepper.Title class="text-xs font-medium text-neutral-950 dark:text-white">
                Confirm
              </Stepper.Title>
            </Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>

        <div class="border border-neutral-300 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
          <Stepper.Content value="account" keepMounted class="space-y-3">
            <Field.Root name="email" class="flex flex-col items-start gap-1">
              <Field.Label class="text-xs font-semibold text-neutral-950 dark:text-white">
                Email
              </Field.Label>
              <Field.Control
                type="email"
                required
                value={email()}
                onValueChange={(value) => {
                  setEmail(value)
                  setStatusMessage(null)
                }}
                placeholder="you@example.com"
                class={INPUT_CLASS}
              />
              <Field.Error match="valueMissing" class="text-xs text-red-700 dark:text-red-400">
                Email is required.
              </Field.Error>
              <Field.Error match="typeMismatch" class="text-xs text-red-700 dark:text-red-400">
                Enter a valid email address.
              </Field.Error>
            </Field.Root>

            <Field.Root
              name="username"
              validate={(val) =>
                String(val ?? '').trim().length >= 3
                  ? null
                  : 'Username must be at least 3 characters.'
              }
              class="flex flex-col items-start gap-1"
            >
              <Field.Label class="text-xs font-semibold text-neutral-950 dark:text-white">
                Username
              </Field.Label>
              <Field.Control
                required
                value={username()}
                onValueChange={(value) => {
                  setUsername(value)
                  setStatusMessage(null)
                }}
                placeholder="subframe"
                class={INPUT_CLASS}
              />
              <Field.Error class="text-xs text-red-700 dark:text-red-400" />
            </Field.Root>
          </Stepper.Content>

          <Stepper.Content value="profile" keepMounted class="space-y-2">
            <Field.Root name="bio" class="flex flex-col items-start gap-1">
              <Field.Label class="text-xs font-semibold text-neutral-950 dark:text-white">
                Bio (optional)
              </Field.Label>
              <Field.Control
                value={bio()}
                onValueChange={(value) => {
                  setBio(value)
                  setStatusMessage(null)
                }}
                placeholder="Tell us about yourself"
                class={INPUT_CLASS}
              />
              <Field.Description class="text-xs text-neutral-500 dark:text-neutral-400">
                Leave empty and click Next to skip this step.
              </Field.Description>
            </Field.Root>
          </Stepper.Content>

          <Stepper.Content value="confirm" keepMounted class="space-y-2 text-xs">
            <p class="m-0 font-medium text-neutral-950 dark:text-white">Review your details</p>
            <dl class="m-0 grid grid-cols-[80px_1fr] gap-y-1 text-neutral-700 dark:text-neutral-300">
              <dt class="text-neutral-500 dark:text-neutral-400">Email</dt>
              <dd class="m-0 font-medium text-neutral-950 dark:text-white">{email() || '-'}</dd>
              <dt class="text-neutral-500 dark:text-neutral-400">Username</dt>
              <dd class="m-0 font-medium text-neutral-950 dark:text-white">{username() || '-'}</dd>
              <dt class="text-neutral-500 dark:text-neutral-400">Bio</dt>
              <dd class="m-0 font-medium text-neutral-950 dark:text-white">
                {bio().trim() || 'Skipped'}
              </dd>
            </dl>
          </Stepper.Content>
        </div>

        <Show when={statusMessage()}>
          {(message) => (
            <p class="m-0 text-xs text-neutral-600 dark:text-neutral-400">{message()}</p>
          )}
        </Show>

        <Show when={submitted()}>
          {(values) => (
            <p class="m-0 border border-neutral-950 bg-white px-3 py-2 text-xs text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white">
              Submitted account for <span class="font-semibold">{String(values().email)}</span>.
            </p>
          )}
        </Show>

        <div class="flex items-center justify-between gap-2">
          <Stepper.Previous class={SECONDARY_BUTTON_CLASS}>Previous</Stepper.Previous>
          <Show
            when={step() === 'confirm'}
            fallback={
              <Stepper.Next class={PRIMARY_BUTTON_CLASS}>
                {step() === 'profile' && !bio().trim() ? 'Skip' : 'Next'}
              </Stepper.Next>
            }
          >
            <Button type="submit" class={PRIMARY_BUTTON_CLASS}>
              Submit
            </Button>
          </Show>
        </div>
      </Stepper.Root>
    </Form>
  )
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { FormActions, FormValues } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Stepper } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/stepper'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { StepperValue } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/stepper'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> INPUT_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'h-8 w-full border border-neutral-950 bg-white px-2.5 text-xs font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 data-[invalid]:border-red-600 dark:border-white dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-400 dark:focus:outline-white dark:data-[invalid]:border-red-500'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SECONDARY_BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> PRIMARY_BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> INDICATOR_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-7 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-600 transition-colors group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-400 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StepperFormDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> formActions</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> FormActions</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">step</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setStep</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">StepperValue</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_141hbl">'account'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">email</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setEmail</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">username</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setUsername</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">bio</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setBio</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">statusMessage</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setStatusMessage</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">submitted</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSubmitted</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FormValues</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> validateStep</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">currentValue</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> StepperValue</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1k5ro0"> =></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (currentValue </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'account'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      formActions?.</span><span class="__shiki_27bdsv">validate</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'email'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      formActions?.</span><span class="__shiki_27bdsv">validate</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'username'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_27bdsv"> email</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'@'</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_27bdsv"> username</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> >=</span><span class="__shiki_1xjoh3"> 3</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (currentValue </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'profile'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_27bdsv"> bio</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1xjoh3"> true</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-lg"</span></span>
<span class="line"><span class="__shiki_29s5v0">      actionsRef</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">actions</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        formActions </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> actions</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">formValues</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSubmitted</span><span class="__shiki_1zt9fc">(formValues)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Stepper.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"onboarding-stepper"</span></span>
<span class="line"><span class="__shiki_29s5v0">        linear</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextValue</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setStep</span><span class="__shiki_1zt9fc">(nextValue)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSubmitted</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        validateStep</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">validateStep</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        canSkipStep</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> value </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'profile'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onStepInvalid</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">failedStep</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">\`Please fix the errors in the "\${</span><span class="__shiki_27bdsv">String</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">failedStep</span><span class="__shiki_141hbl">)</span><span class="__shiki_141hbl">}" step.\`</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onStepComplete</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">completedStep</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">_details</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">skip</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          if</span><span class="__shiki_1zt9fc"> (skip) {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">\`Skipped optional "\${</span><span class="__shiki_27bdsv">String</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">completedStep</span><span class="__shiki_141hbl">)</span><span class="__shiki_141hbl">}" step.\`</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"space-y-5"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"account"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-1 items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">INDICATOR_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.completed</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.invalid </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> '!'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> '1'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Account</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-2 mb-5 h-px flex-1 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"profile"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-1 items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">INDICATOR_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.completed</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Profile</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-[11px] text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Optional</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-2 mb-5 h-px flex-1 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"confirm"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-none items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">INDICATOR_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>3&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Confirm</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border border-neutral-300 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"account"</span><span class="__shiki_29s5v0"> keepMounted</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"space-y-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"email"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-semibold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Email</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">                type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"email"</span></span>
<span class="line"><span class="__shiki_29s5v0">                required</span></span>
<span class="line"><span class="__shiki_29s5v0">                value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">email</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setEmail</span><span class="__shiki_1zt9fc">(value)</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">                }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"you@example.com"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">INPUT_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"valueMissing"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-red-700 dark:text-red-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Email is required.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"typeMismatch"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-red-700 dark:text-red-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Enter a valid email address.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">              name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span></span>
<span class="line"><span class="__shiki_29s5v0">              validate</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">val</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span></span>
<span class="line"><span class="__shiki_27bdsv">                String</span><span class="__shiki_1zt9fc">(val </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">).</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> >=</span><span class="__shiki_1xjoh3"> 3</span></span>
<span class="line"><span class="__shiki_1k5ro0">                  ?</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1k5ro0">                  :</span><span class="__shiki_141hbl"> 'Username must be at least 3 characters.'</span></span>
<span class="line"><span class="__shiki_1lq1vq">              }</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-semibold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Username</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">                required</span></span>
<span class="line"><span class="__shiki_29s5v0">                value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">username</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setUsername</span><span class="__shiki_1zt9fc">(value)</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">                }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"subframe"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">INPUT_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-red-700 dark:text-red-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"profile"</span><span class="__shiki_29s5v0"> keepMounted</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"space-y-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bio"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-semibold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Bio (optional)</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">                value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">bio</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setBio</span><span class="__shiki_1zt9fc">(value)</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">                }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Tell us about yourself"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">INPUT_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Leave empty and click Next to skip this step.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"confirm"</span><span class="__shiki_29s5v0"> keepMounted</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"space-y-2 text-xs"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">>Review your details&#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">dl</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 grid grid-cols-[80px_1fr] gap-y-1 text-neutral-700 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">dt</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">>Email&#x3C;/</span><span class="__shiki_2c0kud">dt</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">dd</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">email</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_141hbl"> '-'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">dd</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">dt</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">>Username&#x3C;/</span><span class="__shiki_2c0kud">dt</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">dd</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">username</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_141hbl"> '-'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">dd</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">dt</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">>Bio&#x3C;/</span><span class="__shiki_2c0kud">dt</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">dd</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_27bdsv">bio</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_141hbl"> 'Skipped'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">dd</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">dl</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">statusMessage</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">message</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">message</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">submitted</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 border border-neutral-950 bg-white px-3 py-2 text-xs text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Submitted account for &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-semibold"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">String</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">values</span><span class="__shiki_1zt9fc">().email)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">>.</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SECONDARY_BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Previous&#x3C;/</span><span class="__shiki_xbrvme">Stepper.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">            when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'confirm'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Stepper.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PRIMARY_BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'profile'</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_27bdsv">bio</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Skip'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Next'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            }</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PRIMARY_BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Submit</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M3.5 8.5 6.5 11.5 12.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`list`,children:`List`}),`
`,t($.List,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t($.Item,{}),`
`,t(a.h3,{id:`trigger`,children:`Trigger`}),`
`,t($.Trigger,{}),`
`,t(a.h3,{id:`indicator`,children:`Indicator`}),`
`,t($.Indicator,{}),`
`,t(a.h3,{id:`title`,children:`Title`}),`
`,t($.Title,{}),`
`,t(a.h3,{id:`description`,children:`Description`}),`
`,t($.Description,{}),`
`,t(a.h3,{id:`separator`,children:`Separator`}),`
`,t($.Separator,{}),`
`,t(a.h3,{id:`content`,children:`Content`}),`
`,t($.Content,{}),`
`,t(a.h3,{id:`previous`,children:`Previous`}),`
`,t($.Previous,{}),`
`,t(a.h3,{id:`next`,children:`Next`}),`
`,t($.Next,{})]})}function Xe(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Ye,e)})):Ye(e)}function Ze(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Qe=e=>t(Xe,Object.assign({frontmatter:et,headings:tt,routePath:`/components/stepper`,path:`components/stepper/index`},e)),$e={info:{title:`Stepper`,description:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`,section:`Components`},metadata:{title:`Stepper — @subf/ui`,description:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`,meta:[{property:`og:title`,content:`Stepper — @subf/ui`},{property:`og:description`,content:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`},{property:`og:url`,content:`https://ui.subf.dev/components/stepper`},{name:`twitter:title`,content:`Stepper — @subf/ui`},{name:`twitter:description`,content:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/stepper`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/stepper`},{rel:`alternate`,href:`/preview/feat-stepper/components/stepper.md`}]}},et={title:`Stepper`,description:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`,section:`Components`,package:`@subf/ui/stepper`},tt=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Vertical stepper with validation`,slug:`vertical-stepper-with-validation`},{depth:3,text:`Form and Field integration`,slug:`form-and-field-integration`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Indicator`,slug:`indicator`},{depth:3,text:`Title`,slug:`title`},{depth:3,text:`Description`,slug:`description`},{depth:3,text:`Separator`,slug:`separator`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Previous`,slug:`previous`},{depth:3,text:`Next`,slug:`next`}];export{Qe as default,et as frontmatter,tt as headings,$e as route};