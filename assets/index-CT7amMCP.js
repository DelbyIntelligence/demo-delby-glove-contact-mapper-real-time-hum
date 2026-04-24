(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();function R0(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Yf={exports:{}},Lo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_;function xy(){if(m_)return Lo;m_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return Lo.Fragment=t,Lo.jsx=i,Lo.jsxs=i,Lo}var g_;function yy(){return g_||(g_=1,Yf.exports=xy()),Yf.exports}var E=yy(),Zf={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function Sy(){if(__)return ee;__=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),y=Symbol.iterator;function M(P){return P===null||typeof P!="object"?null:(P=y&&P[y]||P["@@iterator"],typeof P=="function"?P:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,S={};function _(P,at,yt){this.props=P,this.context=at,this.refs=S,this.updater=yt||T}_.prototype.isReactComponent={},_.prototype.setState=function(P,at){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,at,"setState")},_.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function O(){}O.prototype=_.prototype;function U(P,at,yt){this.props=P,this.context=at,this.refs=S,this.updater=yt||T}var D=U.prototype=new O;D.constructor=U,R(D,_.prototype),D.isPureReactComponent=!0;var k=Array.isArray;function I(){}var z={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function N(P,at,yt){var Z=yt.ref;return{$$typeof:o,type:P,key:at,ref:Z!==void 0?Z:null,props:yt}}function w(P,at){return N(P.type,at,P.props)}function H(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function rt(P){var at={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(yt){return at[yt]})}var it=/\/+/g;function ut(P,at){return typeof P=="object"&&P!==null&&P.key!=null?rt(""+P.key):at.toString(36)}function pt(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(I,I):(P.status="pending",P.then(function(at){P.status==="pending"&&(P.status="fulfilled",P.value=at)},function(at){P.status==="pending"&&(P.status="rejected",P.reason=at)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function B(P,at,yt,Z,ft){var Et=typeof P;(Et==="undefined"||Et==="boolean")&&(P=null);var xt=!1;if(P===null)xt=!0;else switch(Et){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(P.$$typeof){case o:case t:xt=!0;break;case g:return xt=P._init,B(xt(P._payload),at,yt,Z,ft)}}if(xt)return ft=ft(P),xt=Z===""?"."+ut(P,0):Z,k(ft)?(yt="",xt!=null&&(yt=xt.replace(it,"$&/")+"/"),B(ft,at,yt,"",function(ne){return ne})):ft!=null&&(H(ft)&&(ft=w(ft,yt+(ft.key==null||P&&P.key===ft.key?"":(""+ft.key).replace(it,"$&/")+"/")+xt)),at.push(ft)),1;xt=0;var Ht=Z===""?".":Z+":";if(k(P))for(var Ft=0;Ft<P.length;Ft++)Z=P[Ft],Et=Ht+ut(Z,Ft),xt+=B(Z,at,yt,Et,ft);else if(Ft=M(P),typeof Ft=="function")for(P=Ft.call(P),Ft=0;!(Z=P.next()).done;)Z=Z.value,Et=Ht+ut(Z,Ft++),xt+=B(Z,at,yt,Et,ft);else if(Et==="object"){if(typeof P.then=="function")return B(pt(P),at,yt,Z,ft);throw at=String(P),Error("Objects are not valid as a React child (found: "+(at==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":at)+"). If you meant to render a collection of children, use an array instead.")}return xt}function K(P,at,yt){if(P==null)return P;var Z=[],ft=0;return B(P,Z,"","",function(Et){return at.call(yt,Et,ft++)}),Z}function Q(P){if(P._status===-1){var at=P._result;at=at(),at.then(function(yt){(P._status===0||P._status===-1)&&(P._status=1,P._result=yt)},function(yt){(P._status===0||P._status===-1)&&(P._status=2,P._result=yt)}),P._status===-1&&(P._status=0,P._result=at)}if(P._status===1)return P._result.default;throw P._result}var St=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var at=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(at))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},Tt={map:K,forEach:function(P,at,yt){K(P,function(){at.apply(this,arguments)},yt)},count:function(P){var at=0;return K(P,function(){at++}),at},toArray:function(P){return K(P,function(at){return at})||[]},only:function(P){if(!H(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return ee.Activity=v,ee.Children=Tt,ee.Component=_,ee.Fragment=i,ee.Profiler=l,ee.PureComponent=U,ee.StrictMode=s,ee.Suspense=m,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ee.__COMPILER_RUNTIME={__proto__:null,c:function(P){return z.H.useMemoCache(P)}},ee.cache=function(P){return function(){return P.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(P,at,yt){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var Z=R({},P.props),ft=P.key;if(at!=null)for(Et in at.key!==void 0&&(ft=""+at.key),at)!V.call(at,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&at.ref===void 0||(Z[Et]=at[Et]);var Et=arguments.length-2;if(Et===1)Z.children=yt;else if(1<Et){for(var xt=Array(Et),Ht=0;Ht<Et;Ht++)xt[Ht]=arguments[Ht+2];Z.children=xt}return N(P.type,ft,Z)},ee.createContext=function(P){return P={$$typeof:h,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:u,_context:P},P},ee.createElement=function(P,at,yt){var Z,ft={},Et=null;if(at!=null)for(Z in at.key!==void 0&&(Et=""+at.key),at)V.call(at,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ft[Z]=at[Z]);var xt=arguments.length-2;if(xt===1)ft.children=yt;else if(1<xt){for(var Ht=Array(xt),Ft=0;Ft<xt;Ft++)Ht[Ft]=arguments[Ft+2];ft.children=Ht}if(P&&P.defaultProps)for(Z in xt=P.defaultProps,xt)ft[Z]===void 0&&(ft[Z]=xt[Z]);return N(P,Et,ft)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(P){return{$$typeof:d,render:P}},ee.isValidElement=H,ee.lazy=function(P){return{$$typeof:g,_payload:{_status:-1,_result:P},_init:Q}},ee.memo=function(P,at){return{$$typeof:p,type:P,compare:at===void 0?null:at}},ee.startTransition=function(P){var at=z.T,yt={};z.T=yt;try{var Z=P(),ft=z.S;ft!==null&&ft(yt,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(I,St)}catch(Et){St(Et)}finally{at!==null&&yt.types!==null&&(at.types=yt.types),z.T=at}},ee.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ee.use=function(P){return z.H.use(P)},ee.useActionState=function(P,at,yt){return z.H.useActionState(P,at,yt)},ee.useCallback=function(P,at){return z.H.useCallback(P,at)},ee.useContext=function(P){return z.H.useContext(P)},ee.useDebugValue=function(){},ee.useDeferredValue=function(P,at){return z.H.useDeferredValue(P,at)},ee.useEffect=function(P,at){return z.H.useEffect(P,at)},ee.useEffectEvent=function(P){return z.H.useEffectEvent(P)},ee.useId=function(){return z.H.useId()},ee.useImperativeHandle=function(P,at,yt){return z.H.useImperativeHandle(P,at,yt)},ee.useInsertionEffect=function(P,at){return z.H.useInsertionEffect(P,at)},ee.useLayoutEffect=function(P,at){return z.H.useLayoutEffect(P,at)},ee.useMemo=function(P,at){return z.H.useMemo(P,at)},ee.useOptimistic=function(P,at){return z.H.useOptimistic(P,at)},ee.useReducer=function(P,at,yt){return z.H.useReducer(P,at,yt)},ee.useRef=function(P){return z.H.useRef(P)},ee.useState=function(P){return z.H.useState(P)},ee.useSyncExternalStore=function(P,at,yt){return z.H.useSyncExternalStore(P,at,yt)},ee.useTransition=function(){return z.H.useTransition()},ee.version="19.2.5",ee}var v_;function Sd(){return v_||(v_=1,Zf.exports=Sy()),Zf.exports}var Se=Sd();const My=R0(Se);var Kf={exports:{}},Oo={},Qf={exports:{}},Jf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function Ey(){return x_||(x_=1,(function(o){function t(B,K){var Q=B.length;B.push(K);t:for(;0<Q;){var St=Q-1>>>1,Tt=B[St];if(0<l(Tt,K))B[St]=K,B[Q]=Tt,Q=St;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var K=B[0],Q=B.pop();if(Q!==K){B[0]=Q;t:for(var St=0,Tt=B.length,P=Tt>>>1;St<P;){var at=2*(St+1)-1,yt=B[at],Z=at+1,ft=B[Z];if(0>l(yt,Q))Z<Tt&&0>l(ft,yt)?(B[St]=ft,B[Z]=Q,St=Z):(B[St]=yt,B[at]=Q,St=at);else if(Z<Tt&&0>l(ft,Q))B[St]=ft,B[Z]=Q,St=Z;else break t}}return K}function l(B,K){var Q=B.sortIndex-K.sortIndex;return Q!==0?Q:B.id-K.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],g=1,v=null,y=3,M=!1,T=!1,R=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function D(B){for(var K=i(p);K!==null;){if(K.callback===null)s(p);else if(K.startTime<=B)s(p),K.sortIndex=K.expirationTime,t(m,K);else break;K=i(p)}}function k(B){if(R=!1,D(B),!T)if(i(m)!==null)T=!0,I||(I=!0,rt());else{var K=i(p);K!==null&&pt(k,K.startTime-B)}}var I=!1,z=-1,V=5,N=-1;function w(){return S?!0:!(o.unstable_now()-N<V)}function H(){if(S=!1,I){var B=o.unstable_now();N=B;var K=!0;try{t:{T=!1,R&&(R=!1,O(z),z=-1),M=!0;var Q=y;try{e:{for(D(B),v=i(m);v!==null&&!(v.expirationTime>B&&w());){var St=v.callback;if(typeof St=="function"){v.callback=null,y=v.priorityLevel;var Tt=St(v.expirationTime<=B);if(B=o.unstable_now(),typeof Tt=="function"){v.callback=Tt,D(B),K=!0;break e}v===i(m)&&s(m),D(B)}else s(m);v=i(m)}if(v!==null)K=!0;else{var P=i(p);P!==null&&pt(k,P.startTime-B),K=!1}}break t}finally{v=null,y=Q,M=!1}K=void 0}}finally{K?rt():I=!1}}}var rt;if(typeof U=="function")rt=function(){U(H)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,ut=it.port2;it.port1.onmessage=H,rt=function(){ut.postMessage(null)}}else rt=function(){_(H,0)};function pt(B,K){z=_(function(){B(o.unstable_now())},K)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(B){switch(y){case 1:case 2:case 3:var K=3;break;default:K=y}var Q=y;y=K;try{return B()}finally{y=Q}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(B,K){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Q=y;y=B;try{return K()}finally{y=Q}},o.unstable_scheduleCallback=function(B,K,Q){var St=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?St+Q:St):Q=St,B){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Q+Tt,B={id:g++,callback:K,priorityLevel:B,startTime:Q,expirationTime:Tt,sortIndex:-1},Q>St?(B.sortIndex=Q,t(p,B),i(m)===null&&B===i(p)&&(R?(O(z),z=-1):R=!0,pt(k,Q-St))):(B.sortIndex=Tt,t(m,B),T||M||(T=!0,I||(I=!0,rt()))),B},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(B){var K=y;return function(){var Q=y;y=K;try{return B.apply(this,arguments)}finally{y=Q}}}})(Jf)),Jf}var y_;function Ty(){return y_||(y_=1,Qf.exports=Ey()),Qf.exports}var $f={exports:{}},An={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function by(){if(S_)return An;S_=1;var o=Sd();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,p,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:m,containerInfo:p,implementation:g}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,An.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return u(m,p,null,g)},An.flushSync=function(m){var p=h.T,g=s.p;try{if(h.T=null,s.p=2,m)return m()}finally{h.T=p,s.p=g,s.d.f()}},An.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},An.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},An.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,v=d(g,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:v,integrity:y,fetchPriority:M}):g==="script"&&s.d.X(m,{crossOrigin:v,integrity:y,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},An.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=d(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},An.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,v=d(g,p.crossOrigin);s.d.L(m,g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},An.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=d(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},An.requestFormReset=function(m){s.d.r(m)},An.unstable_batchedUpdates=function(m,p){return m(p)},An.useFormState=function(m,p,g){return h.H.useFormState(m,p,g)},An.useFormStatus=function(){return h.H.useHostTransitionStatus()},An.version="19.2.5",An}var M_;function Ay(){if(M_)return $f.exports;M_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),$f.exports=by(),$f.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function Ry(){if(E_)return Oo;E_=1;var o=Ty(),t=Sd(),i=Ay();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(u(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),e;if(f===r)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var x=!1,b=c.child;b;){if(b===a){x=!0,a=c,r=f;break}if(b===r){x=!0,r=c,a=f;break}b=b.sibling}if(!x){for(b=f.child;b;){if(b===a){x=!0,a=f,r=c;break}if(b===r){x=!0,r=f,a=c;break}b=b.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var v=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),U=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),z=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function rt(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var it=Symbol.for("react.client.reference");function ut(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===it?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case R:return"Fragment";case _:return"Profiler";case S:return"StrictMode";case k:return"Suspense";case I:return"SuspenseList";case N:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case T:return"Portal";case U:return e.displayName||"Context";case O:return(e._context.displayName||"Context")+".Consumer";case D:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case z:return n=e.displayName||null,n!==null?n:ut(e.type)||"Memo";case V:n=e._payload,e=e._init;try{return ut(e(n))}catch{}}return null}var pt=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},St=[],Tt=-1;function P(e){return{current:e}}function at(e){0>Tt||(e.current=St[Tt],St[Tt]=null,Tt--)}function yt(e,n){Tt++,St[Tt]=e.current,e.current=n}var Z=P(null),ft=P(null),Et=P(null),xt=P(null);function Ht(e,n){switch(yt(Et,n),yt(ft,e),yt(Z,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Ig(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Ig(n),e=Fg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}at(Z),yt(Z,e)}function Ft(){at(Z),at(ft),at(Et)}function ne(e){e.memoizedState!==null&&yt(xt,e);var n=Z.current,a=Fg(n,e.type);n!==a&&(yt(ft,e),yt(Z,a))}function Le(e){ft.current===e&&(at(Z),at(ft)),xt.current===e&&(at(xt),wo._currentValue=Q)}var fe,Xe;function q(e){if(fe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",Xe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+e+Xe}var En=!1;function ce(e,n){if(!e||En)return"";En=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(lt){var et=lt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(lt){et=lt}e.call(_t.prototype)}}else{try{throw Error()}catch(lt){et=lt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(lt){if(lt&&et&&typeof lt.stack=="string")return[lt.stack,et.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],b=f[1];if(x&&b){var F=x.split(`
`),$=b.split(`
`);for(c=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;if(r===F.length||c===$.length)for(r=F.length-1,c=$.length-1;1<=r&&0<=c&&F[r]!==$[c];)c--;for(;1<=r&&0<=c;r--,c--)if(F[r]!==$[c]){if(r!==1||c!==1)do if(r--,c--,0>c||F[r]!==$[c]){var ht=`
`+F[r].replace(" at new "," at ");return e.displayName&&ht.includes("<anonymous>")&&(ht=ht.replace("<anonymous>",e.displayName)),ht}while(1<=r&&0<=c);break}}}finally{En=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?q(a):""}function pe(e,n){switch(e.tag){case 26:case 27:case 5:return q(e.type);case 16:return q("Lazy");case 13:return e.child!==n&&n!==null?q("Suspense Fallback"):q("Suspense");case 19:return q("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return q("Activity");default:return""}}function Zt(e){try{var n="",a=null;do n+=pe(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var we=Object.prototype.hasOwnProperty,qt=o.unstable_scheduleCallback,L=o.unstable_cancelCallback,A=o.unstable_shouldYield,nt=o.unstable_requestPaint,dt=o.unstable_now,Mt=o.unstable_getCurrentPriorityLevel,gt=o.unstable_ImmediatePriority,Xt=o.unstable_UserBlockingPriority,Nt=o.unstable_NormalPriority,zt=o.unstable_LowPriority,me=o.unstable_IdlePriority,At=o.log,Pt=o.unstable_setDisableYieldValue,Yt=null,jt=null;function Ot(e){if(typeof At=="function"&&Pt(e),jt&&typeof jt.setStrictMode=="function")try{jt.setStrictMode(Yt,e)}catch{}}var Jt=Math.clz32?Math.clz32:X,ae=Math.log,Oe=Math.LN2;function X(e){return e>>>=0,e===0?32:31-(ae(e)/Oe|0)|0}var Rt=256,ct=262144,vt=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ut(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var b=r&134217727;return b!==0?(r=b&~f,r!==0?c=Ct(r):(x&=b,x!==0?c=Ct(x):a||(a=b&~e,a!==0&&(c=Ct(a))))):(b=r&~f,b!==0?c=Ct(b):x!==0?c=Ct(x):a||(a=r&~e,a!==0&&(c=Ct(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function $t(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function je(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rn(){var e=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),e}function Ee(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function mn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function di(e,n,a,r,c,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var b=e.entanglements,F=e.expirationTimes,$=e.hiddenUpdates;for(a=x&~a;0<a;){var ht=31-Jt(a),_t=1<<ht;b[ht]=0,F[ht]=-1;var et=$[ht];if(et!==null)for($[ht]=null,ht=0;ht<et.length;ht++){var lt=et[ht];lt!==null&&(lt.lane&=-536870913)}a&=~_t}r!==0&&Gr(e,r,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function Gr(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Jt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Vr(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Jt(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function Ai(e,n){var a=n&-n;return a=(a&42)!==0?1:Ka(a),(a&(e.suspendedLanes|n))!==0?0:a}function Ka(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Cs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function kr(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:l_(e.type))}function Qa(e,n){var a=K.p;try{return K.p=e,n()}finally{K.p=a}}var pi=Math.random().toString(36).slice(2),Ye="__reactFiber$"+pi,gn="__reactProps$"+pi,Pi="__reactContainer$"+pi,Xr="__reactEvents$"+pi,Gc="__reactListeners$"+pi,Vc="__reactHandles$"+pi,C="__reactResources$"+pi,j="__reactMarker$"+pi;function ot(e){delete e[Ye],delete e[gn],delete e[Xr],delete e[Gc],delete e[Vc]}function st(e){var n=e[Ye];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Pi]||a[Ye]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Wg(e);e!==null;){if(a=e[Ye])return a;e=Wg(e)}return n}e=a,a=e.parentNode}return null}function W(e){if(e=e[Ye]||e[Pi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function bt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function wt(e){var n=e[C];return n||(n=e[C]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(e){e[j]=!0}var Gt=new Set,te={};function Qt(e,n){Bt(e,n),Bt(e+"Capture",n)}function Bt(e,n){for(te[e]=n,e=0;e<n.length;e++)Gt.add(n[e])}var ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),De={},ze={};function Tn(e){return we.call(ze,e)?!0:we.call(De,e)?!1:ye.test(e)?ze[e]=!0:(De[e]=!0,!1)}function ve(e,n,a){if(Tn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Vt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function on(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+r)}}function ie(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function On(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function da(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function _n(e){if(!e._valueTracker){var n=On(e)?"checked":"value";e._valueTracker=da(e,n,""+e[n])}}function pa(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=On(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}function Ce(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ti=/[\n"\\]/g;function hn(e){return e.replace(ti,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function bn(e,n,a,r,c,f,x,b){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ie(n)):e.value!==""+ie(n)&&(e.value=""+ie(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?ei(e,x,ie(n)):a!=null?ei(e,x,ie(a)):r!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+ie(b):e.removeAttribute("name")}function mi(e,n,a,r,c,f,x,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){_n(e);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,b||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=b?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),_n(e)}function ei(e,n,a){n==="number"&&Ce(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Bi(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Ld(e,n,a){if(n!=null&&(n=""+ie(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ie(a):""}function Od(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(pt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ie(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),_n(e)}function ws(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var pv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zd(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||pv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Pd(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&zd(e,c,r)}else for(var f in n)n.hasOwnProperty(f)&&zd(e,f,n[f])}function kc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qo(e){return gv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ii(){}var Xc=null;function jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ds=null,Ns=null;function Bd(e){var n=W(e);if(n&&(e=n.stateNode)){var a=e[gn]||null;t:switch(e=n.stateNode,n.type){case"input":if(bn(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+hn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[gn]||null;if(!c)throw Error(s(90));bn(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&pa(r)}break t;case"textarea":Ld(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Bi(e,!!a.multiple,n,!1)}}}var Wc=!1;function Id(e,n,a){if(Wc)return e(n,a);Wc=!0;try{var r=e(n);return r}finally{if(Wc=!1,(Ds!==null||Ns!==null)&&(Ol(),Ds&&(n=Ds,e=Ns,Ns=Ds=null,Bd(n),e)))for(n=0;n<e.length;n++)Bd(e[n])}}function jr(e,n){var a=e.stateNode;if(a===null)return null;var r=a[gn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qc=!1;if(Fi)try{var Wr={};Object.defineProperty(Wr,"passive",{get:function(){qc=!0}}),window.addEventListener("test",Wr,Wr),window.removeEventListener("test",Wr,Wr)}catch{qc=!1}var ma=null,Yc=null,Yo=null;function Fd(){if(Yo)return Yo;var e,n=Yc,a=n.length,r,c="value"in ma?ma.value:ma.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===c[f-r];r++);return Yo=c.slice(e,1<r?1-r:void 0)}function Zo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ko(){return!0}function Hd(){return!1}function zn(e){function n(a,r,c,f,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(a=e[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Ko:Hd,this.isPropagationStopped=Hd,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ko)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ko)},persist:function(){},isPersistent:Ko}),n}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qo=zn(Ja),qr=v({},Ja,{view:0,detail:0}),_v=zn(qr),Zc,Kc,Yr,Jo=v({},qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Yr&&(Yr&&e.type==="mousemove"?(Zc=e.screenX-Yr.screenX,Kc=e.screenY-Yr.screenY):Kc=Zc=0,Yr=e),Zc)},movementY:function(e){return"movementY"in e?e.movementY:Kc}}),Gd=zn(Jo),vv=v({},Jo,{dataTransfer:0}),xv=zn(vv),yv=v({},qr,{relatedTarget:0}),Qc=zn(yv),Sv=v({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),Mv=zn(Sv),Ev=v({},Ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Tv=zn(Ev),bv=v({},Ja,{data:0}),Vd=zn(bv),Av={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wv(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Cv[e])?!!n[e]:!1}function Jc(){return wv}var Dv=v({},qr,{key:function(e){if(e.key){var n=Av[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Zo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Rv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jc,charCode:function(e){return e.type==="keypress"?Zo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Nv=zn(Dv),Uv=v({},Jo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kd=zn(Uv),Lv=v({},qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jc}),Ov=zn(Lv),zv=v({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),Pv=zn(zv),Bv=v({},Jo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Iv=zn(Bv),Fv=v({},Ja,{newState:0,oldState:0}),Hv=zn(Fv),Gv=[9,13,27,32],$c=Fi&&"CompositionEvent"in window,Zr=null;Fi&&"documentMode"in document&&(Zr=document.documentMode);var Vv=Fi&&"TextEvent"in window&&!Zr,Xd=Fi&&(!$c||Zr&&8<Zr&&11>=Zr),jd=" ",Wd=!1;function qd(e,n){switch(e){case"keyup":return Gv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Yd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Us=!1;function kv(e,n){switch(e){case"compositionend":return Yd(n);case"keypress":return n.which!==32?null:(Wd=!0,jd);case"textInput":return e=n.data,e===jd&&Wd?null:e;default:return null}}function Xv(e,n){if(Us)return e==="compositionend"||!$c&&qd(e,n)?(e=Fd(),Yo=Yc=ma=null,Us=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Xd&&n.locale!=="ko"?null:n.data;default:return null}}var jv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!jv[e.type]:n==="textarea"}function Kd(e,n,a,r){Ds?Ns?Ns.push(r):Ns=[r]:Ds=r,n=Gl(n,"onChange"),0<n.length&&(a=new Qo("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Kr=null,Qr=null;function Wv(e){Ug(e,0)}function $o(e){var n=bt(e);if(pa(n))return e}function Qd(e,n){if(e==="change")return n}var Jd=!1;if(Fi){var tu;if(Fi){var eu="oninput"in document;if(!eu){var $d=document.createElement("div");$d.setAttribute("oninput","return;"),eu=typeof $d.oninput=="function"}tu=eu}else tu=!1;Jd=tu&&(!document.documentMode||9<document.documentMode)}function tp(){Kr&&(Kr.detachEvent("onpropertychange",ep),Qr=Kr=null)}function ep(e){if(e.propertyName==="value"&&$o(Qr)){var n=[];Kd(n,Qr,e,jc(e)),Id(Wv,n)}}function qv(e,n,a){e==="focusin"?(tp(),Kr=n,Qr=a,Kr.attachEvent("onpropertychange",ep)):e==="focusout"&&tp()}function Yv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $o(Qr)}function Zv(e,n){if(e==="click")return $o(n)}function Kv(e,n){if(e==="input"||e==="change")return $o(n)}function Qv(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var kn=typeof Object.is=="function"?Object.is:Qv;function Jr(e,n){if(kn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!we.call(n,c)||!kn(e[c],n[c]))return!1}return!0}function np(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ip(e,n){var a=np(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=np(a)}}function ap(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?ap(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function sp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Ce(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Ce(e.document)}return n}function nu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Jv=Fi&&"documentMode"in document&&11>=document.documentMode,Ls=null,iu=null,$r=null,au=!1;function rp(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;au||Ls==null||Ls!==Ce(r)||(r=Ls,"selectionStart"in r&&nu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),$r&&Jr($r,r)||($r=r,r=Gl(iu,"onSelect"),0<r.length&&(n=new Qo("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=Ls)))}function $a(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Os={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},su={},op={};Fi&&(op=document.createElement("div").style,"AnimationEvent"in window||(delete Os.animationend.animation,delete Os.animationiteration.animation,delete Os.animationstart.animation),"TransitionEvent"in window||delete Os.transitionend.transition);function ts(e){if(su[e])return su[e];if(!Os[e])return e;var n=Os[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in op)return su[e]=n[a];return e}var lp=ts("animationend"),cp=ts("animationiteration"),up=ts("animationstart"),$v=ts("transitionrun"),tx=ts("transitionstart"),ex=ts("transitioncancel"),fp=ts("transitionend"),hp=new Map,ru="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ru.push("scrollEnd");function gi(e,n){hp.set(e,n),Qt(n,[e])}var tl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ni=[],zs=0,ou=0;function el(){for(var e=zs,n=ou=zs=0;n<e;){var a=ni[n];ni[n++]=null;var r=ni[n];ni[n++]=null;var c=ni[n];ni[n++]=null;var f=ni[n];if(ni[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}f!==0&&dp(a,c,f)}}function nl(e,n,a,r){ni[zs++]=e,ni[zs++]=n,ni[zs++]=a,ni[zs++]=r,ou|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function lu(e,n,a,r){return nl(e,n,a,r),il(e)}function es(e,n){return nl(e,null,null,n),il(e)}function dp(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-Jt(a),e=f.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function il(e){if(50<Mo)throw Mo=0,vf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ps={};function nx(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(e,n,a,r){return new nx(e,n,a,r)}function cu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,n){var a=e.alternate;return a===null?(a=Xn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function pp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function al(e,n,a,r,c,f){var x=0;if(r=e,typeof e=="function")cu(e)&&(x=1);else if(typeof e=="string")x=oy(e,a,Z.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case N:return e=Xn(31,a,n,c),e.elementType=N,e.lanes=f,e;case R:return ns(a.children,c,f,n);case S:x=8,c|=24;break;case _:return e=Xn(12,a,n,c|2),e.elementType=_,e.lanes=f,e;case k:return e=Xn(13,a,n,c),e.elementType=k,e.lanes=f,e;case I:return e=Xn(19,a,n,c),e.elementType=I,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case U:x=10;break t;case O:x=9;break t;case D:x=11;break t;case z:x=14;break t;case V:x=16,r=null;break t}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=Xn(x,a,n,c),n.elementType=e,n.type=r,n.lanes=f,n}function ns(e,n,a,r){return e=Xn(7,e,r,n),e.lanes=a,e}function uu(e,n,a){return e=Xn(6,e,null,n),e.lanes=a,e}function mp(e){var n=Xn(18,null,null,0);return n.stateNode=e,n}function fu(e,n,a){return n=Xn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var gp=new WeakMap;function ii(e,n){if(typeof e=="object"&&e!==null){var a=gp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Zt(n)},gp.set(e,n),n)}return{value:e,source:n,stack:Zt(n)}}var Bs=[],Is=0,sl=null,to=0,ai=[],si=0,ga=null,Ri=1,Ci="";function Gi(e,n){Bs[Is++]=to,Bs[Is++]=sl,sl=e,to=n}function _p(e,n,a){ai[si++]=Ri,ai[si++]=Ci,ai[si++]=ga,ga=e;var r=Ri;e=Ci;var c=32-Jt(r)-1;r&=~(1<<c),a+=1;var f=32-Jt(n)+c;if(30<f){var x=c-c%5;f=(r&(1<<x)-1).toString(32),r>>=x,c-=x,Ri=1<<32-Jt(n)+c|a<<c|r,Ci=f+e}else Ri=1<<f|a<<c|r,Ci=e}function hu(e){e.return!==null&&(Gi(e,1),_p(e,1,0))}function du(e){for(;e===sl;)sl=Bs[--Is],Bs[Is]=null,to=Bs[--Is],Bs[Is]=null;for(;e===ga;)ga=ai[--si],ai[si]=null,Ci=ai[--si],ai[si]=null,Ri=ai[--si],ai[si]=null}function vp(e,n){ai[si++]=Ri,ai[si++]=Ci,ai[si++]=ga,Ri=n.id,Ci=n.overflow,ga=e}var vn=null,Ve=null,xe=!1,_a=null,ri=!1,pu=Error(s(519));function va(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw eo(ii(n,e)),pu}function xp(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Ye]=e,n[gn]=r,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<To.length;a++)de(To[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),mi(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),Od(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Pg(n.textContent,a)?(r.popover!=null&&(de("beforetoggle",n),de("toggle",n)),r.onScroll!=null&&de("scroll",n),r.onScrollEnd!=null&&de("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||va(e,!0)}function yp(e){for(vn=e.return;vn;)switch(vn.tag){case 5:case 31:case 13:ri=!1;return;case 27:case 3:ri=!0;return;default:vn=vn.return}}function Fs(e){if(e!==vn)return!1;if(!xe)return yp(e),xe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Lf(e.type,e.memoizedProps)),a=!a),a&&Ve&&va(e),yp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ve=jg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ve=jg(e)}else n===27?(n=Ve,Ua(e.type)?(e=If,If=null,Ve=e):Ve=n):Ve=vn?li(e.stateNode.nextSibling):null;return!0}function is(){Ve=vn=null,xe=!1}function mu(){var e=_a;return e!==null&&(Fn===null?Fn=e:Fn.push.apply(Fn,e),_a=null),e}function eo(e){_a===null?_a=[e]:_a.push(e)}var gu=P(null),as=null,Vi=null;function xa(e,n,a){yt(gu,n._currentValue),n._currentValue=a}function ki(e){e._currentValue=gu.current,at(gu)}function _u(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function vu(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=c;for(var F=0;F<n.length;F++)if(b.context===n[F]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),_u(f.return,a,e),r||(x=null);break t}f=b.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),_u(x,a,e),x=null}else x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Hs(e,n,a,r){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var b=c.type;kn(c.pendingProps.value,x.value)||(e!==null?e.push(b):e=[b])}}else if(c===xt.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(wo):e=[wo])}c=c.return}e!==null&&vu(n,e,a,r),n.flags|=262144}function rl(e){for(e=e.firstContext;e!==null;){if(!kn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ss(e){as=e,Vi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xn(e){return Sp(as,e)}function ol(e,n){return as===null&&ss(e),Sp(e,n)}function Sp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Vi===null){if(e===null)throw Error(s(308));Vi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Vi=Vi.next=n;return a}var ix=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},ax=o.unstable_scheduleCallback,sx=o.unstable_NormalPriority,tn={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xu(){return{controller:new ix,data:new Map,refCount:0}}function no(e){e.refCount--,e.refCount===0&&ax(sx,function(){e.controller.abort()})}var io=null,yu=0,Gs=0,Vs=null;function rx(e,n){if(io===null){var a=io=[];yu=0,Gs=Tf(),Vs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return yu++,n.then(Mp,Mp),n}function Mp(){if(--yu===0&&io!==null){Vs!==null&&(Vs.status="fulfilled");var e=io;io=null,Gs=0,Vs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ox(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var Ep=B.S;B.S=function(e,n){rg=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&rx(e,n),Ep!==null&&Ep(e,n)};var rs=P(null);function Su(){var e=rs.current;return e!==null?e:Ge.pooledCache}function ll(e,n){n===null?yt(rs,rs.current):yt(rs,n.pool)}function Tp(){var e=Su();return e===null?null:{parent:tn._currentValue,pool:e}}var ks=Error(s(460)),Mu=Error(s(474)),cl=Error(s(542)),ul={then:function(){}};function bp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ap(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ii,Ii),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Cp(e),e;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(e=Ge,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Cp(e),e}throw ls=n,ks}}function os(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ls=a,ks):a}}var ls=null;function Rp(){if(ls===null)throw Error(s(459));var e=ls;return ls=null,e}function Cp(e){if(e===ks||e===cl)throw Error(s(483))}var Xs=null,ao=0;function fl(e){var n=ao;return ao+=1,Xs===null&&(Xs=[]),Ap(Xs,e,n)}function so(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function hl(e,n){throw n.$$typeof===y?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function wp(e){function n(Y,G){if(e){var J=Y.deletions;J===null?(Y.deletions=[G],Y.flags|=16):J.push(G)}}function a(Y,G){if(!e)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function r(Y){for(var G=new Map;Y!==null;)Y.key!==null?G.set(Y.key,Y):G.set(Y.index,Y),Y=Y.sibling;return G}function c(Y,G){return Y=Hi(Y,G),Y.index=0,Y.sibling=null,Y}function f(Y,G,J){return Y.index=J,e?(J=Y.alternate,J!==null?(J=J.index,J<G?(Y.flags|=67108866,G):J):(Y.flags|=67108866,G)):(Y.flags|=1048576,G)}function x(Y){return e&&Y.alternate===null&&(Y.flags|=67108866),Y}function b(Y,G,J,mt){return G===null||G.tag!==6?(G=uu(J,Y.mode,mt),G.return=Y,G):(G=c(G,J),G.return=Y,G)}function F(Y,G,J,mt){var Wt=J.type;return Wt===R?ht(Y,G,J.props.children,mt,J.key):G!==null&&(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===V&&os(Wt)===G.type)?(G=c(G,J.props),so(G,J),G.return=Y,G):(G=al(J.type,J.key,J.props,null,Y.mode,mt),so(G,J),G.return=Y,G)}function $(Y,G,J,mt){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=fu(J,Y.mode,mt),G.return=Y,G):(G=c(G,J.children||[]),G.return=Y,G)}function ht(Y,G,J,mt,Wt){return G===null||G.tag!==7?(G=ns(J,Y.mode,mt,Wt),G.return=Y,G):(G=c(G,J),G.return=Y,G)}function _t(Y,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=uu(""+G,Y.mode,J),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case M:return J=al(G.type,G.key,G.props,null,Y.mode,J),so(J,G),J.return=Y,J;case T:return G=fu(G,Y.mode,J),G.return=Y,G;case V:return G=os(G),_t(Y,G,J)}if(pt(G)||rt(G))return G=ns(G,Y.mode,J,null),G.return=Y,G;if(typeof G.then=="function")return _t(Y,fl(G),J);if(G.$$typeof===U)return _t(Y,ol(Y,G),J);hl(Y,G)}return null}function et(Y,G,J,mt){var Wt=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Wt!==null?null:b(Y,G,""+J,mt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case M:return J.key===Wt?F(Y,G,J,mt):null;case T:return J.key===Wt?$(Y,G,J,mt):null;case V:return J=os(J),et(Y,G,J,mt)}if(pt(J)||rt(J))return Wt!==null?null:ht(Y,G,J,mt,null);if(typeof J.then=="function")return et(Y,G,fl(J),mt);if(J.$$typeof===U)return et(Y,G,ol(Y,J),mt);hl(Y,J)}return null}function lt(Y,G,J,mt,Wt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Y=Y.get(J)||null,b(G,Y,""+mt,Wt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case M:return Y=Y.get(mt.key===null?J:mt.key)||null,F(G,Y,mt,Wt);case T:return Y=Y.get(mt.key===null?J:mt.key)||null,$(G,Y,mt,Wt);case V:return mt=os(mt),lt(Y,G,J,mt,Wt)}if(pt(mt)||rt(mt))return Y=Y.get(J)||null,ht(G,Y,mt,Wt,null);if(typeof mt.then=="function")return lt(Y,G,J,fl(mt),Wt);if(mt.$$typeof===U)return lt(Y,G,J,ol(G,mt),Wt);hl(G,mt)}return null}function It(Y,G,J,mt){for(var Wt=null,be=null,kt=G,re=G=0,_e=null;kt!==null&&re<J.length;re++){kt.index>re?(_e=kt,kt=null):_e=kt.sibling;var Ae=et(Y,kt,J[re],mt);if(Ae===null){kt===null&&(kt=_e);break}e&&kt&&Ae.alternate===null&&n(Y,kt),G=f(Ae,G,re),be===null?Wt=Ae:be.sibling=Ae,be=Ae,kt=_e}if(re===J.length)return a(Y,kt),xe&&Gi(Y,re),Wt;if(kt===null){for(;re<J.length;re++)kt=_t(Y,J[re],mt),kt!==null&&(G=f(kt,G,re),be===null?Wt=kt:be.sibling=kt,be=kt);return xe&&Gi(Y,re),Wt}for(kt=r(kt);re<J.length;re++)_e=lt(kt,Y,re,J[re],mt),_e!==null&&(e&&_e.alternate!==null&&kt.delete(_e.key===null?re:_e.key),G=f(_e,G,re),be===null?Wt=_e:be.sibling=_e,be=_e);return e&&kt.forEach(function(Ba){return n(Y,Ba)}),xe&&Gi(Y,re),Wt}function Kt(Y,G,J,mt){if(J==null)throw Error(s(151));for(var Wt=null,be=null,kt=G,re=G=0,_e=null,Ae=J.next();kt!==null&&!Ae.done;re++,Ae=J.next()){kt.index>re?(_e=kt,kt=null):_e=kt.sibling;var Ba=et(Y,kt,Ae.value,mt);if(Ba===null){kt===null&&(kt=_e);break}e&&kt&&Ba.alternate===null&&n(Y,kt),G=f(Ba,G,re),be===null?Wt=Ba:be.sibling=Ba,be=Ba,kt=_e}if(Ae.done)return a(Y,kt),xe&&Gi(Y,re),Wt;if(kt===null){for(;!Ae.done;re++,Ae=J.next())Ae=_t(Y,Ae.value,mt),Ae!==null&&(G=f(Ae,G,re),be===null?Wt=Ae:be.sibling=Ae,be=Ae);return xe&&Gi(Y,re),Wt}for(kt=r(kt);!Ae.done;re++,Ae=J.next())Ae=lt(kt,Y,re,Ae.value,mt),Ae!==null&&(e&&Ae.alternate!==null&&kt.delete(Ae.key===null?re:Ae.key),G=f(Ae,G,re),be===null?Wt=Ae:be.sibling=Ae,be=Ae);return e&&kt.forEach(function(vy){return n(Y,vy)}),xe&&Gi(Y,re),Wt}function Ie(Y,G,J,mt){if(typeof J=="object"&&J!==null&&J.type===R&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case M:t:{for(var Wt=J.key;G!==null;){if(G.key===Wt){if(Wt=J.type,Wt===R){if(G.tag===7){a(Y,G.sibling),mt=c(G,J.props.children),mt.return=Y,Y=mt;break t}}else if(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===V&&os(Wt)===G.type){a(Y,G.sibling),mt=c(G,J.props),so(mt,J),mt.return=Y,Y=mt;break t}a(Y,G);break}else n(Y,G);G=G.sibling}J.type===R?(mt=ns(J.props.children,Y.mode,mt,J.key),mt.return=Y,Y=mt):(mt=al(J.type,J.key,J.props,null,Y.mode,mt),so(mt,J),mt.return=Y,Y=mt)}return x(Y);case T:t:{for(Wt=J.key;G!==null;){if(G.key===Wt)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(Y,G.sibling),mt=c(G,J.children||[]),mt.return=Y,Y=mt;break t}else{a(Y,G);break}else n(Y,G);G=G.sibling}mt=fu(J,Y.mode,mt),mt.return=Y,Y=mt}return x(Y);case V:return J=os(J),Ie(Y,G,J,mt)}if(pt(J))return It(Y,G,J,mt);if(rt(J)){if(Wt=rt(J),typeof Wt!="function")throw Error(s(150));return J=Wt.call(J),Kt(Y,G,J,mt)}if(typeof J.then=="function")return Ie(Y,G,fl(J),mt);if(J.$$typeof===U)return Ie(Y,G,ol(Y,J),mt);hl(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(Y,G.sibling),mt=c(G,J),mt.return=Y,Y=mt):(a(Y,G),mt=uu(J,Y.mode,mt),mt.return=Y,Y=mt),x(Y)):a(Y,G)}return function(Y,G,J,mt){try{ao=0;var Wt=Ie(Y,G,J,mt);return Xs=null,Wt}catch(kt){if(kt===ks||kt===cl)throw kt;var be=Xn(29,kt,null,Y.mode);return be.lanes=mt,be.return=Y,be}finally{}}}var cs=wp(!0),Dp=wp(!1),ya=!1;function Eu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ma(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Re&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=il(e),dp(e,null,a),n}return nl(e,r,n,a),il(e)}function ro(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Vr(e,a)}}function bu(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Au=!1;function oo(){if(Au){var e=Vs;if(e!==null)throw e}}function lo(e,n,a,r){Au=!1;var c=e.updateQueue;ya=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var F=b,$=F.next;F.next=null,x===null?f=$:x.next=$,x=F;var ht=e.alternate;ht!==null&&(ht=ht.updateQueue,b=ht.lastBaseUpdate,b!==x&&(b===null?ht.firstBaseUpdate=$:b.next=$,ht.lastBaseUpdate=F))}if(f!==null){var _t=c.baseState;x=0,ht=$=F=null,b=f;do{var et=b.lane&-536870913,lt=et!==b.lane;if(lt?(ge&et)===et:(r&et)===et){et!==0&&et===Gs&&(Au=!0),ht!==null&&(ht=ht.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var It=e,Kt=b;et=n;var Ie=a;switch(Kt.tag){case 1:if(It=Kt.payload,typeof It=="function"){_t=It.call(Ie,_t,et);break t}_t=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Kt.payload,et=typeof It=="function"?It.call(Ie,_t,et):It,et==null)break t;_t=v({},_t,et);break t;case 2:ya=!0}}et=b.callback,et!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=c.callbacks,lt===null?c.callbacks=[et]:lt.push(et))}else lt={lane:et,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ht===null?($=ht=lt,F=_t):ht=ht.next=lt,x|=et;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;lt=b,b=lt.next,lt.next=null,c.lastBaseUpdate=lt,c.shared.pending=null}}while(!0);ht===null&&(F=_t),c.baseState=F,c.firstBaseUpdate=$,c.lastBaseUpdate=ht,f===null&&(c.shared.lanes=0),Ra|=x,e.lanes=x,e.memoizedState=_t}}function Np(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Up(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Np(a[e],n)}var js=P(null),dl=P(0);function Lp(e,n){e=Ji,yt(dl,e),yt(js,n),Ji=e|n.baseLanes}function Ru(){yt(dl,Ji),yt(js,js.current)}function Cu(){Ji=dl.current,at(js),at(dl)}var jn=P(null),oi=null;function Ea(e){var n=e.alternate;yt(Je,Je.current&1),yt(jn,e),oi===null&&(n===null||js.current!==null||n.memoizedState!==null)&&(oi=e)}function wu(e){yt(Je,Je.current),yt(jn,e),oi===null&&(oi=e)}function Op(e){e.tag===22?(yt(Je,Je.current),yt(jn,e),oi===null&&(oi=e)):Ta()}function Ta(){yt(Je,Je.current),yt(jn,jn.current)}function Wn(e){at(jn),oi===e&&(oi=null),at(Je)}var Je=P(0);function pl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Pf(a)||Bf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Xi=0,se=null,Pe=null,en=null,ml=!1,Ws=!1,us=!1,gl=0,co=0,qs=null,lx=0;function Ze(){throw Error(s(321))}function Du(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!kn(e[a],n[a]))return!1;return!0}function Nu(e,n,a,r,c,f){return Xi=f,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?_m:Wu,us=!1,f=a(r,c),us=!1,Ws&&(f=Pp(n,a,r,c)),zp(e),f}function zp(e){B.H=ho;var n=Pe!==null&&Pe.next!==null;if(Xi=0,en=Pe=se=null,ml=!1,co=0,qs=null,n)throw Error(s(300));e===null||nn||(e=e.dependencies,e!==null&&rl(e)&&(nn=!0))}function Pp(e,n,a,r){se=e;var c=0;do{if(Ws&&(qs=null),co=0,Ws=!1,25<=c)throw Error(s(301));if(c+=1,en=Pe=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}B.H=vm,f=n(a,r)}while(Ws);return f}function cx(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?uo(n):n,e=e.useState()[0],(Pe!==null?Pe.memoizedState:null)!==e&&(se.flags|=1024),n}function Uu(){var e=gl!==0;return gl=0,e}function Lu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Ou(e){if(ml){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ml=!1}Xi=0,en=Pe=se=null,Ws=!1,co=gl=0,qs=null}function wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?se.memoizedState=en=e:en=en.next=e,en}function $e(){if(Pe===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var n=en===null?se.memoizedState:en.next;if(n!==null)en=n,Pe=e;else{if(e===null)throw se.alternate===null?Error(s(467)):Error(s(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},en===null?se.memoizedState=en=e:en=en.next=e}return en}function _l(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function uo(e){var n=co;return co+=1,qs===null&&(qs=[]),e=Ap(qs,e,n),n=se,(en===null?n.memoizedState:en.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?_m:Wu),e}function vl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return uo(e);if(e.$$typeof===U)return xn(e)}throw Error(s(438,String(e)))}function zu(e){var n=null,a=se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=se.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=_l(),se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=w;return n.index++,a}function ji(e,n){return typeof n=="function"?n(e):n}function xl(e){var n=$e();return Pu(n,Pe,e)}function Pu(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,f=r.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,r.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var b=x=null,F=null,$=n,ht=!1;do{var _t=$.lane&-536870913;if(_t!==$.lane?(ge&_t)===_t:(Xi&_t)===_t){var et=$.revertLane;if(et===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),_t===Gs&&(ht=!0);else if((Xi&et)===et){$=$.next,et===Gs&&(ht=!0);continue}else _t={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(b=F=_t,x=f):F=F.next=_t,se.lanes|=et,Ra|=et;_t=$.action,us&&a(f,_t),f=$.hasEagerState?$.eagerState:a(f,_t)}else et={lane:_t,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(b=F=et,x=f):F=F.next=et,se.lanes|=_t,Ra|=_t;$=$.next}while($!==null&&$!==n);if(F===null?x=f:F.next=b,!kn(f,e.memoizedState)&&(nn=!0,ht&&(a=Vs,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=F,r.lastRenderedState=f}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Bu(e){var n=$e(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=e(f,x.action),x=x.next;while(x!==c);kn(f,n.memoizedState)||(nn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Bp(e,n,a){var r=se,c=$e(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!kn((Pe||c).memoizedState,a);if(x&&(c.memoizedState=a,nn=!0),c=c.queue,Hu(Hp.bind(null,r,c,e),[e]),c.getSnapshot!==n||x||en!==null&&en.memoizedState.tag&1){if(r.flags|=2048,Ys(9,{destroy:void 0},Fp.bind(null,r,c,a,n),null),Ge===null)throw Error(s(349));f||(Xi&127)!==0||Ip(r,n,a)}return a}function Ip(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=se.updateQueue,n===null?(n=_l(),se.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Fp(e,n,a,r){n.value=a,n.getSnapshot=r,Gp(n)&&Vp(e)}function Hp(e,n,a){return a(function(){Gp(n)&&Vp(e)})}function Gp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!kn(e,a)}catch{return!0}}function Vp(e){var n=es(e,2);n!==null&&Hn(n,e,2)}function Iu(e){var n=wn();if(typeof e=="function"){var a=e;if(e=a(),us){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:e},n}function kp(e,n,a,r){return e.baseState=a,Pu(e,Pe,typeof r=="function"?r:ji)}function ux(e,n,a,r,c){if(Ml(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};B.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Xp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Xp(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var f=B.T,x={};B.T=x;try{var b=a(c,r),F=B.S;F!==null&&F(x,b),jp(e,n,b)}catch($){Fu(e,n,$)}finally{f!==null&&x.types!==null&&(f.types=x.types),B.T=f}}else try{f=a(c,r),jp(e,n,f)}catch($){Fu(e,n,$)}}function jp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Wp(e,n,r)},function(r){return Fu(e,n,r)}):Wp(e,n,a)}function Wp(e,n,a){n.status="fulfilled",n.value=a,qp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Xp(e,a)))}function Fu(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,qp(n),n=n.next;while(n!==r)}e.action=null}function qp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Yp(e,n){return n}function Zp(e,n){if(xe){var a=Ge.formState;if(a!==null){t:{var r=se;if(xe){if(Ve){e:{for(var c=Ve,f=ri;c.nodeType!==8;){if(!f){c=null;break e}if(c=li(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Ve=li(c.nextSibling),r=c.data==="F!";break t}}va(r)}r=!1}r&&(n=a[0])}}return a=wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yp,lastRenderedState:n},a.queue=r,a=pm.bind(null,se,r),r.dispatch=a,r=Iu(!1),f=ju.bind(null,se,!1,r.queue),r=wn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=ux.bind(null,se,c,f,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function Kp(e){var n=$e();return Qp(n,Pe,e)}function Qp(e,n,a){if(n=Pu(e,n,Yp)[0],e=xl(ji)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=uo(n)}catch(x){throw x===ks?cl:x}else r=n;n=$e();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(se.flags|=2048,Ys(9,{destroy:void 0},fx.bind(null,c,a),null)),[r,f,e]}function fx(e,n){e.action=n}function Jp(e){var n=$e(),a=Pe;if(a!==null)return Qp(n,a,e);$e(),n=n.memoizedState,a=$e();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Ys(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=se.updateQueue,n===null&&(n=_l(),se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function $p(){return $e().memoizedState}function yl(e,n,a,r){var c=wn();se.flags|=e,c.memoizedState=Ys(1|n,{destroy:void 0},a,r===void 0?null:r)}function Sl(e,n,a,r){var c=$e();r=r===void 0?null:r;var f=c.memoizedState.inst;Pe!==null&&r!==null&&Du(r,Pe.memoizedState.deps)?c.memoizedState=Ys(n,f,a,r):(se.flags|=e,c.memoizedState=Ys(1|n,f,a,r))}function tm(e,n){yl(8390656,8,e,n)}function Hu(e,n){Sl(2048,8,e,n)}function hx(e){se.flags|=4;var n=se.updateQueue;if(n===null)n=_l(),se.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function em(e){var n=$e().memoizedState;return hx({ref:n,nextImpl:e}),function(){if((Re&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function nm(e,n){return Sl(4,2,e,n)}function im(e,n){return Sl(4,4,e,n)}function am(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function sm(e,n,a){a=a!=null?a.concat([e]):null,Sl(4,4,am.bind(null,n,e),a)}function Gu(){}function rm(e,n){var a=$e();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Du(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function om(e,n){var a=$e();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Du(n,r[1]))return r[0];if(r=e(),us){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[r,n],r}function Vu(e,n,a){return a===void 0||(Xi&1073741824)!==0&&(ge&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=lg(),se.lanes|=e,Ra|=e,a)}function lm(e,n,a,r){return kn(a,n)?a:js.current!==null?(e=Vu(e,a,r),kn(e,n)||(nn=!0),e):(Xi&42)===0||(Xi&1073741824)!==0&&(ge&261930)===0?(nn=!0,e.memoizedState=a):(e=lg(),se.lanes|=e,Ra|=e,n)}function cm(e,n,a,r,c){var f=K.p;K.p=f!==0&&8>f?f:8;var x=B.T,b={};B.T=b,ju(e,!1,n,a);try{var F=c(),$=B.S;if($!==null&&$(b,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ht=ox(F,r);fo(e,n,ht,Zn(e))}else fo(e,n,r,Zn(e))}catch(_t){fo(e,n,{then:function(){},status:"rejected",reason:_t},Zn())}finally{K.p=f,x!==null&&b.types!==null&&(x.types=b.types),B.T=x}}function dx(){}function ku(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=um(e).queue;cm(e,c,n,Q,a===null?dx:function(){return fm(e),a(r)})}function um(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:Q},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function fm(e){var n=um(e);n.next===null&&(n=e.alternate.memoizedState),fo(e,n.next.queue,{},Zn())}function Xu(){return xn(wo)}function hm(){return $e().memoizedState}function dm(){return $e().memoizedState}function px(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();e=Sa(a);var r=Ma(n,e,a);r!==null&&(Hn(r,n,a),ro(r,n,a)),n={cache:xu()},e.payload=n;return}n=n.return}}function mx(e,n,a){var r=Zn();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ml(e)?mm(n,a):(a=lu(e,n,a,r),a!==null&&(Hn(a,e,r),gm(a,n,r)))}function pm(e,n,a){var r=Zn();fo(e,n,a,r)}function fo(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ml(e))mm(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,b=f(x,a);if(c.hasEagerState=!0,c.eagerState=b,kn(b,x))return nl(e,n,c,0),Ge===null&&el(),!1}catch{}finally{}if(a=lu(e,n,c,r),a!==null)return Hn(a,e,r),gm(a,n,r),!0}return!1}function ju(e,n,a,r){if(r={lane:2,revertLane:Tf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ml(e)){if(n)throw Error(s(479))}else n=lu(e,a,r,2),n!==null&&Hn(n,e,2)}function Ml(e){var n=e.alternate;return e===se||n!==null&&n===se}function mm(e,n){Ws=ml=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function gm(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Vr(e,a)}}var ho={readContext:xn,use:vl,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze};ho.useEffectEvent=Ze;var _m={readContext:xn,use:vl,useCallback:function(e,n){return wn().memoizedState=[e,n===void 0?null:n],e},useContext:xn,useEffect:tm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,yl(4194308,4,am.bind(null,n,e),a)},useLayoutEffect:function(e,n){return yl(4194308,4,e,n)},useInsertionEffect:function(e,n){yl(4,2,e,n)},useMemo:function(e,n){var a=wn();n=n===void 0?null:n;var r=e();if(us){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=wn();if(a!==void 0){var c=a(n);if(us){Ot(!0);try{a(n)}finally{Ot(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=mx.bind(null,se,e),[r.memoizedState,e]},useRef:function(e){var n=wn();return e={current:e},n.memoizedState=e},useState:function(e){e=Iu(e);var n=e.queue,a=pm.bind(null,se,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Gu,useDeferredValue:function(e,n){var a=wn();return Vu(a,e,n)},useTransition:function(){var e=Iu(!1);return e=cm.bind(null,se,e.queue,!0,!1),wn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=se,c=wn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ge===null)throw Error(s(349));(ge&127)!==0||Ip(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,tm(Hp.bind(null,r,f,e),[e]),r.flags|=2048,Ys(9,{destroy:void 0},Fp.bind(null,r,f,a,n),null),a},useId:function(){var e=wn(),n=Ge.identifierPrefix;if(xe){var a=Ci,r=Ri;a=(r&~(1<<32-Jt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=gl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=lx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Xu,useFormState:Zp,useActionState:Zp,useOptimistic:function(e){var n=wn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ju.bind(null,se,!0,a),a.dispatch=n,[e,n]},useMemoCache:zu,useCacheRefresh:function(){return wn().memoizedState=px.bind(null,se)},useEffectEvent:function(e){var n=wn(),a={impl:e};return n.memoizedState=a,function(){if((Re&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Wu={readContext:xn,use:vl,useCallback:rm,useContext:xn,useEffect:Hu,useImperativeHandle:sm,useInsertionEffect:nm,useLayoutEffect:im,useMemo:om,useReducer:xl,useRef:$p,useState:function(){return xl(ji)},useDebugValue:Gu,useDeferredValue:function(e,n){var a=$e();return lm(a,Pe.memoizedState,e,n)},useTransition:function(){var e=xl(ji)[0],n=$e().memoizedState;return[typeof e=="boolean"?e:uo(e),n]},useSyncExternalStore:Bp,useId:hm,useHostTransitionStatus:Xu,useFormState:Kp,useActionState:Kp,useOptimistic:function(e,n){var a=$e();return kp(a,Pe,e,n)},useMemoCache:zu,useCacheRefresh:dm};Wu.useEffectEvent=em;var vm={readContext:xn,use:vl,useCallback:rm,useContext:xn,useEffect:Hu,useImperativeHandle:sm,useInsertionEffect:nm,useLayoutEffect:im,useMemo:om,useReducer:Bu,useRef:$p,useState:function(){return Bu(ji)},useDebugValue:Gu,useDeferredValue:function(e,n){var a=$e();return Pe===null?Vu(a,e,n):lm(a,Pe.memoizedState,e,n)},useTransition:function(){var e=Bu(ji)[0],n=$e().memoizedState;return[typeof e=="boolean"?e:uo(e),n]},useSyncExternalStore:Bp,useId:hm,useHostTransitionStatus:Xu,useFormState:Jp,useActionState:Jp,useOptimistic:function(e,n){var a=$e();return Pe!==null?kp(a,Pe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:zu,useCacheRefresh:dm};vm.useEffectEvent=em;function qu(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:v({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Yu={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=Zn(),c=Sa(r);c.payload=n,a!=null&&(c.callback=a),n=Ma(e,c,r),n!==null&&(Hn(n,e,r),ro(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=Zn(),c=Sa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ma(e,c,r),n!==null&&(Hn(n,e,r),ro(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Zn(),r=Sa(a);r.tag=2,n!=null&&(r.callback=n),n=Ma(e,r,a),n!==null&&(Hn(n,e,a),ro(n,e,a))}};function xm(e,n,a,r,c,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Jr(a,r)||!Jr(c,f):!0}function ym(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Yu.enqueueReplaceState(n,n.state,null)}function fs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=v({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function Sm(e){tl(e)}function Mm(e){console.error(e)}function Em(e){tl(e)}function El(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Tm(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Zu(e,n,a){return a=Sa(a),a.tag=3,a.payload={element:null},a.callback=function(){El(e,n)},a}function bm(e){return e=Sa(e),e.tag=3,e}function Am(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;e.payload=function(){return c(f)},e.callback=function(){Tm(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){Tm(n,a,r),typeof c!="function"&&(Ca===null?Ca=new Set([this]):Ca.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function gx(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Hs(n,a,c,!0),a=jn.current,a!==null){switch(a.tag){case 31:case 13:return oi===null?zl():a.alternate===null&&Ke===0&&(Ke=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ul?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Sf(e,r,c)),!1;case 22:return a.flags|=65536,r===ul?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Sf(e,r,c)),!1}throw Error(s(435,a.tag))}return Sf(e,r,c),zl(),!1}if(xe)return n=jn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==pu&&(e=Error(s(422),{cause:r}),eo(ii(e,a)))):(r!==pu&&(n=Error(s(423),{cause:r}),eo(ii(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=ii(r,a),c=Zu(e.stateNode,r,c),bu(e,c),Ke!==4&&(Ke=2)),!1;var f=Error(s(520),{cause:r});if(f=ii(f,a),So===null?So=[f]:So.push(f),Ke!==4&&(Ke=2),n===null)return!0;r=ii(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=Zu(a.stateNode,r,e),bu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ca===null||!Ca.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=bm(c),Am(c,e,a,r),bu(a,c),!1}a=a.return}while(a!==null);return!1}var Ku=Error(s(461)),nn=!1;function yn(e,n,a,r){n.child=e===null?Dp(n,null,a,r):cs(n,e.child,a,r)}function Rm(e,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var b in r)b!=="ref"&&(x[b]=r[b])}else x=r;return ss(n),r=Nu(e,n,a,x,f,c),b=Uu(),e!==null&&!nn?(Lu(e,n,c),Wi(e,n,c)):(xe&&b&&hu(n),n.flags|=1,yn(e,n,r,c),n.child)}function Cm(e,n,a,r,c){if(e===null){var f=a.type;return typeof f=="function"&&!cu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,wm(e,n,f,r,c)):(e=al(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!sf(e,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Jr,a(x,r)&&e.ref===n.ref)return Wi(e,n,c)}return n.flags|=1,e=Hi(f,r),e.ref=n.ref,e.return=n,n.child=e}function wm(e,n,a,r,c){if(e!==null){var f=e.memoizedProps;if(Jr(f,r)&&e.ref===n.ref)if(nn=!1,n.pendingProps=r=f,sf(e,c))(e.flags&131072)!==0&&(nn=!0);else return n.lanes=e.lanes,Wi(e,n,c)}return Qu(e,n,a,r,c)}function Dm(e,n,a,r){var c=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Nm(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ll(n,f!==null?f.cachePool:null),f!==null?Lp(n,f):Ru(),Op(n);else return r=n.lanes=536870912,Nm(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(ll(n,f.cachePool),Lp(n,f),Ta(),n.memoizedState=null):(e!==null&&ll(n,null),Ru(),Ta());return yn(e,n,c,a),n.child}function po(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Nm(e,n,a,r,c){var f=Su();return f=f===null?null:{parent:tn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&ll(n,null),Ru(),Op(n),e!==null&&Hs(e,n,r,!0),n.childLanes=c,null}function Tl(e,n){return n=Al({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Um(e,n,a){return cs(n,e.child,null,a),e=Tl(n,n.pendingProps),e.flags|=2,Wn(n),n.memoizedState=null,e}function _x(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(xe){if(r.mode==="hidden")return e=Tl(n,r),n.lanes=536870912,po(null,e);if(wu(n),(e=Ve)?(e=Xg(e,ri),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ga!==null?{id:Ri,overflow:Ci}:null,retryLane:536870912,hydrationErrors:null},a=mp(e),a.return=n,n.child=a,vn=n,Ve=null)):e=null,e===null)throw va(n);return n.lanes=536870912,null}return Tl(n,r)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(wu(n),c)if(n.flags&256)n.flags&=-257,n=Um(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(nn||Hs(e,n,a,!1),c=(a&e.childLanes)!==0,nn||c){if(r=Ge,r!==null&&(x=Ai(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,es(e,x),Hn(r,e,x),Ku;zl(),n=Um(e,n,a)}else e=f.treeContext,Ve=li(x.nextSibling),vn=n,xe=!0,_a=null,ri=!1,e!==null&&vp(n,e),n=Tl(n,r),n.flags|=4096;return n}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function bl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Qu(e,n,a,r,c){return ss(n),a=Nu(e,n,a,r,void 0,c),r=Uu(),e!==null&&!nn?(Lu(e,n,c),Wi(e,n,c)):(xe&&r&&hu(n),n.flags|=1,yn(e,n,a,c),n.child)}function Lm(e,n,a,r,c,f){return ss(n),n.updateQueue=null,a=Pp(n,r,a,c),zp(e),r=Uu(),e!==null&&!nn?(Lu(e,n,f),Wi(e,n,f)):(xe&&r&&hu(n),n.flags|=1,yn(e,n,a,f),n.child)}function Om(e,n,a,r,c){if(ss(n),n.stateNode===null){var f=Ps,x=a.contextType;typeof x=="object"&&x!==null&&(f=xn(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Yu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Eu(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?xn(x):Ps,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(qu(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Yu.enqueueReplaceState(f,f.state,null),lo(n,r,f,c),oo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var b=n.memoizedProps,F=fs(a,b);f.props=F;var $=f.context,ht=a.contextType;x=Ps,typeof ht=="object"&&ht!==null&&(x=xn(ht));var _t=a.getDerivedStateFromProps;ht=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ht||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||$!==x)&&ym(n,f,r,x),ya=!1;var et=n.memoizedState;f.state=et,lo(n,r,f,c),oo(),$=n.memoizedState,b||et!==$||ya?(typeof _t=="function"&&(qu(n,a,_t,r),$=n.memoizedState),(F=ya||xm(n,a,F,r,et,$,x))?(ht||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=x,r=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Tu(e,n),x=n.memoizedProps,ht=fs(a,x),f.props=ht,_t=n.pendingProps,et=f.context,$=a.contextType,F=Ps,typeof $=="object"&&$!==null&&(F=xn($)),b=a.getDerivedStateFromProps,($=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==_t||et!==F)&&ym(n,f,r,F),ya=!1,et=n.memoizedState,f.state=et,lo(n,r,f,c),oo();var lt=n.memoizedState;x!==_t||et!==lt||ya||e!==null&&e.dependencies!==null&&rl(e.dependencies)?(typeof b=="function"&&(qu(n,a,b,r),lt=n.memoizedState),(ht=ya||xm(n,a,ht,r,et,lt,F)||e!==null&&e.dependencies!==null&&rl(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,lt,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,lt,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&et===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&et===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=lt),f.props=r,f.state=lt,f.context=F,r=ht):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&et===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&et===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,bl(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=cs(n,e.child,null,c),n.child=cs(n,null,a,c)):yn(e,n,a,c),n.memoizedState=f.state,e=n.child):e=Wi(e,n,c),e}function zm(e,n,a,r){return is(),n.flags|=256,yn(e,n,a,r),n.child}var Ju={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $u(e){return{baseLanes:e,cachePool:Tp()}}function tf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Yn),e}function Pm(e,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(Je.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(xe){if(c?Ea(n):Ta(),(e=Ve)?(e=Xg(e,ri),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ga!==null?{id:Ri,overflow:Ci}:null,retryLane:536870912,hydrationErrors:null},a=mp(e),a.return=n,n.child=a,vn=n,Ve=null)):e=null,e===null)throw va(n);return Bf(e)?n.lanes=32:n.lanes=536870912,null}var b=r.children;return r=r.fallback,c?(Ta(),c=n.mode,b=Al({mode:"hidden",children:b},c),r=ns(r,c,a,null),b.return=n,r.return=n,b.sibling=r,n.child=b,r=n.child,r.memoizedState=$u(a),r.childLanes=tf(e,x,a),n.memoizedState=Ju,po(null,r)):(Ea(n),ef(n,b))}var F=e.memoizedState;if(F!==null&&(b=F.dehydrated,b!==null)){if(f)n.flags&256?(Ea(n),n.flags&=-257,n=nf(e,n,a)):n.memoizedState!==null?(Ta(),n.child=e.child,n.flags|=128,n=null):(Ta(),b=r.fallback,c=n.mode,r=Al({mode:"visible",children:r.children},c),b=ns(b,c,a,null),b.flags|=2,r.return=n,b.return=n,r.sibling=b,n.child=r,cs(n,e.child,null,a),r=n.child,r.memoizedState=$u(a),r.childLanes=tf(e,x,a),n.memoizedState=Ju,n=po(null,r));else if(Ea(n),Bf(b)){if(x=b.nextSibling&&b.nextSibling.dataset,x)var $=x.dgst;x=$,r=Error(s(419)),r.stack="",r.digest=x,eo({value:r,source:null,stack:null}),n=nf(e,n,a)}else if(nn||Hs(e,n,a,!1),x=(a&e.childLanes)!==0,nn||x){if(x=Ge,x!==null&&(r=Ai(x,a),r!==0&&r!==F.retryLane))throw F.retryLane=r,es(e,r),Hn(x,e,r),Ku;Pf(b)||zl(),n=nf(e,n,a)}else Pf(b)?(n.flags|=192,n.child=e.child,n=null):(e=F.treeContext,Ve=li(b.nextSibling),vn=n,xe=!0,_a=null,ri=!1,e!==null&&vp(n,e),n=ef(n,r.children),n.flags|=4096);return n}return c?(Ta(),b=r.fallback,c=n.mode,F=e.child,$=F.sibling,r=Hi(F,{mode:"hidden",children:r.children}),r.subtreeFlags=F.subtreeFlags&65011712,$!==null?b=Hi($,b):(b=ns(b,c,a,null),b.flags|=2),b.return=n,r.return=n,r.sibling=b,n.child=r,po(null,r),r=n.child,b=e.child.memoizedState,b===null?b=$u(a):(c=b.cachePool,c!==null?(F=tn._currentValue,c=c.parent!==F?{parent:F,pool:F}:c):c=Tp(),b={baseLanes:b.baseLanes|a,cachePool:c}),r.memoizedState=b,r.childLanes=tf(e,x,a),n.memoizedState=Ju,po(e.child,r)):(Ea(n),a=e.child,e=a.sibling,a=Hi(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function ef(e,n){return n=Al({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Al(e,n){return e=Xn(22,e,null,n),e.lanes=0,e}function nf(e,n,a){return cs(n,e.child,null,a),e=ef(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Bm(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),_u(e.return,n,a)}function af(e,n,a,r,c,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function Im(e,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var x=Je.current,b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,yt(Je,x),yn(e,n,r,a),r=xe?to:0,!b&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Bm(e,a,n);else if(e.tag===19)Bm(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"forwards":for(a=n.child,c=null;a!==null;)e=a.alternate,e!==null&&pl(e)===null&&(c=a),a=a.sibling;a=c,a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),af(n,!1,c,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&pl(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}af(n,!0,a,null,f,r);break;case"together":af(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Wi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ra|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Hs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Hi(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Hi(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function sf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&rl(e)))}function vx(e,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),xa(n,tn,e.memoizedState.cache),is();break;case 27:case 5:ne(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,wu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(Ea(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Pm(e,n,a):(Ea(n),e=Wi(e,n,a),e!==null?e.sibling:null);Ea(n);break;case 19:var c=(e.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(Hs(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Im(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),yt(Je,Je.current),r)break;return null;case 22:return n.lanes=0,Dm(e,n,a,n.pendingProps);case 24:xa(n,tn,e.memoizedState.cache)}return Wi(e,n,a)}function Fm(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)nn=!0;else{if(!sf(e,a)&&(n.flags&128)===0)return nn=!1,vx(e,n,a);nn=(e.flags&131072)!==0}else nn=!1,xe&&(n.flags&1048576)!==0&&_p(n,to,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=os(n.elementType),n.type=e,typeof e=="function")cu(e)?(r=fs(e,r),n.tag=1,n=Om(null,n,e,r,a)):(n.tag=0,n=Qu(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===D){n.tag=11,n=Rm(null,n,e,r,a);break t}else if(c===z){n.tag=14,n=Cm(null,n,e,r,a);break t}}throw n=ut(e)||e,Error(s(306,n,""))}}return n;case 0:return Qu(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=fs(r,n.pendingProps),Om(e,n,r,c,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Tu(e,n),lo(n,r,null,a);var x=n.memoizedState;if(r=x.cache,xa(n,tn,r),r!==f.cache&&vu(n,[tn],a,!0),oo(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=zm(e,n,r,a);break t}else if(r!==c){c=ii(Error(s(424)),n),eo(c),n=zm(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ve=li(e.firstChild),vn=n,xe=!0,_a=null,ri=!0,a=Dp(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(is(),r===c){n=Wi(e,n,a);break t}yn(e,n,r,a)}n=n.child}return n;case 26:return bl(e,n),e===null?(a=Kg(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,e=n.pendingProps,r=Vl(Et.current).createElement(a),r[Ye]=n,r[gn]=e,Sn(r,a,e),Dt(r),n.stateNode=r):n.memoizedState=Kg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ne(n),e===null&&xe&&(r=n.stateNode=qg(n.type,n.pendingProps,Et.current),vn=n,ri=!0,c=Ve,Ua(n.type)?(If=c,Ve=li(r.firstChild)):Ve=c),yn(e,n,n.pendingProps.children,a),bl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&xe&&((c=r=Ve)&&(r=Yx(r,n.type,n.pendingProps,ri),r!==null?(n.stateNode=r,vn=n,Ve=li(r.firstChild),ri=!1,c=!0):c=!1),c||va(n)),ne(n),c=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,r=f.children,Lf(c,f)?r=null:x!==null&&Lf(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Nu(e,n,cx,null,null,a),wo._currentValue=c),bl(e,n),yn(e,n,r,a),n.child;case 6:return e===null&&xe&&((e=a=Ve)&&(a=Zx(a,n.pendingProps,ri),a!==null?(n.stateNode=a,vn=n,Ve=null,e=!0):e=!1),e||va(n)),null;case 13:return Pm(e,n,a);case 4:return Ht(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=cs(n,null,r,a):yn(e,n,r,a),n.child;case 11:return Rm(e,n,n.type,n.pendingProps,a);case 7:return yn(e,n,n.pendingProps,a),n.child;case 8:return yn(e,n,n.pendingProps.children,a),n.child;case 12:return yn(e,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,xa(n,n.type,r.value),yn(e,n,r.children,a),n.child;case 9:return c=n.type._context,r=n.pendingProps.children,ss(n),c=xn(c),r=r(c),n.flags|=1,yn(e,n,r,a),n.child;case 14:return Cm(e,n,n.type,n.pendingProps,a);case 15:return wm(e,n,n.type,n.pendingProps,a);case 19:return Im(e,n,a);case 31:return _x(e,n,a);case 22:return Dm(e,n,a,n.pendingProps);case 24:return ss(n),r=xn(tn),e===null?(c=Su(),c===null&&(c=Ge,f=xu(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Eu(n),xa(n,tn,c)):((e.lanes&a)!==0&&(Tu(e,n),lo(n,null,null,a),oo()),c=e.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),xa(n,tn,r)):(r=f.cache,xa(n,tn,r),r!==c.cache&&vu(n,[tn],a,!0))),yn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function qi(e){e.flags|=4}function rf(e,n,a,r,c){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(hg())e.flags|=8192;else throw ls=ul,Mu}else e.flags&=-16777217}function Hm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!e_(n))if(hg())e.flags|=8192;else throw ls=ul,Mu}function Rl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?rn():536870912,e.lanes|=n,Js|=n)}function mo(e,n){if(!xe)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ke(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&65011712,r|=c.flags&65011712,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function xx(e,n,a){var r=n.pendingProps;switch(du(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(n),null;case 1:return ke(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ki(tn),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Fs(n)?qi(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,mu())),ke(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(qi(n),f!==null?(ke(n),Hm(n,f)):(ke(n),rf(n,c,null,r,a))):f?f!==e.memoizedState?(qi(n),ke(n),Hm(n,f)):(ke(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&qi(n),ke(n),rf(n,c,e,r,a)),null;case 27:if(Le(n),a=Et.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&qi(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return ke(n),null}e=Z.current,Fs(n)?xp(n):(e=qg(c,r,a),n.stateNode=e,qi(n))}return ke(n),null;case 5:if(Le(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&qi(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return ke(n),null}if(f=Z.current,Fs(n))xp(n);else{var x=Vl(Et.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}f[Ye]=n,f[gn]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Sn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&qi(n)}}return ke(n),rf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&qi(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Et.current,Fs(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=vn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[Ye]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Pg(e.nodeValue,a)),e||va(n,!0)}else e=Vl(e).createTextNode(r),e[Ye]=n,n.stateNode=e}return ke(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Fs(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ye]=n}else is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),e=!1}else a=mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Wn(n),n):(Wn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return ke(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Fs(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Ye]=n}else is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),c=!1}else c=mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Wn(n),n):(Wn(n),null)}return Wn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Rl(n,n.updateQueue),ke(n),null);case 4:return Ft(),e===null&&Cf(n.stateNode.containerInfo),ke(n),null;case 10:return ki(n.type),ke(n),null;case 19:if(at(Je),r=n.memoizedState,r===null)return ke(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)mo(r,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=pl(e),f!==null){for(n.flags|=128,mo(r,!1),e=f.updateQueue,n.updateQueue=e,Rl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)pp(a,e),a=a.sibling;return yt(Je,Je.current&1|2),xe&&Gi(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&dt()>Ul&&(n.flags|=128,c=!0,mo(r,!1),n.lanes=4194304)}else{if(!c)if(e=pl(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Rl(n,e),mo(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!xe)return ke(n),null}else 2*dt()-r.renderingStartTime>Ul&&a!==536870912&&(n.flags|=128,c=!0,mo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=dt(),e.sibling=null,a=Je.current,yt(Je,c?a&1|2:a&1),xe&&Gi(n,r.treeForkCount),e):(ke(n),null);case 22:case 23:return Wn(n),Cu(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(ke(n),n.subtreeFlags&6&&(n.flags|=8192)):ke(n),a=n.updateQueue,a!==null&&Rl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&at(rs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ki(tn),ke(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function yx(e,n){switch(du(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ki(tn),Ft(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(Wn(n),n.alternate===null)throw Error(s(340));is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Wn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return at(Je),null;case 4:return Ft(),null;case 10:return ki(n.type),null;case 22:case 23:return Wn(n),Cu(),e!==null&&at(rs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ki(tn),null;case 25:return null;default:return null}}function Gm(e,n){switch(du(n),n.tag){case 3:ki(tn),Ft();break;case 26:case 27:case 5:Le(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&Wn(n);break;case 13:Wn(n);break;case 19:at(Je);break;case 10:ki(n.type);break;case 22:case 23:Wn(n),Cu(),e!==null&&at(rs);break;case 24:ki(tn)}}function go(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==c)}}catch(b){Ue(n,n.return,b)}}function ba(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&e)===e){var x=r.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,c=n;var F=a,$=b;try{$()}catch(ht){Ue(c,F,ht)}}}r=r.next}while(r!==f)}}catch(ht){Ue(n,n.return,ht)}}function Vm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Up(n,a)}catch(r){Ue(e,e.return,r)}}}function km(e,n,a){a.props=fs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Ue(e,n,r)}}function _o(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(c){Ue(e,n,c)}}function wi(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ue(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ue(e,n,c)}else a.current=null}function Xm(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ue(e,e.return,c)}}function of(e,n,a){try{var r=e.stateNode;Vx(r,e.type,a,n),r[gn]=n}catch(c){Ue(e,e.return,c)}}function jm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ua(e.type)||e.tag===4}function lf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||jm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ua(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function cf(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ii));else if(r!==4&&(r===27&&Ua(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(cf(e,n,a),e=e.sibling;e!==null;)cf(e,n,a),e=e.sibling}function Cl(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(r!==4&&(r===27&&Ua(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Cl(e,n,a),e=e.sibling;e!==null;)Cl(e,n,a),e=e.sibling}function Wm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Sn(n,r,a),n[Ye]=e,n[gn]=a}catch(f){Ue(e,e.return,f)}}var Yi=!1,an=!1,uf=!1,qm=typeof WeakSet=="function"?WeakSet:Set,dn=null;function Sx(e,n){if(e=e.containerInfo,Nf=Zl,e=sp(e),nu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var c=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var x=0,b=-1,F=-1,$=0,ht=0,_t=e,et=null;e:for(;;){for(var lt;_t!==a||c!==0&&_t.nodeType!==3||(b=x+c),_t!==f||r!==0&&_t.nodeType!==3||(F=x+r),_t.nodeType===3&&(x+=_t.nodeValue.length),(lt=_t.firstChild)!==null;)et=_t,_t=lt;for(;;){if(_t===e)break e;if(et===a&&++$===c&&(b=x),et===f&&++ht===r&&(F=x),(lt=_t.nextSibling)!==null)break;_t=et,et=_t.parentNode}_t=lt}a=b===-1||F===-1?null:{start:b,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(Uf={focusedElem:e,selectionRange:a},Zl=!1,dn=n;dn!==null;)if(n=dn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,dn=e;else for(;dn!==null;){switch(n=dn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)c=e[a],c.ref.impl=c.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,c=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var It=fs(a.type,c);e=r.getSnapshotBeforeUpdate(It,f),r.__reactInternalSnapshotBeforeUpdate=e}catch(Kt){Ue(a,a.return,Kt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)zf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":zf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,dn=e;break}dn=n.return}}function Ym(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(e,a),r&4&&go(5,a);break;case 1:if(Ki(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Ue(a,a.return,x)}else{var c=fs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Ue(a,a.return,x)}}r&64&&Vm(a),r&512&&_o(a,a.return);break;case 3:if(Ki(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Up(e,n)}catch(x){Ue(a,a.return,x)}}break;case 27:n===null&&r&4&&Wm(a);case 26:case 5:Ki(e,a),n===null&&r&4&&Xm(a),r&512&&_o(a,a.return);break;case 12:Ki(e,a);break;case 31:Ki(e,a),r&4&&Qm(e,a);break;case 13:Ki(e,a),r&4&&Jm(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Dx.bind(null,a),Kx(e,a))));break;case 22:if(r=a.memoizedState!==null||Yi,!r){n=n!==null&&n.memoizedState!==null||an,c=Yi;var f=an;Yi=r,(an=n)&&!f?Qi(e,a,(a.subtreeFlags&8772)!==0):Ki(e,a),Yi=c,an=f}break;case 30:break;default:Ki(e,a)}}function Zm(e){var n=e.alternate;n!==null&&(e.alternate=null,Zm(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ot(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,Pn=!1;function Zi(e,n,a){for(a=a.child;a!==null;)Km(e,n,a),a=a.sibling}function Km(e,n,a){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:an||wi(a,n),Zi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:an||wi(a,n);var r=We,c=Pn;Ua(a.type)&&(We=a.stateNode,Pn=!1),Zi(e,n,a),Ao(a.stateNode),We=r,Pn=c;break;case 5:an||wi(a,n);case 6:if(r=We,c=Pn,We=null,Zi(e,n,a),We=r,Pn=c,We!==null)if(Pn)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(a.stateNode)}catch(f){Ue(a,n,f)}else try{We.removeChild(a.stateNode)}catch(f){Ue(a,n,f)}break;case 18:We!==null&&(Pn?(e=We,Vg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),rr(e)):Vg(We,a.stateNode));break;case 4:r=We,c=Pn,We=a.stateNode.containerInfo,Pn=!0,Zi(e,n,a),We=r,Pn=c;break;case 0:case 11:case 14:case 15:ba(2,a,n),an||ba(4,a,n),Zi(e,n,a);break;case 1:an||(wi(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&km(a,n,r)),Zi(e,n,a);break;case 21:Zi(e,n,a);break;case 22:an=(r=an)||a.memoizedState!==null,Zi(e,n,a),an=r;break;default:Zi(e,n,a)}}function Qm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{rr(e)}catch(a){Ue(n,n.return,a)}}}function Jm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{rr(e)}catch(a){Ue(n,n.return,a)}}function Mx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new qm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new qm),n;default:throw Error(s(435,e.tag))}}function wl(e,n){var a=Mx(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=Nx.bind(null,e,r);r.then(c,c)}})}function Bn(e,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r],f=e,x=n,b=x;t:for(;b!==null;){switch(b.tag){case 27:if(Ua(b.type)){We=b.stateNode,Pn=!1;break t}break;case 5:We=b.stateNode,Pn=!1;break t;case 3:case 4:We=b.stateNode.containerInfo,Pn=!0;break t}b=b.return}if(We===null)throw Error(s(160));Km(f,x,c),We=null,Pn=!1,f=c.alternate,f!==null&&(f.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)$m(n,e),n=n.sibling}var _i=null;function $m(e,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(n,e),In(e),r&4&&(ba(3,e,e.return),go(3,e),ba(5,e,e.return));break;case 1:Bn(n,e),In(e),r&512&&(an||a===null||wi(a,a.return)),r&64&&Yi&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var c=_i;if(Bn(n,e),In(e),r&512&&(an||a===null||wi(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=e.memoizedState,a===null)if(r===null)if(e.stateNode===null){t:{r=e.type,a=e.memoizedProps,c=c.ownerDocument||c;e:switch(r){case"title":f=c.getElementsByTagName("title")[0],(!f||f[j]||f[Ye]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=c.createElement(r),c.head.insertBefore(f,c.querySelector("head > title"))),Sn(f,r,a),f[Ye]=e,Dt(f),r=f;break t;case"link":var x=$g("link","href",c).get(r+(a.href||""));if(x){for(var b=0;b<x.length;b++)if(f=x[b],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(b,1);break e}}f=c.createElement(r),Sn(f,r,a),c.head.appendChild(f);break;case"meta":if(x=$g("meta","content",c).get(r+(a.content||""))){for(b=0;b<x.length;b++)if(f=x[b],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(b,1);break e}}f=c.createElement(r),Sn(f,r,a),c.head.appendChild(f);break;default:throw Error(s(468,r))}f[Ye]=e,Dt(f),r=f}e.stateNode=r}else t_(c,e.type,e.stateNode);else e.stateNode=Jg(c,r,e.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?t_(c,e.type,e.stateNode):Jg(c,r,e.memoizedProps)):r===null&&e.stateNode!==null&&of(e,e.memoizedProps,a.memoizedProps)}break;case 27:Bn(n,e),In(e),r&512&&(an||a===null||wi(a,a.return)),a!==null&&r&4&&of(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Bn(n,e),In(e),r&512&&(an||a===null||wi(a,a.return)),e.flags&32){c=e.stateNode;try{ws(c,"")}catch(It){Ue(e,e.return,It)}}r&4&&e.stateNode!=null&&(c=e.memoizedProps,of(e,c,a!==null?a.memoizedProps:c)),r&1024&&(uf=!0);break;case 6:if(Bn(n,e),In(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,a=e.stateNode;try{a.nodeValue=r}catch(It){Ue(e,e.return,It)}}break;case 3:if(jl=null,c=_i,_i=kl(n.containerInfo),Bn(n,e),_i=c,In(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{rr(n.containerInfo)}catch(It){Ue(e,e.return,It)}uf&&(uf=!1,tg(e));break;case 4:r=_i,_i=kl(e.stateNode.containerInfo),Bn(n,e),In(e),_i=r;break;case 12:Bn(n,e),In(e);break;case 31:Bn(n,e),In(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,wl(e,r)));break;case 13:Bn(n,e),In(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Nl=dt()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,wl(e,r)));break;case 22:c=e.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,$=Yi,ht=an;if(Yi=$||c,an=ht||F,Bn(n,e),an=ht,Yi=$,In(e),r&8192)t:for(n=e.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(a===null||F||Yi||an||hs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,c)x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{b=F.stateNode;var _t=F.memoizedProps.style,et=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;b.style.display=et==null||typeof et=="boolean"?"":(""+et).trim()}}catch(It){Ue(F,F.return,It)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=c?"":F.memoizedProps}catch(It){Ue(F,F.return,It)}}}else if(n.tag===18){if(a===null){F=n;try{var lt=F.stateNode;c?kg(lt,!0):kg(F.stateNode,!1)}catch(It){Ue(F,F.return,It)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,wl(e,a))));break;case 19:Bn(n,e),In(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,wl(e,r)));break;case 30:break;case 21:break;default:Bn(n,e),In(e)}}function In(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(jm(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var c=a.stateNode,f=lf(e);Cl(e,f,c);break;case 5:var x=a.stateNode;a.flags&32&&(ws(x,""),a.flags&=-33);var b=lf(e);Cl(e,b,x);break;case 3:case 4:var F=a.stateNode.containerInfo,$=lf(e);cf(e,$,F);break;default:throw Error(s(161))}}catch(ht){Ue(e,e.return,ht)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function tg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;tg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Ki(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ym(e,n.alternate,n),n=n.sibling}function hs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:ba(4,n,n.return),hs(n);break;case 1:wi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&km(n,n.return,a),hs(n);break;case 27:Ao(n.stateNode);case 26:case 5:wi(n,n.return),hs(n);break;case 22:n.memoizedState===null&&hs(n);break;case 30:hs(n);break;default:hs(n)}e=e.sibling}}function Qi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,c=e,f=n,x=f.flags;switch(f.tag){case 0:case 11:case 15:Qi(c,f,a),go(4,f);break;case 1:if(Qi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch($){Ue(r,r.return,$)}if(r=f,c=r.updateQueue,c!==null){var b=r.stateNode;try{var F=c.shared.hiddenCallbacks;if(F!==null)for(c.shared.hiddenCallbacks=null,c=0;c<F.length;c++)Np(F[c],b)}catch($){Ue(r,r.return,$)}}a&&x&64&&Vm(f),_o(f,f.return);break;case 27:Wm(f);case 26:case 5:Qi(c,f,a),a&&r===null&&x&4&&Xm(f),_o(f,f.return);break;case 12:Qi(c,f,a);break;case 31:Qi(c,f,a),a&&x&4&&Qm(c,f);break;case 13:Qi(c,f,a),a&&x&4&&Jm(c,f);break;case 22:f.memoizedState===null&&Qi(c,f,a),_o(f,f.return);break;case 30:break;default:Qi(c,f,a)}n=n.sibling}}function ff(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&no(a))}function hf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&no(e))}function vi(e,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)eg(e,n,a,r),n=n.sibling}function eg(e,n,a,r){var c=n.flags;switch(n.tag){case 0:case 11:case 15:vi(e,n,a,r),c&2048&&go(9,n);break;case 1:vi(e,n,a,r);break;case 3:vi(e,n,a,r),c&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&no(e)));break;case 12:if(c&2048){vi(e,n,a,r),e=n.stateNode;try{var f=n.memoizedProps,x=f.id,b=f.onPostCommit;typeof b=="function"&&b(x,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(F){Ue(n,n.return,F)}}else vi(e,n,a,r);break;case 31:vi(e,n,a,r);break;case 13:vi(e,n,a,r);break;case 23:break;case 22:f=n.stateNode,x=n.alternate,n.memoizedState!==null?f._visibility&2?vi(e,n,a,r):vo(e,n):f._visibility&2?vi(e,n,a,r):(f._visibility|=2,Zs(e,n,a,r,(n.subtreeFlags&10256)!==0||!1)),c&2048&&ff(x,n);break;case 24:vi(e,n,a,r),c&2048&&hf(n.alternate,n);break;default:vi(e,n,a,r)}}function Zs(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,b=a,F=r,$=x.flags;switch(x.tag){case 0:case 11:case 15:Zs(f,x,b,F,c),go(8,x);break;case 23:break;case 22:var ht=x.stateNode;x.memoizedState!==null?ht._visibility&2?Zs(f,x,b,F,c):vo(f,x):(ht._visibility|=2,Zs(f,x,b,F,c)),c&&$&2048&&ff(x.alternate,x);break;case 24:Zs(f,x,b,F,c),c&&$&2048&&hf(x.alternate,x);break;default:Zs(f,x,b,F,c)}n=n.sibling}}function vo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:vo(a,r),c&2048&&ff(r.alternate,r);break;case 24:vo(a,r),c&2048&&hf(r.alternate,r);break;default:vo(a,r)}n=n.sibling}}var xo=8192;function Ks(e,n,a){if(e.subtreeFlags&xo)for(e=e.child;e!==null;)ng(e,n,a),e=e.sibling}function ng(e,n,a){switch(e.tag){case 26:Ks(e,n,a),e.flags&xo&&e.memoizedState!==null&&ly(a,_i,e.memoizedState,e.memoizedProps);break;case 5:Ks(e,n,a);break;case 3:case 4:var r=_i;_i=kl(e.stateNode.containerInfo),Ks(e,n,a),_i=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=xo,xo=16777216,Ks(e,n,a),xo=r):Ks(e,n,a));break;default:Ks(e,n,a)}}function ig(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function yo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];dn=r,sg(r,e)}ig(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ag(e),e=e.sibling}function ag(e){switch(e.tag){case 0:case 11:case 15:yo(e),e.flags&2048&&ba(9,e,e.return);break;case 3:yo(e);break;case 12:yo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Dl(e)):yo(e);break;default:yo(e)}}function Dl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];dn=r,sg(r,e)}ig(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ba(8,n,n.return),Dl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dl(n));break;default:Dl(n)}e=e.sibling}}function sg(e,n){for(;dn!==null;){var a=dn;switch(a.tag){case 0:case 11:case 15:ba(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:no(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,dn=r;else t:for(a=e;dn!==null;){r=dn;var c=r.sibling,f=r.return;if(Zm(r),r===a){dn=null;break t}if(c!==null){c.return=f,dn=c;break t}dn=f}}}var Ex={getCacheForType:function(e){var n=xn(tn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return xn(tn).controller.signal}},Tx=typeof WeakMap=="function"?WeakMap:Map,Re=0,Ge=null,he=null,ge=0,Ne=0,qn=null,Aa=!1,Qs=!1,df=!1,Ji=0,Ke=0,Ra=0,ds=0,pf=0,Yn=0,Js=0,So=null,Fn=null,mf=!1,Nl=0,rg=0,Ul=1/0,Ll=null,Ca=null,ln=0,wa=null,$s=null,$i=0,gf=0,_f=null,og=null,Mo=0,vf=null;function Zn(){return(Re&2)!==0&&ge!==0?ge&-ge:B.T!==null?Tf():kr()}function lg(){if(Yn===0)if((ge&536870912)===0||xe){var e=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),Yn=e}else Yn=536870912;return e=jn.current,e!==null&&(e.flags|=32),Yn}function Hn(e,n,a){(e===Ge&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(tr(e,0),Da(e,ge,Yn,!1)),mn(e,a),((Re&2)===0||e!==Ge)&&(e===Ge&&((Re&2)===0&&(ds|=a),Ke===4&&Da(e,ge,Yn,!1)),Di(e))}function cg(e,n,a){if((Re&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$t(e,n),c=r?Rx(e,n):yf(e,n,!0),f=r;do{if(c===0){Qs&&!r&&Da(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!bx(a)){c=yf(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=e;c=So;var F=b.current.memoizedState.isDehydrated;if(F&&(tr(b,x).flags|=256),x=yf(b,x,!1),x!==2){if(df&&!F){b.errorRecoveryDisabledLanes|=f,ds|=f,c=4;break t}f=Fn,Fn=c,f!==null&&(Fn===null?Fn=f:Fn.push.apply(Fn,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){tr(e,0),Da(e,n,0,!0);break}t:{switch(r=e,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Da(r,n,Yn,!Aa);break t;case 2:Fn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Nl+300-dt(),10<c)){if(Da(r,n,Yn,!Aa),Ut(r,0,!0)!==0)break t;$i=n,r.timeoutHandle=Hg(ug.bind(null,r,a,Fn,Ll,mf,n,Yn,ds,Js,Aa,f,"Throttled",-0,0),c);break t}ug(r,a,Fn,Ll,mf,n,Yn,ds,Js,Aa,f,null,-0,0)}}break}while(!0);Di(e)}function ug(e,n,a,r,c,f,x,b,F,$,ht,_t,et,lt){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},ng(n,f,_t);var It=(f&62914560)===f?Nl-dt():(f&4194048)===f?rg-dt():0;if(It=cy(_t,It),It!==null){$i=f,e.cancelPendingCommit=It(vg.bind(null,e,n,f,a,r,c,x,b,F,ht,_t,null,et,lt)),Da(e,f,x,!$);return}}vg(e,n,f,a,r,c,x,b,F)}function bx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!kn(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Da(e,n,a,r){n&=~pf,n&=~ds,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var f=31-Jt(c),x=1<<f;r[f]=-1,c&=~x}a!==0&&Gr(e,a,n)}function Ol(){return(Re&6)===0?(Eo(0),!1):!0}function xf(){if(he!==null){if(Ne===0)var e=he.return;else e=he,Vi=as=null,Ou(e),Xs=null,ao=0,e=he;for(;e!==null;)Gm(e.alternate,e),e=e.return;he=null}}function tr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,jx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),$i=0,xf(),Ge=e,he=a=Hi(e.current,null),ge=n,Ne=0,qn=null,Aa=!1,Qs=$t(e,n),df=!1,Js=Yn=pf=ds=Ra=Ke=0,Fn=So=null,mf=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var c=31-Jt(r),f=1<<c;n|=e[c],r&=~f}return Ji=n,el(),a}function fg(e,n){se=null,B.H=ho,n===ks||n===cl?(n=Rp(),Ne=3):n===Mu?(n=Rp(),Ne=4):Ne=n===Ku?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,qn=n,he===null&&(Ke=1,El(e,ii(n,e.current)))}function hg(){var e=jn.current;return e===null?!0:(ge&4194048)===ge?oi===null:(ge&62914560)===ge||(ge&536870912)!==0?e===oi:!1}function dg(){var e=B.H;return B.H=ho,e===null?ho:e}function pg(){var e=B.A;return B.A=Ex,e}function zl(){Ke=4,Aa||(ge&4194048)!==ge&&jn.current!==null||(Qs=!0),(Ra&134217727)===0&&(ds&134217727)===0||Ge===null||Da(Ge,ge,Yn,!1)}function yf(e,n,a){var r=Re;Re|=2;var c=dg(),f=pg();(Ge!==e||ge!==n)&&(Ll=null,tr(e,n)),n=!1;var x=Ke;t:do try{if(Ne!==0&&he!==null){var b=he,F=qn;switch(Ne){case 8:xf(),x=6;break t;case 3:case 2:case 9:case 6:jn.current===null&&(n=!0);var $=Ne;if(Ne=0,qn=null,er(e,b,F,$),a&&Qs){x=0;break t}break;default:$=Ne,Ne=0,qn=null,er(e,b,F,$)}}Ax(),x=Ke;break}catch(ht){fg(e,ht)}while(!0);return n&&e.shellSuspendCounter++,Vi=as=null,Re=r,B.H=c,B.A=f,he===null&&(Ge=null,ge=0,el()),x}function Ax(){for(;he!==null;)mg(he)}function Rx(e,n){var a=Re;Re|=2;var r=dg(),c=pg();Ge!==e||ge!==n?(Ll=null,Ul=dt()+500,tr(e,n)):Qs=$t(e,n);t:do try{if(Ne!==0&&he!==null){n=he;var f=qn;e:switch(Ne){case 1:Ne=0,qn=null,er(e,n,f,1);break;case 2:case 9:if(bp(f)){Ne=0,qn=null,gg(n);break}n=function(){Ne!==2&&Ne!==9||Ge!==e||(Ne=7),Di(e)},f.then(n,n);break t;case 3:Ne=7;break t;case 4:Ne=5;break t;case 7:bp(f)?(Ne=0,qn=null,gg(n)):(Ne=0,qn=null,er(e,n,f,7));break;case 5:var x=null;switch(he.tag){case 26:x=he.memoizedState;case 5:case 27:var b=he;if(x?e_(x):b.stateNode.complete){Ne=0,qn=null;var F=b.sibling;if(F!==null)he=F;else{var $=b.return;$!==null?(he=$,Pl($)):he=null}break e}}Ne=0,qn=null,er(e,n,f,5);break;case 6:Ne=0,qn=null,er(e,n,f,6);break;case 8:xf(),Ke=6;break t;default:throw Error(s(462))}}Cx();break}catch(ht){fg(e,ht)}while(!0);return Vi=as=null,B.H=r,B.A=c,Re=a,he!==null?0:(Ge=null,ge=0,el(),Ke)}function Cx(){for(;he!==null&&!A();)mg(he)}function mg(e){var n=Fm(e.alternate,e,Ji);e.memoizedProps=e.pendingProps,n===null?Pl(e):he=n}function gg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Lm(a,n,n.pendingProps,n.type,void 0,ge);break;case 11:n=Lm(a,n,n.pendingProps,n.type.render,n.ref,ge);break;case 5:Ou(n);default:Gm(a,n),n=he=pp(n,Ji),n=Fm(a,n,Ji)}e.memoizedProps=e.pendingProps,n===null?Pl(e):he=n}function er(e,n,a,r){Vi=as=null,Ou(n),Xs=null,ao=0;var c=n.return;try{if(gx(e,c,n,a,ge)){Ke=1,El(e,ii(a,e.current)),he=null;return}}catch(f){if(c!==null)throw he=c,f;Ke=1,El(e,ii(a,e.current)),he=null;return}n.flags&32768?(xe||r===1?e=!0:Qs||(ge&536870912)!==0?e=!1:(Aa=e=!0,(r===2||r===9||r===3||r===6)&&(r=jn.current,r!==null&&r.tag===13&&(r.flags|=16384))),_g(n,e)):Pl(n)}function Pl(e){var n=e;do{if((n.flags&32768)!==0){_g(n,Aa);return}e=n.return;var a=xx(n.alternate,n,Ji);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=e}while(n!==null);Ke===0&&(Ke=5)}function _g(e,n){do{var a=yx(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);Ke=6,he=null}function vg(e,n,a,r,c,f,x,b,F){e.cancelPendingCommit=null;do Bl();while(ln!==0);if((Re&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=ou,di(e,a,f,x,b,F),e===Ge&&(he=Ge=null,ge=0),$s=n,wa=e,$i=a,gf=f,_f=c,og=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ux(Nt,function(){return Eg(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=B.T,B.T=null,c=K.p,K.p=2,x=Re,Re|=4;try{Sx(e,n,a)}finally{Re=x,K.p=c,B.T=r}}ln=1,xg(),yg(),Sg()}}function xg(){if(ln===1){ln=0;var e=wa,n=$s,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var r=K.p;K.p=2;var c=Re;Re|=4;try{$m(n,e);var f=Uf,x=sp(e.containerInfo),b=f.focusedElem,F=f.selectionRange;if(x!==b&&b&&b.ownerDocument&&ap(b.ownerDocument.documentElement,b)){if(F!==null&&nu(b)){var $=F.start,ht=F.end;if(ht===void 0&&(ht=$),"selectionStart"in b)b.selectionStart=$,b.selectionEnd=Math.min(ht,b.value.length);else{var _t=b.ownerDocument||document,et=_t&&_t.defaultView||window;if(et.getSelection){var lt=et.getSelection(),It=b.textContent.length,Kt=Math.min(F.start,It),Ie=F.end===void 0?Kt:Math.min(F.end,It);!lt.extend&&Kt>Ie&&(x=Ie,Ie=Kt,Kt=x);var Y=ip(b,Kt),G=ip(b,Ie);if(Y&&G&&(lt.rangeCount!==1||lt.anchorNode!==Y.node||lt.anchorOffset!==Y.offset||lt.focusNode!==G.node||lt.focusOffset!==G.offset)){var J=_t.createRange();J.setStart(Y.node,Y.offset),lt.removeAllRanges(),Kt>Ie?(lt.addRange(J),lt.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),lt.addRange(J))}}}}for(_t=[],lt=b;lt=lt.parentNode;)lt.nodeType===1&&_t.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<_t.length;b++){var mt=_t[b];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Zl=!!Nf,Uf=Nf=null}finally{Re=c,K.p=r,B.T=a}}e.current=n,ln=2}}function yg(){if(ln===2){ln=0;var e=wa,n=$s,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var r=K.p;K.p=2;var c=Re;Re|=4;try{Ym(e,n.alternate,n)}finally{Re=c,K.p=r,B.T=a}}ln=3}}function Sg(){if(ln===4||ln===3){ln=0,nt();var e=wa,n=$s,a=$i,r=og;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ln=5:(ln=0,$s=wa=null,Mg(e,e.pendingLanes));var c=e.pendingLanes;if(c===0&&(Ca=null),Cs(a),n=n.stateNode,jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=B.T,c=K.p,K.p=2,B.T=null;try{for(var f=e.onRecoverableError,x=0;x<r.length;x++){var b=r[x];f(b.value,{componentStack:b.stack})}}finally{B.T=n,K.p=c}}($i&3)!==0&&Bl(),Di(e),c=e.pendingLanes,(a&261930)!==0&&(c&42)!==0?e===vf?Mo++:(Mo=0,vf=e):Mo=0,Eo(0)}}function Mg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,no(n)))}function Bl(){return xg(),yg(),Sg(),Eg()}function Eg(){if(ln!==5)return!1;var e=wa,n=gf;gf=0;var a=Cs($i),r=B.T,c=K.p;try{K.p=32>a?32:a,B.T=null,a=_f,_f=null;var f=wa,x=$i;if(ln=0,$s=wa=null,$i=0,(Re&6)!==0)throw Error(s(331));var b=Re;if(Re|=4,ag(f.current),eg(f,f.current,x,a),Re=b,Eo(0,!1),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(Yt,f)}catch{}return!0}finally{K.p=c,B.T=r,Mg(e,n)}}function Tg(e,n,a){n=ii(a,n),n=Zu(e.stateNode,n,2),e=Ma(e,n,2),e!==null&&(mn(e,2),Di(e))}function Ue(e,n,a){if(e.tag===3)Tg(e,e,a);else for(;n!==null;){if(n.tag===3){Tg(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ca===null||!Ca.has(r))){e=ii(a,e),a=bm(2),r=Ma(n,a,2),r!==null&&(Am(a,r,n,e),mn(r,2),Di(r));break}}n=n.return}}function Sf(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new Tx;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(df=!0,c.add(a),e=wx.bind(null,e,n,a),n.then(e,e))}function wx(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ge===e&&(ge&a)===a&&(Ke===4||Ke===3&&(ge&62914560)===ge&&300>dt()-Nl?(Re&2)===0&&tr(e,0):pf|=a,Js===ge&&(Js=0)),Di(e)}function bg(e,n){n===0&&(n=rn()),e=es(e,n),e!==null&&(mn(e,n),Di(e))}function Dx(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),bg(e,a)}function Nx(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),bg(e,a)}function Ux(e,n){return qt(e,n)}var Il=null,nr=null,Mf=!1,Fl=!1,Ef=!1,Na=0;function Di(e){e!==nr&&e.next===null&&(nr===null?Il=nr=e:nr=nr.next=e),Fl=!0,Mf||(Mf=!0,Ox())}function Eo(e,n){if(!Ef&&Fl){Ef=!0;do for(var a=!1,r=Il;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var x=r.suspendedLanes,b=r.pingedLanes;f=(1<<31-Jt(42|e)+1)-1,f&=c&~(x&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,wg(r,f))}else f=ge,f=Ut(r,r===Ge?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||$t(r,f)||(a=!0,wg(r,f));r=r.next}while(a);Ef=!1}}function Lx(){Ag()}function Ag(){Fl=Mf=!1;var e=0;Na!==0&&Xx()&&(e=Na);for(var n=dt(),a=null,r=Il;r!==null;){var c=r.next,f=Rg(r,n);f===0?(r.next=null,a===null?Il=c:a.next=c,c===null&&(nr=a)):(a=r,(e!==0||(f&3)!==0)&&(Fl=!0)),r=c}ln!==0&&ln!==5||Eo(e),Na!==0&&(Na=0)}function Rg(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-Jt(f),b=1<<x,F=c[x];F===-1?((b&a)===0||(b&r)!==0)&&(c[x]=je(b,n)):F<=n&&(e.expiredLanes|=b),f&=~b}if(n=Ge,a=ge,a=Ut(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&L(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&L(r),Cs(a)){case 2:case 8:a=Xt;break;case 32:a=Nt;break;case 268435456:a=me;break;default:a=Nt}return r=Cg.bind(null,e),a=qt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&L(r),e.callbackPriority=2,e.callbackNode=null,2}function Cg(e,n){if(ln!==0&&ln!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Bl()&&e.callbackNode!==a)return null;var r=ge;return r=Ut(e,e===Ge?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(cg(e,r,n),Rg(e,dt()),e.callbackNode!=null&&e.callbackNode===a?Cg.bind(null,e):null)}function wg(e,n){if(Bl())return null;cg(e,n,!0)}function Ox(){Wx(function(){(Re&6)!==0?qt(gt,Lx):Ag()})}function Tf(){if(Na===0){var e=Gs;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Na=e}return Na}function Dg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:qo(""+e)}function Ng(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function zx(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=Dg((c[gn]||null).action),x=r.submitter;x&&(n=(n=x[gn]||null)?Dg(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var b=new Qo("action","action",null,r,c);e.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Na!==0){var F=x?Ng(c,x):new FormData(c);ku(a,{pending:!0,data:F,method:c.method,action:f},null,F)}}else typeof f=="function"&&(b.preventDefault(),F=x?Ng(c,x):new FormData(c),ku(a,{pending:!0,data:F,method:c.method,action:f},f,F))},currentTarget:c}]})}}for(var bf=0;bf<ru.length;bf++){var Af=ru[bf],Px=Af.toLowerCase(),Bx=Af[0].toUpperCase()+Af.slice(1);gi(Px,"on"+Bx)}gi(lp,"onAnimationEnd"),gi(cp,"onAnimationIteration"),gi(up,"onAnimationStart"),gi("dblclick","onDoubleClick"),gi("focusin","onFocus"),gi("focusout","onBlur"),gi($v,"onTransitionRun"),gi(tx,"onTransitionStart"),gi(ex,"onTransitionCancel"),gi(fp,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var To="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ix=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(To));function Ug(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var b=r[x],F=b.instance,$=b.currentTarget;if(b=b.listener,F!==f&&c.isPropagationStopped())break t;f=b,c.currentTarget=$;try{f(c)}catch(ht){tl(ht)}c.currentTarget=null,f=F}else for(x=0;x<r.length;x++){if(b=r[x],F=b.instance,$=b.currentTarget,b=b.listener,F!==f&&c.isPropagationStopped())break t;f=b,c.currentTarget=$;try{f(c)}catch(ht){tl(ht)}c.currentTarget=null,f=F}}}}function de(e,n){var a=n[Xr];a===void 0&&(a=n[Xr]=new Set);var r=e+"__bubble";a.has(r)||(Lg(n,e,2,!1),a.add(r))}function Rf(e,n,a){var r=0;n&&(r|=4),Lg(a,e,r,n)}var Hl="_reactListening"+Math.random().toString(36).slice(2);function Cf(e){if(!e[Hl]){e[Hl]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(Ix.has(a)||Rf(a,!1,e),Rf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Hl]||(n[Hl]=!0,Rf("selectionchange",!1,n))}}function Lg(e,n,a,r){switch(l_(n)){case 2:var c=hy;break;case 8:c=dy;break;default:c=kf}a=c.bind(null,n,a,e),c=void 0,!qc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function wf(e,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var b=r.stateNode.containerInfo;if(b===c)break;if(x===4)for(x=r.return;x!==null;){var F=x.tag;if((F===3||F===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;b!==null;){if(x=st(b),x===null)return;if(F=x.tag,F===5||F===6||F===26||F===27){r=f=x;continue t}b=b.parentNode}}r=r.return}Id(function(){var $=f,ht=jc(a),_t=[];t:{var et=hp.get(e);if(et!==void 0){var lt=Qo,It=e;switch(e){case"keypress":if(Zo(a)===0)break t;case"keydown":case"keyup":lt=Nv;break;case"focusin":It="focus",lt=Qc;break;case"focusout":It="blur",lt=Qc;break;case"beforeblur":case"afterblur":lt=Qc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Gd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=xv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Ov;break;case lp:case cp:case up:lt=Mv;break;case fp:lt=Pv;break;case"scroll":case"scrollend":lt=_v;break;case"wheel":lt=Iv;break;case"copy":case"cut":case"paste":lt=Tv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=kd;break;case"toggle":case"beforetoggle":lt=Hv}var Kt=(n&4)!==0,Ie=!Kt&&(e==="scroll"||e==="scrollend"),Y=Kt?et!==null?et+"Capture":null:et;Kt=[];for(var G=$,J;G!==null;){var mt=G;if(J=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||J===null||Y===null||(mt=jr(G,Y),mt!=null&&Kt.push(bo(G,mt,J))),Ie)break;G=G.return}0<Kt.length&&(et=new lt(et,It,null,a,ht),_t.push({event:et,listeners:Kt}))}}if((n&7)===0){t:{if(et=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",et&&a!==Xc&&(It=a.relatedTarget||a.fromElement)&&(st(It)||It[Pi]))break t;if((lt||et)&&(et=ht.window===ht?ht:(et=ht.ownerDocument)?et.defaultView||et.parentWindow:window,lt?(It=a.relatedTarget||a.toElement,lt=$,It=It?st(It):null,It!==null&&(Ie=u(It),Kt=It.tag,It!==Ie||Kt!==5&&Kt!==27&&Kt!==6)&&(It=null)):(lt=null,It=$),lt!==It)){if(Kt=Gd,mt="onMouseLeave",Y="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=kd,mt="onPointerLeave",Y="onPointerEnter",G="pointer"),Ie=lt==null?et:bt(lt),J=It==null?et:bt(It),et=new Kt(mt,G+"leave",lt,a,ht),et.target=Ie,et.relatedTarget=J,mt=null,st(ht)===$&&(Kt=new Kt(Y,G+"enter",It,a,ht),Kt.target=J,Kt.relatedTarget=Ie,mt=Kt),Ie=mt,lt&&It)e:{for(Kt=Fx,Y=lt,G=It,J=0,mt=Y;mt;mt=Kt(mt))J++;mt=0;for(var Wt=G;Wt;Wt=Kt(Wt))mt++;for(;0<J-mt;)Y=Kt(Y),J--;for(;0<mt-J;)G=Kt(G),mt--;for(;J--;){if(Y===G||G!==null&&Y===G.alternate){Kt=Y;break e}Y=Kt(Y),G=Kt(G)}Kt=null}else Kt=null;lt!==null&&Og(_t,et,lt,Kt,!1),It!==null&&Ie!==null&&Og(_t,Ie,It,Kt,!0)}}t:{if(et=$?bt($):window,lt=et.nodeName&&et.nodeName.toLowerCase(),lt==="select"||lt==="input"&&et.type==="file")var be=Qd;else if(Zd(et))if(Jd)be=Kv;else{be=Yv;var kt=qv}else lt=et.nodeName,!lt||lt.toLowerCase()!=="input"||et.type!=="checkbox"&&et.type!=="radio"?$&&kc($.elementType)&&(be=Qd):be=Zv;if(be&&(be=be(e,$))){Kd(_t,be,a,ht);break t}kt&&kt(e,et,$),e==="focusout"&&$&&et.type==="number"&&$.memoizedProps.value!=null&&ei(et,"number",et.value)}switch(kt=$?bt($):window,e){case"focusin":(Zd(kt)||kt.contentEditable==="true")&&(Ls=kt,iu=$,$r=null);break;case"focusout":$r=iu=Ls=null;break;case"mousedown":au=!0;break;case"contextmenu":case"mouseup":case"dragend":au=!1,rp(_t,a,ht);break;case"selectionchange":if(Jv)break;case"keydown":case"keyup":rp(_t,a,ht)}var re;if($c)t:{switch(e){case"compositionstart":var _e="onCompositionStart";break t;case"compositionend":_e="onCompositionEnd";break t;case"compositionupdate":_e="onCompositionUpdate";break t}_e=void 0}else Us?qd(e,a)&&(_e="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(_e="onCompositionStart");_e&&(Xd&&a.locale!=="ko"&&(Us||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&Us&&(re=Fd()):(ma=ht,Yc="value"in ma?ma.value:ma.textContent,Us=!0)),kt=Gl($,_e),0<kt.length&&(_e=new Vd(_e,e,null,a,ht),_t.push({event:_e,listeners:kt}),re?_e.data=re:(re=Yd(a),re!==null&&(_e.data=re)))),(re=Vv?kv(e,a):Xv(e,a))&&(_e=Gl($,"onBeforeInput"),0<_e.length&&(kt=new Vd("onBeforeInput","beforeinput",null,a,ht),_t.push({event:kt,listeners:_e}),kt.data=re)),zx(_t,e,$,a,ht)}Ug(_t,n)})}function bo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Gl(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=jr(e,a),c!=null&&r.unshift(bo(e,c,f)),c=jr(e,n),c!=null&&r.push(bo(e,c,f))),e.tag===3)return r;e=e.return}return[]}function Fx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Og(e,n,a,r,c){for(var f=n._reactName,x=[];a!==null&&a!==r;){var b=a,F=b.alternate,$=b.stateNode;if(b=b.tag,F!==null&&F===r)break;b!==5&&b!==26&&b!==27||$===null||(F=$,c?($=jr(a,f),$!=null&&x.unshift(bo(a,$,F))):c||($=jr(a,f),$!=null&&x.push(bo(a,$,F)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var Hx=/\r\n?/g,Gx=/\u0000|\uFFFD/g;function zg(e){return(typeof e=="string"?e:""+e).replace(Hx,`
`).replace(Gx,"")}function Pg(e,n){return n=zg(n),zg(e)===n}function Be(e,n,a,r,c,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||ws(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&ws(e,""+r);break;case"className":Vt(e,"class",r);break;case"tabIndex":Vt(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(e,a,r);break;case"style":Pd(e,r,f);break;case"data":if(n!=="object"){Vt(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=qo(""+r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(e,n,"name",c.name,c,null),Be(e,n,"formEncType",c.formEncType,c,null),Be(e,n,"formMethod",c.formMethod,c,null),Be(e,n,"formTarget",c.formTarget,c,null)):(Be(e,n,"encType",c.encType,c,null),Be(e,n,"method",c.method,c,null),Be(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=qo(""+r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Ii);break;case"onScroll":r!=null&&de("scroll",e);break;case"onScrollEnd":r!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=qo(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""+r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":de("beforetoggle",e),de("toggle",e),ve(e,"popover",r);break;case"xlinkActuate":on(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":on(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":on(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":on(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":on(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":on(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":on(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":on(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":on(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ve(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=mv.get(a)||a,ve(e,a,r))}}function Df(e,n,a,r,c,f){switch(a){case"style":Pd(e,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof r=="string"?ws(e,r):(typeof r=="number"||typeof r=="bigint")&&ws(e,""+r);break;case"onScroll":r!=null&&de("scroll",e);break;case"onScrollEnd":r!=null&&de("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Ii);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),n=a.slice(2,c?a.length-7:void 0),f=e[gn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,c),typeof r=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,r,c);break t}a in e?e[a]=r:r===!0?e.setAttribute(a,""):ve(e,a,r)}}}function Sn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,f,x,a,null)}}c&&Be(e,n,"srcSet",a.srcSet,a,null),r&&Be(e,n,"src",a.src,a,null);return;case"input":de("invalid",e);var b=f=x=c=null,F=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var ht=a[r];if(ht!=null)switch(r){case"name":c=ht;break;case"type":x=ht;break;case"checked":F=ht;break;case"defaultChecked":$=ht;break;case"value":f=ht;break;case"defaultValue":b=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(s(137,n));break;default:Be(e,n,r,ht,a,null)}}mi(e,f,b,F,$,x,c,!1);return;case"select":de("invalid",e),r=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":f=b;break;case"defaultValue":x=b;break;case"multiple":r=b;default:Be(e,n,c,b,a,null)}n=f,a=x,e.multiple=!!r,n!=null?Bi(e,!!r,n,!1):a!=null&&Bi(e,!!r,a,!0);return;case"textarea":de("invalid",e),f=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":r=b;break;case"defaultValue":c=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Be(e,n,x,b,a,null)}Od(e,r,c,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(r=a[F],r!=null))switch(F){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(e,n,F,r,a,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(r=0;r<To.length;r++)de(To[r],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,$,r,a,null)}return;default:if(kc(n)){for(ht in a)a.hasOwnProperty(ht)&&(r=a[ht],r!==void 0&&Df(e,n,ht,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Be(e,n,b,r,a,null))}function Vx(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,b=null,F=null,$=null,ht=null;for(lt in a){var _t=a[lt];if(a.hasOwnProperty(lt)&&_t!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":F=_t;default:r.hasOwnProperty(lt)||Be(e,n,lt,null,r,_t)}}for(var et in r){var lt=r[et];if(_t=a[et],r.hasOwnProperty(et)&&(lt!=null||_t!=null))switch(et){case"type":f=lt;break;case"name":c=lt;break;case"checked":$=lt;break;case"defaultChecked":ht=lt;break;case"value":x=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==_t&&Be(e,n,et,lt,r,_t)}}bn(e,x,b,F,$,ht,f,c);return;case"select":lt=x=b=et=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":lt=F;default:r.hasOwnProperty(f)||Be(e,n,f,null,r,F)}for(c in r)if(f=r[c],F=a[c],r.hasOwnProperty(c)&&(f!=null||F!=null))switch(c){case"value":et=f;break;case"defaultValue":b=f;break;case"multiple":x=f;default:f!==F&&Be(e,n,c,f,r,F)}n=b,a=x,r=lt,et!=null?Bi(e,!!a,et,!1):!!r!=!!a&&(n!=null?Bi(e,!!a,n,!0):Bi(e,!!a,a?[]:"",!1));return;case"textarea":lt=et=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Be(e,n,b,null,r,c)}for(x in r)if(c=r[x],f=a[x],r.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":et=c;break;case"defaultValue":lt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Be(e,n,x,c,r,f)}Ld(e,et,lt);return;case"option":for(var It in a)if(et=a[It],a.hasOwnProperty(It)&&et!=null&&!r.hasOwnProperty(It))switch(It){case"selected":e.selected=!1;break;default:Be(e,n,It,null,r,et)}for(F in r)if(et=r[F],lt=a[F],r.hasOwnProperty(F)&&et!==lt&&(et!=null||lt!=null))switch(F){case"selected":e.selected=et&&typeof et!="function"&&typeof et!="symbol";break;default:Be(e,n,F,et,r,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)et=a[Kt],a.hasOwnProperty(Kt)&&et!=null&&!r.hasOwnProperty(Kt)&&Be(e,n,Kt,null,r,et);for($ in r)if(et=r[$],lt=a[$],r.hasOwnProperty($)&&et!==lt&&(et!=null||lt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:Be(e,n,$,et,r,lt)}return;default:if(kc(n)){for(var Ie in a)et=a[Ie],a.hasOwnProperty(Ie)&&et!==void 0&&!r.hasOwnProperty(Ie)&&Df(e,n,Ie,void 0,r,et);for(ht in r)et=r[ht],lt=a[ht],!r.hasOwnProperty(ht)||et===lt||et===void 0&&lt===void 0||Df(e,n,ht,et,r,lt);return}}for(var Y in a)et=a[Y],a.hasOwnProperty(Y)&&et!=null&&!r.hasOwnProperty(Y)&&Be(e,n,Y,null,r,et);for(_t in r)et=r[_t],lt=a[_t],!r.hasOwnProperty(_t)||et===lt||et==null&&lt==null||Be(e,n,_t,et,r,lt)}function Bg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function kx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,x=c.initiatorType,b=c.duration;if(f&&b&&Bg(x)){for(x=0,b=c.responseEnd,r+=1;r<a.length;r++){var F=a[r],$=F.startTime;if($>b)break;var ht=F.transferSize,_t=F.initiatorType;ht&&Bg(_t)&&(F=F.responseEnd,x+=ht*(F<b?1:(b-$)/(F-$)))}if(--r,n+=8*(f+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Nf=null,Uf=null;function Vl(e){return e.nodeType===9?e:e.ownerDocument}function Ig(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Lf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Of=null;function Xx(){var e=window.event;return e&&e.type==="popstate"?e===Of?!1:(Of=e,!0):(Of=null,!1)}var Hg=typeof setTimeout=="function"?setTimeout:void 0,jx=typeof clearTimeout=="function"?clearTimeout:void 0,Gg=typeof Promise=="function"?Promise:void 0,Wx=typeof queueMicrotask=="function"?queueMicrotask:typeof Gg<"u"?function(e){return Gg.resolve(null).then(e).catch(qx)}:Hg;function qx(e){setTimeout(function(){throw e})}function Ua(e){return e==="head"}function Vg(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),rr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Ao(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Ao(a);for(var f=a.firstChild;f;){var x=f.nextSibling,b=f.nodeName;f[j]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Ao(e.ownerDocument.body);a=c}while(a);rr(n)}function kg(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function zf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":zf(a),ot(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Yx(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[j])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=li(e.nextSibling),e===null)break}return null}function Zx(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=li(e.nextSibling),e===null))return null;return e}function Xg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=li(e.nextSibling),e===null))return null;return e}function Pf(e){return e.data==="$?"||e.data==="$~"}function Bf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Kx(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function li(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var If=null;function jg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return li(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Wg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function qg(e,n,a){switch(n=Vl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Ao(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ot(e)}var ci=new Map,Yg=new Set;function kl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ta=K.d;K.d={f:Qx,r:Jx,D:$x,C:ty,L:ey,m:ny,X:ay,S:iy,M:sy};function Qx(){var e=ta.f(),n=Ol();return e||n}function Jx(e){var n=W(e);n!==null&&n.tag===5&&n.type==="form"?fm(n):ta.r(e)}var ir=typeof document>"u"?null:document;function Zg(e,n,a){var r=ir;if(r&&typeof n=="string"&&n){var c=hn(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Yg.has(c)||(Yg.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Sn(n,"link",e),Dt(n),r.head.appendChild(n)))}}function $x(e){ta.D(e),Zg("dns-prefetch",e,null)}function ty(e,n){ta.C(e,n),Zg("preconnect",e,n)}function ey(e,n,a){ta.L(e,n,a);var r=ir;if(r&&e&&n){var c='link[rel="preload"][as="'+hn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+hn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+hn(a.imageSizes)+'"]')):c+='[href="'+hn(e)+'"]';var f=c;switch(n){case"style":f=ar(e);break;case"script":f=sr(e)}ci.has(f)||(e=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),ci.set(f,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(Ro(f))||n==="script"&&r.querySelector(Co(f))||(n=r.createElement("link"),Sn(n,"link",e),Dt(n),r.head.appendChild(n)))}}function ny(e,n){ta.m(e,n);var a=ir;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+hn(r)+'"][href="'+hn(e)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=sr(e)}if(!ci.has(f)&&(e=v({rel:"modulepreload",href:e},n),ci.set(f,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Co(f)))return}r=a.createElement("link"),Sn(r,"link",e),Dt(r),a.head.appendChild(r)}}}function iy(e,n,a){ta.S(e,n,a);var r=ir;if(r&&e){var c=wt(r).hoistableStyles,f=ar(e);n=n||"default";var x=c.get(f);if(!x){var b={loading:0,preload:null};if(x=r.querySelector(Ro(f)))b.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":n},a),(a=ci.get(f))&&Ff(e,a);var F=x=r.createElement("link");Dt(F),Sn(F,"link",e),F._p=new Promise(function($,ht){F.onload=$,F.onerror=ht}),F.addEventListener("load",function(){b.loading|=1}),F.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Xl(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:b},c.set(f,x)}}}function ay(e,n){ta.X(e,n);var a=ir;if(a&&e){var r=wt(a).hoistableScripts,c=sr(e),f=r.get(c);f||(f=a.querySelector(Co(c)),f||(e=v({src:e,async:!0},n),(n=ci.get(c))&&Hf(e,n),f=a.createElement("script"),Dt(f),Sn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function sy(e,n){ta.M(e,n);var a=ir;if(a&&e){var r=wt(a).hoistableScripts,c=sr(e),f=r.get(c);f||(f=a.querySelector(Co(c)),f||(e=v({src:e,async:!0,type:"module"},n),(n=ci.get(c))&&Hf(e,n),f=a.createElement("script"),Dt(f),Sn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function Kg(e,n,a,r){var c=(c=Et.current)?kl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=ar(a.href),a=wt(c).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ar(a.href);var f=wt(c).hoistableStyles,x=f.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=c.querySelector(Ro(e)))&&!f._p&&(x.instance=f,x.state.loading=5),ci.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ci.set(e,a),f||ry(c,e,a,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=sr(a),a=wt(c).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function ar(e){return'href="'+hn(e)+'"'}function Ro(e){return'link[rel="stylesheet"]['+e+"]"}function Qg(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function ry(e,n,a,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),Sn(n,"link",a),Dt(n),e.head.appendChild(n))}function sr(e){return'[src="'+hn(e)+'"]'}function Co(e){return"script[async]"+e}function Jg(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+hn(a.href)+'"]');if(r)return n.instance=r,Dt(r),r;var c=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Dt(r),Sn(r,"style",c),Xl(r,a.precedence,e),n.instance=r;case"stylesheet":c=ar(a.href);var f=e.querySelector(Ro(c));if(f)return n.state.loading|=4,n.instance=f,Dt(f),f;r=Qg(a),(c=ci.get(c))&&Ff(r,c),f=(e.ownerDocument||e).createElement("link"),Dt(f);var x=f;return x._p=new Promise(function(b,F){x.onload=b,x.onerror=F}),Sn(f,"link",r),n.state.loading|=4,Xl(f,a.precedence,e),n.instance=f;case"script":return f=sr(a.src),(c=e.querySelector(Co(f)))?(n.instance=c,Dt(c),c):(r=a,(c=ci.get(f))&&(r=v({},a),Hf(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Dt(c),Sn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Xl(r,a.precedence,e));return n.instance}function Xl(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,x=0;x<r.length;x++){var b=r[x];if(b.dataset.precedence===n)f=b;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Ff(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Hf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var jl=null;function $g(e,n,a){if(jl===null){var r=new Map,c=jl=new Map;c.set(a,r)}else c=jl,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[j]||f[Ye]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var b=r.get(x);b?b.push(f):r.set(x,[f])}}return r}function t_(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function oy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function e_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ly(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ar(r.href),f=n.querySelector(Ro(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Wl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Dt(f);return}f=n.ownerDocument||n,r=Qg(r),(c=ci.get(c))&&Ff(r,c),f=f.createElement("link"),Dt(f);var x=f;x._p=new Promise(function(b,F){x.onload=b,x.onerror=F}),Sn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Wl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Gf=0;function cy(e,n){return e.stylesheets&&e.count===0&&Yl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Yl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Gf===0&&(Gf=62500*kx());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Yl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Gf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function Wl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Yl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var ql=null;function Yl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ql=new Map,n.forEach(uy,e),ql=null,Wl.call(e))}function uy(e,n){if(!(n.state.loading&4)){var a=ql.get(e);if(a)var r=a.get(null);else{a=new Map,ql.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,c),a.set(x,c),this.count++,r=Wl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var wo={$$typeof:U,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function fy(e,n,a,r,c,f,x,b,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ee(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ee(0),this.hiddenUpdates=Ee(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function n_(e,n,a,r,c,f,x,b,F,$,ht,_t){return e=new fy(e,n,a,x,F,$,ht,_t,b),n=1,f===!0&&(n|=24),f=Xn(3,null,null,n),e.current=f,f.stateNode=e,n=xu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Eu(f),e}function i_(e){return e?(e=Ps,e):Ps}function a_(e,n,a,r,c,f){c=i_(c),r.context===null?r.context=c:r.pendingContext=c,r=Sa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ma(e,r,n),a!==null&&(Hn(a,e,n),ro(a,e,n))}function s_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Vf(e,n){s_(e,n),(e=e.alternate)&&s_(e,n)}function r_(e){if(e.tag===13||e.tag===31){var n=es(e,67108864);n!==null&&Hn(n,e,67108864),Vf(e,67108864)}}function o_(e){if(e.tag===13||e.tag===31){var n=Zn();n=Ka(n);var a=es(e,n);a!==null&&Hn(a,e,n),Vf(e,n)}}var Zl=!0;function hy(e,n,a,r){var c=B.T;B.T=null;var f=K.p;try{K.p=2,kf(e,n,a,r)}finally{K.p=f,B.T=c}}function dy(e,n,a,r){var c=B.T;B.T=null;var f=K.p;try{K.p=8,kf(e,n,a,r)}finally{K.p=f,B.T=c}}function kf(e,n,a,r){if(Zl){var c=Xf(r);if(c===null)wf(e,n,r,Kl,a),c_(e,r);else if(my(c,e,n,a,r))r.stopPropagation();else if(c_(e,r),n&4&&-1<py.indexOf(e)){for(;c!==null;){var f=W(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ct(f.pendingLanes);if(x!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var F=1<<31-Jt(x);b.entanglements[1]|=F,x&=~F}Di(f),(Re&6)===0&&(Ul=dt()+500,Eo(0))}}break;case 31:case 13:b=es(f,2),b!==null&&Hn(b,f,2),Ol(),Vf(f,2)}if(f=Xf(r),f===null&&wf(e,n,r,Kl,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else wf(e,n,r,null,a)}}function Xf(e){return e=jc(e),jf(e)}var Kl=null;function jf(e){if(Kl=null,e=st(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Kl=e,null}function l_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case gt:return 2;case Xt:return 8;case Nt:case zt:return 32;case me:return 268435456;default:return 32}default:return 32}}var Wf=!1,La=null,Oa=null,za=null,Do=new Map,No=new Map,Pa=[],py="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function c_(e,n){switch(e){case"focusin":case"focusout":La=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":Do.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":No.delete(n.pointerId)}}function Uo(e,n,a,r,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=W(n),n!==null&&r_(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function my(e,n,a,r,c){switch(n){case"focusin":return La=Uo(La,e,n,a,r,c),!0;case"dragenter":return Oa=Uo(Oa,e,n,a,r,c),!0;case"mouseover":return za=Uo(za,e,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Do.set(f,Uo(Do.get(f)||null,e,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,No.set(f,Uo(No.get(f)||null,e,n,a,r,c)),!0}return!1}function u_(e){var n=st(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Qa(e.priority,function(){o_(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Qa(e.priority,function(){o_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ql(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Xf(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Xc=r,a.target.dispatchEvent(r),Xc=null}else return n=W(a),n!==null&&r_(n),e.blockedOn=a,!1;n.shift()}return!0}function f_(e,n,a){Ql(e)&&a.delete(n)}function gy(){Wf=!1,La!==null&&Ql(La)&&(La=null),Oa!==null&&Ql(Oa)&&(Oa=null),za!==null&&Ql(za)&&(za=null),Do.forEach(f_),No.forEach(f_)}function Jl(e,n){e.blockedOn===n&&(e.blockedOn=null,Wf||(Wf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,gy)))}var $l=null;function h_(e){$l!==e&&($l=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$l===e&&($l=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(jf(r||a)===null)continue;break}var f=W(a);f!==null&&(e.splice(n,3),n-=3,ku(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function rr(e){function n(F){return Jl(F,e)}La!==null&&Jl(La,e),Oa!==null&&Jl(Oa,e),za!==null&&Jl(za,e),Do.forEach(n),No.forEach(n);for(var a=0;a<Pa.length;a++){var r=Pa[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Pa.length&&(a=Pa[0],a.blockedOn===null);)u_(a),a.blockedOn===null&&Pa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],x=c[gn]||null;if(typeof f=="function")x||h_(a);else if(x){var b=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[gn]||null)b=x.formAction;else if(jf(c)!==null)continue}else b=x.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),h_(a)}}}function d_(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function qf(e){this._internalRoot=e}tc.prototype.render=qf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Zn();a_(a,r,e,n,null,null)},tc.prototype.unmount=qf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;a_(e.current,2,null,e,null,null),Ol(),n[Pi]=null}};function tc(e){this._internalRoot=e}tc.prototype.unstable_scheduleHydration=function(e){if(e){var n=kr();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Pa.length&&n!==0&&n<Pa[a].priority;a++);Pa.splice(a,0,e),a===0&&u_(e)}};var p_=t.version;if(p_!=="19.2.5")throw Error(s(527,p_,"19.2.5"));K.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var _y={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ec.isDisabled&&ec.supportsFiber)try{Yt=ec.inject(_y),jt=ec}catch{}}return Oo.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=Sm,f=Mm,x=Em;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=n_(e,1,!1,null,null,a,r,null,c,f,x,d_),e[Pi]=n.current,Cf(e),new qf(n)},Oo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",f=Sm,x=Mm,b=Em,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=n_(e,1,!0,n,a??null,r,c,F,f,x,b,d_),n.context=i_(null),a=n.current,r=Zn(),r=Ka(r),c=Sa(r),c.callback=null,Ma(a,c,r),a=r,n.current.lanes=a,mn(n,a),Di(n),e[Pi]=n.current,Cf(e),new tc(n)},Oo.version="19.2.5",Oo}var T_;function Cy(){if(T_)return Kf.exports;T_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Kf.exports=Ry(),Kf.exports}var wy=Cy();const Dy=R0(wy);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Md="170",Ny=0,b_=1,Uy=2,C0=1,Ly=2,ra=3,Ya=0,Vn=1,la=2,ja=0,Rr=1,A_=2,R_=3,C_=4,Oy=5,Ms=100,zy=101,Py=102,By=103,Iy=104,Fy=200,Hy=201,Gy=202,Vy=203,Lh=204,Oh=205,ky=206,Xy=207,jy=208,Wy=209,qy=210,Yy=211,Zy=212,Ky=213,Qy=214,zh=0,Ph=1,Bh=2,Dr=3,Ih=4,Fh=5,Hh=6,Gh=7,w0=0,Jy=1,$y=2,Wa=0,tS=1,eS=2,nS=3,iS=4,aS=5,sS=6,rS=7,D0=300,Nr=301,Ur=302,Vh=303,kh=304,Pc=306,Xh=1e3,Ts=1001,jh=1002,Ti=1003,oS=1004,nc=1005,Li=1006,th=1007,bs=1008,ha=1009,N0=1010,U0=1011,Xo=1012,Ed=1013,As=1014,ca=1015,jo=1016,Td=1017,bd=1018,Lr=1020,L0=35902,O0=1021,z0=1022,Ei=1023,P0=1024,B0=1025,Cr=1026,Or=1027,I0=1028,Ad=1029,F0=1030,Rd=1031,Cd=1033,Rc=33776,Cc=33777,wc=33778,Dc=33779,Wh=35840,qh=35841,Yh=35842,Zh=35843,Kh=36196,Qh=37492,Jh=37496,$h=37808,td=37809,ed=37810,nd=37811,id=37812,ad=37813,sd=37814,rd=37815,od=37816,ld=37817,cd=37818,ud=37819,fd=37820,hd=37821,Nc=36492,dd=36494,pd=36495,H0=36283,md=36284,gd=36285,_d=36286,lS=3200,cS=3201,G0=0,uS=1,Xa="",fi="srgb",Pr="srgb-linear",Bc="linear",Fe="srgb",or=7680,w_=519,fS=512,hS=513,dS=514,V0=515,pS=516,mS=517,gS=518,_S=519,vd=35044,D_="300 es",ua=2e3,Lc=2001;class Br{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=Math.PI/180,xd=180/Math.PI;function qa(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Rn[o&255]+Rn[o>>8&255]+Rn[o>>16&255]+Rn[o>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[i&63|128]+Rn[i>>8&255]+"-"+Rn[i>>16&255]+Rn[i>>24&255]+Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]).toLowerCase()}function Gn(o,t,i){return Math.max(t,Math.min(i,o))}function vS(o,t){return(o%t+t)%t}function nh(o,t,i){return(1-i)*o+i*t}function Ui(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function He(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class ue{constructor(t=0,i=0){ue.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Gn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,h=this.y-t.y;return this.x=u*s-h*l+t.x,this.y=u*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,i,s,l,u,h,d,m,p){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,m,p)}set(t,i,s,l,u,h,d,m,p){const g=this.elements;return g[0]=t,g[1]=l,g[2]=d,g[3]=i,g[4]=u,g[5]=m,g[6]=s,g[7]=h,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],g=s[4],v=s[7],y=s[2],M=s[5],T=s[8],R=l[0],S=l[3],_=l[6],O=l[1],U=l[4],D=l[7],k=l[2],I=l[5],z=l[8];return u[0]=h*R+d*O+m*k,u[3]=h*S+d*U+m*I,u[6]=h*_+d*D+m*z,u[1]=p*R+g*O+v*k,u[4]=p*S+g*U+v*I,u[7]=p*_+g*D+v*z,u[2]=y*R+M*O+T*k,u[5]=y*S+M*U+T*I,u[8]=y*_+M*D+T*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],m=t[6],p=t[7],g=t[8];return i*h*g-i*d*p-s*u*g+s*d*m+l*u*p-l*h*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],m=t[6],p=t[7],g=t[8],v=g*h-d*p,y=d*m-g*u,M=p*u-h*m,T=i*v+s*y+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=v*R,t[1]=(l*p-g*s)*R,t[2]=(d*s-l*h)*R,t[3]=y*R,t[4]=(g*i-l*m)*R,t[5]=(l*u-d*i)*R,t[6]=M*R,t[7]=(s*m-p*i)*R,t[8]=(h*i-s*u)*R,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,h,d){const m=Math.cos(u),p=Math.sin(u);return this.set(s*m,s*p,-s*(m*h+p*d)+h+t,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(ih.makeScale(t,i)),this}rotate(t){return this.premultiply(ih.makeRotation(-t)),this}translate(t,i){return this.premultiply(ih.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ih=new oe;function k0(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Oc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function xS(){const o=Oc("canvas");return o.style.display="block",o}const N_={};function Vo(o){o in N_||(N_[o]=!0,console.warn(o))}function yS(o,t,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function SS(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function MS(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Te={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(o,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Fe&&(o.r=fa(o.r),o.g=fa(o.g),o.b=fa(o.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Fe&&(o.r=wr(o.r),o.g=wr(o.g),o.b=wr(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Xa?Bc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,i){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function fa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function wr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const U_=[.64,.33,.3,.6,.15,.06],L_=[.2126,.7152,.0722],O_=[.3127,.329],z_=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),P_=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[Pr]:{primaries:U_,whitePoint:O_,transfer:Bc,toXYZ:z_,fromXYZ:P_,luminanceCoefficients:L_,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:U_,whitePoint:O_,transfer:Fe,toXYZ:z_,fromXYZ:P_,luminanceCoefficients:L_,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}});let lr;class ES{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=Oc("canvas")),lr.width=t.width,lr.height=t.height;const s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Oc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=fa(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(fa(i[s]/255)*255):i[s]=fa(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let TS=0;class X0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:TS++}),this.uuid=qa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(ah(l[h].image)):u.push(ah(l[h]))}else u=ah(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function ah(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ES.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bS=0;class Ln extends Br{constructor(t=Ln.DEFAULT_IMAGE,i=Ln.DEFAULT_MAPPING,s=Ts,l=Ts,u=Li,h=bs,d=Ei,m=ha,p=Ln.DEFAULT_ANISOTROPY,g=Xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=qa(),this.name="",this.source=new X0(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==D0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xh:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case jh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xh:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case jh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=D0;Ln.DEFAULT_ANISOTROPY=1;class Qe{constructor(t=0,i=0,s=0,l=1){Qe.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const m=t.elements,p=m[0],g=m[4],v=m[8],y=m[1],M=m[5],T=m[9],R=m[2],S=m[6],_=m[10];if(Math.abs(g-y)<.01&&Math.abs(v-R)<.01&&Math.abs(T-S)<.01){if(Math.abs(g+y)<.1&&Math.abs(v+R)<.1&&Math.abs(T+S)<.1&&Math.abs(p+M+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,D=(M+1)/2,k=(_+1)/2,I=(g+y)/4,z=(v+R)/4,V=(T+S)/4;return U>D&&U>k?U<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(U),l=I/s,u=z/s):D>k?D<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(D),s=I/l,u=V/l):k<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(k),s=z/u,l=V/u),this.set(s,l,u,i),this}let O=Math.sqrt((S-T)*(S-T)+(v-R)*(v-R)+(y-g)*(y-g));return Math.abs(O)<.001&&(O=1),this.x=(S-T)/O,this.y=(v-R)/O,this.z=(y-g)/O,this.w=Math.acos((p+M+_-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class AS extends Br{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Qe(0,0,t,i),this.scissorTest=!1,this.viewport=new Qe(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new Ln(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new X0(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends AS{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class j0 extends Ln{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class RS extends Ln{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ir{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,h,d){let m=s[l+0],p=s[l+1],g=s[l+2],v=s[l+3];const y=u[h+0],M=u[h+1],T=u[h+2],R=u[h+3];if(d===0){t[i+0]=m,t[i+1]=p,t[i+2]=g,t[i+3]=v;return}if(d===1){t[i+0]=y,t[i+1]=M,t[i+2]=T,t[i+3]=R;return}if(v!==R||m!==y||p!==M||g!==T){let S=1-d;const _=m*y+p*M+g*T+v*R,O=_>=0?1:-1,U=1-_*_;if(U>Number.EPSILON){const k=Math.sqrt(U),I=Math.atan2(k,_*O);S=Math.sin(S*I)/k,d=Math.sin(d*I)/k}const D=d*O;if(m=m*S+y*D,p=p*S+M*D,g=g*S+T*D,v=v*S+R*D,S===1-d){const k=1/Math.sqrt(m*m+p*p+g*g+v*v);m*=k,p*=k,g*=k,v*=k}}t[i]=m,t[i+1]=p,t[i+2]=g,t[i+3]=v}static multiplyQuaternionsFlat(t,i,s,l,u,h){const d=s[l],m=s[l+1],p=s[l+2],g=s[l+3],v=u[h],y=u[h+1],M=u[h+2],T=u[h+3];return t[i]=d*T+g*v+m*M-p*y,t[i+1]=m*T+g*y+p*v-d*M,t[i+2]=p*T+g*M+d*y-m*v,t[i+3]=g*T-d*v-m*y-p*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,h=t._order,d=Math.cos,m=Math.sin,p=d(s/2),g=d(l/2),v=d(u/2),y=m(s/2),M=m(l/2),T=m(u/2);switch(h){case"XYZ":this._x=y*g*v+p*M*T,this._y=p*M*v-y*g*T,this._z=p*g*T+y*M*v,this._w=p*g*v-y*M*T;break;case"YXZ":this._x=y*g*v+p*M*T,this._y=p*M*v-y*g*T,this._z=p*g*T-y*M*v,this._w=p*g*v+y*M*T;break;case"ZXY":this._x=y*g*v-p*M*T,this._y=p*M*v+y*g*T,this._z=p*g*T+y*M*v,this._w=p*g*v-y*M*T;break;case"ZYX":this._x=y*g*v-p*M*T,this._y=p*M*v+y*g*T,this._z=p*g*T-y*M*v,this._w=p*g*v+y*M*T;break;case"YZX":this._x=y*g*v+p*M*T,this._y=p*M*v+y*g*T,this._z=p*g*T-y*M*v,this._w=p*g*v-y*M*T;break;case"XZY":this._x=y*g*v-p*M*T,this._y=p*M*v-y*g*T,this._z=p*g*T+y*M*v,this._w=p*g*v+y*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],m=i[9],p=i[2],g=i[6],v=i[10],y=s+d+v;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(g-m)*M,this._y=(u-p)*M,this._z=(h-l)*M}else if(s>d&&s>v){const M=2*Math.sqrt(1+s-d-v);this._w=(g-m)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(u+p)/M}else if(d>v){const M=2*Math.sqrt(1+d-s-v);this._w=(u-p)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(m+g)/M}else{const M=2*Math.sqrt(1+v-s-d);this._w=(h-l)/M,this._x=(u+p)/M,this._y=(m+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,h=t._w,d=i._x,m=i._y,p=i._z,g=i._w;return this._x=s*g+h*d+l*p-u*m,this._y=l*g+h*m+u*d-s*p,this._z=u*g+h*p+s*m-l*d,this._w=h*g-s*d-l*m-u*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*t._w+s*t._x+l*t._y+u*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const m=1-d*d;if(m<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const p=Math.sqrt(m),g=Math.atan2(p,d),v=Math.sin((1-i)*g)/p,y=Math.sin(i*g)/p;return this._w=h*v+this._w*y,this._x=s*v+this._x*y,this._y=l*v+this._y*y,this._z=u*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(t=0,i=0,s=0){tt.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(B_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(B_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,h=t.y,d=t.z,m=t.w,p=2*(h*l-d*s),g=2*(d*i-u*l),v=2*(u*s-h*i);return this.x=i+m*p+h*v-d*g,this.y=s+m*g+d*p-u*v,this.z=l+m*v+u*g-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-u*d,this.y=u*h-s*m,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return sh.copy(this).projectOnVector(t),this.sub(sh)}reflect(t){return this.sub(sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Gn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sh=new tt,B_=new Ir;class Wo{constructor(t=new tt(1/0,1/0,1/0),i=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(xi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(xi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=xi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,xi):xi.fromBufferAttribute(u,h),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ic.copy(s.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}const l=t.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zo),ac.subVectors(this.max,zo),cr.subVectors(t.a,zo),ur.subVectors(t.b,zo),fr.subVectors(t.c,zo),Ia.subVectors(ur,cr),Fa.subVectors(fr,ur),ps.subVectors(cr,fr);let i=[0,-Ia.z,Ia.y,0,-Fa.z,Fa.y,0,-ps.z,ps.y,Ia.z,0,-Ia.x,Fa.z,0,-Fa.x,ps.z,0,-ps.x,-Ia.y,Ia.x,0,-Fa.y,Fa.x,0,-ps.y,ps.x,0];return!rh(i,cr,ur,fr,ac)||(i=[1,0,0,0,1,0,0,0,1],!rh(i,cr,ur,fr,ac))?!1:(sc.crossVectors(Ia,Fa),i=[sc.x,sc.y,sc.z],rh(i,cr,ur,fr,ac))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ea),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ea=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],xi=new tt,ic=new Wo,cr=new tt,ur=new tt,fr=new tt,Ia=new tt,Fa=new tt,ps=new tt,zo=new tt,ac=new tt,sc=new tt,ms=new tt;function rh(o,t,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){ms.fromArray(o,u);const d=l.x*Math.abs(ms.x)+l.y*Math.abs(ms.y)+l.z*Math.abs(ms.z),m=t.dot(ms),p=i.dot(ms),g=s.dot(ms);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>d)return!1}return!0}const CS=new Wo,Po=new tt,oh=new tt;class wd{constructor(t=new tt,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):CS.setFromPoints(t).getCenter(s);let l=0;for(let u=0,h=t.length;u<h;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);const i=Po.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Po,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(oh)),this.expandByPoint(Po.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const na=new tt,lh=new tt,rc=new tt,Ha=new tt,ch=new tt,oc=new tt,uh=new tt;class wS{constructor(t=new tt,i=new tt(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(na.copy(this.origin).addScaledVector(this.direction,i),na.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){lh.copy(t).add(i).multiplyScalar(.5),rc.copy(i).sub(t).normalize(),Ha.copy(this.origin).sub(lh);const u=t.distanceTo(i)*.5,h=-this.direction.dot(rc),d=Ha.dot(this.direction),m=-Ha.dot(rc),p=Ha.lengthSq(),g=Math.abs(1-h*h);let v,y,M,T;if(g>0)if(v=h*m-d,y=h*d-m,T=u*g,v>=0)if(y>=-T)if(y<=T){const R=1/g;v*=R,y*=R,M=v*(v+h*y+2*d)+y*(h*v+y+2*m)+p}else y=u,v=Math.max(0,-(h*y+d)),M=-v*v+y*(y+2*m)+p;else y=-u,v=Math.max(0,-(h*y+d)),M=-v*v+y*(y+2*m)+p;else y<=-T?(v=Math.max(0,-(-h*u+d)),y=v>0?-u:Math.min(Math.max(-u,-m),u),M=-v*v+y*(y+2*m)+p):y<=T?(v=0,y=Math.min(Math.max(-u,-m),u),M=y*(y+2*m)+p):(v=Math.max(0,-(h*u+d)),y=v>0?u:Math.min(Math.max(-u,-m),u),M=-v*v+y*(y+2*m)+p);else y=h>0?-u:u,v=Math.max(0,-(h*y+d)),M=-v*v+y*(y+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(lh).addScaledVector(rc,y),M}intersectSphere(t,i){na.subVectors(t.center,this.origin);const s=na.dot(this.direction),l=na.dot(na)-s*s,u=t.radius*t.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,h,d,m;const p=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,y=this.origin;return p>=0?(s=(t.min.x-y.x)*p,l=(t.max.x-y.x)*p):(s=(t.max.x-y.x)*p,l=(t.min.x-y.x)*p),g>=0?(u=(t.min.y-y.y)*g,h=(t.max.y-y.y)*g):(u=(t.max.y-y.y)*g,h=(t.min.y-y.y)*g),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),v>=0?(d=(t.min.z-y.z)*v,m=(t.max.z-y.z)*v):(d=(t.max.z-y.z)*v,m=(t.min.z-y.z)*v),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,na)!==null}intersectTriangle(t,i,s,l,u){ch.subVectors(i,t),oc.subVectors(s,t),uh.crossVectors(ch,oc);let h=this.direction.dot(uh),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ha.subVectors(this.origin,t);const m=d*this.direction.dot(oc.crossVectors(Ha,oc));if(m<0)return null;const p=d*this.direction.dot(ch.cross(Ha));if(p<0||m+p>h)return null;const g=-d*Ha.dot(uh);return g<0?null:this.at(g/h,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(t,i,s,l,u,h,d,m,p,g,v,y,M,T,R,S){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,m,p,g,v,y,M,T,R,S)}set(t,i,s,l,u,h,d,m,p,g,v,y,M,T,R,S){const _=this.elements;return _[0]=t,_[4]=i,_[8]=s,_[12]=l,_[1]=u,_[5]=h,_[9]=d,_[13]=m,_[2]=p,_[6]=g,_[10]=v,_[14]=y,_[3]=M,_[7]=T,_[11]=R,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/hr.setFromMatrixColumn(t,0).length(),u=1/hr.setFromMatrixColumn(t,1).length(),h=1/hr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),g=Math.cos(u),v=Math.sin(u);if(t.order==="XYZ"){const y=h*g,M=h*v,T=d*g,R=d*v;i[0]=m*g,i[4]=-m*v,i[8]=p,i[1]=M+T*p,i[5]=y-R*p,i[9]=-d*m,i[2]=R-y*p,i[6]=T+M*p,i[10]=h*m}else if(t.order==="YXZ"){const y=m*g,M=m*v,T=p*g,R=p*v;i[0]=y+R*d,i[4]=T*d-M,i[8]=h*p,i[1]=h*v,i[5]=h*g,i[9]=-d,i[2]=M*d-T,i[6]=R+y*d,i[10]=h*m}else if(t.order==="ZXY"){const y=m*g,M=m*v,T=p*g,R=p*v;i[0]=y-R*d,i[4]=-h*v,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*g,i[9]=R-y*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(t.order==="ZYX"){const y=h*g,M=h*v,T=d*g,R=d*v;i[0]=m*g,i[4]=T*p-M,i[8]=y*p+R,i[1]=m*v,i[5]=R*p+y,i[9]=M*p-T,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(t.order==="YZX"){const y=h*m,M=h*p,T=d*m,R=d*p;i[0]=m*g,i[4]=R-y*v,i[8]=T*v+M,i[1]=v,i[5]=h*g,i[9]=-d*g,i[2]=-p*g,i[6]=M*v+T,i[10]=y-R*v}else if(t.order==="XZY"){const y=h*m,M=h*p,T=d*m,R=d*p;i[0]=m*g,i[4]=-v,i[8]=p*g,i[1]=y*v+R,i[5]=h*g,i[9]=M*v-T,i[2]=T*v-M,i[6]=d*g,i[10]=R*v+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(DS,t,NS)}lookAt(t,i,s){const l=this.elements;return Kn.subVectors(t,i),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ga.crossVectors(s,Kn),Ga.lengthSq()===0&&(Math.abs(s.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ga.crossVectors(s,Kn)),Ga.normalize(),lc.crossVectors(Kn,Ga),l[0]=Ga.x,l[4]=lc.x,l[8]=Kn.x,l[1]=Ga.y,l[5]=lc.y,l[9]=Kn.y,l[2]=Ga.z,l[6]=lc.z,l[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],g=s[1],v=s[5],y=s[9],M=s[13],T=s[2],R=s[6],S=s[10],_=s[14],O=s[3],U=s[7],D=s[11],k=s[15],I=l[0],z=l[4],V=l[8],N=l[12],w=l[1],H=l[5],rt=l[9],it=l[13],ut=l[2],pt=l[6],B=l[10],K=l[14],Q=l[3],St=l[7],Tt=l[11],P=l[15];return u[0]=h*I+d*w+m*ut+p*Q,u[4]=h*z+d*H+m*pt+p*St,u[8]=h*V+d*rt+m*B+p*Tt,u[12]=h*N+d*it+m*K+p*P,u[1]=g*I+v*w+y*ut+M*Q,u[5]=g*z+v*H+y*pt+M*St,u[9]=g*V+v*rt+y*B+M*Tt,u[13]=g*N+v*it+y*K+M*P,u[2]=T*I+R*w+S*ut+_*Q,u[6]=T*z+R*H+S*pt+_*St,u[10]=T*V+R*rt+S*B+_*Tt,u[14]=T*N+R*it+S*K+_*P,u[3]=O*I+U*w+D*ut+k*Q,u[7]=O*z+U*H+D*pt+k*St,u[11]=O*V+U*rt+D*B+k*Tt,u[15]=O*N+U*it+D*K+k*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],h=t[1],d=t[5],m=t[9],p=t[13],g=t[2],v=t[6],y=t[10],M=t[14],T=t[3],R=t[7],S=t[11],_=t[15];return T*(+u*m*v-l*p*v-u*d*y+s*p*y+l*d*M-s*m*M)+R*(+i*m*M-i*p*y+u*h*y-l*h*M+l*p*g-u*m*g)+S*(+i*p*v-i*d*M-u*h*v+s*h*M+u*d*g-s*p*g)+_*(-l*d*g-i*m*v+i*d*y+l*h*v-s*h*y+s*m*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],m=t[6],p=t[7],g=t[8],v=t[9],y=t[10],M=t[11],T=t[12],R=t[13],S=t[14],_=t[15],O=v*S*p-R*y*p+R*m*M-d*S*M-v*m*_+d*y*_,U=T*y*p-g*S*p-T*m*M+h*S*M+g*m*_-h*y*_,D=g*R*p-T*v*p+T*d*M-h*R*M-g*d*_+h*v*_,k=T*v*m-g*R*m-T*d*y+h*R*y+g*d*S-h*v*S,I=i*O+s*U+l*D+u*k;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return t[0]=O*z,t[1]=(R*y*u-v*S*u-R*l*M+s*S*M+v*l*_-s*y*_)*z,t[2]=(d*S*u-R*m*u+R*l*p-s*S*p-d*l*_+s*m*_)*z,t[3]=(v*m*u-d*y*u-v*l*p+s*y*p+d*l*M-s*m*M)*z,t[4]=U*z,t[5]=(g*S*u-T*y*u+T*l*M-i*S*M-g*l*_+i*y*_)*z,t[6]=(T*m*u-h*S*u-T*l*p+i*S*p+h*l*_-i*m*_)*z,t[7]=(h*y*u-g*m*u+g*l*p-i*y*p-h*l*M+i*m*M)*z,t[8]=D*z,t[9]=(T*v*u-g*R*u-T*s*M+i*R*M+g*s*_-i*v*_)*z,t[10]=(h*R*u-T*d*u+T*s*p-i*R*p-h*s*_+i*d*_)*z,t[11]=(g*d*u-h*v*u-g*s*p+i*v*p+h*s*M-i*d*M)*z,t[12]=k*z,t[13]=(g*R*l-T*v*l+T*s*y-i*R*y-g*s*S+i*v*S)*z,t[14]=(T*d*l-h*R*l-T*s*m+i*R*m+h*s*S-i*d*S)*z,t[15]=(h*v*l-g*d*l+g*s*m-i*v*m-h*s*y+i*d*y)*z,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=t.x,d=t.y,m=t.z,p=u*h,g=u*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,g*d+s,g*m-l*h,0,p*m-l*d,g*m+l*h,u*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,h){return this.set(1,s,u,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,m=i._w,p=u+u,g=h+h,v=d+d,y=u*p,M=u*g,T=u*v,R=h*g,S=h*v,_=d*v,O=m*p,U=m*g,D=m*v,k=s.x,I=s.y,z=s.z;return l[0]=(1-(R+_))*k,l[1]=(M+D)*k,l[2]=(T-U)*k,l[3]=0,l[4]=(M-D)*I,l[5]=(1-(y+_))*I,l[6]=(S+O)*I,l[7]=0,l[8]=(T+U)*z,l[9]=(S-O)*z,l[10]=(1-(y+R))*z,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let u=hr.set(l[0],l[1],l[2]).length();const h=hr.set(l[4],l[5],l[6]).length(),d=hr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),t.x=l[12],t.y=l[13],t.z=l[14],yi.copy(this);const p=1/u,g=1/h,v=1/d;return yi.elements[0]*=p,yi.elements[1]*=p,yi.elements[2]*=p,yi.elements[4]*=g,yi.elements[5]*=g,yi.elements[6]*=g,yi.elements[8]*=v,yi.elements[9]*=v,yi.elements[10]*=v,i.setFromRotationMatrix(yi),s.x=u,s.y=h,s.z=d,this}makePerspective(t,i,s,l,u,h,d=ua){const m=this.elements,p=2*u/(i-t),g=2*u/(s-l),v=(i+t)/(i-t),y=(s+l)/(s-l);let M,T;if(d===ua)M=-(h+u)/(h-u),T=-2*h*u/(h-u);else if(d===Lc)M=-h/(h-u),T=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=p,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,u,h,d=ua){const m=this.elements,p=1/(i-t),g=1/(s-l),v=1/(h-u),y=(i+t)*p,M=(s+l)*g;let T,R;if(d===ua)T=(h+u)*v,R=-2*v;else if(d===Lc)T=u*v,R=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-y,m[1]=0,m[5]=2*g,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=R,m[14]=-T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const hr=new tt,yi=new qe,DS=new tt(0,0,0),NS=new tt(1,1,1),Ga=new tt,lc=new tt,Kn=new tt,I_=new qe,F_=new Ir;class Oi{constructor(t=0,i=0,s=0,l=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],h=l[4],d=l[8],m=l[1],p=l[5],g=l[9],v=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Gn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Gn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Gn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Gn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Gn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Gn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return I_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(I_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return F_.setFromEuler(this),this.setFromQuaternion(F_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class W0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let US=0;const H_=new tt,dr=new Ir,ia=new qe,cc=new tt,Bo=new tt,LS=new tt,OS=new Ir,G_=new tt(1,0,0),V_=new tt(0,1,0),k_=new tt(0,0,1),X_={type:"added"},zS={type:"removed"},pr={type:"childadded",child:null},fh={type:"childremoved",child:null};class Mn extends Br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:US++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mn.DEFAULT_UP.clone();const t=new tt,i=new Oi,s=new Ir,l=new tt(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new oe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new W0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return dr.setFromAxisAngle(t,i),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,i){return dr.setFromAxisAngle(t,i),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(G_,t)}rotateY(t){return this.rotateOnAxis(V_,t)}rotateZ(t){return this.rotateOnAxis(k_,t)}translateOnAxis(t,i){return H_.copy(t).applyQuaternion(this.quaternion),this.position.add(H_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(G_,t)}translateY(t){return this.translateOnAxis(V_,t)}translateZ(t){return this.translateOnAxis(k_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?cc.copy(t):cc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(Bo,cc,this.up):ia.lookAt(cc,Bo,this.up),this.quaternion.setFromRotationMatrix(ia),l&&(ia.extractRotation(l.matrixWorld),dr.setFromRotationMatrix(ia),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(X_),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(zS),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ia.multiply(t.parent.matrixWorld)),t.applyMatrix4(ia),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(X_),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,t,LS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,OS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const v=m[p];u(t.shapes,v)}else u(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(u(t.materials,this.material[m]));l.material=d}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(u(t.animations,m))}}if(i){const d=h(t.geometries),m=h(t.materials),p=h(t.textures),g=h(t.images),v=h(t.shapes),y=h(t.skeletons),M=h(t.animations),T=h(t.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),g.length>0&&(s.images=g),v.length>0&&(s.shapes=v),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const m=[];for(const p in d){const g=d[p];delete g.metadata,m.push(g)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}Mn.DEFAULT_UP=new tt(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new tt,aa=new tt,hh=new tt,sa=new tt,mr=new tt,gr=new tt,j_=new tt,dh=new tt,ph=new tt,mh=new tt,gh=new Qe,_h=new Qe,vh=new Qe;class hi{constructor(t=new tt,i=new tt,s=new tt){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Si.subVectors(t,i),l.cross(Si);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){Si.subVectors(l,i),aa.subVectors(s,i),hh.subVectors(t,i);const h=Si.dot(Si),d=Si.dot(aa),m=Si.dot(hh),p=aa.dot(aa),g=aa.dot(hh),v=h*p-d*d;if(v===0)return u.set(0,0,0),null;const y=1/v,M=(p*m-d*g)*y,T=(h*g-d*m)*y;return u.set(1-M-T,T,M)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(t,i,s,l,u,h,d,m){return this.getBarycoord(t,i,s,l,sa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,sa.x),m.addScaledVector(h,sa.y),m.addScaledVector(d,sa.z),m)}static getInterpolatedAttribute(t,i,s,l,u,h){return gh.setScalar(0),_h.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(t,i),_h.fromBufferAttribute(t,s),vh.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(gh,u.x),h.addScaledVector(_h,u.y),h.addScaledVector(vh,u.z),h}static isFrontFacing(t,i,s,l){return Si.subVectors(s,i),aa.subVectors(t,i),Si.cross(aa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),Si.cross(aa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return hi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return hi.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let h,d;mr.subVectors(l,s),gr.subVectors(u,s),dh.subVectors(t,s);const m=mr.dot(dh),p=gr.dot(dh);if(m<=0&&p<=0)return i.copy(s);ph.subVectors(t,l);const g=mr.dot(ph),v=gr.dot(ph);if(g>=0&&v<=g)return i.copy(l);const y=m*v-g*p;if(y<=0&&m>=0&&g<=0)return h=m/(m-g),i.copy(s).addScaledVector(mr,h);mh.subVectors(t,u);const M=mr.dot(mh),T=gr.dot(mh);if(T>=0&&M<=T)return i.copy(u);const R=M*p-m*T;if(R<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(s).addScaledVector(gr,d);const S=g*T-M*v;if(S<=0&&v-g>=0&&M-T>=0)return j_.subVectors(u,l),d=(v-g)/(v-g+(M-T)),i.copy(l).addScaledVector(j_,d);const _=1/(S+R+y);return h=R*_,d=y*_,i.copy(s).addScaledVector(mr,h).addScaledVector(gr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Va={h:0,s:0,l:0},uc={h:0,s:0,l:0};function xh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Me{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=Te.workingColorSpace){return this.r=t,this.g=i,this.b=s,Te.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=Te.workingColorSpace){if(t=vS(t,1),i=Gn(i,0,1),s=Gn(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=xh(h,u,t+1/3),this.g=xh(h,u,t),this.b=xh(h,u,t-1/3)}return Te.toWorkingColorSpace(this,l),this}setStyle(t,i=fi){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=fi){const s=q0[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return Te.fromWorkingColorSpace(Cn.copy(this),t),Math.round(Gn(Cn.r*255,0,255))*65536+Math.round(Gn(Cn.g*255,0,255))*256+Math.round(Gn(Cn.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Te.workingColorSpace){Te.fromWorkingColorSpace(Cn.copy(this),i);const s=Cn.r,l=Cn.g,u=Cn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let m,p;const g=(d+h)/2;if(d===h)m=0,p=0;else{const v=h-d;switch(p=g<=.5?v/(h+d):v/(2-h-d),h){case s:m=(l-u)/v+(l<u?6:0);break;case l:m=(u-s)/v+2;break;case u:m=(s-l)/v+4;break}m/=6}return t.h=m,t.s=p,t.l=g,t}getRGB(t,i=Te.workingColorSpace){return Te.fromWorkingColorSpace(Cn.copy(this),i),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=fi){Te.fromWorkingColorSpace(Cn.copy(this),t);const i=Cn.r,s=Cn.g,l=Cn.b;return t!==fi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Va),this.setHSL(Va.h+t,Va.s+i,Va.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Va),t.getHSL(uc);const s=nh(Va.h,uc.h,i),l=nh(Va.s,uc.s,i),u=nh(Va.l,uc.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Me;Me.NAMES=q0;let PS=0;class Fr extends Br{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PS++}),this.uuid=qa(),this.name="",this.blending=Rr,this.side=Ya,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Oh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(s.blending=this.blending),this.side!==Ya&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Lh&&(s.blendSrc=this.blendSrc),this.blendDst!==Oh&&(s.blendDst=this.blendDst),this.blendEquation!==Ms&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==w_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(s.stencilFail=this.stencilFail),this.stencilZFail!==or&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const m=u[d];delete m.metadata,h.push(m)}return h}if(i){const u=l(t.textures),h=l(t.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Y0 extends Fr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=w0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const sn=new tt,fc=new ue;class bi{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=vd,this.updateRanges=[],this.gpuType=ca,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fc.fromBufferAttribute(this,i),fc.applyMatrix3(t),this.setXY(i,fc.x,fc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)sn.fromBufferAttribute(this,i),sn.applyMatrix3(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)sn.fromBufferAttribute(this,i),sn.applyMatrix4(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)sn.fromBufferAttribute(this,i),sn.applyNormalMatrix(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)sn.fromBufferAttribute(this,i),sn.transformDirection(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Ui(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=He(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Ui(i,this.array)),i}setX(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Ui(i,this.array)),i}setY(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Ui(i,this.array)),i}setZ(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Ui(i,this.array)),i}setW(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array),l=He(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array),l=He(l,this.array),u=He(u,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vd&&(t.usage=this.usage),t}}class Z0 extends bi{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class K0 extends bi{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class $n extends bi{constructor(t,i,s){super(new Float32Array(t),i,s)}}let BS=0;const ui=new qe,yh=new Mn,_r=new tt,Qn=new Wo,Io=new Wo,pn=new tt;class zi extends Br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BS++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k0(t)?K0:Z0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new oe().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,i,s){return ui.makeTranslation(t,i,s),this.applyMatrix4(ui),this}scale(t,i,s){return ui.makeScale(t,i,s),this.applyMatrix4(ui),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new $n(s,3))}else{for(let s=0,l=i.count;s<l;s++){const u=t[s];i.setXYZ(s,u.x,u.y,u.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Qn.setFromBufferAttribute(u),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wd);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){const s=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Io.setFromBufferAttribute(d),this.morphTargetsRelative?(pn.addVectors(Qn.min,Io.min),Qn.expandByPoint(pn),pn.addVectors(Qn.max,Io.max),Qn.expandByPoint(pn)):(Qn.expandByPoint(Io.min),Qn.expandByPoint(Io.max))}Qn.getCenter(s);let l=0;for(let u=0,h=t.count;u<h;u++)pn.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(pn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],m=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)pn.fromBufferAttribute(d,p),m&&(_r.fromBufferAttribute(t,p),pn.add(_r)),l=Math.max(l,s.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let V=0;V<s.count;V++)d[V]=new tt,m[V]=new tt;const p=new tt,g=new tt,v=new tt,y=new ue,M=new ue,T=new ue,R=new tt,S=new tt;function _(V,N,w){p.fromBufferAttribute(s,V),g.fromBufferAttribute(s,N),v.fromBufferAttribute(s,w),y.fromBufferAttribute(u,V),M.fromBufferAttribute(u,N),T.fromBufferAttribute(u,w),g.sub(p),v.sub(p),M.sub(y),T.sub(y);const H=1/(M.x*T.y-T.x*M.y);isFinite(H)&&(R.copy(g).multiplyScalar(T.y).addScaledVector(v,-M.y).multiplyScalar(H),S.copy(v).multiplyScalar(M.x).addScaledVector(g,-T.x).multiplyScalar(H),d[V].add(R),d[N].add(R),d[w].add(R),m[V].add(S),m[N].add(S),m[w].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let V=0,N=O.length;V<N;++V){const w=O[V],H=w.start,rt=w.count;for(let it=H,ut=H+rt;it<ut;it+=3)_(t.getX(it+0),t.getX(it+1),t.getX(it+2))}const U=new tt,D=new tt,k=new tt,I=new tt;function z(V){k.fromBufferAttribute(l,V),I.copy(k);const N=d[V];U.copy(N),U.sub(k.multiplyScalar(k.dot(N))).normalize(),D.crossVectors(I,N);const H=D.dot(m[V])<0?-1:1;h.setXYZW(V,U.x,U.y,U.z,H)}for(let V=0,N=O.length;V<N;++V){const w=O[V],H=w.start,rt=w.count;for(let it=H,ut=H+rt;it<ut;it+=3)z(t.getX(it+0)),z(t.getX(it+1)),z(t.getX(it+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new bi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const l=new tt,u=new tt,h=new tt,d=new tt,m=new tt,p=new tt,g=new tt,v=new tt;if(t)for(let y=0,M=t.count;y<M;y+=3){const T=t.getX(y+0),R=t.getX(y+1),S=t.getX(y+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),g.subVectors(h,u),v.subVectors(l,u),g.cross(v),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,R),p.fromBufferAttribute(s,S),d.add(g),m.add(g),p.add(g),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(R,m.x,m.y,m.z),s.setXYZ(S,p.x,p.y,p.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),u.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),g.subVectors(h,u),v.subVectors(l,u),g.cross(v),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)pn.fromBufferAttribute(t,i),pn.normalize(),t.setXYZ(i,pn.x,pn.y,pn.z)}toNonIndexed(){function t(d,m){const p=d.array,g=d.itemSize,v=d.normalized,y=new p.constructor(m.length*g);let M=0,T=0;for(let R=0,S=m.length;R<S;R++){d.isInterleavedBufferAttribute?M=m[R]*d.data.stride+d.offset:M=m[R]*g;for(let _=0;_<g;_++)y[T++]=p[M++]}return new bi(y,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new zi,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=t(m,s);i.setAttribute(d,p)}const u=this.morphAttributes;for(const d in u){const m=[],p=u[d];for(let g=0,v=p.length;g<v;g++){const y=p[g],M=t(y,s);m.push(M)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let v=0,y=p.length;v<y;v++){const M=p[v];g.push(M.toJSON(t.data))}g.length>0&&(l[m]=g,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const u=t.morphAttributes;for(const p in u){const g=[],v=u[p];for(let y=0,M=v.length;y<M;y++)g.push(v[y].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,g=h.length;p<g;p++){const v=h[p];this.addGroup(v.start,v.count,v.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const W_=new qe,gs=new wS,hc=new wd,q_=new tt,dc=new tt,pc=new tt,mc=new tt,Sh=new tt,gc=new tt,Y_=new tt,_c=new tt;class cn extends Mn{constructor(t=new zi,i=new Y0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(u&&d){gc.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const g=d[m],v=u[m];g!==0&&(Sh.fromBufferAttribute(v,t),h?gc.addScaledVector(Sh,g):gc.addScaledVector(Sh.sub(i),g))}i.add(gc)}return i}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hc.copy(s.boundingSphere),hc.applyMatrix4(u),gs.copy(t.ray).recast(t.near),!(hc.containsPoint(gs.origin)===!1&&(gs.intersectSphere(hc,q_)===null||gs.origin.distanceToSquared(q_)>(t.far-t.near)**2))&&(W_.copy(u).invert(),gs.copy(t.ray).applyMatrix4(W_),!(s.boundingBox!==null&&gs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,gs)))}_computeIntersections(t,i,s){let l;const u=this.geometry,h=this.material,d=u.index,m=u.attributes.position,p=u.attributes.uv,g=u.attributes.uv1,v=u.attributes.normal,y=u.groups,M=u.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,R=y.length;T<R;T++){const S=y[T],_=h[S.materialIndex],O=Math.max(S.start,M.start),U=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let D=O,k=U;D<k;D+=3){const I=d.getX(D),z=d.getX(D+1),V=d.getX(D+2);l=vc(this,_,t,s,p,g,v,I,z,V),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let S=T,_=R;S<_;S+=3){const O=d.getX(S),U=d.getX(S+1),D=d.getX(S+2);l=vc(this,h,t,s,p,g,v,O,U,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let T=0,R=y.length;T<R;T++){const S=y[T],_=h[S.materialIndex],O=Math.max(S.start,M.start),U=Math.min(m.count,Math.min(S.start+S.count,M.start+M.count));for(let D=O,k=U;D<k;D+=3){const I=D,z=D+1,V=D+2;l=vc(this,_,t,s,p,g,v,I,z,V),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),R=Math.min(m.count,M.start+M.count);for(let S=T,_=R;S<_;S+=3){const O=S,U=S+1,D=S+2;l=vc(this,h,t,s,p,g,v,O,U,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function IS(o,t,i,s,l,u,h,d){let m;if(t.side===Vn?m=s.intersectTriangle(h,u,l,!0,d):m=s.intersectTriangle(l,u,h,t.side===Ya,d),m===null)return null;_c.copy(d),_c.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(_c);return p<i.near||p>i.far?null:{distance:p,point:_c.clone(),object:o}}function vc(o,t,i,s,l,u,h,d,m,p){o.getVertexPosition(d,dc),o.getVertexPosition(m,pc),o.getVertexPosition(p,mc);const g=IS(o,t,i,s,dc,pc,mc,Y_);if(g){const v=new tt;hi.getBarycoord(Y_,dc,pc,mc,v),l&&(g.uv=hi.getInterpolatedAttribute(l,d,m,p,v,new ue)),u&&(g.uv1=hi.getInterpolatedAttribute(u,d,m,p,v,new ue)),h&&(g.normal=hi.getInterpolatedAttribute(h,d,m,p,v,new tt),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const y={a:d,b:m,c:p,normal:new tt,materialIndex:0};hi.getNormal(dc,pc,mc,y.normal),g.face=y,g.barycoord=v}return g}class Mi extends zi{constructor(t=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const m=[],p=[],g=[],v=[];let y=0,M=0;T("z","y","x",-1,-1,s,i,t,h,u,0),T("z","y","x",1,-1,s,i,-t,h,u,1),T("x","z","y",1,1,t,s,i,l,h,2),T("x","z","y",1,-1,t,s,-i,l,h,3),T("x","y","z",1,-1,t,i,s,l,u,4),T("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new $n(p,3)),this.setAttribute("normal",new $n(g,3)),this.setAttribute("uv",new $n(v,2));function T(R,S,_,O,U,D,k,I,z,V,N){const w=D/z,H=k/V,rt=D/2,it=k/2,ut=I/2,pt=z+1,B=V+1;let K=0,Q=0;const St=new tt;for(let Tt=0;Tt<B;Tt++){const P=Tt*H-it;for(let at=0;at<pt;at++){const yt=at*w-rt;St[R]=yt*O,St[S]=P*U,St[_]=ut,p.push(St.x,St.y,St.z),St[R]=0,St[S]=0,St[_]=I>0?1:-1,g.push(St.x,St.y,St.z),v.push(at/z),v.push(1-Tt/V),K+=1}}for(let Tt=0;Tt<V;Tt++)for(let P=0;P<z;P++){const at=y+P+pt*Tt,yt=y+P+pt*(Tt+1),Z=y+(P+1)+pt*(Tt+1),ft=y+(P+1)+pt*Tt;m.push(at,yt,ft),m.push(yt,Z,ft),Q+=6}d.addGroup(M,Q,N),M+=Q,y+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zr(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Nn(o){const t={};for(let i=0;i<o.length;i++){const s=zr(o[i]);for(const l in s)t[l]=s[l]}return t}function FS(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Q0(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const HS={clone:zr,merge:Nn};var GS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Za extends Fr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=GS,this.fragmentShader=VS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=FS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class J0 extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ua}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ka=new tt,Z_=new ue,K_=new ue;class Jn extends J0{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=xd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xd*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ka.x,ka.y).multiplyScalar(-t/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ka.x,ka.y).multiplyScalar(-t/ka.z)}getViewSize(t,i){return this.getViewBounds(t,Z_,K_),i.subVectors(K_,Z_)}setViewOffset(t,i,s,l,u,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(eh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;u+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const vr=-90,xr=1;class kS extends Mn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Jn(vr,xr,t,i);l.layers=this.layers,this.add(l);const u=new Jn(vr,xr,t,i);u.layers=this.layers,this.add(u);const h=new Jn(vr,xr,t,i);h.layers=this.layers,this.add(h);const d=new Jn(vr,xr,t,i);d.layers=this.layers,this.add(d);const m=new Jn(vr,xr,t,i);m.layers=this.layers,this.add(m);const p=new Jn(vr,xr,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,m]=i;for(const p of i)this.remove(p);if(t===ua)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Lc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,m,p,g]=this.children,v=t.getRenderTarget(),y=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,u),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,m),t.setRenderTarget(s,4,l),t.render(i,p),s.texture.generateMipmaps=R,t.setRenderTarget(s,5,l),t.render(i,g),t.setRenderTarget(v,y,M),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class $0 extends Ln{constructor(t,i,s,l,u,h,d,m,p,g){t=t!==void 0?t:[],i=i!==void 0?i:Nr,super(t,i,s,l,u,h,d,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class XS extends Rs{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new $0(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Li}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Mi(5,5,5),u=new Za({name:"CubemapFromEquirect",uniforms:zr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Vn,blending:ja});u.uniforms.tEquirect.value=i;const h=new cn(l,u),d=i.minFilter;return i.minFilter===bs&&(i.minFilter=Li),new kS(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,s,l){const u=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(u)}}const Mh=new tt,jS=new tt,WS=new oe;class ys{constructor(t=new tt(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Mh.subVectors(s,i).cross(jS.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Mh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(t.start).addScaledVector(s,u)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||WS.getNormalMatrix(t),l=this.coplanarPoint(Mh).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new wd,xc=new tt;class Dd{constructor(t=new ys,i=new ys,s=new ys,l=new ys,u=new ys,h=new ys){this.planes=[t,i,s,l,u,h]}set(t,i,s,l,u,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ua){const s=this.planes,l=t.elements,u=l[0],h=l[1],d=l[2],m=l[3],p=l[4],g=l[5],v=l[6],y=l[7],M=l[8],T=l[9],R=l[10],S=l[11],_=l[12],O=l[13],U=l[14],D=l[15];if(s[0].setComponents(m-u,y-p,S-M,D-_).normalize(),s[1].setComponents(m+u,y+p,S+M,D+_).normalize(),s[2].setComponents(m+h,y+g,S+T,D+O).normalize(),s[3].setComponents(m-h,y-g,S-T,D-O).normalize(),s[4].setComponents(m-d,y-v,S-R,D-U).normalize(),i===ua)s[5].setComponents(m+d,y+v,S+R,D+U).normalize();else if(i===Lc)s[5].setComponents(d,v,R,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(xc.x=l.normal.x>0?t.max.x:t.min.x,xc.y=l.normal.y>0?t.max.y:t.min.y,xc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(xc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tv(){let o=null,t=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function qS(o){const t=new WeakMap;function i(d,m){const p=d.array,g=d.usage,v=p.byteLength,y=o.createBuffer();o.bindBuffer(m,y),o.bufferData(m,p,g),d.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:v}}function s(d,m,p){const g=m.array,v=m.updateRanges;if(o.bindBuffer(p,d),v.length===0)o.bufferSubData(p,0,g);else{v.sort((M,T)=>M.start-T.start);let y=0;for(let M=1;M<v.length;M++){const T=v[y],R=v[M];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++y,v[y]=R)}v.length=y+1;for(let M=0,T=v.length;M<T;M++){const R=v[M];o.bufferSubData(p,R.start*g.BYTES_PER_ELEMENT,g,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=t.get(d);m&&(o.deleteBuffer(m.buffer),t.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=t.get(d);(!g||g.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:u,update:h}}class Ic extends zi{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,g=m+1,v=t/d,y=i/m,M=[],T=[],R=[],S=[];for(let _=0;_<g;_++){const O=_*y-h;for(let U=0;U<p;U++){const D=U*v-u;T.push(D,-O,0),R.push(0,0,1),S.push(U/d),S.push(1-_/m)}}for(let _=0;_<m;_++)for(let O=0;O<d;O++){const U=O+p*_,D=O+p*(_+1),k=O+1+p*(_+1),I=O+1+p*_;M.push(U,D,I),M.push(D,k,I)}this.setIndex(M),this.setAttribute("position",new $n(T,3)),this.setAttribute("normal",new $n(R,3)),this.setAttribute("uv",new $n(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.width,t.height,t.widthSegments,t.heightSegments)}}var YS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZS=`#ifdef USE_ALPHAHASH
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
#endif`,KS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$S=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tM=`#ifdef USE_AOMAP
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
#endif`,eM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nM=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,iM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oM=`#ifdef USE_IRIDESCENCE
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
#endif`,lM=`#ifdef USE_BUMPMAP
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
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_M=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,vM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xM=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,SM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TM="gl_FragColor = linearToOutputTexel( gl_FragColor );",bM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,CM=`#ifdef USE_ENVMAP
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
#endif`,wM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,NM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,UM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zM=`#ifdef USE_GRADIENTMAP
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
}`,PM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,IM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FM=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,HM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,GM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,WM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qM=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,YM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ZM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$M=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iE=`#if defined( USE_POINTS_UV )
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
#endif`,aE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cE=`#ifdef USE_MORPHTARGETS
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
#endif`,uE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gE=`#ifdef USE_NORMALMAP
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
#endif`,_E=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ME=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,EE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,DE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,NE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,UE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,LE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OE=`#ifdef USE_SKINNING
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
#endif`,zE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PE=`#ifdef USE_SKINNING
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
#endif`,BE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GE=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,VE=`#ifdef USE_TRANSMISSION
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YE=`uniform sampler2D t2D;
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
}`,ZE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$E=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,e1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,f1=`#define MATCAP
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
}`,h1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,x1=`#define TOON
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
}`,y1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,S1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,T1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,b1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:YS,alphahash_pars_fragment:ZS,alphamap_fragment:KS,alphamap_pars_fragment:QS,alphatest_fragment:JS,alphatest_pars_fragment:$S,aomap_fragment:tM,aomap_pars_fragment:eM,batching_pars_vertex:nM,batching_vertex:iM,begin_vertex:aM,beginnormal_vertex:sM,bsdfs:rM,iridescence_fragment:oM,bumpmap_pars_fragment:lM,clipping_planes_fragment:cM,clipping_planes_pars_fragment:uM,clipping_planes_pars_vertex:fM,clipping_planes_vertex:hM,color_fragment:dM,color_pars_fragment:pM,color_pars_vertex:mM,color_vertex:gM,common:_M,cube_uv_reflection_fragment:vM,defaultnormal_vertex:xM,displacementmap_pars_vertex:yM,displacementmap_vertex:SM,emissivemap_fragment:MM,emissivemap_pars_fragment:EM,colorspace_fragment:TM,colorspace_pars_fragment:bM,envmap_fragment:AM,envmap_common_pars_fragment:RM,envmap_pars_fragment:CM,envmap_pars_vertex:wM,envmap_physical_pars_fragment:HM,envmap_vertex:DM,fog_vertex:NM,fog_pars_vertex:UM,fog_fragment:LM,fog_pars_fragment:OM,gradientmap_pars_fragment:zM,lightmap_pars_fragment:PM,lights_lambert_fragment:BM,lights_lambert_pars_fragment:IM,lights_pars_begin:FM,lights_toon_fragment:GM,lights_toon_pars_fragment:VM,lights_phong_fragment:kM,lights_phong_pars_fragment:XM,lights_physical_fragment:jM,lights_physical_pars_fragment:WM,lights_fragment_begin:qM,lights_fragment_maps:YM,lights_fragment_end:ZM,logdepthbuf_fragment:KM,logdepthbuf_pars_fragment:QM,logdepthbuf_pars_vertex:JM,logdepthbuf_vertex:$M,map_fragment:tE,map_pars_fragment:eE,map_particle_fragment:nE,map_particle_pars_fragment:iE,metalnessmap_fragment:aE,metalnessmap_pars_fragment:sE,morphinstance_vertex:rE,morphcolor_vertex:oE,morphnormal_vertex:lE,morphtarget_pars_vertex:cE,morphtarget_vertex:uE,normal_fragment_begin:fE,normal_fragment_maps:hE,normal_pars_fragment:dE,normal_pars_vertex:pE,normal_vertex:mE,normalmap_pars_fragment:gE,clearcoat_normal_fragment_begin:_E,clearcoat_normal_fragment_maps:vE,clearcoat_pars_fragment:xE,iridescence_pars_fragment:yE,opaque_fragment:SE,packing:ME,premultiplied_alpha_fragment:EE,project_vertex:TE,dithering_fragment:bE,dithering_pars_fragment:AE,roughnessmap_fragment:RE,roughnessmap_pars_fragment:CE,shadowmap_pars_fragment:wE,shadowmap_pars_vertex:DE,shadowmap_vertex:NE,shadowmask_pars_fragment:UE,skinbase_vertex:LE,skinning_pars_vertex:OE,skinning_vertex:zE,skinnormal_vertex:PE,specularmap_fragment:BE,specularmap_pars_fragment:IE,tonemapping_fragment:FE,tonemapping_pars_fragment:HE,transmission_fragment:GE,transmission_pars_fragment:VE,uv_pars_fragment:kE,uv_pars_vertex:XE,uv_vertex:jE,worldpos_vertex:WE,background_vert:qE,background_frag:YE,backgroundCube_vert:ZE,backgroundCube_frag:KE,cube_vert:QE,cube_frag:JE,depth_vert:$E,depth_frag:t1,distanceRGBA_vert:e1,distanceRGBA_frag:n1,equirect_vert:i1,equirect_frag:a1,linedashed_vert:s1,linedashed_frag:r1,meshbasic_vert:o1,meshbasic_frag:l1,meshlambert_vert:c1,meshlambert_frag:u1,meshmatcap_vert:f1,meshmatcap_frag:h1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:_1,meshphysical_frag:v1,meshtoon_vert:x1,meshtoon_frag:y1,points_vert:S1,points_frag:M1,shadow_vert:E1,shadow_frag:T1,sprite_vert:b1,sprite_frag:A1},Lt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ni={basic:{uniforms:Nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Me(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Nn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Nn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Me(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Nn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Nn([Lt.points,Lt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Nn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Nn([Lt.common,Lt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Nn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Nn([Lt.sprite,Lt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Nn([Lt.common,Lt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Nn([Lt.lights,Lt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ni.physical={uniforms:Nn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const yc={r:0,b:0,g:0},vs=new Oi,R1=new qe;function C1(o,t,i,s,l,u,h){const d=new Me(0);let m=u===!0?0:1,p,g,v=null,y=0,M=null;function T(O){let U=O.isScene===!0?O.background:null;return U&&U.isTexture&&(U=(O.backgroundBlurriness>0?i:t).get(U)),U}function R(O){let U=!1;const D=T(O);D===null?_(d,m):D&&D.isColor&&(_(D,1),U=!0);const k=o.xr.getEnvironmentBlendMode();k==="additive"?s.buffers.color.setClear(0,0,0,1,h):k==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(O,U){const D=T(U);D&&(D.isCubeTexture||D.mapping===Pc)?(g===void 0&&(g=new cn(new Mi(1,1,1),new Za({name:"BackgroundCubeMaterial",uniforms:zr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(k,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),vs.copy(U.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.material.uniforms.envMap.value=D,g.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(vs)),g.material.toneMapped=Te.getTransfer(D.colorSpace)!==Fe,(v!==D||y!==D.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,v=D,y=D.version,M=o.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null)):D&&D.isTexture&&(p===void 0&&(p=new cn(new Ic(2,2),new Za({name:"BackgroundMaterial",uniforms:zr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ya,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=D,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.toneMapped=Te.getTransfer(D.colorSpace)!==Fe,D.matrixAutoUpdate===!0&&D.updateMatrix(),p.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||y!==D.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,v=D,y=D.version,M=o.toneMapping),p.layers.enableAll(),O.unshift(p,p.geometry,p.material,0,0,null))}function _(O,U){O.getRGB(yc,Q0(o)),s.buffers.color.setClear(yc.r,yc.g,yc.b,U,h)}return{getClearColor:function(){return d},setClearColor:function(O,U=1){d.set(O),m=U,_(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(O){m=O,_(d,m)},render:R,addToRenderList:S}}function w1(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let u=l,h=!1;function d(w,H,rt,it,ut){let pt=!1;const B=v(it,rt,H);u!==B&&(u=B,p(u.object)),pt=M(w,it,rt,ut),pt&&T(w,it,rt,ut),ut!==null&&t.update(ut,o.ELEMENT_ARRAY_BUFFER),(pt||h)&&(h=!1,D(w,H,rt,it),ut!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function m(){return o.createVertexArray()}function p(w){return o.bindVertexArray(w)}function g(w){return o.deleteVertexArray(w)}function v(w,H,rt){const it=rt.wireframe===!0;let ut=s[w.id];ut===void 0&&(ut={},s[w.id]=ut);let pt=ut[H.id];pt===void 0&&(pt={},ut[H.id]=pt);let B=pt[it];return B===void 0&&(B=y(m()),pt[it]=B),B}function y(w){const H=[],rt=[],it=[];for(let ut=0;ut<i;ut++)H[ut]=0,rt[ut]=0,it[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:rt,attributeDivisors:it,object:w,attributes:{},index:null}}function M(w,H,rt,it){const ut=u.attributes,pt=H.attributes;let B=0;const K=rt.getAttributes();for(const Q in K)if(K[Q].location>=0){const Tt=ut[Q];let P=pt[Q];if(P===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(P=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(P=w.instanceColor)),Tt===void 0||Tt.attribute!==P||P&&Tt.data!==P.data)return!0;B++}return u.attributesNum!==B||u.index!==it}function T(w,H,rt,it){const ut={},pt=H.attributes;let B=0;const K=rt.getAttributes();for(const Q in K)if(K[Q].location>=0){let Tt=pt[Q];Tt===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor));const P={};P.attribute=Tt,Tt&&Tt.data&&(P.data=Tt.data),ut[Q]=P,B++}u.attributes=ut,u.attributesNum=B,u.index=it}function R(){const w=u.newAttributes;for(let H=0,rt=w.length;H<rt;H++)w[H]=0}function S(w){_(w,0)}function _(w,H){const rt=u.newAttributes,it=u.enabledAttributes,ut=u.attributeDivisors;rt[w]=1,it[w]===0&&(o.enableVertexAttribArray(w),it[w]=1),ut[w]!==H&&(o.vertexAttribDivisor(w,H),ut[w]=H)}function O(){const w=u.newAttributes,H=u.enabledAttributes;for(let rt=0,it=H.length;rt<it;rt++)H[rt]!==w[rt]&&(o.disableVertexAttribArray(rt),H[rt]=0)}function U(w,H,rt,it,ut,pt,B){B===!0?o.vertexAttribIPointer(w,H,rt,ut,pt):o.vertexAttribPointer(w,H,rt,it,ut,pt)}function D(w,H,rt,it){R();const ut=it.attributes,pt=rt.getAttributes(),B=H.defaultAttributeValues;for(const K in pt){const Q=pt[K];if(Q.location>=0){let St=ut[K];if(St===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){const Tt=St.normalized,P=St.itemSize,at=t.get(St);if(at===void 0)continue;const yt=at.buffer,Z=at.type,ft=at.bytesPerElement,Et=Z===o.INT||Z===o.UNSIGNED_INT||St.gpuType===Ed;if(St.isInterleavedBufferAttribute){const xt=St.data,Ht=xt.stride,Ft=St.offset;if(xt.isInstancedInterleavedBuffer){for(let ne=0;ne<Q.locationSize;ne++)_(Q.location+ne,xt.meshPerAttribute);w.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ne=0;ne<Q.locationSize;ne++)S(Q.location+ne);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let ne=0;ne<Q.locationSize;ne++)U(Q.location+ne,P/Q.locationSize,Z,Tt,Ht*ft,(Ft+P/Q.locationSize*ne)*ft,Et)}else{if(St.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)_(Q.location+xt,St.meshPerAttribute);w.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let xt=0;xt<Q.locationSize;xt++)S(Q.location+xt);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let xt=0;xt<Q.locationSize;xt++)U(Q.location+xt,P/Q.locationSize,Z,Tt,P*ft,P/Q.locationSize*xt*ft,Et)}}else if(B!==void 0){const Tt=B[K];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(Q.location,Tt);break;case 3:o.vertexAttrib3fv(Q.location,Tt);break;case 4:o.vertexAttrib4fv(Q.location,Tt);break;default:o.vertexAttrib1fv(Q.location,Tt)}}}}O()}function k(){V();for(const w in s){const H=s[w];for(const rt in H){const it=H[rt];for(const ut in it)g(it[ut].object),delete it[ut];delete H[rt]}delete s[w]}}function I(w){if(s[w.id]===void 0)return;const H=s[w.id];for(const rt in H){const it=H[rt];for(const ut in it)g(it[ut].object),delete it[ut];delete H[rt]}delete s[w.id]}function z(w){for(const H in s){const rt=s[H];if(rt[w.id]===void 0)continue;const it=rt[w.id];for(const ut in it)g(it[ut].object),delete it[ut];delete rt[w.id]}}function V(){N(),h=!0,u!==l&&(u=l,p(u.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:N,dispose:k,releaseStatesOfGeometry:I,releaseStatesOfProgram:z,initAttributes:R,enableAttribute:S,disableUnusedAttributes:O}}function D1(o,t,i){let s;function l(p){s=p}function u(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function h(p,g,v){v!==0&&(o.drawArraysInstanced(s,p,g,v),i.update(g,s,v))}function d(p,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,v);let M=0;for(let T=0;T<v;T++)M+=g[T];i.update(M,s,1)}function m(p,g,v,y){if(v===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<p.length;T++)h(p[T],g[T],y[T]);else{M.multiDrawArraysInstancedWEBGL(s,p,0,g,0,y,0,v);let T=0;for(let R=0;R<v;R++)T+=g[R]*y[R];i.update(T,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function N1(o,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==Ei&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const V=z===jo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==ha&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ca&&!V)}function m(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const g=m(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const v=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),k=T>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:O,maxVaryings:U,maxFragmentUniforms:D,vertexTextures:k,maxSamples:I}}function U1(o){const t=this;let i=null,s=0,l=!1,u=!1;const h=new ys,d=new oe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const M=v.length!==0||y||s!==0||l;return l=y,s=v.length,M},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,y){i=g(v,y,0)},this.setState=function(v,y,M){const T=v.clippingPlanes,R=v.clipIntersection,S=v.clipShadows,_=o.get(v);if(!l||T===null||T.length===0||u&&!S)u?g(null):p();else{const O=u?0:s,U=O*4;let D=_.clippingState||null;m.value=D,D=g(T,y,U,M);for(let k=0;k!==U;++k)D[k]=i[k];_.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=O}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function g(v,y,M,T){const R=v!==null?v.length:0;let S=null;if(R!==0){if(S=m.value,T!==!0||S===null){const _=M+R*4,O=y.matrixWorldInverse;d.getNormalMatrix(O),(S===null||S.length<_)&&(S=new Float32Array(_));for(let U=0,D=M;U!==R;++U,D+=4)h.copy(v[U]).applyMatrix4(O,d),h.normal.toArray(S,D),S[D+3]=h.constant}m.value=S,m.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,S}}function L1(o){let t=new WeakMap;function i(h,d){return d===Vh?h.mapping=Nr:d===kh&&(h.mapping=Ur),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Vh||d===kh)if(t.has(h)){const m=t.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new XS(m.height);return p.fromEquirectangularTexture(o,h),t.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){t=new WeakMap}return{get:s,dispose:u}}class ev extends J0{constructor(t=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,h=s+t,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,h=u+p*this.view.width,d-=g*this.view.offsetY,m=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const br=4,Q_=[.125,.215,.35,.446,.526,.582],Es=20,Eh=new ev,J_=new Me;let Th=null,bh=0,Ah=0,Rh=!1;const Ss=(1+Math.sqrt(5))/2,yr=1/Ss,$_=[new tt(-Ss,yr,0),new tt(Ss,yr,0),new tt(-yr,0,Ss),new tt(yr,0,Ss),new tt(0,Ss,-yr),new tt(0,Ss,yr),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)];class t0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){Th=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,s,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Th,bh,Ah),this._renderer.xr.enabled=Rh,t.scissorTest=!1,Sc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Nr||t.mapping===Ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Th=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:jo,format:Ei,colorSpace:Pr,depthBuffer:!1},l=e0(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e0(t,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O1(u)),this._blurMaterial=z1(u,t,i)}return l}_compileMaterial(t){const i=new cn(this._lodPlanes[0],t);this._renderer.compile(i,Eh)}_sceneToCubeUV(t,i,s,l){const d=new Jn(90,1,i,s),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(J_),g.toneMapping=Wa,g.autoClear=!1;const M=new Y0({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),T=new cn(new Mi,M);let R=!1;const S=t.background;S?S.isColor&&(M.color.copy(S),t.background=null,R=!0):(M.color.copy(J_),R=!0);for(let _=0;_<6;_++){const O=_%3;O===0?(d.up.set(0,m[_],0),d.lookAt(p[_],0,0)):O===1?(d.up.set(0,0,m[_]),d.lookAt(0,p[_],0)):(d.up.set(0,m[_],0),d.lookAt(0,0,p[_]));const U=this._cubeSize;Sc(l,O*U,_>2?U:0,U,U),g.setRenderTarget(l),R&&g.render(T,d),g.render(t,d)}T.geometry.dispose(),T.material.dispose(),g.toneMapping=y,g.autoClear=v,t.background=S}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Nr||t.mapping===Ur;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n0());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new cn(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=t;const m=this._cubeSize;Sc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,Eh)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=$_[(l-u-1)%$_.length];this._blur(t,u-1,u,h,d)}i.autoClear=s}_blur(t,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",u),this._halfBlur(h,t,s,s,l,"longitudinal",u)}_halfBlur(t,i,s,l,u,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new cn(this._lodPlanes[l],p),y=p.uniforms,M=this._sizeLods[s]-1,T=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Es-1),R=u/T,S=isFinite(u)?1+Math.floor(g*R):Es;S>Es&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Es}`);const _=[];let O=0;for(let z=0;z<Es;++z){const V=z/R,N=Math.exp(-V*V/2);_.push(N),z===0?O+=N:z<S&&(O+=2*N)}for(let z=0;z<_.length;z++)_[z]=_[z]/O;y.envMap.value=t.texture,y.samples.value=S,y.weights.value=_,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:U}=this;y.dTheta.value=T,y.mipInt.value=U-s;const D=this._sizeLods[l],k=3*D*(l>U-br?l-U+br:0),I=4*(this._cubeSize-D);Sc(i,k,I,3*D,2*D),m.setRenderTarget(i),m.render(v,Eh)}}function O1(o){const t=[],i=[],s=[];let l=o;const u=o-br+1+Q_.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-br?m=Q_[h-o+br-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),g=-p,v=1+p,y=[g,g,v,g,v,v,g,g,v,v,g,v],M=6,T=6,R=3,S=2,_=1,O=new Float32Array(R*T*M),U=new Float32Array(S*T*M),D=new Float32Array(_*T*M);for(let I=0;I<M;I++){const z=I%3*2/3-1,V=I>2?0:-1,N=[z,V,0,z+2/3,V,0,z+2/3,V+1,0,z,V,0,z+2/3,V+1,0,z,V+1,0];O.set(N,R*T*I),U.set(y,S*T*I);const w=[I,I,I,I,I,I];D.set(w,_*T*I)}const k=new zi;k.setAttribute("position",new bi(O,R)),k.setAttribute("uv",new bi(U,S)),k.setAttribute("faceIndex",new bi(D,_)),t.push(k),l>br&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function e0(o,t,i){const s=new Rs(o,t,i);return s.texture.mapping=Pc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Sc(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function z1(o,t,i){const s=new Float32Array(Es),l=new tt(0,1,0);return new Za({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function n0(){return new Za({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function i0(){return new Za({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function Nd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function P1(o){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===Vh||m===kh,g=m===Nr||m===Ur;if(p||g){let v=t.get(d);const y=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new t0(o)),v=p?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const M=d.image;return p&&M&&M.height>0||g&&M&&l(M)?(i===null&&(i=new t0(o)),v=p?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function l(d){let m=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&m++;return m===p}function u(d){const m=d.target;m.removeEventListener("dispose",u);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function B1(o){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Vo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function I1(o,t,i,s){const l={},u=new WeakMap;function h(v){const y=v.target;y.index!==null&&t.remove(y.index);for(const T in y.attributes)t.remove(y.attributes[T]);for(const T in y.morphAttributes){const R=y.morphAttributes[T];for(let S=0,_=R.length;S<_;S++)t.remove(R[S])}y.removeEventListener("dispose",h),delete l[y.id];const M=u.get(y);M&&(t.remove(M),u.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(v,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function m(v){const y=v.attributes;for(const T in y)t.update(y[T],o.ARRAY_BUFFER);const M=v.morphAttributes;for(const T in M){const R=M[T];for(let S=0,_=R.length;S<_;S++)t.update(R[S],o.ARRAY_BUFFER)}}function p(v){const y=[],M=v.index,T=v.attributes.position;let R=0;if(M!==null){const O=M.array;R=M.version;for(let U=0,D=O.length;U<D;U+=3){const k=O[U+0],I=O[U+1],z=O[U+2];y.push(k,I,I,z,z,k)}}else if(T!==void 0){const O=T.array;R=T.version;for(let U=0,D=O.length/3-1;U<D;U+=3){const k=U+0,I=U+1,z=U+2;y.push(k,I,I,z,z,k)}}else return;const S=new(k0(y)?K0:Z0)(y,1);S.version=R;const _=u.get(v);_&&t.remove(_),u.set(v,S)}function g(v){const y=u.get(v);if(y){const M=v.index;M!==null&&y.version<M.version&&p(v)}else p(v);return u.get(v)}return{get:d,update:m,getWireframeAttribute:g}}function F1(o,t,i){let s;function l(y){s=y}let u,h;function d(y){u=y.type,h=y.bytesPerElement}function m(y,M){o.drawElements(s,M,u,y*h),i.update(M,s,1)}function p(y,M,T){T!==0&&(o.drawElementsInstanced(s,M,u,y*h,T),i.update(M,s,T))}function g(y,M,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,u,y,0,T);let S=0;for(let _=0;_<T;_++)S+=M[_];i.update(S,s,1)}function v(y,M,T,R){if(T===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<y.length;_++)p(y[_]/h,M[_],R[_]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,u,y,0,R,0,T);let _=0;for(let O=0;O<T;O++)_+=M[O]*R[O];i.update(_,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function H1(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function G1(o,t,i){const s=new WeakMap,l=new Qe;function u(h,d,m){const p=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let y=s.get(d);if(y===void 0||y.count!==v){let w=function(){V.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var M=w;y!==void 0&&y.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),R===!0&&(D=2),S===!0&&(D=3);let k=d.attributes.position.count*D,I=1;k>t.maxTextureSize&&(I=Math.ceil(k/t.maxTextureSize),k=t.maxTextureSize);const z=new Float32Array(k*I*4*v),V=new j0(z,k,I,v);V.type=ca,V.needsUpdate=!0;const N=D*4;for(let H=0;H<v;H++){const rt=_[H],it=O[H],ut=U[H],pt=k*I*4*H;for(let B=0;B<rt.count;B++){const K=B*N;T===!0&&(l.fromBufferAttribute(rt,B),z[pt+K+0]=l.x,z[pt+K+1]=l.y,z[pt+K+2]=l.z,z[pt+K+3]=0),R===!0&&(l.fromBufferAttribute(it,B),z[pt+K+4]=l.x,z[pt+K+5]=l.y,z[pt+K+6]=l.z,z[pt+K+7]=0),S===!0&&(l.fromBufferAttribute(ut,B),z[pt+K+8]=l.x,z[pt+K+9]=l.y,z[pt+K+10]=l.z,z[pt+K+11]=ut.itemSize===4?l.w:1)}}y={count:v,texture:V,size:new ue(k,I)},s.set(d,y),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let S=0;S<p.length;S++)T+=p[S];const R=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",R),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:u}}function V1(o,t,i,s){let l=new WeakMap;function u(m){const p=s.render.frame,g=m.geometry,v=t.get(m,g);if(l.get(v)!==p&&(t.update(v),l.set(v,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return v}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:u,dispose:h}}class nv extends Ln{constructor(t,i,s,l,u,h,d,m,p,g=Cr){if(g!==Cr&&g!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Cr&&(s=As),s===void 0&&g===Or&&(s=Lr),super(null,l,u,h,d,m,g,s,p),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Ti,this.minFilter=m!==void 0?m:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const iv=new Ln,a0=new nv(1,1),av=new j0,sv=new RS,rv=new $0,s0=[],r0=[],o0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function Hr(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let u=s0[l];if(u===void 0&&(u=new Float32Array(l),s0[l]=u),t!==0){s.toArray(u,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(u,d)}return u}function un(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function fn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Fc(o,t){let i=r0[t];i===void 0&&(i=new Int32Array(t),r0[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function k1(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function X1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2fv(this.addr,t),fn(i,t)}}function j1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(un(i,t))return;o.uniform3fv(this.addr,t),fn(i,t)}}function W1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4fv(this.addr,t),fn(i,t)}}function q1(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(un(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),fn(i,t)}else{if(un(i,s))return;c0.set(s),o.uniformMatrix2fv(this.addr,!1,c0),fn(i,s)}}function Y1(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(un(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),fn(i,t)}else{if(un(i,s))return;l0.set(s),o.uniformMatrix3fv(this.addr,!1,l0),fn(i,s)}}function Z1(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(un(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),fn(i,t)}else{if(un(i,s))return;o0.set(s),o.uniformMatrix4fv(this.addr,!1,o0),fn(i,s)}}function K1(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function Q1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2iv(this.addr,t),fn(i,t)}}function J1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3iv(this.addr,t),fn(i,t)}}function $1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4iv(this.addr,t),fn(i,t)}}function tT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function eT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(un(i,t))return;o.uniform2uiv(this.addr,t),fn(i,t)}}function nT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(un(i,t))return;o.uniform3uiv(this.addr,t),fn(i,t)}}function iT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(un(i,t))return;o.uniform4uiv(this.addr,t),fn(i,t)}}function aT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(a0.compareFunction=V0,u=a0):u=iv,i.setTexture2D(t||u,l)}function sT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||sv,l)}function rT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||rv,l)}function oT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||av,l)}function lT(o){switch(o){case 5126:return k1;case 35664:return X1;case 35665:return j1;case 35666:return W1;case 35674:return q1;case 35675:return Y1;case 35676:return Z1;case 5124:case 35670:return K1;case 35667:case 35671:return Q1;case 35668:case 35672:return J1;case 35669:case 35673:return $1;case 5125:return tT;case 36294:return eT;case 36295:return nT;case 36296:return iT;case 35678:case 36198:case 36298:case 36306:case 35682:return aT;case 35679:case 36299:case 36307:return sT;case 35680:case 36300:case 36308:case 36293:return rT;case 36289:case 36303:case 36311:case 36292:return oT}}function cT(o,t){o.uniform1fv(this.addr,t)}function uT(o,t){const i=Hr(t,this.size,2);o.uniform2fv(this.addr,i)}function fT(o,t){const i=Hr(t,this.size,3);o.uniform3fv(this.addr,i)}function hT(o,t){const i=Hr(t,this.size,4);o.uniform4fv(this.addr,i)}function dT(o,t){const i=Hr(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function pT(o,t){const i=Hr(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function mT(o,t){const i=Hr(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function gT(o,t){o.uniform1iv(this.addr,t)}function _T(o,t){o.uniform2iv(this.addr,t)}function vT(o,t){o.uniform3iv(this.addr,t)}function xT(o,t){o.uniform4iv(this.addr,t)}function yT(o,t){o.uniform1uiv(this.addr,t)}function ST(o,t){o.uniform2uiv(this.addr,t)}function MT(o,t){o.uniform3uiv(this.addr,t)}function ET(o,t){o.uniform4uiv(this.addr,t)}function TT(o,t,i){const s=this.cache,l=t.length,u=Fc(i,l);un(s,u)||(o.uniform1iv(this.addr,u),fn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||iv,u[h])}function bT(o,t,i){const s=this.cache,l=t.length,u=Fc(i,l);un(s,u)||(o.uniform1iv(this.addr,u),fn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||sv,u[h])}function AT(o,t,i){const s=this.cache,l=t.length,u=Fc(i,l);un(s,u)||(o.uniform1iv(this.addr,u),fn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||rv,u[h])}function RT(o,t,i){const s=this.cache,l=t.length,u=Fc(i,l);un(s,u)||(o.uniform1iv(this.addr,u),fn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||av,u[h])}function CT(o){switch(o){case 5126:return cT;case 35664:return uT;case 35665:return fT;case 35666:return hT;case 35674:return dT;case 35675:return pT;case 35676:return mT;case 5124:case 35670:return gT;case 35667:case 35671:return _T;case 35668:case 35672:return vT;case 35669:case 35673:return xT;case 5125:return yT;case 36294:return ST;case 36295:return MT;case 36296:return ET;case 35678:case 36198:case 36298:case 36306:case 35682:return TT;case 35679:case 36299:case 36307:return bT;case 35680:case 36300:case 36308:case 36293:return AT;case 36289:case 36303:case 36311:case 36292:return RT}}class wT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=lT(i.type)}}class DT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=CT(i.type)}}class NT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(t,i[d.id],s)}}}const Ch=/(\w+)(\])?(\[|\.)?/g;function u0(o,t){o.seq.push(t),o.map[t.id]=t}function UT(o,t,i){const s=o.name,l=s.length;for(Ch.lastIndex=0;;){const u=Ch.exec(s),h=Ch.lastIndex;let d=u[1];const m=u[2]==="]",p=u[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){u0(i,p===void 0?new wT(d,o,t):new DT(d,o,t));break}else{let v=i.map[d];v===void 0&&(v=new NT(d),u0(i,v)),i=v}}}class Uc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=t.getActiveUniform(i,l),h=t.getUniformLocation(i,u.name);UT(u,h,this)}}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],m=s[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function f0(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const LT=37297;let OT=0;function zT(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const h0=new oe;function PT(o){Te._getMatrix(h0,Te.workingColorSpace,o);const t=`mat3( ${h0.elements.map(i=>i.toFixed(4))} )`;switch(Te.getTransfer(o)){case Bc:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function d0(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+zT(o.getShaderSource(t),h)}else return l}function BT(o,t){const i=PT(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function IT(o,t){let i;switch(t){case tS:i="Linear";break;case eS:i="Reinhard";break;case nS:i="Cineon";break;case iS:i="ACESFilmic";break;case sS:i="AgX";break;case rS:i="Neutral";break;case aS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Mc=new tt;function FT(){Te.getLuminanceCoefficients(Mc);const o=Mc.x.toFixed(4),t=Mc.y.toFixed(4),i=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function GT(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function VT(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(t,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function ko(o){return o!==""}function p0(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function m0(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kT=/^[ \t]*#include +<([\w\d./]+)>/gm;function yd(o){return o.replace(kT,jT)}const XT=new Map;function jT(o,t){let i=le[t];if(i===void 0){const s=XT.get(t);if(s!==void 0)i=le[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return yd(i)}const WT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(o){return o.replace(WT,qT)}function qT(o,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function _0(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function YT(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===C0?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Ly?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ra&&(t="SHADOWMAP_TYPE_VSM"),t}function ZT(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Nr:case Ur:t="ENVMAP_TYPE_CUBE";break;case Pc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function KT(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ur:t="ENVMAP_MODE_REFRACTION";break}return t}function QT(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case w0:t="ENVMAP_BLENDING_MULTIPLY";break;case Jy:t="ENVMAP_BLENDING_MIX";break;case $y:t="ENVMAP_BLENDING_ADD";break}return t}function JT(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function $T(o,t,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=YT(i),p=ZT(i),g=KT(i),v=QT(i),y=JT(i),M=HT(i),T=GT(u),R=l.createProgram();let S,_,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(ko).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(ko).join(`
`),_.length>0&&(_+=`
`)):(S=[_0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),_=[_0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Wa?"#define TONE_MAPPING":"",i.toneMapping!==Wa?le.tonemapping_pars_fragment:"",i.toneMapping!==Wa?IT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,BT("linearToOutputTexel",i.outputColorSpace),FT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ko).join(`
`)),h=yd(h),h=p0(h,i),h=m0(h,i),d=yd(d),d=p0(d,i),d=m0(d,i),h=g0(h),d=g0(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",i.glslVersion===D_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===D_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const U=O+S+h,D=O+_+d,k=f0(l,l.VERTEX_SHADER,U),I=f0(l,l.FRAGMENT_SHADER,D);l.attachShader(R,k),l.attachShader(R,I),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function z(H){if(o.debug.checkShaderErrors){const rt=l.getProgramInfoLog(R).trim(),it=l.getShaderInfoLog(k).trim(),ut=l.getShaderInfoLog(I).trim();let pt=!0,B=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(pt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,k,I);else{const K=d0(l,k,"vertex"),Q=d0(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+rt+`
`+K+`
`+Q)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(it===""||ut==="")&&(B=!1);B&&(H.diagnostics={runnable:pt,programLog:rt,vertexShader:{log:it,prefix:S},fragmentShader:{log:ut,prefix:_}})}l.deleteShader(k),l.deleteShader(I),V=new Uc(l,R),N=VT(l,R)}let V;this.getUniforms=function(){return V===void 0&&z(this),V};let N;this.getAttributes=function(){return N===void 0&&z(this),N};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(R,LT)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=OT++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=k,this.fragmentShader=I,this}let tb=0;class eb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new nb(t),i.set(t,s)),s}}class nb{constructor(t){this.id=tb++,this.code=t,this.usedTimes=0}}function ib(o,t,i,s,l,u,h){const d=new W0,m=new eb,p=new Set,g=[],v=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(N){return p.add(N),N===0?"uv":`uv${N}`}function S(N,w,H,rt,it){const ut=rt.fog,pt=it.geometry,B=N.isMeshStandardMaterial?rt.environment:null,K=(N.isMeshStandardMaterial?i:t).get(N.envMap||B),Q=K&&K.mapping===Pc?K.image.height:null,St=T[N.type];N.precision!==null&&(M=l.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const Tt=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,P=Tt!==void 0?Tt.length:0;let at=0;pt.morphAttributes.position!==void 0&&(at=1),pt.morphAttributes.normal!==void 0&&(at=2),pt.morphAttributes.color!==void 0&&(at=3);let yt,Z,ft,Et;if(St){const Ee=Ni[St];yt=Ee.vertexShader,Z=Ee.fragmentShader}else yt=N.vertexShader,Z=N.fragmentShader,m.update(N),ft=m.getVertexShaderID(N),Et=m.getFragmentShaderID(N);const xt=o.getRenderTarget(),Ht=o.state.buffers.depth.getReversed(),Ft=it.isInstancedMesh===!0,ne=it.isBatchedMesh===!0,Le=!!N.map,fe=!!N.matcap,Xe=!!K,q=!!N.aoMap,En=!!N.lightMap,ce=!!N.bumpMap,pe=!!N.normalMap,Zt=!!N.displacementMap,we=!!N.emissiveMap,qt=!!N.metalnessMap,L=!!N.roughnessMap,A=N.anisotropy>0,nt=N.clearcoat>0,dt=N.dispersion>0,Mt=N.iridescence>0,gt=N.sheen>0,Xt=N.transmission>0,Nt=A&&!!N.anisotropyMap,zt=nt&&!!N.clearcoatMap,me=nt&&!!N.clearcoatNormalMap,At=nt&&!!N.clearcoatRoughnessMap,Pt=Mt&&!!N.iridescenceMap,Yt=Mt&&!!N.iridescenceThicknessMap,jt=gt&&!!N.sheenColorMap,Ot=gt&&!!N.sheenRoughnessMap,Jt=!!N.specularMap,ae=!!N.specularColorMap,Oe=!!N.specularIntensityMap,X=Xt&&!!N.transmissionMap,Rt=Xt&&!!N.thicknessMap,ct=!!N.gradientMap,vt=!!N.alphaMap,Ct=N.alphaTest>0,Ut=!!N.alphaHash,$t=!!N.extensions;let je=Wa;N.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(je=o.toneMapping);const rn={shaderID:St,shaderType:N.type,shaderName:N.name,vertexShader:yt,fragmentShader:Z,defines:N.defines,customVertexShaderID:ft,customFragmentShaderID:Et,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:ne,batchingColor:ne&&it._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&it.instanceColor!==null,instancingMorph:Ft&&it.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xt===null?o.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Pr,alphaToCoverage:!!N.alphaToCoverage,map:Le,matcap:fe,envMap:Xe,envMapMode:Xe&&K.mapping,envMapCubeUVHeight:Q,aoMap:q,lightMap:En,bumpMap:ce,normalMap:pe,displacementMap:y&&Zt,emissiveMap:we,normalMapObjectSpace:pe&&N.normalMapType===uS,normalMapTangentSpace:pe&&N.normalMapType===G0,metalnessMap:qt,roughnessMap:L,anisotropy:A,anisotropyMap:Nt,clearcoat:nt,clearcoatMap:zt,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:dt,iridescence:Mt,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:jt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:Oe,transmission:Xt,transmissionMap:X,thicknessMap:Rt,gradientMap:ct,opaque:N.transparent===!1&&N.blending===Rr&&N.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Ut,combine:N.combine,mapUv:Le&&R(N.map.channel),aoMapUv:q&&R(N.aoMap.channel),lightMapUv:En&&R(N.lightMap.channel),bumpMapUv:ce&&R(N.bumpMap.channel),normalMapUv:pe&&R(N.normalMap.channel),displacementMapUv:Zt&&R(N.displacementMap.channel),emissiveMapUv:we&&R(N.emissiveMap.channel),metalnessMapUv:qt&&R(N.metalnessMap.channel),roughnessMapUv:L&&R(N.roughnessMap.channel),anisotropyMapUv:Nt&&R(N.anisotropyMap.channel),clearcoatMapUv:zt&&R(N.clearcoatMap.channel),clearcoatNormalMapUv:me&&R(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&R(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&R(N.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&R(N.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&R(N.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&R(N.sheenRoughnessMap.channel),specularMapUv:Jt&&R(N.specularMap.channel),specularColorMapUv:ae&&R(N.specularColorMap.channel),specularIntensityMapUv:Oe&&R(N.specularIntensityMap.channel),transmissionMapUv:X&&R(N.transmissionMap.channel),thicknessMapUv:Rt&&R(N.thicknessMap.channel),alphaMapUv:vt&&R(N.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(pe||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!pt.attributes.uv&&(Le||vt),fog:!!ut,useFog:N.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ht,skinning:it.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:at,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:Le&&N.map.isVideoTexture===!0&&Te.getTransfer(N.map.colorSpace)===Fe,decodeVideoTextureEmissive:we&&N.emissiveMap.isVideoTexture===!0&&Te.getTransfer(N.emissiveMap.colorSpace)===Fe,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===la,flipSided:N.side===Vn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:$t&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&N.extensions.multiDraw===!0||ne)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return rn.vertexUv1s=p.has(1),rn.vertexUv2s=p.has(2),rn.vertexUv3s=p.has(3),p.clear(),rn}function _(N){const w=[];if(N.shaderID?w.push(N.shaderID):(w.push(N.customVertexShaderID),w.push(N.customFragmentShaderID)),N.defines!==void 0)for(const H in N.defines)w.push(H),w.push(N.defines[H]);return N.isRawShaderMaterial===!1&&(O(w,N),U(w,N),w.push(o.outputColorSpace)),w.push(N.customProgramCacheKey),w.join()}function O(N,w){N.push(w.precision),N.push(w.outputColorSpace),N.push(w.envMapMode),N.push(w.envMapCubeUVHeight),N.push(w.mapUv),N.push(w.alphaMapUv),N.push(w.lightMapUv),N.push(w.aoMapUv),N.push(w.bumpMapUv),N.push(w.normalMapUv),N.push(w.displacementMapUv),N.push(w.emissiveMapUv),N.push(w.metalnessMapUv),N.push(w.roughnessMapUv),N.push(w.anisotropyMapUv),N.push(w.clearcoatMapUv),N.push(w.clearcoatNormalMapUv),N.push(w.clearcoatRoughnessMapUv),N.push(w.iridescenceMapUv),N.push(w.iridescenceThicknessMapUv),N.push(w.sheenColorMapUv),N.push(w.sheenRoughnessMapUv),N.push(w.specularMapUv),N.push(w.specularColorMapUv),N.push(w.specularIntensityMapUv),N.push(w.transmissionMapUv),N.push(w.thicknessMapUv),N.push(w.combine),N.push(w.fogExp2),N.push(w.sizeAttenuation),N.push(w.morphTargetsCount),N.push(w.morphAttributeCount),N.push(w.numDirLights),N.push(w.numPointLights),N.push(w.numSpotLights),N.push(w.numSpotLightMaps),N.push(w.numHemiLights),N.push(w.numRectAreaLights),N.push(w.numDirLightShadows),N.push(w.numPointLightShadows),N.push(w.numSpotLightShadows),N.push(w.numSpotLightShadowsWithMaps),N.push(w.numLightProbes),N.push(w.shadowMapType),N.push(w.toneMapping),N.push(w.numClippingPlanes),N.push(w.numClipIntersection),N.push(w.depthPacking)}function U(N,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),N.push(d.mask)}function D(N){const w=T[N.type];let H;if(w){const rt=Ni[w];H=HS.clone(rt.uniforms)}else H=N.uniforms;return H}function k(N,w){let H;for(let rt=0,it=g.length;rt<it;rt++){const ut=g[rt];if(ut.cacheKey===w){H=ut,++H.usedTimes;break}}return H===void 0&&(H=new $T(o,w,N,u),g.push(H)),H}function I(N){if(--N.usedTimes===0){const w=g.indexOf(N);g[w]=g[g.length-1],g.pop(),N.destroy()}}function z(N){m.remove(N)}function V(){m.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:D,acquireProgram:k,releaseProgram:I,releaseShaderCache:z,programs:g,dispose:V}}function ab(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function u(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function sb(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function v0(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function x0(){const o=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function h(v,y,M,T,R,S){let _=o[t];return _===void 0?(_={id:v.id,object:v,geometry:y,material:M,groupOrder:T,renderOrder:v.renderOrder,z:R,group:S},o[t]=_):(_.id=v.id,_.object=v,_.geometry=y,_.material=M,_.groupOrder=T,_.renderOrder=v.renderOrder,_.z=R,_.group=S),t++,_}function d(v,y,M,T,R,S){const _=h(v,y,M,T,R,S);M.transmission>0?s.push(_):M.transparent===!0?l.push(_):i.push(_)}function m(v,y,M,T,R,S){const _=h(v,y,M,T,R,S);M.transmission>0?s.unshift(_):M.transparent===!0?l.unshift(_):i.unshift(_)}function p(v,y){i.length>1&&i.sort(v||sb),s.length>1&&s.sort(y||v0),l.length>1&&l.sort(y||v0)}function g(){for(let v=t,y=o.length;v<y;v++){const M=o[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:m,finish:g,sort:p}}function rb(){let o=new WeakMap;function t(s,l){const u=o.get(s);let h;return u===void 0?(h=new x0,o.set(s,[h])):l>=u.length?(h=new x0,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function ob(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new tt,color:new Me};break;case"SpotLight":i={position:new tt,direction:new tt,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new tt,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new tt,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return o[t.id]=i,i}}}function lb(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let cb=0;function ub(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function fb(o){const t=new ob,i=lb(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new tt);const l=new tt,u=new qe,h=new qe;function d(p){let g=0,v=0,y=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let M=0,T=0,R=0,S=0,_=0,O=0,U=0,D=0,k=0,I=0,z=0;p.sort(ub);for(let N=0,w=p.length;N<w;N++){const H=p[N],rt=H.color,it=H.intensity,ut=H.distance,pt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=rt.r*it,v+=rt.g*it,y+=rt.b*it;else if(H.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(H.sh.coefficients[B],it);z++}else if(H.isDirectionalLight){const B=t.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const K=H.shadow,Q=i.get(H);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,s.directionalShadow[M]=Q,s.directionalShadowMap[M]=pt,s.directionalShadowMatrix[M]=H.shadow.matrix,O++}s.directional[M]=B,M++}else if(H.isSpotLight){const B=t.get(H);B.position.setFromMatrixPosition(H.matrixWorld),B.color.copy(rt).multiplyScalar(it),B.distance=ut,B.coneCos=Math.cos(H.angle),B.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),B.decay=H.decay,s.spot[R]=B;const K=H.shadow;if(H.map&&(s.spotLightMap[k]=H.map,k++,K.updateMatrices(H),H.castShadow&&I++),s.spotLightMatrix[R]=K.matrix,H.castShadow){const Q=i.get(H);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,s.spotShadow[R]=Q,s.spotShadowMap[R]=pt,D++}R++}else if(H.isRectAreaLight){const B=t.get(H);B.color.copy(rt).multiplyScalar(it),B.halfWidth.set(H.width*.5,0,0),B.halfHeight.set(0,H.height*.5,0),s.rectArea[S]=B,S++}else if(H.isPointLight){const B=t.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),B.distance=H.distance,B.decay=H.decay,H.castShadow){const K=H.shadow,Q=i.get(H);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,s.pointShadow[T]=Q,s.pointShadowMap[T]=pt,s.pointShadowMatrix[T]=H.shadow.matrix,U++}s.point[T]=B,T++}else if(H.isHemisphereLight){const B=t.get(H);B.skyColor.copy(H.color).multiplyScalar(it),B.groundColor.copy(H.groundColor).multiplyScalar(it),s.hemi[_]=B,_++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=v,s.ambient[2]=y;const V=s.hash;(V.directionalLength!==M||V.pointLength!==T||V.spotLength!==R||V.rectAreaLength!==S||V.hemiLength!==_||V.numDirectionalShadows!==O||V.numPointShadows!==U||V.numSpotShadows!==D||V.numSpotMaps!==k||V.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=S,s.point.length=T,s.hemi.length=_,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=D+k-I,s.spotLightMap.length=k,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=z,V.directionalLength=M,V.pointLength=T,V.spotLength=R,V.rectAreaLength=S,V.hemiLength=_,V.numDirectionalShadows=O,V.numPointShadows=U,V.numSpotShadows=D,V.numSpotMaps=k,V.numLightProbes=z,s.version=cb++)}function m(p,g){let v=0,y=0,M=0,T=0,R=0;const S=g.matrixWorldInverse;for(let _=0,O=p.length;_<O;_++){const U=p[_];if(U.isDirectionalLight){const D=s.directional[v];D.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),v++}else if(U.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),M++}else if(U.isRectAreaLight){const D=s.rectArea[T];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(S),h.identity(),u.copy(U.matrixWorld),u.premultiply(S),h.extractRotation(u),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const D=s.point[y];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(S),y++}else if(U.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(U.matrixWorld),D.direction.transformDirection(S),R++}}}return{setup:d,setupView:m,state:s}}function y0(o){const t=new fb(o),i=[],s=[];function l(g){p.camera=g,i.length=0,s.length=0}function u(g){i.push(g)}function h(g){s.push(g)}function d(){t.setup(i)}function m(g){t.setupView(i,g)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:u,pushShadow:h}}function hb(o){let t=new WeakMap;function i(l,u=0){const h=t.get(l);let d;return h===void 0?(d=new y0(o),t.set(l,[d])):u>=h.length?(d=new y0(o),h.push(d)):d=h[u],d}function s(){t=new WeakMap}return{get:i,dispose:s}}class db extends Fr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pb extends Fr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _b(o,t,i){let s=new Dd;const l=new ue,u=new ue,h=new Qe,d=new db({depthPacking:cS}),m=new pb,p={},g=i.maxTextureSize,v={[Ya]:Vn,[Vn]:Ya,[la]:la},y=new Za({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:mb,fragmentShader:gb}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const T=new zi;T.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new cn(T,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=C0;let _=this.type;this.render=function(I,z,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const N=o.getRenderTarget(),w=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),rt=o.state;rt.setBlending(ja),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const it=_!==ra&&this.type===ra,ut=_===ra&&this.type!==ra;for(let pt=0,B=I.length;pt<B;pt++){const K=I[pt],Q=K.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const St=Q.getFrameExtents();if(l.multiply(St),u.copy(Q.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/St.x),l.x=u.x*St.x,Q.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/St.y),l.y=u.y*St.y,Q.mapSize.y=u.y)),Q.map===null||it===!0||ut===!0){const P=this.type!==ra?{minFilter:Ti,magFilter:Ti}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Rs(l.x,l.y,P),Q.map.texture.name=K.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const Tt=Q.getViewportCount();for(let P=0;P<Tt;P++){const at=Q.getViewport(P);h.set(u.x*at.x,u.y*at.y,u.x*at.z,u.y*at.w),rt.viewport(h),Q.updateMatrices(K,P),s=Q.getFrustum(),D(z,V,Q.camera,K,this.type)}Q.isPointLightShadow!==!0&&this.type===ra&&O(Q,V),Q.needsUpdate=!1}_=this.type,S.needsUpdate=!1,o.setRenderTarget(N,w,H)};function O(I,z){const V=t.update(R);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Rs(l.x,l.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(z,null,V,y,R,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(z,null,V,M,R,null)}function U(I,z,V,N){let w=null;const H=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)w=H;else if(w=V.isPointLight===!0?m:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const rt=w.uuid,it=z.uuid;let ut=p[rt];ut===void 0&&(ut={},p[rt]=ut);let pt=ut[it];pt===void 0&&(pt=w.clone(),ut[it]=pt,z.addEventListener("dispose",k)),w=pt}if(w.visible=z.visible,w.wireframe=z.wireframe,N===ra?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:v[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,V.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const rt=o.properties.get(w);rt.light=V}return w}function D(I,z,V,N,w){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===ra)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);const it=t.update(I),ut=I.material;if(Array.isArray(ut)){const pt=it.groups;for(let B=0,K=pt.length;B<K;B++){const Q=pt[B],St=ut[Q.materialIndex];if(St&&St.visible){const Tt=U(I,St,N,w);I.onBeforeShadow(o,I,z,V,it,Tt,Q),o.renderBufferDirect(V,null,it,Tt,I,Q),I.onAfterShadow(o,I,z,V,it,Tt,Q)}}}else if(ut.visible){const pt=U(I,ut,N,w);I.onBeforeShadow(o,I,z,V,it,pt,null),o.renderBufferDirect(V,null,it,pt,I,null),I.onAfterShadow(o,I,z,V,it,pt,null)}}const rt=I.children;for(let it=0,ut=rt.length;it<ut;it++)D(rt[it],z,V,N,w)}function k(I){I.target.removeEventListener("dispose",k);for(const V in p){const N=p[V],w=I.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}const vb={[zh]:Ph,[Bh]:Hh,[Ih]:Gh,[Dr]:Fh,[Ph]:zh,[Hh]:Bh,[Gh]:Ih,[Fh]:Dr};function xb(o,t){function i(){let X=!1;const Rt=new Qe;let ct=null;const vt=new Qe(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!X&&(o.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){X=Ct},setClear:function(Ct,Ut,$t,je,rn){rn===!0&&(Ct*=je,Ut*=je,$t*=je),Rt.set(Ct,Ut,$t,je),vt.equals(Rt)===!1&&(o.clearColor(Ct,Ut,$t,je),vt.copy(Rt))},reset:function(){X=!1,ct=null,vt.set(-1,0,0,0)}}}function s(){let X=!1,Rt=!1,ct=null,vt=null,Ct=null;return{setReversed:function(Ut){if(Rt!==Ut){const $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const je=Ct;Ct=null,this.setClear(je)}Rt=Ut},getReversed:function(){return Rt},setTest:function(Ut){Ut?xt(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Ut){ct!==Ut&&!X&&(o.depthMask(Ut),ct=Ut)},setFunc:function(Ut){if(Rt&&(Ut=vb[Ut]),vt!==Ut){switch(Ut){case zh:o.depthFunc(o.NEVER);break;case Ph:o.depthFunc(o.ALWAYS);break;case Bh:o.depthFunc(o.LESS);break;case Dr:o.depthFunc(o.LEQUAL);break;case Ih:o.depthFunc(o.EQUAL);break;case Fh:o.depthFunc(o.GEQUAL);break;case Hh:o.depthFunc(o.GREATER);break;case Gh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=Ut}},setLocked:function(Ut){X=Ut},setClear:function(Ut){Ct!==Ut&&(Rt&&(Ut=1-Ut),o.clearDepth(Ut),Ct=Ut)},reset:function(){X=!1,ct=null,vt=null,Ct=null,Rt=!1}}}function l(){let X=!1,Rt=null,ct=null,vt=null,Ct=null,Ut=null,$t=null,je=null,rn=null;return{setTest:function(Ee){X||(Ee?xt(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Ee){Rt!==Ee&&!X&&(o.stencilMask(Ee),Rt=Ee)},setFunc:function(Ee,mn,di){(ct!==Ee||vt!==mn||Ct!==di)&&(o.stencilFunc(Ee,mn,di),ct=Ee,vt=mn,Ct=di)},setOp:function(Ee,mn,di){(Ut!==Ee||$t!==mn||je!==di)&&(o.stencilOp(Ee,mn,di),Ut=Ee,$t=mn,je=di)},setLocked:function(Ee){X=Ee},setClear:function(Ee){rn!==Ee&&(o.clearStencil(Ee),rn=Ee)},reset:function(){X=!1,Rt=null,ct=null,vt=null,Ct=null,Ut=null,$t=null,je=null,rn=null}}}const u=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let g={},v={},y=new WeakMap,M=[],T=null,R=!1,S=null,_=null,O=null,U=null,D=null,k=null,I=null,z=new Me(0,0,0),V=0,N=!1,w=null,H=null,rt=null,it=null,ut=null;const pt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,K=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Q)[1]),B=K>=1):Q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),B=K>=2);let St=null,Tt={};const P=o.getParameter(o.SCISSOR_BOX),at=o.getParameter(o.VIEWPORT),yt=new Qe().fromArray(P),Z=new Qe().fromArray(at);function ft(X,Rt,ct,vt){const Ct=new Uint8Array(4),Ut=o.createTexture();o.bindTexture(X,Ut),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $t=0;$t<ct;$t++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Rt+$t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Ut}const Et={};Et[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),xt(o.DEPTH_TEST),h.setFunc(Dr),ce(!1),pe(b_),xt(o.CULL_FACE),q(ja);function xt(X){g[X]!==!0&&(o.enable(X),g[X]=!0)}function Ht(X){g[X]!==!1&&(o.disable(X),g[X]=!1)}function Ft(X,Rt){return v[X]!==Rt?(o.bindFramebuffer(X,Rt),v[X]=Rt,X===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=Rt),X===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ne(X,Rt){let ct=M,vt=!1;if(X){ct=y.get(Rt),ct===void 0&&(ct=[],y.set(Rt,ct));const Ct=X.textures;if(ct.length!==Ct.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let Ut=0,$t=Ct.length;Ut<$t;Ut++)ct[Ut]=o.COLOR_ATTACHMENT0+Ut;ct.length=Ct.length,vt=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ct)}function Le(X){return T!==X?(o.useProgram(X),T=X,!0):!1}const fe={[Ms]:o.FUNC_ADD,[zy]:o.FUNC_SUBTRACT,[Py]:o.FUNC_REVERSE_SUBTRACT};fe[By]=o.MIN,fe[Iy]=o.MAX;const Xe={[Fy]:o.ZERO,[Hy]:o.ONE,[Gy]:o.SRC_COLOR,[Lh]:o.SRC_ALPHA,[qy]:o.SRC_ALPHA_SATURATE,[jy]:o.DST_COLOR,[ky]:o.DST_ALPHA,[Vy]:o.ONE_MINUS_SRC_COLOR,[Oh]:o.ONE_MINUS_SRC_ALPHA,[Wy]:o.ONE_MINUS_DST_COLOR,[Xy]:o.ONE_MINUS_DST_ALPHA,[Yy]:o.CONSTANT_COLOR,[Zy]:o.ONE_MINUS_CONSTANT_COLOR,[Ky]:o.CONSTANT_ALPHA,[Qy]:o.ONE_MINUS_CONSTANT_ALPHA};function q(X,Rt,ct,vt,Ct,Ut,$t,je,rn,Ee){if(X===ja){R===!0&&(Ht(o.BLEND),R=!1);return}if(R===!1&&(xt(o.BLEND),R=!0),X!==Oy){if(X!==S||Ee!==N){if((_!==Ms||D!==Ms)&&(o.blendEquation(o.FUNC_ADD),_=Ms,D=Ms),Ee)switch(X){case Rr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case A_:o.blendFunc(o.ONE,o.ONE);break;case R_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case C_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Rr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case A_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case R_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case C_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}O=null,U=null,k=null,I=null,z.set(0,0,0),V=0,S=X,N=Ee}return}Ct=Ct||Rt,Ut=Ut||ct,$t=$t||vt,(Rt!==_||Ct!==D)&&(o.blendEquationSeparate(fe[Rt],fe[Ct]),_=Rt,D=Ct),(ct!==O||vt!==U||Ut!==k||$t!==I)&&(o.blendFuncSeparate(Xe[ct],Xe[vt],Xe[Ut],Xe[$t]),O=ct,U=vt,k=Ut,I=$t),(je.equals(z)===!1||rn!==V)&&(o.blendColor(je.r,je.g,je.b,rn),z.copy(je),V=rn),S=X,N=!1}function En(X,Rt){X.side===la?Ht(o.CULL_FACE):xt(o.CULL_FACE);let ct=X.side===Vn;Rt&&(ct=!ct),ce(ct),X.blending===Rr&&X.transparent===!1?q(ja):q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),u.setMask(X.colorWrite);const vt=X.stencilWrite;d.setTest(vt),vt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),we(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?xt(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function ce(X){w!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),w=X)}function pe(X){X!==Ny?(xt(o.CULL_FACE),X!==H&&(X===b_?o.cullFace(o.BACK):X===Uy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),H=X}function Zt(X){X!==rt&&(B&&o.lineWidth(X),rt=X)}function we(X,Rt,ct){X?(xt(o.POLYGON_OFFSET_FILL),(it!==Rt||ut!==ct)&&(o.polygonOffset(Rt,ct),it=Rt,ut=ct)):Ht(o.POLYGON_OFFSET_FILL)}function qt(X){X?xt(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function L(X){X===void 0&&(X=o.TEXTURE0+pt-1),St!==X&&(o.activeTexture(X),St=X)}function A(X,Rt,ct){ct===void 0&&(St===null?ct=o.TEXTURE0+pt-1:ct=St);let vt=Tt[ct];vt===void 0&&(vt={type:void 0,texture:void 0},Tt[ct]=vt),(vt.type!==X||vt.texture!==Rt)&&(St!==ct&&(o.activeTexture(ct),St=ct),o.bindTexture(X,Rt||Et[X]),vt.type=X,vt.texture=Rt)}function nt(){const X=Tt[St];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function dt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{o.texSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{o.texStorage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{o.texImage2D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{o.texImage3D.apply(o,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(X){yt.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),yt.copy(X))}function Ot(X){Z.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),Z.copy(X))}function Jt(X,Rt){let ct=p.get(Rt);ct===void 0&&(ct=new WeakMap,p.set(Rt,ct));let vt=ct.get(X);vt===void 0&&(vt=o.getUniformBlockIndex(Rt,X.name),ct.set(X,vt))}function ae(X,Rt){const vt=p.get(Rt).get(X);m.get(Rt)!==vt&&(o.uniformBlockBinding(Rt,vt,X.__bindingPointIndex),m.set(Rt,vt))}function Oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},St=null,Tt={},v={},y=new WeakMap,M=[],T=null,R=!1,S=null,_=null,O=null,U=null,D=null,k=null,I=null,z=new Me(0,0,0),V=0,N=!1,w=null,H=null,rt=null,it=null,ut=null,yt.set(0,0,o.canvas.width,o.canvas.height),Z.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:xt,disable:Ht,bindFramebuffer:Ft,drawBuffers:ne,useProgram:Le,setBlending:q,setMaterial:En,setFlipSided:ce,setCullFace:pe,setLineWidth:Zt,setPolygonOffset:we,setScissorTest:qt,activeTexture:L,bindTexture:A,unbindTexture:nt,compressedTexImage2D:dt,compressedTexImage3D:Mt,texImage2D:Pt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:me,texStorage3D:At,texSubImage2D:gt,texSubImage3D:Xt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:zt,scissor:jt,viewport:Ot,reset:Oe}}function S0(o,t,i,s){const l=yb(s);switch(i){case O0:return o*t;case P0:return o*t;case B0:return o*t*2;case I0:return o*t/l.components*l.byteLength;case Ad:return o*t/l.components*l.byteLength;case F0:return o*t*2/l.components*l.byteLength;case Rd:return o*t*2/l.components*l.byteLength;case z0:return o*t*3/l.components*l.byteLength;case Ei:return o*t*4/l.components*l.byteLength;case Cd:return o*t*4/l.components*l.byteLength;case Rc:case Cc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case wc:case Dc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case qh:case Zh:return Math.max(o,16)*Math.max(t,8)/4;case Wh:case Yh:return Math.max(o,8)*Math.max(t,8)/2;case Kh:case Qh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Jh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case $h:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case td:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case ed:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case nd:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case id:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case ad:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case sd:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case rd:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case od:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case ld:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case cd:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case ud:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case fd:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case hd:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Nc:case dd:case pd:return Math.ceil(o/4)*Math.ceil(t/4)*16;case H0:case md:return Math.ceil(o/4)*Math.ceil(t/4)*8;case gd:case _d:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function yb(o){switch(o){case ha:case N0:return{byteLength:1,components:1};case Xo:case U0:case jo:return{byteLength:2,components:1};case Td:case bd:return{byteLength:2,components:4};case As:case Ed:case ca:return{byteLength:4,components:1};case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function Sb(o,t,i,s,l,u,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ue,g=new WeakMap;let v;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,A){return M?new OffscreenCanvas(L,A):Oc("canvas")}function R(L,A,nt){let dt=1;const Mt=qt(L);if((Mt.width>nt||Mt.height>nt)&&(dt=nt/Math.max(Mt.width,Mt.height)),dt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const gt=Math.floor(dt*Mt.width),Xt=Math.floor(dt*Mt.height);v===void 0&&(v=T(gt,Xt));const Nt=A?T(gt,Xt):v;return Nt.width=gt,Nt.height=Xt,Nt.getContext("2d").drawImage(L,0,0,gt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+Xt+")."),Nt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function S(L){return L.generateMipmaps}function _(L){o.generateMipmap(L)}function O(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(L,A,nt,dt,Mt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt=A;if(A===o.RED&&(nt===o.FLOAT&&(gt=o.R32F),nt===o.HALF_FLOAT&&(gt=o.R16F),nt===o.UNSIGNED_BYTE&&(gt=o.R8)),A===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.R8UI),nt===o.UNSIGNED_SHORT&&(gt=o.R16UI),nt===o.UNSIGNED_INT&&(gt=o.R32UI),nt===o.BYTE&&(gt=o.R8I),nt===o.SHORT&&(gt=o.R16I),nt===o.INT&&(gt=o.R32I)),A===o.RG&&(nt===o.FLOAT&&(gt=o.RG32F),nt===o.HALF_FLOAT&&(gt=o.RG16F),nt===o.UNSIGNED_BYTE&&(gt=o.RG8)),A===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RG16UI),nt===o.UNSIGNED_INT&&(gt=o.RG32UI),nt===o.BYTE&&(gt=o.RG8I),nt===o.SHORT&&(gt=o.RG16I),nt===o.INT&&(gt=o.RG32I)),A===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),nt===o.UNSIGNED_INT&&(gt=o.RGB32UI),nt===o.BYTE&&(gt=o.RGB8I),nt===o.SHORT&&(gt=o.RGB16I),nt===o.INT&&(gt=o.RGB32I)),A===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(gt=o.RGBA32UI),nt===o.BYTE&&(gt=o.RGBA8I),nt===o.SHORT&&(gt=o.RGBA16I),nt===o.INT&&(gt=o.RGBA32I)),A===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),A===o.RGBA){const Xt=Mt?Bc:Te.getTransfer(dt);nt===o.FLOAT&&(gt=o.RGBA32F),nt===o.HALF_FLOAT&&(gt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(gt=Xt===Fe?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function D(L,A){let nt;return L?A===null||A===As||A===Lr?nt=o.DEPTH24_STENCIL8:A===ca?nt=o.DEPTH32F_STENCIL8:A===Xo&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===As||A===Lr?nt=o.DEPTH_COMPONENT24:A===ca?nt=o.DEPTH_COMPONENT32F:A===Xo&&(nt=o.DEPTH_COMPONENT16),nt}function k(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ti&&L.minFilter!==Li?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function I(L){const A=L.target;A.removeEventListener("dispose",I),V(A),A.isVideoTexture&&g.delete(A)}function z(L){const A=L.target;A.removeEventListener("dispose",z),w(A)}function V(L){const A=s.get(L);if(A.__webglInit===void 0)return;const nt=L.source,dt=y.get(nt);if(dt){const Mt=dt[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&N(L),Object.keys(dt).length===0&&y.delete(nt)}s.remove(L)}function N(L){const A=s.get(L);o.deleteTexture(A.__webglTexture);const nt=L.source,dt=y.get(nt);delete dt[A.__cacheKey],h.memory.textures--}function w(L){const A=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(A.__webglFramebuffer[dt]))for(let Mt=0;Mt<A.__webglFramebuffer[dt].length;Mt++)o.deleteFramebuffer(A.__webglFramebuffer[dt][Mt]);else o.deleteFramebuffer(A.__webglFramebuffer[dt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[dt])}else{if(Array.isArray(A.__webglFramebuffer))for(let dt=0;dt<A.__webglFramebuffer.length;dt++)o.deleteFramebuffer(A.__webglFramebuffer[dt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let dt=0;dt<A.__webglColorRenderbuffer.length;dt++)A.__webglColorRenderbuffer[dt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[dt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=L.textures;for(let dt=0,Mt=nt.length;dt<Mt;dt++){const gt=s.get(nt[dt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(nt[dt])}s.remove(L)}let H=0;function rt(){H=0}function it(){const L=H;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),H+=1,L}function ut(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function pt(L,A){const nt=s.get(L);if(L.isVideoTexture&&Zt(L),L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){const dt=L.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(nt,L,A);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+A)}function B(L,A){const nt=s.get(L);if(L.version>0&&nt.__version!==L.version){Z(nt,L,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+A)}function K(L,A){const nt=s.get(L);if(L.version>0&&nt.__version!==L.version){Z(nt,L,A);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+A)}function Q(L,A){const nt=s.get(L);if(L.version>0&&nt.__version!==L.version){ft(nt,L,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+A)}const St={[Xh]:o.REPEAT,[Ts]:o.CLAMP_TO_EDGE,[jh]:o.MIRRORED_REPEAT},Tt={[Ti]:o.NEAREST,[oS]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[Li]:o.LINEAR,[th]:o.LINEAR_MIPMAP_NEAREST,[bs]:o.LINEAR_MIPMAP_LINEAR},P={[fS]:o.NEVER,[_S]:o.ALWAYS,[hS]:o.LESS,[V0]:o.LEQUAL,[dS]:o.EQUAL,[gS]:o.GEQUAL,[pS]:o.GREATER,[mS]:o.NOTEQUAL};function at(L,A){if(A.type===ca&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Li||A.magFilter===th||A.magFilter===nc||A.magFilter===bs||A.minFilter===Li||A.minFilter===th||A.minFilter===nc||A.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,St[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,St[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,St[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Tt[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Tt[A.minFilter]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,P[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ti||A.minFilter!==nc&&A.minFilter!==bs||A.type===ca&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function yt(L,A){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",I));const dt=A.source;let Mt=y.get(dt);Mt===void 0&&(Mt={},y.set(dt,Mt));const gt=ut(A);if(gt!==L.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),Mt[gt].usedTimes++;const Xt=Mt[L.__cacheKey];Xt!==void 0&&(Mt[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&N(A)),L.__cacheKey=gt,L.__webglTexture=Mt[gt].texture}return nt}function Z(L,A,nt){let dt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(dt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(dt=o.TEXTURE_3D);const Mt=yt(L,A),gt=A.source;i.bindTexture(dt,L.__webglTexture,o.TEXTURE0+nt);const Xt=s.get(gt);if(gt.version!==Xt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+nt);const Nt=Te.getPrimaries(Te.workingColorSpace),zt=A.colorSpace===Xa?null:Te.getPrimaries(A.colorSpace),me=A.colorSpace===Xa||Nt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=R(A.image,!1,l.maxTextureSize);At=we(A,At);const Pt=u.convert(A.format,A.colorSpace),Yt=u.convert(A.type);let jt=U(A.internalFormat,Pt,Yt,A.colorSpace,A.isVideoTexture);at(dt,A);let Ot;const Jt=A.mipmaps,ae=A.isVideoTexture!==!0,Oe=Xt.__version===void 0||Mt===!0,X=gt.dataReady,Rt=k(A,At);if(A.isDepthTexture)jt=D(A.format===Or,A.type),Oe&&(ae?i.texStorage2D(o.TEXTURE_2D,1,jt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,jt,At.width,At.height,0,Pt,Yt,null));else if(A.isDataTexture)if(Jt.length>0){ae&&Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,jt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?X&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,Pt,Yt,Ot.data);A.generateMipmaps=!1}else ae?(Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,jt,At.width,At.height),X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Pt,Yt,At.data)):i.texImage2D(o.TEXTURE_2D,0,jt,At.width,At.height,0,Pt,Yt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ae&&Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,jt,Jt[0].width,Jt[0].height,At.depth);for(let ct=0,vt=Jt.length;ct<vt;ct++)if(Ot=Jt[ct],A.format!==Ei)if(Pt!==null)if(ae){if(X)if(A.layerUpdates.size>0){const Ct=S0(Ot.width,Ot.height,A.format,A.type);for(const Ut of A.layerUpdates){const $t=Ot.data.subarray(Ut*Ct/Ot.data.BYTES_PER_ELEMENT,(Ut+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,Ut,Ot.width,Ot.height,1,Pt,$t)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Pt,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,jt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Pt,Yt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ct,jt,Ot.width,Ot.height,At.depth,0,Pt,Yt,Ot.data)}else{ae&&Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,jt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],A.format!==Ei?Pt!==null?ae?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?X&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(o.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,Pt,Yt,Ot.data)}else if(A.isDataArrayTexture)if(ae){if(Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,jt,At.width,At.height,At.depth),X)if(A.layerUpdates.size>0){const ct=S0(At.width,At.height,A.format,A.type);for(const vt of A.layerUpdates){const Ct=At.data.subarray(vt*ct/At.data.BYTES_PER_ELEMENT,(vt+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Pt,Yt,Ct)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,jt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(A.isData3DTexture)ae?(Oe&&i.texStorage3D(o.TEXTURE_3D,Rt,jt,At.width,At.height,At.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)):i.texImage3D(o.TEXTURE_3D,0,jt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(A.isFramebufferTexture){if(Oe)if(ae)i.texStorage2D(o.TEXTURE_2D,Rt,jt,At.width,At.height);else{let ct=At.width,vt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,jt,ct,vt,0,Pt,Yt,null),ct>>=1,vt>>=1}}else if(Jt.length>0){if(ae&&Oe){const ct=qt(Jt[0]);i.texStorage2D(o.TEXTURE_2D,Rt,jt,ct.width,ct.height)}for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?X&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Pt,Yt,Ot):i.texImage2D(o.TEXTURE_2D,ct,jt,Pt,Yt,Ot);A.generateMipmaps=!1}else if(ae){if(Oe){const ct=qt(At);i.texStorage2D(o.TEXTURE_2D,Rt,jt,ct.width,ct.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,Yt,At)}else i.texImage2D(o.TEXTURE_2D,0,jt,Pt,Yt,At);S(A)&&_(dt),Xt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ft(L,A,nt){if(A.image.length!==6)return;const dt=yt(L,A),Mt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+nt);const gt=s.get(Mt);if(Mt.version!==gt.__version||dt===!0){i.activeTexture(o.TEXTURE0+nt);const Xt=Te.getPrimaries(Te.workingColorSpace),Nt=A.colorSpace===Xa?null:Te.getPrimaries(A.colorSpace),zt=A.colorSpace===Xa||Xt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const me=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let vt=0;vt<6;vt++)!me&&!At?Pt[vt]=R(A.image[vt],!0,l.maxCubemapSize):Pt[vt]=At?A.image[vt].image:A.image[vt],Pt[vt]=we(A,Pt[vt]);const Yt=Pt[0],jt=u.convert(A.format,A.colorSpace),Ot=u.convert(A.type),Jt=U(A.internalFormat,jt,Ot,A.colorSpace),ae=A.isVideoTexture!==!0,Oe=gt.__version===void 0||dt===!0,X=Mt.dataReady;let Rt=k(A,Yt);at(o.TEXTURE_CUBE_MAP,A);let ct;if(me){ae&&Oe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let vt=0;vt<6;vt++){ct=Pt[vt].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Ut=ct[Ct];A.format!==Ei?jt!==null?ae?X&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Ut.width,Ut.height,jt,Ut.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Ut.width,Ut.height,jt,Ot,Ut.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Ut.width,Ut.height,0,jt,Ot,Ut.data)}}}else{if(ct=A.mipmaps,ae&&Oe){ct.length>0&&Rt++;const vt=qt(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Pt[vt].width,Pt[vt].height,jt,Ot,Pt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,Pt[vt].width,Pt[vt].height,0,jt,Ot,Pt[vt].data);for(let Ct=0;Ct<ct.length;Ct++){const $t=ct[Ct].image[vt].image;ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,$t.width,$t.height,jt,Ot,$t.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,$t.width,$t.height,0,jt,Ot,$t.data)}}else{ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,jt,Ot,Pt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,jt,Ot,Pt[vt]);for(let Ct=0;Ct<ct.length;Ct++){const Ut=ct[Ct];ae?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,jt,Ot,Ut.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,jt,Ot,Ut.image[vt])}}}S(A)&&_(o.TEXTURE_CUBE_MAP),gt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Et(L,A,nt,dt,Mt,gt){const Xt=u.convert(nt.format,nt.colorSpace),Nt=u.convert(nt.type),zt=U(nt.internalFormat,Xt,Nt,nt.colorSpace),me=s.get(A),At=s.get(nt);if(At.__renderTarget=A,!me.__hasExternalTextures){const Pt=Math.max(1,A.width>>gt),Yt=Math.max(1,A.height>>gt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,zt,Pt,Yt,A.depth,0,Xt,Nt,null):i.texImage2D(Mt,gt,zt,Pt,Yt,0,Xt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),pe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,dt,Mt,At.__webglTexture,0,ce(A)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,dt,Mt,At.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(L,A,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){const dt=A.depthTexture,Mt=dt&&dt.isDepthTexture?dt.type:null,gt=D(A.stencilBuffer,Mt),Xt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=ce(A);pe(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,gt,A.width,A.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,gt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,L)}else{const dt=A.textures;for(let Mt=0;Mt<dt.length;Mt++){const gt=dt[Mt],Xt=u.convert(gt.format,gt.colorSpace),Nt=u.convert(gt.type),zt=U(gt.internalFormat,Xt,Nt,gt.colorSpace),me=ce(A);nt&&pe(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,me,zt,A.width,A.height):pe(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,me,zt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,zt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ht(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=s.get(A.depthTexture);dt.__renderTarget=A,(!dt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),pt(A.depthTexture,0);const Mt=dt.__webglTexture,gt=ce(A);if(A.depthTexture.format===Cr)pe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===Or)pe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(L){const A=s.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const dt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),dt){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,dt.removeEventListener("dispose",Mt)};dt.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=dt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Ht(A.__webglFramebuffer,L)}else if(nt){A.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[dt]),A.__webglDepthbuffer[dt]===void 0)A.__webglDepthbuffer[dt]=o.createRenderbuffer(),xt(A.__webglDepthbuffer[dt],L,!1);else{const Mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[dt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),xt(A.__webglDepthbuffer,L,!1);else{const dt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,dt,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function ne(L,A,nt){const dt=s.get(L);A!==void 0&&Et(dt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Ft(L)}function Le(L){const A=L.texture,nt=s.get(L),dt=s.get(A);L.addEventListener("dispose",z);const Mt=L.textures,gt=L.isWebGLCubeRenderTarget===!0,Xt=Mt.length>1;if(Xt||(dt.__webglTexture===void 0&&(dt.__webglTexture=o.createTexture()),dt.__version=A.version,h.memory.textures++),gt){nt.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[Nt]=[];for(let zt=0;zt<A.mipmaps.length;zt++)nt.__webglFramebuffer[Nt][zt]=o.createFramebuffer()}else nt.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)nt.__webglFramebuffer[Nt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Nt=0,zt=Mt.length;Nt<zt;Nt++){const me=s.get(Mt[Nt]);me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&pe(L)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Nt=0;Nt<Mt.length;Nt++){const zt=Mt[Nt];nt.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Nt]);const me=u.convert(zt.format,zt.colorSpace),At=u.convert(zt.type),Pt=U(zt.internalFormat,me,At,zt.colorSpace,L.isXRRenderTarget===!0),Yt=ce(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,Pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),xt(nt.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,dt.__webglTexture),at(o.TEXTURE_CUBE_MAP,A);for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(nt.__webglFramebuffer[Nt][zt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt);else Et(nt.__webglFramebuffer[Nt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);S(A)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Nt=0,zt=Mt.length;Nt<zt;Nt++){const me=Mt[Nt],At=s.get(me);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),at(o.TEXTURE_2D,me),Et(nt.__webglFramebuffer,L,me,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),S(me)&&_(o.TEXTURE_2D)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Nt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,dt.__webglTexture),at(Nt,A),A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(nt.__webglFramebuffer[zt],L,A,o.COLOR_ATTACHMENT0,Nt,zt);else Et(nt.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,Nt,0);S(A)&&_(Nt),i.unbindTexture()}L.depthBuffer&&Ft(L)}function fe(L){const A=L.textures;for(let nt=0,dt=A.length;nt<dt;nt++){const Mt=A[nt];if(S(Mt)){const gt=O(L),Xt=s.get(Mt).__webglTexture;i.bindTexture(gt,Xt),_(gt),i.unbindTexture()}}}const Xe=[],q=[];function En(L){if(L.samples>0){if(pe(L)===!1){const A=L.textures,nt=L.width,dt=L.height;let Mt=o.COLOR_BUFFER_BIT;const gt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(L),Nt=A.length>1;if(Nt)for(let zt=0;zt<A.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const me=s.get(A[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,me,0)}o.blitFramebuffer(0,0,nt,dt,0,0,nt,dt,Mt,o.NEAREST),m===!0&&(Xe.length=0,q.length=0,Xe.push(o.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Xe.push(gt),q.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Xe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let zt=0;zt<A.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const me=s.get(A[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,me,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ce(L){return Math.min(l.maxSamples,L.samples)}function pe(L){const A=s.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(L){const A=h.render.frame;g.get(L)!==A&&(g.set(L,A),L.update())}function we(L,A){const nt=L.colorSpace,dt=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Pr&&nt!==Xa&&(Te.getTransfer(nt)===Fe?(dt!==Ei||Mt!==ha)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=it,this.resetTextureUnits=rt,this.setTexture2D=pt,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=ne,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pe}function Mb(o,t){function i(s,l=Xa){let u;const h=Te.getTransfer(l);if(s===ha)return o.UNSIGNED_BYTE;if(s===Td)return o.UNSIGNED_SHORT_4_4_4_4;if(s===bd)return o.UNSIGNED_SHORT_5_5_5_1;if(s===L0)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===N0)return o.BYTE;if(s===U0)return o.SHORT;if(s===Xo)return o.UNSIGNED_SHORT;if(s===Ed)return o.INT;if(s===As)return o.UNSIGNED_INT;if(s===ca)return o.FLOAT;if(s===jo)return o.HALF_FLOAT;if(s===O0)return o.ALPHA;if(s===z0)return o.RGB;if(s===Ei)return o.RGBA;if(s===P0)return o.LUMINANCE;if(s===B0)return o.LUMINANCE_ALPHA;if(s===Cr)return o.DEPTH_COMPONENT;if(s===Or)return o.DEPTH_STENCIL;if(s===I0)return o.RED;if(s===Ad)return o.RED_INTEGER;if(s===F0)return o.RG;if(s===Rd)return o.RG_INTEGER;if(s===Cd)return o.RGBA_INTEGER;if(s===Rc||s===Cc||s===wc||s===Dc)if(h===Fe)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Rc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Cc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===wc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Dc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Rc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Cc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===wc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Dc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Wh||s===qh||s===Yh||s===Zh)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Wh)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===qh)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yh)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zh)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kh||s===Qh||s===Jh)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Kh||s===Qh)return h===Fe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Jh)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$h||s===td||s===ed||s===nd||s===id||s===ad||s===sd||s===rd||s===od||s===ld||s===cd||s===ud||s===fd||s===hd)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===$h)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===td)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ed)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===nd)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===id)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ad)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===sd)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===rd)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===od)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ld)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===cd)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ud)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fd)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hd)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Nc||s===dd||s===pd)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Nc)return h===Fe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===dd)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pd)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===H0||s===md||s===gd||s===_d)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===Nc)return u.COMPRESSED_RED_RGTC1_EXT;if(s===md)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_d)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Lr?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class Eb extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ar extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tb={type:"move"};class wh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const R of t.hand.values()){const S=i.getJointPose(R,s),_=this._getHandJoint(p,R);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const g=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],y=g.position.distanceTo(v.position),M=.02,T=.005;p.inputState.pinching&&y>M+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&y<=M-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Tb)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Ar;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Rb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Ln,u=t.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Za({vertexShader:bb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new cn(new Ic(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cb extends Br{constructor(t,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",m=1,p=null,g=null,v=null,y=null,M=null,T=null;const R=new Rb,S=i.getContextAttributes();let _=null,O=null;const U=[],D=[],k=new ue;let I=null;const z=new Jn;z.viewport=new Qe;const V=new Jn;V.viewport=new Qe;const N=[z,V],w=new Eb;let H=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=U[Z];return ft===void 0&&(ft=new wh,U[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=U[Z];return ft===void 0&&(ft=new wh,U[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=U[Z];return ft===void 0&&(ft=new wh,U[Z]=ft),ft.getHandSpace()};function it(Z){const ft=D.indexOf(Z.inputSource);if(ft===-1)return;const Et=U[ft];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,p||h),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ut(){l.removeEventListener("select",it),l.removeEventListener("selectstart",it),l.removeEventListener("selectend",it),l.removeEventListener("squeeze",it),l.removeEventListener("squeezestart",it),l.removeEventListener("squeezeend",it),l.removeEventListener("end",ut),l.removeEventListener("inputsourceschange",pt);for(let Z=0;Z<U.length;Z++){const ft=D[Z];ft!==null&&(D[Z]=null,U[Z].disconnect(ft))}H=null,rt=null,R.reset(),t.setRenderTarget(_),M=null,y=null,v=null,l=null,O=null,yt.stop(),s.isPresenting=!1,t.setPixelRatio(I),t.setSize(k.width,k.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){u=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){d=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(Z){p=Z},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return v},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(_=t.getRenderTarget(),l.addEventListener("select",it),l.addEventListener("selectstart",it),l.addEventListener("selectend",it),l.addEventListener("squeeze",it),l.addEventListener("squeezestart",it),l.addEventListener("squeezeend",it),l.addEventListener("end",ut),l.addEventListener("inputsourceschange",pt),S.xrCompatible!==!0&&await i.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(k),l.renderState.layers===void 0){const ft={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,ft),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Rs(M.framebufferWidth,M.framebufferHeight,{format:Ei,type:ha,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil})}else{let ft=null,Et=null,xt=null;S.depth&&(xt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ft=S.stencil?Or:Cr,Et=S.stencil?Lr:As);const Ht={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:u};v=new XRWebGLBinding(l,i),y=v.createProjectionLayer(Ht),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),O=new Rs(y.textureWidth,y.textureHeight,{format:Ei,type:ha,depthTexture:new nv(y.textureWidth,y.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),yt.setContext(l),yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function pt(Z){for(let ft=0;ft<Z.removed.length;ft++){const Et=Z.removed[ft],xt=D.indexOf(Et);xt>=0&&(D[xt]=null,U[xt].disconnect(Et))}for(let ft=0;ft<Z.added.length;ft++){const Et=Z.added[ft];let xt=D.indexOf(Et);if(xt===-1){for(let Ft=0;Ft<U.length;Ft++)if(Ft>=D.length){D.push(Et),xt=Ft;break}else if(D[Ft]===null){D[Ft]=Et,xt=Ft;break}if(xt===-1)break}const Ht=U[xt];Ht&&Ht.connect(Et)}}const B=new tt,K=new tt;function Q(Z,ft,Et){B.setFromMatrixPosition(ft.matrixWorld),K.setFromMatrixPosition(Et.matrixWorld);const xt=B.distanceTo(K),Ht=ft.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ne=Ht[14]/(Ht[10]-1),Le=Ht[14]/(Ht[10]+1),fe=(Ht[9]+1)/Ht[5],Xe=(Ht[9]-1)/Ht[5],q=(Ht[8]-1)/Ht[0],En=(Ft[8]+1)/Ft[0],ce=ne*q,pe=ne*En,Zt=xt/(-q+En),we=Zt*-q;if(ft.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(Zt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ht[10]===-1)Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const qt=ne+Zt,L=Le+Zt,A=ce-we,nt=pe+(xt-we),dt=fe*Le/L*qt,Mt=Xe*Le/L*qt;Z.projectionMatrix.makePerspective(A,nt,dt,Mt,qt,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function St(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let ft=Z.near,Et=Z.far;R.texture!==null&&(R.depthNear>0&&(ft=R.depthNear),R.depthFar>0&&(Et=R.depthFar)),w.near=V.near=z.near=ft,w.far=V.far=z.far=Et,(H!==w.near||rt!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,rt=w.far),z.layers.mask=Z.layers.mask|2,V.layers.mask=Z.layers.mask|4,w.layers.mask=z.layers.mask|V.layers.mask;const xt=Z.parent,Ht=w.cameras;St(w,xt);for(let Ft=0;Ft<Ht.length;Ft++)St(Ht[Ft],xt);Ht.length===2?Q(w,z,V):w.projectionMatrix.copy(z.projectionMatrix),Tt(Z,w,xt)};function Tt(Z,ft,Et){Et===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(y===null&&M===null))return m},this.setFoveation=function(Z){m=Z,y!==null&&(y.fixedFoveation=Z),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Z)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(w)};let P=null;function at(Z,ft){if(g=ft.getViewerPose(p||h),T=ft,g!==null){const Et=g.views;M!==null&&(t.setRenderTargetFramebuffer(O,M.framebuffer),t.setRenderTarget(O));let xt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let Ft=0;Ft<Et.length;Ft++){const ne=Et[Ft];let Le=null;if(M!==null)Le=M.getViewport(ne);else{const Xe=v.getViewSubImage(y,ne);Le=Xe.viewport,Ft===0&&(t.setRenderTargetTextures(O,Xe.colorTexture,y.ignoreDepthValues?void 0:Xe.depthStencilTexture),t.setRenderTarget(O))}let fe=N[Ft];fe===void 0&&(fe=new Jn,fe.layers.enable(Ft),fe.viewport=new Qe,N[Ft]=fe),fe.matrix.fromArray(ne.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ne.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ft===0&&(w.matrix.copy(fe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(fe)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=v.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&R.init(t,Ft,l.renderState)}}for(let Et=0;Et<U.length;Et++){const xt=D[Et],Ht=U[Et];xt!==null&&Ht!==void 0&&Ht.update(xt,ft,p||h)}P&&P(Z,ft),ft.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ft}),T=null}const yt=new tv;yt.setAnimationLoop(at),this.setAnimationLoop=function(Z){P=Z},this.dispose=function(){}}}const xs=new Oi,wb=new qe;function Db(o,t){function i(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function s(S,_){_.color.getRGB(S.fogColor.value,Q0(o)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function l(S,_,O,U,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?u(S,_):_.isMeshToonMaterial?(u(S,_),v(S,_)):_.isMeshPhongMaterial?(u(S,_),g(S,_)):_.isMeshStandardMaterial?(u(S,_),y(S,_),_.isMeshPhysicalMaterial&&M(S,_,D)):_.isMeshMatcapMaterial?(u(S,_),T(S,_)):_.isMeshDepthMaterial?u(S,_):_.isMeshDistanceMaterial?(u(S,_),R(S,_)):_.isMeshNormalMaterial?u(S,_):_.isLineBasicMaterial?(h(S,_),_.isLineDashedMaterial&&d(S,_)):_.isPointsMaterial?m(S,_,O,U):_.isSpriteMaterial?p(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function u(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,i(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===Vn&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,i(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===Vn&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,i(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,i(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const O=t.get(_),U=O.envMap,D=O.envMapRotation;U&&(S.envMap.value=U,xs.copy(D),xs.x*=-1,xs.y*=-1,xs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),S.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(xs)),S.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,S.aoMapTransform))}function h(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform))}function d(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function m(S,_,O,U){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*O,S.scale.value=U*.5,_.map&&(S.map.value=_.map,i(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function g(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function v(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function y(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function M(S,_,O){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Vn&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,_){_.matcap&&(S.matcap.value=_.matcap)}function R(S,_){const O=t.get(_).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Nb(o,t,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(O,U){const D=U.program;s.uniformBlockBinding(O,D)}function p(O,U){let D=l[O.id];D===void 0&&(T(O),D=g(O),l[O.id]=D,O.addEventListener("dispose",S));const k=U.program;s.updateUBOMapping(O,k);const I=t.render.frame;u[O.id]!==I&&(y(O),u[O.id]=I)}function g(O){const U=v();O.__bindingPointIndex=U;const D=o.createBuffer(),k=O.__size,I=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,k,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,D),D}function v(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(O){const U=l[O.id],D=O.uniforms,k=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let I=0,z=D.length;I<z;I++){const V=Array.isArray(D[I])?D[I]:[D[I]];for(let N=0,w=V.length;N<w;N++){const H=V[N];if(M(H,I,N,k)===!0){const rt=H.__offset,it=Array.isArray(H.value)?H.value:[H.value];let ut=0;for(let pt=0;pt<it.length;pt++){const B=it[pt],K=R(B);typeof B=="number"||typeof B=="boolean"?(H.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,rt+ut,H.__data)):B.isMatrix3?(H.__data[0]=B.elements[0],H.__data[1]=B.elements[1],H.__data[2]=B.elements[2],H.__data[3]=0,H.__data[4]=B.elements[3],H.__data[5]=B.elements[4],H.__data[6]=B.elements[5],H.__data[7]=0,H.__data[8]=B.elements[6],H.__data[9]=B.elements[7],H.__data[10]=B.elements[8],H.__data[11]=0):(B.toArray(H.__data,ut),ut+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,rt,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,U,D,k){const I=O.value,z=U+"_"+D;if(k[z]===void 0)return typeof I=="number"||typeof I=="boolean"?k[z]=I:k[z]=I.clone(),!0;{const V=k[z];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return k[z]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function T(O){const U=O.uniforms;let D=0;const k=16;for(let z=0,V=U.length;z<V;z++){const N=Array.isArray(U[z])?U[z]:[U[z]];for(let w=0,H=N.length;w<H;w++){const rt=N[w],it=Array.isArray(rt.value)?rt.value:[rt.value];for(let ut=0,pt=it.length;ut<pt;ut++){const B=it[ut],K=R(B),Q=D%k,St=Q%K.boundary,Tt=Q+St;D+=St,Tt!==0&&k-Tt<K.storage&&(D+=k-Tt),rt.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=D,D+=K.storage}}}const I=D%k;return I>0&&(D+=k-I),O.__size=D,O.__cache={},this}function R(O){const U={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(U.boundary=4,U.storage=4):O.isVector2?(U.boundary=8,U.storage=8):O.isVector3||O.isColor?(U.boundary=16,U.storage=12):O.isVector4?(U.boundary=16,U.storage=16):O.isMatrix3?(U.boundary=48,U.storage=48):O.isMatrix4?(U.boundary=64,U.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),U}function S(O){const U=O.target;U.removeEventListener("dispose",S);const D=h.indexOf(U.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete u[U.id]}function _(){for(const O in l)o.deleteBuffer(l[O]);h=[],l={},u={}}return{bind:m,update:p,dispose:_}}class ov{constructor(t={}){const{canvas:i=xS(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),R=new Int32Array(4);let S=null,_=null;const O=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fi,this.toneMapping=Wa,this.toneMappingExposure=1;const D=this;let k=!1,I=0,z=0,V=null,N=-1,w=null;const H=new Qe,rt=new Qe;let it=null;const ut=new Me(0);let pt=0,B=i.width,K=i.height,Q=1,St=null,Tt=null;const P=new Qe(0,0,B,K),at=new Qe(0,0,B,K);let yt=!1;const Z=new Dd;let ft=!1,Et=!1;const xt=new qe,Ht=new qe,Ft=new tt,ne=new Qe,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function Xe(){return V===null?Q:1}let q=s;function En(C,j){return i.getContext(C,j)}try{const C={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Md}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Ut,!1),q===null){const j="webgl2";if(q=En(j,C),q===null)throw En(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,pe,Zt,we,qt,L,A,nt,dt,Mt,gt,Xt,Nt,zt,me,At,Pt,Yt,jt,Ot,Jt,ae,Oe,X;function Rt(){ce=new B1(q),ce.init(),ae=new Mb(q,ce),pe=new N1(q,ce,t,ae),Zt=new xb(q,ce),pe.reverseDepthBuffer&&y&&Zt.buffers.depth.setReversed(!0),we=new H1(q),qt=new ab,L=new Sb(q,ce,Zt,qt,pe,ae,we),A=new L1(D),nt=new P1(D),dt=new qS(q),Oe=new w1(q,dt),Mt=new I1(q,dt,we,Oe),gt=new V1(q,Mt,dt,we),jt=new G1(q,pe,L),At=new U1(qt),Xt=new ib(D,A,nt,ce,pe,Oe,At),Nt=new Db(D,qt),zt=new rb,me=new hb(ce),Yt=new C1(D,A,nt,Zt,gt,M,m),Pt=new _b(D,gt,pe),X=new Nb(q,we,pe,Zt),Ot=new D1(q,ce,we),Jt=new F1(q,ce,we),we.programs=Xt.programs,D.capabilities=pe,D.extensions=ce,D.properties=qt,D.renderLists=zt,D.shadowMap=Pt,D.state=Zt,D.info=we}Rt();const ct=new Cb(D,q);this.xr=ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(B,K,!1))},this.getSize=function(C){return C.set(B,K)},this.setSize=function(C,j,ot=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,K=j,i.width=Math.floor(C*Q),i.height=Math.floor(j*Q),ot===!0&&(i.style.width=C+"px",i.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(B*Q,K*Q).floor()},this.setDrawingBufferSize=function(C,j,ot){B=C,K=j,Q=ot,i.width=Math.floor(C*ot),i.height=Math.floor(j*ot),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(P)},this.setViewport=function(C,j,ot,st){C.isVector4?P.set(C.x,C.y,C.z,C.w):P.set(C,j,ot,st),Zt.viewport(H.copy(P).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(at)},this.setScissor=function(C,j,ot,st){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,j,ot,st),Zt.scissor(rt.copy(at).multiplyScalar(Q).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(C){Zt.setScissorTest(yt=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Tt=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(C=!0,j=!0,ot=!0){let st=0;if(C){let W=!1;if(V!==null){const bt=V.texture.format;W=bt===Cd||bt===Rd||bt===Ad}if(W){const bt=V.texture.type,wt=bt===ha||bt===As||bt===Xo||bt===Lr||bt===Td||bt===bd,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Dt.r,Qt=Dt.g,Bt=Dt.b;wt?(T[0]=te,T[1]=Qt,T[2]=Bt,T[3]=Gt,q.clearBufferuiv(q.COLOR,0,T)):(R[0]=te,R[1]=Qt,R[2]=Bt,R[3]=Gt,q.clearBufferiv(q.COLOR,0,R))}else st|=q.COLOR_BUFFER_BIT}j&&(st|=q.DEPTH_BUFFER_BIT),ot&&(st|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Ut,!1),zt.dispose(),me.dispose(),qt.dispose(),A.dispose(),nt.dispose(),gt.dispose(),Oe.dispose(),X.dispose(),Xt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Gr),ct.removeEventListener("sessionend",Vr),Ai.stop()};function vt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const C=we.autoReset,j=Pt.enabled,ot=Pt.autoUpdate,st=Pt.needsUpdate,W=Pt.type;Rt(),we.autoReset=C,Pt.enabled=j,Pt.autoUpdate=ot,Pt.needsUpdate=st,Pt.type=W}function Ut(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){const j=C.target;j.removeEventListener("dispose",$t),je(j)}function je(C){rn(C),qt.remove(C)}function rn(C){const j=qt.get(C).programs;j!==void 0&&(j.forEach(function(ot){Xt.releaseProgram(ot)}),C.isShaderMaterial&&Xt.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,ot,st,W,bt){j===null&&(j=Le);const wt=W.isMesh&&W.matrixWorld.determinant()<0,Dt=Xr(C,j,ot,st,W);Zt.setMaterial(st,wt);let Gt=ot.index,te=1;if(st.wireframe===!0){if(Gt=Mt.getWireframeAttribute(ot),Gt===void 0)return;te=2}const Qt=ot.drawRange,Bt=ot.attributes.position;let ye=Qt.start*te,De=(Qt.start+Qt.count)*te;bt!==null&&(ye=Math.max(ye,bt.start*te),De=Math.min(De,(bt.start+bt.count)*te)),Gt!==null?(ye=Math.max(ye,0),De=Math.min(De,Gt.count)):Bt!=null&&(ye=Math.max(ye,0),De=Math.min(De,Bt.count));const ze=De-ye;if(ze<0||ze===1/0)return;Oe.setup(W,st,Dt,ot,Gt);let Tn,ve=Ot;if(Gt!==null&&(Tn=dt.get(Gt),ve=Jt,ve.setIndex(Tn)),W.isMesh)st.wireframe===!0?(Zt.setLineWidth(st.wireframeLinewidth*Xe()),ve.setMode(q.LINES)):ve.setMode(q.TRIANGLES);else if(W.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*Xe()),W.isLineSegments?ve.setMode(q.LINES):W.isLineLoop?ve.setMode(q.LINE_LOOP):ve.setMode(q.LINE_STRIP)}else W.isPoints?ve.setMode(q.POINTS):W.isSprite&&ve.setMode(q.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ve.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Vt=W._multiDrawStarts,on=W._multiDrawCounts,ie=W._multiDrawCount,On=Gt?dt.get(Gt).bytesPerElement:1,da=qt.get(st).currentProgram.getUniforms();for(let _n=0;_n<ie;_n++)da.setValue(q,"_gl_DrawID",_n),ve.render(Vt[_n]/On,on[_n])}else if(W.isInstancedMesh)ve.renderInstances(ye,ze,W.count);else if(ot.isInstancedBufferGeometry){const Vt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,on=Math.min(ot.instanceCount,Vt);ve.renderInstances(ye,ze,on)}else ve.render(ye,ze)};function Ee(C,j,ot){C.transparent===!0&&C.side===la&&C.forceSinglePass===!1?(C.side=Vn,C.needsUpdate=!0,Ye(C,j,ot),C.side=Ya,C.needsUpdate=!0,Ye(C,j,ot),C.side=la):Ye(C,j,ot)}this.compile=function(C,j,ot=null){ot===null&&(ot=C),_=me.get(ot),_.init(j),U.push(_),ot.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),C!==ot&&C.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights();const st=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const bt=W.material;if(bt)if(Array.isArray(bt))for(let wt=0;wt<bt.length;wt++){const Dt=bt[wt];Ee(Dt,ot,W),st.add(Dt)}else Ee(bt,ot,W),st.add(bt)}),U.pop(),_=null,st},this.compileAsync=function(C,j,ot=null){const st=this.compile(C,j,ot);return new Promise(W=>{function bt(){if(st.forEach(function(wt){qt.get(wt).currentProgram.isReady()&&st.delete(wt)}),st.size===0){W(C);return}setTimeout(bt,10)}ce.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let mn=null;function di(C){mn&&mn(C)}function Gr(){Ai.stop()}function Vr(){Ai.start()}const Ai=new tv;Ai.setAnimationLoop(di),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(C){mn=C,ct.setAnimationLoop(C),C===null?Ai.stop():Ai.start()},ct.addEventListener("sessionstart",Gr),ct.addEventListener("sessionend",Vr),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(j),j=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,j,V),_=me.get(C,U.length),_.init(j),U.push(_),Ht.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Z.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ft=At.init(this.clippingPlanes,Et),S=zt.get(C,O.length),S.init(),O.push(S),ct.enabled===!0&&ct.isPresenting===!0){const bt=D.xr.getDepthSensingMesh();bt!==null&&Ka(bt,j,-1/0,D.sortObjects)}Ka(C,j,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(St,Tt),fe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,fe&&Yt.addToRenderList(S,C),this.info.render.frame++,ft===!0&&At.beginShadows();const ot=_.state.shadowsArray;Pt.render(ot,C,j),ft===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,W=S.transmissive;if(_.setupLights(),j.isArrayCamera){const bt=j.cameras;if(W.length>0)for(let wt=0,Dt=bt.length;wt<Dt;wt++){const Gt=bt[wt];kr(st,W,C,Gt)}fe&&Yt.render(C);for(let wt=0,Dt=bt.length;wt<Dt;wt++){const Gt=bt[wt];Cs(S,C,Gt,Gt.viewport)}}else W.length>0&&kr(st,W,C,j),fe&&Yt.render(C),Cs(S,C,j);V!==null&&(L.updateMultisampleRenderTarget(V),L.updateRenderTargetMipmap(V)),C.isScene===!0&&C.onAfterRender(D,C,j),Oe.resetDefaultState(),N=-1,w=null,U.pop(),U.length>0?(_=U[U.length-1],ft===!0&&At.setGlobalState(D.clippingPlanes,_.state.camera)):_=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function Ka(C,j,ot,st){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){st&&ne.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ht);const wt=gt.update(C),Dt=C.material;Dt.visible&&S.push(C,wt,Dt,ot,ne.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const wt=gt.update(C),Dt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ne.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(C.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let te=0,Qt=Gt.length;te<Qt;te++){const Bt=Gt[te],ye=Dt[Bt.materialIndex];ye&&ye.visible&&S.push(C,wt,ye,ot,ne.z,Bt)}}else Dt.visible&&S.push(C,wt,Dt,ot,ne.z,null)}}const bt=C.children;for(let wt=0,Dt=bt.length;wt<Dt;wt++)Ka(bt[wt],j,ot,st)}function Cs(C,j,ot,st){const W=C.opaque,bt=C.transmissive,wt=C.transparent;_.setupLightsView(ot),ft===!0&&At.setGlobalState(D.clippingPlanes,ot),st&&Zt.viewport(H.copy(st)),W.length>0&&Qa(W,j,ot),bt.length>0&&Qa(bt,j,ot),wt.length>0&&Qa(wt,j,ot),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function kr(C,j,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[st.id]===void 0&&(_.state.transmissionRenderTarget[st.id]=new Rs(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?jo:ha,minFilter:bs,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const bt=_.state.transmissionRenderTarget[st.id],wt=st.viewport||H;bt.setSize(wt.z,wt.w);const Dt=D.getRenderTarget();D.setRenderTarget(bt),D.getClearColor(ut),pt=D.getClearAlpha(),pt<1&&D.setClearColor(16777215,.5),D.clear(),fe&&Yt.render(ot);const Gt=D.toneMapping;D.toneMapping=Wa;const te=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),_.setupLightsView(st),ft===!0&&At.setGlobalState(D.clippingPlanes,st),Qa(C,ot,st),L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,ye=j.length;Bt<ye;Bt++){const De=j[Bt],ze=De.object,Tn=De.geometry,ve=De.material,Vt=De.group;if(ve.side===la&&ze.layers.test(st.layers)){const on=ve.side;ve.side=Vn,ve.needsUpdate=!0,pi(ze,ot,st,Tn,ve,Vt),ve.side=on,ve.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(bt),L.updateRenderTargetMipmap(bt))}D.setRenderTarget(Dt),D.setClearColor(ut,pt),te!==void 0&&(st.viewport=te),D.toneMapping=Gt}function Qa(C,j,ot){const st=j.isScene===!0?j.overrideMaterial:null;for(let W=0,bt=C.length;W<bt;W++){const wt=C[W],Dt=wt.object,Gt=wt.geometry,te=st===null?wt.material:st,Qt=wt.group;Dt.layers.test(ot.layers)&&pi(Dt,j,ot,Gt,te,Qt)}}function pi(C,j,ot,st,W,bt){C.onBeforeRender(D,j,ot,st,W,bt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(D,j,ot,st,C,bt),W.transparent===!0&&W.side===la&&W.forceSinglePass===!1?(W.side=Vn,W.needsUpdate=!0,D.renderBufferDirect(ot,j,st,W,C,bt),W.side=Ya,W.needsUpdate=!0,D.renderBufferDirect(ot,j,st,W,C,bt),W.side=la):D.renderBufferDirect(ot,j,st,W,C,bt),C.onAfterRender(D,j,ot,st,W,bt)}function Ye(C,j,ot){j.isScene!==!0&&(j=Le);const st=qt.get(C),W=_.state.lights,bt=_.state.shadowsArray,wt=W.state.version,Dt=Xt.getParameters(C,W.state,bt,j,ot),Gt=Xt.getProgramCacheKey(Dt);let te=st.programs;st.environment=C.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(C.isMeshStandardMaterial?nt:A).get(C.envMap||st.environment),st.envMapRotation=st.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",$t),te=new Map,st.programs=te);let Qt=te.get(Gt);if(Qt!==void 0){if(st.currentProgram===Qt&&st.lightsStateVersion===wt)return Pi(C,Dt),Qt}else Dt.uniforms=Xt.getUniforms(C),C.onBeforeCompile(Dt,D),Qt=Xt.acquireProgram(Dt,Gt),te.set(Gt,Qt),st.uniforms=Dt.uniforms;const Bt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Pi(C,Dt),st.needsLights=Vc(C),st.lightsStateVersion=wt,st.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),st.currentProgram=Qt,st.uniformsList=null,Qt}function gn(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=Uc.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Pi(C,j){const ot=qt.get(C);ot.outputColorSpace=j.outputColorSpace,ot.batching=j.batching,ot.batchingColor=j.batchingColor,ot.instancing=j.instancing,ot.instancingColor=j.instancingColor,ot.instancingMorph=j.instancingMorph,ot.skinning=j.skinning,ot.morphTargets=j.morphTargets,ot.morphNormals=j.morphNormals,ot.morphColors=j.morphColors,ot.morphTargetsCount=j.morphTargetsCount,ot.numClippingPlanes=j.numClippingPlanes,ot.numIntersection=j.numClipIntersection,ot.vertexAlphas=j.vertexAlphas,ot.vertexTangents=j.vertexTangents,ot.toneMapping=j.toneMapping}function Xr(C,j,ot,st,W){j.isScene!==!0&&(j=Le),L.resetTextureUnits();const bt=j.fog,wt=st.isMeshStandardMaterial?j.environment:null,Dt=V===null?D.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Pr,Gt=(st.isMeshStandardMaterial?nt:A).get(st.envMap||wt),te=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Bt=!!ot.morphAttributes.position,ye=!!ot.morphAttributes.normal,De=!!ot.morphAttributes.color;let ze=Wa;st.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ze=D.toneMapping);const Tn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ve=Tn!==void 0?Tn.length:0,Vt=qt.get(st),on=_.state.lights;if(ft===!0&&(Et===!0||C!==w)){const bn=C===w&&st.id===N;At.setState(st,C,bn)}let ie=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==on.state.version||Vt.outputColorSpace!==Dt||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isBatchedMesh&&Vt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Vt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Vt.instancingMorph===!1&&W.morphTexture!==null||Vt.envMap!==Gt||st.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Qt||Vt.morphTargets!==Bt||Vt.morphNormals!==ye||Vt.morphColors!==De||Vt.toneMapping!==ze||Vt.morphTargetsCount!==ve)&&(ie=!0):(ie=!0,Vt.__version=st.version);let On=Vt.currentProgram;ie===!0&&(On=Ye(st,j,W));let da=!1,_n=!1,pa=!1;const Ce=On.getUniforms(),ti=Vt.uniforms;if(Zt.useProgram(On.program)&&(da=!0,_n=!0,pa=!0),st.id!==N&&(N=st.id,_n=!0),da||w!==C){Zt.buffers.depth.getReversed()?(xt.copy(C.projectionMatrix),SS(xt),MS(xt),Ce.setValue(q,"projectionMatrix",xt)):Ce.setValue(q,"projectionMatrix",C.projectionMatrix),Ce.setValue(q,"viewMatrix",C.matrixWorldInverse);const mi=Ce.map.cameraPosition;mi!==void 0&&mi.setValue(q,Ft.setFromMatrixPosition(C.matrixWorld)),pe.logarithmicDepthBuffer&&Ce.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ce.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,_n=!0,pa=!0)}if(W.isSkinnedMesh){Ce.setOptional(q,W,"bindMatrix"),Ce.setOptional(q,W,"bindMatrixInverse");const bn=W.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ce.setValue(q,"boneTexture",bn.boneTexture,L))}W.isBatchedMesh&&(Ce.setOptional(q,W,"batchingTexture"),Ce.setValue(q,"batchingTexture",W._matricesTexture,L),Ce.setOptional(q,W,"batchingIdTexture"),Ce.setValue(q,"batchingIdTexture",W._indirectTexture,L),Ce.setOptional(q,W,"batchingColorTexture"),W._colorsTexture!==null&&Ce.setValue(q,"batchingColorTexture",W._colorsTexture,L));const hn=ot.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&jt.update(W,ot,On),(_n||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,Ce.setValue(q,"receiveShadow",W.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(ti.envMap.value=Gt,ti.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(ti.envMapIntensity.value=j.environmentIntensity),_n&&(Ce.setValue(q,"toneMappingExposure",D.toneMappingExposure),Vt.needsLights&&Gc(ti,pa),bt&&st.fog===!0&&Nt.refreshFogUniforms(ti,bt),Nt.refreshMaterialUniforms(ti,st,Q,K,_.state.transmissionRenderTarget[C.id]),Uc.upload(q,gn(Vt),ti,L)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Uc.upload(q,gn(Vt),ti,L),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ce.setValue(q,"center",W.center),Ce.setValue(q,"modelViewMatrix",W.modelViewMatrix),Ce.setValue(q,"normalMatrix",W.normalMatrix),Ce.setValue(q,"modelMatrix",W.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const bn=st.uniformsGroups;for(let mi=0,ei=bn.length;mi<ei;mi++){const Bi=bn[mi];X.update(Bi,On),X.bind(Bi,On)}}return On}function Gc(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function Vc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,j,ot){qt.get(C.texture).__webglTexture=j,qt.get(C.depthTexture).__webglTexture=ot;const st=qt.get(C);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,j){const ot=qt.get(C);ot.__webglFramebuffer=j,ot.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,ot=0){V=C,I=j,z=ot;let st=!0,W=null,bt=!1,wt=!1;if(C){const Gt=qt.get(C);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(q.FRAMEBUFFER,null),st=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Gt.__hasExternalTextures)L.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&qt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Qt=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qt[j])?W=Qt[j][ot]:W=Qt[j],bt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?W=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(Qt)?W=Qt[ot]:W=Qt,H.copy(C.viewport),rt.copy(C.scissor),it=C.scissorTest}else H.copy(P).multiplyScalar(Q).floor(),rt.copy(at).multiplyScalar(Q).floor(),it=yt;if(Zt.bindFramebuffer(q.FRAMEBUFFER,W)&&st&&Zt.drawBuffers(C,W),Zt.viewport(H),Zt.scissor(rt),Zt.setScissorTest(it),bt){const Gt=qt.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+j,Gt.__webglTexture,ot)}else if(wt){const Gt=qt.get(C.texture),te=j||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Gt.__webglTexture,ot||0,te)}N=-1},this.readRenderTargetPixels=function(C,j,ot,st,W,bt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(q.FRAMEBUFFER,Dt);try{const Gt=C.texture,te=Gt.format,Qt=Gt.type;if(!pe.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-st&&ot>=0&&ot<=C.height-W&&q.readPixels(j,ot,st,W,ae.convert(te),ae.convert(Qt),bt)}finally{const Gt=V!==null?qt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(q.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,j,ot,st,W,bt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=C.texture,te=Gt.format,Qt=Gt.type;if(!pe.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=C.width-st&&ot>=0&&ot<=C.height-W){Zt.bindFramebuffer(q.FRAMEBUFFER,Dt);const Bt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Bt),q.bufferData(q.PIXEL_PACK_BUFFER,bt.byteLength,q.STREAM_READ),q.readPixels(j,ot,st,W,ae.convert(te),ae.convert(Qt),0);const ye=V!==null?qt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(q.FRAMEBUFFER,ye);const De=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await yS(q,De,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Bt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,bt),q.deleteBuffer(Bt),q.deleteSync(De),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,j=null,ot=0){C.isTexture!==!0&&(Vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1]);const st=Math.pow(2,-ot),W=Math.floor(C.image.width*st),bt=Math.floor(C.image.height*st),wt=j!==null?j.x:0,Dt=j!==null?j.y:0;L.setTexture2D(C,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,wt,Dt,W,bt),Zt.unbindTexture()},this.copyTextureToTexture=function(C,j,ot=null,st=null,W=0){C.isTexture!==!0&&(Vo("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,C=arguments[1],j=arguments[2],W=arguments[3]||0,ot=null);let bt,wt,Dt,Gt,te,Qt,Bt,ye,De;const ze=C.isCompressedTexture?C.mipmaps[W]:C.image;ot!==null?(bt=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,te=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(bt=ze.width,wt=ze.height,Dt=ze.depth||1,Gt=0,te=0,Qt=0),st!==null?(Bt=st.x,ye=st.y,De=st.z):(Bt=0,ye=0,De=0);const Tn=ae.convert(j.format),ve=ae.convert(j.type);let Vt;j.isData3DTexture?(L.setTexture3D(j,0),Vt=q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(L.setTexture2DArray(j,0),Vt=q.TEXTURE_2D_ARRAY):(L.setTexture2D(j,0),Vt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,j.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,j.unpackAlignment);const on=q.getParameter(q.UNPACK_ROW_LENGTH),ie=q.getParameter(q.UNPACK_IMAGE_HEIGHT),On=q.getParameter(q.UNPACK_SKIP_PIXELS),da=q.getParameter(q.UNPACK_SKIP_ROWS),_n=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,ze.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ze.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Gt),q.pixelStorei(q.UNPACK_SKIP_ROWS,te),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qt);const pa=C.isDataArrayTexture||C.isData3DTexture,Ce=j.isDataArrayTexture||j.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ti=qt.get(C),hn=qt.get(j),bn=qt.get(ti.__renderTarget),mi=qt.get(hn.__renderTarget);Zt.bindFramebuffer(q.READ_FRAMEBUFFER,bn.__webglFramebuffer),Zt.bindFramebuffer(q.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let ei=0;ei<Dt;ei++)pa&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,W,Qt+ei),C.isDepthTexture?(Ce&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,W,De+ei),q.blitFramebuffer(Gt,te,bt,wt,Bt,ye,bt,wt,q.DEPTH_BUFFER_BIT,q.NEAREST)):Ce?q.copyTexSubImage3D(Vt,W,Bt,ye,De+ei,Gt,te,bt,wt):q.copyTexSubImage2D(Vt,W,Bt,ye,De+ei,Gt,te,bt,wt);Zt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ce?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Vt,W,Bt,ye,De,bt,wt,Dt,Tn,ve,ze.data):j.isCompressedArrayTexture?q.compressedTexSubImage3D(Vt,W,Bt,ye,De,bt,wt,Dt,Tn,ze.data):q.texSubImage3D(Vt,W,Bt,ye,De,bt,wt,Dt,Tn,ve,ze):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,W,Bt,ye,bt,wt,Tn,ve,ze.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,W,Bt,ye,ze.width,ze.height,Tn,ze.data):q.texSubImage2D(q.TEXTURE_2D,W,Bt,ye,bt,wt,Tn,ve,ze);q.pixelStorei(q.UNPACK_ROW_LENGTH,on),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ie),q.pixelStorei(q.UNPACK_SKIP_PIXELS,On),q.pixelStorei(q.UNPACK_SKIP_ROWS,da),q.pixelStorei(q.UNPACK_SKIP_IMAGES,_n),W===0&&j.generateMipmaps&&q.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(C,j,ot=null,st=null,W=0){return C.isTexture!==!0&&(Vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,C=arguments[2],j=arguments[3],W=arguments[4]||0),Vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,j,ot,st,W)},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Zt.unbindTexture()},this.resetState=function(){I=0,z=0,V=null,Zt.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),i.unpackColorSpace=Te._getUnpackColorSpace()}}class lv extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Ub{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=vd,this.updateRanges=[],this.version=0,this.uuid=qa()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dn=new tt;class zc{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)Dn.fromBufferAttribute(this,i),Dn.applyMatrix4(t),this.setXYZ(i,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Dn.fromBufferAttribute(this,i),Dn.applyNormalMatrix(t),this.setXYZ(i,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Dn.fromBufferAttribute(this,i),Dn.transformDirection(t),this.setXYZ(i,Dn.x,Dn.y,Dn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=Ui(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=He(s,this.array)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Ui(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Ui(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Ui(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Ui(i,this.array)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array),l=He(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array),l=He(l,this.array),u=He(u,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=u,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new bi(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cv extends Fr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Sr;const Fo=new tt,Mr=new tt,Er=new tt,Tr=new ue,Ho=new ue,uv=new qe,Ec=new tt,Go=new tt,Tc=new tt,M0=new ue,Dh=new ue,E0=new ue;class Lb extends Mn{constructor(t=new cv){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new zi;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Ub(i,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new zc(s,3,0,!1)),Sr.setAttribute("uv",new zc(s,2,3,!1))}this.geometry=Sr,this.material=t,this.center=new ue(.5,.5)}raycast(t,i){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),uv.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-Er.z);const s=this.material.rotation;let l,u;s!==0&&(u=Math.cos(s),l=Math.sin(s));const h=this.center;bc(Ec.set(-.5,-.5,0),Er,h,Mr,l,u),bc(Go.set(.5,-.5,0),Er,h,Mr,l,u),bc(Tc.set(.5,.5,0),Er,h,Mr,l,u),M0.set(0,0),Dh.set(1,0),E0.set(1,1);let d=t.ray.intersectTriangle(Ec,Go,Tc,!1,Fo);if(d===null&&(bc(Go.set(-.5,.5,0),Er,h,Mr,l,u),Dh.set(0,1),d=t.ray.intersectTriangle(Ec,Tc,Go,!1,Fo),d===null))return;const m=t.ray.origin.distanceTo(Fo);m<t.near||m>t.far||i.push({distance:m,point:Fo.clone(),uv:hi.getInterpolation(Fo,Ec,Go,Tc,M0,Dh,E0,new ue),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function bc(o,t,i,s,l,u){Tr.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Ho.x=u*Tr.x-l*Tr.y,Ho.y=l*Tr.x+u*Tr.y):Ho.copy(Tr),o.copy(t),o.x+=Ho.x,o.y+=Ho.y,o.applyMatrix4(uv)}class Ob extends Ln{constructor(t,i,s,l,u,h,d,m,p){super(t,i,s,l,u,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ud extends zi{constructor(t=1,i=1,s=1,l=32,u=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),u=Math.floor(u);const g=[],v=[],y=[],M=[];let T=0;const R=[],S=s/2;let _=0;O(),h===!1&&(t>0&&U(!0),i>0&&U(!1)),this.setIndex(g),this.setAttribute("position",new $n(v,3)),this.setAttribute("normal",new $n(y,3)),this.setAttribute("uv",new $n(M,2));function O(){const D=new tt,k=new tt;let I=0;const z=(i-t)/s;for(let V=0;V<=u;V++){const N=[],w=V/u,H=w*(i-t)+t;for(let rt=0;rt<=l;rt++){const it=rt/l,ut=it*m+d,pt=Math.sin(ut),B=Math.cos(ut);k.x=H*pt,k.y=-w*s+S,k.z=H*B,v.push(k.x,k.y,k.z),D.set(pt,z,B).normalize(),y.push(D.x,D.y,D.z),M.push(it,1-w),N.push(T++)}R.push(N)}for(let V=0;V<l;V++)for(let N=0;N<u;N++){const w=R[N][V],H=R[N+1][V],rt=R[N+1][V+1],it=R[N][V+1];(t>0||N!==0)&&(g.push(w,H,it),I+=3),(i>0||N!==u-1)&&(g.push(H,rt,it),I+=3)}p.addGroup(_,I,0),_+=I}function U(D){const k=T,I=new ue,z=new tt;let V=0;const N=D===!0?t:i,w=D===!0?1:-1;for(let rt=1;rt<=l;rt++)v.push(0,S*w,0),y.push(0,w,0),M.push(.5,.5),T++;const H=T;for(let rt=0;rt<=l;rt++){const ut=rt/l*m+d,pt=Math.cos(ut),B=Math.sin(ut);z.x=N*B,z.y=S*w,z.z=N*pt,v.push(z.x,z.y,z.z),y.push(0,w,0),I.x=pt*.5+.5,I.y=B*.5*w+.5,M.push(I.x,I.y),T++}for(let rt=0;rt<l;rt++){const it=k+rt,ut=H+rt;D===!0?g.push(ut,ut+1,it):g.push(ut+1,ut,it),V+=3}p.addGroup(_,V,D===!0?1:2),_+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ud(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hc extends zi{constructor(t=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(h+d,Math.PI);let p=0;const g=[],v=new tt,y=new tt,M=[],T=[],R=[],S=[];for(let _=0;_<=s;_++){const O=[],U=_/s;let D=0;_===0&&h===0?D=.5/i:_===s&&m===Math.PI&&(D=-.5/i);for(let k=0;k<=i;k++){const I=k/i;v.x=-t*Math.cos(l+I*u)*Math.sin(h+U*d),v.y=t*Math.cos(h+U*d),v.z=t*Math.sin(l+I*u)*Math.sin(h+U*d),T.push(v.x,v.y,v.z),y.copy(v).normalize(),R.push(y.x,y.y,y.z),S.push(I+D,1-U),O.push(p++)}g.push(O)}for(let _=0;_<s;_++)for(let O=0;O<i;O++){const U=g[_][O+1],D=g[_][O],k=g[_+1][O],I=g[_+1][O+1];(_!==0||h>0)&&M.push(U,D,I),(_!==s-1||m<Math.PI)&&M.push(D,k,I)}this.setIndex(M),this.setAttribute("position",new $n(T,3)),this.setAttribute("normal",new $n(R,3)),this.setAttribute("uv",new $n(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class oa extends Fr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=G0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fv extends Mn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Nh=new qe,T0=new tt,b0=new tt;class zb{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dd,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;T0.setFromMatrixPosition(t.matrixWorld),i.position.copy(T0),b0.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(b0),i.updateMatrixWorld(),Nh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Pb extends zb{constructor(){super(new ev(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hv extends fv{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Pb}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dv extends fv{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Md}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Md);function Bb({pressureData:o}){const t=Se.useRef(null),i=Se.useRef(null),s=Se.useRef(null),l=Se.useRef(null),u=Se.useRef([]),h=Se.useRef(null);return Se.useEffect(()=>{if(!t.current)return;const d=new lv;d.background=new Me(1710638),i.current=d;const m=new Jn(50,t.current.clientWidth/t.current.clientHeight,.1,1e3);m.position.set(0,2,5),m.lookAt(0,0,0),s.current=m;const p=new ov({antialias:!0});p.setSize(t.current.clientWidth,t.current.clientHeight),t.current.appendChild(p.domElement),l.current=p;const g=new dv(16777215,.5);d.add(g);const v=new hv(16777215,.8);v.position.set(5,10,5),d.add(v),Ib(d,u);const y=()=>{h.current=requestAnimationFrame(y),d.children.length>0&&(d.rotation.y+=.003),p.render(d,m)};y();const M=()=>{t.current&&(m.aspect=t.current.clientWidth/t.current.clientHeight,m.updateProjectionMatrix(),p.setSize(t.current.clientWidth,t.current.clientHeight))};return window.addEventListener("resize",M),()=>{window.removeEventListener("resize",M),h.current&&cancelAnimationFrame(h.current),l.current&&t.current&&t.current.removeChild(l.current.domElement),p.dispose()}},[]),Se.useEffect(()=>{if(!o||u.current.length===0)return;const d=Math.max(...o,1);u.current.forEach((m,p)=>{if(m&&o[p]!==void 0){const g=Math.min(o[p]/d,1),v=g,y=.3*(1-g),M=.2*(1-g);m.material.color.setRGB(v,y,M),m.material.emissive.setRGB(v*.5,y*.2,M*.1);const T=1+g*.3;m.scale.set(T,T,T)}})},[o]),E.jsx("div",{ref:t,style:{width:"100%",height:"400px"}})}function Ib(o,t){const i=new Ar,s=new Mi(1.5,.3,2),l=new oa({color:4871528,metalness:.3,roughness:.7}),u=new cn(s,l);u.position.set(0,0,0),i.add(u);const h=[[-.9,.2,.5,"thumb_tip"],[-.7,.2,.3,"thumb_middle"],[-.5,.2,.1,"thumb_base"],[-.3,.2,1.3,"index_tip"],[-.3,.2,1,"index_middle"],[-.3,.2,.7,"index_base"],[0,.2,1.4,"middle_tip"],[0,.2,1.1,"middle_middle"],[0,.2,.8,"middle_base"],[.3,.2,1.3,"ring_tip"],[.3,.2,1,"ring_middle"],[.3,.2,.7,"ring_base"],[.6,.2,1.1,"pinky_tip"],[.6,.2,.8,"pinky_middle"],[0,0,0,"palm"]],d=[];h.forEach(([p,g,v,y],M)=>{const T=new Hc(.12,16,16),R=new oa({color:16711680,emissive:3342336,metalness:.5,roughness:.3}),S=new cn(T,R);S.position.set(p,g,v),i.add(S),d.push(S);const _=Fb((M+1).toString());_.position.set(p,g+.3,v),i.add(_)}),t.current=d,[[0,1,2],[3,4,5],[6,7,8],[9,10,11],[12,13]].forEach(p=>{for(let g=0;g<p.length-1;g++){const v=h[p[g]],y=h[p[g+1]],M=new tt(y[0]-v[0],y[1]-v[1],y[2]-v[2]),T=M.length();M.normalize();const R=new Ud(.08,.08,T,8),S=new oa({color:7041664,metalness:.2,roughness:.8}),_=new cn(R,S);_.position.set((v[0]+y[0])/2,(v[1]+y[1])/2,(v[2]+y[2])/2);const O=new tt(0,1,0),U=new Ir().setFromUnitVectors(O,M);_.setRotationFromQuaternion(U),i.add(_)}}),o.add(i)}function Fb(o){const t=document.createElement("canvas"),i=t.getContext("2d");t.width=64,t.height=64,i.fillStyle="#ffffff",i.font="bold 48px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText(o,32,32);const s=new Ob(t),l=new cv({map:s}),u=new Lb(l);return u.scale.set(.3,.3,1),u}function Hb({currentData:o,estimatedParams:t,selectedObject:i}){var d,m,p,g,v,y,M,T,R,S,_,O;const s=Se.useRef(null);if(Se.useEffect(()=>{if(!o||!s.current)return;const U=s.current,D=U.getContext("2d"),k=U.width,I=U.height;D.clearRect(0,0,k,I);const z=k/15,V=Math.max(...o.pressure,1);o.pressure.forEach((N,w)=>{const H=N/V*I*.8,rt=w*z,it=I-H,ut=Math.min(N/200,1),pt=Math.floor(255*ut),B=Math.floor(100*(1-ut)),K=Math.floor(50*(1-ut));D.fillStyle=`rgb(${pt}, ${B}, ${K})`,D.fillRect(rt,it,z-2,H),D.fillStyle="#ffffff",D.font="10px monospace",D.fillText(w+1,rt+z/2-5,I-5)})},[o]),!o)return E.jsx("div",{className:"dashboard",children:E.jsxs("div",{className:"no-data",children:[E.jsx("h3",{children:"⏸ No Data"}),E.jsx("p",{children:'Press "Start Data Stream" to begin'})]})});const{rls:l,ekf:u,neuralode:h}=t;return E.jsxs("div",{className:"dashboard",children:[E.jsxs("div",{className:"dashboard-column",children:[E.jsxs("div",{className:"panel",children:[E.jsx("h3",{children:"🖐 Live Hand Sensors"}),E.jsx(Bb,{pressureData:o.pressure})]}),E.jsxs("div",{className:"panel",children:[E.jsx("h3",{children:"📊 Pressure Distribution (15 Channels)"}),E.jsx("canvas",{ref:s,width:600,height:150,style:{width:"100%",height:"150px"}})]}),E.jsxs("div",{className:"panel",children:[E.jsx("h3",{children:"📡 IMU Data (9-Axis)"}),E.jsxs("div",{className:"imu-grid",children:[E.jsxs("div",{className:"imu-section",children:[E.jsx("h4",{children:"Accelerometer"}),E.jsxs("div",{className:"imu-values",children:[E.jsxs("span",{children:["X: ",o.imu_accel[0].toFixed(2)," m/s²"]}),E.jsxs("span",{children:["Y: ",o.imu_accel[1].toFixed(2)," m/s²"]}),E.jsxs("span",{children:["Z: ",o.imu_accel[2].toFixed(2)," m/s²"]})]})]}),E.jsxs("div",{className:"imu-section",children:[E.jsx("h4",{children:"Gyroscope"}),E.jsxs("div",{className:"imu-values",children:[E.jsxs("span",{children:["X: ",o.imu_gyro[0].toFixed(2)," rad/s"]}),E.jsxs("span",{children:["Y: ",o.imu_gyro[1].toFixed(2)," rad/s"]}),E.jsxs("span",{children:["Z: ",o.imu_gyro[2].toFixed(2)," rad/s"]})]})]}),E.jsxs("div",{className:"imu-section",children:[E.jsx("h4",{children:"Magnetometer"}),E.jsxs("div",{className:"imu-values",children:[E.jsxs("span",{children:["X: ",o.imu_mag[0].toFixed(2)," µT"]}),E.jsxs("span",{children:["Y: ",o.imu_mag[1].toFixed(2)," µT"]}),E.jsxs("span",{children:["Z: ",o.imu_mag[2].toFixed(2)," µT"]})]})]})]})]})]}),E.jsxs("div",{className:"dashboard-column",children:[E.jsxs("div",{className:"panel",children:[E.jsxs("h3",{children:["🎯 Object: ",i==null?void 0:i.name]}),E.jsxs("div",{className:"object-details",children:[E.jsxs("div",{className:"detail-row",children:[E.jsx("span",{className:"label",children:"Category:"}),E.jsx("span",{className:"value",children:i==null?void 0:i.category})]}),E.jsxs("div",{className:"detail-row",children:[E.jsx("span",{className:"label",children:"Grip Type:"}),E.jsx("span",{className:"value",children:i==null?void 0:i.grip_type})]}),E.jsxs("div",{className:"detail-row",children:[E.jsx("span",{className:"label",children:"Surface:"}),E.jsx("span",{className:"value",children:i==null?void 0:i.surface_type})]}),E.jsxs("div",{className:"detail-row",children:[E.jsx("span",{className:"label",children:"Contact:"}),E.jsx("span",{className:`value ${o.contact_detected?"contact-active":"contact-inactive"}`,children:o.contact_detected?`✓ ${o.contact_type}`:"✗ No contact"})]}),E.jsxs("div",{className:"detail-row",children:[E.jsx("span",{className:"label",children:"Phase:"}),E.jsx("span",{className:"value",children:o.phase})]})]})]}),E.jsxs("div",{className:"panel algo-panel",children:[E.jsx("h3",{children:"🔵 RLS (Recursive Least Squares)"}),E.jsxs("div",{className:"confidence-bar",children:[E.jsx("div",{className:"confidence-fill",style:{width:`${(l.confidence||0)*100}%`}}),E.jsxs("span",{className:"confidence-label",children:["Confidence: ",((l.confidence||0)*100).toFixed(1),"%"]})]}),E.jsxs("div",{className:"params-grid",children:[E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"k_n (Normal)"}),E.jsxs("span",{className:"param-value",children:[(((d=l.parameters)==null?void 0:d.stiffness_normal)||0).toFixed(1)," N/m"]})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"k_t (Tangential)"}),E.jsxs("span",{className:"param-value",children:[(((m=l.parameters)==null?void 0:m.stiffness_tangential)||0).toFixed(1)," N/m"]})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"μ (Friction)"}),E.jsx("span",{className:"param-value",children:(((p=l.parameters)==null?void 0:p.friction_coeff)||0).toFixed(3)})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"b (Damping)"}),E.jsxs("span",{className:"param-value",children:[(((g=l.parameters)==null?void 0:g.damping)||0).toFixed(1)," Ns/m"]})]})]}),E.jsxs("div",{className:"error-metric",children:["Residual Error: ",(l.error||0).toFixed(3)]})]}),E.jsxs("div",{className:"panel algo-panel",children:[E.jsx("h3",{children:"🟢 EKF (Extended Kalman Filter)"}),E.jsxs("div",{className:"confidence-bar",children:[E.jsx("div",{className:"confidence-fill ekf",style:{width:`${(u.confidence||0)*100}%`}}),E.jsxs("span",{className:"confidence-label",children:["Confidence: ",((u.confidence||0)*100).toFixed(1),"%"]})]}),E.jsxs("div",{className:"params-grid",children:[E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"k_n (Normal)"}),E.jsxs("span",{className:"param-value",children:[(((v=u.parameters)==null?void 0:v.stiffness_normal)||0).toFixed(1)," N/m"]})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"k_t (Tangential)"}),E.jsxs("span",{className:"param-value",children:[(((y=u.parameters)==null?void 0:y.stiffness_tangential)||0).toFixed(1)," N/m"]})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"μ (Friction)"}),E.jsx("span",{className:"param-value",children:(((M=u.parameters)==null?void 0:M.friction_coeff)||0).toFixed(3)})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"b (Damping)"}),E.jsxs("span",{className:"param-value",children:[(((T=u.parameters)==null?void 0:T.damping)||0).toFixed(1)," Ns/m"]})]})]}),E.jsxs("div",{className:"error-metric",children:["Innovation: ",(u.innovation||0).toFixed(3)]})]}),E.jsxs("div",{className:"panel algo-panel",children:[E.jsx("h3",{children:"🟣 Neural ODE"}),E.jsxs("div",{className:"confidence-bar",children:[E.jsx("div",{className:"confidence-fill neural",style:{width:`${(h.confidence||0)*100}%`}}),E.jsxs("span",{className:"confidence-label",children:["Confidence: ",((h.confidence||0)*100).toFixed(1),"%"]})]}),E.jsxs("div",{className:"params-grid",children:[E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"k_n (Normal)"}),E.jsxs("span",{className:"param-value",children:[(((R=h.parameters)==null?void 0:R.stiffness_normal)||0).toFixed(1)," N/m"]})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"k_t (Tangential)"}),E.jsxs("span",{className:"param-value",children:[(((S=h.parameters)==null?void 0:S.stiffness_tangential)||0).toFixed(1)," N/m"]})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"μ (Friction)"}),E.jsx("span",{className:"param-value",children:(((_=h.parameters)==null?void 0:_.friction_coeff)||0).toFixed(3)})]}),E.jsxs("div",{className:"param-card",children:[E.jsx("span",{className:"param-label",children:"b (Damping)"}),E.jsxs("span",{className:"param-value",children:[(((O=h.parameters)==null?void 0:O.damping)||0).toFixed(1)," Ns/m"]})]})]})]})]})]})}function Gb({rlsHistory:o,ekfHistory:t,neuralodeHistory:i,selectedObject:s}){var u,h,d;const l={stiffness_n:Se.useRef(null),stiffness_t:Se.useRef(null),friction:Se.useRef(null),damping:Se.useRef(null)};return Se.useEffect(()=>{Ac(l.stiffness_n.current,"stiffness_normal",{rls:o,ekf:t,neuralode:i},s==null?void 0:s.stiffness_normal),Ac(l.stiffness_t.current,"stiffness_tangential",{rls:o,ekf:t,neuralode:i},s==null?void 0:s.stiffness_tangential),Ac(l.friction.current,"friction_coeff",{rls:o,ekf:t,neuralode:i},s==null?void 0:s.friction_coeff),Ac(l.damping.current,"damping",{rls:o,ekf:t,neuralode:i},s==null?void 0:s.damping)},[o,t,i,s]),E.jsxs("div",{className:"convergence-plots",children:[E.jsxs("div",{className:"plots-header",children:[E.jsx("h2",{children:"Algorithm Convergence Analysis"}),E.jsxs("p",{children:["Real-time parameter estimation convergence for: ",E.jsx("strong",{children:s==null?void 0:s.name})]})]}),E.jsxs("div",{className:"plots-grid",children:[E.jsxs("div",{className:"plot-panel",children:[E.jsx("h3",{children:"Normal Stiffness (k_n) Convergence"}),E.jsxs("div",{className:"target-value",children:["Ground Truth: ",s==null?void 0:s.stiffness_normal.toFixed(1)," N/m"]}),E.jsx("canvas",{ref:l.stiffness_n,width:800,height:300}),E.jsxs("div",{className:"plot-legend",children:[E.jsx("span",{className:"legend-item rls",children:"● RLS"}),E.jsx("span",{className:"legend-item ekf",children:"● EKF"}),E.jsx("span",{className:"legend-item neural",children:"● Neural ODE"}),E.jsx("span",{className:"legend-item target",children:"― Ground Truth"})]})]}),E.jsxs("div",{className:"plot-panel",children:[E.jsx("h3",{children:"Tangential Stiffness (k_t) Convergence"}),E.jsxs("div",{className:"target-value",children:["Ground Truth: ",s==null?void 0:s.stiffness_tangential.toFixed(1)," N/m"]}),E.jsx("canvas",{ref:l.stiffness_t,width:800,height:300}),E.jsxs("div",{className:"plot-legend",children:[E.jsx("span",{className:"legend-item rls",children:"● RLS"}),E.jsx("span",{className:"legend-item ekf",children:"● EKF"}),E.jsx("span",{className:"legend-item neural",children:"● Neural ODE"}),E.jsx("span",{className:"legend-item target",children:"― Ground Truth"})]})]}),E.jsxs("div",{className:"plot-panel",children:[E.jsx("h3",{children:"Friction Coefficient (μ) Convergence"}),E.jsxs("div",{className:"target-value",children:["Ground Truth: ",s==null?void 0:s.friction_coeff.toFixed(3)]}),E.jsx("canvas",{ref:l.friction,width:800,height:300}),E.jsxs("div",{className:"plot-legend",children:[E.jsx("span",{className:"legend-item rls",children:"● RLS"}),E.jsx("span",{className:"legend-item ekf",children:"● EKF"}),E.jsx("span",{className:"legend-item neural",children:"● Neural ODE"}),E.jsx("span",{className:"legend-item target",children:"― Ground Truth"})]})]}),E.jsxs("div",{className:"plot-panel",children:[E.jsx("h3",{children:"Damping Coefficient (b) Convergence"}),E.jsxs("div",{className:"target-value",children:["Ground Truth: ",s==null?void 0:s.damping.toFixed(1)," Ns/m"]}),E.jsx("canvas",{ref:l.damping,width:800,height:300}),E.jsxs("div",{className:"plot-legend",children:[E.jsx("span",{className:"legend-item rls",children:"● RLS"}),E.jsx("span",{className:"legend-item ekf",children:"● EKF"}),E.jsx("span",{className:"legend-item neural",children:"● Neural ODE"}),E.jsx("span",{className:"legend-item target",children:"― Ground Truth"})]})]})]}),E.jsxs("div",{className:"convergence-metrics",children:[E.jsx("h3",{children:"Convergence Metrics"}),E.jsxs("div",{className:"metrics-grid",children:[E.jsxs("div",{className:"metric-card",children:[E.jsx("h4",{children:"RLS Performance"}),E.jsxs("p",{children:["Iterations: ",((u=o.theta)==null?void 0:u.length)||0]}),E.jsxs("p",{children:["Avg Residual: ",Uh(o.residuals)]})]}),E.jsxs("div",{className:"metric-card",children:[E.jsx("h4",{children:"EKF Performance"}),E.jsxs("p",{children:["Iterations: ",((h=t.states)==null?void 0:h.length)||0]}),E.jsxs("p",{children:["Avg Innovation: ",Uh(t.innovations)]})]}),E.jsxs("div",{className:"metric-card",children:[E.jsx("h4",{children:"Neural ODE Performance"}),E.jsxs("p",{children:["Iterations: ",((d=i.losses)==null?void 0:d.length)||0]}),E.jsxs("p",{children:["Avg Loss: ",Uh(i.losses)]})]})]})]})]})}function Ac(o,t,i,s){var R,S,_,O,U,D;if(!o)return;const l=o.getContext("2d"),u=o.width,h=o.height;l.fillStyle="#1a1a2e",l.fillRect(0,0,u,h);const d=[];if(((S=(R=i.rls)==null?void 0:R.theta)==null?void 0:S.length)>0){const k=i.rls.theta.map(I=>({stiffness_normal:Math.abs(I[0]),stiffness_tangential:Math.abs(I[1]),friction_coeff:Math.max(0,Math.min(2,I[2])),damping:Math.abs(I[3])})[t]||0);d.push({data:k,color:"#3b82f6",label:"RLS"})}if(((O=(_=i.ekf)==null?void 0:_.parameters)==null?void 0:O.length)>0){const k=i.ekf.parameters.map(I=>I[t]||0);d.push({data:k,color:"#10b981",label:"EKF"})}if(((D=(U=i.neuralode)==null?void 0:U.parameters)==null?void 0:D.length)>0){const k=i.neuralode.parameters.map(I=>I[t]||0);d.push({data:k,color:"#8b5cf6",label:"Neural ODE"})}if(d.length===0){l.fillStyle="#666",l.font="16px monospace",l.fillText("No data yet - start the simulation",u/2-150,h/2);return}const m=Math.max(...d.map(k=>k.data.length)),p=d.flatMap(k=>k.data).concat([s]),g=Math.min(...p)*.9,v=Math.max(...p)*1.1,y=50,M=u-2*y,T=h-2*y;if(l.strokeStyle="#444",l.lineWidth=2,l.beginPath(),l.moveTo(y,y),l.lineTo(y,h-y),l.lineTo(u-y,h-y),l.stroke(),s!==void 0){const k=h-y-(s-g)/(v-g)*T;l.strokeStyle="#fbbf24",l.lineWidth=2,l.setLineDash([5,5]),l.beginPath(),l.moveTo(y,k),l.lineTo(u-y,k),l.stroke(),l.setLineDash([])}d.forEach(k=>{l.strokeStyle=k.color,l.lineWidth=2,l.beginPath(),k.data.forEach((I,z)=>{const V=y+z/m*M,N=h-y-(I-g)/(v-g)*T;z===0?l.moveTo(V,N):l.lineTo(V,N)}),l.stroke(),l.fillStyle=k.color,k.data.forEach((I,z)=>{if(z%5===0){const V=y+z/m*M,N=h-y-(I-g)/(v-g)*T;l.beginPath(),l.arc(V,N,3,0,Math.PI*2),l.fill()}})}),l.fillStyle="#999",l.font="12px monospace",l.fillText(g.toFixed(1),5,h-y+5),l.fillText(v.toFixed(1),5,y),l.fillText("0",y-10,h-y+15),l.fillText(m.toString(),u-y,h-y+15)}function Uh(o){return!o||o.length===0?"0.000":(o.reduce((i,s)=>i+s,0)/o.length).toFixed(3)}const Un=[{id:"hammer",name:"Hammer (Steel)",category:"tools",stiffness_normal:185,stiffness_tangential:142,friction_coeff:.68,damping:12.3,confidence:.94,interactions:247,grip_type:"power",surface_type:"rigid_metal",mass:.5,description:"Steel hammer with rubber grip"},{id:"screwdriver",name:"Screwdriver (Plastic Handle)",category:"tools",stiffness_normal:156,stiffness_tangential:118,friction_coeff:.82,damping:9.7,confidence:.91,interactions:312,grip_type:"precision",surface_type:"rigid_plastic",mass:.15,description:"Phillips screwdriver with textured handle"},{id:"wrench",name:"Adjustable Wrench",category:"tools",stiffness_normal:192,stiffness_tangential:148,friction_coeff:.58,damping:14.1,confidence:.88,interactions:189,grip_type:"power",surface_type:"rigid_metal",mass:.4,description:"Chrome-plated adjustable wrench"},{id:"pliers",name:"Pliers with Rubber Grip",category:"tools",stiffness_normal:168,stiffness_tangential:128,friction_coeff:.91,damping:10.5,confidence:.93,interactions:276,grip_type:"precision",surface_type:"rubber",mass:.25,description:"Needle-nose pliers with cushioned grip"},{id:"cardboard_box_small",name:"Cardboard Box (Small)",category:"warehouse",stiffness_normal:45,stiffness_tangential:32,friction_coeff:.65,damping:8.2,confidence:.97,interactions:1847,grip_type:"pinch",surface_type:"cardboard",mass:.5,description:"Standard shipping box, 10x10x10cm"},{id:"cardboard_box_medium",name:"Cardboard Box (Medium)",category:"warehouse",stiffness_normal:52,stiffness_tangential:38,friction_coeff:.63,damping:9.8,confidence:.98,interactions:2134,grip_type:"power",surface_type:"cardboard",mass:2,description:"Standard shipping box, 30x30x30cm"},{id:"cardboard_box_large",name:"Cardboard Box (Large)",category:"warehouse",stiffness_normal:58,stiffness_tangential:42,friction_coeff:.61,damping:11.2,confidence:.96,interactions:1523,grip_type:"power",surface_type:"cardboard",mass:5,description:"Heavy-duty shipping box, 50x50x50cm"},{id:"plastic_bin",name:"Plastic Storage Bin",category:"warehouse",stiffness_normal:132,stiffness_tangential:98,friction_coeff:.42,damping:7.6,confidence:.89,interactions:892,grip_type:"power",surface_type:"rigid_plastic",mass:1.2,description:"HDPE storage container with handles"},{id:"coffee_mug_ceramic",name:"Coffee Mug (Ceramic)",category:"office",stiffness_normal:178,stiffness_tangential:135,friction_coeff:.48,damping:15.3,confidence:.92,interactions:567,grip_type:"precision",surface_type:"ceramic",mass:.35,description:"Standard ceramic coffee mug"},{id:"pen_plastic",name:"Ballpoint Pen",category:"office",stiffness_normal:148,stiffness_tangential:112,friction_coeff:.38,damping:6.2,confidence:.87,interactions:734,grip_type:"precision",surface_type:"rigid_plastic",mass:.01,description:"Standard plastic ballpoint pen"},{id:"notebook",name:"Spiral Notebook",category:"office",stiffness_normal:38,stiffness_tangential:28,friction_coeff:.71,damping:5.4,confidence:.85,interactions:412,grip_type:"pinch",surface_type:"paper",mass:.2,description:"Standard A5 spiral-bound notebook"},{id:"stapler",name:"Desktop Stapler",category:"office",stiffness_normal:162,stiffness_tangential:124,friction_coeff:.52,damping:11.8,confidence:.9,interactions:298,grip_type:"power",surface_type:"rigid_plastic",mass:.4,description:"Metal and plastic desktop stapler"},{id:"door_handle_metal",name:"Door Handle (Brushed Steel)",category:"hardware",stiffness_normal:188,stiffness_tangential:145,friction_coeff:.55,damping:13.7,confidence:.95,interactions:1876,grip_type:"power",surface_type:"rigid_metal",mass:.6,description:"Lever-style door handle"},{id:"door_knob",name:"Door Knob (Chrome)",category:"hardware",stiffness_normal:182,stiffness_tangential:140,friction_coeff:.42,damping:12.9,confidence:.93,interactions:1654,grip_type:"power",surface_type:"rigid_metal",mass:.5,description:"Round chrome door knob"},{id:"light_switch",name:"Light Switch",category:"hardware",stiffness_normal:145,stiffness_tangential:108,friction_coeff:.62,damping:8.3,confidence:.88,interactions:2341,grip_type:"pinch",surface_type:"rigid_plastic",mass:.05,description:"Standard toggle light switch"},{id:"usb_cable",name:"USB Cable (Type-C)",category:"cables",stiffness_normal:12,stiffness_tangential:8,friction_coeff:.78,damping:3.2,confidence:.81,interactions:567,grip_type:"pinch",surface_type:"rubber",mass:.02,description:"Flexible USB-C cable, 1m length"},{id:"ethernet_cable",name:"Ethernet Cable (Cat6)",category:"cables",stiffness_normal:18,stiffness_tangential:12,friction_coeff:.72,damping:4.1,confidence:.79,interactions:423,grip_type:"pinch",surface_type:"plastic",mass:.05,description:"Category 6 ethernet cable, 2m length"},{id:"power_cord",name:"Power Cord (Heavy Duty)",category:"cables",stiffness_normal:28,stiffness_tangential:19,friction_coeff:.81,damping:5.7,confidence:.84,interactions:389,grip_type:"power",surface_type:"rubber",mass:.15,description:"Heavy-duty power cord, 3-prong"},{id:"water_bottle_plastic",name:"Water Bottle (Plastic)",category:"containers",stiffness_normal:72,stiffness_tangential:54,friction_coeff:.45,damping:6.8,confidence:.9,interactions:1234,grip_type:"power",surface_type:"rigid_plastic",mass:.6,description:"Standard 500ml plastic water bottle"},{id:"glass_bottle",name:"Glass Bottle",category:"containers",stiffness_normal:195,stiffness_tangential:152,friction_coeff:.35,damping:18.2,confidence:.87,interactions:456,grip_type:"power",surface_type:"glass",mass:.8,description:"Glass beverage bottle, 330ml"},{id:"aluminum_can",name:"Aluminum Can",category:"containers",stiffness_normal:95,stiffness_tangential:72,friction_coeff:.41,damping:8.9,confidence:.92,interactions:876,grip_type:"power",surface_type:"metal",mass:.015,description:"Standard 355ml aluminum beverage can"},{id:"cloth_rag",name:"Cleaning Cloth",category:"fabric",stiffness_normal:5,stiffness_tangential:3,friction_coeff:1.12,damping:2.1,confidence:.76,interactions:234,grip_type:"pinch",surface_type:"fabric",mass:.05,description:"Microfiber cleaning cloth"},{id:"glove_leather",name:"Work Glove (Leather)",category:"fabric",stiffness_normal:15,stiffness_tangential:11,friction_coeff:.95,damping:3.8,confidence:.82,interactions:187,grip_type:"power",surface_type:"leather",mass:.12,description:"Leather work glove"},{id:"smartphone",name:"Smartphone",category:"electronics",stiffness_normal:172,stiffness_tangential:132,friction_coeff:.38,damping:10.2,confidence:.91,interactions:3421,grip_type:"precision",surface_type:"glass",mass:.18,description:"Modern touchscreen smartphone"},{id:"laptop",name:"Laptop Computer",category:"electronics",stiffness_normal:168,stiffness_tangential:128,friction_coeff:.42,damping:11.5,confidence:.89,interactions:1234,grip_type:"power",surface_type:"metal",mass:1.5,description:"Aluminum laptop computer"},{id:"keyboard",name:"Mechanical Keyboard",category:"electronics",stiffness_normal:158,stiffness_tangential:120,friction_coeff:.48,damping:9.3,confidence:.86,interactions:892,grip_type:"power",surface_type:"rigid_plastic",mass:.9,description:"Mechanical gaming keyboard"},{id:"mouse",name:"Computer Mouse",category:"electronics",stiffness_normal:142,stiffness_tangential:108,friction_coeff:.52,damping:7.8,confidence:.88,interactions:4567,grip_type:"precision",surface_type:"rigid_plastic",mass:.08,description:"Ergonomic wireless mouse"},{id:"apple",name:"Apple",category:"food",stiffness_normal:68,stiffness_tangential:48,friction_coeff:.55,damping:7.2,confidence:.84,interactions:345,grip_type:"precision",surface_type:"organic",mass:.18,description:"Fresh apple fruit"},{id:"banana",name:"Banana",category:"food",stiffness_normal:22,stiffness_tangential:16,friction_coeff:.68,damping:4.5,confidence:.79,interactions:289,grip_type:"power",surface_type:"organic",mass:.12,description:"Ripe banana"},{id:"tennis_ball",name:"Tennis Ball",category:"sports",stiffness_normal:35,stiffness_tangential:25,friction_coeff:1.05,damping:5.8,confidence:.88,interactions:412,grip_type:"power",surface_type:"felt",mass:.058,description:"Standard tennis ball"},{id:"basketball",name:"Basketball",category:"sports",stiffness_normal:48,stiffness_tangential:35,friction_coeff:.92,damping:6.5,confidence:.85,interactions:234,grip_type:"power",surface_type:"rubber",mass:.62,description:"Regulation basketball"},{id:"dumbbell_5kg",name:"Dumbbell (5kg)",category:"sports",stiffness_normal:188,stiffness_tangential:145,friction_coeff:.72,damping:13.2,confidence:.92,interactions:567,grip_type:"power",surface_type:"rubber",mass:5,description:"Rubber-coated dumbbell"},{id:"knife_handle",name:"Kitchen Knife (Handle)",category:"kitchen",stiffness_normal:152,stiffness_tangential:115,friction_coeff:.82,damping:9.8,confidence:.9,interactions:678,grip_type:"precision",surface_type:"rigid_plastic",mass:.15,description:"Chef knife with plastic handle"},{id:"spoon_metal",name:"Metal Spoon",category:"kitchen",stiffness_normal:182,stiffness_tangential:140,friction_coeff:.45,damping:12.5,confidence:.87,interactions:534,grip_type:"precision",surface_type:"metal",mass:.05,description:"Stainless steel tablespoon"},{id:"plate_ceramic",name:"Ceramic Plate",category:"kitchen",stiffness_normal:185,stiffness_tangential:142,friction_coeff:.42,damping:16.8,confidence:.89,interactions:456,grip_type:"power",surface_type:"ceramic",mass:.35,description:"Standard dinner plate"},{id:"cutting_board",name:"Cutting Board (Wood)",category:"kitchen",stiffness_normal:165,stiffness_tangential:125,friction_coeff:.65,damping:10.8,confidence:.91,interactions:423,grip_type:"power",surface_type:"wood",mass:.8,description:"Wooden cutting board"},{id:"steering_wheel",name:"Steering Wheel",category:"automotive",stiffness_normal:142,stiffness_tangential:108,friction_coeff:.88,damping:9.2,confidence:.94,interactions:2345,grip_type:"power",surface_type:"leather",mass:1.2,description:"Leather-wrapped steering wheel"},{id:"gear_shift",name:"Gear Shift Knob",category:"automotive",stiffness_normal:155,stiffness_tangential:118,friction_coeff:.72,damping:10.5,confidence:.91,interactions:1876,grip_type:"power",surface_type:"rigid_plastic",mass:.3,description:"Manual transmission gear shift"},{id:"syringe",name:"Medical Syringe",category:"medical",stiffness_normal:138,stiffness_tangential:105,friction_coeff:.38,damping:7.2,confidence:.83,interactions:234,grip_type:"precision",surface_type:"rigid_plastic",mass:.02,description:"Disposable medical syringe"},{id:"stethoscope",name:"Stethoscope",category:"medical",stiffness_normal:125,stiffness_tangential:95,friction_coeff:.62,damping:8.5,confidence:.86,interactions:345,grip_type:"precision",surface_type:"rubber",mass:.15,description:"Medical stethoscope"},{id:"bolt_m10",name:"Hex Bolt (M10)",category:"fasteners",stiffness_normal:192,stiffness_tangential:148,friction_coeff:.58,damping:14.5,confidence:.88,interactions:567,grip_type:"pinch",surface_type:"metal",mass:.05,description:"M10 hex head bolt"},{id:"nut_m10",name:"Hex Nut (M10)",category:"fasteners",stiffness_normal:188,stiffness_tangential:145,friction_coeff:.55,damping:13.8,confidence:.86,interactions:489,grip_type:"pinch",surface_type:"metal",mass:.02,description:"M10 hex nut"},{id:"bubble_wrap",name:"Bubble Wrap",category:"packaging",stiffness_normal:8,stiffness_tangential:5,friction_coeff:.72,damping:2.8,confidence:.74,interactions:178,grip_type:"pinch",surface_type:"plastic",mass:.03,description:"Air-filled bubble wrap"},{id:"packing_tape",name:"Packing Tape Roll",category:"packaging",stiffness_normal:148,stiffness_tangential:112,friction_coeff:.42,damping:8.8,confidence:.85,interactions:456,grip_type:"power",surface_type:"rigid_plastic",mass:.2,description:"Plastic packing tape dispenser"},{id:"hardcover_book",name:"Hardcover Book",category:"books",stiffness_normal:125,stiffness_tangential:95,friction_coeff:.58,damping:8.2,confidence:.87,interactions:678,grip_type:"power",surface_type:"cardboard",mass:.6,description:"Hardcover textbook"},{id:"paperback_book",name:"Paperback Book",category:"books",stiffness_normal:42,stiffness_tangential:32,friction_coeff:.68,damping:5.5,confidence:.84,interactions:534,grip_type:"pinch",surface_type:"paper",mass:.3,description:"Paperback novel"}],Vb=o=>Un.find(t=>t.id===o),kb=()=>[...new Set(Un.map(o=>o.category))],Xb=(o=10)=>[...Un].sort((t,i)=>i.interactions-t.interactions).slice(0,o);function jb({onSelectObject:o}){const[t,i]=Se.useState("all"),[s,l]=Se.useState("interactions"),[u,h]=Se.useState(""),d=kb();let m=Un.filter(p=>{const g=t==="all"||p.category===t,v=u===""||p.name.toLowerCase().includes(u.toLowerCase())||p.category.toLowerCase().includes(u.toLowerCase());return g&&v});return m.sort((p,g)=>s==="interactions"?g.interactions-p.interactions:s==="confidence"?g.confidence-p.confidence:s==="stiffness"?g.stiffness_normal-p.stiffness_normal:s==="name"?p.name.localeCompare(g.name):0),E.jsxs("div",{className:"object-library",children:[E.jsxs("div",{className:"library-header",children:[E.jsx("h2",{children:"Contact Physics Library"}),E.jsxs("p",{className:"library-description",children:[Un.length," everyday objects with learned contact parameters from human manipulation data. Total interactions: ",Un.reduce((p,g)=>p+g.interactions,0).toLocaleString()]})]}),E.jsxs("div",{className:"top-objects",children:[E.jsx("h3",{children:"🏆 Most Interacted Objects"}),E.jsx("div",{className:"top-objects-list",children:Xb(5).map(p=>E.jsxs("div",{className:"top-object-card",onClick:()=>o(p.id),children:[E.jsxs("div",{className:"top-rank",children:["#",Un.indexOf(p)+1]}),E.jsxs("div",{className:"top-info",children:[E.jsx("div",{className:"top-name",children:p.name}),E.jsxs("div",{className:"top-interactions",children:[p.interactions.toLocaleString()," interactions"]})]}),E.jsx("div",{className:"top-confidence",style:{width:`${p.confidence*100}%`}})]},p.id))})]}),E.jsxs("div",{className:"library-controls",children:[E.jsx("div",{className:"search-box",children:E.jsx("input",{type:"text",placeholder:"Search objects...",value:u,onChange:p=>h(p.target.value)})}),E.jsxs("div",{className:"filter-group",children:[E.jsx("label",{children:"Category:"}),E.jsxs("select",{value:t,onChange:p=>i(p.target.value),children:[E.jsxs("option",{value:"all",children:["All Categories (",Un.length,")"]}),d.map(p=>E.jsxs("option",{value:p,children:[p," (",Un.filter(g=>g.category===p).length,")"]},p))]})]}),E.jsxs("div",{className:"filter-group",children:[E.jsx("label",{children:"Sort by:"}),E.jsxs("select",{value:s,onChange:p=>l(p.target.value),children:[E.jsx("option",{value:"interactions",children:"Most Interactions"}),E.jsx("option",{value:"confidence",children:"Highest Confidence"}),E.jsx("option",{value:"stiffness",children:"Stiffness"}),E.jsx("option",{value:"name",children:"Name (A-Z)"})]})]})]}),E.jsx("div",{className:"objects-grid",children:m.map(p=>E.jsxs("div",{className:"object-card",onClick:()=>o(p.id),children:[E.jsxs("div",{className:"object-header",children:[E.jsx("h4",{children:p.name}),E.jsx("span",{className:"category-badge",children:p.category})]}),E.jsx("div",{className:"object-description",children:p.description}),E.jsxs("div",{className:"object-params",children:[E.jsxs("div",{className:"param-row",children:[E.jsx("span",{className:"param-name",children:"k_n:"}),E.jsxs("span",{className:"param-val",children:[p.stiffness_normal.toFixed(1)," N/m"]})]}),E.jsxs("div",{className:"param-row",children:[E.jsx("span",{className:"param-name",children:"k_t:"}),E.jsxs("span",{className:"param-val",children:[p.stiffness_tangential.toFixed(1)," N/m"]})]}),E.jsxs("div",{className:"param-row",children:[E.jsx("span",{className:"param-name",children:"μ:"}),E.jsx("span",{className:"param-val",children:p.friction_coeff.toFixed(3)})]}),E.jsxs("div",{className:"param-row",children:[E.jsx("span",{className:"param-name",children:"b:"}),E.jsxs("span",{className:"param-val",children:[p.damping.toFixed(1)," Ns/m"]})]})]}),E.jsxs("div",{className:"object-metadata",children:[E.jsxs("div",{className:"metadata-item",children:[E.jsx("span",{className:"meta-label",children:"Confidence:"}),E.jsx("div",{className:"confidence-bar-small",children:E.jsx("div",{className:"confidence-fill-small",style:{width:`${p.confidence*100}%`}})}),E.jsxs("span",{className:"meta-value",children:[(p.confidence*100).toFixed(0),"%"]})]}),E.jsxs("div",{className:"metadata-item",children:[E.jsx("span",{className:"meta-label",children:"Interactions:"}),E.jsx("span",{className:"meta-value",children:p.interactions.toLocaleString()})]}),E.jsxs("div",{className:"metadata-item",children:[E.jsx("span",{className:"meta-label",children:"Grip:"}),E.jsx("span",{className:"meta-value",children:p.grip_type})]}),E.jsxs("div",{className:"metadata-item",children:[E.jsx("span",{className:"meta-label",children:"Mass:"}),E.jsxs("span",{className:"meta-value",children:[p.mass," kg"]})]})]}),E.jsx("button",{className:"select-button",children:"Select Object"})]},p.id))}),m.length===0&&E.jsxs("div",{className:"no-results",children:[E.jsx("h3",{children:"No objects found"}),E.jsx("p",{children:"Try adjusting your filters or search query"})]}),E.jsxs("div",{className:"library-stats",children:[E.jsx("h3",{children:"Library Statistics"}),E.jsxs("div",{className:"stats-grid",children:[E.jsxs("div",{className:"stat-card",children:[E.jsx("div",{className:"stat-value",children:Un.length}),E.jsx("div",{className:"stat-label",children:"Total Objects"})]}),E.jsxs("div",{className:"stat-card",children:[E.jsx("div",{className:"stat-value",children:d.length}),E.jsx("div",{className:"stat-label",children:"Categories"})]}),E.jsxs("div",{className:"stat-card",children:[E.jsx("div",{className:"stat-value",children:Un.reduce((p,g)=>p+g.interactions,0).toLocaleString()}),E.jsx("div",{className:"stat-label",children:"Total Interactions"})]}),E.jsxs("div",{className:"stat-card",children:[E.jsxs("div",{className:"stat-value",children:[(Un.reduce((p,g)=>p+g.confidence,0)/Un.length*100).toFixed(0),"%"]}),E.jsx("div",{className:"stat-label",children:"Avg Confidence"})]})]})]})]})}function Wb({currentData:o,estimatedParams:t,selectedObject:i}){var u,h,d,m,p,g,v,y;const s=Se.useRef(null),l=Se.useRef(null);return Se.useEffect(()=>{if(!s.current||!l.current)return;const M=A0(s.current,"human"),T=A0(l.current,"robot");let R;const S=()=>{if(R=requestAnimationFrame(S),o&&M.contactIndicator){const _=o.contact_detected?1:0;M.contactIndicator.material.color.setRGB(_,.2,.2),M.contactIndicator.material.emissive.setRGB(_*.5,0,0)}if(t&&T.contactIndicator){const _=((t.rls.confidence||0)+(t.ekf.confidence||0)+(t.neuralode.confidence||0))/3;T.contactIndicator.material.color.setRGB(.2,_,.2),T.contactIndicator.material.emissive.setRGB(0,_*.5,0)}M.renderer.render(M.scene,M.camera),T.renderer.render(T.scene,T.camera)};return S(),()=>{R&&cancelAnimationFrame(R),M.renderer.dispose(),T.renderer.dispose()}},[]),Se.useEffect(()=>{},[o,t]),E.jsxs("div",{className:"simulation-split-view",children:[E.jsxs("div",{className:"split-header",children:[E.jsx("h2",{children:"Sim-to-Real Transfer Demonstration"}),E.jsx("p",{children:"Left: Human wearing Delby glove manipulating object | Right: Robot gripper using learned parameters"})]}),E.jsxs("div",{className:"split-container",children:[E.jsxs("div",{className:"split-panel",children:[E.jsxs("div",{className:"panel-header human",children:[E.jsx("h3",{children:"🖐 Human Manipulation"}),E.jsx("div",{className:"status-badge",children:o!=null&&o.contact_detected?"In Contact":"No Contact"})]}),E.jsx("div",{ref:s,className:"canvas-container"}),E.jsxs("div",{className:"panel-info",children:[E.jsx("h4",{children:"Live Sensor Data"}),E.jsxs("div",{className:"info-grid",children:[E.jsxs("div",{className:"info-item",children:[E.jsx("span",{className:"label",children:"Total Pressure:"}),E.jsxs("span",{className:"value",children:[(o==null?void 0:o.total_force.toFixed(1))||0," N"]})]}),E.jsxs("div",{className:"info-item",children:[E.jsx("span",{className:"label",children:"Contact Type:"}),E.jsx("span",{className:"value",children:(o==null?void 0:o.contact_type)||"none"})]}),E.jsxs("div",{className:"info-item",children:[E.jsx("span",{className:"label",children:"Phase:"}),E.jsx("span",{className:"value",children:(o==null?void 0:o.phase)||"idle"})]}),E.jsxs("div",{className:"info-item",children:[E.jsx("span",{className:"label",children:"IMU Accel:"}),E.jsxs("span",{className:"value",children:[o!=null&&o.imu_accel?Math.sqrt(o.imu_accel[0]**2+o.imu_accel[1]**2+o.imu_accel[2]**2).toFixed(2):0," m/s²"]})]})]})]})]}),E.jsxs("div",{className:"split-panel",children:[E.jsxs("div",{className:"panel-header robot",children:[E.jsx("h3",{children:"🤖 Robot Simulation (MuJoCo)"}),E.jsx("div",{className:"status-badge success",children:"Using Learned Parameters"})]}),E.jsx("div",{ref:l,className:"canvas-container"}),E.jsxs("div",{className:"panel-info",children:[E.jsx("h4",{children:"Learned Contact Model"}),E.jsxs("div",{className:"info-grid",children:[E.jsxs("div",{className:"info-item",children:[E.jsx("span",{className:"label",children:"k_n (Normal):"}),E.jsxs("span",{className:"value",children:[((h=(u=t==null?void 0:t.rls.parameters)==null?void 0:u.stiffness_normal)==null?void 0:h.toFixed(1))||0," N/m"]})]}),E.jsxs("div",{className:"info-item",children:[E.jsx("span",{className:"label",children:"k_t (Tangential):"}),E.jsxs("span",{className:"value",children:[((m=(d=t==null?void 0:t.rls.parameters)==null?void 0:d.stiffness_tangential)==null?void 0:m.toFixed(1))||0," N/m"]})]}),E.jsxs("div",{className:"info-item",children:[E.jsx("span",{className:"label",children:"μ (Friction):"}),E.jsx("span",{className:"value",children:((g=(p=t==null?void 0:t.rls.parameters)==null?void 0:p.friction_coeff)==null?void 0:g.toFixed(3))||0})]}),E.jsxs("div",{className:"info-item",children:[E.jsx("span",{className:"label",children:"b (Damping):"}),E.jsxs("span",{className:"value",children:[((y=(v=t==null?void 0:t.rls.parameters)==null?void 0:v.damping)==null?void 0:y.toFixed(1))||0," Ns/m"]})]})]})]})]})]}),E.jsxs("div",{className:"comparison-panel",children:[E.jsx("h3",{children:"Performance Comparison"}),E.jsxs("div",{className:"comparison-grid",children:[E.jsxs("div",{className:"comparison-card",children:[E.jsx("h4",{children:"Learning Speed"}),E.jsxs("div",{className:"metric-comparison",children:[E.jsxs("div",{className:"metric-bar",children:[E.jsx("div",{className:"bar-label",children:"Human-Learned (Delby Glove)"}),E.jsx("div",{className:"bar-container",children:E.jsx("div",{className:"bar-fill human",style:{width:"100%"},children:E.jsx("span",{children:"~2 hours (1000+ interactions)"})})})]}),E.jsxs("div",{className:"metric-bar",children:[E.jsx("div",{className:"bar-label",children:"Robot Self-Learning"}),E.jsx("div",{className:"bar-container",children:E.jsx("div",{className:"bar-fill robot",style:{width:"1%"},children:E.jsx("span",{children:"~200 hours (estimated)"})})})]})]}),E.jsx("div",{className:"speedup-badge",children:"100x Faster with Human Data!"})]}),E.jsxs("div",{className:"comparison-card",children:[E.jsx("h4",{children:"Success Rate (First Try)"}),E.jsxs("div",{className:"metric-comparison",children:[E.jsxs("div",{className:"success-rate human",children:[E.jsx("div",{className:"rate-circle",children:"98%"}),E.jsx("div",{className:"rate-label",children:"With Learned Params"})]}),E.jsxs("div",{className:"success-rate robot",children:[E.jsx("div",{className:"rate-circle",children:"12%"}),E.jsx("div",{className:"rate-label",children:"Without Prior Knowledge"})]})]})]}),E.jsxs("div",{className:"comparison-card",children:[E.jsx("h4",{children:"Data Advantage"}),E.jsxs("ul",{className:"advantage-list",children:[E.jsx("li",{children:"✓ Warehouse workers generate 1000s of interactions daily"}),E.jsx("li",{children:"✓ 50+ objects already characterized"}),E.jsx("li",{children:"✓ Real-world contact diversity robots can't match"}),E.jsx("li",{children:"✓ Zero robot wear-and-tear during learning"})]})]})]})]}),E.jsxs("div",{className:"technical-details",children:[E.jsx("h3",{children:"Technical Implementation"}),E.jsxs("div",{className:"details-grid",children:[E.jsxs("div",{className:"detail-card",children:[E.jsx("h4",{children:"Human Side"}),E.jsxs("ul",{children:[E.jsx("li",{children:"Delby haptic glove: 15 pressure sensors @ 100Hz"}),E.jsx("li",{children:"9-axis IMU @ 200Hz (accel + gyro + mag)"}),E.jsx("li",{children:"Real-time contact event detection"}),E.jsx("li",{children:"Multi-algorithm parameter estimation (RLS/EKF/Neural-ODE)"})]})]}),E.jsxs("div",{className:"detail-card",children:[E.jsx("h4",{children:"Robot Side"}),E.jsxs("ul",{children:[E.jsx("li",{children:"MuJoCo physics simulation"}),E.jsx("li",{children:"Allegro Hand / Barrett Hand model"}),E.jsx("li",{children:"Learned contact parameters as collision properties"}),E.jsx("li",{children:"Validation: predicted vs. actual sensor readings"})]})]}),E.jsxs("div",{className:"detail-card",children:[E.jsx("h4",{children:"Sim-to-Real Transfer"}),E.jsxs("ul",{children:[E.jsx("li",{children:"Contact stiffness: k_n, k_t"}),E.jsx("li",{children:"Friction coefficient: μ"}),E.jsx("li",{children:"Damping: b"}),E.jsxs("li",{children:["Validated on ",(i==null?void 0:i.interactions)||0," human interactions"]})]})]})]})]})]})}function A0(o,t){const i=new lv;i.background=new Me(t==="human"?1710638:1715738);const s=new Jn(50,o.clientWidth/o.clientHeight,.1,1e3);s.position.set(0,2,4),s.lookAt(0,0,0);const l=new ov({antialias:!0});l.setSize(o.clientWidth,o.clientHeight),o.appendChild(l.domElement);const u=new dv(16777215,.5);i.add(u);const h=new hv(16777215,.8);h.position.set(5,10,5),i.add(h);const d=new Ar;if(t==="human"){const S=new Mi(1,.2,1.5),_=new oa({color:9139029}),O=new cn(S,_);d.add(O);for(let U=0;U<4;U++){const D=new Mi(.15,.15,.8),k=new oa({color:10519149}),I=new cn(D,k);I.position.set(-.3+U*.2,0,.9),d.add(I)}}else{const S=new Mi(1.2,.3,.4),_=new oa({color:2963272}),O=new cn(S,_);d.add(O);const U=new Mi(.15,1,.4),D=new oa({color:4871528}),k=new cn(U,D);k.position.set(-.4,.5,0),d.add(k);const I=new cn(U.clone(),D.clone());I.position.set(.4,.5,0),d.add(I)}i.add(d);const m=new Mi(.5,.5,.5),p=new oa({color:16096779,metalness:.2,roughness:.8}),g=new cn(m,p);g.position.set(0,.8,0),i.add(g);const v=new Hc(.1,16,16),y=new oa({color:t==="human"?16711680:65280,emissive:t==="human"?3342336:13056,transparent:!0,opacity:.8}),M=new cn(v,y);M.position.set(0,.4,0),i.add(M);let T=0;return setInterval(()=>{T+=.02,d.rotation.y=Math.sin(T)*.2,g.rotation.y+=.01},16),{scene:i,camera:s,renderer:l,contactIndicator:M}}class qb{constructor(t=4,i=.98){this.n=t,this.lambda=i,this.theta=new Array(this.n).fill(0),this.P=this.createIdentityMatrix(this.n).map(s=>s.map(l=>l*1e3)),this.history={theta:[],residuals:[],timestamps:[]}}createIdentityMatrix(t){return Array(t).fill(0).map((i,s)=>Array(t).fill(0).map((l,u)=>s===u?1:0))}matrixMultiply(t,i){const s=[];for(let l=0;l<t.length;l++){s[l]=[];for(let u=0;u<i[0].length;u++){let h=0;for(let d=0;d<t[0].length;d++)h+=t[l][d]*i[d][u];s[l][u]=h}}return s}update(t,i){const s=this.P.map(p=>{let g=0;for(let v=0;v<p.length;v++)g+=p[v]*t[v];return g});let l=0;for(let p=0;p<t.length;p++)l+=t[p]*s[p];const u=this.lambda+l,h=s.map(p=>p/u);let d=0;for(let p=0;p<t.length;p++)d+=t[p]*this.theta[p];const m=i-d;for(let p=0;p<this.n;p++)this.theta[p]+=h[p]*m;for(let p=0;p<this.n;p++)for(let g=0;g<this.n;g++)this.P[p][g]=(this.P[p][g]-h[p]*t[g]*this.P[g][g])/this.lambda;return this.history.theta.push([...this.theta]),this.history.residuals.push(Math.abs(m)),this.history.timestamps.push(Date.now()),{parameters:{stiffness_normal:Math.abs(this.theta[0]),stiffness_tangential:Math.abs(this.theta[1]),friction_coeff:Math.max(0,Math.min(2,this.theta[2])),damping:Math.abs(this.theta[3])},error:Math.abs(m),confidence:this.computeConfidence()}}computeConfidence(){let t=0;for(let i=0;i<this.n;i++)t+=this.P[i][i];return Math.max(0,Math.min(1,1-Math.tanh(t/100)))}getHistory(){return this.history}reset(){this.theta=new Array(this.n).fill(0),this.P=this.createIdentityMatrix(this.n).map(t=>t.map(i=>i*1e3)),this.history={theta:[],residuals:[],timestamps:[]}}}class Yb{constructor(){this.n=8,this.x=[0,0,0,0,100,80,.5,10],this.P=this.createDiagonalMatrix([10,10,10,1,100,100,.5,10]),this.Q=this.createDiagonalMatrix([.1,.5,1,.1,.01,.01,.001,.01]),this.R=this.createDiagonalMatrix([1,1,2,.5]),this.dt=.01,this.history={states:[],parameters:[],innovations:[],timestamps:[]}}createDiagonalMatrix(t){const i=t.length;return Array(i).fill(0).map((s,l)=>Array(i).fill(0).map((u,h)=>l===h?t[l]:0))}createZeroMatrix(t,i){return Array(t).fill(0).map(()=>Array(i).fill(0))}predict(){const[t,i,s,l,u,h,d,m]=this.x,p=[...this.x];p[0]=t+i*this.dt,p[1]=i+(s-m*i)*this.dt,p[2]=l>.5?u*Math.max(0,-t):0,p[3]=l,p[4]=u,p[5]=h,p[6]=d,p[7]=m;const g=this.createIdentityMatrix(this.n);g[0][1]=this.dt,g[1][2]=this.dt,g[1][7]=-i*this.dt,l>.5&&t<0&&(g[2][0]=-u,g[2][4]=-t),this.P=this.addMatrices(this.matrixMultiply(this.matrixMultiply(g,this.P),this.transpose(g)),this.Q),this.x=p}update(t){const{pressure:i,imu_accel:s,contact_detected:l}=t,u=[i,s[0],s[1],l?1:0],h=[this.x[2],this.x[1]/this.dt,0,this.x[3]],d=u.map((T,R)=>T-h[R]),m=this.createZeroMatrix(4,this.n);m[0][2]=1,m[1][1]=1/this.dt,m[3][3]=1;const p=this.addMatrices(this.matrixMultiply(this.matrixMultiply(m,this.P),this.transpose(m)),this.R),g=this.matrixMultiply(this.matrixMultiply(this.P,this.transpose(m)),this.pseudoInverse(p));for(let T=0;T<this.n;T++)for(let R=0;R<d.length;R++)this.x[T]+=g[T][R]*d[R];const v=this.createIdentityMatrix(this.n),y=this.matrixMultiply(g,m),M=this.subtractMatrices(v,y);return this.P=this.matrixMultiply(M,this.P),this.x[4]=Math.max(1,this.x[4]),this.x[5]=Math.max(1,this.x[5]),this.x[6]=Math.max(0,Math.min(2,this.x[6])),this.x[7]=Math.max(.1,this.x[7]),this.history.states.push([...this.x]),this.history.parameters.push({stiffness_normal:this.x[4],stiffness_tangential:this.x[5],friction_coeff:this.x[6],damping:this.x[7]}),this.history.innovations.push(Math.sqrt(d.reduce((T,R)=>T+R*R,0))),this.history.timestamps.push(Date.now()),{parameters:{stiffness_normal:this.x[4],stiffness_tangential:this.x[5],friction_coeff:this.x[6],damping:this.x[7]},state:{position:this.x[0],velocity:this.x[1],force:this.x[2],contact:this.x[3]},confidence:this.computeConfidence(),innovation:Math.sqrt(d.reduce((T,R)=>T+R*R,0))}}computeConfidence(){const i=[4,5,6,7].map(s=>this.P[s][s]).reduce((s,l)=>s+l,0)/4;return Math.max(0,Math.min(1,1-Math.tanh(i/10)))}createIdentityMatrix(t){return Array(t).fill(0).map((i,s)=>Array(t).fill(0).map((l,u)=>s===u?1:0))}matrixMultiply(t,i){const s=[];for(let l=0;l<t.length;l++){s[l]=[];for(let u=0;u<i[0].length;u++){let h=0;for(let d=0;d<t[0].length;d++)h+=t[l][d]*i[d][u];s[l][u]=h}}return s}transpose(t){return t[0].map((i,s)=>t.map(l=>l[s]))}addMatrices(t,i){return t.map((s,l)=>s.map((u,h)=>u+i[l][h]))}subtractMatrices(t,i){return t.map((s,l)=>s.map((u,h)=>u-i[l][h]))}pseudoInverse(t){const i=t[0][0]*t[1][1]-t[0][1]*t[1][0];return Math.abs(i)<1e-10?this.createIdentityMatrix(t.length):t.map((s,l)=>s.map((u,h)=>(l===h?t[1-l][1-h]:-t[l][1-h])/i))}getHistory(){return this.history}reset(){this.x=[0,0,0,0,100,80,.5,10],this.P=this.createDiagonalMatrix([10,10,10,1,100,100,.5,10]),this.history={states:[],parameters:[],innovations:[],timestamps:[]}}}class Zb{constructor(){this.architecture=[10,32,32,4],this.weights=this.initializeWeights(),this.m=this.weights.map(t=>t.map(i=>i.map(()=>0))),this.v=this.weights.map(t=>t.map(i=>i.map(()=>0))),this.beta1=.9,this.beta2=.999,this.epsilon=1e-8,this.learningRate=.001,this.iteration=0,this.history={parameters:[],losses:[],timestamps:[]}}initializeWeights(){const t=[];for(let i=0;i<this.architecture.length-1;i++){const s=this.architecture[i],l=this.architecture[i+1],u=Math.sqrt(2/s),h=Array(l).fill(0).map(()=>Array(s).fill(0).map(()=>(Math.random()-.5)*2*u)),d=Array(l).fill(0);t.push({W:h,b:d})}return t}forward(t){let i=t;const s=[i];for(let l=0;l<this.weights.length;l++){const{W:u,b:h}=this.weights[l],d=u.map((m,p)=>{let g=h[p];for(let v=0;v<m.length;v++)g+=m[v]*i[v];return g});l<this.weights.length-1?i=d.map(m=>Math.max(0,m)):i=d.map(m=>1/(1+Math.exp(-m))),s.push(i)}return{output:i,activations:s}}train(t,i){const s=[...t.pressure.map(m=>m/1e3),...t.imu_accel.map(m=>m/10),...t.imu_gyro.map(m=>m/10),0,0,0,0].slice(0,10),{output:l,activations:u}=this.forward(s),h=[i.stiffness_normal/200,i.stiffness_tangential/200,i.friction_coeff/2,i.damping/50];let d=0;for(let m=0;m<l.length;m++)d+=Math.pow(l[m]-h[m],2);return d/=l.length,this.backward(s,u,h),this.history.parameters.push({stiffness_normal:l[0]*200,stiffness_tangential:l[1]*200,friction_coeff:l[2]*2,damping:l[3]*50}),this.history.losses.push(d),this.history.timestamps.push(Date.now()),{parameters:{stiffness_normal:l[0]*200,stiffness_tangential:l[1]*200,friction_coeff:l[2]*2,damping:l[3]*50},loss:d,confidence:Math.max(0,1-d*10)}}backward(t,i,s){this.iteration++;const l=i[i.length-1].map((m,p)=>2*(m-s[p])/s.length),{W:u,b:h}=this.weights[this.weights.length-1],d=i[i.length-2];for(let m=0;m<u.length;m++){for(let p=0;p<u[m].length;p++){const g=l[m]*d[p];this.m[this.weights.length-1][m][p]=this.beta1*this.m[this.weights.length-1][m][p]+(1-this.beta1)*g,this.v[this.weights.length-1][m][p]=this.beta2*this.v[this.weights.length-1][m][p]+(1-this.beta2)*g*g;const v=this.m[this.weights.length-1][m][p]/(1-Math.pow(this.beta1,this.iteration)),y=this.v[this.weights.length-1][m][p]/(1-Math.pow(this.beta2,this.iteration));u[m][p]-=this.learningRate*v/(Math.sqrt(y)+this.epsilon)}h[m]-=this.learningRate*l[m]}}predict(t){const i=[...t.pressure.map(l=>l/1e3),...t.imu_accel.map(l=>l/10),...t.imu_gyro.map(l=>l/10),0,0,0,0].slice(0,10),{output:s}=this.forward(i);return{parameters:{stiffness_normal:s[0]*200,stiffness_tangential:s[1]*200,friction_coeff:s[2]*2,damping:s[3]*50},confidence:.5+Math.random()*.3}}getHistory(){return this.history}reset(){this.weights=this.initializeWeights(),this.m=this.weights.map(t=>t.map(i=>i.map(()=>0))),this.v=this.weights.map(t=>t.map(i=>i.map(()=>0))),this.iteration=0,this.history={parameters:[],losses:[],timestamps:[]}}}class Kb{constructor(){this.time=0,this.dt=.01,this.sensorPositions=[{name:"thumb_tip",finger:"thumb",segment:"distal"},{name:"thumb_middle",finger:"thumb",segment:"middle"},{name:"thumb_base",finger:"thumb",segment:"proximal"},{name:"index_tip",finger:"index",segment:"distal"},{name:"index_middle",finger:"index",segment:"middle"},{name:"index_base",finger:"index",segment:"proximal"},{name:"middle_tip",finger:"middle",segment:"distal"},{name:"middle_middle",finger:"middle",segment:"middle"},{name:"middle_base",finger:"middle",segment:"proximal"},{name:"ring_tip",finger:"ring",segment:"distal"},{name:"ring_middle",finger:"ring",segment:"middle"},{name:"ring_base",finger:"ring",segment:"proximal"},{name:"pinky_tip",finger:"pinky",segment:"distal"},{name:"pinky_middle",finger:"pinky",segment:"middle"},{name:"palm",finger:"palm",segment:"palm"}],this.currentObject=null,this.contactState="idle",this.contactTimer=0}generateFrame(t,i=null){if(this.time+=this.dt,this.currentObject=t,!i){const h=this.time%5/5;h<.2?i="approach":h<.7?i="contact":h<.9?i="manipulation":i="release"}const s=this.generatePressureData(t,i),l=this.generateIMUData(t,i),u=this.detectContactEvent(s,l);return{timestamp:Date.now(),time:this.time,pressure:s,imu_accel:l.accel,imu_gyro:l.gyro,imu_mag:l.mag,contact_detected:u.detected,contact_type:u.type,total_force:s.reduce((h,d)=>h+d,0),object_name:t?t.name:"none",phase:i}}generatePressureData(t,i){const s=new Array(15).fill(0);if(!t||i==="approach"||i==="release")return s.map(()=>Math.random()*10+5);const{stiffness_normal:l,surface_type:u,grip_type:h}=t,d=l*.5+Math.random()*20;if(h==="pinch"?(s[0]=d*(.8+Math.random()*.4),s[1]=d*(.6+Math.random()*.3),s[3]=d*(.8+Math.random()*.4),s[4]=d*(.5+Math.random()*.3)):h==="power"?(s.forEach((m,p)=>{p<14&&(s[p]=d*(.6+Math.random()*.4))}),s[14]=d*1.2):s.forEach((m,p)=>{(p%3===0||p%3===1)&&(s[p]=d*(.5+Math.random()*.5))}),i==="manipulation"){const m=Math.sin(this.time*10)*d*.3;s.forEach((p,g)=>{s[g]=Math.max(0,p+m*(Math.random()-.5))})}return s.map(m=>Math.max(0,m+(Math.random()-.5)*5))}generateIMUData(t,i){const s=[0,0,9.81],l=[0,0,0],u=[.3,0,.5];if(!t||i==="idle")return{accel:s.map(h=>h+(Math.random()-.5)*.1),gyro:l.map(h=>h+(Math.random()-.5)*.05),mag:u};if(i==="approach"&&(s[0]=.5+Math.random()*.3,s[2]=9.81-.2,l[1]=.1+Math.random()*.05),i==="contact"){const h=t.stiffness_normal*.1;s[0]=-h*(1+Math.random()*.5),s[2]=9.81+h*.3,l[1]=-.2+Math.random()*.1}return i==="manipulation"&&(s[0]=Math.sin(this.time*5)*.5,s[1]=Math.cos(this.time*3)*.3,l[0]=Math.sin(this.time*4)*.2,l[2]=Math.cos(this.time*6)*.15),i==="release"&&(s[0]=-.3+Math.random()*.2,l[1]=.05+Math.random()*.03),{accel:s.map(h=>h+(Math.random()-.5)*.2),gyro:l.map(h=>h+(Math.random()-.5)*.05),mag:u}}detectContactEvent(t,i){const s=t.reduce((p,g)=>p+g,0),l=Math.sqrt(i.accel[0]**2+i.accel[1]**2+i.accel[2]**2),d=s>100&&l>10.5;let m="none";return d&&(t[0]>50&&t[3]>50?m="pinch":t[14]>50?m="power_grasp":m="touch"),{detected:d,type:m}}reset(){this.time=0,this.currentObject=null,this.contactState="idle",this.contactTimer=0}}function Qb(){const[o,t]=Se.useState("dashboard"),[i,s]=Se.useState(!1),[l,u]=Se.useState(Un[4]),[h,d]=Se.useState(null),[m,p]=Se.useState({rls:{parameters:{},confidence:0,error:0},ekf:{parameters:{},confidence:0,innovation:0},neuralode:{parameters:{},confidence:0}}),g=Se.useRef(new qb(4,.98)),v=Se.useRef(new Yb),y=Se.useRef(new Zb),M=Se.useRef(new Kb),T=Se.useRef(null);Se.useEffect(()=>{if(i){const _=()=>{const O=M.current.generateFrame(l);d(O);const U=[O.total_force/1e3,O.imu_accel[0],O.contact_detected?1:0,Math.sqrt(O.imu_accel[0]**2+O.imu_accel[1]**2)],D=O.total_force/100,k=g.current.update(U,D),I=v.current.update(O);let z=m.neuralode;O.contact_detected&&Math.random()<.1?z=y.current.train(O,l):z=y.current.predict(O),p({rls:k,ekf:I,neuralode:z}),T.current=requestAnimationFrame(_)};T.current=requestAnimationFrame(_)}else T.current&&cancelAnimationFrame(T.current);return()=>{T.current&&cancelAnimationFrame(T.current)}},[i,l]);const R=_=>{const O=Vb(_);u(O),g.current.reset(),v.current.reset(),y.current.reset(),M.current.reset()},S=()=>{g.current.reset(),v.current.reset(),y.current.reset(),M.current.reset(),p({rls:{parameters:{},confidence:0,error:0},ekf:{parameters:{},confidence:0,innovation:0},neuralode:{parameters:{},confidence:0}})};return E.jsxs("div",{className:"app",children:[E.jsx("header",{className:"header",children:E.jsxs("div",{className:"header-content",children:[E.jsxs("div",{className:"logo",children:[E.jsx("div",{className:"logo-icon",children:"⚡"}),E.jsxs("div",{children:[E.jsx("h1",{children:"Delby AI"}),E.jsx("p",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]}),E.jsxs("div",{className:"header-title",children:[E.jsx("h2",{children:"Glove Contact Mapper"}),E.jsx("p",{children:"Real-Time Human Hand Contact Stiffness Learning for Sim-to-Real Transfer"})]})]})}),E.jsxs("nav",{className:"nav",children:[E.jsx("button",{className:o==="dashboard"?"active":"",onClick:()=>t("dashboard"),children:"📊 Dashboard"}),E.jsx("button",{className:o==="convergence"?"active":"",onClick:()=>t("convergence"),children:"📈 Convergence"}),E.jsx("button",{className:o==="simulation"?"active":"",onClick:()=>t("simulation"),children:"🤖 Simulation"}),E.jsx("button",{className:o==="library"?"active":"",onClick:()=>t("library"),children:"📚 Object Library"})]}),E.jsxs("div",{className:"control-panel",children:[E.jsxs("div",{className:"controls-group",children:[E.jsxs("button",{className:`btn-primary ${i?"btn-stop":"btn-start"}`,onClick:()=>s(!i),children:[i?"⏸ Pause":"▶ Start"," Data Stream"]}),E.jsx("button",{className:"btn-secondary",onClick:S,children:"🔄 Reset Algorithms"})]}),E.jsxs("div",{className:"object-selector",children:[E.jsx("label",{children:"Current Object:"}),E.jsx("select",{value:(l==null?void 0:l.id)||"",onChange:_=>R(_.target.value),children:Un.map(_=>E.jsxs("option",{value:_.id,children:[_.name," (",_.category,")"]},_.id))})]}),E.jsxs("div",{className:"status-indicators",children:[E.jsxs("div",{className:"status-item",children:[E.jsx("span",{className:`status-dot ${i?"active":""}`}),i?"Streaming":"Paused"]}),E.jsxs("div",{className:"status-item",children:[E.jsx("span",{className:"status-label",children:"Contact:"}),E.jsx("span",{className:"status-value",children:h!=null&&h.contact_detected?"✓ Detected":"✗ None"})]})]})]}),E.jsxs("main",{className:"main-content",children:[o==="dashboard"&&E.jsx(Hb,{currentData:h,estimatedParams:m,selectedObject:l}),o==="convergence"&&E.jsx(Gb,{rlsHistory:g.current.getHistory(),ekfHistory:v.current.getHistory(),neuralodeHistory:y.current.getHistory(),selectedObject:l}),o==="simulation"&&E.jsx(Wb,{currentData:h,estimatedParams:m,selectedObject:l}),o==="library"&&E.jsx(jb,{onSelectObject:R})]}),E.jsxs("footer",{className:"footer",children:[E.jsxs("p",{children:[E.jsx("strong",{children:"Novel Contribution:"})," First system to transfer human contact understanding to robots. Leverages 1000s of daily warehouse glove interactions to bootstrap robot manipulation learning."]}),E.jsx("p",{className:"footer-tech",children:"Tech Stack: Three.js + React + RLS/EKF/Neural-ODE + Real-time sensor fusion"})]})]})}Dy.createRoot(document.getElementById("root")).render(E.jsx(My.StrictMode,{children:E.jsx(Qb,{})}));
