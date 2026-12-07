(function(){function e(e){let t=Object.values(e).filter(e=>typeof e==`number`);return Object.entries(e).filter(([e,n])=>t.indexOf(+e)===-1).map(([e,t])=>t)}function t(e,t=`|`){return e.map(e=>D(e)).join(t)}function n(e,t){return typeof t==`bigint`?t.toString():t}var r=class{constructor(e){this._getter=e,this._value=void 0}get value(){let e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}};function i(e){return new r(e)}function a(e){return e==null}function o(e){let t=+!!e.startsWith(`^`),n=e.endsWith(`$`)?e.length-1:e.length;return e.slice(t,n)}function s(e,t){let n=e/t,r=Math.round(n),i=4*2**-52*Math.max(Math.abs(n),1);return Math.abs(n-r)<i?0:n-r}function c(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function l(e){let t=Object.getOwnPropertyDescriptor(e,`shape`);return t?.get?t.get.raw:t?.value}function u(e){return l(e._zod.def)??e._zod.def.shape}function d(e,t,n){Object.defineProperty(e,t,{get(){let e=n();return c(this,t,e),e},enumerable:!0,configurable:!0})}function f(e,t,n){t in e?c(e,t,n):e[t]=n}function p(e,t,n,r){let i=u(t);for(let a of n){let n=Object.getOwnPropertyDescriptor(i,a);n.enumerable&&(n.get?d(e,a,()=>{let e=t._zod.def.shape[a];return r?r(e,a):e}):f(e,a,r?r(n.value,a):n.value))}}function m(e,t){for(let n of Reflect.ownKeys(t)){let r=Object.getOwnPropertyDescriptor(t,n);r.enumerable&&(r.get?d(e,n,()=>t[n]):f(e,n,r.value))}}function h(...e){let t={};for(let n of e){let e=Object.getOwnPropertyDescriptors(n);Object.assign(t,e)}return Object.defineProperties({},t)}function g(e){return JSON.stringify(e)}function _(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)}let v=`captureStackTrace`in Error?Error.captureStackTrace:(...e)=>{};function y(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}let b=/* @__PURE__*/ i(()=>{if(Ie.jitless||typeof navigator<`u`&&navigator?.userAgent?.includes(`Cloudflare`))return!1;try{return Function(``),!0}catch{return!1}});function x(e){if(y(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!=`function`)return!0;let n=t.prototype;return y(n)!==!1&&Object.prototype.hasOwnProperty.call(n,`isPrototypeOf`)!==!1}function S(e){return x(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}let C=/* @__PURE__*/ new Set([`string`,`number`,`symbol`]);function w(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function T(e,t,n){let r=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(r._zod.parent=e),r}function E(e){let t=e;if(!t)return{};if(typeof t==`string`)return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error==`string`?{...t,error:()=>t.error}:t}function D(e){return typeof e==`bigint`?e.toString()+`n`:typeof e==`string`?`"${e}"`:`${e}`}function O(e){return Object.keys(e).filter(t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout===`optional`)}let k={safeint:[-(2**53-1),2**53-1],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},A={int64:[/* @__PURE__*/ BigInt(`-9223372036854775808`),/* @__PURE__*/ BigInt(`9223372036854775807`)],uint64:[/* @__PURE__*/ BigInt(0),/* @__PURE__*/ BigInt(`18446744073709551615`)]};function j(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.pick() cannot be used on object schemas containing refinements`);let i={};return p(i,e,ee(e,t)),T(e,h(n,{shape:i,checks:[]}))}function ee(e,t){let n=u(e),r=[];for(let e of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,e)?.enumerable)throw Error(`Unrecognized key: "${String(e)}"`);t[e]&&r.push(e)}return r}function te(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.omit() cannot be used on object schemas containing refinements`);let i=new Set(ee(e,t)),a={};return p(a,e,Reflect.ownKeys(u(e)).filter(e=>!i.has(e))),T(e,h(n,{shape:a,checks:[]}))}function ne(e,t){if(!x(t))throw Error(`Invalid input to extend: expected a plain object`);let n=e._zod.def.checks;if(n&&n.length>0){let n=u(e);for(let e of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(n,e)!==void 0)throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return T(e,h(e._zod.def,{shape:M(e,t)}))}function M(e,t){let n={};return p(n,e,Reflect.ownKeys(u(e))),m(n,t),n}function re(e,t){if(!x(t))throw Error(`Invalid input to safeExtend: expected a plain object`);return T(e,h(e._zod.def,{shape:M(e,t)}))}function ie(e,t){if(!t?._zod?.def)throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw Error(`.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`);let n={};return p(n,e,Reflect.ownKeys(u(e))),p(n,t,Reflect.ownKeys(u(t))),T(e,h(e._zod.def,{shape:n,get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]}))}function ae(e,t,n,r=`partial`){let i=t._zod.def.checks;if(i&&i.length>0)throw Error(`.${r}() cannot be used on object schemas containing refinements`);let a=n?new Set(ee(t,n)):void 0,o={};return p(o,t,Reflect.ownKeys(u(t)),e&&((t,n)=>a&&!a.has(n)?t:new e({type:`optional`,innerType:t}))),T(t,h(t._zod.def,{shape:o,checks:[]}))}function oe(e,t,n){let r=n?new Set(ee(t,n)):void 0,i={};return p(i,t,Reflect.ownKeys(u(t)),(t,n)=>r&&!r.has(n)?t:new e({type:`nonoptional`,innerType:t})),T(t,h(t._zod.def,{shape:i}))}function se(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)return!0;return!1}function ce(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===!1)return!0;return!1}function le(e,t){return t.map(t=>{var n;return(n=t).path??(n.path=[]),t.path.unshift(e),t})}function ue(e){return typeof e==`string`?e:e?.message}function de(e){let t=[];for(let n of e??[]){let e=n._zod.def;if(!/_(length|size)$|_equals$/.test(e.check))break;let r=e.maximum??e.length??e.size;r>=0&&t.push([r,n])}return t}function fe(e,t,n){var r;for(let i=t;i<e.length;i++)(r=e[i]).schema??(r.schema=n)}function pe(e,t,n){var r;let i=e.inst?._zod?.traits;i?.has(`$ZodType`)&&(i.has(`$ZodCheck`)?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);let a=e.schema===e.inst?void 0:e.schema?._zod.def?.error,o=e.message?e.message:ue(e.inst?._zod.def?.error?.(e))??ue(a?.(e))??ue(t?.error?.(e))??ue(n.customError?.(e))??ue(n.localeError?.(e))??`Invalid input`,s={};for(let t of Object.keys(e))t!==`inst`&&t!==`schema`&&t!==`continue`&&t!==`input`&&t!==`__proto__`&&(s[t]=e[t]);return s.path??=[],s.message=o,t?.reportInput&&(s.input=e.input),s}let me=/[\uD800-\uDBFF]/;function he(e){let t=e.length;if(!me.test(e))return t;let n=t;for(let r=0;r<t-1;r++)(e.charCodeAt(r)&64512)==55296&&(e.charCodeAt(r+1)&64512)==56320&&(n--,r++);return n}function ge(e){return Array.isArray(e)?`array`:typeof e==`string`?`string`:`unknown`}function _e(e){let t=typeof e;switch(t){case`number`:return Number.isNaN(e)?`nan`:`number`;case`object`:{if(e===null)return`null`;if(Array.isArray(e))return`array`;let t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&`constructor`in t&&t.constructor)return t.constructor.name}}return t}function ve(...e){let[t,n,r]=e;return typeof t==`string`?{message:t,code:`custom`,input:n,inst:r}:{...t}}function ye(e,t){for(let n in t){let r=Object.getOwnPropertyDescriptor(t,n);r.get?Object.defineProperty(e,n,{...r,enumerable:!1}):Ce(e,n,r.value)}}function be(e,t,n,r=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:r,value:n}),n}function xe(e,t,n){return be(e,t,n,!1)}/* @__NO_SIDE_EFFECTS__ */
function Se(e,t){for(let n in e){let r=e[n];Object.defineProperty(t,n,{configurable:!0,enumerable:!0,get(){return be(this,n,r(this))},set(e){be(this,n,e)}})}return t}function Ce(e,t,n){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?n:be(this,t,n.bind(this))},set(e){be(this,t,e)}})}function we(e,t){let n=Object.getPrototypeOf(e);return t in n?void 0:n}let Te,Ee=!1,De={configurable:!0,get(){Ee=!0}};function N(e,t,n){let r=Object.getPrototypeOf(e._zod);t in r&&Te!==e._zod?Te=void 0:(Te=e._zod,Object.defineProperty(r,t,{configurable:!0,get(){Object.defineProperty(this,t,De);let e=Ee;Ee=!1;try{let r=n(this);return Ee?delete this[t]:Object.defineProperty(this,t,{configurable:!0,writable:!0,value:r}),Ee||=e,r}catch(n){throw delete this[t],Ee||=e,n}},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}}))}function Oe(e,t,n,r){let i=we(e,t);i&&Object.defineProperty(i,t,{configurable:!0,get(){let e={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,t,e),e.value=n(this),Object.defineProperty(this,t,e),e.value},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:r,value:e})}})}function ke(e){let t=()=>e;return t[`~constantCatch`]=!0,t}var Ae;let je={value:void 0,enumerable:!1},Me=`captureStackTrace`in Error?Error:null;function Ne(e){let t=Me;if(t){let n=t.stackTraceLimit;if(typeof n==`number`){try{t.stackTraceLimit=0}catch{return Me=null,new e}try{return new e}finally{t.stackTraceLimit=n}}}return new e}/* @__NO_SIDE_EFFECTS__ */
function P(e,t,n,r){let i={};function a(e){this.def=e,this.constr=d,this.traits=/* @__PURE__ */ new Set}a.prototype=i;let o=n,s=o&&/* @__PURE__ */ new WeakSet;function c(n,r){if(!n._zod){je.value=new a(r);try{Object.defineProperty(n,"_zod",je)}finally{je.value=void 0}}else if(n._zod.traits.has(e))return;if(n._zod.traits.add(e),t(n,r),s){let e=Object.getPrototypeOf(n),t=n._zod.constr.prototype,r=e;for(;r&&r!==t;)r=Object.getPrototypeOf(r);let i=r??e;s.has(i)||(s.add(i),ye(i,o))}let i=d.prototype;for(let e in i)Object.prototype.hasOwnProperty.call(i,e)&&(e in n||(n[e]=i[e].bind(n)))}let l=r?.Parent??Object;class u extends l{}Object.defineProperty(u,"name",{value:e});function d(e){let t=r?.Parent?Ne(u):this;c(t,e);let n=t._zod.deferred;if(n){for(let e of n)e();t._zod.deferred=void 0}let i=globalThis.__zod_globalConfig?.postProcessor;return i&&i(t),t}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:t=>r?.Parent&&t instanceof r.Parent?!0:t?._zod?.traits?.has(e)}),Object.defineProperty(d,"name",{value:e}),d}var Pe=class extends Error{constructor(){super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)}},Fe=class extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name=`ZodEncodeError`}};(Ae=globalThis).__zod_globalConfig??(Ae.__zod_globalConfig={});let Ie=globalThis.__zod_globalConfig;function Le(e){return e&&Object.assign(Ie,e),Ie}function Re(){let e=this._zod;return e.message??=JSON.stringify(e.def,n,2),e.message}function ze(e){this._zod.message=e}let Be={get:Re,set:ze,enumerable:!0,configurable:!0},Ve={value:void 0,enumerable:!1},He=/* @__PURE__ */ new WeakSet([Object.prototype,Error.prototype]),Ue=/* @__PURE__ */ P(`$ZodError`,(e,t)=>{e.name=`$ZodError`,Ve.value=t,Object.defineProperty(e,"issues",Ve),Ve.value=void 0,Object.defineProperty(e,"message",Be);let n=Object.getPrototypeOf(e);He.has(n)||(He.add(n),Object.defineProperty(n,"toString",{configurable:!0,enumerable:!1,get(){let e=()=>this.message;return Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0})}}))});function We(e,t,n){return Object.prototype.hasOwnProperty.call(e,t)||(t===`__proto__`?Object.defineProperty(e,t,{value:n(),writable:!0,enumerable:!0,configurable:!0}):e[t]=n()),e[t]}function Ge(e,t=e=>e.message){let n={},r=[];for(let i of e.issues)i.path.length>0?We(n,i.path[0],()=>[]).push(t(i)):r.push(t(i));return{formErrors:r,fieldErrors:n}}function Ke(e,t=e=>e.message){let n={_errors:[]},r=(e,i=[])=>{for(let a of e.issues)if(a.code===`invalid_union`&&a.errors.length)a.errors.map(e=>r({issues:e},[...i,...a.path]));else if(a.code===`invalid_key`)r({issues:a.issues},[...i,...a.path]);else if(a.code===`invalid_element`)r({issues:a.issues},[...i,...a.path]);else{let e=[...i,...a.path];if(e.length===0)n._errors.push(t(a));else{let r=n,i=0;for(;i<e.length;){let n=e[i],o=i===e.length-1;if(n===`_errors`){o&&r._errors.push(t(a)),i++;continue}Object.prototype.hasOwnProperty.call(r,n)||Object.defineProperty(r,n,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});let s=r[n];o&&s._errors.push(t(a)),r=s,i++}}}};return r(e),n}function qe(e,t){return{callee:t?.callee??e,Err:t?.Err}}let Je=e=>{let t=(n,r,i,a)=>{let o=i?{...i,async:!1}:{async:!1},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise)throw new Pe;if(s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>pe(e,o,Le())));throw v(n,a?.callee??t),n}return s.value};return t},Ye=e=>{let t=async(n,r,i,a)=>{let o=i?{...i,async:!0}:{async:!0},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise&&(s=await s),s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>pe(e,o,Le())));throw v(n,a?.callee??t),n}return s.value};return t},Xe=e=>(t,n,r)=>{let i=r?{...r,async:!1}:{async:!1},a=t._zod.run({value:n,issues:[]},i);if(a instanceof Promise)throw new Pe;return a.issues.length?Ze(e,a.issues,i):{success:!0,data:a.value}};function Ze(e,t,n){let r;return{success:!1,get error(){return r||(r=new e(t.map(e=>pe(e,n,Le()))),t=void 0,n=void 0),r},set error(e){r=e,t=void 0,n=void 0}}}let Qe=e=>async(t,n,r)=>{let i=r?{...r,async:!0}:{async:!0},a=t._zod.run({value:n,issues:[]},i);return a instanceof Promise&&(a=await a),a.issues.length?Ze(e,a.issues,i):{success:!0,data:a.value}},$e=/* @__PURE__ */ Symbol.for(`zod.compile.invalid`),et=/* @__PURE__ */ Symbol.for(`zod.compile.fallback`),tt=((e,t,n)=>{let r=e._zod.bag.validator;if(r!==void 0){if(r(t)!==$e)return!0;if(r.definite===!0&&n===void 0)return!1}return nt(e,t,n)});function nt(e,t,n){let r=n?{...n,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},i=e._zod.bag.fallbackRun,a;if(i?(r[et]=!0,a=i({value:t,issues:[]},r)):a=e._zod.run({value:t,issues:[]},r),a instanceof Promise)throw new Pe;return a.issues.length===0}let rt=async(e,t,n)=>{let r=n?{...n,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},i=e._zod.run({value:t,issues:[]},r);return i instanceof Promise&&(i=await i),i.issues.length===0},it=e=>{let t=Je(e),n=(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return t(e,r,o,qe(n,a))};return n},at=e=>{let t=Je(e),n=(e,r,i,a)=>t(e,r,i,qe(n,a));return n},ot=e=>{let t=Ye(e),n=async(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return await t(e,r,o,qe(n,a))};return n},st=e=>{let t=Ye(e),n=async(e,r,i,a)=>await t(e,r,i,qe(n,a));return n},ct=e=>(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return Xe(e)(t,n,i)},lt=e=>(t,n,r)=>Xe(e)(t,n,r),ut=e=>async(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return Qe(e)(t,n,i)},dt=e=>async(t,n,r)=>Qe(e)(t,n,r),ft=/^[cC][0-9a-z]{6,}$/,pt=/^[0-9a-z]+$/,mt=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,ht=/^[0-9a-vA-V]{20}$/,gt=/^[A-Za-z0-9]{27}$/,_t=/^[a-zA-Z0-9_-]{21}$/;function vt(e){return RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}let yt=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,bt=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,xt=e=>e?RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,St=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;function Ct(){return/* @__PURE__ */ RegExp(`^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`,`u`)}let wt=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Tt=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Et=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Dt=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Ot=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,kt=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,At=/^https?$/,jt=/^\+[1-9]\d{6,14}$/,Mt=`(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;function Nt(e){return RegExp(`^${e}$`)}let Pt=/*@__PURE__*/ Nt(Mt);function Ft(e){let t=`(?:[01]\\d|2[0-3]):[0-5]\\d`;return typeof e.precision==`number`?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}function It(e){return RegExp(`^${Ft(e)}$`)}function Lt(e){let t=[`Z`];e.offset&&t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);let n=`${Ft({precision:e.precision,seconds:!0})}(?:${t.join(`|`)})`,r=e.local?`${n}|${Ft({precision:e.precision})}`:n;return RegExp(`^${Mt}T(?:${r})$`)}let Rt=/^[\s\S]{0,}$/,zt=/^-?\d+(?:\.\d+)?$/,Bt=/^(?:true|false)$/i,Vt=/^[^A-Z]*$/,Ht=/^[^a-z]*$/,Ut=/*@__PURE__*/ P(`$ZodCheck`,(e,t)=>{var n;e._zod??={},e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),Wt=e=>{let t=e.value;return!a(t)&&t.length!==void 0},Gt={number:`number`,bigint:`bigint`,object:`date`},Kt=/*@__PURE__*/ P(`$ZodCheckLessThan`,(e,t)=>{Ut.init(e,t);let n=Gt[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value<=t.value:r.value<t.value)||r.issues.push({origin:Gt[typeof r.value]??n,code:`too_big`,maximum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),qt=/*@__PURE__*/ P(`$ZodCheckGreaterThan`,(e,t)=>{Ut.init(e,t);let n=Gt[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value>=t.value:r.value>t.value)||r.issues.push({origin:Gt[typeof r.value]??n,code:`too_small`,minimum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),Jt=/*@__PURE__*/ P(`$ZodCheckMultipleOf`,(e,t)=>{Ut.init(e,t),e._zod.check=n=>{if(typeof n.value!=typeof t.value)throw Error(`Cannot mix number and bigint in multiple_of check.`);(typeof n.value==`bigint`?t.value!==BigInt(0)&&n.value%t.value===BigInt(0):s(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,code:`not_multiple_of`,divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),Yt=/*@__PURE__*/ P(`$ZodCheckNumberFormat`,(e,t)=>{Ut.init(e,t),t.format=t.format||`float64`;let n=t.format?.includes(`int`),r=n?`int`:`number`,[i,a]=k[t.format];e._zod.check=o=>{let s=o.value;if(n){if(!Number.isInteger(s)){o.issues.push({expected:r,format:t.format,code:`invalid_type`,continue:!1,input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?o.issues.push({input:s,code:`too_big`,maximum:2**53-1,note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort}):o.issues.push({input:s,code:`too_small`,minimum:-(2**53-1),note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort});return}}s<i&&o.issues.push({origin:`number`,input:s,code:`too_small`,minimum:i,inclusive:!0,inst:e,continue:!t.abort}),s>a&&o.issues.push({origin:`number`,input:s,code:`too_big`,maximum:a,inclusive:!0,inst:e,continue:!t.abort})}}),Xt=/*@__PURE__*/ P(`$ZodCheckMaxLength`,(e,t)=>{var n;Ut.init(e,t),(n=e._zod.def).when??(n.when=Wt),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>t.maximum?he(r):i)<=t.maximum)return;let a=ge(r);n.issues.push({origin:a,code:`too_big`,maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Zt=/*@__PURE__*/ P(`$ZodCheckMinLength`,(e,t)=>{var n;Ut.init(e,t),(n=e._zod.def).when??(n.when=Wt),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>=t.minimum&&i<t.minimum*2?he(r):i)>=t.minimum)return;let a=ge(r);n.issues.push({origin:a,code:`too_small`,minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Qt=/*@__PURE__*/ P(`$ZodCheckLengthEquals`,(e,t)=>{var n;Ut.init(e,t),(n=e._zod.def).when??(n.when=Wt),e._zod.check=n=>{let r=n.value,i=r.length,a=typeof r==`string`&&i>=t.length&&i<=t.length*2?he(r):i;if(a===t.length)return;let o=ge(r),s=a>t.length;n.issues.push({origin:o,...s?{code:`too_big`,maximum:t.length}:{code:`too_small`,minimum:t.length},inclusive:!0,exact:!0,input:n.value,inst:e,continue:!t.abort})}}),$t=/*@__PURE__*/ P(`$ZodCheckStringFormat`,(e,t)=>{var n,r;Ut.init(e,t),t.pattern?(n=e._zod).check??(n.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:t.format,input:n.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})}):(r=e._zod).check??(r.check=()=>{})}),en=/*@__PURE__*/ P(`$ZodCheckRegex`,(e,t)=>{$t.init(e,t),e._zod.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:`regex`,input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),tn=/*@__PURE__*/ P(`$ZodCheckLowerCase`,(e,t)=>{t.pattern??=Vt,$t.init(e,t)}),nn=/*@__PURE__*/ P(`$ZodCheckUpperCase`,(e,t)=>{t.pattern??=Ht,$t.init(e,t)}),rn=/*@__PURE__*/ P(`$ZodCheckIncludes`,(e,t)=>{Ut.init(e,t);let n=w(t.includes);t.pattern=new RegExp(typeof t.position==`number`?`^.{${t.position},}${n}`:n),e._zod.check=n=>{n.value.includes(t.includes,t.position)||n.issues.push({origin:`string`,code:`invalid_format`,format:`includes`,includes:t.includes,input:n.value,inst:e,continue:!t.abort})}}),an=/*@__PURE__*/ P(`$ZodCheckStartsWith`,(e,t)=>{Ut.init(e,t);let n=RegExp(`^${w(t.prefix)}.*`);t.pattern??=n,e._zod.check=n=>{n.value.startsWith(t.prefix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`starts_with`,prefix:t.prefix,input:n.value,inst:e,continue:!t.abort})}}),on=/*@__PURE__*/ P(`$ZodCheckEndsWith`,(e,t)=>{Ut.init(e,t);let n=RegExp(`.*${w(t.suffix)}$`);t.pattern??=n,e._zod.check=n=>{n.value.endsWith(t.suffix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`ends_with`,suffix:t.suffix,input:n.value,inst:e,continue:!t.abort})}}),sn=/*@__PURE__*/ P(`$ZodCheckOverwrite`,(e,t)=>{Ut.init(e,t),e._zod.check=e=>{e.value=t.tx(e.value)}});var cn=class{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{--this.indent}}write(e){if(typeof e==`function`){e(this,{execution:`sync`}),e(this,{execution:`async`});return}let t=e.split(`
`).filter(e=>e),n=Math.min(...t.map(e=>e.length-e.trimStart().length)),r=t.map(e=>e.slice(n)).map(e=>` `.repeat(this.indent*2)+e);for(let e of r)this.content.push(e)}compile(){let e=Function,t=this?.content??[``];return new e(...Object.keys(this.closed),`return function (${this.args.join(`, `)}) {\n${t.join(`
`)}\n};`)(...Object.values(this.closed))}};let ln={major:4,minor:6,patch:7},F=/*@__PURE__*/ P(`$ZodType`,(e,t)=>{var n;e??={},e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=ln;let r=e._zod.def.checks,i=e._zod.traits.has(`$ZodCheck`)?[e,...r??[]]:r?.length?[...r]:[];for(let t of i)for(let n of t._zod.onattach)n(e);if(i.length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let t=(t,n,r)=>{if(t.memo)return t;let i=se(t),a;for(let o of n){if(o._zod.def.when){if(ce(t)||!o._zod.def.when(t))continue}else if(i)continue;let n=t.issues.length,s=o._zod.check(t);if(s instanceof Promise&&r?.async===!1)throw new Pe;if(a||s instanceof Promise)a=(a??Promise.resolve()).then(async()=>{await s,t.issues.length!==n&&(fe(t.issues,n,e),i||=se(t,n))});else{if(t.issues.length===n)continue;fe(t.issues,n,e),i||=se(t,n)}}return a?a.then(()=>t):t},n=(n,r,a)=>{if(se(n))return n.aborted=!0,n;let o=t(r,i,a);if(o instanceof Promise){if(a.async===!1)throw new Pe;return o.then(t=>e._zod.parse(t,a))}return e._zod.parse(o,a)};e._zod.run=(r,a)=>{if(a.skipChecks)return e._zod.parse(r,a);if(a.direction===`backward`){let t=e._zod.parse({value:r.value,issues:[]},{...a,skipChecks:!0});return t instanceof Promise?t.then(e=>n(e,r,a)):n(t,r,a)}let o=e._zod.parse(r,a);if(o instanceof Promise){if(a.async===!1)throw new Pe;return o.then(e=>t(e,i,a))}return t(o,i,a)}}},{get"~standard"(){return xe(this,`~standard`,fn(this))},set"~standard"(e){be(this,`~standard`,e)}}),un=(e,t)=>e.issues.length?{issues:e.issues.map(e=>pe(e,t,Le()))}:{value:e.value};async function dn(e,t){let n={async:!0};return un(await e._zod.run({value:t,issues:[]},n),n)}function fn(e){return{validate:t=>{let n={async:!1};try{let r=e._zod.run({value:t,issues:[]},n);if(!(r instanceof Promise))return un(r,n)}catch{}return dn(e,t)},vendor:`zod`,version:1}}let pn=/*@__PURE__*/ P(`$ZodString`,(e,t)=>{F.init(e,t),e._zod.pattern=t.pattern??Rt,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value==`string`||n.issues.push({expected:`string`,code:`invalid_type`,input:n.value,inst:e}),n}}),I=/*@__PURE__*/ P(`$ZodStringFormat`,(e,t)=>{$t.init(e,t),pn.init(e,t)}),mn=/*@__PURE__*/ P(`$ZodGUID`,(e,t)=>{t.pattern??=bt,I.init(e,t)}),hn=/*@__PURE__*/ P(`$ZodUUID`,(e,t)=>{if(t.version){let e={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(e===void 0)throw Error(`Invalid UUID version: "${t.version}"`);t.pattern??=xt(e)}else t.pattern??=xt();I.init(e,t)}),gn=/*@__PURE__*/ P(`$ZodEmail`,(e,t)=>{t.pattern??=St,I.init(e,t)});function _n(e){try{return typeof URL<`u`&&typeof URL.canParse==`function`?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function vn(e,t){return!(`normalize`in t)&&!(`hostname`in t)&&!(`protocol`in t)?_n(e)||2:yn(e,t)}function yn(e,t){if(!t.normalize&&t.protocol?.source===At.source&&!/^https?:\/\//i.test(e))return 1;try{if(typeof URL<`u`){let t=URL;if(typeof t.parse==`function`)return t.parse(e)??2}return new URL(e)}catch{return 2}}let bn=/[\t\n\r]/g;function xn(e){return e.replace(bn,``)}function Sn(e,t){return t.lastIndex=0,t.test(e.hostname)}function Cn(e,t){return t.lastIndex=0,t.test(e.protocol.endsWith(`:`)?e.protocol.slice(0,-1):e.protocol)}let wn=/*@__PURE__*/ P(`$ZodURL`,(e,t)=>{I.init(e,t),e._zod.check=n=>{try{let r=n.value.trim(),i=vn(r,t);if(i===1){n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid URL format`,input:n.value,inst:e,continue:!t.abort});return}if(i===2){n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort});return}if(i===!0){n.value=xn(r);return}t.hostname&&!Sn(i,t.hostname)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid hostname`,pattern:t.hostname.source,input:n.value,inst:e,continue:!t.abort}),t.protocol&&!Cn(i,t.protocol)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid protocol`,pattern:t.protocol.source,input:n.value,inst:e,continue:!t.abort}),n.value=t.normalize?i.href:xn(r);return}catch{n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort})}}}),Tn=/*@__PURE__*/ P(`$ZodEmoji`,(e,t)=>{t.pattern??=Ct(),I.init(e,t)}),En=/*@__PURE__*/ P(`$ZodNanoID`,(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw Error(`Invalid nanoid length: ${t.length}`);t.pattern??=t.length===void 0?_t:vt(t.length),I.init(e,t)}),Dn=/*@__PURE__*/ P(`$ZodCUID`,(e,t)=>{t.pattern??=ft,I.init(e,t)}),On=/*@__PURE__*/ P(`$ZodCUID2`,(e,t)=>{t.pattern??=pt,I.init(e,t)}),kn=/*@__PURE__*/ P(`$ZodULID`,(e,t)=>{t.pattern??=mt,I.init(e,t)}),An=/*@__PURE__*/ P(`$ZodXID`,(e,t)=>{t.pattern??=ht,I.init(e,t)}),jn=/*@__PURE__*/ P(`$ZodKSUID`,(e,t)=>{t.pattern??=gt,I.init(e,t)}),Mn=/*@__PURE__*/ P(`$ZodISODateTime`,(e,t)=>{t.pattern??=Lt(t),I.init(e,t)}),Nn=/*@__PURE__*/ P(`$ZodISODate`,(e,t)=>{t.pattern??=Pt,I.init(e,t)}),Pn=/*@__PURE__*/ P(`$ZodISOTime`,(e,t)=>{t.pattern??=It(t),I.init(e,t)}),Fn=/*@__PURE__*/ P(`$ZodISODuration`,(e,t)=>{t.pattern??=yt,I.init(e,t)}),In=/*@__PURE__*/ P(`$ZodIPv4`,(e,t)=>{t.pattern??=wt,I.init(e,t)}),Ln=/^[0-9a-fA-F:.]+$/;function Rn(e){return Ln.test(e)?_n(`http://[${e}]`):!1}let zn=/*@__PURE__*/ P(`$ZodIPv6`,(e,t)=>{t.pattern??=Tt,I.init(e,t),e._zod.check=n=>{Rn(n.value)||n.issues.push({code:`invalid_format`,format:`ipv6`,input:n.value,inst:e,continue:!t.abort})}}),Bn=/*@__PURE__*/ P(`$ZodCIDRv4`,(e,t)=>{t.pattern??=Et,I.init(e,t)});function Vn(e){let t=e.split(`/`);if(t.length!==2)return!1;let[n,r]=t;if(!r)return!1;let i=Number(r);return`${i}`!==r||i<0||i>128?!1:Rn(n)}let Hn=/*@__PURE__*/ P(`$ZodCIDRv6`,(e,t)=>{t.pattern??=Dt,I.init(e,t),e._zod.check=n=>{Vn(n.value)||n.issues.push({code:`invalid_format`,format:`cidrv6`,input:n.value,inst:e,continue:!t.abort})}});function Un(e){if(e===``)return!0;if(/\s/.test(e)||e.length%4!=0)return!1;try{return atob(e),!0}catch{return!1}}let Wn=/^[0-9a-zA-Z+/]*={0,2}$/,Gn=/*@__PURE__*/ P(`$ZodBase64`,(e,t)=>{t.pattern??=Wn,I.init(e,t),e._zod.check=n=>{Un(n.value)||n.issues.push({code:`invalid_format`,format:`base64`,input:n.value,inst:e,continue:!t.abort})}}),Kn=/^[A-Za-z0-9_-]*$/;function qn(e){if(!Kn.test(e))return!1;let t=e.replace(/[-_]/g,e=>e===`-`?`+`:`/`);return Un(t.padEnd(Math.ceil(t.length/4)*4,`=`))}let Jn=/*@__PURE__*/ P(`$ZodBase64URL`,(e,t)=>{t.pattern??=Kn,I.init(e,t),e._zod.check=n=>{qn(n.value)||n.issues.push({code:`invalid_format`,format:`base64url`,input:n.value,inst:e,continue:!t.abort})}}),Yn=/*@__PURE__*/ P(`$ZodE164`,(e,t)=>{t.pattern??=jt,I.init(e,t)});function Xn(e,t=null){try{let n=e.split(`.`);if(n.length!==3)return!1;let[r]=n;if(!r)return!1;let i=JSON.parse(atob(r));return!(`typ`in i&&i?.typ!==`JWT`||!i.alg||t&&(!(`alg`in i)||i.alg!==t))}catch{return!1}}let Zn=/*@__PURE__*/ P(`$ZodJWT`,(e,t)=>{I.init(e,t),e._zod.check=n=>{Xn(n.value,t.alg)||n.issues.push({code:`invalid_format`,format:`jwt`,input:n.value,inst:e,continue:!t.abort})}}),Qn=/*@__PURE__*/ P(`$ZodNumber`,(e,t)=>{F.init(e,t),e._zod.pattern=zt,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=Number(n.value)}catch{}let i=n.value;if(typeof i==`number`&&!Number.isNaN(i)&&Number.isFinite(i))return n;let a=typeof i==`number`?Number.isNaN(i)?`NaN`:Number.isFinite(i)?void 0:String(i):void 0;return n.issues.push({expected:`number`,code:`invalid_type`,input:i,inst:e,...a?{received:a}:{}}),n}}),$n=/*@__PURE__*/ P(`$ZodNumberFormat`,(e,t)=>{Yt.init(e,t),Qn.init(e,t)}),er=/*@__PURE__*/ P(`$ZodBoolean`,(e,t)=>{F.init(e,t),e._zod.pattern=Bt,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=!!n.value}catch{}let i=n.value;return typeof i==`boolean`||n.issues.push({expected:`boolean`,code:`invalid_type`,input:i,inst:e}),n}}),tr=/*@__PURE__*/ P(`$ZodUnknown`,(e,t)=>{F.init(e,t),e._zod.parse=e=>e}),nr=/*@__PURE__*/ P(`$ZodNever`,(e,t)=>{F.init(e,t),e._zod.parse=(t,n)=>(t.issues.push({expected:`never`,code:`invalid_type`,input:t.value,inst:e}),t)});function rr(e,t){let n=de(e._zod.def.checks);if(!n.length)return;let r=Math.min(...n.map(e=>e[0])),i=e._zod.parse;e._zod.parse=(n,a)=>{let o=t(n.value);if(o>r&&!a?.skipChecks&&a?.direction!==`backward`){for(let[t,r]of de(e._zod.def.checks))if(o>t&&r._zod.def.when(n)){let t=n.issues.length;return r._zod.check(n),n.issues[t].continue=!1,fe(n.issues,t,e),n}}return i(n,a)}}let ir=e=>Array.isArray(e)?e.length:-1;function ar(e,t,n){e.issues.length&&t.issues.push(...le(n,e.issues)),t.value[n]=e.value}let or=/*@__PURE__*/ P(`$ZodArray`,(e,t)=>{F.init(e,t);let n=Ie.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!Array.isArray(a))return r.issues.push({expected:`array`,code:`invalid_type`,input:a,inst:e}),r;r.value=n?n.alloc(e,r,Array(a.length),i):Array(a.length);let o=[],s=i?.abortEarly;for(let e=0;e<a.length;e++){let n=a[e],c=t.element._zod.run({value:n,issues:[]},i);if(c instanceof Promise)o.push(c.then(t=>ar(t,r,e)));else if(ar(c,r,e),s&&c.issues.length!==0&&se(c))break}return o.length?Promise.all(o).then(()=>r):r},rr(e,ir)});function sr(e,t,n,r,i,a){let o=n in r,s=a===`optional`;if(o||!s||i!==`optional`){if(e.issues.length){if(i!==void 0&&s&&!o)return;t.issues.push(...le(n,e.issues))}!o&&i===void 0?e.issues.length||t.issues.push({code:`invalid_type`,expected:`nonoptional`,input:void 0,path:[n]}):e.value===void 0?(o||i===`defaulted`&&!s)&&(t.value[n]=void 0):t.value[n]=e.value}}let cr=[];function lr(e){let t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),r=n.length?n:cr,i=r.length?[...t,...r]:t;for(let t of i)if(!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);let a=O(e.shape);return{...e,allKeys:i,symbolKeys:r,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(a)}}function ur(e,t,n,r,i,a,o){let s=[],c=i.keySet,l=i.catchall._zod,u=l.def.type,d=l.optin,f=l.optout,p=0;for(let i in t){if(o&&n.issues.length!==p){if(se(n,p))break;p=n.issues.length}if(c.has(i))continue;if(i===`__proto__`){u===`never`&&s.push(i);continue}if(u===`never`){s.push(i);continue}let a=l.run({value:t[i],issues:[]},r);a instanceof Promise?e.push(a.then(e=>sr(e,n,i,t,d,f))):sr(a,n,i,t,d,f)}return s.length&&n.issues.push({code:`unrecognized_keys`,keys:s,input:t,inst:a,continue:!0}),e.length?Promise.all(e).then(()=>n):n}let dr=/*@__PURE__*/ P(`$ZodObject`,(e,t)=>{F.init(e,t);let n=Object.getOwnPropertyDescriptor(t,`shape`),r=n?.get?n.get.raw:t.shape??{};if(r){let e=()=>{let n={...r};return Object.defineProperty(t,"shape",{value:n}),e.raw=n,n};e.raw=r,Object.defineProperty(t,"shape",{get:e})}let a=i(()=>lr(t));N(e,`propValues`,e=>{let t=e.def.shape,n={};for(let e in t){let r=t[e]._zod;if(r.values){Object.prototype.hasOwnProperty.call(n,e)||c(n,e,/* @__PURE__ */ new Set);for(let t of r.values)n[e].add(t);r.optin!==void 0&&n[e].add(void 0)}}return n});let o=y,s=t.catchall,l,u=Ie.memoizer;u?.attach(e),e._zod.parse=(t,n)=>{l??=a.value;let r=t.value;if(!o(r))return t.issues.push({expected:`object`,code:`invalid_type`,input:r,inst:e}),t;t.value=u?u.alloc(e,t,{},n):{};let i=[],c=l.shape,d=n?.abortEarly,f=t.issues.length;for(let e of l.allKeys){if(d&&t.issues.length!==f){if(se(t,f))break;f=t.issues.length}if(e===`__proto__`)continue;let a=c[e],o=a._zod.optin,s=a._zod.optout,l=a._zod.run({value:r[e],issues:[]},n);l instanceof Promise?i.push(l.then(n=>sr(n,t,e,r,o,s))):sr(l,t,e,r,o,s)}return s?ur(i,r,t,n,a.value,e,d===!0):i.length?Promise.all(i).then(()=>t):t}}),fr=/*@__PURE__*/ P(`$ZodObjectJIT`,(e,t)=>{dr.init(e,t);let n=e._zod.parse,r=i(()=>lr(t)),a=Ie.memoizer,o=t=>{let n=r.value,i=n.symbolKeys,o=new cn([`payload`,`ctx`],{shape:t,inst:e,memo:a,syms:i}),s=e=>`shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,c=(e,t)=>`
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;o.write(`const input = payload.value;`);let l=Object.create(null),u=0;for(let e of n.allKeys)l[e]=`key_${u++}`;o.write(a?`const newResult = memo.alloc(inst, payload, {}, ctx);`:`const newResult = {};`);for(let e of n.allKeys){if(e===`__proto__`)continue;let n=l[e],r=typeof e==`symbol`?`syms[${i.indexOf(e)}]`:g(e),a=`${r} in input`,u=t[e],d=u?._zod?.optin,f=d!==void 0,p=u?._zod?.optout===`optional`;if(o.write(`const ${n} = ${s(r)};`),f&&p){let e=d===`optional`?`${n}_present`:`${n}.value !== undefined || ${n}_present`;o.write(`
        const ${n}_present = ${a};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n,r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `)}else f?(o.write(`
        if (${n}.issues.length) {${c(n,r)}
        }
      `),d===`defaulted`?o.write(`newResult[${r}] = ${n}.value;`):o.write(`
        if (${n}.value !== undefined || ${a}) {
          newResult[${r}] = ${n}.value;
        }
      `)):o.write(`
        const ${n}_present = ${a};
        if (${n}.issues.length) {${c(n,r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `)}return o.write(`payload.value = newResult;`),o.write(`return payload;`),o.compile()},s,c=y,l=!Ie.jitless,u=l&&b.value,d=t.catchall,f;e._zod.parse=(i,a)=>{f??=r.value;let p=i.value;return c(p)?l&&u&&a?.async===!1&&a.jitless!==!0?(s||=o(t.shape),i=s(i,a),d?ur([],p,i,a,f,e,a?.abortEarly===!0):i):n(i,a):(i.issues.push({expected:`object`,code:`invalid_type`,input:p,inst:e}),i)}});function pr(e,t,n,r){for(let n of e)if(n.issues.length===0)return t.value=n.value,t;let i=e.filter(e=>!se(e));return i.length===1?(t.value=i[0].value,i[0]):(t.issues.push({code:`invalid_union`,input:t.value,inst:n,errors:e.map(e=>e.issues.map(e=>pe(e,r,Le())))}),t)}let mr=/*@__PURE__*/ P(`$ZodUnion`,(e,t)=>{F.init(e,t),N(e,`optin`,e=>e.def.options.some(e=>e._zod.optin===`defaulted`)?`defaulted`:e.def.options.some(e=>e._zod.optin!==void 0)?`optional`:void 0),N(e,`optout`,e=>e.def.options.some(e=>e._zod.optout===`optional`)?`optional`:void 0),N(e,`values`,e=>{if(e.def.options.every(e=>e._zod.values))return new Set(e.def.options.flatMap(e=>Array.from(e._zod.values)))}),N(e,`pattern`,e=>{if(e.def.options.every(e=>e._zod.pattern)){let t=e.def.options.map(e=>e._zod.pattern);return RegExp(`^(${t.map(e=>o(e.source)).join(`|`)})$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(r,i)=>{if(n)return n(r,i);let a=!1,o=[];for(let e of t.options){let t=e._zod.run({value:r.value,issues:[]},i);if(t instanceof Promise)o.push(t),a=!0;else{if(t.issues.length===0)return t;o.push(t)}}return a?Promise.all(o).then(t=>pr(t,r,e,i)):pr(o,r,e,i)}});function hr(e){let t=/* @__PURE__ */ new Map;for(let n of e.options){let r=n._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);for(let e of r)if(t.has(e)){if(e!==void 0)throw Error(`Duplicate discriminator value "${String(e)}"`);t.set(e,null)}else t.set(e,n)}return t}let gr=/*@__PURE__*/ P(`$ZodDiscriminatedUnion`,(e,t)=>{t.inclusive=!1,mr.init(e,t);let n=e._zod.parse;N(e,`propValues`,e=>{let t={},n=0;for(let r of e.def.options){let i=r._zod.propValues;if(!i||Object.keys(i).length===0)throw Error(`Invalid discriminated union option at index "${e.def.options.indexOf(r)}"`);i[e.def.discriminator]?.has(void 0)&&n++;for(let[e,n]of Object.entries(i)){Object.prototype.hasOwnProperty.call(t,e)||c(t,e,/* @__PURE__ */ new Set);for(let r of n)t[e].add(r)}}return!e.def.unionFallback&&n>1&&t[e.def.discriminator]?.delete(void 0),t}),t.options.forEach((e,n)=>{let r=l(e._zod.def);if(r&&!Object.prototype.hasOwnProperty.call(r,t.discriminator))throw Error(`Invalid discriminated union option at index "${n}"`)});let r=i(()=>hr(t));e._zod.parse=(i,a)=>{let o=i.value;if(!y(o))return i.issues.push({code:`invalid_type`,expected:`object`,input:o,inst:e}),i;let s=o?.[t.discriminator],c=r.value.get(s);return c&&(s!==void 0||a.direction!==`backward`)?c._zod.run(i,a):t.unionFallback||a.direction===`backward`?n(i,a):(i.issues.push({code:`invalid_union`,errors:[],note:`No matching discriminator`,discriminator:t.discriminator,options:Array.from(r.value.keys()).filter(e=>r.value.get(e)!==null),input:o,path:[t.discriminator],inst:e}),i)}}),_r=/*@__PURE__*/ P(`$ZodIntersection`,(e,t)=>{F.init(e,t),e._zod.parse=(e,n)=>{let r=e.value,i=t.left._zod.run({value:r,issues:[]},n),a=t.right._zod.run({value:r,issues:[]},n);return i instanceof Promise||a instanceof Promise?Promise.all([i,a]).then(([t,n])=>yr(e,t,n)):yr(e,i,a)}});function vr(e,t){if(e===t||e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e};if(x(e)&&x(t)){let n=Object.keys(t),r=Object.keys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};Object.prototype.hasOwnProperty.call(i,`__proto__`)&&delete i.__proto__;for(let n of r){if(n===`__proto__`)continue;let r=vr(e[n],t[n]);if(!r.valid)return{valid:!1,mergeErrorPath:[n,...r.mergeErrorPath]};i[n]=r.data}return{valid:!0,data:i}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=t[r],o=vr(i,a);if(!o.valid)return{valid:!1,mergeErrorPath:[r,...o.mergeErrorPath]};n.push(o.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function yr(e,t,n){let r=/* @__PURE__ */ new Map,i,a=/* @__PURE__ */ new Map,o=(e,t)=>{let n;if(e.code===`unrecognized_keys`&&!e.path?.length)i??=e,n=e.keys;else if(e.code===`invalid_key`&&e.origin===`record`&&e.path?.length===1){let t=String(e.path[0]);a.has(t)||a.set(t,e),n=[t]}else return!1;for(let e of n)r.has(e)||r.set(e,{}),r.get(e)[t]=!0;return!0};for(let n of t.issues)o(n,`l`)||e.issues.push(n);for(let t of n.issues)o(t,`r`)||e.issues.push(t);let s=[...r].filter(([,e])=>e.l&&e.r).map(([e])=>e);if(s.length){let t=i?s.filter(e=>i.keys.includes(e)):[];t.length&&e.issues.push({...i,keys:t});for(let n of s)!t.includes(n)&&a.has(n)&&e.issues.push(a.get(n))}let c=vr(t.value,n.value);if(!c.valid){if(se(e))return e;throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}let br=/*@__PURE__*/ P(`$ZodTuple`,(e,t)=>{F.init(e,t);let n=t.items,r=Ie.memoizer;r?.attach(e),e._zod.parse=(i,a)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push({input:o,inst:e,expected:`tuple`,code:`invalid_type`}),i;i.value=r?r.alloc(e,i,[],a):[];let s=[],c=xr(n,`optin`),l=xr(n,`optout`);if(!t.rest){if(o.length<c)return i.issues.push({code:`too_small`,minimum:c,inclusive:!0,input:o,inst:e,origin:`array`}),i;o.length>n.length&&i.issues.push({code:`too_big`,maximum:n.length,inclusive:!0,input:o,inst:e,origin:`array`})}let u=Array(n.length),d=t.rest?a?.abortEarly:void 0,f=!1;for(let e=0;e<n.length;e++){let t=n[e]._zod.run({value:o[e],issues:[]},a);t instanceof Promise?s.push(t.then(t=>{u[e]=t})):(u[e]=t,d&&!f&&t.issues.length&&(f=se(t)))}if(t.rest&&!f){let e=n.length-1,r=o.slice(n.length),c=i.issues.length;for(let n of r){if(d&&i.issues.length!==c){if(se(i,c))break;c=i.issues.length}e++;let r=t.rest._zod.run({value:n,issues:[]},a);r instanceof Promise?s.push(r.then(t=>Sr(t,i,e))):Sr(r,i,e)}}return s.length?Promise.all(s).then(()=>Cr(u,i,n,o,l)):Cr(u,i,n,o,l)}});function xr(e,t){for(let n=e.length-1;n>=0;n--)if(!(t===`optin`?e[n]._zod.optin!==void 0:e[n]._zod.optout===`optional`))return n+1;return 0}function Sr(e,t,n){e.issues.length&&t.issues.push(...le(n,e.issues)),t.value[n]=e.value}function Cr(e,t,n,r,i){for(let a=0;a<n.length;a++){let o=e[a],s=a<r.length;if(!s&&a>=i&&n[a]._zod.optin===`optional`){t.value.length=a;break}if(o.issues.length){if(!s&&a>=i){t.value.length=a;break}t.issues.push(...le(a,o.issues))}t.value[a]=o.value}for(let e=t.value.length-1;e>=r.length&&n[e]._zod.optout===`optional`&&t.value[e]===void 0;e--)t.value.length=e;return t}let wr=/*@__PURE__*/ P(`$ZodEnum`,(t,n)=>{F.init(t,n);let r=e(n.entries),i=new Set(r);t._zod.values=i,N(t,`pattern`,t=>{let n=e(t.def.entries).filter(e=>C.has(typeof e));return RegExp(n.length?`^(${n.map(e=>w(e.toString())).join(`|`)})$`:`^[^\\s\\S]$`)}),t._zod.parse=(e,n)=>{let a=e.value;return i.has(a)||e.issues.push({code:`invalid_value`,values:r,input:a,inst:t}),e}}),Tr=/*@__PURE__*/ P(`$ZodLiteral`,(e,t)=>{F.init(e,t);let n=new Set(t.values);e._zod.values=n,N(e,`pattern`,e=>{let t=e.def.values;return RegExp(t.length?`^(${t.map(e=>typeof e==`string`?w(e):e?w(e.toString()):String(e)).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(r,i)=>{let a=r.value;return n.has(a)||r.issues.push({code:`invalid_value`,values:t.values,input:a,inst:e}),r}}),Er=/*@__PURE__*/ P(`$ZodTransform`,(e,t)=>{F.init(e,t),e._zod.optin=`optional`,Ie.memoizer?.guard(e),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new Fe(e.constructor.name);let i=t.transform(n.value,n);if(r.async)return(i instanceof Promise?i:Promise.resolve(i)).then(e=>(n.value=e,n));if(i instanceof Promise)throw new Pe;return n.value=i,n}});function Dr(e,t){return e.value=t.issues.length?void 0:t.value,e}let Or=/*@__PURE__*/ P(`$ZodOptional`,(e,t)=>{F.init(e,t),N(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),e._zod.optout=`optional`,N(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?/* @__PURE__ */ new Set([...t,void 0]):void 0}),N(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${o(t.source)})?$`):void 0}),e._zod.parse=(e,n)=>{if(e.value===void 0){if(t.innerType._zod.optin!==`defaulted`)return e;let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(t=>Dr(e,t)):Dr(e,r)}return t.innerType._zod.run(e,n)}}),kr=/*@__PURE__*/ P(`$ZodExactOptional`,(e,t)=>{Or.init(e,t),N(e,`values`,e=>e.def.innerType._zod.values),N(e,`pattern`,e=>e.def.innerType._zod.pattern),e._zod.parse=(e,n)=>t.innerType._zod.run(e,n)}),Ar=/*@__PURE__*/ P(`$ZodNullable`,(e,t)=>{F.init(e,t),N(e,`optin`,e=>e.def.innerType._zod.optin),N(e,`optout`,e=>e.def.innerType._zod.optout),N(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${o(t.source)}|null)$`):void 0}),N(e,`values`,e=>e.def.innerType._zod.values?/* @__PURE__ */ new Set([...e.def.innerType._zod.values,null]):void 0),e._zod.parse=(e,n)=>e.value===null?e:t.innerType._zod.run(e,n)}),jr=/*@__PURE__*/ P(`$ZodDefault`,(e,t)=>{F.init(e,t),e._zod.optin=`defaulted`,N(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);if(e.value===void 0)return e.value=t.defaultValue,e;let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(e=>Mr(e,t)):Mr(r,t)}});function Mr(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}let Nr=/*@__PURE__*/ P(`$ZodPrefault`,(e,t)=>{F.init(e,t),e._zod.optin=`defaulted`,N(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>(n.direction===`backward`||e.value===void 0&&(e.value=t.defaultValue),t.innerType._zod.run(e,n))}),Pr=/*@__PURE__*/ P(`$ZodNonOptional`,(e,t)=>{F.init(e,t),N(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t].filter(e=>e!==void 0)):void 0}),e._zod.parse=(n,r)=>{let i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(t=>Fr(t,e)):Fr(i,e)}});function Fr(e,t){return!e.issues.length&&e.value===void 0&&e.issues.push({code:`invalid_type`,expected:`nonoptional`,input:e.value,inst:t}),e}function Ir(e,t,n,r){return t.issues.length?(e.value=n.catchValue({...t,value:e.value,error:{issues:t.issues.map(e=>pe(e,r,Le()))},input:e.value}),e):(e.value=t.value,t.memo&&(e.memo=!0),e)}let Lr=/*@__PURE__*/ P(`$ZodCatch`,(e,t)=>{F.init(e,t),N(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),N(e,`optout`,e=>e.def.innerType._zod.optout),N(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(r=>Ir(e,r,t,n)):Ir(e,r,t,n)}}),Rr=/*@__PURE__*/ P(`$ZodPipe`,(e,t)=>{F.init(e,t),N(e,`values`,e=>e.def.in._zod.values),N(e,`optin`,e=>e.def.in._zod.optin),N(e,`optout`,e=>e.def.out._zod.optout),N(e,`propValues`,e=>e.def.in._zod.propValues),e._zod.parse=(e,n)=>{if(n.direction===`backward`){let r=t.out._zod.run(e,n);return r instanceof Promise?r.then(e=>zr(e,t.in,n)):zr(r,t.in,n)}let r=t.in._zod.run(e,n);return r instanceof Promise?r.then(e=>zr(e,t.out,n)):zr(r,t.out,n)}});function zr(e,t,n){return e.issues.some(e=>e.code!==`unrecognized_keys`)?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues},n)}let Br=/*@__PURE__*/ P(`$ZodReadonly`,(e,t)=>{F.init(e,t),N(e,`propValues`,e=>e.def.innerType._zod.propValues),N(e,`values`,e=>e.def.innerType._zod.values),N(e,`optin`,e=>e.def.innerType?._zod?.optin),N(e,`optout`,e=>e.def.innerType?._zod?.optout),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(Vr):Vr(r)}});function Vr(e){return e.memo||(e.value=Object.freeze(e.value)),e}let Hr=/*@__PURE__*/ P(`$ZodCustom`,(e,t)=>{Ut.init(e,t),F.init(e,t),e._zod.parse=(e,t)=>e,e._zod.check=n=>{let r=n.value,i=t.fn(r);if(i instanceof Promise)return i.then(t=>Ur(t,n,r,e));Ur(i,n,r,e)}});function Ur(e,t,n,r){if(!e){let e={code:`custom`,input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(e.params=r._zod.def.params),t.issues.push(ve(e))}}var Wr=class extends Error{constructor(){super(`Cannot parse a reference cycle that closes through a transform`),this.name=`ZodCyclicError`}};let Gr=`~memo`,Kr=[];function qr(e){return typeof e==`object`&&!!e}function Jr(e){return e.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}let Yr=/*@__PURE__*/ new WeakMap;function Xr(e,t,n){let r=Yr.get(e);if(r!==void 0)return r?2:0;if(t.has(e))return 2;t.add(e);let i=0,a=e=>{if(i!==2&&e?._zod){let r=Xr(e,t,n);r>i&&(i=r)}},o=(e,r)=>{let i=0;for(let a of Reflect.ownKeys(e)){let o=Object.getOwnPropertyDescriptor(e,a);if(r&&!o.enumerable)continue;let s=o.get?1:o.value?._zod?Xr(o.value,t,n):0;s>i&&(i=s)}return i},s=e=>{e>i&&(i=e)},c=e._zod.def;switch(c.type){case`object`:{let e=l(c);s(e?o(e,!0):1),a(c.catchall);break}case`array`:a(c.element);break;case`tuple`:for(let e of c.items)a(e);a(c.rest);break;case`record`:case`map`:a(c.keyType),a(c.valueType);break;case`set`:a(c.valueType);break;case`union`:for(let e of c.options)a(e);break;case`intersection`:a(c.left),a(c.right);break;case`optional`:case`nullable`:case`default`:case`prefault`:case`catch`:case`readonly`:case`nonoptional`:case`promise`:case`success`:a(c.innerType);break;case`pipe`:a(c.in),a(c.out);break;case`function`:a(c.input),a(c.output);break;case`lazy`:{let r=c._cachedInner??(n?e._zod.innerType:void 0);s(r?Xr(r,t,!1):1);break}case`template_literal`:case`string`:case`number`:case`int`:case`boolean`:case`bigint`:case`symbol`:case`undefined`:case`null`:case`void`:case`never`:case`any`:case`unknown`:case`date`:case`nan`:case`enum`:case`literal`:case`file`:case`transform`:case`custom`:break;default:for(let e in c){let t=Object.getOwnPropertyDescriptor(c,e);if(!t||t.get)continue;let n=t.value;if(n&&typeof n==`object`){if(n._zod)a(n);else if(Array.isArray(n))for(let e of n)a(e)}}}return t.delete(e),Zr(e,i)}function Zr(e,t){return t!==1&&Yr.set(e,t===2),t}function Qr(e,t){let n=e.buckets.get(t);return n||(n=/* @__PURE__ */ new WeakMap,e.buckets.set(t,n)),n}let $r,ei=[],ti={alloc(e,t,n){let r=$r;if(!r)return n;$r=void 0;let i={value:n,issues:null};return r.set(t.value,i),ei.push(i),n},guard(e){var t;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,n=(e,n)=>{if(n.direction!==`backward`&&ri(n,e.value))throw new Wr;return t(e,n)};e._zod.parse=n,e._zod.run===t&&(e._zod.run=n)})},attach(e){var t;let n,r=!1,i,a;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,o=(s,c)=>{if(n===void 0){let i=Xr(e,/* @__PURE__ */ new Set,!1);if(i===0)return e._zod.parse=t,e._zod.run===o&&(e._zod.run=t),t(s,c);i===2||r?n=!0:r=!0}let l=s.value;if(!qr(l))return t(s,c);let u=c[Gr];u||(u={buckets:/* @__PURE__ */ new WeakMap,backEdges:void 0},c[Gr]=u);let d;i===c?d=a:(d=Qr(u,e),i=c,a=d);let f=d.get(l);if(f)return s.value=f.value,f.issues?f.issues.length&&s.issues.push(...Jr(f.issues)):(s.memo=!0,u.backEdges??(u.backEdges=/* @__PURE__ */ new WeakSet),u.backEdges.add(f.value)),s;$r=d;let p=ei.length,m=t(s,c);$r=void 0;let h=ei.length>p?ei.pop():void 0;return m instanceof Promise?m.then(e=>(h&&(h.issues=e.issues.length?Jr(e.issues):Kr),e)):(h&&(h.issues=m.issues.length?Jr(m.issues):Kr),m)};e._zod.parse=o,e._zod.run===t&&(e._zod.run=o)})}};function ni(){return ti}function ri(e,t){let n=e[Gr]?.backEdges;return n!==void 0&&qr(t)&&n.has(t)}let ii=()=>{let e={string:{unit:`characters`,verb:`to have`},file:{unit:`bytes`,verb:`to have`},array:{unit:`items`,verb:`to have`},set:{unit:`items`,verb:`to have`},map:{unit:`entries`,verb:`to have`}};function n(t){return e[t]??null}let r={regex:`input`,email:`email address`,url:`URL`,emoji:`emoji`,uuid:`UUID`,uuidv4:`UUIDv4`,uuidv6:`UUIDv6`,nanoid:`nanoid`,guid:`GUID`,cuid:`cuid`,cuid2:`cuid2`,ulid:`ULID`,xid:`XID`,ksuid:`KSUID`,datetime:`ISO datetime`,date:`ISO date`,time:`ISO time`,duration:`ISO duration`,ipv4:`IPv4 address`,ipv6:`IPv6 address`,mac:`MAC address`,cidrv4:`IPv4 range`,cidrv6:`IPv6 range`,base64:`base64-encoded string`,base64url:`base64url-encoded string`,json_string:`JSON string`,e164:`E.164 number`,currency_code:`currency code`,credit_card:`credit card number`,iban:`IBAN`,jwt:`JWT`,template_literal:`input`},i={nan:`NaN`};function a(e,t){return e===`number`&&typeof t==`number`&&!Number.isFinite(t)?String(t):i[e]??e}return e=>{switch(e.code){case`invalid_type`:return`Invalid input: expected ${a(e.expected)}, received ${a(_e(e.input),e.input)}`;case`invalid_value`:return e.values.length===1?`Invalid input: expected ${D(e.values[0])}`:`Invalid option: expected one of ${t(e.values,`|`)}`;case`too_big`:{let t=e.exact?`exactly `:e.inclusive?`<=`:`<`,r=n(e.origin);return r?`Too big: expected ${e.origin??`value`} to have ${t}${e.maximum.toString()} ${r.unit??`elements`}`:`Too big: expected ${e.origin??`value`} to be ${t}${e.maximum.toString()}`}case`too_small`:{let t=e.exact?`exactly `:e.inclusive?`>=`:`>`,r=n(e.origin);return r?`Too small: expected ${e.origin} to have ${t}${e.minimum.toString()} ${r.unit}`:`Too small: expected ${e.origin} to be ${t}${e.minimum.toString()}`}case`invalid_format`:{let t=e;return t.format===`starts_with`?`Invalid string: must start with "${t.prefix}"`:t.format===`ends_with`?`Invalid string: must end with "${t.suffix}"`:t.format===`includes`?`Invalid string: must include "${t.includes}"`:t.format===`regex`?`Invalid string: must match pattern ${t.pattern}`:`Invalid ${r[t.format]??e.format}`}case`not_multiple_of`:return`Invalid number: must be a multiple of ${e.divisor}`;case`unrecognized_keys`:return`Unrecognized key${e.keys.length>1?`s`:``}: ${t(e.keys,`, `)}`;case`invalid_key`:return`Invalid key in ${e.origin}`;case`invalid_union`:return e.options&&Array.isArray(e.options)&&e.options.length>0?`Invalid discriminator value. Expected ${e.options.map(e=>`'${e}'`).join(` | `)}`:e.inclusive===!1?`Invalid input: more than one option matched`:`Invalid input`;case`invalid_element`:return`Invalid value in ${e.origin}`;default:return`Invalid input`}}};function ai(){return{localeError:ii()}}var oi,si=class{constructor(){this._map=/* @__PURE__ */ new WeakMap,this._idmap=/* @__PURE__ */ new Map}add(e,...t){let n=t[0];return this._map.set(e,n),n&&typeof n==`object`&&`id`in n&&this._idmap.set(n.id,e),this}clear(){return this._map=/* @__PURE__ */ new WeakMap,this._idmap=/* @__PURE__ */ new Map,this}remove(e){let t=this._map.get(e);return t&&typeof t==`object`&&`id`in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let n={...this.get(t)??{}};delete n.id;let r={...n,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}};function ci(){return new si}(oi=globalThis).__zod_globalRegistry??(oi.__zod_globalRegistry=ci());let li=globalThis.__zod_globalRegistry;function ui(e){return e.checks&&=[...e.checks],e}// @__NO_SIDE_EFFECTS__
function di(e,t){return new e(ui({type:`string`,...E(t)}))}// @__NO_SIDE_EFFECTS__
function fi(e,t){return new e({type:`string`,format:`email`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function pi(e,t){return new e({type:`string`,format:`guid`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function mi(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function hi(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v4`,...E(t)})}// @__NO_SIDE_EFFECTS__
function gi(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v6`,...E(t)})}// @__NO_SIDE_EFFECTS__
function _i(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v7`,...E(t)})}// @__NO_SIDE_EFFECTS__
function vi(e,t){return new e({type:`string`,format:`url`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function yi(e,t){return new e({type:`string`,format:`emoji`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function bi(e,t){return new e({type:`string`,format:`nanoid`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function xi(e,t){return new e({type:`string`,format:`cuid`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Si(e,t){return new e({type:`string`,format:`cuid2`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Ci(e,t){return new e({type:`string`,format:`ulid`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function wi(e,t){return new e({type:`string`,format:`xid`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Ti(e,t){return new e({type:`string`,format:`ksuid`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Ei(e,t){return new e({type:`string`,format:`ipv4`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Di(e,t){return new e({type:`string`,format:`ipv6`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Oi(e,t){return new e({type:`string`,format:`cidrv4`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function ki(e,t){return new e({type:`string`,format:`cidrv6`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Ai(e,t){return new e({type:`string`,format:`base64`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function ji(e,t){return new e({type:`string`,format:`base64url`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Mi(e,t){return new e({type:`string`,format:`e164`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Ni(e,t){return new e({type:`string`,format:`jwt`,check:`string_format`,abort:!1,...E(t)})}// @__NO_SIDE_EFFECTS__
function Pi(e,t){return new e({type:`string`,format:`datetime`,check:`string_format`,offset:!1,local:!1,precision:null,...E(t)})}// @__NO_SIDE_EFFECTS__
function Fi(e,t){return new e({type:`string`,format:`date`,check:`string_format`,...E(t)})}// @__NO_SIDE_EFFECTS__
function Ii(e,t){return new e({type:`string`,format:`time`,check:`string_format`,precision:null,...E(t)})}// @__NO_SIDE_EFFECTS__
function Li(e,t){return new e({type:`string`,format:`duration`,check:`string_format`,...E(t)})}// @__NO_SIDE_EFFECTS__
function Ri(e,t){return new e(ui({type:`number`,checks:[],...E(t)}))}// @__NO_SIDE_EFFECTS__
function zi(e,t){return new e({type:`number`,check:`number_format`,abort:!1,format:`safeint`,...E(t)})}// @__NO_SIDE_EFFECTS__
function Bi(e,t){return new e({type:`boolean`,...E(t)})}// @__NO_SIDE_EFFECTS__
function Vi(e){return new e({type:`unknown`})}// @__NO_SIDE_EFFECTS__
function Hi(e,t){return new e({type:`never`,...E(t)})}// @__NO_SIDE_EFFECTS__
function Ui(e,t){return new Kt({check:`less_than`,...E(t),value:e,inclusive:!1})}// @__NO_SIDE_EFFECTS__
function Wi(e,t){return new Kt({check:`less_than`,...E(t),value:e,inclusive:!0})}// @__NO_SIDE_EFFECTS__
function Gi(e,t){return new qt({check:`greater_than`,...E(t),value:e,inclusive:!1})}// @__NO_SIDE_EFFECTS__
function Ki(e,t){return new qt({check:`greater_than`,...E(t),value:e,inclusive:!0})}// @__NO_SIDE_EFFECTS__
function qi(e,t){return new Jt({check:`multiple_of`,...E(t),value:e})}// @__NO_SIDE_EFFECTS__
function Ji(e,t){return new Xt({check:`max_length`,...E(t),maximum:e})}// @__NO_SIDE_EFFECTS__
function Yi(e,t){return new Zt({check:`min_length`,...E(t),minimum:e})}// @__NO_SIDE_EFFECTS__
function Xi(e,t){return new Qt({check:`length_equals`,...E(t),length:e})}// @__NO_SIDE_EFFECTS__
function Zi(e,t){return new en({check:`string_format`,format:`regex`,...E(t),pattern:e})}// @__NO_SIDE_EFFECTS__
function Qi(e){return new tn({check:`string_format`,format:`lowercase`,...E(e)})}// @__NO_SIDE_EFFECTS__
function $i(e){return new nn({check:`string_format`,format:`uppercase`,...E(e)})}// @__NO_SIDE_EFFECTS__
function ea(e,t){return new rn({check:`string_format`,format:`includes`,...E(t),includes:e})}// @__NO_SIDE_EFFECTS__
function ta(e,t){return new an({check:`string_format`,format:`starts_with`,...E(t),prefix:e})}// @__NO_SIDE_EFFECTS__
function na(e,t){return new on({check:`string_format`,format:`ends_with`,...E(t),suffix:e})}// @__NO_SIDE_EFFECTS__
function ra(e){return new sn({check:`overwrite`,tx:e})}// @__NO_SIDE_EFFECTS__
function ia(e){return/* @__PURE__ */ ra(t=>t.normalize(e))}// @__NO_SIDE_EFFECTS__
function aa(){return/* @__PURE__ */ ra(e=>e.trim())}// @__NO_SIDE_EFFECTS__
function oa(){return/* @__PURE__ */ ra(e=>e.toLowerCase())}// @__NO_SIDE_EFFECTS__
function sa(){return/* @__PURE__ */ ra(e=>e.toUpperCase())}// @__NO_SIDE_EFFECTS__
function ca(){return/* @__PURE__ */ ra(e=>_(e))}// @__NO_SIDE_EFFECTS__
function la(e,t,n){return new e({type:`array`,element:t,...E(n)})}// @__NO_SIDE_EFFECTS__
function ua(e,t,n){return new e({type:`custom`,check:`custom`,fn:t,...E(n)})}// @__NO_SIDE_EFFECTS__
function da(e,t){let n=/* @__PURE__ */ fa(t=>(t.addIssue=e=>{if(typeof e==`string`)t.issues.push(ve(e,t.value,n._zod.def));else{let r=e;r.fatal&&(r.continue=!1),r.code??=`custom`,`input`in r||(r.input=t.value),r.inst??=n,r.continue??=!n._zod.def.abort,t.issues.push(ve(r))}},e(t.value,t)),t);return n}// @__NO_SIDE_EFFECTS__
function fa(e,t){let n=new Ut({check:`custom`,...E(t)});return n._zod.check=e,n}function pa(e,...t){for(let n of t)for(let t of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,t)&&c(e,t,n[t]);return e}function ma(e){let t=e?.target??`draft-2020-12`;return t===`draft-4`&&(t=`draft-04`),t===`draft-7`&&(t=`draft-07`),{processors:e.processors??{},metadataRegistry:e?.metadata??li,target:t,unrepresentable:e?.unrepresentable??`throw`,override:e?.override??(()=>{}),io:e?.io??`output`,counter:0,seen:/* @__PURE__ */ new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??`ref`,reused:e?.reused??`inline`,intersections:[],deferred:[],external:e?.external??void 0}}function ha(e,t,n,r,i){let a=typeof t.unrepresentable==`function`?t.unrepresentable({zodSchema:e,path:r.path,message:i}):t.unrepresentable;if(a===`any`)return!1;if(a===void 0||a===`throw`)throw Error(i);return Object.assign(n,a),!0}function ga(e,t,n={path:[],schemaPath:[]}){var r;let i=e._zod.def,a=t.seen.get(e);if(a)return a.count++,n.schemaPath.includes(e)&&(a.cycle=n.path),a.schema;let o={schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,o),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let s=e._zod.toJSONSchema?.();if(s)o.schema=s;else{let r={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,o.schema,r);else{let n=o.schema,a=t.processors[i.type];if(!a)throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);a(e,t,n,r)}let a=e._zod.parent;a&&(o.ref||=a,ga(a,t,r),t.seen.get(a).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&pa(o.schema,c),t.io===`input`&&Ea(e)&&(delete o.schema.examples,delete o.schema.default),t.io===`input`&&`_prefault`in o.schema&&((r=o.schema).default??(r.default=o.schema._prefault)),delete o.schema._prefault,t.seen.get(e).schema}function _a(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}function va(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);if(e.external&&e.sharedDefsExtractedFor===e.external)return;let r=/* @__PURE__ */ new Map;for(let t of e.seen.entries()){let n=e.metadataRegistry.get(t[0])?.id;if(n){let e=r.get(n);if(e&&e!==t[0])throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(n,t[0])}}let i=t=>{let r=e.target===`draft-2020-12`?`$defs`:`definitions`;if(e.external){let n=e.external.registry.get(t[0])?.id,i=e.external.uri??(e=>e);if(n)return{ref:i(n)};let a=t[1].defId??t[1].schema.id??`schema${e.counter++}`;return t[1].defId=a,{defId:a,ref:`${i(`__shared`)}#/${r}/${_a(a)}`}}let i=`#/${r}/`;if(t[1]===n&&!t[1].schema.id)return{ref:`#`};let a=t[1].schema.id??`__schema${e.counter++}`;return{defId:a,ref:i+_a(a)}},a=e=>{if(e[1].schema.$ref)return;let t=e[1],{ref:n,defId:r}=i(e);t.def={...t.schema},r&&(t.defId=r);let a=t.schema;for(let e in a)delete a[e];a.$ref=n};if(e.cycles===`throw`)for(let t of e.seen.entries()){let e=t[1];if(e.cycle)throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let n of e.seen.entries()){let r=n[1];if(t===n[0])a(n);else{if(e.external){let r=e.external.registry.get(n[0])?.id;if(t!==n[0]&&r){a(n);continue}}(e.metadataRegistry.get(n[0])?.id||r.cycle||r.count>1&&e.reused===`ref`)&&a(n)}}e.external&&(e.sharedDefsExtractedFor=e.external)}function ya(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let n=[];for(let e of t){if(!e||typeof e!=`object`)return;ya(e);let t=Object.keys(e);if(t.length!==1||t[0]!==`type`)return;let r=e.type;for(let e of Array.isArray(r)?r:[r]){if(typeof e!=`string`)return;n.includes(e)||n.push(e)}}delete e.anyOf,e.type=n.length===1?n[0]:n}let ba=/* @__PURE__ */ new Set([`type`,`properties`,`required`,`additionalProperties`]),xa=[`oneOf`,`anyOf`];function Sa(e){let t=e.additionalProperties;return t===void 0||t===!1||typeof t!=`object`||!t?null:Object.keys(t).length?t:null}function Ca(e){let t=[];for(let n of e){if(typeof n!=`object`||n.type!==`object`)return null;for(let e in n)if(!ba.has(e))return null;t.push(n)}let n={},r=/* @__PURE__ */ new Set;for(let e of t){for(let r in e.properties){if(Object.prototype.hasOwnProperty.call(n,r))continue;let e=[];for(let n of t){let t=n.properties?.[r]??Sa(n);t!=null&&(e.some(e=>JSON.stringify(e)===JSON.stringify(t))||e.push(t))}c(n,r,e.length===1?e[0]:Ca(e)??{allOf:e})}for(let t of e.required??[])r.add(t)}let i={type:`object`,properties:n};if(r.size&&(i.required=[...r]),t.every(e=>e.additionalProperties===!1))i.additionalProperties=!1;else{let e=[];for(let n of t){let t=Sa(n);t&&!e.some(e=>JSON.stringify(e)===JSON.stringify(t))&&e.push(t)}e.length===1?i.additionalProperties=e[0]:e.length>1&&(i.additionalProperties={allOf:e})}return i}function wa(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let t of ba)if(t in e)return;let n=t.filter(e=>xa.some(t=>Array.isArray(e[t]))),r=null;if(!n.length)r=Ca(t);else{let e=n[0],i=xa.find(t=>Array.isArray(e[t]));if(Object.keys(e).length!==1)return;let a=t.filter(t=>t!==e),o=e[i].map(e=>Ca([...a,e]));if(o.some(e=>!e))return;r={[i]:o}}r&&(delete e.allOf,pa(e,r))}function Ta(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);let r=t=>{let n=e.seen.get(t);if(n.ref===null)return;let i=n.def??n.schema,a={...i},o=n.ref;if(n.ref=null,o){r(o);let n=e.seen.get(o),s=n.schema;if(s.$ref&&(e.target===`draft-07`||e.target===`draft-04`||e.target===`openapi-3.0`)?(i.allOf=i.allOf??[],i.allOf.push(s)):pa(i,s),pa(i,a),t._zod.parent===o)for(let e in i)e!==`$ref`&&e!==`allOf`&&(e in a||delete i[e]);if(s.$ref&&n.def)for(let e in i)e!==`$ref`&&e!==`allOf`&&e in n.def&&JSON.stringify(i[e])===JSON.stringify(n.def[e])&&delete i[e]}let s=t._zod.parent;if(s&&s!==o){r(s);let t=e.seen.get(s);if(t?.schema.$ref&&(i.$ref=t.schema.$ref,t.def))for(let e in i)e!==`$ref`&&e!==`allOf`&&e in t.def&&JSON.stringify(i[e])===JSON.stringify(t.def[e])&&delete i[e]}e.override({zodSchema:t,jsonSchema:i,path:n.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let t of[...e.seen.entries()].reverse())r(t[0]);if(e.target!==`openapi-3.0`)for(let t of e.seen.entries())ya(t[1].def??t[1].schema);for(let t of e.deferred)t();if(e.intersections.length){let t=/* @__PURE__ */ new Map;for(let n of e.seen.values())for(let e of[n.schema,n.def]){let n=e?.allOf;if(!Array.isArray(n))continue;let r=t.get(n);r?r.push(e):t.set(n,[e])}for(let n of e.intersections)for(let e of t.get(n)??[])wa(e)}}let i={};if(e.target===`draft-2020-12`?i.$schema=`https://json-schema.org/draft/2020-12/schema`:e.target===`draft-07`?i.$schema=`http://json-schema.org/draft-07/schema#`:e.target===`draft-04`?i.$schema=`http://json-schema.org/draft-04/schema#`:e.target,e.external?.uri){let n=e.external.registry.get(t)?.id;if(!n)throw Error("Schema is missing an `id` property");i.$id=e.external.uri(n)}pa(i,n.defId?n.schema:n.def??n.schema);let a=e.metadataRegistry.get(t)?.id;a!==void 0&&i.id===a&&delete i.id;let o=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let t of e.seen.entries()){let e=t[1];e.def&&e.defId&&(e.def.id===e.defId&&delete e.def.id,c(o,e.defId,e.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(o).length>0&&(e.target===`draft-2020-12`?i.$defs=o:i.definitions=o);try{let n=JSON.parse(JSON.stringify(i));return Object.defineProperty(n,"~standard",{value:{...t[`~standard`],jsonSchema:{input:Oa(t,`input`,e.processors),output:Oa(t,`output`,e.processors)}},enumerable:!1,writable:!1}),n}catch{throw Error(`Error converting schema to JSON.`)}}function Ea(e,t){let n=t??{seen:/* @__PURE__ */ new Set};if(n.seen.has(e))return!1;n.seen.add(e);let r=e._zod.def;if(r.type===`transform`)return!0;if(r.type===`array`)return Ea(r.element,n);if(r.type===`set`)return Ea(r.valueType,n);if(r.type===`lazy`)return Ea(r.getter(),n);if(r.type===`promise`||r.type===`optional`||r.type===`nonoptional`||r.type===`nullable`||r.type===`readonly`||r.type==="default"||r.type===`prefault`||r.type===`catch`)return Ea(r.innerType,n);if(r.type===`intersection`)return Ea(r.left,n)||Ea(r.right,n);if(r.type===`record`||r.type===`map`)return Ea(r.keyType,n)||Ea(r.valueType,n);if(r.type===`pipe`)return e._zod.traits.has(`$ZodCodec`)?!0:Ea(r.in,n)||Ea(r.out,n);if(r.type===`object`){for(let e in r.shape)if(Ea(r.shape[e],n))return!0;return!1}if(r.type===`union`){for(let e of r.options)if(Ea(e,n))return!0;return!1}if(r.type===`tuple`){for(let e of r.items)if(Ea(e,n))return!0;return!!(r.rest&&Ea(r.rest,n))}return!1}let Da=(e,t={})=>n=>{let r=ma({...n,processors:t});return ga(e,r),va(r,e),Ta(r,e)},Oa=(e,t,n={})=>r=>{let{libraryOptions:i,target:a}=r??{},o=ma({...i??{},target:a,io:t,processors:n});return ga(e,o),va(o,e),Ta(o,e)},ka=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},Aa=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},ja=(e,t)=>{ka(e,`minimum`,t),Aa(e,`maximum`,t)},Ma=(e,t)=>{e.multipleOf??=[],e.multipleOf.includes(t)||e.multipleOf.push(t)},Na=(e,t)=>{e.patterns??=/* @__PURE__ */ new Set,e.patterns.add(t)},Pa=(e,t)=>{e.mime=e.mime?e.mime.filter(e=>t.includes(e)):[...t]},Fa=(e,t)=>{e.format=t,t.includes(`int`)&&(e.isInt=!0)},Ia=(e,t)=>ka(e,`minimum`,t.minimum),La=(e,t)=>Aa(e,`maximum`,t.maximum),Ra=e=>(t,n)=>{Fa(t,n.format);let[r,i]=e[n.format];ka(t,`minimum`,r),Aa(t,`maximum`,i)},za={greater_than:(e,t)=>ka(e,t.inclusive?`minimum`:`exclusiveMinimum`,t.value),less_than:(e,t)=>Aa(e,t.inclusive?`maximum`:`exclusiveMaximum`,t.value),multiple_of:(e,t)=>Ma(e,t.value),number_format:Ra(k),bigint_format:Ra(A),min_length:Ia,max_length:La,length_equals:(e,t)=>ja(e,t.length),min_size:Ia,max_size:La,size_equals:(e,t)=>ja(e,t.size),string_format:(e,t)=>{Fa(e,t.format),t.pattern&&Na(e,t.pattern),(t.format===`base64`||t.format===`base64url`)&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>Pa(e,t.mime)};function Ba(e){let t={},n=e._zod.def,r=e._zod.traits.has(`$ZodCheck`)?[e,...n.checks??[]]:n.checks??[];for(let e of r)za[e._zod.def.check]?.(t,e._zod.def);let i=e._zod.bag;i.minimum!==void 0&&ka(t,`minimum`,i.minimum),i.exclusiveMinimum!==void 0&&ka(t,`exclusiveMinimum`,i.exclusiveMinimum),i.maximum!==void 0&&Aa(t,`maximum`,i.maximum),i.exclusiveMaximum!==void 0&&Aa(t,`exclusiveMaximum`,i.exclusiveMaximum),i.multipleOf!==void 0&&Ma(t,i.multipleOf),i.format!==void 0&&(t.format??=i.format,i.format.includes(`int`)&&(t.isInt=!0)),i.mime&&Pa(t,i.mime);for(let e of i.patterns??[])Na(t,e);return t}let Va={guid:`uuid`,url:`uri`,datetime:`date-time`,json_string:`json-string`,regex:``},Ha=/* @__PURE__ */ new Map([[Wn,Ot],[Kn,kt]]),Ua=e=>Ha.get(e)??e,Wa=(e,t,n,r)=>{let i=n;i.type=`string`;let{minimum:a,maximum:o,format:s,patterns:c,contentEncoding:l,laxFormat:u}=Ba(e);if(typeof a==`number`&&(i.minLength=a),typeof o==`number`&&(i.maxLength=o),s&&(i.format=Va[s]??s,i.format===``&&delete i.format,(s===`time`||u)&&delete i.format),l&&(i.contentEncoding=l),c&&c.size>0){let e=[...c].map(Ua);e.length===1?i.pattern=e[0].source:e.length>1&&(i.allOf=[...e.map(e=>({...t.target===`draft-07`||t.target===`draft-04`||t.target===`openapi-3.0`?{type:`string`}:{},pattern:e.source}))])}},Ga=(e,t,n,r)=>{let i=n,{minimum:a,maximum:o,multipleOf:s,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=Ba(e);i.type=u?`integer`:`number`;let d=typeof l==`number`&&l>=(a??-1/0),f=typeof c==`number`&&c<=(o??1/0),p=t.target===`draft-04`||t.target===`openapi-3.0`;if(d?p?(i.minimum=l,i.exclusiveMinimum=!0):i.exclusiveMinimum=l:typeof a==`number`&&(i.minimum=a),f?p?(i.maximum=c,i.exclusiveMaximum=!0):i.exclusiveMaximum=c:typeof o==`number`&&(i.maximum=o),s){let n=/* @__PURE__ */ new Set;for(let a of s)Number.isFinite(a)&&a!==0?n.add(Math.abs(a)):ha(e,t,i,r,`A multipleOf divisor of ${a} cannot be represented in JSON Schema`);let[a,...o]=n;a!==void 0&&(i.multipleOf=a),o.length&&(i.allOf=[...i.allOf??[],...o.map(e=>({multipleOf:e}))])}},Ka=(e,t,n,r)=>{n.type=`boolean`},qa=(e,t,n,r)=>{n.not={}},Ja=(t,n,r,i)=>{let a=t._zod.def,o=e(a.entries);o.length===0?r.not={}:(o.every(e=>typeof e==`number`)&&(r.type=`number`),o.every(e=>typeof e==`string`)&&(r.type=`string`),r.enum=o)},Ya=(e,t,n,r)=>{let i=e._zod.def;if(i.values.length===0){n.not={};return}let a=[];for(let o of i.values)if(o===void 0){if(ha(e,t,n,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof o==`bigint`){if(ha(e,t,n,r,`BigInt literals cannot be represented in JSON Schema`))return;a.push(Number(o))}else a.push(o);if(a.length!==0){if(a.length===1){let e=a[0];n.type=e===null?`null`:typeof e,t.target===`draft-04`||t.target===`openapi-3.0`?n.enum=[e]:n.const=e}else a.every(e=>typeof e==`number`)&&(n.type=`number`),a.every(e=>typeof e==`string`)&&(n.type=`string`),a.every(e=>typeof e==`boolean`)&&(n.type=`boolean`),a.every(e=>e===null)&&(n.type=`null`),n.enum=a}},Xa=(e,t,n,r)=>{ha(e,t,n,r,`Custom types cannot be represented in JSON Schema`)},Za=(e,t,n,r)=>{ha(e,t,n,r,`Transforms cannot be represented in JSON Schema`)},Qa=(e,t,n,r)=>{let i=n,a=e._zod.def,{minimum:o,maximum:s}=Ba(e);typeof o==`number`&&(i.minItems=o),typeof s==`number`&&(i.maxItems=s),i.type=`array`,i.items=ga(a.element,t,{...r,path:[...r.path,`items`]})};function $a(e){let t=e._zod.def;return t.type===`pipe`&&t.in._zod.traits.has(`$ZodTransform`)?$a(t.out):t.type===`catch`?$a(t.innerType):e._zod.optin}let eo=(e,t,n,r)=>{let i=n,a=e._zod.def,o=a.shape;if(Object.getOwnPropertySymbols(o).length&&ha(e,t,i,r,`Symbol keys cannot be represented in JSON Schema`))return;i.type=`object`,i.properties={};for(let e in o)c(i.properties,e,ga(o[e],t,{...r,path:[...r.path,`properties`,e]}));let s=[];for(let e of Object.keys(o)){let n=a.shape[e];(t.io===`input`?$a(n)===void 0:n._zod.optout===void 0)&&s.push(e)}s.length>0&&(i.required=s),a.catchall?._zod.def.type===`never`?i.additionalProperties=!1:a.catchall?a.catchall&&(i.additionalProperties=ga(a.catchall,t,{...r,path:[...r.path,`additionalProperties`]})):t.io===`output`&&(i.additionalProperties=!1)},to=(e,t,n,r)=>{let i=e._zod.def,a=i.inclusive===!1,o=i.options.map((e,n)=>ga(e,t,{...r,path:[...r.path,a?`oneOf`:`anyOf`,n]}));a?n.oneOf=o:n.anyOf=o},no=(e,t,n,r)=>{let i=e._zod.def,a=ga(i.left,t,{...r,path:[...r.path,`allOf`,0]}),o=ga(i.right,t,{...r,path:[...r.path,`allOf`,1]}),s=e=>`allOf`in e&&Object.keys(e).length===1,c=[...s(a)?a.allOf:[a],...s(o)?o.allOf:[o]];n.allOf=c,t.intersections.push(c)},ro=(e,t,n,r)=>{let i=n,a=e._zod.def;i.type=`array`;let o=t.target===`draft-2020-12`?`prefixItems`:`items`,s=t.target===`draft-2020-12`||t.target===`openapi-3.0`?`items`:`additionalItems`,c=a.items.map((e,n)=>ga(e,t,{...r,path:[...r.path,o,n]})),l=a.rest?ga(a.rest,t,{...r,path:[...r.path,s,...t.target===`openapi-3.0`?[a.items.length]:[]]}):null,u=a.items.length;for(;u>0;){let e=a.items[u-1];if(!(t.io===`input`?$a(e)!==void 0:e._zod.optout===`optional`))break;u--}let d=a.items.length,f=!a.rest;t.target===`draft-2020-12`?(i.prefixItems=c,f?i.items=!1:l&&(i.items=l),u>0&&(i.minItems=u),f&&(i.maxItems=d)):t.target===`openapi-3.0`?(i.items={anyOf:c},l&&i.items.anyOf.push(l),u>0&&(i.minItems=u),f&&(i.maxItems=d)):(i.items=c,f?i.additionalItems=!1:l&&(i.additionalItems=l),u>0&&(i.minItems=u),f&&(i.maxItems=d));let{minimum:p,maximum:m}=Ba(e);typeof p==`number`&&(i.minItems=p),typeof m==`number`&&(i.maxItems=m)},io=(e,t,n,r)=>{let i=e._zod.def,a=ga(i.innerType,t,r),o=t.seen.get(e);t.target===`openapi-3.0`?(o.ref=i.innerType,n.nullable=!0):n.anyOf=[a,{type:`null`}]},ao=(e,t,n,r)=>{let i=e._zod.def;ga(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},oo=Symbol();function so(e,t,n,r,i){let a=!1,o=JSON.stringify(e,(e,t)=>typeof t==`bigint`?(a=!0,null):t);return a?(ha(t,n,r,i,`BigInt defaults cannot be represented in JSON Schema`),oo):JSON.parse(o)}let co=(e,t,n,r)=>{let i=e._zod.def;ga(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o=so(i.defaultValue,e,t,n,r);o!==oo&&(n.default=o)},lo=(e,t,n,r)=>{let i=e._zod.def;ga(i.innerType,t,r);let a=t.seen.get(e);if(a.ref=i.innerType,t.io!==`input`)return;let o=so(i.defaultValue,e,t,n,r);o!==oo&&(n._prefault=o)},uo=(e,t,n,r)=>{let i=e._zod.def;ga(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o;try{o=i.catchValue(void 0)}catch{ha(e,t,n,r,`Dynamic catch values are not supported in JSON Schema`);return}n.default=o},fo=(e,t,n,r)=>{let i=e._zod.def,a=i.in._zod.traits.has(`$ZodTransform`),o=t.io===`input`?a?i.out:i.in:i.out;ga(o,t,r);let s=t.seen.get(e);s.ref=o},po=(e,t,n,r)=>{let i=e._zod.def;ga(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,n.readOnly=!0},mo=(e,t,n,r)=>{let i=e._zod.def;ga(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},ho=/* @__PURE__ */ new WeakSet([Object.prototype,Error.prototype]);function go(e,t,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,get(){let e=n(this);return Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0})}})}let _o=/*@__PURE__*/ P(`ZodError`,(e,t)=>{Ue.init(e,t),e.name=`ZodError`;let r=Object.getPrototypeOf(e);ho.has(r)||(ho.add(r),go(r,`format`,e=>t=>Ke(e,t)),go(r,`flatten`,e=>t=>Ge(e,t)),go(r,`addIssue`,e=>t=>{e.issues.push(t),e.message=JSON.stringify(e.issues,n,2)}),go(r,`addIssues`,e=>t=>{e.issues.push(...t),e.message=JSON.stringify(e.issues,n,2)}),Object.defineProperty(r,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},void 0,{Parent:Error}),vo=/* @__PURE__ */ Je(_o),yo=/* @__PURE__ */ Ye(_o),bo=/* @__PURE__ */ Xe(_o),xo=/* @__PURE__ */ Qe(_o),So=/* @__PURE__ */ it(_o),Co=/* @__PURE__ */ at(_o),wo=/* @__PURE__ */ ot(_o),To=/* @__PURE__ */ st(_o),Eo=/* @__PURE__ */ ct(_o),Do=/* @__PURE__ */ lt(_o),Oo=/* @__PURE__ */ ut(_o),ko=/* @__PURE__ */ dt(_o);function Ao(){Ie.localeError||Le(ai())}function jo(){Ie.memoizer||Le({memoizer:ni()})}let L=/*@__PURE__*/ P(`ZodType`,(e,t)=>(Ao(),F.init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(h(t,{checks:[...t.checks??[],...e.map(e=>typeof e==`function`?{_zod:{check:e,def:{check:`custom`},onattach:[]}}:e)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return T(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(Js(e,t))},superRefine(e,t){return this.check(Ys(e,t))},overwrite(e){return this.check(/* @__PURE__ */ ra(e))},optional(){return As(this)},exactOptional(){return Ms(this)},nullable(){return Ps(this)},nullish(){return As(Ps(this))},nonoptional(e){return Bs(this,e)},array(){return V(this)},or(e){return gs([this,e])},and(e){return bs(this,e)},transform(e){return Ws(this,Os(e))},default(e){return Is(this,e)},prefault(e){return Rs(this,e)},catch(e){return Hs(this,e)},pipe(e){return Ws(this,e)},readonly(){return Ks(this)},describe(e){let t=this.clone();return li.add(t,{description:e}),t},meta(...e){if(e.length===0)return li.get(this);let t=this.clone();return li.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return xe(this,`~standard`,{...fn(this),jsonSchema:{input:Oa(this,`input`),output:Oa(this,`output`)}})},set"~standard"(e){be(this,`~standard`,e)},parse:function e(t,n){return vo(this,t,n,{callee:e})},parseAsync:async function e(t,n){return await yo(this,t,n,{callee:e})},safeParse(e,t){return bo(this,e,t)},async safeParseAsync(e,t){return xo(this,e,t)},get spa(){return this?.safeParseAsync},set spa(e){be(this,`spa`,e)},validate(e,t){return tt(this,e,t)},validateAsync(e,t){return rt(this,e,t)},encode:function e(t,n){return So(this,t,n,{callee:e})},decode:function e(t,n){return Co(this,t,n,{callee:e})},encodeAsync:async function e(t,n){return await wo(this,t,n,{callee:e})},decodeAsync:async function e(t,n){return await To(this,t,n,{callee:e})},safeEncode(e,t){return Eo(this,e,t)},safeDecode(e,t){return Do(this,e,t)},async safeEncodeAsync(e,t){return Oo(this,e,t)},async safeDecodeAsync(e,t){return ko(this,e,t)},toJSONSchema(e){return Da(this,{})(e)},get description(){return li.get(this)?.description},get _def(){return this._zod.def}}),Mo=/*@__PURE__*/ P(`_ZodString`,(e,t)=>{pn.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Wa(e,t,n,r)},/*@__PURE__*/ Se({format:e=>Ba(e).format??null,minLength:e=>Ba(e).minimum??null,maxLength:e=>Ba(e).maximum??null},{regex(...e){return this.check(/* @__PURE__ */ Zi(...e))},includes(...e){return this.check(/* @__PURE__ */ ea(...e))},startsWith(...e){return this.check(/* @__PURE__ */ ta(...e))},endsWith(...e){return this.check(/* @__PURE__ */ na(...e))},min(...e){return this.check(/* @__PURE__ */ Yi(...e))},max(...e){return this.check(/* @__PURE__ */ Ji(...e))},length(...e){return this.check(/* @__PURE__ */ Xi(...e))},nonempty(...e){return this.check(/* @__PURE__ */ Yi(1,...e))},lowercase(e){return this.check(/* @__PURE__ */ Qi(e))},uppercase(e){return this.check(/* @__PURE__ */ $i(e))},trim(){return this.check(/* @__PURE__ */ aa())},normalize(...e){return this.check(/* @__PURE__ */ ia(...e))},toLowerCase(){return this.check(/* @__PURE__ */ oa())},toUpperCase(){return this.check(/* @__PURE__ */ sa())},slugify(){return this.check(/* @__PURE__ */ ca())}})),No=/*@__PURE__*/ P(`ZodString`,(e,t)=>{pn.init(e,t),Mo.init(e,t)},{email(e){return this.check(/* @__PURE__ */ fi(Ro,e))},url(e){return this.check(/* @__PURE__ */ vi(Vo,e))},jwt(e){return this.check(/* @__PURE__ */ Ni(ns,e))},emoji(e){return this.check(/* @__PURE__ */ yi(Ho,e))},guid(e){return this.check(/* @__PURE__ */ pi(zo,e))},uuid(e){return this.check(/* @__PURE__ */ mi(Bo,e))},uuidv4(e){return this.check(/* @__PURE__ */ hi(Bo,e))},uuidv6(e){return this.check(/* @__PURE__ */ gi(Bo,e))},uuidv7(e){return this.check(/* @__PURE__ */ _i(Bo,e))},nanoid(e){return this.check(/* @__PURE__ */ bi(Uo,e))},cuid(e){return this.check(/* @__PURE__ */ xi(Wo,e))},cuid2(e){return this.check(/* @__PURE__ */ Si(Go,e))},ulid(e){return this.check(/* @__PURE__ */ Ci(Ko,e))},base64(e){return this.check(/* @__PURE__ */ Ai($o,e))},base64url(e){return this.check(/* @__PURE__ */ ji(es,e))},xid(e){return this.check(/* @__PURE__ */ wi(qo,e))},ksuid(e){return this.check(/* @__PURE__ */ Ti(Jo,e))},ipv4(e){return this.check(/* @__PURE__ */ Ei(Yo,e))},ipv6(e){return this.check(/* @__PURE__ */ Di(Xo,e))},cidrv4(e){return this.check(/* @__PURE__ */ Oi(Zo,e))},cidrv6(e){return this.check(/* @__PURE__ */ ki(Qo,e))},e164(e){return this.check(/* @__PURE__ */ Mi(ts,e))},datetime(e){return this.check(/* @__PURE__ */ Pi(Po,e))},date(e){return this.check(/* @__PURE__ */ Fi(Fo,e))},time(e){return this.check(/* @__PURE__ */ Ii(Io,e))},duration(e){return this.check(/* @__PURE__ */ Li(Lo,e))}});function R(e){return/* @__PURE__ */ di(No,e)}let z=/*@__PURE__*/ P(`ZodStringFormat`,(e,t)=>{I.init(e,t),Mo.init(e,t)}),Po=/*@__PURE__*/ P(`ZodISODateTime`,(e,t)=>{Mn.init(e,t),z.init(e,t)}),Fo=/*@__PURE__*/ P(`ZodISODate`,(e,t)=>{Nn.init(e,t),z.init(e,t)}),Io=/*@__PURE__*/ P(`ZodISOTime`,(e,t)=>{Pn.init(e,t),z.init(e,t)}),Lo=/*@__PURE__*/ P(`ZodISODuration`,(e,t)=>{Fn.init(e,t),z.init(e,t)}),Ro=/*@__PURE__*/ P(`ZodEmail`,(e,t)=>{gn.init(e,t),z.init(e,t)}),zo=/*@__PURE__*/ P(`ZodGUID`,(e,t)=>{mn.init(e,t),z.init(e,t)}),Bo=/*@__PURE__*/ P(`ZodUUID`,(e,t)=>{hn.init(e,t),z.init(e,t)}),Vo=/*@__PURE__*/ P(`ZodURL`,(e,t)=>{wn.init(e,t),z.init(e,t)}),Ho=/*@__PURE__*/ P(`ZodEmoji`,(e,t)=>{Tn.init(e,t),z.init(e,t)}),Uo=/*@__PURE__*/ P(`ZodNanoID`,(e,t)=>{En.init(e,t),z.init(e,t)}),Wo=/*@__PURE__*/ P(`ZodCUID`,(e,t)=>{Dn.init(e,t),z.init(e,t)}),Go=/*@__PURE__*/ P(`ZodCUID2`,(e,t)=>{On.init(e,t),z.init(e,t)}),Ko=/*@__PURE__*/ P(`ZodULID`,(e,t)=>{kn.init(e,t),z.init(e,t)}),qo=/*@__PURE__*/ P(`ZodXID`,(e,t)=>{An.init(e,t),z.init(e,t)}),Jo=/*@__PURE__*/ P(`ZodKSUID`,(e,t)=>{jn.init(e,t),z.init(e,t)}),Yo=/*@__PURE__*/ P(`ZodIPv4`,(e,t)=>{In.init(e,t),z.init(e,t)}),Xo=/*@__PURE__*/ P(`ZodIPv6`,(e,t)=>{zn.init(e,t),z.init(e,t)}),Zo=/*@__PURE__*/ P(`ZodCIDRv4`,(e,t)=>{Bn.init(e,t),z.init(e,t)}),Qo=/*@__PURE__*/ P(`ZodCIDRv6`,(e,t)=>{Hn.init(e,t),z.init(e,t)}),$o=/*@__PURE__*/ P(`ZodBase64`,(e,t)=>{Gn.init(e,t),z.init(e,t)}),es=/*@__PURE__*/ P(`ZodBase64URL`,(e,t)=>{Jn.init(e,t),z.init(e,t)}),ts=/*@__PURE__*/ P(`ZodE164`,(e,t)=>{Yn.init(e,t),z.init(e,t)}),ns=/*@__PURE__*/ P(`ZodJWT`,(e,t)=>{Zn.init(e,t),z.init(e,t)}),rs=/*@__PURE__*/ P(`ZodNumber`,(e,t)=>{Qn.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Ga(e,t,n,r),e.isFinite=!0},/*@__PURE__*/ Se({minValue:e=>{let{minimum:t,exclusiveMinimum:n}=Ba(e);return Math.max(t??-1/0,n??-1/0)},maxValue:e=>{let{maximum:t,exclusiveMaximum:n}=Ba(e);return Math.min(t??1/0,n??1/0)},isInt:e=>{let{isInt:t,multipleOf:n}=Ba(e);return!!t||!!n?.some(Number.isSafeInteger)},format:e=>Ba(e).format??null},{gt(e,t){return this.check(/* @__PURE__ */ Gi(e,t))},gte(e,t){return this.check(/* @__PURE__ */ Ki(e,t))},min(e,t){return this.check(/* @__PURE__ */ Ki(e,t))},lt(e,t){return this.check(/* @__PURE__ */ Ui(e,t))},lte(e,t){return this.check(/* @__PURE__ */ Wi(e,t))},max(e,t){return this.check(/* @__PURE__ */ Wi(e,t))},int(e){return this.check(as(e))},safe(e){return this.check(as(e))},positive(e){return this.check(/* @__PURE__ */ Gi(0,e))},nonnegative(e){return this.check(/* @__PURE__ */ Ki(0,e))},negative(e){return this.check(/* @__PURE__ */ Ui(0,e))},nonpositive(e){return this.check(/* @__PURE__ */ Wi(0,e))},multipleOf(e,t){return this.check(/* @__PURE__ */ qi(e,t))},step(e,t){return this.check(/* @__PURE__ */ qi(e,t))},finite(){return this}}));function B(e){return/* @__PURE__ */ Ri(rs,e)}let is=/*@__PURE__*/ P(`ZodNumberFormat`,(e,t)=>{$n.init(e,t),rs.init(e,t)});function as(e){return/* @__PURE__ */ zi(is,e)}let os=/*@__PURE__*/ P(`ZodBoolean`,(e,t)=>{er.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Ka(e,t,n,r)});function ss(e){return/* @__PURE__ */ Bi(os,e)}let cs=/*@__PURE__*/ P(`ZodUnknown`,(e,t)=>{tr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(e,t,n)=>void 0});function ls(){return/* @__PURE__ */ Vi(cs)}let us=/*@__PURE__*/ P(`ZodNever`,(e,t)=>{nr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>qa(e,t,n,r)});function ds(e){return/* @__PURE__ */ Hi(us,e)}let fs=/*@__PURE__*/ P(`ZodArray`,(e,t)=>{jo(),or.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Qa(e,t,n,r),e.element=t.element},{min(e,t){return this.check(/* @__PURE__ */ Yi(e,t))},nonempty(e){return this.check(/* @__PURE__ */ Yi(1,e))},max(e,t){return this.check(/* @__PURE__ */ Ji(e,t))},length(e,t){return this.check(/* @__PURE__ */ Xi(e,t))},unwrap(){return this.element}});function V(e,t){return/* @__PURE__ */ la(fs,e,t)}let ps=/*@__PURE__*/ P(`ZodObject`,(e,t)=>{jo(),fr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>eo(e,t,n,r),Oe(e,`shape`,e=>e._zod.def.shape,!1)},{keyof(){return ws(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(h(this._zod.def,{catchall:e}))},passthrough(){return this.clone(h(this._zod.def,{catchall:ls()}))},loose(){return this.clone(h(this._zod.def,{catchall:ls()}))},strict(){return this.clone(h(this._zod.def,{catchall:ds()}))},strip(){return this.clone(h(this._zod.def,{catchall:void 0}))},extend(e){return ne(this,e)},safeExtend(e){return re(this,e)},merge(e){return ie(this,e)},pick(e){return j(this,e)},omit(e){return te(this,e)},partial(...e){return ae(ks,this,e[0])},exactPartial(...e){return ae(js,this,e[0],`exactPartial`)},required(...e){return oe(zs,this,e[0])}});function H(e,t){let n={type:`object`,shape:e??{},...E(t)};return new ps(n)}function ms(e,t){return new ps({type:`object`,shape:e,catchall:ds(),...E(t)})}let hs=/*@__PURE__*/ P(`ZodUnion`,(e,t)=>{mr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>to(e,t,n,r),e.options=t.options});function gs(e,t){return new hs({type:`union`,options:e,...E(t)})}let _s=/*@__PURE__*/ P(`ZodDiscriminatedUnion`,(e,t)=>{hs.init(e,t),gr.init(e,t)});function vs(e,t,n){return new _s({type:`union`,options:t,discriminator:e,...E(n)})}let ys=/*@__PURE__*/ P(`ZodIntersection`,(e,t)=>{_r.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>no(e,t,n,r)});function bs(e,t){return new ys({type:`intersection`,left:e,right:t})}let xs=/*@__PURE__*/ P(`ZodTuple`,(e,t)=>{jo(),br.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>ro(e,t,n,r)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){let e=this._zod.def;if(e.checks?.length)throw Error(`.partial() cannot be used on tuple schemas containing refinements`);return this.clone({...e,items:e.items.map(e=>new ks({type:`optional`,innerType:e}))})}});function Ss(e,t,n){let r=t instanceof F;return new xs({type:`tuple`,items:e,rest:r?t:null,...E(r?n:t)})}let Cs=/*@__PURE__*/ P(`ZodEnum`,(e,t)=>{wr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Ja(e,t,n,r),e.enum=t.entries,e.options=[...e._zod.values];let n=new Set(Object.keys(t.entries));e.extract=(e,r)=>{let i={};for(let r of e)if(n.has(r))i[r]=t.entries[r];else throw Error(`Key ${r} not found in enum`);return new Cs({...t,checks:[],...E(r),entries:i})},e.exclude=(e,r)=>{let i={...t.entries};for(let t of e)if(n.has(t))delete i[t];else throw Error(`Key ${t} not found in enum`);return new Cs({...t,checks:[],...E(r),entries:i})}});function ws(e,t){let n=Array.isArray(e)?Object.fromEntries(e.map(e=>[e,e])):e;return new Cs({type:`enum`,entries:n,...E(t)})}let Ts=/*@__PURE__*/ P(`ZodLiteral`,(e,t)=>{Tr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Ya(e,t,n,r),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function Es(e,t){return new Ts({type:`literal`,values:Array.isArray(e)?e:[e],...E(t)})}let Ds=/*@__PURE__*/ P(`ZodTransform`,(e,t)=>{jo(),Er.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Za(e,t,n,r),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new Fe(e.constructor.name);n.addIssue=r=>{if(typeof r==`string`)n.issues.push(ve(r,n.value,t));else{let t=r;t.fatal&&(t.continue=!1),t.code??=`custom`,`input`in t||(t.input=n.value),t.inst??=e,n.issues.push(ve(t))}};let i=t.transform(n.value,n);return i instanceof Promise?i.then(e=>(n.value=e,n)):(n.value=i,n)}});function Os(e){return new Ds({type:`transform`,transform:e})}let ks=/*@__PURE__*/ P(`ZodOptional`,(e,t)=>{Or.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>mo(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function As(e){return new ks({type:`optional`,innerType:e})}let js=/*@__PURE__*/ P(`ZodExactOptional`,(e,t)=>{kr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>mo(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function Ms(e){return new js({type:`optional`,innerType:e})}let Ns=/*@__PURE__*/ P(`ZodNullable`,(e,t)=>{Ar.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>io(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function Ps(e){return new Ns({type:`nullable`,innerType:e})}let Fs=/*@__PURE__*/ P(`ZodDefault`,(e,t)=>{jr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>co(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function Is(e,t){return new Fs({type:`default`,innerType:e,get defaultValue(){return typeof t==`function`?t():S(t)}})}let Ls=/*@__PURE__*/ P(`ZodPrefault`,(e,t)=>{Nr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>lo(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function Rs(e,t){return new Ls({type:`prefault`,innerType:e,get defaultValue(){return typeof t==`function`?t():S(t)}})}let zs=/*@__PURE__*/ P(`ZodNonOptional`,(e,t)=>{Pr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>ao(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function Bs(e,t){return new zs({type:`nonoptional`,innerType:e,...E(t)})}let Vs=/*@__PURE__*/ P(`ZodCatch`,(e,t)=>{Lr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>uo(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function Hs(e,t){return new Vs({type:`catch`,innerType:e,catchValue:typeof t==`function`?t:ke(t)})}let Us=/*@__PURE__*/ P(`ZodPipe`,(e,t)=>{Rr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>fo(e,t,n,r),e.in=t.in,e.out=t.out});function Ws(e,t){return new Us({type:`pipe`,in:e,out:t})}let Gs=/*@__PURE__*/ P(`ZodReadonly`,(e,t)=>{Br.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>po(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function Ks(e){return new Gs({type:`readonly`,innerType:e})}let qs=/*@__PURE__*/ P(`ZodCustom`,(e,t)=>{Hr.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Xa(e,t,n,r)});function Js(e,t={}){return/* @__PURE__ */ ua(qs,e,t)}function Ys(e,t){return/* @__PURE__ */ da(e,t)}var Xs=class{id;name;loop;lengthM;widthM;checkpoints;sections;moments;legs;legStartM;cursor=0;constructor(e){if(e.legs.length===0)throw Error(`Banan ${e.id} saknar spår`);this.id=e.id,this.name=e.name,this.loop=e.loop,this.legs=e.legs,this.legStartM=new Float64Array(e.legs.length+1);for(let t=0;t<e.legs.length;t++){let n=e.legs[t];if(!(n.lengthM>0))throw Error(`Banan ${e.id}: bit ${t} har längden 0`);this.legStartM[t+1]=this.legStartM[t]+n.lengthM}this.lengthM=this.legStartM[e.legs.length],this.widthM=Math.max(...e.legs.map(e=>e.track.widthM)),this.checkpoints=[...e.checkpoints??[]].sort((e,t)=>e.sM-t.sM),this.sections=[...e.sections??[]].sort((e,t)=>e.fromM-t.fromM),this.moments=[...e.moments??[]].sort((e,t)=>e.sM-t.sM)}wrap(e){let t=this.lengthM;if(this.loop){let n=e%t;return n<0?n+t:n}return Math.min(Math.max(e,0),t)}legIndexAt(e){let t=this.legStartM,n=this.legs.length-1,r=Math.min(this.cursor,n);for(;r>0&&e<t[r];)r--;for(;r<n&&e>=t[r+1];)r++;return this.cursor=r,r}localS(e,t){let n=this.legs[e],r=Math.min(Math.max(t-this.legStartM[e],0),n.lengthM);return n.fromM+n.direction*r}sampleAt(e,t){let n=this.wrap(e),r=this.legIndexAt(n),i=this.legs[r];return i.track.sampleAt(this.localS(r,n),t),i.direction<0&&(t.tangent.x=-t.tangent.x,t.tangent.y=-t.tangent.y,t.tangent.z=-t.tangent.z,t.right.x=-t.right.x,t.right.z=-t.right.z,t.gradient=-t.gradient,t.curvature=-t.curvature),t.sM=n,t}heightAt(e){let t=this.wrap(e),n=this.legIndexAt(t);return this.legs[n].track.heightAt(this.localS(n,t))}gradientAt(e){let t=this.wrap(e),n=this.legIndexAt(t),r=this.legs[n];return r.direction*r.track.gradientAt(this.localS(n,t))}positionXZ(e,t){let n=this.wrap(e),r=this.legIndexAt(n);return this.legs[r].track.positionXZ(this.localS(r,n),t)}};function Zs(e,t,n,r){if(e*t<=0)return 0;let i=(e*r+t*n)/(n+r);return Math.sign(e)*Math.min(Math.abs(e),Math.abs(t),.5*Math.abs(i))*2}function Qs(e,t,n){let r=e.map(e=>e[0]),i=e.map(e=>e[1]);n&&(r.push(t),i.push(i[0]));let a=r.length,o=Float64Array.from(r),s=Float64Array.from(i),c=new Float64Array(a);if(a===1)return{s:o,h:s,m:c};let l=e=>o[e+1]-o[e],u=e=>(s[e+1]-s[e])/l(e);for(let e=1;e<a-1;e++)c[e]=Zs(u(e-1),u(e),l(e-1),l(e));if(n){let e=Zs(u(a-2),u(0),l(a-2),l(0));c[0]=e,c[a-1]=e}else c[0]=u(0),c[a-1]=u(a-2);return{s:o,h:s,m:c}}function $s(e,t){let n=e.s,r=0,i=n.length-1;if(t<=n[0])return 0;if(t>=n[i])return Math.max(i-1,0);for(;i-r>1;){let e=r+i>>1;n[e]<=t?r=e:i=e}return r}function ec(e,t,n,r){let{s:i,h:a,m:o}=e,s=i.length;if(s===1||n<i[0])return r[0]=0,a[0];if(n>i[s-1]+1e-6)return r[0]=0,a[s-1];let c=i[t+1]-i[t],l=(n-i[t])/c,u=l*l,d=u*l,f=a[t],p=a[t+1];if(f===p&&o[t]===0&&o[t+1]===0)return r[0]=0,f;let m=o[t]*c,h=o[t+1]*c,g=(2*d-3*u+1)*f+(d-2*u+l)*m+(-2*d+3*u)*p+(d-u)*h;return r[0]=((6*u-6*l)*f+(3*u-4*l+1)*m+(-6*u+6*l)*p+(3*u-2*l)*h)/c,g}let tc=Ss([B(),B()]),nc=H({maxGrade:B().positive().default(.15),minRadiusM:B().positive().default(15),minSeparationM:B().nonnegative().default(25)}),rc=ms({id:R().regex(/^[a-z0-9-]+$/),kind:ws([`sprint`,`climb`,`descent`]),name:R().min(1),fromM:B().nonnegative(),toM:B().positive()}).refine(e=>e.toM>e.fromM,{message:`Sektionens toM måste vara större än fromM`}),ic=gs([ss(),H({fromM:B().nonnegative().default(0),toM:B().positive().optional()})]),ac=ms({id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),fromM:B().nonnegative(),toM:B().positive(),asset:R().optional(),lanterns:R().optional()}).refine(e=>e.asset!==void 0||e.toM-e.fromM>=20,{message:`En bro utan modell är minst 20 m lång`}),oc=ms({id:R().regex(/^[a-z0-9-]+$/),sM:B().nonnegative(),title:R().min(1),detail:R().default(``),view:ms({durationS:B().min(4).max(12).default(8),lookAt:Ss([B(),B()]).optional()}).optional()});H({id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),version:B().int().positive(),loop:ss(),environment:R().min(1),seed:B().int(),controlPoints:V(tc).min(2),startTangent:tc.optional(),endTangent:tc.optional(),elevationProfile:V(tc).min(1),trackWidthM:B().positive(),slopeWidthM:B().positive().optional(),hillside:ss().optional(),checkpoints:V(H({id:R().min(1),sM:B().nonnegative(),label:R()})).default([]),sections:V(rc).default([]),moments:V(oc).default([]),bridges:V(ac).default([]),lamps:ic.default(!0),lanterns:ic.default(!0),landmarks:V(H({kind:R().min(1),sM:B().nonnegative(),side:ws([`left`,`right`]),offsetM:B().positive()})).default([]),limits:nc.prefault({}),metadata:H({difficulty:ws([`easy`,`medium`,`hard`]),description:R()})}).superRefine((e,t)=>{e.loop&&e.controlPoints.length<3&&t.addIssue({code:`custom`,message:`En slinga behöver minst tre kontrollpunkter`});let n=e.elevationProfile;n[0][0]!==0&&t.addIssue({code:`custom`,message:`Höjdprofilen måste börja på s = 0`});for(let e=1;e<n.length;e++)n[e][0]<=n[e-1][0]&&t.addIssue({code:`custom`,message:`Höjdprofilens s måste vara strikt växande (punkt ${e})`});for(let n=1;n<e.controlPoints.length;n++){let[r,i]=e.controlPoints[n-1],[a,o]=e.controlPoints[n];Math.hypot(a-r,o-i)<1&&t.addIssue({code:`custom`,message:`Kontrollpunkt ${n} ligger för nära föregående`})}for(let n=1;n<e.bridges.length;n++)e.bridges[n].fromM<=e.bridges[n-1].toM&&t.addIssue({code:`custom`,message:`Bron ${e.bridges[n].id} överlappar föregående`});let r=/* @__PURE__ */ new Set;for(let n of e.checkpoints)r.has(n.id)&&t.addIssue({code:`custom`,message:`Dubblett av checkpoint ${n.id}`}),r.add(n.id)});function sc(e,t,n={}){let r=e.length,i=t?r:r-1,a=new Float64Array(i*8),o=n=>{if(t)return e[(n%r+r)%r];if(n<0){let[t,n]=e[0],[r,i]=e[1];return[2*t-r,2*n-i]}if(n>=r){let[t,n]=e[r-1],[i,a]=e[r-2];return[2*t-i,2*n-a]}return e[n]};for(let e=0;e<i;e++){let r=o(e-1),s=o(e),c=o(e+1),l=o(e+2),u=Math.sqrt(Math.hypot(s[0]-r[0],s[1]-r[1])),d=Math.sqrt(Math.hypot(c[0]-s[0],c[1]-s[1])),f=Math.sqrt(Math.hypot(l[0]-c[0],l[1]-c[1]));for(let o=0;o<2;o++){let p=r[o],m=s[o],h=c[o],g=l[o],_=((m-p)/u-(h-p)/(u+d)+(h-m)/d)*d,v=((h-m)/d-(g-m)/(d+f)+(g-h)/f)*d;!t&&e===0&&n.start&&(_=n.start[o]*d*d),!t&&e===i-1&&n.end&&(v=n.end[o]*d*d);let y=e*8+o*4;a[y]=m,a[y+1]=_,a[y+2]=-3*m+3*h-2*_-v,a[y+3]=2*m-2*h+_+v}}return a}function cc(){return{x:0,z:0,dx:0,dz:0,ddx:0,ddz:0}}function lc(e,t,n){let r=e.length/8,i=Math.min(Math.max(Math.floor(t),0),r-1),a=t-i,o=i*8,s=e[o+1],c=e[o+2],l=e[o+3],u=e[o+5],d=e[o+6],f=e[o+7];return n.x=e[o]+a*(s+a*(c+a*l)),n.z=e[o+4]+a*(u+a*(d+a*f)),n.dx=s+a*(2*c+3*a*l),n.dz=u+a*(2*d+3*a*f),n.ddx=2*c+6*a*l,n.ddz=2*d+6*a*f,n}function uc(e,t,n){let r=t*8,i=e[r+1]+n*(2*e[r+2]+3*n*e[r+3]),a=e[r+5]+n*(2*e[r+6]+3*n*e[r+7]);return Math.hypot(i,a)}let dc=[0,-.5384693101056831,.5384693101056831,-.906179845938664,.906179845938664],fc=[.5688888888888889,.47862867049936647,.47862867049936647,.23692688505618908,.23692688505618908];function pc(e,t,n,r){let i=(r-n)/2,a=(n+r)/2,o=0;for(let n=0;n<5;n++)o+=fc[n]*uc(e,t,a+i*dc[n]);return o*i}function U(){return{sM:0,position:{x:0,y:0,z:0},tangent:{x:1,y:0,z:0},up:{x:0,y:1,z:0},right:{x:0,y:0,z:1},gradient:0,curvature:0,widthM:0}}function mc(){return{sM:0,lateralM:0,distanceM:0}}var hc=class{id;name;loop;lengthM;widthM;definition;checkpoints;sections;moments;tableStepM;worldId;coeffs;segments;tableU;tableDU;knotS;tableElevationIndex;elevation;grid;curvePoint=cc();slope=/* @__PURE__ */ new Float64Array(1);scratch=U();constructor(e,t={}){this.definition=e,this.id=e.id,this.name=e.name,this.loop=e.loop,this.widthM=e.trackWidthM,this.worldId=t.worldId??null,this.coeffs=sc(e.controlPoints,e.loop,{start:e.startTangent,end:e.endTangent}),this.segments=this.coeffs.length/8;let n=new Float64Array(this.segments*64+1);for(let e=0;e<this.segments;e++)for(let t=0;t<64;t++){let r=e*64+t;n[r+1]=n[r]+pc(this.coeffs,e,t/64,(t+1)/64)}this.lengthM=n[n.length-1],this.knotS=new Float64Array(this.segments+1);for(let e=0;e<=this.segments;e++)this.knotS[e]=n[e*64];let r=t.tableStepM??.5,i=Math.max(Math.ceil(this.lengthM/r),1);this.tableStepM=this.lengthM/i,this.tableU=new Float64Array(i+1);let a=0;for(let e=0;e<=i;e++){let t=e===i?this.lengthM:e*this.tableStepM;for(;a<n.length-2&&n[a+1]<=t;)a++;let r=Math.floor(a/64),o=a%64/64,s=n[a],c=n[a+1]-s,l=o+(c>0?(t-s)/c:0)/64;for(let e=0;e<4;e++){let e=s+pc(this.coeffs,r,o,l)-t;l-=e/Math.max(uc(this.coeffs,r,l),1e-9),l=Math.min(Math.max(l,o),o+1/64)}this.tableU[e]=r+l}this.tableU[i]=this.segments,this.tableDU=new Float64Array(i+1);for(let e=0;e<=i;e++){let t=this.tableU[e],n=Math.min(Math.floor(t),this.segments-1);this.tableDU[e]=1/uc(this.coeffs,n,t-n)}this.elevation=Qs(e.elevationProfile,this.lengthM,this.loop),this.tableElevationIndex=new Int32Array(i+1);for(let e=0;e<=i;e++)this.tableElevationIndex[e]=$s(this.elevation,e*this.tableStepM);this.checkpoints=[...e.checkpoints].sort((e,t)=>e.sM-t.sM),this.sections=[...e.sections].sort((e,t)=>e.fromM-t.fromM),this.moments=[...e.moments].sort((e,t)=>e.sM-t.sM),this.grid=new vc(this,t.gridCellM??32,_c(this))}wrap(e){let t=this.lengthM;if(this.loop){let n=e%t;return n<0?n+t:n}return Math.min(Math.max(e,0),t)}sampleAt(e,t){let n=this.wrap(e),r=n/this.tableStepM,i=this.tableU.length-1,a=Math.min(Math.floor(r),i-1),o=lc(this.coeffs,this.parameterAt(n,a),this.curvePoint),s=Math.hypot(o.dx,o.dz),c=o.dx/s,l=o.dz/s;t.curvature=(o.dx*o.ddz-o.dz*o.ddx)/(s*s*s);let u=this.heightAndSlope(n,a),d=this.slope[0],f=1/Math.sqrt(1+d*d);return t.sM=n,t.position.x=o.x,t.position.y=u,t.position.z=o.z,t.tangent.x=c*f,t.tangent.y=d*f,t.tangent.z=l*f,t.up.x=-d*c*f,t.up.y=f,t.up.z=-d*l*f,t.right.x=-l,t.right.y=0,t.right.z=c,t.gradient=d,t.widthM=this.widthM,t}heightAt(e){let t=this.wrap(e);return this.heightAndSlope(t,Math.min(Math.floor(t/this.tableStepM),this.tableU.length-2))}gradientAt(e){return this.heightAt(e),this.slope[0]}nearest(e,t,n,r=1/0){let i=this.grid.nearestPolylineS(e,t,r);if(i<0)return n.sM=0,n.lateralM=0,n.distanceM=1/0,n;let a=this.scratch;for(let n=0;n<2;n++){this.sampleAt(i,a);let n=e-a.position.x,r=t-a.position.z,o=a.right.z,s=-a.right.x,c=n*o+r*s,l=n*a.right.x+r*a.right.z,u=1-a.curvature*l;i=this.wrap(i+c/(Math.abs(u)>.1?u:1))}this.sampleAt(i,a);let o=e-a.position.x,s=t-a.position.z;return n.sM=i,n.lateralM=o*a.right.x+s*a.right.z,n.distanceM=Math.hypot(o,s),n}mayBeWithin(e,t,n){return this.grid.mayBeWithin(e,t,n)}positionXZ(e,t){let n=this.sampleAt(e,this.scratch).position;return t.x=n.x,t.z=n.z,t}get tableSize(){return this.tableU.length}parameterAt(e,t){let n=this.tableStepM,r=t*n,i=this.tableU[t],a=this.tableU[t+1],o=Math.min(Math.floor(i),this.segments-1);if(a<=o+1){let s=a===o+1?1/uc(this.coeffs,o,1):this.tableDU[t+1];return gc(e-r,n,i,this.tableDU[t],a,s)}let s=o+1,c=this.knotS[s];return e<c?gc(e-r,c-r,i,this.tableDU[t],s,1/uc(this.coeffs,o,1)):gc(e-c,r+n-c,s,1/uc(this.coeffs,s,0),a,this.tableDU[t+1])}heightAndSlope(e,t){let n=this.elevation,r=this.tableElevationIndex[t],i=n.s.length-2;for(;r<i&&e>=n.s[r+1];)r++;return ec(n,r,e,this.slope)}};function gc(e,t,n,r,i,a){if(t<=0)return i;let o=e/t,s=o*o,c=s*o,l=(2*c-3*s+1)*n+(c-2*s+o)*t*r+(-2*c+3*s)*i+(c-s)*t*a;return Math.min(Math.max(l,n),i)}function _c(e){return e instanceof hc?Math.max(Math.ceil((e.tableSize-1)/4),1):Math.max(Math.ceil(e.lengthM/2),1)}var vc=class{cellM;cols;rows;minX;minZ;points;pointS;segmentCount;cellStart;cellItems;coarseCols;coarseRows;coarseStart;coarseItems;constructor(e,t,n=_c(e)){this.cellM=t;let r=e.lengthM/n;this.points=new Float64Array((n+1)*2),this.pointS=new Float64Array(n+1);let i={x:0,z:0},a=1/0,o=1/0,s=-1/0,c=-1/0;for(let t=0;t<=n;t++){let l=t===n?e.lengthM:t*r;e.positionXZ(e.loop&&t===n?0:l,i),this.points[2*t]=i.x,this.points[2*t+1]=i.z,this.pointS[t]=l,a=Math.min(a,i.x),o=Math.min(o,i.z),s=Math.max(s,i.x),c=Math.max(c,i.z)}this.segmentCount=n,this.minX=a-t,this.minZ=o-t,this.cols=Math.max(Math.ceil((s-this.minX+t)/t),1),this.rows=Math.max(Math.ceil((c-this.minZ+t)/t),1);let l=this.buildLevel(this.cols,this.rows,1);this.cellStart=l.start,this.cellItems=l.items,this.coarseCols=Math.ceil(this.cols/8),this.coarseRows=Math.ceil(this.rows/8);let u=this.buildLevel(this.coarseCols,this.coarseRows,8);this.coarseStart=u.start,this.coarseItems=u.items}buildLevel(e,t,n){let r=new Int32Array(e*t+1);this.forEachSegmentCell(e,n,e=>r[e+1]++);for(let n=0;n<e*t;n++)r[n+1]+=r[n];let i=new Int32Array(r[e*t]),a=r.slice(0,e*t);return this.forEachSegmentCell(e,n,(e,t)=>{i[a[e]++]=t}),{start:r,items:i}}forEachInCell(e,t,n){if(e<0||t<0||e>=this.cols||t>=this.rows)return;let r=t*this.cols+e;for(let e=this.cellStart[r];e<this.cellStart[r+1];e++)n(this.cellItems[e])}cellOf(e,t){return[Math.floor((e-this.minX)/this.cellM),Math.floor((t-this.minZ)/this.cellM)]}mayBeWithin(e,t,n){return e>=this.minX-n&&t>=this.minZ-n&&e<=this.minX+this.cols*this.cellM+n&&t<=this.minZ+this.rows*this.cellM+n}nearestPolylineS(e,t,n=1/0){let r=Math.ceil(n/this.cellM);if(r<=3)return this.searchRings(this.cellStart,this.cellItems,this.cols,this.rows,this.cellM,r,e,t);let i=this.searchRings(this.cellStart,this.cellItems,this.cols,this.rows,this.cellM,3,e,t);return i>=0?i:this.searchRings(this.coarseStart,this.coarseItems,this.coarseCols,this.coarseRows,this.cellM*8,1/0,e,t)}searchRings(e,t,n,r,i,a,o,s){let c=Math.floor((o-this.minX)/i),l=Math.floor((s-this.minZ)/i),u=Math.min(Math.max(Math.abs(c),Math.abs(l),Math.abs(c-n),Math.abs(l-r))+1,a);this.bestD2=1/0,this.bestS=0;let d=o-this.minX-c*i,f=s-this.minZ-l*i,p=Math.max(Math.min(d,i-d,f,i-f),0);for(let a=0;a<=u;a++){let u=Math.max(l-a,0),d=Math.min(l+a,r-1),f=Math.max(c-a,0),m=Math.min(c+a,n-1);for(let r=u;r<=d;r++)if(r===l-a||r===l+a)for(let i=f;i<=m;i++)this.scanCell(e,t,r*n+i,o,s);else{let i=c-a,l=c+a;i>=0&&i<n&&this.scanCell(e,t,r*n+i,o,s),l>=0&&l<n&&this.scanCell(e,t,r*n+l,o,s)}if(this.bestD2<=(a*i+p)**2)return this.bestS}return a===1/0||u<a?this.bestS:-1}bestD2=1/0;bestS=0;scanCell(e,t,n,r,i){for(let a=e[n];a<e[n+1];a++){let e=t[a],n=this.points[2*e],o=this.points[2*e+1],s=this.points[2*e+2],c=this.points[2*e+3],l=s-n,u=c-o,d=l*l+u*u,f=d>0?Math.min(Math.max(((r-n)*l+(i-o)*u)/d,0),1):0,p=n+l*f-r,m=o+u*f-i,h=p*p+m*m;h<this.bestD2&&(this.bestD2=h,this.bestS=this.pointS[e]+(this.pointS[e+1]-this.pointS[e])*f)}}forEachSegmentCell(e,t,n){let r=this.cellM*t;for(let t=0;t<this.segmentCount;t++){let i=this.points[2*t],a=this.points[2*t+1],o=this.points[2*t+2],s=this.points[2*t+3],c=Math.floor((Math.min(i,o)-this.minX)/r),l=Math.floor((Math.max(i,o)-this.minX)/r),u=Math.floor((Math.min(a,s)-this.minZ)/r),d=Math.floor((Math.max(a,s)-this.minZ)/r);for(let r=u;r<=d;r++)for(let i=c;i<=l;i++)n(r*e+i,t)}}};let yc={x:0,y:0,z:0},bc=()=>yc;function xc(e,t,n){if(n.x=0,n.y=0,n.z=0,e.worldId===null||t.worldId===null||e.worldId===t.worldId)return n;let r=bc(e.worldId),i=bc(t.worldId);return n.x=i.x-r.x,n.y=i.y-r.y,n.z=i.z-r.z,n}let Sc=R().regex(/^[a-z0-9-]+$/),Cc=Ss([B(),B()]),wc=ms({trail:Sc,sM:B().nonnegative()});gs([ms({id:Sc,route:R().min(1)}),ms({id:Sc,name:R().min(1),loop:ss().default(!1),from:wc.optional(),to:wc.optional(),controlPoints:V(Cc),elevationProfile:V(Cc).default([]),trackWidthM:B().positive().default(4.5),slopeWidthM:B().positive().optional(),hillside:ss().optional(),bridges:V(ac).default([]),lamps:ic.default(!0),lanterns:ic.default(!0),limits:nc.prefault({}),status:ws([`open`,`coming`]).default(`open`),description:R().default(``)})]);let Tc=gs([Sc,ms({trail:Sc,fromM:B().nonnegative().optional(),toM:B().nonnegative().optional(),reverse:ss().default(!1)})]);ms({id:Sc,name:R().min(1),loop:ss().optional(),trails:V(Tc).min(1),checkpoints:V(H({id:R().min(1),sM:B().nonnegative(),label:R()})).default([]),sections:V(rc).default([]),moments:V(oc).default([]),difficulty:ws([`easy`,`medium`,`hard`]).optional(),description:R().default(``)});let Ec={positionM:.05,headingDeg:1,heightM:.03,gradient:.01};function Dc(e,t){let n=[],r=-1/0;for(let e of t.sections)e.toM>t.lengthM+1e-6&&n.push(`sektionen ${e.id} slutar efter banans slut (${e.toM} m)`),e.fromM<r&&n.push(`sektionen ${e.id} överlappar föregående sektion`),r=e.toM;for(let e of t.moments)e.sM>t.lengthM&&n.push(`ögonblicket ${e.id} ligger efter banans slut (${e.sM} m)`);let i=/* @__PURE__ */ new Set;for(let e of[...t.sections.map(e=>e.id),...t.moments.map(e=>e.id)])i.has(e)&&n.push(`dubblett av id ${e}`),i.add(e);if(n.length>0)throw Error(`${e} är ogiltigt:\n${n.join(`
`)}`)}function Oc(e,t,n){let r=typeof t==`string`?{trail:t,reverse:!1}:t,i=n.get(r.trail);if(!i)throw Error(`${e} pekar på okänt spår ${r.trail}`);let a=i.lengthM,o=r.reverse,s=(`fromM`in r?r.fromM:void 0)??(o?a:0),c=(`toM`in r?r.toM:void 0)??(o?0:a);if(s>a+1e-6||c>a+1e-6)throw Error(`${e}: biten på ${r.trail} går utanför spåret (${a.toFixed(1)} m)`);let l=o?s-c:c-s;if(i.loop&&l<=0&&(l+=a),!(l>0))throw Error(`${e}: biten på ${r.trail} har längden 0`);return{track:i,fromM:s,lengthM:l,direction:o?-1:1}}function kc(e,t,n){let r=t===`start`?e.fromM:e.fromM+e.direction*e.lengthM;return e.track.sampleAt(r,n),e.direction<0&&(n.right.x=-n.right.x,n.right.z=-n.right.z,n.gradient=-n.gradient),n}function Ac(e,t){let n=kc(e,`end`,U()),r=kc(t,`start`,U()),i=xc(e.track,t.track,{x:0,y:0,z:0}),a=Ec,o=Math.hypot(n.position.x-r.position.x-i.x,n.position.z-r.position.z-i.z);if(o>a.positionM)return`${o.toFixed(2)} m isär`;let s=n.right.x*r.right.x+n.right.z*r.right.z,c=Math.acos(Math.min(Math.max(s,-1),1))*180/Math.PI;if(c>a.headingDeg)return`riktningen skiljer ${c.toFixed(1)}°`;let l=Math.abs(n.position.y-r.position.y-i.y);if(l>a.heightM)return`höjden skiljer ${(l*100).toFixed(0)} cm`;let u=Math.abs(n.gradient-r.gradient);return u>a.gradient?`lutningen skiljer ${(u*100).toFixed(1)} procentenheter`:null}function jc(e,t,n){let r=t.trails.map(t=>Oc(e,t,n));for(let t=0;t+1<r.length;t++){let n=Ac(r[t],r[t+1]);if(n)throw Error(`${e}: övergången ${r[t].track.id} → ${r[t+1].track.id}: ${n}`)}let i=Ac(r[r.length-1],r[0])===null,a=t.loop??i;if(a&&!i)throw Error(`${e} är en slinga men slutet ansluter inte till starten`);return{legs:r,loop:a}}function Mc(e,t,n){let r=`${e}: banan ${t.id}`,{legs:i,loop:a}=jc(r,t,n),o=i[0],s=i.length===1&&o.track.id===t.id&&o.fromM===0&&o.direction===1&&Math.abs(o.lengthM-o.track.lengthM)<1e-9&&a===o.track.loop&&t.checkpoints.length===0;if(s&&t.sections.length===0&&t.moments.length===0)return o.track;let c=new Xs({id:t.id,name:t.name,loop:a,legs:i,checkpoints:s?o.track.checkpoints:t.checkpoints,sections:t.sections,moments:t.moments});return Dc(r,c),c}function Nc(e){return`${(e/1e3).toFixed(1).replace(`.`,`,`)} km`}let Pc=[`port-stockholm`,`port-stockholm-18`];function Fc(e,t,n,r){for(let i of e){if(i.footprintM<=0)continue;let e=i.footprintM+r,a=t-i.x,o=n-i.z;if(a*a+o*o<e*e)return!0}return!1}let Ic={sprint:0,climb:1,descent:2},Lc={sprint:`SPRINT`,climb:`KLÄTTRING`,descent:`UTFÖR`},Rc=U();function zc(e,t,n,r){return e.sampleAt(n,Rc),{kind:t,trailId:e.id,sM:n,x:Rc.position.x,y:Rc.position.y,z:Rc.position.z,yaw:Math.atan2(-Rc.tangent.x,-Rc.tangent.z),lateralM:0,spanM:t===`start-arch`?Math.ceil(Rc.widthM+5.6):Rc.widthM+1.6,lines:r,secondary:[],arrows:[],footprintM:0,turnRad:0,variant:0,marking:null,markings:[]}}function Bc(e,t,n,r){let i=t.filter(e=>e.kind===`start-arch`||e.kind===`finish-portal`);for(let t=Math.max(n,0);t<=Math.min(r,e.lengthM);t+=1){e.sampleAt(t,Rc);for(let e of i)if(Math.hypot(e.x-Rc.position.x,e.z-Rc.position.z)<2)return!0}return!1}function Vc(e){return e<1e3?`${Math.round(e/10)*10} m`:Nc(e)}function Hc(e,t){let n=e.lengthM,r=e.name.toUpperCase(),i=[],a=[];if(Bc(e,t,0,45))a.push(0);else{let t=Nc(n);i.push(zc(e,`start-arch`,15,[r,e.loop?`START · MÅL · ${t}`:`START · ${t}`])),a.push(0)}e.loop||Bc(e,t,n-45,n)||i.push(zc(e,`start-arch`,n-12,[r,`MÅL`])),a.push(n);let o=e=>a.some(t=>Math.abs(t-e)<25);for(let t of e.sections){let n=`${Lc[t.kind]} · ${t.name.toUpperCase()}`,r=[{sM:t.fromM,line:`START · ${Vc(t.toM-t.fromM)}`},{sM:t.toM,line:`MÅL`}];for(let a of r){if(o(a.sM))continue;let r=zc(e,`section-gate`,a.sM,[n,a.line]);r.variant=Ic[t.kind],i.push(r)}}return i}function Uc(e){let t=3735928559,n=1103547991;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);t=Math.imul(t^i,2654435761),n=Math.imul(n^i,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(n^n>>>13,3266489909),n=Math.imul(n^n>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),(t^n)>>>0}function Wc(e){let t=e>>>0;return()=>{t=t+2654435769>>>0;let e=t;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}}function Gc(e){let t=Wc(e),n=t(),r=t(),i=t(),a=t(),o=()=>{let e=(n+r>>>0)+a>>>0;return a=a+1>>>0,n=r^r>>>9,r=i+(i<<3)>>>0,i=i<<21|i>>>11,i=i+e>>>0,e/4294967296};for(let e=0;e<12;e++)o();let s=null;return{next:o,range:(e,t)=>e+(t-e)*o(),int:(e,t)=>e+Math.floor(o()*(t-e+1)),gaussian(e=0,t=1){if(s!==null){let n=s;return s=null,e+t*n}let n=0;for(;n===0;)n=o();let r=o(),i=Math.sqrt(-2*Math.log(n));return s=i*Math.sin(2*Math.PI*r),e+t*i*Math.cos(2*Math.PI*r)}}}function W(e,t){return Gc((e^Uc(t))>>>0)}function Kc(e,t,n=0){let r=(e^Math.imul(t|0,2654435761)^Math.imul(n|0,2246822519))>>>0;return r=Math.imul(r^r>>>16,2146121005),r=Math.imul(r^r>>>15,2221713035),r^=r>>>16,(r>>>0)/4294967296}function qc(e,t,n,r,i=0){let a=Math.cos(e.yaw),o=Math.sin(e.yaw);return{x:e.x+t*a+r*o,y:e.y+n,z:e.z-t*o+r*a,yaw:e.yaw+i}}let Jc={cabin:{assetId:null,floorM:.3,spec:{lengthM:6.5,depthM:5,wallM:2.6,roofRiseM:2,overhangM:.45,windows:2,door:!0}},"wax-hut":{assetId:`waxhut-a`,floorM:.3,spec:{lengthM:4.2,depthM:3.2,wallM:2.4,roofRiseM:1.3,overhangM:.35,windows:1,door:!0}},lodge:{assetId:`lodge-a`,floorM:.3,spec:{lengthM:18,depthM:10,wallM:4.6,roofRiseM:3.6,overhangM:.45,windows:4,door:!0,risalitM:1.8,risalitWidthM:5.4}},"arena-tower":{assetId:`stadion-speakertorn`,floorM:.2,spec:{lengthM:4.2,depthM:3.4,wallM:2.5,roofRiseM:1.6,overhangM:.6,windows:3,door:!1}},"arena-tent-serving":{assetId:`stadion-talt-a`,floorM:.2,spec:{lengthM:6,depthM:4,wallM:2.2,roofRiseM:1.2,overhangM:.35,windows:0,door:!1}},"arena-tent-wax":{assetId:`stadion-talt-b`,floorM:.2,spec:{lengthM:4.5,depthM:4.5,wallM:2.3,roofRiseM:2.1,overhangM:.45,windows:0,door:!0}},"arena-wax-stand":{assetId:`stadion-vallabod`,floorM:.1,spec:{lengthM:3.9,depthM:2.8,wallM:2.3,roofRiseM:.6,overhangM:.4,windows:0,door:!1}}};function Yc(e,t,n){let r=t.lengthM,i=t.depthM,a=-1/0;for(let[t,o]of[[-r/2,-i/2],[r/2,-i/2],[r/2,i/2],[-r/2,i/2],[0,0]]){let r=qc(e,t,0,o);a=Math.max(a,n(r.x,r.z))}let o=t.windows+ +!!t.door,s=t.door?Math.floor(o/2):-1,c=s>=0?-r/2+r/(o+1)*(s+1):0;return{...e,y:a+.2,x:c}}let Xc=.5*(Math.sqrt(3)-1),Zc=(3-Math.sqrt(3))/6,Qc=/* @__PURE__ */ new Float64Array(12),$c=/* @__PURE__ */ new Float64Array(12);for(let e=0;e<12;e++)Qc[e]=Math.cos(e/12*Math.PI*2),$c[e]=Math.sin(e/12*Math.PI*2);var el=class{perm=/* @__PURE__ */ new Uint8Array(512);permMod12=/* @__PURE__ */ new Uint8Array(512);constructor(e,t=`terrain-noise`){let n=W(e,t),r=/* @__PURE__ */ new Uint8Array(256);for(let e=0;e<256;e++)r[e]=e;for(let e=255;e>0;e--){let t=n.int(0,e),i=r[e];r[e]=r[t],r[t]=i}for(let e=0;e<512;e++)this.perm[e]=r[e&255],this.permMod12[e]=this.perm[e]%12}noise(e,t){let n=(e+t)*Xc,r=Math.floor(e+n),i=Math.floor(t+n),a=(r+i)*Zc,o=e-(r-a),s=t-(i-a),c=+(o>s),l=1-c,u=o-c+Zc,d=s-l+Zc,f=o-1+2*Zc,p=s-1+2*Zc,m=r&255,h=i&255,g=this.perm,_=this.permMod12,v=0,y=.5-o*o-s*s;if(y>0){let e=_[m+g[h]];y*=y,v+=y*y*(Qc[e]*o+$c[e]*s)}let b=.5-u*u-d*d;if(b>0){let e=_[m+c+g[h+l]];b*=b,v+=b*b*(Qc[e]*u+$c[e]*d)}let x=.5-f*f-p*p;if(x>0){let e=_[m+1+g[h+1]];x*=x,v+=x*x*(Qc[e]*f+$c[e]*p)}return 70*v}fbm(e,t,n,r=2,i=.5){let a=1,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=a*this.noise(e*o+l*17.3,t*o-l*9.1),c+=a,a*=i,o*=r;return s/c}ridged(e,t,n,r=2.1,i=.5){let a=1,o=1,s=1,c=0,l=0;for(let u=0;u<n;u++){let n=1-Math.abs(this.noise(e*o+u*31.7,t*o+u*11.3));n*=n,n*=s,s=Math.min(Math.max(n*2,0),1),c+=n*a,l+=a,a*=i,o*=r}return c/l}softRidged(e,t,n,r,i=2.1,a=.5){let o=r*r,s=1+r-Math.sqrt(o),c=1,l=1,u=1,d=0,f=0;for(let p=0;p<n;p++){let n=this.noise(e*l+p*31.7,t*l+p*11.3),m=(1+r-Math.sqrt(n*n+o))/s;m*=m,m*=u;let h=m*2;u=h<1?h*(2-h):1,d+=m*c,f+=c,c*=a,l*=i}return d/f}};function G(e,t,n){let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)}let tl=.8;function nl(e){let t=Jc[e].spec;return[e===`cabin`?5.4:t.lengthM/2,t.depthM/2+(t.risalitM??0)]}let rl={"cottage-red":[-3.7,3.7,-2.8,3.97],"cottage-yellow":[-3.7,3.7,-2.8,3.97],"stuga-meshy-a":[-2.65,2.65,-2.62,2.62],"longhouse-red":[-5.7,5.7,-3.2,4.37],"chapel-a":[-11.04,6.7,-4.2,4.2],"sauna-a":[-2.12,2.95,-1.82,2.4],"church-a":[-18.84,19.1,-6.2,6.2],"townhall-a":[-10.7,10.7,-5.7,8.34],"station-a":[-11.85,11.85,-11.85,13.55],"cairn-a":[-2.45,2.65,-2.74,2.53],tyska:[-24,22,-11,11],riddarholmskyrkan:[-26,34,-13,13],kupol:[-13,13,-13,13],stadshuset:[-55,55,-36,36],storkyrkan:[-31.9,29.3,-14.3,14.3],borshuset:[-20.2,20.2,-16.2,5.4],slottet:[-82.8,82.8,-62.8,62.8]};function il(e,t,n,r,i,a,o=!1){let s=Math.cos(r),c=Math.sin(r),l=e.footprint??rl[e.assetId];if(!l)return{x:t,z:n,cos:s,sin:c,halfX:0,halfZ:0,radiusM:a};let u=o?[-l[1],-l[0],l[2],l[3]]:l,d=(u[0]+u[1])/2*i,f=(u[2]+u[3])/2*i;return{x:t+d*s+f*c,z:n-d*c+f*s,cos:s,sin:c,halfX:(u[1]-u[0])/2*i,halfZ:(u[3]-u[2])/2*i,radiusM:0}}function al(e,t,n){let r=t*Math.PI/4,i=Math.cos(r),a=Math.sin(r),o=Math.max(-1,Math.min(1,i*Math.SQRT2))*e.halfX+i*e.radiusM,s=Math.max(-1,Math.min(1,a*Math.SQRT2))*e.halfZ+a*e.radiusM;return n.x=e.x+o*e.cos+s*e.sin,n.z=e.z-o*e.sin+s*e.cos,n}function ol(e,t,n){let r=[];for(let i of e){let e=t.find(e=>e.assetId===i.kind);if(!e)continue;let a=e.radiusM*i.scale,o=e.trailClearanceM??3+Math.max(a,1);n(i.x,i.z)<o||r.push({structure:i,kind:e,radiusM:a})}return r}function sl(e,t){let n=[];for(let r of e){if(!Object.hasOwn(Jc,r.kind))continue;let e=r.kind,{assetId:i}=Jc[e];(i===null||t.some(e=>e.assetId===i))&&n.push({landmark:r,house:e,yaw:r.yaw+r.turnRad})}return n}function cl(e,t,n,r){let i=[];for(let{structure:t,kind:a,radiusM:o}of ol(e,n,r))a.ground!==`max`||o<=0||i.push(il(a,t.x,t.z,t.rotationDeg*Math.PI/180,t.scale,o*.8,t.mirror??!1));for(let{landmark:e,house:r,yaw:a}of sl(t,n)){let[t,n]=nl(r);i.push({x:e.x,z:e.z,cos:Math.cos(a),sin:Math.sin(a),halfX:t,halfZ:n,radiusM:0})}return i}function ll(e,t){let n={x:0,z:0},r=t(e.x,e.z);for(let i=0;i<8;i++)al(e,i,n),r+=t(n.x,n.z);return r/9}function ul(e,t){return Math.max(0,Math.min(dl(e,t),dl(t,e)))}function dl(e,t){let n=ml(t,e.x,e.z)-e.radiusM;for(let r=0;r<4;r++)for(let i=0;i<=16;i++){let a=2*i/16-1,o=(r===0?1:r===1?-1:a)*e.halfX,s=(r===2?1:r===3?-1:a)*e.halfZ,c=e.x+o*e.cos+s*e.sin,l=e.z-o*e.sin+s*e.cos;n=Math.min(n,ml(t,c,l)-e.radiusM)}return n}function fl(e,t){let n=e.map(e=>ll(e,t)),r=e.map((e,r)=>pl(e,n[r],t)),i=e.map((e,t)=>t),a=e=>i[e]===e?e:i[e]=a(i[e]),o=e=>Math.hypot(e.halfX,e.halfZ)+e.radiusM+tl;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let s=e[t],c=e[n],l=2*tl+r[t]+r[n];Math.hypot(s.x-c.x,s.z-c.z)>=o(s)+o(c)+r[t]+r[n]||ul(s,c)<l&&(i[a(t)]=a(n))}let s=/* @__PURE__ */ new Map;return e.forEach((e,t)=>{let r=a(t),[i,o]=s.get(r)??[0,0];s.set(r,[i+n[t],o+1])}),e.map((e,n)=>{let[i,o]=s.get(a(n)),c=i/o;return{...e,heightM:c,blendM:Math.max(r[n],pl(e,c,t))}})}function pl(e,t,n){let r={x:0,z:0},i=0;for(let a=0;a<8;a++)al(e,a,r),i=Math.max(i,Math.abs(n(r.x,r.z)-t));return Math.min(24,Math.max(6,3*i))}function ml(e,t,n){let r=t-e.x,i=n-e.z,a=Math.abs(r*e.cos-i*e.sin)-e.halfX,o=Math.abs(r*e.sin+i*e.cos)-e.halfZ,s=a>0?a:0,c=o>0?o:0,l=Math.sqrt(s*s+c*c)-e.radiusM;return l>0?l:0}function hl(e,t){return(e+32768)*65536+(t+32768)}var gl=class{pads;cells=/* @__PURE__ */ new Map;constructor(e){this.pads=e;for(let t of e){let e=Math.hypot(t.halfX,t.halfZ)+t.radiusM+tl+t.blendM;for(let n=Math.floor((t.x-e)/32);n<=Math.floor((t.x+e)/32);n++)for(let r=Math.floor((t.z-e)/32);r<=Math.floor((t.z+e)/32);r++){let e=hl(n,r),i=this.cells.get(e);i?i.push(t):this.cells.set(e,[t])}}}covers(e,t){return this.cells.has(hl(Math.floor(e/32),Math.floor(t/32)))}apply(e,t,n,r=1){let i=this.cells.get(hl(Math.floor(e/32),Math.floor(t/32)));if(!i)return n;let a=n;for(let n of i){let i=ml(n,e,t);if(i>=.8+n.blendM)continue;let o=r*(1-G(tl,tl+n.blendM,i));a+=(n.heightM-a)*o}return a}};let _l=[{assetId:`lykta-tra-a`,weight:.35,heightM:2.4},{assetId:`lykta-tra-b`,weight:.25,heightM:2.2},{assetId:`lykta-tra-c`,weight:.2,heightM:2.4},{assetId:`lykta-galg`,weight:.1,heightM:2.5},{assetId:`lykta-lag`,weight:.1,heightM:1.7}];function vl(){return _l.map(({assetId:e,heightM:t})=>({assetId:e,radiusM:0,heightM:t,maxDistanceM:300,castShadow:!0,ground:`pivot`,lod:{assetId:`${e}-lod1`,fromM:60},lodNoShadow:!0}))}function yl(e){return _l.some(t=>t.assetId===e)}
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let bl=1e3,xl=1001,Sl=1002,Cl=2300,wl=2301,Tl=2302,El=2303,Dl=2400,Ol=2401,kl=2402,Al=`srgb`,jl=`srgb-linear`,Ml=`linear`,Nl=2e3;function Pl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Fl(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}let Il={};function Ll(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Rl(...e){e=Ll(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function zl(...e){e=Ll(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Bl(...e){let t=e.join(` `);t in Il||(Il[t]=!0,Rl(...e))}var Vl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let Hl=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);function Ul(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Hl[e&255]+Hl[e>>8&255]+Hl[e>>16&255]+Hl[e>>24&255]+`-`+Hl[t&255]+Hl[t>>8&255]+`-`+Hl[t>>16&15|64]+Hl[t>>24&255]+`-`+Hl[n&63|128]+Hl[n>>8&255]+`-`+Hl[n>>16&255]+Hl[n>>24&255]+Hl[r&255]+Hl[r>>8&255]+Hl[r>>16&255]+Hl[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function Wl(e,t){return(e%t+t)%t}function Gl(e,t,n){return(1-n)*e+n*t}var Kl=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ql=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Rl(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let Jl=/*@__PURE__*/ new q,Yl=/*@__PURE__*/ new ql;var J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Bl(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return Bl(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return Bl(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let Xl=/*@__PURE__*/ new J,Zl=/*@__PURE__*/ new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=/*@__PURE__*/ new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $l(){let e={enabled:!0,workingColorSpace:jl,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tu(e.r),e.g=tu(e.g),e.b=tu(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nu(e.r),e.g=nu(e.g),e.b=nu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ml:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[jl]:{primaries:t,whitePoint:r,transfer:Ml,toXYZ:Zl,fromXYZ:Ql,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Al},outputColorSpaceConfig:{drawingBufferColorSpace:Al}},[Al]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:Zl,fromXYZ:Ql,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Al}}}),e}let eu=/*@__PURE__*/ $l();function tu(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let ru;var iu=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ru===void 0&&(ru=Fl(`canvas`)),ru.width=e.width,ru.height=e.height;let t=ru.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ru}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Fl(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tu(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tu(t[e]/255)*255):t[e]=tu(t[e]);return{data:t,width:e.width,height:e.height}}return Rl(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let au=0;var ou=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Ul(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(su(r[t].image)):e.push(su(r[t]))}else e=su(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function su(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?iu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Rl(`Texture: Unable to serialize Texture.`),{})}let cu=0,lu=/*@__PURE__*/ new q;var uu=class e extends Vl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xl,i=xl,a=1006,o=1008,s=1023,c=1009,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Ul(),this.name=``,this.source=new ou(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Kl(0,0),this.repeat=new Kl(1,1),this.center=new Kl(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Rl(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Rl(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bl:e.x-=Math.floor(e.x);break;case xl:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bl:e.y-=Math.floor(e.y);break;case xl:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};uu.DEFAULT_IMAGE=null,uu.DEFAULT_MAPPING=300,uu.DEFAULT_ANISOTROPY=1,class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var du=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fu.setFromMatrixColumn(e,0).length(),i=1/fu.setFromMatrixColumn(e,1).length(),a=1/fu.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mu,e,hu)}lookAt(e,t,n){let r=this.elements;return vu.subVectors(e,t),vu.lengthSq()===0&&(vu.z=1),vu.normalize(),gu.crossVectors(n,vu),gu.lengthSq()===0&&(Math.abs(n.z)===1?vu.x+=1e-4:vu.z+=1e-4,vu.normalize(),gu.crossVectors(n,vu)),gu.normalize(),_u.crossVectors(vu,gu),r[0]=gu.x,r[4]=_u.x,r[8]=vu.x,r[1]=gu.y,r[5]=_u.y,r[9]=vu.y,r[2]=gu.z,r[6]=_u.z,r[10]=vu.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],te=r[3],ne=r[7],M=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*j+c*M,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*j+f*M,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*j+g*M,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*j+b*M,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fu.set(r[0],r[1],r[2]).length(),o=fu.set(r[4],r[5],r[6]).length(),s=fu.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pu.copy(this);let c=1/a,l=1/o,u=1/s;return pu.elements[0]*=c,pu.elements[1]*=c,pu.elements[2]*=c,pu.elements[4]*=l,pu.elements[5]*=l,pu.elements[6]*=l,pu.elements[8]*=u,pu.elements[9]*=u,pu.elements[10]*=u,t.setFromRotationMatrix(pu),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Nl,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Nl,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let fu=/*@__PURE__*/ new q,pu=/*@__PURE__*/ new du,mu=/*@__PURE__*/ new q(0,0,0),hu=/*@__PURE__*/ new q(1,1,1),gu=/*@__PURE__*/ new q,_u=/*@__PURE__*/ new q,vu=/*@__PURE__*/ new q,yu=/*@__PURE__*/ new du,bu=/*@__PURE__*/ new ql;var xu=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Rl(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xu.DEFAULT_ORDER=`XYZ`;var Su=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let Cu=0,wu=/*@__PURE__*/ new q,Tu=/*@__PURE__*/ new ql,Eu=/*@__PURE__*/ new du,Du=/*@__PURE__*/ new q,Ou=/*@__PURE__*/ new q,ku=/*@__PURE__*/ new q,Au=/*@__PURE__*/ new ql,ju=/*@__PURE__*/ new q(1,0,0),Mu=/*@__PURE__*/ new q(0,1,0),Nu=/*@__PURE__*/ new q(0,0,1),Pu={type:`added`},Fu={type:`removed`},Iu={type:`childadded`,child:null},Lu={type:`childremoved`,child:null};var Ru=class e extends Vl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Ul(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new xu,r=new ql,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new du},normalMatrix:{value:new J}}),this.matrix=new du,this.matrixWorld=new du,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tu.setFromAxisAngle(e,t),this.quaternion.multiply(Tu),this}rotateOnWorldAxis(e,t){return Tu.setFromAxisAngle(e,t),this.quaternion.premultiply(Tu),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Eu.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Du.copy(e):Du.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ou.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Eu.lookAt(Ou,Du,this.up):Eu.lookAt(Du,Ou,this.up),this.quaternion.setFromRotationMatrix(Eu),r&&(Eu.extractRotation(r.matrixWorld),Tu.setFromRotationMatrix(Eu),this.quaternion.premultiply(Tu.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(zl(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),Iu.child=e,this.dispatchEvent(Iu),Iu.child=null):zl(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fu),Lu.child=e,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Eu.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Eu.multiply(e.parent.matrixWorld)),e.applyMatrix4(Eu),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),Iu.child=e,this.dispatchEvent(Iu),Iu.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ou,e,ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ou,Au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Ru.DEFAULT_UP=/*@__PURE__*/ new q(0,1,0),Ru.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ru.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;let zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bu={h:0,s:0,l:0},Vu={h:0,s:0,l:0};function Hu(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Al){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,eu.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=eu.workingColorSpace){return this.r=e,this.g=t,this.b=n,eu.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=eu.workingColorSpace){if(e=Wl(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Hu(i,r,e+1/3),this.g=Hu(i,r,e),this.b=Hu(i,r,e-1/3)}return eu.colorSpaceToWorking(this,r),this}setStyle(e,t=Al){function n(t){t!==void 0&&parseFloat(t)<1&&Rl(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Rl(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Rl(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Al){let n=zu[e.toLowerCase()];return n===void 0?Rl(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tu(e.r),this.g=tu(e.g),this.b=tu(e.b),this}copyLinearToSRGB(e){return this.r=nu(e.r),this.g=nu(e.g),this.b=nu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Al){return eu.workingToColorSpace(Uu.copy(this),e),Math.round(K(Uu.r*255,0,255))*65536+Math.round(K(Uu.g*255,0,255))*256+Math.round(K(Uu.b*255,0,255))}getHexString(e=Al){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=eu.workingColorSpace){eu.workingToColorSpace(Uu.copy(this),t);let n=Uu.r,r=Uu.g,i=Uu.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=eu.workingColorSpace){return eu.workingToColorSpace(Uu.copy(this),t),e.r=Uu.r,e.g=Uu.g,e.b=Uu.b,e}getStyle(e=Al){eu.workingToColorSpace(Uu.copy(this),e);let t=Uu.r,n=Uu.g,r=Uu.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Bu),this.setHSL(Bu.h+e,Bu.s+t,Bu.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bu),e.getHSL(Vu);let n=Gl(Bu.h,Vu.h,t),r=Gl(Bu.s,Vu.s,t),i=Gl(Bu.l,Vu.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let Uu=/*@__PURE__*/ new Y;Y.NAMES=zu;function Wu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ku(i))i.isRenderTargetTexture?(Rl(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ku(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Gu(e){let t={};for(let n=0;n<e.length;n++){let r=Wu(e[n]);for(let e in r)t[e]=r[e]}return t}function Ku(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function qu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ju(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Yu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Xu=class extends Yu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:i=e,o=2*t-n;break;case kl:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ol:a=e,s=2*n-t;break;case kl:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Zu=class extends Yu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Qu=class extends Yu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$u=class extends Yu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nd(n,t,g,y,r);i[p]=ed(x,o,_,b,m)}return i}};function ed(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function td(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ed(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=td(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=qu(t,this.TimeBufferType),this.values=qu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qu(e.times,Array),values:qu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ju(e.settings)&&(n.settings={inTangents:qu(e.settings.inTangents,Array),outTangents:qu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $u(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cl:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case Tl:t=this.InterpolantFactoryMethodSmooth;break;case El:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Rl(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cl;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ju(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ju(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(zl(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(zl(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){zl(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){zl(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Pl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){zl(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Tl,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ju(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function id(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ad(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rd.prototype.ValueTypeName=``,rd.prototype.TimeBufferType=Float32Array,rd.prototype.ValueBufferType=Float32Array,rd.prototype.DefaultInterpolation=wl;var od=class extends rd{constructor(e,t,n){super(e,t,n)}};od.prototype.ValueTypeName=`bool`,od.prototype.ValueBufferType=Array,od.prototype.DefaultInterpolation=Cl,od.prototype.InterpolantFactoryMethodLinear=void 0,od.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};sd.prototype.ValueTypeName=`color`;var cd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};cd.prototype.ValueTypeName=`number`;var ld=class extends Yu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ql.slerpFlat(i,0,a,c-o,a,c,s);return i}},ud=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}};ud.prototype.ValueTypeName=`quaternion`,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends rd{constructor(e,t,n){super(e,t,n)}};dd.prototype.ValueTypeName=`string`,dd.prototype.ValueBufferType=Array,dd.prototype.DefaultInterpolation=Cl,dd.prototype.InterpolantFactoryMethodLinear=void 0,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`vector`;let pd=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),md=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),hd=[`material`,`materials`,`bones`,`map`];var gd=class{constructor(e,t,n){let r=n||_d.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_d=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pd,``)}static parseTrackName(e){let t=md.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rl(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){zl(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){zl(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){zl(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){zl(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){zl(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){zl(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){zl(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;zl(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){zl(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){zl(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_d.Composite=gd,_d.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_d.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_d.prototype.GetterByBindingType=[_d.prototype._getValue_direct,_d.prototype._getValue_array,_d.prototype._getValue_arrayElement,_d.prototype._getValue_toArray],_d.prototype.SetterByBindingTypeAndVersioning=[[_d.prototype._setValue_direct,_d.prototype._setValue_direct_setNeedsUpdate,_d.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_array,_d.prototype._setValue_array_setNeedsUpdate,_d.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_arrayElement,_d.prototype._setValue_arrayElement_setNeedsUpdate,_d.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_fromArray,_d.prototype._setValue_fromArray_setNeedsUpdate,_d.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Rl(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:/*@__PURE__*/ new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new J},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new J}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new J},normalScale:{value:/*@__PURE__*/ new Kl(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new J},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new J}},sprite:{diffuse:{value:/*@__PURE__*/ new Y(16777215)},opacity:{value:1},center:{value:/*@__PURE__*/ new Kl(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new J},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new J},alphaTest:{value:0}}},vd={basic:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:/*@__PURE__*/ new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:/*@__PURE__*/ new Y(0)},specular:{value:/*@__PURE__*/ new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:/*@__PURE__*/ new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:/*@__PURE__*/ new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ Gu([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ Gu([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new J}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:/*@__PURE__*/ Gu([Z.common,Z.displacementmap,{referencePosition:{value:/*@__PURE__*/ new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:/*@__PURE__*/ Gu([Z.lights,Z.fog,{color:{value:/*@__PURE__*/ new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};vd.physical={uniforms:/*@__PURE__*/ Gu([vd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new J},clearcoatNormalScale:{value:/*@__PURE__*/ new Kl(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new J},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new J},transmissionSamplerSize:{value:/*@__PURE__*/ new Kl},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new J},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new Y(0)},specularColor:{value:/*@__PURE__*/ new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new J},anisotropyVector:{value:/*@__PURE__*/ new Kl},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new J}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},(/* @__PURE__ */ new J()).set(-1,0,0,0,1,0,0,0,1),(/* @__PURE__ */ new J()).set(-1,0,0,0,1,0,0,0,1),new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Q=[.8,.6],yd=1500;`${Q[0].toFixed(3)}${Q[1].toFixed(3)}${(-Q[1]).toFixed(3)}${Q[0].toFixed(3)}`,`${1e-6.toExponential()}`,bd(X.color_vertex);function bd(e){let t=`vColor.rgb *= instanceColor.rgb;`;if(!e.includes(t))throw Error(`color_vertex saknar multiplikationen med instanceColor (three har ändrat den)`);return e.replace(t,``)}`${[.939,.787,.392].map(e=>e.toFixed(3)).join(`, `)}`,`${.9.toFixed(2)}`,`${1 .toFixed(3)}${.2.toFixed(3)}`,`${yd.toFixed(1)}${(1.4/yd).toFixed(6)}${676 .toFixed(1)}${26 .toFixed(1)}`,`${Q[0].toFixed(3)}${Q[1].toFixed(3)}`;let xd=.09;new Y(`#ffffff`),new Y(`#f1f5fb`),new Y(`#7d2219`),new Y(`#5c1913`),new Y(`#ece8de`),new Y(`#3d2c22`),new Y(`#7b7e82`),new Y(`#5d6064`),new Y(`#a3a5a6`),new Y(`#8d9093`),new Y(`#5f6469`);function Sd(e){return e.widthM/2+.95}let Cd=.15,wd=Ss([B(),B()]),Td=vs(`type`,[H({type:Es(`rect`),minX:B(),minZ:B(),maxX:B(),maxZ:B(),cornerM:B().nonnegative().default(0)}).refine(e=>e.maxX>e.minX&&e.maxZ>e.minZ,`Rektangeln måste ha positiv utbredning`),H({type:Es(`ellipse`),cx:B(),cz:B(),rx:B().positive(),rz:B().positive()}),H({type:Es(`polygon`),points:V(wd).min(3)})]),Ed={id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),shape:Td,blendM:B().positive(),warpScale:B().nonnegative().default(1)},Dd=H({...Ed,kind:Es(`mountain`),footHeightM:B(),crestHeightM:B(),rise:H({from:wd,to:wd}),steepness:B().positive().default(1.7),ridgeAmplitudeM:B().nonnegative(),ridgeWavelengthM:B().positive().default(700)}),Od=H({id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),shape:Td,blendM:B().positive(),heightM:B().positive(),warpScale:B().nonnegative().default(.15)}),kd=vs(`kind`,[Dd,H({...Ed,kind:Es(`lake`),surfaceHeightM:B(),basinM:B().nonnegative().default(0),islands:V(Od).default([])}),H({...Ed,kind:Es(`fields`),heightM:B(),undulationM:B().nonnegative(),undulationWavelengthM:B().positive().default(520),fences:H({angleDeg:B(),spacingM:Ss([B().positive(),B().positive()]),share:B().min(0).max(1)}).optional(),ditches:H({perStrip:B().int().positive(),offsetM:B().default(3),depthM:B().positive(),widthM:B().positive()}).optional()})]),Ad=H({id:R().regex(/^[a-z0-9-]+$/),kind:R().min(1),x:B(),z:B(),rotationDeg:B().default(0),scale:B().positive().default(1),mirror:ss().default(!1)}),jd=H({id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),points:V(wd).min(2),bedWidthM:B().positive(),depthM:B().positive(),bankSlope:B().positive(),fall:H({at:wd,dropM:B().positive(),gorgeM:B().positive()}).optional(),inCorridor:ss().default(!1),vak:H({sM:B().nonnegative(),lengthM:B().positive(),widthM:B().positive()}).optional()}),Md=H({id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),trail:R().min(1),fromM:B().nonnegative(),toM:B().positive(),wallHeightM:B().positive()}),Nd=H({id:R().regex(/^[a-z0-9-]+$/),points:V(wd).min(2),widthM:B().positive().default(2.4),style:ws([`snowmobile`,`skating`,`path`]).default(`snowmobile`)}),Pd=H({id:R().regex(/^[a-z0-9-]+$/),points:V(wd).min(2)}),Fd=H({id:R().regex(/^[a-z0-9-]+$/),points:V(wd).min(2).optional(),follow:H({trail:R(),fromM:B(),toM:B(),offsetM:B()}).optional(),spacingM:B().positive().default(30)}).refine(e=>+!!e.points+ +!!e.follow==1,{message:`en fjälled har antingen points eller follow`}),Id=H({id:R().regex(/^[a-z0-9-]+$/),x:B(),z:B(),radiusM:B().positive(),tents:B().int().nonnegative(),fishers:B().int().nonnegative(),edgeM:B().nonnegative().default(15)}),Ld=H({id:R().regex(/^[a-z0-9-]+$/),kind:ws([`reindeer`]),x:B(),z:B(),radiusM:B().positive(),count:B().int().positive()}),Rd=H({id:R().regex(/^[a-z0-9-]+$/),trail:R().optional(),fromM:B().nonnegative().optional(),toM:B().positive().optional(),points:V(wd).min(2).optional(),setbackM:B().positive(),lampSpacingM:B().nonnegative().default(24)}).refine(e=>e.trail!==void 0&&e.toM!==void 0||e.points!==void 0,{message:`En gata går längs ett spår (trail, fromM, toM) eller längs punkter (points)`}),zd=H({id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),x:B(),z:B(),radiusM:B().positive(),streets:V(Rd).min(1),finish:H({trail:R().min(1),sM:B().nonnegative(),fromM:B().nonnegative(),toM:B().positive()}).optional(),horses:B().int().nonnegative().default(8)}),Bd=H({id:R().regex(/^[a-z0-9-]+$/),trail:R().min(1),fromM:B().nonnegative(),toM:B().positive(),side:ws([`left`,`right`]),offsetM:B().positive(),kinds:V(R().min(1)).min(1),corners:ss().default(!0),lamps:H({spacingM:B().positive(),phaseM:B().nonnegative().default(0)}).optional()}).refine(e=>e.toM>e.fromM,`Husradens toM måste vara större än fromM`),Vd=H({id:R().regex(/^[a-z0-9-]+$/),points:V(wd).min(3),kinds:V(R().min(1)).min(1),clearM:B().nonnegative().default(16)}),Hd=H({id:R().regex(/^[a-z0-9-]+$/),island:R().min(1),kind:R().min(1),clearM:B().nonnegative().default(8)}),Ud=H({id:R().regex(/^[a-z0-9-]+$/),island:R().min(1),kinds:V(R().min(1)).min(1),spacingM:Ss([B().positive(),B().positive()]),wanderM:B().nonnegative().default(3),alleyM:B().positive().default(4),insetM:B().nonnegative().default(7),bandM:B().positive().optional(),clearM:B().nonnegative().default(14),scale:Ss([B().positive(),B().positive()]).optional(),setbackM:B().nonnegative().default(0)}),Wd=H({id:R().regex(/^[a-z0-9-]+$/),kind:R().min(1),x:B(),z:B(),rotationDeg:B(),leftM:B().positive(),rightM:B().positive()}),Gd=H({id:R().regex(/^[a-z0-9-]+$/),trail:R().min(1),fromM:B().nonnegative(),toM:B().positive(),spacingM:B().positive().default(20),offsetM:B().positive().default(4)}),Kd=H({id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),x:B(),z:B(),heightM:B(),plateauRadiusM:B().positive(),radiusM:B().positive()});H({warpM:B().nonnegative(),warpWavelengthM:B().positive(),treeLineM:B(),forest:H({heightM:B(),undulationM:B().nonnegative(),undulationWavelengthM:B().positive().default(900),bogs:H({share:B().min(0).max(1),wavelengthM:B().positive()}).optional()}),glades:V(H({id:R().regex(/^[a-z0-9-]+$/),x:B(),z:B(),radiusM:B().positive()})).default([]),areas:V(kd),viewpoints:V(Kd).default([]),structures:V(Ad).default([]),snowmobileTracks:V(Nd).default([]),pressureRidges:V(Pd).default([]),winterTrails:V(Fd).default([]),fishing:V(Id).default([]),herds:V(Ld).default([]),fauna:H({hareTracksPerKm2:B().nonnegative(),haresPerKm2:B().nonnegative()}).optional(),streams:V(jd).default([]),passes:V(Md).default([]),towns:V(zd).default([]),houseRows:V(Bd).default([]),blocks:V(Vd).default([]),quays:V(Hd).default([]),fills:V(Ud).default([]),overpasses:V(Wd).default([]),torches:V(Gd).default([])}).superRefine((e,t)=>{let n=e.areas.map(e=>e.kind);for(let e of[`mountain`,`lake`,`fields`])n.filter(t=>t===e).length>1&&t.addIssue({code:`custom`,message:`Högst ett område av typen ${e}`});for(let n of e.viewpoints)n.radiusM<=n.plateauRadiusM&&t.addIssue({code:`custom`,message:`Utsiktspunkten ${n.id}: radien ≤ platån`})});function qd(){return{weights:/* @__PURE__ */ new Float64Array(4),iceEdgeM:1/0,mountainT:0,viewpoint:0,basin:0,bog:0,glade:0,island:0,islandHeightM:0}}function Jd(e,t,n){let r=1/0,i=!1;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[o],[l,u]=e[a],d=l-s,f=u-c,p=d*d+f*f,m=p>0?Math.min(Math.max(((t-s)*d+(n-c)*f)/p,0),1):0,h=t-(s+d*m),g=n-(c+f*m);r=Math.min(r,h*h+g*g),c>n!=u>n&&t<s+(n-c)/(u-c)*d&&(i=!i)}let a=Math.sqrt(r);return i?-a:a}function Yd(e,t,n){if(e.type===`polygon`)return Jd(e.points,t,n);if(e.type===`rect`){let r=Math.min(e.cornerM,(e.maxX-e.minX)/2,(e.maxZ-e.minZ)/2),i=(e.minX+e.maxX)/2,a=(e.minZ+e.maxZ)/2,o=Math.abs(t-i)-((e.maxX-e.minX)/2-r),s=Math.abs(n-a)-((e.maxZ-e.minZ)/2-r);return Math.hypot(Math.max(o,0),Math.max(s,0))+Math.min(Math.max(o,s),0)-r}let r=(t-e.cx)/e.rx,i=(n-e.cz)/e.rz;return(Math.hypot(r,i)-1)*Math.min(e.rx,e.rz)}function Xd(e,t){if(t<=e.plateauRadiusM)return 1;if(t>=e.radiusM)return 0;let n=e.radiusM-e.plateauRadiusM,r=(t-e.plateauRadiusM)/n,i=12/n,a=r<i?r*r/(2*i):r-i/2,o=Math.min(a/(1-i/2),1);return(1-o)*(1-o)}var Zd=class{definition;treeLineM;forestHeightM;mountain;lake;fields;noise;invWarp;invForest;riseDX=0;riseDZ=0;invRiseLen2=0;invRidge=1;invFields=1;sample=qd();bogThreshold;constructor(e,t){this.definition=e,this.treeLineM=e.treeLineM,this.forestHeightM=e.forest.heightM,this.noise=new el(t,`regions`);let n=e.forest.bogs?.share??0;if(this.bogThreshold=.22*Math.sqrt(2)*Qd(1-2*n),this.invWarp=1/e.warpWavelengthM,this.invForest=1/e.forest.undulationWavelengthM,this.mountain=e.areas.find(e=>e.kind===`mountain`)??null,this.lake=e.areas.find(e=>e.kind===`lake`)??null,this.fields=e.areas.find(e=>e.kind===`fields`)??null,this.mountain){let[e,t]=this.mountain.rise.from,[n,r]=this.mountain.rise.to;this.riseDX=n-e,this.riseDZ=r-t,this.invRiseLen2=1/(this.riseDX*this.riseDX+this.riseDZ*this.riseDZ),this.invRidge=1/this.mountain.ridgeWavelengthM}this.fields&&(this.invFields=1/this.fields.undulationWavelengthM)}regionWeightsAt(e,t,n){let r=this.sampleAt(e,t,this.sample);for(let e=0;e<4;e++)n[e]=r.weights[e]}sampleAt(e,t,n){let r=this.definition,i=this.noise.noise(e*this.invWarp,t*this.invWarp),a=this.noise.noise(e*this.invWarp+31.7,t*this.invWarp-17.3),o=n.weights,s=0,c=0,l=0;if(n.iceEdgeM=1/0,n.basin=0,n.mountainT=0,n.island=0,n.islandHeightM=0,this.mountain){let o=this.mountain,c=r.warpM*o.warpScale,l=Yd(o.shape,e+c*i,t+c*a);s=1-G(-o.blendM/2,o.blendM/2,l);let[u,d]=o.rise.from,f=((e-u)*this.riseDX+(t-d)*this.riseDZ)*this.invRiseLen2;n.mountainT=f<=1?Math.max(f,0):1+Cd*(1-Math.exp(-(f-1)/Cd))}if(this.lake){let o=this.lake,s=r.warpM*o.warpScale,l=Yd(o.shape,e+s*i,t+s*a),u=l;c=1-G(0,o.blendM,l),n.basin=o.basinM>0?1-G(0,o.basinM,l):0;for(let s of o.islands){let o=r.warpM*s.warpScale,c=Yd(s.shape,e+o*i,t+o*a);if(-c>u&&(u=-c),c<0){let e=G(0,s.blendM,-c);e>n.island&&(n.island=e,n.islandHeightM=s.heightM)}}n.island>0&&(c*=1-n.island),n.iceEdgeM=u}if(this.fields){let n=this.fields,o=r.warpM*n.warpScale,s=Yd(n.shape,e+o*i,t+o*a);l=1-G(-n.blendM/2,n.blendM/2,s)}let u=s+c+l;u>1?(o[0]=0,o[1]=s/u,o[2]=c/u,o[3]=l/u):(o[0]=1-u,o[1]=s,o[2]=c,o[3]=l);let d=0;for(let n of r.viewpoints){let r=Math.hypot(e-n.x,t-n.z);r<n.radiusM&&(d=Math.max(d,Xd(n,r)))}n.viewpoint=d,n.bog=0;let f=r.forest.bogs;if(f&&o[0]>.3){let r=this.noise.fbm(e/f.wavelengthM+41.3,t/f.wavelengthM-8.9,3);n.bog=G(this.bogThreshold,this.bogThreshold+.08,r)*G(.3,.8,o[0])*(1-d)}n.glade=0;for(let i of r.glades){let r=Math.hypot(e-i.x,t-i.z);if(r>i.radiusM*1.6)continue;let a=i.radiusM*(1+.25*this.noise.noise(e*.03+9.1,t*.03));n.glade=Math.max(n.glade,1-G(a*.8,a,r))}return n}landHeightFrom(e,t,n){let r=n.weights,i=1-r[2],a=this.lake?this.lake.surfaceHeightM:this.forestHeightM;if(i>0){let o=this.definition.forest;if(a=(o.heightM+o.undulationM*this.noise.noise(e*this.invForest-7.1,t*this.invForest))*r[0],r[1]>0&&(a+=this.mountainHeight(e,t,n)*r[1]),r[3]>0&&this.fields){let n=this.fields,i=this.noise.fbm(e*this.invFields+3.3,t*this.invFields-41.9,2);a+=(n.heightM+n.undulationM*i)*r[3]}if(a/=i,this.lake&&n.basin>0){let e=this.lake.surfaceHeightM+3;a-=n.basin*n.basin*.85*(a-e)}this.lake&&n.island>0&&(a=this.lake.surfaceHeightM+n.islandHeightM)}return a}get ditchPattern(){let e=this.fields,t=e?.ditches;if(!e?.fences||!t)return null;let n=e.fences.angleDeg*Math.PI/180;return{cos:Math.cos(n),sin:Math.sin(n),offsetM:t.offsetM,spacingM:e.fences.spacingM[0]/t.perStrip,halfWidthM:t.widthM/2}}ditchDepth(e,t){let n=this.fields,r=n?.ditches;if(!n?.fences||!r)return 0;let i=n.fences.angleDeg*Math.PI/180,a=e*Math.cos(i)+t*Math.sin(i)-r.offsetM,o=n.fences.spacingM[0]/r.perStrip,s=a-Math.floor(a/o)*o,c=Math.min(s,o-s),l=r.widthM/2;return c>=l?0:r.depthM*.5*(1+Math.cos(Math.PI*c/l))}flatten(e,t,n,r){let i=r,a=n.weights[2];return this.lake&&a>0&&(i+=(this.lake.surfaceHeightM-i)*a),n.viewpoint>0&&(i=this.applyViewpoints(e,t,i)),i}applyViewpoints(e,t,n){let r=n;for(let n of this.definition.viewpoints){let i=Math.hypot(e-n.x,t-n.z);i>=n.radiusM||(r+=(n.heightM-r)*Xd(n,i))}return r}macroHeight(e,t){let n=this.sampleAt(e,t,this.sample);return this.flatten(e,t,n,this.landHeightFrom(e,t,n))}mountainHeight(e,t,n){let r=this.mountain,i=n.mountainT,a=1+.12*this.noise.noise(e*45e-5+19.1,t*45e-5),o=r.footHeightM+(r.crestHeightM-r.footHeightM)*a*i**r.steepness,s=this.invRidge,c=e*s+.22*this.noise.noise(e*s*.7+41.2,t*s*.7-7.9),l=t*s+.22*this.noise.noise(e*s*.7-13.6,t*s*.7+29.4),u=this.noise.softRidged(c,l,2,.25,2.1,.45),d=this.noise.fbm(e*s*.55+5.5,t*s*.55,2),f=Math.min(i,1);return o+(r.ridgeAmplitudeM*(.25+.75*f)*(u*2.4-1.3)+r.ridgeAmplitudeM*.7*f*f*d)*(1-n.viewpoint)}};function Qd(e){let t=-Math.log((1-e)*(1+e)),n;if(t<5){let e=t-2.5;n=2.81022636e-8;for(let t of[3.43273939e-7,-35233877e-13,-439150654e-14,.00021858087,-.00125372503,-.00417768164,.246640727,1.50140941])n=t+n*e}else{let e=Math.sqrt(t)-3;n=-.000200214257;for(let t of[.000100950558,.00134934322,-.00367342844,.00573950773,-.0076224613,.00943887047,1.00167406,2.83297682])n=t+n*e}return n*e}let $d={"gamlastan-1":10.4,"gamlastan-2":9.2,"gamlastan-3":12.6,"gamlastan-4":9.8,"gamlastan-5":8.6,"gamlastan-6":10,"gamlastan-7":11.4,"gamlastan-8":8.8,"gamlastan-horn-1":10.4,"gamlastan-horn-2":11.4,"gamlastan-horn-3":9.8},ef=[`gamlastan-horn-1`,`gamlastan-horn-2`,`gamlastan-1`,`gamlastan-2`,`gamlastan-3`,`gamlastan-4`,`gamlastan-5`,`gamlastan-6`,`gamlastan-7`,`gamlastan-8`,`gamlastan-horn-3`],tf={"gamlastan-horn-1":`gamlastan-horn-1-sp`,"gamlastan-horn-2":`gamlastan-horn-2-sp`,"gamlastan-horn-3":`gamlastan-horn-3-sp`};function nf(e,t,n){let r=e.length-1,i=t=>{let n=tf[e[t]];n&&(e[t]=n)};t?i(0):n&&i(r)}let rf=Object.fromEntries(Object.entries($d).flatMap(([e,t])=>[[e,t],...tf[e]?[[tf[e],t]]:[],[`${e}-lod2`,t]])),af=[`gamlastan-horn-1`,`gamlastan-horn-2`,`gamlastan-horn-3`],of={"gamlastan-1":`ockra`,"gamlastan-2":`red`,"gamlastan-3":`cream`,"gamlastan-4":`salmon`,"gamlastan-5":`yellow`,"gamlastan-6":`orange`,"gamlastan-7":`cream`,"gamlastan-8":`red`,"gamlastan-horn-1":`ockra`,"gamlastan-horn-2":`cream`,"gamlastan-horn-3":`salmon`},sf=e=>of[e.replace(/-sp$/,``)];function cf(e,t,n){let r=Math.floor(e.next()*t.length),i=n?sf(n):void 0;for(let e of[!0,!1])for(let a=0;a<t.length;a++){let o=t[(r+a)%t.length];if(!(o===n&&t.length>1)&&!(e&&i!==void 0&&sf(o)===i))return o}return t[r]}let lf={"kaj-a":8,"kaj-b":8,"kaj-c":8},uf=/* @__PURE__ */ new WeakMap;function df(e){let t=uf.get(e);if(t)return t;let n=[...ff(e),..._f(e),...yf(e)],r=[...n,...bf(e,n),...xf(e)];return uf.set(e,r),r}function ff(e){let t=[],n=U();for(let r of e.regions?.definition.houseRows??[]){let i=e.trails.find(e=>e.id===r.trail);if(!i)throw Error(`Husraden ${r.id}: okänt spår ${r.trail}`);let a=r.kinds.filter(e=>rf[e]!==void 0);if(a.length!==r.kinds.length||a.length===0)throw Error(`Husraden ${r.id}: okänd husmodul i ${r.kinds.join(`, `)}`);let o=W(e.seed,`house-row:${r.id}`),s=r.side===`right`?1:-1,c=Math.min(r.toM,i.lengthM),l=(e,t)=>cf(o,e,t),u=[],d=0,f=Math.max(...af.map(e=>rf[e]));r.corners&&(u.push(l(af,null)),d+=rf[u[0]]);let p=c-r.fromM;for(;;){let e=l(a,u[u.length-1]??null),t=rf[e];if(d+t+(r.corners?f:0)>p)break;u.push(e),d+=t}let m=!!r.corners&&d+f<=p;m&&u.push(l(af,u[0])),r.corners&&nf(u,s===-1,m);let h=r.fromM;for(let a of u){let o=rf[a];i.sampleAt(h+o/2,n);let c=n.right,l=n.position.x+c.x*s*r.offsetM,u=n.position.z+c.z*s*r.offsetM,d=-c.z*(o/2),f=c.x*(o/2);t.push({assetId:a,x:l,y:Math.max(e.heightAt(l+d,u+f),e.heightAt(l-d,u-f)),z:u,rotationY:Math.atan2(-s*c.x,-s*c.z),scale:1,radiusM:0}),h+=o}}return t}function pf(e,t,n,r){let i=r;for(let a of e.trails)i=Math.min(i,a.nearest(t,n,mf,r).distanceM);return i}let mf=mc();function hf(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}let n=t>0?1:-1;return e.map(([t,r],i)=>{let[a,o]=e[(i+1)%e.length],s=Math.hypot(a-t,o-r),c=(a-t)/s,l=(o-r)/s;return{ax:t,az:r,dx:c,dz:l,len:s,nx:l*n,nz:-c*n}})}function gf(e,t,n,r,i){let a=e.scale??1,o=il({assetId:e.kind},e.x,e.z,e.rotationDeg*Math.PI/180,a,i);if(o.halfX===0&&o.halfZ===0)return Math.hypot(o.x-t,o.z-n)<o.radiusM*a+r;let s=t-o.x,c=n-o.z,l=s*o.cos-c*o.sin,u=s*o.sin+c*o.cos;return Math.abs(l)<o.halfX+r&&Math.abs(u)<o.halfZ+r}function _f(e){let t=[],n=e.regions?.definition.blocks??[],r=e.regions?.definition.structures??[],i=t=>e.profile.vegetation.setPieces.find(e=>e.assetId===t)?.radiusM??0;for(let a of n){let n=W(e.seed,`block:${a.id}`),o=(e,t)=>cf(n,e,t),s=null;for(let n of hf(a.points)){let c=[],l=0,u=Math.max(...af.map(e=>rf[e]));for(n.len>=u*2&&(c.push(o(af,s)),l+=rf[c[0]]);;){let e=o(a.kinds,c[c.length-1]??null),t=rf[e];if(l+t+u>n.len)break;c.push(e),l+=t}let d=c.length>0&&l+u<=n.len;d&&c.push(o(af,c[0])),s=d?c[c.length-1]:null,nf(c,n.nz*n.dx-n.nx*n.dz>0,d);let f=(n.len-c.reduce((e,t)=>e+rf[t],0))/2;for(let o of c){let s=rf[o],c=n.ax+n.dx*(f+s/2),l=n.az+n.dz*(f+s/2);if(f+=s,pf(e,c,l,a.clearM+1)<a.clearM)continue;let u=c-n.nx*(11/2),d=l-n.nz*(11/2);if(r.some(e=>gf(e,u,d,7,i(e.kind))))continue;let p=n.dx*(s/2),m=n.dz*(s/2);t.push({assetId:o,x:c,y:Math.max(e.heightAt(c+p,l+m),e.heightAt(c-p,l-m)),z:l,rotationY:Math.atan2(n.nx,n.nz),scale:1,radiusM:0})}}}return t}function vf(e,t,n){let r=e.replace(/-[abc]$/,``),i=[`a`,`b`,`c`].map(e=>`${r}-${e}`).filter(e=>e in lf);return i.length<3?e:i[((Math.imul(Math.round(t*4),73856093)^Math.imul(Math.round(n*4),19349663))>>>0)%i.length]}function yf(e){let t=[],n=e.regions;if(!n)return t;let r=n.definition.areas.find(e=>e.kind===`lake`);for(let i of n.definition.quays){let n=r&&r.kind===`lake`?r.islands.find(e=>e.id===i.island):void 0;if(!n||n.shape.type!==`polygon`)throw Error(`Kajen ${i.id}: ingen ö med polygon ${i.island}`);let a=lf[i.kind];if(a===void 0)throw Error(`Kajen ${i.id}: okänd modul ${i.kind}`);for(let o of hf(n.shape.points)){let n=Math.max(1,Math.ceil(o.len/a));for(let a=0;a<n;a++){let s=o.len*(a+.5)/n,c=o.ax+o.dx*s,l=o.az+o.dz*s;pf(e,c,l,i.clearM+1)<i.clearM||t.push({assetId:vf(i.kind,c,l),x:c,y:r&&r.kind===`lake`?r.surfaceHeightM:0,z:l,rotationY:Math.atan2(o.nx,o.nz),scale:1,radiusM:0})}}}return t}function bf(e,t){let n=[],r=e.regions;if(!r)return n;let i=r.definition.areas.find(e=>e.kind===`lake`),a=i&&i.kind===`lake`?i.islands:[],o=r.definition.structures,s=t=>e.profile.vegetation.setPieces.find(e=>e.assetId===t)?.radiusM??0,c=/* @__PURE__ */ new Map,l=(e,t)=>`${Math.floor(e/10)},${Math.floor(t/10)}`,u=e=>{let t=e.x-Math.sin(e.rotationY)*(11*e.scale/2),n=e.z-Math.cos(e.rotationY)*(11*e.scale/2),r=l(t,n),i=c.get(r);i?i.push(t,n):c.set(r,[t,n])};for(let e of t)e.assetId.startsWith(`kaj-`)||u(e);let d=(e,t,n)=>{let r=Math.floor(e/10),i=Math.floor(t/10);for(let a=r-1;a<=r+1;a++)for(let r=i-1;r<=i+1;r++){let i=c.get(`${a},${r}`);if(i){for(let r=0;r<i.length;r+=2)if(Math.hypot(i[r]-e,i[r+1]-t)<n)return!1}}for(let n of o)if(gf(n,e,t,7.5,s(n.kind)))return!1;for(let[n,r]of f)if(Math.hypot(n-e,r-t)<Sf)return!1;return!0},f=[];for(let e of r.definition.overpasses){let t=e.rotationDeg*Math.PI/180,n=Math.cos(t),r=-Math.sin(t);f.push([e.x+n*(e.rightM+5),e.z+r*(e.rightM+5)],[e.x-n*(e.leftM+5),e.z-r*(e.leftM+5)])}for(let t of r.definition.fills){let r=a.find(e=>e.id===t.island);if(!r||r.shape.type!==`polygon`)throw Error(`Utfyllnaden ${t.id}: ingen ö med polygon ${t.island}`);let i=r.shape.points,o=W(e.seed,`fill:${t.id}`),s=1/0,c=-1/0,l=1/0,f=-1/0;for(let[e,t]of i)s=Math.min(s,e),c=Math.max(c,e),l=Math.min(l,t),f=Math.max(f,t);let p=(e,n)=>{let r=-Jd(i,e,n);return r>t.insetM&&(t.bandM===void 0||r<t.bandM)};for(let r=l+t.spacingM[0]/2;r<f;){let i=[],a=r;for(let e=s;e<=c+18;e+=o.range(14,22))i.push([e,a]),a+=o.range(-t.wanderM,t.wanderM);r+=o.range(t.spacingM[0],t.spacingM[1]);for(let r of[-1,1]){let a=``;for(let s=0;s+1<i.length;s++){let[c,l]=i[s],[f,m]=i[s+1],h=Math.hypot(f-c,m-l),g=(f-c)/h,_=(m-l)/h,v=-_*r,y=g*r;for(let r=0;r<h;){let i=t.kinds[Math.floor(o.next()*t.kinds.length)];i===a&&t.kinds.length>1&&(i=t.kinds[(t.kinds.indexOf(i)+1)%t.kinds.length]),a=i;let s=t.scale?o.range(t.scale[0],t.scale[1]):1,f=t.setbackM>0?o.range(0,t.setbackM):0,m=rf[i]*s,b=11*s;if(r+m>h+2)break;let x=t.alleyM/2+f,S=c+g*(r+m/2)+v*x,C=l+_*(r+m/2)+y*x;r+=m;let w=S+b/2*v,T=C+b/2*y;if(!p(S,C)||!p(w+b/2*v,T+b/2*y)||pf(e,w,T,t.clearM+1)<t.clearM||!d(w,T,9*s))continue;let E={assetId:i,x:S,y:e.heightAt(S,C),z:C,rotationY:Math.atan2(-v,-y),scale:s,radiusM:0};u(E),n.push(E)}}}}}return n}function xf(e){let t=e.regions;if(!t)return[];let n=t.definition.areas.find(e=>e.kind===`lake`),r=n&&n.kind===`lake`?n.surfaceHeightM:0;return t.definition.overpasses.map(e=>({assetId:e.kind,x:e.x,y:r,z:e.z,rotationY:e.rotationDeg*Math.PI/180,scale:1,radiusM:0}))}let Sf=13;function Cf(e){let t=[],n=U();for(let r of e.regions?.definition.torches??[]){let i=e.trails.find(e=>e.id===r.trail);if(!i)throw Error(`Marschallerna ${r.id}: okänt spår ${r.trail}`);for(let e=r.fromM;e<=Math.min(r.toM,i.lengthM);e+=r.spacingM){i.sampleAt(e,n);for(let e of[-1,1])t.push({x:n.position.x+n.right.x*e*r.offsetM,z:n.position.z+n.right.z*e*r.offsetM,heightM:1.5,armM:0,facingDeg:0,mount:`torch`})}}return t}let wf=/* @__PURE__ */ new WeakMap;function Tf(e){let t=wf.get(e);if(t)return t;let n=[],r=U();for(let t of e.regions?.definition.houseRows??[]){if(!t.lamps)continue;let i=e.trails.find(e=>e.id===t.trail);if(!i)continue;let a=t.side===`right`?1:-1,o=Math.min(t.toM,i.lengthM);for(let e=t.fromM+t.lamps.phaseM;e<o;e+=t.lamps.spacingM){i.sampleAt(e,r);let o=r.right,s=t.offsetM-.1;n.push({x:r.position.x+o.x*a*s,z:r.position.z+o.z*a*s,heightM:4.4,armM:.8,facingDeg:Math.atan2(-a*o.z,-a*o.x)*180/Math.PI,mount:`wall`})}}return wf.set(e,n),n}function Ef(e,t,n){let r=Math.max(e.minX-t,t-e.maxX),i=Math.max(e.minZ-n,n-e.maxZ);return r<=0&&i<=0?Math.max(r,i):Math.hypot(Math.max(r,0),Math.max(i,0))}function Df(e){let t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function Of(e,t,n){let r=Ef(e.rect,t,n);return e.kind===`hole`?1-Df(r/e.blendM):1-Df(-r/e.blendM)}function kf(e,t,n,r){let i=r;for(let r=0;r<e.length;r++){let a=e[r],o=Of(a,t,n);o>0&&(i+=(a.heightM-i)*o)}return i}let Af={"townhouse-yellow-2":{facadeZ:3.7,doorX:1.212,signX:1.212,signY:3.25,signOutM:.06,windows:[{x:-1.212,hw:.95,hh:.875,shelvesY:[.775,1.625]},{x:3.637,hw:.95,hh:.875,shelvesY:[.775,1.625]}]},"townhouse-red-3":{facadeZ:4.3,doorX:0,signX:0,signY:3.25,signOutM:.06,windows:[{x:-2.144,hw:.95,hh:.875,shelvesY:[.775,1.625]},{x:2.144,hw:.95,hh:.875,shelvesY:[.775,1.625]}]},"townhouse-white-3":{facadeZ:4.3,doorX:0,signX:0,signY:3.25,signOutM:.06,windows:[{x:-2.043,hw:.95,hh:.875,shelvesY:[.775,1.625]},{x:2.043,hw:.95,hh:.875,shelvesY:[.775,1.625]}]}},jf=[0,1],Mf=[{id:`hemslojd`,goods:[{assetId:`goods-dalahast`,shelves:jf},{assetId:`goods-ljusstake`,shelves:jf},{assetId:`goods-nystankorg`,shelves:[0]},{assetId:`goods-trojan`,shelves:jf}]},{id:`jarnhandel`,goods:[{assetId:`goods-kaffekvarn`,shelves:jf},{assetId:`goods-platburk`,shelves:jf},{assetId:`goods-ljusstake`,shelves:[1]}]},{id:`cafe`,goods:[{assetId:`goods-kopp`,shelves:jf},{assetId:`goods-bakelser`,shelves:jf},{assetId:`goods-kaffekvarn`,shelves:[0]}]},{id:`bageri`,goods:[{assetId:`goods-limpa`,shelves:jf},{assetId:`goods-kringla`,shelves:[1]},{assetId:`goods-bullar`,shelves:jf}]},{id:`bokhandel`,goods:[{assetId:`goods-bokrad`,shelves:jf},{assetId:`goods-bokstall`,shelves:jf},{assetId:`goods-bokstapel`,shelves:[0]}]},{id:`blommor`,goods:[{assetId:`goods-julstjarna`,shelves:jf},{assetId:`goods-hyacint`,shelves:jf},{assetId:`goods-krans`,hang:!0}]},{id:`sport`,goods:[{assetId:`goods-kangor`,shelves:jf},{assetId:`goods-trojan`,shelves:[1]}],skis:!0},{id:`konditori`,goods:[{assetId:`goods-tarta`,shelves:jf},{assetId:`goods-bakelser`,shelves:jf}]}],Nf=e=>`morasign-${e}`,Pf=[.../* @__PURE__ */ new Set([...Mf.flatMap(e=>[Nf(e.id),...e.goods.map(e=>e.assetId)]),`goods-skidor`])];function Ff(e,t,n=()=>!0){let r=[],i=W(e,`mora-shops`),a=[];for(let e of t){let t=Af[e.assetId];if(!t)continue;let o=Mf.filter(e=>!a.includes(e.id)),s=o[Math.floor(i.next()*o.length)];a.push(s.id),a.length>4&&a.shift();let c=Math.cos(e.rotationY),l=Math.sin(e.rotationY),u=(t,i,a,o,s=0)=>{n(t)&&r.push({assetId:t,x:e.x+(i*c+o*l)*e.scale,y:e.y+a*e.scale,z:e.z+(-i*l+o*c)*e.scale,rotationY:e.rotationY+s,scale:e.scale,radiusM:0})};u(Nf(s.id),t.signX,t.signY,t.facadeZ+t.signOutM);let d=t.facadeZ+.17,f=s.goods.filter(e=>e.hang);for(let e of t.windows){let t=f.length?f[Math.floor(i.next()*f.length)]:null;t&&u(t.assetId,e.x,e.shelvesY[0]+2*e.hh-.08,d),e.shelvesY.forEach((n,r)=>{let a=s.goods.filter(e=>e.shelves?.includes(r));if(a.length===0)return;let o=a[Math.floor(i.next()*a.length)],c=Math.max(1,Math.floor(2*e.hw/.45)),l=2*e.hw/c;for(let a=0;a<c;a++){let s=e.x-e.hw+(a+.5)*l;t&&r===1&&Math.abs(s-e.x)<l*.75||i.next()<.2||u(o.assetId,s,n,d,(i.next()-.5)*.6)}})}if(s.skis)for(let e of t.windows){let n=Math.sign(e.x-t.doorX)||1;u(`goods-skidor`,e.x+n*(e.hw+.45),0,t.facadeZ+.3)}}return r}let If={"gamlastan-1":{doorX:3.133,windows:[{x:-3.133,hw:1.117},{x:0,hw:1.117}]},"gamlastan-2":{doorX:-2.05,windows:[{x:2.05,hw:1.6}]},"gamlastan-3":{doorX:0,windows:[{x:-3.867,hw:1.483},{x:3.867,hw:1.483}]},"gamlastan-4":{doorX:-2.2,windows:[{x:2.2,hw:1.75}]},"gamlastan-5":{doorX:-1.9,windows:[{x:1.9,hw:1.45}]},"gamlastan-6":{doorX:2.25,windows:[{x:-2.25,hw:1.8}]},"gamlastan-7":{doorX:3.467,windows:[{x:-3.467,hw:1.283},{x:0,hw:1.283}]},"gamlastan-8":{doorX:-1.95,windows:[{x:1.95,hw:1.5}]},"gamlastan-horn-1":{doorX:0,windows:[{x:-3.133,hw:1.117},{x:3.133,hw:1.117}]},"gamlastan-horn-2":{doorX:-3.467,windows:[{x:0,hw:1.283},{x:3.467,hw:1.283}]},"gamlastan-horn-3":{doorX:2.2,windows:[{x:-2.2,hw:1.75}]}},Lf={...If,...Object.fromEntries(Object.entries(tf).map(([e,t])=>{let n=If[e];return[t,{doorX:n.doorX===0?0:-n.doorX,windows:n.windows.map(e=>({x:e.x===0?0:-e.x,hw:e.hw}))}]}))},Rf=.8,zf=.14,Bf=.3,Vf=[.8,1.45,2.05],Hf=[1.15,1.72,2.28],Uf=Object.fromEntries([...ef,...Object.values(tf)].map(e=>[e,Hf])),Wf=.88,Gf=[0,1,2],Kf=[1,2],qf=[{id:`bageri`,goods:[{assetId:`goods-limpa`,shelves:Gf},{assetId:`goods-kringla`,shelves:Kf},{assetId:`goods-bullar`,shelves:Gf}]},{id:`kaffe`,goods:[{assetId:`goods-kopp`,shelves:Gf},{assetId:`goods-kaffekvarn`,shelves:[0,1]},{assetId:`goods-platburk`,shelves:Kf}]},{id:`antikvariat`,goods:[{assetId:`goods-bokstapel`,shelves:Gf},{assetId:`goods-jordglob`,shelves:[0,1]}]},{id:`skomakare`,goods:[{assetId:`goods-kangor`,shelves:Gf},{assetId:`goods-skor`,shelves:Gf}]},{id:`bokhandel`,goods:[{assetId:`goods-bokrad`,shelves:Gf},{assetId:`goods-bokstall`,shelves:Gf}]},{id:`konditori`,goods:[{assetId:`goods-tarta`,shelves:Gf},{assetId:`goods-bakelser`,shelves:Gf}]},{id:`blommor`,goods:[{assetId:`goods-julstjarna`,shelves:Gf},{assetId:`goods-hyacint`,shelves:Gf},{assetId:`goods-krans`,hang:!0}]},{id:`urmakare`,goods:[{assetId:`goods-golvklocka`,shelves:[0],scale:.88},{assetId:`goods-vaggur`,hang:!0}]},{id:`garn`,goods:[{assetId:`goods-nystankorg`,shelves:Gf},{assetId:`goods-trojan`,shelves:Gf}]},{id:`leksaker`,goods:[{assetId:`goods-trahast`,shelves:Gf},{assetId:`goods-nalle`,shelves:Gf},{assetId:`goods-tagvagn`,shelves:Gf}]}],Jf=e=>`shopsign-${e}`,Yf=e=>`shopsign-${e}-arm`;qf.flatMap(e=>[Jf(e.id),Yf(e.id),...e.goods.map(e=>e.assetId)]);function Xf(e,t){let n=W(e,`shops`),r=[],i=[];return t.forEach((e,t)=>{if(!Lf[e.assetId])return;let a=qf.filter(e=>!r.includes(e.id)),o=a[Math.floor(n.next()*a.length)].id;r.push(o),r.length>4&&r.shift(),i.push({house:t,kind:o})}),i}function Zf(e,t,n=()=>!0){let r=[],i=W(e,`shop-goods`);for(let a of Xf(e,t)){let e=t[a.house],o=Lf[e.assetId],s=qf.find(e=>e.id===a.kind),c=Math.cos(e.rotationY),l=Math.sin(e.rotationY),u=(t,n)=>e.x+(t*c+n*l)*e.scale,d=(t,n)=>e.z+(-t*l+n*c)*e.scale,f=(e,n)=>!np(t,a.house,u(e,n),d(e,n)),p=(t,i,a,o,s=0,c=1)=>{n(t)&&f(i,o)&&r.push({assetId:t,x:u(i,o),y:e.y+a*e.scale,z:d(i,o),rotationY:e.rotationY+s,scale:e.scale*c,radiusM:0})},m=o.windows.reduce((e,t)=>e+t.x,0)/o.windows.length,h=[0,.4,.8,1.2].flatMap(e=>[m-Math.sign(m)*e,m+Math.sign(m)*e]).find(e=>f(e-.88,.05)&&f(e+.88,.05));h!==void 0&&p(Jf(s.id),h,3.34,0,0,1.15);let g=Qf(o,rf[e.assetId],h);g!==void 0&&f(g,.75*.8)&&p(Yf(s.id),g,3.45,0,0,.8);let _=s.goods.filter(e=>e.hang);for(let t of o.windows){let n=_.length?_[Math.floor(i.next()*_.length)]:null;n&&p(n.assetId,t.x,2.8,-.32),(Uf[e.assetId]??Vf).forEach((e,r)=>{let a=s.goods.filter(e=>e.shelves?.includes(r));if(a.length===0)return;let o=a[Math.floor(i.next()*a.length)],c=Math.max(1,Math.floor(2*t.hw/.5)),l=2*t.hw/c;for(let a=0;a<c;a++){let s=t.x-t.hw+(a+.5)*l;n&&r===2&&Math.abs(s-t.x)<l*.75||i.next()<.22||p(o.assetId,s,e,-.17,(i.next()-.5)*.7,o.scale)}})}}return r}function Qf(e,t,n){let r=[[e.doorX-Rf,e.doorX+Rf],...e.windows.map(e=>[e.x-e.hw-zf,e.x+e.hw+zf])];n!==void 0&&r.push([n-Wf,n+Wf]),r.sort((e,t)=>e[0]-t[0]);let i,a=-t/2+Bf;for(let[n,o]of[...r,[t/2-Bf,1/0]]){if(n-a>=.5){let t=(a+n)/2;(i===void 0||Math.abs(t-e.doorX)<Math.abs(i-e.doorX))&&(i=t)}a=Math.max(a,o)}return i}let $f=[`choklad`,`glogg`,`pepparkakor`,`hantverk`,`ljus`,`polkagrisar`,`halmslojd`,`ost-och-korv`].map(e=>`marketsign-${e}`),ep={x:0,y:2.2,z:1.3};function tp(e,t,n=()=>!0){let r=$f.filter(n);if(r.length===0)return[];let i=W(e,`market-signs`),a=[...r];for(let e=a.length-1;e>0;e--){let t=Math.floor(i.next()*(e+1));[a[e],a[t]]=[a[t],a[e]]}return t.map((e,t)=>{let n=Math.cos(e.rotationY),r=Math.sin(e.rotationY),{x:i,y:o,z:s}=ep;return{assetId:a[t%a.length],x:e.x+(i*n+s*r)*e.scale,y:e.y+o*e.scale,z:e.z+(-i*r+s*n)*e.scale,rotationY:e.rotationY,scale:e.scale,radiusM:0}})}function np(e,t,n,r){for(let i of[t-1,t+1]){let t=e[i],a=t&&rf[t.assetId];if(!t||!a)continue;let o=n-t.x,s=r-t.z,c=Math.cos(t.rotationY),l=Math.sin(t.rotationY),u=(o*c-s*l)/t.scale,d=(o*l+s*c)/t.scale;if(Math.abs(u)<a/2&&d>-11&&d<.3)return!0}return!1}function rp(e,t){let n=Math.imul(Math.round(e*7),668265261)^Math.imul(Math.round(t*7),374761393);return n=Math.imul(n^n>>>15,739982445),n^=n>>>13,(n>>>0)/4294967296}function ip(e,t){let n=rp(e,t);return n<.25?`ny`:n<.6?`mellan`:`gra`}function ap(e){return e.replace(/-(ny|gra)$/,``)}function $(e,t){return{assetId:`${e}-lod1`,fromM:t}}function op(e){return{assetId:e,radiusM:0,heightM:e===`port-stockholm`?11:6,maxDistanceM:2e3,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,plaster:!0,ground:`pivot`,lod:$(e,70),lod2:{assetId:`${e}-lod2`,fromM:220}}}let sp=[`townhouse-red-1`,`townhouse-yellow-1`,`townhouse-red-2`,`townhouse-yellow-2`,`townhouse-white-2`,`townhouse-red-3`,`townhouse-yellow-3`,`townhouse-white-3`],cp={amplitudeM:.55,periodM:12,windwardFraction:.75},lp=[...[`footsteps-a`,`footsteps-b`,`footsteps-c`].map(e=>({assetId:e,castShadow:!1,radiusM:1.2,heightM:.1,maxDistanceM:60,role:`footsteps`})),{assetId:`skitrack-a`,castShadow:!1,radiusM:1,heightM:.1,maxDistanceM:90,role:`skitrack`},{assetId:`skiend-a`,castShadow:!1,radiusM:.5,heightM:.1,maxDistanceM:90,role:`skiend`}],up={id:`boreal-forest`,terrain:{shoulderM:1.5,slopeWidthM:16,hillAmplitudeNearM:1.2,hillAmplitudeFarM:9,hillWavelengthM:420,hillRampM:140,detailAmplitudeM:.35,detailWavelengthM:38,mountainAmplitudeM:780,mountainWavelengthM:3200,mountainStartM:700,mountainFullM:3600,baseSmoothingM:70,edge:`fjäll`,drifts:cp},surface:{rockColor:`#6b7079`,iceColor:`#b7d2e4`,packedShade:.95,steepSnowTint:`#d3e0f5`,iceSnow:.7,iceCracks:.12,snowClean:1,forestGroundM:[220,520]},vegetation:{trees:[{assetId:`spruce-snow-a`,heightM:14,crownRadiusM:3.2,weight:.32,skirt:{heightM:.49,atM:2.42}},{assetId:`spruce-snow-b`,heightM:9,crownRadiusM:2.2,weight:.2,skirt:{heightM:.37,atM:1.69}},{assetId:`spruce-snow-c`,heightM:6,crownRadiusM:1.6,weight:.13,role:`small`,skirt:{heightM:.29,atM:1.64}},{assetId:`spruce-snow-d`,heightM:19,crownRadiusM:4,weight:.23},{assetId:`pine-a`,heightM:15,crownRadiusM:2.8,weight:.12},{assetId:`birch-a`,heightM:4.1,crownRadiusM:1.4,weight:0,role:`treeline`,snowVariation:!1},{assetId:`pine-bog`,heightM:4.4,crownRadiusM:1,weight:0,role:`bog`},{assetId:`fieldbirch-a`,heightM:11.5,crownRadiusM:3,weight:0,role:`field`,snowVariation:!1}],rocks:[{assetId:`rock-a`,radiusM:.5,heightM:.5,weight:.35,lod1FromM:50},{assetId:`rock-b`,radiusM:1.3,heightM:1,weight:.2,lod1FromM:90},{assetId:`rock-c`,radiusM:.9,heightM:.6,weight:.25,lod1FromM:70},{assetId:`rock-d`,radiusM:.5,heightM:.4,weight:.2,lod1FromM:40}],shrubs:[{assetId:`reeds-a`,radiusM:.6,heightM:1.9,habitat:`reeds`,maxDistanceM:200},{assetId:`tussock-a`,radiusM:.7,heightM:.7,habitat:`bog`,maxDistanceM:120}],structures:[{assetId:`fence-trim-a`,radiusM:2.1,heightM:1.3,maxDistanceM:420,lod1FromM:60,role:`fence`},{assetId:`fence-trim-b`,radiusM:2.1,heightM:1.3,maxDistanceM:420,lod1FromM:60,role:`fence`},{assetId:`fence-trim-c`,radiusM:2.1,heightM:1.3,maxDistanceM:420,lod1FromM:60,role:`fence`},{assetId:`haretracks-a`,castShadow:!1,radiusM:4,heightM:.1,maxDistanceM:70,role:`tracks`},{assetId:`hare-a`,radiusM:.3,heightM:.6,maxDistanceM:160,lod1FromM:50,role:`hare`},{assetId:`stump-a`,radiusM:.6,heightM:.7,maxDistanceM:220,lod1FromM:50,detail:!0,role:`stump`},{assetId:`log-a`,radiusM:2.8,heightM:1.2,maxDistanceM:260,lod1FromM:70,detail:!0,role:`log`},{assetId:`sapling-a`,castShadow:!1,detail:!0,radiusM:.4,heightM:1.8,maxDistanceM:320,role:`sapling`},{assetId:`drift-a`,castShadow:!1,radiusM:3.5,heightM:.8,maxDistanceM:650,role:`drift`},{assetId:`sastrugi-a`,castShadow:!1,detail:!0,radiusM:4,heightM:.3,maxDistanceM:320,role:`sastrugi`},...lp],setPieces:[...vl(),op(`port-stockholm`),{assetId:`barn-red`,radiusM:4.6,heightM:4.8,maxDistanceM:2500,castShadow:!0,ground:`min`,lod:$(`barn-red`,250)},{assetId:`barn-grey`,radiusM:4.6,heightM:4.8,maxDistanceM:2500,castShadow:!0,ground:`min`,lod:$(`barn-grey`,250)},{assetId:`hayrack-a`,radiusM:4.3,heightM:1.9,maxDistanceM:900,castShadow:!0,ground:`min`,lod:$(`hayrack-a`,70)},{assetId:`bridge-a`,radiusM:0,heightM:1.3,maxDistanceM:1500,castShadow:!0,ground:`pivot`,lod:$(`bridge-a`,150),windowGlow:!0},{assetId:`icefall-a`,radiusM:0,heightM:1,maxDistanceM:1200,castShadow:!1,ground:`pivot`},{assetId:`ledbro-a`,radiusM:0,heightM:1.3,maxDistanceM:800,castShadow:!0,ground:`pivot`,lod:$(`ledbro-a`,60)},...[`a`,`b`,`c`].flatMap(e=>[{assetId:`iskant-${e}`,radiusM:0,heightM:.4,maxDistanceM:220,castShadow:!0,ground:`pivot`,lod:$(`iskant-${e}`,30),lodNoShadow:!0},{assetId:`istappar-${e}`,radiusM:0,heightM:1.1,maxDistanceM:160,castShadow:!1,ground:`pivot`,lod:$(`istappar-${e}`,25)}]),{assetId:`cottage-red`,radiusM:4.6,heightM:7.3,maxDistanceM:4e3,castShadow:!0,windowGlow:!0,ground:`max`,lod:$(`cottage-red`,150)},{assetId:`cottage-yellow`,radiusM:4.6,heightM:7.3,maxDistanceM:4e3,castShadow:!0,windowGlow:!0,ground:`max`,lod:$(`cottage-yellow`,150)},{assetId:`stuga-meshy-a`,radiusM:4.2,heightM:6,maxDistanceM:4e3,castShadow:!0,ground:`max`,lod:$(`stuga-meshy-a`,150)},{assetId:`longhouse-red`,radiusM:6.6,heightM:8.6,maxDistanceM:4e3,castShadow:!0,windowGlow:!0,ground:`max`,lod:$(`longhouse-red`,150)},{assetId:`chapel-a`,radiusM:10,heightM:21,maxDistanceM:7e3,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`max`,lod:$(`chapel-a`,300)},{assetId:`sauna-a`,radiusM:3,heightM:5.5,maxDistanceM:2500,castShadow:!0,windowGlow:!0,ground:`max`,lod:$(`sauna-a`,150)},...sp.map(e=>({assetId:e,radiusM:6,heightM:13,maxDistanceM:4500,castShadow:!0,windowGlow:!0,ground:`pivot`,lod:$(e,420)})),...Mf.map(e=>({assetId:Nf(e.id),radiusM:0,heightM:.5,maxDistanceM:300,castShadow:!1,litLetters:!0,ground:`pivot`,lod:$(Nf(e.id),40)})),...Pf.filter(e=>e.startsWith(`goods-`)).map(e=>({assetId:e,radiusM:0,heightM:e===`goods-skidor`?1.9:.6,maxDistanceM:60,castShadow:!1,ground:`pivot`})),...[`lodge-a`,`waxhut-a`].map(e=>({assetId:e,radiusM:0,heightM:e===`lodge-a`?9:6,maxDistanceM:1800,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`pivot`,lod:$(e,e===`lodge-a`?250:150)})),...[[`stadion-speakertorn`,9],[`stadion-talt-a`,4.5],[`stadion-talt-b`,5.6]].map(([e,t])=>({assetId:e,radiusM:0,heightM:t,maxDistanceM:1800,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`pivot`,lod:$(e,70),lod2:{assetId:`${e}-lod2`,fromM:220}})),{assetId:`stadion-vallabod`,radiusM:0,heightM:3.6,maxDistanceM:1500,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`pivot`,lod:$(`stadion-vallabod`,70)},{assetId:`church-a`,radiusM:16,heightM:42,maxDistanceM:8e3,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`max`,lod:$(`church-a`,450)},{assetId:`townhall-a`,radiusM:12,heightM:26,maxDistanceM:6e3,castShadow:!0,windowGlow:!0,ground:`max`,lod:$(`townhall-a`,450)},{assetId:`dalahorse-b`,radiusM:.5,heightM:1,maxDistanceM:3e3,castShadow:!0,ground:`min`,lod:$(`dalahorse-b`,12),lod2:{assetId:`dalahorse-b-lod2`,fromM:35},lodByScale:!0},{assetId:`koda-staty`,radiusM:6,heightM:12,maxDistanceM:4e3,castShadow:!0,ground:`max`,footprint:[-4.4,4.4,-5.85,5.85],lod:$(`koda-staty`,52),lod2:{assetId:`koda-staty-lod2`,fromM:170},lodByScale:!0},{assetId:`bench-a`,radiusM:1,heightM:1,maxDistanceM:400,castShadow:!0,ground:`min`,lod:$(`bench-a`,60)},{assetId:`jetty-a`,radiusM:0,heightM:1,maxDistanceM:2e3,castShadow:!0,ground:`ice`,lod:$(`jetty-a`,150),windowGlow:!0},{assetId:`rink-a`,radiusM:0,heightM:1.5,maxDistanceM:2500,castShadow:!1,ground:`pivot`,lod:$(`rink-a`,150)},{assetId:`icetent-red`,radiusM:0,heightM:2.2,maxDistanceM:2e3,castShadow:!0,ground:`pivot`,lod:$(`icetent-red`,80),windowGlow:!0},{assetId:`icetent-blue`,radiusM:0,heightM:2.2,maxDistanceM:2e3,castShadow:!0,ground:`pivot`,lod:$(`icetent-blue`,80),windowGlow:!0},{assetId:`icefisher-a`,radiusM:0,heightM:1.4,maxDistanceM:700,castShadow:!0,ground:`pivot`},{assetId:`icefisher-b`,radiusM:0,heightM:1.4,maxDistanceM:700,castShadow:!0,ground:`pivot`},{assetId:`reindeer-alert`,radiusM:0,heightM:2.2,maxDistanceM:1200,castShadow:!0,ground:`pivot`,lod:$(`reindeer-alert`,120)},{assetId:`reindeer-graze`,radiusM:0,heightM:1.3,maxDistanceM:1200,castShadow:!0,ground:`pivot`,lod:$(`reindeer-graze`,120)},{assetId:`elk-a`,radiusM:0,heightM:2.9,maxDistanceM:900,castShadow:!0,ground:`pivot`,lod:$(`elk-a`,150)},{assetId:`groomer-a`,radiusM:6,heightM:3.5,maxDistanceM:1500,castShadow:!0,windowGlow:!0,ground:`min`,lod:$(`groomer-a`,200)},{assetId:`kicksled-a`,radiusM:1,heightM:1.1,maxDistanceM:450,castShadow:!0,ground:`pivot`,lod:$(`kicksled-a`,40)},{assetId:`kicksled-b`,radiusM:1,heightM:1.1,maxDistanceM:450,castShadow:!0,ground:`pivot`,lod:$(`kicksled-b`,40)},{assetId:`kicksled-c`,radiusM:1,heightM:1.1,maxDistanceM:450,castShadow:!0,ground:`pivot`,lod:$(`kicksled-c`,40)},{assetId:`kicksled-d`,radiusM:1,heightM:1.1,maxDistanceM:450,castShadow:!0,ground:`pivot`,lod:$(`kicksled-d`,40)},{assetId:`birdtable-a`,radiusM:.6,heightM:2.3,maxDistanceM:500,castShadow:!0,ground:`pivot`,lod:$(`birdtable-a`,50)},{assetId:`liftdrive-c3`,radiusM:7,heightM:4,maxDistanceM:1200,castShadow:!0,windowGlow:!0,ground:`pivot`,lod:$(`liftdrive-c3`,180)},{assetId:`lifttop-c3`,radiusM:7,heightM:4,maxDistanceM:1200,castShadow:!0,windowGlow:!0,ground:`pivot`,lod:$(`lifttop-c3`,180)},{assetId:`liftpost-c3`,radiusM:8,heightM:3.8,maxDistanceM:900,castShadow:!0,ground:`pivot`,lod:$(`liftpost-c3`,120)},{assetId:`liftpost-c3b`,radiusM:8,heightM:3.8,maxDistanceM:900,castShadow:!0,ground:`pivot`,lod:$(`liftpost-c3b`,120)},{assetId:`liftpost-c3c`,radiusM:8,heightM:3.8,maxDistanceM:900,castShadow:!0,ground:`pivot`,lod:$(`liftpost-c3c`,120)},{assetId:`liftrope-3`,radiusM:0,heightM:8,maxDistanceM:700,castShadow:!1,ground:`pivot`},{assetId:`liftrope-3p5`,radiusM:0,heightM:8,maxDistanceM:700,castShadow:!1,ground:`pivot`},{assetId:`snowgun-orange`,radiusM:3,heightM:2.6,maxDistanceM:700,castShadow:!0,ground:`pivot`,lod:$(`snowgun-orange`,70)},{assetId:`snowgun-blue`,radiusM:3,heightM:2.6,maxDistanceM:700,castShadow:!0,ground:`pivot`,lod:$(`snowgun-blue`,70)},{assetId:`snowlance-a`,radiusM:2,heightM:4.9,maxDistanceM:700,castShadow:!0,windowGlow:!0,ground:`pivot`,lod:$(`snowlance-a`,70)},{assetId:`snowlance-b`,radiusM:2,heightM:4.9,maxDistanceM:700,castShadow:!0,windowGlow:!0,ground:`pivot`,lod:$(`snowlance-b`,70)},{assetId:`snowplume-gun`,radiusM:0,heightM:6,maxDistanceM:450,castShadow:!1,ground:`pivot`,lod:$(`snowplume-gun`,60),translucent:.55},{assetId:`snowplume-lance`,radiusM:0,heightM:9,maxDistanceM:450,castShadow:!1,ground:`pivot`,lod:$(`snowplume-lance`,60),translucent:.55},{assetId:`skirack-a`,radiusM:1.5,heightM:1.9,maxDistanceM:400,castShadow:!0,ground:`pivot`,lod:$(`skirack-a`,40)},{assetId:`skirack-b`,radiusM:1.5,heightM:1.9,maxDistanceM:400,castShadow:!0,ground:`pivot`,lod:$(`skirack-b`,40)},{assetId:`waxtable-a`,radiusM:1.3,heightM:1.2,maxDistanceM:400,castShadow:!0,ground:`pivot`,lod:$(`waxtable-a`,40)},{assetId:`waxtable-b`,radiusM:1.3,heightM:1.2,maxDistanceM:400,castShadow:!0,ground:`pivot`,lod:$(`waxtable-b`,40)},{assetId:`startgate-1`,radiusM:1.4,heightM:1.9,maxDistanceM:450,castShadow:!0,windowGlow:!0,ground:`pivot`,lod:$(`startgate-1`,40)},{assetId:`startgate-2`,radiusM:1.4,heightM:1.9,maxDistanceM:450,castShadow:!0,windowGlow:!0,ground:`pivot`,lod:$(`startgate-2`,40)},{assetId:`crowtree-a`,radiusM:2.5,heightM:6.2,maxDistanceM:900,castShadow:!0,ground:`pivot`,lod:$(`crowtree-a`,80)},{assetId:`snowmobile-a`,radiusM:2,heightM:2,maxDistanceM:1e3,castShadow:!0,windowGlow:!0,ground:`min`,lod:$(`snowmobile-a`,100)},{assetId:`snowmobile-b`,radiusM:2,heightM:2,maxDistanceM:1e3,castShadow:!0,windowGlow:!0,ground:`min`,lod:$(`snowmobile-b`,100)},{assetId:`snowmobile-c`,radiusM:2,heightM:2,maxDistanceM:1e3,castShadow:!0,windowGlow:!0,ground:`min`,lod:$(`snowmobile-c`,100)},{assetId:`snowmobile-d`,radiusM:2,heightM:2,maxDistanceM:1e3,castShadow:!0,windowGlow:!0,ground:`min`,lod:$(`snowmobile-d`,100)},{assetId:`station-a`,radiusM:12,heightM:37,maxDistanceM:14e3,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`max`,lod:$(`station-a`,800)},{assetId:`cairn-a`,radiusM:3,heightM:5.5,maxDistanceM:5e3,castShadow:!0,ground:`max`,lod:$(`cairn-a`,120)},...[`ledkryss-a`,`ledkryss-a-ny`,`ledkryss-a-gra`].map(e=>({assetId:e,radiusM:0,heightM:2.6,maxDistanceM:1600,castShadow:!1,ground:`pivot`,lod:$(ap(e),60)})),{assetId:`vak-a`,radiusM:0,heightM:.2,maxDistanceM:1500,castShadow:!1,ground:`pivot`,water:!0,lod:$(`vak-a`,120)},{assetId:`ridge-a`,radiusM:0,heightM:1.2,maxDistanceM:1200,castShadow:!0,ground:`pivot`,lod:$(`ridge-a`,100)},{assetId:`shelter-a`,radiusM:4,heightM:2.7,maxDistanceM:2500,castShadow:!0,ground:`min`,lod:$(`shelter-a`,200),windowGlow:!0}],treeSpacingM:5.2,treeScale:[.75,1.2],treeClearanceM:3.5,densityWavelengthM:260,clearingFraction:.15,treeLineAboveM:260,rockSpacingM:18,rockProbability:.1575,rockScale:[.72,1.87],rockClearanceM:1.6,bareRockProbability:.04,treeVariation:!0,trailSpruceM:30,treelineSpruce:!0,townTrees:!0},atmosphere:{sunAzimuthDeg:200,sunElevationDeg:20,sunColor:`#ffe3c2`,sunIntensity:8.5,skyZenith:`#4f86c9`,skyHorizon:`#d9e6f1`,sunGlow:`#ffe2bd`,hemiSky:`#a9c8f0`,hemiGround:`#dfe7f0`,hemiIntensity:2.6,fogColor:`#cfdeec`,fogDensity:32e-5,fogHeightFalloff:.0045,snowColor:`#f3f7fc`,distantForest:`#1b3027`,exposure:1,auroraScale:1},events:[`groomer`,`crowd`,`walker`,`ptarmigan`,`crow`,`fox`,`reindeer`,`skilift`,`icefisher`,`dogpulka`,`treesnow`,`elk`,`snowmobile`]},dp={id:`winter-city`,terrain:{shoulderM:1.5,slopeWidthM:8,hillAmplitudeNearM:0,hillAmplitudeFarM:0,hillWavelengthM:420,hillRampM:140,detailAmplitudeM:.12,detailWavelengthM:24,mountainAmplitudeM:0,mountainWavelengthM:3200,mountainStartM:700,mountainFullM:3600,baseSmoothingM:40,edge:`fond`},surface:{rockColor:`#5d5f66`,iceColor:`#aac4d8`,packedShade:.9,steepSnowTint:`#d3dcec`},vegetation:{trees:[],rocks:[],shrubs:[],structures:[],setPieces:[op(`port-stockholm-18`),...Object.keys($d).map(e=>({assetId:e,radiusM:0,heightM:22,maxDistanceM:3e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`pivot`,...ef.includes(e)?{lod:{assetId:`${e}-lod1`,fromM:60},lod2:{assetId:`${e}-lod2`,fromM:150}}:{lod:{assetId:`${e}-lod2`,fromM:150}}})),...Object.entries(tf).map(([e,t])=>({assetId:t,radiusM:0,heightM:22,maxDistanceM:3e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`pivot`,lod:{assetId:`${t}-lod1`,fromM:60},lod2:{assetId:`${e}-lod2`,fromM:150}})),...Object.keys($d).map(e=>({assetId:`${e}-lod2`,radiusM:0,heightM:22,maxDistanceM:6e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`pivot`})),{assetId:`tyska`,radiusM:26,heightM:96,maxDistanceM:8e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`max`,lod:$(`tyska`,400)},{assetId:`riddarholmskyrkan`,radiusM:32,heightM:90,maxDistanceM:8e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`max`,lod:$(`riddarholmskyrkan`,400)},{assetId:`kupol`,radiusM:18,heightM:43,maxDistanceM:8e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`max`,lod:$(`kupol`,400)},...[`market-red`,`market-green`,`market-natural`].map(e=>({assetId:e,radiusM:1.7,heightM:3.2,maxDistanceM:1500,castShadow:!0,windowGlow:!0,ground:`min`,lod:$(e,80)})),...$f.map(e=>({assetId:e,radiusM:0,heightM:.6,maxDistanceM:400,castShadow:!1,litLetters:!0,ground:`pivot`,lod:$(e,50)})),...qf.flatMap(e=>[Jf(e.id),Yf(e.id)]).map(e=>({assetId:e,radiusM:0,heightM:1,maxDistanceM:300,castShadow:!1,litLetters:!0,ground:`pivot`,lod:$(e,40)})),...[...new Set(qf.flatMap(e=>e.goods.map(e=>e.assetId)))].map(e=>({assetId:e,radiusM:0,heightM:.6,maxDistanceM:60,castShadow:!1,ground:`pivot`})),...[`boat-white`,`boat-navy`,`rowboat-wood`,`rowboat-green`].map(e=>({assetId:e,radiusM:0,heightM:4,maxDistanceM:2500,castShadow:!0,windowGlow:!0,ground:`ice`,lod:$(e,120)})),...[[`bench-a`,1,1],[`bin-a`,.4,1],[`bike-teal`,.9,1.1],[`bike-red`,.9,1.1],[`sign-a`,.4,2.6]].map(([e,t,n])=>({assetId:e,radiusM:t,heightM:n,maxDistanceM:400,castShadow:!0,ground:`min`,lod:$(e,60)})),{assetId:`stadshuset`,radiusM:70,heightM:106,maxDistanceM:8e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`max`,lod:$(`stadshuset`,900)},...[`bro-strombron`,`bro-norrbro`,`bro-stallbron`,`bro-vasabron`,`bro-norrbro-norra`,`bro-riddarholmsbron`,`bro-skeppsholmsbron`].map(e=>({assetId:e,radiusM:0,heightM:10,maxDistanceM:5e3,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`pivot`,lod:$(e,300)})),{assetId:`storkyrkan`,radiusM:24,heightM:66,maxDistanceM:8e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`max`,lod:$(`storkyrkan`,400)},{assetId:`borshuset`,radiusM:12,heightM:30,maxDistanceM:4e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`max`,lod:$(`borshuset`,300)},{assetId:`slottet`,radiusM:60,heightM:27,maxDistanceM:8e3,castShadow:!0,windowGlow:!0,plaster:!0,ground:`max`,lod:$(`slottet`,400)},{assetId:`obelisk`,radiusM:2.6,heightM:25.6,maxDistanceM:3e3,castShadow:!0,ground:`min`,lod:$(`obelisk`,150)},{assetId:`kaj-a`,radiusM:0,heightM:3.3,maxDistanceM:3e3,castShadow:!0,ground:`pivot`,lod:$(`kaj-a`,200)},{assetId:`kaj-b`,radiusM:0,heightM:3.3,maxDistanceM:3e3,castShadow:!0,ground:`pivot`,lod:$(`kaj-b`,200)},{assetId:`kaj-c`,radiusM:0,heightM:3.3,maxDistanceM:3e3,castShadow:!0,ground:`pivot`,lod:$(`kaj-c`,200)},{assetId:`stortorget-brunn`,radiusM:3,heightM:4.4,maxDistanceM:800,castShadow:!0,ground:`min`,lod:$(`stortorget-brunn`,80)},{assetId:`angbat-isbunden`,radiusM:11,heightM:11,maxDistanceM:4e3,castShadow:!0,ground:`max`,footprint:[-10.34,10.35,-3.96,3.96],lod:$(`angbat-isbunden`,90),lod2:{assetId:`angbat-isbunden-lod2`,fromM:260}},{assetId:`angbat-iskrage`,radiusM:0,heightM:1.4,maxDistanceM:3e3,castShadow:!1,ground:`pivot`,lod:$(`angbat-iskrage`,120),lod2:{assetId:`angbat-iskrage-lod2`,fromM:300}},{assetId:`gaslykta-stockholm`,radiusM:.4,heightM:4.6,maxDistanceM:3e3,castShadow:!0,windowGlow:!0,windowGlowAlways:!0,ground:`pivot`,sinkM:.08,lod:$(`gaslykta-stockholm`,70),lod2:{assetId:`gaslykta-stockholm-lod2`,fromM:160}},{assetId:`drift-a`,radiusM:0,heightM:.8,maxDistanceM:1200,castShadow:!1,ground:`min`,sinkM:.3},...[`footsteps-a`,`footsteps-b`,`footsteps-c`].map(e=>({assetId:e,radiusM:0,heightM:.1,maxDistanceM:200,castShadow:!1,ground:`min`,trailClearanceM:0,sinkM:-.03}))],treeSpacingM:6.5,treeScale:[1,1],treeClearanceM:3.5,densityWavelengthM:260,clearingFraction:1,treeLineAboveM:1e4,rockSpacingM:18,rockProbability:0,rockScale:[1,1],rockClearanceM:1.6},atmosphere:{...up.atmosphere,snowColor:`#eef2f8`,distantForest:`#3a4250`,auroraScale:0},events:[`crowd`,`walker`,`ptarmigan`,`crow`,`fox`,`reindeer`]},fp={[up.id]:up,[dp.id]:dp};Object.keys(fp);function pp(e){let t=fp[e];if(!t)throw Error(`Okänd miljöprofil: ${e}`);return t}function mp(e,t){let n=e<t?e/t:(1-e)/(1-t);return .5-.5*Math.cos(Math.PI*n)}function hp(e,t,n){let r=t*Q[0]+n*Q[1],i=n*Q[0]-t*Q[1];return G(0,.3,e.fbm(r/110-21.4,i/80+4.8,2))}function gp(e,t,n,r,i){if(i<=0)return 0;let a=Q[0],o=Q[1],s=n*a+r*o,c=r*a-n*o,l=e.fbm(n/45+31.7,r/45-8.3,2),u=s/t.periodM+.5*l,d=Math.floor(u),f=u-d,p=Math.sin(d*12.9898+4.1)*43758.5453,m=(p-Math.floor(p))*37,h=.25+.75*G(-.5,.05,e.fbm(s/60+17.9,(c+m)/10-40.2,2));return t.amplitudeM*i*(h*mp(f,t.windwardFraction)-.4)}function _p(){return{streamDistanceM:1/0,streamHalfBedM:0,streamIce:0,streamInCorridor:!1,streamVak:0}}function vp(e,t){let n=[],r=new Int32Array(e.length-1),i=new Int32Array(e.length-1);for(let a=0;a<e.length-1;a++){let[o,s]=e[a],[c,l]=e[a+1],u=Math.max(1,Math.ceil(Math.hypot(c-o,l-s)/t));r[a]=n.length/2,i[a]=u;for(let e=0;e<u;e++)n.push(o+(c-o)*e/u,s+(l-s)*e/u)}let a=e[e.length-1];return n.push(a[0],a[1]),{points:Float64Array.from(n),starts:r,counts:i}}function yp(e){let t=e.length/2,n=new Float64Array(t);for(let r=1;r<t;r++)n[r]=n[r-1]+Math.hypot(e[2*r]-e[2*r-2],e[2*r+1]-e[2*r-1]);return n}function bp(e,t,n,r){r.d=1/0;let i=e.length/2-1;for(let a=0;a<i;a++){let i=e[2*a],o=e[2*a+1],s=e[2*a+2]-i,c=e[2*a+3]-o,l=s*s+c*c,u=l>0?Math.min(Math.max(((t-i)*s+(n-o)*c)/l,0),1):0,d=i+s*u-t,f=o+c*u-n,p=d*d+f*f;p<r.d&&(r.d=p,r.i=a,r.t=u)}return r.d=Math.sqrt(r.d),r}function xp(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let t=0;t<e.length;t+=2)n=Math.min(n,e[t]),i=Math.max(i,e[t]),r=Math.min(r,e[t+1]),a=Math.max(a,e[t+1]);return{minX:n-t,minZ:r-t,maxX:i+t,maxZ:a+t}}var Sp=class{bridges;falls;streams;passes;noise;nearest={d:0,i:0,t:0};constructor(e,t,n,r,i,a,o=i){this.noise=new el(r,`waterways`);let s=[];this.streams=e.map(e=>{let t=vp(e.points,8),n=t.points,r=Float64Array.from(e.points.flat()),c=yp(n),l=c.length,u=new Float64Array(l),d=new Float64Array(l),f=e.inCorridor?o:i,p=1/0;for(let t=0;t<l;t++)p=Math.min(p,f(n[2*t],n[2*t+1])-e.depthM),u[t]=a===null?p:Math.max(p,a);if(e.fall){let[t,r]=e.fall.at,i=bp(n,t,r,{d:0,i:0,t:0}),a=c[i.i]+i.t*(c[i.i+1]-c[i.i]),o=n[2*i.i+2]-n[2*i.i],f=n[2*i.i+3]-n[2*i.i+1],p=Math.hypot(o,f)||1,m=Math.max(0,Math.round((a-2)/8));s.push({x:t+o/p*2.5,z:r+f/p*2.5,y:u[Math.min(m,l-1)],rotationY:Math.atan2(o,f),streamId:e.id});for(let t=0;t<l;t++){let n=c[t]-a,r=G(-2,2,n);d[t]=e.fall.dropM*r*(1-G(0,e.fall.gorgeM,n))}}let m=e.bedWidthM/2+60;return{def:e,points:n,coarse:r,segmentStart:t.starts,segmentCount:t.counts,s:c,ice:u,gorge:d,...xp(n,m),reachM:m}});let c=U();this.passes=[];for(let e of t){let t=n.find(t=>t.id===e.trail);if(!t)continue;let r=Math.max(0,e.fromM),i=Math.min(t.lengthM,e.toM),a=Math.max(2,Math.ceil((i-r)/8)+1),o=new Float64Array(a*2),s=new Float64Array(a);for(let e=0;e<a;e++){let n=t.sampleAt(r+(i-r)*e/(a-1),c).position;o[2*e]=n.x,o[2*e+1]=n.z,s[e]=n.y}let l=yp(o);this.passes.push({def:e,points:o,heights:s,s:l,length:l[l.length-1],...xp(o,110)})}this.bridges=Cp(this.streams,n),this.falls=s}get hasFeatures(){return this.streams.length>0||this.passes.length>0}passWall(e,t){let n=-1/0;for(let r of this.passes){if(e<r.minX||e>r.maxX||t<r.minZ||t>r.maxZ)continue;let i=bp(r.points,e,t,this.nearest);if(i.d>=110)continue;let a=i.i,o=r.heights[a]+(r.heights[a+1]-r.heights[a])*i.t,s=r.s[a]+(r.s[a+1]-r.s[a])*i.t,c=G(0,70,s)*G(0,70,r.length-s),l=i.d+4*this.noise.noise(e*.045+3.1,t*.045)+1.5*this.noise.noise(e*.17,t*.17-7.7),u=G(9,18,l)*(1-G(45,110,l)),d=.75+.35*this.noise.fbm(e*.012,t*.012,2),f=r.def.wallHeightM*u*c*d,p=3.5*(.8+.4*this.noise.noise(e*.03-5.3,t*.03)),m=f/p,h=Math.floor(m);f=(h+G(.5,.9,m-h))*p,f+=.9*this.noise.noise(e*.45+1.7,t*.45)*u,n=Math.max(n,o+f)}return n}streamCap(e,t,n=0,r){let i=1/0;r&&(r.streamDistanceM=1/0,r.streamIce=0,r.streamHalfBedM=0,r.streamInCorridor=!1,r.streamVak=0);for(let a of this.streams){if(e<a.minX||e>a.maxX||t<a.minZ||t>a.maxZ)continue;let o=bp(a.coarse,e,t,this.nearest);if(o.d>=a.reachM)continue;let s=a.segmentStart[o.i]+o.t*a.segmentCount[o.i],c=Math.min(Math.floor(s),a.ice.length-2),l=s-c,u=a.ice[c]+(a.ice[c+1]-a.ice[c])*l,d=a.gorge[c]+(a.gorge[c+1]-a.gorge[c])*l,f=a.def.bedWidthM/2,p=Math.max(0,o.d-.8*this.noise.noise(e*.06,t*.06)),m=Math.max(0,p-f),h=Math.max(d/Math.max(a.def.fall?.dropM??1,1),n),g=a.def.bankSlope+(2.4-a.def.bankSlope)*h,_=m<2?m*m*g/4:(m-1)*g;if(i=Math.min(i,u-d+_),r&&o.d<r.streamDistanceM){r.streamDistanceM=o.d,r.streamHalfBedM=f,r.streamIce=1-G(f-.6,f+.6,p),r.streamInCorridor=a.def.inCorridor,r.streamVak=0;let e=a.def.vak;if(e){let t=a.s[c]+(a.s[c+1]-a.s[c])*l-e.sM;r.streamVak=1-G(.15,1,Math.hypot(t/(e.lengthM/2),p/(e.widthM/2)))}}}return i}};function Cp(e,t){let n=[],r=U(),i={d:0,i:0,t:0};for(let a of e)if(!a.def.inCorridor)for(let e of t){let t=0,o=!1;for(let s=0;s<=e.lengthM;s+=1){let c=e.sampleAt(s,r).position;if(c.x<a.minX||c.x>a.maxX||c.z<a.minZ||c.z>a.maxZ){t=0;continue}bp(a.points,c.x,c.z,i);let l=a.points[2*i.i],u=a.points[2*i.i+1],d=a.points[2*i.i+2]-l,f=a.points[2*i.i+3]-u,p=Math.sign(d*(c.z-u)-f*(c.x-l)),m=i.d<a.def.bedWidthM;if(m&&o&&p!==0&&t!==0&&p!==t){let t=r.tangent,i=e.heightAt(e.wrap(s-10)),o=e.heightAt(e.wrap(s+10)),l=o-i,u=Math.max(Math.min(0,c.y-(i+o)/2),-.12);n.push({x:c.x,z:c.z,y:(i+o)/2+u,rotationY:Math.atan2(-t.z,t.x),pitch:Math.atan(l/20),trailId:e.id,streamId:a.def.id})}t=p,o=m}}return n}function wp(){return{heightM:0,trackDistanceM:0,sM:0,lateralM:0,nearTrack:!1,trailIndex:-1,trailHalfWidthM:0,bridge:0}}var Tp=class e{values;minX;minZ;cellM;cols;rows;constructor(e,t,n,r,i){this.minX=e,this.minZ=t,this.cellM=n,this.cols=r,this.rows=i,this.values=new Float32Array(r*i)}static covering(t,n,r,i,a){let o=Math.ceil((r-t)/a)+1,s=Math.ceil((i-n)/a)+1;return new e(t,n,a,o,s)}at(e,t){let n=e<0?0:e>=this.cols?this.cols-1:e,r=t<0?0:t>=this.rows?this.rows-1:t;return this.values[r*this.cols+n]}bilinear(e,t){let n=(e-this.minX)/this.cellM,r=(t-this.minZ)/this.cellM,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=this.at(i,a)+(this.at(i+1,a)-this.at(i,a))*o;return c+(this.at(i,a+1)+(this.at(i+1,a+1)-this.at(i,a+1))*o-c)*s}bilinearOr(e,t,n){return e<=this.minX||t<=this.minZ||e>=this.minX+(this.cols-1)*this.cellM||t>=this.minZ+(this.rows-1)*this.cellM?n:this.bilinear(e,t)}bicubic(e,t){let n=(e-this.minX)/this.cellM,r=(t-this.minZ)/this.cellM,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=0;for(let e=-1;e<=2;e++){let t=Ep(this.at(i-1,a+e),this.at(i,a+e),this.at(i+1,a+e),this.at(i+2,a+e),o);c+=t*Dp(e,s)}return c}};function Ep(e,t,n,r,i){return t+.5*i*(n-e+i*(2*e-5*t+4*n-r+i*(3*(t-n)+r-e)))}function Dp(e,t){let n=t*t,r=n*t;switch(e){case-1:return .5*(-r+2*n-t);case 0:return .5*(3*r-5*n+2);case 1:return .5*(-3*r+4*n+t);default:return .5*(r-n)}}function Op(e,t){let n=Math.max(Math.ceil(e.lengthM/t),2),r=new Float64Array((n+1)*2),i={x:0,z:0};for(let t=0;t<=n;t++)e.positionXZ(t===n&&e.loop?0:t/n*e.lengthM,i),r[2*t]=i.x,r[2*t+1]=i.z;return r}function kp(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?Math.min(Math.max(((e-n)*o+(t-r)*s)/c,0),1):0,u=n+o*l-e,d=r+s*l-t;return Math.sqrt(u*u+d*d)}function Ap(e,t,n,r=!0){r&&t.values.fill(n);let i=Math.ceil(n/t.cellM),a=e.length/2-1;for(let n=0;n<a;n++){let r=e[2*n],a=e[2*n+1],o=e[2*n+2],s=e[2*n+3],c=Math.max(Math.floor((Math.min(r,o)-t.minX)/t.cellM)-i,0),l=Math.min(Math.ceil((Math.max(r,o)-t.minX)/t.cellM)+i,t.cols-1),u=Math.max(Math.floor((Math.min(a,s)-t.minZ)/t.cellM)-i,0),d=Math.min(Math.ceil((Math.max(a,s)-t.minZ)/t.cellM)+i,t.rows-1);for(let e=u;e<=d;e++){let n=t.minZ+e*t.cellM;for(let i=c;i<=l;i++){let c=kp(t.minX+i*t.cellM,n,r,a,o,s),l=e*t.cols+i;c<t.values[l]&&(t.values[l]=c)}}}}function jp(e,t,n){let r=t.positionXZ(n,{x:0,z:0}),i=mc();return e.some(e=>e!==t&&e.nearest(r.x,r.z,i).distanceM<.05)}function Mp(e,t){for(let n of e)if(!(t<=n.fromM||t>=n.toM))return G(n.fromM,n.fromM+6,t)*(1-G(n.toM-6,n.toM,t));return 0}function Np(e,t){for(let n of e)if(t>n.fromM&&t<n.toM)return!0;return!1}let Pp=.38,Fp=.4;function Ip(e,t,n){let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25}function Lp(e,t,n){return-Ip(-e,-t,n)}let Rp=/* @__PURE__ */ new Set;var zp=class{id;trails;shapeTrails;seed;profile;flatHalfWidthM;corridorHalfWidthM;meanHeightM;trailBounds;bounds;seams;carveOnlyTrailIds;hasExplicitBounds;landmarks;lights;atmosphereZones;regions;treeLineM;fogBaseHeightM;waterways=null;pads=null;padRegionSample=qd();extraPadSites;noise;fields;coarse;base;baseResidual;bankUpper;bankLower;regionSample=qd();nearest=mc();point=wp();hillsideXZ={x:0,z:0};fineD;invHill;invDetail;invMountain;constructor(e){let t=e.trails;if(t.length===0)throw Error(`En värld behöver minst ett spår`);this.trails=t,this.fineD=new Float64Array(t.length),this.landmarks=e.landmarks??[],this.seams=e.seams??[],this.carveOnlyTrailIds=e.carveOnlyTrailIds??Rp,this.extraPadSites=e.extraPadSites??[],this.lights=e.lights??[],this.atmosphereZones=e.atmosphereZones??[],this.id=e.id??t.map(e=>e.id).join(`+`),this.seed=e.seed,this.profile=e.environment??pp(t[0].definition.environment);let n=this.profile.terrain;this.noise=new el(this.seed,`terrain-noise`),this.invHill=1/n.hillWavelengthM,this.invDetail=1/n.detailWavelengthM,this.invMountain=1/n.mountainWavelengthM;let r=this.carveOnlyTrailIds,i=(e.shapeTrails??t).filter(e=>!r.has(e.id));this.shapeTrails=i;let a=i.reduce((e,t)=>e+t.lengthM,0),o=0;for(let e of i){let t=0;for(let n=0;n<400;n++)t+=e.heightAt(n/400*e.lengthM);o+=t/400*(e.lengthM/a)}this.meanHeightM=o;let s=1/0,c=1/0,l=-1/0,u=-1/0,d=t.map(e=>Op(e,10));this.fields=t.map((e,i)=>{let a=d[i],o=1/0,f=1/0,p=-1/0,m=-1/0;for(let e=0;e<a.length;e+=2)o=Math.min(o,a[e]),p=Math.max(p,a[e]),f=Math.min(f,a[e+1]),m=Math.max(m,a[e+1]);r.has(e.id)||(s=Math.min(s,o),c=Math.min(c,f),l=Math.max(l,p),u=Math.max(u,m));let h=Tp.covering(o-328,f-328,p+328,m+328,8);Ap(a,h,320);let g=e.widthM/2+n.shoulderM,_=e.definition.slopeWidthM??n.slopeWidthM,v=g+Math.max(_,n.slopeWidthM);return{track:e,junctionStart:!e.loop&&jp(t,e,0),junctionEnd:!e.loop&&jp(t,e,e.lengthM),fine:h,bridges:e.definition.bridges.filter(e=>e.asset===void 0),ownSlope:e.definition.slopeWidthM!==void 0||e.definition.hillside===!0,hillside:e.definition.hillside??!1,slopeWidthM:_,flatHalfWidthM:g,corridorHalfWidthM:v,exactGateM:v+8*Math.SQRT2+2}}),this.flatHalfWidthM=Math.max(...this.fields.map(e=>e.flatHalfWidthM)),this.corridorHalfWidthM=Math.max(...this.fields.map(e=>e.flatHalfWidthM+n.slopeWidthM)),this.trailBounds={minX:s,minZ:c,maxX:l,maxZ:u},this.hasExplicitBounds=e.bounds!==void 0,this.bounds=e.bounds??this.trailBounds,this.regions=e.regions?new Zd(e.regions,this.seed):null,this.treeLineM=this.regions?this.regions.treeLineM:this.meanHeightM+this.profile.vegetation.treeLineAboveM,this.fogBaseHeightM=this.regions?this.regions.forestHeightM:this.meanHeightM;let f=n.mountainFullM+256;this.coarse=Tp.covering(s-f,c-f,l+f,u+f,128),this.coarse.values.fill(f*2);for(let e of i)Ap(Op(e,40),this.coarse,f*2,!1);let p=n.baseSmoothingM,m=(this.regions?5:4)*p,h=m+16;this.base=Tp.covering(s-h,c-h,l+h,u+h,16);let g=new Float32Array(this.base.values.length),_=new Float32Array(this.base.values.length),v=this.regions?new Float32Array(this.base.values.length):null,y={x:0,z:0},b=Math.ceil(m/16),x=1/(2*p*p);for(let e of i){let t=Math.ceil(e.lengthM/8);for(let n=0;n<t;n++){let r=n/t*e.lengthM;if(Np(e.definition.bridges,r))continue;e.positionXZ(r,y);let i=e.heightAt(r),a=this.regions?i-this.regions.macroHeight(y.x,y.z):0,o=Math.round((y.x-this.base.minX)/16),s=Math.round((y.z-this.base.minZ)/16);for(let e=Math.max(s-b,0);e<=Math.min(s+b,this.base.rows-1);e++){let t=this.base.minZ+e*16-y.z;for(let n=Math.max(o-b,0);n<=Math.min(o+b,this.base.cols-1);n++){let r=this.base.minX+n*16-y.x,o=Math.exp(-(r*r+t*t)*x),s=e*this.base.cols+n;g[s]+=o,_[s]+=o*i,v&&(v[s]+=o*a)}}}}let S=.02;for(let e=0;e<g.length;e++)this.base.values[e]=(_[e]+S*this.meanHeightM)/(g[e]+S);if(v){this.baseResidual=new Tp(this.base.minX,this.base.minZ,16,this.base.cols,this.base.rows);let e=Math.sqrt(2*Math.PI)*p/8;for(let t=0;t<g.length;t++)this.baseResidual.values[t]=v[t]/Math.max(g[t]+S,e);let n=t.filter(e=>!e.definition.hillside&&!r.has(e.id));[this.bankUpper,this.bankLower]=Bp(n,s,c,l,u)}else this.baseResidual=null,this.bankUpper=null,this.bankLower=null;if(this.regions){let e=this.regions.definition;if(e.streams.length>0||e.passes.length>0){let n=(e,t)=>this.naturalHeight(e,t,this.shapeDistance(e,t));this.waterways=new Sp(e.streams,e.passes,t,this.seed,n,this.regions.lake?.surfaceHeightM??null,(e,t)=>{let n=this.sample(e,t,this.point);return n.nearTrack?this.fields[n.trailIndex].track.heightAt(n.sM):n.heightM})}}let C=[...this.extraPadSites,...cl(this.regions?.definition.structures??[],this.landmarks,this.profile.vegetation.setPieces,(e,t)=>{let n=this.sample(e,t,this.point);return n.trackDistanceM-n.trailHalfWidthM})];if(C.length>0&&e.footprintPads!==!1){let e=(e,t)=>this.heightAt(e,t);this.pads=new gl(fl(C,e))}}sampleRegions(e,t,n){return this.regions?this.regions.sampleAt(e,t,n):(n.weights.fill(0),n.weights[0]=1,n.iceEdgeM=1/0,n.mountainT=0,n.viewpoint=0,n.basin=0,n.bog=0,n.glade=0,n.island=0,n.islandHeightM=0,n)}regionWeightsAt(e,t,n){let r=this.sampleRegions(e,t,this.regionSample);for(let e=0;e<r.weights.length;e++)n[e]=r.weights[e]}get footprintPads(){return this.pads?.pads??[]}heightAt(e,t){return this.sample(e,t,this.point).heightM}sample(e,t,n){let r=this.fields,i=this.fineD,a=this.profile.terrain.slopeWidthM,o=1/0,s=1/0;for(let n=0;n<r.length;n++){let a=r[n].fine.bilinearOr(e,t,320);i[n]=a,a<o&&(o=a),!r[n].hillside&&a<s&&(s=a)}let c=this.naturalHeight(e,t,s);n.heightM=c,n.trackDistanceM=o,n.nearTrack=!1,n.sM=0,n.lateralM=0,n.trailIndex=-1,n.trailHalfWidthM=this.fields[0].track.widthM/2,n.bridge=0;let l=0,u=1,d=0,f=0,p=0,m=0,h=1;for(let o=0;o<r.length;o++){let s=r[o];if(i[o]>=s.exactGateM)continue;let g=s.track.nearest(e,t,this.nearest);if(s.junctionStart&&g.sM<=0||s.junctionEnd&&g.sM>=s.track.lengthM)continue;let _=s.bridges.length>0?Mp(s.bridges,g.sM):0;(!n.nearTrack||g.distanceM<n.trackDistanceM)&&(n.trackDistanceM=g.distanceM,n.sM=g.sM,n.lateralM=g.lateralM,n.trailIndex=o,n.trailHalfWidthM=s.track.widthM/2,n.nearTrack=!0,n.bridge=_);let v=s.ownSlope?(s.junctionStart?G(100,250,g.sM):1)*(s.junctionEnd?G(100,250,s.track.lengthM-g.sM):1):0,y=s.ownSlope?s.flatHalfWidthM+a+(s.slopeWidthM-a)*v:s.corridorHalfWidthM,b=1-(1-G(s.flatHalfWidthM,y,g.distanceM))*(1-_);if(b>=1)continue;let x=s.track.heightAt(g.sM);if(s.hillside&&v>0&&g.distanceM>s.flatHalfWidthM){s.track.positionXZ(g.sM,this.hillsideXZ);let e=this.hillsideXZ.x,t=this.hillsideXZ.z,n=c-this.naturalHeight(e,t,this.shapeDistance(e,t));x+=n*(1-s.flatHalfWidthM/g.distanceM)*v}let S=1-b;l===0&&(f=x),l++,u*=b,d+=S,p+=S*(x-f),m=x,h=b}if(l===1?n.heightM=m+(c-m)*h:l>1&&(n.heightM=c+(1-u)*(f+p/d-c)),this.pads?.covers(e,t)){let r=n.nearTrack?G(n.trailHalfWidthM+.5,n.trailHalfWidthM+2.5,n.trackDistanceM)*(1-n.bridge):1;if(r>0&&this.regions){let n=this.regions.sampleAt(e,t,this.padRegionSample);r*=G(0,3,n.iceEdgeM)*(1-G(.6,.95,n.weights[2]))}r>0&&(n.heightM=this.pads.apply(e,t,n.heightM,r))}if(this.waterways){let r=n.trailHalfWidthM,i=n.nearTrack?1-G(r+8,r+30,n.trackDistanceM):0;n.heightM=Math.min(n.heightM,this.waterways.streamCap(e,t,i))}return n}ditchWeight(e,t){if(!this.regions?.fields?.ditches)return 0;let n=this.sampleRegions(e,t,this.regionSample).weights[3];return n<=.5?0:this.ditchFade(n,this.shapeDistance(e,t))}shapeDistance(e,t){let n=1/0;for(let r of this.fields)r.hillside||(n=Math.min(n,r.fine.bilinear(e,t)));return n}ditchFade(e,t){return G(.6,.95,e)*G(this.flatHalfWidthM+2,this.corridorHalfWidthM+10,t)}bridges(){return this.fields.flatMap((e,t)=>e.bridges.map(e=>({trailIndex:t,bridge:e})))}approxTrackDistance(e,t){let n=1/0;for(let r of this.fields)n=Math.min(n,r.fine.bilinear(e,t));return n<312?n:Math.max(n,this.coarse.bilinear(e,t))}distanceOutsideBounds(e,t){let n=this.bounds,r=Math.max(n.minX-e,0,e-n.maxX),i=Math.max(n.minZ-t,0,t-n.maxZ);return Math.hypot(r,i)}fondRidge(e,t){return this.noise.softRidged(e*this.invMountain,t*this.invMountain,4,.18)}drift(e,t,n,r){let i=this.profile.terrain.drifts;if(this.driftDetail=1,!i)return 0;let a=hp(this.noise,e,t);if(this.driftDetail=.3+.7*a,r<=0)return 0;let o=G(this.flatHalfWidthM+.6,this.flatHalfWidthM+4.6,n);return o>0?r*o*gp(this.noise,i,e,t,a):0}driftDetail=1;naturalHeight(e,t,n){let r=this.unseamedHeight(e,t,n);return this.seams.length>0?kf(this.seams,e,t,r):r}unseamedHeight(e,t,n){if(this.regions)return this.regionalHeight(this.regions,e,t,n);let r=this.profile.terrain,i=this.base.bicubic(e,t),a=(r.hillAmplitudeNearM+(r.hillAmplitudeFarM-r.hillAmplitudeNearM)*G(0,r.hillRampM,n))*this.noise.fbm(e*this.invHill,t*this.invHill,4),o=this.drift(e,t,n,1),s=r.detailAmplitudeM*this.driftDetail*G(this.flatHalfWidthM,this.corridorHalfWidthM+10,n)*this.noise.fbm(e*this.invDetail+71.3,t*this.invDetail-12.7,2),c=i+a+s+o;if(r.edge===`fjäll`&&n>=312){let n=this.coarse.bilinear(e,t),i=G(r.mountainStartM,r.mountainFullM,n);if(this.hasExplicitBounds&&(i=Math.max(i,G(0,r.mountainFullM-r.mountainStartM,this.distanceOutsideBounds(e,t)))),i>0){let n=this.fondRidge(e,t),a=.55+.45*this.noise.fbm(e*this.invMountain*.35+5,t*this.invMountain*.35,2);c+=r.mountainAmplitudeM*i*a*n*n}}return c}regionalHeight(e,t,n,r){let i=this.profile.terrain,a=e.sampleAt(t,n,this.regionSample),o=a.weights,s=e.landHeightFrom(t,n,a)+this.baseResidual.bicubic(t,n),c=(1-a.viewpoint)*(1-.85*a.bog),l=(o[0]+1.3*o[1]+.45*o[3])*c,u=i.hillAmplitudeNearM+(i.hillAmplitudeFarM-i.hillAmplitudeNearM)*G(0,i.hillRampM,r),d=l>0?u*l*this.noise.fbm(t*this.invHill,n*this.invHill,4):0,f=1-o[2],p=this.drift(t,n,r,f*c),m=f>0?i.detailAmplitudeM*f*this.driftDetail*G(this.flatHalfWidthM,this.corridorHalfWidthM+10,r)*this.noise.fbm(t*this.invDetail+71.3,n*this.invDetail-12.7,2):0,h=o[3]>.5?e.ditchDepth(t,n)*this.ditchFade(o[3],r):0,g=e.flatten(t,n,a,s+d+m+p-1.2*a.bog-h),_=(1-G(70,170,r))*(1-a.viewpoint)*(1-o[2]);if(_>0){let e=i.drifts?this.bankUpper.bicubic(t,n):this.bankUpper.bilinear(t,n),r=i.drifts?this.bankLower.bicubic(t,n):this.bankLower.bilinear(t,n),a=Math.min(r,e),o=Math.max(r,e),s=i.drifts?Lp(Ip(g,o,Fp),a,Fp):Math.min(Math.max(g,a),o);g+=(s-g)*_}if(this.waterways&&(g=Math.max(g,this.waterways.passWall(t,n))),i.edge===`fjäll`&&this.hasExplicitBounds){let e=this.distanceOutsideBounds(t,n);if(e>0){let r=G(0,i.mountainFullM-i.mountainStartM,e),a=this.fondRidge(t,n),o=.55+.45*this.noise.fbm(t*this.invMountain*.35+5,n*this.invMountain*.35,2);g+=i.mountainAmplitudeM*r*o*a*a}}return g}};function Bp(e,t,n,r,i){let a=Tp.covering(t-186,n-186,r+186,i+186,8),o=Tp.covering(t-186,n-186,r+186,i+186,8),s=a.values,c=o.values;s.fill(1/0),c.fill(-1/0);let{cols:l,rows:u}=a,d={x:0,z:0};for(let t of e){let e=Math.ceil(t.lengthM/4);for(let n=0;n<=e;n++){let r=Math.min(n/e*t.lengthM,t.lengthM);if(Np(t.definition.bridges,r))continue;t.positionXZ(r,d);let i=t.heightAt(r),o=Math.round((d.x-a.minX)/8),f=Math.round((d.z-a.minZ)/8);for(let e=Math.max(f-2,0);e<=Math.min(f+2,u-1);e++){let t=a.minZ+e*8-d.z;for(let n=Math.max(o-2,0);n<=Math.min(o+2,l-1);n++){let r=a.minX+n*8-d.x,o=Pp*Math.max(Math.sqrt(r*r+t*t)-6,0),u=e*l+n;i+o<s[u]&&(s[u]=i+o),i-o>c[u]&&(c[u]=i-o)}}}}let f=Pp*8,p=f*Math.SQRT2,m=[[-1,-1,p],[0,-1,f],[1,-1,p],[-1,0,f]];for(let e=0;e<2;e++)for(let e of[1,-1])for(let t=0;t<l*u;t++){let n=e>0?t:l*u-1-t,r=n%l,i=(n-r)/l;for(let[t,a,o]of m){let d=r+t*e,f=i+a*e;if(d<0||f<0||d>=l||f>=u)continue;let p=f*l+d;s[p]+o<s[n]&&(s[n]=s[p]+o),c[p]-o>c[n]&&(c[n]=c[p]-o)}}return[a,o]}let Vp=[Hp(`townhouse-red-1`,9.04,7.4,1,.22,1),Hp(`townhouse-yellow-1`,9.66,7.4,1,.14,1.14),Hp(`townhouse-red-2`,10.06,7.4,2,.2,1),Hp(`townhouse-yellow-2`,11.16,7.4,2,.14,1.2),Hp(`townhouse-white-2`,10.22,7.4,2,.1,.88),Hp(`townhouse-red-3`,12.18,8.6,3,.08,1.08),Hp(`townhouse-yellow-3`,11.69,8.6,3,.07,.92),Hp(`townhouse-white-3`,11.67,8.6,3,.05,1.14)];function Hp(e,t,n,r,i,a){let o=.3+(r===1?3.3:2.85*r)+n*(r===1?.5:.36)*a;return{assetId:e,lengthM:t,depthM:n,floors:r,chimneysX:r===1?[t*.2]:[-t*.28,t*.3],chimneyTopM:o+.9,weight:i,pitch:a}}let Up=[{outM:.5,fill:.95},{outM:1.2,fill:.75},{outM:1.9,fill:.45}],Wp={pieces:[],lights:[],decor:{fences:[],finishLine:null,flags:[],crowd:[],chimneys:[]}},Gp=/* @__PURE__ */ new WeakMap;function Kp(e){let t=Gp.get(e);if(!t){let n=e.regions?.definition.towns??[];t=n.length===0?Wp:rm(n.map(t=>cm(e,t))),Gp.set(e,t)}return t}function qp(e,t,n,r){let i=e.sampleRegions(t,n,r).iceEdgeM;if(i<3)return 0;let a=G(3,6,i)*(1-G(16,28,i));return Math.max($p*a,em)}function Jp(e,t,n,r,i){if(i<tm+r)return!1;for(let i of e.regions?.definition.towns??[])if(!(Math.hypot(t-i.x,n-i.z)>i.radiusM+40))for(let e of i.streets){let i=e.points;if(i)for(let a=1;a<i.length;a++){let[o,s]=i[a-1],[c,l]=i[a],u=c-o,d=l-s,f=Math.min(Math.max(((t-o)*u+(n-s)*d)/(u*u+d*d),0),1);if(Math.hypot(o+u*f-t,s+d*f-n)<e.setbackM+r*.5)return!1}}for(let i of e.regions?.definition.structures??[])if(Math.hypot(i.x-t,i.z-n)<Qp(i.kind)+r*.6)return!1;for(let i of Kp(e).pieces){let e=Math.hypot(i.x-t,i.z-n);if(e>i.radiusM+r+2)continue;let a=Yp[i.assetId];if(a){if(ml(il({assetId:i.assetId,footprint:a},i.x,i.z,i.rotationY,i.scale,i.radiusM,i.mirror===!0),t,n)<r*Xp+Zp)return!1}else if(e<i.radiusM+r*.6+1)return!1}return!0}let Yp={"townhouse-red-1":[-4.69,4.69,-3.9,4.74],"townhouse-yellow-1":[-5,5,-3.9,4.74],"townhouse-red-2":[-5.2,5.2,-3.9,4.74],"townhouse-yellow-2":[-5.75,5.75,-3.9,4.74],"townhouse-white-2":[-5.28,5.28,-3.9,4.74],"townhouse-red-3":[-6.26,6.26,-4.5,5.34],"townhouse-yellow-3":[-6.02,6.02,-4.5,5.34],"townhouse-white-3":[-6.01,6.01,-4.5,5.34]},Xp=.7,Zp=1.2;function Qp(e){return e===`church-a`?22:e===`townhall-a`?13:4}let $p=.9,em=.45,tm=6;function nm(e,t,n){for(let r of e.regions?.definition.towns??[])if(Math.hypot(t-r.x,n-r.z)<r.radiusM)return!0;return!1}function rm(e){return{pieces:e.flatMap(e=>e.pieces),lights:e.flatMap(e=>e.lights),decor:{fences:e.flatMap(e=>e.decor.fences),finishLine:e.find(e=>e.decor.finishLine)?.decor.finishLine??null,flags:e.flatMap(e=>e.decor.flags),crowd:e.flatMap(e=>e.decor.crowd),chimneys:e.flatMap(e=>e.decor.chimneys)}}}let im=.35;function am(e,t){let n=t.x-e.x,r=t.z-e.z;for(let i of[e,t]){let a=Math.cos(i.yaw),o=Math.sin(i.yaw);for(let[i,s]of[[a,-o],[o,a]]){let a=e=>{let t=Math.cos(e.yaw),n=Math.sin(e.yaw);return e.hl*Math.abs(t*i-n*s)+e.hd*Math.abs(n*i+t*s)};if(Math.abs(n*i+r*s)>=a(e)+a(t))return!1}}return!0}function om(e,t,n){let r=Vp.filter(e=>e.floors>=t&&e.floors<=n),i=r.reduce((e,t)=>e+t.weight,0),a=e.next()*i;for(let e of r)if(a-=e.weight,a<=0)return e;return r[r.length-1]}function sm(e,t){if(t.points){let e=t.points,n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));return{lengthM:n[n.length-1],at(t){let r=1;for(;r<e.length-1&&n[r]<t;)r++;let[i,a]=e[r-1],[o,s]=e[r],c=n[r]-n[r-1],l=Math.min(Math.max((t-n[r-1])/c,0),1);return{x:i+(o-i)*l,z:a+(s-a)*l,tx:(o-i)/c,tz:(s-a)/c}}}}let n=e.trails.find(e=>e.id===t.trail);if(!n)return null;let r=t.fromM??0,i=Math.min(t.toM??n.lengthM,n.lengthM),a=U();return{lengthM:i-r,at(e){n.sampleAt(r+e,a);let t=Math.hypot(a.tangent.x,a.tangent.z)||1;return{x:a.position.x,z:a.position.z,tx:a.tangent.x/t,tz:a.tangent.z/t}}}}function cm(e,t){let n=W(e.seed,`town:${t.id}`),r=[],i=[],a=[],o=[],s=wp(),c=qd();for(let n of e.regions?.definition.structures??[])Math.hypot(n.x-t.x,n.z-t.z)<t.radiusM+40&&o.push({x:n.x,z:n.z,r:Qp(n.kind)});let l=[],u=[];for(let e of t.streets){let t=e.points;if(t)for(let n=1;n<t.length;n++)u.push({ax:t[n-1][0],az:t[n-1][1],bx:t[n][0],bz:t[n][1],half:e.setbackM-.4})}let d=(e,t)=>{for(let n of u){let r=n.bx-n.ax,i=n.bz-n.az,a=Math.min(Math.max(((e-n.ax)*r+(t-n.az)*i)/(r*r+i*i),0),1);if(Math.hypot(n.ax+r*a-e,n.az+i*a-t)<n.half)return!0}return!1},f=(t,n,r,i)=>{let a=Math.hypot(i.lengthM,i.depthM)/2;for(let e of o)if(Math.hypot(e.x-t,e.z-n)<(e.r+a)*.82)return!1;let l={x:t,z:n,hl:i.lengthM/2+im,hd:i.depthM/2+im,yaw:r};for(let e of o)if(e.rect&&am(l,{x:e.x,z:e.z,...e.rect}))return!1;let u=Math.cos(r),f=Math.sin(r);for(let[r,a]of[[0,0],[-i.lengthM/2,-i.depthM/2],[i.lengthM/2,-i.depthM/2],[-i.lengthM/2,i.depthM/2],[i.lengthM/2,i.depthM/2]]){let i=t+r*u+a*f,o=n-r*f+a*u;if(d(i,o)||e.sampleRegions(i,o,c).iceEdgeM<(r===0?8:3)||(e.sample(i,o,s),s.nearTrack&&s.trackDistanceM<s.trailHalfWidthM+2))return!1}return!0};for(let r of t.streets){let t=sm(e,r);if(!t)continue;let a=r.trail!==void 0;for(let e of[-1,1]){let i=n.range(0,4);for(;i<t.lengthM;){let s=a?om(n,2,3):om(n,1,2),c=i+s.lengthM/2;if(c>t.lengthM)break;let u=t.at(c),d=-u.tz,p=u.tx,m=r.setbackM+s.depthM/2+n.range(0,2.4),h=u.x+d*e*m,g=u.z+p*e*m,_=Math.atan2(-d*e,-p*e)+n.range(-.06,.06);f(h,g,_,s)?(o.push({x:h,z:g,r:Math.hypot(s.lengthM,s.depthM)/2,rect:{hl:s.lengthM/2+im,hd:s.depthM/2+im,yaw:_}}),l.push({x:h,z:g,yaw:_,kind:s}),i+=s.lengthM+n.range(1,3.6)):i+=3}}if(r.lampSpacingM>0){let n=1;for(let a=r.lampSpacingM/2;a<t.lengthM;a+=r.lampSpacingM){let o=t.at(a),l=Math.max(r.setbackM-2.5,3.5),u=o.x-o.tz*n*l,d=o.z+o.tx*n*l;n=-n,e.sampleRegions(u,d,c).iceEdgeM<3||(e.sample(u,d,s),s.nearTrack&&s.trackDistanceM<s.trailHalfWidthM+1.2||i.push({x:u,z:d,heightM:4.2,armM:.45,facingDeg:Math.atan2(o.z-d,o.x-u)*180/Math.PI}))}}}for(let e of l){r.push({assetId:e.kind.assetId,x:e.x,y:0,z:e.z,rotationY:e.yaw,scale:1,radiusM:Math.max(e.kind.lengthM,e.kind.depthM)/2});let t=Math.cos(e.yaw),n=Math.sin(e.yaw);for(let r of e.kind.chimneysX){let i=-.3;a.push({x:e.x+r*t+i*n,y:e.kind.chimneyTopM,z:e.z-r*n+i*t})}}let p=l.map((e,t)=>t);for(let e=p.length-1;e>0;e--){let t=Math.floor(n.next()*(e+1));[p[e],p[t]]=[p[t],p[e]]}for(let e of p.slice(0,t.horses)){let t=l[e],i=Math.cos(t.yaw),a=Math.sin(t.yaw),o=(n.next()<.5?-1:1)*n.range(1.6,t.kind.lengthM/2-.8),s=t.kind.depthM/2+1.3;r.push({assetId:`dalahorse-b`,x:t.x+o*i+s*a,y:0,z:t.z-o*a+s*i,rotationY:t.yaw+Math.PI/2+n.range(-.25,.25),scale:n.range(.8,1.25),radiusM:0})}for(let t of r){if(t.assetId===`dalahorse-b`){t.y=e.heightAt(t.x,t.z)-.02;continue}let n=-1/0;for(let r=0;r<8;r++){let i=r*Math.PI/4;n=Math.max(n,e.heightAt(t.x+Math.cos(i)*3.5,t.z+Math.sin(i)*3.5))}t.y=n}for(let e of a){let t=null,n=1/0;for(let i of r){if(i.assetId===`dalahorse-b`)continue;let r=Math.hypot(i.x-e.x,i.z-e.z);r<n&&(n=r,t=i)}t&&(e.y+=t.y)}let m={fences:[],finishLine:null,flags:[],crowd:[],chimneys:a},h=t.finish,g=h?e.trails.find(e=>e.id===h.trail):void 0;return h&&g&&lm(e,g,h,W(e.seed,`town-finish:${t.id}`),m),{pieces:r,lights:i,decor:m}}function lm(e,t,n,r,i){let a=t.widthM/2,o=a+1.5;for(let e of[-1,1])i.fences.push({trail:t,fromM:n.fromM,toM:n.toM,lateralM:e*o});i.finishLine={trail:t,sM:n.sM};let s=U(),c=(n,r)=>{t.sampleAt(n,s);let i=s.position.x+s.right.x*r,a=s.position.z+s.right.z*r,o=Math.sign(r)||1;return{x:i,z:a,y:e.heightAt(i,a),yaw:Math.atan2(-o*s.right.x,-o*s.right.z)}},l=a+3.25;for(let e of[-1,1]){for(let[t,{outM:a,fill:s}]of Up.entries()){let u=e*(o+a);for(let e=n.fromM+t%2*.35;e<=n.toM;e+=.72){if(r.next()>s)continue;let t=e+r.range(-.2,.2);if(Math.abs(t-n.sM)<1.4&&Math.abs(Math.abs(u)-l)<1.2)continue;let a=c(t,u+r.range(-.15,.15));i.crowd.push({x:a.x,y:a.y,z:a.z,yaw:a.yaw+r.range(-.35,.35),phase:r.next(),scale:r.next()<.12?r.range(.62,.75):r.range(.93,1.08),jacket:Math.floor(r.next()*16),hat:Math.floor(r.next()*8),rank:r.next()})}}let t=e>0?0:1;for(let r=n.fromM+4;r<=n.toM;r+=11){if(Math.abs(r-n.sM)<6)continue;let a=c(r,e*(o+3.8));i.flags.push({x:a.x,y:a.y,z:a.z,yaw:a.yaw,design:t%3}),t++}}}let um=[-1,1],dm=.11,fm=.04,pm=.028,mm=.35,hm=.95,gm=[[.65,-.08,.2],[hm,-.09,.25],[1.25,-.09,.15],[1.6,-.09,0]];function _m(e){let t=e/2,n=[];for(let e=gm.length-1;e>=0;e--){let[r,i,a]=gm[e];n.push({lateralM:-t-r,heightM:i,shade:1,liftM:a,side:-1})}n.push({lateralM:-t-mm,heightM:-.07,shade:1,liftM:.14,side:-1},{lateralM:-t-.12,heightM:-.02,shade:.99,liftM:.03,side:-1},{lateralM:-t,heightM:0,shade:.97,liftM:0,side:0});let r=[];for(let e of um)r.push(e-dm,e+dm);r.sort((e,t)=>e-t);for(let e of r){let t={liftM:0,side:0};n.push({lateralM:e-fm,heightM:0,shade:.97,...t},{lateralM:e-pm,heightM:-.035,shade:.8,...t},{lateralM:e+pm,heightM:-.035,shade:.8,...t},{lateralM:e+fm,heightM:0,shade:.97,...t})}n.push({lateralM:t,heightM:0,shade:.97,liftM:0,side:0},{lateralM:t+.12,heightM:-.02,shade:.99,liftM:.03,side:1},{lateralM:t+mm,heightM:-.07,shade:1,liftM:.11,side:1});for(let[e,r,i]of gm)n.push({lateralM:t+e,heightM:r,shade:1,liftM:i,side:1});return n}function vm(e,t,n=0){let r=t>0?0:2.1,i=e=>n>0?Math.max(1,Math.round(e*n/(2*Math.PI)))*2*Math.PI/n:e,a=.8+.18*Math.sin(i(.13)*e+r)+.12*Math.sin(i(.041)*e+2*r+.7)+.07*Math.sin(i(.57)*e+3*r);return Math.min(Math.max(a,.35),1.15)}[...gm];let ym=/* @__PURE__ */ new WeakMap;function bm(e){let t=ym.get(e);if(t)return t;t=new Float64Array([1/0,1/0,-1/0,-1/0]);let n={x:0,z:0};for(let r=0;r<=e.lengthM;r+=5)e.positionXZ(Math.min(r,e.lengthM),n),t[0]=Math.min(t[0],n.x),t[1]=Math.min(t[1],n.z),t[2]=Math.max(t[2],n.x),t[3]=Math.max(t[3],n.z);return ym.set(e,t),t}function xm(e,t,n,r){let i=bm(e);return t>i[0]-r&&n>i[1]-r&&t<i[2]+r&&n<i[3]+r}function Sm(e,t,n){let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)}let Cm=[4,16];function wm(e,t,n,r,i){let a=i;for(let i=0;i<e.length-1;i++)for(let o=0;o<t.length-1;o++){let s=e[i]*n+t[o],c=e[i]*n+t[o+1],l=e[i+1]*n+t[o],u=e[i+1]*n+t[o+1];r[a++]=s,r[a++]=c,r[a++]=l,r[a++]=c,r[a++]=u,r[a++]=l}return a-i}function Tm(e,t,n,r=1,i=[],a={}){let o=_m(e.widthM),s=o.length,c=Math.max(Math.ceil((n-t)/r),1)+1,l=U(),u=a.others??i,d=a.keepClear??[],f=e.widthM/2,p=new Float32Array(s),m=new Float32Array(s),h=new Float32Array(s),g={left:0,right:0},_=mc(),v=(t,n,r,i,a,o)=>{let s=vm(t,n,e.loop?e.lengthM:0),c=r+a*n*(f+hm),l=i+o*n*(f+hm);for(let t of u)if(t!==e&&xm(t,c,l,30)&&(t.nearest(c,l,_),!(_.distanceM>30)&&(s*=Sm(.5,4,_.distanceM-t.widthM/2),s===0)))return 0;for(let e of d){let t=Math.hypot(c-e.x,l-e.z);t<e.radiusM+2&&(s*=Sm(e.radiusM,e.radiusM+2,t))}return s};e.sampleAt((t+n)/2,l);let y=l.position.x,b=l.position.y,x=l.position.z,S=new Float32Array(c*s*3),C=new Float32Array(c*s*3),w=new Float32Array(c*s*2),T=new Float32Array(c*s*3),E=new Float32Array(c*s).fill(100),D=new Float32Array(c*s),O=mc(),k=Array(c).fill(null),A=new Int8Array(c);for(let a=0;a<c;a++){e.sampleAt(a===c-1?n:t+a*r,l);let{x:o,z:s}=l.position,u=1/0;for(let e of i)e.mayBeWithin(o,s,15)&&(e.nearest(o,s,O,15),O.distanceM<u&&O.distanceM<=15&&(u=O.distanceM,A[a]=O.lateralM<0?-1:1,k[a]=e))}let j=0;for(let e=0;e<c;e++)A[e]===0?A[e]=j:j=A[e];j=1;for(let e=c-1;e>=0;e--)A[e]===0?A[e]=j:j=A[e];let ee=0;for(let i=0;i<c;i++){let u=i===c-1?n:t+i*r;e.sampleAt(u,l);let{position:d,right:f,gradient:_}=l,j=f.z,te=-f.x,ne=1/Math.sqrt(1+_*_),M=k[i]??null;g.left=v(u,-1,d.x,d.z,f.x,f.z),g.right=v(u,1,d.x,d.z,f.x,f.z);for(let e=0;e<s;e++){let t=o[e],n=t.side<0?g.left:t.side>0?g.right:0;p[e]=t.heightM+t.liftM*n}for(let e=0;e<s;e++){let t=Math.max(e-1,0),n=Math.min(e+1,s-1),r=o[n].lateralM-o[t].lateralM,i=p[n]-p[t],a=Math.hypot(r,i);m[e]=-i/a,h[e]=r/a}let re=a.litterAt?a.litterAt(d.x,d.z):0;for(let e=0;e<s;e++){let t=o[e],n=i*s+e,r=d.x+f.x*t.lateralM,a=d.z+f.z*t.lateralM,c=d.y+p[e];D[n]=re,M?(M.nearest(r,a,O),E[n]=O.lateralM/(M.widthM/2)):E[n]=A[i]*100,S[n*3]=r-y,S[n*3+1]=c-b,S[n*3+2]=a-x,ee=Math.max(ee,Math.hypot(r-y,c-b,a-x));let l=m[e],g=h[e],v=-_*j*ne,k=ne,ie=-_*te*ne;C[n*3]=f.x*l+v*g,C[n*3+1]=k*g,C[n*3+2]=f.z*l+ie*g,w[n*2]=t.lateralM,w[n*2+1]=u,T[n*3]=t.shade*(t.shade<.9?.94:1),T[n*3+1]=t.shade*(t.shade<.9?.97:1),T[n*3+2]=t.shade}}let te=Array.from({length:c},(e,t)=>t),ne=Array.from({length:s},(e,t)=>t),M=ne.filter(e=>o[e].side!==0||Math.abs(o[e].lateralM)>=f-1e-6),re=[{rowList:te,colList:ne},...Cm.map(e=>({rowList:te.filter(t=>t%e===0||t===c-1),colList:M}))],ie=0;for(let e of re)ie+=(e.rowList.length-1)*(e.colList.length-1)*6;let ae=new Uint32Array(ie),oe=[],se=0;for(let e of re){let t=wm(e.rowList,e.colList,s,ae,se);oe.push([se,t]),se+=t}return{s0:t,s1:n,centerX:y,centerY:b,centerZ:x,positions:S,normals:C,uvs:w,overlap:E,litter:D,colors:T,indices:ae,lodRanges:oe,radiusM:ee}}let Em=Math.atan2(Q[1],-Q[0]),Dm=new q(0,1,0);new ql().setFromAxisAngle(Dm,Em),new q,new q,new xu(0,0,0,`XZY`),new ql,new ql;let Om=5.2,km=1.3,Am=.75;function jm(e,t,n){return e.landmarks.some(e=>e.kind===`gate-portal`&&Math.hypot(e.x-t,e.z-n)<8)}function Mm(e,t,n,r,i){for(let a of e)if(a!==t&&a.mayBeWithin(n,r,a.widthM)&&a.nearest(n,r,i,a.widthM).distanceM<a.widthM/2+.8)return!0;return!1}function Nm(e){let t=Pm.get(e);return t||(t=Fm(e),Pm.set(e,t)),t}let Pm=/* @__PURE__ */ new WeakMap;function Fm(e){let t=[],n=[],r=[],i=[],a=[];for(let o of[...e.lights,...Kp(e).lights,...Tf(e),...Cf(e)]){let s=o.facingDeg*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=e.heightAt(o.x,o.z);a.push(o.mount===`wall`?1:o.mount===`torch`?2:0),n.push(o.x,u,o.z),r.push(c,l),i.push(o.heightM/Om,Math.max(o.armM/km,.25)),t.push(o.x+c*o.armM,u+o.heightM-.15,o.z+l*o.armM)}let o=U(),s=mc(),c=e.fogBaseHeightM+140;for(let l of e.trails){let u=l.definition.lamps;if(u===!1)continue;let d=Math.floor(l.lengthM/40)+ +!l.loop;for(let f=0;f<d;f++){let d=Math.min(f*40+20,l.lengthM);if(u!==!0&&(d<u.fromM||d>(u.toM??1/0))||l.definition.bridges.some(e=>e.asset&&d>e.fromM-2&&d<e.toM+2))continue;let p=l.sampleAt(d,o),m=l.definition.bridges.some(e=>d>e.fromM&&d<e.toM),h=m?Sd(l)-.08:l.widthM/2+1.4,g=p.position.x-p.right.x*h,_=p.position.z-p.right.z*h;if(p.position.y>c)continue;let v=!1;for(let e=0;e<n.length&&!v;e+=3){let t=n[e]-g,r=n[e+2]-_;v=t*t+r*r<324}if(v||nm(e,g,_)||jm(e,g,_)||!m&&Mm(e.trails,l,g,_,s))continue;let y=m?p.position.y:e.heightAt(g,_);n.push(g,y,_),a.push(0),r.push(p.right.x,p.right.z),i.push(m?Am:1,m?Am:1),t.push(g+p.right.x*km,Math.max(y,p.position.y)+(m?Am:1)*Om-.15,_+p.right.z*km)}}return{heads:new Float32Array(t),bases:new Float32Array(n),toward:new Float32Array(r),scale:new Float32Array(i),mount:new Uint8Array(a),count:n.length/3}}function Im(e,t){let n=Kc(e,t,71);for(let e of _l){if(n<e.weight)return e.assetId;n-=e.weight}return _l[0].assetId}function Lm(e,t,n){for(let r of e.waterways?.bridges??[])if(Math.hypot(r.x-t,r.z-n)<8)return!0;return!1}function Rm(e,t,n){for(let r=0;r<e.length;r+=3)if(Math.hypot(e[r]-t,e[r+2]-n)<6)return!0;return!1}function zm(e,t){if(!t(_l[0].assetId))return[];let n=U(),r=mc(),i=qd(),a=Nm(e).bases,o=[],s=0;for(let t of e.trails){let c=t.definition.lanterns;if(c===!1)continue;let l=c===!0?0:c.fromM,u=c===!0?1/0:c.toM??1/0,d=Math.floor(t.lengthM/100);for(let c=0;c<d;c++){let d=c*100+50;if(d>t.lengthM)break;if(d<l||d>u||t.definition.bridges.some(e=>d>e.fromM-4&&d<e.toM+4))continue;let f=t.sampleAt(d,n),p=t.widthM/2+2.7,m=f.position.x+f.right.x*p,h=f.position.z+f.right.z*p;nm(e,m,h)||e.sampleRegions(m,h,i).iceEdgeM<3||Lm(e,m,h)||Rm(a,m,h)||Mm(e.trails,t,m,h,r)||(s++,o.push({assetId:Im(e.seed,s),x:m,y:e.heightAt(m,h),z:h,rotationY:Math.atan2(f.position.x-m,f.position.z-h),scale:1,radiusM:0}))}}return o}let Bm=[[[-2.1,`istappar-b`],[1.9,`istappar-a`]],[[-.9,`istappar-a`],[2.4,`istappar-c`]]],Vm=[.2,.6],Hm=[`iskant-a`,`iskant-b`,`iskant-c`];function Um(e,t){let n=[],r=U(),i=[],a=0;for(let o of e.trails)for(let e of o.definition.bridges){if(!e.asset)continue;let s=(e.fromM+e.toM)/2,c=o.heightAt(e.fromM),l=o.heightAt(e.toM);o.sampleAt(s,r);let u=r.position,d=r.tangent.x,f=r.tangent.z,p=Math.atan2(-f,d);i.push({x:u.x,z:u.z});let m=a++%2;t(e.asset)&&n.push({assetId:e.asset,x:u.x,y:o.heightAt(s)-xd,z:u.z,rotationY:p,pitch:Math.atan2(l-c,e.toM-e.fromM),scale:1,radiusM:0});let h=(e,t,r,i,a)=>n.push({assetId:i,x:u.x+d*e-f*t,y:o.heightAt(s+e)-xd+r,z:u.z+f*e+d*t,rotationY:a,scale:1,radiusM:0});if(e.lanterns&&t(e.lanterns))for(let t of[-4,4])for(let n of[-1,1])h(t,n*3.3,1.25,e.lanterns,p+(n>0?0:Math.PI));for(let e of[-1,1])for(let[n,r]of Bm[e>0?m:1-m])t(r)&&h(n,e*3.08,-.4,r,p+(e>0?0:Math.PI))}let o=e.regions?.definition.streams.filter(e=>e.inCorridor)??[];for(let r of o){let a=W(e.seed,`iskant:${r.id}`),o=r.bedWidthM/2,s=[];for(let e=a.range(4,48);!(s.length>0&&e>Gm(r.points));e+=48*a.range(.6,1.4))s.push({s:e,side:a.next()<.5?1:-1,count:a.int(3,5)});for(let c of s){let s=[...Hm];for(let e=s.length-1;e>0;e--){let t=a.int(0,e);[s[e],s[t]]=[s[t],s[e]]}let l=c.s;for(let u=0;u<c.count;u++,l+=a.range(1.2,2.4)){let d=Km(r.points,l),f=s[u%s.length],p=-a.range(Vm[0],Vm[1]),m=a.range(-.7,.7),h=a.range(.7,1.3);if(!d||!t(f)||i.some(e=>Math.hypot(e.x-d.x,e.z-d.z)<16))continue;let g=e.heightAt(d.x,d.z),_=o+2;for(let t=o-1.5;t<o+2;t+=.05)if(e.heightAt(d.x-d.uz*c.side*t,d.z+d.ux*c.side*t)-g>=.06){_=t;break}let v=c.side*(_+p),y=d.x-d.uz*v,b=d.z+d.ux*v;qm(e,y,b)<1.5||n.push({assetId:f,x:y,y:g-.03*h,z:b,rotationY:Math.atan2(d.x-y,d.z-b)+m,scale:h,radiusM:0})}}}return n}let Wm=wp();function Gm(e){let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}function Km(e,t){for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.hypot(a-r,o-i);if(s!==0){if(t<=s){let e=(a-r)/s,n=(o-i)/s;return{x:r+e*t,z:i+n*t,ux:e,uz:n}}t-=s}}return null}function qm(e,t,n){return e.sample(t,n,Wm),Wm.nearTrack?Wm.trackDistanceM-Wm.trailHalfWidthM:1/0}let Jm={ny:`ledkryss-a-ny`,mellan:`ledkryss-a`,gra:`ledkryss-a-gra`};function Ym(e,t,n){let r=1/0;for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=s-a,u=c-o,d=l*l+u*u,f=d>0?Math.min(Math.max(((t-a)*l+(n-o)*u)/d,0),1):0;r=Math.min(r,Math.hypot(t-a-l*f,n-o-u*f))}return r}let Xm=/* @__PURE__ */ new WeakMap;function Zm(e){let t=Xm.get(e);return t||(t=nh(e),Xm.set(e,t)),t}let Qm=/* @__PURE__ */ new WeakMap;function $m(e,t){return(e+32768)*65536+(t+32768)}function eh(e){let t=Qm.get(e);if(!t){let n=/* @__PURE__ */ new Map;for(let t of Zm(e)){if(t.radiusM<=0)continue;let e=t.radiusM+32;for(let r=Math.floor((t.x-e)/64);r<=Math.floor((t.x+e)/64);r++)for(let i=Math.floor((t.z-e)/64);i<=Math.floor((t.z+e)/64);i++){let e=$m(r,i),a=n.get(e);a?a.push(t):n.set(e,[t])}}t={cells:n},Qm.set(e,t)}return t}function th(e,t,n,r,i=0){if(!e.regions)return!1;if(nm(e,t,n))return!0;let a=r+i>32?Zm(e).filter(e=>e.radiusM>0):eh(e).cells.get($m(Math.floor(t/64),Math.floor(n/64)));if(!a)return!1;for(let e of a){let a=e.radiusM+r+(i>0?e.yardM??i:0),o=t-e.x,s=n-e.z;if(o*o+s*s<a*a)return!0}return!1}function nh(e){let t=e.regions;if(!t)return[];let n=e.profile.vegetation.setPieces,r=e=>n.find(t=>t.assetId===e),i=wp(),a=[],o=t.definition,s=(t,n)=>(e.sample(t,n,i),i.trackDistanceM-i.trailHalfWidthM);for(let{structure:t,kind:r,radiusM:i}of ol(o.structures,n,s)){let n=t.rotationDeg*Math.PI/180;a.push({assetId:r.assetId,x:t.x,y:ih(e,r,t.x,t.z,e.heightAt(t.x,t.z),t.scale,n,t.mirror)-(r.sinkM??0),z:t.z,rotationY:n,scale:t.scale,radiusM:i,...t.mirror?{mirror:!0}:{},...r.yardM===void 0?{}:{yardM:r.yardM}})}for(let t of zm(e,e=>!!r(e)))a.push(t);let c=a.filter(e=>e.assetId.startsWith(`market-`));for(let t of tp(e.seed,c,e=>!!r(e)))a.push(t);for(let{landmark:t,house:r,yaw:i}of sl(e.landmarks,n)){let n=Jc[r];if(n.assetId===null)continue;let o=Yc({x:t.x,y:0,z:t.z,yaw:i},n.spec,(t,n)=>e.heightAt(t,n));a.push({assetId:n.assetId,x:t.x,y:o.y-n.floorM,z:t.z,rotationY:i,scale:1,radiusM:0})}for(let t of e.landmarks){if(t.kind!==`world-gate`)continue;let e=Pc[t.variant];e&&r(e)&&a.push({assetId:e,x:t.x,y:t.y,z:t.z,rotationY:t.yaw+t.turnRad+Math.PI,scale:1,radiusM:0})}if(e.waterways){if(r(`bridge-a`))for(let t of e.waterways.bridges)a.push({assetId:`bridge-a`,x:t.x,y:t.y,z:t.z,rotationY:t.rotationY,pitch:t.pitch,scale:1,radiusM:0});if(r(`icefall-a`))for(let t of e.waterways.falls)a.push({assetId:`icefall-a`,x:t.x,y:t.y+.1,z:t.z,rotationY:t.rotationY,scale:1,radiusM:0})}for(let t of Um(e,e=>!!r(e)))a.push(t);for(let t of Kp(e).pieces)r(t.assetId)&&a.push(t);for(let t of Ff(e.seed,Kp(e).pieces,e=>!!r(e)))a.push(t);for(let t of df(e))r(t.assetId)&&a.push(t);for(let t of Zf(e.seed,ff(e),e=>!!r(e)))a.push(t);let l=qd(),u=[],d=(e,t,n)=>{for(let r=0;r<u.length;r+=2){let i=e-u[r],a=t-u[r+1];if(i*i+a*a<n*n)return!1}return!0},f=(e,t)=>o.snowmobileTracks.some(n=>Ym(n.points,e,t)<n.widthM/2+4);for(let t of o.fishing){let n=W(e.seed,`fishing:${t.id}`),i=[];for(let e=0;e<t.tents;e++)i.push(e%2==0?`icetent-red`:`icetent-blue`);for(let e=0;e<t.fishers;e++)i.push(e%2==0?`icefisher-a`:`icefisher-b`);for(let o of i)if(r(o))for(let r=0;r<30;r++){let r=t.radiusM*Math.sqrt(n.next()),i=n.range(0,Math.PI*2),s=n.range(0,Math.PI*2),c=t.x+Math.cos(i)*r,p=t.z+Math.sin(i)*r;if(d(c,p,7)&&!(e.sampleRegions(c,p,l).iceEdgeM>-t.edgeM)&&!(e.approxTrackDistance(c,p)<25)&&!f(c,p)){u.push(c,p),a.push({assetId:o,x:c,y:e.heightAt(c,p),z:p,rotationY:s,scale:1,radiusM:0});break}}}for(let t of o.herds){let n=W(e.seed,`herd:${t.id}`),i=n.range(0,Math.PI*2);for(let o=0;o<t.count;o++)for(let o=0;o<30;o++){let o=t.radiusM*Math.sqrt(n.next()),s=n.range(0,Math.PI*2),c=n.next()<.65,f=i+n.range(-.9,.9),p=n.range(.9,1.08),m=t.x+Math.cos(s)*o,h=t.z+Math.sin(s)*o;if(!d(m,h,3)||e.sampleRegions(m,h,l).iceEdgeM<5||e.approxTrackDistance(m,h)<25)continue;let g=(e.heightAt(m+2,h)-e.heightAt(m-2,h))/4,_=(e.heightAt(m,h+2)-e.heightAt(m,h-2))/4;if(Math.hypot(g,_)>.45)continue;u.push(m,h);let v=c?`reindeer-graze`:`reindeer-alert`;if(!r(v))break;a.push({assetId:v,x:m,y:e.heightAt(m,h)-.03,z:h,rotationY:f,scale:p,radiusM:0});break}}if(r(`ridge-a`))for(let t of o.pressureRidges){let n=W(e.seed,`ridge:${t.id}`);for(let r=0;r+1<t.points.length;r++){let[i,o]=t.points[r],[s,c]=t.points[r+1],u=Math.hypot(s-i,c-o),f=(s-i)/u,p=(c-o)/u;for(let t=0;t<u;t+=4.4){let r=n.range(-.6,.6),s=Math.atan2(-p,f)+n.range(-.18,.18),c=n.range(.8,1.25),u=i+f*t-p*r,m=o+p*t+f*r;e.sampleRegions(u,m,l).iceEdgeM>-5||e.approxTrackDistance(u,m)<14||d(u,m,8)&&a.push({assetId:`ridge-a`,x:u,y:e.heightAt(u,m),z:m,rotationY:s,scale:c,radiusM:0})}}}if(r(`ledkryss-a`))for(let t of o.winterTrails){let n=W(e.seed,`winter-trail:${t.id}`),r=t.points??rh(e,t.follow,t.spacingM);for(let o=0;o+1<r.length;o++){let[s,c]=r[o],[u,d]=r[o+1],f=Math.hypot(u-s,d-c),p=(u-s)/f,m=(d-c)/f;for(let r=0;r<f;r+=t.spacingM){let t=n.range(-1.5,1.5),o=s+p*r-m*t,u=c+m*r+p*t;e.approxTrackDistance(o,u)<9&&(e.sample(o,u,i),i.trackDistanceM<i.trailHalfWidthM+6)||e.sampleRegions(o,u,l).iceEdgeM<3||a.push({assetId:Jm[ip(o,u)],x:o,y:e.heightAt(o,u)-.05,z:u,rotationY:Math.atan2(-m,p)+n.range(-.1,.1),scale:1,radiusM:0})}}}return a}function rh(e,t,n){let r=e.trails.find(e=>e.id===t.trail);if(!r)return[];let i=U(),a=[],o=t.toM>=t.fromM?1:-1;for(let e=t.fromM;o*(t.toM-e)>=0;e+=o*n){r.sampleAt(r.wrap(e),i);let n=i.position,o=i.tangent;a.push([n.x+o.z*t.offsetM,n.z-o.x*t.offsetM])}return a}function ih(e,t,n,r,i,a=1,o=0,s=!1){if(t.ground===`pivot`)return i;if(t.ground===`ice`){let t=e.regions?.lake;return(t?t.surfaceHeightM:i)+.65}let c=il(t,n,r,o,a,t.radiusM*a*.8,s),l={x:0,z:0},u=i,d=i;for(let t=0;t<8;t++){al(c,t,l);let n=e.heightAt(l.x,l.z);u=Math.min(u,n),d=Math.max(d,n)}return t.ground===`min`?u-.05:d}let ah=1.4,oh=[[-.3,-.06],[0,0],[.62,.5],[1.55,.5],[2.2,1],[3.45,1],[4.4,.62],[5.4,.12],[6.1,-.06]],sh=oh[oh.length-1][0],ch=.8,lh=/* @__PURE__ */ new Set([`start-arch`,`finish-portal`,`section-gate`]);function uh(e){if(e<=oh[0][0])return oh[0][1];for(let t=1;t<oh.length;t++){let[n,r]=oh[t];if(e>n)continue;let[i,a]=oh[t-1],o=(e-i)/(n-i);return a+(r-a)*o*o*(3-2*o)}return oh[oh.length-1][1]}function dh(e,t=[],n=[]){let r=/* @__PURE__ */ new Map;for(let t of e){if(t.kind!==`fence`)continue;let e=`${t.trailId}:${Math.sign(t.lateralM)}`,n=r.get(e)??[];n.push(t),r.set(e,n)}let i=e.filter(e=>e.footprintM>0),a=e.filter(e=>lh.has(e.kind)&&e.spanM>0).flatMap(e=>[-1,1].map(t=>({x:e.x+t*Math.cos(e.yaw)*(e.spanM/2),z:e.z-t*Math.sin(e.yaw)*(e.spanM/2)}))),o=n.filter(e=>e.radiusM>0),s=mc(),c=(e,n)=>i.some(t=>Math.hypot(t.x-e,t.z-n)<t.footprintM+ch)||a.some(t=>Math.hypot(t.x-e,t.z-n)<1.4)||o.some(t=>Math.hypot(t.x-e,t.z-n)<t.radiusM+ch)||t.some(t=>t.mayBeWithin(e,n,t.widthM)&&t.nearest(e,n,s,t.widthM).distanceM<t.widthM/2+ch),l=[];for(let e of r.values()){e.sort((e,t)=>e.sM-t.sM);let t=[],n=-1/0,r=!1,i=e=>{if(t.length>=2){let n=fh(t,r,e);n.some(e=>e.factor>0)&&l.push({rings:n})}t=[],r=e};for(let r of e){r.sM-n>4&&i(!1),n=r.sM;let e=Math.sign(r.lateralM)||1,a=e*Math.cos(r.yaw),o=-e*Math.sin(r.yaw),s=r.x+a*ah,l=r.z+o*ah;[.4,1.2,2.2,3.4,4.6,5.6].every(e=>!c(s+a*e,l+o*e))?t.push({x:s,z:l,ox:a,oz:o,factor:1}):i(!0)}i(!1)}return l}function fh(e,t,n){let r=(e,t)=>{let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r)||1;return{x:e.x+n/i*3,z:e.z+r/i*3,ox:e.ox,oz:e.oz,factor:0}},i=e.map(e=>({...e}));return t?i[0].factor=0:i.unshift(r(e[0],e[1])),n?i[i.length-1].factor=0:i.push(r(e[e.length-1],e[e.length-2])),i}function ph(e,t,n){let r=0;for(let i of e){let e=i.rings;for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1],s=o.x-a.x,c=o.z-a.z,l=s*s+c*c;if(l===0)continue;let u=((t-a.x)*s+(n-a.z)*c)/l;if(u<-.1||u>1.1)continue;let d=Math.min(Math.max(u,0),1),f=a.x+s*d,p=a.z+c*d,m=a.ox+(o.ox-a.ox)*d,h=a.oz+(o.oz-a.oz)*d,g=Math.hypot(m,h)||1,_=m/g,v=h/g,y=(t-f)*_+(n-p)*v;if(y<0||y>sh)continue;let b=Math.max(uh(y),0)*(a.factor+(o.factor-a.factor)*d);b>r&&(r=b)}}return r}let mh={low:{enabled:!1,density:0,climbs:0,cowbells:!1,walkers:0,maxDistanceM:0,lod0M:0},medium:{enabled:!0,density:.5,climbs:2,cowbells:!1,walkers:1,maxDistanceM:260,lod0M:45},high:{enabled:!0,density:1,climbs:3,cowbells:!0,walkers:2,maxDistanceM:450,lod0M:80},ultra:{enabled:!0,density:1.45,climbs:4,cowbells:!0,walkers:3,maxDistanceM:800,lod0M:150}};function hh(e){return mh[e]??mh.high}let gh={morning:.6,midday:1,afternoon:.9,evening:.4,night:.15},_h=[`#b8282d`,`#1f3d7a`,`#2f6b45`,`#e0a92a`,`#6b2f7a`,`#d8642a`,`#2a8a8c`,`#e6e2d8`,`#30343c`,`#8a1f3a`,`#4f86c6`,`#5b6a3a`,`#c84a7e`,`#7a4a2a`,`#d6d63a`,`#3a4f6e`],vh=[`#1b1d22`,`#22283a`,`#2e2f33`,`#3a3328`,`#1d2a24`,`#45474d`],yh=[`#c7322b`,`#f1ede4`,`#e8b730`,`#24477f`,`#2f7a4a`,`#e07aa8`,`#ff7a1a`,`#1b1d22`,`#7a2f8a`,`#5fb0e0`,`#9a3a2a`,`#e6e6e6`],bh=[`#e2b393`,`#c48d6a`,`#7b4f37`],xh=[`#2a221c`,`#b07a3a`,`#e8e0d0`,`#5a4636`],Sh=[`#f2d21a`,`#ff7a1a`],Ch=[`Granbodarna`,`Myrkontrollen`,`Fjällstugan`,`Ripbacken`],wh=1.9,Th=1.5,Eh=[.85,.7,.5],Dh=[2.6,4.2],Oh=[.55,.8],kh=70*Math.PI/180,Ah=.3,jh=25*Math.PI/180,Mh=.5,Nh=[1.2,3.2],Ph={x:2.9,z:0},Fh={x:3.1,z:-1.6},Ih=[2,2.9],Lh=[2,5],Rh=[.55,.85],zh=2.6,Bh=[1.05,1.35],Vh=1500,Hh=.8;function Uh(e,t,n){for(let r=0;r<e.count;r++)if(Math.hypot(e.bases[r*3]-t,e.bases[r*3+2]-n)<.9)return!0;return!1}function Wh(e){return e.sections.filter(t=>t.kind===`sprint`&&t.toM>=e.lengthM-30).map(e=>({fromM:Math.max(e.fromM,e.toM-140),toM:e.toM}))}function Gh(e,t,n,r=!0){let i=t===`stadium`||t===`stand`?r?[[`clap`,.3],[`wave`,.18],[`flag`,.16],[`cowbell`,n?.16:0],[`idle`,.2]]:[[`clap`,.3],[`wave`,.12],[`flag`,.08],[`cowbell`,n?.1:0],[`idle`,.4]]:[[`clap`,.3],[`wave`,.2],[`flag`,.08],[`cowbell`,n?.24:0],[`idle`,.18]],a=i.reduce((e,[,t])=>e+t,0),o=e.next()*a;for(let[e,t]of i)if(o-=t,o<=0)return e;return`idle`}function Kh(e,t,n,r,i,a,o=e.next()<.12){return{x:t,y:r,z:n,yaw:i,action:a,phase:e.next(),heightScale:o?e.range(.56,.7):Math.min(Math.max(e.gaussian(1,.045),.9),1.1),jacket:e.int(0,_h.length-1),pants:e.int(0,vh.length-1),hat:e.int(0,yh.length-1),skin:e.int(0,bh.length-1),temper:e.next()}}function qh(e,t,n,r=4){let i={x:0,z:0},a=1/0,o=0;for(let s=0;s<=e.lengthM;s+=r){e.positionXZ(s,i);let r=Math.hypot(i.x-t,i.z-n);r<a&&(a=r,o=s)}for(let s=o-r;s<=o+r;s+=.5){e.positionXZ(s,i);let r=Math.hypot(i.x-t,i.z-n);r<a&&(a=r,o=e.wrap(s))}return{sM:o,dM:a}}function Jh(e,t,n,r=[]){return e.some(e=>{let r=e.footprintM>0?e.footprintM+Hh:e.kind===`fence`?0:.9;return r>0&&Math.hypot(e.x-t,e.z-n)<r})||r.some(e=>e.radiusM>0&&Math.hypot(e.x-t,e.z-n)<e.radiusM+Hh)}function Yh(e,t,n){let r={x:0,z:0},i=U(),a=/* @__PURE__ */ new Map;for(let o of t){if(o.kind!==`fence`)continue;let t=1/0,s=0;for(let i=n-150;i<=n+150;i+=1){e.positionXZ(e.wrap(i),r);let n=Math.hypot(r.x-o.x,r.z-o.z);n<t&&(t=n,s=i)}if(t>e.widthM/2+3)continue;e.sampleAt(e.wrap(s),i);let c=Math.sign((o.x-i.position.x)*i.right.x+(o.z-i.position.z)*i.right.z)||1,l=a.get(c)??[1/0,-1/0];a.set(c,[Math.min(l[0],s),Math.max(l[1],s)])}return a}function Xh(e,t,n){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n}function Zh(e,t,n,r,i,a,o){let s=Math.sign(r.lateralM)||1,c=()=>s*(r.first?e.range(0,Ah):e.range(-.3,Ah)),l=(e,t)=>n(e,t)&&o.every(n=>Math.hypot(n.x-e,n.z-t)>=Mh),u=-1/0;for(let n=r.fromM;n<=r.toM;n+=r.spacingM){if(e.next()>r.fill)continue;let d=n+e.range(-.4,.4);if(d<u+.62)continue;if(e.next()<.1){let n=e.next()<.6?2:3,f=[];for(let i=0;i<n;i++){let a=n===3&&i===1?.45:e.range(0,.15);f.push(t(d+i*.62,r.lateralM+s*a+c()*.5))}if(!f.every(e=>l(e.x,e.z)))continue;let p=f.reduce((e,t)=>e+t.x,0)/n,m=f.reduce((e,t)=>e+t.z,0)/n;f.forEach((t,s)=>{let c=Xh(t.yaw,Math.atan2(p-t.x,m-t.z),.6),l=s===0&&e.next()<.35?Gh(e,i,a,r.first):`idle`;o.push(Kh(e,t.x,t.z,t.y,c+e.range(-.15,.15),l,s===n-1&&e.next()<.33))}),u=d+(n-1)*.62;continue}let f=t(d,r.lateralM+c());if(!l(f.x,f.z))continue;let p=f.yaw+e.range(-jh,jh),m=Gh(e,i,a,r.first),h=e.next()<(r.first?.4:.06);o.push(Kh(e,f.x,f.z,f.y,p,m,h)),u=d}}function Qh(e,t,n,r,i,a,o,s,c){let l=Math.round((e.next()<.5?1:2)*s),u=o-a;for(let o=0;o<l;o++){let s=a+u*((o+e.range(.2,.8))/l),d=r*(i+e.range(...Dh)),f=e.int(3,5),p=2*kh/(f-1),m=Math.max(e.range(...Oh),.6/(2*Math.sin((p-.1)/2))),h=t(s,d),g=[];for(let n=0;n<f;n++){let i=-kh+p*n+e.range(-.05,.05);g.push(t(s+Math.sin(i)*m,d+r*Math.cos(i)*m))}let _=(e,t)=>n(e,t)&&c.every(n=>Math.hypot(n.x-e,n.z-t)>=Mh);g.every(e=>_(e.x,e.z))&&g.forEach((t,n)=>{let r=Math.atan2(h.x-t.x,h.z-t.z)+e.range(-.08,.08),i=n===0&&e.next()<.5?`wave`:`idle`;c.push(Kh(e,t.x,t.z,t.y,r,i,n===f-1&&e.next()<.3))})}}function $h(e){let t=e.spectators,n=Math.max(t.length,1),r=t.reduce((e,t)=>e+t.x,0)/n,i=t.reduce((e,t)=>e+t.y,0)/n,a=t.reduce((e,t)=>e+t.z,0)/n,o=t.reduce((e,t)=>Math.max(e,Math.hypot(t.x-r,t.y-i,t.z-a)),0)+2;return{...e,x:r,y:i,z:a,radiusM:o}}function eg(e){let t=hh(e.quality),n={clusters:[],fires:[],walkers:[],stations:[]};if(!t.enabled)return n;let{route:r,heightAt:i}=e,a=mc(),o=(t,n)=>(e.trails??[]).some(e=>e.mayBeWithin(t,n,e.widthM)&&e.nearest(t,n,a,e.widthM).distanceM<e.widthM/2+.6),s=(t,n)=>Jh(e.landmarks,t,n,e.setPieces)||o(t,n),c=t.density*gh[e.timeOfDay],l=(t,n)=>!s(t,n)&&!e.excluded?.(t,n)&&!(e.lamps&&Uh(e.lamps,t,n)),u=r.widthM/2,d=U(),f=(e,t)=>{r.sampleAt(e,d);let n=d.position.x+d.right.x*t,a=d.position.z+d.right.z*t,o=Math.sign(t)||1,s=Math.atan2(-o*d.right.x,-o*d.right.z);return{x:n,z:a,y:i(n,a),yaw:s}},p=W(e.seed,`crowd`),m=dh(e.landmarks,e.trails,e.setPieces),h=null,g=1;for(let i of e.landmarks.filter(e=>e.kind===`lodge`)){let a=qh(r,i.x,i.z);if(a.dM>150)continue;h=a.sM,r.sampleAt(a.sM,d),g=Math.sign((i.x-d.position.x)*d.right.x+(i.z-d.position.z)*d.right.z)||1;let o=[],s=Yh(r,e.landmarks,a.sM),_=(e,t)=>{let n=f(e,t);return n.y+=ph(m,n.x,n.z),n};for(let n of[-1,1]){let r=s.size?s.get(n):void 0;if(s.size&&!r)continue;let i=Math.max(a.sM-75,r?r[0]+.5:-1/0),d=Math.min(a.sM+20,r?r[1]:1/0);for(let e=0;e<Eh.length;e++)Zh(p,_,l,{fromM:i+e%2*.5,toM:d,spacingM:1.05,lateralM:n*(u+wh+e*Th),fill:Eh[e]*c,first:e===0},`stadium`,t.cowbells,o);Qh(W(e.seed,`crowd-stadium-groups-${n}`),_,l,n,u+wh+(Eh.length-1)*Th,i,d,c,o)}o.length&&n.clusters.push($h({id:`stadium-${n.clusters.length}`,kind:`stadium`,sM:a.sM,spectators:o}));break}let _=(e,t)=>{let n=Math.abs(e-t);return r.loop?Math.min(n,r.lengthM-n):n},v=W(e.seed,`crowd-stands`);for(let i of e.stands??Wh(r)){if(h!==null&&(_(h,i.fromM)<150||_(h,i.toM)<150))continue;let e=i.side?[i.side]:[-1,1],a=i.rows??2,o=i.firstRowM??wh,s=(i.fill??1)*c;for(let c=i.fromM;c<i.toM-1;c+=40){let d=Math.min(c+40,i.toM),p=[];for(let n of e)for(let e=0;e<a;e++)Zh(v,f,l,{fromM:c+e%2*.7,toM:d,spacingM:1.5,lateralM:n*(u+o+e*Th),fill:(e===0?.85:.5)*s,first:e===0},`stand`,t.cowbells,p);p.length&&n.clusters.push($h({id:`stand-${n.clusters.length}`,kind:`stand`,sM:r.wrap((c+d)/2),spectators:p}))}}if(r.lengthM>=9e3){let i=W(e.seed,`crowd-stations`),a=Math.max(1,Math.round(r.lengthM/6e3)-1);for(let e=1;e<=a;e++){let o=r.lengthM*e/(a+1),s=o,l=1/0;for(let e=o-Vh;e<=o+Vh;e+=20){let t=0;for(let n=-15;n<=15;n+=5)t=Math.max(t,Math.abs(r.gradientAt(r.wrap(e+n))));t<l-.002&&(l=t,s=e)}let d=r.wrap(s),p=[],m=[];for(let e of[-1,1]){let t=e*2.2/2,n=f(d+t,1*(u+1.4));p.push({x:n.x,y:n.y,z:n.z,yaw:n.yaw});for(let e of[-.5,.45]){let n=f(d+t+e,1*(u+2.35)),r=Kh(i,n.x,n.z,n.y,n.yaw,`serve`,!1);r.jacket=-1-m.length%Sh.length,m.push(r)}}let h=Math.round(8*c);for(let e=0;e<h;e++){let e=f(d+i.range(4,14)*(i.next()<.5?-1:1),1*(u+i.range(1.4,3))),n=e.yaw+i.range(-.4,.4);m.push(Kh(i,e.x,e.z,e.y,n,Gh(i,`climb`,t.cowbells)))}n.stations.push({name:Ch[(e-1)%Ch.length],sM:d,tables:p}),n.clusters.push($h({id:`station-${n.clusters.length}`,kind:`station`,sM:d,spectators:m}))}}let y=W(e.seed,`crowd-climbs`),b=[];for(let e=30;e<=r.lengthM-(r.loop?0:30);e+=10){let t=0;for(let n=-3;n<=3;n++)t+=r.gradientAt(r.wrap(e+n*60/6));b.push({sM:e,g:t/7})}b.sort((e,t)=>t.g-e.g);let x=[],S=(e,t)=>{let n=Math.abs(e-t);return r.loop?Math.min(n,r.lengthM-n):n};for(let e of b){if(x.length>=t.climbs||e.g<.05)break;x.some(t=>S(t,e.sM)<500)||h!==null&&S(h,e.sM)<250||x.push(e.sM)}x.sort((e,t)=>e-t);for(let i of x){let a=i+15,o=y.next()<.5?-1:1,l=[],d=Math.round(24*c),p=0;for(;l.length<d&&p++<d*4;){let n=y.next()<.68?o:-o,r=a+y.range(-24,24),i=y.range(Nh[0],Nh[1]),c=Math.min(1+Math.floor(y.next()*3.2),d-l.length);for(let a=0;a<c;a++){let o=f(r+a*y.range(.7,1.1),n*(u+i+y.range(-.3,.4)));s(o.x,o.z)||e.excluded?.(o.x,o.z)||l.some(e=>Math.hypot(e.x-o.x,e.z-o.z)<.7)||l.push(Kh(y,o.x,o.z,o.y,o.yaw+y.range(-.35,.35),Gh(y,`climb`,t.cowbells)))}}l.length&&n.clusters.push($h({id:`climb-${n.clusters.length}`,kind:`climb`,sM:r.wrap(a),spectators:l}))}let C=W(e.seed,`crowd-fires`);for(let t of e.setPieces){if(!t.assetId.startsWith(`shelter`))continue;let e=qh(r,t.x,t.z,8);if(e.dM>260)continue;let a=Math.cos(t.rotationY),o=Math.sin(t.rotationY),s=(e,n)=>({x:t.x+(e*a+n*o)*t.scale,z:t.z+(-e*o+n*a)*t.scale}),l=s(Ph.x,Ph.z);n.fires.push({...l,y:i(l.x,l.z)});let u=s(Ph.x+.95,Ph.z+.55),d=s(Fh.x,Fh.z),f=e=>Math.atan2(l.x-e.x,l.z-e.z),p=[Kh(C,u.x,u.z,i(u.x,u.z),f(u),`grill`,!1),Kh(C,d.x,d.z,i(d.x,d.z),f(d),`sit`,!1)];if(c>.7){let e=s(Ph.x+.4,Ph.z+1.3);p.push(Kh(C,e.x,e.z,i(e.x,e.z),f(e),`grill`,!0))}n.clusters.push($h({id:`shelter-${n.clusters.length}`,kind:`shelter`,sM:e.sM,spectators:p}))}let w=W(e.seed,`crowd-market`),T=u+1.2;for(let a of e.setPieces){if(!a.assetId.startsWith(`market-`))continue;let s=qh(r,a.x,a.z,8);if(s.dM>160)continue;let c=Math.cos(a.rotationY),l=Math.sin(a.rotationY),u=(e,t)=>({x:a.x+(e*c+t*l)*a.scale,z:a.z+(-e*l+t*c)*a.scale}),d=e.setPieces.filter(e=>e!==a),f=u(0,-.3),p=[Kh(w,f.x,f.z,i(f.x,f.z),a.rotationY,`serve`,!1)],m=Math.round(1+w.next()*2*Math.min(t.density,1));for(let t=0;t<m;t++){let t=u(w.range(-1.3,1.3),w.range(Ih[0],Ih[1]));if(qh(r,t.x,t.z,4).dM<T||Jh(e.landmarks,t.x,t.z,d)||o(t.x,t.z))continue;let n=a.rotationY+Math.PI+w.range(-.4,.4);p.push(Kh(w,t.x,t.z,i(t.x,t.z),n,`idle`,w.next()<.3))}n.clusters.push($h({id:`market-${n.clusters.length}`,kind:`market`,sM:s.sM,spectators:p}))}let E=W(e.seed,`crowd-town`);for(let t of e.towns??[]){let e=[],a=[];for(let e of t.streets){let t=e.points;if(!t)continue;let n=[],r=e.setbackM-1.4,i=9/Math.max(c,.05);for(let e=1;e<t.length;e++){let[a,o]=t[e-1],[s,c]=t[e],l=Math.hypot(s-a,c-o),u=(s-a)/l,d=(c-o)/l;for(let e=E.range(0,i);e<l;e+=i*E.range(.7,1.3)){let t=(E.next()<.5?-1:1)*r*E.range(.75,1);n.push({x:a+u*e-d*t,z:o+d*e+u*t})}}a.push({id:e.id,list:n})}let o=[],l=Math.round(5*Math.min(c,1.5));for(let e=0;e<l*6&&o.length<l;e++){let e=E.range(0,2*Math.PI),n=28*Math.sqrt(E.next());o.push({x:t.x+Math.cos(e)*n,z:t.z+Math.sin(e)*n})}a.push({id:`torget`,list:o});for(let{id:o,list:c}of a){let a=[];for(let t of c){if(s(t.x,t.z)||e.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<4))continue;let n=E.int(Lh[0],Lh[1]),r=E.range(Rh[0],Rh[1]),o=E.range(0,2*Math.PI),c=[];for(let e=0;e<n;e++){let a=o+e/n*2*Math.PI+E.range(-.25,.25),l=t.x+Math.sin(a)*r,u=t.z+Math.cos(a)*r;if(s(l,u))continue;let d=E.next()<.2?`wave`:`idle`,f=e===n-1&&E.next()<.33;c.push(Kh(E,l,u,i(l,u),a+Math.PI,d,f))}c.length<2||(e.push(t),a.push(...c))}if(!a.length)continue;let l=a.reduce((e,t)=>e+t.x,0)/a.length,u=a.reduce((e,t)=>e+t.z,0)/a.length;n.clusters.push($h({id:`town-${t.id}-${o}`,kind:`town`,sM:qh(r,l,u,8).sM,spectators:a}))}}let D=W(e.seed,`crowd-walkers`),O=h??0,k=O+40,A=1/0;for(let e=O+40;e<=O+1400&&!(!r.loop&&e+420>r.lengthM);e+=40){let t=0;for(let n=e;n<=e+420;n+=20)t=Math.max(t,Math.abs(r.gradientAt(r.wrap(n))));t<A-.004&&(A=t,k=e)}let j=-g;for(let e=0;e<t.walkers;e++){let t=e%2==0?`dog`:`pulka`,r=Kh(D,0,0,0,0,`walk`,!1),i=t===`pulka`?Kh(D,0,0,0,0,`sit`,!0):null;n.walkers.push({id:`walker-${e+1}`,kind:t,fromM:k,toM:k+420,lateralM:j*(u+zh+e%2*.9),speedMps:D.range(Bh[0],Bh[1]),offsetM:D.range(0,840),person:r,child:i,dogColor:D.int(0,xh.length-1)})}return n}function tg(e,t,n){let{min:r,max:i,spacingM:a,loopLengthM:o=0}=n,s=Math.min(e.int(r,i),t.length),c=t.slice();for(let t=c.length-1;t>0;t--){let n=e.int(0,t);[c[t],c[n]]=[c[n],c[t]]}let l=(e,t)=>{let n=Math.abs(e-t);return o>0?Math.min(n,o-n):n},u=[];for(let e of c){if(u.length>=s)break;u.some(t=>l(t.sM,e.sM)<a)||u.push(e)}return u.sort((e,t)=>e.sM-t.sM)}let ng=[4,7],rg=[[1.555,2.449,.019],[1.356,3.037,-1.244],[.775,2.778,-.711],[-.828,3.806,-.876],[-1.263,4.524,.132],[-.437,4.655,.708],[.087,5.284,.66]],ig=[2,4];function ag(e){let t={birds:[],crows:[],foxes:[],herds:[]};if(e.quality===`low`)return t;let{route:n}=e,r=n.lengthM,i=U(),a=(e,t)=>{let i=Math.abs(e-t);return n.loop?Math.min(i,r-i):i},o=W(e.seed,`wildlife`),s=[];for(let e=80;e<=r-80;e+=10){let t=0;for(let r=-40;r<40;r+=5)n.sampleAt(n.wrap(e+r),i),t+=i.curvature*5;s.push({sM:e,turn:t})}s.sort((e,t)=>Math.abs(t.turn)-Math.abs(e.turn));let c=[];for(let e of s){if(c.length>=6||Math.abs(e.turn)<1.2)break;c.some(t=>a(t.sM,e.sM)<400)||c.push(e)}let l=tg(o,c,{min:Math.min(1,c.length),max:3,spacingM:400,...n.loop?{loopLengthM:r}:{}}).map(e=>({...e,sM:Math.min(Math.max(e.sM+o.range(-40,40),0),r)}));for(let r of l.sort((e,t)=>e.sM-t.sM)){n.sampleAt(n.wrap(r.sM),i);let a=t=>e.heightAt(i.position.x+i.right.x*t*8,i.position.z+i.right.z*t*8),s=a(-1)<a(1)?-1:1,c=o.int(3,5);t.birds.push({id:`ripor-${t.birds.length+1}`,sM:r.sM,side:s,birds:Array.from({length:c},()=>({alongM:o.range(-3,4),lateralM:s*(n.widthM/2+o.range(2.5,6)),heading:o.range(-.5,.5),phase:o.next()}))})}for(let a of e.setPieces.filter(e=>e.assetId===`crowtree-a`)){let o=1/0,s=0,c={x:0,z:0};for(let e=0;e<=r;e+=5){n.positionXZ(e,c);let t=Math.hypot(c.x-a.x,c.z-a.z);t<o&&(o=t,s=e)}n.sampleAt(n.wrap(s),i);let l=Math.hypot(a.x-i.position.x,a.z-i.position.z)||1,u=W(e.seed,`wildlife-crows:${Math.round(a.x)}:${Math.round(a.z)}`);if(u.next()>=.85)continue;let d=rg.map(e=>({q:e,k:u.next()})).sort((e,t)=>e.k-t.k).slice(0,u.int(ng[0],ng[1])).map(e=>e.q),f=Math.cos(a.rotationY),p=Math.sin(a.rotationY);t.crows.push({id:`kråkor-${t.crows.length+1}`,sM:s,awayX:(a.x-i.position.x)/l,awayZ:(a.z-i.position.z)/l,tangentX:i.tangent.x,tangentZ:i.tangent.z,reach:o<120,crows:d.map(([e,t,n])=>({x:a.x+(e*f+n*p)*a.scale,y:a.y+t*a.scale,z:a.z+(-e*p+n*f)*a.scale,yaw:u.range(-Math.PI,Math.PI),phase:u.next(),heading:u.range(-.5,.5)}))})}let u=t=>{n.sampleAt(n.wrap(t),i);let r=i.position.y,a=0;for(let t of[-30,-20,-10,10,20,30]){let n=i.position.x+i.right.x*t,o=i.position.z+i.right.z*t;a=Math.max(a,Math.abs(e.heightAt(n,o)-r))}return a},d=[];for(let e=r*.15;e<=r*.85;e+=50){if(Math.abs(e/r-.5)<.08||l.some(t=>a(t.sM,e)<300)||u(e)>=3)continue;let t=0;for(let r=-100;r<=100;r+=20)t+=Math.abs(n.gradientAt(n.wrap(e+r)));d.push({sM:e,score:t*10+u(e)})}d.sort((e,t)=>e.score-t.score);let f=o.next()<.5?-1:1,p=d.length?d.slice(0,5)[o.int(0,Math.min(5,d.length)-1)]:void 0;p&&o.next()<.8&&t.foxes.push({id:`raven`,sM:p.sM,side:f});let m=e.setPieces.filter(e=>e.assetId.startsWith(`reindeer`)),h=[];for(let e of m){let t=h.find(t=>Math.hypot(t[0].x-e.x,t[0].z-e.z)<120);t?t.push(e):h.push([e])}let g={x:0,z:0},_=(e,t)=>{let i=1/0;for(let a=0;a<=r;a+=10)n.positionXZ(a,g),i=Math.min(i,Math.hypot(g.x-e,g.z-t));return i};for(let i of h){let a=i.reduce((e,t)=>e+t.x,0)/i.length,o=i.reduce((e,t)=>e+t.z,0)/i.length,s=1/0,c=0,l=0;for(let e=0;e<=r;e+=5){n.positionXZ(e,g);let t=Math.hypot(g.x-a,g.z-o);t<s&&(s=t,c=g.x,l=g.z)}if(s>450)continue;let u=(a-c)/(s||1),d=(o-l)/(s||1),f=W(e.seed,`wildlife-herd:${Math.round(a)}:${Math.round(o)}`),p=[],m=f.next()<.85?f.int(ig[0],ig[1]):0;for(let e=0;e<m*6&&p.length<m;e++){let e=f.range(.5,.8)*s,t=f.range(-25,25),n=a-u*e-d*t,r=o-d*e+u*t;_(n,r)<28||i.some(e=>Math.hypot(e.x-n,e.z-r)<6)||p.some(e=>Math.hypot(e.x-n,e.z-r)<4)||p.push({x:n,z:r,phase:f.next(),heading:f.range(-Math.PI,Math.PI)})}p.length&&t.herds.push({id:`renar-${t.herds.length+1}`,animals:p,fleeX:u,fleeZ:d})}return t}function og(e){let{route:t,setPieces:n}=e,r=W(e.seed,`event:dogpulka`),i=U(),a=t.widthM/2,o=sg(n),s=[];for(let n=600;n+300<t.lengthM-600;n+=50){let c=(r.next()<.5?-1:1)*(a+zh+.4),l=!0;for(let e=n;e<=n+300&&l;e+=10)Math.abs(t.gradientAt(e))>.035&&(l=!1);for(let r=n;r<=n+300&&l;r+=10){t.sampleAt(r,i);let n=i.position.x+i.right.x*c,a=i.position.z+i.right.z*c;(Math.abs(e.heightAt(n,a)-i.position.y)>.5||e.excluded?.(n,a)||o.near(n,a))&&(l=!1)}l&&s.push({sM:n+150,from:n,lateralM:c})}let c=[];for(let e of tg(r,s,{min:0,max:3,spacingM:1500})){let t=Kh(r,0,0,0,0,`walk`,!1),n=Kh(r,0,0,0,0,`sit`,!0);c.push({id:`pulka-hund-${c.length}`,type:`dogpulka`,sM:e.from+150,aheadM:500,behindM:270,walker:{id:`pulka-hund-${c.length}`,kind:`pulka`,fromM:e.from,toM:e.from+300,lateralM:e.lateralM,speedMps:r.range(Bh[0],Bh[1]),offsetM:r.range(0,600),person:t,child:n,dogColor:r.int(0,xh.length-1)}})}return c}function sg(e){let t=/* @__PURE__ */ new Map;for(let n of e){let e=Math.max(n.radiusM,1.5)+2.5;for(let r=Math.floor((n.x-e)/16);r<=Math.floor((n.x+e)/16);r++)for(let i=Math.floor((n.z-e)/16);i<=Math.floor((n.z+e)/16);i++){let e=`${r}:${i}`,a=t.get(e);a?a.push(n):t.set(e,[n])}}return{near:(e,n)=>(t.get(`${Math.floor(e/16)}:${Math.floor(n/16)}`)??[]).some(t=>Math.hypot(t.x-e,t.z-n)<Math.max(t.radiusM,1.5)+2.5)}}let cg=Ss([B(),B()]),lg=H({color:R().regex(/^#[0-9a-f]{6}$/i),mix:B().min(0).max(1)});H({id:R().regex(/^[a-z0-9-]+$/),name:R().min(1),polygon:V(cg).min(3),outside:ss().default(!1),blendM:B().positive(),sunColor:lg.optional(),fogColor:lg.optional(),shadowTint:lg.optional(),rays:B().positive().optional(),glitter:B().positive().optional(),exposure:B().positive().optional(),fogDensity:B().positive().optional(),vignette:B().optional(),shadowLift:B().optional(),mist:H({density:B().nonnegative(),topM:B().positive()}).optional(),forest:H({treeClearanceM:B().nonnegative().optional(),closed:ss().default(!1)}).optional()});function ug(e,t,n){let r=!1,i=1/0;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[o],[l,u]=e[a];u>n!=c>n&&t<(s-l)*(n-u)/(c-u)+l&&(r=!r);let d=l-s,f=u-c,p=d*d+f*f,m=p>0?Math.min(Math.max(((t-s)*d+(n-c)*f)/p,0),1):0;i=Math.min(i,Math.hypot(t-s-d*m,n-c-f*m))}return r?i:-i}function dg(e,t,n){let r=ug(e.polygon,t,n)*(e.outside?-1:1),i=Math.min(Math.max(r/e.blendM,0),1);return i*i*(3-2*i)}function fg(e,t,n,r,i){i.treeClearanceM=r,i.closed=0;for(let a of e){if(!a.forest)continue;let e=dg(a,t,n);e<=0||(a.forest.treeClearanceM!==void 0&&(i.treeClearanceM=r+(a.forest.treeClearanceM-r)*e),a.forest.closed&&(i.closed=Math.max(i.closed,e)))}return i}let pg=.5;function mg(){return{widthFactor:1,heightFactor:1,tiltX:0,tiltZ:0,snow:pg,tone:0,young:!1}}let hg=.3;function gg(e){return Math.max(1.5433,(1+hg*e)*1.1)}let _g=2.5*Math.PI/180,vg=4*Math.PI/180,yg=/* @__PURE__ */ new WeakMap;function bg(e){let t=yg.get(e);return t||(t=new el(e.seed,`tree-groups`),yg.set(e,t)),t}function xg(e,t,n){let r=1/70;return Math.max(-1,Math.min(1,bg(e).fbm(t*r,n*r,2,2,.4)*2.2))}function Sg(){return{x:0,z:0,heightM:0,density:0,interior:0,trailGapM:0,gx:0,gz:0,canBeYoung:!1,group:0}}function Cg(e){return e.widthFactor=1,e.heightFactor=1,e.tiltX=0,e.tiltZ=0,e.young=!1,wg(e)}function wg(e){return e.snow=pg,e.tone=0,e}function Tg(e,t,n,r){let i=n[0],a=n[1],o=n[2],s=n[3],c=n[4],l=n[5],u=bg(e),d=t.group,f=1-G(.3,.85,t.density),p=1-G(0,22,t.trailGapM),m=Math.max(f,p*.8),h=1.12-.45*m,g=!1;if(t.canBeYoung&&h<1.1){let e=u.noise(t.x/30+211.7,t.z/30-93.1);g=.5+.5*Math.max(-1,Math.min(1,e*2.2))+.2*(i-.5)>h}let _=t.interior*(1-p),v=(1+.1*d)*(1+.15*(2*a-1))*(1+.22*_),y=(1+hg*d)*(1+.1*(2*o-1));if(g){let e=.4+.29999999999999993*c;y*=e,v*=e*.85}r.widthFactor=v,r.heightFactor=y;let b=Math.min(Math.hypot(t.gx,t.gz)/.5,1),x=g?vg:_g*(.4+.3*m+.3*b),S=s*Math.PI*2,C=x*(.3+.7*l);r.tiltX=Math.cos(S)*C,r.tiltZ=Math.sin(S)*C;let w=u.fbm(t.x/60-57.3,t.z/60+31.9,2),T=-(t.gx*Q[0]+t.gz*Q[1]),E=G(.04,.3,T)-.6*G(.04,.3,-T),D=G(e.treeLineM-320,e.treeLineM-40,t.heightM),O=pg+.14*Math.max(-1,Math.min(1,w*2.2))+.14*E+.16*D+.04*(2*s-1);return r.snow=Math.min(Math.max(O,.4),g?.55:.74),r.tone=Math.min(Math.max(_*(.75+.5*a)-.1*D,0),1),r.young=g,r}function Eg(e,t,n,r){let i=e*668265261^t*374761393^n*2654435761^r*2246822519;return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),i^=i>>>15,(i>>>0)/4294967296}function Dg(e){return Math.min(Math.max(6.5,e/64),30)}function Og(e,t,n,r,i,a){if(r<256||r>4096||e.profile.vegetation.trees.length===0)return/* @__PURE__ */ new Float32Array;let o=Dg(r),s=Math.round(r/o),c=r/s,l=c<=11,u=l?1:Math.min(Math.max(c/16,1),1.8),d=e.flatHalfWidthM+e.profile.vegetation.treeClearanceM+6,f=wp(),p=[],m=e.profile.vegetation.treeVariation===!0,h=/* @__PURE__ */ new Float64Array(6),g=Cg(mg()),_=Sg(),v=Math.round(t/c),y=Math.round(n/c),b=e.seed;for(let o=0;o<s;o++)for(let x=0;x<s;x++){let s=v+x,S=y+o,C=(s+.15+.7*Eg(s,S,b,1))*c,w=(S+.15+.7*Eg(s,S,b,2))*c;if(C<t||C>=t+r||w<n||w>=n+r)continue;let T=Eg(s,S,b,3);if(T>.92||e.approxTrackDistance(C,w)<d)continue;e.sample(C,w,f);let E=f_(e,C,w,f.heightM);if(T>(l?E:E**.7)*.92)continue;let D=Eg(s,S,b,4),O=(l?0:2)+(D<.5?0:1),k=G(e.treeLineM-170,e.treeLineM-20,f.heightM);if(m){for(let e=0;e<6;e++)h[e]=Eg(s,S,b,7+e);h_(e,C,w,f,E,(e.heightAt(C+2,w)-f.heightM)/2,(e.heightAt(C,w+2)-f.heightM)/2,xg(e,C,w),_),Tg(e,_,h,g)}let A=Math.sqrt(g.widthFactor*g.heightFactor),j=(.8+.4*Eg(s,S,b,5))*u*(1-.4*k)*A,ee=Eg(s,S,b,6)<.5?-1:1;p.push(C-i,f.heightM-.3,w-a,j*ee,O,g.snow,g.tone)}return Float32Array.from(p)}let kg=qd(),Ag=_p();function jg(e,t,n,r,i,a,o){let s=r.trailHalfWidthM,c=r.trackDistanceM,l=r.heightM;a[o]=r.nearTrack?1-G(s+.2,s+1.6,c):0;let u=s+e.profile.vegetation.treeClearanceM;if(a[o+3]=f_(e,t,n,l)*G(u,u+12,c),a[o+6]=0,a[o+7]=0,a[o+8]=0,!e.regions){let t=G(e.meanHeightM+150,e.meanHeightM+450,l);a[o+1]=G(.32,.62,i+.25*t),a[o+2]=0,a[o+4]=0,a[o+5]=0;return}let d=e.sampleRegions(t,n,kg),f=d.weights[1],p=e.treeLineM,m=f*G(p-20,p+160,l),h=G(.55,.95,i+.25*m)+.3*m*G(.12,.4,i),g=r.nearTrack?G(s+1,s+6,c):1,_=e.waterways?(e.waterways.streamCap(t,n,0,Ag),Ag.streamIce):0;a[o+1]=Math.min(h,1)*g*(1-_);let v=r.nearTrack?s+2.7+1.3*Math.sin(r.sM*.11)*Math.sin(r.sM*.037+1.3):0,y=(1-G(-2,1.5,d.iceEdgeM))*(r.nearTrack?G(v-1.2,v+1.2,c):1);a[o+2]=Math.max(y,_),a[o+7]=e.waterways&&Ag.streamInCorridor?-(_+Ag.streamVak):_,a[o+6]=d.bog*g,a[o+4]=Math.max(d.weights[3],f*G(p-30,p+60,l))*g,a[o+5]=f*G(.38,.6,i)*(1-G(.85,1.1,i))*g,a[o+8]=e.ditchWeight(t,n)}let Mg=16384;function Ng(e){return`${e.level}:${e.ix}:${e.iz}:${e.resolution}`}function Pg(e){let{minX:t,minZ:n,maxX:r,maxZ:i}=e.bounds,a=Math.round((t+r)/2/128)*128,o=Math.round((n+i)/2/128)*128;return{originX:a-Mg/2,originZ:o-Mg/2}}function Fg(e){return Mg/2**e}function Ig(e,t,n){let r=n.resolution,i=Fg(n.level),a=i/r,o=t.originX+n.ix*i,s=t.originZ+n.iz*i,c=o+i/2,l=s+i/2,u=r+3,d=new Float32Array(u*u),f=wp(),p=(r+1)*(r+1),m=new Float64Array(p),h=new Float64Array(p),g=new Float64Array(p),_=new Uint8Array(p);for(let t=0;t<u;t++){let n=s+(t-1)*a;for(let i=0;i<u;i++){let s=o+(i-1)*a;e.sample(s,n,f);let c=f.heightM,l=f.trailHalfWidthM;if(f.nearTrack&&(c-=.12*(1-G(l+.1,l+.9,f.trackDistanceM))),d[t*u+i]=c,i>=1&&i<=r+1&&t>=1&&t<=r+1){let e=(t-1)*(r+1)+(i-1);m[e]=f.heightM,h[e]=f.trackDistanceM,g[e]=l,_[e]=+!!f.nearTrack}}}let v=p+4*(r+1),y=new Float32Array(v*9),b=new Float32Array(v*3),x=new Float32Array(v*3),S=1/0,C=-1/0,w=1/(2*a);for(let t=0;t<=r;t++)for(let n=0;n<=r;n++){let i=t*(r+1)+n,p=(t+1)*u+(n+1),v=d[p];b[i*3]=o+n*a-c,b[i*3+1]=v,b[i*3+2]=s+t*a-l,S=Math.min(S,v),C=Math.max(C,v);let T=(d[p+1]-d[p-1])*w,E=(d[p+u]-d[p-u])*w,D=Math.hypot(T,1,E);x[i*3]=-T/D,x[i*3+1]=1/D,x[i*3+2]=-E/D,f.heightM=m[i],f.trackDistanceM=h[i],f.trailHalfWidthM=g[i],f.nearTrack=_[i]===1,jg(e,o+n*a,s+t*a,f,Math.hypot(T,E),y,i*9)}let T=1.5+a*.6,E=(e,t)=>{switch(t){case 0:return e;case 1:return r*(r+1)+e;case 2:return e*(r+1);default:return e*(r+1)+r}};for(let e=0;e<4;e++)for(let t=0;t<=r;t++){let n=E(t,e),i=p+e*(r+1)+t;b[i*3]=b[n*3],b[i*3+1]=b[n*3+1]-T,b[i*3+2]=b[n*3+2],x[i*3]=x[n*3],x[i*3+1]=x[n*3+1],x[i*3+2]=x[n*3+2],y.copyWithin(i*9,n*9,(n+1)*9)}S-=T;let D=r*r*6+4*r*6,O=v<65536?new Uint16Array(D):new Uint32Array(D),k=0;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+1,a=n+(r+1),o=a+1;(t+e)%2==0?(O[k++]=n,O[k++]=a,O[k++]=i,O[k++]=i,O[k++]=a,O[k++]=o):(O[k++]=n,O[k++]=a,O[k++]=o,O[k++]=n,O[k++]=o,O[k++]=i)}for(let e=0;e<4;e++){let t=e===0||e===3;for(let n=0;n<r;n++){let i=E(n,e),a=E(n+1,e),o=p+e*(r+1)+n,s=o+1;t?(O[k++]=i,O[k++]=a,O[k++]=o,O[k++]=o,O[k++]=a,O[k++]=s):(O[k++]=i,O[k++]=o,O[k++]=a,O[k++]=a,O[k++]=o,O[k++]=s)}}return{key:Ng(n),level:n.level,originX:o,originZ:s,sizeM:i,centerX:c,centerZ:l,positions:b,normals:x,surface:y,indices:O,minY:S,maxY:C,impostors:Og(e,o,s,i,c,l)}}function Lg(e,t,n,r,i,a,o){let s=e.profile.vegetation,c=wp(),l=W(e.seed,`rocks:${r.ix}:${r.iz}`),u=s.rocks.map(e=>e.weight),d=u.reduce((e,t)=>e+t,0),f=d>0?w_(l,128,s.rockSpacingM):[],p=qd(),m=o+s.rocks.length+s.shrubs.length,h=s.structures.findIndex(e=>e.role===`drift`),g=m+h;for(let r=0;r<f.length;r+=2){let m=t+f[r],_=n+f[r+1],v=T_(l,u,d),y=l.range(s.rockScale[0],s.rockScale[1]),b=l.range(0,Math.PI*2),x=l.next(),S=l.range(.12,.3);e.sample(m,_,c);let C=s.rocks[v];if(c.trackDistanceM<c.trailHalfWidthM+s.rockClearanceM+C.radiusM*y||Fc(e.landmarks,m,_,C.radiusM*y))continue;let w=f_(e,m,_,c.heightM),T=s.rockProbability*(.35+.65*w),E=y,D=-1,O=0,k=0,A=0;if(e.regions){let t=e.sampleRegions(m,_,p);if(t.iceEdgeM<3||e.waterways&&(e.waterways.streamCap(m,_,0,Vg),Vg.streamDistanceM<Vg.streamHalfBedM+1))continue;[O,k]=E_(e,m,_),D=Math.hypot(O,k);let n=t.weights[1]*G(e.treeLineM-40,e.treeLineM+60,c.heightM),r=t.weights[1]*G(.35,.7,D),i=Math.max(n,r);A=n,T=T*(1-.6*t.weights[3])+(s.bareRockProbability??.75)*i,E*=1+.9*i}if(x>T||th(e,m,_,C.radiusM*E+.5)||c.trackDistanceM<c.trailHalfWidthM+s.rockClearanceM+C.radiusM*E||(D<0&&([O,k]=E_(e,m,_),D=Math.hypot(O,k)),D>1.4))continue;let j=c.heightM-C.heightM*E*S-D*C.radiusM*E;if(!(c.heightM-zg(e,m,_)>.6*C.heightM*E)){if(D>.35){let t=Bg(e,m,_,C.radiusM*E*.7,c.heightM);j=Math.min(j,t+.2*C.heightM*E)}if(i.push(m,j,_,b,E,-Math.atan(k)*.8,Math.atan(O)*.8),a.push(o+v),A>.5&&h>=0&&C.radiusM*E>.8&&D<.45){let t=C.radiusM*E,n=m+Q[0]*t*.7,r=_+Q[1]*t*.7,o=Math.min(Math.max(t/1.1,.6),1.7);e.sample(n+Q[0]*3*o,r+Q[1]*3*o,c);let[l,u]=E_(e,n,r),d=Math.hypot(l,u);if(d<.3&&c.trackDistanceM>c.trailHalfWidthM+s.rockClearanceM+3.5*o){let t=e.heightAt(n,r),s=Bg(e,n,r,Math.min(2.4*o,3),t);i.push(n,Math.min(t-.06-d*.8*o,s+.1),r,Math.atan2(-Q[1],Q[0]),o,-Math.atan(u)*.9,Math.atan(l)*.9),a.push(g)}}}}if(e.regions&&s.shrubs.length>0&&a_(e,t,n,r,i,a,o+s.rocks.length),e.regions&&s.structures.length>0){let c=o+s.rocks.length+s.shrubs.length;Ug(e,t,n,i,a,c),qg(e,t,n,r,i,a,c),Jg(e,t,n,r,i,a,c),n_(e,t,n,r,i,a,c),r_(e,t,n,r,i,a,c),Yg(e,t,n,r,i,a,c),Xg(e,t,n,r,i,a,c),t_(e,t,n,r,i,a,c)}}function Rg(e,t,n,r,i){let[a,o]=E_(e,t,n),s=Math.hypot(a,o);return s>i?1/0:s*r}function zg(e,t,n){return(e.heightAt(t+4,n)+e.heightAt(t-4,n)+e.heightAt(t,n+4)+e.heightAt(t,n-4))/4}function Bg(e,t,n,r,i){let a=i;for(let i=0;i<8;i++){let o=i*Math.PI/4;a=Math.min(a,e.heightAt(t+Math.cos(o)*r,n+Math.sin(o)*r))}return a}let Vg=_p();function Hg(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^Math.imul(n,2654435761);return r=Math.imul(r^r>>>15,739982445),r^=r>>>13,(r>>>0)/4294967296}function Ug(e,t,n,r,i,a){let o=e.regions,s=e.profile.vegetation,c=wp(),l=e=>s.structures.findIndex(t=>t.assetId===e),u=(e,r)=>e>=t&&e<t+128&&r>=n&&r<n+128,d=o.fields?.fences,f=l(`fence-trim-a`);if(!d||f<0)return;let p=[f,l(`fence-trim-b`),l(`fence-trim-c`)].filter(e=>e>=0),m=qd(),h=!1;for(let[r,i]of[[t+64,n+64],[t,n],[t+128,n],[t,n+128],[t+128,n+128]])e.sampleRegions(r,i,m).weights[3]>.5&&(h=!0);if(!h)return;let g=d.angleDeg*Math.PI/180,_=Math.cos(g),v=Math.sin(g),[y,b]=d.spacingM,x=1/0,S=-1/0,C=1/0,w=-1/0;for(let[e,r]of[[t,n],[t+128,n],[t,n+128],[t+128,n+128]]){let t=e*_+r*v,n=-e*v+r*_;x=Math.min(x,t),S=Math.max(S,t),C=Math.min(C,n),w=Math.max(w,n)}let T=(t,n,o,s)=>{let l=t*_-n*v,d=t*v+n*_;if(!u(l,d)||e.sampleRegions(l,d,m).weights[3]<.7||(e.sample(l,d,c),c.trackDistanceM<c.trailHalfWidthM+3+2)||th(e,l,d,3)||Fc(e.landmarks,l,d,3)||Wg(e,l,d,2.5))return;let f=e.heightAt(l-o*2,d-s*2),h=e.heightAt(l+o*2,d+s*2),g=Math.atan((h-f)/4);r.push(l,c.heightM-.05,d,Math.atan2(-s,o),1,0,g),i.push(a+p[Math.floor(Hg(Math.round(l),Math.round(d),3)*p.length)])};for(let e=Math.ceil(x/y);e<=Math.floor(S/y);e++)for(let t=Math.floor(C/4);t<=Math.ceil(w/4);t++){let n=(t+.5)*4;Hg(e,Math.floor(n/b),1)>=d.share||T(e*y,n,-v,_)}for(let e=Math.ceil(C/b);e<=Math.floor(w/b);e++)for(let t=Math.floor(x/4);t<=Math.ceil(S/4);t++){let n=(t+.5)*4;Hg(e,Math.floor(n/y),2)>=d.share||T(n,e*b,_,v)}}function Wg(e,t,n,r){for(let i of e.regions?.definition.snowmobileTracks??[]){let e=r+i.widthM/2;for(let r=1;r<i.points.length;r++){let[a,o]=i.points[r-1],[s,c]=i.points[r],l=s-a,u=c-o,d=Math.max(0,Math.min(1,((t-a)*l+(n-o)*u)/(l*l+u*u||1)));if(Math.hypot(t-a-d*l,n-o-d*u)<e)return!0}}return!1}function Gg(e,t,n,r){let i=e.regions?.fields?.fences;if(!i)return!1;let a=qd();if(e.sampleRegions(t,n,a).weights[3]<.5)return!1;let o=i.angleDeg*Math.PI/180,s=Math.cos(o),c=Math.sin(o),[l,u]=i.spacingM,d=t*s+n*c,f=-t*c+n*s,p=Math.round(d/l);if(Math.abs(d-p*l)<r){let e=(Math.floor(f/4)+.5)*4;if(Hg(p,Math.floor(e/u),1)<i.share)return!0}let m=Math.round(f/u);if(Math.abs(f-m*u)<r){let e=(Math.floor(d/4)+.5)*4;if(Hg(m,Math.floor(e/l),2)<i.share)return!0}return!1}let Kg=7.5;function qg(e,t,n,r,i,a,o){let s=e.regions.definition.fauna;if(!s)return;let c=e.profile.vegetation,l=c.structures.findIndex(e=>e.role===`tracks`),u=c.structures.findIndex(e=>e.role===`hare`),d=W(e.seed,`fauna:${r.ix}:${r.iz}`),f=16384/1e6,p=qd(),m=wp(),h=(t,n,r)=>(e.sample(t,n,m),m.trackDistanceM<m.trailHalfWidthM+r||e.sampleRegions(t,n,p).iceEdgeM<3||e.waterways&&(e.waterways.streamCap(t,n,0,Vg),Vg.streamDistanceM<Vg.streamHalfBedM+2)||Fc(e.landmarks,t,n,r)?!1:!th(e,t,n,2)),g=Math.floor(s.hareTracksPerKm2*f+d.next());for(let r=0;r<g&&l>=0;r++){let r=t+d.range(0,128),s=n+d.range(0,128),c=d.range(0,Math.PI*2),u=r+Math.cos(c)*Kg,f=s-Math.sin(c)*Kg,p=(r+u)/2,m=(s+f)/2;if(!h(r,s,1.5)||!h(u,f,1.5)||!h(p,m,1.5))continue;let g=e.heightAt(r,s),_=e.heightAt(u,f),v=e.heightAt(p,m);Math.abs(v-(g+_)/2)>.1||Math.abs(_-g)>Kg*.25||f_(e,p,m,v)<.12||(i.push(r,g+.01,s,c,1,0,Math.atan((_-g)/Kg)),a.push(o+l))}let _=Math.floor(s.haresPerKm2*f+d.next());for(let r=0;r<_&&u>=0;r++){let r=t+d.range(0,128),s=n+d.range(0,128),c=d.range(0,Math.PI*2);if(!h(r,s,6))continue;let l=f_(e,r,s,m.heightM);if(l<.1||l>.6)continue;let f=Rg(e,r,s,.25,.8);Number.isFinite(f)&&(i.push(r,m.heightM-.01-f,s,c,1,0,0),a.push(o+u))}}function Jg(e,t,n,r,i,a,o){let s=e.profile.vegetation,c=e=>s.structures.findIndex(t=>t.role===e),l=c(`stump`),u=c(`log`),d=c(`sapling`),f=W(e.seed,`floor:${r.ix}:${r.iz}`),p=qd(),m=wp(),h=(r,c,l,h)=>{if(r<0)return;let g=Math.floor(c*.016384+f.next());for(let c=0;c<g;c++){let c=t+f.range(0,128),g=n+f.range(0,128),_=f.range(0,Math.PI*2),v=f.range(.8,1.2),y=f.next();if(e.approxTrackDistance(c,g)<4||(e.sample(c,g,m),m.trackDistanceM<m.trailHalfWidthM+l))continue;let b=h(f_(e,c,g,m.heightM));if(r===d&&s.treelineSpruce===!0&&e.regions){let t=e.sampleRegions(c,g,p).weights[1]*G(0,.08,x_(e,m.heightM));t>0&&(b*=1+(y_(e,c,g,m.heightM)-1)*t)}if(y>b||e.sampleRegions(c,g,p).iceEdgeM<3||e.waterways&&(e.waterways.streamCap(c,g,0,Vg),Vg.streamDistanceM<Vg.streamHalfBedM+3)||th(e,c,g,2)||Fc(e.landmarks,c,g,2))continue;let x=0,S=0;if(r===u){let t=Math.cos(_)*2.5,n=-Math.sin(_)*2.5,r=e.heightAt(c-t,g-n),i=e.heightAt(c+t,g+n);if(Math.abs(i-r)>1.2)continue;x=Math.atan((i-r)/5);let a=Math.sin(_)*.9,o=Math.cos(_)*.9,s=Math.abs(e.heightAt(c+a,g+o)-e.heightAt(c-a,g-o))/1.8;if(s>.5)continue;S=s*1.1}let C=S;r!==u&&(C=Rg(e,c,g,s.structures[r].radiusM*v*.8,.9),!Number.isFinite(C))||(i.push(c,m.heightM-.04-C,g,_,r===u?1:v,0,x),a.push(o+r))}};h(l,900,s.rockClearanceM+.6,e=>e),h(u,350,s.rockClearanceM+2.8,e=>e),h(d,2200,1.2,e=>(.15+1.6*e*(1-e))*G(0,.08,e))}function Yg(e,t,n,r,i,a,o){let s=e.profile.vegetation.structures.findIndex(e=>e.role===`sastrugi`);if(s<0)return;let c=W(e.seed,`windsnow:${r.ix}:${r.iz}`),l=Math.floor(7.3728+c.next()),u=qd(),d=wp(),f=Math.atan2(-Q[1],Q[0]);for(let r=0;r<l;r++){let r=t+c.range(0,128),l=n+c.range(0,128),p=f+c.range(-.25,.25),m=c.range(.7,1.3),h=c.next();if(e.approxTrackDistance(r,l)<8||(e.sample(r,l,d),d.trackDistanceM<d.trailHalfWidthM+5+4*m))continue;let g=e.sampleRegions(r,l,u);if(g.iceEdgeM<5)continue;let _=g.weights[1]*G(e.treeLineM-10,e.treeLineM+50,d.heightM),v=g.weights[3]*(1-f_(e,r,l,d.heightM)*4);if(h>Math.max(_,v*110/450)*(1-g.viewpoint))continue;let[y,b]=E_(e,r,l);Math.hypot(y,b)>.4||th(e,r,l,3)||Fc(e.landmarks,r,l,4)||(i.push(r,d.heightM-.04,l,p,m,-Math.atan(b)*.9,Math.atan(y)*.9),a.push(o+s))}}function Xg(e,t,n,r,i,a,o){let s=e.profile.vegetation,c=s.structures.findIndex(e=>e.role===`juniper`),l=s.structures.findIndex(e=>e.role===`blueberry`);if(c<0&&l<0)return;let u=W(e.seed,`undergrowth:${r.ix}:${r.iz}`),d=qd(),f=wp(),p=Qg(e),m=(r,c,l,p)=>{if(r<0)return;let m=Math.floor(c*.016384+u.next());for(let c=0;c<m;c++){let c=t+u.range(0,128),m=n+u.range(0,128),h=u.range(0,Math.PI*2),g=u.range(.75,1.25),_=u.next();if(e.approxTrackDistance(c,m)<3||(e.sample(c,m,f),f.trackDistanceM<f.trailHalfWidthM+l)||_>p(f_(e,c,m,f.heightM),c,m)||e.sampleRegions(c,m,d).iceEdgeM<3||e.waterways&&(e.waterways.streamCap(c,m,0,Vg),Vg.streamDistanceM<Vg.streamHalfBedM+2)||th(e,c,m,1)||Fc(e.landmarks,c,m,1))continue;let v=Rg(e,c,m,s.structures[r].radiusM*g*.8,.9);Number.isFinite(v)&&(i.push(c,f.heightM-.04-v,m,h,g,0,0),a.push(o+r))}};m(c,2500,1.6,e=>(.3+1.4*e*(1-e))*G(0,.08,e)),m(l,2e4,.9,(e,t,n)=>e*G(-.1,.25,p.fbm(t*.03,n*.03,2)))}let Zg=/* @__PURE__ */ new WeakMap;function Qg(e){let t=Zg.get(e);return t||(t=new el(e.seed,`undergrowth-patches`),Zg.set(e,t)),t}let $g=2.2,e_=.7;function t_(e,t,n,r,i,a,o){let s=e.regions.fields,c=s?.ditches;if(!s?.fences||!c)return;let l=e.profile.vegetation,u=l.structures.findIndex(e=>e.role===`straw`),d=l.shrubs.findIndex(e=>e.habitat===`open`);if(u<0)return;let f=qd();if(e.sampleRegions(t+64,n+64,f).weights[3]<.3){let r=!1;for(let[i,a]of[[t,n],[t+128,n],[t,n+128],[t+128,n+128]])e.sampleRegions(i,a,f).weights[3]>.6&&(r=!0);if(!r)return}let p=W(e.seed,`ditches:${r.ix}:${r.iz}`),m=wp(),h=s.fences.angleDeg*Math.PI/180,g=Math.cos(h),_=Math.sin(h),v=s.fences.spacingM[0]/c.perStrip,y=1/0,b=-1/0,x=1/0,S=-1/0;for(let[e,r]of[[t,n],[t+128,n],[t,n+128],[t+128,n+128]]){let t=e*g+r*_,n=-e*_+r*g;y=Math.min(y,t),b=Math.max(b,t),x=Math.min(x,n),S=Math.max(S,n)}let C=o-l.shrubs.length;for(let r=Math.ceil((y-c.offsetM)/v);r*v+c.offsetM<=b;r++){let s=r*v+c.offsetM;for(let r=Math.floor(x/$g)*$g;r<=S;r+=$g){let c=p.next(),l=p.range(-.8,.8),h=p.range(-.5,.5),v=p.range(0,Math.PI*2),y=p.range(.9,1.5);if(c>e_)continue;let b=s+h,x=r+l,S=b*g-x*_,w=b*_+x*g;if(S<t||S>=t+128||w<n||w>=n+128||e.sampleRegions(S,w,f).weights[3]<.85||(e.sample(S,w,m),m.trackDistanceM<m.trailHalfWidthM+6)||th(e,S,w,1)||Fc(e.landmarks,S,w,1))continue;let T=d>=0&&c<e_*.06;i.push(S,m.heightM-.03,w,v,T?y*.9:y,0,0),a.push(T?C+d:o+u)}}}function n_(e,t,n,r,i,a,o){let s=e.profile.vegetation,c=s.structures.findIndex(e=>e.role===`lingon`),l=s.structures.findIndex(e=>e.role===`straw`);if(c<0&&l<0||e.approxTrackDistance(t+64,n+64)>108)return;let u=W(e.seed,`trackside:${r.ix}:${r.iz}`),d=qd(),f=wp();for(let r=0;r<2800;r++){let r=t+u.range(0,128),s=n+u.range(0,128),p=u.range(0,Math.PI*2),m=u.range(.75,1.3),h=u.next();if(e.approxTrackDistance(r,s)>9)continue;e.sample(r,s,f);let g=f.trackDistanceM-f.trailHalfWidthM;if(g<.7||g>4.5||f.bridge>0||nm(e,r,s)||e.sampleRegions(r,s,d).iceEdgeM<3||Fc(e.landmarks,r,s,.5))continue;let _=f_(e,r,s,f.heightM);if(h>.75-.1*g)continue;let v=u.next()<_?c:l;if(v<0)continue;let y=Rg(e,r,s,.15*m,1.2);Number.isFinite(y)&&(i.push(r,f.heightM-.02-y,s,p,m,0,0),a.push(o+v))}}function r_(e,t,n,r,i,a,o){let s=e.profile.vegetation,c=s.structures.flatMap((e,t)=>e.role===`footsteps`?[t]:[]),l=c[0]??-1,u=s.structures.findIndex(e=>e.role===`skitrack`),d=s.structures.findIndex(e=>e.role===`skiend`);if(l<0&&u<0||e.approxTrackDistance(t+64,n+64)>141)return;let f=qd(),p=wp(),m=(t,n)=>{if(e.approxTrackDistance(t,n)>55)return!1;e.sample(t,n,p);let r=p.trackDistanceM-p.trailHalfWidthM;return r<5.6||r>45||p.bridge>0||e.sampleRegions(t,n,f).iceEdgeM<3||nm(e,t,n)||Fc(e.landmarks,t,n,1)||th(e,t,n,2)?!1:f_(e,t,n,p.heightM)<.35},h=(t,n,r,s,c,l)=>{let u=n+Math.cos(s)*c,d=r-Math.sin(s)*c,f=e.heightAt(n,r),p=e.heightAt(u,d),m=(n+u)/2,h=(r+d)/2,g=e.heightAt(m,h)-(f+p)/2;if(g<-.02||g>.06)return!1;let _=Math.cos(s),v=-Math.sin(s),y=(p-f)/c,b=e.heightAt(m-v*.5,h+_*.5)-e.heightAt(m+v*.5,h-_*.5),x=y*_-b*v,S=y*v+b*_;return i.push(n,f+.005+l,r,s,1,-Math.atan(S),Math.atan(x)),a.push(o+t),!0},g=(i,a,o,s,u,d,f)=>{let p=W(e.seed,`snowmarks:${i===l?`steps`:`ski`}:${r.ix}:${r.iz}`),g=Math.floor(o+p.next());for(let e=0;e<g;e++){let e=0,r=0,o=!1;for(let i=0;i<40&&!o;i++)e=t+p.range(0,128),r=n+p.range(0,128),o=m(e,r);if(!o)continue;let g=p.range(0,Math.PI*2),_=(p.next()<.5?-1:1)*p.range(s,u),v=0;f>=0&&h(f,e,r,g+Math.PI,1,.003);for(let t=0;t<40;t++){let t=e+Math.cos(g)*a,n=r-Math.sin(g)*a;if(!m(t,n))break;let o=Math.sin(e*12.9898+r*78.233)*43758.5453,s=i===l?c[Math.floor((o-Math.floor(o))*c.length)]:i;h(s,e,r,g,a,v%2*.003)&&v++,e=t,r=n,g+=_+p.range(-d,d)}f>=0&&h(f,e,r,g,1,v%2*.003)}};l>=0&&g(l,2.4,2,0,.03,.1,-1),u>=0&&g(u,2,.5,.035,.05,.004,d)}function i_(e,t,n){let r=Math.floor(t/n),i=t/r,a=[];for(let t=0;t<r;t++)for(let n=0;n<r;n++)a.push((n+.15+.7*e.next())*i,(t+.15+.7*e.next())*i);return a}function a_(e,t,n,r,i,a,o){let s=e.profile.vegetation,c=wp(),l=qd(),u=e.treeLineM,d=Math.abs(e.sampleRegions(t+64,n+64,l).iceEdgeM)<102.4;e.waterways&&(e.waterways.streamCap(t+64,n+64,0,Vg),Vg.streamDistanceM<128&&(d=!0));let f=!1;for(let[r,i]of[[t+64,n+64],[t,n],[t+128,n],[t,n+128],[t+128,n+128]])e.sampleRegions(r,i,l).bog>.05&&(f=!0);s.shrubs.forEach((p,m)=>{let h=p.habitat===`reeds`,g=p.habitat===`bog`;if(h&&!d||g&&!f)return;let _=h?`reeds`:g?`tussocks`:`shrubs`,v=W(e.seed,`${_}:${r.ix}:${r.iz}`),y=h?3.2:g?3:8,b=y<=4?i_(v,128,y):w_(v,128,y);for(let r=0;r<b.length;r+=2){let d=t+b[r],f=n+b[r+1],_=v.range(.6,1.3),y=v.range(0,Math.PI*2),x=v.next(),S=e.sampleRegions(d,f,l),C;if(g)C=.6*G(.25,.7,S.bog);else if(h){if(C=.75*(1-G(2,5,Math.abs(S.iceEdgeM+1))),e.waterways){e.waterways.streamCap(d,f,0,Vg);let t=Math.abs(Vg.streamDistanceM-Vg.streamHalfBedM-.5);C=Math.max(C,.45*(1-G(1,2.5,t)))}}else{let t=S.weights,n=G(4,10,S.iceEdgeM)*(1-G(30,70,S.iceEdgeM));if(o_(t,n)<=0)continue;e.sample(d,f,c);let r=t[1]*G(u-70,u-10,c.heightM)*(1-G(u+20,u+90,c.heightM));C=.035*t[3]+.3*n+.25*r}if(x>C||(e.sample(d,f,c),c.trackDistanceM<c.trailHalfWidthM+s.rockClearanceM+p.radiusM*_)||th(e,d,f,p.radiusM*_+.5)||Fc(e.landmarks,d,f,p.radiusM*_))continue;let w=Rg(e,d,f,p.radiusM*_*.8,1);Number.isFinite(w)&&(i.push(d,c.heightM-.05-w,f,y,_,0,0),a.push(o+m))}})}function o_(e,t){return e[3]+t+e[1]}let s_=[[1,0],[-1,0],[0,1],[0,-1]],c_=/* @__PURE__ */ new WeakMap;function l_(e){let t=c_.get(e);if(!t){let n=e.profile.vegetation;t={noise:new el(e.seed,`forest-density`),invWavelength:1/n.densityWavelengthM,clearingThreshold:-.22*C_(1-n.clearingFraction),treeLineM:e.treeLineM,groveNoise:e.regions?new el(e.seed,`field-groves`):null,regionSample:qd(),waterSample:_p(),lastX:NaN,lastZ:NaN,lastN:0,zoneForest:{treeClearanceM:0,closed:0}},c_.set(e,t)}return t}let u_={treeClearanceM:0,closed:0};function d_(e,t,n){let r=e.profile.vegetation.treeClearanceM;return e.atmosphereZones.length===0?r:fg(e.atmosphereZones,t,n,r,u_).treeClearanceM}function f_(e,t,n,r){let i=l_(e),a=i.noise.fbm(t*i.invWavelength,n*i.invWavelength,3);i.lastX=t,i.lastZ=n,i.lastN=a;let o=G(i.clearingThreshold-.05,i.clearingThreshold+.12,a);if(e.atmosphereZones.length>0){let r=fg(e.atmosphereZones,t,n,0,i.zoneForest);r.closed>0&&(o+=(1-o)*r.closed)}if(!e.regions)return o*(1-G(i.treeLineM-80,i.treeLineM,r));let s=e.profile.vegetation.treelineSpruce===!0?S_:130,c=1-G(i.treeLineM-s,i.treeLineM,r);if(c<=0)return 0;let l=g_(i,e.sampleRegions(t,n,i.regionSample),t,n);if(e.waterways&&l>0){e.waterways.streamCap(t,n,0,i.waterSample);let r=i.waterSample;l*=G(r.streamHalfBedM+1.5,r.streamHalfBedM+7,r.streamDistanceM)}return o*c*l}function p_(e,t,n){let r=e.profile.vegetation.treelineSpruce===!0?S_:130,i=1-G(e.treeLineM-r,e.treeLineM,n);return i>0?Math.min(1,t/i):0}function m_(e,t,n,r){if(r<=.6)return 0;let i=l_(e),a=t===i.lastX&&n===i.lastZ?i.lastN:i.noise.fbm(t*i.invWavelength,n*i.invWavelength,3);return G(i.clearingThreshold+.12,i.clearingThreshold+.42,a)*G(.6,.95,r)}function h_(e,t,n,r,i,a,o,s,c){return c.x=t,c.z=n,c.heightM=r.heightM,c.density=i,c.interior=m_(e,t,n,i),c.trailGapM=r.trackDistanceM-(r.trailHalfWidthM+d_(e,t,n)),c.gx=a,c.gz=o,c.group=s,c.canBeYoung=!1,c}function g_(e,t,n,r){let i=t.weights,a=i[0]+.85*i[1]+.35*i[2];if(i[3]>0&&e.groveNoise){let t=G(.34,.46,e.groveNoise.fbm(n*.0055,r*.0055,2));a+=i[3]*(.012+.888*t)}return a*=(1-.88*t.bog)*(1-t.glade),a*G(5,16,t.iceEdgeM)}function __(e,t,n,r){if(!e.regions)return 0;let i=e.treeLineM,a=G(i-140,i-50,r)*(1-G(i-5,i+25,r));if(a<=0)return 0;let o=l_(e),s=e.sampleRegions(t,n,o.regionSample),c=s.weights[1];if(c<=0)return 0;let l=G(-.2,.15,o.noise.fbm(t*.006+17.3,n*.006-4.1,2));return .5*a*c*l*(1-s.viewpoint)*G(5,16,s.iceEdgeM)}let v_=/* @__PURE__ */ new WeakMap;function y_(e,t,n,r){let i=v_.get(e);i||(i=new el(e.seed,`tree-clumps`),v_.set(e,i));let a=1/26,o=r===void 0?0:G(e.treeLineM-100,e.treeLineM,r),s=-.04+b_*o;return .012+3*G(s,s+.22,i.fbm(t*a,n*a,2))}let b_=.36;function x_(e,t){return e.regions?e.profile.vegetation.treelineSpruce===!0?G(e.treeLineM-100,e.treeLineM-10,t):G(e.treeLineM-170,e.treeLineM-20,t):0}let S_=70;function C_(e){let t=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239],n=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572],r=[-.007784894002430293,-.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783],i=[.007784695709041462,.3224671290700398,2.445134137142996,3.754408661907416],a=Math.min(Math.max(e,1e-9),1-1e-9);if(a<.02425){let e=Math.sqrt(-2*Math.log(a));return(((((r[0]*e+r[1])*e+r[2])*e+r[3])*e+r[4])*e+r[5])/((((i[0]*e+i[1])*e+i[2])*e+i[3])*e+1)}if(a>.97575)return-C_(1-a);let o=a-.5,s=o*o;return(((((t[0]*s+t[1])*s+t[2])*s+t[3])*s+t[4])*s+t[5])*o/(((((n[0]*s+n[1])*s+n[2])*s+n[3])*s+n[4])*s+1)}function w_(e,t,n,r=20){let i=n/Math.SQRT2,a=Math.ceil(t/i),o=new Int32Array(a*a).fill(-1),s=[],c=[],l=(e,t)=>{let n=s.length/2;s.push(e,t),c.push(n),o[Math.floor(t/i)*a+Math.floor(e/i)]=n};l(e.range(0,t),e.range(0,t));let u=n*n;for(;c.length>0;){let d=Math.floor(e.next()*c.length),f=c[d],p=s[2*f],m=s[2*f+1],h=!1;for(let c=0;c<r;c++){let r=e.range(0,Math.PI*2),c=n*(1+e.next()),d=p+Math.cos(r)*c,f=m+Math.sin(r)*c;if(d<0||f<0||d>=t||f>=t)continue;let g=Math.floor(d/i),_=Math.floor(f/i),v=!0;for(let e=Math.max(_-2,0);v&&e<=Math.min(_+2,a-1);e++)for(let t=Math.max(g-2,0);t<=Math.min(g+2,a-1);t++){let n=o[e*a+t];if(n<0)continue;let r=s[2*n]-d,i=s[2*n+1]-f;if(r*r+i*i<u){v=!1;break}}if(v){l(d,f),h=!0;break}}h||(c[d]=c[c.length-1],c.pop())}return Float64Array.from(s)}function T_(e,t,n){let r=e.next()*n;for(let e=0;e<t.length;e++)if(r-=t[e],r<0)return e;return t.length-1}function E_(e,t,n){return[(e.heightAt(t+1,n)-e.heightAt(t-1,n))/2,(e.heightAt(t,n+1)-e.heightAt(t,n-1))/2]}function D_(e,t,n,r){let i=e.profile.vegetation,a=t.originX+n.ix*128,o=t.originZ+n.iz*128,s=wp(),c=[],l=[],u=[],d=[],f=W(e.seed,`vegetation:${n.ix}:${n.iz}`),p=i.treeVariation===!0,m=W(e.seed,`vegetation-variant:${n.ix}:${n.iz}`),h=W(e.seed,`vegetation-group:${n.ix}:${n.iz}`),g=/* @__PURE__ */ new Float64Array(6),_=mg(),v=Sg(),y=i.trees.map(e=>e.weight),b=y.reduce((e,t)=>e+t,0),x=b>0?w_(f,128,i.treeSpacingM):[],S=i.trees.findIndex(e=>e.role===`treeline`),C=i.trees.findIndex(e=>e.role===`bog`),w=qd(),T=i.trees.findIndex(e=>e.role===`small`),E=i.trees.findIndex(e=>e.role===`field`),D=i.trees.map(e=>e.assetId.startsWith(`spruce`)?e.weight:0),O=D.reduce((e,t)=>e+t,0),k=e=>D[e]>0||e===T,A=e=>{let t=e*O;for(let e=0;e<D.length;e++)if(t-=D[e],t<0)return e;return D.findLastIndex(e=>e>0)},j=i.trees.map((e,t)=>({k:t,h:D[t]>0?e.heightM:0})).sort((e,t)=>t.h-e.h).slice(0,2).filter(e=>e.h>0).map(e=>e.k),ee=e=>{let t=-1;for(let n=0;n<i.trees.length;n++){if(!k(n))continue;let r=i.trees[n].crownRadiusM;t<0&&(t=n);let a=i.trees[t].crownRadiusM;(r<=e&&(a>e||r>a)||a>e&&r<a)&&(t=n)}return t};for(let t=0;t<x.length;t+=2){let n=a+x[t],c=o+x[t+1],l=T_(f,y,b),u=l,d=f.range(i.treeScale[0],i.treeScale[1]),D=f.range(0,Math.PI*2),ne=f.next(),M=0;if(p){for(let e=0;e<6;e++)g[e]=m.next();M=xg(e,n,c)}e.sample(n,c,s);let re=i.townTrees===!0&&nm(e,n,c),ie=0,ae=!1,oe=0;if(e.regions){let t=x_(e,s.heightM),r=e.sampleRegions(n,c,w).weights,a=D/(Math.PI*2),o=E>=0?.7*r[3]*(1-t):0,f=.8*t+(1-t)*(.05*r[0]+.3*r[2]+(E>=0?.1:.3)*r[3]);if(a<o?l=E:S>=0&&a<o+f?l=S:T>=0&&a<o+f+.2*t&&(l=T),i.treelineSpruce===!0&&l===S&&S>=0&&(l=T>=0&&(t>.3||!k(u))&&a*7%1<.75?T:k(u)?u:A(a*13%1)),i.treelineSpruce===!0&&!re){ie=r[1]*G(0,.08,t),oe=r[1]*(1-ie),r[1]>.5&&!k(l)&&l!==C&&(l=A(a*13%1));let i=s.trackDistanceM-s.trailHalfWidthM;ae=ie>.5&&j.includes(u)&&i>15&&i<40&&y_(e,n,c,s.heightM)>2,ae&&(l=u)}re&&!k(l)&&(l=k(u)?u:A(a*13%1)),d*=1-(l===S?.15:ae?0:.4)*t;let p=e.sampleRegions(n,c,w).bog;C>=0&&p>.3&&(l=C,d=.7+.5*a)}let se=s.trailHalfWidthM+d_(e,n,c);if(i.trailSpruceM!==void 0&&O>0&&!k(l)&&l!==E&&l!==C&&s.trackDistanceM-s.trailHalfWidthM<i.trailSpruceM){let e=j[Math.floor(D/(Math.PI*2)*11%1*j.length)],t=p?d*gg(M):d;l=s.trackDistanceM>=se+i.trees[e].crownRadiusM*t?e:ee(i.trees[l].crownRadiusM)}if(r&&!r(n,c,l,p?d*gg(M):d))continue;let ce=i.trees[l].crownRadiusM*d*(p?.26010000000000005:1);if(s.trackDistanceM<se+ce)continue;let le=re?qp(e,n,c,w):f_(e,n,c,s.heightM);l===S&&S>=0&&(le=Math.max(le,__(e,n,c,s.heightM)));let ue=ie>0?y_(e,n,c,s.heightM):1;if(ie>0){let t=G(.6,2.4,ue),n=(t*.95+(1-t)*.012)*G(0,.6,p_(e,le,s.heightM))*(1-G(e.treeLineM-10,e.treeLineM+5,s.heightM));le+=(n-le)*ie}if(oe>0&&(le=Math.min(1,le*(1+.8*oe))),ne>le)continue;let[de,fe]=E_(e,n,c),pe=Math.hypot(de,fe);if(pe>.9)continue;if(p){let t=i.trees[l];h_(e,n,c,s,le,de,fe,M,v),v.canBeYoung=l!==S&&l!==C&&l!==E,Tg(e,v,g,_),t.snowVariation===!1&&wg(_)}else Cg(_);let me=d*_.widthFactor,he=i.trees[l].crownRadiusM*me;if(s.trackDistanceM<se+he||Fc(e.landmarks,n,c,he))continue;if(re){if(!Jp(e,n,c,he,s.trackDistanceM-s.trailHalfWidthM))continue}else if(th(e,n,c,he,20))continue;te(n,c,s.heightM,D,l,d,de,fe,pe);let ge=s.trackDistanceM-s.trailHalfWidthM,_e=ie>.5&&ue>2&&T>=0,ve=i.trailSpruceM!==void 0&&!re&&ie===0&&j.length>0&&k(l)&&ge>8&&ge<45;if(!r&&(_e||ve)){let t=h.next(),r=_e?2+Math.floor(t*3):+(t<.5),a=_e?T:j[j.length-1];for(let t=0;t<r;t++){let t=h.range(0,Math.PI*2),r=(_e?h.range(1.8,3.2):h.range(2.4,4.2))*Math.max(me,.8),o=(_e?h.range(.65,.95):h.range(.85,1.1))*d,l=h.range(0,Math.PI*2);for(let e=0;e<6;e++)g[e]=h.next();let u=n+Math.cos(t)*r,f=c+Math.sin(t)*r;e.sample(u,f,s);let[m,y]=E_(e,u,f),b=Math.hypot(m,y);if(b>.9)continue;p&&(h_(e,u,f,s,le,m,y,M,v),v.canBeYoung=!1,Tg(e,v,g,_));let x=i.trees[a].crownRadiusM*o*_.widthFactor;s.trackDistanceM<se+x||Fc(e.landmarks,u,f,x)||th(e,u,f,x,20)||f_(e,u,f,s.heightM)<(_e?.02:.25)||te(u,f,s.heightM,l,a,o,m,y,b)}}}function te(t,n,r,i,a,o,s,f,p){let m=o*_.widthFactor,h=Math.hypot(_.tiltX,_.tiltZ),g=p*.5*m+.3*m*Math.sin(h);c.push(t,r-.05-g,n,i,m,_.tiltX,_.tiltZ),l.push(o*_.heightFactor,_.snow,_.tone);let v=0;for(let[i,a]of s_){let o=r+(s*i+f*a)*4,c=e.heightAt(t+i*4,n+a*4);v=Math.max(v,Math.abs(c-o))}u.push(s,f,r,v),d.push(a)}r||Lg(e,a,o,n,c,d,i.trees.length);for(let e=l.length/3;e<d.length;e++)l.push(c[e*7+4],pg,0),u.push(0,0,0,0);return{key:`v:${n.ix}:${n.iz}`,ix:n.ix,iz:n.iz,instances:Float32Array.from(c),variants:Float32Array.from(l),grounds:Float32Array.from(u),kinds:Uint8Array.from(d),count:d.length}}function O_(e,t,n){let r=n-t;if(!e.loop)return r;let i=e.lengthM;return r-i*Math.round(r/i)}function k_(e){let{route:t,heightAt:n,setPieces:r}=e,i=U(),a=U(),o=[];for(let s=540;s<t.lengthM-200;s+=40){t.sampleAt(s,i);let c=!0;t.sampleAt(s-340,a);let l=i.position.x-a.position.x,u=i.position.z-a.position.z,d=Math.hypot(l,u);for(let e=20;e<340&&c;e+=20)t.sampleAt(s-e,a),Math.abs(((a.position.x-i.position.x)*u-(a.position.z-i.position.z)*l)/d)>6&&(c=!1);let f=[!0,!0];for(let t=-85;t<=85&&c;t+=8){let a=i.position.x+i.right.x*t,o=i.position.z+i.right.z*t,s=n(a,o);Math.abs(s-i.position.y)>7&&(c=!1),e.excluded?.(a,o)&&(c=!1);for(let e of r)if(yl(e.assetId)){let t=e.x-i.position.x,n=e.z-i.position.z,r=t*i.right.x+n*i.right.z,a=t*i.tangent.x+n*i.tangent.z;Math.abs(r)<=85&&Math.abs(a)<4&&(c=!1)}else Math.hypot(e.x-a,e.z-o)<Math.max(e.radiusM,2)+6&&(c=!1);Math.abs(t)>=8&&Math.abs(t)<=46&&f_(e.world,a,o,s)>.25&&(f[t<0?0:1]=!1)}c&&!f[0]&&!f[1]&&(c=!1),c&&o.push({id:``,type:`elk`,sM:s,aheadM:470,behindM:150,toSide:f[0]&&f[1]?Kc(e.seed,Math.round(s),17)<.5?-1:1:f[0]?-1:1})}let s=tg(W(e.seed,`event:elk`),o,{min:0,max:2,spacingM:2500,...t.loop?{loopLengthM:t.lengthM}:{}});return s.forEach((e,t)=>e.id=`alg-${t}`),s}let A_=2.3,j_=[11,14,18],M_=[9,11],N_=[-560,-240,230,560],P_=[-330,-110],F_=[260,360,480,640],I_=[0,-.25,.25,-.5,.5],L_=(e,t)=>e*100003+t;function R_(e){let{route:t,world:n}=e,r=t.lengthM;if(r<1240)return[];let i=W(e.seed,`groomer`),a=wp(),o=_p(),s=U(),c=t.widthM/2,l=c+4.6+1+1,u=t.loop?r:0,d=/* @__PURE__ */ new Map,f=(e,t,n)=>{let r=Math.ceil(n/32),i=Math.floor(e/32),a=Math.floor(t/32);for(let o=i-r;o<=i+r;o++)for(let i=a-r;i<=a+r;i++){let r=L_(o,i),a=d.get(r);a?a.push({x:e,z:t,r:n}):d.set(r,[{x:e,z:t,r:n}])}};for(let t of e.landmarks)f(t.x,t.z,Math.max(t.footprintM,1)+5+A_);for(let t of e.setPieces)f(t.x,t.z,Math.max(t.radiusM,1.5)+5+A_);for(let t of e.keepOut??[])f(t.x,t.z,t.radiusM+A_+2);let p=e.keepOut??[],m=(e,t)=>p.some(n=>Math.hypot(n.x-e,n.z-t)<=n.radiusM+A_),h=(t,r,i=!1)=>{if(e.excluded?.(t,r)||(n.sample(t,r,a),!i&&a.trackDistanceM<a.trailHalfWidthM+4.6+2.5)||f_(n,t,r,a.heightM)>.03||Gg(n,t,r,3.3)||n.waterways&&(n.waterways.streamCap(t,r,0,o),o.streamDistanceM<o.streamHalfBedM+4))return!1;let s=d.get(L_(Math.floor(t/32),Math.floor(r/32)));if(s)for(let e of s){let n=e.x-t,i=e.z-r;if(n*n+i*i<e.r*e.r)return!1}return!0},g=(e,t)=>{for(let n=0;n<e.xs.length;n++){let r=e.lats[n];if(Math.abs(r)<c+.5){if(m(e.xs[n],e.zs[n]))return!1;continue}let i=Math.min(n+1,e.xs.length-1),a=Math.max(i-1,0),o=e.xs[i]-e.xs[a],s=e.zs[i]-e.zs[a],u=Math.hypot(o,s)||1,d=-s/u*A_,f=o/u*A_,p=t&&Math.abs(r)<l+4;for(let t of[0,-1,1])if(!h(e.xs[n]+d*t,e.zs[n]+f*t,p))return!1}return!0},_=(e,t)=>n.heightAt(e,t),v=(e,t,n,r,i=0)=>{let a=n?e.length+1:e.length,o=NaN,s=!1;for(let n=0;n<a;n++){let a=n%e.length;if(r&&Math.abs(r[a])<i){s=!0;continue}let c=_(e[a],t[a]),l=r!==void 0&&Math.abs(r[a])<14,u=s?1.5:l?1.1:.45;if(!Number.isNaN(o)&&Math.abs(c-o)>u)return!1;o=c,s=!1}return!0},y=(e,n)=>{if(e<450||n>r-450)return!1;for(let r=e;r<=n;r+=10)if(Math.abs(t.gradientAt(r))>.12)return!1;return!0},b=[],x=[],S=[],C=(e,n,r=x)=>r.every(r=>Math.abs(O_(t,r,e))>=n),w=(e,t,n,r,a,o=!1)=>{let s=b.filter(t=>t.mode===e).length+1,c={parallel:`spar`,yield:`glanta`,crossing:`korsning`,far:`slinga`},l=r[0]??0,d=r[r.length-1]??0;b.push({id:`pistmaskin-${c[e]}-${s}`,type:`groomer`,mode:e,sM:t,aheadM:o?400:-l+650,behindM:o?900:d+250,...o?{far:!0}:{},...n,closed:e===`far`,loopLengthM:u,keyRelM:r,keyUM:a,speedMps:e===`far`?2.8:0,phaseM:e===`far`?i.range(0,n.xs.length*2):0}),(o?S:x).push(t)},T=e=>(e.xs.length-1)*2,E=[];for(let e=700;e<r-450;e+=20){if(!y(e-60,e+60)||t.sections.some(t=>Math.abs(t.fromM-e)<120||Math.abs(t.toM-e)<120))continue;t.sampleAt(e,s);let r=s.position.x,o=s.position.z,l=s.position.y,u={x:0,z:0};t.positionXZ(e-250,u);let d=t.heightAt(e-250)+1.8,f=!0;for(let e=.04;e<.97&&f;e+=.04){let t=u.x+(r-u.x)*e,i=u.z+(o-u.z)*e;n.sample(t,i,a),(a.heightM>d+(l+2.5-d)*e-.3||a.trackDistanceM>a.trailHalfWidthM+3&&f_(n,t,i,a.heightM)>.05)&&(f=!1)}if(f)for(let n of[-1,1]){let r=z_(t,e,n);v(r.xs,r.zs,!1,r.lats,c+3)&&g(r,!0)&&E.push({sM:e,side:n,score:i.next()})}}E.sort((e,t)=>e.score-t.score);let D=r>12e3?2:1;for(let e of E){if(b.filter(e=>e.mode===`crossing`).length>=D)break;if(!C(e.sM,1e3))continue;let n=z_(t,e.sM,e.side);w(`crossing`,e.sM,n,P_,[0,T(n)])}let O=Math.floor(r/10),k=Math.max(1,Math.min(3,Math.floor(r/4e3))),A=[];for(let e of j_)if(!(e<l))for(let n of[-1,1]){let a=new Uint8Array(O);for(let i=0;i<O;i++){let o=i*10;if(o<450||o>r-450)continue;t.sampleAt(o,s);let c=s.position.x+s.right.x*n*e,l=s.position.z+s.right.z*n*e;Math.abs(_(c,l)-s.position.y)>3||h(c,l)&&(a[i]=1)}let o=0;for(let t=0;t<O;t++){if(o=a[t]?o+1:0,o<35)continue;let r=(t-17)*10;y(r-170,r+170)&&A.push({sM:r,side:n,offsetM:e,score:e+i.next()*2})}}A.sort((e,t)=>e.score-t.score);for(let e of A){if(b.filter(e=>e.mode===`parallel`).length>=k)break;if(!C(e.sM,1500))continue;let n=B_(t,e.sM+170,e.sM-170,()=>e.side*e.offsetM);if(!v(n.xs,n.zs,!1)||!g(n,!1))continue;let r=T(n),i=r/2/.6;w(`parallel`,e.sM,n,[-i,i],[0,r])}let j=Math.max(1,Math.min(2,Math.floor(r/3e3)))-+(b.length>0),ee=[];for(let e=690;e<r-450-240&&!(j<=0);e+=20){t.sampleAt(e,s);for(let t of M_)for(let n of[-1,1]){let r=s.position.x+s.right.x*n*t,a=s.position.z+s.right.z*n*t;Math.abs(_(r,a)-s.position.y)>1.5||!h(r,a,!0)||ee.push({sM:e,side:n,offsetM:t,score:t+i.next()*4})}}ee.sort((e,t)=>e.score-t.score);let te=0;for(let e of ee){if(te>=j)break;if(!C(e.sM,1200)||!y(e.sM-240,e.sM+240))continue;let n=e.sM-240,r=e.sM+240;if(t.sections.some(e=>r>e.fromM-50&&n<e.toM+50))continue;let i=B_(t,e.sM+240,e.sM-240,t=>{let n=Math.abs(t-e.sM),r=Math.min(1,Math.max(0,(n-6)/28));return e.side*e.offsetM*(1-r*r*(3-2*r))});if(!v(i.xs,i.zs,!1)||!g(i,!0))continue;let a=0;for(let t=0;t<i.ss.length;t++)Math.abs(i.ss[t]-e.sM)<Math.abs(i.ss[a]-e.sM)&&(a=t);let o=a*2;w(`yield`,e.sM,i,N_,[0,o,o,T(i)]),te++}let ne=[],M=U();for(let e=450;e<r-450;e+=100){t.sampleAt(e,M);let r=M.position.y+1.8,o=!1;for(let t of F_)for(let s of I_){if(o)break;let c=Math.cos(s),l=Math.sin(s),u=M.tangent.x*c-M.tangent.z*l,d=M.tangent.x*l+M.tangent.z*c,f=M.position.x+u*t,p=M.position.z+d*t;if(!h(f,p)||a.trackDistanceM<60)continue;let m=V_(f,p,-d,u),g=!0;for(let e=0;e<m.xs.length&&g;e+=5)g=h(m.xs[e],m.zs[e])&&a.trackDistanceM>30;if(!g||!v(m.xs,m.zs,!0))continue;let y=_(f,p)+2.5,b=!0;for(let e=.04;e<.96&&b;e+=.04){let i=M.position.x+u*t*e,o=M.position.z+d*t*e;n.sample(i,o,a);let s=r+(y-r)*e;(a.heightM>s-.3||a.trackDistanceM>10&&f_(n,i,o,a.heightM)>.05)&&(b=!1)}b&&(ne.push({sM:e,cx:f,cz:p,ax:-d,az:u,score:t/200+Math.abs(s)+i.next()}),o=!0)}}ne.sort((e,t)=>e.score-t.score);let re=r>8e3?2:1,ie=0;for(let e of ne){if(ie>=re)break;if(!C(e.sM,2e3,S))continue;let t=V_(e.cx,e.cz,e.ax,e.az);w(`far`,e.sM,{...t,ss:t.xs.map(()=>e.sM),lats:t.xs.map(()=>1/0)},[],[],!0),ie++}return b.sort((e,t)=>e.sM-t.sM)}function z_(e,t,n){let r=U();e.sampleAt(t,r);let i={xs:[],zs:[],ss:[],lats:[]};for(let e=0;e*2<=120;e++){let a=n*(-40+e*2);i.xs.push(r.position.x+r.right.x*a),i.zs.push(r.position.z+r.right.z*a),i.ss.push(t),i.lats.push(a)}return i}function B_(e,t,n,r){let i=U(),a=Math.sign(n-t),o=[];for(let s=t;a>0?s<=n:s>=n;s+=a*.5){e.sampleAt(e.wrap(s),i);let t=r(s);o.push({x:i.position.x+i.right.x*t,z:i.position.z+i.right.z*t,s,lat:t})}let s={xs:[o[0].x],zs:[o[0].z],ss:[o[0].s],lats:[o[0].lat]},c=0;for(let e=1;e<o.length;e++){let t=o[e-1],n=o[e],r=Math.hypot(n.x-t.x,n.z-t.z);if(r<=0)continue;let i=0;for(;c+(r-i)>=2;){i+=2-c,c=0;let e=i/r;s.xs.push(t.x+(n.x-t.x)*e),s.zs.push(t.z+(n.z-t.z)*e),s.ss.push(t.s+(n.s-t.s)*e),s.lats.push(t.lat+(n.lat-t.lat)*e)}c+=r-i}return s}function V_(e,t,n,r){let i=Math.hypot(n,r)||1,a=n/i,o=r/i,s=-o,c=a,l=Math.PI*14,u=280+2*l,d=Math.round(u/2),f=[],p=[];for(let n=0;n<d;n++){let r=n/d*u,i,m;if(r<140)i=-70+r,m=-14;else if((r-=140)<l){let e=-Math.PI/2+r/14;i=70+Math.cos(e)*14,m=Math.sin(e)*14}else if((r-=l)<140)i=70-r,m=14;else{r-=140;let e=Math.PI/2+r/14;i=-70+Math.cos(e)*14,m=Math.sin(e)*14}f.push(e+a*i+s*m),p.push(t+o*i+c*m)}return{xs:f,zs:p}}let H_=[20,24,17,28];function U_(e){let{route:t,world:n,setPieces:r}=e,i=W(e.seed,`event:icefisher`),a=U(),o=qd(),s=[];for(let e=0;e<t.lengthM;e+=10){t.sampleAt(e,a);let c=i.next()<.5?-1:1;for(let t of H_){let l=t*c,u=a.position.x+a.right.x*l,d=a.position.z+a.right.z*l;if(n.sampleRegions(u,d,o).iceEdgeM>-10||n.approxTrackDistance(u,d)<15||r.some(e=>Math.hypot(e.x-u,e.z-d)<Math.max(e.radiusM,1)+6))continue;let f=Math.atan2(a.right.x*c,a.right.z*c),p=(i.next()<.5?1:-1)*Math.PI*.5;s.push({id:``,type:`icefisher`,sM:e,aheadM:450,behindM:300,x:u,z:d,yaw:f+p+i.range(-.5,.5),lateralM:l,phase:i.next(),seed:i.next()});break}}let c=tg(i,s,{min:1,max:3,spacingM:700,...t.loop?{loopLengthM:t.lengthM}:{}});return c.forEach((e,t)=>e.id=`pimplare-${t}`),c}let W_=[2.2,2.6],G_=[10,13,16],K_=1.1,q_=.7,J_=1.7,Y_=(e,t)=>e*100003+t;function X_(e){let{route:t,world:n}=e,r=t.lengthM;if(r<1420)return[];let i=W(e.seed,`event:snowmobile`),a=wp(),o=_p(),s=U(),c=t.widthM/2+J_+1+1,l=/* @__PURE__ */ new Map,u=(e,t,n)=>{let r=Math.ceil(n/32),i=Math.floor(e/32),a=Math.floor(t/32);for(let o=i-r;o<=i+r;o++)for(let i=a-r;i<=a+r;i++){let r=Y_(o,i),a=l.get(r);a?a.push({x:e,z:t,r:n}):l.set(r,[{x:e,z:t,r:n}])}};for(let t of e.landmarks)u(t.x,t.z,Math.max(t.footprintM,1)+5+q_);for(let t of e.setPieces)u(t.x,t.z,Math.max(t.radiusM,1.5)+5+q_);for(let t of e.keepOut??[])u(t.x,t.z,t.radiusM+J_+2);let d=(t,r)=>{if(e.excluded?.(t,r)||(n.sample(t,r,a),a.trackDistanceM<a.trailHalfWidthM+1.7+2.5)||f_(n,t,r,a.heightM)>.03||Gg(n,t,r,1.7)||n.waterways&&(n.waterways.streamCap(t,r,0,o),o.streamDistanceM<o.streamHalfBedM+4))return!1;let i=l.get(Y_(Math.floor(t/32),Math.floor(r/32)));if(i)for(let e of i){let n=e.x-t,i=e.z-r;if(n*n+i*i<e.r*e.r)return!1}return!0},f=Math.floor(r/10),p=[];for(let e of G_)if(!(e-K_<c))for(let a of[-1,1]){let o=new Uint8Array(f),c=NaN;for(let i=0;i<f;i++){let l=i*10;if(l<450||l>r-450){c=NaN;continue}t.sampleAt(l,s);let u=s.position.x+s.right.x*a*e,f=s.position.z+s.right.z*a*e,p=n.heightAt(u,f)-s.position.y,m=Math.abs(p)<=4,h=Number.isNaN(c)||Math.abs(p-c)<=1;c=p,!m||!h||Math.abs(s.gradient)>.14||d(u,f)&&(o[i]=1)}let l=0;for(let t=0;t<f;t++){if(l=o[t]?l+1:0,l<53)continue;let n=(t-26)*10;p.push({sM:n,side:a,offsetM:e,score:e+i.next()*2})}}p.sort((e,t)=>e.score-t.score);let m=/* @__PURE__ */ new Map;for(let e of p){let t=Math.round(e.sM/40);m.has(t)||m.set(t,e)}return tg(i,[...m.values()].sort((e,t)=>e.sM-t.sM),{min:0,max:2,spacingM:3200,...t.loop?{loopLengthM:r}:{}}).map((e,n)=>{let r=i.next()<.5?1:-1,a=W_[i.int(0,W_.length-1)],o=[],c=[],l=[],u=[],d=i.range(0,Math.PI*2);for(let n=0;n<=65;n++){let r=e.sM-260+n*8;t.sampleAt(t.wrap(r),s);let i=e.side*(e.offsetM+K_*Math.sin(r%1e6/52*Math.PI*2+d));o.push(s.position.x+s.right.x*i),c.push(s.position.z+s.right.z*i),l.push(t.wrap(r)),u.push(i)}return{id:`skoter-${n}`,type:`snowmobile`,sM:e.sM,aheadM:260/a+20,behindM:260/a+20,side:e.side,offsetM:e.offsetM,dir:r,ratio:a,xs:o,zs:c,ss:l,lats:u}})}let Z_=2.5;function Q_(e){let{route:t,world:n}=e,r=W(e.seed,`event:treesnow`),i=n.profile.vegetation.trees,a=i.map(e=>e.assetId.startsWith(`spruce`)&&e.role!==`small`);if(!a.some(Boolean))return[];let o=n.profile.vegetation.treeClearanceM,s=t.widthM/2,c=Pg(n),l=U(),u=[],d=/* @__PURE__ */ new Map,f=Math.max(330,t.lengthM/12),p=(e,t)=>Math.floor((e-t)/128),m=(e,t)=>p(e-41,c.originX)===p(e+41,c.originX)&&p(t-41,c.originZ)===p(t+41,c.originZ);for(let e=f/2;e<t.lengthM;e+=f){let n=Math.min(Math.max(e+r.range(-.3,.3)*f,0),t.lengthM-1),i=n;for(let e=0;e<=80;e+=10){if(t.sampleAt(t.wrap(n+e),l),m(l.position.x,l.position.z)){i=t.wrap(n+e);break}if(t.sampleAt(t.wrap(n-e),l),m(l.position.x,l.position.z)){i=t.wrap(n-e);break}}t.sampleAt(i,l);let a={sM:i,x:l.position.x,z:l.position.z,tx:l.tangent.x,tz:l.tangent.z,rx:l.right.x,rz:l.right.z,best:null,bestGap:1/0};u.push(a);let o=Math.floor((a.x-41-c.originX)/128),s=Math.floor((a.x+41-c.originX)/128),p=Math.floor((a.z-41-c.originZ)/128),h=Math.floor((a.z+41-c.originZ)/128);for(let e=o;e<=s;e++)for(let t=p;t<=h;t++){let n=`${e}:${t}`,r=d.get(n);r?r.push(a):d.set(n,[a])}}let h=s+o+Math.min(...i.map(e=>e.crownRadiusM))*.5,g=(e,t,n,r=16)=>{let i=t-e.x,a=n-e.z,o=Math.abs(i*e.rx+a*e.rz);return Math.abs(i*e.tx+a*e.tz)<=25&&o<=Math.min(r,16)&&o>=h};for(let[e,r]of d){let[l,u]=e.split(`:`).map(Number),d=D_(n,c,{ix:l,iz:u},(e,t,n,c)=>{if(!a[n])return!1;let l=i[n];if(l.heightM*c<7)return!1;let u=s+o+l.crownRadiusM*c+Z_;return r.some(n=>g(n,e,t,u))});for(let e=0;e<d.count;e++){let c=d.kinds[e];if(!a[c])continue;let l=e*7,u=d.instances[l],f=d.instances[l+2],p=d.instances[l+4],m=i[c],h=m.heightM*d.variants[e*3];if(h<7)continue;let _=m.crownRadiusM*p;for(let e of r){if(!g(e,u,f))continue;let r=u-e.x,i=f-e.z,a=r*e.rx+i*e.rz;if(n.approxTrackDistance(u,f)<Math.abs(a)-2)continue;let c=Math.abs(a)-s-_-o;if(c>Z_||c>=e.bestGap)continue;let p=Math.sign(a)||1;e.bestGap=c,e.best={id:``,type:`treesnow`,sM:t.wrap(e.sM+r*e.tx+i*e.tz),aheadM:70,behindM:30,x:u,y:d.instances[l+1],z:f,heightM:h,crownM:_,dirX:-e.rx*p,dirZ:-e.rz*p,lateralM:a,offsetS:0}}}}let _=[];for(let e of u)e.best&&(r.next()>=.75||(e.best.id=`snogran-${_.length}`,e.best.offsetS=r.range(0,9),_.push(e.best)));return _}function $_(e,t){return{world:e,route:t,setPieces:Zm(e),gates:Hc(t,e.landmarks),lamps:Nm(e),inTown:(t,n)=>nm(e,t,n),groundAt:(t,n)=>e.heightAt(t,n)}}function ev(e,t,n){return tv(e,t,n)}function tv(e,t,n){let{world:r,route:i,setPieces:a,inTown:o,groundAt:s}=e,{seed:c,keepOut:l}=n,u=r.profile.events;switch(t){case`crowd`:return eg({route:i,landmarks:[...r.landmarks,...e.gates],setPieces:a,heightAt:s,seed:c,quality:n.quality,timeOfDay:n.timeOfDay,trails:r.trails,excluded:o,lamps:e.lamps,towns:r.regions?.definition.towns??[]});case`wildlife`:return ag({route:i,setPieces:a,heightAt:s,seed:c,quality:n.quality});case`groomers`:return u.includes(`groomer`)?R_({route:i,world:r,landmarks:r.landmarks,setPieces:a,seed:c,...l?{keepOut:l}:{},excluded:o}):[];case`iceFishers`:return u.includes(`icefisher`)?U_({route:i,world:r,setPieces:a,seed:c}):[];case`dogPulkas`:return u.includes(`dogpulka`)?og({route:i,setPieces:a,heightAt:s,seed:c,excluded:o}):[];case`treeSnow`:return u.includes(`treesnow`)?Q_({route:i,world:r,seed:c}):[];case`elks`:return u.includes(`elk`)?k_({route:i,world:r,heightAt:s,setPieces:a,seed:c,excluded:o}):[];case`snowmobiles`:return u.includes(`snowmobile`)?X_({route:i,world:r,landmarks:r.landmarks,setPieces:a,seed:c,...l?{keepOut:l}:{},excluded:o}):[]}}let nv=[246,248,251],rv=[168,178,206],iv=[150,172,160],av=[96,116,122],ov=[164,166,172],sv=[102,104,120],cv=[214,232,244],lv=[160,190,214],uv=40*Math.PI/180,dv=-Math.cos(uv)*Math.SQRT1_2,fv=Math.sin(uv),pv=-Math.cos(uv)*Math.SQRT1_2,mv=2.5;function hv(e,t,n){return e+(t-e)*n}function gv(e,t,n,r,i){if(!(i<=0))for(let a=0;a<3;a++)e[a]=hv(e[a],hv(t[a],n[a],r),i)}var _v=class{grid;world;contourM;point=wp();weights=/* @__PURE__ */ new Float32Array(9);color=/* @__PURE__ */ new Float64Array(3);blurred=/* @__PURE__ */ new Float64Array(3);trackDistance;trailHalf;nearTrack;materials;lit;row=0;constructor(e,t={}){this.world=e,this.contourM=t.contourIntervalM??25;let n=t.bounds??e.bounds,r=Math.max(t.maxCells??384,2),i=Math.max(n.maxX-n.minX,n.maxZ-n.minZ)/r,a=Math.max(Math.ceil((n.maxX-n.minX)/i),2),o=Math.max(Math.ceil((n.maxZ-n.minZ)/i),2),s=a*o;this.grid={worldId:e.id,minX:n.minX,minZ:n.minZ,cellM:i,cols:a,rows:o,heights:new Float32Array(s),rgba:new Uint8ClampedArray(s*4)},this.trackDistance=new Float32Array(s),this.trailHalf=new Float32Array(s),this.nearTrack=new Uint8Array(s),this.materials=new Float32Array(s*3),this.lit=new Float32Array(s)}get totalSteps(){return this.grid.rows*3}get done(){return this.row>=this.totalSteps}get progress(){return Math.min(this.row/this.totalSteps,1)}step(e){let t=this.grid.rows;for(let n=0;n<e&&!this.done;n++){let e=Math.floor(this.row/t),n=this.row-e*t;e===0?this.heightRow(n):e===1?this.materialRow(n):this.colorRow(n),this.row++}return this.done}finish(){return this.step(this.totalSteps),this.grid}heightRow(e){let{cols:t,minX:n,minZ:r,cellM:i,heights:a}=this.grid,o=r+(e+.5)*i,s=this.point;for(let r=0;r<t;r++){let c=e*t+r;this.world.sample(n+(r+.5)*i,o,s),a[c]=s.heightM,this.trackDistance[c]=s.trackDistanceM,this.trailHalf[c]=s.trailHalfWidthM,this.nearTrack[c]=+!!s.nearTrack}}materialRow(e){let{cols:t,rows:n,minX:r,minZ:i,cellM:a,heights:o}=this.grid,s=i+(e+.5)*a,c=this.point,l=this.weights,u=e>0?-t:0,d=e<n-1?t:0,f=((u===0?0:1)+(d===0?0:1))*a;for(let n=0;n<t;n++){let i=e*t+n,p=n>0?-1:0,m=+(n<t-1),h=(m-p)*a,g=(o[i+m]-o[i+p])/h,_=(o[i+d]-o[i+u])/f;c.heightM=o[i],c.trackDistanceM=this.trackDistance[i],c.trailHalfWidthM=this.trailHalf[i],c.nearTrack=this.nearTrack[i]===1,jg(this.world,r+(n+.5)*a,s,c,Math.hypot(g,_),l,0);let v=i*3;this.materials[v]=l[1],this.materials[v+1]=l[2],this.materials[v+2]=l[3];let y=-g*mv,b=-_*mv,x=Math.hypot(y,1,b),S=(y*dv+fv+b*pv)/x/fv;this.lit[i]=G(.35,1.15,S)}}colorRow(e){let{cols:t,rows:n,heights:r,rgba:i}=this.grid,a=this.materials,o=this.blurred,s=e>0?-t:0,c=e<n-1?t:0,l=this.contourM;for(let n=0;n<t;n++){let u=e*t+n,d=n>0?-1:0,f=+(n<t-1);for(let e=0;e<3;e++){let t=0;for(let n=-1;n<=1;n++){let r=u+(n<0?s:n>0?c:0);t+=(n===0?2:1)*(a[(r+d)*3+e]+2*a[r*3+e]+a[(r+f)*3+e])}o[e]=t/16}let p=this.lit[u],m=this.color;m[0]=hv(rv[0],nv[0],p),m[1]=hv(rv[1],nv[1],p),m[2]=hv(rv[2],nv[2],p),gv(m,sv,ov,p,o[0]*.85),gv(m,lv,cv,p,o[1]),gv(m,av,iv,p,G(.1,.8,o[2])*.8);let h=m[0],g=m[1],_=m[2],v=r[u],y=Math.floor(v/l);(f!==0&&Math.floor(r[u+f]/l)!==y||c!==0&&Math.floor(r[u+c]/l)!==y)&&(h*=.86,g*=.87,_*=.9);let b=u*4;i[b]=h,i[b+1]=g,i[b+2]=_,i[b+3]=255}}};let vv=1500;function yv(e,t){let n=bv(e,t),r=n.next();for(;!r.done;)r=n.next();return r.value}function*bv(e,t){let n=Math.hypot(t[0],t[1])||1,r=t[0]/n,i=t[1]/n,a=e.fogBaseHeightM+220,o=e.bounds,s=[];for(let t=o.minZ-vv;t<=o.maxZ+vv;t+=40){for(let n=o.minX-vv;n<=o.maxX+vv;n+=40){let o=e.heightAt(n,t);if(o<a)continue;let c=e.heightAt(n-r*50,t-i*50),l=e.heightAt(n+r*50,t+i*50);o-c>7&&o-l>7&&s.push({x:n,y:o,z:t})}yield}s.sort((e,t)=>t.y-e.y||e.x-t.x||e.z-t.z);let c=[];for(let e of s){if(c.length/3>=180)break;let t=!0;for(let n=0;n<c.length&&t;n+=3){let r=c[n]-e.x,i=c[n+2]-e.z;t=r*r+i*i>=19600}t&&c.push(e.x,e.y,e.z)}return{crests:new Float32Array(c),count:c.length/3}}function xv(e){return e.landmarks.filter(e=>e.kind===`fence`||e.kind===`scoreboard`).map(e=>({x:e.x,z:e.z,radiusM:e.kind===`fence`?1.8:4}))}function Sv(e){let t=e.landmarks.filter(e=>e.footprintM>0);return(n,r)=>{let i=1;for(let e of t){let t=Math.hypot(n-e.x,r-e.z)-e.footprintM;t<45&&(i=Math.min(i,G(20,45,t)))}return i>0?i*f_(e,n,r,e.heightAt(n,r)):0}}function Cv(e){return{others:e.trails,keepClear:xv(e),litterAt:Sv(e)}}let wv=1.25;function Tv(e,t){return(e+4096)*8192+(t+4096)}function Ev(e){for(let t of um)for(let n of[t-dm,t+dm])if(Math.abs(e-n)<.08)return!0;return!1}function Dv(e,t,n,r,i){for(let a of e)if(a!==t&&a.mayBeWithin(n,r,a.widthM)&&(a.nearest(n,r,i,a.widthM),i.distanceM<a.widthM/2&&Ev(i.lateralM)))return!0;return!1}function Ov(e,t,n){let r=[],i=U(),a=mc();for(let o of e){let s=W(t,`twigs:${o.id}`),c=o.widthM/2-.15;for(let t=0;t<o.lengthM;t+=wv){let l=s.next(),u=s.range(-c,c),d=s.range(0,wv),f=s.range(0,Math.PI*2),p=s.range(.7,1.35);o.sampleAt(Math.min(t+d,o.lengthM),i);let m=n(i.position.x,i.position.z);if(l>=.3*m*m||Ev(u))continue;let h=i.position.x+i.right.x*u,g=i.position.z+i.right.z*u;Dv(e,o,h,g,a)||r.push(h,i.position.y,g,f,p)}}let o=Float32Array.from(r),s=o.length/5,c=/* @__PURE__ */ new Map;for(let e=0;e<s;e++){let t=Tv(Math.floor(o[e*5]/32),Math.floor(o[e*5+2]/32)),n=c.get(t);n||c.set(t,n=[]),n.push(e)}return{data:o,count:s,cells:c}}function kv(e,t){return{world:e,frame:t,bandOptions:Cv(e),plans:/* @__PURE__ */ new Map}}function Av(e,t){let n=e.plans.get(t.id);if(n)return n;let r=new Map(e.world.trails.map(e=>[e.id,e])),i=$_(e.world,Mc(e.world.id,t,r));return e.plans.set(t.id,i),i}function jv(e,t){let{world:n,frame:r}=e;switch(t.kind){case`terrain`:return Ig(n,r,t.spec);case`vegetation`:return D_(n,r,t.spec);case`band`:{let r=n.trails[t.trail],i=n.trails.slice(0,t.trail);return Tm(r,t.s0,t.s1,1,i,e.bandOptions)}case`crests`:return yv(n,t.wind);case`litter`:return Ov(n.trails,n.seed,Sv(n));case`plan`:return ev(Av(e,t.route),t.plan,t.params);case`minimap`:return new _v(n,{maxCells:t.maxCells}).finish()}}function Mv(e){let t=/* @__PURE__ */ new Set;for(let n of Object.values(e))ArrayBuffer.isView(n)&&n.buffer instanceof ArrayBuffer&&t.add(n.buffer);return[...t]}function Nv(e){let t=e.trails.map(e=>new hc(e));return new zp({id:e.id,seed:e.seed,trails:t,shapeTrails:t.filter(t=>e.shapeTrailIds.includes(t.id)),environment:e.environment,landmarks:e.landmarks,extraPadSites:e.extraPadSites,atmosphereZones:e.atmosphereZones,seams:e.seams,carveOnlyTrailIds:new Set(e.carveOnlyTrailIds),...e.bounds?{bounds:e.bounds}:{},...e.regions?{regions:e.regions}:{}})}let Pv=self,Fv=null;Pv.onmessage=e=>{let t=e.data;if(t.type===`init`){let e=Nv(t);Fv=kv(e,Pg(e))}else if(Fv)try{let e=jv(Fv,t.job),n={id:t.id,result:e};Pv.postMessage(n,Mv(e))}catch(e){let n={id:t.id,error:String(e)};Pv.postMessage(n)}}})();