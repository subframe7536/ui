import{a as e,o as t,s as n,t as r}from"./mdx-components-CdgCjL0H.js";import{D as i,I as a,N as o,Nt as s,Q as c,X as l,at as u,c as d,h as f,j as p,lt as m,m as h,pt as g,rt as _,ut as v,w as y,z as b}from"./base-DXLCz4VU.js";import{t as x}from"./createTypes-BltND2U8.js";import{$n as S,Fn as C,Mt as w,Rt as T,_r as E,an as D,ar as O,dr as k,er as A,rr as j,vr as M,wr as N}from"./DocsLayout-DLltVlax.js";import{n as P}from"./FieldsetRootContext-BoqE28T9.js";import{t as ee}from"./Input-Cv6LRFyH.js";import{t as te}from"./csp-context-BHKh8Veu.js";var[F,I]=N(`PasswordFieldRoot`),L=`form-submit`,ne=`form-reset`;function R(e){let t=P(!0),n=w(!0),r=T(),i=()=>!!(t?.disabled()||n.disabled()||e.disabled),a=E(void 0,`password-field`),o=()=>e.id??(r.hasProvider?void 0:a()),[c,u]=_(void 0),d=()=>(c()??r.controlId()??o())||void 0,f=()=>e.revealed!==void 0,p=s(()=>!!(e.revealed??e.defaultRevealed??!1)),[m,h]=_(p),g=()=>f()?!!e.revealed:m(),v=null,y=p,b={state:M(n.state,{get disabled(){return i()},get revealed(){return g()}}),requestRevealed:(t,n,r)=>{let i=s(f),a=i?s(g):y,o=!a;t===`form-submit`?o=!1:t===`form-reset`&&(o=p);let c=i&&t!==S.none;if(o===a&&!c)return;let l=j(t,n,r);e.onRevealedChange?.(o,l),l.isCanceled||i||(y=o,h(o))},inputId:d,fallbackInputId:o,setRenderedInputId:u,getInputElement:()=>v,setInputElement:e=>{v=e}};return l(F,{value:b,get children(){return e.children}})}function z(e){let t=I(),n=v(e,`ref`);return l(k,m({defaultTag:`div`,get state(){return t.state},get"data-revealed"(){return t.state.revealed},get"data-disabled"(){return t.state.disabled},get"data-valid"(){return t.state.valid===!0},get"data-invalid"(){return t.state.valid===!1},get"data-touched"(){return t.state.touched},get"data-dirty"(){return t.state.dirty},get"data-filled"(){return t.state.filled},get"data-focused"(){return t.state.focused}},n,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?d(n,t):e.ref=t}}))}var re=b(`<style>.base-ui-hide-native-reveal::-ms-reveal{display:none}`),ie=`base-ui-hide-native-reveal`;function ae(e){return typeof ShadowRoot<`u`&&e instanceof ShadowRoot}function B(e){let t=I(),n=w(!0),r=T(),a=te(),u=()=>t.state.revealed,d=()=>t.state.disabled,[p,y]=_(s(u)),b=()=>u()&&!p(),[x,S]=_(null),C=null,E=M(n.state,{get disabled(){return d()},get revealed(){return u()}}),D=e=>{let n=t.getInputElement();n&&e.target===n.form&&t.requestRevealed(e.type===`submit`?L:ne,e)};c(()=>x(),e=>{if(!e)return;if(t.setInputElement(e),e!==C&&e.type!==`password`){let t=e.type;e.type=`password`,e.type=t}C=e;let n=e.ownerDocument??document,r=e.getRootNode(),i=ae(r)?[n,r]:[n];for(let e of i)e.addEventListener(`reset`,D,!0),e.addEventListener(`submit`,D,!0);return()=>{for(let e of i)e.removeEventListener(`reset`,D,!0),e.removeEventListener(`submit`,D,!0);t.getInputElement()===e&&t.setInputElement(null)}}),g(()=>{y(!1)});let O=()=>e.id??t.fallbackInputId(),k;c(()=>[x(),O(),r.controlId()],([e])=>{let n=e?.id||void 0;n!==k&&(k=n,t.setRenderedInputId(n))}),g(()=>()=>{k!==void 0&&(k=void 0,t.setRenderedInputId(void 0))});let A=v(e,`id`,`autoComplete`,`autocomplete`,`autocapitalize`,`autocorrect`,`spellcheck`,`class`,`style`,`render`,`ref`),j=()=>{let t=e.render;if(t)return e=>s(()=>t(e,E))};return[i(()=>i(()=>!a.disableStyleElements())()?(()=>{var e=f(re);return h(()=>a.nonce(),t=>{o(e,`nonce`,t)}),e})():void 0),l(ee,m(A,{get id(){return O()},get disabled(){return d()},get type(){return b()?`text`:`password`},get autocomplete(){return i(()=>!!b())()?`off`:e.autoComplete??e.autocomplete??`current-password`},get autocapitalize(){return e.autocapitalize??`off`},get autocorrect(){return e.autocorrect??`off`},get spellcheck(){return e.spellcheck===void 0?`false`:String(e.spellcheck)},get"data-revealed"(){return u()},ref:[e.ref,e=>S(e)],get render(){return j()},get class(){return[ie,typeof e.class==`function`?e.class(E):e.class]},get style(){return i(()=>typeof e.style==`function`)()?e.style(E):e.style}}))]}var[V,H]=N(`PasswordFieldToggle`,{optional:!0});function U(e){let t=I(),n=()=>!!(t.state.disabled||e.disabled),r=()=>t.state.revealed,i=O({disabled:n,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>typeof e.tabindex==`boolean`?void 0:e.tabindex,type:()=>`button`}),a={get revealed(){return r()},get disabled(){return n()}},o=e=>{let n=t.getInputElement();e.button===0&&n&&C(n.ownerDocument??document)===n&&e.preventDefault()},s=e=>{i.handleClick(e,e=>{t.requestRevealed(S.none,e,e.currentTarget)})},c=v(e,`disabled`,`nativeButton`,`ref`,`tabindex`,`onMouseDown`,`onClick`,`onKeyDown`,`onKeyUp`);return l(V,{value:{get disabled(){return n()}},get children(){return l(k,m({defaultTag:`button`,state:a,get"aria-pressed"(){return r()?`true`:`false`},get"aria-controls"(){return t.inputId()},get"data-revealed"(){return r()},get"data-disabled"(){return i.dataDisabled()},get role(){return i.role()},get tabindex(){return i.tabIndex()},get"aria-disabled"(){return i.ariaDisabled()},get disabled(){return i.disabled()}},c,{get type(){return i.type()},ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?d(n,t):e.ref=t},get onMouseDown(){return A(e.onMouseDown,o)},get onClick(){return A(e.onClick,s)},get onKeyDown(){return A(e.onKeyDown,i.handleKeyDown)},get onKeyUp(){return A(e.onKeyUp,i.handleKeyUp)}}))}})}function W(e){let t=I(),n=H(),r=()=>t.state.revealed,a=()=>n?n.disabled:t.state.disabled,o=D({open:()=>e.match===void 0||e.match===`on`===r()}),s=o.createElementRef(),c={get revealed(){return r()},get disabled(){return a()},get transitionStatus(){return o.transitionStatus()}},u=v(e,`match`,`ref`);return i(()=>i(()=>!!o.mounted())()?l(k,m({defaultTag:`span`,state:c,"aria-hidden":`true`,get"data-revealed"(){return r()},get"data-disabled"(){return a()},get"data-starting-style"(){return o.dataAttrs[`data-starting-style`]},get"data-ending-style"(){return o.dataAttrs[`data-ending-style`]}},u,{ref:[e.ref,s]})):void 0)}var G=b(`<label class="text-sm font-bold text-neutral-950 dark:text-white">Password`),K=b(`<div class="flex w-full max-w-64 flex-col items-start gap-1">`),q=b(`<svg><path d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"stroke=currentColor stroke-width=1></path><circle cx=8 cy=8 r=2.5 stroke=currentColor stroke-width=1>`),oe=b(`<svg><path d="M5.854 3.733C6.503 3.485 7.219 3.333 8 3.333C12.333 3.333 14.667 8 14.667 8C14.667 8 13.996 9.341 12.707 10.585M11.537 11.537C10.571 12.188 9.388 12.667 8 12.667C3.667 12.667 1.333 8 1.333 8C1.333 8 2.411 5.844 4.463 4.463"stroke=currentColor stroke-width=1></path><path d="M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232M7.646 5.525A2.5 2.5 0 0 1 10.475 8.354"stroke=currentColor stroke-width=1></path><path d="M2 2l12 12"stroke=currentColor stroke-width=1>`);function se(){let e=u();var t=f(K);return y(t,l(R,{id:e,get children(){return[(()=>{var t=f(G);return o(t,`for`,e),t})(),l(z,{class:`box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white`,get children(){return[l(B,{placeholder:`Enter your password`,class:`box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400`}),l(U,{"aria-label":`Show password`,class:`grid h-full aspect-square shrink-0 place-items-center rounded-none *:[grid-area:1/1] border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white`,get children(){return[l(W,{match:`off`,get children(){return l(le,{})}}),l(W,{match:`on`,get children(){return l(ce,{})}})]}})]}})]}})),t}function ce(e){var t=f(q);return a(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,class:`block`},e],!0),p(),t}function le(e){var t=f(oe);return a(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,class:`block`},e],!0),p(),t}var ue=b(`<label class="text-sm font-bold text-neutral-950 dark:text-white">Password`),de=b(`<div class="flex w-full max-w-64 flex-col items-start gap-1">`),fe=b(`<svg><mask><rect width=16 height=16 fill=white stroke=none></rect><path d="M2.53 1.47l12 12"stroke=black stroke-width=1.5 pathLength=1 stroke-dasharray=1 class="[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-150 ease-in-out group-data-[revealed]:[stroke-dashoffset:1] group-data-[revealed]:ease-linear motion-reduce:transition-none"></path></mask><g><path d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"></path><circle cx=8 cy=8 r=2.5></circle></g><path d="M2 2l12 12"pathLength=1 stroke-dasharray=1 class="[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-150 ease-in-out group-data-[revealed]:[stroke-dashoffset:1] group-data-[revealed]:ease-linear motion-reduce:transition-none">`);function pe(){let e=u();var t=f(de);return y(t,l(R,{id:e,get children(){return[(()=>{var t=f(ue);return o(t,`for`,e),t})(),l(z,{class:`box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white`,get children(){return[l(B,{placeholder:`Enter your password`,class:`box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400`}),l(U,{"aria-label":`Show password`,class:`grid h-full aspect-square shrink-0 place-items-center rounded-none border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white`,get children(){return l(W,{class:`group`,get children(){return l(me,{class:`block`})}})}})]}})]}})),t}function me(e){let t=u();var n=f(fe),r=n.firstChild,i=r.nextSibling;return a(n,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`},e],!0),o(r,`id`,t),o(i,`mask`,`url(#${t})`),p(),n}var he=b(`<label class="text-sm font-bold text-neutral-950 dark:text-white">Password`),ge=b(`<div class="flex w-full max-w-64 flex-col items-start gap-1">`),_e=b(`<svg><path d="M1.333 8s2.334-4.667 6.667-4.667S14.667 8 14.667 8 12.333 12.667 8 12.667 1.333 8 1.333 8Z"stroke=currentColor stroke-width=1></path><circle cx=8 cy=8 r=2.5 stroke=currentColor stroke-width=1>`),ve=b(`<svg><path d="M5.854 3.733C6.503 3.485 7.219 3.333 8 3.333C12.333 3.333 14.667 8 14.667 8C14.667 8 13.996 9.341 12.707 10.585M11.537 11.537C10.571 12.188 9.388 12.667 8 12.667C3.667 12.667 1.333 8 1.333 8C1.333 8 2.411 5.844 4.463 4.463"stroke=currentColor stroke-width=1></path><path d="M9.768 9.768A2.5 2.5 0 0 1 6.232 6.232M7.646 5.525A2.5 2.5 0 0 1 10.475 8.354"stroke=currentColor stroke-width=1></path><path d="M2 2l12 12"stroke=currentColor stroke-width=1>`);function J(){let e=u();var t=f(ge);return y(t,l(R,{id:e,get children(){return[(()=>{var t=f(he);return o(t,`for`,e),t})(),l(z,{class:`box-border flex h-8 w-full items-center border border-neutral-950 bg-white text-neutral-950 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:has-[input:focus-visible]:outline-white`,get children(){return[l(B,{placeholder:`Enter your password`,class:`box-border h-full min-w-0 flex-1 rounded-none border-none bg-transparent px-2 py-0 text-sm font-normal any-pointer-coarse:text-base text-inherit placeholder:text-neutral-500 focus:outline-none autofill:bg-clip-text dark:placeholder:text-neutral-400`}),l(U,{"aria-label":`Show password`,class:`grid h-full aspect-square shrink-0 place-items-center rounded-none *:[grid-area:1/1] border-none bg-transparent text-inherit select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white`,get children(){return[l(W,{match:`off`,class:`transition-[opacity,scale] duration-150 data-[ending-style]:scale-50 data-[ending-style]:opacity-0 data-[starting-style]:scale-50 data-[starting-style]:opacity-0 motion-reduce:transition-none`,get children(){return l(be,{})}}),l(W,{match:`on`,class:`transition-[opacity,scale] duration-150 data-[ending-style]:scale-50 data-[ending-style]:opacity-0 data-[starting-style]:scale-50 data-[starting-style]:opacity-0 motion-reduce:transition-none`,get children(){return l(ye,{})}})]}})]}})]}})),t}function ye(e){var t=f(_e);return a(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,class:`block`},e],!0),p(),t}function be(e){var t=f(ve);return a(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,class:`block`},e],!0),p(),t}var Y=x("# Password Field\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nProvides the password visibility and the input's id to the other parts.\nDoesn't render its own HTML element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | The id of the input element. |\n| revealed | `boolean` | - | Whether the password is currently revealed as plain text. To render an uncontrolled password field, use the `defaultRevealed` prop instead. |\n| defaultRevealed | `boolean` | `false` | Whether the password is initially revealed as plain text. To render a controlled password field, use the `revealed` prop instead. |\n| onRevealedChange | `((revealed: boolean, eventDetails: PasswordFieldRoot.ChangeEventDetails) => void)` | - | Callback fired when the password visibility is requested to change. Besides the toggle, submitting the owning form hides the password (`'form-submit'`), and resetting it restores the initial visibility (`'form-reset'`). When `revealed` is controlled, a submit or reset is reported even if the visibility already matches. To submit from code, call `form.requestSubmit()`: `form.submit()` fires no `submit` event, so the password stays revealed. To prevent either change, call `eventDetails.cancel()`. Calling `preventDefault()` on the form's event only cancels what the browser does, such as resetting the values. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. Applies to both the input and the toggle. |\n| children | `JSX.Element` | - | The parts of the password field. |\n\n### Group\n\nGroups the password input and its visibility toggle.\nRenders a `<div>` element.\n\n**Group Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PasswordFieldGroupState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PasswordFieldGroupState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PasswordFieldGroupState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Group Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-revealed | - | Present when the password is revealed as plain text. |\n| data-disabled | - | Present when the field is disabled. |\n| data-valid | - | Present when the field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the field's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the field is filled (when wrapped in Field.Root). |\n| data-focused | - | Present when the field is focused (when wrapped in Field.Root). |\n\n### Input\n\nThe password input.\nRenders an `<input>` element.\nIt turns `autocomplete` off while revealed, so browsers don't save the password to autofill\nhistory.\n\n**Input Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| onValueChange | `((value: string, eventDetails: Input.ChangeEventDetails) => void)` | - | Callback fired when the `value` changes. Use when controlled. |\n| defaultValue | `ElementPropsOf<'input'>['value']` | - | The default value of the input. Use when uncontrolled. |\n| value | `ElementPropsOf<'input'>['value']` | - | The value of the input. Use when controlled. |\n| onInput | `JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<InputEvent>>` | - | - |\n| onChange | `JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<Event>>` | - | - |\n| onFocus | `JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>>` | - | - |\n| onBlur | `JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>>` | - | - |\n| id | `string` | - | The id of the input element. The toggle's `aria-controls` follows it once the input mounts. To point it at the input in server-rendered markup, set `id` on `PasswordField.Root` instead. Inside a Field, the Field's id is used until hydration. |\n| autoComplete | `InputProps['autocomplete']` | `'current-password'` | The browser autofill hint for the input. Use `'new-password'` on sign-up or change-password forms so browsers and password managers offer to generate one. While the password is revealed, the input renders `autocomplete=\"off\"` instead. Set it here rather than on a `render` element, whose props take precedence. |\n| class | `ClassValue \\| ((state: PasswordFieldInputState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PasswordFieldInputState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PasswordFieldInputState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Input Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-revealed | - | Present when the password is revealed as plain text. |\n| data-disabled | - | Present when the input is disabled. |\n| data-valid | - | Present when the input is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the input is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the input has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the input's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the input is filled (when wrapped in Field.Root). |\n| data-focused | - | Present when the input is focused (when wrapped in Field.Root). |\n\n### Toggle\n\nA button that toggles the password's visibility.\nRenders a `<button>` element.\nLabel it with `aria-label` or text outside the indicator, which is hidden from assistive\ntechnology.\nIts pressed state is announced to screen readers, so don't change the label when it's pressed.\n\n**Toggle Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the toggle should ignore user interaction. Use the `disabled` prop on `PasswordField.Root` to disable the input as well. |\n| class | `ClassValue \\| ((state: PasswordFieldToggleState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PasswordFieldToggleState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PasswordFieldToggleState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Toggle Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-revealed | - | Present when the password is revealed as plain text. |\n| data-disabled | - | Present when the toggle is disabled. |\n\n### ToggleIndicator\n\nIndicates whether the password is revealed or hidden.\nRenders a `<span>` element that is hidden from assistive technology.\n\n**ToggleIndicator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| match | `'on' \\| 'off'` | - | The password state the indicator renders in. Use `'on'` for the icon shown while the password is revealed (the toggle is pressed), and `'off'` for the icon shown while it is hidden. When omitted, the indicator always renders. |\n| class | `ClassValue \\| ((state: PasswordFieldToggleIndicatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PasswordFieldToggleIndicatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PasswordFieldToggleIndicatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ToggleIndicator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-revealed | - | Present when the password is revealed as plain text. |\n| data-disabled | - | Present when the toggle is disabled. |\n| data-starting-style | - | Present when the indicator is animating in. |\n| data-ending-style | - | Present when the indicator is animating out. |\n",[`Root`,`Group`,`Input`,`Toggle`,`ToggleIndicator`]);function X(i){let a=Object.assign({a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),n(e,{children:[n(a.blockquote,{children:[`
`,n(a.p,{children:[t(a.strong,{children:`Note:`}),` Password Field is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,t(s,{preview:t(se,{}),title:`PasswordField.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,t(a.code,{children:`<label>`}),` element or the `,t(a.code,{children:`Field`}),` component. See the `,t(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Form events`}),`: Submitting the owning form hides the password, and resetting it restores the initial visibility. `,t(a.code,{children:`preventDefault()`}),` on the form's events doesn't stop this. `,t(a.a,{href:`/handbook/customization#canceling-a-base-ui-event`,children:`Cancel the change`}),` in `,t(a.code,{children:`onRevealedChange`}),` instead.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and assemble them inside `,t(a.code,{children:`PasswordField.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PasswordField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/password-field'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { PasswordField } from '@subf/ui/password-field'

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
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`animate-icon-path`,children:`Animate icon path`}),`
`,n(a.p,{children:[`Without `,t(a.code,{children:`match`}),`, the indicator stays mounted and reflects the visibility through `,t(a.code,{children:`data-revealed`}),`.
Wrap an icon in it and use `,t(a.code,{children:`data-revealed`}),` to transition parts of the icon, such as the eye's slash.`]}),`
`,t(s,{preview:t(pe,{}),title:`PasswordFieldAnimateIconPath.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`animate-between-icons`,children:`Animate between icons`}),`
`,n(a.p,{children:[`With `,t(a.code,{children:`match`}),`, each indicator mounts and unmounts as the visibility changes.
Use `,t(a.code,{children:`data-starting-style`}),` and `,t(a.code,{children:`data-ending-style`}),` to animate one icon out while the other animates in.`]}),`
`,t(s,{preview:t(J,{}),title:`PasswordFieldAnimateBetweenIcons.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(Y.Root,{}),`
`,t(a.h3,{id:`group`,children:`Group`}),`
`,t(Y.Group,{}),`
`,t(a.h3,{id:`input`,children:`Input`}),`
`,t(Y.Input,{}),`
`,t(a.h3,{id:`toggle`,children:`Toggle`}),`
`,t(Y.Toggle,{}),`
`,t(a.h3,{id:`toggle-indicator`,children:`ToggleIndicator`}),`
`,t(Y.ToggleIndicator,{})]})}function xe(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(X,e)})):X(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Se=e=>t(xe,Object.assign({frontmatter:Q,headings:$,routePath:`/components/password-field`,path:`components/password-field/index`},e)),Ce={info:{title:`Password Field`,description:`An accessible password input with a built-in visibility toggle, form lifecycle handling, and Field integration.`,section:`Components`},metadata:{title:`Password Field — @subf/ui`,description:`An accessible password input with a built-in visibility toggle, form lifecycle handling, and Field integration.`,meta:[{property:`og:title`,content:`Password Field — @subf/ui`},{property:`og:description`,content:`An accessible password input with a built-in visibility toggle, form lifecycle handling, and Field integration.`},{property:`og:url`,content:`https://ui.subf.dev/components/password-field`},{name:`twitter:title`,content:`Password Field — @subf/ui`},{name:`twitter:description`,content:`An accessible password input with a built-in visibility toggle, form lifecycle handling, and Field integration.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/password-field`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/password-field`},{rel:`alternate`,href:`/preview/fix-solid2-batch4-inputs-toast-layout/components/password-field.md`}]}},Q={title:`Password Field`,description:`An accessible password input with a built-in visibility toggle, form lifecycle handling, and Field integration.`,section:`Components`,package:`@subf/ui/password-field`,baseUi:`https://base-ui.com/react/components/password-field`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Animate icon path`,slug:`animate-icon-path`},{depth:3,text:`Animate between icons`,slug:`animate-between-icons`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Toggle`,slug:`toggle`},{depth:3,text:`ToggleIndicator`,slug:`toggle-indicator`}];export{Se as default,Q as frontmatter,$ as headings,Ce as route};