import{$ as e,D as t,I as n,M as r,Ot as i,Y as a,at as o,g as s,h as c,j as l,ot as u,q as d,st as f,w as p,z as m}from"./base-DkqqqTY3.js";import{i as h,n as g,r as _,t as v}from"./mdx-CNRsa41O.js";import{t as ee}from"./useFieldValidation-CGFCliqc.js";import{n as te}from"./FieldsetRootContext-DTr60emP.js";import{t as y}from"./controllable-value-CEVK3T42.js";import{t as ne}from"./event-details-bAch4_7V.js";import{o as re,r as ie,t as ae}from"./form-reset-CqQt0Ike.js";import{a as b,i as x}from"./labelable-provider-B8LYTUox.js";import{t as oe}from"./reasons-9a1L_1WR.js";import{a as se,i as ce,t as le}from"./render-C4vmXNBA.js";import{n as S,r as ue,t as C}from"./CheckboxIndicator-BlWTL6hI.js";import{n as w}from"./createTypes-CDp_WRWC.js";var T=[];function E(t){let n=()=>t.allValues?.()??T,r={current:new Map},a=new Map,o=i(t.value),[s,c]=e(`mixed`),[l,u]=e(0),d=()=>n().length>0&&t.value().length===n().length,f=()=>t.value().length!==n().length&&t.value().length>0;return{getParentProps:()=>{l();let e=n().flatMap(e=>a.get(e)??T).join(` `)||void 0;return{indeterminate:f(),checked:d(),"aria-controls":e,onCheckedChange(e,a){let l=i(n),u=i(t.value),d=r.current,f=l.filter(e=>d.get(e)&&o.includes(e)),p=l.filter(e=>!d.get(e)||o.includes(e));if(o.length===p.length||o.length===0){t.onValueChange?.(u.length===p.length?f:p,a);return}let m=`mixed`,h=o,g=i(s);g===`mixed`?(m=`on`,h=p):g===`on`&&(m=`off`,h=f),t.onValueChange?.(h,a),a.isCanceled||c(m)}}},getChildProps:e=>({checked:t.value().includes(e),onCheckedChange(n,r){let a=i(t.value).slice();if(n)a.includes(e)||a.push(e);else{let t=a.indexOf(e);t!==-1&&a.splice(t,1)}t.onValueChange?.(a,r),r.isCanceled||(o=a,c(`mixed`))}}),registerChildId:(e,t)=>(a.set(e,(a.get(e)??T).concat(t)),u(e=>e+1),()=>{let n=(a.get(e)??T).filter(e=>e!==t);n.length===0?a.delete(e):a.set(e,n),u(e=>e+1)}),disabledStatesRef:r}}var D=[];function O(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function k(n){let r=re(!0),s=x(),c=ie(),l=te(!0),p=()=>!!(l?.disabled()||r.disabled()||n.disabled),m=()=>n.allValues,[h,g]=y({value:()=>n.value,defaultValue:()=>n.defaultValue??D,onChange:(e,t)=>n.onValueChange?.(e,t),equals:O}),_=(e,t)=>{g(e,t)},v=E({allValues:m,value:h,onValueChange:_});b({id:null});let S=se(()=>typeof n.id==`string`?n.id:void 0,`checkbox-group`),[C,w]=e(null),T=Symbol(`checkbox-group-control`),k={get current(){return r.validation.getInputControl()},set current(e){}},A=()=>{let e=i(h),t=c.elementRef.current;if(!t)return e;let n=new Set;for(let[e,i]of r.validation.registeredInputs)i.value!==void 0&&e.checked&&ee(e,t)&&n.add(i.value);return e.filter(e=>n.has(e))};a(()=>({enabled:!!r.name()&&!p(),id:S(),name:r.name(),value:h()}),({enabled:e,id:t,name:n,value:i})=>{e?r.registerFieldControl(T,{controlRef:k,id:t,name:n,getValue:A,value:i}):r.registerFieldControl(T,void 0)}),f(()=>{r.registerFieldControl(T,void 0)}),a(()=>h(),e=>{r.setFilled(e.length>0)});let j=i(h);a(()=>h(),e=>{if(O(j,e))return;j=e;let t=i(r.name);t&&c.clearErrors(t);let n=i(r.validityData).initialValue,a=Array.isArray(n)?n:D;r.setDirty(!O(e,a)),r.validation.change(e)}),ae(C,e=>{if(i(()=>n.value!==void 0))return;let t=i(()=>n.defaultValue??D),r=ne(oe.none,e);_(t,r),r.isCanceled&&e.preventDefault()});let M=()=>({...r.state(),disabled:p()}),N={allValues:m,value:h,setValue:_,parent:v,disabled:p,validation:r.validation,registerControlId:s.registerControlId},P=()=>typeof n[`aria-describedby`]==`string`?n[`aria-describedby`]:void 0,F=u(n,`allValues`,`class`,`defaultValue`,`disabled`,`id`,`onValueChange`,`render`,`style`,`value`,`ref`,`aria-labelledby`,`aria-describedby`);return d(ue,{value:N,get children(){return d(le,o({defaultTag:`div`,get render(){return n.render},get state(){return ce(M,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`])},get id(){return n.id},role:`group`,get"aria-labelledby"(){return n[`aria-labelledby`]??s.labelId()},get"aria-describedby"(){return s.getAriaDescribedBy(P())},get"data-disabled"(){return p()?``:void 0},get"data-valid"(){return M().valid===!0?``:void 0},get"data-invalid"(){return M().valid===!1?``:void 0},get"data-touched"(){return M().touched?``:void 0},get"data-dirty"(){return M().dirty?``:void 0},get"data-filled"(){return M().filled?``:void 0},get"data-focused"(){return M().focused?``:void 0}},F,{ref:[n.ref,e=>w(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(M()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(M()):n.style}}))}})}var A=m(`<div class="text-sm font-bold"id=checkbox-group-basic-caption>Apples`),j=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Fuji`),M=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Gala`),N=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Granny Smith`),P=m(`<svg><path d="m2.5 8.5 4 4 7-9">`),F=`flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function I(){return d(k,{"aria-labelledby":`checkbox-group-basic-caption`,defaultValue:[`fuji-apple`],class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[c(A),(()=>{var e=c(j),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{name:`apple`,value:`fuji-apple`,class:F,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(L,{})}})}}),n,r),e})(),(()=>{var e=c(M),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{name:`apple`,value:`gala-apple`,class:F,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(L,{})}})}}),n,r),e})(),(()=>{var e=c(N),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{name:`apple`,value:`granny-smith-apple`,class:F,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(L,{})}})}}),n,r),e})()]}})}function L(e){var t=c(P);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),l(),t}var R=m(`<label id=apples-caption class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Apples`),z=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Fuji`),B=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Gala`),V=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Granny Smith`),H=m(`<span>`),U=m(`<svg><path d="m2.5 8.5 4 4 7-9">`),de=m(`<svg><line x1=3 y1=12 x2=21 y2=12 stroke=currentColor vector-effect=non-scaling-stroke>`),fe=[`fuji-apple`,`gala-apple`,`granny-smith-apple`],W=`flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 data-[indeterminate]:bg-neutral-950 data-[indeterminate]:text-white dark:data-[indeterminate]:bg-white dark:data-[indeterminate]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function G(){let[i,a]=e([]);return d(k,{"aria-labelledby":`apples-caption`,get value(){return i()},onValueChange:e=>a(e),allValues:fe,class:`ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var e=c(R),i=e.firstChild,[a,o]=s(i.nextSibling);return p(e,d(S,{parent:!0,class:W,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,render:(e,i)=>(()=>{var a=c(H);return n(a,e,!0),p(a,r((()=>{var e=t(()=>!!i.indeterminate);return()=>e()?d(pe,{}):d(K,{})})())),l(),a})()})}}),a,o),e})(),(()=>{var e=c(z),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`fuji-apple`,class:W,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(K,{})}})}}),n,r),e})(),(()=>{var e=c(B),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`gala-apple`,class:W,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(K,{})}})}}),n,r),e})(),(()=>{var e=c(V),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`granny-smith-apple`,class:W,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(K,{})}})}}),n,r),e})()]}})}function K(e){var t=c(U);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),l(),t}function pe(e){var t=c(de);return n(t,[{width:`12`,height:`12`,viewBox:`0 0 24 24`,fill:`currentColor`,"stroke-width":`1`,class:`block`},e],!0),l(),t}var me=m(`<label id=permissions-caption class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>User Permissions`),he=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>View Dashboard`),ge=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Access Reports`),_e=m(`<label id=manage-users-caption class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Manage Users`),ve=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Create User`),ye=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Edit User`),be=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Delete User`),xe=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Assign Roles`),q=m(`<span>`),Se=m(`<svg><path d="m2.5 8.5 4 4 7-9">`),Ce=m(`<svg><line x1=3 y1=12 x2=21 y2=12 stroke=currentColor vector-effect=non-scaling-stroke>`),we=[`view-dashboard`,`manage-users`,`access-reports`],J=[`create-user`,`edit-user`,`delete-user`,`assign-roles`],Y=`flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 data-[indeterminate]:bg-neutral-950 data-[indeterminate]:text-white dark:data-[indeterminate]:bg-white dark:data-[indeterminate]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function Te(){let[i,a]=e([]),[o,u]=e([]);return d(k,{"aria-labelledby":`permissions-caption`,get value(){return i()},onValueChange:e=>{e.includes(`manage-users`)?u(J):o().length===J.length&&u([]),a(e)},allValues:we,class:`ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var e=c(me),i=e.firstChild,[a,u]=s(i.nextSibling);return p(e,d(S,{parent:!0,get indeterminate(){return t(()=>o().length>0)()&&o().length!==J.length},class:Y,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,render:(e,i)=>(()=>{var a=c(q);return n(a,e,!0),p(a,r((()=>{var e=t(()=>!!i.indeterminate);return()=>e()?d(Z,{}):d(X,{})})())),l(),a})()})}}),a,u),e})(),(()=>{var e=c(he),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`view-dashboard`,class:Y,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(X,{})}})}}),n,r),e})(),(()=>{var e=c(ge),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`access-reports`,class:Y,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(X,{})}})}}),n,r),e})(),d(k,{"aria-labelledby":`manage-users-caption`,get value(){return o()},onValueChange:e=>{e.length===J.length?a(e=>Array.from(new Set([...e,`manage-users`]))):a(e=>e.filter(e=>e!==`manage-users`)),u(e)},allValues:J,class:`ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var e=c(_e),i=e.firstChild,[a,o]=s(i.nextSibling);return p(e,d(S,{parent:!0,class:Y,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,render:(e,i)=>(()=>{var a=c(q);return n(a,e,!0),p(a,r((()=>{var e=t(()=>!!i.indeterminate);return()=>e()?d(Z,{}):d(X,{})})())),l(),a})()})}}),a,o),e})(),(()=>{var e=c(ve),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`create-user`,class:Y,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(X,{})}})}}),n,r),e})(),(()=>{var e=c(ye),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`edit-user`,class:Y,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(X,{})}})}}),n,r),e})(),(()=>{var e=c(be),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`delete-user`,class:Y,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(X,{})}})}}),n,r),e})(),(()=>{var e=c(xe),t=e.firstChild,[n,r]=s(t.nextSibling);return p(e,d(S,{value:`assign-roles`,class:Y,get children(){return d(C,{class:`flex data-[unchecked]:hidden`,get children(){return d(X,{})}})}}),n,r),e})()]}})]}})}function X(e){var t=c(Se);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),l(),t}function Z(e){var t=c(Ce);return n(t,[{width:`12`,height:`12`,viewBox:`0 0 24 24`,fill:`currentColor`,"stroke-width":`1`,class:`block`},e],!0),l(),t}var Ee=w(`# Checkbox Group

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### CheckboxGroup

Provides a shared state to a series of checkboxes.

**CheckboxGroup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value | \`Array<string>\` | - | Names of the checkboxes in the group that should be ticked. To render an uncontrolled checkbox group, use the \`defaultValue\` prop instead. |
| defaultValue | \`Array<string>\` | - | Names of the checkboxes in the group that should be initially ticked. To render a controlled checkbox group, use the \`value\` prop instead. |
| onValueChange | \`((value: Array<string>, eventDetails: CheckboxGroupChangeEventDetails) => void)\` | - | Event handler called when a checkbox in the group is ticked or unticked. |
| allValues | \`Array<string>\` | - | Names of all checkboxes in the group. Use this when creating a parent checkbox. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: CheckboxGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: CheckboxGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, CheckboxGroupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**CheckboxGroup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the checkbox group is disabled. |
`,`CheckboxGroup`);function Q(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`},h(),e.components),{CodeBlock:n,Demo:r}=t;return r||$(`Demo`,!0),n||$(`CodeBlock`,!0),_(v,{children:[g(r,{preview:g(I,{}),title:`CheckboxGroup.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CheckboxGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox-group'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> checkboxClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CheckboxGroupBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"checkbox-group-basic-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'fuji-apple'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"checkbox-group-basic-caption"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Apples</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"apple"</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fuji-apple"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Fuji</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"apple"</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"gala-apple"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Gala</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"apple"</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"granny-smith-apple"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Granny Smith</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'

const checkboxClass =
  'flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'

export function CheckboxGroupBasicDemo() {
  return (
    <CheckboxGroup
      aria-labelledby="checkbox-group-basic-caption"
      defaultValue={['fuji-apple']}
      class="flex flex-col items-start gap-1 text-neutral-950 dark:text-white"
    >
      <div class="text-sm font-bold" id="checkbox-group-basic-caption">
        Apples
      </div>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Checkbox.Root name="apple" value="fuji-apple" class={checkboxClass}>
          <Checkbox.Indicator class="flex data-[unchecked]:hidden">
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Fuji
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Checkbox.Root name="apple" value="gala-apple" class={checkboxClass}>
          <Checkbox.Indicator class="flex data-[unchecked]:hidden">
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Gala
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Checkbox.Root name="apple" value="granny-smith-apple" class={checkboxClass}>
          <Checkbox.Indicator class="flex data-[unchecked]:hidden">
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Granny Smith
      </label>
    </CheckboxGroup>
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
}`,lang:`tsx`,title:`CheckboxGroup.tsx`})}),`
`,g(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,_(t.p,{children:[`Checkbox Group is composed together with `,g(t.a,{href:`/components/checkbox`,children:`Checkbox`}),`. Import `,g(t.code,{children:`CheckboxGroup`}),` and wrap a set of `,g(t.code,{children:`Checkbox.Root`}),` components:`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CheckboxGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox-group'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> parent</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"a"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"b"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'

export default () => (
  <CheckboxGroup>
    <Checkbox.Root parent>
      <Checkbox.Indicator />
    </Checkbox.Root>
    <Checkbox.Root value="a">
      <Checkbox.Indicator />
    </Checkbox.Root>
    <Checkbox.Root value="b">
      <Checkbox.Indicator />
    </Checkbox.Root>
  </CheckboxGroup>
)`,lang:`tsx`,title:`Anatomy`}),`
`,g(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,_(t.ul,{children:[`
`,_(t.li,{children:[g(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using `,g(t.code,{children:`<label>`}),` elements, or the `,g(t.code,{children:`Field`}),` and `,g(t.code,{children:`Fieldset`}),` components. See `,g(t.a,{href:`#labeling-a-checkbox-group`,children:`Labeling a checkbox group`}),` and the `,g(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,g(t.h2,{id:`examples`,children:`Examples`}),`
`,g(t.h3,{id:`labeling-a-checkbox-group`,children:`Labeling a checkbox group`}),`
`,_(t.p,{children:[`Label the group with `,g(t.code,{children:`aria-labelledby`}),` and a sibling label element:`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">>Allowed network protocols&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div id="protocols-label">Allowed network protocols</div>
<CheckboxGroup aria-labelledby="protocols-label">{/* ... */}</CheckboxGroup>`,lang:`tsx`,title:`Using aria-labelledby to label a checkbox group`}),`
`,_(t.p,{children:[`An enclosing `,g(t.code,{children:`<label>`}),` is the simplest labeling pattern for each checkbox:`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"http"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  HTTP</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<label>
  <Checkbox.Root value="http" />
  HTTP
</label>`,lang:`tsx`,title:`Using an enclosing label to label a checkbox`}),`
`,g(t.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,_(t.p,{children:[`By default, `,g(t.code,{children:`<Checkbox.Root>`}),` renders a `,g(t.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering each checkbox as a native button when using sibling labels (`,g(t.code,{children:`for`}),`/`,g(t.code,{children:`id`}),`).`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">>Allowed network protocols&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocol-http"</span><span class="__shiki_1zt9fc">>HTTP&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocol-http"</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"http"</span><span class="__shiki_29s5v0"> nativeButton</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div id="protocols-label">Allowed network protocols</div>
<CheckboxGroup aria-labelledby="protocols-label">
  <div>
    <label for="protocol-http">HTTP</label>
    <Checkbox.Root id="protocol-http" value="http" nativeButton render="button">
      <Checkbox.Indicator />
    </Checkbox.Root>
  </div>
</CheckboxGroup>`,lang:`tsx`,title:`Sibling label pattern with a native button`}),`
`,_(t.p,{children:[`Native buttons with wrapping labels are supported by using the `,g(t.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">>Allowed network protocols&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"http"</span></span>
<span class="line"><span class="__shiki_29s5v0">    nativeButton</span></span>
<span class="line"><span class="__shiki_29s5v0">    render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">buttonProps</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">buttonProps</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        HTTP</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">  /></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div id="protocols-label">Allowed network protocols</div>
<CheckboxGroup aria-labelledby="protocols-label">
  <Checkbox.Root
    value="http"
    nativeButton
    render={(buttonProps) => (
      <label>
        <button {...buttonProps} />
        HTTP
      </label>
    )}
  />
</CheckboxGroup>`,lang:`tsx`,title:`Render callback`}),`
`,g(t.h3,{id:`parent-checkbox`,children:`Parent checkbox`}),`
`,_(t.p,{children:[`To create a parent checkbox that controls every checkbox in a `,g(t.code,{children:`<CheckboxGroup>`}),`:`]}),`
`,_(t.ol,{children:[`
`,_(t.li,{children:[`Make `,g(t.code,{children:`<CheckboxGroup>`}),` controlled (`,g(t.code,{children:`value`}),` + `,g(t.code,{children:`onValueChange`}),`).`]}),`
`,_(t.li,{children:[`Pass the full list of child values to `,g(t.code,{children:`allValues`}),`.`]}),`
`,_(t.li,{children:[`Add the `,g(t.code,{children:`parent`}),` prop to the parent `,g(t.code,{children:`<Checkbox.Root>`}),`.`]}),`
`]}),`
`,_(t.p,{children:[`The group controls the parent checkbox's `,g(t.a,{href:`/components/checkbox#CheckboxRoot-indeterminate`,children:`indeterminate`}),` state when some, but not all, child checkboxes are checked.`]}),`
`,g(r,{preview:g(G,{}),title:`CheckboxGroupParent.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CheckboxGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> fruits</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'fuji-apple'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'gala-apple'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'granny-smith-apple'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> checkboxClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 data-[indeterminate]:bg-neutral-950 data-[indeterminate]:text-white dark:data-[indeterminate]:bg-white dark:data-[indeterminate]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CheckboxGroupParentDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"apples-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setValue</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      allValues</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">fruits</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"apples-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> parent</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span></span>
<span class="line"><span class="__shiki_29s5v0">            render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.indeterminate</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">HorizontalRuleIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Apples</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fuji-apple"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Fuji</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"gala-apple"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Gala</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"granny-smith-apple"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Granny Smith</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> HorizontalRuleIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">line</span></span>
<span class="line"><span class="__shiki_29s5v0">        x1</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"3"</span></span>
<span class="line"><span class="__shiki_29s5v0">        y1</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">        x2</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"21"</span></span>
<span class="line"><span class="__shiki_29s5v0">        y2</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        vector-effect</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"non-scaling-stroke"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { Show, createSignal } from 'solid-js'

const fruits = ['fuji-apple', 'gala-apple', 'granny-smith-apple']

const checkboxClass =
  'flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 data-[indeterminate]:bg-neutral-950 data-[indeterminate]:text-white dark:data-[indeterminate]:bg-white dark:data-[indeterminate]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'

export function CheckboxGroupParentDemo() {
  const [value, setValue] = createSignal<Array<string>>([])

  return (
    <CheckboxGroup
      aria-labelledby="apples-caption"
      value={value()}
      onValueChange={(next) => setValue(next)}
      allValues={fruits}
      class="ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white"
    >
      <label
        id="apples-caption"
        class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"
      >
        <Checkbox.Root parent class={checkboxClass}>
          <Checkbox.Indicator
            class="flex data-[unchecked]:hidden"
            render={(props, state) => (
              <span {...props}>
                <Show when={state.indeterminate} fallback={<CheckIcon />}>
                  <HorizontalRuleIcon />
                </Show>
              </span>
            )}
          />
        </Checkbox.Root>
        Apples
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Checkbox.Root value="fuji-apple" class={checkboxClass}>
          <Checkbox.Indicator class="flex data-[unchecked]:hidden">
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Fuji
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Checkbox.Root value="gala-apple" class={checkboxClass}>
          <Checkbox.Indicator class="flex data-[unchecked]:hidden">
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Gala
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Checkbox.Root value="granny-smith-apple" class={checkboxClass}>
          <Checkbox.Indicator class="flex data-[unchecked]:hidden">
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Granny Smith
      </label>
    </CheckboxGroup>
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

function HorizontalRuleIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke-width="1"
      class="block"
      {...props}
    >
      <line
        x1="3"
        y1="12"
        x2="21"
        y2="12"
        stroke="currentColor"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  )
}`,lang:`tsx`,title:`CheckboxGroupParent.tsx`})}),`
`,g(t.h3,{id:`nested-parent-checkbox`,children:`Nested parent checkbox`}),`
`,_(t.p,{children:[`Compose nested `,g(t.code,{children:`<CheckboxGroup>`}),` instances to represent hierarchical permissions with indeterminate parent states.`]}),`
`,g(r,{preview:g(Te,{}),title:`CheckboxGroupNested.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CheckboxGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> mainPermissions</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'view-dashboard'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'access-reports'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> userManagementPermissions</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'create-user'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'edit-user'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'delete-user'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'assign-roles'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> checkboxClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 data-[indeterminate]:bg-neutral-950 data-[indeterminate]:text-white dark:data-[indeterminate]:bg-white dark:data-[indeterminate]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CheckboxGroupNestedDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">mainValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setMainValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([])</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">managementValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setManagementValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"permissions-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">mainValue</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (value.</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">)) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setManagementValue</span><span class="__shiki_1zt9fc">(userManagementPermissions)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1k5ro0"> if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">managementValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1zt9fc"> userManagementPermissions.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setManagementValue</span><span class="__shiki_1zt9fc">([])</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_27bdsv">        setMainValue</span><span class="__shiki_1zt9fc">(value)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      allValues</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">mainPermissions</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"permissions-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          parent</span></span>
<span class="line"><span class="__shiki_29s5v0">          indeterminate</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_27bdsv">            managementValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span></span>
<span class="line"><span class="__shiki_27bdsv">            managementValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> !==</span><span class="__shiki_1zt9fc"> userManagementPermissions.</span><span class="__shiki_1xjoh3">length</span></span>
<span class="line"><span class="__shiki_1lq1vq">          }</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span></span>
<span class="line"><span class="__shiki_29s5v0">            render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.indeterminate</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">HorizontalRuleIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        User Permissions</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"view-dashboard"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        View Dashboard</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"access-reports"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Access Reports</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"manage-users-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">managementValue</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          if</span><span class="__shiki_1zt9fc"> (value.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1zt9fc"> userManagementPermissions.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setMainValue</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">prev</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1k5ro0">new</span><span class="__shiki_27bdsv"> Set</span><span class="__shiki_1zt9fc">([</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">prev, </span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">])))</span></span>
<span class="line"><span class="__shiki_1zt9fc">          } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setMainValue</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">prev</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> prev.</span><span class="__shiki_27bdsv">filter</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">v</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> v </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_141hbl"> 'manage-users'</span><span class="__shiki_1zt9fc">))</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span></span>
<span class="line"><span class="__shiki_27bdsv">          setManagementValue</span><span class="__shiki_1zt9fc">(value)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        allValues</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">userManagementPermissions</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"manage-users-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> parent</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span></span>
<span class="line"><span class="__shiki_29s5v0">              render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.indeterminate</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">HorizontalRuleIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Manage Users</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"create-user"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Create User</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"edit-user"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Edit User</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"delete-user"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Delete User</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"assign-roles"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex data-[unchecked]:hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Assign Roles</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> HorizontalRuleIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">line</span></span>
<span class="line"><span class="__shiki_29s5v0">        x1</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"3"</span></span>
<span class="line"><span class="__shiki_29s5v0">        y1</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">        x2</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"21"</span></span>
<span class="line"><span class="__shiki_29s5v0">        y2</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"12"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        vector-effect</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"non-scaling-stroke"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { Show, createSignal } from 'solid-js'

const mainPermissions = ['view-dashboard', 'manage-users', 'access-reports']
const userManagementPermissions = ['create-user', 'edit-user', 'delete-user', 'assign-roles']

const checkboxClass =
  'flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 data-[indeterminate]:bg-neutral-950 data-[indeterminate]:text-white dark:data-[indeterminate]:bg-white dark:data-[indeterminate]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'

export function CheckboxGroupNestedDemo() {
  const [mainValue, setMainValue] = createSignal<Array<string>>([])
  const [managementValue, setManagementValue] = createSignal<Array<string>>([])

  return (
    <CheckboxGroup
      aria-labelledby="permissions-caption"
      value={mainValue()}
      onValueChange={(value) => {
        if (value.includes('manage-users')) {
          setManagementValue(userManagementPermissions)
        } else if (managementValue().length === userManagementPermissions.length) {
          setManagementValue([])
        }
        setMainValue(value)
      }}
      allValues={mainPermissions}
      class="ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white"
    >
      <label
        id="permissions-caption"
        class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"
      >
        <Checkbox.Root
          parent
          indeterminate={
            managementValue().length > 0 &&
            managementValue().length !== userManagementPermissions.length
          }
          class={checkboxClass}
        >
          <Checkbox.Indicator
            class="flex data-[unchecked]:hidden"
            render={(props, state) => (
              <span {...props}>
                <Show when={state.indeterminate} fallback={<CheckIcon />}>
                  <HorizontalRuleIcon />
                </Show>
              </span>
            )}
          />
        </Checkbox.Root>
        User Permissions
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Checkbox.Root value="view-dashboard" class={checkboxClass}>
          <Checkbox.Indicator class="flex data-[unchecked]:hidden">
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        View Dashboard
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Checkbox.Root value="access-reports" class={checkboxClass}>
          <Checkbox.Indicator class="flex data-[unchecked]:hidden">
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Access Reports
      </label>

      <CheckboxGroup
        aria-labelledby="manage-users-caption"
        value={managementValue()}
        onValueChange={(value) => {
          if (value.length === userManagementPermissions.length) {
            setMainValue((prev) => Array.from(new Set([...prev, 'manage-users'])))
          } else {
            setMainValue((prev) => prev.filter((v) => v !== 'manage-users'))
          }
          setManagementValue(value)
        }}
        allValues={userManagementPermissions}
        class="ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white"
      >
        <label
          id="manage-users-caption"
          class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"
        >
          <Checkbox.Root parent class={checkboxClass}>
            <Checkbox.Indicator
              class="flex data-[unchecked]:hidden"
              render={(props, state) => (
                <span {...props}>
                  <Show when={state.indeterminate} fallback={<CheckIcon />}>
                    <HorizontalRuleIcon />
                  </Show>
                </span>
              )}
            />
          </Checkbox.Root>
          Manage Users
        </label>

        <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
          <Checkbox.Root value="create-user" class={checkboxClass}>
            <Checkbox.Indicator class="flex data-[unchecked]:hidden">
              <CheckIcon />
            </Checkbox.Indicator>
          </Checkbox.Root>
          Create User
        </label>

        <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
          <Checkbox.Root value="edit-user" class={checkboxClass}>
            <Checkbox.Indicator class="flex data-[unchecked]:hidden">
              <CheckIcon />
            </Checkbox.Indicator>
          </Checkbox.Root>
          Edit User
        </label>

        <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
          <Checkbox.Root value="delete-user" class={checkboxClass}>
            <Checkbox.Indicator class="flex data-[unchecked]:hidden">
              <CheckIcon />
            </Checkbox.Indicator>
          </Checkbox.Root>
          Delete User
        </label>

        <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
          <Checkbox.Root value="assign-roles" class={checkboxClass}>
            <Checkbox.Indicator class="flex data-[unchecked]:hidden">
              <CheckIcon />
            </Checkbox.Indicator>
          </Checkbox.Root>
          Assign Roles
        </label>
      </CheckboxGroup>
    </CheckboxGroup>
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

function HorizontalRuleIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke-width="1"
      class="block"
      {...props}
    >
      <line
        x1="3"
        y1="12"
        x2="21"
        y2="12"
        stroke="currentColor"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  )
}`,lang:`tsx`,title:`CheckboxGroupNested.tsx`})}),`
`,g(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,g(Ee,{})]})}function De(e={}){let{wrapper:t}=Object.assign({},h(),e.components);return t?g(t,Object.assign({},e,{children:g(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Oe=e=>{let t=h();return d(t.DocPage,{routePath:`/components/checkbox-group`,title:`Checkbox Group`,description:`Provides shared selection state and parent-child coordination for a series of checkboxes.`,section:`Components`,packagePath:`@subf/ui/checkbox-group`,baseUiHref:`https://base-ui.com/react/components/checkbox-group`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a checkbox group`,slug:`labeling-a-checkbox-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:3,text:`Parent checkbox`,slug:`parent-checkbox`},{depth:3,text:`Nested parent checkbox`,slug:`nested-parent-checkbox`},{depth:2,text:`API reference`,slug:`api-reference`}],get children(){return d(De,e)}})},ke={},Ae={title:`Checkbox Group`,description:`Provides shared selection state and parent-child coordination for a series of checkboxes.`,section:`Components`,package:`@subf/ui/checkbox-group`,baseUi:`https://base-ui.com/react/components/checkbox-group`};export{Oe as default,Ae as frontmatter,ke as route};