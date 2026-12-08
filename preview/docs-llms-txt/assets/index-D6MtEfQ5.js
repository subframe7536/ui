import{a as e,o as t,s as n,t as r}from"./mdx-components-CgSPOufG.js";import{$ as i,D as a,I as o,M as s,Ot as c,at as l,g as u,h as d,j as f,ot as p,q as m,w as h,z as g}from"./base-CrKWo1QU.js";import{t as ee}from"./useFieldValidation-CW_K-fxQ.js";import{n as te}from"./FieldsetRootContext-B6RC3ciZ.js";import{t as ne}from"./controllable-value-4VF1g7zF.js";import{t as re}from"./event-details-bAch4_7V.js";import{a as _,g as v,h as y,l as b,t as ie,u as ae,v as oe}from"./form-reset-D0qsfVsB.js";import{t as x}from"./item-equality-CWgFIxNL.js";import{t as se}from"./reasons-9a1L_1WR.js";import{o as ce,s as le,t as ue}from"./render-DsG7Ouuf.js";import{n as S,r as de,t as C}from"./CheckboxIndicator-BolnGq6u.js";import{n as w}from"./createTypes-DpwJxOSf.js";var T=[];function fe(e){let t=()=>e.allValues?.()??T,n={current:new Map},r=new Map,a=c(e.value),o=`mixed`,[s,l]=i(0),u=()=>t().length>0&&e.value().length===t().length,d=()=>e.value().length!==t().length&&e.value().length>0;return{getParentProps:()=>{s();let i=t().flatMap(e=>r.get(e)??T).join(` `)||void 0;return{indeterminate:d(),checked:u(),"aria-controls":i,onCheckedChange(r,i){let s=c(t),l=c(e.value),u=n.current,d=s.filter(e=>u.get(e)&&a.includes(e)),f=s.filter(e=>!u.get(e)||a.includes(e));if(a.length===f.length||a.length===0){e.onValueChange?.(l.length===f.length?d:f,i);return}let p=`mixed`,m=a;o===`mixed`?(p=`on`,m=f):o===`on`&&(p=`off`,m=d),e.onValueChange?.(m,i),i.isCanceled||(o=p)}}},getChildProps:t=>({checked:e.value().includes(t),onCheckedChange(n,r){let i=c(e.value).slice();if(n)i.includes(t)||i.push(t);else{let e=i.indexOf(t);e!==-1&&i.splice(e,1)}e.onValueChange?.(i,r),r.isCanceled||(a=i,o=`mixed`)}}),registerChildId:(e,t)=>(r.set(e,(r.get(e)??T).concat(t)),l(e=>e+1),()=>{let n=(r.get(e)??T).filter(e=>e!==t);n.length===0?r.delete(e):r.set(e,n),l(e=>e+1)}),disabledStatesRef:n}}var E=[];function D(e){let t=b(!0),n=y(),r=oe(),a=te(!0),o=()=>!!(a?.disabled()||t.disabled()||e.disabled),s=()=>e.allValues,[u,d]=ne({value:()=>e.value,defaultValue:()=>e.defaultValue??E,onChange:(t,n)=>e.onValueChange?.(t,n),equals:x}),f=fe({allValues:s,value:u,onValueChange:d});v({id:null});let h=ce(()=>e.id,`checkbox-group`),[g,S]=i(null);ae({field:t,enabled:()=>!!t.name()&&!o(),id:h,name:t.name,value:u,controlRef:{get current(){return t.validation.getInputControl()},set current(e){}},getValue:()=>{let e=c(u),n=r.elementRef.current;if(!n)return e;let i=new Set;for(let[e,r]of t.validation.registeredInputs)r.value!==void 0&&e.checked&&ee(e,n)&&i.add(r.value);return e.filter(e=>i.has(e))}}),_({field:t,value:u,name:t.name,equals:x,isFilled:e=>e.length>0,isDirty:(e,t)=>!x(e,Array.isArray(t)?t:E)}),ie(g,t=>{if(c(()=>e.value!==void 0))return;let n=c(()=>e.defaultValue??E),r=re(se.none,t);d(n,r),r.isCanceled&&t.preventDefault()});let C=le(t.state,{get disabled(){return o()}}),w={allValues:s,value:u,setValue:d,parent:f,disabled:o,validation:t.validation,registerControlId:n.registerControlId},T=p(e,`allValues`,`defaultValue`,`disabled`,`id`,`onValueChange`,`value`,`ref`,`aria-labelledby`,`aria-describedby`);return m(de,{value:w,get children(){return m(ue,l({defaultTag:`div`,state:C,get id(){return e.id},role:`group`,get"aria-labelledby"(){return e[`aria-labelledby`]??n.labelId()},get"aria-describedby"(){return n.getAriaDescribedBy(e[`aria-describedby`])},get"data-disabled"(){return o()},get"data-valid"(){return C.valid===!0},get"data-invalid"(){return C.valid===!1},get"data-touched"(){return C.touched},get"data-dirty"(){return C.dirty},get"data-filled"(){return C.filled},get"data-focused"(){return C.focused}},T,{ref:[e.ref,e=>S(e)]}))}})}var O=g(`<div class="text-sm font-bold"id=checkbox-group-basic-caption>Apples`),k=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Fuji`),A=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Gala`),j=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Granny Smith`),M=g(`<svg><path d="m2.5 8.5 4 4 7-9">`),N=`flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function P(){return m(D,{"aria-labelledby":`checkbox-group-basic-caption`,defaultValue:[`fuji-apple`],class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[d(O),(()=>{var e=d(k),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{name:`apple`,value:`fuji-apple`,class:N,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(F,{})}})}}),n,r),e})(),(()=>{var e=d(A),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{name:`apple`,value:`gala-apple`,class:N,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(F,{})}})}}),n,r),e})(),(()=>{var e=d(j),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{name:`apple`,value:`granny-smith-apple`,class:N,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(F,{})}})}}),n,r),e})()]}})}function F(e){var t=d(M);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),f(),t}var I=g(`<label id=apples-caption class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Apples`),L=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Fuji`),R=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Gala`),z=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Granny Smith`),B=g(`<span>`),V=g(`<svg><path d="m2.5 8.5 4 4 7-9">`),H=g(`<svg><line x1=3 y1=12 x2=21 y2=12 stroke=currentColor vector-effect=non-scaling-stroke>`),pe=[`fuji-apple`,`gala-apple`,`granny-smith-apple`],U=`flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 data-[indeterminate]:bg-neutral-950 data-[indeterminate]:text-white dark:data-[indeterminate]:bg-white dark:data-[indeterminate]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function me(){let[e,t]=i([]);return m(D,{"aria-labelledby":`apples-caption`,get value(){return e()},onValueChange:e=>t(e),allValues:pe,class:`ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var e=d(I),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{parent:!0,class:U,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,render:(e,t)=>(()=>{var n=d(B);return o(n,e,!0),h(n,s((()=>{var e=a(()=>!!t.indeterminate);return()=>e()?m(he,{}):m(W,{})})())),f(),n})()})}}),n,r),e})(),(()=>{var e=d(L),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`fuji-apple`,class:U,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(W,{})}})}}),n,r),e})(),(()=>{var e=d(R),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`gala-apple`,class:U,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(W,{})}})}}),n,r),e})(),(()=>{var e=d(z),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`granny-smith-apple`,class:U,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(W,{})}})}}),n,r),e})()]}})}function W(e){var t=d(V);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),f(),t}function he(e){var t=d(H);return o(t,[{width:`12`,height:`12`,viewBox:`0 0 24 24`,fill:`currentColor`,"stroke-width":`1`,class:`block`},e],!0),f(),t}var ge=g(`<label id=permissions-caption class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>User Permissions`),_e=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>View Dashboard`),ve=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Access Reports`),ye=g(`<label id=manage-users-caption class="-ml-4 flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Manage Users`),be=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Create User`),xe=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Edit User`),Se=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Delete User`),Ce=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Assign Roles`),G=g(`<span>`),we=g(`<svg><path d="m2.5 8.5 4 4 7-9">`),Te=g(`<svg><line x1=3 y1=12 x2=21 y2=12 stroke=currentColor vector-effect=non-scaling-stroke>`),Ee=[`view-dashboard`,`manage-users`,`access-reports`],K=[`create-user`,`edit-user`,`delete-user`,`assign-roles`],q=`flex size-4 shrink-0 items-center justify-center border rounded-none p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 data-[indeterminate]:bg-neutral-950 data-[indeterminate]:text-white dark:data-[indeterminate]:bg-white dark:data-[indeterminate]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function De(){let[e,t]=i([]),[n,r]=i([]);return m(D,{"aria-labelledby":`permissions-caption`,get value(){return e()},onValueChange:e=>{e.includes(`manage-users`)?r(K):n().length===K.length&&r([]),t(e)},allValues:Ee,class:`ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var e=d(ge),t=e.firstChild,[r,i]=u(t.nextSibling);return h(e,m(S,{parent:!0,get indeterminate(){return a(()=>n().length>0)()&&n().length!==K.length},class:q,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,render:(e,t)=>(()=>{var n=d(G);return o(n,e,!0),h(n,s((()=>{var e=a(()=>!!t.indeterminate);return()=>e()?m(Y,{}):m(J,{})})())),f(),n})()})}}),r,i),e})(),(()=>{var e=d(_e),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`view-dashboard`,class:q,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(J,{})}})}}),n,r),e})(),(()=>{var e=d(ve),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`access-reports`,class:q,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(J,{})}})}}),n,r),e})(),m(D,{"aria-labelledby":`manage-users-caption`,get value(){return n()},onValueChange:e=>{e.length===K.length?t(e=>Array.from(new Set([...e,`manage-users`]))):t(e=>e.filter(e=>e!==`manage-users`)),r(e)},allValues:K,class:`ml-4 flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var e=d(ye),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{parent:!0,class:q,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,render:(e,t)=>(()=>{var n=d(G);return o(n,e,!0),h(n,s((()=>{var e=a(()=>!!t.indeterminate);return()=>e()?m(Y,{}):m(J,{})})())),f(),n})()})}}),n,r),e})(),(()=>{var e=d(be),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`create-user`,class:q,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(J,{})}})}}),n,r),e})(),(()=>{var e=d(xe),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`edit-user`,class:q,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(J,{})}})}}),n,r),e})(),(()=>{var e=d(Se),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`delete-user`,class:q,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(J,{})}})}}),n,r),e})(),(()=>{var e=d(Ce),t=e.firstChild,[n,r]=u(t.nextSibling);return h(e,m(S,{value:`assign-roles`,class:q,get children(){return m(C,{class:`flex data-[unchecked]:hidden`,get children(){return m(J,{})}})}}),n,r),e})()]}})]}})}function J(e){var t=d(we);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),f(),t}function Y(e){var t=d(Te);return o(t,[{width:`12`,height:`12`,viewBox:`0 0 24 24`,fill:`currentColor`,"stroke-width":`1`,class:`block`},e],!0),f(),t}var Oe=w(`# Checkbox Group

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
| render | \`ComponentRenderProp<HTMLProps, CheckboxGroupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**CheckboxGroup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the checkbox group is disabled. |
`,`CheckboxGroup`);function X(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(P,{}),title:`CheckboxGroup.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Checkbox Group is composed together with `,t(a.a,{href:`/components/checkbox`,children:`Checkbox`}),`. Import `,t(a.code,{children:`CheckboxGroup`}),` and wrap a set of `,t(a.code,{children:`Checkbox.Root`}),` components:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Checkbox } from '@subf/ui/checkbox'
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
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using `,t(a.code,{children:`<label>`}),` elements, or the `,t(a.code,{children:`Field`}),` and `,t(a.code,{children:`Fieldset`}),` components. See `,t(a.a,{href:`#labeling-a-checkbox-group`,children:`Labeling a checkbox group`}),` and the `,t(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`labeling-a-checkbox-group`,children:`Labeling a checkbox group`}),`
`,n(a.p,{children:[`Label the group with `,t(a.code,{children:`aria-labelledby`}),` and a sibling label element:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">>Allowed network protocols&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<div id="protocols-label">Allowed network protocols</div>
<CheckboxGroup aria-labelledby="protocols-label">{/* ... */}</CheckboxGroup>`,title:`Using aria-labelledby to label a checkbox group`}),`
`,n(a.p,{children:[`An enclosing `,t(a.code,{children:`<label>`}),` is the simplest labeling pattern for each checkbox:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"http"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  HTTP</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<label>
  <Checkbox.Root value="http" />
  HTTP
</label>`,title:`Using an enclosing label to label a checkbox`}),`
`,t(a.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,n(a.p,{children:[`By default, `,t(a.code,{children:`<Checkbox.Root>`}),` renders a `,t(a.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering each checkbox as a native button when using sibling labels (`,t(a.code,{children:`for`}),`/`,t(a.code,{children:`id`}),`).`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">>Allowed network protocols&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocol-http"</span><span class="__shiki_1zt9fc">>HTTP&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocol-http"</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"http"</span><span class="__shiki_29s5v0"> nativeButton</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<div id="protocols-label">Allowed network protocols</div>
<CheckboxGroup aria-labelledby="protocols-label">
  <div>
    <label for="protocol-http">HTTP</label>
    <Checkbox.Root id="protocol-http" value="http" nativeButton render={(props) => <button {...props} />}>
      <Checkbox.Indicator />
    </Checkbox.Root>
  </div>
</CheckboxGroup>`,title:`Sibling label pattern with a native button`}),`
`,n(a.p,{children:[`Native buttons with wrapping labels are supported by using the `,t(a.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"protocols-label"</span><span class="__shiki_1zt9fc">>Allowed network protocols&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<div id="protocols-label">Allowed network protocols</div>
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
</CheckboxGroup>`,title:`Render callback`}),`
`,t(a.h3,{id:`parent-checkbox`,children:`Parent checkbox`}),`
`,n(a.p,{children:[`To create a parent checkbox that controls every checkbox in a `,t(a.code,{children:`<CheckboxGroup>`}),`:`]}),`
`,n(a.ol,{children:[`
`,n(a.li,{children:[`Make `,t(a.code,{children:`<CheckboxGroup>`}),` controlled (`,t(a.code,{children:`value`}),` + `,t(a.code,{children:`onValueChange`}),`).`]}),`
`,n(a.li,{children:[`Pass the full list of child values to `,t(a.code,{children:`allValues`}),`.`]}),`
`,n(a.li,{children:[`Add the `,t(a.code,{children:`parent`}),` prop to the parent `,t(a.code,{children:`<Checkbox.Root>`}),`.`]}),`
`]}),`
`,n(a.p,{children:[`The group controls the parent checkbox's `,t(a.a,{href:`/components/checkbox#Root-indeterminate`,children:`indeterminate`}),` state when some, but not all, child checkboxes are checked.`]}),`
`,t(s,{preview:t(me,{}),title:`CheckboxGroupParent.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`nested-parent-checkbox`,children:`Nested parent checkbox`}),`
`,n(a.p,{children:[`Compose nested `,t(a.code,{children:`<CheckboxGroup>`}),` instances to represent hierarchical permissions with indeterminate parent states.`]}),`
`,t(s,{preview:t(De,{}),title:`CheckboxGroupNested.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(Oe,{})]})}function ke(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(X,e)})):X(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ae=e=>t(ke,Object.assign({frontmatter:Q,headings:$,routePath:`/components/checkbox-group`,path:`components/checkbox-group/index`},e)),je={info:{title:`Checkbox Group`,description:`Provides shared selection state and parent-child coordination for a series of checkboxes.`,section:`Components`},metadata:{title:`Checkbox Group — @subf/ui`,description:`Provides shared selection state and parent-child coordination for a series of checkboxes.`,links:[{rel:`alternate`,href:`/preview/docs-llms-txt/components/checkbox-group.md`}]}},Q={title:`Checkbox Group`,description:`Provides shared selection state and parent-child coordination for a series of checkboxes.`,section:`Components`,package:`@subf/ui/checkbox-group`,baseUi:`https://base-ui.com/react/components/checkbox-group`},$=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a checkbox group`,slug:`labeling-a-checkbox-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:3,text:`Parent checkbox`,slug:`parent-checkbox`},{depth:3,text:`Nested parent checkbox`,slug:`nested-parent-checkbox`},{depth:2,text:`API reference`,slug:`api-reference`}];export{Ae as default,Q as frontmatter,$ as headings,je as route};