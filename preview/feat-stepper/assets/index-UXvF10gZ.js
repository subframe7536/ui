import{a as e,o as t,s as n,t as r}from"./mdx-components-BPibZ2we.js";import{$ as i,D as a,I as o,M as s,Nt as c,P as l,Q as u,U as d,X as f,c as p,d as m,ft as h,g,h as _,j as v,lt as y,m as b,q as x,rt as S,ut as C,w,z as T}from"./base-BqWMJBv3.js";import{t as E}from"./createTypes-D-JHX9Tr.js";import{$ as ee,$n as D,Cr as O,Ht as k,Ut as A,ar as j,dr as M,er as N,gr as P,rr as F,un as te}from"./DocsLayout-B5lUJXx9.js";var[ne,I]=O(`StepperRoot`),re=`--stepper-index`,ie=`--stepper-count`,ae=`--stepper-progress`;function oe(e){return e!==null&&(typeof e==`object`||typeof e==`function`)&&typeof e.then==`function`}function L(e){let t=c(()=>e.defaultValue===void 0?0:e.defaultValue),n=P(()=>e.id,`stepper`),r=()=>e.orientation??`horizontal`,a=()=>!!e.disabled,o=()=>!!e.linear,s=()=>e.loopFocus??!0,l=()=>!!e.activateOnFocus,[u,d]=te({value:()=>e.value,defaultValue:()=>t}),m=A(),h=A(),[g,_]=S(new Map),[v,b]=S(new Set),x=0,w=i(()=>{let e=u();return m.items().findIndex(t=>Object.is(t.value(),e))}),T=()=>m.items().length,E=()=>{let e=T(),t=w();return e<=1?+(e===1&&t>=0):t<0?0:Math.max(0,Math.min(1,t/(e-1)))},ee=i(()=>{let e=new Map;for(let t of h.items()){let n=t.value();e.has(n)||e.set(n,t)}return e}),D=e=>v().has(e),O=t=>!!e.canSkip?.(t),k=e=>{b(t=>{if(t.has(e))return t;let n=new Set(t);return n.add(e),n})},j=e=>{b(t=>{if(!t.has(e))return t;let n=new Set(t);return n.delete(e),n})},N=(t,n,r)=>{if(c(()=>e.onValueChange?.(t,n)),!n.isCanceled){for(let t of r)c(()=>e.onSkip?.(t,n));d(()=>t)}},F={id:n,value:u,requestValueChange:(t,n)=>{if(c(a))return;let r=c(u);if(Object.is(r,t))return;let i=c(m.items),s=i.findIndex(e=>Object.is(c(e.value),r)),l=i.findIndex(e=>Object.is(c(e.value),t)),d=s>=0&&l>s,f=[];if(d){let t=c(o);for(let n=s+1;n<l;n+=1){let r=i[n];if(!r||c(r.disabled)||c(r.completed)===!0)continue;let a=c(r.value);if(c(()=>!!e.canSkip?.(a)))f.push(a);else if(t)return}}let p=++x,h=c(()=>e.validate);if(!d||!h){d&&j(r),N(t,n,f);return}let g=i=>{p===x&&!c(a)&&Object.is(c(u),r)&&(i?(j(r),N(t,n,f)):c(()=>!!e.canSkip?.(r))?(j(r),N(t,n,[r,...f])):(k(r),c(()=>e.onValidationError?.(r,n,void 0))))},_=t=>{p===x&&!c(a)&&Object.is(c(u),r)&&(k(r),c(()=>e.onValidationError?.(r,n,t)))};try{let e=c(()=>h(r,t));oe(e)?e.then(g,_):g(!!e)}catch(e){_(e)}},orientation:r,disabled:a,linear:o,loopFocus:s,activateOnFocus:l,isStepInvalid:D,isStepSkippable:O,items:m.items,registerItem:m.registerItem,getItemIndex:e=>m.items().indexOf(e),activeIndex:w,count:T,triggersCollection:h,getStatusByValue:e=>{if(Object.is(e,u()))return`active`;let t=m.items(),n=t.findIndex(t=>Object.is(t.value(),e));if(n<0)return`incomplete`;let r=t[n]?.completed();if(r!==void 0)return r?`completed`:`incomplete`;let i=w();return i>=0&&n<i?`completed`:`incomplete`},getContentIdByValue:e=>g().get(e),registerMountedContent:(e,t)=>(_(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{_(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})}),getTriggerIdByValue:e=>ee().get(e)?.id()},I={get orientation(){return r()},get disabled(){return a()},get linear(){return o()},get activeIndex(){return w()},get count(){return T()}},L=C(e,`id`,`value`,`defaultValue`,`onValueChange`,`validate`,`canSkip`,`onValidationError`,`onSkip`,`linear`,`orientation`,`disabled`,`loopFocus`,`activateOnFocus`,`ref`);return f(ne,{value:F,get children(){return f(M,y({defaultTag:`div`,state:I,get id(){return n()},get"data-orientation"(){return r()},get"data-disabled"(){return a()},get"data-linear"(){return o()},get baseStyle(){return{[re]:String(Math.max(0,w())),[ie]:String(T()),[ae]:String(E())}}},L,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}})}var[se,ce]=O(`StepperList`);function R(e){let t=I(),n=ee(),r=k({collection:t.triggersCollection,orientation:t.orientation,direction:n,loop:t.loopFocus,manageFocus:()=>!0,defaultActiveIndex:e=>{let n=t.value();return e.findIndex(e=>Object.is(e.value(),n)&&!e.disabled())}}),i=e=>{e.defaultPrevented||r.handleKeyDown(e)},a={registerCompositeItem:r.registerItem,getItemTabIndex:r.getItemTabIndex,activeIndex:r.activeIndex,setActiveIndex:r.setActiveIndex,compositeItems:r.items},o={get orientation(){return t.orientation()},get disabled(){return t.disabled()},get linear(){return t.linear()}},s=C(e,`ref`,`onKeyDown`);return f(se,{value:a,get children(){return f(M,y({defaultTag:`div`,state:o,role:`list`,get"aria-orientation"(){return t.orientation()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()},get"data-linear"(){return t.linear()}},s,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t},get onKeyDown(){return N(e.onKeyDown,i)}}))}})}var[le,z]=O(`StepperItem`);function B(e){let t=I(),n=()=>e.value,r=()=>!!(e.disabled||t.disabled()),i=()=>e.invalid===void 0?t.isStepInvalid(n()):!!e.invalid,o=()=>t.isStepSkippable(n()),[s,c]=S(null),l={element:()=>s()??void 0,value:n,disabled:r,completed:()=>e.completed,invalid:i};u(()=>s(),e=>{if(e)return t.registerItem(l)});let d=()=>t.getItemIndex(l),p=()=>Object.is(n(),t.value()),m=()=>{if(e.completed!==void 0)return!!e.completed;let n=t.activeIndex(),r=d();return n>=0&&r>=0&&r<n},h=()=>p()?`active`:m()?`completed`:`incomplete`,g=()=>{if(!t.linear())return!1;let e=t.activeIndex(),n=d();if(e<0||n<0||n<=e||m())return!1;let r=t.items();for(let i=e;i<n;i+=1){let e=r[i];if(!e||!(e.disabled()||e.completed()===!0||t.isStepSkippable(e.value())))return!0}return!1},_=()=>r()||g(),v={get orientation(){return t.orientation()},get status(){return h()},get active(){return p()},get completed(){return m()},get invalid(){return i()},get skippable(){return o()},get disabled(){return r()},get index(){return d()}},b={value:n,index:d,status:h,active:p,completed:m,invalid:i,skippable:o,disabled:r,blocked:g,triggerDisabled:_,state:v},x=C(e,`value`,`disabled`,`completed`,`invalid`,`ref`);return f(le,{value:b,get children(){return f(M,y({defaultTag:`div`,state:v,role:`listitem`,get"data-status"(){return h()},get"data-active"(){return p()},get"data-completed"(){return m()},get"data-invalid"(){return i()},get"data-skippable"(){return o()},get"data-disabled"(){return r()},get"data-orientation"(){return t.orientation()},get"data-index"(){return a(()=>d()>=0)()?d():void 0}},x,{ref:[e.ref,e=>c(e)]}))}})}function V(e){let t=I(),n=ce(),r=z(),i=()=>!!(e.disabled||r.triggerDisabled()),a=()=>e.nativeButton??!0,o=P(()=>e.id??`${t.id()}-trigger-${String(r.value())}`,`stepper-trigger`),[s,l]=S(null),d={element:()=>s()??void 0,disabled:i,id:o,value:r.value};u(()=>s(),e=>{if(e)return n.registerCompositeItem(d)});let p=!1,m=!1,g;h(()=>{g?.(),g=void 0});let _=j({disabled:i,nativeButton:a,focusableWhenDisabled:()=>!0,tabIndex:()=>(e.tabindex===!1?void 0:e.tabindex)??n.getItemTabIndex(d),type:()=>e.type}),v=e=>{_.handleClick(e,e=>{if(c(r.active))return;let n=e.currentTarget instanceof Element?e.currentTarget:void 0;t.requestValueChange(c(r.value),F(D.triggerPress,e,n))})},b=e=>{if(!c(i)){let e=c(n.compositeItems).indexOf(d);e>-1&&n.setActiveIndex(e)}if(!(c(r.active)||c(i))&&c(t.activateOnFocus)&&(!p||m)){let n=e.currentTarget instanceof Element?e.currentTarget:void 0;t.requestValueChange(c(r.value),F(D.keyboard,e,n))}},x=e=>{if(c(r.active)||c(i))return;p=!0,m=e.button===0;let t=e.currentTarget instanceof Node?e.currentTarget.ownerDocument??document:document;g?.();let n=()=>{p=!1,m=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n),g=void 0};t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n),g=n},w={get orientation(){return t.orientation()},get status(){return r.status()},get active(){return r.active()},get completed(){return r.completed()},get invalid(){return r.invalid()},get disabled(){return i()},get index(){return r.index()}},T=C(e,`disabled`,`nativeButton`,`id`,`type`,`tabindex`,`ref`,`onClick`,`onFocus`,`onPointerDown`,`onKeyDown`,`onKeyUp`);return f(M,y({defaultTag:`button`,state:w,get id(){return o()},get type(){return _.type()},get role(){return _.role()},get disabled(){return _.disabled()},get"aria-current"(){return r.active()?`step`:void 0},get"aria-controls"(){return t.getContentIdByValue(r.value())},get"aria-disabled"(){return _.ariaDisabled()},get"aria-invalid"(){return r.invalid()?`true`:void 0},get tabindex(){return _.tabIndex()},get"data-status"(){return r.status()},get"data-active"(){return r.active()},get"data-completed"(){return r.completed()},get"data-invalid"(){return r.invalid()},get"data-disabled"(){return _.dataDisabled()},get"data-orientation"(){return t.orientation()}},T,{ref:[e.ref,e=>l(e)],get onClick(){return N(e.onClick,v)},get onFocus(){return N(e.onFocus,b)},get onPointerDown(){return N(e.onPointerDown,x)},get onKeyDown(){return N(e.onKeyDown,_.handleKeyDown)},get onKeyUp(){return N(e.onKeyUp,_.handleKeyUp)}}))}function H(e){let t=I(),n=z(),r=C(e,`ref`);return f(M,y({defaultTag:`span`,get state(){return n.state},get"data-status"(){return n.status()},get"data-active"(){return n.active()},get"data-completed"(){return n.completed()},get"data-invalid"(){return n.invalid()},get"data-disabled"(){return n.disabled()},get"data-orientation"(){return t.orientation()}},r,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}function U(e){let t=z(),n=C(e,`ref`);return f(M,y({defaultTag:`span`,get state(){return t.state}},n,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}function W(e){let t=z(),n=C(e,`ref`);return f(M,y({defaultTag:`span`,get state(){return t.state}},n,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}function G(e){let t=I(),n=z(!0),r=()=>e.completed===void 0?n?n.completed():!1:!!e.completed,i=()=>n?n.disabled():t.disabled(),a={get completed(){return r()},get orientation(){return t.orientation()},get disabled(){return i()}},o=C(e,`completed`,`ref`);return f(M,y({defaultTag:`div`,state:a,"aria-hidden":`true`,get"data-completed"(){return r()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return i()}},o,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}}))}function K(e){let t=I(),n=P(()=>e.id??`${t.id()}-content-${String(e.value)}`,`stepper-content`),r=()=>Object.is(e.value,t.value()),i=()=>!r(),o=()=>!!e.keepMounted,s=()=>o()||r(),c=()=>t.getStatusByValue(e.value);u(()=>({contentId:n(),stepValue:e.value,shouldRegister:s()}),({contentId:e,stepValue:n,shouldRegister:r})=>{if(r&&e)return t.registerMountedContent(n,e)});let l={get hidden(){return i()},get orientation(){return t.orientation()},get status(){return c()},get active(){return r()}},d=C(e,`value`,`keepMounted`,`id`,`ref`);return a(()=>a(()=>!!s())()?f(M,y({defaultTag:`div`,state:l,role:`region`,get id(){return n()},get"aria-labelledby"(){return t.getTriggerIdByValue(e.value)},get hidden(){return i()},get"data-hidden"(){return i()},get"data-status"(){return c()},get"data-active"(){return r()},get"data-orientation"(){return t.orientation()}},d,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?p(n,t):e.ref=t}})):void 0)}var ue=T(`<div class="h-1 w-full bg-neutral-200 dark:bg-neutral-800"><div class="h-full w-full origin-left scale-x-(--stepper-progress) bg-neutral-950 transition-transform duration-200 dark:bg-white">`),de=T(`<div class="border border-neutral-300 bg-neutral-50 p-4 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">`),fe=T(`<div class="flex items-center justify-between gap-2"><!$><!/><!$><!/>`),pe=T(`<div class="flex flex-col"><!$><!/><!$><!/>`),me=T(`<span>`),he=T(`<p class=m-0>`),ge=T(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=2 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 8.5 6.5 11.5 12.5 4.5">`),q=[{value:`account`,title:`Account`,description:`Set up login details`,content:`Choose your username and email address to create your workspace account.`},{value:`workspace`,title:`Workspace`,description:`Name your team`,content:`Pick a workspace name and default region for your projects.`},{value:`review`,title:`Review`,description:`Confirm and launch`,content:`Everything looks ready. Review your settings and finish onboarding.`}],_e=`inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function ve(){return f(L,{defaultValue:`account`,linear:!0,class:`w-full max-w-lg space-y-5`,get children(){return[_(ue),f(R,{class:`flex items-start`,get children(){return f(d,{each:q,children:(e,t)=>f(B,{get value(){return e.value},class:`flex flex-1 items-center last:flex-none`,get children(){return[f(V,{class:`group flex flex-col items-center gap-1.5 text-center focus-visible:outline-none data-[disabled]:cursor-not-allowed`,get children(){return[f(H,{class:`inline-flex size-8 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-600 transition-colors group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-400 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950`,render:(e,n)=>(()=>{var r=_(me);return o(r,e,!0),w(r,s((()=>{var e=a(()=>!!n.completed);return()=>e()?f(ye,{}):t()+1})())),v(),r})()}),(()=>{var t=_(pe),n=t.firstChild,[r,i]=g(n.nextSibling),a=r.nextSibling,[o,s]=g(a.nextSibling);return w(t,f(U,{class:`text-xs font-medium text-neutral-950 dark:text-white`,get children(){return e.title}}),r,i),w(t,f(W,{class:`hidden text-[11px] text-neutral-500 sm:block dark:text-neutral-400`,get children(){return e.description}}),o,s),t})()]}}),f(x,{get when(){return t()<q.length-1},get children(){return f(G,{class:`mx-2 mb-5 h-px flex-1 bg-neutral-300 transition-colors data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white`})}})]}})})}}),(()=>{var e=_(de);return w(e,f(d,{each:q,children:e=>f(K,{get value(){return e.value},get children(){var t=_(he);return w(t,s(()=>e.content)),t}})})),e})(),(()=>{var e=_(fe),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(void 0,{class:_e,children:`Previous`}),n,r),w(e,f(void 0,{class:`inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400`,children:`Next`}),a,o),e})()]}})}function ye(){return _(ge)}var J=T(`<div class="flex flex-col"><!$><!/><!$><!/>`),be=T(`<input type=email placeholder=you@example.com class="h-8 w-full border border-neutral-400 bg-white px-2.5 text-xs text-neutral-950 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:focus-visible:outline-white">`),Y=T(`<div class="ml-3.5 flex gap-4 py-2"><!$><!/><!$><!/>`),X=T(`<span class="font-medium text-neutral-950 dark:text-white">`),xe=T(`<div class="flex items-center gap-2 pt-1"><!$><!/><!$><!/>`),Se=T(`<p class="m-0 text-xs text-red-600 dark:text-red-400">`),Ce=T(`<svg width=12 height=12 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=2 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 8.5 6.5 11.5 12.5 4.5">`);function we(){let[e,t]=S(0),[n,r]=S(``),[i,o]=S(null);return f(L,{orientation:`vertical`,linear:!0,get value(){return e()},onValueChange:(r,i)=>{e()===0&&Number(r)>0&&!n().includes(`@`)?(o(`Enter a valid email address before continuing.`),i.cancel()):(o(null),t(r))},class:`w-full max-w-md space-y-4`,get children(){return[f(R,{class:`flex flex-col`,get children(){return[f(B,{value:0,get invalid(){return!!i()},class:`flex flex-col`,get children(){return[f(V,{class:`group flex items-start gap-3 text-left focus-visible:outline-none`,get children(){return[f(H,{class:`inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white`,get children(){return a(()=>a(()=>!!i())()?`!`:a(()=>e()===0)()?`1`:f(Z,{}))}}),(()=>{var e=_(J),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(U,{class:`text-sm font-medium text-neutral-950 dark:text-white`,children:`Contact email`}),n,r),w(e,f(W,{class:`text-xs text-neutral-500 dark:text-neutral-400`,children:`Required before advancing to notifications`}),a,o),e})()]}}),(()=>{var e=_(Y),t=e.firstChild,[a,c]=g(t.nextSibling),u=a.nextSibling,[d,p]=g(u.nextSibling);return w(e,f(G,{class:`w-px shrink-0 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white`}),a,c),w(e,f(K,{value:0,class:`flex-1 space-y-2 pb-2 pl-3`,get children(){return[(()=>{var e=_(be);return e._$$input=e=>{r(e.currentTarget.value),i()&&o(null)},b(()=>n(),t=>{l(e,`value`,t)}),v(),e})(),f(x,{get when(){return i()},children:e=>(()=>{var t=_(Se);return w(t,s(()=>e())),t})()})]}}),d,p),e})()]}}),f(B,{value:1,class:`flex flex-col`,get children(){return[f(V,{class:`group flex items-start gap-3 text-left focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50`,get children(){return[f(H,{class:`inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950`,get children(){return a(()=>a(()=>Number(e())>1)()?f(Z,{}):`2`)}}),(()=>{var e=_(J),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(U,{class:`text-sm font-medium text-neutral-950 dark:text-white`,children:`Notifications`}),n,r),w(e,f(W,{class:`text-xs text-neutral-500 dark:text-neutral-400`,children:`Choose how you receive updates`}),a,o),e})()]}}),(()=>{var e=_(Y),t=e.firstChild,[r,i]=g(t.nextSibling),a=r.nextSibling,[o,c]=g(a.nextSibling);return w(e,f(G,{class:`w-px shrink-0 bg-neutral-300 data-[completed]:bg-neutral-950 dark:bg-neutral-700 dark:data-[completed]:bg-white`}),r,i),w(e,f(K,{value:1,class:`flex-1 pb-2 pl-3 text-xs text-neutral-600 dark:text-neutral-300`,get children(){return[`Updates will be sent to`,` `,(()=>{var e=_(X);return w(e,s(()=>n())),e})(),`.`]}}),o,c),e})()]}}),f(B,{value:2,class:`flex flex-col`,get children(){return[f(V,{class:`group flex items-start gap-3 text-left focus-visible:outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50`,get children(){return[f(H,{class:`inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950`,children:`3`}),(()=>{var e=_(J),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(U,{class:`text-sm font-medium text-neutral-950 dark:text-white`,children:`Complete`}),n,r),w(e,f(W,{class:`text-xs text-neutral-500 dark:text-neutral-400`,children:`All steps verified`}),a,o),e})()]}}),f(K,{value:2,class:`pt-2 pl-10 text-xs text-neutral-600 dark:text-neutral-300`,get children(){return[`Setup complete for`,` `,(()=>{var e=_(X);return w(e,s(()=>n())),e})(),`.`]}})]}})]}}),(()=>{var e=_(xe),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,o]=g(i.nextSibling);return w(e,f(void 0,{class:`inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`,children:`Back`}),n,r),w(e,f(void 0,{class:`inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:not-data-[disabled]:bg-neutral-800 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400`,children:`Continue`}),a,o),e})()]}})}function Z(){return _(Ce)}m([`input`]);var Q=E(`# Stepper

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
| validate | \`((currentValue: StepperValue, nextValue: StepperValue) => boolean \\| Promise<boolean>)\` | - | Validation function executed before advancing forward from the current step. Return \`true\` (or a Promise resolving to \`true\`) to allow advancing, or \`false\` to fail validation. When validation returns \`false\` on a step where \`canSkip(currentValue)\` returns \`true\`, the step is skipped instead. |
| canSkip | \`((value: StepperValue) => boolean)\` | - | Predicate returning whether a step can be skipped. Skippable steps can be bypassed in \`linear\` mode or when \`validate\` returns \`false\`. |
| onValidationError | \`((value: StepperValue, eventDetails: StepperRootChangeEventDetails, error?: unknown) => void)\` | - | Callback invoked when \`validate\` returns \`false\` on a non-skippable step, or when \`validate\` throws/rejects. |
| onSkip | \`((value: StepperValue, eventDetails: StepperRootChangeEventDetails) => void)\` | - | Callback invoked when a skippable step is skipped during a forward transition. |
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
| invalid | \`boolean\` | - | Explicitly overrides whether this step is in an invalid / error state. When omitted, reflects validation errors tracked by \`Stepper.Root\`'s \`validate\` callback. |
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
| data-skippable | - | Present when the step can be skipped via \`Stepper.Root\`'s \`canSkip\` predicate. |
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
`,[`Root`,`List`,`Item`,`Trigger`,`Indicator`,`Title`,`Description`,`Separator`,`Content`,`Previous`,`Next`]);function $(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Ee(`Demo`,!0),o||Ee(`CodeBlock`,!0),n(e,{children:[n(a.blockquote,{children:[`
`,n(a.p,{children:[t(a.strong,{children:`Note:`}),` Stepper is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,t(s,{preview:t(ve,{}),title:`Stepper.tsx`,code:`import { Stepper } from '@subf/ui/stepper'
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
        <Stepper.PrevTrigger class={NAV_BUTTON_CLASS}>Previous</Stepper.PrevTrigger>
        <Stepper.NextTrigger class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400">
          Next
        </Stepper.NextTrigger>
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
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Previous&#x3C;/</span><span class="__shiki_xbrvme">Stepper.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white select-none hover:not-data-[disabled]:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Next</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
`,n(a.li,{children:[t(a.strong,{children:`Linear vs. non-linear flows`}),`: Set `,t(a.code,{children:`linear`}),` on `,t(a.code,{children:`Stepper.Root`}),` to prevent users from jumping ahead to uncompleted steps via `,t(a.code,{children:`Stepper.Trigger`}),` while still allowing backward navigation and `,t(a.code,{children:`Stepper.NextTrigger`}),` progression.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Validation before advancing`}),`: Pass `,t(a.code,{children:`onValueChange`}),` to `,t(a.code,{children:`Stepper.Root`}),` and call `,t(a.code,{children:`eventDetails.cancel()`}),` when validation fails. Pair this with `,t(a.code,{children:`invalid`}),` on `,t(a.code,{children:`Stepper.Item`}),` to expose `,t(a.code,{children:`data-invalid`}),` and `,t(a.code,{children:`aria-invalid="true"`}),` for error styling.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Preserving form state across steps`}),`: Set `,t(a.code,{children:`keepMounted`}),` on `,t(a.code,{children:`Stepper.Content`}),` if inactive panels contain uncontrolled inputs or animations whose DOM state should be preserved while hidden.`]}),`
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
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.PrevTrigger</span><span class="__shiki_1zt9fc">>Previous&#x3C;/</span><span class="__shiki_xbrvme">Stepper.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.NextTrigger</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Stepper.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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

    <Stepper.PrevTrigger>Previous</Stepper.PrevTrigger>
    <Stepper.NextTrigger>Next</Stepper.NextTrigger>
  </Stepper.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`vertical-stepper-with-validation`,children:`Vertical stepper with validation`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`orientation="vertical"`}),`, `,t(a.code,{children:`invalid`}),` on `,t(a.code,{children:`Stepper.Item`}),`, and `,t(a.code,{children:`eventDetails.cancel()`}),` in `,t(a.code,{children:`onValueChange`}),` to block progression until the current step passes validation.`]}),`
`,t(s,{preview:t(we,{}),title:`StepperVerticalValidation.tsx`,code:`import { Stepper } from '@subf/ui/stepper'
import type { StepperRootChangeEventDetails, StepperValue } from '@subf/ui/stepper'
import { Show, createSignal } from 'solid-js'

export function StepperVerticalValidationDemo() {
  const [step, setStep] = createSignal<StepperValue>(0)
  const [email, setEmail] = createSignal('')
  const [error, setError] = createSignal<string | null>(null)

  const handleValueChange = (
    nextValue: StepperValue,
    eventDetails: StepperRootChangeEventDetails,
  ) => {
    if (step() === 0 && Number(nextValue) > 0 && !email().includes('@')) {
      setError('Enter a valid email address before continuing.')
      eventDetails.cancel()
      return
    }
    setError(null)
    setStep(nextValue)
  }

  return (
    <Stepper.Root
      orientation="vertical"
      linear
      value={step()}
      onValueChange={handleValueChange}
      class="w-full max-w-md space-y-4"
    >
      <Stepper.List class="flex flex-col">
        <Stepper.Item value={0} invalid={Boolean(error())} class="flex flex-col">
          <Stepper.Trigger class="group flex items-start gap-3 text-left focus-visible:outline-none">
            <Stepper.Indicator class="inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white">
              <Show when={error()} fallback={step() === 0 ? '1' : <CheckIcon />}>
                !
              </Show>
            </Stepper.Indicator>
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
        <Stepper.PrevTrigger class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600">
          Back
        </Stepper.PrevTrigger>
        <Stepper.NextTrigger class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:not-data-[disabled]:bg-neutral-800 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400">
          Continue
        </Stepper.NextTrigger>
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
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { StepperRootChangeEventDetails, StepperValue } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/stepper'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StepperVerticalValidationDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">step</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setStep</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">StepperValue</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">email</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setEmail</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">error</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setError</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> handleValueChange</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_2c9pt5">    nextValue</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> StepperValue</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_2c9pt5">    eventDetails</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> StepperRootChangeEventDetails</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_27bdsv"> Number</span><span class="__shiki_1zt9fc">(nextValue) </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_27bdsv">email</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'@'</span><span class="__shiki_1zt9fc">)) {</span></span>
<span class="line"><span class="__shiki_27bdsv">      setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Enter a valid email address before continuing.'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      eventDetails.</span><span class="__shiki_27bdsv">cancel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_27bdsv">    setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setStep</span><span class="__shiki_1zt9fc">(nextValue)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Stepper.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span></span>
<span class="line"><span class="__shiki_29s5v0">      linear</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleValueChange</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md space-y-4"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Stepper.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> invalid</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">Boolean</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">error</span><span class="__shiki_1zt9fc">())</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Stepper.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex items-start gap-3 text-left focus-visible:outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-7 shrink-0 items-center justify-center border border-neutral-400 bg-white text-xs font-medium text-neutral-700 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-neutral-950 data-[active]:border-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[completed]:border-neutral-950 data-[completed]:bg-neutral-950 data-[completed]:text-white data-[invalid]:border-red-600 data-[invalid]:bg-red-600 data-[invalid]:text-white dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-300 dark:group-focus-visible:outline-white dark:data-[active]:border-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[completed]:border-white dark:data-[completed]:bg-white dark:data-[completed]:text-neutral-950 dark:data-[invalid]:border-red-500 dark:data-[invalid]:bg-red-500 dark:data-[invalid]:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">error</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> '1'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                !</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Stepper.Indicator</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Back</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Stepper.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:not-data-[disabled]:bg-neutral-800 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:bg-neutral-400 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-200 dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:bg-neutral-600 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Continue</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Stepper.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(Q.Root,{}),`
`,t(a.h3,{id:`list`,children:`List`}),`
`,t(Q.List,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t(Q.Item,{}),`
`,t(a.h3,{id:`trigger`,children:`Trigger`}),`
`,t(Q.Trigger,{}),`
`,t(a.h3,{id:`indicator`,children:`Indicator`}),`
`,t(Q.Indicator,{}),`
`,t(a.h3,{id:`title`,children:`Title`}),`
`,t(Q.Title,{}),`
`,t(a.h3,{id:`description`,children:`Description`}),`
`,t(Q.Description,{}),`
`,t(a.h3,{id:`separator`,children:`Separator`}),`
`,t(Q.Separator,{}),`
`,t(a.h3,{id:`content`,children:`Content`}),`
`,t(Q.Content,{}),`
`,t(a.h3,{id:`prev-trigger`,children:`PrevTrigger`}),`
`,t(Q.PrevTrigger,{}),`
`,t(a.h3,{id:`next-trigger`,children:`NextTrigger`}),`
`,t(Q.NextTrigger,{})]})}function Te(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t($,e)})):$(e)}function Ee(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var De=e=>t(Te,Object.assign({frontmatter:ke,headings:Ae,routePath:`/components/stepper`,path:`components/stepper/index`},e)),Oe={info:{title:`Stepper`,description:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`,section:`Components`},metadata:{title:`Stepper — @subf/ui`,description:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`,meta:[{property:`og:title`,content:`Stepper — @subf/ui`},{property:`og:description`,content:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`},{property:`og:url`,content:`https://ui.subf.dev/components/stepper`},{name:`twitter:title`,content:`Stepper — @subf/ui`},{name:`twitter:description`,content:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/stepper`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/stepper`},{rel:`alternate`,href:`/preview/feat-stepper/components/stepper.md`}]}},ke={title:`Stepper`,description:`A headless multi-step wizard and progress primitive with linear progression, validation hooks, and roving keyboard navigation.`,section:`Components`,package:`@subf/ui/stepper`},Ae=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Vertical stepper with validation`,slug:`vertical-stepper-with-validation`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Indicator`,slug:`indicator`},{depth:3,text:`Title`,slug:`title`},{depth:3,text:`Description`,slug:`description`},{depth:3,text:`Separator`,slug:`separator`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`PrevTrigger`,slug:`prev-trigger`},{depth:3,text:`NextTrigger`,slug:`next-trigger`}];export{De as default,ke as frontmatter,Ae as headings,Oe as route};