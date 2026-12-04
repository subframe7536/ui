import{D as e,Et as t,F as n,G as r,H as i,M as a,R as o,Z as s,at as c,g as l,h as u,it as d,j as f,p,q as m,rt as h,w as g}from"./base-BR8VIg1r.js";import{i as _,n as v,r as y,t as b}from"./mdx-CJGk-9D5.js";import{t as x}from"./useFieldValidation-DLzX-9gi.js";import{n as S}from"./FieldsetRootContext-DY_4Y_Gd.js";import{t as C}from"./controllable-value-B-taN2F9.js";import{t as ee}from"./event-details-bAch4_7V.js";import{o as te,r as w,t as T}from"./form-reset-BOgJAY4A.js";import{a as E,i as ne}from"./labelable-provider-gGTAOxpJ.js";import{t as re}from"./reasons-9a1L_1WR.js";import{r as ie}from"./utils-D01x0eNl.js";import{n as D,r as ae,t as O}from"./CheckboxIndicator-aE17IAwZ.js";var k=[];function A(e){let n=()=>e.allValues?.()??k,r={current:new Map},i=new Map,a=t(e.value),[o,c]=s(`mixed`),[l,u]=s(0),d=()=>e.value().length===n().length,f=()=>e.value().length!==n().length&&e.value().length>0;return{getParentProps:()=>{l();let s=n().flatMap(e=>i.get(e)??k).join(` `)||void 0;return{indeterminate:f(),checked:d(),"aria-controls":s,onCheckedChange(i,s){let l=t(n),u=t(e.value),d=r.current,f=l.filter(e=>d.get(e)&&a.includes(e)),p=l.filter(e=>!d.get(e)||a.includes(e));if(a.length===p.length||a.length===0){e.onValueChange?.(u.length===p.length?f:p,s);return}let m=`mixed`,h=a,g=t(o);g===`mixed`?(m=`on`,h=p):g===`on`&&(m=`off`,h=f),e.onValueChange?.(h,s),s.isCanceled||c(m)}}},getChildProps:n=>({checked:e.value().includes(n),onCheckedChange(r,i){let o=t(e.value).slice();if(r)o.includes(n)||o.push(n);else{let e=o.indexOf(n);e!==-1&&o.splice(e,1)}e.onValueChange?.(o,i),i.isCanceled||(a=o,c(`mixed`))}}),registerChildId:(e,t)=>(i.set(e,(i.get(e)??k).concat(t)),u(e=>e+1),()=>{let n=(i.get(e)??k).filter(e=>e!==t);n.length===0?i.delete(e):i.set(e,n),u(e=>e+1)}),disabledStatesRef:r}}var oe=o(`<div>`),j=[];function M(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function N(i){let a=te(!0),o=ne(),l=w(),g=S(!0),_=()=>!!(g?.disabled()||a.disabled()||i.disabled),v=()=>i.allValues,[y,b]=C({value:()=>i.value,defaultValue:()=>i.defaultValue??j,onChange:(e,t)=>i.onValueChange?.(e,t),equals:M}),D=(e,t)=>{b(e,t)},O=A({allValues:v,value:y,onValueChange:D});E({id:null});let k=ie(()=>typeof i.id==`string`?i.id:void 0,`checkbox-group`),[N,P]=s(null),F=Symbol(`checkbox-group-control`),I={get current(){return a.validation.getInputControl()},set current(e){}},L=()=>{let e=t(y),n=l.elementRef.current;if(!n)return e;let r=new Set;for(let[e,t]of a.validation.registeredInputs)t.value!==void 0&&e.checked&&x(e,n)&&r.add(t.value);return e.filter(e=>r.has(e))};m(()=>({enabled:!!a.name()&&!_(),id:k(),name:a.name(),value:y()}),({enabled:e,id:t,name:n,value:r})=>{e?a.registerFieldControl(F,{controlRef:I,id:t,name:n,getValue:L,value:r}):a.registerFieldControl(F,void 0)}),c(()=>{a.registerFieldControl(F,void 0)}),m(()=>y(),e=>{a.setFilled(e.length>0)});let R=t(y);m(()=>y(),e=>{if(M(R,e))return;R=e;let n=t(a.name);n&&l.clearErrors(n);let r=t(a.validityData).initialValue,i=Array.isArray(r)?r:j;a.setDirty(!M(e,i)),a.validation.change(e)}),T(N,e=>{if(t(()=>i.value!==void 0))return;let n=t(()=>i.defaultValue??j),r=ee(re.none,e);D(n,r),r.isCanceled&&e.preventDefault()});let z=()=>({...a.state(),disabled:_()}),B={allValues:v,value:y,setValue:D,parent:O,disabled:_,validation:a.validation,registerControlId:o.registerControlId},V=()=>typeof i[`aria-describedby`]==`string`?i[`aria-describedby`]:void 0,H=d(i,`allValues`,`class`,`defaultValue`,`disabled`,`id`,`onValueChange`,`render`,`style`,`value`,`ref`,`aria-labelledby`,`aria-describedby`),U=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,z()));if(typeof i.render==`string`){let t=p(()=>i.render);return r(t,e)}var a=u(oe);return n(a,e,!1),f(),a};return r(ae,{value:B,get children(){return r(U,h({get id(){return i.id},role:`group`,get"aria-labelledby"(){return i[`aria-labelledby`]??o.labelId()},get"aria-describedby"(){return o.getAriaDescribedBy(V())},get"data-disabled"(){return _()?``:void 0},get"data-valid"(){return z().valid===!0?``:void 0},get"data-invalid"(){return z().valid===!1?``:void 0},get"data-touched"(){return z().touched?``:void 0},get"data-dirty"(){return z().dirty?``:void 0},get"data-filled"(){return z().filled?``:void 0},get"data-focused"(){return z().focused?``:void 0}},H,{ref:[i.ref,e=>P(e)],get class(){return e(()=>typeof i.class==`function`)()?i.class(z()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(z()):i.style}}))}})}var P=o(`<label class="inline-flex cursor-pointer items-center gap-2 font-medium"><!$><!/>All fruits`),F=o(`<div class="ml-5 flex flex-col gap-1.5">`),I=o(`<span>`),L=o(`<label class="inline-flex cursor-pointer items-center gap-2 capitalize"><!$><!/><!$><!/>`),R=[`apple`,`banana`,`cherry`];function z(){return r(N,{"aria-label":`Favorite fruits`,defaultValue:[`apple`],allValues:R,class:`flex flex-col gap-2 text-sm text-neutral-800 dark:text-neutral-200`,get children(){return[(()=>{var e=u(P),t=e.firstChild,[i,a]=l(t.nextSibling);return g(e,r(D,{parent:!0,class:`flex h-4 w-4 items-center justify-center rounded border border-neutral-400 data-[checked]:bg-neutral-900 data-[indeterminate]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:text-white dark:border-neutral-600 dark:data-[checked]:bg-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:text-neutral-900`,get children(){return r(O,{render:(e,t)=>(()=>{var r=u(I);return n(r,e,!0),g(r,()=>t.indeterminate?`−`:`✓`),f(),r})()})}}),i,a),e})(),(()=>{var e=u(F);return g(e,r(i,{each:R,children:e=>(()=>{var t=u(L),n=t.firstChild,[i,a]=l(n.nextSibling),o=i.nextSibling,[s,c]=l(o.nextSibling);return g(t,r(D,{value:e,class:`flex h-4 w-4 items-center justify-center rounded border border-neutral-400 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-600 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900`,get children(){return r(O,{children:`✓`})}}),i,a),g(t,e,s,c),t})()})),e})()]}})}var B=o(`<label id=apples-caption class="flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"><!$><!/>Apples`),V=o(`<div class="ml-5 flex flex-col gap-1.5">`),H=o(`<span>`),U=o(`<span class="i-lucide:minus block size-3">`),W=o(`<span class="i-lucide:check block size-3">`),G=o(`<label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"><!$><!/><!$><!/>`),K=[`fuji-apple`,`gala-apple`,`granny-smith-apple`];function se(){let[t,o]=s([`fuji-apple`]);return r(N,{"aria-labelledby":`apples-caption`,get value(){return t()},onValueChange:e=>o(e),allValues:K,class:`flex flex-col gap-2`,get children(){return[(()=>{var t=u(B),i=t.firstChild,[o,s]=l(i.nextSibling);return g(t,r(D,{parent:!0,class:`flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900`,get children(){return r(O,{render:(t,r)=>(()=>{var i=u(H);return n(i,t,!0),g(i,a((()=>{var t=e(()=>!!r.indeterminate);return()=>t()?u(U):u(W)})())),f(),i})()})}}),o,s),t})(),(()=>{var e=u(V);return g(e,r(i,{each:K,children:e=>(()=>{var t=u(G),n=t.firstChild,[i,o]=l(n.nextSibling),s=i.nextSibling,[c,d]=l(s.nextSibling);return g(t,r(D,{value:e,class:`flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900`,get children(){return r(O,{get children(){return u(W)}})}}),i,o),g(t,a(()=>e.replaceAll(`-`,` `)),c,d),t})()})),e})()]}})}var ce=o(`<label id=permissions-caption class="flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"><!$><!/>User permissions`),q=o(`<span class="i-lucide:check block size-3">`),le=o(`<label id=manage-users-caption class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"><!$><!/>Manage users`),ue=o(`<div class="ml-5 flex flex-col gap-1.5">`),de=o(`<div class="ml-5 flex flex-col gap-1.5"><label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"><!$><!/>View dashboard</label><!$><!/><label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"><!$><!/>Access reports`),J=o(`<span>`),Y=o(`<span class="i-lucide:minus block size-3">`),fe=o(`<label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"><!$><!/><!$><!/>`),X=[`view-dashboard`,`manage-users`,`access-reports`],Z=[`create-user`,`edit-user`,`delete-user`];function pe(){let[t,o]=s([`view-dashboard`]),[c,d]=s([`create-user`]),p=()=>c().length>0&&c().length<Z.length;return r(N,{"aria-labelledby":`permissions-caption`,get value(){return t()},onValueChange:e=>{e.includes(`manage-users`)&&!t().includes(`manage-users`)?d(Z):!e.includes(`manage-users`)&&t().includes(`manage-users`)&&d([]),o(e)},allValues:X,class:`flex flex-col gap-2`,get children(){return[(()=>{var i=u(ce),o=i.firstChild,[s,c]=l(o.nextSibling);return g(i,r(D,{parent:!0,get indeterminate(){return p()||t().length>0&&t().length<X.length},class:`flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900`,get children(){return r(O,{render:(t,r)=>(()=>{var i=u(J);return n(i,t,!0),g(i,a((()=>{var t=e(()=>!!r.indeterminate);return()=>t()?u(Y):u(q)})())),f(),i})()})}}),s,c),i})(),(()=>{var t=u(de),s=t.firstChild,p=s.firstChild,[m,h]=l(p.nextSibling),_=s.nextSibling,[v,y]=l(_.nextSibling),b=v.nextSibling,x=b.firstChild,[S,C]=l(x.nextSibling);return g(s,r(D,{value:`view-dashboard`,class:`flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900`,get children(){return r(O,{get children(){return u(q)}})}}),m,h),g(t,r(N,{"aria-labelledby":`manage-users-caption`,get value(){return c()},onValueChange:e=>{d(e),e.length===Z.length?o(e=>e.includes(`manage-users`)?e:[...e,`manage-users`]):o(e=>e.filter(e=>e!==`manage-users`))},allValues:Z,class:`flex flex-col gap-1.5`,get children(){return[(()=>{var t=u(le),i=t.firstChild,[o,s]=l(i.nextSibling);return g(t,r(D,{parent:!0,class:`flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900`,get children(){return r(O,{render:(t,r)=>(()=>{var i=u(J);return n(i,t,!0),g(i,a((()=>{var t=e(()=>!!r.indeterminate);return()=>t()?u(Y):u(q)})())),f(),i})()})}}),o,s),t})(),(()=>{var e=u(ue);return g(e,r(i,{each:Z,children:e=>(()=>{var t=u(fe),n=t.firstChild,[i,o]=l(n.nextSibling),s=i.nextSibling,[c,d]=l(s.nextSibling);return g(t,r(D,{value:e,class:`flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900`,get children(){return r(O,{get children(){return u(q)}})}}),i,o),g(t,a(()=>e.replaceAll(`-`,` `)),c,d),t})()})),e})()]}}),v,y),g(b,r(D,{value:`access-reports`,class:`flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900`,get children(){return r(O,{get children(){return u(q)}})}}),S,C),t})()]}})}function Q(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,DataAttributesTable:r,Demo:i,PropsTable:a}=t;return i||$(`Demo`,!0),n||$(`CodeBlock`,!0),a||$(`PropsTable`,!0),r||$(`DataAttributesTable`,!0),y(b,{children:[v(i,{preview:v(z,{}),title:`CheckboxGroup.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CheckboxGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox-group'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CheckboxGroupBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'apple'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> allValues</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'apple'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'banana'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'cherry'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> parent</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"apple"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"banana"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cherry"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'

export function CheckboxGroupBasicDemo() {
  return (
    <CheckboxGroup defaultValue={['apple']} allValues={['apple', 'banana', 'cherry']}>
      <Checkbox.Root parent />
      <Checkbox.Root value="apple" />
      <Checkbox.Root value="banana" />
      <Checkbox.Root value="cherry" />
    </CheckboxGroup>
  )
}`,lang:`tsx`,title:`CheckboxGroup.tsx`})}),`
`,v(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,y(t.p,{children:[`Import `,v(t.code,{children:`CheckboxGroup`}),` and wrap a set of `,v(t.code,{children:`Checkbox.Root`}),` components:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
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
`,v(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Form controls must have an accessible name`}),`: Label the group with `,v(t.code,{children:`aria-labelledby`}),`, `,v(t.code,{children:`<Field.Label>`}),`, or `,v(t.code,{children:`<Fieldset.Legend>`}),`, and label each checkbox with a wrapping `,v(t.code,{children:`<label>`}),` or `,v(t.code,{children:`for`}),`/`,v(t.code,{children:`id`}),`.`]}),`
`]}),`
`,v(t.h2,{id:`examples`,children:`Examples`}),`
`,v(t.h3,{id:`parent-checkbox`,children:`Parent checkbox`}),`
`,y(t.p,{children:[`To create a parent checkbox that controls every checkbox in a `,v(t.code,{children:`<CheckboxGroup>`}),`:`]}),`
`,y(t.ol,{children:[`
`,y(t.li,{children:[`Make `,v(t.code,{children:`<CheckboxGroup>`}),` controlled (`,v(t.code,{children:`value`}),` + `,v(t.code,{children:`onValueChange`}),`).`]}),`
`,y(t.li,{children:[`Pass the full list of child values to `,v(t.code,{children:`allValues`}),`.`]}),`
`,y(t.li,{children:[`Add the `,v(t.code,{children:`parent`}),` prop to the parent `,v(t.code,{children:`<Checkbox.Root>`}),`.`]}),`
`]}),`
`,v(i,{preview:v(se,{}),title:`CheckboxGroupParent.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CheckboxGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> APPLES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'fuji-apple'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'gala-apple'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'granny-smith-apple'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CheckboxGroupParentDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([</span><span class="__shiki_141hbl">'fuji-apple'</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"apples-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setValue</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      allValues</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">APPLES</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-2"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"apples-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          parent</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">            render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">state.indeterminate </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:minus block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                ) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Apples</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-5 flex flex-col gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">APPLES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">apple</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">                value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">apple</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">apple.</span><span class="__shiki_27bdsv">replace</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">/-/</span><span class="__shiki_1k5ro0">g</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">' '</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { For, createSignal } from 'solid-js'

const APPLES = ['fuji-apple', 'gala-apple', 'granny-smith-apple']

export function CheckboxGroupParentDemo() {
  const [value, setValue] = createSignal<Array<string>>(['fuji-apple'])

  return (
    <CheckboxGroup
      aria-labelledby="apples-caption"
      value={value()}
      onValueChange={(next) => setValue(next)}
      allValues={APPLES}
      class="flex flex-col gap-2"
    >
      <label
        id="apples-caption"
        class="flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"
      >
        <Checkbox.Root
          parent
          class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900"
        >
          <Checkbox.Indicator
            render={(props, state) => (
              <span {...props}>
                {state.indeterminate ? (
                  <span class="i-lucide:minus block size-3" />
                ) : (
                  <span class="i-lucide:check block size-3" />
                )}
              </span>
            )}
          />
        </Checkbox.Root>
        Apples
      </label>

      <div class="ml-5 flex flex-col gap-1.5">
        <For each={APPLES}>
          {(apple) => (
            <label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
              <Checkbox.Root
                value={apple}
                class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"
              >
                <Checkbox.Indicator>
                  <span class="i-lucide:check block size-3" />
                </Checkbox.Indicator>
              </Checkbox.Root>
              {apple.replace(/-/g, ' ')}
            </label>
          )}
        </For>
      </div>
    </CheckboxGroup>
  )
}`,lang:`tsx`,title:`CheckboxGroupParent.tsx`})}),`
`,v(t.h3,{id:`nested-parent-checkbox`,children:`Nested parent checkbox`}),`
`,y(t.p,{children:[`Compose nested `,v(t.code,{children:`<CheckboxGroup>`}),` instances to represent hierarchical permissions with indeterminate parent states.`]}),`
`,v(i,{preview:v(pe,{}),title:`CheckboxGroupNested.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CheckboxGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MAIN_PERMISSIONS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'view-dashboard'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'access-reports'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> USER_MANAGEMENT</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'create-user'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'edit-user'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'delete-user'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CheckboxGroupNestedDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">mainValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setMainValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([</span><span class="__shiki_141hbl">'view-dashboard'</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">managementValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setManagementValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([</span><span class="__shiki_141hbl">'create-user'</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> isManagementIndeterminate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span></span>
<span class="line"><span class="__shiki_27bdsv">    managementValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_27bdsv"> managementValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> &#x3C;</span><span class="__shiki_1xjoh3"> USER_MANAGEMENT</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_1xjoh3">length</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"permissions-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">mainValue</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (next.</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_27bdsv">mainValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">)) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setManagementValue</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">USER_MANAGEMENT</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1k5ro0"> if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">next.</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_27bdsv"> mainValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">)) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setManagementValue</span><span class="__shiki_1zt9fc">([])</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_27bdsv">        setMainValue</span><span class="__shiki_1zt9fc">(next)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      allValues</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MAIN_PERMISSIONS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-2"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"permissions-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          parent</span></span>
<span class="line"><span class="__shiki_29s5v0">          indeterminate</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_27bdsv">            isManagementIndeterminate</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">||</span></span>
<span class="line"><span class="__shiki_1zt9fc">            (</span><span class="__shiki_27bdsv">mainValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_27bdsv"> mainValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> &#x3C;</span><span class="__shiki_1xjoh3"> MAIN_PERMISSIONS</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1lq1vq">          }</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">            render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">state.indeterminate </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:minus block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                ) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        User permissions</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-5 flex flex-col gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">            value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"view-dashboard"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          View dashboard</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"manage-users-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">          value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">managementValue</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setManagementValue</span><span class="__shiki_1zt9fc">(next)</span></span>
<span class="line"><span class="__shiki_1k5ro0">            if</span><span class="__shiki_1zt9fc"> (next.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1xjoh3"> USER_MANAGEMENT</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">              setMainValue</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">prev</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span></span>
<span class="line"><span class="__shiki_1zt9fc">                prev.</span><span class="__shiki_27bdsv">includes</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> prev </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">prev, </span><span class="__shiki_141hbl">'manage-users'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span></span>
<span class="line"><span class="__shiki_1zt9fc">            } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">              setMainValue</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">prev</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> prev.</span><span class="__shiki_27bdsv">filter</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> item </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_141hbl"> 'manage-users'</span><span class="__shiki_1zt9fc">))</span></span>
<span class="line"><span class="__shiki_1zt9fc">            }</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          allValues</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">USER_MANAGEMENT</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1.5"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"manage-users-caption"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">              parent</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">                render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">state.indeterminate </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:minus block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    ) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Manage users</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ml-5 flex flex-col gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">USER_MANAGEMENT</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">perm</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">                    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">perm</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">perm.</span><span class="__shiki_27bdsv">replace</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">/-/</span><span class="__shiki_1k5ro0">g</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">' '</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">            value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"access-reports"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check block size-3"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Access reports</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { For, createSignal } from 'solid-js'

const MAIN_PERMISSIONS = ['view-dashboard', 'manage-users', 'access-reports']
const USER_MANAGEMENT = ['create-user', 'edit-user', 'delete-user']

export function CheckboxGroupNestedDemo() {
  const [mainValue, setMainValue] = createSignal<Array<string>>(['view-dashboard'])
  const [managementValue, setManagementValue] = createSignal<Array<string>>(['create-user'])

  const isManagementIndeterminate = () =>
    managementValue().length > 0 && managementValue().length < USER_MANAGEMENT.length

  return (
    <CheckboxGroup
      aria-labelledby="permissions-caption"
      value={mainValue()}
      onValueChange={(next) => {
        if (next.includes('manage-users') && !mainValue().includes('manage-users')) {
          setManagementValue(USER_MANAGEMENT)
        } else if (!next.includes('manage-users') && mainValue().includes('manage-users')) {
          setManagementValue([])
        }
        setMainValue(next)
      }}
      allValues={MAIN_PERMISSIONS}
      class="flex flex-col gap-2"
    >
      <label
        id="permissions-caption"
        class="flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"
      >
        <Checkbox.Root
          parent
          indeterminate={
            isManagementIndeterminate() ||
            (mainValue().length > 0 && mainValue().length < MAIN_PERMISSIONS.length)
          }
          class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900"
        >
          <Checkbox.Indicator
            render={(props, state) => (
              <span {...props}>
                {state.indeterminate ? (
                  <span class="i-lucide:minus block size-3" />
                ) : (
                  <span class="i-lucide:check block size-3" />
                )}
              </span>
            )}
          />
        </Checkbox.Root>
        User permissions
      </label>

      <div class="ml-5 flex flex-col gap-1.5">
        <label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
          <Checkbox.Root
            value="view-dashboard"
            class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"
          >
            <Checkbox.Indicator>
              <span class="i-lucide:check block size-3" />
            </Checkbox.Indicator>
          </Checkbox.Root>
          View dashboard
        </label>

        <CheckboxGroup
          aria-labelledby="manage-users-caption"
          value={managementValue()}
          onValueChange={(next) => {
            setManagementValue(next)
            if (next.length === USER_MANAGEMENT.length) {
              setMainValue((prev) =>
                prev.includes('manage-users') ? prev : [...prev, 'manage-users'],
              )
            } else {
              setMainValue((prev) => prev.filter((item) => item !== 'manage-users'))
            }
          }}
          allValues={USER_MANAGEMENT}
          class="flex flex-col gap-1.5"
        >
          <label
            id="manage-users-caption"
            class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
          >
            <Checkbox.Root
              parent
              class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:border-neutral-900 data-[indeterminate]:bg-neutral-900 data-[indeterminate]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:border-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[indeterminate]:text-neutral-900"
            >
              <Checkbox.Indicator
                render={(props, state) => (
                  <span {...props}>
                    {state.indeterminate ? (
                      <span class="i-lucide:minus block size-3" />
                    ) : (
                      <span class="i-lucide:check block size-3" />
                    )}
                  </span>
                )}
              />
            </Checkbox.Root>
            Manage users
          </label>

          <div class="ml-5 flex flex-col gap-1.5">
            <For each={USER_MANAGEMENT}>
              {(perm) => (
                <label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <Checkbox.Root
                    value={perm}
                    class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"
                  >
                    <Checkbox.Indicator>
                      <span class="i-lucide:check block size-3" />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  {perm.replace(/-/g, ' ')}
                </label>
              )}
            </For>
          </div>
        </CheckboxGroup>

        <label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
          <Checkbox.Root
            value="access-reports"
            class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"
          >
            <Checkbox.Indicator>
              <span class="i-lucide:check block size-3" />
            </Checkbox.Indicator>
          </Checkbox.Root>
          Access reports
        </label>
      </div>
    </CheckboxGroup>
  )
}`,lang:`tsx`,title:`CheckboxGroupNested.tsx`})}),`
`,v(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,v(t.h3,{id:`checkbox-group`,children:`CheckboxGroup`}),`
`,y(t.p,{children:[`Provides a shared state to a series of checkboxes. Renders a `,v(t.code,{children:`<div>`}),` element with `,v(t.code,{children:`role="group"`}),`.`]}),`
`,v(a,{rows:[{name:`value`,type:`string[]`,description:`Names of the checkboxes in the group that should be ticked (controlled).`},{name:`defaultValue`,type:`string[]`,description:`Names of the checkboxes in the group that should be initially ticked (uncontrolled).`},{name:`onValueChange`,type:`(value: string[], eventDetails: CheckboxGroup.ChangeEventDetails) => void`,description:`Event handler called when a checkbox in the group is ticked or unticked.`},{name:`allValues`,type:`string[]`,description:"Names of all checkboxes in the group. Required when using a parent `Checkbox.Root`."},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the component should ignore user interaction.`},{name:`render`,type:`ComponentRenderProp<CheckboxGroup.Props, CheckboxGroup.State>`,description:"Replaces the default `<div>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: CheckboxGroup.State) => ClassValue)`,description:"CSS class value or function receiving `{ disabled, valid, touched, dirty, filled, focused }`."},{name:`style`,type:`JSX.CSSProperties | string | ((state: CheckboxGroup.State) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]}),`
`,v(r,{rows:[{name:`data-disabled`,description:`Present when the checkbox group is disabled.`},{name:`data-valid`,description:`Present when the group is in a valid state (inside Field.Root).`},{name:`data-invalid`,description:`Present when the group is in an invalid state (inside Field.Root).`},{name:`data-touched`,description:`Present when the group has been touched (inside Field.Root).`},{name:`data-dirty`,description:`Present when the group value has changed (inside Field.Root).`},{name:`data-filled`,description:`Present when at least one checkbox is checked (inside Field.Root).`},{name:`data-focused`,description:`Present when a checkbox inside the group is focused (inside Field.Root).`}]})]})}function me(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var he=e=>{let t=_();return r(t.DocPage,{routePath:`/components/checkbox-group`,title:`Checkbox Group`,description:`Provides shared selection state and parent-child coordination for a series of checkboxes.`,section:`Components`,packagePath:`@subf/ui/checkbox-group`,baseUiHref:`https://base-ui.com/react/components/checkbox-group`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Parent checkbox`,slug:`parent-checkbox`},{depth:3,text:`Nested parent checkbox`,slug:`nested-parent-checkbox`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`CheckboxGroup`,slug:`checkbox-group`}],get children(){return r(me,e)}})},ge={},_e={title:`Checkbox Group`,description:`Provides shared selection state and parent-child coordination for a series of checkboxes.`,section:`Components`,package:`@subf/ui/checkbox-group`,baseUi:`https://base-ui.com/react/components/checkbox-group`};export{he as default,_e as frontmatter,ge as route};