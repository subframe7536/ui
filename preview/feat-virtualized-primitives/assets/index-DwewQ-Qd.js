import{a as e,o as t,s as n,t as r}from"./mdx-components-DqEE0gln.js";import{$ as i,D as a,I as o,M as s,Mt as c,N as l,Q as ee,U as u,X as d,d as te,g as f,h as p,j as m,lt as h,m as g,q as ne,rt as _,ut as v,w as y,z as b}from"./base-B64p495L.js";import{t as re}from"./createTypes-BZjX-te2.js";import{t as x}from"./create-context-provider-DpGELmUU.js";import{t as ie}from"./controllable-value-Dl3i6cHN.js";import{n as ae}from"./direction-context-D5ktl5cs.js";import{n as oe}from"./element-ref-C9EUDL8L.js";import{t as S}from"./event-details-bAch4_7V.js";import{t as C}from"./events-BSruqs-s.js";import{a as se,d as ce,h as le,i as ue,l as de,s as fe,t as pe,u as me}from"./form-reset-D8Yl_dWU.js";import{t as he}from"./hidden-input-Du8DjgF1.js";import{t as w}from"./reasons-9a1L_1WR.js";import{a as T,i as ge,n as E,r as D,t as _e}from"./PopoverPopup-BbBnlcWl.js";import{n as ve,s as ye,t as O}from"./render-BXvV9AM4.js";import{t as be}from"./button-behavior-DyeY-BSl.js";var xe=864e5;function Se(e){return e%4==0&&e%100!=0||e%400==0}function Ce(e,t){switch(t){case 2:return Se(e)?29:28;case 4:case 6:case 9:case 11:return 30;default:return 31}}function k(e){return`${String(e.year).padStart(4,`0`)}-${String(e.month).padStart(2,`0`)}-${String(e.day).padStart(2,`0`)}`}function we(e){return{year:e.getFullYear(),month:e.getMonth()+1,day:e.getDate()}}function Te(e){let t=new Date;if(!e)return we(t);let n=new Intl.DateTimeFormat(`en-US`,{timeZone:e,year:`numeric`,month:`numeric`,day:`numeric`}).formatToParts(t),r=t.getFullYear(),i=t.getMonth()+1,a=t.getDate();for(let e of n)e.type===`year`?r=Number(e.value):e.type===`month`?i=Number(e.value):e.type===`day`&&(a=Number(e.value));return{year:r,month:i,day:a}}function A(e,t){return e.year===t.year?e.month===t.month?e.day===t.day?0:e.day<t.day?-1:1:e.month<t.month?-1:1:e.year<t.year?-1:1}function Ee(e,t){return e.year===t.year?e.month===t.month?0:e.month<t.month?-1:1:e.year<t.year?-1:1}function j(e,t){return!e||!t?!1:e.year===t.year&&e.month===t.month&&e.day===t.day}function De(e,t){return!e||!t?!1:e.year===t.year&&e.month===t.month}function Oe(e,t){return!e||!t?!1:e.year===t.year}function ke(e){let t=new Date(0);return t.setUTCFullYear(e.year,e.month-1,e.day),t.setUTCHours(0,0,0,0),t.getTime()}function M(e,t){if(t===0)return e;let n=new Date(ke(e)+Math.trunc(t)*xe);return{year:n.getUTCFullYear(),month:n.getUTCMonth()+1,day:n.getUTCDate()}}function Ae(e,t){let n=e.year*12+(e.month-1)+Math.trunc(t);return{year:Math.floor(n/12),month:(n%12+12)%12+1}}function je(e,t){if(t===0)return e;let n=Ae(e,t);return{year:n.year,month:n.month,day:Math.min(e.day,Ce(n.year,n.month))}}function N(e,t){if(t===0)return e;let n=e.year+Math.trunc(t);return{year:n,month:e.month,day:Math.min(e.day,Ce(n,e.month))}}function P(e){return new Date(ke(e)).getUTCDay()}function Me(e,t){return M(e,-((P(e)-t+7)%7))}function Ne(e,t){return M(Me(e,t),6)}function Pe(e,t,n){return t&&A(e,t)<0?t:n&&A(e,n)>0?n:e}function Fe(e,t,n){return!(t&&A(e,t)<0||n&&A(e,n)>0)}function Ie(e,t){return Math.round((ke(t)-ke(e))/xe)}function F(e,t=1){if(t===1){let t=P(e),n=M(e,4-(t===0?7:t)),r=Ie({year:n.year,month:1,day:1},n);return Math.floor(r/7)+1}let n=Me(e,t),r=Me({year:e.year,month:1,day:1},t);return A(n,Me({year:e.year+1,month:1,day:1},t))>=0?1:Math.floor(Ie(r,n)/7)+1}var Le=new Map;function Re(e,t){let n=`${e}|${JSON.stringify(t)}`,r=Le.get(n);return r||(r=new Intl.DateTimeFormat(e,{...t,timeZone:`UTC`}),Le.set(n,r)),r}function ze(e,t,n){let r=new Date(0);return r.setUTCFullYear(e,t-1,n),r.setUTCHours(12,0,0,0),r}function Be(e,t){return Re(t,{month:`long`,year:`numeric`}).format(ze(e.year,e.month,1))}function Ve(e,t){return Re(t,{weekday:`long`,year:`numeric`,month:`long`,day:`numeric`}).format(ze(e.year,e.month,e.day))}function He(e,t,n,r=`long`){return Re(n,{month:r}).format(ze(e,t,1))}function Ue(e,t){return Re(t,{year:`numeric`}).format(ze(e,1,1))}function We(e){try{let t=new Intl.Locale(e);if(typeof t.getWeekInfo==`function`)return t.getWeekInfo();if(t.weekInfo)return t.weekInfo}catch{}return null}function Ge(e){let t=We(e);return t?.firstDay===void 0?0:t.firstDay%7}function Ke(e){let t=We(e);return t?.weekend&&t.weekend.length>0?new Set(t.weekend.map(e=>e%7)):new Set([0,6])}function qe(e,t){let n=Re(e,{weekday:`short`}),r=Re(e,{weekday:`narrow`}),i=Re(e,{weekday:`long`}),a=Ke(e),o=[];for(let e=0;e<7;e+=1){let s=(t+e)%7,c=ze(2024,1,7+s);o.push({weekday:s,short:n.format(c),narrow:r.format(c),long:i.format(c),isWeekend:a.has(s)})}return o}function I(e,t,n,r){let i={year:e,month:t,day:1},a={year:e,month:t,day:Ce(e,t)},o=Me(i,n),s=[],c=o;for(;;){let e=[];for(let t=0;t<7;t+=1)e.push(M(c,t));let t=e[0];if(s.push({weekNumber:F(t,n),days:e}),c=M(c,7),r){if(s.length>=6)break}else if(A(c,a)>0)break}return{year:e,month:t,weeks:s}}function Je(e,t,n,r){let i=Math.max(1,Math.trunc(t)),a=[];for(let t=0;t<i;t+=1){let i=Ae(e,t);a.push(I(i.year,i.month,n,r))}return a}function Ye(e,t,n){let r=Math.max(1,Math.trunc(n)),i=[],a=[];for(let n=1;n<=12;n+=1)a.push({year:e,month:n,date:{year:e,month:n,day:1},label:He(e,n,t,`long`),shortLabel:He(e,n,t,`short`)}),a.length===r&&(i.push(a),a=[]);return a.length>0&&i.push(a),i}function Xe(e,t){let n=Math.max(1,Math.trunc(t));return Math.floor(e/n)*n}function Ze(e,t,n,r){let i=Math.max(1,Math.trunc(t)),a=Math.max(1,Math.trunc(r)),o=Xe(e,i),s=[],c=[];for(let e=0;e<i;e+=1){let t=o+e;c.push({year:t,date:{year:t,month:1,day:1},label:Ue(t,n)}),c.length===a&&(s.push(c),c=[])}return c.length>0&&s.push(c),s}function Qe(e,t){return A(e,t)<=0?{start:e,end:t}:{start:t,end:e}}function L(e,t){return e===t?!0:!e||!t?!1:j(e.start,t.start)&&(e.end===null&&t.end===null||j(e.end,t.end))}function $e(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!j(e[n],t[n]))return!1;return!0}function et(e,t){return e===t?!0:Array.isArray(e)&&Array.isArray(t)?$e(e,t):e&&t&&typeof e==`object`&&typeof t==`object`&&`start`in e&&`start`in t?L(e,t):e&&t&&typeof e==`object`&&typeof t==`object`&&`day`in e&&`day`in t?j(e,t):!1}var[tt,R]=x(`CalendarRoot`),nt=[`day`,`month`,`year`],rt=[];function z(e){return nt.indexOf(e)}function it(e,t,n){let r=z(t),i=Math.max(r,z(n)),a=z(e);return nt[Math.min(i,Math.max(r,a))]??`day`}function at(e,t){if(e===`single`){let e=t;return e?k(e):``}if(e===`multiple`)return t.map(k).join(`,`);let n=t;return n?n.end?`${k(n.start)}/${k(n.end)}`:k(n.start):``}function ot(e,t){return e===`single`?t!==null:e===`multiple`?Array.isArray(t)&&t.length>0:t!==null}function st(e,t,n){return e===`single`&&t&&typeof t==`object`&&`day`in t?t:e===`multiple`&&Array.isArray(t)&&t.length>0?t[0]:e===`range`&&t&&typeof t==`object`&&`start`in t?t.start:n}function ct(e,t){return e===`day`?k(t):e===`month`?`${String(t.year).padStart(4,`0`)}-${String(t.month).padStart(2,`0`)}`:String(t.year).padStart(4,`0`)}function B(e){let t=v(e,`children`,`mode`,`value`,`defaultValue`,`onValueChange`,`deselectable`,`minSelection`,`maxSelection`,`minSpan`,`maxSpan`,`allowNonContiguousRanges`,`view`,`defaultView`,`onViewChange`,`minView`,`maxView`,`visibleMonth`,`defaultVisibleMonth`,`onVisibleMonthChange`,`focusedDate`,`defaultFocusedDate`,`onFocusedDateChange`,`locale`,`today`,`weekStartsOn`,`numberOfMonths`,`pagedNavigation`,`fixedWeeks`,`outsideDaysSelectable`,`yearPageSize`,`monthGridColumns`,`yearGridColumns`,`minDate`,`maxDate`,`isDateDisabled`,`isDateUnavailable`,`disabled`,`readOnly`,`name`,`form`,`required`,`actionsRef`,`render`,`class`,`style`,`ref`,`onFocusIn`,`onFocusOut`),n=ae(),r=de(),o=le(),s=ye(),l=ye(),[u,te]=_(null),[f,p]=_(null),[m,g]=_(null),[y,b]=_(!1),re=new Map,x=()=>e.mode??`single`,T=()=>e.minView??`day`,ge=()=>e.maxView??`year`,E=()=>e.locale??`en-US`,D=()=>!!(e.disabled||r.disabled()),_e=()=>!!e.readOnly,ve=()=>!!e.fixedWeeks,be=()=>e.outsideDaysSelectable??!0,xe=()=>Math.max(1,Math.trunc(e.numberOfMonths??1)),Se=()=>!!e.pagedNavigation,k=()=>Math.max(1,Math.trunc(e.yearPageSize??12)),we=()=>Math.max(1,Math.trunc(e.monthGridColumns??3)),ke=()=>Math.max(1,Math.trunc(e.yearGridColumns??3)),P=()=>e.minDate,F=()=>e.maxDate,Le=()=>e.name??r.name(),Re=Te(),ze=()=>e.today??Re,Ve=()=>e.weekStartsOn??Ge(E()),He=i(()=>Ke(E())),We=()=>e.defaultValue===void 0?x()===`multiple`?rt:null:e.defaultValue,[I,L]=ie({value:()=>e.value,defaultValue:We,onChange:(t,n)=>{e.onValueChange?.(t,n)},equals:et}),[$e,R]=ie({value:()=>e.view,defaultValue:()=>it(e.defaultView??T(),T(),ge()),onChange:(t,n)=>{e.onViewChange?.(t,n)}}),B=i(()=>it($e(),T(),ge())),V=c(()=>Pe(e.defaultFocusedDate??e.focusedDate??(e.defaultVisibleMonth?{year:e.defaultVisibleMonth.year,month:e.defaultVisibleMonth.month,day:1}:void 0)??(e.visibleMonth?{year:e.visibleMonth.year,month:e.visibleMonth.month,day:1}:void 0)??st(x(),I(),ze()),P(),F())),[H,lt]=ie({value:()=>e.visibleMonth,defaultValue:()=>e.defaultVisibleMonth??{year:V.year,month:V.month},onChange:(t,n)=>{e.onVisibleMonthChange?.(t,n)},equals:(e,t)=>e.year===t.year&&e.month===t.month}),[U,W]=ie({value:()=>e.focusedDate,defaultValue:()=>V,onChange:(t,n)=>{e.onFocusedDateChange?.(t,n)},equals:j}),ut=i(()=>Je(H(),xe(),Ve(),ve())),dt=i(()=>qe(E(),Ve())),G=i(()=>Ye(H().year,E(),we())),K=i(()=>Ze(H().year,k(),E(),ke())),q=e=>{let t=ut(),n=t[e]??t[0];return n?Be(n,E()):``},J=i(()=>{let e=B(),t=E();if(e===`month`)return Ue(H().year,t);if(e===`year`){let e=Xe(H().year,k()),n=e+k()-1;return`${Ue(e,t)} – ${Ue(n,t)}`}let n=ut();if(n.length<=1)return Be(H(),t);let r=n[0],i=n.at(-1);return`${Be(r,t)} – ${Be(i,t)}`}),Y=t=>!!e.isDateUnavailable?.(t),X=t=>D()||!Fe(t,P(),F())?!0:!!e.isDateDisabled?.(t),ft=(e,t)=>{if(D())return!0;let n=P(),r=F(),i={year:e,month:t,day:1},a={year:e,month:t,day:Ce(e,t)};return!!(n&&A(a,n)<0||r&&A(i,r)>0)},pt=e=>{if(D())return!0;let t=P(),n=F();return!!(t&&e<t.year||n&&e>n.year)},mt=e=>{let t=I(),n=x();if(n===`single`)return j(t,e);if(n===`multiple`)return t.some(t=>j(t,e));let r=t;return r?j(r.start,e)?!0:r.end!==null&&j(r.end,e):!1},Z=e=>{if(x()!==`range`)return!1;let t=I();return!!(t&&j(t.start,e))},ht=e=>{if(x()!==`range`)return!1;let t=I();return!!(t?.end&&j(t.end,e))},Q=e=>{if(x()!==`range`)return!1;let t=I();return t?.end?A(e,t.start)>=0&&A(e,t.end)<=0:!1},gt=i(()=>{if(x()!==`range`)return null;let e=I(),t=m();return!e||e.end!==null||!t?null:Qe(e.start,t)}),_t=e=>{let t=gt();return t?A(e,t.start)>=0&&A(e,t.end)<=0:!1},vt=e=>{let t=gt();return!!(t&&j(t.start,e))},yt=e=>{let t=gt();return!!(t&&j(t.end,e))},bt=(e,t)=>{let n={year:e,month:t},r=I(),i=x();if(i===`single`)return De(r,n);if(i===`multiple`)return r.some(e=>De(e,n));let a=r;return a?De(a.start,n)||De(a.end,n):!1},xt=e=>{let t={year:e},n=I(),r=x();if(r===`single`)return Oe(n,t);if(r===`multiple`)return n.some(e=>Oe(e,t));let i=n;return i?Oe(i.start,t)||Oe(i.end,t):!1},St=(e,t)=>{if(e===`month`)return t;if(e===`year`)return t*12;if(e===`decade`)return t*k()*12;let n=B();return n===`month`?t*12:n===`year`?t*k()*12:t*(Se()?xe():1)},Ct=(e=`auto`)=>{if(D())return!1;let t=P();if(!t)return!0;let n=B();return e===`decade`||e===`auto`&&n===`year`?Xe(H().year,k())>t.year:e===`year`||e===`auto`&&n===`month`?H().year>t.year:Ee(H(),t)>0},wt=(e=`auto`)=>{if(D())return!1;let t=F();if(!t)return!0;let n=B();return e===`decade`||e===`auto`&&n===`year`?Xe(H().year,k())+k()-1<t.year:e===`year`||e===`auto`&&n===`month`?H().year<t.year:Ee(Ae(H(),xe()-1),t)<0},Tt=i(()=>!D()&&z(B())<z(ge())),Et=(e,t)=>{let n=`${e}:${ct(e,t)}`;queueMicrotask(()=>{let e=re.get(n);e&&e.isConnected&&e.focus()})},Dt=(e,t)=>{let n=H(),r=Ae(n,xe()-1),i={year:e.year,month:e.month};(Ee(i,n)<0||Ee(i,r)>0)&&lt(i,t)},Ot=(e,t)=>{let n=Pe(e,P(),F()),r=t?.reason??(t?.event instanceof KeyboardEvent?w.keyboard:w.imperativeAction),i=S(r,t?.event,t?.trigger);W(n,i),i.isCanceled||(Dt(n,i),t?.moveDomFocus&&Et(B(),n))},kt=(e,t,n,r)=>{if(t===-1?!Ct(e):!wt(e))return;let i=St(e,t),a=Ae(H(),i),o=n?w.triggerPress:w.imperativeAction,s=S(o,n,r);if(lt(a,s),!s.isCanceled){let e=Pe(je(U(),i),P(),F());W(e,s)}},At=(e=`auto`,t,n)=>{kt(e,-1,t,n)},jt=(e=`auto`,t,n)=>{kt(e,1,t,n)},Mt=(e,t,n,r=!1)=>{let i=it(e,T(),ge());if(i===B())return;let a=t instanceof KeyboardEvent?w.keyboard:t?w.triggerPress:w.imperativeAction,o=S(a,t,n);R(i,o),!o.isCanceled&&r&&Et(i,U())},Nt=(e,t,n)=>{if(D())return;if(e){Mt(e,t,n,!0);return}let r=nt[Math.min(z(ge()),z(B())+1)];r&&r!==B()&&Mt(r,t,n,!0)},Pt=(e,t)=>{let n=e;for(;A(n,t)<=0;){if(X(n)||Y(n))return!0;n=M(n,1)}return!1},Ft=(t,n,i)=>{if(D()||_e()||X(t)||Y(t))return;let a=n instanceof KeyboardEvent?w.keyboard:n?w.itemPress:w.imperativeAction,o=S(a,n,i),s=x(),c=I();if(s===`single`){let n=e,r=j(c,t)&&n.deselectable?null:t;L(r,o)}else if(s===`multiple`){let n=e,r=c;if(r.some(e=>j(e,t))){if(n.minSelection!==void 0&&r.length<=n.minSelection)return;let e=r.filter(e=>!j(e,t));L(e,o)}else{if(n.maxSelection!==void 0&&r.length>=n.maxSelection)return;let e=[...r,t].sort(A);L(e,o)}}else{let n=e,r=c;if(!r||r.end!==null)L({start:t,end:null},o);else{let e=Qe(r.start,t),i=Ie(e.start,e.end)+1,a=n.minSpan!==void 0&&i<n.minSpan||n.maxSpan!==void 0&&i>n.maxSpan,s=!n.allowNonContiguousRanges&&Pt(e.start,e.end);a||s?L({start:t,end:null},o):(L(e,o),o.isCanceled||g(null))}}o.isCanceled||(W(t,o),Dt(t,o),r.setTouched(!0))},It=(e,t,n,r)=>{if(D()||ft(e,t))return;let i=Pe({year:e,month:t,day:Math.min(U().day,Ce(e,t))},P(),F());if(T()===`month`){Ft({year:e,month:t,day:1},n,r);return}let a=n instanceof KeyboardEvent?w.keyboard:w.itemPress,o=S(a,n,r);lt({year:e,month:t},o),W(i,o),Mt(`day`,n,r,!0)},Lt=(e,t,n)=>{if(D()||pt(e))return;let r=U().month,i=Pe({year:e,month:r,day:Math.min(U().day,Ce(e,r))},P(),F());if(T()===`year`){Ft({year:e,month:1,day:1},t,n);return}let a=t instanceof KeyboardEvent?w.keyboard:w.itemPress,o=S(a,t,n);lt({year:e,month:r},o),W(i,o);let s=it(`month`,T(),ge());Mt(s,t,n,!0)},Rt=(e,t,n)=>{let r=t?w.triggerPress:w.imperativeAction,i=S(r,t,n);if(lt(e,i),!i.isCanceled){let t=Math.min(U().day,Ce(e.year,e.month)),n=Pe({year:e.year,month:e.month,day:t},P(),F());W(n,i)}},zt=(e,t)=>{let n=Pe(ze(),P(),F()),r=e?w.triggerPress:w.imperativeAction,i=S(r,e,t);lt({year:n.year,month:n.month},i),W(n,i)},Bt=(e,t)=>{if(D()||_e())return;let n=e?w.triggerPress:w.imperativeAction,r=S(n,e,t),i=x()===`multiple`?[]:null;L(i,r),r.isCanceled||g(null)},Vt=(e,t,r)=>{if(D())return;let i=n()===`rtl`,a=r.key;if(a===`Escape`){if(e===`day`&&x()===`range`){let e=I();if(e&&e.end===null){r.preventDefault();let e=S(w.escapeKey,r,r.currentTarget);L(null,e),e.isCanceled||g(null);return}}if(z(e)>z(T())){r.preventDefault();let t=nt[z(e)-1];t&&Mt(t,r,r.currentTarget,!0)}return}let o=null;if(e===`day`)a===`ArrowLeft`?o=M(t,i?1:-1):a===`ArrowRight`?o=M(t,i?-1:1):a===`ArrowUp`?o=M(t,-7):a===`ArrowDown`?o=M(t,7):a===`Home`?o=Me(t,Ve()):a===`End`?o=Ne(t,Ve()):a===`PageUp`?o=r.shiftKey?N(t,-1):je(t,-1):a===`PageDown`&&(o=r.shiftKey?N(t,1):je(t,1));else if(e===`month`){let e=we();a===`ArrowLeft`?o=je(t,i?1:-1):a===`ArrowRight`?o=je(t,i?-1:1):a===`ArrowUp`?o=je(t,-e):a===`ArrowDown`?o=je(t,e):a===`Home`?o={year:t.year,month:1,day:1}:a===`End`?o={year:t.year,month:12,day:1}:a===`PageUp`?o=N(t,-1):a===`PageDown`&&(o=N(t,1))}else{let e=ke(),n=k(),r=Xe(t.year,n);a===`ArrowLeft`?o=N(t,i?1:-1):a===`ArrowRight`?o=N(t,i?-1:1):a===`ArrowUp`?o=N(t,-e):a===`ArrowDown`?o=N(t,e):a===`Home`?o={year:r,month:1,day:1}:a===`End`?o={year:r+n-1,month:1,day:1}:a===`PageUp`?o=N(t,-n):a===`PageDown`&&(o=N(t,n))}o&&(r.preventDefault(),Ot(o,{moveDomFocus:!0,event:r,trigger:r.currentTarget,reason:w.keyboard}))},Ht=(e,t,n)=>{let r=`${e}:${t}`;n?re.set(r,n):re.delete(r)},Ut=ce(D,u,b),Wt=()=>{Ut(!0)},Gt=e=>{let t=u(),n=e.relatedTarget;t&&n&&t.contains(n)||(Ut(!1),g(null),r.setTouched(!0),r.validation.commit(I()))};me({enabled:()=>r.hasProvider!==!1,id:l,name:Le,value:I,getControlElement:()=>u()}),se({value:I,name:Le,equals:et,isDirty:(e,t)=>!et(e,t),isFilled:e=>ot(x(),e)}),ee(()=>f(),e=>{r.validation.setInputElement(e)}),pe(()=>f()??u(),e=>{let t=S(w.none,e);L(We(),t),g(null)},()=>e.form),ue(e,{focusDate:e=>Ot(e,{moveDomFocus:!0}),navigateToMonth:e=>Rt(e),navigateToToday:()=>zt(),setView:e=>Mt(e),clear:()=>Bt()});let Kt={view:B,mode:x,visibleMonth:H,focusedDate:U,months:ut,weekdays:dt,monthRows:G,yearRows:K,headingText:J,disabled:D,readOnly:_e,navigatePrev:(e=`auto`)=>At(e),navigateNext:(e=`auto`)=>jt(e),navigateToMonth:e=>Rt(e),navigateToToday:()=>zt(),focusDate:e=>Ot(e,{moveDomFocus:!0}),setView:e=>Mt(e),clear:()=>Bt()},qt={mode:x,view:B,minView:T,maxView:ge,locale:E,weekStartsOn:Ve,weekendDays:He,disabled:D,readOnly:_e,outsideDaysSelectable:be,numberOfMonths:xe,yearPageSize:k,monthGridColumns:we,yearGridColumns:ke,todayDate:ze,minDate:P,maxDate:F,visibleMonth:H,focusedDate:U,hoveredDate:m,setHoveredDate:g,months:ut,weekdays:dt,monthRows:G,yearRows:K,headingId:s,headingText:J,getMonthHeadingText:q,isDateDisabled:X,isDateUnavailable:Y,isMonthDisabled:ft,isYearDisabled:pt,isDateSelected:mt,isDateInRange:Q,isRangeStart:Z,isRangeEnd:ht,isDateHighlighted:_t,isHighlightStart:vt,isHighlightEnd:yt,isMonthSelected:bt,isYearSelected:xt,canNavigatePrev:Ct,canNavigateNext:wt,canStepUpView:Tt,navigatePrev:At,navigateNext:jt,stepUpView:Nt,selectDate:Ft,selectMonth:It,selectYear:Lt,focusDate:Ot,registerCellElement:Ht,handleGridKeyDown:Vt,onGridFocusIn:Wt,onGridFocusOut:Gt,instance:Kt},{ariaInvalid:Jt,ariaDescribedBy:Yt}=fe({validation:r.validation,disabled:D,stateInvalid:()=>r.state.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:o.getAriaDescribedBy}),Xt={get mode(){return x()},get view(){return B()},get disabled(){return D()},get readOnly(){return _e()},get valid(){return r.state.valid},get touched(){return r.state.touched},get dirty(){return r.state.dirty},get filled(){return ot(x(),I())},get focused(){return r.hasProvider===!1?y():r.state.focused}},Zt=oe(te),Qt=oe(p);return d(tt,{value:qt,get children(){return d(O,h(t,{defaultTag:`div`,get render(){return e.render},state:Xt,get class(){return e.class},get style(){return e.style},ref:[e.ref,Zt],get role(){return e.role??`application`},get"aria-roledescription"(){return e[`aria-roledescription`]??`calendar`},get"aria-labelledby"(){return e[`aria-labelledby`]??o.labelId()??s()},get"aria-describedby"(){return Yt()},get"aria-invalid"(){return Jt()},get"data-mode"(){return x()},get"data-view"(){return B()},get"data-disabled"(){return D()||void 0},get"data-readonly"(){return _e()||void 0},get"data-valid"(){return Xt.valid===!0||void 0},get"data-invalid"(){return Xt.valid===!1||void 0},get"data-touched"(){return Xt.touched||void 0},get"data-dirty"(){return Xt.dirty||void 0},get"data-filled"(){return Xt.filled||void 0},get"data-focused"(){return Xt.focused||void 0},get onFocusIn(){return C(e.onFocusIn,()=>{Wt()})},get onFocusOut(){return C(e.onFocusOut,e=>{Gt(e)})},get children(){return[a(()=>a(()=>typeof e.children==`function`)()?e.children(Kt):e.children),d(ne,{get when(){return Le()!==void 0},get children(){return d(he,{ref:Qt,get name(){return Le()},get form(){return e.form},get required(){return e.required},get disabled(){return D()},get value(){return at(x(),I())},tabindex:-1,"aria-hidden":`true`,readonly:!0})}})]}}))}})}function V(e){let t=v(e,`render`,`class`,`style`),n=R();return d(O,h(t,{defaultTag:`header`,get render(){return e.render},state:{get disabled(){return n.disabled()}},get class(){return e.class},get style(){return e.style},get"data-disabled"(){return n.disabled()||void 0}}))}function H(e){let t=v(e,`monthIndex`,`children`,`render`,`class`,`style`),n=R(),r=()=>e.monthIndex===void 0?n.headingText():n.getMonthHeadingText(e.monthIndex);return d(O,h(t,{defaultTag:`div`,get render(){return e.render},state:{get disabled(){return n.disabled()},get view(){return n.view()}},get class(){return e.class},get style(){return e.style},get id(){return e.id??(e.monthIndex===void 0?n.headingId():void 0)},get"aria-live"(){return e[`aria-live`]??`polite`},get"data-view"(){return n.view()},get"data-disabled"(){return n.disabled()||void 0},get children(){return e.children??r()}}))}function lt(e){let t=v(e,`targetView`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`children`,`render`,`class`,`style`),n=R(),r=()=>e.disabled||n.disabled()?!0:e.targetView===void 0?!n.canStepUpView():n.view()===e.targetView,i=be({disabled:r,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(O,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return r()},get view(){return n.view()}},get class(){return e.class},get style(){return e.style},get type(){return i.type()},get role(){return e.role??i.role()},get tabindex(){return i.tabIndex()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-live"(){return e[`aria-live`]??`polite`},get"data-view"(){return n.view()},get"data-disabled"(){return i.dataDisabled()},get onClick(){return C(e.onClick,t=>{i.handleClick(t)&&n.stepUpView(e.targetView,t,t.currentTarget instanceof Element?t.currentTarget:void 0)})},get onKeyDown(){return C(e.onKeyDown,e=>{i.handleKeyDown(e)})},get onKeyUp(){return C(e.onKeyUp,e=>{i.handleKeyUp(e)})},get children(){return e.children??n.headingText()}}))}function U(e){let t=v(e,`step`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`render`,`class`,`style`),n=R(),r=()=>e.step??`auto`,i=()=>!(!e.disabled&&n.canNavigatePrev(r())),a=be({disabled:i,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(O,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return i()}},get class(){return e.class},get style(){return e.style},get type(){return a.type()},get role(){return e.role??a.role()},get tabindex(){return a.tabIndex()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??`Previous`},get"data-disabled"(){return a.dataDisabled()},get onClick(){return C(e.onClick,e=>{a.handleClick(e)&&n.navigatePrev(r(),e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},get onKeyDown(){return C(e.onKeyDown,e=>{a.handleKeyDown(e)})},get onKeyUp(){return C(e.onKeyUp,e=>{a.handleKeyUp(e)})}}))}function W(e){let t=v(e,`step`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`render`,`class`,`style`),n=R(),r=()=>e.step??`auto`,i=()=>!(!e.disabled&&n.canNavigateNext(r())),a=be({disabled:i,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(O,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return i()}},get class(){return e.class},get style(){return e.style},get type(){return a.type()},get role(){return e.role??a.role()},get tabindex(){return a.tabIndex()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??`Next`},get"data-disabled"(){return a.dataDisabled()},get onClick(){return C(e.onClick,e=>{a.handleClick(e)&&n.navigateNext(r(),e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},get onKeyDown(){return C(e.onKeyDown,e=>{a.handleKeyDown(e)})},get onKeyUp(){return C(e.onKeyUp,e=>{a.handleKeyUp(e)})}}))}var[ut,dt]=x(`CalendarGrid`);function G(e){let t=v(e,`view`,`monthIndex`,`onPointerLeave`,`render`,`class`,`style`),n=R(),r=()=>e.view??`day`,i=()=>Math.max(0,Math.trunc(e.monthIndex??0)),o=()=>Ae(n.visibleMonth(),i()),s=()=>r()===`day`&&n.mode()!==`single`?`true`:void 0,c={view:r,monthIndex:i,month:o},l={get view(){return r()},get disabled(){return n.disabled()},get readOnly(){return n.readOnly()}};return a(()=>a(()=>n.view()===r())()?d(ut,{value:c,get children(){return d(O,h(t,{defaultTag:`table`,get render(){return e.render},state:l,get class(){return e.class},get style(){return e.style},get role(){return e.role??`grid`},get"aria-labelledby"(){return e[`aria-labelledby`]??n.headingId()},get"aria-multiselectable"(){return e[`aria-multiselectable`]??s()},get"aria-disabled"(){return n.disabled()?`true`:void 0},get"aria-readonly"(){return n.readOnly()?`true`:void 0},get"data-view"(){return r()},get"data-disabled"(){return n.disabled()||void 0},get"data-readonly"(){return n.readOnly()||void 0},get onPointerLeave(){return C(e.onPointerLeave,()=>{r()===`day`&&n.mode()===`range`&&n.setHoveredDate(null)})}}))}}):void 0)}function K(e){let t=v(e,`render`,`class`,`style`);return d(O,h(t,{defaultTag:`thead`,get render(){return e.render},state:ve,get class(){return e.class},get style(){return e.style}}))}function q(e){let t=v(e,`render`,`class`,`style`);return d(O,h(t,{defaultTag:`tr`,get render(){return e.render},state:ve,get class(){return e.class},get style(){return e.style}}))}function J(e){let t=v(e,`weekday`,`children`,`render`,`class`,`style`),n=()=>!!e.weekday?.isWeekend;return d(O,h(t,{defaultTag:`th`,get render(){return e.render},state:{get weekend(){return n()}},get class(){return e.class},get style(){return e.style},get scope(){return e.scope??`col`},get abbr(){return e.abbr??e.weekday?.long},get"data-weekend"(){return n()||void 0},get children(){return e.children??e.weekday?.short}}))}function Y(e){let t=v(e,`render`,`class`,`style`);return d(O,h(t,{defaultTag:`tbody`,get render(){return e.render},state:ve,get class(){return e.class},get style(){return e.style}}))}function X(e){let t=v(e,`render`,`class`,`style`);return d(O,h(t,{defaultTag:`tr`,get render(){return e.render},state:ve,get class(){return e.class},get style(){return e.style}}))}function ft(e){let t=v(e,`weekNumber`,`children`,`render`,`class`,`style`);return d(O,h(t,{defaultTag:`th`,get render(){return e.render},state:{get weekNumber(){return e.weekNumber}},get class(){return e.class},get style(){return e.style},get scope(){return e.scope??`row`},get"aria-label"(){return e[`aria-label`]??`Week ${e.weekNumber}`},"data-week-number":``,get children(){return e.children??e.weekNumber}}))}var[pt,mt]=x(`CalendarCell`);function Z(e){let t=v(e,`date`,`render`,`class`,`style`),n=R(),r=dt(),i=()=>e.date,a=()=>r.view(),o=()=>a()===`day`&&!De(i(),r.month()),s=()=>a()===`day`&&n.isDateUnavailable(i()),c=()=>{let e=a(),t=i();return e===`day`?n.isDateDisabled(t)||o()&&!n.outsideDaysSelectable():e===`month`?n.isMonthDisabled(t.year,t.month):n.isYearDisabled(t.year)},l=()=>{let e=a(),t=i();return e===`day`?n.isDateSelected(t):e===`month`?n.isMonthSelected(t.year,t.month):n.isYearSelected(t.year)},ee=()=>{let e=a(),t=i(),r=n.todayDate();return e===`day`?j(t,r):e===`month`?De(t,r):Oe(t,r)},u=()=>{let e=a(),t=i(),r=n.focusedDate();return e===`day`?!o()&&j(t,r):e===`month`?De(t,r):Oe(t,r)},te=()=>a()===`day`&&n.isDateInRange(i()),f=()=>a()===`day`&&n.isRangeStart(i()),p=()=>a()===`day`&&n.isRangeEnd(i()),m=()=>a()===`day`&&n.isDateHighlighted(i()),g=()=>a()===`day`&&n.isHighlightStart(i()),ne=()=>a()===`day`&&n.isHighlightEnd(i()),_=()=>a()===`day`&&n.weekendDays().has(P(i())),y={date:i,view:a,selected:l,disabled:c,unavailable:s,outsideMonth:o,today:ee,focused:u,inRange:te,rangeStart:f,rangeEnd:p,highlighted:m,highlightedRangeStart:g,highlightedRangeEnd:ne,weekend:_},b={get date(){return i()},get view(){return a()},get selected(){return l()},get disabled(){return c()},get unavailable(){return s()},get outsideMonth(){return o()},get today(){return ee()},get inRange(){return te()},get rangeStart(){return f()},get rangeEnd(){return p()},get highlighted(){return m()},get highlightedRangeStart(){return g()},get highlightedRangeEnd(){return ne()},get weekend(){return _()}};return d(pt,{value:y,get children(){return d(O,h(t,{defaultTag:`td`,get render(){return e.render},state:b,get class(){return e.class},get style(){return e.style},get role(){return e.role??`gridcell`},get"aria-selected"(){return l()?`true`:void 0},get"aria-disabled"(){return c()||s()?`true`:void 0},get"data-selected"(){return l()||void 0},get"data-disabled"(){return c()||void 0},get"data-unavailable"(){return s()||void 0},get"data-outside-month"(){return o()||void 0},get"data-today"(){return ee()||void 0},get"data-in-range"(){return te()||void 0},get"data-range-start"(){return f()||void 0},get"data-range-end"(){return p()||void 0},get"data-highlighted"(){return m()||void 0},get"data-highlighted-range-start"(){return g()||void 0},get"data-highlighted-range-end"(){return ne()||void 0},get"data-weekend"(){return _()||void 0}}))}})}function ht(e,t){return e===`day`?k(t):e===`month`?`${String(t.year).padStart(4,`0`)}-${String(t.month).padStart(2,`0`)}`:String(t.year).padStart(4,`0`)}function Q(e){let t=v(e,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`onPointerEnter`,`onFocus`,`children`,`render`,`class`,`style`,`ref`),n=R(),r=mt(),[i,a]=_(null),o=()=>!!(e.disabled||r.disabled()),s=()=>o()||r.unavailable(),c=be({disabled:s,focusableWhenDisabled:()=>!n.disabled(),nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex??(!n.disabled()&&r.focused()?0:-1),type:()=>e.type});ee(()=>[i(),r.view(),r.date(),r.outsideMonth()],([e,t,r,i])=>{if(!e||t===`day`&&i)return;let a=ht(t,r);return n.registerCellElement(t,a,e),()=>{n.registerCellElement(t,a,null)}});let l=()=>{let e=r.view(),t=r.date();return e===`day`?String(t.day):e===`month`?He(t.year,t.month,n.locale(),`short`):Ue(t.year,n.locale())},u=()=>{let e=r.view(),t=r.date();return e===`day`?Ve(t,n.locale()):e===`month`?Be(t,n.locale()):Ue(t.year,n.locale())},te={get date(){return r.date()},get view(){return r.view()},get selected(){return r.selected()},get disabled(){return o()},get unavailable(){return r.unavailable()},get outsideMonth(){return r.outsideMonth()},get today(){return r.today()},get focused(){return r.focused()},get inRange(){return r.inRange()},get rangeStart(){return r.rangeStart()},get rangeEnd(){return r.rangeEnd()},get highlighted(){return r.highlighted()},get highlightedRangeStart(){return r.highlightedRangeStart()},get highlightedRangeEnd(){return r.highlightedRangeEnd()},get weekend(){return r.weekend()}},f=oe(a);return d(O,h(t,{defaultTag:`button`,get render(){return e.render},state:te,get class(){return e.class},get style(){return e.style},ref:[e.ref,f],get type(){return c.type()},get role(){return e.role??c.role()},get tabindex(){return c.tabIndex()},get disabled(){return c.disabled()},get"aria-label"(){return e[`aria-label`]??u()},get"aria-current"(){return r.today()?`date`:void 0},get"aria-disabled"(){return s()?`true`:void 0},get"data-selected"(){return r.selected()||void 0},get"data-disabled"(){return o()||void 0},get"data-unavailable"(){return r.unavailable()||void 0},get"data-outside-month"(){return r.outsideMonth()||void 0},get"data-today"(){return r.today()||void 0},get"data-focused"(){return r.focused()||void 0},get"data-in-range"(){return r.inRange()||void 0},get"data-range-start"(){return r.rangeStart()||void 0},get"data-range-end"(){return r.rangeEnd()||void 0},get"data-highlighted"(){return r.highlighted()||void 0},get"data-highlighted-range-start"(){return r.highlightedRangeStart()||void 0},get"data-highlighted-range-end"(){return r.highlightedRangeEnd()||void 0},get"data-weekend"(){return r.weekend()||void 0},get onClick(){return C(e.onClick,e=>{c.handleClick(e,e=>{let t=r.view(),i=r.date();t===`day`?n.selectDate(i,e,e.currentTarget instanceof Element?e.currentTarget:void 0):t===`month`?n.selectMonth(i.year,i.month,e,e.currentTarget instanceof Element?e.currentTarget:void 0):n.selectYear(i.year,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})})},get onKeyDown(){return C(e.onKeyDown,e=>{n.handleGridKeyDown(r.view(),r.date(),e),e.defaultPrevented||c.handleKeyDown(e)})},get onKeyUp(){return C(e.onKeyUp,e=>{c.handleKeyUp(e)})},get onPointerEnter(){return C(e.onPointerEnter,()=>{r.view()===`day`&&n.mode()===`range`&&!s()&&n.setHoveredDate(r.date())})},get onFocus(){return C(e.onFocus,()=>{r.view()===`day`&&n.mode()===`range`&&!s()&&n.setHoveredDate(r.date())})},get children(){return e.children??l()}}))}var gt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),_t=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),vt={year:2026,month:12,day:9},yt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,bt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function xt(){return d(B,{today:vt,defaultValue:vt,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:yt,get children(){return d(St,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:yt,get children(){return d(Ct,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:bt})}})})}})})}})]}})]})}function St(e){var t=p(gt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Ct(e){var t=p(_t);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var wt=b(`<div class="flex flex-col items-start gap-3"><div class="flex flex-wrap items-center gap-2"><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Jump to today</button><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Clear</button><span class="text-xs text-neutral-600 dark:text-neutral-400">Value: <!$><!/></span></div><!$><!/>`),Tt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Et=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Dt={year:2026,month:12,day:9},Ot=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,kt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function At(){let[e,t]=_(Dt),n;var r=p(wt),i=r.firstChild,o=i.firstChild,c=o.nextSibling,l=c.nextSibling,ee=l.firstChild.nextSibling,[te,h]=f(ee.nextSibling),g=i.nextSibling,[ne,v]=f(g.nextSibling);return o._$$click=()=>{t(Dt),n?.navigateToToday()},c._$$click=()=>n?.clear(),y(l,s((()=>{var t=a(()=>!!e());return()=>t()?k(e()):`null`})()),te,h),y(r,d(B,{today:Dt,locale:`en-US`,get value(){return e()},onValueChange:t,deselectable:!0,actionsRef:e=>{n=e},class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Ot,get children(){return d(jt,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Ot,get children(){return d(Mt,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:kt})}})})}})})}})]}})]}),ne,v),m(),r}function jt(e){var t=p(Tt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Mt(e){var t=p(Et);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}te([`click`]);var Nt=b(`<span>`),Pt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Ft=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),It={year:2026,month:12,day:9},Lt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Rt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function zt(){let[e,t]=_(!1),[n,r]=_(It);return d(T,{get open(){return e()},onOpenChange:t,get children(){return[d(ge,{class:`inline-flex h-8 items-center gap-2 border border-neutral-950 bg-white px-3 text-sm text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white`,get children(){var e=p(Nt);return y(e,s((()=>{var e=a(()=>!!n());return()=>e()?k(n()):`Pick a date`})())),e}}),d(D,{get children(){return d(E,{sideOffset:8,align:`start`,get children(){return d(_e,{class:`border border-neutral-950 bg-white p-4 text-neutral-950 outline-none dark:border-white dark:bg-neutral-950 dark:text-white`,get children(){return d(B,{today:It,locale:`en-US`,get value(){return n()},onValueChange:e=>{r(e),t(!1)},children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Lt,get children(){return d(Bt,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Lt,get children(){return d(Vt,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:Rt})}})})}})})}})]}})]})}})}})}})]}})}function Bt(e){var t=p(Pt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Vt(e){var t=p(Ft);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Ht=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Ut=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Wt={year:2026,month:12,day:9},Gt=new Set([12,13,24,25]),Kt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,qt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-35 data-[unavailable]:cursor-not-allowed data-[unavailable]:line-through data-[unavailable]:opacity-50 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Jt(){return d(B,{today:Wt,locale:`en-US`,minDate:{year:2026,month:12,day:1},maxDate:{year:2026,month:12,day:31},isDateDisabled:e=>e.day<5,isDateUnavailable:e=>e.month===12&&Gt.has(e.day),class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Kt,get children(){return d(Yt,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Kt,get children(){return d(Xt,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:qt})}})})}})})}})]}})]})}function Yt(e){var t=p(Ht);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Xt(e){var t=p(Ut);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Zt=b(`<div class="flex w-min flex-col gap-3"><div role=group aria-label=Locale class="flex gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"></div><!$><!/>`),Qt=b(`<button type=button class="inline-flex h-8 flex-1 items-center justify-center px-2.5 text-xs font-medium text-neutral-950 select-none transition-colors hover:not-data-[active]:bg-neutral-100 data-[active]:bg-neutral-950 data-[active]:text-white focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:focus-visible:outline-white">`),$t=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),en=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),tn={year:2026,month:12,day:9},nn=[{value:`en-US`,label:`English (en-US)`},{value:`zh-CN`,label:`简体中文 (zh-CN)`}],rn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,an=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function on(){let[e,t]=_(`zh-CN`);var n=p(Zt),r=n.firstChild,i=r.nextSibling,[a,o]=f(i.nextSibling);return y(r,d(u,{each:nn,children:n=>(()=>{var r=p(Qt);return r._$$click=()=>t(n.value),y(r,s(()=>n.label)),g(()=>({e:e()===n.value?`true`:`false`,t:e()===n.value?``:void 0}),({e,t},n)=>{e!==n?.e&&l(r,`aria-pressed`,e),t!==n?.t&&l(r,`data-active`,t)}),m(),r})()})),y(n,d(B,{today:tn,defaultValue:tn,get locale(){return e()},class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:rn,get children(){return d(sn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:rn,get children(){return d(cn,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:an})}})})}})})}})]}})]}),a,o),n}function sn(e){var t=p($t);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function cn(e){var t=p(en);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}te([`click`]);var ln=b(`<div class="flex flex-wrap gap-6">`),un=b(`<div><!$><!/><!$><!/>`),dn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),fn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),pn={year:2026,month:12,day:9},mn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,hn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:invisible data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200`;function gn(){let[e,t]=_({start:{year:2026,month:12,day:22},end:{year:2027,month:1,day:5}});return d(B,{mode:`range`,numberOfMonths:2,pagedNavigation:!0,fixedWeeks:!0,today:pn,locale:`en-US`,get value(){return e()},onValueChange:t,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-4 flex items-center justify-between gap-2`,get children(){return[d(U,{class:mn,get children(){return d(_n,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:mn,get children(){return d(vn,{})}})]}}),(()=>{var t=p(ln);return y(t,d(u,{get each(){return e.months()},children:(t,n)=>(()=>{var r=p(un),i=r.firstChild,[a,o]=f(i.nextSibling),s=a.nextSibling,[c,l]=f(s.nextSibling);return y(r,d(H,{get monthIndex(){return n()},class:`mb-2 text-center text-xs font-medium text-neutral-600 dark:text-neutral-400`}),a,o),y(r,d(G,{get monthIndex(){return n()},class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return t.weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0 text-center`,get children(){return d(Q,{class:hn})}})})}})})}})]}}),c,l),r})()})),t})()]})}function _n(e){var t=p(dn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function vn(e){var t=p(fn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var yn=b(`<div class="flex w-min flex-col gap-3"><!$><!/><div class="min-h-8 text-xs leading-4 text-neutral-600 dark:text-neutral-400">Selected (<!$><!/>/5): <!$><!/>`),bn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),xn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Sn={year:2026,month:12,day:9},Cn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,wn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Tn(){let[e,t]=_([{year:2026,month:12,day:5},{year:2026,month:12,day:9},{year:2026,month:12,day:18}]);var n=p(yn),r=n.firstChild,[i,a]=f(r.nextSibling),o=i.nextSibling,c=o.firstChild.nextSibling,[l,ee]=f(c.nextSibling),te=l.nextSibling.nextSibling,[m,h]=f(te.nextSibling);return y(n,d(B,{mode:`multiple`,today:Sn,locale:`en-US`,get value(){return e()},onValueChange:t,maxSelection:5,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Cn,get children(){return d(En,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Cn,get children(){return d(Dn,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:wn})}})})}})})}})]}})]}),i,a),y(o,s(()=>e().length),l,ee),y(o,s(()=>e().map(k).join(`, `)||`None`),m,h),n}function En(e){var t=p(bn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Dn(e){var t=p(xn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var On=b(`<div class="flex flex-col items-start gap-3"><!$><!/><div class="text-xs text-neutral-600 dark:text-neutral-400">Range: <!$><!/>`),kn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),An=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),jn={year:2026,month:12,day:9},Mn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Nn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200`;function Pn(){let[e,t]=_({start:{year:2026,month:12,day:10},end:{year:2026,month:12,day:16}});var n=p(On),r=n.firstChild,[i,o]=f(r.nextSibling),s=i.nextSibling,c=s.firstChild.nextSibling,[l,ee]=f(c.nextSibling);return y(n,d(B,{mode:`range`,today:jn,locale:`en-US`,get value(){return e()},onValueChange:t,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Mn,get children(){return d(Fn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Mn,get children(){return d(In,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0 text-center`,get children(){return d(Q,{class:Nn})}})})}})})}})]}})]}),i,o),y(s,(()=>{var t=a(()=>!!e());return()=>t()?`${k(e().start)} → ${e().end?k(e().end):`…`}`:`None`})(),l,ee),n}function Fn(e){var t=p(kn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function In(e){var t=p(An);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Ln=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Rn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),zn={year:2026,month:12,day:9},Bn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Vn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`,Hn=`inline-flex h-10 w-20 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Un(){return d(B,{today:zn,defaultValue:zn,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Bn,get children(){return d(Wn,{})}}),d(lt,{class:`px-2.5 py-1 text-sm font-bold text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 disabled:pointer-events-none disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:disabled:text-neutral-500 dark:focus-visible:outline-white`}),d(W,{class:Bn,get children(){return d(Gn,{})}})]}}),d(G,{view:`day`,class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:Vn})}})})}})})}})]}}),d(G,{view:`month`,class:`border-collapse`,get children(){return d(Y,{get children(){return d(u,{get each(){return e.monthRows()},children:e=>d(X,{get children(){return d(u,{each:e,children:e=>d(Z,{get date(){return e.date},class:`p-1 text-center`,get children(){return d(Q,{class:Hn,get children(){return e.shortLabel}})}})})}})})}})}}),d(G,{view:`year`,class:`border-collapse`,get children(){return d(Y,{get children(){return d(u,{get each(){return e.yearRows()},children:e=>d(X,{get children(){return d(u,{each:e,children:e=>d(Z,{get date(){return e.date},class:`p-1 text-center`,get children(){return d(Q,{class:Hn,get children(){return e.label}})}})})}})})}})}})]})}function Wn(e){var t=p(Ln);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Gn(e){var t=p(Rn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Kn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),qn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Jn={year:2026,month:12,day:9},Yn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Xn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Zn(){return d(B,{today:Jn,defaultValue:Jn,weekStartsOn:1,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Yn,get children(){return d(Qn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Yn,get children(){return d($n,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return[d(J,{class:`h-8 w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-medium text-neutral-400 dark:border-neutral-700 dark:text-neutral-500`,children:`Wk`}),d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})]}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return[d(ft,{get weekNumber(){return e.weekNumber},class:`w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-normal text-neutral-400 dark:border-neutral-700 dark:text-neutral-500`}),d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:Xn})}})})]}})})}})]}})]})}function Qn(e){var t=p(Kn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function $n(e){var t=p(qn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var $=re("# Calendar\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the calendar and coordinates selection, view switching,\nkeyboard navigation, localization, and form/field integration.\nRenders a `<div>` element.\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-mode | - | Indicates the active selection mode (`'single'`, `'multiple'`, or `'range'`). |\n| data-view | - | Indicates the active drill-down view (`'day'`, `'month'`, or `'year'`). |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-readonly | - | Present when the calendar is read-only. |\n| data-valid | - | Present when the surrounding field is valid. |\n| data-invalid | - | Present when the surrounding field is invalid. |\n| data-touched | - | Present when the surrounding field has been touched. |\n| data-dirty | - | Present when the calendar value has changed from its initial value. |\n| data-filled | - | Present when the calendar has a selected value. |\n| data-focused | - | Present when a focusable control inside the calendar has focus. |\n\n### Header\n\nContainer for the calendar navigation triggers and heading.\nRenders a `<header>` element.\n\n**Header Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarHeaderState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeaderState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeaderState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Header Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the calendar is disabled. |\n\n### Heading\n\nLive-region heading displaying the formatted active month, year, or year range.\nRenders a `<div>` element with `aria-live=\"polite\"`.\n\n**Heading Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| monthIndex | `number` | - | Optional 0-based visible month index when rendering per-month headings in a multi-month calendar. |\n| class | `ClassValue \\| ((state: CalendarHeadingState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeadingState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeadingState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Heading Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-view | - | Indicates the active calendar view (`'day'`, `'month'`, or `'year'`). |\n\n### ViewTrigger\n\nButton that switches the calendar to a higher-level view (`day` -> `month` -> `year`)\nor to an explicit `targetView`. Renders a `<button>` element.\n\n**ViewTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| targetView | `CalendarView` | - | Explicit target view to switch to. When omitted, steps up one level (`day -> month -> year`). |\n| class | `ClassValue \\| ((state: CalendarViewTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarViewTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarViewTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ViewTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the view trigger is disabled (for example when already at `maxView`). |\n| data-view | - | Indicates the active calendar view (`'day'`, `'month'`, or `'year'`). |\n\n### PrevTrigger\n\nButton that navigates the calendar backward by one month, page, year, or decade\ndepending on `step` and the active view. Renders a `<button>` element.\n\n**PrevTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| step | `CalendarNavigationStep` | `'auto'` | Navigation step unit (`'auto'`, `'month'`, `'year'`, or `'decade'`). |\n| class | `ClassValue \\| ((state: CalendarPrevTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarPrevTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarPrevTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**PrevTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when navigating backward is disabled. |\n\n### NextTrigger\n\nButton that navigates the calendar forward by one month, page, year, or decade\ndepending on `step` and the active view. Renders a `<button>` element.\n\n**NextTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| step | `CalendarNavigationStep` | `'auto'` | Navigation step unit (`'auto'`, `'month'`, `'year'`, or `'decade'`). |\n| class | `ClassValue \\| ((state: CalendarNextTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarNextTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarNextTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**NextTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when navigating forward is disabled. |\n\n### Grid\n\nAccessible calendar grid (`role=\"grid\"`) for day, month, or year selection.\nRenders a `<table>` element when its `view` matches `<Calendar.Root>`'s active view.\n\n**Grid Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| view | `CalendarView` | `'day'` | Calendar view this grid belongs to. Automatically hides when `<Calendar.Root>` is in a different view. |\n| monthIndex | `number` | `0` | 0-based index of the visible month for multi-month `'day'` view layouts. |\n| class | `ClassValue \\| ((state: CalendarGridState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Grid Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-view | - | Indicates which view this grid represents (`'day'`, `'month'`, or `'year'`). |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-readonly | - | Present when the calendar is read-only. |\n\n### GridHead\n\nGroups weekday column headers inside `<Calendar.Grid>`.\nRenders a `<thead>` element.\n\n**GridHead Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridHeadState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridHeadState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridHeadState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### GridHeadRow\n\nRow of weekday column headers inside `<Calendar.GridHead>`.\nRenders a `<tr>` element.\n\n**GridHeadRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridHeadRowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridHeadRowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridHeadRowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### HeadCell\n\nColumn header cell inside `<Calendar.GridHeadRow>` for a weekday or week-number column.\nRenders a `<th scope=\"col\">` element.\n\n**HeadCell Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| weekday | `CalendarWeekdayInfo` | - | Optional weekday metadata from `calendar.weekdays()`. When provided, sets `<th abbr>` to `weekday.long`, `data-weekend` when applicable, and defaults children to `weekday.short`. |\n| class | `ClassValue \\| ((state: CalendarHeadCellState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeadCellState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeadCellState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**HeadCell Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-weekend | - | Present when the weekday column represents a weekend day for the active locale. |\n\n### GridBody\n\nBody container for calendar rows inside `<Calendar.Grid>`.\nRenders a `<tbody>` element.\n\n**GridBody Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridBodyState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridBodyState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridBodyState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### GridRow\n\nA single row of calendar cells inside `<Calendar.GridBody>`.\nRenders a `<tr>` element.\n\n**GridRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridRowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridRowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridRowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### WeekNumber\n\nRow header displaying the week number for a `<Calendar.GridRow>`.\nRenders a `<th scope=\"row\">` element.\n\n**WeekNumber Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| weekNumber* | `number` | - | Week number to display (typically `week.weekNumber`). |\n| class | `ClassValue \\| ((state: CalendarWeekNumberState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarWeekNumberState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarWeekNumberState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**WeekNumber Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-week-number | - | Present on every week number row header cell. |\n\n### Cell\n\nGrid cell (`role=\"gridcell\"`) representing a single day, month, or year inside `<Calendar.GridRow>`.\nRenders a `<td>` element.\n\n**Cell Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| date* | `CalendarDate` | - | The `CalendarDate` represented by this cell. |\n| class | `ClassValue \\| ((state: CalendarCellState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarCellState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarCellState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Cell Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-selected | - | Present when the cell is selected. |\n| data-disabled | - | Present when the cell is disabled. |\n| data-unavailable | - | Present when the date is marked unavailable via `isDateUnavailable`. |\n| data-outside-month | - | Present when the day belongs to an adjacent month outside the current grid's month. |\n| data-today | - | Present when the cell represents today (in day view) or the current month/year. |\n| data-in-range | - | Present when the cell falls within an active selected range. |\n| data-range-start | - | Present when the cell is the start of the selected range. |\n| data-range-end | - | Present when the cell is the end of the selected range. |\n| data-highlighted | - | Present when the cell falls within an in-progress hover/focus range preview. |\n| data-highlighted-range-start | - | Present when the cell is the start of the hover/focus range preview. |\n| data-highlighted-range-end | - | Present when the cell is the end of the hover/focus range preview. |\n| data-weekend | - | Present when the cell falls on a weekend day (day view). |\n\n### CellTrigger\n\nInteractive button inside `<Calendar.Cell>` that carries roving `tabindex`,\nkeyboard grid navigation, and date/month/year selection.\nRenders a `<button>` element.\n\n**CellTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| class | `ClassValue \\| ((state: CalendarCellTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarCellTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarCellTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**CellTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-selected | - | Present when the cell is selected. |\n| data-disabled | - | Present when the cell is disabled. |\n| data-unavailable | - | Present when the date is marked unavailable via `isDateUnavailable`. |\n| data-outside-month | - | Present when the day belongs to an adjacent month outside the current grid's month. |\n| data-today | - | Present when the cell represents today (in day view) or the current month/year. |\n| data-focused | - | Present when the cell is the active roving-focus target. |\n| data-in-range | - | Present when the cell falls within an active selected range. |\n| data-range-start | - | Present when the cell is the start of the selected range. |\n| data-range-end | - | Present when the cell is the end of the selected range. |\n| data-highlighted | - | Present when the cell falls within an in-progress hover/focus range preview. |\n| data-highlighted-range-start | - | Present when the cell is the start of the hover/focus range preview. |\n| data-highlighted-range-end | - | Present when the cell is the end of the hover/focus range preview. |\n| data-weekend | - | Present when the cell falls on a weekend day (day view). |\n\n### useCalendar\n\nReturns the reactive `CalendarInstance` for the nearest `<Calendar.Root>` ancestor.\n\nMust be called inside `<Calendar.Root>`.\n",[`Root`,`Header`,`Heading`,`ViewTrigger`,`PrevTrigger`,`NextTrigger`,`Grid`,`GridHead`,`GridHeadRow`,`HeadCell`,`GridBody`,`GridRow`,`WeekNumber`,`Cell`,`CellTrigger`,`useCalendar`]);function er(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||nr(`Demo`,!0),o||nr(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(xt,{}),title:`Calendar.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar } from '@subf/ui/calendar'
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
            <Calendar.PrevTrigger class={NAV_BTN}>
              <ChevronLeftIcon />
            </Calendar.PrevTrigger>
            <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
            <Calendar.NextTrigger class={NAV_BTN}>
              <ChevronRightIcon />
            </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.ViewTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.ViewTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
          <Calendar.PrevTrigger>
            <ChevronLeftIcon />
          </Calendar.PrevTrigger>
          <Calendar.ViewTrigger>
            <Calendar.Heading />
          </Calendar.ViewTrigger>
          <Calendar.NextTrigger>
            <ChevronRightIcon />
          </Calendar.NextTrigger>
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
`,t(s,{preview:t(Pn,{}),title:`CalendarRange.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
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
              <Calendar.PrevTrigger class={NAV_BTN}>
                <ChevronLeftIcon />
              </Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
              <Calendar.NextTrigger class={NAV_BTN}>
                <ChevronRightIcon />
              </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar, formatCalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`mode="multiple"`}),` to toggle multiple dates, optionally constrained by `,t(a.code,{children:`minSelection`}),` and `,t(a.code,{children:`maxSelection`}),`.`]}),`
`,t(s,{preview:t(Tn,{}),title:`CalendarMultiple.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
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
              <Calendar.PrevTrigger class={NAV_BTN}>
                <ChevronLeftIcon />
              </Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
              <Calendar.NextTrigger class={NAV_BTN}>
                <ChevronRightIcon />
              </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar, formatCalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`multi-month-layout`,children:`Multi-month layout`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`numberOfMonths={2}`}),` with `,t(a.code,{children:`pagedNavigation`}),` and `,t(a.code,{children:`fixedWeeks`}),` for side-by-side month grids.`]}),`
`,t(s,{preview:t(gn,{}),title:`CalendarMultiMonth.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar } from '@subf/ui/calendar'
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
            <Calendar.PrevTrigger class={NAV_BTN}>
              <ChevronLeftIcon />
            </Calendar.PrevTrigger>
            <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
            <Calendar.NextTrigger class={NAV_BTN}>
              <ChevronRightIcon />
            </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`day-month-and-year-views`,children:`Day, month, and year views`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`Calendar.ViewTrigger`}),` together with `,t(a.code,{children:`Calendar.Grid`}),` (`,t(a.code,{children:`view="day"`}),`, `,t(a.code,{children:`view="month"`}),`, `,t(a.code,{children:`view="year"`}),`) to drill up and down between days, months, and years.`]}),`
`,t(s,{preview:t(Un,{}),title:`CalendarViews.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar } from '@subf/ui/calendar'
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
            <Calendar.PrevTrigger class={NAV_BTN}>
              <ChevronLeftIcon />
            </Calendar.PrevTrigger>
            <Calendar.ViewTrigger class="px-2.5 py-1 text-sm font-bold text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 disabled:pointer-events-none disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:disabled:text-neutral-500 dark:focus-visible:outline-white" />
            <Calendar.NextTrigger class={NAV_BTN}>
              <ChevronRightIcon />
            </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.ViewTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-2.5 py-1 text-sm font-bold text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 disabled:pointer-events-none disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:disabled:text-neutral-500 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`localization`,children:`Localization`}),`
`,n(a.p,{children:[`Pass a BCP 47 `,t(a.code,{children:`locale`}),` string (such as `,t(a.code,{children:`zh-CN`}),` or `,t(a.code,{children:`en-US`}),`) to localize month headings, weekday labels, accessible date names, and the default start of the week.`]}),`
`,t(s,{preview:t(on,{}),title:`CalendarLocale.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar } from '@subf/ui/calendar'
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
              <Calendar.PrevTrigger class={NAV_BTN}>
                <ChevronLeftIcon />
              </Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
              <Calendar.NextTrigger class={NAV_BTN}>
                <ChevronRightIcon />
              </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`week-numbers`,children:`Week numbers`}),`
`,n(a.p,{children:[`Render `,t(a.code,{children:`Calendar.WeekNumber`}),` at the start of each `,t(a.code,{children:`Calendar.GridRow`}),` to display ISO 8601 (when `,t(a.code,{children:`weekStartsOn={1}`}),`) or locale-aligned week numbers.`]}),`
`,t(s,{preview:t(Zn,{}),title:`CalendarWeekNumbers.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar } from '@subf/ui/calendar'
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
            <Calendar.PrevTrigger class={NAV_BTN}>
              <ChevronLeftIcon />
            </Calendar.PrevTrigger>
            <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
            <Calendar.NextTrigger class={NAV_BTN}>
              <ChevronRightIcon />
            </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`disabled-and-unavailable-dates`,children:`Disabled and unavailable dates`}),`
`,n(a.p,{children:[`Constrain selectable dates with `,t(a.code,{children:`minDate`}),`, `,t(a.code,{children:`maxDate`}),`, `,t(a.code,{children:`isDateDisabled`}),`, and `,t(a.code,{children:`isDateUnavailable`}),`.`]}),`
`,t(s,{preview:t(Jt,{}),title:`CalendarDisabledDates.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar } from '@subf/ui/calendar'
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
            <Calendar.PrevTrigger class={NAV_BTN}>
              <ChevronLeftIcon />
            </Calendar.PrevTrigger>
            <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
            <Calendar.NextTrigger class={NAV_BTN}>
              <ChevronRightIcon />
            </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`controlled-value-and-imperative-actions`,children:`Controlled value and imperative actions`}),`
`,n(a.p,{children:[`Control selection with `,t(a.code,{children:`value`}),` / `,t(a.code,{children:`onValueChange`}),` and invoke imperative helpers via `,t(a.code,{children:`actionsRef`}),`.`]}),`
`,t(s,{preview:t(At,{}),title:`CalendarControlled.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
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
              <Calendar.PrevTrigger class={NAV_BTN}>
                <ChevronLeftIcon />
              </Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
              <Calendar.NextTrigger class={NAV_BTN}>
                <ChevronRightIcon />
              </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar, formatCalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`composing-a-date-picker-with-popover`,children:`Composing a date picker with Popover`}),`
`,n(a.p,{children:[`Combine `,t(a.code,{children:`Calendar`}),` with `,t(a.code,{children:`Popover`}),` to build a custom date picker dropdown.`]}),`
`,t(s,{preview:t(zt,{}),title:`CalendarDatePicker.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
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
                    <Calendar.PrevTrigger class={NAV_BTN}>
                      <ChevronLeftIcon />
                    </Calendar.PrevTrigger>
                    <Calendar.Heading class="text-sm font-bold text-neutral-950 dark:text-white" />
                    <Calendar.NextTrigger class={NAV_BTN}>
                      <ChevronRightIcon />
                    </Calendar.NextTrigger>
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
}

function ChevronLeftIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" stroke-linejoin="miter" d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar, formatCalendarDate } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.PrevTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.Heading</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NAV_BTN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Calendar.NextTrigger</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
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
`,t($.useCalendar,{})]})}function tr(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(er,e)})):er(e)}function nr(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var rr=e=>t(tr,Object.assign({frontmatter:ar,headings:or,routePath:`/components/calendar`,path:`components/calendar/index`},e)),ir={info:{title:`Calendar`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,section:`Components`},metadata:{title:`Calendar — @subf/ui`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,meta:[{property:`og:title`,content:`Calendar — @subf/ui`},{property:`og:description`,content:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`},{property:`og:url`,content:`https://ui.subf.dev/components/calendar`},{name:`twitter:title`,content:`Calendar — @subf/ui`},{name:`twitter:description`,content:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/calendar`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/calendar`},{rel:`alternate`,href:`/preview/feat-virtualized-primitives/components/calendar.md`}]}},ar={title:`Calendar`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,section:`Components`,package:`@subf/ui/calendar`},or=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Range selection`,slug:`range-selection`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Multi-month layout`,slug:`multi-month-layout`},{depth:3,text:`Day, month, and year views`,slug:`day-month-and-year-views`},{depth:3,text:`Localization`,slug:`localization`},{depth:3,text:`Week numbers`,slug:`week-numbers`},{depth:3,text:`Disabled and unavailable dates`,slug:`disabled-and-unavailable-dates`},{depth:3,text:`Controlled value and imperative actions`,slug:`controlled-value-and-imperative-actions`},{depth:3,text:`Composing a date picker with Popover`,slug:`composing-a-date-picker-with-popover`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Header`,slug:`header`},{depth:3,text:`Heading`,slug:`heading`},{depth:3,text:`ViewTrigger`,slug:`view-trigger`},{depth:3,text:`PrevTrigger`,slug:`prev-trigger`},{depth:3,text:`NextTrigger`,slug:`next-trigger`},{depth:3,text:`Grid`,slug:`grid`},{depth:3,text:`GridHead`,slug:`grid-head`},{depth:3,text:`GridHeadRow`,slug:`grid-head-row`},{depth:3,text:`HeadCell`,slug:`head-cell`},{depth:3,text:`GridBody`,slug:`grid-body`},{depth:3,text:`GridRow`,slug:`grid-row`},{depth:3,text:`WeekNumber`,slug:`week-number`},{depth:3,text:`Cell`,slug:`cell`},{depth:3,text:`CellTrigger`,slug:`cell-trigger`},{depth:3,text:`useCalendar`,slug:`use-calendar`}];export{rr as default,ar as frontmatter,or as headings,ir as route};