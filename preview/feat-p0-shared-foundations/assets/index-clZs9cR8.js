import{c as e,o as t,s as n,t as r}from"./mdx-components-C1fkdcE4.js";import{$ as i,D as a,I as o,M as s,N as c,Nt as l,Q as ee,U as u,X as d,d as te,et as ne,g as f,h as p,j as m,lt as h,m as g,pt as re,q as ie,rt as _,ut as v,w as y,z as b}from"./base-CW2dMjKM.js";import{t as ae}from"./createTypes-QArXClKz.js";import{Ar as oe,Bt as se,Cn as ce,Dt as le,E as x,Fr as ue,Ht as de,Lr as fe,Lt as pe,Pr as me,Rt as he,Tr as S,Tt as ge,Ut as _e,Wt as ve,Yt as ye,f as C,fr as w,g as be,gr as T,hr as xe,l as Se,lt as Ce,pr as E,u as we,vr as Te,wr as D}from"./DocsLayout-BlMLpYPY.js";var O=864e5;function Ee(e){return e%4==0&&e%100!=0||e%400==0}function De(e,t){switch(t){case 2:return Ee(e)?29:28;case 4:case 6:case 9:case 11:return 30;default:return 31}}function k(e){return`${String(e.year).padStart(4,`0`)}-${String(e.month).padStart(2,`0`)}-${String(e.day).padStart(2,`0`)}`}function A(e){return{year:e.getFullYear(),month:e.getMonth()+1,day:e.getDate()}}function Oe(e){let t=new Date;if(!e)return A(t);let n=new Intl.DateTimeFormat(`en-US`,{timeZone:e,year:`numeric`,month:`numeric`,day:`numeric`}).formatToParts(t),r=t.getFullYear(),i=t.getMonth()+1,a=t.getDate();for(let e of n)e.type===`year`?r=Number(e.value):e.type===`month`?i=Number(e.value):e.type===`day`&&(a=Number(e.value));return{year:r,month:i,day:a}}function j(e,t){return e.year===t.year?e.month===t.month?e.day===t.day?0:e.day<t.day?-1:1:e.month<t.month?-1:1:e.year<t.year?-1:1}function ke(e,t){return e.year===t.year?e.month===t.month?0:e.month<t.month?-1:1:e.year<t.year?-1:1}function M(e,t){return!e||!t?!1:e.year===t.year&&e.month===t.month&&e.day===t.day}function Ae(e,t){return!e||!t?!1:e.year===t.year&&e.month===t.month}function je(e,t){return!e||!t?!1:e.year===t.year}function N(e){let t=new Date(0);return t.setUTCFullYear(e.year,e.month-1,e.day),t.setUTCHours(0,0,0,0),t.getTime()}var Me=[0,3,2,5,0,3,5,1,4,6,2,4];function Ne(e,t){let n=Math.trunc(t);if(n===0)return e;let r=e.day+n;if(r>=1&&r<=De(e.year,e.month))return{year:e.year,month:e.month,day:r};let i=new Date(N(e)+n*O);return{year:i.getUTCFullYear(),month:i.getUTCMonth()+1,day:i.getUTCDate()}}function Pe(e,t){let n=e.year*12+(e.month-1)+Math.trunc(t);return{year:Math.floor(n/12),month:(n%12+12)%12+1}}function Fe(e,t){if(t===0)return e;let n=Pe(e,t);return{year:n.year,month:n.month,day:Math.min(e.day,De(n.year,n.month))}}function Ie(e,t){if(t===0)return e;let n=e.year+Math.trunc(t);return{year:n,month:e.month,day:Math.min(e.day,De(n,e.month))}}function Le(e){let t=e.month<3?e.year-1:e.year,n=Me[e.month-1];return((t+Math.floor(t/4)-Math.floor(t/100)+Math.floor(t/400)+n+e.day)%7%7+7)%7}function Re(e,t){return Ne(e,-((Le(e)-t+7)%7))}function ze(e,t){return Ne(Re(e,t),6)}function Be(e,t,n){return t&&j(e,t)<0?t:n&&j(e,n)>0?n:e}function Ve(e,t,n){return!(t&&j(e,t)<0||n&&j(e,n)>0)}function He(e,t){return Math.round((N(t)-N(e))/O)}function Ue(e,t=1){if(t===1){let t=Le(e),n=Ne(e,4-(t===0?7:t)),r=He({year:n.year,month:1,day:1},n);return Math.floor(r/7)+1}let n=Re(e,t),r=Re({year:e.year,month:1,day:1},t);return j(n,Re({year:e.year+1,month:1,day:1},t))>=0?1:Math.floor(He(r,n)/7)+1}var We=new Map,Ge=new Map,Ke=1024,qe=new Date(0),P={month:`long`,year:`numeric`,timeZone:`UTC`},Je={weekday:`long`,year:`numeric`,month:`long`,day:`numeric`,timeZone:`UTC`},Ye={month:`long`,timeZone:`UTC`},Xe={month:`short`,timeZone:`UTC`},F={year:`numeric`,timeZone:`UTC`},Ze={weekday:`short`,timeZone:`UTC`},Qe={weekday:`narrow`,timeZone:`UTC`},I={weekday:`long`,timeZone:`UTC`};function $e(e,t){let n=Array.isArray(e)?e[0]:e;return n==null?t:typeof n==`string`?n:n.toString()}function L(e,t,n){let r=`${e}|${t}`,i=We.get(r);return i||(i=new Intl.DateTimeFormat(e,n),We.set(r,i)),i}function R(e,t,n){return qe.setUTCFullYear(e,t-1,n),qe.setUTCHours(12,0,0,0),qe}function et(e,t){return L(t,`my`,P).format(R(e.year,e.month,1))}function tt(e,t){let n=`${t}|${e.year}-${e.month}-${e.day}`,r=Ge.get(n);if(r!==void 0)return r;let i=L(t,`dl`,Je).format(R(e.year,e.month,e.day));return Ge.size>=Ke&&Ge.clear(),Ge.set(n,i),i}function nt(e,t,n,r=`long`){return L(n,r===`short`?`ms`:`ml`,r===`short`?Xe:Ye).format(R(e,t,1))}function rt(e,t){return L(t,`y`,F).format(R(e,1,1))}var it=new Map;function at(e){if(it.has(e))return it.get(e)??null;let t=null;try{let n=new Intl.Locale(e);typeof n.getWeekInfo==`function`?t=n.getWeekInfo():n.weekInfo&&(t=n.weekInfo)}catch{}return it.set(e,t),t}function ot(e){let t=at(e);return t?.firstDay===void 0?0:t.firstDay%7}function st(e){let t=at(e);return t?.weekend&&t.weekend.length>0?new Set(t.weekend.map(e=>e%7)):new Set([0,6])}function ct(e,t){let n=L(e,`ws`,Ze),r=L(e,`wn`,Qe),i=L(e,`wl`,I),a=st(e),o=[];for(let e=0;e<7;e+=1){let s=(t+e)%7,c=R(2024,1,7+s);o.push({weekday:s,short:n.format(c),narrow:r.format(c),long:i.format(c),isWeekend:a.has(s)})}return o}function lt(e,t,n,r){let i={year:e,month:t,day:1},a={year:e,month:t,day:De(e,t)},o=Re(i,n),s=[],c=o;for(;;){let e=[];for(let t=0;t<7;t+=1)e.push(Ne(c,t));let t=e[0];if(s.push({weekNumber:Ue(t,n),days:e}),c=Ne(c,7),r){if(s.length>=6)break}else if(j(c,a)>0)break}return{year:e,month:t,weeks:s}}function ut(e,t,n,r){let i=Math.max(1,Math.trunc(t)),a=[];for(let t=0;t<i;t+=1){let i=Pe(e,t);a.push(lt(i.year,i.month,n,r))}return a}function dt(e,t,n){let r=Math.max(1,Math.trunc(n)),i=[],a=[];for(let n=1;n<=12;n+=1)a.push({year:e,month:n,date:{year:e,month:n,day:1},label:nt(e,n,t,`long`),shortLabel:nt(e,n,t,`short`)}),a.length===r&&(i.push(a),a=[]);return a.length>0&&i.push(a),i}function ft(e,t){let n=Math.max(1,Math.trunc(t));return Math.floor(e/n)*n}function pt(e,t,n,r){let i=Math.max(1,Math.trunc(t)),a=Math.max(1,Math.trunc(r)),o=ft(e,i),s=[],c=[];for(let e=0;e<i;e+=1){let t=o+e;c.push({year:t,date:{year:t,month:1,day:1},label:rt(t,n)}),c.length===a&&(s.push(c),c=[])}return c.length>0&&s.push(c),s}function mt(e,t){return j(e,t)<=0?{start:e,end:t}:{start:t,end:e}}function ht(e,t){return e===t?!0:!e||!t?!1:M(e.start,t.start)&&(e.end===null&&t.end===null||M(e.end,t.end))}function gt(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!M(e[n],t[n]))return!1;return!0}function _t(e,t){return e===t?!0:Array.isArray(e)&&Array.isArray(t)?gt(e,t):e&&t&&typeof e==`object`&&typeof t==`object`&&`start`in e&&`start`in t?ht(e,t):e&&t&&typeof e==`object`&&typeof t==`object`&&`day`in e&&`day`in t?M(e,t):!1}var[vt,yt]=fe(`CalendarRoot`),bt=[`day`,`month`,`year`],xt=[],St={year:1970,month:1,day:1};function Ct(e){return bt.indexOf(e)}function wt(e,t,n){let r=Ct(t),i=Math.max(r,Ct(n)),a=Ct(e);return bt[Math.min(i,Math.max(r,a))]??`day`}function Tt(e,t){if(e===`single`){let e=t;return e?k(e):``}if(e===`multiple`)return t.map(k).join(`,`);let n=t;return n?n.end?`${k(n.start)}/${k(n.end)}`:k(n.start):``}function Et(e,t){return e===`single`?t!==null:e===`multiple`?Array.isArray(t)&&t.length>0:t!==null}function Dt(e,t,n){return e===`single`&&t&&typeof t==`object`&&`day`in t?t:e===`multiple`&&Array.isArray(t)&&t.length>0?t[0]:e===`range`&&t&&typeof t==`object`&&`start`in t?t.start:n}function Ot(e){return{year:e.year,month:e.month,day:e.day}}function kt(e,t){return e===`day`?k(t):e===`month`?`${String(t.year).padStart(4,`0`)}-${String(t.month).padStart(2,`0`)}`:String(t.year).padStart(4,`0`)}var At=e=>`${e.year}-${e.month}-${e.day}`;function z(e){let t=v(e,`children`,`mode`,`value`,`defaultValue`,`onValueChange`,`deselectable`,`minSelection`,`maxSelection`,`minSpan`,`maxSpan`,`allowNonContiguousRanges`,`view`,`defaultView`,`onViewChange`,`minView`,`maxView`,`visibleMonth`,`defaultVisibleMonth`,`onVisibleMonthChange`,`focusedDate`,`defaultFocusedDate`,`onFocusedDateChange`,`locale`,`today`,`weekStartsOn`,`numberOfMonths`,`pagedNavigation`,`fixedWeeks`,`outsideDaysSelectable`,`yearPageSize`,`monthGridColumns`,`yearGridColumns`,`minDate`,`maxDate`,`isDateDisabled`,`isDateUnavailable`,`disabled`,`readOnly`,`name`,`form`,`required`,`actionsRef`,`render`,`class`,`style`,`ref`,`onFocusIn`,`onFocusOut`),n=Ce(),r=de(),o=ye(),s=oe(),c=oe(),[u,te]=_(null),[f,p]=_(null),[m,g]=_(null),[y,b]=_(!1),ae=new Map,x=()=>e.mode??`single`,ue=()=>e.minView??`day`,fe=()=>e.maxView??`year`,S=()=>$e(e.locale,`en-US`),C=()=>!!(e.disabled||r.disabled()),be=()=>!!e.readOnly,Se=()=>!!e.fixedWeeks,E=()=>e.outsideDaysSelectable??!0,we=()=>Math.max(1,Math.trunc(e.numberOfMonths??1)),Te=()=>!!e.pagedNavigation,O=()=>Math.max(1,Math.trunc(e.yearPageSize??12)),Ee=()=>Math.max(1,Math.trunc(e.monthGridColumns??3)),k=()=>Math.max(1,Math.trunc(e.yearGridColumns??3)),A=()=>e.minDate,N=()=>e.maxDate,Me=()=>e.name??r.name(),[Le,Ue]=_(St),We=()=>e.today??Le(),Ge=()=>e.weekStartsOn??ot(S()),Ke=i(()=>st(S())),qe=()=>e.defaultValue===void 0?x()===`multiple`?xt:null:e.defaultValue,[P,Je]=ce({value:()=>e.value,defaultValue:qe,onChange:(t,n)=>{e.onValueChange?.(t,n)},equals:_t}),[Ye,Xe]=ce({value:()=>e.view,defaultValue:()=>wt(e.defaultView??ue(),ue(),fe()),onChange:(t,n)=>{e.onViewChange?.(t,n)}}),F=i(()=>wt(Ye(),ue(),fe())),Ze=l(()=>Be(e.defaultFocusedDate??e.focusedDate??(e.defaultVisibleMonth?{year:e.defaultVisibleMonth.year,month:e.defaultVisibleMonth.month,day:1}:void 0)??(e.visibleMonth?{year:e.visibleMonth.year,month:e.visibleMonth.month,day:1}:void 0)??Dt(x(),P(),We()),A(),N())),Qe=!1,[I,L]=ce({value:()=>e.visibleMonth,defaultValue:()=>e.defaultVisibleMonth??{year:Ze.year,month:Ze.month},onChange:(t,n)=>{Qe||e.onVisibleMonthChange?.(t,n)},equals:(e,t)=>e.year===t.year&&e.month===t.month}),[R,tt]=ce({value:()=>e.focusedDate,defaultValue:()=>Ze,onChange:(t,n)=>{Qe||e.onFocusedDateChange?.(t,n)},equals:M});re(()=>{if(e.today!==void 0)return;let t=Oe();if(Ue(t),e.defaultFocusedDate===void 0&&e.focusedDate===void 0&&e.defaultVisibleMonth===void 0&&e.visibleMonth===void 0&&Dt(l(x),l(P),St)===St){let n=Be(t,l(A),l(N));Qe=!0;try{e.visibleMonth===void 0&&e.defaultVisibleMonth===void 0&&L({year:n.year,month:n.month}),e.focusedDate===void 0&&e.defaultFocusedDate===void 0&&tt(n)}finally{Qe=!1}}});let nt=ne(e=>{let t=ut(I(),we(),Ge(),Se());for(let n=0;n<t.length;n+=1){let r=t[n],i=e[n];if(!i){e[n]=r;continue}i.year=r.year,i.month=r.month;let a=i.weeks,o=r.weeks;for(let e=0;e<o.length;e+=1){let t=o[e],n=a[e];if(!n){a[e]=t;continue}n.weekNumber=t.weekNumber;let r=n.days,i=t.days;for(let e=0;e<i.length;e+=1){let t=i[e],n=r[e];n?(n.year=t.year,n.month=t.month,n.day=t.day):r[e]=t}r.length!==i.length&&(r.length=i.length)}a.length!==o.length&&(a.length=o.length)}e.length!==t.length&&(e.length=t.length)},[]),it=()=>nt,at=i(()=>ct(S(),Ge())),lt=i(()=>dt(I().year,S(),Ee())),ht=i(()=>pt(I().year,O(),S(),k())),gt=e=>{let t=it(),n=t[e]??t[0];return n?et(n,S()):``},yt=i(()=>{let e=F(),t=S();if(e===`month`)return rt(I().year,t);if(e===`year`){let e=ft(I().year,O()),n=e+O()-1;return`${rt(e,t)} – ${rt(n,t)}`}let n=it();if(n.length<=1)return et(I(),t);let r=n[0],i=n.at(-1);return`${et(r,t)} – ${et(i,t)}`}),z=t=>!!e.isDateUnavailable?.(t),B=t=>C()||!Ve(t,A(),N())?!0:!!e.isDateDisabled?.(t),V=(e,t)=>{if(C())return!0;let n=A(),r=N(),i={year:e,month:t,day:1},a={year:e,month:t,day:De(e,t)};return!!(n&&j(a,n)<0||r&&j(i,r)>0)},jt=e=>{if(C())return!0;let t=A(),n=N();return!!(t&&e<t.year||n&&e>n.year)},H,U=ne(e=>{let t=At(R());H!==void 0&&H!==t&&delete e[H],e[t]=!0,H=t},{}),Mt=e=>U[At(e)]===!0,Nt,W=ne(e=>{let t=x()===`single`&&P()?At(P()):void 0;Nt!==void 0&&Nt!==t&&delete e[Nt],t!==void 0&&(e[t]=!0),Nt=t},{}),G=[],K=ne(e=>{let t=x()===`multiple`?P().map(e=>At(e)):[],n=new Set(t);for(let t of G)n.has(t)||delete e[t];for(let n of t)e[n]||(e[n]=!0);G=t},{}),q=e=>{let t=x();if(t===`single`)return W[At(e)]===!0;if(t===`multiple`)return K[At(e)]===!0;let n=P();return n?M(n.start,e)?!0:n.end!==null&&M(n.end,e):!1},J=e=>{if(x()!==`range`)return!1;let t=P();return!!(t&&M(t.start,e))},Y=e=>{if(x()!==`range`)return!1;let t=P();return!!(t?.end&&M(t.end,e))},Pt=e=>{if(x()!==`range`)return!1;let t=P();return t?.end?j(e,t.start)>=0&&j(e,t.end)<=0:!1},Ft=i(()=>{if(x()!==`range`)return null;let e=P(),t=m();return!e||e.end!==null||!t?null:mt(e.start,t)}),It=e=>{let t=Ft();return t?j(e,t.start)>=0&&j(e,t.end)<=0:!1},X=e=>{let t=Ft();return!!(t&&M(t.start,e))},Lt=e=>{let t=Ft();return!!(t&&M(t.end,e))},Z=(e,t)=>{let n={year:e,month:t},r=P(),i=x();if(i===`single`)return Ae(r,n);if(i===`multiple`)return r.some(e=>Ae(e,n));let a=r;return a?Ae(a.start,n)||Ae(a.end,n):!1},Rt=e=>{let t={year:e},n=P(),r=x();if(r===`single`)return je(n,t);if(r===`multiple`)return n.some(e=>je(e,t));let i=n;return i?je(i.start,t)||je(i.end,t):!1},zt=(e,t)=>{if(e===`month`)return t;if(e===`year`)return t*12;if(e===`decade`)return t*O()*12;let n=F();return n===`month`?t*12:n===`year`?t*O()*12:t*(Te()?we():1)},Bt=(e=`auto`)=>{if(C())return!1;let t=A();if(!t)return!0;let n=F();return e===`decade`||e===`auto`&&n===`year`?ft(I().year,O())>t.year:e===`year`||e===`auto`&&n===`month`?I().year>t.year:ke(I(),t)>0},Vt=(e=`auto`)=>{if(C())return!1;let t=N();if(!t)return!0;let n=F();return e===`decade`||e===`auto`&&n===`year`?ft(I().year,O())+O()-1<t.year:e===`year`||e===`auto`&&n===`month`?I().year<t.year:ke(Pe(I(),we()-1),t)<0},Ht=i(()=>!C()&&Ct(F())<Ct(fe())),Ut=(e,t)=>{let n=`${e}:${kt(e,t)}`;queueMicrotask(()=>{let e=ae.get(n);e&&e.isConnected&&e.focus()})},Wt=(e,t)=>{let n=I(),r=Pe(n,we()-1),i={year:e.year,month:e.month};(ke(i,n)<0||ke(i,r)>0)&&L(i,t)},Gt=(e,t)=>{let n=Ot(Be(e,A(),N())),r=t?.reason??(t?.event instanceof KeyboardEvent?w.keyboard:w.imperativeAction),i=T(r,t?.event,t?.trigger);tt(n,i),i.isCanceled||(Wt(n,i),t?.moveDomFocus&&Ut(F(),n))},Kt=(e,t,n,r)=>{if(t===-1?!Bt(e):!Vt(e))return;let i=zt(e,t),a=Pe(I(),i),o=n?w.triggerPress:w.imperativeAction,s=T(o,n,r);if(L(a,s),!s.isCanceled){let e=Be(Fe(R(),i),A(),N());tt(e,s)}},qt=(e=`auto`,t,n)=>{Kt(e,-1,t,n)},Jt=(e=`auto`,t,n)=>{Kt(e,1,t,n)},Q=(e,t,n,r=!1)=>{let i=wt(e,ue(),fe());if(i===F())return;let a=t instanceof KeyboardEvent?w.keyboard:t?w.triggerPress:w.imperativeAction,o=T(a,t,n);Xe(i,o),!o.isCanceled&&r&&Ut(i,R())},Yt=(e,t,n)=>{if(C())return;if(e){Q(e,t,n,!0);return}let r=bt[Math.min(Ct(fe()),Ct(F())+1)];r&&r!==F()&&Q(r,t,n,!0)},Xt=(e,t)=>{let n=e;for(;j(n,t)<=0;){if(B(n)||z(n))return!0;n=Ne(n,1)}return!1},Zt=(t,n,i)=>{if(C()||be())return;let a=Ot(t);if(B(a)||z(a))return;let o=n instanceof KeyboardEvent?w.keyboard:n?w.itemPress:w.imperativeAction,s=T(o,n,i),c=x(),l=P();if(c===`single`){let t=e,n=M(l,a)&&t.deselectable?null:a;Je(n,s)}else if(c===`multiple`){let t=e,n=l;if(n.some(e=>M(e,a))){if(t.minSelection!==void 0&&n.length<=t.minSelection)return;let e=n.filter(e=>!M(e,a));Je(e,s)}else{if(t.maxSelection!==void 0&&n.length>=t.maxSelection)return;let e=[...n,a].sort(j);Je(e,s)}}else{let t=e,n=l;if(!n||n.end!==null)Je({start:a,end:null},s);else{let e=mt(n.start,a),r=He(e.start,e.end)+1,i=t.minSpan!==void 0&&r<t.minSpan||t.maxSpan!==void 0&&r>t.maxSpan,o=!t.allowNonContiguousRanges&&Xt(e.start,e.end);i||o?Je({start:a,end:null},s):(Je(e,s),s.isCanceled||g(null))}}s.isCanceled||(tt(a,s),Wt(a,s),r.setTouched(!0))},Qt=(e,t,n,r)=>{if(C()||V(e,t))return;let i=Be({year:e,month:t,day:Math.min(R().day,De(e,t))},A(),N());if(ue()===`month`){Zt({year:e,month:t,day:1},n,r);return}let a=n instanceof KeyboardEvent?w.keyboard:w.itemPress,o=T(a,n,r);L({year:e,month:t},o),tt(i,o),Q(`day`,n,r,!0)},$t=(e,t,n)=>{if(C()||jt(e))return;let r=R().month,i=Be({year:e,month:r,day:Math.min(R().day,De(e,r))},A(),N());if(ue()===`year`){Zt({year:e,month:1,day:1},t,n);return}let a=t instanceof KeyboardEvent?w.keyboard:w.itemPress,o=T(a,t,n);L({year:e,month:r},o),tt(i,o);let s=wt(`month`,ue(),fe());Q(s,t,n,!0)},en=(e,t,n)=>{let r={year:e.year,month:e.month},i=t?w.triggerPress:w.imperativeAction,a=T(i,t,n);if(L(r,a),!a.isCanceled){let e=Math.min(R().day,De(r.year,r.month)),t=Be({year:r.year,month:r.month,day:e},A(),N());tt(t,a)}},tn=(e,t)=>{let n=Be(We(),A(),N()),r=e?w.triggerPress:w.imperativeAction,i=T(r,e,t);L({year:n.year,month:n.month},i),tt(n,i)},nn=(e,t)=>{if(C()||be())return;let n=e?w.triggerPress:w.imperativeAction,r=T(n,e,t),i=x()===`multiple`?[]:null;Je(i,r),r.isCanceled||g(null)},rn=(e,t,r)=>{if(C())return;let i=n()===`rtl`,a=r.key;if(a===`Escape`){if(e===`day`&&x()===`range`){let e=P();if(e&&e.end===null){r.preventDefault();let e=T(w.escapeKey,r,r.currentTarget);Je(null,e),e.isCanceled||g(null);return}}if(Ct(e)>Ct(ue())){r.preventDefault();let t=bt[Ct(e)-1];t&&Q(t,r,r.currentTarget,!0)}return}let o=null;if(e===`day`)a===`ArrowLeft`?o=Ne(t,i?1:-1):a===`ArrowRight`?o=Ne(t,i?-1:1):a===`ArrowUp`?o=Ne(t,-7):a===`ArrowDown`?o=Ne(t,7):a===`Home`?o=Re(t,Ge()):a===`End`?o=ze(t,Ge()):a===`PageUp`?o=r.shiftKey?Ie(t,-1):Fe(t,-1):a===`PageDown`&&(o=r.shiftKey?Ie(t,1):Fe(t,1));else if(e===`month`){let e=Ee();a===`ArrowLeft`?o=Fe(t,i?1:-1):a===`ArrowRight`?o=Fe(t,i?-1:1):a===`ArrowUp`?o=Fe(t,-e):a===`ArrowDown`?o=Fe(t,e):a===`Home`?o={year:t.year,month:1,day:1}:a===`End`?o={year:t.year,month:12,day:1}:a===`PageUp`?o=Ie(t,-1):a===`PageDown`&&(o=Ie(t,1))}else{let e=k(),n=O(),r=ft(t.year,n);a===`ArrowLeft`?o=Ie(t,i?1:-1):a===`ArrowRight`?o=Ie(t,i?-1:1):a===`ArrowUp`?o=Ie(t,-e):a===`ArrowDown`?o=Ie(t,e):a===`Home`?o={year:r,month:1,day:1}:a===`End`?o={year:r+n-1,month:1,day:1}:a===`PageUp`?o=Ie(t,-n):a===`PageDown`&&(o=Ie(t,n))}o&&(r.preventDefault(),Gt(o,{moveDomFocus:!0,event:r,trigger:r.currentTarget,reason:w.keyboard}))},an=(e,t,n)=>{let r=`${e}:${t}`;n?ae.set(r,n):ae.delete(r)},on=ve(C,u,b),sn=()=>{on(!0)},cn=e=>{let t=u(),n=e.relatedTarget;t&&n&&t.contains(n)||(on(!1),g(null),r.setTouched(!0),r.validation.commit(P()))};_e({enabled:()=>r.hasProvider!==!1,id:c,name:Me,value:P,getControlElement:()=>u()}),he({value:P,name:Me,equals:_t,isDirty:(e,t)=>!_t(e,t),isFilled:e=>Et(x(),e)}),ee(()=>f(),e=>{r.validation.setInputElement(e)}),le(()=>f()??u(),e=>{let t=T(w.none,e);Je(qe(),t),g(null)},()=>e.form),pe(e,{focusDate:e=>Gt(e,{moveDomFocus:!0}),navigateToMonth:e=>en(e),navigateToToday:()=>tn(),setView:e=>Q(e),clear:()=>nn()});let ln={view:F,mode:x,visibleMonth:I,focusedDate:R,months:it,weekdays:at,monthRows:lt,yearRows:ht,headingText:yt,disabled:C,readOnly:be,navigatePrev:(e=`auto`)=>qt(e),navigateNext:(e=`auto`)=>Jt(e),navigateToMonth:e=>en(e),navigateToToday:()=>tn(),focusDate:e=>Gt(e,{moveDomFocus:!0}),setView:e=>Q(e),clear:()=>nn()},un={mode:x,view:F,minView:ue,maxView:fe,locale:S,weekStartsOn:Ge,weekendDays:Ke,disabled:C,readOnly:be,outsideDaysSelectable:E,numberOfMonths:we,yearPageSize:O,monthGridColumns:Ee,yearGridColumns:k,todayDate:We,minDate:A,maxDate:N,visibleMonth:I,focusedDate:R,hoveredDate:m,setHoveredDate:g,months:it,weekdays:at,monthRows:lt,yearRows:ht,headingId:s,headingText:yt,getMonthHeadingText:gt,isDateDisabled:B,isDateUnavailable:z,isMonthDisabled:V,isYearDisabled:jt,isDateFocused:Mt,isDateSelected:q,isDateInRange:Pt,isRangeStart:J,isRangeEnd:Y,isDateHighlighted:It,isHighlightStart:X,isHighlightEnd:Lt,isMonthSelected:Z,isYearSelected:Rt,canNavigatePrev:Bt,canNavigateNext:Vt,canStepUpView:Ht,navigatePrev:qt,navigateNext:Jt,stepUpView:Yt,selectDate:Zt,selectMonth:Qt,selectYear:$t,focusDate:Gt,registerCellElement:an,handleGridKeyDown:rn,onGridFocusIn:sn,onGridFocusOut:cn,instance:ln},{ariaInvalid:dn,ariaDescribedBy:fn}=se({validation:r.validation,disabled:C,stateInvalid:()=>r.state.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:o.getAriaDescribedBy}),pn={get mode(){return x()},get view(){return F()},get disabled(){return C()},get readOnly(){return be()},get valid(){return r.state.valid},get touched(){return r.state.touched},get dirty(){return r.state.dirty},get filled(){return Et(x(),P())},get focused(){return r.hasProvider===!1?y():r.state.focused}},mn=me(te),hn=t=>{xe(t,e.onFocusIn,sn)},gn=t=>{xe(t,e.onFocusOut,cn)},_n=me(p);return d(vt,{value:un,get children(){return d(D,h(t,{defaultTag:`div`,get render(){return e.render},state:pn,get class(){return e.class},get style(){return e.style},ref:[e.ref,mn],get role(){return e.role??`application`},get"aria-roledescription"(){return e[`aria-roledescription`]??`calendar`},get"aria-labelledby"(){return e[`aria-labelledby`]??o.labelId()??s()},get"aria-describedby"(){return fn()},get"aria-invalid"(){return dn()},get"data-mode"(){return x()},get"data-view"(){return F()},get"data-disabled"(){return C()||void 0},get"data-readonly"(){return be()||void 0},get"data-valid"(){return pn.valid===!0||void 0},get"data-invalid"(){return pn.valid===!1||void 0},get"data-touched"(){return pn.touched||void 0},get"data-dirty"(){return pn.dirty||void 0},get"data-filled"(){return pn.filled||void 0},get"data-focused"(){return pn.focused||void 0},onFocusIn:hn,onFocusOut:gn,get children(){return[a(()=>a(()=>typeof e.children==`function`)()?e.children(ln):e.children),d(ie,{get when(){return Me()!==void 0},get children(){return d(ge,{ref:_n,get name(){return Me()},get form(){return e.form},get required(){return e.required},get disabled(){return C()},get value(){return Tt(x(),P())},tabindex:-1,"aria-hidden":`true`,readonly:!0})}})]}}))}})}function B(e){let t=v(e,`render`,`class`,`style`),n=yt();return d(D,h(t,{defaultTag:`header`,get render(){return e.render},state:{get disabled(){return n.disabled()}},get class(){return e.class},get style(){return e.style},get"data-disabled"(){return n.disabled()||void 0}}))}function V(e){let t=v(e,`monthIndex`,`children`,`render`,`class`,`style`),n=yt(),r=()=>e.monthIndex===void 0?n.headingText():n.getMonthHeadingText(e.monthIndex);return d(D,h(t,{defaultTag:`div`,get render(){return e.render},state:{get disabled(){return n.disabled()},get view(){return n.view()}},get class(){return e.class},get style(){return e.style},get id(){return e.id??(e.monthIndex===void 0?n.headingId():void 0)},get"aria-live"(){return e[`aria-live`]??`polite`},get"data-view"(){return n.view()},get"data-disabled"(){return n.disabled()||void 0},get children(){return e.children??r()}}))}function jt(e){let t=v(e,`targetView`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`children`,`render`,`class`,`style`),n=yt(),r=()=>e.disabled||n.disabled()?!0:e.targetView===void 0?!n.canStepUpView():n.view()===e.targetView,i=Te({disabled:r,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(D,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return r()},get view(){return n.view()}},get class(){return e.class},get style(){return e.style},get type(){return i.type()},get role(){return e.role??i.role()},get tabindex(){return i.tabIndex()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-live"(){return e[`aria-live`]??`polite`},get"data-view"(){return n.view()},get"data-disabled"(){return i.dataDisabled()},get onClick(){return E(e.onClick,t=>{i.handleClick(t)&&n.stepUpView(e.targetView,t,t.currentTarget instanceof Element?t.currentTarget:void 0)})},get onKeyDown(){return E(e.onKeyDown,e=>{i.handleKeyDown(e)})},get onKeyUp(){return E(e.onKeyUp,e=>{i.handleKeyUp(e)})},get children(){return e.children??n.headingText()}}))}function H(e){let t=v(e,`step`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`render`,`class`,`style`),n=yt(),r=()=>e.step??`auto`,i=()=>!(!e.disabled&&n.canNavigatePrev(r())),a=Te({disabled:i,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(D,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return i()}},get class(){return e.class},get style(){return e.style},get type(){return a.type()},get role(){return e.role??a.role()},get tabindex(){return a.tabIndex()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??`Previous`},get"data-disabled"(){return a.dataDisabled()},get onClick(){return E(e.onClick,e=>{a.handleClick(e)&&n.navigatePrev(r(),e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},get onKeyDown(){return E(e.onKeyDown,e=>{a.handleKeyDown(e)})},get onKeyUp(){return E(e.onKeyUp,e=>{a.handleKeyUp(e)})}}))}function U(e){let t=v(e,`step`,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`render`,`class`,`style`),n=yt(),r=()=>e.step??`auto`,i=()=>!(!e.disabled&&n.canNavigateNext(r())),a=Te({disabled:i,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type});return d(D,h(t,{defaultTag:`button`,get render(){return e.render},state:{get disabled(){return i()}},get class(){return e.class},get style(){return e.style},get type(){return a.type()},get role(){return e.role??a.role()},get tabindex(){return a.tabIndex()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??`Next`},get"data-disabled"(){return a.dataDisabled()},get onClick(){return E(e.onClick,e=>{a.handleClick(e)&&n.navigateNext(r(),e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},get onKeyDown(){return E(e.onKeyDown,e=>{a.handleKeyDown(e)})},get onKeyUp(){return E(e.onKeyUp,e=>{a.handleKeyUp(e)})}}))}var[Mt,Nt]=fe(`CalendarGrid`);function W(e){let t=v(e,`view`,`monthIndex`,`onPointerLeave`,`render`,`class`,`style`),n=yt(),r=()=>e.view??`day`,i=()=>Math.max(0,Math.trunc(e.monthIndex??0)),o=()=>Pe(n.visibleMonth(),i()),s=()=>r()===`day`&&n.mode()!==`single`?`true`:void 0,c={view:r,monthIndex:i,month:o},l={get view(){return r()},get disabled(){return n.disabled()},get readOnly(){return n.readOnly()}};return a(()=>a(()=>n.view()===r())()?d(Mt,{value:c,get children(){return d(D,h(t,{defaultTag:`table`,get render(){return e.render},state:l,get class(){return e.class},get style(){return e.style},get role(){return e.role??`grid`},get"aria-labelledby"(){return e[`aria-labelledby`]??n.headingId()},get"aria-multiselectable"(){return e[`aria-multiselectable`]??s()},get"aria-disabled"(){return n.disabled()?`true`:void 0},get"aria-readonly"(){return n.readOnly()?`true`:void 0},get"data-view"(){return r()},get"data-disabled"(){return n.disabled()||void 0},get"data-readonly"(){return n.readOnly()||void 0},get onPointerLeave(){return E(e.onPointerLeave,()=>{r()===`day`&&n.mode()===`range`&&n.setHoveredDate(null)})}}))}}):void 0)}function G(e){let t=v(e,`render`,`class`,`style`);return d(D,h(t,{defaultTag:`thead`,get render(){return e.render},state:S,get class(){return e.class},get style(){return e.style}}))}function K(e){let t=v(e,`render`,`class`,`style`);return d(D,h(t,{defaultTag:`tr`,get render(){return e.render},state:S,get class(){return e.class},get style(){return e.style}}))}function q(e){let t=v(e,`weekday`,`children`,`render`,`class`,`style`),n=()=>!!e.weekday?.isWeekend;return d(D,h(t,{defaultTag:`th`,get render(){return e.render},state:{get weekend(){return n()}},get class(){return e.class},get style(){return e.style},get scope(){return e.scope??`col`},get abbr(){return e.abbr??e.weekday?.long},get"data-weekend"(){return n()||void 0},get children(){return e.children??e.weekday?.short}}))}function J(e){let t=v(e,`render`,`class`,`style`);return d(D,h(t,{defaultTag:`tbody`,get render(){return e.render},state:S,get class(){return e.class},get style(){return e.style}}))}function Y(e){let t=v(e,`render`,`class`,`style`);return d(D,h(t,{defaultTag:`tr`,get render(){return e.render},state:S,get class(){return e.class},get style(){return e.style}}))}function Pt(e){let t=v(e,`weekNumber`,`children`,`render`,`class`,`style`);return d(D,h(t,{defaultTag:`th`,get render(){return e.render},state:{get weekNumber(){return e.weekNumber}},get class(){return e.class},get style(){return e.style},get scope(){return e.scope??`row`},get"aria-label"(){return e[`aria-label`]??`Week ${e.weekNumber}`},"data-week-number":``,get children(){return e.children??e.weekNumber}}))}var[Ft,It]=fe(`CalendarCell`);function X(e){let t=v(e,`date`,`render`,`class`,`style`),n=yt(),r=Nt(),i=()=>e.date,a=()=>r.view(),o=()=>a()===`day`&&!Ae(i(),r.month()),s=()=>a()===`day`&&n.isDateUnavailable(i()),c=()=>{let e=a(),t=i();return e===`day`?n.isDateDisabled(t)||o()&&!n.outsideDaysSelectable():e===`month`?n.isMonthDisabled(t.year,t.month):n.isYearDisabled(t.year)},l=()=>{let e=a(),t=i();return e===`day`?n.isDateSelected(t):e===`month`?n.isMonthSelected(t.year,t.month):n.isYearSelected(t.year)},ee=()=>{let e=a(),t=i(),r=n.todayDate();return e===`day`?M(t,r):e===`month`?Ae(t,r):je(t,r)},u=()=>{let e=a(),t=i();if(e===`day`)return!o()&&n.isDateFocused(t);let r=n.focusedDate();return e===`month`?Ae(t,r):je(t,r)},te=()=>a()===`day`&&n.isDateInRange(i()),ne=()=>a()===`day`&&n.isRangeStart(i()),f=()=>a()===`day`&&n.isRangeEnd(i()),p=()=>a()===`day`&&n.isDateHighlighted(i()),m=()=>a()===`day`&&n.isHighlightStart(i()),g=()=>a()===`day`&&n.isHighlightEnd(i()),re=()=>a()===`day`&&n.weekendDays().has(Le(i())),ie={date:i,view:a,selected:l,disabled:c,unavailable:s,outsideMonth:o,today:ee,focused:u,inRange:te,rangeStart:ne,rangeEnd:f,highlighted:p,highlightedRangeStart:m,highlightedRangeEnd:g,weekend:re},_={get date(){return i()},get view(){return a()},get selected(){return l()},get disabled(){return c()},get unavailable(){return s()},get outsideMonth(){return o()},get today(){return ee()},get inRange(){return te()},get rangeStart(){return ne()},get rangeEnd(){return f()},get highlighted(){return p()},get highlightedRangeStart(){return m()},get highlightedRangeEnd(){return g()},get weekend(){return re()}};return d(Ft,{value:ie,get children(){return d(D,h(t,{defaultTag:`td`,get render(){return e.render},state:_,get class(){return e.class},get style(){return e.style},get role(){return e.role??`gridcell`},get"aria-selected"(){return l()?`true`:void 0},get"aria-disabled"(){return c()||s()?`true`:void 0},get"data-selected"(){return l()||void 0},get"data-disabled"(){return c()||void 0},get"data-unavailable"(){return s()||void 0},get"data-outside-month"(){return o()||void 0},get"data-today"(){return ee()||void 0},get"data-in-range"(){return te()||void 0},get"data-range-start"(){return ne()||void 0},get"data-range-end"(){return f()||void 0},get"data-highlighted"(){return p()||void 0},get"data-highlighted-range-start"(){return m()||void 0},get"data-highlighted-range-end"(){return g()||void 0},get"data-weekend"(){return re()||void 0}}))}})}function Lt(e,t){return e===`day`?k(t):e===`month`?`${String(t.year).padStart(4,`0`)}-${String(t.month).padStart(2,`0`)}`:String(t.year).padStart(4,`0`)}function Z(e){let t=v(e,`nativeButton`,`disabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`,`onPointerEnter`,`onFocus`,`children`,`render`,`class`,`style`,`ref`),n=yt(),r=It(),[i,a]=_(null),o=()=>!!(e.disabled||r.disabled()),s=()=>o()||r.unavailable(),c=Te({disabled:s,focusableWhenDisabled:()=>!n.disabled(),nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex??(!n.disabled()&&r.focused()?0:-1),type:()=>e.type});ee(()=>{let e=i(),t=r.view(),n=r.outsideMonth();return!e||t===`day`&&n?null:[e,t,Lt(t,r.date())]},e=>{if(!e)return;let[t,r,i]=e;return n.registerCellElement(r,i,t),()=>{n.registerCellElement(r,i,null)}});let l=()=>{let e=r.view(),t=r.date();return e===`day`?String(t.day):e===`month`?nt(t.year,t.month,n.locale(),`short`):rt(t.year,n.locale())},u=()=>{let e=r.view(),t=r.date();return e===`day`?tt(t,n.locale()):e===`month`?et(t,n.locale()):rt(t.year,n.locale())},te={get date(){return r.date()},get view(){return r.view()},get selected(){return r.selected()},get disabled(){return o()},get unavailable(){return r.unavailable()},get outsideMonth(){return r.outsideMonth()},get today(){return r.today()},get focused(){return r.focused()},get inRange(){return r.inRange()},get rangeStart(){return r.rangeStart()},get rangeEnd(){return r.rangeEnd()},get highlighted(){return r.highlighted()},get highlightedRangeStart(){return r.highlightedRangeStart()},get highlightedRangeEnd(){return r.highlightedRangeEnd()},get weekend(){return r.weekend()}},ne=me(a),f=t=>{ue(e.ref,t),ne(t)},p=t=>{xe(t,e.onClick,e=>{c.handleClick(e,e=>{let t=r.view(),i=r.date();t===`day`?n.selectDate(i,e,e.currentTarget instanceof Element?e.currentTarget:void 0):t===`month`?n.selectMonth(i.year,i.month,e,e.currentTarget instanceof Element?e.currentTarget:void 0):n.selectYear(i.year,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})})},m=t=>{xe(t,e.onKeyDown,e=>{n.handleGridKeyDown(r.view(),r.date(),e),e.defaultPrevented||c.handleKeyDown(e)})},g=t=>{xe(t,e.onKeyUp,e=>{c.handleKeyUp(e)})},re=()=>{if(r.view()===`day`&&n.mode()===`range`&&!s()){let e=r.date();n.setHoveredDate({year:e.year,month:e.month,day:e.day})}};return d(D,h(t,{defaultTag:`button`,get render(){return e.render},state:te,get class(){return e.class},get style(){return e.style},ref:f,get type(){return c.type()},get role(){return e.role??c.role()},get tabindex(){return c.tabIndex()},get disabled(){return c.disabled()},get"aria-label"(){return e[`aria-label`]??u()},get"aria-current"(){return r.today()?`date`:void 0},get"aria-disabled"(){return s()?`true`:void 0},get"data-selected"(){return r.selected()||void 0},get"data-disabled"(){return o()||void 0},get"data-unavailable"(){return r.unavailable()||void 0},get"data-outside-month"(){return r.outsideMonth()||void 0},get"data-today"(){return r.today()||void 0},get"data-focused"(){return r.focused()||void 0},get"data-in-range"(){return r.inRange()||void 0},get"data-range-start"(){return r.rangeStart()||void 0},get"data-range-end"(){return r.rangeEnd()||void 0},get"data-highlighted"(){return r.highlighted()||void 0},get"data-highlighted-range-start"(){return r.highlightedRangeStart()||void 0},get"data-highlighted-range-end"(){return r.highlightedRangeEnd()||void 0},get"data-weekend"(){return r.weekend()||void 0},onClick:p,onKeyDown:m,onKeyUp:g,onPointerEnter:t=>{xe(t,e.onPointerEnter,re)},onFocus:t=>{xe(t,e.onFocus,re)},get children(){return e.children??l()}}))}var Rt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),zt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Bt={year:2026,month:12,day:9},Vt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Ht=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Ut(){return d(z,{today:Bt,defaultValue:Bt,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:Vt,get children(){return d(Wt,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:Vt,get children(){return d(Gt,{})}})]}}),d(W,{class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0.5 text-center`,get children(){return d(Z,{class:Ht})}})})}})})}})]}})]})}function Wt(e){var t=p(Rt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Gt(e){var t=p(zt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Kt=b(`<div class="flex flex-col items-start gap-3"><div class="flex flex-wrap items-center gap-2"><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Jump to today</button><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Clear</button><span class="text-xs text-neutral-600 dark:text-neutral-400">Value: <!$><!/></span></div><!$><!/>`),qt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Jt=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Q={year:2026,month:12,day:9},Yt=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Xt=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Zt(){let[e,t]=_(Q),n;var r=p(Kt),i=r.firstChild,o=i.firstChild,c=o.nextSibling,l=c.nextSibling,ee=l.firstChild.nextSibling,[te,ne]=f(ee.nextSibling),h=i.nextSibling,[g,re]=f(h.nextSibling);return o._$$click=()=>{t(Q),n?.navigateToToday()},c._$$click=()=>n?.clear(),y(l,s((()=>{var t=a(()=>!!e());return()=>t()?k(e()):`null`})()),te,ne),y(r,d(z,{today:Q,locale:`en-US`,get value(){return e()},onValueChange:t,deselectable:!0,actionsRef:e=>{n=e},class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:Yt,get children(){return d(Qt,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:Yt,get children(){return d($t,{})}})]}}),d(W,{class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0.5 text-center`,get children(){return d(Z,{class:Xt})}})})}})})}})]}})]}),g,re),m(),r}function Qt(e){var t=p(qt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function $t(e){var t=p(Jt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}te([`click`]);var en=b(`<span>`),tn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),nn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),rn={year:2026,month:12,day:9},an=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,on=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function sn(){let[e,t]=_(!1),[n,r]=_(rn);return d(x,{get open(){return e()},onOpenChange:t,get children(){return[d(be,{class:`inline-flex h-8 items-center gap-2 border border-neutral-950 bg-white px-3 text-sm text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white`,get children(){var e=p(en);return y(e,s((()=>{var e=a(()=>!!n());return()=>e()?k(n()):`Pick a date`})())),e}}),d(C,{get children(){return d(we,{sideOffset:8,align:`start`,get children(){return d(Se,{class:`border border-neutral-950 bg-white p-4 text-neutral-950 outline-none dark:border-white dark:bg-neutral-950 dark:text-white`,get children(){return d(z,{today:rn,locale:`en-US`,get value(){return n()},onValueChange:e=>{r(e),t(!1)},children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:an,get children(){return d(cn,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:an,get children(){return d(ln,{})}})]}}),d(W,{class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0.5 text-center`,get children(){return d(Z,{class:on})}})})}})})}})]}})]})}})}})}})]}})}function cn(e){var t=p(tn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function ln(e){var t=p(nn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var un=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),dn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),fn={year:2026,month:12,day:9},pn=new Set([12,13,24,25]),mn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,hn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-35 data-[unavailable]:cursor-not-allowed data-[unavailable]:line-through data-[unavailable]:opacity-50 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function gn(){return d(z,{today:fn,locale:`en-US`,minDate:{year:2026,month:12,day:1},maxDate:{year:2026,month:12,day:31},isDateDisabled:e=>e.day<5,isDateUnavailable:e=>e.month===12&&pn.has(e.day),class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:mn,get children(){return d(_n,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:mn,get children(){return d(vn,{})}})]}}),d(W,{class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0.5 text-center`,get children(){return d(Z,{class:hn})}})})}})})}})]}})]})}function _n(e){var t=p(un);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function vn(e){var t=p(dn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var yn=b(`<div class="flex w-min flex-col gap-3"><div role=group aria-label=Locale class="flex gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"></div><!$><!/>`),bn=b(`<button type=button class="inline-flex h-8 flex-1 items-center justify-center px-2.5 text-xs font-medium text-neutral-950 select-none transition-colors hover:not-data-[active]:bg-neutral-100 data-[active]:bg-neutral-950 data-[active]:text-white focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:focus-visible:outline-white">`),xn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Sn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Cn={year:2026,month:12,day:9},wn=[{value:`en-US`,label:`English (en-US)`},{value:`zh-CN`,label:`简体中文 (zh-CN)`}],Tn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,En=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Dn(){let[e,t]=_(`zh-CN`);var n=p(yn),r=n.firstChild,i=r.nextSibling,[a,o]=f(i.nextSibling);return y(r,d(u,{each:wn,children:n=>(()=>{var r=p(bn);return r._$$click=()=>t(n.value),y(r,s(()=>n.label)),g(()=>({e:e()===n.value?`true`:`false`,t:e()===n.value?``:void 0}),({e,t},n)=>{e!==n?.e&&c(r,`aria-pressed`,e),t!==n?.t&&c(r,`data-active`,t)}),m(),r})()})),y(n,d(z,{today:Cn,defaultValue:Cn,get locale(){return e()},class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:Tn,get children(){return d(On,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:Tn,get children(){return d(kn,{})}})]}}),d(W,{class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0.5 text-center`,get children(){return d(Z,{class:En})}})})}})})}})]}})]}),a,o),n}function On(e){var t=p(xn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function kn(e){var t=p(Sn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}te([`click`]);var An=b(`<div class="flex flex-wrap gap-6">`),jn=b(`<div><!$><!/><!$><!/>`),Mn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Nn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Pn={year:2026,month:12,day:9},Fn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,In=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:invisible data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200`;function Ln(){let[e,t]=_({start:{year:2026,month:12,day:22},end:{year:2027,month:1,day:5}});return d(z,{mode:`range`,numberOfMonths:2,pagedNavigation:!0,fixedWeeks:!0,today:Pn,locale:`en-US`,get value(){return e()},onValueChange:t,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-4 flex items-center justify-between gap-2`,get children(){return[d(H,{class:Fn,get children(){return d(Rn,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:Fn,get children(){return d(zn,{})}})]}}),(()=>{var t=p(An);return y(t,d(u,{get each(){return e.months()},children:(t,n)=>(()=>{var r=p(jn),i=r.firstChild,[a,o]=f(i.nextSibling),s=a.nextSibling,[c,l]=f(s.nextSibling);return y(r,d(V,{get monthIndex(){return n()},class:`mb-2 text-center text-xs font-medium text-neutral-600 dark:text-neutral-400`}),a,o),y(r,d(W,{get monthIndex(){return n()},class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return t.weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0 text-center`,get children(){return d(Z,{class:In})}})})}})})}})]}}),c,l),r})()})),t})()]})}function Rn(e){var t=p(Mn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function zn(e){var t=p(Nn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Bn=b(`<div class="flex w-min flex-col gap-3"><!$><!/><div class="min-h-8 text-xs leading-4 text-neutral-600 dark:text-neutral-400">Selected (<!$><!/>/5): <!$><!/>`),Vn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Hn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Un={year:2026,month:12,day:9},Wn=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,Gn=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function Kn(){let[e,t]=_([{year:2026,month:12,day:5},{year:2026,month:12,day:9},{year:2026,month:12,day:18}]);var n=p(Bn),r=n.firstChild,[i,a]=f(r.nextSibling),o=i.nextSibling,c=o.firstChild.nextSibling,[l,ee]=f(c.nextSibling),te=l.nextSibling.nextSibling,[ne,m]=f(te.nextSibling);return y(n,d(z,{mode:`multiple`,today:Un,locale:`en-US`,get value(){return e()},onValueChange:t,maxSelection:5,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:Wn,get children(){return d(qn,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:Wn,get children(){return d(Jn,{})}})]}}),d(W,{class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0.5 text-center`,get children(){return d(Z,{class:Gn})}})})}})})}})]}})]}),i,a),y(o,s(()=>e().length),l,ee),y(o,s(()=>e().map(k).join(`, `)||`None`),ne,m),n}function qn(e){var t=p(Vn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function Jn(e){var t=p(Hn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var Yn=b(`<div class="flex flex-col items-start gap-3"><!$><!/><div class="text-xs text-neutral-600 dark:text-neutral-400">Range: <!$><!/>`),Xn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),Zn=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),Qn={year:2026,month:12,day:9},$n=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,er=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[in-range]:bg-neutral-200 data-[in-range]:text-neutral-950 data-[highlighted]:bg-neutral-100 data-[range-start]:bg-neutral-950 data-[range-start]:text-white data-[range-start]:hover:bg-neutral-800 data-[range-end]:bg-neutral-950 data-[range-end]:text-white data-[range-end]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[range-start]:not-data-[range-end]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[in-range]:bg-neutral-800 dark:data-[in-range]:text-white dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-start]:hover:bg-neutral-200 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950 dark:data-[range-end]:hover:bg-neutral-200`;function tr(){let[e,t]=_({start:{year:2026,month:12,day:10},end:{year:2026,month:12,day:16}});var n=p(Yn),r=n.firstChild,[i,o]=f(r.nextSibling),s=i.nextSibling,c=s.firstChild.nextSibling,[l,ee]=f(c.nextSibling);return y(n,d(z,{mode:`range`,today:Qn,locale:`en-US`,get value(){return e()},onValueChange:t,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:$n,get children(){return d(nr,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:$n,get children(){return d(rr,{})}})]}}),d(W,{class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0 text-center`,get children(){return d(Z,{class:er})}})})}})})}})]}})]}),i,o),y(s,(()=>{var t=a(()=>!!e());return()=>t()?`${k(e().start)} → ${e().end?k(e().end):`…`}`:`None`})(),l,ee),n}function nr(e){var t=p(Xn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function rr(e){var t=p(Zn);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var ir=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),ar=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),or={year:2026,month:12,day:9},sr=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,cr=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`,lr=`inline-flex h-10 w-20 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function ur(){return d(z,{today:or,defaultValue:or,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:sr,get children(){return d(dr,{})}}),d(jt,{class:`px-2.5 py-1 text-sm font-bold text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 disabled:pointer-events-none disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:disabled:text-neutral-500 dark:focus-visible:outline-white`}),d(U,{class:sr,get children(){return d(fr,{})}})]}}),d(W,{view:`day`,class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0.5 text-center`,get children(){return d(Z,{class:cr})}})})}})})}})]}}),d(W,{view:`month`,class:`border-collapse`,get children(){return d(J,{get children(){return d(u,{get each(){return e.monthRows()},children:e=>d(Y,{get children(){return d(u,{each:e,children:e=>d(X,{get date(){return e.date},class:`p-1 text-center`,get children(){return d(Z,{class:lr,get children(){return e.shortLabel}})}})})}})})}})}}),d(W,{view:`year`,class:`border-collapse`,get children(){return d(J,{get children(){return d(u,{get each(){return e.yearRows()},children:e=>d(Y,{get children(){return d(u,{each:e,children:e=>d(X,{get date(){return e.date},class:`p-1 text-center`,get children(){return d(Z,{class:lr,get children(){return e.label}})}})})}})})}})}})]})}function dr(e){var t=p(ir);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function fr(e){var t=p(ar);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var pr=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M10 3.5 5.5 8l4.5 4.5">`),mr=b(`<svg><path stroke-linecap=square stroke-linejoin=miter d="M6 3.5 10.5 8 6 12.5">`),hr={year:2026,month:12,day:9},gr=`inline-flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 disabled:pointer-events-none disabled:border-neutral-400 disabled:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:disabled:border-neutral-600 dark:disabled:text-neutral-600 dark:focus-visible:outline-white`,_r=`inline-flex size-9 items-center justify-center text-sm text-neutral-950 select-none transition-colors hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[today]:font-bold data-[today]:underline data-[today]:underline-offset-2 data-[selected]:bg-neutral-950 data-[selected]:text-white data-[selected]:hover:bg-neutral-800 dark:text-white dark:hover:not-data-[disabled]:not-data-[unavailable]:not-data-[selected]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950 dark:data-[selected]:hover:bg-neutral-200`;function vr(){return d(z,{today:hr,defaultValue:hr,weekStartsOn:1,locale:`en-US`,class:`inline-block border border-neutral-950 bg-white p-4 text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white`,children:e=>[d(B,{class:`mb-3 flex items-center justify-between gap-2`,get children(){return[d(H,{class:gr,get children(){return d(yr,{})}}),d(V,{class:`text-sm font-bold text-neutral-950 dark:text-white`}),d(U,{class:gr,get children(){return d(br,{})}})]}}),d(W,{class:`border-collapse`,get children(){return[d(G,{get children(){return d(K,{get children(){return[d(q,{class:`h-8 w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-medium text-neutral-400 dark:border-neutral-700 dark:text-neutral-500`,children:`Wk`}),d(u,{get each(){return e.weekdays()},children:e=>d(q,{weekday:e,class:`h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400`})})]}})}}),d(J,{get children(){return d(u,{get each(){return e.months()[0].weeks},children:e=>d(Y,{get children(){return[d(Pt,{get weekNumber(){return e.weekNumber},class:`w-8 border-r border-neutral-300 pr-1.5 text-center text-xs font-normal text-neutral-400 dark:border-neutral-700 dark:text-neutral-500`}),d(u,{get each(){return e.days},children:e=>d(X,{date:e,class:`p-0.5 text-center`,get children(){return d(Z,{class:_r})}})})]}})})}})]}})]})}function yr(e){var t=p(pr);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}function br(e){var t=p(mr);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"aria-hidden":`true`,class:`block`},e],!0),m(),t}var $=ae("# Calendar\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-mode | - | Indicates the active selection mode (`'single'`, `'multiple'`, or `'range'`). |\n| data-view | - | Indicates the active drill-down view (`'day'`, `'month'`, or `'year'`). |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-readonly | - | Present when the calendar is read-only. |\n| data-valid | - | Present when the surrounding field is valid. |\n| data-invalid | - | Present when the surrounding field is invalid. |\n| data-touched | - | Present when the surrounding field has been touched. |\n| data-dirty | - | Present when the calendar value has changed from its initial value. |\n| data-filled | - | Present when the calendar has a selected value. |\n| data-focused | - | Present when a focusable control inside the calendar has focus. |\n\n### Header\n\nContainer for the calendar navigation triggers and heading.\nRenders a `<header>` element.\n\n**Header Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarHeaderState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeaderState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeaderState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Header Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the calendar is disabled. |\n\n### Heading\n\nLive-region heading displaying the formatted active month, year, or year range.\nRenders a `<div>` element with `aria-live=\"polite\"`.\n\n**Heading Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| monthIndex | `number` | - | Optional 0-based visible month index when rendering per-month headings in a multi-month calendar. |\n| class | `ClassValue \\| ((state: CalendarHeadingState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeadingState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeadingState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Heading Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-view | - | Indicates the active calendar view (`'day'`, `'month'`, or `'year'`). |\n\n### ViewTrigger\n\nButton that switches the calendar to a higher-level view (`day` -> `month` -> `year`)\nor to an explicit `targetView`. Renders a `<button>` element.\n\n**ViewTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| targetView | `CalendarView` | - | Explicit target view to switch to. When omitted, steps up one level (`day -> month -> year`). |\n| class | `ClassValue \\| ((state: CalendarViewTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarViewTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarViewTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**ViewTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the view trigger is disabled (for example when already at `maxView`). |\n| data-view | - | Indicates the active calendar view (`'day'`, `'month'`, or `'year'`). |\n\n### PrevTrigger\n\nButton that navigates the calendar backward by one month, page, year, or decade\ndepending on `step` and the active view. Renders a `<button>` element.\n\n**PrevTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| step | `CalendarNavigationStep` | `'auto'` | Navigation step unit (`'auto'`, `'month'`, `'year'`, or `'decade'`). |\n| class | `ClassValue \\| ((state: CalendarPrevTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarPrevTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarPrevTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**PrevTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when navigating backward is disabled. |\n\n### NextTrigger\n\nButton that navigates the calendar forward by one month, page, year, or decade\ndepending on `step` and the active view. Renders a `<button>` element.\n\n**NextTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| step | `CalendarNavigationStep` | `'auto'` | Navigation step unit (`'auto'`, `'month'`, `'year'`, or `'decade'`). |\n| class | `ClassValue \\| ((state: CalendarNextTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarNextTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarNextTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**NextTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when navigating forward is disabled. |\n\n### Grid\n\nAccessible calendar grid (`role=\"grid\"`) for day, month, or year selection.\nRenders a `<table>` element when its `view` matches `<Calendar.Root>`'s active view.\n\n**Grid Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| view | `CalendarView` | `'day'` | Calendar view this grid belongs to. Automatically hides when `<Calendar.Root>` is in a different view. |\n| monthIndex | `number` | `0` | 0-based index of the visible month for multi-month `'day'` view layouts. |\n| class | `ClassValue \\| ((state: CalendarGridState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Grid Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-view | - | Indicates which view this grid represents (`'day'`, `'month'`, or `'year'`). |\n| data-disabled | - | Present when the calendar is disabled. |\n| data-readonly | - | Present when the calendar is read-only. |\n\n### GridHead\n\nGroups weekday column headers inside `<Calendar.Grid>`.\nRenders a `<thead>` element.\n\n**GridHead Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridHeadState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridHeadState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridHeadState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### GridHeadRow\n\nRow of weekday column headers inside `<Calendar.GridHead>`.\nRenders a `<tr>` element.\n\n**GridHeadRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridHeadRowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridHeadRowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridHeadRowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### HeadCell\n\nColumn header cell inside `<Calendar.GridHeadRow>` for a weekday or week-number column.\nRenders a `<th scope=\"col\">` element.\n\n**HeadCell Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| weekday | `CalendarWeekdayInfo` | - | Optional weekday metadata from `calendar.weekdays()`. When provided, sets `<th abbr>` to `weekday.long`, `data-weekend` when applicable, and defaults children to `weekday.short`. |\n| class | `ClassValue \\| ((state: CalendarHeadCellState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarHeadCellState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarHeadCellState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**HeadCell Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-weekend | - | Present when the weekday column represents a weekend day for the active locale. |\n\n### GridBody\n\nBody container for calendar rows inside `<Calendar.Grid>`.\nRenders a `<tbody>` element.\n\n**GridBody Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridBodyState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridBodyState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridBodyState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### GridRow\n\nA single row of calendar cells inside `<Calendar.GridBody>`.\nRenders a `<tr>` element.\n\n**GridRow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CalendarGridRowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarGridRowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarGridRowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### WeekNumber\n\nRow header displaying the week number for a `<Calendar.GridRow>`.\nRenders a `<th scope=\"row\">` element.\n\n**WeekNumber Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| weekNumber* | `number` | - | Week number to display (typically `week.weekNumber`). |\n| class | `ClassValue \\| ((state: CalendarWeekNumberState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarWeekNumberState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarWeekNumberState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**WeekNumber Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-week-number | - | Present on every week number row header cell. |\n\n### Cell\n\nGrid cell (`role=\"gridcell\"`) representing a single day, month, or year inside `<Calendar.GridRow>`.\nRenders a `<td>` element.\n\n**Cell Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| date* | `CalendarDate` | - | The `CalendarDate` represented by this cell. |\n| class | `ClassValue \\| ((state: CalendarCellState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarCellState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarCellState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Cell Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-selected | - | Present when the cell is selected. |\n| data-disabled | - | Present when the cell is disabled. |\n| data-unavailable | - | Present when the date is marked unavailable via `isDateUnavailable`. |\n| data-outside-month | - | Present when the day belongs to an adjacent month outside the current grid's month. |\n| data-today | - | Present when the cell represents today (in day view) or the current month/year. |\n| data-in-range | - | Present when the cell falls within an active selected range. |\n| data-range-start | - | Present when the cell is the start of the selected range. |\n| data-range-end | - | Present when the cell is the end of the selected range. |\n| data-highlighted | - | Present when the cell falls within an in-progress hover/focus range preview. |\n| data-highlighted-range-start | - | Present when the cell is the start of the hover/focus range preview. |\n| data-highlighted-range-end | - | Present when the cell is the end of the hover/focus range preview. |\n| data-weekend | - | Present when the cell falls on a weekend day (day view). |\n\n### CellTrigger\n\nInteractive button inside `<Calendar.Cell>` that carries roving `tabindex`,\nkeyboard grid navigation, and date/month/year selection.\nRenders a `<button>` element.\n\n**CellTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| class | `ClassValue \\| ((state: CalendarCellTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CalendarCellTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CalendarCellTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**CellTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-selected | - | Present when the cell is selected. |\n| data-disabled | - | Present when the cell is disabled. |\n| data-unavailable | - | Present when the date is marked unavailable via `isDateUnavailable`. |\n| data-outside-month | - | Present when the day belongs to an adjacent month outside the current grid's month. |\n| data-today | - | Present when the cell represents today (in day view) or the current month/year. |\n| data-focused | - | Present when the cell is the active roving-focus target. |\n| data-in-range | - | Present when the cell falls within an active selected range. |\n| data-range-start | - | Present when the cell is the start of the selected range. |\n| data-range-end | - | Present when the cell is the end of the selected range. |\n| data-highlighted | - | Present when the cell falls within an in-progress hover/focus range preview. |\n| data-highlighted-range-start | - | Present when the cell is the start of the hover/focus range preview. |\n| data-highlighted-range-end | - | Present when the cell is the end of the hover/focus range preview. |\n| data-weekend | - | Present when the cell falls on a weekend day (day view). |\n\n### useCalendar\n\nReturns the reactive `CalendarInstance` for the nearest `<Calendar.Root>` ancestor.\n\nMust be called inside `<Calendar.Root>`.\n",[`Root`,`Header`,`Heading`,`ViewTrigger`,`PrevTrigger`,`NextTrigger`,`Grid`,`GridHead`,`GridHeadRow`,`HeadCell`,`GridBody`,`GridRow`,`WeekNumber`,`Cell`,`CellTrigger`,`useCalendar`]);function xr(i){let a=Object.assign({a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Cr(`Demo`,!0),o||Cr(`CodeBlock`,!0),e(t,{children:[e(a.blockquote,{children:[`
`,e(a.p,{children:[n(a.strong,{children:`Note:`}),` Calendar is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,n(s,{preview:n(Ut,{}),title:`Calendar.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[e(a.strong,{children:[`Pass an explicit `,n(a.code,{children:`today`}),` prop for SSR`]}),`: Because the server and client may run in different timezones, pass a deterministic `,n(a.code,{children:`today`}),` (`,n(a.code,{children:`CalendarDate`}),`) when server-rendering to prevent hydration mismatches.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Form controls must have an accessible name`}),`: Wrap `,n(a.code,{children:`<Calendar.Root>`}),` in `,n(a.a,{href:`/components/field`,children:`Field`}),` with a `,n(a.code,{children:`<Field.Label>`}),`, or provide an `,n(a.code,{children:`aria-label`}),` / `,n(a.code,{children:`aria-labelledby`}),` on `,n(a.code,{children:`<Calendar.Root>`}),`. See the `,n(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Distinguish disabled vs. unavailable dates`}),`: Use `,n(a.code,{children:`minDate`}),`, `,n(a.code,{children:`maxDate`}),`, or `,n(a.code,{children:`isDateDisabled`}),` for out-of-bounds dates, and `,n(a.code,{children:`isDateUnavailable`}),` for booked or blackout dates that stay keyboard-focusable so screen readers can announce their status while blocking selection.`]}),`
`,e(a.li,{children:[e(a.strong,{children:[`Use `,n(a.code,{children:`Calendar.ViewTrigger`}),` for distant dates`]}),`: When users pick dates far from the current month (such as birthdates or schedules across years), compose `,n(a.code,{children:`Calendar.ViewTrigger`}),` with `,n(a.code,{children:`Calendar.Grid`}),` (`,n(a.code,{children:`view="month"`}),` and `,n(a.code,{children:`view="year"`}),`) so they can jump directly instead of stepping month by month.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Compose with Popover for date pickers`}),`: Keep `,n(a.code,{children:`<Calendar.Root>`}),` focused on calendar selection and wrap it inside `,n(a.a,{href:`/components/popover`,children:`Popover`}),` when you need a dropdown date picker.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import the component parts and compose `,n(a.code,{children:`Calendar.Header`}),`, `,n(a.code,{children:`Calendar.Grid`}),`, `,n(a.code,{children:`Calendar.Cell`}),`, and `,n(a.code,{children:`Calendar.CellTrigger`}),` inside `,n(a.code,{children:`Calendar.Root`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Calendar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/calendar'</span></span>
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
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`range-selection`,children:`Range selection`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`mode="range"`}),` to select an inclusive `,n(a.code,{children:`{ start, end }`}),` range with hover preview (`,n(a.code,{children:`data-highlighted`}),`) and `,n(a.code,{children:`Escape`}),` cancellation.`]}),`
`,n(s,{preview:n(tr,{}),title:`CalendarRange.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`mode="multiple"`}),` to toggle multiple dates, optionally constrained by `,n(a.code,{children:`minSelection`}),` and `,n(a.code,{children:`maxSelection`}),`.`]}),`
`,n(s,{preview:n(Kn,{}),title:`CalendarMultiple.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`multi-month-layout`,children:`Multi-month layout`}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`numberOfMonths={2}`}),` with `,n(a.code,{children:`pagedNavigation`}),` and `,n(a.code,{children:`fixedWeeks`}),` for side-by-side month grids.`]}),`
`,n(s,{preview:n(Ln,{}),title:`CalendarMultiMonth.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`day-month-and-year-views`,children:`Day, month, and year views`}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`Calendar.ViewTrigger`}),` together with `,n(a.code,{children:`Calendar.Grid`}),` (`,n(a.code,{children:`view="day"`}),`, `,n(a.code,{children:`view="month"`}),`, `,n(a.code,{children:`view="year"`}),`) to drill up and down between days, months, and years.`]}),`
`,n(s,{preview:n(ur,{}),title:`CalendarViews.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`localization`,children:`Localization`}),`
`,e(a.p,{children:[`Pass a BCP 47 `,n(a.code,{children:`locale`}),` string (such as `,n(a.code,{children:`zh-CN`}),` or `,n(a.code,{children:`en-US`}),`) to localize month headings, weekday labels, accessible date names, and the default start of the week.`]}),`
`,n(s,{preview:n(Dn,{}),title:`CalendarLocale.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`week-numbers`,children:`Week numbers`}),`
`,e(a.p,{children:[`Render `,n(a.code,{children:`Calendar.WeekNumber`}),` at the start of each `,n(a.code,{children:`Calendar.GridRow`}),` to display ISO 8601 (when `,n(a.code,{children:`weekStartsOn={1}`}),`) or locale-aligned week numbers.`]}),`
`,n(s,{preview:n(vr,{}),title:`CalendarWeekNumbers.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`disabled-and-unavailable-dates`,children:`Disabled and unavailable dates`}),`
`,e(a.p,{children:[`Constrain selectable dates with `,n(a.code,{children:`minDate`}),`, `,n(a.code,{children:`maxDate`}),`, `,n(a.code,{children:`isDateDisabled`}),`, and `,n(a.code,{children:`isDateUnavailable`}),`.`]}),`
`,n(s,{preview:n(gn,{}),title:`CalendarDisabledDates.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`controlled-value-and-imperative-actions`,children:`Controlled value and imperative actions`}),`
`,e(a.p,{children:[`Control selection with `,n(a.code,{children:`value`}),` / `,n(a.code,{children:`onValueChange`}),` and invoke imperative helpers via `,n(a.code,{children:`actionsRef`}),`.`]}),`
`,n(s,{preview:n(Zt,{}),title:`CalendarControlled.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`composing-a-date-picker-with-popover`,children:`Composing a date picker with Popover`}),`
`,e(a.p,{children:[`Combine `,n(a.code,{children:`Calendar`}),` with `,n(a.code,{children:`Popover`}),` to build a custom date picker dropdown.`]}),`
`,n(s,{preview:n(sn,{}),title:`CalendarDatePicker.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`header`,children:`Header`}),`
`,n($.Header,{}),`
`,n(a.h3,{id:`heading`,children:`Heading`}),`
`,n($.Heading,{}),`
`,n(a.h3,{id:`view-trigger`,children:`ViewTrigger`}),`
`,n($.ViewTrigger,{}),`
`,n(a.h3,{id:`prev-trigger`,children:`PrevTrigger`}),`
`,n($.PrevTrigger,{}),`
`,n(a.h3,{id:`next-trigger`,children:`NextTrigger`}),`
`,n($.NextTrigger,{}),`
`,n(a.h3,{id:`grid`,children:`Grid`}),`
`,n($.Grid,{}),`
`,n(a.h3,{id:`grid-head`,children:`GridHead`}),`
`,n($.GridHead,{}),`
`,n(a.h3,{id:`grid-head-row`,children:`GridHeadRow`}),`
`,n($.GridHeadRow,{}),`
`,n(a.h3,{id:`head-cell`,children:`HeadCell`}),`
`,n($.HeadCell,{}),`
`,n(a.h3,{id:`grid-body`,children:`GridBody`}),`
`,n($.GridBody,{}),`
`,n(a.h3,{id:`grid-row`,children:`GridRow`}),`
`,n($.GridRow,{}),`
`,n(a.h3,{id:`week-number`,children:`WeekNumber`}),`
`,n($.WeekNumber,{}),`
`,n(a.h3,{id:`cell`,children:`Cell`}),`
`,n($.Cell,{}),`
`,n(a.h3,{id:`cell-trigger`,children:`CellTrigger`}),`
`,n($.CellTrigger,{}),`
`,n(a.h3,{id:`use-calendar`,children:`useCalendar`}),`
`,n($.useCalendar,{})]})}function Sr(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(xr,e)})):xr(e)}function Cr(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var wr=e=>n(Sr,Object.assign({frontmatter:Er,headings:Dr,routePath:`/components/calendar`,path:`components/calendar/index`},e)),Tr={info:{title:`Calendar`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,section:`Components`},metadata:{title:`Calendar — @subf/ui`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,meta:[{property:`og:title`,content:`Calendar — @subf/ui`},{property:`og:description`,content:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`},{property:`og:url`,content:`https://ui.subf.dev/components/calendar`},{name:`twitter:title`,content:`Calendar — @subf/ui`},{name:`twitter:description`,content:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/calendar`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/calendar`},{rel:`alternate`,href:`/preview/feat-p0-shared-foundations/components/calendar.md`}]}},Er={title:`Calendar`,description:`An accessible, headless calendar primitive supporting single, multiple, and range selection, multi-month layouts, day/month/year views, and week numbers.`,section:`Components`,package:`@subf/ui/calendar`},Dr=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Range selection`,slug:`range-selection`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Multi-month layout`,slug:`multi-month-layout`},{depth:3,text:`Day, month, and year views`,slug:`day-month-and-year-views`},{depth:3,text:`Localization`,slug:`localization`},{depth:3,text:`Week numbers`,slug:`week-numbers`},{depth:3,text:`Disabled and unavailable dates`,slug:`disabled-and-unavailable-dates`},{depth:3,text:`Controlled value and imperative actions`,slug:`controlled-value-and-imperative-actions`},{depth:3,text:`Composing a date picker with Popover`,slug:`composing-a-date-picker-with-popover`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Header`,slug:`header`},{depth:3,text:`Heading`,slug:`heading`},{depth:3,text:`ViewTrigger`,slug:`view-trigger`},{depth:3,text:`PrevTrigger`,slug:`prev-trigger`},{depth:3,text:`NextTrigger`,slug:`next-trigger`},{depth:3,text:`Grid`,slug:`grid`},{depth:3,text:`GridHead`,slug:`grid-head`},{depth:3,text:`GridHeadRow`,slug:`grid-head-row`},{depth:3,text:`HeadCell`,slug:`head-cell`},{depth:3,text:`GridBody`,slug:`grid-body`},{depth:3,text:`GridRow`,slug:`grid-row`},{depth:3,text:`WeekNumber`,slug:`week-number`},{depth:3,text:`Cell`,slug:`cell`},{depth:3,text:`CellTrigger`,slug:`cell-trigger`},{depth:3,text:`useCalendar`,slug:`use-calendar`}];export{wr as default,Er as frontmatter,Dr as headings,Tr as route};