import{a as e,o as t,s as n,t as r}from"./mdx-components-DpfHKQty.js";import{D as i,J as a,K as o,M as s,N as c,U as l,X as u,Z as d,d as f,et as p,g as m,h,j as ee,kt as te,m as ne,ot as g,st as _,w as v,z as y}from"./base-W-7qyuu9.js";import{t as re}from"./createTypes-ZdRk3rWz.js";import{t as ie}from"./create-context-provider-DBbvOEOS.js";import{t as ae}from"./controllable-value-Bml5JPPc.js";import{n as oe}from"./direction-context-D9Yiycys.js";import{n as se}from"./element-ref-x9gKifaJ.js";import{t as b}from"./event-details-bAch4_7V.js";import{t as x}from"./events-3DQseSuT.js";import{a as ce,d as le,h as ue,i as de,l as fe,s as pe,t as me,u as he}from"./form-reset-CULvz6Th.js";import{t as ge}from"./hidden-input-B4p5Fd8H.js";import{t as S}from"./reasons-9a1L_1WR.js";import{a as C,i as w,n as _e,r as ve,t as T}from"./PopoverPopup-Ddr6AI-A.js";import{n as ye,s as be,t as E}from"./render-chuiXdQI.js";import{t as xe}from"./button-behavior-DyeY-BSl.js";var Se=864e5;function Ce(e){return e%4==0&&e%100!=0||e%400==0}function we(e,t){switch(t){case 2:return Ce(e)?29:28;case 4:case 6:case 9:case 11:return 30;default:return 31}}function D(e){return`${String(e.year).padStart(4,`0`)}-${String(e.month).padStart(2,`0`)}-${String(e.day).padStart(2,`0`)}`}function O(e){return{year:e.getFullYear(),month:e.getMonth()+1,day:e.getDate()}}function Te(e){let t=new Date;if(!e)return O(t);let n=new Intl.DateTimeFormat(`en-US`,{timeZone:e,year:`numeric`,month:`numeric`,day:`numeric`}).formatToParts(t),r=t.getFullYear(),i=t.getMonth()+1,a=t.getDate();for(let e of n)e.type===`year`?r=Number(e.value):e.type===`month`?i=Number(e.value):e.type===`day`&&(a=Number(e.value));return{year:r,month:i,day:a}}function k(e,t){return e.year===t.year?e.month===t.month?e.day===t.day?0:e.day<t.day?-1:1:e.month<t.month?-1:1:e.year<t.year?-1:1}function Ee(e,t){return e.year===t.year?e.month===t.month?0:e.month<t.month?-1:1:e.year<t.year?-1:1}function A(e,t){return!e||!t?!1:e.year===t.year&&e.month===t.month&&e.day===t.day}function De(e,t){return!e||!t?!1:e.year===t.year&&e.month===t.month}function Oe(e,t){return!e||!t?!1:e.year===t.year}function ke(e){let t=new Date(0);return t.setUTCFullYear(e.year,e.month-1,e.day),t.setUTCHours(0,0,0,0),t.getTime()}function j(e,t){if(t===0)return e;let n=new Date(ke(e)+Math.trunc(t)*Se);return{year:n.getUTCFullYear(),month:n.getUTCMonth()+1,day:n.getUTCDate()}}function Ae(e,t){let n=e.year*12+(e.month-1)+Math.trunc(t);return{year:Math.floor(n/12),month:(n%12+12)%12+1}}function je(e,t){if(t===0)return e;let n=Ae(e,t);return{year:n.year,month:n.month,day:Math.min(e.day,we(n.year,n.month))}}function M(e,t){if(t===0)return e;let n=e.year+Math.trunc(t);return{year:n,month:e.month,day:Math.min(e.day,we(n,e.month))}}function Me(e){return new Date(ke(e)).getUTCDay()}function Ne(e,t){return j(e,-((Me(e)-t+7)%7))}function Pe(e,t){return j(Ne(e,t),6)}function Fe(e,t,n){return t&&k(e,t)<0?t:n&&k(e,n)>0?n:e}function Ie(e,t,n){return!(t&&k(e,t)<0||n&&k(e,n)>0)}function Le(e,t){return Math.round((ke(t)-ke(e))/Se)}function N(e,t=1){if(t===1){let t=Me(e),n=j(e,4-(t===0?7:t)),r=Le({year:n.year,month:1,day:1},n);return Math.floor(r/7)+1}let n=Ne(e,t),r=Ne({year:e.year,month:1,day:1},t);return k(n,Ne({year:e.year+1,month:1,day:1},t))>=0?1:Math.floor(Le(r,n)/7)+1}var P=new Map;function F(e,t){let n=`${e}|${JSON.stringify(t)}`,r=P.get(n);return r||(r=new Intl.DateTimeFormat(e,{...t,timeZone:`UTC`}),P.set(n,r)),r}function Re(e,t,n){let r=new Date(0);return r.setUTCFullYear(e,t-1,n),r.setUTCHours(12,0,0,0),r}function ze(e,t){return F(t,{month:`long`,year:`numeric`}).format(Re(e.year,e.month,1))}function Be(e,t){return F(t,{weekday:`long`,year:`numeric`,month:`long`,day:`numeric`}).format(Re(e.year,e.month,e.day))}function Ve(e,t,n,r=`long`){return F(n,{month:r}).format(Re(e,t,1))}function He(e,t){return F(t,{year:`numeric`}).format(Re(e,1,1))}function Ue(e){try{let t=new Intl.Locale(e);if(typeof t.getWeekInfo==`function`)return t.getWeekInfo();if(t.weekInfo)return t.weekInfo}catch{}return null}function We(e){let t=Ue(e);return t?.firstDay===void 0?0:t.firstDay%7}function Ge(e){let t=Ue(e);return t?.weekend&&t.weekend.length>0?new Set(t.weekend.map(e=>e%7)):new Set([0,6])}function Ke(e,t){let n=F(e,{weekday:`short`}),r=F(e,{weekday:`narrow`}),i=F(e,{weekday:`long`}),a=Ge(e),o=[];for(let e=0;e<7;e+=1){let s=(t+e)%7,c=Re(2024,1,7+s);o.push({weekday:s,short:n.format(c),narrow:r.format(c),long:i.format(c),isWeekend:a.has(s)})}return o}function qe(e,t,n,r){let i={year:e,month:t,day:1},a={year:e,month:t,day:we(e,t)},o=Ne(i,n),s=[],c=o;for(;;){let e=[];for(let t=0;t<7;t+=1)e.push(j(c,t));let t=e[0];if(s.push({weekNumber:N(t,n),days:e}),c=j(c,7),r){if(s.length>=6)break}else if(k(c,a)>0)break}return{year:e,month:t,weeks:s}}function Je(e,t,n,r){let i=Math.max(1,Math.trunc(t)),a=[];for(let t=0;t<i;t+=1){let i=Ae(e,t);a.push(qe(i.year,i.month,n,r))}return a}function Ye(e,t,n){let r=Math.max(1,Math.trunc(n)),i=[],a=[];for(let n=1;n<=12;n+=1)a.push({year:e,month:n,date:{year:e,month:n,day:1},label:Ve(e,n,t,`long`),shortLabel:Ve(e,n,t,`short`)}),a.length===r&&(i.push(a),a=[]);return a.length>0&&i.push(a),i}function Xe(e,t){let n=Math.max(1,Math.trunc(t));return Math.floor(e/n)*n}function Ze(e,t,n,r){let i=Math.max(1,Math.trunc(t)),a=Math.max(1,Math.trunc(r)),o=Xe(e,i),s=[],c=[];for(let e=0;e<i;e+=1){let t=o+e;c.push({year:t,date:{year:t,month:1,day:1},label:He(t,n)}),c.length===a&&(s.push(c),c=[])}return c.length>0&&s.push(c),s}function Qe(e,t){return k(e,t)<=0?{start:e,end:t}:{start:t,end:e}}function I(e,t){return e===t?!0:!e||!t?!1:A(e.start,t.start)&&(e.end===null&&t.end===null||A(e.end,t.end))}function L(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!A(e[n],t[n]))return!1;return!0}function $e(e,t){return e===t?!0:Array.isArray(e)&&Array.isArray(t)?L(e,t):e&&t&&typeof e==`object`&&typeof t==`object`&&`start`in e&&`start`in t?I(e,t):e&&t&&typeof e==`object`&&typeof t==`object`&&`day`in e&&`day`in t?A(e,t):!1}var[et,tt]=ie(`CalendarRoot`),nt=[`day`,`month`,`year`],rt=[];function R(e){return nt.indexOf(e)}function it(e,t,n){let r=R(t),i=Math.max(r,R(n)),a=R(e);return nt[Math.min(i,Math.max(r,a))]??`day`}function at(e,t){if(e===`single`){let e=t;return e?D(e):``}if(e===`multiple`)return t.map(D).join(`,`);let n=t;return n?n.end?`${D(n.start)}/${D(n.end)}`:D(n.start):``}function ot(e,t){return e===`single`?t!==null:e===`multiple`?Array.isArray(t)&&t.length>0:t!==null}function st(e,t,n){return e===`single`&&t&&typeof t==`object`&&`day`in t?t:e===`multiple`&&Array.isArray(t)&&t.length>0?t[0]:e===`range`&&t&&typeof t==`object`&&`start`in t?t.start:n}function ct(e,t){return e===`day`?D(t):e===`month`?`${String(t.year).padStart(4,`0`)}-${String(t.month).padStart(2,`0`)}`:String(t.year).padStart(4,`0`)}function z(e){let t=_(e,`children`,`mode`,`value`,`defaultValue`,`onValueChange`,`deselectable`,`minSelection`,`maxSelection`,`minSpan`,`maxSpan`,`allowNonContiguousRanges`,`view`,`defaultView`,`onViewChange`,`minView`,`maxView`,`visibleMonth`,`defaultVisibleMonth`,`onVisibleMonthChange`,`focusedDate`,`defaultFocusedDate`,`onFocusedDateChange`,`locale`,`today`,`weekStartsOn`,`numberOfMonths`,`pagedNavigation`,`fixedWeeks`,`outsideDaysSelectable`,`yearPageSize`,`monthGridColumns`,`yearGridColumns`,`minDate`,`maxDate`,`isDateDisabled`,`isDateUnavailable`,`disabled`,`readOnly`,`name`,`form`,`required`,`actionsRef`,`render`,`class`,`style`,`ref`,`onFocusIn`,`onFocusOut`),n=oe(),r=fe(),s=ue(),c=be(),l=be(),[f,m]=p(null),[h,ee]=p(null),[ne,v]=p(null),[y,re]=p(!1),ie=new Map,C=()=>e.mode??`single`,w=()=>e.minView??`day`,_e=()=>e.maxView??`year`,ve=()=>e.locale??`en-US`,T=()=>!!(e.disabled||r.disabled()),ye=()=>!!e.readOnly,xe=()=>!!e.fixedWeeks,Se=()=>e.outsideDaysSelectable??!0,Ce=()=>Math.max(1,Math.trunc(e.numberOfMonths??1)),D=()=>!!e.pagedNavigation,O=()=>Math.max(1,Math.trunc(e.yearPageSize??12)),ke=()=>Math.max(1,Math.trunc(e.monthGridColumns??3)),Me=()=>Math.max(1,Math.trunc(e.yearGridColumns??3)),N=()=>e.minDate,P=()=>e.maxDate,F=()=>e.name??r.name(),Re=Te(),Be=()=>e.today??Re,Ve=()=>e.weekStartsOn??We(ve()),Ue=d(()=>Ge(ve())),qe=()=>e.defaultValue===void 0?C()===`multiple`?rt:null:e.defaultValue,[I,L]=ae({value:()=>e.value,defaultValue:qe,onChange:(t,n)=>{e.onValueChange?.(t,n)},equals:$e}),[tt,z]=ae({value:()=>e.view,defaultValue:()=>it(e.defaultView??w(),w(),_e()),onChange:(t,n)=>{e.onViewChange?.(t,n)}}),B=d(()=>it(tt(),w(),_e())),V=te(()=>Fe(e.defaultFocusedDate??e.focusedDate??(e.defaultVisibleMonth?{year:e.defaultVisibleMonth.year,month:e.defaultVisibleMonth.month,day:1}:void 0)??(e.visibleMonth?{year:e.visibleMonth.year,month:e.visibleMonth.month,day:1}:void 0)??st(C(),I(),Be()),N(),P())),[H,U]=ae({value:()=>e.visibleMonth,defaultValue:()=>e.defaultVisibleMonth??{year:V.year,month:V.month},onChange:(t,n)=>{e.onVisibleMonthChange?.(t,n)},equals:(e,t)=>e.year===t.year&&e.month===t.month}),[W,lt]=ae({value:()=>e.focusedDate,defaultValue:()=>V,onChange:(t,n)=>{e.onFocusedDateChange?.(t,n)},equals:A}),ut=d(()=>Je(H(),Ce(),Ve(),xe())),G=d(()=>Ke(ve(),Ve())),K=d(()=>Ye(H().year,ve(),ke())),q=d(()=>Ze(H().year,O(),ve(),Me())),J=e=>{let t=ut(),n=t[e]??t[0];return n?ze(n,ve()):``},Y=d(()=>{let e=B(),t=ve();if(e===`month`)return He(H().year,t);if(e===`year`){let e=Xe(H().year,O()),n=e+O()-1;return`${He(e,t)} – ${He(n,t)}`}let n=ut();if(n.length<=1)return ze(H(),t);let r=n[0],i=n.at(-1);return`${ze(r,t)} – ${ze(i,t)}`}),X=t=>!!e.isDateUnavailable?.(t),dt=t=>T()||!Ie(t,N(),P())?!0:!!e.isDateDisabled?.(t),ft=(e,t)=>{if(T())return!0;let n=N(),r=P(),i={year:e,month:t,day:1},a={year:e,month:t,day:we(e,t)};return!!(n&&k(a,n)<0||r&&k(i,r)>0)},pt=e=>{if(T())return!0;let t=N(),n=P();return!!(t&&e<t.year||n&&e>n.year)},Z=e=>{let t=I(),n=C();if(n===`single`)return A(t,e);if(n===`multiple`)return t.some(t=>A(t,e));let r=t;return r?A(r.start,e)?!0:r.end!==null&&A(r.end,e):!1},mt=e=>{if(C()!==`range`)return!1;let t=I();return!!(t&&A(t.start,e))},Q=e=>{if(C()!==`range`)return!1;let t=I();return!!(t?.end&&A(t.end,e))},ht=e=>{if(C()!==`range`)return!1;let t=I();return t?.end?k(e,t.start)>=0&&k(e,t.end)<=0:!1},gt=d(()=>{if(C()!==`range`)return null;let e=I(),t=ne();return!e||e.end!==null||!t?null:Qe(e.start,t)}),_t=e=>{let t=gt();return t?k(e,t.start)>=0&&k(e,t.end)<=0:!1},vt=e=>{let t=gt();return!!(t&&A(t.start,e))},yt=e=>{let t=gt();return!!(t&&A(t.end,e))},bt=(e,t)=>{let n={year:e,month:t},r=I(),i=C();if(i===`single`)return De(r,n);if(i===`multiple`)return r.some(e=>De(e,n));let a=r;return a?De(a.start,n)||De(a.end,n):!1},xt=e=>{let t={year:e},n=I(),r=C();if(r===`single`)return Oe(n,t);if(r===`multiple`)return n.some(e=>Oe(e,t));let i=n;return i?Oe(i.start,t)||Oe(i.end,t):!1},St=(e,t)=>{if(e===`month`)return t;if(e===`year`)return t*12;if(e===`decade`)return t*O()*12;let n=B();return n===`month`?t*12:n===`year`?t*O()*12:t*(D()?Ce():1)},Ct=(e=`auto`)=>{if(T())return!1;let t=N();if(!t)return!0;let n=B();return e===`decade`||e===`auto`&&n===`year`?Xe(H().year,O())>t.year:e===`year`||e===`auto`&&n===`month`?H().year>t.year:Ee(H(),t)>0},wt=(e=`auto`)=>{if(T())return!1;let t=P();if(!t)return!0;let n=B();return e===`decade`||e===`auto`&&n===`year`?Xe(H().year,O())+O()-1<t.year:e===`year`||e===`auto`&&n===`month`?H().year<t.year:Ee(Ae(H(),Ce()-1),t)<0},Tt=d(()=>!T()&&R(B())<R(_e())),Et=(e,t)=>{let n=`${e}:${ct(e,t)}`;queueMicrotask(()=>{let e=ie.get(n);e&&e.isConnected&&e.focus()})},Dt=(e,t)=>{let n=H(),r=Ae(n,Ce()-1),i={year:e.year,month:e.month};(Ee(i,n)<0||Ee(i,r)>0)&&U(i,t)},Ot=(e,t)=>{let n=Fe(e,N(),P()),r=t?.reason??(t?.event instanceof KeyboardEvent?S.keyboard:S.imperativeAction),i=b(r,t?.event,t?.trigger);lt(n,i),i.isCanceled||(Dt(n,i),t?.moveDomFocus&&Et(B(),n))},kt=(e,t,n,r)=>{if(t===-1?!Ct(e):!wt(e))return;let i=St(e,t),a=Ae(H(),i),o=n?S.triggerPress:S.imperativeAction,s=b(o,n,r);if(U(a,s),!s.isCanceled){let e=Fe(je(W(),i),N(),P());lt(e,s)}},At=(e=`auto`,t,n)=>{kt(e,-1,t,n)},jt=(e=`auto`,t,n)=>{kt(e,1,t,n)},Mt=(e,t,n,r=!1)=>{let i=it(e,w(),_e());if(i===B())return;let a=t instanceof KeyboardEvent?S.keyboard:t?S.triggerPress:S.imperativeAction,o=b(a,t,n);z(i,o),!o.isCanceled&&r&&Et(i,W())},Nt=(e,t,n)=>{if(T())return;if(e){Mt(e,t,n,!0);return}let r=nt[Math.min(R(_e()),R(B())+1)];r&&r!==B()&&Mt(r,t,n,!0)},Pt=(e,t)=>{let n=e;for(;k(n,t)<=0;){if(dt(n)||X(n))return!0;n=j(n,1)}return!1},Ft=(t,n,i)=>{if(T()||ye()||dt(t)||X(t))return;let a=n instanceof KeyboardEvent?S.keyboard:n?S.itemPress:S.imperativeAction,o=b(a,n,i),s=C(),c=I();if(s===`single`){let n=e,r=A(c,t)&&n.deselectable?null:t;L(r,o)}else if(s===`multiple`){let n=e,r=c;if(r.some(e=>A(e,t))){if(n.minSelection!==void 0&&r.length<=n.minSelection)return;let e=r.filter(e=>!A(e,t));L(e,o)}else{if(n.maxSelection!==void 0&&r.length>=n.maxSelection)return;let e=[...r,t].sort(k);L(e,o)}}else{let n=e,r=c;if(!r||r.end!==null)L({start:t,end:null},o);else{let e=Qe(r.start,t),i=Le(e.start,e.end)+1,a=n.minSpan!==void 0&&i<n.minSpan||n.maxSpan!==void 0&&i>n.maxSpan,s=!n.allowNonContiguousRanges&&Pt(e.start,e.end);a||s?L({start:t,end:null},o):(L(e,o),o.isCanceled||v(null))}}o.isCanceled||(lt(t,o),Dt(t,o),r.setTouched(!0))},It=(e,t,n,r)=>{if(T()||ft(e,t))return;let i=Fe({year:e,month:t,day:Math.min(W().day,we(e,t))},N(),P());if(w()===`month`){Ft({year:e,month:t,day:1},n,r);return}let a=n instanceof KeyboardEvent?S.keyboard:S.itemPress,o=b(a,n,r);U({year:e,month:t},o),lt(i,o),Mt(`day`,n,r,!0)},Lt=(e,t,n)=>{if(T()||pt(e))return;let r=W().month,i=Fe({year:e,month:r,day:Math.min(W().day,we(e,r))},N(),P());if(w()===`year`){Ft({year:e,month:1,day:1},t,n);return}let a=t instanceof KeyboardEvent?S.keyboard:S.itemPress,o=b(a,t,n);U({year:e,month:r},o),lt(i,o);let s=it(`month`,w(),_e());Mt(s,t,n,!0)},Rt=(e,t,n)=>{let r=t?S.triggerPress:S.imperativeAction,i=b(r,t,n);if(U(e,i),!i.isCanceled){let t=Math.min(W().day,we(e.year,e.month)),n=Fe({year:e.year,month:e.month,day:t},N(),P());lt(n,i)}},zt=(e,t)=>{let n=Fe(Be(),N(),P()),r=e?S.triggerPress:S.imperativeAction,i=b(r,e,t);U({year:n.year,month:n.month},i),lt(n,i)},Bt=(e,t)=>{if(T()||ye())return;let n=e?S.triggerPress:S.imperativeAction,r=b(n,e,t),i=C()===`multiple`?[]:null;L(i,r),r.isCanceled||v(null)},Vt=(e,t,r)=>{if(T())return;let i=n()===`rtl`,a=r.key;if(a===`Escape`){if(e===`day`&&C()===`range`){let e=I();if(e&&e.end===null){r.preventDefault();let e=b(S.escapeKey,r,r.currentTarget);L(null,e),e.isCanceled||v(null);return}}if(R(e)>R(w())){r.preventDefault();let t=nt[R(e)-1];t&&Mt(t,r,r.currentTarget,!0)}return}let o=null;if(e===`day`)a===`ArrowLeft`?o=j(t,i?1:-1):a===`ArrowRight`?o=j(t,i?-1:1):a===`ArrowUp`?o=j(t,-7):a===`ArrowDown`?o=j(t,7):a===`Home`?o=Ne(t,Ve()):a===`End`?o=Pe(t,Ve()):a===`PageUp`?o=r.shiftKey?M(t,-1):je(t,-1):a===`PageDown`&&(o=r.shiftKey?M(t,1):je(t,1));else if(e===`month`){let e=ke();a===`ArrowLeft`?o=je(t,i?1:-1):a===`ArrowRight`?o=je(t,i?-1:1):a===`ArrowUp`?o=je(t,-e):a===`ArrowDown`?o=je(t,e):a===`Home`?o={year:t.year,month:1,day:1}:a===`End`?o={year:t.year,month:12,day:1}:a===`PageUp`?o=M(t,-1):a===`PageDown`&&(o=M(t,1))}else{let e=Me(),n=O(),r=Xe(t.year,n);a===`ArrowLeft`?o=M(t,i?1:-1):a===`ArrowRight`?o=M(t,i?-1:1):a===`ArrowUp`?o=M(t,-e):a===`ArrowDown`?o=M(t,e):a===`Home`?o={year:r,month:1,day:1}:a===`End`?o={year:r+n-1,month:1,day:1}:a===`PageUp`?o=M(t,-n):a===`PageDown`&&(o=M(t,n))}o&&(r.preventDefault(),Ot(o,{moveDomFocus:!0,event:r,trigger:r.currentTarget,reason:S.keyboard}))},Ht=(e,t,n)=>{let r=`${e}:${t}`;n?ie.set(r,n):ie.delete(r)},Ut=le(T,f,re),Wt=()=>{Ut(!0)},Gt=e=>{let t=f(),n=e.relatedTarget;t&&n&&t.contains(n)||(Ut(!1),v(null),r.setTouched(!0),r.validation.commit(I()))};he({enabled:()=>r.hasProvider!==!1,id:l,name:F,value:I,getControlElement:()=>f()}),ce({value:I,name:F,equals:$e,isDirty:(e,t)=>!$e(e,t),isFilled:e=>ot(C(),e)}),u(()=>h(),e=>{r.validation.setInputElement(e)}),me(()=>h()??f(),e=>{let t=b(S.none,e);L(qe(),t),v(null)},()=>e.form),de(e,{focusDate:e=>Ot(e,{moveDomFocus:!0}),navigateToMonth:e=>Rt(e),navigateToToday:()=>zt(),setView:e=>Mt(e),clear:()=>Bt()});let Kt={view:B,mode:C,visibleMonth:H,focusedDate:W,months:ut,weekdays:G,monthRows:K,yearRows:q,headingText:Y,disabled:T,readOnly:ye,navigatePrev:(e=`auto`)=>At(e),navigateNext:(e=`auto`)=>jt(e),navigateToMonth:e=>Rt(e),navigateToToday:()=>zt(),focusDate:e=>Ot(e,{moveDomFocus:!0}),setView:e=>Mt(e),clear:()=>Bt()},qt={mode:C,view:B,minView:w,maxView:_e,locale:ve,weekStartsOn:Ve,weekendDays:Ue,disabled:T,readOnly:ye,outsideDaysSelectable:Se,numberOfMonths:Ce,yearPageSize:O,monthGridColumns:ke,yearGridColumns:Me,todayDate:Be,minDate:N,maxDate:P,visibleMonth:H,focusedDate:W,hoveredDate:ne,setHoveredDate:v,months:ut,weekdays:G,monthRows:K,yearRows:q,headingId:c,headingText:Y,getMonthHeadingText:J,isDateDisabled:dt,isDateUnavailable:X,isMonthDisabled:ft,isYearDisabled:pt,isDateSelected:Z,isDateInRange:ht,isRangeStart:mt,isRangeEnd:Q,isDateHighlighted:_t,isHighlightStart:vt,isHighlightEnd:yt,isMonthSelected:bt,isYearSelected:xt,canNavigatePrev:Ct,canNavigateNext:wt,canStepUpView:Tt,navigatePrev:At,navigateNext:jt,stepUpView:Nt,selectDate:Ft,selectMonth:It,selectYear:Lt,focusDate:Ot,registerCellElement:Ht,handleGridKeyDown:Vt,onGridFocusIn:Wt,onGridFocusOut:Gt,instance:Kt},{ariaInvalid:Jt,ariaDescribedBy:Yt}=pe({validation:r.validation,disabled:T,stateInvalid:()=>r.state.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:s.getAriaDescribedBy}),Xt={get mode(){return C()},get view(){return B()},get disabled(){return T()},get readOnly(){return ye()},get valid(){return r.state.valid},get touched(){return r.state.touched},get dirty(){return r.state.dirty},get filled(){return ot(C(),I())},get focused(){return r.hasProvider===!1?y():r.state.focused}},Zt=se(m),Qt=se(ee);return a(et,{value:qt,get children(){return a(E,g(t,{defaultTag:`div`,get render(){return e.render},state:Xt,get class(){return e.class},get style(){return e.style},ref:[e.ref,Zt],get role(){return e.role??`application`},get"aria-roledescription"(){return e[`aria-roledescription`]??`calendar`},get"aria-labelledby"(){return e[`aria-labelledby`]??s.labelId()??c()},get"aria-describedby"(){return Yt()},get"aria-invalid"(){return Jt()},get"data-mode"(){return C()},get"data-view"(){return B()},get"data-disabled"(){return T()||void 0},get"data-readonly"(){return ye()||void 0},get"data-valid"(){return Xt.valid===!0||void 0},get"data-invalid"(){return Xt.valid===!1||void 0},get"data-touched"(){return Xt.touched||void 0},get"data-dirty"(){return Xt.dirty||void 0},get"data-filled"(){return Xt.filled||void 0},get"data-focused"(){return Xt.focused||void 0},get onFocusIn(){return x(e.onFocusIn,()=>{Wt()})},get onFocusOut(){return x(e.onFocusOut,e=>{Gt(e)})},get children(){return[i(()=>i(()=>typeof e.children==`function`)()?e.children(Kt):e.children),a(o,{get when(){return F()!==void 0},get children(){return a(ge,{ref:Qt,get name(){return F()},get form(){return e.form},get required(){return e.required},get disabled(){return T()},get value(){return at(C(),I())},tabindex:-1,"aria-hidden":`true`,readonly:!0})}})]}}))}})}function B(e){let t=_(e,`render`,`class`,`style`),n=tt();return a(E,g(t,{defaultTag:`header`,get render(){return e.render},state:{get disabled(){return n.disabled()}},get class(){return e.class},get style(){return e.style},get"data-disabled"(){return n.disabled()||void 0}}))}function V(e){let t=_(e,`monthIndex`,`children`,`render`,`class`,`style`),n=tt(),r=()=>e.monthIndex===void 0?n.headingText():n.getMonthHeadingText(e.monthIndex);return a(E,g(t,{defaultTag:`div`,get render(){return e.render},state:{get disabled(){return n.disabled()},get view(){return n.view()}},get class(){return e.class},get style(){return e.style},get id(){return e.id??(e.monthIndex===void 0?n.headingId():void 0)},get"aria-live"(){return e[`aria-live`]??`polite`},get"data-view"(){return n.view()},get"data-disabled"(){return n.disabled()||void 0},get children(){return e.children??r()}}))}function H(e){let t=_(e,`targetView`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`children`,`render`,`class`,`style`),n=tt(),r=()=>e.disabled||n.disabled()?!0:e.targetView===void 0?!n.canStepUpView():n.view()===e.targetView,i=xe({disabled:r,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return a(E,g(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return r()},get view(){return n.view()}},get class(){return e.class},get style(){return e.style},get type(){return i.type()},get role(){return e.role??i.role()},get tabindex(){return i.tabIndex()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-live"(){return e[`aria-live`]??`polite`},get"data-view"(){return n.view()},get"data-disabled"(){return i.dataDisabled()},get onClick(){return x(e.onClick,t=>{i.handleClick(t)&&n.stepUpView(e.targetView,t,t.currentTarget instanceof Element?t.currentTarget:void 0)})},get onKeyDown(){return x(e.onKeyDown,e=>{i.handleKeyDown(e)})},get onKeyUp(){return x(e.onKeyUp,e=>{i.handleKeyUp(e)})},get children(){return e.children??n.headingText()}}))}function U(e){let t=_(e,`step`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`render`,`class`,`style`),n=tt(),r=()=>e.step??`auto`,i=()=>!(!e.disabled&&n.canNavigatePrev(r())),o=xe({disabled:i,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return a(E,g(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return i()}},get class(){return e.class},get style(){return e.style},get type(){return o.type()},get role(){return e.role??o.role()},get tabindex(){return o.tabIndex()},get disabled(){return o.disabled()},get"aria-disabled"(){return o.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??`Previous`},get"data-disabled"(){return o.dataDisabled()},get onClick(){return x(e.onClick,e=>{o.handleClick(e)&&n.navigatePrev(r(),e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},get onKeyDown(){return x(e.onKeyDown,e=>{o.handleKeyDown(e)})},get onKeyUp(){return x(e.onKeyUp,e=>{o.handleKeyUp(e)})}}))}function W(e){let t=_(e,`step`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`render`,`class`,`style`),n=tt(),r=()=>e.step??`auto`,i=()=>!(!e.disabled&&n.canNavigateNext(r())),o=xe({disabled:i,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return a(E,g(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return i()}},get class(){return e.class},get style(){return e.style},get type(){return o.type()},get role(){return e.role??o.role()},get tabindex(){return o.tabIndex()},get disabled(){return o.disabled()},get"aria-disabled"(){return o.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??`Next`},get"data-disabled"(){return o.dataDisabled()},get onClick(){return x(e.onClick,e=>{o.handleClick(e)&&n.navigateNext(r(),e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},get onKeyDown(){return x(e.onKeyDown,e=>{o.handleKeyDown(e)})},get onKeyUp(){return x(e.onKeyUp,e=>{o.handleKeyUp(e)})}}))}var[lt,ut]=ie(`CalendarGrid`);function G(e){let t=_(e,`view`,`monthIndex`,`onPointerLeave`,`render`,`class`,`style`),n=tt(),r=()=>e.view??`day`,o=()=>Math.max(0,Math.trunc(e.monthIndex??0)),s=()=>Ae(n.visibleMonth(),o()),c=()=>r()===`day`&&n.mode()!==`single`?`true`:void 0,l={view:r,monthIndex:o,month:s},u={get view(){return r()},get disabled(){return n.disabled()},get readOnly(){return n.readOnly()}};return i(()=>i(()=>n.view()===r())()?a(lt,{value:l,get children(){return a(E,g(t,{defaultTag:`table`,get render(){return e.render},state:u,get class(){return e.class},get style(){return e.style},get role(){return e.role??`grid`},get"aria-labelledby"(){return e[`aria-labelledby`]??n.headingId()},get"aria-multiselectable"(){return e[`aria-multiselectable`]??c()},get"aria-disabled"(){return n.disabled()?`true`:void 0},get"aria-readonly"(){return n.readOnly()?`true`:void 0},get"data-view"(){return r()},get"data-disabled"(){return n.disabled()||void 0},get"data-readonly"(){return n.readOnly()||void 0},get onPointerLeave(){return x(e.onPointerLeave,()=>{r()===`day`&&n.mode()===`range`&&n.setHoveredDate(null)})}}))}}):void 0)}function K(e){let t=_(e,`render`,`class`,`style`);return a(E,g(t,{defaultTag:`thead`,get render(){return e.render},state:ye,get class(){return e.class},get style(){return e.style}}))}function q(e){let t=_(e,`render`,`class`,`style`);return a(E,g(t,{defaultTag:`tr`,get render(){return e.render},state:ye,get class(){return e.class},get style(){return e.style}}))}function J(e){let t=_(e,`weekday`,`children`,`render`,`class`,`style`),n=()=>!!e.weekday?.isWeekend;return a(E,g(t,{defaultTag:`th`,get render(){return e.render},state:{get weekend(){return n()}},get class(){return e.class},get style(){return e.style},get scope(){return e.scope??`col`},get abbr(){return e.abbr??e.weekday?.long},get"data-weekend"(){return n()||void 0},get children(){return e.children??e.weekday?.short}}))}function Y(e){let t=_(e,`render`,`class`,`style`);return a(E,g(t,{defaultTag:`tbody`,get render(){return e.render},state:ye,get class(){return e.class},get style(){return e.style}}))}function X(e){let t=_(e,`render`,`class`,`style`);return a(E,g(t,{defaultTag:`tr`,get render(){return e.render},state:ye,get class(){return e.class},get style(){return e.style}}))}function dt(e){let t=_(e,`weekNumber`,`children`,`render`,`class`,`style`);return a(E,g(t,{defaultTag:`th`,get render(){return e.render},state:{get weekNumber(){return e.weekNumber}},get class(){return e.class},get style(){return e.style},get scope(){return e.scope??`row`},get"aria-label"(){return e[`aria-label`]??`Week ${e.weekNumber}`},"data-week-number":``,get children(){return e.children??e.weekNumber}}))}var[ft,pt]=ie(`CalendarCell`);function Z(e){let t=_(e,`date`,`render`,`class`,`style`),n=tt(),r=ut(),i=()=>e.date,o=()=>r.view(),s=()=>o()===`day`&&!De(i(),r.month()),c=()=>o()===`day`&&n.isDateUnavailable(i()),l=()=>{let e=o(),t=i();return e===`day`?n.isDateDisabled(t)||s()&&!n.outsideDaysSelectable():e===`month`?n.isMonthDisabled(t.year,t.month):n.isYearDisabled(t.year)},u=()=>{let e=o(),t=i();return e===`day`?n.isDateSelected(t):e===`month`?n.isMonthSelected(t.year,t.month):n.isYearSelected(t.year)},d=()=>{let e=o(),t=i(),r=n.todayDate();return e===`day`?A(t,r):e===`month`?De(t,r):Oe(t,r)},f=()=>{let e=o(),t=i(),r=n.focusedDate();return e===`day`?!s()&&A(t,r):e===`month`?De(t,r):Oe(t,r)},p=()=>o()===`day`&&n.isDateInRange(i()),m=()=>o()===`day`&&n.isRangeStart(i()),h=()=>o()===`day`&&n.isRangeEnd(i()),ee=()=>o()===`day`&&n.isDateHighlighted(i()),te=()=>o()===`day`&&n.isHighlightStart(i()),ne=()=>o()===`day`&&n.isHighlightEnd(i()),v=()=>o()===`day`&&n.weekendDays().has(Me(i())),y={date:i,view:o,selected:u,disabled:l,unavailable:c,outsideMonth:s,today:d,focused:f,inRange:p,rangeStart:m,rangeEnd:h,highlighted:ee,highlightedRangeStart:te,highlightedRangeEnd:ne,weekend:v},re={get date(){return i()},get view(){return o()},get selected(){return u()},get disabled(){return l()},get unavailable(){return c()},get outsideMonth(){return s()},get today(){return d()},get inRange(){return p()},get rangeStart(){return m()},get rangeEnd(){return h()},get highlighted(){return ee()},get highlightedRangeStart(){return te()},get highlightedRangeEnd(){return ne()},get weekend(){return v()}};return a(ft,{value:y,get children(){return a(E,g(t,{defaultTag:`td`,get render(){return e.render},state:re,get class(){return e.class},get style(){return e.style},get role(){return e.role??`gridcell`},get"aria-selected"(){return u()?`true`:void 0},get"aria-disabled"(){return l()||c()?`true`:void 0},get"data-selected"(){return u()||void 0},get"data-disabled"(){return l()||void 0},get"data-unavailable"(){return c()||void 0},get"data-outside-month"(){return s()||void 0},get"data-today"(){return d()||void 0},get"data-in-range"(){return p()||void 0},get"data-range-start"(){return m()||void 0},get"data-range-end"(){return h()||void 0},get"data-highlighted"(){return ee()||void 0},get"data-highlighted-range-start"(){return te()||void 0},get"data-highlighted-range-end"(){return ne()||void 0},get"data-weekend"(){return v()||void 0}}))}})}function mt(e,t){return e===`day`?D(t):e===`month`?`${String(t.year).padStart(4,`0`)}-${String(t.month).padStart(2,`0`)}`:String(t.year).padStart(4,`0`)}function Q(e){let t=_(e,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`onPointerEnter`,`onFocus`,`children`,`render`,`class`,`style`,`ref`),n=tt(),r=pt(),[i,o]=p(null),s=()=>!!(e.disabled||r.disabled()),c=()=>s()||r.unavailable(),l=xe({disabled:c,focusableWhenDisabled:()=>!n.disabled(),nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex??(!n.disabled()&&r.focused()?0:-1),type:()=>e.type});u(()=>[i(),r.view(),r.date(),r.outsideMonth()],([e,t,r,i])=>{if(!e||t===`day`&&i)return;let a=mt(t,r);return n.registerCellElement(t,a,e),()=>{n.registerCellElement(t,a,null)}});let d=()=>{let e=r.view(),t=r.date();return e===`day`?String(t.day):e===`month`?Ve(t.year,t.month,n.locale(),`short`):He(t.year,n.locale())},f=()=>{let e=r.view(),t=r.date();return e===`day`?Be(t,n.locale()):e===`month`?ze(t,n.locale()):He(t.year,n.locale())},m={get date(){return r.date()},get view(){return r.view()},get selected(){return r.selected()},get disabled(){return s()},get unavailable(){return r.unavailable()},get outsideMonth(){return r.outsideMonth()},get today(){return r.today()},get focused(){return r.focused()},get inRange(){return r.inRange()},get rangeStart(){return r.rangeStart()},get rangeEnd(){return r.rangeEnd()},get highlighted(){return r.highlighted()},get highlightedRangeStart(){return r.highlightedRangeStart()},get highlightedRangeEnd(){return r.highlightedRangeEnd()},get weekend(){return r.weekend()}},h=se(o);return a(E,g(t,{defaultTag:`button`,get render(){return e.render},state:m,get class(){return e.class},get style(){return e.style},ref:[e.ref,h],get type(){return l.type()},get role(){return e.role??l.role()},get tabindex(){return l.tabIndex()},get disabled(){return l.disabled()},get"aria-label"(){return e[`aria-label`]??f()},get"aria-current"(){return r.today()?`date`:void 0},get"aria-disabled"(){return c()?`true`:void 0},get"data-selected"(){return r.selected()||void 0},get"data-disabled"(){return s()||void 0},get"data-unavailable"(){return r.unavailable()||void 0},get"data-outside-month"(){return r.outsideMonth()||void 0},get"data-today"(){return r.today()||void 0},get"data-focused"(){return r.focused()||void 0},get"data-in-range"(){return r.inRange()||void 0},get"data-range-start"(){return r.rangeStart()||void 0},get"data-range-end"(){return r.rangeEnd()||void 0},get"data-highlighted"(){return r.highlighted()||void 0},get"data-highlighted-range-start"(){return r.highlightedRangeStart()||void 0},get"data-highlighted-range-end"(){return r.highlightedRangeEnd()||void 0},get"data-weekend"(){return r.weekend()||void 0},get onClick(){return x(e.onClick,e=>{l.handleClick(e,e=>{let t=r.view(),i=r.date();t===`day`?n.selectDate(i,e,e.currentTarget instanceof Element?e.currentTarget:void 0):t===`month`?n.selectMonth(i.year,i.month,e,e.currentTarget instanceof Element?e.currentTarget:void 0):n.selectYear(i.year,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})})},get onKeyDown(){return x(e.onKeyDown,e=>{n.handleGridKeyDown(r.view(),r.date(),e),e.defaultPrevented||l.handleKeyDown(e)})},get onKeyUp(){return x(e.onKeyUp,e=>{l.handleKeyUp(e)})},get onPointerEnter(){return x(e.onPointerEnter,()=>{r.view()===`day`&&n.mode()===`range`&&!c()&&n.setHoveredDate(r.date())})},get onFocus(){return x(e.onFocus,()=>{r.view()===`day`&&n.mode()===`range`&&!c()&&n.setHoveredDate(r.date())})},get children(){return e.children??d()}}))}var ht={year:2026,month:12,day:9},gt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,_t=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function vt(){return a(z,{today:ht,defaultValue:ht,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:gt,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:gt,children:`›`})]}}),a(G,{class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0.5 text-center`,get children(){return a(Q,{class:_t})}})})}})})}})]}})]})}var yt=y(`<div class="flex flex-col items-start gap-3"><div class="flex flex-wrap items-center gap-2"><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Jump to today</button><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Clear</button><span class="text-xs text-neutral-600 dark:text-neutral-400">Value: <!$><!/></span></div><!$><!/>`),bt={year:2026,month:12,day:9},xt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,St=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Ct(){let[e,t]=p(bt),n;var r=h(yt),o=r.firstChild,c=o.firstChild,u=c.nextSibling,d=u.nextSibling,f=d.firstChild.nextSibling,[te,ne]=m(f.nextSibling),g=o.nextSibling,[_,y]=m(g.nextSibling);return c._$$click=()=>{t(bt),n?.navigateToToday()},u._$$click=()=>n?.clear(),v(d,s((()=>{var t=i(()=>!!e());return()=>t()?D(e()):`null`})()),te,ne),v(r,a(z,{today:bt,locale:`en-US`,get value(){return e()},onValueChange:t,deselectable:!0,actionsRef:e=>{n=e},class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:xt,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:xt,children:`›`})]}}),a(G,{class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0.5 text-center`,get children(){return a(Q,{class:St})}})})}})})}})]}})]}),_,y),ee(),r}f([`click`]);var wt=y(`<span>`),Tt={year:2026,month:12,day:9},Et=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Dt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Ot(){let[e,t]=p(!1),[n,r]=p(Tt);return a(C,{get open(){return e()},onOpenChange:t,get children(){return[a(w,{class:`inline-flex h-8 items-center gap-2 border border-neutral-950 bg-white px-3 text-sm text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white`,get children(){var e=h(wt);return v(e,s((()=>{var e=i(()=>!!n());return()=>e()?D(n()):`Pick a date`})())),e}}),a(ve,{get children(){return a(_e,{sideOffset:8,align:`start`,get children(){return a(T,{class:`border border-neutral-950 bg-white p-4 text-neutral-950 outline-none dark:border-white dark:bg-neutral-950 dark:text-white`,get children(){return a(z,{today:Tt,locale:`en-US`,get value(){return n()},onValueChange:e=>{r(e),t(!1)},children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:Et,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:Et,children:`›`})]}}),a(G,{class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0.5 text-center`,get children(){return a(Q,{class:Dt})}})})}})})}})]}})]})}})}})}})]}})}var kt={year:2026,month:12,day:9},At=new Set([12,13,24,25]),jt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Mt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-35 data-[unavailable]:cursor-not-allowed data-[unavailable]:line-through data-[unavailable]:opacity-50 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Nt(){return a(z,{today:kt,locale:`en-US`,minDate:{year:2026,month:12,day:1},maxDate:{year:2026,month:12,day:31},isDateDisabled:e=>e.day<5,isDateUnavailable:e=>e.month===12&&At.has(e.day),class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:jt,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:jt,children:`›`})]}}),a(G,{class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0.5 text-center`,get children(){return a(Q,{class:Mt})}})})}})})}})]}})]})}var Pt=y(`<div class="flex w-min flex-col gap-3"><div role=group aria-label=Locale class="flex gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"></div><!$><!/>`),Ft=y(`<button type=button class="inline-flex h-8 flex-1 items-center justify-center px-2.5 text-xs font-medium text-neutral-950 select-none transition-colors hover:not-data-[active]:bg-neutral-100 data-[active]:bg-neutral-950 data-[active]:text-white focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:focus-visible:outline-white">`),It={year:2026,month:12,day:9},Lt=[{value:`en-US`,label:`English (en-US)`},{value:`zh-CN`,label:`简体中文 (zh-CN)`}],Rt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,zt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Bt(){let[e,t]=p(`zh-CN`);var n=h(Pt),r=n.firstChild,i=r.nextSibling,[o,u]=m(i.nextSibling);return v(r,a(l,{each:Lt,children:n=>(()=>{var r=h(Ft);return r._$$click=()=>t(n.value),v(r,s(()=>n.label)),ne(()=>({e:e()===n.value?`true`:`false`,t:e()===n.value?``:void 0}),({e,t},n)=>{e!==n?.e&&c(r,`aria-pressed`,e),t!==n?.t&&c(r,`data-active`,t)}),ee(),r})()})),v(n,a(z,{today:It,defaultValue:It,get locale(){return e()},class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:Rt,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:Rt,children:`›`})]}}),a(G,{class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0.5 text-center`,get children(){return a(Q,{class:zt})}})})}})})}})]}})]}),o,u),n}f([`click`]);var Vt=y(`<div class="flex flex-wrap gap-6">`),Ht=y(`<div><!$><!/><!$><!/>`),Ut={year:2026,month:12,day:9},Wt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Gt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:invisible data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200`;function Kt(){let[e,t]=p({start:{year:2026,month:12,day:22},end:{year:2027,month:1,day:5}});return a(z,{mode:`range`,numberOfMonths:2,pagedNavigation:!0,fixedWeeks:!0,today:Ut,locale:`en-US`,get value(){return e()},onValueChange:t,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-4 flex items-center justify-between gap-2`,get children(){return[a(U,{class:Wt,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:Wt,children:`›`})]}}),(()=>{var t=h(Vt);return v(t,a(l,{get each(){return e.months()},children:(t,n)=>(()=>{var r=h(Ht),i=r.firstChild,[o,s]=m(i.nextSibling),c=o.nextSibling,[u,d]=m(c.nextSibling);return v(r,a(V,{get monthIndex(){return n()},class:`mb-2 text-center text-xs font-medium text-neutral-600 dark:text-neutral-400`}),o,s),v(r,a(G,{get monthIndex(){return n()},class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return t.weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0 text-center`,get children(){return a(Q,{class:Gt})}})})}})})}})]}}),u,d),r})()})),t})()]})}var qt=y(`<div class="flex w-min flex-col gap-3"><!$><!/><div class="min-h-8 text-xs leading-4 text-neutral-600 dark:text-neutral-400">Selected (<!$><!/>/5): <!$><!/>`),Jt={year:2026,month:12,day:9},Yt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Xt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Zt(){let[e,t]=p([{year:2026,month:12,day:5},{year:2026,month:12,day:9},{year:2026,month:12,day:18}]);var n=h(qt),r=n.firstChild,[i,o]=m(r.nextSibling),c=i.nextSibling,u=c.firstChild.nextSibling,[d,f]=m(u.nextSibling),ee=d.nextSibling.nextSibling,[te,ne]=m(ee.nextSibling);return v(n,a(z,{mode:`multiple`,today:Jt,locale:`en-US`,get value(){return e()},onValueChange:t,maxSelection:5,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:Yt,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:Yt,children:`›`})]}}),a(G,{class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0.5 text-center`,get children(){return a(Q,{class:Xt})}})})}})})}})]}})]}),i,o),v(c,s(()=>e().length),d,f),v(c,s(()=>e().map(D).join(`, `)||`None`),te,ne),n}var Qt=y(`<div class="flex flex-col items-start gap-3"><!$><!/><div class="text-xs text-neutral-600 dark:text-neutral-400">Range: <!$><!/>`),$t={year:2026,month:12,day:9},en=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,tn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200`;function nn(){let[e,t]=p({start:{year:2026,month:12,day:10},end:{year:2026,month:12,day:16}});var n=h(Qt),r=n.firstChild,[o,s]=m(r.nextSibling),c=o.nextSibling,u=c.firstChild.nextSibling,[d,f]=m(u.nextSibling);return v(n,a(z,{mode:`range`,today:$t,locale:`en-US`,get value(){return e()},onValueChange:t,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:en,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:en,children:`›`})]}}),a(G,{class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0 text-center`,get children(){return a(Q,{class:tn})}})})}})})}})]}})]}),o,s),v(c,(()=>{var t=i(()=>!!e());return()=>t()?`${D(e().start)} → ${e().end?D(e().end):`…`}`:`None`})(),d,f),n}var rn={year:2026,month:12,day:9},an=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,on=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`,sn=`inline-flex h-10 w-20 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function cn(){return a(z,{today:rn,defaultValue:rn,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:an,children:`‹`}),a(H,{class:`px-2.5 py-1 text-sm font-bold text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 disabled:pointer-events-none disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:disabled:text-neutral-500 dark:focus-visible:outline-white`}),a(W,{class:an,children:`›`})]}}),a(G,{view:`day`,class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0.5 text-center`,get children(){return a(Q,{class:on})}})})}})})}})]}}),a(G,{view:`month`,class:`border-collapse`,get children(){return a(Y,{get children(){return a(l,{get each(){return e.monthRows()},children:e=>a(X,{get children(){return a(l,{each:e,children:e=>a(Z,{get date(){return e.date},class:`p-1 text-center`,get children(){return a(Q,{class:sn,get children(){return e.shortLabel}})}})})}})})}})}}),a(G,{view:`year`,class:`border-collapse`,get children(){return a(Y,{get children(){return a(l,{get each(){return e.yearRows()},children:e=>a(X,{get children(){return a(l,{each:e,children:e=>a(Z,{get date(){return e.date},class:`p-1 text-center`,get children(){return a(Q,{class:sn,get children(){return e.label}})}})})}})})}})}})]})}var ln={year:2026,month:12,day:9},un=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,dn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function fn(){return a(z,{today:ln,defaultValue:ln,weekStartsOn:1,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[a(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[a(U,{class:un,children:`‹`}),a(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),a(W,{class:un,children:`›`})]}}),a(G,{class:`border-collapse`,get children(){return[a(K,{get children(){return a(q,{get children(){return[a(J,{class:`h-8 w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-medium text-neutral-400 dark:border-neutral-700 dark:text-neutral-500`,children:`Wk`}),a(l,{get each(){return e.weekdays()},children:e=>a(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})]}})}}),a(Y,{get children(){return a(l,{get each(){return e.months()[0].weeks},children:e=>a(X,{get children(){return[a(dt,{get weekNumber(){return e.weekNumber},class:`w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-normal text-neutral-400 dark:border-neutral-700 dark:text-neutral-500`}),a(l,{get each(){return e.days},children:e=>a(Z,{date:e,class:`p-0.5 text-center`,get children(){return a(Q,{class:dn})}})})]}})})}})]}})]})}var $=re("# Calendar\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the calendar and coordinates selection, view switching,\nkeyboard navigation, localization, and form/field integration.\nRenders a `<div>` element.\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-mode | - | Indicates the active selection mode (`'single'`, `'multiple'`, or `'range'`). |\n| data-view | - | Indicates the active drill-down view (`'day'`, `'month'`, or `'year'`). |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-readonly | - | Present when the calendar is read-only. |\n| data-valid | - | Present when the surrounding field is valid. |\n| data-invalid | - | Present when the surrounding field is invalid. |\n| data-touched | - | Present when the surrounding field has been touched. |\n| data-dirty | - | Present when the calendar value has changed from its initial value. |\n| data-filled | - | Present when the calendar has a selected value. |\n| data-focused | - | Present when a focusable control inside the calendar has focus. |\n\n### Header\n\nContainer for the calendar navigation triggers and heading.\nRenders a `<header>` element.\n\n**Header Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarHeaderState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeaderState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeaderState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Header Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the calendar is disabled. |\n\n### Heading\n\nLive-region heading displaying the formatted active month, year, or year range.\nRenders a `<div>` element with `aria-live=\"polite\"`.\n\n**Heading Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| monthIndex | `number` | - | Optional 0-based visible month index when rendering per-month headings in a multi-month calendar. |\n| class | `ClassValue \\| ((state: CalendarHeadingState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeadingState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeadingState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Heading Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-view | - | Indicates the active calendar view (`'day'`, `'month'`, or `'year'`). |\n\n### ViewTrigger\n\nButton that switches the calendar to a higher-level view (`day` -> `month` -> `year`)\nor to an explicit `targetView`. Renders a `<button>` element.\n\n**ViewTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| targetView | `CalendarView` | - | Explicit target view to switch to. When omitted, steps up one level (`day -> month -> year`). |\n| class | `ClassValue \\| ((state: CalendarViewTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarViewTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarViewTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ViewTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the view trigger is disabled (for example when already at `maxView`). |\n| data-view | - | Indicates the active calendar view (`'day'`, `'month'`, or `'year'`). |\n\n### PrevTrigger\n\nButton that navigates the calendar backward by one month, page, year, or decade\ndepending on `step` and the active view. Renders a `<button>` element.\n\n**PrevTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| step | `CalendarNavigationStep` | `'auto'` | Navigation step unit (`'auto'`, `'month'`, `'year'`, or `'decade'`). |\n| class | `ClassValue \\| ((state: CalendarPrevTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarPrevTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarPrevTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**PrevTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when navigating backward is disabled. |\n\n### NextTrigger\n\nButton that navigates the calendar forward by one month, page, year, or decade\ndepending on `step` and the active view. Renders a `<button>` element.\n\n**NextTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| step | `CalendarNavigationStep` | `'auto'` | Navigation step unit (`'auto'`, `'month'`, `'year'`, or `'decade'`). |\n| class | `ClassValue \\| ((state: CalendarNextTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarNextTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarNextTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**NextTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when navigating forward is disabled. |\n\n### Grid\n\nAccessible calendar grid (`role=\"grid\"`) for day, month, or year selection.\nRenders a `<table>` element when its `view` matches `<Calendar.Root>`'s active view.\n\n**Grid Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| view | `CalendarView` | `'day'` | Calendar view this grid belongs to. Automatically hides when `<Calendar.Root>` is in a different view. |\n| monthIndex | `number` | `0` | 0-based index of the visible month for multi-month `'day'` view layouts. |\n| class | `ClassValue \\| ((state: CalendarGridState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Grid Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-view | - | Indicates which view this grid represents (`'day'`, `'month'`, or `'year'`). |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-readonly | - | Present when the calendar is read-only. |\n\n### GridHead\n\nGroups weekday column headers inside `<Calendar.Grid>`.\nRenders a `<thead>` element.\n\n**GridHead Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridHeadState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridHeadState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridHeadState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### GridHeadRow\n\nRow of weekday column headers inside `<Calendar.GridHead>`.\nRenders a `<tr>` element.\n\n**GridHeadRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridHeadRowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridHeadRowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridHeadRowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### HeadCell\n\nColumn header cell inside `<Calendar.GridHeadRow>` for a weekday or week-number column.\nRenders a `<th scope=\"col\">` element.\n\n**HeadCell Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| weekday | `CalendarWeekdayInfo` | - | Optional weekday metadata from `calendar.weekdays()`. When provided, sets `<th abbr>` to `weekday.long`, `data-weekend` when applicable, and defaults children to `weekday.short`. |\n| class | `ClassValue \\| ((state: CalendarHeadCellState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeadCellState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeadCellState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**HeadCell Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-weekend | - | Present when the weekday column represents a weekend day for the active locale. |\n\n### GridBody\n\nBody container for calendar rows inside `<Calendar.Grid>`.\nRenders a `<tbody>` element.\n\n**GridBody Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridBodyState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridBodyState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridBodyState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### GridRow\n\nA single row of calendar cells inside `<Calendar.GridBody>`.\nRenders a `<tr>` element.\n\n**GridRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridRowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridRowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridRowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### WeekNumber\n\nRow header displaying the week number for a `<Calendar.GridRow>`.\nRenders a `<th scope=\"row\">` element.\n\n**WeekNumber Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| weekNumber* | `number` | - | Week number to display (typically `week.weekNumber`). |\n| class | `ClassValue \\| ((state: CalendarWeekNumberState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarWeekNumberState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarWeekNumberState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**WeekNumber Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-week-number | - | Present on every week number row header cell. |\n\n### Cell\n\nGrid cell (`role=\"gridcell\"`) representing a single day, month, or year inside `<Calendar.GridRow>`.\nRenders a `<td>` element.\n\n**Cell Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| date* | `CalendarDate` | - | The `CalendarDate` represented by this cell. |\n| class | `ClassValue \\| ((state: CalendarCellState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarCellState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarCellState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Cell Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-selected | - | Present when the cell is selected. |\n| data-disabled | - | Present when the cell is disabled. |\n| data-unavailable | - | Present when the date is marked unavailable via `isDateUnavailable`. |\n| data-outside-month | - | Present when the day belongs to an adjacent month outside the current grid's month. |\n| data-today | - | Present when the cell represents today (in day view) or the current month/year. |\n| data-in-range | - | Present when the cell falls within an active selected range. |\n| data-range-start | - | Present when the cell is the start of the selected range. |\n| data-range-end | - | Present when the cell is the end of the selected range. |\n| data-highlighted | - | Present when the cell falls within an in-progress hover/focus range preview. |\n| data-highlighted-range-start | - | Present when the cell is the start of the hover/focus range preview. |\n| data-highlighted-range-end | - | Present when the cell is the end of the hover/focus range preview. |\n| data-weekend | - | Present when the cell falls on a weekend day (day view). |\n\n### CellTrigger\n\nInteractive button inside `<Calendar.Cell>` that carries roving `tabindex`,\nkeyboard grid navigation, and date/month/year selection.\nRenders a `<button>` element.\n\n**CellTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| class | `ClassValue \\| ((state: CalendarCellTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarCellTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarCellTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**CellTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-selected | - | Present when the cell is selected. |\n| data-disabled | - | Present when the cell is disabled. |\n| data-unavailable | - | Present when the date is marked unavailable via `isDateUnavailable`. |\n| data-outside-month | - | Present when the day belongs to an adjacent month outside the current grid's month. |\n| data-today | - | Present when the cell represents today (in day view) or the current month/year. |\n| data-focused | - | Present when the cell is the active roving-focus target. |\n| data-in-range | - | Present when the cell falls within an active selected range. |\n| data-range-start | - | Present when the cell is the start of the selected range. |\n| data-range-end | - | Present when the cell is the end of the selected range. |\n| data-highlighted | - | Present when the cell falls within an in-progress hover/focus range preview. |\n| data-highlighted-range-start | - | Present when the cell is the start of the hover/focus range preview. |\n| data-highlighted-range-end | - | Present when the cell is the end of the hover/focus range preview. |\n| data-weekend | - | Present when the cell falls on a weekend day (day view). |\n\n### useCalendar\n\nReturns the reactive `CalendarInstance` for the nearest `<Calendar.Root>` ancestor.\n\nMust be called inside `<Calendar.Root>`.\n",[`Root`,`Header`,`Heading`,`ViewTrigger`,`PrevTrigger`,`NextTrigger`,`Grid`,`GridHead`,`GridHeadRow`,`HeadCell`,`GridBody`,`GridRow`,`WeekNumber`,`Cell`,`CellTrigger`,`useCalendar`]);function pn(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||hn(`Demo`,!0),o||hn(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(vt,{}),title:`Calendar.tsx`,code:`import { Calendar } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { For } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

export function CalendarBasicDemo() {
  return (
    <Calendar.Root
      today={TODAY}
      defaultValue={TODAY}
      locale="en-US"
      class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
    >
      {(calendar) => (
        <>
          <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
            <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
            <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
            <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
          </Calendar.Header>

          <Calendar.Grid class="border-collapse">
            <Calendar.GridHead>
              <Calendar.GridHeadRow>
                <For each={calendar.weekdays()}>
                  {(day) => (
                    <Calendar.HeadCell
                      weekday={day}
                      class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                    />
                  )}
                </For>
              </Calendar.GridHeadRow>
            </Calendar.GridHead>

            <Calendar.GridBody>
              <For each={calendar.months()[0]!.weeks}>
                {(week) => (
                  <Calendar.GridRow>
                    <For each={week.days}>
                      {(date) => (
                        <Calendar.Cell date={date} class="p-0.5 text-center">
                          <Calendar.CellTrigger class={CELL_BTN} />
                        </Calendar.Cell>
                      )}
                    </For>
                  </Calendar.GridRow>
                )}
              </For>
            </Calendar.GridBody>
          </Calendar.Grid>
        </>
      )}
    </Calendar.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                      weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0.5 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[n(a.strong,{children:[`Pass an explicit `,t(a.code,{children:`today`}),` prop for SSR`]}),`: Because the server and client may run in different timezones, pass a deterministic `,t(a.code,{children:`today`}),` (`,t(a.code,{children:`CalendarDate`}),`) when server-rendering to prevent hydration mismatches.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Form controls must have an accessible name`}),`: Wrap `,t(a.code,{children:`<Calendar.Root>`}),` in `,t(a.a,{href:`/components/field`,children:`Field`}),` with a `,t(a.code,{children:`<Field.Label>`}),`, or provide an `,t(a.code,{children:`aria-label`}),` / `,t(a.code,{children:`aria-labelledby`}),` on `,t(a.code,{children:`<Calendar.Root>`}),`. See the `,t(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Distinguish disabled vs. unavailable dates`}),`: Use `,t(a.code,{children:`minDate`}),`, `,t(a.code,{children:`maxDate`}),`, or `,t(a.code,{children:`isDateDisabled`}),` for out-of-bounds dates, and `,t(a.code,{children:`isDateUnavailable`}),` for booked or blackout dates that stay keyboard-focusable so screen readers can announce their status while blocking selection.`]}),`
`,n(a.li,{children:[n(a.strong,{children:[`Use `,t(a.code,{children:`Calendar.ViewTrigger`}),` for distant dates`]}),`: When users pick dates far from the current month (such as birthdates or schedules across years), compose `,t(a.code,{children:`Calendar.ViewTrigger`}),` with `,t(a.code,{children:`Calendar.Grid`}),` (`,t(a.code,{children:`view="month"`}),` and `,t(a.code,{children:`view="year"`}),`) so they can jump directly instead of stepping month by month.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Compose with Popover for date pickers`}),`: Keep `,t(a.code,{children:`<Calendar.Root>`}),` focused on calendar selection and wrap it inside `,t(a.a,{href:`/components/popover`,children:`Popover`}),` when you need a dropdown date picker.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose `,t(a.code,{children:`Calendar.Header`}),`, `,t(a.code,{children:`Calendar.Grid`}),`, `,t(a.code,{children:`Calendar.Cell`}),`, and `,t(a.code,{children:`Calendar.CellTrigger`}),` inside `,t(a.code,{children:`Calendar.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1lq1vq">    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.ViewTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.ViewTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span><span class="__shiki_29s5v0"> weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Calendar } from '@subf/ui/calendar'
import { For } from 'solid-js'

export default () => (
  <Calendar.Root>
    {(calendar) => (
      <>
        <Calendar.Header>
          <Calendar.PrevTrigger>‹</Calendar.PrevTrigger>
          <Calendar.ViewTrigger>
            <Calendar.Heading />
          </Calendar.ViewTrigger>
          <Calendar.NextTrigger>›</Calendar.NextTrigger>
        </Calendar.Header>

        <Calendar.Grid>
          <Calendar.GridHead>
            <Calendar.GridHeadRow>
              <For each={calendar.weekdays()}>{(day) => <Calendar.HeadCell weekday={day} />}</For>
            </Calendar.GridHeadRow>
          </Calendar.GridHead>

          <Calendar.GridBody>
            <For each={calendar.months()[0]!.weeks}>
              {(week) => (
                <Calendar.GridRow>
                  <For each={week.days}>
                    {(date) => (
                      <Calendar.Cell date={date}>
                        <Calendar.CellTrigger />
                      </Calendar.Cell>
                    )}
                  </For>
                </Calendar.GridRow>
              )}
            </For>
          </Calendar.GridBody>
        </Calendar.Grid>
      </>
    )}
  </Calendar.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`range-selection`,children:`Range selection`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`mode="range"`}),` to select an inclusive `,t(a.code,{children:`{ start, end }`}),` range with hover preview (`,t(a.code,{children:`data-highlighted`}),`) and `,t(a.code,{children:`Escape`}),` cancellation.`]}),`
`,t(s,{preview:t(nn,{}),title:`CalendarRange.tsx`,code:`import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
import type { CalendarDate, CalendarDateRange } from '@subf/ui/calendar'
import { For, createSignal } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200'

export function CalendarRangeDemo() {
  const [range, setRange] = createSignal<CalendarDateRange | null>({
    start: { year: 2026, month: 12, day: 10 },
    end: { year: 2026, month: 12, day: 16 },
  })

  return (
    <div class="flex flex-col items-start gap-3">
      <Calendar.Root
        mode="range"
        today={TODAY}
        locale="en-US"
        value={range()}
        onValueChange={setRange}
        class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
      >
        {(calendar) => (
          <>
            <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
              <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
              <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
            </Calendar.Header>

            <Calendar.Grid class="border-collapse">
              <Calendar.GridHead>
                <Calendar.GridHeadRow>
                  <For each={calendar.weekdays()}>
                    {(day) => (
                      <Calendar.HeadCell
                        weekday={day}
                        class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                      />
                    )}
                  </For>
                </Calendar.GridHeadRow>
              </Calendar.GridHead>
              <Calendar.GridBody>
                <For each={calendar.months()[0]!.weeks}>
                  {(week) => (
                    <Calendar.GridRow>
                      <For each={week.days}>
                        {(date) => (
                          <Calendar.Cell date={date} class="p-0 text-center">
                            <Calendar.CellTrigger class={CELL_BTN} />
                          </Calendar.Cell>
                        )}
                      </For>
                    </Calendar.GridRow>
                  )}
                </For>
              </Calendar.GridBody>
            </Calendar.Grid>
          </>
        )}
      </Calendar.Root>

      <div class="text-xs text-neutral-600 dark:text-neutral-400">
        Range:{' '}
        {range()
          ? \`\${formatCalendarDate(range()!.start)} → \${range()!.end ? formatCalendarDate(range()!.end!) : '…'}\`
          : 'None'}
      </div>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar, formatCalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate, CalendarDateRange } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarRangeDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">range</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setRange</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">CalendarDateRange</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>({</span></span>
<span class="line"><span class="__shiki_1zt9fc">    start: { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    end: { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">16</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        mode</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"range"</span></span>
<span class="line"><span class="__shiki_29s5v0">        today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">range</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setRange</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                        weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Range:</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_27bdsv">range</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_27bdsv">formatCalendarDate</span><span class="__shiki_141hbl">(</span><span class="__shiki_27bdsv">range</span><span class="__shiki_141hbl">()</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">start</span><span class="__shiki_141hbl">)</span><span class="__shiki_141hbl">} → \${</span><span class="__shiki_27bdsv">range</span><span class="__shiki_141hbl">()</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">end</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_27bdsv"> formatCalendarDate</span><span class="__shiki_141hbl">(</span><span class="__shiki_27bdsv">range</span><span class="__shiki_141hbl">()</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">end</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_141hbl">) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> '…'}\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_141hbl"> 'None'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`mode="multiple"`}),` to toggle multiple dates, optionally constrained by `,t(a.code,{children:`minSelection`}),` and `,t(a.code,{children:`maxSelection`}),`.`]}),`
`,t(s,{preview:t(Zt,{}),title:`CalendarMultiple.tsx`,code:`import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { For, createSignal } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

export function CalendarMultipleDemo() {
  const [dates, setDates] = createSignal<Array<CalendarDate>>([
    { year: 2026, month: 12, day: 5 },
    { year: 2026, month: 12, day: 9 },
    { year: 2026, month: 12, day: 18 },
  ])

  return (
    <div class="flex w-min flex-col gap-3">
      <Calendar.Root
        mode="multiple"
        today={TODAY}
        locale="en-US"
        value={dates()}
        onValueChange={setDates}
        maxSelection={5}
        class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
      >
        {(calendar) => (
          <>
            <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
              <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
              <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
            </Calendar.Header>

            <Calendar.Grid class="border-collapse">
              <Calendar.GridHead>
                <Calendar.GridHeadRow>
                  <For each={calendar.weekdays()}>
                    {(day) => (
                      <Calendar.HeadCell
                        weekday={day}
                        class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                      />
                    )}
                  </For>
                </Calendar.GridHeadRow>
              </Calendar.GridHead>
              <Calendar.GridBody>
                <For each={calendar.months()[0]!.weeks}>
                  {(week) => (
                    <Calendar.GridRow>
                      <For each={week.days}>
                        {(date) => (
                          <Calendar.Cell date={date} class="p-0.5 text-center">
                            <Calendar.CellTrigger class={CELL_BTN} />
                          </Calendar.Cell>
                        )}
                      </For>
                    </Calendar.GridRow>
                  )}
                </For>
              </Calendar.GridBody>
            </Calendar.Grid>
          </>
        )}
      </Calendar.Root>

      <div class="min-h-8 text-xs leading-4 text-neutral-600 dark:text-neutral-400">
        Selected ({dates().length}/5): {dates().map(formatCalendarDate).join(', ') || 'None'}
      </div>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar, formatCalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarMultipleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">dates</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setDates</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">CalendarDate</span><span class="__shiki_1zt9fc">>>([</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">18</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        mode</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"multiple"</span></span>
<span class="line"><span class="__shiki_29s5v0">        today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">dates</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setDates</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        maxSelection</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                        weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0.5 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-h-8 text-xs leading-4 text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Selected (</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">dates</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">/5): </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">dates</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">map</span><span class="__shiki_1zt9fc">(formatCalendarDate).</span><span class="__shiki_27bdsv">join</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">', '</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_141hbl"> 'None'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`multi-month-layout`,children:`Multi-month layout`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`numberOfMonths={2}`}),` with `,t(a.code,{children:`pagedNavigation`}),` and `,t(a.code,{children:`fixedWeeks`}),` for side-by-side month grids.`]}),`
`,t(s,{preview:t(Kt,{}),title:`CalendarMultiMonth.tsx`,code:`import { Calendar } from '@subf/ui/calendar'
import type { CalendarDate, CalendarDateRange } from '@subf/ui/calendar'
import { For, createSignal } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:invisible data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200'

export function CalendarMultiMonthDemo() {
  const [range, setRange] = createSignal<CalendarDateRange | null>({
    start: { year: 2026, month: 12, day: 22 },
    end: { year: 2027, month: 1, day: 5 },
  })

  return (
    <Calendar.Root
      mode="range"
      numberOfMonths={2}
      pagedNavigation
      fixedWeeks
      today={TODAY}
      locale="en-US"
      value={range()}
      onValueChange={setRange}
      class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
    >
      {(calendar) => (
        <>
          <Calendar.Header class="mb-4 flex items-center justify-between gap-2">
            <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
            <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
            <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
          </Calendar.Header>

          <div class="flex flex-wrap gap-6">
            <For each={calendar.months()}>
              {(month, index) => (
                <div>
                  <Calendar.Heading
                    monthIndex={index()}
                    class="mb-2 text-center text-xs font-medium text-neutral-600 dark:text-neutral-400"
                  />
                  <Calendar.Grid monthIndex={index()} class="border-collapse">
                    <Calendar.GridHead>
                      <Calendar.GridHeadRow>
                        <For each={calendar.weekdays()}>
                          {(day) => (
                            <Calendar.HeadCell
                              weekday={day}
                              class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                            />
                          )}
                        </For>
                      </Calendar.GridHeadRow>
                    </Calendar.GridHead>
                    <Calendar.GridBody>
                      <For each={month.weeks}>
                        {(week) => (
                          <Calendar.GridRow>
                            <For each={week.days}>
                              {(date) => (
                                <Calendar.Cell date={date} class="p-0 text-center">
                                  <Calendar.CellTrigger class={CELL_BTN} />
                                </Calendar.Cell>
                              )}
                            </For>
                          </Calendar.GridRow>
                        )}
                      </For>
                    </Calendar.GridBody>
                  </Calendar.Grid>
                </div>
              )}
            </For>
          </div>
        </>
      )}
    </Calendar.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate, CalendarDateRange } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:invisible data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarMultiMonthDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">range</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setRange</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">CalendarDateRange</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>({</span></span>
<span class="line"><span class="__shiki_1zt9fc">    start: { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">22</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    end: { year: </span><span class="__shiki_1xjoh3">2027</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      mode</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"range"</span></span>
<span class="line"><span class="__shiki_29s5v0">      numberOfMonths</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      pagedNavigation</span></span>
<span class="line"><span class="__shiki_29s5v0">      fixedWeeks</span></span>
<span class="line"><span class="__shiki_29s5v0">      today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">range</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setRange</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-4 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap gap-6"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">month</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span></span>
<span class="line"><span class="__shiki_29s5v0">                    monthIndex</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">index</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-2 text-center text-xs font-medium text-neutral-600 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> monthIndex</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">index</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                              weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">month.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`day-month-and-year-views`,children:`Day, month, and year views`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`Calendar.ViewTrigger`}),` together with `,t(a.code,{children:`Calendar.Grid`}),` (`,t(a.code,{children:`view="day"`}),`, `,t(a.code,{children:`view="month"`}),`, `,t(a.code,{children:`view="year"`}),`) to drill up and down between days, months, and years.`]}),`
`,t(s,{preview:t(cn,{}),title:`CalendarViews.tsx`,code:`import { Calendar } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { For } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const DAY_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

const PERIOD_BTN =
  'inline-flex h-10 w-20 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

export function CalendarViewsDemo() {
  return (
    <Calendar.Root
      today={TODAY}
      defaultValue={TODAY}
      locale="en-US"
      class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
    >
      {(calendar) => (
        <>
          <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
            <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
            <Calendar.ViewTrigger class="px-2.5 py-1 text-sm font-bold text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 disabled:pointer-events-none disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:disabled:text-neutral-500 dark:focus-visible:outline-white" />
            <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
          </Calendar.Header>

          <Calendar.Grid view="day" class="border-collapse">
            <Calendar.GridHead>
              <Calendar.GridHeadRow>
                <For each={calendar.weekdays()}>
                  {(day) => (
                    <Calendar.HeadCell
                      weekday={day}
                      class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                    />
                  )}
                </For>
              </Calendar.GridHeadRow>
            </Calendar.GridHead>
            <Calendar.GridBody>
              <For each={calendar.months()[0]!.weeks}>
                {(week) => (
                  <Calendar.GridRow>
                    <For each={week.days}>
                      {(date) => (
                        <Calendar.Cell date={date} class="p-0.5 text-center">
                          <Calendar.CellTrigger class={DAY_BTN} />
                        </Calendar.Cell>
                      )}
                    </For>
                  </Calendar.GridRow>
                )}
              </For>
            </Calendar.GridBody>
          </Calendar.Grid>

          <Calendar.Grid view="month" class="border-collapse">
            <Calendar.GridBody>
              <For each={calendar.monthRows()}>
                {(row) => (
                  <Calendar.GridRow>
                    <For each={row}>
                      {(item) => (
                        <Calendar.Cell date={item.date} class="p-1 text-center">
                          <Calendar.CellTrigger class={PERIOD_BTN}>
                            {item.shortLabel}
                          </Calendar.CellTrigger>
                        </Calendar.Cell>
                      )}
                    </For>
                  </Calendar.GridRow>
                )}
              </For>
            </Calendar.GridBody>
          </Calendar.Grid>

          <Calendar.Grid view="year" class="border-collapse">
            <Calendar.GridBody>
              <For each={calendar.yearRows()}>
                {(row) => (
                  <Calendar.GridRow>
                    <For each={row}>
                      {(item) => (
                        <Calendar.Cell date={item.date} class="p-1 text-center">
                          <Calendar.CellTrigger class={PERIOD_BTN}>
                            {item.label}
                          </Calendar.CellTrigger>
                        </Calendar.Cell>
                      )}
                    </For>
                  </Calendar.GridRow>
                )}
              </For>
            </Calendar.GridBody>
          </Calendar.Grid>
        </>
      )}
    </Calendar.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> DAY_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> PERIOD_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-10 w-20 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarViewsDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.ViewTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-2.5 py-1 text-sm font-bold text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 disabled:pointer-events-none disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:disabled:text-neutral-500 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> view</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"day"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                      weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0.5 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">DAY_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> view</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"month"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">monthRows</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">row</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">row</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-1 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PERIOD_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                            {</span><span class="__shiki_1zt9fc">item.shortLabel</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> view</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"year"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">yearRows</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">row</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">row</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-1 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PERIOD_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                            {</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`localization`,children:`Localization`}),`
`,n(a.p,{children:[`Pass a BCP 47 `,t(a.code,{children:`locale`}),` string (such as `,t(a.code,{children:`zh-CN`}),` or `,t(a.code,{children:`en-US`}),`) to localize month headings, weekday labels, accessible date names, and the default start of the week.`]}),`
`,t(s,{preview:t(Bt,{}),title:`CalendarLocale.tsx`,code:`import { Calendar } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { For, createSignal } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const LOCALES = [
  { value: 'en-US', label: 'English (en-US)' },
  { value: 'zh-CN', label: '简体中文 (zh-CN)' },
] as const

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

const LOCALE_BTN =
  'inline-flex h-8 flex-1 items-center justify-center px-2.5 text-xs font-medium text-neutral-950 select-none transition-colors hover:not-data-[active]:bg-neutral-100 data-[active]:bg-neutral-950 data-[active]:text-white focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:focus-visible:outline-white'

export function CalendarLocaleDemo() {
  const [locale, setLocale] = createSignal<(typeof LOCALES)[number]['value']>('zh-CN')

  return (
    <div class="flex w-min flex-col gap-3">
      <div
        role="group"
        aria-label="Locale"
        class="flex gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"
      >
        <For each={LOCALES}>
          {(item) => (
            <button
              type="button"
              aria-pressed={locale() === item.value ? 'true' : 'false'}
              data-active={locale() === item.value ? '' : undefined}
              class={LOCALE_BTN}
              onClick={() => setLocale(item.value)}
            >
              {item.label}
            </button>
          )}
        </For>
      </div>

      <Calendar.Root
        today={TODAY}
        defaultValue={TODAY}
        locale={locale()}
        class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
      >
        {(calendar) => (
          <>
            <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
              <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
              <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
            </Calendar.Header>

            <Calendar.Grid class="border-collapse">
              <Calendar.GridHead>
                <Calendar.GridHeadRow>
                  <For each={calendar.weekdays()}>
                    {(day) => (
                      <Calendar.HeadCell
                        weekday={day}
                        class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                      />
                    )}
                  </For>
                </Calendar.GridHeadRow>
              </Calendar.GridHead>
              <Calendar.GridBody>
                <For each={calendar.months()[0]!.weeks}>
                  {(week) => (
                    <Calendar.GridRow>
                      <For each={week.days}>
                        {(date) => (
                          <Calendar.Cell date={date} class="p-0.5 text-center">
                            <Calendar.CellTrigger class={CELL_BTN} />
                          </Calendar.Cell>
                        )}
                      </For>
                    </Calendar.GridRow>
                  )}
                </For>
              </Calendar.GridBody>
            </Calendar.Grid>
          </>
        )}
      </Calendar.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LOCALES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'en-US'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'English (en-US)'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'zh-CN'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'简体中文 (zh-CN)'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LOCALE_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 flex-1 items-center justify-center px-2.5 text-xs font-medium text-neutral-950 select-none transition-colors hover:not-data-[active]:bg-neutral-100 data-[active]:bg-neutral-950 data-[active]:text-white focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarLocaleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">locale</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setLocale</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;(</span><span class="__shiki_1k5ro0">typeof</span><span class="__shiki_1xjoh3"> LOCALES</span><span class="__shiki_1zt9fc">)[</span><span class="__shiki_1xjoh3">number</span><span class="__shiki_1zt9fc">][</span><span class="__shiki_141hbl">'value'</span><span class="__shiki_1zt9fc">]>(</span><span class="__shiki_141hbl">'zh-CN'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span></span>
<span class="line"><span class="__shiki_29s5v0">        role</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group"</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Locale"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LOCALES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">              type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-pressed</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">locale</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> item.value </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'true'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'false'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              data-active</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">locale</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> item.value </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LOCALE_BTN</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setLocale</span><span class="__shiki_1zt9fc">(item.value)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">locale</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                        weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0.5 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`week-numbers`,children:`Week numbers`}),`
`,n(a.p,{children:[`Render `,t(a.code,{children:`Calendar.WeekNumber`}),` at the start of each `,t(a.code,{children:`Calendar.GridRow`}),` to display ISO 8601 (when `,t(a.code,{children:`weekStartsOn={1}`}),`) or locale-aligned week numbers.`]}),`
`,t(s,{preview:t(fn,{}),title:`CalendarWeekNumbers.tsx`,code:`import { Calendar } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { For } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

export function CalendarWeekNumbersDemo() {
  return (
    <Calendar.Root
      today={TODAY}
      defaultValue={TODAY}
      weekStartsOn={1}
      locale="en-US"
      class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
    >
      {(calendar) => (
        <>
          <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
            <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
            <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
            <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
          </Calendar.Header>

          <Calendar.Grid class="border-collapse">
            <Calendar.GridHead>
              <Calendar.GridHeadRow>
                <Calendar.HeadCell class="h-8 w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-medium text-neutral-400 dark:border-neutral-700 dark:text-neutral-500">
                  Wk
                </Calendar.HeadCell>
                <For each={calendar.weekdays()}>
                  {(day) => (
                    <Calendar.HeadCell
                      weekday={day}
                      class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                    />
                  )}
                </For>
              </Calendar.GridHeadRow>
            </Calendar.GridHead>
            <Calendar.GridBody>
              <For each={calendar.months()[0]!.weeks}>
                {(week) => (
                  <Calendar.GridRow>
                    <Calendar.WeekNumber
                      weekNumber={week.weekNumber}
                      class="w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-normal text-neutral-400 dark:border-neutral-700 dark:text-neutral-500"
                    />
                    <For each={week.days}>
                      {(date) => (
                        <Calendar.Cell date={date} class="p-0.5 text-center">
                          <Calendar.CellTrigger class={CELL_BTN} />
                        </Calendar.Cell>
                      )}
                    </For>
                  </Calendar.GridRow>
                )}
              </For>
            </Calendar.GridBody>
          </Calendar.Grid>
        </>
      )}
    </Calendar.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarWeekNumbersDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      weekStartsOn</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-medium text-neutral-400 dark:border-neutral-700 dark:text-neutral-500"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Wk</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Calendar.HeadCell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                      weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.WeekNumber</span></span>
<span class="line"><span class="__shiki_29s5v0">                      weekNumber</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.weekNumber</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-normal text-neutral-400 dark:border-neutral-700 dark:text-neutral-500"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0.5 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`disabled-and-unavailable-dates`,children:`Disabled and unavailable dates`}),`
`,n(a.p,{children:[`Constrain selectable dates with `,t(a.code,{children:`minDate`}),`, `,t(a.code,{children:`maxDate`}),`, `,t(a.code,{children:`isDateDisabled`}),`, and `,t(a.code,{children:`isDateUnavailable`}),`.`]}),`
`,t(s,{preview:t(Nt,{}),title:`CalendarDisabledDates.tsx`,code:`import { Calendar } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { For } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }
const UNAVAILABLE_DAYS = new Set([12, 13, 24, 25])

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-35 data-[unavailable]:cursor-not-allowed data-[unavailable]:line-through data-[unavailable]:opacity-50 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

export function CalendarDisabledDatesDemo() {
  return (
    <Calendar.Root
      today={TODAY}
      locale="en-US"
      minDate={{ year: 2026, month: 12, day: 1 }}
      maxDate={{ year: 2026, month: 12, day: 31 }}
      isDateDisabled={(d) => d.day < 5}
      isDateUnavailable={(d) => d.month === 12 && UNAVAILABLE_DAYS.has(d.day)}
      class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
    >
      {(calendar) => (
        <>
          <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
            <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
            <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
            <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
          </Calendar.Header>

          <Calendar.Grid class="border-collapse">
            <Calendar.GridHead>
              <Calendar.GridHeadRow>
                <For each={calendar.weekdays()}>
                  {(day) => (
                    <Calendar.HeadCell
                      weekday={day}
                      class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                    />
                  )}
                </For>
              </Calendar.GridHeadRow>
            </Calendar.GridHead>
            <Calendar.GridBody>
              <For each={calendar.months()[0]!.weeks}>
                {(week) => (
                  <Calendar.GridRow>
                    <For each={week.days}>
                      {(date) => (
                        <Calendar.Cell date={date} class="p-0.5 text-center">
                          <Calendar.CellTrigger class={CELL_BTN} />
                        </Calendar.Cell>
                      )}
                    </For>
                  </Calendar.GridRow>
                )}
              </For>
            </Calendar.GridBody>
          </Calendar.Grid>
        </>
      )}
    </Calendar.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> UNAVAILABLE_DAYS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> Set</span><span class="__shiki_1zt9fc">([</span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">13</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">24</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-35 data-[unavailable]:cursor-not-allowed data-[unavailable]:line-through data-[unavailable]:opacity-50 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarDisabledDatesDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">      minDate</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      maxDate</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">31</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      isDateDisabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">d</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> d.day </span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1xjoh3"> 5</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      isDateUnavailable</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">d</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> d.month </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 12</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1xjoh3"> UNAVAILABLE_DAYS</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_27bdsv">has</span><span class="__shiki_1zt9fc">(d.day)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                      weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0.5 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`controlled-value-and-imperative-actions`,children:`Controlled value and imperative actions`}),`
`,n(a.p,{children:[`Control selection with `,t(a.code,{children:`value`}),` / `,t(a.code,{children:`onValueChange`}),` and invoke imperative helpers via `,t(a.code,{children:`actionsRef`}),`.`]}),`
`,t(s,{preview:t(Ct,{}),title:`CalendarControlled.tsx`,code:`import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
import type { CalendarDate, CalendarRootActions } from '@subf/ui/calendar'
import { For, createSignal } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

const ACTION_BTN =
  'inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white'

export function CalendarControlledDemo() {
  const [value, setValue] = createSignal<CalendarDate | null>(TODAY)
  let actions: CalendarRootActions | undefined

  return (
    <div class="flex flex-col items-start gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class={ACTION_BTN}
          onClick={() => {
            setValue(TODAY)
            actions?.navigateToToday()
          }}
        >
          Jump to today
        </button>
        <button type="button" class={ACTION_BTN} onClick={() => actions?.clear()}>
          Clear
        </button>
        <span class="text-xs text-neutral-600 dark:text-neutral-400">
          Value: {value() ? formatCalendarDate(value()!) : 'null'}
        </span>
      </div>

      <Calendar.Root
        today={TODAY}
        locale="en-US"
        value={value()}
        onValueChange={setValue}
        deselectable
        actionsRef={(a) => {
          actions = a
        }}
        class="inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"
      >
        {(calendar) => (
          <>
            <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
              <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
              <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
            </Calendar.Header>

            <Calendar.Grid class="border-collapse">
              <Calendar.GridHead>
                <Calendar.GridHeadRow>
                  <For each={calendar.weekdays()}>
                    {(day) => (
                      <Calendar.HeadCell
                        weekday={day}
                        class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                      />
                    )}
                  </For>
                </Calendar.GridHeadRow>
              </Calendar.GridHead>
              <Calendar.GridBody>
                <For each={calendar.months()[0]!.weeks}>
                  {(week) => (
                    <Calendar.GridRow>
                      <For each={week.days}>
                        {(date) => (
                          <Calendar.Cell date={date} class="p-0.5 text-center">
                            <Calendar.CellTrigger class={CELL_BTN} />
                          </Calendar.Cell>
                        )}
                      </For>
                    </Calendar.GridRow>
                  )}
                </For>
              </Calendar.GridBody>
            </Calendar.Grid>
          </>
        )}
      </Calendar.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar, formatCalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate, CalendarRootActions } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ACTION_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">CalendarDate</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> actions</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarRootActions</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ACTION_BTN</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setValue</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">            actions?.</span><span class="__shiki_27bdsv">navigateToToday</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Jump to today</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ACTION_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> actions?.</span><span class="__shiki_27bdsv">clear</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Clear</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Value: </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_27bdsv"> formatCalendarDate</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> 'null'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setValue</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        deselectable</span></span>
<span class="line"><span class="__shiki_29s5v0">        actionsRef</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">a</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          actions </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> a</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                        weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">date</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">date</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0.5 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`composing-a-date-picker-with-popover`,children:`Composing a date picker with Popover`}),`
`,n(a.p,{children:[`Combine `,t(a.code,{children:`Calendar`}),` with `,t(a.code,{children:`Popover`}),` to build a custom date picker dropdown.`]}),`
`,t(s,{preview:t(Ot,{}),title:`CalendarDatePicker.tsx`,code:`import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { Popover } from '@subf/ui/popover'
import { For, createSignal } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'

const CELL_BTN =
  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'

export function CalendarDatePickerDemo() {
  const [open, setOpen] = createSignal(false)
  const [date, setDate] = createSignal<CalendarDate | null>(TODAY)

  return (
    <Popover.Root open={open()} onOpenChange={setOpen}>
      <Popover.Trigger class="inline-flex h-8 items-center gap-2 border border-neutral-950 bg-white px-3 text-sm text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">
        <span>{date() ? formatCalendarDate(date()!) : 'Pick a date'}</span>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner sideOffset={8} align="start">
          <Popover.Popup class="border border-neutral-950 bg-white p-4 text-neutral-950 outline-none dark:border-white dark:bg-neutral-950 dark:text-white">
            <Calendar.Root
              today={TODAY}
              locale="en-US"
              value={date()}
              onValueChange={(next) => {
                setDate(next)
                setOpen(false)
              }}
            >
              {(calendar) => (
                <>
                  <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
                    <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
                    <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
                    <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
                  </Calendar.Header>

                  <Calendar.Grid class="border-collapse">
                    <Calendar.GridHead>
                      <Calendar.GridHeadRow>
                        <For each={calendar.weekdays()}>
                          {(day) => (
                            <Calendar.HeadCell
                              weekday={day}
                              class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                            />
                          )}
                        </For>
                      </Calendar.GridHeadRow>
                    </Calendar.GridHead>
                    <Calendar.GridBody>
                      <For each={calendar.months()[0]!.weeks}>
                        {(week) => (
                          <Calendar.GridRow>
                            <For each={week.days}>
                              {(dayDate) => (
                                <Calendar.Cell date={dayDate} class="p-0.5 text-center">
                                  <Calendar.CellTrigger class={CELL_BTN} />
                                </Calendar.Cell>
                              )}
                            </For>
                          </Calendar.GridRow>
                        )}
                      </For>
                    </Calendar.GridBody>
                  </Calendar.Grid>
                </>
              )}
            </Calendar.Root>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar, formatCalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { CalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Popover } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/popover'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TODAY</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CalendarDate</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> { year: </span><span class="__shiki_1xjoh3">2026</span><span class="__shiki_1zt9fc">, month: </span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1zt9fc">, day: </span><span class="__shiki_1xjoh3">9</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NAV_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CELL_BTN</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CalendarDatePickerDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">date</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setDate</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">CalendarDate</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Popover.Root</span><span class="__shiki_29s5v0"> open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setOpen</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Popover.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center gap-2 border border-neutral-950 bg-white px-3 text-sm text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">date</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_27bdsv"> formatCalendarDate</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">date</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> 'Pick a date'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Popover.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Popover.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Popover.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Popover.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border border-neutral-950 bg-white p-4 text-neutral-950 outline-none dark:border-white dark:bg-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">              today</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TODAY</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              locale</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"en-US"</span></span>
<span class="line"><span class="__shiki_29s5v0">              value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">date</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">                setDate</span><span class="__shiki_1zt9fc">(next)</span></span>
<span class="line"><span class="__shiki_27bdsv">                setOpen</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">              }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">calendar</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-3 flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>‹&#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>›&#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-collapse"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">weekdays</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">day</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Calendar.HeadCell</span></span>
<span class="line"><span class="__shiki_29s5v0">                              weekday</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">day</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHeadRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridHead</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">calendar.</span><span class="__shiki_27bdsv">months</span><span class="__shiki_1zt9fc">()[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">.weeks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">week</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">week.days</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">dayDate</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_29s5v0"> date</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">dayDate</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0.5 text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;</span><span class="__shiki_xbrvme">Calendar.CellTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CELL_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Cell</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridRow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.GridBody</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Grid</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Popover.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Popover.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Popover.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Popover.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`header`,children:`Header`}),`
`,t($.Header,{}),`
`,t(a.h3,{id:`heading`,children:`Heading`}),`
`,t($.Heading,{}),`
`,t(a.h3,{id:`view-trigger`,children:`ViewTrigger`}),`
`,t($.ViewTrigger,{}),`
`,t(a.h3,{id:`prev-trigger`,children:`PrevTrigger`}),`
`,t($.PrevTrigger,{}),`
`,t(a.h3,{id:`next-trigger`,children:`NextTrigger`}),`
`,t($.NextTrigger,{}),`
`,t(a.h3,{id:`grid`,children:`Grid`}),`
`,t($.Grid,{}),`
`,t(a.h3,{id:`grid-head`,children:`GridHead`}),`
`,t($.GridHead,{}),`
`,t(a.h3,{id:`grid-head-row`,children:`GridHeadRow`}),`
`,t($.GridHeadRow,{}),`
`,t(a.h3,{id:`head-cell`,children:`HeadCell`}),`
`,t($.HeadCell,{}),`
`,t(a.h3,{id:`grid-body`,children:`GridBody`}),`
`,t($.GridBody,{}),`
`,t(a.h3,{id:`grid-row`,children:`GridRow`}),`
`,t($.GridRow,{}),`
`,t(a.h3,{id:`week-number`,children:`WeekNumber`}),`
`,t($.WeekNumber,{}),`
`,t(a.h3,{id:`cell`,children:`Cell`}),`
`,t($.Cell,{}),`
`,t(a.h3,{id:`cell-trigger`,children:`CellTrigger`}),`
`,t($.CellTrigger,{}),`
`,t(a.h3,{id:`use-calendar`,children:`useCalendar`}),`
`,t($.useCalendar,{})]})}function mn(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(pn,e)})):pn(e)}function hn(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var gn=e=>t(mn,Object.assign({frontmatter:vn,headings:yn,routePath:`/components/calendar`,path:`components/calendar/index`},e)),_n={info:{title:`Calendar`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,section:`Components`},metadata:{title:`Calendar — @subf/ui`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,links:[{rel:`alternate`,href:`/preview/feat-calendar/components/calendar.md`}]}},vn={title:`Calendar`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,section:`Components`,package:`@subf/ui/calendar`},yn=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Range selection`,slug:`range-selection`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Multi-month layout`,slug:`multi-month-layout`},{depth:3,text:`Day, month, and year views`,slug:`day-month-and-year-views`},{depth:3,text:`Localization`,slug:`localization`},{depth:3,text:`Week numbers`,slug:`week-numbers`},{depth:3,text:`Disabled and unavailable dates`,slug:`disabled-and-unavailable-dates`},{depth:3,text:`Controlled value and imperative actions`,slug:`controlled-value-and-imperative-actions`},{depth:3,text:`Composing a date picker with Popover`,slug:`composing-a-date-picker-with-popover`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Header`,slug:`header`},{depth:3,text:`Heading`,slug:`heading`},{depth:3,text:`ViewTrigger`,slug:`view-trigger`},{depth:3,text:`PrevTrigger`,slug:`prev-trigger`},{depth:3,text:`NextTrigger`,slug:`next-trigger`},{depth:3,text:`Grid`,slug:`grid`},{depth:3,text:`GridHead`,slug:`grid-head`},{depth:3,text:`GridHeadRow`,slug:`grid-head-row`},{depth:3,text:`HeadCell`,slug:`head-cell`},{depth:3,text:`GridBody`,slug:`grid-body`},{depth:3,text:`GridRow`,slug:`grid-row`},{depth:3,text:`WeekNumber`,slug:`week-number`},{depth:3,text:`Cell`,slug:`cell`},{depth:3,text:`CellTrigger`,slug:`cell-trigger`},{depth:3,text:`useCalendar`,slug:`use-calendar`}];export{gn as default,vn as frontmatter,yn as headings,_n as route};