import{$ as e,D as t,I as n,N as r,Ot as i,Y as a,at as o,c as s,h as c,j as l,m as u,ot as d,q as f,st as p,tt as m,w as h,z as g}from"./base-DkqqqTY3.js";import{i as _,n as v,r as y,t as b}from"./mdx-CNRsa41O.js";import{t as x}from"./createTypes-CDp_WRWC.js";import{t as S}from"./create-context-provider-dViKbuMc.js";import{n as C}from"./FieldsetRootContext-DTr60emP.js";import{t as w}from"./event-details-bAch4_7V.js";import{o as T}from"./form-reset-CqQt0Ike.js";import{i as E}from"./labelable-provider-B8LYTUox.js";import{t as D}from"./reasons-9a1L_1WR.js";import{a as O,i as k,t as A}from"./render-C4vmXNBA.js";import{t as j}from"./Input-Yk1us1-r.js";import{t as ee}from"./csp-context-Dt9fN0P9.js";import{n as te,t as ne}from"./button-behavior-B7VzTS-w.js";import{t as M}from"./events-DBoLG75p.js";import{t as N}from"./transition-status-WneMpzbx.js";var[P,F]=S(`PasswordFieldRoot`),re=`form-submit`,ie=`form-reset`;function I(t){let n=C(!0),r=T(!0),a=E(),o=()=>!!(n?.disabled()||r.disabled()||t.disabled),s=O(void 0,`password-field`),c=()=>t.id??(a.hasProvider?void 0:s()),[l,u]=e(void 0),d=()=>(l()??a.controlId()??c())||void 0,p=()=>t.revealed!==void 0,m=i(()=>!!(t.revealed??t.defaultRevealed??!1)),[h,g]=e(m),_=()=>p()?!!t.revealed:h(),v={current:null},y=m;return f(P,{value:{state:()=>({...r.state(),disabled:o(),revealed:_()}),requestRevealed:(e,n,r)=>{let a=i(p),o=a?i(_):y,s=!o;e===`form-submit`?s=!1:e===`form-reset`&&(s=m);let c=a&&e!==D.none;if(s===o&&!c)return;let l=w(e,n,r);t.onRevealedChange?.(s,l),l.isCanceled||a||(y=s,g(s))},inputId:d,fallbackInputId:c,setRenderedInputId:u,inputRef:v},get children(){return t.children}})}function L(e){let n=F(),r=d(e,`render`,`class`,`style`,`ref`);return f(A,o({defaultTag:`div`,get render(){return e.render},get state(){return k(n.state,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`revealed`])},get"data-revealed"(){return n.state().revealed?``:void 0},get"data-disabled"(){return n.state().disabled?``:void 0},get"data-valid"(){return n.state().valid===!0?``:void 0},get"data-invalid"(){return n.state().valid===!1?``:void 0},get"data-touched"(){return n.state().touched?``:void 0},get"data-dirty"(){return n.state().dirty?``:void 0},get"data-filled"(){return n.state().filled?``:void 0},get"data-focused"(){return n.state().focused?``:void 0}},r,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?s(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(n.state()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(n.state()):e.style}}))}var R=g(`<style>.base-ui-hide-native-reveal::-ms-reveal{display:none}`),z=`base-ui-hide-native-reveal`;function B(e){return typeof ShadowRoot<`u`&&e instanceof ShadowRoot}function V(n){let s=F(),l=T(!0),m=E(),h=ee(),g=()=>s.state().revealed,_=()=>s.state().disabled,[v,y]=e(i(g)),b=()=>g()&&!v(),[x,S]=e(null),C=null,w=()=>({...l.state(),disabled:_(),revealed:g()}),D=e=>{let t=s.inputRef.current;t&&e.target===t.form&&s.requestRevealed(e.type===`submit`?re:ie,e)};a(()=>x(),e=>{if(!e)return;if(s.inputRef.current=e,s.setRenderedInputId(e.id||void 0),e!==C&&e.type!==`password`){let t=e.type;e.type=`password`,e.type=t}C=e,y(!1);let t=e.ownerDocument??document,n=e.getRootNode(),r=B(n)?[t,n]:[t];for(let e of r)e.addEventListener(`reset`,D,!0),e.addEventListener(`submit`,D,!0);return()=>{for(let e of r)e.removeEventListener(`reset`,D,!0),e.removeEventListener(`submit`,D,!0);s.inputRef.current===e&&(s.inputRef.current=null),s.setRenderedInputId(void 0)}}),p(()=>{s.setRenderedInputId(void 0)});let O=()=>n.id??s.fallbackInputId();a(()=>[O(),m.controlId(),x()],([,,e])=>{e&&s.setRenderedInputId(e.id||void 0)});let k=d(n,`id`,`autoComplete`,`autocomplete`,`autocapitalize`,`autocorrect`,`spellcheck`,`class`,`style`,`render`,`ref`),A=()=>{if(typeof n.render==`function`){let e=n.render;return t=>i(()=>e(t,w()))}return n.render};return[t(()=>t(()=>!h.disableStyleElements())()?(()=>{var e=c(R);return u(()=>h.nonce(),t=>{r(e,`nonce`,t)}),e})():void 0),f(j,o(k,{get id(){return O()},get disabled(){return _()},get type(){return b()?`text`:`password`},get autocomplete(){return t(()=>!!b())()?`off`:n.autoComplete??n.autocomplete??`current-password`},get autocapitalize(){return n.autocapitalize??`off`},get autocorrect(){return n.autocorrect??`off`},get spellcheck(){return n.spellcheck===void 0?`false`:String(n.spellcheck)},get"data-revealed"(){return g()?``:void 0},ref:[n.ref,e=>S(e)],get render(){return A()},get class(){return[z,typeof n.class==`function`?n.class(w()):n.class]},get style(){return t(()=>typeof n.style==`function`)()?n.style(w()):n.style}}))]}var[H,,U]=S(`PasswordFieldToggle`);function W(e){return typeof ShadowRoot<`u`&&e instanceof ShadowRoot}function G(e){let n=F(),r=()=>!!(n.state().disabled||e.disabled),i=()=>n.state().revealed,a=ne({disabled:r,nativeButton:()=>te(e.nativeButton,e.render),tabIndex:()=>typeof e.tabindex==`boolean`?void 0:e.tabindex,type:()=>`button`}),c={get revealed(){return i()},get disabled(){return r()}},l=e=>{let t=n.inputRef.current;if(e.button!==0||!t)return;let r=t.getRootNode();(W(r)?r.activeElement:(t.ownerDocument??document).activeElement)===t&&e.preventDefault()},u=e=>{a.handleClick(e,e=>{n.requestRevealed(D.none,e,e.currentTarget)})},p=d(e,`disabled`,`nativeButton`,`render`,`class`,`style`,`ref`,`tabindex`,`onMouseDown`,`onClick`,`onKeyDown`,`onKeyUp`);return f(H,{value:r,get children(){return f(A,o({defaultTag:`button`,get render(){return e.render},state:c,get"aria-pressed"(){return i()?`true`:`false`},get"aria-controls"(){return n.inputId()},get"data-revealed"(){return i()?``:void 0},get"data-disabled"(){return a.dataDisabled()},get role(){return a.role()},get tabindex(){return a.tabIndex()},get"aria-disabled"(){return a.ariaDisabled()},get disabled(){return a.disabled()}},p,{get type(){return a.type()},ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?s(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(c):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(c):e.style},get onMouseDown(){return M(e.onMouseDown,l)},get onClick(){return M(e.onClick,u)},get onKeyDown(){return M(e.onKeyDown,a.handleKeyDown)},get onKeyUp(){return M(e.onKeyUp,a.handleKeyUp)}}))}})}function K(n){let r=F(),i=U(),s=()=>r.state().revealed,c=()=>i?i():r.state().disabled,l=N({open:()=>n.match===void 0||n.match===`on`===s()}),[u,p]=e(null);a(()=>u(),e=>{if(e)return l.registerElement(e)});let m={get revealed(){return s()},get disabled(){return c()},get transitionStatus(){return l.transitionStatus()}},h=d(n,`match`,`render`,`class`,`style`,`ref`);return t(()=>t(()=>!!l.mounted())()?f(A,o({defaultTag:`span`,get render(){return n.render},state:m,"aria-hidden":`true`,get"data-revealed"(){return s()?``:void 0},get"data-disabled"(){return c()?``:void 0},get"data-starting-style"(){return l.dataAttrs[`data-starting-style`]},get"data-ending-style"(){return l.dataAttrs[`data-ending-style`]}},h,{ref:[n.ref,e=>p(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(m):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(m):n.style}})):void 0)}var q=g(`<label class="text-sm font-bold text-neutral-950 dark:text-white">Password`),J=g(`<div class="flex w-full max-w-64 flex-col items-start gap-1">`),Y=g(`<svg><path d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"stroke=currentColor stroke-width=1></path><circle cx=8 cy=8 r=2.5 stroke=currentColor stroke-width=1>`),ae=g(`<svg><path d="M5.854 3.733C6.503 3.485 7.219 3.333 8 3.333C12.333 3.333 14.667 8 14.667 8C14.667 8 13.996 9.341 12.707 10.585M11.537 11.537C10.571 12.188 9.388 12.667 8 12.667C3.667 12.667 1.333 8 1.333 8C1.333 8 2.411 5.844 4.463 4.463"stroke=currentColor stroke-width=1></path><path d="M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232M7.646 5.525A2.5 2.5 0 0 1 10.475 8.354"stroke=currentColor stroke-width=1></path><path d="M2 2l12 12"stroke=currentColor stroke-width=1>`);function oe(){let e=m();var t=c(J);return h(t,f(I,{id:e,get children(){return[(()=>{var t=c(q);return r(t,`for`,e),t})(),f(L,{class:`box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white`,get children(){return[f(V,{placeholder:`Enter your password`,class:`box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400`}),f(G,{"aria-label":`Show password`,class:`grid h-full aspect-square shrink-0 place-items-center rounded-none *:[grid-area:1/1] border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white`,get children(){return[f(K,{match:`off`,get children(){return f(ce,{})}}),f(K,{match:`on`,get children(){return f(se,{})}})]}})]}})]}})),t}function se(e){var t=c(Y);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,class:`block`},e],!0),l(),t}function ce(e){var t=c(ae);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,class:`block`},e],!0),l(),t}var le=g(`<label class="text-sm font-bold text-neutral-950 dark:text-white">Password`),ue=g(`<div class="flex w-full max-w-64 flex-col items-start gap-1">`),de=g(`<svg><mask><rect width=16 height=16 fill=white stroke=none></rect><path d="M2.53 1.47l12 12"stroke=black stroke-width=1.5 pathLength=1 stroke-dasharray=1 class="[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-150 ease-in-out group-data-[revealed]:[stroke-dashoffset:1] group-data-[revealed]:ease-linear motion-reduce:transition-none"></path></mask><g><path d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"></path><circle cx=8 cy=8 r=2.5></circle></g><path d="M2 2l12 12"pathLength=1 stroke-dasharray=1 class="[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-150 ease-in-out group-data-[revealed]:[stroke-dashoffset:1] group-data-[revealed]:ease-linear motion-reduce:transition-none">`);function fe(){let e=m();var t=c(ue);return h(t,f(I,{id:e,get children(){return[(()=>{var t=c(le);return r(t,`for`,e),t})(),f(L,{class:`box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white`,get children(){return[f(V,{placeholder:`Enter your password`,class:`box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400`}),f(G,{"aria-label":`Show password`,class:`grid h-full aspect-square shrink-0 place-items-center rounded-none border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white`,get children(){return f(K,{class:`group`,get children(){return f(pe,{class:`block`})}})}})]}})]}})),t}function pe(e){let t=m();var i=c(de),a=i.firstChild,o=a.nextSibling;return n(i,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`},e],!0),r(a,`id`,t),r(o,`mask`,`url(#${t})`),l(),i}var me=g(`<label class="text-sm font-bold text-neutral-950 dark:text-white">Password`),he=g(`<div class="flex w-full max-w-64 flex-col items-start gap-1">`),ge=g(`<svg><path d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"stroke=currentColor stroke-width=1></path><circle cx=8 cy=8 r=2.5 stroke=currentColor stroke-width=1>`),X=g(`<svg><path d="M5.854 3.733C6.503 3.485 7.219 3.333 8 3.333C12.333 3.333 14.667 8 14.667 8C14.667 8 13.996 9.341 12.707 10.585M11.537 11.537C10.571 12.188 9.388 12.667 8 12.667C3.667 12.667 1.333 8 1.333 8C1.333 8 2.411 5.844 4.463 4.463"stroke=currentColor stroke-width=1></path><path d="M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232M7.646 5.525A2.5 2.5 0 0 1 10.475 8.354"stroke=currentColor stroke-width=1></path><path d="M2 2l12 12"stroke=currentColor stroke-width=1>`);function _e(){let e=m();var t=c(he);return h(t,f(I,{id:e,get children(){return[(()=>{var t=c(me);return r(t,`for`,e),t})(),f(L,{class:`box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white`,get children(){return[f(V,{placeholder:`Enter your password`,class:`box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400`}),f(G,{"aria-label":`Show password`,class:`grid h-full aspect-square shrink-0 place-items-center rounded-none *:[grid-area:1/1] border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white`,get children(){return[f(K,{match:`off`,class:`transition-[opacity,scale] duration-150 data-[ending-style]:scale-50 data-[ending-style]:opacity-0 data-[starting-style]:scale-50 data-[starting-style]:opacity-0 motion-reduce:transition-none`,get children(){return f(ye,{})}}),f(K,{match:`on`,class:`transition-[opacity,scale] duration-150 data-[ending-style]:scale-50 data-[ending-style]:opacity-0 data-[starting-style]:scale-50 data-[starting-style]:opacity-0 motion-reduce:transition-none`,get children(){return f(ve,{})}})]}})]}})]}})),t}function ve(e){var t=c(ge);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,class:`block`},e],!0),l(),t}function ye(e){var t=c(X);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,class:`block`},e],!0),l(),t}var Z=x("# Password Field\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nProvides the password visibility and the input's id to the other parts.\nDoesn't render its own HTML element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | The id of the input element. |\n| revealed | `boolean` | - | Whether the password is currently revealed as plain text. To render an uncontrolled password field, use the `defaultRevealed` prop instead. |\n| defaultRevealed | `boolean` | `false` | Whether the password is initially revealed as plain text. To render a controlled password field, use the `revealed` prop instead. |\n| onRevealedChange | `((revealed: boolean, eventDetails: PasswordFieldRoot.ChangeEventDetails) => void)` | - | Callback fired when the password visibility is requested to change. Besides the toggle, submitting the owning form hides the password (`'form-submit'`), and resetting it restores the initial visibility (`'form-reset'`). When `revealed` is controlled, a submit or reset is reported even if the visibility already matches. To submit from code, call `form.requestSubmit()`: `form.submit()` fires no `submit` event, so the password stays revealed. To prevent either change, call `eventDetails.cancel()`. Calling `preventDefault()` on the form's event only cancels what the browser does, such as resetting the values. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. Applies to both the input and the toggle. |\n| children | `JSX.Element` | - | The parts of the password field. |\n\n### Group\n\nGroups the password input and its visibility toggle.\nRenders a `<div>` element.\n\n**Group Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PasswordFieldGroupState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PasswordFieldGroupState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PasswordFieldGroupState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Group Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-revealed | - | Present when the password is revealed as plain text. |\n| data-disabled | - | Present when the field is disabled. |\n| data-valid | - | Present when the field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the field's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the field is filled (when wrapped in Field.Root). |\n| data-focused | - | Present when the field is focused (when wrapped in Field.Root). |\n\n### Input\n\nThe password input.\nRenders an `<input>` element.\nIt turns `autocomplete` off while revealed, so browsers don't save the password to autofill\nhistory.\n\n**Input Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| onValueChange | `((value: string, eventDetails: Input.ChangeEventDetails) => void)` | - | Callback fired when the `value` changes. Use when controlled. |\n| defaultValue | `ElementPropsOf<'input'>['value']` | - | The default value of the input. Use when uncontrolled. |\n| value | `ElementPropsOf<'input'>['value']` | - | The value of the input. Use when controlled. |\n| onInput | `JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<InputEvent>>` | - | - |\n| onChange | `JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<Event>>` | - | - |\n| onFocus | `JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>>` | - | - |\n| onBlur | `JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>>` | - | - |\n| id | `string` | - | The id of the input element. The toggle's `aria-controls` follows it once the input mounts. To point it at the input in server-rendered markup, set `id` on `PasswordField.Root` instead. Inside a Field, the Field's id is used until hydration. |\n| autoComplete | `InputProps['autocomplete']` | `'current-password'` | The browser autofill hint for the input. Use `'new-password'` on sign-up or change-password forms so browsers and password managers offer to generate one. While the password is revealed, the input renders `autocomplete=\"off\"` instead. Set it here rather than on a `render` element, whose props take precedence. |\n| class | `ClassValue \\| ((state: PasswordFieldInputState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PasswordFieldInputState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PasswordFieldInputState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Input Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-revealed | - | Present when the password is revealed as plain text. |\n| data-disabled | - | Present when the input is disabled. |\n| data-valid | - | Present when the input is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the input is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the input has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the input's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the input is filled (when wrapped in Field.Root). |\n| data-focused | - | Present when the input is focused (when wrapped in Field.Root). |\n\n### Toggle\n\nA button that toggles the password's visibility.\nRenders a `<button>` element.\nLabel it with `aria-label` or text outside the indicator, which is hidden from assistive\ntechnology.\nIts pressed state is announced to screen readers, so don't change the label when it's pressed.\n\n**Toggle Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the toggle should ignore user interaction. Use the `disabled` prop on `PasswordField.Root` to disable the input as well. |\n| class | `ClassValue \\| ((state: PasswordFieldToggleState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PasswordFieldToggleState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PasswordFieldToggleState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Toggle Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-revealed | - | Present when the password is revealed as plain text. |\n| data-disabled | - | Present when the toggle is disabled. |\n\n### ToggleIndicator\n\nIndicates whether the password is revealed or hidden.\nRenders a `<span>` element that is hidden from assistive technology.\n\n**ToggleIndicator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| match | `'on' \\| 'off'` | - | The password state the indicator renders in. Use `'on'` for the icon shown while the password is revealed (the toggle is pressed), and `'off'` for the icon shown while it is hidden. When omitted, the indicator always renders. |\n| class | `ClassValue \\| ((state: PasswordFieldToggleIndicatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PasswordFieldToggleIndicatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PasswordFieldToggleIndicatorState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ToggleIndicator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-revealed | - | Present when the password is revealed as plain text. |\n| data-disabled | - | Present when the toggle is disabled. |\n| data-starting-style | - | Present when the indicator is animating in. |\n| data-ending-style | - | Present when the indicator is animating out. |\n",[`Root`,`Group`,`Input`,`Toggle`,`ToggleIndicator`]);function Q(e){let t=Object.assign({a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,Demo:r}=t;return r||$(`Demo`,!0),n||$(`CodeBlock`,!0),y(b,{children:[y(t.blockquote,{children:[`
`,y(t.p,{children:[v(t.strong,{children:`Note:`}),` Password Field is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,v(r,{preview:v(oe,{}),title:`PasswordField.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PasswordField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/password-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PasswordFieldBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-64 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Password</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Enter your password"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Toggle</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Show password"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid h-full aspect-square shrink-0 place-items-center rounded-none *:[grid-area:1/1] border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_29s5v0"> match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"off"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">EyeOffIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_29s5v0"> match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"on"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">EyeIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> EyeIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2.5"</span><span class="__shiki_29s5v0"> stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> EyeOffIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M5.854 3.733C6.503 3.485 7.219 3.333 8 3.333C12.333 3.333 14.667 8 14.667 8C14.667 8 13.996 9.341 12.707 10.585M11.537 11.537C10.571 12.188 9.388 12.667 8 12.667C3.667 12.667 1.333 8 1.333 8C1.333 8 2.411 5.844 4.463 4.463"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232M7.646 5.525A2.5 2.5 0 0 1 10.475 8.354"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2 2l12 12"</span><span class="__shiki_29s5v0"> stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { PasswordField } from '@subf/ui/password-field'
import { createUniqueId } from 'solid-js'

export function PasswordFieldBasicDemo() {
  const id = createUniqueId()
  return (
    <div class="flex w-full max-w-64 flex-col items-start gap-1">
      <PasswordField.Root id={id}>
        <label for={id} class="text-sm font-bold text-neutral-950 dark:text-white">
          Password
        </label>
        <PasswordField.Group class="box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white">
          <PasswordField.Input
            placeholder="Enter your password"
            class="box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400"
          />
          <PasswordField.Toggle
            aria-label="Show password"
            class="grid h-full aspect-square shrink-0 place-items-center rounded-none *:[grid-area:1/1] border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white"
          >
            <PasswordField.ToggleIndicator match="off">
              <EyeOffIcon />
            </PasswordField.ToggleIndicator>
            <PasswordField.ToggleIndicator match="on">
              <EyeIcon />
            </PasswordField.ToggleIndicator>
          </PasswordField.Toggle>
        </PasswordField.Group>
      </PasswordField.Root>
    </div>
  )
}

function EyeIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="block" {...props}>
      <path
        d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"
        stroke="currentColor"
        stroke-width="1"
      />
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" stroke-width="1" />
    </svg>
  )
}

function EyeOffIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="block" {...props}>
      <path
        d="M5.854 3.733C6.503 3.485 7.219 3.333 8 3.333C12.333 3.333 14.667 8 14.667 8C14.667 8 13.996 9.341 12.707 10.585M11.537 11.537C10.571 12.188 9.388 12.667 8 12.667C3.667 12.667 1.333 8 1.333 8C1.333 8 2.411 5.844 4.463 4.463"
        stroke="currentColor"
        stroke-width="1"
      />
      <path
        d="M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232M7.646 5.525A2.5 2.5 0 0 1 10.475 8.354"
        stroke="currentColor"
        stroke-width="1"
      />
      <path d="M2 2l12 12" stroke="currentColor" stroke-width="1" />
    </svg>
  )
}`,lang:`tsx`,title:`PasswordField.tsx`})}),`
`,v(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,v(t.code,{children:`<label>`}),` element or the `,v(t.code,{children:`Field`}),` component. See the `,v(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Form events`}),`: Submitting the owning form hides the password, and resetting it restores the initial visibility. `,v(t.code,{children:`preventDefault()`}),` on the form's events doesn't stop this. `,v(t.a,{href:`/handbook/customization#canceling-a-base-ui-event`,children:`Cancel the change`}),` in `,v(t.code,{children:`onRevealedChange`}),` instead.`]}),`
`]}),`
`,v(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,y(t.p,{children:[`Import the component parts and assemble them inside `,v(t.code,{children:`PasswordField.Root`}),`:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PasswordField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/password-field'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Toggle</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Show password"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_29s5v0"> match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"off"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_29s5v0"> match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"on"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { PasswordField } from '@subf/ui/password-field'

export default () => (
  <PasswordField.Root>
    <PasswordField.Group>
      <PasswordField.Input />
      <PasswordField.Toggle aria-label="Show password">
        <PasswordField.ToggleIndicator match="off" />
        <PasswordField.ToggleIndicator match="on" />
      </PasswordField.Toggle>
    </PasswordField.Group>
  </PasswordField.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,v(t.h2,{id:`examples`,children:`Examples`}),`
`,v(t.h3,{id:`animate-icon-path`,children:`Animate icon path`}),`
`,y(t.p,{children:[`Without `,v(t.code,{children:`match`}),`, the indicator stays mounted and reflects the visibility through `,v(t.code,{children:`data-revealed`}),`.
Wrap an icon in it and use `,v(t.code,{children:`data-revealed`}),` to transition parts of the icon, such as the eye's slash.`]}),`
`,v(r,{preview:v(fe,{}),title:`PasswordFieldAnimateIconPath.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PasswordField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/password-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PasswordFieldAnimateIconPathDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-64 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Password</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Enter your password"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Toggle</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Show password"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid h-full aspect-square shrink-0 place-items-center rounded-none border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">EyeIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> EyeIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> maskId</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> slashClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">    '[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-150 ease-in-out group-data-[revealed]:[stroke-dashoffset:1] group-data-[revealed]:ease-linear motion-reduce:transition-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span><span class="__shiki_29s5v0"> stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">mask</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">maskId</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">rect</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"white"</span><span class="__shiki_29s5v0"> stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">          d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2.53 1.47l12 12"</span></span>
<span class="line"><span class="__shiki_29s5v0">          stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"black"</span></span>
<span class="line"><span class="__shiki_29s5v0">          stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">          pathLength</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_29s5v0">          stroke-dasharray</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">slashClassName</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">mask</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">g</span><span class="__shiki_29s5v0"> mask</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`url(#\${</span><span class="__shiki_1zt9fc">maskId</span><span class="__shiki_141hbl">})\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">g</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2 2l12 12"</span><span class="__shiki_29s5v0"> pathLength</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_29s5v0"> stroke-dasharray</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">slashClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { PasswordField } from '@subf/ui/password-field'
import { createUniqueId } from 'solid-js'

export function PasswordFieldAnimateIconPathDemo() {
  const id = createUniqueId()
  return (
    <div class="flex w-full max-w-64 flex-col items-start gap-1">
      <PasswordField.Root id={id}>
        <label for={id} class="text-sm font-bold text-neutral-950 dark:text-white">
          Password
        </label>
        <PasswordField.Group class="box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white">
          <PasswordField.Input
            placeholder="Enter your password"
            class="box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400"
          />
          <PasswordField.Toggle
            aria-label="Show password"
            class="grid h-full aspect-square shrink-0 place-items-center rounded-none border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white"
          >
            <PasswordField.ToggleIndicator class="group">
              <EyeIcon class="block" />
            </PasswordField.ToggleIndicator>
          </PasswordField.Toggle>
        </PasswordField.Group>
      </PasswordField.Root>
    </div>
  )
}

function EyeIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  const maskId = createUniqueId()
  const slashClassName =
    '[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-150 ease-in-out group-data-[revealed]:[stroke-dashoffset:1] group-data-[revealed]:ease-linear motion-reduce:transition-none'
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" {...props}>
      <mask id={maskId}>
        <rect width="16" height="16" fill="white" stroke="none" />
        <path
          d="M2.53 1.47l12 12"
          stroke="black"
          stroke-width="1.5"
          pathLength="1"
          stroke-dasharray="1"
          class={slashClassName}
        />
      </mask>
      <g mask={\`url(#\${maskId})\`}>
        <path d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z" />
        <circle cx="8" cy="8" r="2.5" />
      </g>
      <path d="M2 2l12 12" pathLength="1" stroke-dasharray="1" class={slashClassName} />
    </svg>
  )
}`,lang:`tsx`,title:`PasswordFieldAnimateIconPath.tsx`})}),`
`,v(t.h3,{id:`animate-between-icons`,children:`Animate between icons`}),`
`,y(t.p,{children:[`With `,v(t.code,{children:`match`}),`, each indicator mounts and unmounts as the visibility changes.
Use `,v(t.code,{children:`data-starting-style`}),` and `,v(t.code,{children:`data-ending-style`}),` to animate one icon out while the other animates in.`]}),`
`,v(r,{preview:v(_e,{}),title:`PasswordFieldAnimateBetweenIcons.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PasswordField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/password-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PasswordFieldAnimateBetweenIconsDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-64 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Password</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Enter your password"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PasswordField.Toggle</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Show password"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid h-full aspect-square shrink-0 place-items-center rounded-none *:[grid-area:1/1] border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span></span>
<span class="line"><span class="__shiki_29s5v0">              match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"off"</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-[opacity,scale] duration-150 data-[ending-style]:scale-50 data-[ending-style]:opacity-0 data-[starting-style]:scale-50 data-[starting-style]:opacity-0 motion-reduce:transition-none"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">EyeOffIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span></span>
<span class="line"><span class="__shiki_29s5v0">              match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"on"</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-[opacity,scale] duration-150 data-[ending-style]:scale-50 data-[ending-style]:opacity-0 data-[starting-style]:scale-50 data-[starting-style]:opacity-0 motion-reduce:transition-none"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">EyeIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.ToggleIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PasswordField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> EyeIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2.5"</span><span class="__shiki_29s5v0"> stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> EyeOffIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M5.854 3.733C6.503 3.485 7.219 3.333 8 3.333C12.333 3.333 14.667 8 14.667 8C14.667 8 13.996 9.341 12.707 10.585M11.537 11.537C10.571 12.188 9.388 12.667 8 12.667C3.667 12.667 1.333 8 1.333 8C1.333 8 2.411 5.844 4.463 4.463"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232M7.646 5.525A2.5 2.5 0 0 1 10.475 8.354"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2 2l12 12"</span><span class="__shiki_29s5v0"> stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { PasswordField } from '@subf/ui/password-field'
import { createUniqueId } from 'solid-js'

export function PasswordFieldAnimateBetweenIconsDemo() {
  const id = createUniqueId()
  return (
    <div class="flex w-full max-w-64 flex-col items-start gap-1">
      <PasswordField.Root id={id}>
        <label for={id} class="text-sm font-bold text-neutral-950 dark:text-white">
          Password
        </label>
        <PasswordField.Group class="box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white">
          <PasswordField.Input
            placeholder="Enter your password"
            class="box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400"
          />
          <PasswordField.Toggle
            aria-label="Show password"
            class="grid h-full aspect-square shrink-0 place-items-center rounded-none *:[grid-area:1/1] border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white"
          >
            <PasswordField.ToggleIndicator
              match="off"
              class="transition-[opacity,scale] duration-150 data-[ending-style]:scale-50 data-[ending-style]:opacity-0 data-[starting-style]:scale-50 data-[starting-style]:opacity-0 motion-reduce:transition-none"
            >
              <EyeOffIcon />
            </PasswordField.ToggleIndicator>
            <PasswordField.ToggleIndicator
              match="on"
              class="transition-[opacity,scale] duration-150 data-[ending-style]:scale-50 data-[ending-style]:opacity-0 data-[starting-style]:scale-50 data-[starting-style]:opacity-0 motion-reduce:transition-none"
            >
              <EyeIcon />
            </PasswordField.ToggleIndicator>
          </PasswordField.Toggle>
        </PasswordField.Group>
      </PasswordField.Root>
    </div>
  )
}

function EyeIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="block" {...props}>
      <path
        d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"
        stroke="currentColor"
        stroke-width="1"
      />
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" stroke-width="1" />
    </svg>
  )
}

function EyeOffIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="block" {...props}>
      <path
        d="M5.854 3.733C6.503 3.485 7.219 3.333 8 3.333C12.333 3.333 14.667 8 14.667 8C14.667 8 13.996 9.341 12.707 10.585M11.537 11.537C10.571 12.188 9.388 12.667 8 12.667C3.667 12.667 1.333 8 1.333 8C1.333 8 2.411 5.844 4.463 4.463"
        stroke="currentColor"
        stroke-width="1"
      />
      <path
        d="M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232M7.646 5.525A2.5 2.5 0 0 1 10.475 8.354"
        stroke="currentColor"
        stroke-width="1"
      />
      <path d="M2 2l12 12" stroke="currentColor" stroke-width="1" />
    </svg>
  )
}`,lang:`tsx`,title:`PasswordFieldAnimateBetweenIcons.tsx`})}),`
`,v(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,v(t.h3,{id:`root`,children:`Root`}),`
`,v(Z.Root,{}),`
`,v(t.h3,{id:`group`,children:`Group`}),`
`,v(Z.Group,{}),`
`,v(t.h3,{id:`input`,children:`Input`}),`
`,v(Z.Input,{}),`
`,v(t.h3,{id:`toggle`,children:`Toggle`}),`
`,v(Z.Toggle,{}),`
`,v(t.h3,{id:`toggle-indicator`,children:`ToggleIndicator`}),`
`,v(Z.ToggleIndicator,{})]})}function be(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var xe=e=>{let t=_();return f(t.DocPage,{routePath:`/components/password-field`,title:`Password Field`,description:`An accessible password input with a built-in visibility toggle, form lifecycle handling, and Field integration.`,section:`Components`,packagePath:`@subf/ui/password-field`,baseUiHref:`https://base-ui.com/react/components/password-field`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Animate icon path`,slug:`animate-icon-path`},{depth:3,text:`Animate between icons`,slug:`animate-between-icons`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Toggle`,slug:`toggle`},{depth:3,text:`ToggleIndicator`,slug:`toggle-indicator`}],get children(){return f(be,e)}})},Se={},Ce={title:`Password Field`,description:`An accessible password input with a built-in visibility toggle, form lifecycle handling, and Field integration.`,section:`Components`,package:`@subf/ui/password-field`,baseUi:`https://base-ui.com/react/components/password-field`};export{xe as default,Ce as frontmatter,Se as route};