import{a as e,o as t,s as n,t as r}from"./mdx-components-0FzZJA90.js";import{$ as i,D as a,I as o,M as s,Mt as c,N as l,Q as ee,U as u,X as d,d as te,et as ne,g as f,h as p,j as m,lt as h,m as g,q as re,rt as _,ut as v,w as y,z as b}from"./base-C_4yHkp8.js";import{t as ie}from"./createTypes-ozkxzDB1.js";import{t as x}from"./create-context-provider-CgnPIOZx.js";import{t as ae}from"./controllable-value-6Juvdn5l.js";import{n as oe}from"./direction-context-CRHtBqKp.js";import{n as se}from"./element-ref-krelo5gr.js";import{t as S}from"./event-details-bAch4_7V.js";import{r as ce,t as C}from"./events-DHwlgHyH.js";import{a as le,d as ue,h as de,i as fe,l as pe,s as me,t as he,u as ge}from"./form-reset-CEkJDQB4.js";import{t as _e}from"./hidden-input-BN-Mp-GK.js";import{t as w}from"./reasons-9a1L_1WR.js";import{a as ve,i as ye,n as T,r as be,t as xe}from"./PopoverPopup-BvX3lmsA.js";import{n as Se,s as Ce,t as E}from"./render-DMWPDRdO.js";import{t as we}from"./button-behavior-DyeY-BSl.js";var Te=864e5;function D(e){return e%4==0&&e%100!=0||e%400==0}function Ee(e,t){switch(t){case 2:return D(e)?29:28;case 4:case 6:case 9:case 11:return 30;default:return 31}}function O(e){return`${String(e.year).padStart(4,`0`)}-${String(e.month).padStart(2,`0`)}-${String(e.day).padStart(2,`0`)}`}function De(e){return{year:e.getFullYear(),month:e.getMonth()+1,day:e.getDate()}}function Oe(e){let t=new Date;if(!e)return De(t);let n=new Intl.DateTimeFormat(`en-US`,{timeZone:e,year:`numeric`,month:`numeric`,day:`numeric`}).formatToParts(t),r=t.getFullYear(),i=t.getMonth()+1,a=t.getDate();for(let e of n)e.type===`year`?r=Number(e.value):e.type===`month`?i=Number(e.value):e.type===`day`&&(a=Number(e.value));return{year:r,month:i,day:a}}function k(e,t){return e.year===t.year?e.month===t.month?e.day===t.day?0:e.day<t.day?-1:1:e.month<t.month?-1:1:e.year<t.year?-1:1}function ke(e,t){return e.year===t.year?e.month===t.month?0:e.month<t.month?-1:1:e.year<t.year?-1:1}function A(e,t){return!e||!t?!1:e.year===t.year&&e.month===t.month&&e.day===t.day}function Ae(e,t){return!e||!t?!1:e.year===t.year&&e.month===t.month}function je(e,t){return!e||!t?!1:e.year===t.year}function j(e){let t=new Date(0);return t.setUTCFullYear(e.year,e.month-1,e.day),t.setUTCHours(0,0,0,0),t.getTime()}var M=[0,3,2,5,0,3,5,1,4,6,2,4];function N(e,t){let n=Math.trunc(t);if(n===0)return e;let r=e.day+n;if(r>=1&&r<=Ee(e.year,e.month))return{year:e.year,month:e.month,day:r};let i=new Date(j(e)+n*Te);return{year:i.getUTCFullYear(),month:i.getUTCMonth()+1,day:i.getUTCDate()}}function Me(e,t){let n=e.year*12+(e.month-1)+Math.trunc(t);return{year:Math.floor(n/12),month:(n%12+12)%12+1}}function Ne(e,t){if(t===0)return e;let n=Me(e,t);return{year:n.year,month:n.month,day:Math.min(e.day,Ee(n.year,n.month))}}function Pe(e,t){if(t===0)return e;let n=e.year+Math.trunc(t);return{year:n,month:e.month,day:Math.min(e.day,Ee(n,e.month))}}function Fe(e){let t=e.month<3?e.year-1:e.year,n=M[e.month-1];return((t+Math.floor(t/4)-Math.floor(t/100)+Math.floor(t/400)+n+e.day)%7%7+7)%7}function Ie(e,t){return N(e,-((Fe(e)-t+7)%7))}function Le(e,t){return N(Ie(e,t),6)}function Re(e,t,n){return t&&k(e,t)<0?t:n&&k(e,n)>0?n:e}function ze(e,t,n){return!(t&&k(e,t)<0||n&&k(e,n)>0)}function Be(e,t){return Math.round((j(t)-j(e))/Te)}function Ve(e,t=1){if(t===1){let t=Fe(e),n=N(e,4-(t===0?7:t)),r=Be({year:n.year,month:1,day:1},n);return Math.floor(r/7)+1}let n=Ie(e,t),r=Ie({year:e.year,month:1,day:1},t);return k(n,Ie({year:e.year+1,month:1,day:1},t))>=0?1:Math.floor(Be(r,n)/7)+1}var He=new Map,Ue=new Map,We=1024,Ge=new Date(0),P={month:`long`,year:`numeric`,timeZone:`UTC`},Ke={weekday:`long`,year:`numeric`,month:`long`,day:`numeric`,timeZone:`UTC`},qe={month:`long`,timeZone:`UTC`},Je={month:`short`,timeZone:`UTC`},F={year:`numeric`,timeZone:`UTC`},Ye={weekday:`short`,timeZone:`UTC`},I={weekday:`narrow`,timeZone:`UTC`},Xe={weekday:`long`,timeZone:`UTC`};function L(e,t,n){let r=`${e}|${t}`,i=He.get(r);return i||(i=new Intl.DateTimeFormat(e,n),He.set(r,i)),i}function R(e,t,n){return Ge.setUTCFullYear(e,t-1,n),Ge.setUTCHours(12,0,0,0),Ge}function Ze(e,t){return L(t,`my`,P).format(R(e.year,e.month,1))}function Qe(e,t){let n=`${t}|${e.year}-${e.month}-${e.day}`,r=Ue.get(n);if(r!==void 0)return r;let i=L(t,`dl`,Ke).format(R(e.year,e.month,e.day));return Ue.size>=We&&Ue.clear(),Ue.set(n,i),i}function $e(e,t,n,r=`long`){return L(n,r===`short`?`ms`:`ml`,r===`short`?Je:qe).format(R(e,t,1))}function et(e,t){return L(t,`y`,F).format(R(e,1,1))}var tt=new Map;function nt(e){if(tt.has(e))return tt.get(e)??null;let t=null;try{let n=new Intl.Locale(e);typeof n.getWeekInfo==`function`?t=n.getWeekInfo():n.weekInfo&&(t=n.weekInfo)}catch{}return tt.set(e,t),t}function rt(e){let t=nt(e);return t?.firstDay===void 0?0:t.firstDay%7}function it(e){let t=nt(e);return t?.weekend&&t.weekend.length>0?new Set(t.weekend.map(e=>e%7)):new Set([0,6])}function at(e,t){let n=L(e,`ws`,Ye),r=L(e,`wn`,I),i=L(e,`wl`,Xe),a=it(e),o=[];for(let e=0;e<7;e+=1){let s=(t+e)%7,c=R(2024,1,7+s);o.push({weekday:s,short:n.format(c),narrow:r.format(c),long:i.format(c),isWeekend:a.has(s)})}return o}function ot(e,t,n,r){let i={year:e,month:t,day:1},a={year:e,month:t,day:Ee(e,t)},o=Ie(i,n),s=[],c=o;for(;;){let e=[];for(let t=0;t<7;t+=1)e.push(N(c,t));let t=e[0];if(s.push({weekNumber:Ve(t,n),days:e}),c=N(c,7),r){if(s.length>=6)break}else if(k(c,a)>0)break}return{year:e,month:t,weeks:s}}function st(e,t,n,r){let i=Math.max(1,Math.trunc(t)),a=[];for(let t=0;t<i;t+=1){let i=Me(e,t);a.push(ot(i.year,i.month,n,r))}return a}function ct(e,t,n){let r=Math.max(1,Math.trunc(n)),i=[],a=[];for(let n=1;n<=12;n+=1)a.push({year:e,month:n,date:{year:e,month:n,day:1},label:$e(e,n,t,`long`),shortLabel:$e(e,n,t,`short`)}),a.length===r&&(i.push(a),a=[]);return a.length>0&&i.push(a),i}function lt(e,t){let n=Math.max(1,Math.trunc(t));return Math.floor(e/n)*n}function ut(e,t,n,r){let i=Math.max(1,Math.trunc(t)),a=Math.max(1,Math.trunc(r)),o=lt(e,i),s=[],c=[];for(let e=0;e<i;e+=1){let t=o+e;c.push({year:t,date:{year:t,month:1,day:1},label:et(t,n)}),c.length===a&&(s.push(c),c=[])}return c.length>0&&s.push(c),s}function dt(e,t){return k(e,t)<=0?{start:e,end:t}:{start:t,end:e}}function ft(e,t){return e===t?!0:!e||!t?!1:A(e.start,t.start)&&(e.end===null&&t.end===null||A(e.end,t.end))}function pt(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!A(e[n],t[n]))return!1;return!0}function mt(e,t){return e===t?!0:Array.isArray(e)&&Array.isArray(t)?pt(e,t):e&&t&&typeof e==`object`&&typeof t==`object`&&`start`in e&&`start`in t?ft(e,t):e&&t&&typeof e==`object`&&typeof t==`object`&&`day`in e&&`day`in t?A(e,t):!1}var[ht,z]=x(`CalendarRoot`),gt=[`day`,`month`,`year`],_t=[];function vt(e){return gt.indexOf(e)}function yt(e,t,n){let r=vt(t),i=Math.max(r,vt(n)),a=vt(e);return gt[Math.min(i,Math.max(r,a))]??`day`}function bt(e,t){if(e===`single`){let e=t;return e?O(e):``}if(e===`multiple`)return t.map(O).join(`,`);let n=t;return n?n.end?`${O(n.start)}/${O(n.end)}`:O(n.start):``}function xt(e,t){return e===`single`?t!==null:e===`multiple`?Array.isArray(t)&&t.length>0:t!==null}function St(e,t,n){return e===`single`&&t&&typeof t==`object`&&`day`in t?t:e===`multiple`&&Array.isArray(t)&&t.length>0?t[0]:e===`range`&&t&&typeof t==`object`&&`start`in t?t.start:n}function Ct(e){return{year:e.year,month:e.month,day:e.day}}function wt(e,t){return e===`day`?O(t):e===`month`?`${String(t.year).padStart(4,`0`)}-${String(t.month).padStart(2,`0`)}`:String(t.year).padStart(4,`0`)}function B(e){let t=v(e,`children`,`mode`,`value`,`defaultValue`,`onValueChange`,`deselectable`,`minSelection`,`maxSelection`,`minSpan`,`maxSpan`,`allowNonContiguousRanges`,`view`,`defaultView`,`onViewChange`,`minView`,`maxView`,`visibleMonth`,`defaultVisibleMonth`,`onVisibleMonthChange`,`focusedDate`,`defaultFocusedDate`,`onFocusedDateChange`,`locale`,`today`,`weekStartsOn`,`numberOfMonths`,`pagedNavigation`,`fixedWeeks`,`outsideDaysSelectable`,`yearPageSize`,`monthGridColumns`,`yearGridColumns`,`minDate`,`maxDate`,`isDateDisabled`,`isDateUnavailable`,`disabled`,`readOnly`,`name`,`form`,`required`,`actionsRef`,`render`,`class`,`style`,`ref`,`onFocusIn`,`onFocusOut`),n=oe(),r=pe(),o=de(),s=Ce(),l=Ce(),[u,te]=_(null),[f,p]=_(null),[m,g]=_(null),[y,b]=_(!1),ie=new Map,x=()=>e.mode??`single`,C=()=>e.minView??`day`,ve=()=>e.maxView??`year`,ye=()=>e.locale??`en-US`,T=()=>!!(e.disabled||r.disabled()),be=()=>!!e.readOnly,xe=()=>!!e.fixedWeeks,Se=()=>e.outsideDaysSelectable??!0,we=()=>Math.max(1,Math.trunc(e.numberOfMonths??1)),Te=()=>!!e.pagedNavigation,D=()=>Math.max(1,Math.trunc(e.yearPageSize??12)),O=()=>Math.max(1,Math.trunc(e.monthGridColumns??3)),De=()=>Math.max(1,Math.trunc(e.yearGridColumns??3)),j=()=>e.minDate,M=()=>e.maxDate,Fe=()=>e.name??r.name(),Ve=Oe(),He=()=>e.today??Ve,Ue=()=>e.weekStartsOn??rt(ye()),We=i(()=>it(ye())),Ge=()=>e.defaultValue===void 0?x()===`multiple`?_t:null:e.defaultValue,[P,Ke]=ae({value:()=>e.value,defaultValue:Ge,onChange:(t,n)=>{e.onValueChange?.(t,n)},equals:mt}),[qe,Je]=ae({value:()=>e.view,defaultValue:()=>yt(e.defaultView??C(),C(),ve()),onChange:(t,n)=>{e.onViewChange?.(t,n)}}),F=i(()=>yt(qe(),C(),ve())),Ye=c(()=>Re(e.defaultFocusedDate??e.focusedDate??(e.defaultVisibleMonth?{year:e.defaultVisibleMonth.year,month:e.defaultVisibleMonth.month,day:1}:void 0)??(e.visibleMonth?{year:e.visibleMonth.year,month:e.visibleMonth.month,day:1}:void 0)??St(x(),P(),He()),j(),M())),[I,Xe]=ae({value:()=>e.visibleMonth,defaultValue:()=>e.defaultVisibleMonth??{year:Ye.year,month:Ye.month},onChange:(t,n)=>{e.onVisibleMonthChange?.(t,n)},equals:(e,t)=>e.year===t.year&&e.month===t.month}),[L,R]=ae({value:()=>e.focusedDate,defaultValue:()=>Ye,onChange:(t,n)=>{e.onFocusedDateChange?.(t,n)},equals:A}),Qe=ne(e=>{let t=st(I(),we(),Ue(),xe());for(let n=0;n<t.length;n+=1){let r=t[n],i=e[n];if(!i){e[n]=r;continue}i.year=r.year,i.month=r.month;let a=i.weeks,o=r.weeks;for(let e=0;e<o.length;e+=1){let t=o[e],n=a[e];if(!n){a[e]=t;continue}n.weekNumber=t.weekNumber;let r=n.days,i=t.days;for(let e=0;e<i.length;e+=1){let t=i[e],n=r[e];n?(n.year=t.year,n.month=t.month,n.day=t.day):r[e]=t}r.length!==i.length&&(r.length=i.length)}a.length!==o.length&&(a.length=o.length)}e.length!==t.length&&(e.length=t.length)},[]),$e=()=>Qe,tt=i(()=>at(ye(),Ue())),nt=i(()=>ct(I().year,ye(),O())),ot=i(()=>ut(I().year,D(),ye(),De())),ft=e=>{let t=$e(),n=t[e]??t[0];return n?Ze(n,ye()):``},pt=i(()=>{let e=F(),t=ye();if(e===`month`)return et(I().year,t);if(e===`year`){let e=lt(I().year,D()),n=e+D()-1;return`${et(e,t)} – ${et(n,t)}`}let n=$e();if(n.length<=1)return Ze(I(),t);let r=n[0],i=n.at(-1);return`${Ze(r,t)} – ${Ze(i,t)}`}),z=t=>!!e.isDateUnavailable?.(t),B=t=>T()||!ze(t,j(),M())?!0:!!e.isDateDisabled?.(t),V=(e,t)=>{if(T())return!0;let n=j(),r=M(),i={year:e,month:t,day:1},a={year:e,month:t,day:Ee(e,t)};return!!(n&&k(a,n)<0||r&&k(i,r)>0)},H=e=>{if(T())return!0;let t=j(),n=M();return!!(t&&e<t.year||n&&e>n.year)},Tt=e=>`${e.year}-${e.month}-${e.day}`,U,W=ne(e=>{let t=Tt(L());U!==void 0&&U!==t&&delete e[U],e[t]=!0,U=t},{}),Et=e=>W[Tt(e)]===!0,Dt,G=ne(e=>{let t=x()===`single`&&P()?Tt(P()):void 0;Dt!==void 0&&Dt!==t&&delete e[Dt],t!==void 0&&(e[t]=!0),Dt=t},{}),K=e=>{let t=x();if(t===`single`)return G[Tt(e)]===!0;let n=P();if(t===`multiple`)return n.some(t=>A(t,e));let r=n;return r?A(r.start,e)?!0:r.end!==null&&A(r.end,e):!1},q=e=>{if(x()!==`range`)return!1;let t=P();return!!(t&&A(t.start,e))},J=e=>{if(x()!==`range`)return!1;let t=P();return!!(t?.end&&A(t.end,e))},Y=e=>{if(x()!==`range`)return!1;let t=P();return t?.end?k(e,t.start)>=0&&k(e,t.end)<=0:!1},X=i(()=>{if(x()!==`range`)return null;let e=P(),t=m();return!e||e.end!==null||!t?null:dt(e.start,t)}),Ot=e=>{let t=X();return t?k(e,t.start)>=0&&k(e,t.end)<=0:!1},kt=e=>{let t=X();return!!(t&&A(t.start,e))},At=e=>{let t=X();return!!(t&&A(t.end,e))},Z=(e,t)=>{let n={year:e,month:t},r=P(),i=x();if(i===`single`)return Ae(r,n);if(i===`multiple`)return r.some(e=>Ae(e,n));let a=r;return a?Ae(a.start,n)||Ae(a.end,n):!1},jt=e=>{let t={year:e},n=P(),r=x();if(r===`single`)return je(n,t);if(r===`multiple`)return n.some(e=>je(e,t));let i=n;return i?je(i.start,t)||je(i.end,t):!1},Q=(e,t)=>{if(e===`month`)return t;if(e===`year`)return t*12;if(e===`decade`)return t*D()*12;let n=F();return n===`month`?t*12:n===`year`?t*D()*12:t*(Te()?we():1)},Mt=(e=`auto`)=>{if(T())return!1;let t=j();if(!t)return!0;let n=F();return e===`decade`||e===`auto`&&n===`year`?lt(I().year,D())>t.year:e===`year`||e===`auto`&&n===`month`?I().year>t.year:ke(I(),t)>0},Nt=(e=`auto`)=>{if(T())return!1;let t=M();if(!t)return!0;let n=F();return e===`decade`||e===`auto`&&n===`year`?lt(I().year,D())+D()-1<t.year:e===`year`||e===`auto`&&n===`month`?I().year<t.year:ke(Me(I(),we()-1),t)<0},Pt=i(()=>!T()&&vt(F())<vt(ve())),Ft=(e,t)=>{let n=`${e}:${wt(e,t)}`;queueMicrotask(()=>{let e=ie.get(n);e&&e.isConnected&&e.focus()})},It=(e,t)=>{let n=I(),r=Me(n,we()-1),i={year:e.year,month:e.month};(ke(i,n)<0||ke(i,r)>0)&&Xe(i,t)},Lt=(e,t)=>{let n=Ct(Re(e,j(),M())),r=t?.reason??(t?.event instanceof KeyboardEvent?w.keyboard:w.imperativeAction),i=S(r,t?.event,t?.trigger);R(n,i),i.isCanceled||(It(n,i),t?.moveDomFocus&&Ft(F(),n))},Rt=(e,t,n,r)=>{if(t===-1?!Mt(e):!Nt(e))return;let i=Q(e,t),a=Me(I(),i),o=n?w.triggerPress:w.imperativeAction,s=S(o,n,r);if(Xe(a,s),!s.isCanceled){let e=Re(Ne(L(),i),j(),M());R(e,s)}},zt=(e=`auto`,t,n)=>{Rt(e,-1,t,n)},Bt=(e=`auto`,t,n)=>{Rt(e,1,t,n)},Vt=(e,t,n,r=!1)=>{let i=yt(e,C(),ve());if(i===F())return;let a=t instanceof KeyboardEvent?w.keyboard:t?w.triggerPress:w.imperativeAction,o=S(a,t,n);Je(i,o),!o.isCanceled&&r&&Ft(i,L())},Ht=(e,t,n)=>{if(T())return;if(e){Vt(e,t,n,!0);return}let r=gt[Math.min(vt(ve()),vt(F())+1)];r&&r!==F()&&Vt(r,t,n,!0)},Ut=(e,t)=>{let n=e;for(;k(n,t)<=0;){if(B(n)||z(n))return!0;n=N(n,1)}return!1},Wt=(t,n,i)=>{if(T()||be())return;let a=Ct(t);if(B(a)||z(a))return;let o=n instanceof KeyboardEvent?w.keyboard:n?w.itemPress:w.imperativeAction,s=S(o,n,i),c=x(),l=P();if(c===`single`){let t=e,n=A(l,a)&&t.deselectable?null:a;Ke(n,s)}else if(c===`multiple`){let t=e,n=l;if(n.some(e=>A(e,a))){if(t.minSelection!==void 0&&n.length<=t.minSelection)return;let e=n.filter(e=>!A(e,a));Ke(e,s)}else{if(t.maxSelection!==void 0&&n.length>=t.maxSelection)return;let e=[...n,a].sort(k);Ke(e,s)}}else{let t=e,n=l;if(!n||n.end!==null)Ke({start:a,end:null},s);else{let e=dt(n.start,a),r=Be(e.start,e.end)+1,i=t.minSpan!==void 0&&r<t.minSpan||t.maxSpan!==void 0&&r>t.maxSpan,o=!t.allowNonContiguousRanges&&Ut(e.start,e.end);i||o?Ke({start:a,end:null},s):(Ke(e,s),s.isCanceled||g(null))}}s.isCanceled||(R(a,s),It(a,s),r.setTouched(!0))},Gt=(e,t,n,r)=>{if(T()||V(e,t))return;let i=Re({year:e,month:t,day:Math.min(L().day,Ee(e,t))},j(),M());if(C()===`month`){Wt({year:e,month:t,day:1},n,r);return}let a=n instanceof KeyboardEvent?w.keyboard:w.itemPress,o=S(a,n,r);Xe({year:e,month:t},o),R(i,o),Vt(`day`,n,r,!0)},Kt=(e,t,n)=>{if(T()||H(e))return;let r=L().month,i=Re({year:e,month:r,day:Math.min(L().day,Ee(e,r))},j(),M());if(C()===`year`){Wt({year:e,month:1,day:1},t,n);return}let a=t instanceof KeyboardEvent?w.keyboard:w.itemPress,o=S(a,t,n);Xe({year:e,month:r},o),R(i,o);let s=yt(`month`,C(),ve());Vt(s,t,n,!0)},qt=(e,t,n)=>{let r=t?w.triggerPress:w.imperativeAction,i=S(r,t,n);if(Xe(e,i),!i.isCanceled){let t=Math.min(L().day,Ee(e.year,e.month)),n=Re({year:e.year,month:e.month,day:t},j(),M());R(n,i)}},Jt=(e,t)=>{let n=Re(He(),j(),M()),r=e?w.triggerPress:w.imperativeAction,i=S(r,e,t);Xe({year:n.year,month:n.month},i),R(n,i)},Yt=(e,t)=>{if(T()||be())return;let n=e?w.triggerPress:w.imperativeAction,r=S(n,e,t),i=x()===`multiple`?[]:null;Ke(i,r),r.isCanceled||g(null)},Xt=(e,t,r)=>{if(T())return;let i=n()===`rtl`,a=r.key;if(a===`Escape`){if(e===`day`&&x()===`range`){let e=P();if(e&&e.end===null){r.preventDefault();let e=S(w.escapeKey,r,r.currentTarget);Ke(null,e),e.isCanceled||g(null);return}}if(vt(e)>vt(C())){r.preventDefault();let t=gt[vt(e)-1];t&&Vt(t,r,r.currentTarget,!0)}return}let o=null;if(e===`day`)a===`ArrowLeft`?o=N(t,i?1:-1):a===`ArrowRight`?o=N(t,i?-1:1):a===`ArrowUp`?o=N(t,-7):a===`ArrowDown`?o=N(t,7):a===`Home`?o=Ie(t,Ue()):a===`End`?o=Le(t,Ue()):a===`PageUp`?o=r.shiftKey?Pe(t,-1):Ne(t,-1):a===`PageDown`&&(o=r.shiftKey?Pe(t,1):Ne(t,1));else if(e===`month`){let e=O();a===`ArrowLeft`?o=Ne(t,i?1:-1):a===`ArrowRight`?o=Ne(t,i?-1:1):a===`ArrowUp`?o=Ne(t,-e):a===`ArrowDown`?o=Ne(t,e):a===`Home`?o={year:t.year,month:1,day:1}:a===`End`?o={year:t.year,month:12,day:1}:a===`PageUp`?o=Pe(t,-1):a===`PageDown`&&(o=Pe(t,1))}else{let e=De(),n=D(),r=lt(t.year,n);a===`ArrowLeft`?o=Pe(t,i?1:-1):a===`ArrowRight`?o=Pe(t,i?-1:1):a===`ArrowUp`?o=Pe(t,-e):a===`ArrowDown`?o=Pe(t,e):a===`Home`?o={year:r,month:1,day:1}:a===`End`?o={year:r+n-1,month:1,day:1}:a===`PageUp`?o=Pe(t,-n):a===`PageDown`&&(o=Pe(t,n))}o&&(r.preventDefault(),Lt(o,{moveDomFocus:!0,event:r,trigger:r.currentTarget,reason:w.keyboard}))},Zt=(e,t,n)=>{let r=`${e}:${t}`;n?ie.set(r,n):ie.delete(r)},Qt=ue(T,u,b),$t=()=>{Qt(!0)},en=e=>{let t=u(),n=e.relatedTarget;t&&n&&t.contains(n)||(Qt(!1),g(null),r.setTouched(!0),r.validation.commit(P()))};ge({enabled:()=>r.hasProvider!==!1,id:l,name:Fe,value:P,getControlElement:()=>u()}),le({value:P,name:Fe,equals:mt,isDirty:(e,t)=>!mt(e,t),isFilled:e=>xt(x(),e)}),ee(()=>f(),e=>{r.validation.setInputElement(e)}),he(()=>f()??u(),e=>{let t=S(w.none,e);Ke(Ge(),t),g(null)},()=>e.form),fe(e,{focusDate:e=>Lt(e,{moveDomFocus:!0}),navigateToMonth:e=>qt(e),navigateToToday:()=>Jt(),setView:e=>Vt(e),clear:()=>Yt()});let tn={view:F,mode:x,visibleMonth:I,focusedDate:L,months:$e,weekdays:tt,monthRows:nt,yearRows:ot,headingText:pt,disabled:T,readOnly:be,navigatePrev:(e=`auto`)=>zt(e),navigateNext:(e=`auto`)=>Bt(e),navigateToMonth:e=>qt(e),navigateToToday:()=>Jt(),focusDate:e=>Lt(e,{moveDomFocus:!0}),setView:e=>Vt(e),clear:()=>Yt()},nn={mode:x,view:F,minView:C,maxView:ve,locale:ye,weekStartsOn:Ue,weekendDays:We,disabled:T,readOnly:be,outsideDaysSelectable:Se,numberOfMonths:we,yearPageSize:D,monthGridColumns:O,yearGridColumns:De,todayDate:He,minDate:j,maxDate:M,visibleMonth:I,focusedDate:L,hoveredDate:m,setHoveredDate:g,months:$e,weekdays:tt,monthRows:nt,yearRows:ot,headingId:s,headingText:pt,getMonthHeadingText:ft,isDateDisabled:B,isDateUnavailable:z,isMonthDisabled:V,isYearDisabled:H,isDateFocused:Et,isDateSelected:K,isDateInRange:Y,isRangeStart:q,isRangeEnd:J,isDateHighlighted:Ot,isHighlightStart:kt,isHighlightEnd:At,isMonthSelected:Z,isYearSelected:jt,canNavigatePrev:Mt,canNavigateNext:Nt,canStepUpView:Pt,navigatePrev:zt,navigateNext:Bt,stepUpView:Ht,selectDate:Wt,selectMonth:Gt,selectYear:Kt,focusDate:Lt,registerCellElement:Zt,handleGridKeyDown:Xt,onGridFocusIn:$t,onGridFocusOut:en,instance:tn},{ariaInvalid:rn,ariaDescribedBy:an}=me({validation:r.validation,disabled:T,stateInvalid:()=>r.state.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:o.getAriaDescribedBy}),on={get mode(){return x()},get view(){return F()},get disabled(){return T()},get readOnly(){return be()},get valid(){return r.state.valid},get touched(){return r.state.touched},get dirty(){return r.state.dirty},get filled(){return xt(x(),P())},get focused(){return r.hasProvider===!1?y():r.state.focused}},sn=se(te),cn=t=>{ce(t,e.onFocusIn,$t)},ln=t=>{ce(t,e.onFocusOut,en)},un=se(p);return d(ht,{value:nn,get children(){return d(E,h(t,{defaultTag:`div`,get render(){return e.render},state:on,get class(){return e.class},get style(){return e.style},ref:[e.ref,sn],get role(){return e.role??`application`},get"aria-roledescription"(){return e[`aria-roledescription`]??`calendar`},get"aria-labelledby"(){return e[`aria-labelledby`]??o.labelId()??s()},get"aria-describedby"(){return an()},get"aria-invalid"(){return rn()},get"data-mode"(){return x()},get"data-view"(){return F()},get"data-disabled"(){return T()||void 0},get"data-readonly"(){return be()||void 0},get"data-valid"(){return on.valid===!0||void 0},get"data-invalid"(){return on.valid===!1||void 0},get"data-touched"(){return on.touched||void 0},get"data-dirty"(){return on.dirty||void 0},get"data-filled"(){return on.filled||void 0},get"data-focused"(){return on.focused||void 0},onFocusIn:cn,onFocusOut:ln,get children(){return[a(()=>a(()=>typeof e.children==`function`)()?e.children(tn):e.children),d(re,{get when(){return Fe()!==void 0},get children(){return d(_e,{ref:un,get name(){return Fe()},get form(){return e.form},get required(){return e.required},get disabled(){return T()},get value(){return bt(x(),P())},tabindex:-1,"aria-hidden":`true`,readonly:!0})}})]}}))}})}function V(e){let t=v(e,`render`,`class`,`style`),n=z();return d(E,h(t,{defaultTag:`header`,get render(){return e.render},state:{get disabled(){return n.disabled()}},get class(){return e.class},get style(){return e.style},get"data-disabled"(){return n.disabled()||void 0}}))}function H(e){let t=v(e,`monthIndex`,`children`,`render`,`class`,`style`),n=z(),r=()=>e.monthIndex===void 0?n.headingText():n.getMonthHeadingText(e.monthIndex);return d(E,h(t,{defaultTag:`div`,get render(){return e.render},state:{get disabled(){return n.disabled()},get view(){return n.view()}},get class(){return e.class},get style(){return e.style},get id(){return e.id??(e.monthIndex===void 0?n.headingId():void 0)},get"aria-live"(){return e[`aria-live`]??`polite`},get"data-view"(){return n.view()},get"data-disabled"(){return n.disabled()||void 0},get children(){return e.children??r()}}))}function Tt(e){let t=v(e,`targetView`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`children`,`render`,`class`,`style`),n=z(),r=()=>e.disabled||n.disabled()?!0:e.targetView===void 0?!n.canStepUpView():n.view()===e.targetView,i=we({disabled:r,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(E,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return r()},get view(){return n.view()}},get class(){return e.class},get style(){return e.style},get type(){return i.type()},get role(){return e.role??i.role()},get tabindex(){return i.tabIndex()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-live"(){return e[`aria-live`]??`polite`},get"data-view"(){return n.view()},get"data-disabled"(){return i.dataDisabled()},get onClick(){return C(e.onClick,t=>{i.handleClick(t)&&n.stepUpView(e.targetView,t,t.currentTarget instanceof Element?t.currentTarget:void 0)})},get onKeyDown(){return C(e.onKeyDown,e=>{i.handleKeyDown(e)})},get onKeyUp(){return C(e.onKeyUp,e=>{i.handleKeyUp(e)})},get children(){return e.children??n.headingText()}}))}function U(e){let t=v(e,`step`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`render`,`class`,`style`),n=z(),r=()=>e.step??`auto`,i=()=>!(!e.disabled&&n.canNavigatePrev(r())),a=we({disabled:i,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(E,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return i()}},get class(){return e.class},get style(){return e.style},get type(){return a.type()},get role(){return e.role??a.role()},get tabindex(){return a.tabIndex()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??`Previous`},get"data-disabled"(){return a.dataDisabled()},get onClick(){return C(e.onClick,e=>{a.handleClick(e)&&n.navigatePrev(r(),e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},get onKeyDown(){return C(e.onKeyDown,e=>{a.handleKeyDown(e)})},get onKeyUp(){return C(e.onKeyUp,e=>{a.handleKeyUp(e)})}}))}function W(e){let t=v(e,`step`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`render`,`class`,`style`),n=z(),r=()=>e.step??`auto`,i=()=>!(!e.disabled&&n.canNavigateNext(r())),a=we({disabled:i,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(E,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return i()}},get class(){return e.class},get style(){return e.style},get type(){return a.type()},get role(){return e.role??a.role()},get tabindex(){return a.tabIndex()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??`Next`},get"data-disabled"(){return a.dataDisabled()},get onClick(){return C(e.onClick,e=>{a.handleClick(e)&&n.navigateNext(r(),e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},get onKeyDown(){return C(e.onKeyDown,e=>{a.handleKeyDown(e)})},get onKeyUp(){return C(e.onKeyUp,e=>{a.handleKeyUp(e)})}}))}var[Et,Dt]=x(`CalendarGrid`);function G(e){let t=v(e,`view`,`monthIndex`,`onPointerLeave`,`render`,`class`,`style`),n=z(),r=()=>e.view??`day`,i=()=>Math.max(0,Math.trunc(e.monthIndex??0)),o=()=>Me(n.visibleMonth(),i()),s=()=>r()===`day`&&n.mode()!==`single`?`true`:void 0,c={view:r,monthIndex:i,month:o},l={get view(){return r()},get disabled(){return n.disabled()},get readOnly(){return n.readOnly()}};return a(()=>a(()=>n.view()===r())()?d(Et,{value:c,get children(){return d(E,h(t,{defaultTag:`table`,get render(){return e.render},state:l,get class(){return e.class},get style(){return e.style},get role(){return e.role??`grid`},get"aria-labelledby"(){return e[`aria-labelledby`]??n.headingId()},get"aria-multiselectable"(){return e[`aria-multiselectable`]??s()},get"aria-disabled"(){return n.disabled()?`true`:void 0},get"aria-readonly"(){return n.readOnly()?`true`:void 0},get"data-view"(){return r()},get"data-disabled"(){return n.disabled()||void 0},get"data-readonly"(){return n.readOnly()||void 0},get onPointerLeave(){return C(e.onPointerLeave,()=>{r()===`day`&&n.mode()===`range`&&n.setHoveredDate(null)})}}))}}):void 0)}function K(e){let t=v(e,`render`,`class`,`style`);return d(E,h(t,{defaultTag:`thead`,get render(){return e.render},state:Se,get class(){return e.class},get style(){return e.style}}))}function q(e){let t=v(e,`render`,`class`,`style`);return d(E,h(t,{defaultTag:`tr`,get render(){return e.render},state:Se,get class(){return e.class},get style(){return e.style}}))}function J(e){let t=v(e,`weekday`,`children`,`render`,`class`,`style`),n=()=>!!e.weekday?.isWeekend;return d(E,h(t,{defaultTag:`th`,get render(){return e.render},state:{get weekend(){return n()}},get class(){return e.class},get style(){return e.style},get scope(){return e.scope??`col`},get abbr(){return e.abbr??e.weekday?.long},get"data-weekend"(){return n()||void 0},get children(){return e.children??e.weekday?.short}}))}function Y(e){let t=v(e,`render`,`class`,`style`);return d(E,h(t,{defaultTag:`tbody`,get render(){return e.render},state:Se,get class(){return e.class},get style(){return e.style}}))}function X(e){let t=v(e,`render`,`class`,`style`);return d(E,h(t,{defaultTag:`tr`,get render(){return e.render},state:Se,get class(){return e.class},get style(){return e.style}}))}function Ot(e){let t=v(e,`weekNumber`,`children`,`render`,`class`,`style`);return d(E,h(t,{defaultTag:`th`,get render(){return e.render},state:{get weekNumber(){return e.weekNumber}},get class(){return e.class},get style(){return e.style},get scope(){return e.scope??`row`},get"aria-label"(){return e[`aria-label`]??`Week ${e.weekNumber}`},"data-week-number":``,get children(){return e.children??e.weekNumber}}))}var[kt,At]=x(`CalendarCell`);function Z(e){let t=v(e,`date`,`render`,`class`,`style`),n=z(),r=Dt(),i=()=>e.date,a=()=>r.view(),o=()=>a()===`day`&&!Ae(i(),r.month()),s=()=>a()===`day`&&n.isDateUnavailable(i()),c=()=>{let e=a(),t=i();return e===`day`?n.isDateDisabled(t)||o()&&!n.outsideDaysSelectable():e===`month`?n.isMonthDisabled(t.year,t.month):n.isYearDisabled(t.year)},l=()=>{let e=a(),t=i();return e===`day`?n.isDateSelected(t):e===`month`?n.isMonthSelected(t.year,t.month):n.isYearSelected(t.year)},ee=()=>{let e=a(),t=i(),r=n.todayDate();return e===`day`?A(t,r):e===`month`?Ae(t,r):je(t,r)},u=()=>{let e=a(),t=i();if(e===`day`)return!o()&&n.isDateFocused(t);let r=n.focusedDate();return e===`month`?Ae(t,r):je(t,r)},te=()=>a()===`day`&&n.isDateInRange(i()),ne=()=>a()===`day`&&n.isRangeStart(i()),f=()=>a()===`day`&&n.isRangeEnd(i()),p=()=>a()===`day`&&n.isDateHighlighted(i()),m=()=>a()===`day`&&n.isHighlightStart(i()),g=()=>a()===`day`&&n.isHighlightEnd(i()),re=()=>a()===`day`&&n.weekendDays().has(Fe(i())),_={date:i,view:a,selected:l,disabled:c,unavailable:s,outsideMonth:o,today:ee,focused:u,inRange:te,rangeStart:ne,rangeEnd:f,highlighted:p,highlightedRangeStart:m,highlightedRangeEnd:g,weekend:re},y={get date(){return i()},get view(){return a()},get selected(){return l()},get disabled(){return c()},get unavailable(){return s()},get outsideMonth(){return o()},get today(){return ee()},get inRange(){return te()},get rangeStart(){return ne()},get rangeEnd(){return f()},get highlighted(){return p()},get highlightedRangeStart(){return m()},get highlightedRangeEnd(){return g()},get weekend(){return re()}};return d(kt,{value:_,get children(){return d(E,h(t,{defaultTag:`td`,get render(){return e.render},state:y,get class(){return e.class},get style(){return e.style},get role(){return e.role??`gridcell`},get"aria-selected"(){return l()?`true`:void 0},get"aria-disabled"(){return c()||s()?`true`:void 0},get"data-selected"(){return l()||void 0},get"data-disabled"(){return c()||void 0},get"data-unavailable"(){return s()||void 0},get"data-outside-month"(){return o()||void 0},get"data-today"(){return ee()||void 0},get"data-in-range"(){return te()||void 0},get"data-range-start"(){return ne()||void 0},get"data-range-end"(){return f()||void 0},get"data-highlighted"(){return p()||void 0},get"data-highlighted-range-start"(){return m()||void 0},get"data-highlighted-range-end"(){return g()||void 0},get"data-weekend"(){return re()||void 0}}))}})}function jt(e,t){return e===`day`?O(t):e===`month`?`${String(t.year).padStart(4,`0`)}-${String(t.month).padStart(2,`0`)}`:String(t.year).padStart(4,`0`)}function Q(e){let t=v(e,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`onPointerEnter`,`onFocus`,`children`,`render`,`class`,`style`,`ref`),n=z(),r=At(),[i,a]=_(null),o=()=>!!(e.disabled||r.disabled()),s=()=>o()||r.unavailable(),c=we({disabled:s,focusableWhenDisabled:()=>!n.disabled(),nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex??(!n.disabled()&&r.focused()?0:-1),type:()=>e.type});ee(()=>{let e=i(),t=r.view(),n=r.outsideMonth();return!e||t===`day`&&n?null:[e,t,jt(t,r.date())]},e=>{if(!e)return;let[t,r,i]=e;return n.registerCellElement(r,i,t),()=>{n.registerCellElement(r,i,null)}});let l=()=>{let e=r.view(),t=r.date();return e===`day`?String(t.day):e===`month`?$e(t.year,t.month,n.locale(),`short`):et(t.year,n.locale())},u=()=>{let e=r.view(),t=r.date();return e===`day`?Qe(t,n.locale()):e===`month`?Ze(t,n.locale()):et(t.year,n.locale())},te={get date(){return r.date()},get view(){return r.view()},get selected(){return r.selected()},get disabled(){return o()},get unavailable(){return r.unavailable()},get outsideMonth(){return r.outsideMonth()},get today(){return r.today()},get focused(){return r.focused()},get inRange(){return r.inRange()},get rangeStart(){return r.rangeStart()},get rangeEnd(){return r.rangeEnd()},get highlighted(){return r.highlighted()},get highlightedRangeStart(){return r.highlightedRangeStart()},get highlightedRangeEnd(){return r.highlightedRangeEnd()},get weekend(){return r.weekend()}},ne=se(a),f=t=>{let n=e.ref;if(Array.isArray(n))for(let e of n)typeof e==`function`&&e(t);else typeof n==`function`&&n(t);ne(t)},p=t=>{ce(t,e.onClick,e=>{c.handleClick(e,e=>{let t=r.view(),i=r.date();t===`day`?n.selectDate(i,e,e.currentTarget instanceof Element?e.currentTarget:void 0):t===`month`?n.selectMonth(i.year,i.month,e,e.currentTarget instanceof Element?e.currentTarget:void 0):n.selectYear(i.year,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})})},m=t=>{ce(t,e.onKeyDown,e=>{n.handleGridKeyDown(r.view(),r.date(),e),e.defaultPrevented||c.handleKeyDown(e)})},g=t=>{ce(t,e.onKeyUp,e=>{c.handleKeyUp(e)})},re=()=>{if(r.view()===`day`&&n.mode()===`range`&&!s()){let e=r.date();n.setHoveredDate({year:e.year,month:e.month,day:e.day})}};return d(E,h(t,{defaultTag:`button`,get render(){return e.render},state:te,get class(){return e.class},get style(){return e.style},ref:f,get type(){return c.type()},get role(){return e.role??c.role()},get tabindex(){return c.tabIndex()},get disabled(){return c.disabled()},get"aria-label"(){return e[`aria-label`]??u()},get"aria-current"(){return r.today()?`date`:void 0},get"aria-disabled"(){return s()?`true`:void 0},get"data-selected"(){return r.selected()||void 0},get"data-disabled"(){return o()||void 0},get"data-unavailable"(){return r.unavailable()||void 0},get"data-outside-month"(){return r.outsideMonth()||void 0},get"data-today"(){return r.today()||void 0},get"data-focused"(){return r.focused()||void 0},get"data-in-range"(){return r.inRange()||void 0},get"data-range-start"(){return r.rangeStart()||void 0},get"data-range-end"(){return r.rangeEnd()||void 0},get"data-highlighted"(){return r.highlighted()||void 0},get"data-highlighted-range-start"(){return r.highlightedRangeStart()||void 0},get"data-highlighted-range-end"(){return r.highlightedRangeEnd()||void 0},get"data-weekend"(){return r.weekend()||void 0},onClick:p,onKeyDown:m,onKeyUp:g,onPointerEnter:t=>{ce(t,e.onPointerEnter,re)},onFocus:t=>{ce(t,e.onFocus,re)},get children(){return e.children??l()}}))}var Mt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Nt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Pt={year:2026,month:12,day:9},Ft=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,It=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Lt(){return d(B,{today:Pt,defaultValue:Pt,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Ft,get children(){return d(Rt,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Ft,get children(){return d(zt,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:It})}})})}})})}})]}})]})}function Rt(e){var t=p(Mt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function zt(e){var t=p(Nt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Bt=b(`<div class="flex flex-col items-start gap-3"><div class="flex flex-wrap items-center gap-2"><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Jump to today</button><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Clear</button><span class="text-xs text-neutral-600 dark:text-neutral-400">Value: <!$><!/></span></div><!$><!/>`),Vt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Ht=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Ut={year:2026,month:12,day:9},Wt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Gt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Kt(){let[e,t]=_(Ut),n;var r=p(Bt),i=r.firstChild,o=i.firstChild,c=o.nextSibling,l=c.nextSibling,ee=l.firstChild.nextSibling,[te,ne]=f(ee.nextSibling),h=i.nextSibling,[g,re]=f(h.nextSibling);return o._$$click=()=>{t(Ut),n?.navigateToToday()},c._$$click=()=>n?.clear(),y(l,s((()=>{var t=a(()=>!!e());return()=>t()?O(e()):`null`})()),te,ne),y(r,d(B,{today:Ut,locale:`en-US`,get value(){return e()},onValueChange:t,deselectable:!0,actionsRef:e=>{n=e},class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Wt,get children(){return d(qt,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Wt,get children(){return d(Jt,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:Gt})}})})}})})}})]}})]}),g,re),m(),r}function qt(e){var t=p(Vt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Jt(e){var t=p(Ht);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}te([`click`]);var Yt=b(`<span>`),Xt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Zt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Qt={year:2026,month:12,day:9},$t=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,en=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function tn(){let[e,t]=_(!1),[n,r]=_(Qt);return d(ve,{get open(){return e()},onOpenChange:t,get children(){return[d(ye,{class:`inline-flex h-8 items-center gap-2 border border-neutral-950 bg-white px-3 text-sm text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white`,get children(){var e=p(Yt);return y(e,s((()=>{var e=a(()=>!!n());return()=>e()?O(n()):`Pick a date`})())),e}}),d(be,{get children(){return d(T,{sideOffset:8,align:`start`,get children(){return d(xe,{class:`border border-neutral-950 bg-white p-4 text-neutral-950 outline-none dark:border-white dark:bg-neutral-950 dark:text-white`,get children(){return d(B,{today:Qt,locale:`en-US`,get value(){return n()},onValueChange:e=>{r(e),t(!1)},children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:$t,get children(){return d(nn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:$t,get children(){return d(rn,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:en})}})})}})})}})]}})]})}})}})}})]}})}function nn(e){var t=p(Xt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function rn(e){var t=p(Zt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var an=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),on=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),sn={year:2026,month:12,day:9},cn=new Set([12,13,24,25]),ln=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,un=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-35 data-[unavailable]:cursor-not-allowed data-[unavailable]:line-through data-[unavailable]:opacity-50 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function dn(){return d(B,{today:sn,locale:`en-US`,minDate:{year:2026,month:12,day:1},maxDate:{year:2026,month:12,day:31},isDateDisabled:e=>e.day<5,isDateUnavailable:e=>e.month===12&&cn.has(e.day),class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:ln,get children(){return d(fn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:ln,get children(){return d(pn,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:un})}})})}})})}})]}})]})}function fn(e){var t=p(an);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function pn(e){var t=p(on);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var mn=b(`<div class="flex w-min flex-col gap-3"><div role=group aria-label=Locale class="flex gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"></div><!$><!/>`),hn=b(`<button type=button class="inline-flex h-8 flex-1 items-center justify-center px-2.5 text-xs font-medium text-neutral-950 select-none transition-colors hover:not-data-[active]:bg-neutral-100 data-[active]:bg-neutral-950 data-[active]:text-white focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:focus-visible:outline-white">`),gn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),_n=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),vn={year:2026,month:12,day:9},yn=[{value:`en-US`,label:`English (en-US)`},{value:`zh-CN`,label:`简体中文 (zh-CN)`}],bn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,xn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Sn(){let[e,t]=_(`zh-CN`);var n=p(mn),r=n.firstChild,i=r.nextSibling,[a,o]=f(i.nextSibling);return y(r,d(u,{each:yn,children:n=>(()=>{var r=p(hn);return r._$$click=()=>t(n.value),y(r,s(()=>n.label)),g(()=>({e:e()===n.value?`true`:`false`,t:e()===n.value?``:void 0}),({e,t},n)=>{e!==n?.e&&l(r,`aria-pressed`,e),t!==n?.t&&l(r,`data-active`,t)}),m(),r})()})),y(n,d(B,{today:vn,defaultValue:vn,get locale(){return e()},class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:bn,get children(){return d(Cn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:bn,get children(){return d(wn,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:xn})}})})}})})}})]}})]}),a,o),n}function Cn(e){var t=p(gn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function wn(e){var t=p(_n);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}te([`click`]);var Tn=b(`<div class="flex flex-wrap gap-6">`),En=b(`<div><!$><!/><!$><!/>`),Dn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),On=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),kn={year:2026,month:12,day:9},An=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,jn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:invisible data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200`;function Mn(){let[e,t]=_({start:{year:2026,month:12,day:22},end:{year:2027,month:1,day:5}});return d(B,{mode:`range`,numberOfMonths:2,pagedNavigation:!0,fixedWeeks:!0,today:kn,locale:`en-US`,get value(){return e()},onValueChange:t,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-4 flex items-center justify-between gap-2`,get children(){return[d(U,{class:An,get children(){return d(Nn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:An,get children(){return d(Pn,{})}})]}}),(()=>{var t=p(Tn);return y(t,d(u,{get each(){return e.months()},children:(t,n)=>(()=>{var r=p(En),i=r.firstChild,[a,o]=f(i.nextSibling),s=a.nextSibling,[c,l]=f(s.nextSibling);return y(r,d(H,{get monthIndex(){return n()},class:`mb-2 text-center text-xs font-medium text-neutral-600 dark:text-neutral-400`}),a,o),y(r,d(G,{get monthIndex(){return n()},class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return t.weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0 text-center`,get children(){return d(Q,{class:jn})}})})}})})}})]}}),c,l),r})()})),t})()]})}function Nn(e){var t=p(Dn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Pn(e){var t=p(On);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Fn=b(`<div class="flex w-min flex-col gap-3"><!$><!/><div class="min-h-8 text-xs leading-4 text-neutral-600 dark:text-neutral-400">Selected (<!$><!/>/5): <!$><!/>`),In=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Ln=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Rn={year:2026,month:12,day:9},zn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Bn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Vn(){let[e,t]=_([{year:2026,month:12,day:5},{year:2026,month:12,day:9},{year:2026,month:12,day:18}]);var n=p(Fn),r=n.firstChild,[i,a]=f(r.nextSibling),o=i.nextSibling,c=o.firstChild.nextSibling,[l,ee]=f(c.nextSibling),te=l.nextSibling.nextSibling,[ne,m]=f(te.nextSibling);return y(n,d(B,{mode:`multiple`,today:Rn,locale:`en-US`,get value(){return e()},onValueChange:t,maxSelection:5,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:zn,get children(){return d(Hn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:zn,get children(){return d(Un,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:Bn})}})})}})})}})]}})]}),i,a),y(o,s(()=>e().length),l,ee),y(o,s(()=>e().map(O).join(`, `)||`None`),ne,m),n}function Hn(e){var t=p(In);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Un(e){var t=p(Ln);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Wn=b(`<div class="flex flex-col items-start gap-3"><!$><!/><div class="text-xs text-neutral-600 dark:text-neutral-400">Range: <!$><!/>`),Gn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Kn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),qn={year:2026,month:12,day:9},Jn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Yn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200`;function Xn(){let[e,t]=_({start:{year:2026,month:12,day:10},end:{year:2026,month:12,day:16}});var n=p(Wn),r=n.firstChild,[i,o]=f(r.nextSibling),s=i.nextSibling,c=s.firstChild.nextSibling,[l,ee]=f(c.nextSibling);return y(n,d(B,{mode:`range`,today:qn,locale:`en-US`,get value(){return e()},onValueChange:t,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:Jn,get children(){return d(Zn,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:Jn,get children(){return d(Qn,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0 text-center`,get children(){return d(Q,{class:Yn})}})})}})})}})]}})]}),i,o),y(s,(()=>{var t=a(()=>!!e());return()=>t()?`${O(e().start)} → ${e().end?O(e().end):`…`}`:`None`})(),l,ee),n}function Zn(e){var t=p(Gn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Qn(e){var t=p(Kn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var $n=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),er=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),tr={year:2026,month:12,day:9},nr=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,rr=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`,ir=`inline-flex h-10 w-20 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function ar(){return d(B,{today:tr,defaultValue:tr,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:nr,get children(){return d(or,{})}}),d(Tt,{class:`px-2.5 py-1 text-sm font-bold text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 disabled:pointer-events-none disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:disabled:text-neutral-500 dark:focus-visible:outline-white`}),d(W,{class:nr,get children(){return d(sr,{})}})]}}),d(G,{view:`day`,class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:rr})}})})}})})}})]}}),d(G,{view:`month`,class:`border-collapse`,get children(){return d(Y,{get children(){return d(u,{get each(){return e.monthRows()},children:e=>d(X,{get children(){return d(u,{each:e,children:e=>d(Z,{get date(){return e.date},class:`p-1 text-center`,get children(){return d(Q,{class:ir,get children(){return e.shortLabel}})}})})}})})}})}}),d(G,{view:`year`,class:`border-collapse`,get children(){return d(Y,{get children(){return d(u,{get each(){return e.yearRows()},children:e=>d(X,{get children(){return d(u,{each:e,children:e=>d(Z,{get date(){return e.date},class:`p-1 text-center`,get children(){return d(Q,{class:ir,get children(){return e.label}})}})})}})})}})}})]})}function or(e){var t=p($n);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function sr(e){var t=p(er);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var cr=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),lr=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),ur={year:2026,month:12,day:9},dr=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,fr=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function pr(){return d(B,{today:ur,defaultValue:ur,weekStartsOn:1,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(V,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(U,{class:dr,get children(){return d(mr,{})}}),d(H,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(W,{class:dr,get children(){return d(hr,{})}})]}}),d(G,{class:`border-collapse`,get children(){return[d(K,{get children(){return d(q,{get children(){return[d(J,{class:`h-8 w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-medium text-neutral-400 dark:border-neutral-700 dark:text-neutral-500`,children:`Wk`}),d(u,{get each(){return e.weekdays()},children:e=>d(J,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})]}})}}),d(Y,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(X,{get children(){return[d(Ot,{get weekNumber(){return e.weekNumber},class:`w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-normal text-neutral-400 dark:border-neutral-700 dark:text-neutral-500`}),d(u,{get each(){return e.days},children:e=>d(Z,{date:e,class:`p-0.5 text-center`,get children(){return d(Q,{class:fr})}})})]}})})}})]}})]})}function mr(e){var t=p(cr);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function hr(e){var t=p(lr);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var $=ie("# Calendar\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the calendar and coordinates selection, view switching,\nkeyboard navigation, localization, and form/field integration.\nRenders a `<div>` element.\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-mode | - | Indicates the active selection mode (`'single'`, `'multiple'`, or `'range'`). |\n| data-view | - | Indicates the active drill-down view (`'day'`, `'month'`, or `'year'`). |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-readonly | - | Present when the calendar is read-only. |\n| data-valid | - | Present when the surrounding field is valid. |\n| data-invalid | - | Present when the surrounding field is invalid. |\n| data-touched | - | Present when the surrounding field has been touched. |\n| data-dirty | - | Present when the calendar value has changed from its initial value. |\n| data-filled | - | Present when the calendar has a selected value. |\n| data-focused | - | Present when a focusable control inside the calendar has focus. |\n\n### Header\n\nContainer for the calendar navigation triggers and heading.\nRenders a `<header>` element.\n\n**Header Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarHeaderState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeaderState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeaderState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Header Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the calendar is disabled. |\n\n### Heading\n\nLive-region heading displaying the formatted active month, year, or year range.\nRenders a `<div>` element with `aria-live=\"polite\"`.\n\n**Heading Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| monthIndex | `number` | - | Optional 0-based visible month index when rendering per-month headings in a multi-month calendar. |\n| class | `ClassValue \\| ((state: CalendarHeadingState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeadingState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeadingState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Heading Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-view | - | Indicates the active calendar view (`'day'`, `'month'`, or `'year'`). |\n\n### ViewTrigger\n\nButton that switches the calendar to a higher-level view (`day` -> `month` -> `year`)\nor to an explicit `targetView`. Renders a `<button>` element.\n\n**ViewTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| targetView | `CalendarView` | - | Explicit target view to switch to. When omitted, steps up one level (`day -> month -> year`). |\n| class | `ClassValue \\| ((state: CalendarViewTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarViewTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarViewTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ViewTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the view trigger is disabled (for example when already at `maxView`). |\n| data-view | - | Indicates the active calendar view (`'day'`, `'month'`, or `'year'`). |\n\n### PrevTrigger\n\nButton that navigates the calendar backward by one month, page, year, or decade\ndepending on `step` and the active view. Renders a `<button>` element.\n\n**PrevTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| step | `CalendarNavigationStep` | `'auto'` | Navigation step unit (`'auto'`, `'month'`, `'year'`, or `'decade'`). |\n| class | `ClassValue \\| ((state: CalendarPrevTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarPrevTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarPrevTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**PrevTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when navigating backward is disabled. |\n\n### NextTrigger\n\nButton that navigates the calendar forward by one month, page, year, or decade\ndepending on `step` and the active view. Renders a `<button>` element.\n\n**NextTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| step | `CalendarNavigationStep` | `'auto'` | Navigation step unit (`'auto'`, `'month'`, `'year'`, or `'decade'`). |\n| class | `ClassValue \\| ((state: CalendarNextTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarNextTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarNextTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**NextTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when navigating forward is disabled. |\n\n### Grid\n\nAccessible calendar grid (`role=\"grid\"`) for day, month, or year selection.\nRenders a `<table>` element when its `view` matches `<Calendar.Root>`'s active view.\n\n**Grid Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| view | `CalendarView` | `'day'` | Calendar view this grid belongs to. Automatically hides when `<Calendar.Root>` is in a different view. |\n| monthIndex | `number` | `0` | 0-based index of the visible month for multi-month `'day'` view layouts. |\n| class | `ClassValue \\| ((state: CalendarGridState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Grid Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-view | - | Indicates which view this grid represents (`'day'`, `'month'`, or `'year'`). |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-readonly | - | Present when the calendar is read-only. |\n\n### GridHead\n\nGroups weekday column headers inside `<Calendar.Grid>`.\nRenders a `<thead>` element.\n\n**GridHead Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridHeadState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridHeadState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridHeadState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### GridHeadRow\n\nRow of weekday column headers inside `<Calendar.GridHead>`.\nRenders a `<tr>` element.\n\n**GridHeadRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridHeadRowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridHeadRowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridHeadRowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### HeadCell\n\nColumn header cell inside `<Calendar.GridHeadRow>` for a weekday or week-number column.\nRenders a `<th scope=\"col\">` element.\n\n**HeadCell Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| weekday | `CalendarWeekdayInfo` | - | Optional weekday metadata from `calendar.weekdays()`. When provided, sets `<th abbr>` to `weekday.long`, `data-weekend` when applicable, and defaults children to `weekday.short`. |\n| class | `ClassValue \\| ((state: CalendarHeadCellState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeadCellState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeadCellState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**HeadCell Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-weekend | - | Present when the weekday column represents a weekend day for the active locale. |\n\n### GridBody\n\nBody container for calendar rows inside `<Calendar.Grid>`.\nRenders a `<tbody>` element.\n\n**GridBody Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridBodyState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridBodyState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridBodyState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### GridRow\n\nA single row of calendar cells inside `<Calendar.GridBody>`.\nRenders a `<tr>` element.\n\n**GridRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridRowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridRowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridRowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### WeekNumber\n\nRow header displaying the week number for a `<Calendar.GridRow>`.\nRenders a `<th scope=\"row\">` element.\n\n**WeekNumber Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| weekNumber* | `number` | - | Week number to display (typically `week.weekNumber`). |\n| class | `ClassValue \\| ((state: CalendarWeekNumberState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarWeekNumberState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarWeekNumberState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**WeekNumber Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-week-number | - | Present on every week number row header cell. |\n\n### Cell\n\nGrid cell (`role=\"gridcell\"`) representing a single day, month, or year inside `<Calendar.GridRow>`.\nRenders a `<td>` element.\n\n**Cell Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| date* | `CalendarDate` | - | The `CalendarDate` represented by this cell. |\n| class | `ClassValue \\| ((state: CalendarCellState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarCellState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarCellState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Cell Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-selected | - | Present when the cell is selected. |\n| data-disabled | - | Present when the cell is disabled. |\n| data-unavailable | - | Present when the date is marked unavailable via `isDateUnavailable`. |\n| data-outside-month | - | Present when the day belongs to an adjacent month outside the current grid's month. |\n| data-today | - | Present when the cell represents today (in day view) or the current month/year. |\n| data-in-range | - | Present when the cell falls within an active selected range. |\n| data-range-start | - | Present when the cell is the start of the selected range. |\n| data-range-end | - | Present when the cell is the end of the selected range. |\n| data-highlighted | - | Present when the cell falls within an in-progress hover/focus range preview. |\n| data-highlighted-range-start | - | Present when the cell is the start of the hover/focus range preview. |\n| data-highlighted-range-end | - | Present when the cell is the end of the hover/focus range preview. |\n| data-weekend | - | Present when the cell falls on a weekend day (day view). |\n\n### CellTrigger\n\nInteractive button inside `<Calendar.Cell>` that carries roving `tabindex`,\nkeyboard grid navigation, and date/month/year selection.\nRenders a `<button>` element.\n\n**CellTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| class | `ClassValue \\| ((state: CalendarCellTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarCellTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarCellTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**CellTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-selected | - | Present when the cell is selected. |\n| data-disabled | - | Present when the cell is disabled. |\n| data-unavailable | - | Present when the date is marked unavailable via `isDateUnavailable`. |\n| data-outside-month | - | Present when the day belongs to an adjacent month outside the current grid's month. |\n| data-today | - | Present when the cell represents today (in day view) or the current month/year. |\n| data-focused | - | Present when the cell is the active roving-focus target. |\n| data-in-range | - | Present when the cell falls within an active selected range. |\n| data-range-start | - | Present when the cell is the start of the selected range. |\n| data-range-end | - | Present when the cell is the end of the selected range. |\n| data-highlighted | - | Present when the cell falls within an in-progress hover/focus range preview. |\n| data-highlighted-range-start | - | Present when the cell is the start of the hover/focus range preview. |\n| data-highlighted-range-end | - | Present when the cell is the end of the hover/focus range preview. |\n| data-weekend | - | Present when the cell falls on a weekend day (day view). |\n\n### useCalendar\n\nReturns the reactive `CalendarInstance` for the nearest `<Calendar.Root>` ancestor.\n\nMust be called inside `<Calendar.Root>`.\n",[`Root`,`Header`,`Heading`,`ViewTrigger`,`PrevTrigger`,`NextTrigger`,`Grid`,`GridHead`,`GridHeadRow`,`HeadCell`,`GridBody`,`GridRow`,`WeekNumber`,`Cell`,`CellTrigger`,`useCalendar`]);function gr(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||vr(`Demo`,!0),o||vr(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(Lt,{}),title:`Calendar.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(Xn,{}),title:`CalendarRange.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(Vn,{}),title:`CalendarMultiple.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(Mn,{}),title:`CalendarMultiMonth.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(ar,{}),title:`CalendarViews.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(Sn,{}),title:`CalendarLocale.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(pr,{}),title:`CalendarWeekNumbers.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(dn,{}),title:`CalendarDisabledDates.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(Kt,{}),title:`CalendarControlled.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(tn,{}),title:`CalendarDatePicker.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t($.useCalendar,{})]})}function _r(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(gr,e)})):gr(e)}function vr(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var yr=e=>t(_r,Object.assign({frontmatter:xr,headings:Sr,routePath:`/components/calendar`,path:`components/calendar/index`},e)),br={info:{title:`Calendar`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,section:`Components`},metadata:{title:`Calendar — @subf/ui`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,meta:[{property:`og:title`,content:`Calendar — @subf/ui`},{property:`og:description`,content:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`},{property:`og:url`,content:`https://ui.subf.dev/components/calendar`},{name:`twitter:title`,content:`Calendar — @subf/ui`},{name:`twitter:description`,content:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/calendar`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/calendar`},{rel:`alternate`,href:`/preview/perf-runtime-hotpaths/components/calendar.md`}]}},xr={title:`Calendar`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,section:`Components`,package:`@subf/ui/calendar`},Sr=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Range selection`,slug:`range-selection`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Multi-month layout`,slug:`multi-month-layout`},{depth:3,text:`Day, month, and year views`,slug:`day-month-and-year-views`},{depth:3,text:`Localization`,slug:`localization`},{depth:3,text:`Week numbers`,slug:`week-numbers`},{depth:3,text:`Disabled and unavailable dates`,slug:`disabled-and-unavailable-dates`},{depth:3,text:`Controlled value and imperative actions`,slug:`controlled-value-and-imperative-actions`},{depth:3,text:`Composing a date picker with Popover`,slug:`composing-a-date-picker-with-popover`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Header`,slug:`header`},{depth:3,text:`Heading`,slug:`heading`},{depth:3,text:`ViewTrigger`,slug:`view-trigger`},{depth:3,text:`PrevTrigger`,slug:`prev-trigger`},{depth:3,text:`NextTrigger`,slug:`next-trigger`},{depth:3,text:`Grid`,slug:`grid`},{depth:3,text:`GridHead`,slug:`grid-head`},{depth:3,text:`GridHeadRow`,slug:`grid-head-row`},{depth:3,text:`HeadCell`,slug:`head-cell`},{depth:3,text:`GridBody`,slug:`grid-body`},{depth:3,text:`GridRow`,slug:`grid-row`},{depth:3,text:`WeekNumber`,slug:`week-number`},{depth:3,text:`Cell`,slug:`cell`},{depth:3,text:`CellTrigger`,slug:`cell-trigger`},{depth:3,text:`useCalendar`,slug:`use-calendar`}];export{yr as default,xr as frontmatter,Sr as headings,br as route};