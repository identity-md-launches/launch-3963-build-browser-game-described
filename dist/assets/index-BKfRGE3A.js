(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var n_={exports:{}},ku={},i_={exports:{}},ut={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vl=Symbol.for("react.element"),OM=Symbol.for("react.portal"),zM=Symbol.for("react.fragment"),kM=Symbol.for("react.strict_mode"),BM=Symbol.for("react.profiler"),HM=Symbol.for("react.provider"),GM=Symbol.for("react.context"),VM=Symbol.for("react.forward_ref"),WM=Symbol.for("react.suspense"),XM=Symbol.for("react.memo"),YM=Symbol.for("react.lazy"),i0=Symbol.iterator;function qM(n){return n===null||typeof n!="object"?null:(n=i0&&n[i0]||n["@@iterator"],typeof n=="function"?n:null)}var r_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},s_=Object.assign,o_={};function ko(n,e,t){this.props=n,this.context=e,this.refs=o_,this.updater=t||r_}ko.prototype.isReactComponent={};ko.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ko.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function a_(){}a_.prototype=ko.prototype;function xp(n,e,t){this.props=n,this.context=e,this.refs=o_,this.updater=t||r_}var yp=xp.prototype=new a_;yp.constructor=xp;s_(yp,ko.prototype);yp.isPureReactComponent=!0;var r0=Array.isArray,l_=Object.prototype.hasOwnProperty,Mp={current:null},c_={key:!0,ref:!0,__self:!0,__source:!0};function u_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)l_.call(e,i)&&!c_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:vl,type:n,key:s,ref:o,props:r,_owner:Mp.current}}function $M(n,e){return{$$typeof:vl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Sp(n){return typeof n=="object"&&n!==null&&n.$$typeof===vl}function KM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var s0=/\/+/g;function fh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?KM(""+n.key):e.toString(36)}function Rc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case vl:case OM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+fh(o,0):i,r0(r)?(t="",n!=null&&(t=n.replace(s0,"$&/")+"/"),Rc(r,e,t,"",function(c){return c})):r!=null&&(Sp(r)&&(r=$M(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(s0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",r0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+fh(s,a);o+=Rc(s,e,t,l,r)}else if(l=qM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+fh(s,a++),o+=Rc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Al(n,e,t){if(n==null)return n;var i=[],r=0;return Rc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function ZM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var zn={current:null},Cc={transition:null},JM={ReactCurrentDispatcher:zn,ReactCurrentBatchConfig:Cc,ReactCurrentOwner:Mp};function h_(){throw Error("act(...) is not supported in production builds of React.")}ut.Children={map:Al,forEach:function(n,e,t){Al(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Al(n,function(){e++}),e},toArray:function(n){return Al(n,function(e){return e})||[]},only:function(n){if(!Sp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ut.Component=ko;ut.Fragment=zM;ut.Profiler=BM;ut.PureComponent=xp;ut.StrictMode=kM;ut.Suspense=WM;ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=JM;ut.act=h_;ut.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=s_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Mp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)l_.call(e,l)&&!c_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:vl,type:n.type,key:r,ref:s,props:i,_owner:o}};ut.createContext=function(n){return n={$$typeof:GM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:HM,_context:n},n.Consumer=n};ut.createElement=u_;ut.createFactory=function(n){var e=u_.bind(null,n);return e.type=n,e};ut.createRef=function(){return{current:null}};ut.forwardRef=function(n){return{$$typeof:VM,render:n}};ut.isValidElement=Sp;ut.lazy=function(n){return{$$typeof:YM,_payload:{_status:-1,_result:n},_init:ZM}};ut.memo=function(n,e){return{$$typeof:XM,type:n,compare:e===void 0?null:e}};ut.startTransition=function(n){var e=Cc.transition;Cc.transition={};try{n()}finally{Cc.transition=e}};ut.unstable_act=h_;ut.useCallback=function(n,e){return zn.current.useCallback(n,e)};ut.useContext=function(n){return zn.current.useContext(n)};ut.useDebugValue=function(){};ut.useDeferredValue=function(n){return zn.current.useDeferredValue(n)};ut.useEffect=function(n,e){return zn.current.useEffect(n,e)};ut.useId=function(){return zn.current.useId()};ut.useImperativeHandle=function(n,e,t){return zn.current.useImperativeHandle(n,e,t)};ut.useInsertionEffect=function(n,e){return zn.current.useInsertionEffect(n,e)};ut.useLayoutEffect=function(n,e){return zn.current.useLayoutEffect(n,e)};ut.useMemo=function(n,e){return zn.current.useMemo(n,e)};ut.useReducer=function(n,e,t){return zn.current.useReducer(n,e,t)};ut.useRef=function(n){return zn.current.useRef(n)};ut.useState=function(n){return zn.current.useState(n)};ut.useSyncExternalStore=function(n,e,t){return zn.current.useSyncExternalStore(n,e,t)};ut.useTransition=function(){return zn.current.useTransition()};ut.version="18.3.1";i_.exports=ut;var ba=i_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var QM=ba,jM=Symbol.for("react.element"),eS=Symbol.for("react.fragment"),tS=Object.prototype.hasOwnProperty,nS=QM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,iS={key:!0,ref:!0,__self:!0,__source:!0};function f_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)tS.call(e,i)&&!iS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:jM,type:n,key:s,ref:o,props:r,_owner:nS.current}}ku.Fragment=eS;ku.jsx=f_;ku.jsxs=f_;n_.exports=ku;var d_=n_.exports;const Pc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},rS="arcade-sdk",sS="arcade-host",p_=2,Ef=/^[a-z][a-z0-9-]{1,23}$/,m_=4096;let Lc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Pc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},o0=!1,Tf=new Set,Af="",bf=null,Ra=!1,Rf=null,ma=!1,Ic="",ga=null;function cs(n){window.parent!==window&&window.parent.postMessage({ns:rS,v:p_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==sS||e.v!==p_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Tf=new Set(e.owned.filter(t=>typeof t=="string"&&Ef.test(t))),typeof e.saved=="string"&&e.saved.length<=m_&&(Af=e.saved),ma=e.store===!0,Ic=typeof e.coin=="string"&&Ef.test(e.coin)?e.coin:"",ga==null||ga(),ga=null):e.type==="continue"&&Ra&&bf?(Ra=!1,bf()):e.type==="pause"&&Rf&&Rf())});function oS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ga=()=>{window.clearTimeout(t),e()},cs({type:"hello"})})}const vn={ready(){o0||(o0=!0,cs({type:"ready"}))},gameplayStart(){Ra=!1,cs({type:"gameplayStart"})},gameOver(n,e){Ra=!e,cs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Lc=n},owns(n){return Tf.has(n)},setOwnedForPreview(n){Tf=new Set(n.filter(e=>Ef.test(e)))},onContinue(n){bf=n},onPause(n){Rf=n},hasStore(){return ma},hasContinue(){return ma&&Ic!==""},openStore(){ma&&cs({type:"store"})},offerContinue(){ma&&Ic&&Ra&&cs({type:"store",item:Ic})},loadSaved(){return Af},save(n){n.length>m_||(Af=n,cs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Lc,stats:{...Lc.stats},camera:[...Lc.camera]}),writable:!1,configurable:!1});var g_={exports:{}},ri={},v_={exports:{}},__={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(G,B){var W=G.length;G.push(B);e:for(;0<W;){var J=W-1>>>1,ce=G[J];if(0<r(ce,B))G[J]=B,G[W]=ce,W=J;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var B=G[0],W=G.pop();if(W!==B){G[0]=W;e:for(var J=0,ce=G.length,re=ce>>>1;J<re;){var j=2*(J+1)-1,oe=G[j],me=j+1,fe=G[me];if(0>r(oe,W))me<ce&&0>r(fe,oe)?(G[J]=fe,G[me]=W,J=me):(G[J]=oe,G[j]=W,J=j);else if(me<ce&&0>r(fe,W))G[J]=fe,G[me]=W,J=me;else break e}}return B}function r(G,B){var W=G.sortIndex-B.sortIndex;return W!==0?W:G.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,d=!1,g=!1,x=!1,_=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(G){for(var B=t(c);B!==null;){if(B.callback===null)i(c);else if(B.startTime<=G)i(c),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(c)}}function y(G){if(x=!1,M(G),!g)if(t(l)!==null)g=!0,Q(E);else{var B=t(c);B!==null&&H(y,B.startTime-G)}}function E(G,B){g=!1,x&&(x=!1,p(w),w=-1),d=!0;var W=f;try{for(M(B),h=t(l);h!==null&&(!(h.expirationTime>B)||G&&!C());){var J=h.callback;if(typeof J=="function"){h.callback=null,f=h.priorityLevel;var ce=J(h.expirationTime<=B);B=n.unstable_now(),typeof ce=="function"?h.callback=ce:h===t(l)&&i(l),M(B)}else i(l);h=t(l)}if(h!==null)var re=!0;else{var j=t(c);j!==null&&H(y,j.startTime-B),re=!1}return re}finally{h=null,f=W,d=!1}}var S=!1,v=null,w=-1,R=5,T=-1;function C(){return!(n.unstable_now()-T<R)}function I(){if(v!==null){var G=n.unstable_now();T=G;var B=!0;try{B=v(!0,G)}finally{B?F():(S=!1,v=null)}}else S=!1}var F;if(typeof m=="function")F=function(){m(I)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,k=L.port2;L.port1.onmessage=I,F=function(){k.postMessage(null)}}else F=function(){_(I,0)};function Q(G){v=G,S||(S=!0,F())}function H(G,B){w=_(function(){G(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_continueExecution=function(){g||d||(g=!0,Q(E))},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(G){switch(f){case 1:case 2:case 3:var B=3;break;default:B=f}var W=f;f=B;try{return G()}finally{f=W}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(G,B){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var W=f;f=G;try{return B()}finally{f=W}},n.unstable_scheduleCallback=function(G,B,W){var J=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?J+W:J):W=J,G){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=W+ce,G={id:u++,callback:B,priorityLevel:G,startTime:W,expirationTime:ce,sortIndex:-1},W>J?(G.sortIndex=W,e(c,G),t(l)===null&&G===t(c)&&(x?(p(w),w=-1):x=!0,H(y,W-J))):(G.sortIndex=ce,e(l,G),g||d||(g=!0,Q(E))),G},n.unstable_shouldYield=C,n.unstable_wrapCallback=function(G){var B=f;return function(){var W=f;f=B;try{return G.apply(this,arguments)}finally{f=W}}}})(__);v_.exports=__;var aS=v_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lS=ba,ni=aS;function pe(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var x_=new Set,Wa={};function As(n,e){Mo(n,e),Mo(n+"Capture",e)}function Mo(n,e){for(Wa[n]=e,n=0;n<e.length;n++)x_.add(e[n])}var dr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cf=Object.prototype.hasOwnProperty,cS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,a0={},l0={};function uS(n){return Cf.call(l0,n)?!0:Cf.call(a0,n)?!1:cS.test(n)?l0[n]=!0:(a0[n]=!0,!1)}function hS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function fS(n,e,t,i){if(e===null||typeof e>"u"||hS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function kn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var pn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){pn[n]=new kn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];pn[e]=new kn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){pn[n]=new kn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){pn[n]=new kn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){pn[n]=new kn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){pn[n]=new kn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){pn[n]=new kn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){pn[n]=new kn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){pn[n]=new kn(n,5,!1,n.toLowerCase(),null,!1,!1)});var wp=/[\-:]([a-z])/g;function Ep(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(wp,Ep);pn[e]=new kn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(wp,Ep);pn[e]=new kn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(wp,Ep);pn[e]=new kn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){pn[n]=new kn(n,1,!1,n.toLowerCase(),null,!1,!1)});pn.xlinkHref=new kn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){pn[n]=new kn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Tp(n,e,t,i){var r=pn.hasOwnProperty(e)?pn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(fS(e,t,r,i)&&(t=null),i||r===null?uS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var vr=lS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,bl=Symbol.for("react.element"),eo=Symbol.for("react.portal"),to=Symbol.for("react.fragment"),Ap=Symbol.for("react.strict_mode"),Pf=Symbol.for("react.profiler"),y_=Symbol.for("react.provider"),M_=Symbol.for("react.context"),bp=Symbol.for("react.forward_ref"),Lf=Symbol.for("react.suspense"),If=Symbol.for("react.suspense_list"),Rp=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),S_=Symbol.for("react.offscreen"),c0=Symbol.iterator;function qo(n){return n===null||typeof n!="object"?null:(n=c0&&n[c0]||n["@@iterator"],typeof n=="function"?n:null)}var Vt=Object.assign,dh;function va(n){if(dh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);dh=e&&e[1]||""}return`
`+dh+n}var ph=!1;function mh(n,e){if(!n||ph)return"";ph=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{ph=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?va(n):""}function dS(n){switch(n.tag){case 5:return va(n.type);case 16:return va("Lazy");case 13:return va("Suspense");case 19:return va("SuspenseList");case 0:case 2:case 15:return n=mh(n.type,!1),n;case 11:return n=mh(n.type.render,!1),n;case 1:return n=mh(n.type,!0),n;default:return""}}function Nf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case to:return"Fragment";case eo:return"Portal";case Pf:return"Profiler";case Ap:return"StrictMode";case Lf:return"Suspense";case If:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case M_:return(n.displayName||"Context")+".Consumer";case y_:return(n._context.displayName||"Context")+".Provider";case bp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Rp:return e=n.displayName||null,e!==null?e:Nf(n.type)||"Memo";case Rr:e=n._payload,n=n._init;try{return Nf(n(e))}catch{}}return null}function pS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Nf(e);case 8:return e===Ap?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Kr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function w_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function mS(n){var e=w_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Rl(n){n._valueTracker||(n._valueTracker=mS(n))}function E_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=w_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Jc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Df(n,e){var t=e.checked;return Vt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function u0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Kr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function T_(n,e){e=e.checked,e!=null&&Tp(n,"checked",e,!1)}function Uf(n,e){T_(n,e);var t=Kr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Ff(n,e.type,t):e.hasOwnProperty("defaultValue")&&Ff(n,e.type,Kr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function h0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Ff(n,e,t){(e!=="number"||Jc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var _a=Array.isArray;function fo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Kr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Of(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(pe(91));return Vt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function f0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(pe(92));if(_a(t)){if(1<t.length)throw Error(pe(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Kr(t)}}function A_(n,e){var t=Kr(e.value),i=Kr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function d0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function b_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function zf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?b_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Cl,R_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Cl=Cl||document.createElement("div"),Cl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Cl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Xa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ca={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gS=["Webkit","ms","Moz","O"];Object.keys(Ca).forEach(function(n){gS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ca[e]=Ca[n]})});function C_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ca.hasOwnProperty(n)&&Ca[n]?(""+e).trim():e+"px"}function P_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=C_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var vS=Vt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function kf(n,e){if(e){if(vS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(pe(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(pe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(pe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(pe(62))}}function Bf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hf=null;function Cp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Gf=null,po=null,mo=null;function p0(n){if(n=yl(n)){if(typeof Gf!="function")throw Error(pe(280));var e=n.stateNode;e&&(e=Wu(e),Gf(n.stateNode,n.type,e))}}function L_(n){po?mo?mo.push(n):mo=[n]:po=n}function I_(){if(po){var n=po,e=mo;if(mo=po=null,p0(n),e)for(n=0;n<e.length;n++)p0(e[n])}}function N_(n,e){return n(e)}function D_(){}var gh=!1;function U_(n,e,t){if(gh)return n(e,t);gh=!0;try{return N_(n,e,t)}finally{gh=!1,(po!==null||mo!==null)&&(D_(),I_())}}function Ya(n,e){var t=n.stateNode;if(t===null)return null;var i=Wu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(pe(231,e,typeof t));return t}var Vf=!1;if(dr)try{var $o={};Object.defineProperty($o,"passive",{get:function(){Vf=!0}}),window.addEventListener("test",$o,$o),window.removeEventListener("test",$o,$o)}catch{Vf=!1}function _S(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Pa=!1,Qc=null,jc=!1,Wf=null,xS={onError:function(n){Pa=!0,Qc=n}};function yS(n,e,t,i,r,s,o,a,l){Pa=!1,Qc=null,_S.apply(xS,arguments)}function MS(n,e,t,i,r,s,o,a,l){if(yS.apply(this,arguments),Pa){if(Pa){var c=Qc;Pa=!1,Qc=null}else throw Error(pe(198));jc||(jc=!0,Wf=c)}}function bs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function F_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function m0(n){if(bs(n)!==n)throw Error(pe(188))}function SS(n){var e=n.alternate;if(!e){if(e=bs(n),e===null)throw Error(pe(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return m0(r),n;if(s===i)return m0(r),e;s=s.sibling}throw Error(pe(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(pe(189))}}if(t.alternate!==i)throw Error(pe(190))}if(t.tag!==3)throw Error(pe(188));return t.stateNode.current===t?n:e}function O_(n){return n=SS(n),n!==null?z_(n):null}function z_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=z_(n);if(e!==null)return e;n=n.sibling}return null}var k_=ni.unstable_scheduleCallback,g0=ni.unstable_cancelCallback,wS=ni.unstable_shouldYield,ES=ni.unstable_requestPaint,Yt=ni.unstable_now,TS=ni.unstable_getCurrentPriorityLevel,Pp=ni.unstable_ImmediatePriority,B_=ni.unstable_UserBlockingPriority,eu=ni.unstable_NormalPriority,AS=ni.unstable_LowPriority,H_=ni.unstable_IdlePriority,Bu=null,Wi=null;function bS(n){if(Wi&&typeof Wi.onCommitFiberRoot=="function")try{Wi.onCommitFiberRoot(Bu,n,void 0,(n.current.flags&128)===128)}catch{}}var Pi=Math.clz32?Math.clz32:PS,RS=Math.log,CS=Math.LN2;function PS(n){return n>>>=0,n===0?32:31-(RS(n)/CS|0)|0}var Pl=64,Ll=4194304;function xa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function tu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=xa(a):(s&=o,s!==0&&(i=xa(s)))}else o=t&~r,o!==0?i=xa(o):s!==0&&(i=xa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Pi(e),r=1<<t,i|=n[t],e&=~r;return i}function LS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function IS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Pi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=LS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Xf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function G_(){var n=Pl;return Pl<<=1,!(Pl&4194240)&&(Pl=64),n}function vh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function _l(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Pi(e),n[e]=t}function NS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Pi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Lp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Pi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var St=0;function V_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var W_,Ip,X_,Y_,q_,Yf=!1,Il=[],Hr=null,Gr=null,Vr=null,qa=new Map,$a=new Map,Dr=[],DS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function v0(n,e){switch(n){case"focusin":case"focusout":Hr=null;break;case"dragenter":case"dragleave":Gr=null;break;case"mouseover":case"mouseout":Vr=null;break;case"pointerover":case"pointerout":qa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$a.delete(e.pointerId)}}function Ko(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=yl(e),e!==null&&Ip(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function US(n,e,t,i,r){switch(e){case"focusin":return Hr=Ko(Hr,n,e,t,i,r),!0;case"dragenter":return Gr=Ko(Gr,n,e,t,i,r),!0;case"mouseover":return Vr=Ko(Vr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return qa.set(s,Ko(qa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,$a.set(s,Ko($a.get(s)||null,n,e,t,i,r)),!0}return!1}function $_(n){var e=fs(n.target);if(e!==null){var t=bs(e);if(t!==null){if(e=t.tag,e===13){if(e=F_(t),e!==null){n.blockedOn=e,q_(n.priority,function(){X_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Nc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=qf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Hf=i,t.target.dispatchEvent(i),Hf=null}else return e=yl(t),e!==null&&Ip(e),n.blockedOn=t,!1;e.shift()}return!0}function _0(n,e,t){Nc(n)&&t.delete(e)}function FS(){Yf=!1,Hr!==null&&Nc(Hr)&&(Hr=null),Gr!==null&&Nc(Gr)&&(Gr=null),Vr!==null&&Nc(Vr)&&(Vr=null),qa.forEach(_0),$a.forEach(_0)}function Zo(n,e){n.blockedOn===e&&(n.blockedOn=null,Yf||(Yf=!0,ni.unstable_scheduleCallback(ni.unstable_NormalPriority,FS)))}function Ka(n){function e(r){return Zo(r,n)}if(0<Il.length){Zo(Il[0],n);for(var t=1;t<Il.length;t++){var i=Il[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Hr!==null&&Zo(Hr,n),Gr!==null&&Zo(Gr,n),Vr!==null&&Zo(Vr,n),qa.forEach(e),$a.forEach(e),t=0;t<Dr.length;t++)i=Dr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Dr.length&&(t=Dr[0],t.blockedOn===null);)$_(t),t.blockedOn===null&&Dr.shift()}var go=vr.ReactCurrentBatchConfig,nu=!0;function OS(n,e,t,i){var r=St,s=go.transition;go.transition=null;try{St=1,Np(n,e,t,i)}finally{St=r,go.transition=s}}function zS(n,e,t,i){var r=St,s=go.transition;go.transition=null;try{St=4,Np(n,e,t,i)}finally{St=r,go.transition=s}}function Np(n,e,t,i){if(nu){var r=qf(n,e,t,i);if(r===null)bh(n,e,i,iu,t),v0(n,i);else if(US(r,n,e,t,i))i.stopPropagation();else if(v0(n,i),e&4&&-1<DS.indexOf(n)){for(;r!==null;){var s=yl(r);if(s!==null&&W_(s),s=qf(n,e,t,i),s===null&&bh(n,e,i,iu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else bh(n,e,i,null,t)}}var iu=null;function qf(n,e,t,i){if(iu=null,n=Cp(i),n=fs(n),n!==null)if(e=bs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=F_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return iu=n,null}function K_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(TS()){case Pp:return 1;case B_:return 4;case eu:case AS:return 16;case H_:return 536870912;default:return 16}default:return 16}}var Or=null,Dp=null,Dc=null;function Z_(){if(Dc)return Dc;var n,e=Dp,t=e.length,i,r="value"in Or?Or.value:Or.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Dc=r.slice(n,1<i?1-i:void 0)}function Uc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Nl(){return!0}function x0(){return!1}function si(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Nl:x0,this.isPropagationStopped=x0,this}return Vt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Nl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Nl)},persist:function(){},isPersistent:Nl}),e}var Bo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Up=si(Bo),xl=Vt({},Bo,{view:0,detail:0}),kS=si(xl),_h,xh,Jo,Hu=Vt({},xl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Jo&&(Jo&&n.type==="mousemove"?(_h=n.screenX-Jo.screenX,xh=n.screenY-Jo.screenY):xh=_h=0,Jo=n),_h)},movementY:function(n){return"movementY"in n?n.movementY:xh}}),y0=si(Hu),BS=Vt({},Hu,{dataTransfer:0}),HS=si(BS),GS=Vt({},xl,{relatedTarget:0}),yh=si(GS),VS=Vt({},Bo,{animationName:0,elapsedTime:0,pseudoElement:0}),WS=si(VS),XS=Vt({},Bo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),YS=si(XS),qS=Vt({},Bo,{data:0}),M0=si(qS),$S={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=ZS[n])?!!e[n]:!1}function Fp(){return JS}var QS=Vt({},xl,{key:function(n){if(n.key){var e=$S[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Uc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?KS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fp,charCode:function(n){return n.type==="keypress"?Uc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Uc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),jS=si(QS),e1=Vt({},Hu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),S0=si(e1),t1=Vt({},xl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fp}),n1=si(t1),i1=Vt({},Bo,{propertyName:0,elapsedTime:0,pseudoElement:0}),r1=si(i1),s1=Vt({},Hu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),o1=si(s1),a1=[9,13,27,32],Op=dr&&"CompositionEvent"in window,La=null;dr&&"documentMode"in document&&(La=document.documentMode);var l1=dr&&"TextEvent"in window&&!La,J_=dr&&(!Op||La&&8<La&&11>=La),w0=" ",E0=!1;function Q_(n,e){switch(n){case"keyup":return a1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function j_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var no=!1;function c1(n,e){switch(n){case"compositionend":return j_(e);case"keypress":return e.which!==32?null:(E0=!0,w0);case"textInput":return n=e.data,n===w0&&E0?null:n;default:return null}}function u1(n,e){if(no)return n==="compositionend"||!Op&&Q_(n,e)?(n=Z_(),Dc=Dp=Or=null,no=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return J_&&e.locale!=="ko"?null:e.data;default:return null}}var h1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function T0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!h1[n.type]:e==="textarea"}function ex(n,e,t,i){L_(i),e=ru(e,"onChange"),0<e.length&&(t=new Up("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ia=null,Za=null;function f1(n){hx(n,0)}function Gu(n){var e=so(n);if(E_(e))return n}function d1(n,e){if(n==="change")return e}var tx=!1;if(dr){var Mh;if(dr){var Sh="oninput"in document;if(!Sh){var A0=document.createElement("div");A0.setAttribute("oninput","return;"),Sh=typeof A0.oninput=="function"}Mh=Sh}else Mh=!1;tx=Mh&&(!document.documentMode||9<document.documentMode)}function b0(){Ia&&(Ia.detachEvent("onpropertychange",nx),Za=Ia=null)}function nx(n){if(n.propertyName==="value"&&Gu(Za)){var e=[];ex(e,Za,n,Cp(n)),U_(f1,e)}}function p1(n,e,t){n==="focusin"?(b0(),Ia=e,Za=t,Ia.attachEvent("onpropertychange",nx)):n==="focusout"&&b0()}function m1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Gu(Za)}function g1(n,e){if(n==="click")return Gu(e)}function v1(n,e){if(n==="input"||n==="change")return Gu(e)}function _1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ii=typeof Object.is=="function"?Object.is:_1;function Ja(n,e){if(Ii(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Cf.call(e,r)||!Ii(n[r],e[r]))return!1}return!0}function R0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function C0(n,e){var t=R0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=R0(t)}}function ix(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?ix(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function rx(){for(var n=window,e=Jc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Jc(n.document)}return e}function zp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function x1(n){var e=rx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&ix(t.ownerDocument.documentElement,t)){if(i!==null&&zp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=C0(t,s);var o=C0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var y1=dr&&"documentMode"in document&&11>=document.documentMode,io=null,$f=null,Na=null,Kf=!1;function P0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Kf||io==null||io!==Jc(i)||(i=io,"selectionStart"in i&&zp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Na&&Ja(Na,i)||(Na=i,i=ru($f,"onSelect"),0<i.length&&(e=new Up("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=io)))}function Dl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var ro={animationend:Dl("Animation","AnimationEnd"),animationiteration:Dl("Animation","AnimationIteration"),animationstart:Dl("Animation","AnimationStart"),transitionend:Dl("Transition","TransitionEnd")},wh={},sx={};dr&&(sx=document.createElement("div").style,"AnimationEvent"in window||(delete ro.animationend.animation,delete ro.animationiteration.animation,delete ro.animationstart.animation),"TransitionEvent"in window||delete ro.transitionend.transition);function Vu(n){if(wh[n])return wh[n];if(!ro[n])return n;var e=ro[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in sx)return wh[n]=e[t];return n}var ox=Vu("animationend"),ax=Vu("animationiteration"),lx=Vu("animationstart"),cx=Vu("transitionend"),ux=new Map,L0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(n,e){ux.set(n,e),As(e,[n])}for(var Eh=0;Eh<L0.length;Eh++){var Th=L0[Eh],M1=Th.toLowerCase(),S1=Th[0].toUpperCase()+Th.slice(1);Qr(M1,"on"+S1)}Qr(ox,"onAnimationEnd");Qr(ax,"onAnimationIteration");Qr(lx,"onAnimationStart");Qr("dblclick","onDoubleClick");Qr("focusin","onFocus");Qr("focusout","onBlur");Qr(cx,"onTransitionEnd");Mo("onMouseEnter",["mouseout","mouseover"]);Mo("onMouseLeave",["mouseout","mouseover"]);Mo("onPointerEnter",["pointerout","pointerover"]);Mo("onPointerLeave",["pointerout","pointerover"]);As("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));As("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));As("onBeforeInput",["compositionend","keypress","textInput","paste"]);As("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));As("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));As("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ya="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),w1=new Set("cancel close invalid load scroll toggle".split(" ").concat(ya));function I0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,MS(i,e,void 0,n),n.currentTarget=null}function hx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;I0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;I0(r,a,c),s=l}}}if(jc)throw n=Wf,jc=!1,Wf=null,n}function Ct(n,e){var t=e[ed];t===void 0&&(t=e[ed]=new Set);var i=n+"__bubble";t.has(i)||(fx(e,n,2,!1),t.add(i))}function Ah(n,e,t){var i=0;e&&(i|=4),fx(t,n,i,e)}var Ul="_reactListening"+Math.random().toString(36).slice(2);function Qa(n){if(!n[Ul]){n[Ul]=!0,x_.forEach(function(t){t!=="selectionchange"&&(w1.has(t)||Ah(t,!1,n),Ah(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Ul]||(e[Ul]=!0,Ah("selectionchange",!1,e))}}function fx(n,e,t,i){switch(K_(e)){case 1:var r=OS;break;case 4:r=zS;break;default:r=Np}t=r.bind(null,e,t,n),r=void 0,!Vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function bh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=fs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}U_(function(){var c=s,u=Cp(t),h=[];e:{var f=ux.get(n);if(f!==void 0){var d=Up,g=n;switch(n){case"keypress":if(Uc(t)===0)break e;case"keydown":case"keyup":d=jS;break;case"focusin":g="focus",d=yh;break;case"focusout":g="blur",d=yh;break;case"beforeblur":case"afterblur":d=yh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=y0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=HS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=n1;break;case ox:case ax:case lx:d=WS;break;case cx:d=r1;break;case"scroll":d=kS;break;case"wheel":d=o1;break;case"copy":case"cut":case"paste":d=YS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=S0}var x=(e&4)!==0,_=!x&&n==="scroll",p=x?f!==null?f+"Capture":null:f;x=[];for(var m=c,M;m!==null;){M=m;var y=M.stateNode;if(M.tag===5&&y!==null&&(M=y,p!==null&&(y=Ya(m,p),y!=null&&x.push(ja(m,y,M)))),_)break;m=m.return}0<x.length&&(f=new d(f,g,null,t,u),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",f&&t!==Hf&&(g=t.relatedTarget||t.fromElement)&&(fs(g)||g[pr]))break e;if((d||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,d?(g=t.relatedTarget||t.toElement,d=c,g=g?fs(g):null,g!==null&&(_=bs(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(d=null,g=c),d!==g)){if(x=y0,y="onMouseLeave",p="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(x=S0,y="onPointerLeave",p="onPointerEnter",m="pointer"),_=d==null?f:so(d),M=g==null?f:so(g),f=new x(y,m+"leave",d,t,u),f.target=_,f.relatedTarget=M,y=null,fs(u)===c&&(x=new x(p,m+"enter",g,t,u),x.target=M,x.relatedTarget=_,y=x),_=y,d&&g)t:{for(x=d,p=g,m=0,M=x;M;M=Ps(M))m++;for(M=0,y=p;y;y=Ps(y))M++;for(;0<m-M;)x=Ps(x),m--;for(;0<M-m;)p=Ps(p),M--;for(;m--;){if(x===p||p!==null&&x===p.alternate)break t;x=Ps(x),p=Ps(p)}x=null}else x=null;d!==null&&N0(h,f,d,x,!1),g!==null&&_!==null&&N0(h,_,g,x,!0)}}e:{if(f=c?so(c):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var E=d1;else if(T0(f))if(tx)E=v1;else{E=m1;var S=p1}else(d=f.nodeName)&&d.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=g1);if(E&&(E=E(n,c))){ex(h,E,t,u);break e}S&&S(n,f,c),n==="focusout"&&(S=f._wrapperState)&&S.controlled&&f.type==="number"&&Ff(f,"number",f.value)}switch(S=c?so(c):window,n){case"focusin":(T0(S)||S.contentEditable==="true")&&(io=S,$f=c,Na=null);break;case"focusout":Na=$f=io=null;break;case"mousedown":Kf=!0;break;case"contextmenu":case"mouseup":case"dragend":Kf=!1,P0(h,t,u);break;case"selectionchange":if(y1)break;case"keydown":case"keyup":P0(h,t,u)}var v;if(Op)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else no?Q_(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(J_&&t.locale!=="ko"&&(no||w!=="onCompositionStart"?w==="onCompositionEnd"&&no&&(v=Z_()):(Or=u,Dp="value"in Or?Or.value:Or.textContent,no=!0)),S=ru(c,w),0<S.length&&(w=new M0(w,n,null,t,u),h.push({event:w,listeners:S}),v?w.data=v:(v=j_(t),v!==null&&(w.data=v)))),(v=l1?c1(n,t):u1(n,t))&&(c=ru(c,"onBeforeInput"),0<c.length&&(u=new M0("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=v))}hx(h,e)})}function ja(n,e,t){return{instance:n,listener:e,currentTarget:t}}function ru(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ya(n,t),s!=null&&i.unshift(ja(n,s,r)),s=Ya(n,e),s!=null&&i.push(ja(n,s,r))),n=n.return}return i}function Ps(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function N0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Ya(t,s),l!=null&&o.unshift(ja(t,l,a))):r||(l=Ya(t,s),l!=null&&o.push(ja(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var E1=/\r\n?/g,T1=/\u0000|\uFFFD/g;function D0(n){return(typeof n=="string"?n:""+n).replace(E1,`
`).replace(T1,"")}function Fl(n,e,t){if(e=D0(e),D0(n)!==e&&t)throw Error(pe(425))}function su(){}var Zf=null,Jf=null;function Qf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var jf=typeof setTimeout=="function"?setTimeout:void 0,A1=typeof clearTimeout=="function"?clearTimeout:void 0,U0=typeof Promise=="function"?Promise:void 0,b1=typeof queueMicrotask=="function"?queueMicrotask:typeof U0<"u"?function(n){return U0.resolve(null).then(n).catch(R1)}:jf;function R1(n){setTimeout(function(){throw n})}function Rh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ka(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ka(e)}function Wr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function F0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ho=Math.random().toString(36).slice(2),Gi="__reactFiber$"+Ho,el="__reactProps$"+Ho,pr="__reactContainer$"+Ho,ed="__reactEvents$"+Ho,C1="__reactListeners$"+Ho,P1="__reactHandles$"+Ho;function fs(n){var e=n[Gi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[pr]||t[Gi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=F0(n);n!==null;){if(t=n[Gi])return t;n=F0(n)}return e}n=t,t=n.parentNode}return null}function yl(n){return n=n[Gi]||n[pr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function so(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(pe(33))}function Wu(n){return n[el]||null}var td=[],oo=-1;function jr(n){return{current:n}}function Lt(n){0>oo||(n.current=td[oo],td[oo]=null,oo--)}function Rt(n,e){oo++,td[oo]=n.current,n.current=e}var Zr={},Tn=jr(Zr),Wn=jr(!1),_s=Zr;function So(n,e){var t=n.type.contextTypes;if(!t)return Zr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Xn(n){return n=n.childContextTypes,n!=null}function ou(){Lt(Wn),Lt(Tn)}function O0(n,e,t){if(Tn.current!==Zr)throw Error(pe(168));Rt(Tn,e),Rt(Wn,t)}function dx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(pe(108,pS(n)||"Unknown",r));return Vt({},t,i)}function au(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Zr,_s=Tn.current,Rt(Tn,n),Rt(Wn,Wn.current),!0}function z0(n,e,t){var i=n.stateNode;if(!i)throw Error(pe(169));t?(n=dx(n,e,_s),i.__reactInternalMemoizedMergedChildContext=n,Lt(Wn),Lt(Tn),Rt(Tn,n)):Lt(Wn),Rt(Wn,t)}var rr=null,Xu=!1,Ch=!1;function px(n){rr===null?rr=[n]:rr.push(n)}function L1(n){Xu=!0,px(n)}function es(){if(!Ch&&rr!==null){Ch=!0;var n=0,e=St;try{var t=rr;for(St=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}rr=null,Xu=!1}catch(r){throw rr!==null&&(rr=rr.slice(n+1)),k_(Pp,es),r}finally{St=e,Ch=!1}}return null}var ao=[],lo=0,lu=null,cu=0,ci=[],ui=0,xs=null,sr=1,or="";function us(n,e){ao[lo++]=cu,ao[lo++]=lu,lu=n,cu=e}function mx(n,e,t){ci[ui++]=sr,ci[ui++]=or,ci[ui++]=xs,xs=n;var i=sr;n=or;var r=32-Pi(i)-1;i&=~(1<<r),t+=1;var s=32-Pi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,sr=1<<32-Pi(e)+r|t<<r|i,or=s+n}else sr=1<<s|t<<r|i,or=n}function kp(n){n.return!==null&&(us(n,1),mx(n,1,0))}function Bp(n){for(;n===lu;)lu=ao[--lo],ao[lo]=null,cu=ao[--lo],ao[lo]=null;for(;n===xs;)xs=ci[--ui],ci[ui]=null,or=ci[--ui],ci[ui]=null,sr=ci[--ui],ci[ui]=null}var ti=null,jn=null,Ut=!1,Ai=null;function gx(n,e){var t=fi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function k0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ti=n,jn=Wr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ti=n,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=xs!==null?{id:sr,overflow:or}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=fi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ti=n,jn=null,!0):!1;default:return!1}}function nd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function id(n){if(Ut){var e=jn;if(e){var t=e;if(!k0(n,e)){if(nd(n))throw Error(pe(418));e=Wr(t.nextSibling);var i=ti;e&&k0(n,e)?gx(i,t):(n.flags=n.flags&-4097|2,Ut=!1,ti=n)}}else{if(nd(n))throw Error(pe(418));n.flags=n.flags&-4097|2,Ut=!1,ti=n}}}function B0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ti=n}function Ol(n){if(n!==ti)return!1;if(!Ut)return B0(n),Ut=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Qf(n.type,n.memoizedProps)),e&&(e=jn)){if(nd(n))throw vx(),Error(pe(418));for(;e;)gx(n,e),e=Wr(e.nextSibling)}if(B0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(pe(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){jn=Wr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}jn=null}}else jn=ti?Wr(n.stateNode.nextSibling):null;return!0}function vx(){for(var n=jn;n;)n=Wr(n.nextSibling)}function wo(){jn=ti=null,Ut=!1}function Hp(n){Ai===null?Ai=[n]:Ai.push(n)}var I1=vr.ReactCurrentBatchConfig;function Qo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(pe(309));var i=t.stateNode}if(!i)throw Error(pe(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(pe(284));if(!t._owner)throw Error(pe(290,n))}return n}function zl(n,e){throw n=Object.prototype.toString.call(e),Error(pe(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function H0(n){var e=n._init;return e(n._payload)}function _x(n){function e(p,m){if(n){var M=p.deletions;M===null?(p.deletions=[m],p.flags|=16):M.push(m)}}function t(p,m){if(!n)return null;for(;m!==null;)e(p,m),m=m.sibling;return null}function i(p,m){for(p=new Map;m!==null;)m.key!==null?p.set(m.key,m):p.set(m.index,m),m=m.sibling;return p}function r(p,m){return p=$r(p,m),p.index=0,p.sibling=null,p}function s(p,m,M){return p.index=M,n?(M=p.alternate,M!==null?(M=M.index,M<m?(p.flags|=2,m):M):(p.flags|=2,m)):(p.flags|=1048576,m)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,m,M,y){return m===null||m.tag!==6?(m=Fh(M,p.mode,y),m.return=p,m):(m=r(m,M),m.return=p,m)}function l(p,m,M,y){var E=M.type;return E===to?u(p,m,M.props.children,y,M.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Rr&&H0(E)===m.type)?(y=r(m,M.props),y.ref=Qo(p,m,M),y.return=p,y):(y=Gc(M.type,M.key,M.props,null,p.mode,y),y.ref=Qo(p,m,M),y.return=p,y)}function c(p,m,M,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==M.containerInfo||m.stateNode.implementation!==M.implementation?(m=Oh(M,p.mode,y),m.return=p,m):(m=r(m,M.children||[]),m.return=p,m)}function u(p,m,M,y,E){return m===null||m.tag!==7?(m=gs(M,p.mode,y,E),m.return=p,m):(m=r(m,M),m.return=p,m)}function h(p,m,M){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Fh(""+m,p.mode,M),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case bl:return M=Gc(m.type,m.key,m.props,null,p.mode,M),M.ref=Qo(p,null,m),M.return=p,M;case eo:return m=Oh(m,p.mode,M),m.return=p,m;case Rr:var y=m._init;return h(p,y(m._payload),M)}if(_a(m)||qo(m))return m=gs(m,p.mode,M,null),m.return=p,m;zl(p,m)}return null}function f(p,m,M,y){var E=m!==null?m.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return E!==null?null:a(p,m,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case bl:return M.key===E?l(p,m,M,y):null;case eo:return M.key===E?c(p,m,M,y):null;case Rr:return E=M._init,f(p,m,E(M._payload),y)}if(_a(M)||qo(M))return E!==null?null:u(p,m,M,y,null);zl(p,M)}return null}function d(p,m,M,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(M)||null,a(m,p,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case bl:return p=p.get(y.key===null?M:y.key)||null,l(m,p,y,E);case eo:return p=p.get(y.key===null?M:y.key)||null,c(m,p,y,E);case Rr:var S=y._init;return d(p,m,M,S(y._payload),E)}if(_a(y)||qo(y))return p=p.get(M)||null,u(m,p,y,E,null);zl(m,y)}return null}function g(p,m,M,y){for(var E=null,S=null,v=m,w=m=0,R=null;v!==null&&w<M.length;w++){v.index>w?(R=v,v=null):R=v.sibling;var T=f(p,v,M[w],y);if(T===null){v===null&&(v=R);break}n&&v&&T.alternate===null&&e(p,v),m=s(T,m,w),S===null?E=T:S.sibling=T,S=T,v=R}if(w===M.length)return t(p,v),Ut&&us(p,w),E;if(v===null){for(;w<M.length;w++)v=h(p,M[w],y),v!==null&&(m=s(v,m,w),S===null?E=v:S.sibling=v,S=v);return Ut&&us(p,w),E}for(v=i(p,v);w<M.length;w++)R=d(v,p,w,M[w],y),R!==null&&(n&&R.alternate!==null&&v.delete(R.key===null?w:R.key),m=s(R,m,w),S===null?E=R:S.sibling=R,S=R);return n&&v.forEach(function(C){return e(p,C)}),Ut&&us(p,w),E}function x(p,m,M,y){var E=qo(M);if(typeof E!="function")throw Error(pe(150));if(M=E.call(M),M==null)throw Error(pe(151));for(var S=E=null,v=m,w=m=0,R=null,T=M.next();v!==null&&!T.done;w++,T=M.next()){v.index>w?(R=v,v=null):R=v.sibling;var C=f(p,v,T.value,y);if(C===null){v===null&&(v=R);break}n&&v&&C.alternate===null&&e(p,v),m=s(C,m,w),S===null?E=C:S.sibling=C,S=C,v=R}if(T.done)return t(p,v),Ut&&us(p,w),E;if(v===null){for(;!T.done;w++,T=M.next())T=h(p,T.value,y),T!==null&&(m=s(T,m,w),S===null?E=T:S.sibling=T,S=T);return Ut&&us(p,w),E}for(v=i(p,v);!T.done;w++,T=M.next())T=d(v,p,w,T.value,y),T!==null&&(n&&T.alternate!==null&&v.delete(T.key===null?w:T.key),m=s(T,m,w),S===null?E=T:S.sibling=T,S=T);return n&&v.forEach(function(I){return e(p,I)}),Ut&&us(p,w),E}function _(p,m,M,y){if(typeof M=="object"&&M!==null&&M.type===to&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case bl:e:{for(var E=M.key,S=m;S!==null;){if(S.key===E){if(E=M.type,E===to){if(S.tag===7){t(p,S.sibling),m=r(S,M.props.children),m.return=p,p=m;break e}}else if(S.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Rr&&H0(E)===S.type){t(p,S.sibling),m=r(S,M.props),m.ref=Qo(p,S,M),m.return=p,p=m;break e}t(p,S);break}else e(p,S);S=S.sibling}M.type===to?(m=gs(M.props.children,p.mode,y,M.key),m.return=p,p=m):(y=Gc(M.type,M.key,M.props,null,p.mode,y),y.ref=Qo(p,m,M),y.return=p,p=y)}return o(p);case eo:e:{for(S=M.key;m!==null;){if(m.key===S)if(m.tag===4&&m.stateNode.containerInfo===M.containerInfo&&m.stateNode.implementation===M.implementation){t(p,m.sibling),m=r(m,M.children||[]),m.return=p,p=m;break e}else{t(p,m);break}else e(p,m);m=m.sibling}m=Oh(M,p.mode,y),m.return=p,p=m}return o(p);case Rr:return S=M._init,_(p,m,S(M._payload),y)}if(_a(M))return g(p,m,M,y);if(qo(M))return x(p,m,M,y);zl(p,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,m!==null&&m.tag===6?(t(p,m.sibling),m=r(m,M),m.return=p,p=m):(t(p,m),m=Fh(M,p.mode,y),m.return=p,p=m),o(p)):t(p,m)}return _}var Eo=_x(!0),xx=_x(!1),uu=jr(null),hu=null,co=null,Gp=null;function Vp(){Gp=co=hu=null}function Wp(n){var e=uu.current;Lt(uu),n._currentValue=e}function rd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function vo(n,e){hu=n,Gp=co=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Gn=!0),n.firstContext=null)}function pi(n){var e=n._currentValue;if(Gp!==n)if(n={context:n,memoizedValue:e,next:null},co===null){if(hu===null)throw Error(pe(308));co=n,hu.dependencies={lanes:0,firstContext:n}}else co=co.next=n;return e}var ds=null;function Xp(n){ds===null?ds=[n]:ds.push(n)}function yx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Xp(e)):(t.next=r.next,r.next=t),e.interleaved=t,mr(n,i)}function mr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Cr=!1;function Yp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Mx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Xr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,gt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,mr(n,t)}return r=i.interleaved,r===null?(e.next=e,Xp(i)):(e.next=r.next,r.next=e),i.interleaved=e,mr(n,t)}function Fc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Lp(n,t)}}function G0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function fu(n,e,t,i){var r=n.updateQueue;Cr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,d=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,x=a;switch(f=e,d=t,x.tag){case 1:if(g=x.payload,typeof g=="function"){h=g.call(d,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,f=typeof g=="function"?g.call(d,h,f):g,f==null)break e;h=Vt({},h,f);break e;case 2:Cr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else d={eventTime:d,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=d,l=h):u=u.next=d,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ms|=o,n.lanes=o,n.memoizedState=h}}function V0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(pe(191,r));r.call(i)}}}var Ml={},Xi=jr(Ml),tl=jr(Ml),nl=jr(Ml);function ps(n){if(n===Ml)throw Error(pe(174));return n}function qp(n,e){switch(Rt(nl,e),Rt(tl,n),Rt(Xi,Ml),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:zf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=zf(e,n)}Lt(Xi),Rt(Xi,e)}function To(){Lt(Xi),Lt(tl),Lt(nl)}function Sx(n){ps(nl.current);var e=ps(Xi.current),t=zf(e,n.type);e!==t&&(Rt(tl,n),Rt(Xi,t))}function $p(n){tl.current===n&&(Lt(Xi),Lt(tl))}var kt=jr(0);function du(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ph=[];function Kp(){for(var n=0;n<Ph.length;n++)Ph[n]._workInProgressVersionPrimary=null;Ph.length=0}var Oc=vr.ReactCurrentDispatcher,Lh=vr.ReactCurrentBatchConfig,ys=0,Gt=null,Qt=null,an=null,pu=!1,Da=!1,il=0,N1=0;function _n(){throw Error(pe(321))}function Zp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ii(n[t],e[t]))return!1;return!0}function Jp(n,e,t,i,r,s){if(ys=s,Gt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Oc.current=n===null||n.memoizedState===null?O1:z1,n=t(i,r),Da){s=0;do{if(Da=!1,il=0,25<=s)throw Error(pe(301));s+=1,an=Qt=null,e.updateQueue=null,Oc.current=k1,n=t(i,r)}while(Da)}if(Oc.current=mu,e=Qt!==null&&Qt.next!==null,ys=0,an=Qt=Gt=null,pu=!1,e)throw Error(pe(300));return n}function Qp(){var n=il!==0;return il=0,n}function Bi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Gt.memoizedState=an=n:an=an.next=n,an}function mi(){if(Qt===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=Qt.next;var e=an===null?Gt.memoizedState:an.next;if(e!==null)an=e,Qt=n;else{if(n===null)throw Error(pe(310));Qt=n,n={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},an===null?Gt.memoizedState=an=n:an=an.next=n}return an}function rl(n,e){return typeof e=="function"?e(n):e}function Ih(n){var e=mi(),t=e.queue;if(t===null)throw Error(pe(311));t.lastRenderedReducer=n;var i=Qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((ys&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Gt.lanes|=u,Ms|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Ii(i,e.memoizedState)||(Gn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Gt.lanes|=s,Ms|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Nh(n){var e=mi(),t=e.queue;if(t===null)throw Error(pe(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ii(s,e.memoizedState)||(Gn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function wx(){}function Ex(n,e){var t=Gt,i=mi(),r=e(),s=!Ii(i.memoizedState,r);if(s&&(i.memoizedState=r,Gn=!0),i=i.queue,jp(bx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||an!==null&&an.memoizedState.tag&1){if(t.flags|=2048,sl(9,Ax.bind(null,t,i,r,e),void 0,null),ln===null)throw Error(pe(349));ys&30||Tx(t,e,r)}return r}function Tx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Gt.updateQueue,e===null?(e={lastEffect:null,stores:null},Gt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Ax(n,e,t,i){e.value=t,e.getSnapshot=i,Rx(e)&&Cx(n)}function bx(n,e,t){return t(function(){Rx(e)&&Cx(n)})}function Rx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ii(n,t)}catch{return!0}}function Cx(n){var e=mr(n,1);e!==null&&Li(e,n,1,-1)}function W0(n){var e=Bi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:rl,lastRenderedState:n},e.queue=n,n=n.dispatch=F1.bind(null,Gt,n),[e.memoizedState,n]}function sl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Gt.updateQueue,e===null?(e={lastEffect:null,stores:null},Gt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Px(){return mi().memoizedState}function zc(n,e,t,i){var r=Bi();Gt.flags|=n,r.memoizedState=sl(1|e,t,void 0,i===void 0?null:i)}function Yu(n,e,t,i){var r=mi();i=i===void 0?null:i;var s=void 0;if(Qt!==null){var o=Qt.memoizedState;if(s=o.destroy,i!==null&&Zp(i,o.deps)){r.memoizedState=sl(e,t,s,i);return}}Gt.flags|=n,r.memoizedState=sl(1|e,t,s,i)}function X0(n,e){return zc(8390656,8,n,e)}function jp(n,e){return Yu(2048,8,n,e)}function Lx(n,e){return Yu(4,2,n,e)}function Ix(n,e){return Yu(4,4,n,e)}function Nx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Dx(n,e,t){return t=t!=null?t.concat([n]):null,Yu(4,4,Nx.bind(null,e,n),t)}function em(){}function Ux(n,e){var t=mi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Zp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Fx(n,e){var t=mi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Zp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Ox(n,e,t){return ys&21?(Ii(t,e)||(t=G_(),Gt.lanes|=t,Ms|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Gn=!0),n.memoizedState=t)}function D1(n,e){var t=St;St=t!==0&&4>t?t:4,n(!0);var i=Lh.transition;Lh.transition={};try{n(!1),e()}finally{St=t,Lh.transition=i}}function zx(){return mi().memoizedState}function U1(n,e,t){var i=qr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},kx(n))Bx(e,t);else if(t=yx(n,e,t,i),t!==null){var r=Dn();Li(t,n,i,r),Hx(t,e,i)}}function F1(n,e,t){var i=qr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(kx(n))Bx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ii(a,o)){var l=e.interleaved;l===null?(r.next=r,Xp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=yx(n,e,r,i),t!==null&&(r=Dn(),Li(t,n,i,r),Hx(t,e,i))}}function kx(n){var e=n.alternate;return n===Gt||e!==null&&e===Gt}function Bx(n,e){Da=pu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Hx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Lp(n,t)}}var mu={readContext:pi,useCallback:_n,useContext:_n,useEffect:_n,useImperativeHandle:_n,useInsertionEffect:_n,useLayoutEffect:_n,useMemo:_n,useReducer:_n,useRef:_n,useState:_n,useDebugValue:_n,useDeferredValue:_n,useTransition:_n,useMutableSource:_n,useSyncExternalStore:_n,useId:_n,unstable_isNewReconciler:!1},O1={readContext:pi,useCallback:function(n,e){return Bi().memoizedState=[n,e===void 0?null:e],n},useContext:pi,useEffect:X0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,zc(4194308,4,Nx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return zc(4194308,4,n,e)},useInsertionEffect:function(n,e){return zc(4,2,n,e)},useMemo:function(n,e){var t=Bi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Bi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=U1.bind(null,Gt,n),[i.memoizedState,n]},useRef:function(n){var e=Bi();return n={current:n},e.memoizedState=n},useState:W0,useDebugValue:em,useDeferredValue:function(n){return Bi().memoizedState=n},useTransition:function(){var n=W0(!1),e=n[0];return n=D1.bind(null,n[1]),Bi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Gt,r=Bi();if(Ut){if(t===void 0)throw Error(pe(407));t=t()}else{if(t=e(),ln===null)throw Error(pe(349));ys&30||Tx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,X0(bx.bind(null,i,s,n),[n]),i.flags|=2048,sl(9,Ax.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Bi(),e=ln.identifierPrefix;if(Ut){var t=or,i=sr;t=(i&~(1<<32-Pi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=il++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=N1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},z1={readContext:pi,useCallback:Ux,useContext:pi,useEffect:jp,useImperativeHandle:Dx,useInsertionEffect:Lx,useLayoutEffect:Ix,useMemo:Fx,useReducer:Ih,useRef:Px,useState:function(){return Ih(rl)},useDebugValue:em,useDeferredValue:function(n){var e=mi();return Ox(e,Qt.memoizedState,n)},useTransition:function(){var n=Ih(rl)[0],e=mi().memoizedState;return[n,e]},useMutableSource:wx,useSyncExternalStore:Ex,useId:zx,unstable_isNewReconciler:!1},k1={readContext:pi,useCallback:Ux,useContext:pi,useEffect:jp,useImperativeHandle:Dx,useInsertionEffect:Lx,useLayoutEffect:Ix,useMemo:Fx,useReducer:Nh,useRef:Px,useState:function(){return Nh(rl)},useDebugValue:em,useDeferredValue:function(n){var e=mi();return Qt===null?e.memoizedState=n:Ox(e,Qt.memoizedState,n)},useTransition:function(){var n=Nh(rl)[0],e=mi().memoizedState;return[n,e]},useMutableSource:wx,useSyncExternalStore:Ex,useId:zx,unstable_isNewReconciler:!1};function Ei(n,e){if(n&&n.defaultProps){e=Vt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function sd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Vt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var qu={isMounted:function(n){return(n=n._reactInternals)?bs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=qr(n),s=cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Xr(n,s,r),e!==null&&(Li(e,n,r,i),Fc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=qr(n),s=cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Xr(n,s,r),e!==null&&(Li(e,n,r,i),Fc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Dn(),i=qr(n),r=cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Xr(n,r,i),e!==null&&(Li(e,n,i,t),Fc(e,n,i))}};function Y0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ja(t,i)||!Ja(r,s):!0}function Gx(n,e,t){var i=!1,r=Zr,s=e.contextType;return typeof s=="object"&&s!==null?s=pi(s):(r=Xn(e)?_s:Tn.current,i=e.contextTypes,s=(i=i!=null)?So(n,r):Zr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=qu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function q0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&qu.enqueueReplaceState(e,e.state,null)}function od(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Yp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=pi(s):(s=Xn(e)?_s:Tn.current,r.context=So(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(sd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&qu.enqueueReplaceState(r,r.state,null),fu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Ao(n,e){try{var t="",i=e;do t+=dS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Dh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function ad(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var B1=typeof WeakMap=="function"?WeakMap:Map;function Vx(n,e,t){t=cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){vu||(vu=!0,vd=i),ad(n,e)},t}function Wx(n,e,t){t=cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){ad(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){ad(n,e),typeof i!="function"&&(Yr===null?Yr=new Set([this]):Yr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function $0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new B1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=ew.bind(null,n,e,t),e.then(n,n))}function K0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Z0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=cr(-1,1),e.tag=2,Xr(t,e,1))),t.lanes|=1),n)}var H1=vr.ReactCurrentOwner,Gn=!1;function Ln(n,e,t,i){e.child=n===null?xx(e,null,t,i):Eo(e,n.child,t,i)}function J0(n,e,t,i,r){t=t.render;var s=e.ref;return vo(e,r),i=Jp(n,e,t,i,s,r),t=Qp(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,gr(n,e,r)):(Ut&&t&&kp(e),e.flags|=1,Ln(n,e,i,r),e.child)}function Q0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!lm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Xx(n,e,s,i,r)):(n=Gc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ja,t(o,i)&&n.ref===e.ref)return gr(n,e,r)}return e.flags|=1,n=$r(s,i),n.ref=e.ref,n.return=e,e.child=n}function Xx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ja(s,i)&&n.ref===e.ref)if(Gn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Gn=!0);else return e.lanes=n.lanes,gr(n,e,r)}return ld(n,e,t,i,r)}function Yx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(ho,Jn),Jn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Rt(ho,Jn),Jn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Rt(ho,Jn),Jn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Rt(ho,Jn),Jn|=i;return Ln(n,e,r,t),e.child}function qx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ld(n,e,t,i,r){var s=Xn(t)?_s:Tn.current;return s=So(e,s),vo(e,r),t=Jp(n,e,t,i,s,r),i=Qp(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,gr(n,e,r)):(Ut&&i&&kp(e),e.flags|=1,Ln(n,e,t,r),e.child)}function j0(n,e,t,i,r){if(Xn(t)){var s=!0;au(e)}else s=!1;if(vo(e,r),e.stateNode===null)kc(n,e),Gx(e,t,i),od(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=pi(c):(c=Xn(t)?_s:Tn.current,c=So(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&q0(e,o,i,c),Cr=!1;var f=e.memoizedState;o.state=f,fu(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Wn.current||Cr?(typeof u=="function"&&(sd(e,t,u,i),l=e.memoizedState),(a=Cr||Y0(e,t,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Mx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ei(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=pi(l):(l=Xn(t)?_s:Tn.current,l=So(e,l));var d=t.getDerivedStateFromProps;(u=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&q0(e,o,i,l),Cr=!1,f=e.memoizedState,o.state=f,fu(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||Wn.current||Cr?(typeof d=="function"&&(sd(e,t,d,i),g=e.memoizedState),(c=Cr||Y0(e,t,c,i,f,g,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return cd(n,e,t,i,s,r)}function cd(n,e,t,i,r,s){qx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&z0(e,t,!1),gr(n,e,s);i=e.stateNode,H1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Eo(e,n.child,null,s),e.child=Eo(e,null,a,s)):Ln(n,e,a,s),e.memoizedState=i.state,r&&z0(e,t,!0),e.child}function $x(n){var e=n.stateNode;e.pendingContext?O0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&O0(n,e.context,!1),qp(n,e.containerInfo)}function eg(n,e,t,i,r){return wo(),Hp(r),e.flags|=256,Ln(n,e,t,i),e.child}var ud={dehydrated:null,treeContext:null,retryLane:0};function hd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Kx(n,e,t){var i=e.pendingProps,r=kt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Rt(kt,r&1),n===null)return id(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Zu(o,i,0,null),n=gs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=hd(t),e.memoizedState=ud,n):tm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return G1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=$r(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=$r(a,s):(s=gs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?hd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=ud,i}return s=n.child,n=s.sibling,i=$r(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function tm(n,e){return e=Zu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function kl(n,e,t,i){return i!==null&&Hp(i),Eo(e,n.child,null,t),n=tm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function G1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Dh(Error(pe(422))),kl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Zu({mode:"visible",children:i.children},r,0,null),s=gs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Eo(e,n.child,null,o),e.child.memoizedState=hd(o),e.memoizedState=ud,s);if(!(e.mode&1))return kl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(pe(419)),i=Dh(s,i,void 0),kl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Gn||a){if(i=ln,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,mr(n,r),Li(i,n,r,-1))}return am(),i=Dh(Error(pe(421))),kl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=tw.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,jn=Wr(r.nextSibling),ti=e,Ut=!0,Ai=null,n!==null&&(ci[ui++]=sr,ci[ui++]=or,ci[ui++]=xs,sr=n.id,or=n.overflow,xs=e),e=tm(e,i.children),e.flags|=4096,e)}function tg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),rd(n.return,e,t)}function Uh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Zx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Ln(n,e,i.children,t),i=kt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&tg(n,t,e);else if(n.tag===19)tg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Rt(kt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&du(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Uh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&du(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Uh(e,!0,t,null,s);break;case"together":Uh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function kc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function gr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ms|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(pe(153));if(e.child!==null){for(n=e.child,t=$r(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=$r(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function V1(n,e,t){switch(e.tag){case 3:$x(e),wo();break;case 5:Sx(e);break;case 1:Xn(e.type)&&au(e);break;case 4:qp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(uu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(kt,kt.current&1),e.flags|=128,null):t&e.child.childLanes?Kx(n,e,t):(Rt(kt,kt.current&1),n=gr(n,e,t),n!==null?n.sibling:null);Rt(kt,kt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Zx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(kt,kt.current),i)break;return null;case 22:case 23:return e.lanes=0,Yx(n,e,t)}return gr(n,e,t)}var Jx,fd,Qx,jx;Jx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};fd=function(){};Qx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ps(Xi.current);var s=null;switch(t){case"input":r=Df(n,r),i=Df(n,i),s=[];break;case"select":r=Vt({},r,{value:void 0}),i=Vt({},i,{value:void 0}),s=[];break;case"textarea":r=Of(n,r),i=Of(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=su)}kf(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Wa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Wa.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ct("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};jx=function(n,e,t,i){t!==i&&(e.flags|=4)};function jo(n,e){if(!Ut)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function xn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function W1(n,e,t){var i=e.pendingProps;switch(Bp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(e),null;case 1:return Xn(e.type)&&ou(),xn(e),null;case 3:return i=e.stateNode,To(),Lt(Wn),Lt(Tn),Kp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Ol(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ai!==null&&(yd(Ai),Ai=null))),fd(n,e),xn(e),null;case 5:$p(e);var r=ps(nl.current);if(t=e.type,n!==null&&e.stateNode!=null)Qx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(pe(166));return xn(e),null}if(n=ps(Xi.current),Ol(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Gi]=e,i[el]=s,n=(e.mode&1)!==0,t){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<ya.length;r++)Ct(ya[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":u0(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":f0(i,s),Ct("invalid",i)}kf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Fl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Fl(i.textContent,a,n),r=["children",""+a]):Wa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ct("scroll",i)}switch(t){case"input":Rl(i),h0(i,s,!0);break;case"textarea":Rl(i),d0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=su)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=b_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Gi]=e,n[el]=i,Jx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Bf(t,i),t){case"dialog":Ct("cancel",n),Ct("close",n),r=i;break;case"iframe":case"object":case"embed":Ct("load",n),r=i;break;case"video":case"audio":for(r=0;r<ya.length;r++)Ct(ya[r],n);r=i;break;case"source":Ct("error",n),r=i;break;case"img":case"image":case"link":Ct("error",n),Ct("load",n),r=i;break;case"details":Ct("toggle",n),r=i;break;case"input":u0(n,i),r=Df(n,i),Ct("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Vt({},i,{value:void 0}),Ct("invalid",n);break;case"textarea":f0(n,i),r=Of(n,i),Ct("invalid",n);break;default:r=i}kf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?P_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&R_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Xa(n,l):typeof l=="number"&&Xa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Wa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ct("scroll",n):l!=null&&Tp(n,s,l,o))}switch(t){case"input":Rl(n),h0(n,i,!1);break;case"textarea":Rl(n),d0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Kr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?fo(n,!!i.multiple,s,!1):i.defaultValue!=null&&fo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=su)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return xn(e),null;case 6:if(n&&e.stateNode!=null)jx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(pe(166));if(t=ps(nl.current),ps(Xi.current),Ol(e)){if(i=e.stateNode,t=e.memoizedProps,i[Gi]=e,(s=i.nodeValue!==t)&&(n=ti,n!==null))switch(n.tag){case 3:Fl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Fl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Gi]=e,e.stateNode=i}return xn(e),null;case 13:if(Lt(kt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ut&&jn!==null&&e.mode&1&&!(e.flags&128))vx(),wo(),e.flags|=98560,s=!1;else if(s=Ol(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(pe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(pe(317));s[Gi]=e}else wo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;xn(e),s=!1}else Ai!==null&&(yd(Ai),Ai=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||kt.current&1?en===0&&(en=3):am())),e.updateQueue!==null&&(e.flags|=4),xn(e),null);case 4:return To(),fd(n,e),n===null&&Qa(e.stateNode.containerInfo),xn(e),null;case 10:return Wp(e.type._context),xn(e),null;case 17:return Xn(e.type)&&ou(),xn(e),null;case 19:if(Lt(kt),s=e.memoizedState,s===null)return xn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)jo(s,!1);else{if(en!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=du(n),o!==null){for(e.flags|=128,jo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Rt(kt,kt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Yt()>bo&&(e.flags|=128,i=!0,jo(s,!1),e.lanes=4194304)}else{if(!i)if(n=du(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),jo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ut)return xn(e),null}else 2*Yt()-s.renderingStartTime>bo&&t!==1073741824&&(e.flags|=128,i=!0,jo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Yt(),e.sibling=null,t=kt.current,Rt(kt,i?t&1|2:t&1),e):(xn(e),null);case 22:case 23:return om(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Jn&1073741824&&(xn(e),e.subtreeFlags&6&&(e.flags|=8192)):xn(e),null;case 24:return null;case 25:return null}throw Error(pe(156,e.tag))}function X1(n,e){switch(Bp(e),e.tag){case 1:return Xn(e.type)&&ou(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return To(),Lt(Wn),Lt(Tn),Kp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return $p(e),null;case 13:if(Lt(kt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(pe(340));wo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Lt(kt),null;case 4:return To(),null;case 10:return Wp(e.type._context),null;case 22:case 23:return om(),null;case 24:return null;default:return null}}var Bl=!1,Sn=!1,Y1=typeof WeakSet=="function"?WeakSet:Set,De=null;function uo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Wt(n,e,i)}else t.current=null}function dd(n,e,t){try{t()}catch(i){Wt(n,e,i)}}var ng=!1;function q1(n,e){if(Zf=nu,n=rx(),zp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var d;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(d=h.firstChild)!==null;)f=h,h=d;for(;;){if(h===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(d=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Jf={focusedElem:n,selectionRange:t},nu=!1,De=e;De!==null;)if(e=De,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,De=n;else for(;De!==null;){e=De;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,_=g.memoizedState,p=e.stateNode,m=p.getSnapshotBeforeUpdate(e.elementType===e.type?x:Ei(e.type,x),_);p.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(pe(163))}}catch(y){Wt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,De=n;break}De=e.return}return g=ng,ng=!1,g}function Ua(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&dd(e,t,s)}r=r.next}while(r!==i)}}function $u(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function pd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function ey(n){var e=n.alternate;e!==null&&(n.alternate=null,ey(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Gi],delete e[el],delete e[ed],delete e[C1],delete e[P1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ty(n){return n.tag===5||n.tag===3||n.tag===4}function ig(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||ty(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function md(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=su));else if(i!==4&&(n=n.child,n!==null))for(md(n,e,t),n=n.sibling;n!==null;)md(n,e,t),n=n.sibling}function gd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(gd(n,e,t),n=n.sibling;n!==null;)gd(n,e,t),n=n.sibling}var un=null,Ti=!1;function Mr(n,e,t){for(t=t.child;t!==null;)ny(n,e,t),t=t.sibling}function ny(n,e,t){if(Wi&&typeof Wi.onCommitFiberUnmount=="function")try{Wi.onCommitFiberUnmount(Bu,t)}catch{}switch(t.tag){case 5:Sn||uo(t,e);case 6:var i=un,r=Ti;un=null,Mr(n,e,t),un=i,Ti=r,un!==null&&(Ti?(n=un,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):un.removeChild(t.stateNode));break;case 18:un!==null&&(Ti?(n=un,t=t.stateNode,n.nodeType===8?Rh(n.parentNode,t):n.nodeType===1&&Rh(n,t),Ka(n)):Rh(un,t.stateNode));break;case 4:i=un,r=Ti,un=t.stateNode.containerInfo,Ti=!0,Mr(n,e,t),un=i,Ti=r;break;case 0:case 11:case 14:case 15:if(!Sn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&dd(t,e,o),r=r.next}while(r!==i)}Mr(n,e,t);break;case 1:if(!Sn&&(uo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Wt(t,e,a)}Mr(n,e,t);break;case 21:Mr(n,e,t);break;case 22:t.mode&1?(Sn=(i=Sn)||t.memoizedState!==null,Mr(n,e,t),Sn=i):Mr(n,e,t);break;default:Mr(n,e,t)}}function rg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Y1),e.forEach(function(i){var r=nw.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function yi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:un=a.stateNode,Ti=!1;break e;case 3:un=a.stateNode.containerInfo,Ti=!0;break e;case 4:un=a.stateNode.containerInfo,Ti=!0;break e}a=a.return}if(un===null)throw Error(pe(160));ny(s,o,r),un=null,Ti=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Wt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)iy(e,n),e=e.sibling}function iy(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(e,n),Ui(n),i&4){try{Ua(3,n,n.return),$u(3,n)}catch(x){Wt(n,n.return,x)}try{Ua(5,n,n.return)}catch(x){Wt(n,n.return,x)}}break;case 1:yi(e,n),Ui(n),i&512&&t!==null&&uo(t,t.return);break;case 5:if(yi(e,n),Ui(n),i&512&&t!==null&&uo(t,t.return),n.flags&32){var r=n.stateNode;try{Xa(r,"")}catch(x){Wt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&T_(r,s),Bf(a,o);var c=Bf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?P_(r,h):u==="dangerouslySetInnerHTML"?R_(r,h):u==="children"?Xa(r,h):Tp(r,u,h,c)}switch(a){case"input":Uf(r,s);break;case"textarea":A_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?fo(r,!!s.multiple,d,!1):f!==!!s.multiple&&(s.defaultValue!=null?fo(r,!!s.multiple,s.defaultValue,!0):fo(r,!!s.multiple,s.multiple?[]:"",!1))}r[el]=s}catch(x){Wt(n,n.return,x)}}break;case 6:if(yi(e,n),Ui(n),i&4){if(n.stateNode===null)throw Error(pe(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Wt(n,n.return,x)}}break;case 3:if(yi(e,n),Ui(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ka(e.containerInfo)}catch(x){Wt(n,n.return,x)}break;case 4:yi(e,n),Ui(n);break;case 13:yi(e,n),Ui(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(rm=Yt())),i&4&&rg(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Sn=(c=Sn)||u,yi(e,n),Sn=c):yi(e,n),Ui(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(De=n,u=n.child;u!==null;){for(h=De=u;De!==null;){switch(f=De,d=f.child,f.tag){case 0:case 11:case 14:case 15:Ua(4,f,f.return);break;case 1:uo(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){Wt(i,t,x)}}break;case 5:uo(f,f.return);break;case 22:if(f.memoizedState!==null){og(h);continue}}d!==null?(d.return=f,De=d):og(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=C_("display",o))}catch(x){Wt(n,n.return,x)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(x){Wt(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:yi(e,n),Ui(n),i&4&&rg(n);break;case 21:break;default:yi(e,n),Ui(n)}}function Ui(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(ty(t)){var i=t;break e}t=t.return}throw Error(pe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Xa(r,""),i.flags&=-33);var s=ig(n);gd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=ig(n);md(n,a,o);break;default:throw Error(pe(161))}}catch(l){Wt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function $1(n,e,t){De=n,ry(n)}function ry(n,e,t){for(var i=(n.mode&1)!==0;De!==null;){var r=De,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Bl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Sn;a=Bl;var c=Sn;if(Bl=o,(Sn=l)&&!c)for(De=r;De!==null;)o=De,l=o.child,o.tag===22&&o.memoizedState!==null?ag(r):l!==null?(l.return=o,De=l):ag(r);for(;s!==null;)De=s,ry(s),s=s.sibling;De=r,Bl=a,Sn=c}sg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,De=s):sg(n)}}function sg(n){for(;De!==null;){var e=De;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Sn||$u(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Sn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ei(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&V0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}V0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&Ka(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(pe(163))}Sn||e.flags&512&&pd(e)}catch(f){Wt(e,e.return,f)}}if(e===n){De=null;break}if(t=e.sibling,t!==null){t.return=e.return,De=t;break}De=e.return}}function og(n){for(;De!==null;){var e=De;if(e===n){De=null;break}var t=e.sibling;if(t!==null){t.return=e.return,De=t;break}De=e.return}}function ag(n){for(;De!==null;){var e=De;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{$u(4,e)}catch(l){Wt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Wt(e,r,l)}}var s=e.return;try{pd(e)}catch(l){Wt(e,s,l)}break;case 5:var o=e.return;try{pd(e)}catch(l){Wt(e,o,l)}}}catch(l){Wt(e,e.return,l)}if(e===n){De=null;break}var a=e.sibling;if(a!==null){a.return=e.return,De=a;break}De=e.return}}var K1=Math.ceil,gu=vr.ReactCurrentDispatcher,nm=vr.ReactCurrentOwner,di=vr.ReactCurrentBatchConfig,gt=0,ln=null,Jt=null,fn=0,Jn=0,ho=jr(0),en=0,ol=null,Ms=0,Ku=0,im=0,Fa=null,Hn=null,rm=0,bo=1/0,ir=null,vu=!1,vd=null,Yr=null,Hl=!1,zr=null,_u=0,Oa=0,_d=null,Bc=-1,Hc=0;function Dn(){return gt&6?Yt():Bc!==-1?Bc:Bc=Yt()}function qr(n){return n.mode&1?gt&2&&fn!==0?fn&-fn:I1.transition!==null?(Hc===0&&(Hc=G_()),Hc):(n=St,n!==0||(n=window.event,n=n===void 0?16:K_(n.type)),n):1}function Li(n,e,t,i){if(50<Oa)throw Oa=0,_d=null,Error(pe(185));_l(n,t,i),(!(gt&2)||n!==ln)&&(n===ln&&(!(gt&2)&&(Ku|=t),en===4&&Ur(n,fn)),Yn(n,i),t===1&&gt===0&&!(e.mode&1)&&(bo=Yt()+500,Xu&&es()))}function Yn(n,e){var t=n.callbackNode;IS(n,e);var i=tu(n,n===ln?fn:0);if(i===0)t!==null&&g0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&g0(t),e===1)n.tag===0?L1(lg.bind(null,n)):px(lg.bind(null,n)),b1(function(){!(gt&6)&&es()}),t=null;else{switch(V_(i)){case 1:t=Pp;break;case 4:t=B_;break;case 16:t=eu;break;case 536870912:t=H_;break;default:t=eu}t=fy(t,sy.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function sy(n,e){if(Bc=-1,Hc=0,gt&6)throw Error(pe(327));var t=n.callbackNode;if(_o()&&n.callbackNode!==t)return null;var i=tu(n,n===ln?fn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=xu(n,i);else{e=i;var r=gt;gt|=2;var s=ay();(ln!==n||fn!==e)&&(ir=null,bo=Yt()+500,ms(n,e));do try{Q1();break}catch(a){oy(n,a)}while(!0);Vp(),gu.current=s,gt=r,Jt!==null?e=0:(ln=null,fn=0,e=en)}if(e!==0){if(e===2&&(r=Xf(n),r!==0&&(i=r,e=xd(n,r))),e===1)throw t=ol,ms(n,0),Ur(n,i),Yn(n,Yt()),t;if(e===6)Ur(n,i);else{if(r=n.current.alternate,!(i&30)&&!Z1(r)&&(e=xu(n,i),e===2&&(s=Xf(n),s!==0&&(i=s,e=xd(n,s))),e===1))throw t=ol,ms(n,0),Ur(n,i),Yn(n,Yt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(pe(345));case 2:hs(n,Hn,ir);break;case 3:if(Ur(n,i),(i&130023424)===i&&(e=rm+500-Yt(),10<e)){if(tu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Dn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=jf(hs.bind(null,n,Hn,ir),e);break}hs(n,Hn,ir);break;case 4:if(Ur(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Pi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Yt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*K1(i/1960))-i,10<i){n.timeoutHandle=jf(hs.bind(null,n,Hn,ir),i);break}hs(n,Hn,ir);break;case 5:hs(n,Hn,ir);break;default:throw Error(pe(329))}}}return Yn(n,Yt()),n.callbackNode===t?sy.bind(null,n):null}function xd(n,e){var t=Fa;return n.current.memoizedState.isDehydrated&&(ms(n,e).flags|=256),n=xu(n,e),n!==2&&(e=Hn,Hn=t,e!==null&&yd(e)),n}function yd(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function Z1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ii(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ur(n,e){for(e&=~im,e&=~Ku,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Pi(e),i=1<<t;n[t]=-1,e&=~i}}function lg(n){if(gt&6)throw Error(pe(327));_o();var e=tu(n,0);if(!(e&1))return Yn(n,Yt()),null;var t=xu(n,e);if(n.tag!==0&&t===2){var i=Xf(n);i!==0&&(e=i,t=xd(n,i))}if(t===1)throw t=ol,ms(n,0),Ur(n,e),Yn(n,Yt()),t;if(t===6)throw Error(pe(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,hs(n,Hn,ir),Yn(n,Yt()),null}function sm(n,e){var t=gt;gt|=1;try{return n(e)}finally{gt=t,gt===0&&(bo=Yt()+500,Xu&&es())}}function Ss(n){zr!==null&&zr.tag===0&&!(gt&6)&&_o();var e=gt;gt|=1;var t=di.transition,i=St;try{if(di.transition=null,St=1,n)return n()}finally{St=i,di.transition=t,gt=e,!(gt&6)&&es()}}function om(){Jn=ho.current,Lt(ho)}function ms(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,A1(t)),Jt!==null)for(t=Jt.return;t!==null;){var i=t;switch(Bp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ou();break;case 3:To(),Lt(Wn),Lt(Tn),Kp();break;case 5:$p(i);break;case 4:To();break;case 13:Lt(kt);break;case 19:Lt(kt);break;case 10:Wp(i.type._context);break;case 22:case 23:om()}t=t.return}if(ln=n,Jt=n=$r(n.current,null),fn=Jn=e,en=0,ol=null,im=Ku=Ms=0,Hn=Fa=null,ds!==null){for(e=0;e<ds.length;e++)if(t=ds[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ds=null}return n}function oy(n,e){do{var t=Jt;try{if(Vp(),Oc.current=mu,pu){for(var i=Gt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}pu=!1}if(ys=0,an=Qt=Gt=null,Da=!1,il=0,nm.current=null,t===null||t.return===null){en=1,ol=e,Jt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=fn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var d=K0(o);if(d!==null){d.flags&=-257,Z0(d,o,a,s,e),d.mode&1&&$0(s,c,e),e=d,l=c;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){$0(s,c,e),am();break e}l=Error(pe(426))}}else if(Ut&&a.mode&1){var _=K0(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Z0(_,o,a,s,e),Hp(Ao(l,a));break e}}s=l=Ao(l,a),en!==4&&(en=2),Fa===null?Fa=[s]:Fa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=Vx(s,l,e);G0(s,p);break e;case 1:a=l;var m=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Yr===null||!Yr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=Wx(s,a,e);G0(s,y);break e}}s=s.return}while(s!==null)}cy(t)}catch(E){e=E,Jt===t&&t!==null&&(Jt=t=t.return);continue}break}while(!0)}function ay(){var n=gu.current;return gu.current=mu,n===null?mu:n}function am(){(en===0||en===3||en===2)&&(en=4),ln===null||!(Ms&268435455)&&!(Ku&268435455)||Ur(ln,fn)}function xu(n,e){var t=gt;gt|=2;var i=ay();(ln!==n||fn!==e)&&(ir=null,ms(n,e));do try{J1();break}catch(r){oy(n,r)}while(!0);if(Vp(),gt=t,gu.current=i,Jt!==null)throw Error(pe(261));return ln=null,fn=0,en}function J1(){for(;Jt!==null;)ly(Jt)}function Q1(){for(;Jt!==null&&!wS();)ly(Jt)}function ly(n){var e=hy(n.alternate,n,Jn);n.memoizedProps=n.pendingProps,e===null?cy(n):Jt=e,nm.current=null}function cy(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=X1(t,e),t!==null){t.flags&=32767,Jt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,Jt=null;return}}else if(t=W1(t,e,Jn),t!==null){Jt=t;return}if(e=e.sibling,e!==null){Jt=e;return}Jt=e=n}while(e!==null);en===0&&(en=5)}function hs(n,e,t){var i=St,r=di.transition;try{di.transition=null,St=1,j1(n,e,t,i)}finally{di.transition=r,St=i}return null}function j1(n,e,t,i){do _o();while(zr!==null);if(gt&6)throw Error(pe(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(pe(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(NS(n,s),n===ln&&(Jt=ln=null,fn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Hl||(Hl=!0,fy(eu,function(){return _o(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=di.transition,di.transition=null;var o=St;St=1;var a=gt;gt|=4,nm.current=null,q1(n,t),iy(t,n),x1(Jf),nu=!!Zf,Jf=Zf=null,n.current=t,$1(t),ES(),gt=a,St=o,di.transition=s}else n.current=t;if(Hl&&(Hl=!1,zr=n,_u=r),s=n.pendingLanes,s===0&&(Yr=null),bS(t.stateNode),Yn(n,Yt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(vu)throw vu=!1,n=vd,vd=null,n;return _u&1&&n.tag!==0&&_o(),s=n.pendingLanes,s&1?n===_d?Oa++:(Oa=0,_d=n):Oa=0,es(),null}function _o(){if(zr!==null){var n=V_(_u),e=di.transition,t=St;try{if(di.transition=null,St=16>n?16:n,zr===null)var i=!1;else{if(n=zr,zr=null,_u=0,gt&6)throw Error(pe(331));var r=gt;for(gt|=4,De=n.current;De!==null;){var s=De,o=s.child;if(De.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(De=c;De!==null;){var u=De;switch(u.tag){case 0:case 11:case 15:Ua(8,u,s)}var h=u.child;if(h!==null)h.return=u,De=h;else for(;De!==null;){u=De;var f=u.sibling,d=u.return;if(ey(u),u===c){De=null;break}if(f!==null){f.return=d,De=f;break}De=d}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var _=x.sibling;x.sibling=null,x=_}while(x!==null)}}De=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,De=o;else e:for(;De!==null;){if(s=De,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ua(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,De=p;break e}De=s.return}}var m=n.current;for(De=m;De!==null;){o=De;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,De=M;else e:for(o=m;De!==null;){if(a=De,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:$u(9,a)}}catch(E){Wt(a,a.return,E)}if(a===o){De=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,De=y;break e}De=a.return}}if(gt=r,es(),Wi&&typeof Wi.onPostCommitFiberRoot=="function")try{Wi.onPostCommitFiberRoot(Bu,n)}catch{}i=!0}return i}finally{St=t,di.transition=e}}return!1}function cg(n,e,t){e=Ao(t,e),e=Vx(n,e,1),n=Xr(n,e,1),e=Dn(),n!==null&&(_l(n,1,e),Yn(n,e))}function Wt(n,e,t){if(n.tag===3)cg(n,n,t);else for(;e!==null;){if(e.tag===3){cg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Yr===null||!Yr.has(i))){n=Ao(t,n),n=Wx(e,n,1),e=Xr(e,n,1),n=Dn(),e!==null&&(_l(e,1,n),Yn(e,n));break}}e=e.return}}function ew(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Dn(),n.pingedLanes|=n.suspendedLanes&t,ln===n&&(fn&t)===t&&(en===4||en===3&&(fn&130023424)===fn&&500>Yt()-rm?ms(n,0):im|=t),Yn(n,e)}function uy(n,e){e===0&&(n.mode&1?(e=Ll,Ll<<=1,!(Ll&130023424)&&(Ll=4194304)):e=1);var t=Dn();n=mr(n,e),n!==null&&(_l(n,e,t),Yn(n,t))}function tw(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),uy(n,t)}function nw(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(pe(314))}i!==null&&i.delete(e),uy(n,t)}var hy;hy=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Wn.current)Gn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Gn=!1,V1(n,e,t);Gn=!!(n.flags&131072)}else Gn=!1,Ut&&e.flags&1048576&&mx(e,cu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;kc(n,e),n=e.pendingProps;var r=So(e,Tn.current);vo(e,t),r=Jp(null,e,i,n,r,t);var s=Qp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xn(i)?(s=!0,au(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Yp(e),r.updater=qu,e.stateNode=r,r._reactInternals=e,od(e,i,n,t),e=cd(null,e,i,!0,s,t)):(e.tag=0,Ut&&s&&kp(e),Ln(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(kc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=rw(i),n=Ei(i,n),r){case 0:e=ld(null,e,i,n,t);break e;case 1:e=j0(null,e,i,n,t);break e;case 11:e=J0(null,e,i,n,t);break e;case 14:e=Q0(null,e,i,Ei(i.type,n),t);break e}throw Error(pe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),ld(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),j0(n,e,i,r,t);case 3:e:{if($x(e),n===null)throw Error(pe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Mx(n,e),fu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ao(Error(pe(423)),e),e=eg(n,e,i,t,r);break e}else if(i!==r){r=Ao(Error(pe(424)),e),e=eg(n,e,i,t,r);break e}else for(jn=Wr(e.stateNode.containerInfo.firstChild),ti=e,Ut=!0,Ai=null,t=xx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(wo(),i===r){e=gr(n,e,t);break e}Ln(n,e,i,t)}e=e.child}return e;case 5:return Sx(e),n===null&&id(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Qf(i,r)?o=null:s!==null&&Qf(i,s)&&(e.flags|=32),qx(n,e),Ln(n,e,o,t),e.child;case 6:return n===null&&id(e),null;case 13:return Kx(n,e,t);case 4:return qp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Eo(e,null,i,t):Ln(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),J0(n,e,i,r,t);case 7:return Ln(n,e,e.pendingProps,t),e.child;case 8:return Ln(n,e,e.pendingProps.children,t),e.child;case 12:return Ln(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt(uu,i._currentValue),i._currentValue=o,s!==null)if(Ii(s.value,o)){if(s.children===r.children&&!Wn.current){e=gr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),rd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(pe(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),rd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Ln(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,vo(e,t),r=pi(r),i=i(r),e.flags|=1,Ln(n,e,i,t),e.child;case 14:return i=e.type,r=Ei(i,e.pendingProps),r=Ei(i.type,r),Q0(n,e,i,r,t);case 15:return Xx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),kc(n,e),e.tag=1,Xn(i)?(n=!0,au(e)):n=!1,vo(e,t),Gx(e,i,r),od(e,i,r,t),cd(null,e,i,!0,n,t);case 19:return Zx(n,e,t);case 22:return Yx(n,e,t)}throw Error(pe(156,e.tag))};function fy(n,e){return k_(n,e)}function iw(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(n,e,t,i){return new iw(n,e,t,i)}function lm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function rw(n){if(typeof n=="function")return lm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===bp)return 11;if(n===Rp)return 14}return 2}function $r(n,e){var t=n.alternate;return t===null?(t=fi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Gc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")lm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case to:return gs(t.children,r,s,e);case Ap:o=8,r|=8;break;case Pf:return n=fi(12,t,e,r|2),n.elementType=Pf,n.lanes=s,n;case Lf:return n=fi(13,t,e,r),n.elementType=Lf,n.lanes=s,n;case If:return n=fi(19,t,e,r),n.elementType=If,n.lanes=s,n;case S_:return Zu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case y_:o=10;break e;case M_:o=9;break e;case bp:o=11;break e;case Rp:o=14;break e;case Rr:o=16,i=null;break e}throw Error(pe(130,n==null?n:typeof n,""))}return e=fi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function gs(n,e,t,i){return n=fi(7,n,i,e),n.lanes=t,n}function Zu(n,e,t,i){return n=fi(22,n,i,e),n.elementType=S_,n.lanes=t,n.stateNode={isHidden:!1},n}function Fh(n,e,t){return n=fi(6,n,null,e),n.lanes=t,n}function Oh(n,e,t){return e=fi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function sw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=vh(0),this.expirationTimes=vh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function cm(n,e,t,i,r,s,o,a,l){return n=new sw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=fi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yp(s),n}function ow(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:eo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function dy(n){if(!n)return Zr;n=n._reactInternals;e:{if(bs(n)!==n||n.tag!==1)throw Error(pe(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(pe(171))}if(n.tag===1){var t=n.type;if(Xn(t))return dx(n,t,e)}return e}function py(n,e,t,i,r,s,o,a,l){return n=cm(t,i,!0,n,r,s,o,a,l),n.context=dy(null),t=n.current,i=Dn(),r=qr(t),s=cr(i,r),s.callback=e??null,Xr(t,s,r),n.current.lanes=r,_l(n,r,i),Yn(n,i),n}function Ju(n,e,t,i){var r=e.current,s=Dn(),o=qr(r);return t=dy(t),e.context===null?e.context=t:e.pendingContext=t,e=cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Xr(r,e,o),n!==null&&(Li(n,r,o,s),Fc(n,r,o)),o}function yu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function ug(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function um(n,e){ug(n,e),(n=n.alternate)&&ug(n,e)}function aw(){return null}var my=typeof reportError=="function"?reportError:function(n){console.error(n)};function hm(n){this._internalRoot=n}Qu.prototype.render=hm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(pe(409));Ju(n,e,null,null)};Qu.prototype.unmount=hm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ss(function(){Ju(null,n,null,null)}),e[pr]=null}};function Qu(n){this._internalRoot=n}Qu.prototype.unstable_scheduleHydration=function(n){if(n){var e=Y_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Dr.length&&e!==0&&e<Dr[t].priority;t++);Dr.splice(t,0,n),t===0&&$_(n)}};function fm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ju(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function hg(){}function lw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=yu(o);s.call(c)}}var o=py(e,i,n,0,null,!1,!1,"",hg);return n._reactRootContainer=o,n[pr]=o.current,Qa(n.nodeType===8?n.parentNode:n),Ss(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=yu(l);a.call(c)}}var l=cm(n,0,!1,null,null,!1,!1,"",hg);return n._reactRootContainer=l,n[pr]=l.current,Qa(n.nodeType===8?n.parentNode:n),Ss(function(){Ju(e,l,t,i)}),l}function eh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=yu(o);a.call(l)}}Ju(e,o,n,r)}else o=lw(t,e,n,r,i);return yu(o)}W_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=xa(e.pendingLanes);t!==0&&(Lp(e,t|1),Yn(e,Yt()),!(gt&6)&&(bo=Yt()+500,es()))}break;case 13:Ss(function(){var i=mr(n,1);if(i!==null){var r=Dn();Li(i,n,1,r)}}),um(n,1)}};Ip=function(n){if(n.tag===13){var e=mr(n,134217728);if(e!==null){var t=Dn();Li(e,n,134217728,t)}um(n,134217728)}};X_=function(n){if(n.tag===13){var e=qr(n),t=mr(n,e);if(t!==null){var i=Dn();Li(t,n,e,i)}um(n,e)}};Y_=function(){return St};q_=function(n,e){var t=St;try{return St=n,e()}finally{St=t}};Gf=function(n,e,t){switch(e){case"input":if(Uf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Wu(i);if(!r)throw Error(pe(90));E_(i),Uf(i,r)}}}break;case"textarea":A_(n,t);break;case"select":e=t.value,e!=null&&fo(n,!!t.multiple,e,!1)}};N_=sm;D_=Ss;var cw={usingClientEntryPoint:!1,Events:[yl,so,Wu,L_,I_,sm]},ea={findFiberByHostInstance:fs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},uw={bundleType:ea.bundleType,version:ea.version,rendererPackageName:ea.rendererPackageName,rendererConfig:ea.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=O_(n),n===null?null:n.stateNode},findFiberByHostInstance:ea.findFiberByHostInstance||aw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gl.isDisabled&&Gl.supportsFiber)try{Bu=Gl.inject(uw),Wi=Gl}catch{}}ri.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cw;ri.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!fm(e))throw Error(pe(200));return ow(n,e,null,t)};ri.createRoot=function(n,e){if(!fm(n))throw Error(pe(299));var t=!1,i="",r=my;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=cm(n,1,!1,null,null,t,!1,i,r),n[pr]=e.current,Qa(n.nodeType===8?n.parentNode:n),new hm(e)};ri.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(pe(188)):(n=Object.keys(n).join(","),Error(pe(268,n)));return n=O_(e),n=n===null?null:n.stateNode,n};ri.flushSync=function(n){return Ss(n)};ri.hydrate=function(n,e,t){if(!ju(e))throw Error(pe(200));return eh(null,n,e,!0,t)};ri.hydrateRoot=function(n,e,t){if(!fm(n))throw Error(pe(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=my;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=py(e,null,n,1,t??null,r,!1,s,o),n[pr]=e.current,Qa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Qu(e)};ri.render=function(n,e,t){if(!ju(e))throw Error(pe(200));return eh(null,n,e,!1,t)};ri.unmountComponentAtNode=function(n){if(!ju(n))throw Error(pe(40));return n._reactRootContainer?(Ss(function(){eh(null,null,n,!1,function(){n._reactRootContainer=null,n[pr]=null})}),!0):!1};ri.unstable_batchedUpdates=sm;ri.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ju(t))throw Error(pe(200));if(n==null||n._reactInternals===void 0)throw Error(pe(38));return eh(n,e,t,!1,i)};ri.version="18.3.1-next-f1338f8080-20240426";function gy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gy)}catch(n){console.error(n)}}gy(),g_.exports=ri;var hw=g_.exports,vy,fg=hw;vy=fg.createRoot,fg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dm="187",fw=0,dg=1,dw=2,Vc=1,_y=2,Ma=3,ws=0,Un=1,jt=2,vs=0,za=1,Mu=2,pg=3,mg=4,pw=5,Qs=100,mw=101,gw=102,vw=103,_w=104,xw=200,yw=201,Mw=202,Sw=203,xy=204,yy=205,ww=206,Ew=207,Tw=208,Aw=209,bw=210,Rw=211,Cw=212,Pw=213,Lw=214,Md=0,Sd=1,wd=2,al=3,Ed=4,Td=5,Ad=6,bd=7,th=0,Iw=1,Nw=2,ur=0,pm=1,mm=2,gm=3,nh=4,vm=5,_m=6,xm=7,My=300,Ro=301,ll=302,zh=303,kh=304,Co=1e3,ar=1001,Rd=1002,hn=1003,Dw=1004,Vl=1005,Vn=1006,Bh=1007,kr=1008,Qn=1009,Sy=1010,wy=1011,cl=1012,ym=1013,qi=1014,bi=1015,Fn=1016,Mm=1017,Sm=1018,Po=1020,Ey=35902,Ty=35899,Ay=1021,by=1022,Vi=1023,Jr=1026,Br=1027,wm=1028,Em=1029,Es=1030,Tm=1031,Am=1033,Wc=33776,Xc=33777,Yc=33778,qc=33779,Cd=35840,Pd=35841,Ld=35842,Id=35843,Nd=36196,Dd=37492,Ud=37496,Fd=37488,Od=37489,Su=37490,zd=37491,kd=37808,Bd=37809,Hd=37810,Gd=37811,Vd=37812,Wd=37813,Xd=37814,Yd=37815,qd=37816,$d=37817,Kd=37818,Zd=37819,Jd=37820,Qd=37821,jd=36492,ep=36494,tp=36495,np=36283,ip=36284,wu=36285,rp=36286,Uw=3200,Lo=0,Fw=1,Fr="",Bn="srgb",Eu="srgb-linear",Tu="linear",Mt="srgb",Hh=7680,Ow=519,zw=512,kw=513,Bw=514,Ry=515,Hw=516,Gw=517,Cy=518,Py=519,Ly=35044,gg="300 es",Ri=2e3,ul=2001;function Vw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Au(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ww(){const n=Au("canvas");return n.style.display="block",n}const vg={};function bu(...n){const e="THREE."+n.shift();console.log(e,...n)}function Iy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Iy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=Iy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function xo(...n){const e=n.join(" ");e in vg||(vg[e]=!0,et(...n))}function Xw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Yw={[Md]:Md,[wd]:Ad,[Ed]:Ed,[al]:Td,[Sd]:Sd,[Ad]:wd,[bd]:bd,[Td]:al};class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _g=1234567;const ka=Math.PI/180,Io=180/Math.PI;function _r(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function bm(n,e){return(n%e+e)%e}function qw(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function $w(n,e,t){return n!==e?(t-n)/(e-n):0}function Ba(n,e,t){return(1-t)*n+t*e}function Kw(n,e,t,i){return Ba(n,e,1-Math.exp(-t*i))}function Zw(n,e=1){return e-Math.abs(bm(n,e*2)-e)}function Jw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function eE(n,e){return n+Math.random()*(e-n)}function tE(n){return n*(.5-Math.random())}function nE(n){n!==void 0&&(_g=n);let e=_g+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function iE(n){return n*ka}function rE(n){return n*Io}function sE(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function oE(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ny(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function aE(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),d=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ih(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rm(n,e){if(e.constructor===Float32Array)return n;const t=ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Cm(n,e){if(e.constructor===Float32Array)return n;const t=ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const lE={DEG2RAD:ka,RAD2DEG:Io,generateUUID:_r,clamp:ot,euclideanModulo:bm,mapLinear:qw,inverseLerp:$w,lerp:Ba,damp:Kw,pingpong:Zw,smoothstep:Jw,smootherstep:Qw,randInt:jw,randFloat:eE,randFloatSpread:tE,seededRandom:nE,degToRad:iE,radToDeg:rE,isPowerOfTwo:sE,ceilPowerOfTwo:oE,floorPowerOfTwo:Ny,setQuaternionFromProperEuler:aE,normalize:Cm,denormalize:Rm},qm=class qm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qm.prototype.isVector2=!0;let Z=qm;class Ni{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(h!==x||l!==f||c!==d||u!==g){let _=l*f+c*d+u*g+h*x;_<0&&(f=-f,d=-d,g=-g,x=-x,_=-_);let p=1-a;if(_<.9995){const m=Math.acos(_),M=Math.sin(m);p=Math.sin(p*m)/M,a=Math.sin(a*m)/M,l=l*p+f*a,c=c*p+d*a,u=u*p+g*a,h=h*p+x*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+g*a,h=h*p+x*a;const m=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=m,c*=m,u*=m,h*=m}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $m=class $m{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$m.prototype.isVector3=!0;let D=$m;const Gh=new D,xg=new Ni,Km=class Km{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=r[0],_=r[3],p=r[6],m=r[1],M=r[4],y=r[7],E=r[2],S=r[5],v=r[8];return s[0]=o*x+a*m+l*E,s[3]=o*_+a*M+l*S,s[6]=o*p+a*y+l*v,s[1]=c*x+u*m+h*E,s[4]=c*_+u*M+h*S,s[7]=c*p+u*y+h*v,s[2]=f*x+d*m+g*E,s[5]=f*_+d*M+g*S,s[8]=f*p+d*y+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Km.prototype.isMatrix3=!0;let tt=Km;const Vh=new tt,yg=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mg=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cE(){const n={enabled:!0,workingColorSpace:Eu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=yo(r.r),r.g=yo(r.g),r.b=yo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fr?Tu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Eu]:{primaries:e,whitePoint:i,transfer:Tu,toXYZ:yg,fromXYZ:Mg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:yg,fromXYZ:Mg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}const dt=cE();function hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class uE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=Au("canvas")),Ls.width=e.width,Ls.height=e.height;const r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Au("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hr(t[i]/255)*255):t[i]=hr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hE=0;class Pm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hE++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Wh(r[o].image)):s.push(Wh(r[o]))}else s=Wh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uE.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let fE=0;const Xh=new D;class En extends Rs{constructor(e=En.DEFAULT_IMAGE,t=En.DEFAULT_MAPPING,i=ar,r=ar,s=Vn,o=kr,a=Vi,l=Qn,c=En.DEFAULT_ANISOTROPY,u=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=_r(),this.name="",this.source=new Pm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==My)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Co:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case Rd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Co:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case Rd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=My;En.DEFAULT_ANISOTROPY=1;const Zm=class Zm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],_=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+_)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(d+1)/2,E=(p+1)/2,S=(u+f)/4,v=(h+x)/4,w=(g+_)/4;return M>y&&M>E?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=S/i,s=v/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=w/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=v/s,r=w/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-g)*(_-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(m)<.001&&(m=1),this.x=(_-g)/m,this.y=(h-x)/m,this.z=(f-u)/m,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zm.prototype.isVector4=!0;let Bt=Zm;class dE extends Rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new En({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends dE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Dy extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pE extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const zu=class zu{constructor(e,t,i,r,s,o,a,l,c,u,h,f,d,g,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,d,g,x,_)}set(e,t,i,r,s,o,a,l,c,u,h,f,d,g,x,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Is.setFromMatrixColumn(e,0).length(),s=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mE,e,gE)}lookAt(e,t,i){const r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Sr.crossVectors(i,Kn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Sr.crossVectors(i,Kn)),Sr.normalize(),Wl.crossVectors(Kn,Sr),r[0]=Sr.x,r[4]=Wl.x,r[8]=Kn.x,r[1]=Sr.y,r[5]=Wl.y,r[9]=Kn.y,r[2]=Sr.z,r[6]=Wl.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],_=i[10],p=i[14],m=i[3],M=i[7],y=i[11],E=i[15],S=r[0],v=r[4],w=r[8],R=r[12],T=r[1],C=r[5],I=r[9],F=r[13],L=r[2],k=r[6],Q=r[10],H=r[14],G=r[3],B=r[7],W=r[11],J=r[15];return s[0]=o*S+a*T+l*L+c*G,s[4]=o*v+a*C+l*k+c*B,s[8]=o*w+a*I+l*Q+c*W,s[12]=o*R+a*F+l*H+c*J,s[1]=u*S+h*T+f*L+d*G,s[5]=u*v+h*C+f*k+d*B,s[9]=u*w+h*I+f*Q+d*W,s[13]=u*R+h*F+f*H+d*J,s[2]=g*S+x*T+_*L+p*G,s[6]=g*v+x*C+_*k+p*B,s[10]=g*w+x*I+_*Q+p*W,s[14]=g*R+x*F+_*H+p*J,s[3]=m*S+M*T+y*L+E*G,s[7]=m*v+M*C+y*k+E*B,s[11]=m*w+M*I+y*Q+E*W,s[15]=m*R+M*F+y*H+E*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],_=e[11],p=e[15],m=l*d-c*f,M=a*d-c*h,y=a*f-l*h,E=o*d-c*u,S=o*f-l*u,v=o*h-a*u;return t*(x*m-_*M+p*y)-i*(g*m-_*E+p*S)+r*(g*M-x*E+p*v)-s*(g*y-x*S+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],_=e[14],p=e[15],m=t*a-i*o,M=t*l-r*o,y=t*c-s*o,E=i*l-r*a,S=i*c-s*a,v=r*c-s*l,w=u*x-h*g,R=u*_-f*g,T=u*p-d*g,C=h*_-f*x,I=h*p-d*x,F=f*p-d*_,L=m*F-M*I+y*C+E*T-S*R+v*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return e[0]=(a*F-l*I+c*C)*k,e[1]=(r*I-i*F-s*C)*k,e[2]=(x*v-_*S+p*E)*k,e[3]=(f*S-h*v-d*E)*k,e[4]=(l*T-o*F-c*R)*k,e[5]=(t*F-r*T+s*R)*k,e[6]=(_*y-g*v-p*M)*k,e[7]=(u*v-f*y+d*M)*k,e[8]=(o*I-a*T+c*w)*k,e[9]=(i*T-t*I-s*w)*k,e[10]=(g*S-x*y+p*m)*k,e[11]=(h*y-u*S-d*m)*k,e[12]=(a*R-o*C-l*w)*k,e[13]=(t*C-i*R+r*w)*k,e[14]=(x*M-g*E-_*m)*k,e[15]=(u*E-h*M+f*m)*k,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,_=o*h,p=a*h,m=l*c,M=l*u,y=l*h,E=i.x,S=i.y,v=i.z;return r[0]=(1-(x+p))*E,r[1]=(d+y)*E,r[2]=(g-M)*E,r[3]=0,r[4]=(d-y)*S,r[5]=(1-(f+p))*S,r[6]=(_+m)*S,r[7]=0,r[8]=(g+M)*v,r[9]=(_-m)*v,r[10]=(1-(f+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Is.set(r[0],r[1],r[2]).length();const a=Is.set(r[4],r[5],r[6]).length(),l=Is.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Mi.copy(this);const c=1/o,u=1/a,h=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ri,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Ri)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ul)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ri,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Ri)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ul)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};zu.prototype.isMatrix4=!0;let xt=zu;const Is=new D,Mi=new xt,mE=new D(0,0,0),gE=new D(1,1,1),Sr=new D,Wl=new D,Kn=new D,Sg=new xt,wg=new Ni;class ii{constructor(e=0,t=0,i=0,r=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wg.setFromEuler(this),this.setFromQuaternion(wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Uy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vE=0;const Eg=new D,Ns=new Ni,Qi=new xt,Xl=new D,ta=new D,_E=new D,xE=new Ni,Tg=new D(1,0,0),Ag=new D(0,1,0),bg=new D(0,0,1),Rg={type:"added"},yE={type:"removed"},Ds={type:"childadded",child:null},Yh={type:"childremoved",child:null};class Xt extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new D,t=new ii,i=new Ni,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new tt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Tg,e)}rotateY(e){return this.rotateOnAxis(Ag,e)}rotateZ(e){return this.rotateOnAxis(bg,e)}translateOnAxis(e,t){return Eg.copy(e).applyQuaternion(this.quaternion),this.position.add(Eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tg,e)}translateY(e){return this.translateOnAxis(Ag,e)}translateZ(e){return this.translateOnAxis(bg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xl.copy(e):Xl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ta,Xl,this.up):Qi.lookAt(Xl,ta,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rg),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yE),Yh.child=e,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rg),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,_E),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,xE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xt.DEFAULT_UP=new D(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bt extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ME={type:"move"};class qh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const _=t.getJointPose(x,i),p=this._getHandJoint(c,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ME)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Fy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function $h(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Le{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=bm(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=$h(o,s,e+1/3),this.g=$h(o,s,e),this.b=$h(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Bn){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){const i=Fy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return dt.workingToColorSpace(Mn.copy(this),e),Math.round(ot(Mn.r*255,0,255))*65536+Math.round(ot(Mn.g*255,0,255))*256+Math.round(ot(Mn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Mn.copy(this),t);const i=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Bn){dt.workingToColorSpace(Mn.copy(this),e);const t=Mn.r,i=Mn.g,r=Mn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Yl);const i=Ba(wr.h,Yl.h,t),r=Ba(wr.s,Yl.s,t),s=Ba(wr.l,Yl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new Le;Le.NAMES=Fy;class Lm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new Lm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Im extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Si=new D,ji=new D,Kh=new D,er=new D,Us=new D,Fs=new D,Cg=new D,Zh=new D,Jh=new D,Qh=new D,jh=new Bt,ef=new Bt,tf=new Bt;class hi{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Si.subVectors(e,t),r.cross(Si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Si.subVectors(r,t),ji.subVectors(i,t),Kh.subVectors(e,t);const o=Si.dot(Si),a=Si.dot(ji),l=Si.dot(Kh),c=ji.dot(ji),u=ji.dot(Kh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return jh.setScalar(0),ef.setScalar(0),tf.setScalar(0),jh.fromBufferAttribute(e,t),ef.fromBufferAttribute(e,i),tf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(jh,s.x),o.addScaledVector(ef,s.y),o.addScaledVector(tf,s.z),o}static isFrontFacing(e,t,i,r){return Si.subVectors(i,t),ji.subVectors(e,t),Si.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Si.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Us.subVectors(r,i),Fs.subVectors(s,i),Zh.subVectors(e,i);const l=Us.dot(Zh),c=Fs.dot(Zh);if(l<=0&&c<=0)return t.copy(i);Jh.subVectors(e,r);const u=Us.dot(Jh),h=Fs.dot(Jh);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Us,o);Qh.subVectors(e,s);const d=Us.dot(Qh),g=Fs.dot(Qh);if(g>=0&&d<=g)return t.copy(s);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Fs,a);const _=u*g-d*h;if(_<=0&&h-u>=0&&d-g>=0)return Cg.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(Cg,a);const p=1/(_+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ts{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(s,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),$l.subVectors(this.max,na),Os.subVectors(e.a,na),zs.subVectors(e.b,na),ks.subVectors(e.c,na),Er.subVectors(zs,Os),Tr.subVectors(ks,zs),ss.subVectors(Os,ks);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-ss.z,ss.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,ss.z,0,-ss.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-ss.y,ss.x,0];return!nf(t,Os,zs,ks,$l)||(t=[1,0,0,0,1,0,0,0,1],!nf(t,Os,zs,ks,$l))?!1:(Kl.crossVectors(Er,Tr),t=[Kl.x,Kl.y,Kl.z],nf(t,Os,zs,ks,$l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const tr=[new D,new D,new D,new D,new D,new D,new D,new D],wi=new D,ql=new ts,Os=new D,zs=new D,ks=new D,Er=new D,Tr=new D,ss=new D,na=new D,$l=new D,Kl=new D,os=new D;function nf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){os.fromArray(n,s);const a=r.x*Math.abs(os.x)+r.y*Math.abs(os.y)+r.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),u=i.dot(os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Zt=new D,Zl=new Z;let SE=0;class dn extends Rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ly,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zl.fromBufferAttribute(this,t),Zl.applyMatrix3(e),this.setXY(t,Zl.x,Zl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cm(e,this.array)}}class Oy extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zy extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const wE=new ts,ia=new D,rf=new D;class Go{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):wE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);const t=ia.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(rf)),this.expandByPoint(ia.copy(e.center).sub(rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let EE=0;const ai=new xt,sf=new Xt,Bs=new D,Zn=new ts,ra=new ts,sn=new D;class It extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vw(e)?zy:Oy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return sf.lookAt(e),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Zn.min,ra.min),Zn.expandByPoint(sn),sn.addVectors(Zn.max,ra.max),Zn.expandByPoint(sn)):(Zn.expandByPoint(ra.min),Zn.expandByPoint(ra.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(sn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(e,c),sn.add(Bs)),r=Math.max(r,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new D,l[R]=new D;const u=new D,h=new D,f=new D,d=new Z,g=new Z,x=new Z,_=new D,p=new D;function m(R,T,C){c[R]=c[T]=c[C]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),d.fromBufferAttribute(s,R),g.fromBufferAttribute(s,T),x.fromBufferAttribute(s,C),h.sub(u),f.sub(u),g.sub(d),x.sub(d);const I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(I),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(I),a[R].add(_),a[T].add(_),a[C].add(_),l[R].add(p),l[T].add(p),l[C].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,T=M.length;R<T;++R){const C=M[R],I=C.start,F=C.count;for(let L=I,k=I+F;L<k;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new D,E=new D,S=new D,v=new D;function w(R){S.fromBufferAttribute(r,R),v.copy(S);const T=a[R];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),E.crossVectors(v,T);const I=E.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,T=i.count;R<T;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,_),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let x=0,_=l.length;x<_;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new dn(f,u,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class TE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ly,this.updateRanges=[],this.version=0,this.uuid=_r()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Pg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Pg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Pg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=_r()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Rn=new D;class Ru{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ih(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){bu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ru(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rm(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cm(e,this.data.array)}}const of=new D,AE=new D,bE=new tt;class Pr{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=of.subVectors(i,t).cross(AE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(of),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bE.getNormalMatrix(e),r=this.coplanarPoint(of).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let RE=0;class $i extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=za,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xy,this.blendDst=yy,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ow,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hh,this.stencilZFail=Hh,this.stencilZPass=Hh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Z().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ky extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const sa=new D,Gs=new D,Vs=new D,Ws=new Z,oa=new Z,By=new xt,Jl=new D,aa=new D,Ql=new D,Lg=new Z,af=new Z,Ig=new Z;class CE extends Xt{constructor(e=new ky){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new TE(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new Ru(i,3,0,!1)),Hs.setAttribute("uv",new Ru(i,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new Z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),By.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;jl(Jl.set(-.5,-.5,0),Vs,o,Gs,r,s),jl(aa.set(.5,-.5,0),Vs,o,Gs,r,s),jl(Ql.set(.5,.5,0),Vs,o,Gs,r,s),Lg.set(0,0),af.set(1,0),Ig.set(1,1);let a=e.ray.intersectTriangle(Jl,aa,Ql,!1,sa);if(a===null&&(jl(aa.set(-.5,.5,0),Vs,o,Gs,r,s),af.set(0,1),a=e.ray.intersectTriangle(Jl,Ql,aa,!1,sa),a===null))return;const l=e.ray.origin.distanceTo(sa);l<e.near||l>e.far||t.push({distance:l,point:sa.clone(),uv:hi.getInterpolation(sa,Jl,aa,Ql,Lg,af,Ig,new Z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function jl(n,e,t,i,r,s){Ws.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(oa.x=s*Ws.x-r*Ws.y,oa.y=r*Ws.x+s*Ws.y):oa.copy(Ws),n.copy(e),n.x+=oa.x,n.y+=oa.y,n.applyMatrix4(By)}const nr=new D,lf=new D,ec=new D,tc=new D;class Hy{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lf.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(lf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ec),a=tc.dot(this.direction),l=-tc.dot(ec),c=tc.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(lf).addScaledVector(ec,f),d}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);const i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,x=t.y-o.y,_=t.z-o.z,p=i.x-o.x,m=i.y-o.y,M=i.z-o.z,y=Math.abs(l),E=Math.abs(c),S=Math.abs(u);let v,w,R,T,C,I,F,L,k,Q,H,G;if(y>=E&&y>=S?(R=l,I=h,k=g,G=p,l>=0?(v=c,w=u,T=f,C=d,F=x,L=_,Q=m,H=M):(v=u,w=c,T=d,C=f,F=_,L=x,Q=M,H=m)):E>=S?(R=c,I=f,k=x,G=m,c>=0?(v=u,w=l,T=d,C=h,F=_,L=g,Q=M,H=p):(v=l,w=u,T=h,C=d,F=g,L=_,Q=p,H=M)):(R=u,I=d,k=_,G=M,u>=0?(v=l,w=c,T=h,C=f,F=g,L=x,Q=p,H=m):(v=c,w=l,T=f,C=h,F=x,L=g,Q=m,H=p)),R===0)return null;const B=v/R,W=w/R,J=1/R,ce=T-B*I,re=C-W*I,j=F-B*k,oe=L-W*k,me=Q-B*G,fe=H-W*G,_e=me*oe-fe*j,Ie=ce*fe-re*me,Ve=j*re-oe*ce;if(r){if(_e<0||Ie<0||Ve<0)return null}else if((_e<0||Ie<0||Ve<0)&&(_e>0||Ie>0||Ve>0))return null;const Ee=_e+Ie+Ve;if(Ee===0)return null;const He=J*(_e*I+Ie*k+Ve*G);return(Ee>0?He<0:He>0)?null:this.at(He/Ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gi extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ng=new xt,as=new Hy,nc=new Go,Dg=new D,ic=new D,rc=new D,sc=new D,cf=new D,oc=new D,Ug=new D,ac=new D;class it extends Xt{constructor(e=new It,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){oc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(cf.fromBufferAttribute(h,e),o?oc.addScaledVector(cf,u):oc.addScaledVector(cf.sub(t),u))}t.add(oc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(nc.containsPoint(as.origin)===!1&&(as.intersectSphere(nc,Dg)===null||as.origin.distanceToSquared(Dg)>(e.far-e.near)**2))&&(Ng.copy(s).invert(),as.copy(e.ray).applyMatrix4(Ng),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const _=f[g],p=o[_.materialIndex],m=Math.max(_.start,d.start),M=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let y=m,E=M;y<E;y+=3){const S=a.getX(y),v=a.getX(y+1),w=a.getX(y+2);r=lc(this,p,e,i,c,u,h,S,v,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let _=g,p=x;_<p;_+=3){const m=a.getX(_),M=a.getX(_+1),y=a.getX(_+2);r=lc(this,o,e,i,c,u,h,m,M,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const _=f[g],p=o[_.materialIndex],m=Math.max(_.start,d.start),M=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let y=m,E=M;y<E;y+=3){const S=y,v=y+1,w=y+2;r=lc(this,p,e,i,c,u,h,S,v,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let _=g,p=x;_<p;_+=3){const m=_,M=_+1,y=_+2;r=lc(this,o,e,i,c,u,h,m,M,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function PE(n,e,t,i,r,s,o,a){let l;if(e.side===Un?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ws,a),l===null)return null;ac.copy(a),ac.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ac);return c<t.near||c>t.far?null:{distance:c,point:ac.clone(),object:n}}function lc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ic),n.getVertexPosition(l,rc),n.getVertexPosition(c,sc);const u=PE(n,e,t,i,ic,rc,sc,Ug);if(u){const h=new D;hi.getBarycoord(Ug,ic,rc,sc,h),r&&(u.uv=hi.getInterpolatedAttribute(r,a,l,c,h,new Z)),s&&(u.uv1=hi.getInterpolatedAttribute(s,a,l,c,h,new Z)),o&&(u.normal=hi.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};hi.getNormal(ic,rc,sc,f.normal),u.face=f,u.barycoord=h}return u}class Gy extends En{constructor(e=null,t=1,i=1,r,s,o,a,l,c=hn,u=hn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fg extends dn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xs=new xt,Og=new xt,cc=[],zg=new ts,LE=new xt,la=new it,ca=new Go;class Vo extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,LE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),zg.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(zg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Go),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),ca.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),e.ray.intersectsSphere(ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),Og.multiplyMatrices(i,Xs),la.matrixWorld=Og,la.raycast(e,cc);for(let o=0,a=cc.length;o<a;o++){const l=cc[o];l.instanceId=s,l.object=this,t.push(l)}cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gy(new Float32Array(r*this.count),r,this.count,wm,bi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ls=new Go,IE=new Z(.5,.5),uc=new D;class hl{constructor(e=new Pr,t=new Pr,i=new Pr,r=new Pr,s=new Pr,o=new Pr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],_=s[10],p=s[11],m=s[12],M=s[13],y=s[14],E=s[15];if(r[0].setComponents(c-o,d-u,p-g,E-m).normalize(),r[1].setComponents(c+o,d+u,p+g,E+m).normalize(),r[2].setComponents(c+a,d+h,p+x,E+M).normalize(),r[3].setComponents(c-a,d-h,p-x,E-M).normalize(),i)r[4].setComponents(l,f,_,y).normalize(),r[5].setComponents(c-l,d-f,p-_,E-y).normalize();else if(r[4].setComponents(c-l,d-f,p-_,E-y).normalize(),t===Ri)r[5].setComponents(c+l,d+f,p+_,E+y).normalize();else if(t===ul)r[5].setComponents(l,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const t=IE.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(uc.x=r.normal.x>0?e.max.x:e.min.x,uc.y=r.normal.y>0?e.max.y:e.min.y,uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const kg=new xt;class Nm{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];kg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new hl),i[r].setFromProjectionMatrix(kg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Nm().copy(this)}}class Vy extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bg=new xt,sp=new Hy,hc=new Go,fc=new D;class NE extends Xt{constructor(e=new It,t=new Vy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(r),hc.radius+=s,e.ray.intersectsSphere(hc)===!1)return;Bg.copy(r).invert(),sp.copy(e.ray).applyMatrix4(Bg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const _=c.getX(g);fc.fromBufferAttribute(h,_),Hg(fc,_,l,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)fc.fromBufferAttribute(h,g),Hg(fc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hg(n,e,t,i,r,s,o){const a=sp.distanceSqToPoint(n);if(a<t){const l=new D;sp.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Wy extends En{constructor(e=[],t=Ro,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cu extends En{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class No extends En{constructor(e,t,i=qi,r,s,o,a=hn,l=hn,c,u=Jr,h=1){if(u!==Jr&&u!==Br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Xy extends No{constructor(e,t=qi,i=Ro,r,s,o=hn,a=hn,l,c=Jr){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yy extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Cs extends It{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function g(x,_,p,m,M,y,E,S,v,w,R){const T=y/v,C=E/w,I=y/2,F=E/2,L=S/2,k=v+1,Q=w+1;let H=0,G=0;const B=new D;for(let W=0;W<Q;W++){const J=W*C-F;for(let ce=0;ce<k;ce++){const re=ce*T-I;B[x]=re*m,B[_]=J*M,B[p]=L,c.push(B.x,B.y,B.z),B[x]=0,B[_]=0,B[p]=S>0?1:-1,u.push(B.x,B.y,B.z),h.push(ce/v),h.push(1-W/w),H+=1}}for(let W=0;W<w;W++)for(let J=0;J<v;J++){const ce=f+J+k*W,re=f+J+k*(W+1),j=f+(J+1)+k*(W+1),oe=f+(J+1)+k*W;l.push(ce,re,oe),l.push(re,j,oe),G+=6}a.addGroup(d,G,R),d+=G,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dm extends It{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=i*2+s,x=r+1,_=new D,p=new D;for(let m=0;m<=g;m++){let M=0,y=0,E=0,S=0;if(m<=i){const R=m/i,T=R*Math.PI/2;y=-u-e*Math.cos(T),E=e*Math.sin(T),S=-e*Math.cos(T),M=R*h}else if(m<=i+s){const R=(m-i)/s;y=-u+R*t,E=e,S=0,M=h+R*f}else{const R=(m-i-s)/i,T=R*Math.PI/2;y=u+e*Math.sin(T),E=e*Math.cos(T),S=e*Math.sin(T),M=h+f+R*h}const v=Math.max(0,Math.min(1,M/d));let w=0;m===0?w=.5/r:m===g&&(w=-.5/r);for(let R=0;R<=r;R++){const T=R/r,C=T*Math.PI*2,I=Math.sin(C),F=Math.cos(C);p.x=-E*F,p.y=y,p.z=E*I,a.push(p.x,p.y,p.z),_.set(-E*F,S,E*I),_.normalize(),l.push(_.x,_.y,_.z),c.push(T+w,v)}if(m>0){const R=(m-1)*x;for(let T=0;T<r;T++){const C=R+T,I=R+T+1,F=m*x+T,L=m*x+T+1;o.push(C,I,F),o.push(I,L,F)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class rh extends It{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new D,u=new Z;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=i+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Et extends It{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const x=[],_=i/2;let p=0;m(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function m(){const y=new D,E=new D;let S=0;const v=(t-e)/i;for(let w=0;w<=s;w++){const R=[],T=w/s,C=T*(t-e)+e;for(let I=0;I<=r;I++){const F=I/r,L=F*l+a,k=Math.sin(L),Q=Math.cos(L);E.x=C*k,E.y=-T*i+_,E.z=C*Q,h.push(E.x,E.y,E.z),y.set(k,v,Q).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-T),R.push(g++)}x.push(R)}for(let w=0;w<r;w++)for(let R=0;R<s;R++){const T=x[R][w],C=x[R+1][w],I=x[R+1][w+1],F=x[R][w+1];(e>0||R!==0)&&(u.push(T,C,F),S+=3),(t>0||R!==s-1)&&(u.push(C,I,F),S+=3)}c.addGroup(p,S,0),p+=S}function M(y){const E=g,S=new Z,v=new D;let w=0;const R=y===!0?e:t,T=y===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,_*T,0),f.push(0,T,0),d.push(.5,.5),g++;const C=g;for(let I=0;I<=r;I++){const L=I/r*l+a,k=Math.cos(L),Q=Math.sin(L);v.x=R*Q,v.y=_*T,v.z=R*k,h.push(v.x,v.y,v.z),f.push(0,T,0),S.x=k*.5+.5,S.y=Q*.5*T+.5,d.push(S.x,S.y),g++}for(let I=0;I<r;I++){const F=E+I,L=C+I;y===!0?u.push(L,L+1,F):u.push(L+1,L,F),w+=3}c.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Um extends It{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(s.slice(),3)),this.setAttribute("uv",new ct(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const M=new D,y=new D,E=new D;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],y),d(t[S+2],E),l(M,y,E,m)}function l(m,M,y,E){const S=E+1,v=[];for(let w=0;w<=S;w++){v[w]=[];const R=m.clone().lerp(y,w/S),T=M.clone().lerp(y,w/S),C=S-w;for(let I=0;I<=C;I++)I===0&&w===S?v[w][I]=R:v[w][I]=R.clone().lerp(T,I/C)}for(let w=0;w<S;w++)for(let R=0;R<2*(S-w)-1;R++){const T=Math.floor(R/2);R%2===0?(f(v[w][T+1]),f(v[w+1][T]),f(v[w][T])):(f(v[w][T+1]),f(v[w+1][T+1]),f(v[w+1][T]))}}function c(m){const M=new D;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(m),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function u(){const m=new D;for(let M=0;M<s.length;M+=3){m.x=s[M+0],m.y=s[M+1],m.z=s[M+2];const y=_(m)/2/Math.PI+.5,E=p(m)/Math.PI+.5;o.push(y,1-E)}g(),h()}function h(){for(let m=0;m<o.length;m+=6){const M=o[m+0],y=o[m+2],E=o[m+4],S=Math.max(M,y,E),v=Math.min(M,y,E);S>.9&&v<.1&&(M<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),E<.2&&(o[m+4]+=1))}}function f(m){s.push(m.x,m.y,m.z)}function d(m,M){const y=m*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){const m=new D,M=new D,y=new D,E=new D,S=new Z,v=new Z,w=new Z;for(let R=0,T=0;R<s.length;R+=9,T+=6){m.set(s[R+0],s[R+1],s[R+2]),M.set(s[R+3],s[R+4],s[R+5]),y.set(s[R+6],s[R+7],s[R+8]),S.set(o[T+0],o[T+1]),v.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),E.copy(m).add(M).add(y).divideScalar(3);const C=_(E);x(S,T+0,m,C),x(v,T+2,M,C),x(w,T+4,y,C)}}function x(m,M,y,E){E<0&&m.x===1&&(o[M]=m.x-1),y.x===0&&y.z===0&&(o[M]=E/2/Math.PI+.5)}function _(m){return Math.atan2(m.z,-m.x)}function p(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Um(e.vertices,e.indices,e.radius,e.detail)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Z:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new xt;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ot(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ot(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Fm extends Ki{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Z){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class DE extends Fm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Om(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Gg=new D,Vg=new D,uf=new Om,hf=new Om,ff=new Om;class UE extends Ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Vg.subVectors(r[0],r[1]).add(r[0]),c=Vg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Gg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Gg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),_<1e-4&&(_=x),uf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,_),hf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,_),ff.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,_)}else this.curveType==="catmullrom"&&(uf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),hf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ff.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(uf.calc(l),hf.calc(l),ff.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Wg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function FE(n,e){const t=1-n;return t*t*e}function OE(n,e){return 2*(1-n)*n*e}function zE(n,e){return n*n*e}function Ha(n,e,t,i){return FE(n,e)+OE(n,t)+zE(n,i)}function kE(n,e){const t=1-n;return t*t*t*e}function BE(n,e){const t=1-n;return 3*t*t*n*e}function HE(n,e){return 3*(1-n)*n*n*e}function GE(n,e){return n*n*n*e}function Ga(n,e,t,i,r){return kE(n,e)+BE(n,t)+HE(n,i)+GE(n,r)}class qy extends Ki{constructor(e=new Z,t=new Z,i=new Z,r=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ga(e,r.x,s.x,o.x,a.x),Ga(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class VE extends Ki{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ga(e,r.x,s.x,o.x,a.x),Ga(e,r.y,s.y,o.y,a.y),Ga(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $y extends Ki{constructor(e=new Z,t=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class WE extends Ki{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ky extends Ki{constructor(e=new Z,t=new Z,i=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ha(e,r.x,s.x,o.x),Ha(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class XE extends Ki{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ha(e,r.x,s.x,o.x),Ha(e,r.y,s.y,o.y),Ha(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zy extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Z){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Wg(a,l.x,c.x,u.x,h.x),Wg(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Z().fromArray(r))}return this}}var Xg=Object.freeze({__proto__:null,ArcCurve:DE,CatmullRomCurve3:UE,CubicBezierCurve:qy,CubicBezierCurve3:VE,EllipseCurve:Fm,LineCurve:$y,LineCurve3:WE,QuadraticBezierCurve:Ky,QuadraticBezierCurve3:XE,SplineCurve:Zy});class YE extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xg[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Xg[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class op extends YE{constructor(e){super(),this.type="Path",this.currentPoint=new Z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new $y(this.currentPoint.clone(),new Z(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Ky(this.currentPoint.clone(),new Z(e,t),new Z(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new qy(this.currentPoint.clone(),new Z(e,t),new Z(i,r),new Z(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Zy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Fm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Jy extends op{constructor(e){super(e),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new op().fromJSON(r))}return this}}function qE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Qy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=QE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){const d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return fl(s,o,t,a,l,c,0),o}function Qy(n,e,t,i,r){let s;if(r===cT(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Yg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Yg(o/i|0,n[o],n[o+1],s);return s&&Do(s,s.next)&&(pl(s),s=s.next),s}function Ts(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Do(t,t.next)||Ht(t.prev,t,t.next)===0)){if(pl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function fl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&iT(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?KE(n,i,r,s):$E(n)){e.push(l.i,n.i,c.i),pl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=ZE(Ts(n),e),fl(n,e,t,i,r,s,2)):o===2&&JE(n,e,t,i,r,s):fl(Ts(n),e,t,i,r,s,1);break}}}function $E(n){const e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Sa(r,a,s,l,o,c,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function KE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ht(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),_=Math.max(u,h,f),p=ap(d,g,e,t,i),m=ap(x,_,e,t,i);let M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=m;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=_&&M!==r&&M!==o&&Sa(a,u,l,h,c,f,M.x,M.y)&&Ht(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=_&&y!==r&&y!==o&&Sa(a,u,l,h,c,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=_&&M!==r&&M!==o&&Sa(a,u,l,h,c,f,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=_&&y!==r&&y!==o&&Sa(a,u,l,h,c,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ZE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Do(i,r)&&eM(i,t,t.next,r)&&dl(i,r)&&dl(r,i)&&(e.push(i.i,t.i,r.i),pl(t),pl(t.next),t=n=r),t=t.next}while(t!==n);return Ts(t)}function JE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&oT(o,a)){let l=tM(o,a);o=Ts(o,o.next),l=Ts(l,l.next),fl(o,e,t,i,r,s,0),fl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function QE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Qy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(sT(c))}r.sort(jE);for(let s=0;s<r.length;s++)t=eT(r[s],t);return t}function jE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function eT(n,e){const t=tT(n,e);if(!t)return e;const i=tM(t,n);return Ts(i,i.next),Ts(t,t.next)}function tT(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Do(n,t))return t;do{if(Do(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&jy(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);dl(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&nT(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function nT(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function iT(n,e,t,i){let r=n;do r.z===0&&(r.z=ap(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,rT(r)}function rT(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function ap(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function sT(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function jy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Sa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&jy(n,e,t,i,r,s,o,a)}function oT(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!aT(n,e)&&(dl(n,e)&&dl(e,n)&&lT(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||Do(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Do(n,e){return n.x===e.x&&n.y===e.y}function eM(n,e,t,i){const r=pc(Ht(n,e,t)),s=pc(Ht(n,e,i)),o=pc(Ht(t,i,n)),a=pc(Ht(t,i,e));return!!(r!==s&&o!==a||r===0&&dc(n,t,e)||s===0&&dc(n,i,e)||o===0&&dc(t,n,i)||a===0&&dc(t,e,i))}function dc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pc(n){return n>0?1:n<0?-1:0}function aT(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&eM(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function dl(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function lT(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function tM(n,e){const t=lp(n.i,n.x,n.y),i=lp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Yg(n,e,t,i){const r=lp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function pl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cT(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class uT{static triangulate(e,t,i=2){return qE(e,t,i)}}class Va{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Va.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];qg(e),$g(i,e);let o=e.length;t.forEach(qg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,$g(i,t[l]);const a=uT.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function qg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $g(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class sh extends Um{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sh(e.radius,e.detail)}}class Yi extends It{constructor(e=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new D,f=new Z,d=new D,g=new D,x=new D;let _=0,p=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:_=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,d.x=p*1,d.y=-_,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:_=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,d.x=p*1,d.y=-_,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let m=0;m<=t;m++){const M=i+m*u*r,y=Math.sin(M),E=Math.cos(M);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*y,h.y=e[S].y,h.z=e[S].x*E,o.push(h.x,h.y,h.z),f.x=m/t,f.y=S/(e.length-1),a.push(f.x,f.y);const v=l[3*S+0]*y,w=l[3*S+1],R=l[3*S+0]*E;c.push(v,w,R)}}for(let m=0;m<t;m++)for(let M=0;M<e.length-1;M++){const y=M+m*e.length,E=y,S=y+e.length,v=y+e.length+1,w=y+1;s.push(E,S,w),s.push(v,w,S)}this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.points,e.segments,e.phiStart,e.phiLength)}}class ns extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],_=[];for(let p=0;p<u;p++){const m=p*f-o;for(let M=0;M<c;M++){const y=M*h-s;g.push(y,-m,0),x.push(0,0,1),_.push(M/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<a;m++){const M=m+c*p,y=m+c*(p+1),E=m+1+c*(p+1),S=m+1+c*p;d.push(M,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.widthSegments,e.heightSegments)}}class Sl extends It{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let h=e;const f=(t-e)/r,d=new D,g=new Z;for(let x=0;x<=r;x++){for(let _=0;_<=i;_++){const p=s+_/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<r;x++){const _=x*(i+1);for(let p=0;p<i;p++){const m=p+_,M=m,y=m+i+1,E=m+i+2,S=m+1;a.push(M,y,S),a.push(y,E,S)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zm extends It{constructor(e=new Jy([new Z(0,.5),new Z(-.5,-.5),new Z(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(s,3)),this.setAttribute("uv",new ct(o,2));function c(u){const h=r.length/3,f=u.extractPoints(t);let d=f.shape;const g=f.holes;Va.isClockWise(d)===!1&&(d=d.reverse());for(let _=0,p=g.length;_<p;_++){const m=g[_];Va.isClockWise(m)===!0&&(g[_]=m.reverse())}const x=Va.triangulateShape(d,g);for(let _=0,p=g.length;_<p;_++){const m=g[_];d=d.concat(m)}for(let _=0,p=d.length;_<p;_++){const m=d[_];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let _=0,p=x.length;_<p;_++){const m=x[_],M=m[0]+h,y=m[1]+h,E=m[2]+h;i.push(M,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return hT(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new zm(i,e.curveSegments)}}function hT(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class wn extends It{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new D,f=new D,d=[],g=[],x=[],_=[];for(let p=0;p<=i;p++){const m=[],M=p/i,y=o+M*a,E=e*Math.cos(y),S=Math.sqrt(e*e-E*E);let v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const R=w/t,T=r+R*s;h.x=-S*Math.cos(T),h.y=E,h.z=S*Math.sin(T),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),_.push(R+v,1-M),m.push(c++)}u.push(m)}for(let p=0;p<i;p++)for(let m=0;m<t;m++){const M=u[p][m+1],y=u[p][m],E=u[p+1][m],S=u[p+1][m+1];(p!==0||o>0)&&d.push(M,y,S),(p!==i-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ci extends It{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new D,d=new D,g=new D;for(let x=0;x<=i;x++){const _=o+x/i*a;for(let p=0;p<=r;p++){const m=p/r*s;d.x=(e+t*Math.cos(_))*Math.cos(m),d.y=(e+t*Math.cos(_))*Math.sin(m),d.z=t*Math.sin(_),c.push(d.x,d.y,d.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(p/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let _=1;_<=r;_++){const p=(r+1)*x+_-1,m=(r+1)*(x-1)+_-1,M=(r+1)*(x-1)+_,y=(r+1)*x+_;l.push(p,m,y),l.push(m,M,y)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Uo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Kg(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Kg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pn(n){const e={};for(let t=0;t<n.length;t++){const i=Uo(n[t]);for(const r in i)e[r]=i[r]}return e}function Kg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fT(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nM(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const ml={clone:Uo,merge:Pn};var dT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dT,this.fragmentShader=pT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Uo(e.uniforms),this.uniformsGroups=fT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(r.value);break;case"v2":this.uniforms[i].value=new Z().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class iM extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dt extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fr extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mT extends $i{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zg extends $i{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class rM extends $i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gT extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vT extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class wl extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class sM extends wl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const df=new xt,Jg=new D,Qg=new D;class km{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Jg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jg),Qg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(df,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ul||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const mc=new D,gc=new Ni,Fi=new D;class oM extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mc,gc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(mc,gc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new D,jg=new Z,ev=new Z;class Nn extends oM{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,jg,ev),t.subVectors(ev,jg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ka*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class _T extends km{constructor(){super(new Nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Io*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class xT extends wl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new _T}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class yT extends km{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}}class aM extends wl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new yT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Bm extends oM{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class MT extends km{constructor(){super(new Bm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cp extends wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new MT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ys=-90,qs=1;class up extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Nn(Ys,qs,e,t);r.layers=this.layers,this.add(r);const s=new Nn(Ys,qs,e,t);s.layers=this.layers,this.add(s);const o=new Nn(Ys,qs,e,t);o.layers=this.layers,this.add(o);const a=new Nn(Ys,qs,e,t);a.layers=this.layers,this.add(a);const l=new Nn(Ys,qs,e,t);l.layers=this.layers,this.add(l);const c=new Nn(Ys,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ST extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class wT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ET.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ET(){this._document.hidden===!1&&this.reset()}function tv(n,e,t,i){const r=TT(i);switch(t){case Ay:return n*e;case wm:return n*e/r.components*r.byteLength;case Em:return n*e/r.components*r.byteLength;case Es:return n*e*2/r.components*r.byteLength;case Tm:return n*e*2/r.components*r.byteLength;case by:return n*e*3/r.components*r.byteLength;case Vi:return n*e*4/r.components*r.byteLength;case Am:return n*e*4/r.components*r.byteLength;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yc:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pd:case Id:return Math.max(n,16)*Math.max(e,8)/4;case Cd:case Ld:return Math.max(n,8)*Math.max(e,8)/2;case Nd:case Dd:case Fd:case Od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ud:case Su:case zd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $d:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jd:case ep:case tp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case np:case ip:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wu:case rp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function TT(n){switch(n){case Qn:case Sy:return{byteLength:1,components:1};case cl:case wy:case Fn:return{byteLength:2,components:1};case Mm:case Sm:return{byteLength:2,components:4};case qi:case ym:case bi:return{byteLength:4,components:1};case Ey:case Ty:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dm}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lM(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function AT(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var bT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RT=`#ifdef USE_ALPHAHASH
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
#endif`,CT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NT=`#ifdef USE_AOMAP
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
#endif`,DT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UT=`#ifdef USE_BATCHING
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
#endif`,FT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,BT=`#ifdef USE_IRIDESCENCE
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
#endif`,HT=`#ifdef USE_BUMPMAP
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
#endif`,GT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,VT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$T=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,KT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ZT=`#define PI 3.141592653589793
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
} // validated`,JT=`vec3 transformedNormal = objectNormal;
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
#endif`,QT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n2="gl_FragColor = linearToOutputTexel( gl_FragColor );",i2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r2=`#ifdef USE_ENVMAP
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
#endif`,s2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o2=`#ifdef USE_ENVMAP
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
#endif`,a2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l2=`#ifdef USE_ENVMAP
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
#endif`,c2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d2=`#ifdef USE_GRADIENTMAP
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
}`,p2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_2=`#ifdef USE_ENVMAP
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
#endif`,x2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w2=`PhysicalMaterial material;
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
#endif`,E2=`uniform sampler2D dfgLUT;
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
}`,T2=`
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
#endif`,A2=`#if defined( RE_IndirectDiffuse )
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
#endif`,b2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F2=`#if defined( USE_POINTS_UV )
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
#endif`,O2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B2=`#if defined( USE_MORPHCOLORS )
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
#endif`,H2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G2=`#ifdef USE_MORPHTARGETS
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
#endif`,V2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K2=`#ifdef USE_NORMALMAP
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
#endif`,Z2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hA=`float getShadowMask() {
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
}`,fA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dA=`#ifdef USE_SKINNING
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
#endif`,pA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mA=`#ifdef USE_SKINNING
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
#endif`,gA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_A=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yA=`#ifdef USE_TRANSMISSION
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
#endif`,MA=`#ifdef USE_TRANSMISSION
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const AA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bA=`uniform sampler2D t2D;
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`uniform float backgroundBlurriness;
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
}`,PA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`#include <common>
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
}`,NA=`#if DEPTH_PACKING == 3200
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
}`,DA=`#define DISTANCE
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
}`,UA=`#define DISTANCE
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
}`,FA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zA=`uniform float scale;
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
}`,kA=`uniform vec3 diffuse;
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
}`,BA=`#include <common>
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
}`,HA=`uniform vec3 diffuse;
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
}`,GA=`#define LAMBERT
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
}`,VA=`#define LAMBERT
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
}`,WA=`#define MATCAP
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
}`,XA=`#define MATCAP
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
}`,YA=`#define NORMAL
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
}`,qA=`#define NORMAL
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
}`,$A=`#define PHONG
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
}`,KA=`#define PHONG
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
}`,ZA=`#define STANDARD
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
}`,JA=`#define STANDARD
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
}`,QA=`#define TOON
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
}`,jA=`#define TOON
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
}`,eb=`uniform float size;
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,rb=`uniform float rotation;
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
}`,sb=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:bT,alphahash_pars_fragment:RT,alphamap_fragment:CT,alphamap_pars_fragment:PT,alphatest_fragment:LT,alphatest_pars_fragment:IT,aomap_fragment:NT,aomap_pars_fragment:DT,batching_pars_vertex:UT,batching_vertex:FT,begin_vertex:OT,beginnormal_vertex:zT,bsdfs:kT,iridescence_fragment:BT,bumpmap_pars_fragment:HT,clipping_planes_fragment:GT,clipping_planes_pars_fragment:VT,clipping_planes_pars_vertex:WT,clipping_planes_vertex:XT,color_fragment:YT,color_pars_fragment:qT,color_pars_vertex:$T,color_vertex:KT,common:ZT,defaultnormal_vertex:JT,displacementmap_pars_vertex:QT,displacementmap_vertex:jT,emissivemap_fragment:e2,emissivemap_pars_fragment:t2,colorspace_fragment:n2,colorspace_pars_fragment:i2,envmap_fragment:r2,envmap_common_pars_fragment:s2,envmap_pars_fragment:o2,envmap_pars_vertex:a2,envmap_physical_pars_fragment:_2,envmap_vertex:l2,fog_vertex:c2,fog_pars_vertex:u2,fog_fragment:h2,fog_pars_fragment:f2,gradientmap_pars_fragment:d2,lightmap_pars_fragment:p2,lights_lambert_fragment:m2,lights_lambert_pars_fragment:g2,lights_pars_begin:v2,lights_toon_fragment:x2,lights_toon_pars_fragment:y2,lights_phong_fragment:M2,lights_phong_pars_fragment:S2,lights_physical_fragment:w2,lights_physical_pars_fragment:E2,lights_fragment_begin:T2,lights_fragment_maps:A2,lights_fragment_end:b2,lightprobes_pars_fragment:R2,logdepthbuf_fragment:C2,logdepthbuf_pars_fragment:P2,logdepthbuf_pars_vertex:L2,logdepthbuf_vertex:I2,map_fragment:N2,map_pars_fragment:D2,map_particle_fragment:U2,map_particle_pars_fragment:F2,metalnessmap_fragment:O2,metalnessmap_pars_fragment:z2,morphinstance_vertex:k2,morphcolor_vertex:B2,morphnormal_vertex:H2,morphtarget_pars_vertex:G2,morphtarget_vertex:V2,normal_fragment_begin:W2,normal_fragment_maps:X2,normal_pars_fragment:Y2,normal_pars_vertex:q2,normal_vertex:$2,normalmap_pars_fragment:K2,clearcoat_normal_fragment_begin:Z2,clearcoat_normal_fragment_maps:J2,clearcoat_pars_fragment:Q2,iridescence_pars_fragment:j2,opaque_fragment:eA,packing:tA,premultiplied_alpha_fragment:nA,project_vertex:iA,dithering_fragment:rA,dithering_pars_fragment:sA,roughnessmap_fragment:oA,roughnessmap_pars_fragment:aA,shadowmap_pars_fragment:lA,shadowmap_pars_vertex:cA,shadowmap_vertex:uA,shadowmask_pars_fragment:hA,skinbase_vertex:fA,skinning_pars_vertex:dA,skinning_vertex:pA,skinnormal_vertex:mA,specularmap_fragment:gA,specularmap_pars_fragment:vA,tonemapping_fragment:_A,tonemapping_pars_fragment:xA,transmission_fragment:yA,transmission_pars_fragment:MA,uv_pars_fragment:SA,uv_pars_vertex:wA,uv_vertex:EA,worldpos_vertex:TA,background_vert:AA,background_frag:bA,backgroundCube_vert:RA,backgroundCube_frag:CA,cube_vert:PA,cube_frag:LA,depth_vert:IA,depth_frag:NA,distance_vert:DA,distance_frag:UA,equirect_vert:FA,equirect_frag:OA,linedashed_vert:zA,linedashed_frag:kA,meshbasic_vert:BA,meshbasic_frag:HA,meshlambert_vert:GA,meshlambert_frag:VA,meshmatcap_vert:WA,meshmatcap_frag:XA,meshnormal_vert:YA,meshnormal_frag:qA,meshphong_vert:$A,meshphong_frag:KA,meshphysical_vert:ZA,meshphysical_frag:JA,meshtoon_vert:QA,meshtoon_frag:jA,points_vert:eb,points_frag:tb,shadow_vert:nb,shadow_frag:ib,sprite_vert:rb,sprite_frag:sb},Re={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Hi={basic:{uniforms:Pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Pn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Pn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Le(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Pn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Pn([Re.points,Re.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Pn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Pn([Re.common,Re.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Pn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Pn([Re.sprite,Re.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Pn([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Pn([Re.lights,Re.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Hi.physical={uniforms:Pn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const vc={r:0,b:0,g:0},ob=new xt,cM=new tt;cM.set(-1,0,0,0,1,0,0,0,1);function ab(n,e,t,i,r,s){const o=new Le(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function d(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){const y=m.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(m){let M=!1;const y=d(m);y===null?_(o,a):y&&y.isColor&&(_(y,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(m,M){const y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new it(new Cs(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Uo(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ob.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cM),c.material.toneMapped=dt.getTransfer(y.colorSpace)!==Mt,(u!==y||h!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new it(new ns(2,2),new ei({name:"BackgroundMaterial",uniforms:Uo(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,M){m.getRGB(vc,nM(n)),t.buffers.color.setClear(vc.r,vc.g,vc.b,M,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,M=1){o.set(m),a=M,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,_(o,a)},render:g,addToRenderList:x,dispose:p}}function lb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(C,I,F,L,k){let Q=!1;const H=h(C,L,F,I);s!==H&&(s=H,c(s.object)),Q=d(C,L,F,k),Q&&g(C,L,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(C,I,F,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,I,F,L){const k=L.wireframe===!0;let Q=i[I.id];Q===void 0&&(Q={},i[I.id]=Q);const H=C.isInstancedMesh===!0?C.id:0;let G=Q[H];G===void 0&&(G={},Q[H]=G);let B=G[F.id];B===void 0&&(B={},G[F.id]=B);let W=B[k];return W===void 0&&(W=f(l()),B[k]=W),W}function f(C){const I=[],F=[],L=[];for(let k=0;k<t;k++)I[k]=0,F[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,I,F,L){const k=s.attributes,Q=I.attributes;let H=0;const G=F.getAttributes();for(const B in G)if(G[B].location>=0){const J=k[B];let ce=Q[B];if(ce===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor)),J===void 0||J.attribute!==ce||ce&&J.data!==ce.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function g(C,I,F,L){const k={},Q=I.attributes;let H=0;const G=F.getAttributes();for(const B in G)if(G[B].location>=0){let J=Q[B];J===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));const ce={};ce.attribute=J,J&&J.data&&(ce.data=J.data),k[B]=ce,H++}s.attributes=k,s.attributesNum=H,s.index=L}function x(){const C=s.newAttributes;for(let I=0,F=C.length;I<F;I++)C[I]=0}function _(C){p(C,0)}function p(C,I){const F=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;F[C]=1,L[C]===0&&(n.enableVertexAttribArray(C),L[C]=1),k[C]!==I&&(n.vertexAttribDivisor(C,I),k[C]=I)}function m(){const C=s.newAttributes,I=s.enabledAttributes;for(let F=0,L=I.length;F<L;F++)I[F]!==C[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function M(C,I,F,L,k,Q,H){H===!0?n.vertexAttribIPointer(C,I,F,k,Q):n.vertexAttribPointer(C,I,F,L,k,Q)}function y(C,I,F,L){x();const k=L.attributes,Q=F.getAttributes(),H=I.defaultAttributeValues;for(const G in Q){const B=Q[G];if(B.location>=0){let W=k[G];if(W===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){const J=W.normalized,ce=W.itemSize,re=e.get(W);if(re===void 0)continue;const j=re.buffer,oe=re.type,me=re.bytesPerElement,fe=oe===n.INT||oe===n.UNSIGNED_INT||W.gpuType===ym;if(W.isInterleavedBufferAttribute){const _e=W.data,Ie=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ve=W.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ee=0;Ee<B.locationSize;Ee++)p(B.location+Ee,_e.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ee=0;Ee<B.locationSize;Ee++)_(B.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ee=0;Ee<B.locationSize;Ee++)M(B.location+Ee,ce/B.locationSize,oe,J,Ie*me,(Ve+ce/B.locationSize*Ee)*me,fe)}else{if(W.isInstancedBufferAttribute){for(let _e=0;_e<B.locationSize;_e++)p(B.location+_e,W.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let _e=0;_e<B.locationSize;_e++)_(B.location+_e);n.bindBuffer(n.ARRAY_BUFFER,j);for(let _e=0;_e<B.locationSize;_e++)M(B.location+_e,ce/B.locationSize,oe,J,ce*me,ce/B.locationSize*_e*me,fe)}}else if(H!==void 0){const J=H[G];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(B.location,J);break;case 3:n.vertexAttrib3fv(B.location,J);break;case 4:n.vertexAttrib4fv(B.location,J);break;default:n.vertexAttrib1fv(B.location,J)}}}}m()}function E(){R();for(const C in i){const I=i[C];for(const F in I){const L=I[F];for(const k in L){const Q=L[k];for(const H in Q)u(Q[H].object),delete Q[H];delete L[k]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;const I=i[C.id];for(const F in I){const L=I[F];for(const k in L){const Q=L[k];for(const H in Q)u(Q[H].object),delete Q[H];delete L[k]}}delete i[C.id]}function v(C){for(const I in i){const F=i[I];for(const L in F){const k=F[L];if(k[C.id]===void 0)continue;const Q=k[C.id];for(const H in Q)u(Q[H].object),delete Q[H];delete k[C.id]}}}function w(C){for(const I in i){const F=i[I],L=C.isInstancedMesh===!0?C.id:0,k=F[L];if(k!==void 0){for(const Q in k){const H=k[Q];for(const G in H)u(H[G].object),delete H[G];delete k[Q]}delete F[L],Object.keys(F).length===0&&delete i[I]}}}function R(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:_,disableUnusedAttributes:m}}function cb(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function ub(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==Vi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const w=v===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Qn&&v!==bi&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:m,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:S}}function hb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Pr,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,_=h.clipShadows,p=n.get(h);if(!r||g===null||g.length===0||s&&!_)s?u(null):c();else{const m=s?0:i,M=m*4;let y=p.clippingState||null;l.value=y,y=u(g,f,M,d);for(let E=0;E!==M;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){const x=h!==null?h.length:0;let _=null;if(x!==0){if(_=l.value,g!==!0||_===null){const p=d+x*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(_===null||_.length<p)&&(_=new Float32Array(p));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(h[M]).applyMatrix4(m,a),o.normal.toArray(_,y),_[y+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}class Hm extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Wy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cs(5,5,5),s=new ei({name:"CubemapFromEquirect",uniforms:Uo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:vs});s.uniforms.tEquirect.value=t;const o=new it(r,s),a=t.minFilter;return t.minFilter===kr&&(t.minFilter=Vn),new up(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const nv=256,fb=3,db=20,uM=256,hM=16,pb=3,mb=new D,gb=new Le;class gl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new up(1,10,null),this._boxMesh=new it(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=mb}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(gb));const _=new up(i,r,u);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nv,Ny(e))}_fromTexture(e,t){e.mapping===Ro||e.mapping===ll?this._setSize(e.image.length===0?nv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=iv(e,!1,!1),i=Math.log2(e)-fb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=iv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ro||e.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=sv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vb(),this._integrationMaterial=_b());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/hM);for(let o=0;o<=i;o++){const a=gl.lodToRoughness(o,i);if(o>i-pb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(uM*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function iv(n,e,t){return new Hm(n,{minFilter:kr,generateMipmaps:e,type:Fn,colorSpace:Eu,depthBuffer:t})}function El(n,e,t){return new ei({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Un,blending:vs,depthTest:!1,depthWrite:!1})}function vb(){return El("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uM}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _b(){return El("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hM}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xb(){return El("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${db}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rv(){return El("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sv(){return El("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===zh||d===kh)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new Hm(g.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,g=d===zh||d===kh,x=d===Ro||d===ll;if(g||x){let _=t.get(f);const p=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new gl(n)),_=g?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const m=f.image;return g&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new gl(n)),_=g?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",u),_.texture):null}}}return f}function a(f,d){return d===zh?f.mapping=Ro:d===kh&&(f.mapping=ll),f}function l(f){let d=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Mb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&xo("WebGLRenderer: "+i+" extension not supported."),r}}}function Sb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const _ in x)e.update(x[_],n.ARRAY_BUFFER)}function h(g){const x=g.index,_=g.attributes.position;let p=0;if(_===void 0)return;const m=x!==null?x.array.length:_.array.length/3-1,M=_.count>=65535?zy:Oy,y=new M(Math.ceil(m/3)*6,1),E=y.array;if(x!==null){const v=x.array;p=x.version;for(let w=0,R=0;w<m;w+=3){const T=v[w+0],C=v[w+1],I=v[w+2];E[R++]=T,E[R++]=C,E[R++]=C,E[R++]=I,E[R++]=I,E[R++]=T}}else{p=_.version;for(let v=0,w=0;v<m;v+=3){const R=v+0,T=v+1,C=v+2;E[w++]=R,E[w++]=T,E[w++]=T,E[w++]=C,E[w++]=C,E[w++]=R}}y.version=p;const S=s.get(g);S&&e.remove(S),s.set(g,y)}function f(g){const x=s.get(g);if(x){const _=g.index;_!==null&&x.version<_.version&&h(g)}else h(g);return s.get(g)}function d(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function wb(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let x=0;for(let _=0;_<d;_++)x+=f[_];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Eb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Tb(n,e,t){const i=new WeakMap,r=new Bt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var d=T;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let E=a.attributes.position.count*y,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*S*4*h),w=new Dy(v,E,S,h);w.type=bi,w.needsUpdate=!0;const R=y*4;for(let C=0;C<h;C++){const I=p[C],F=m[C],L=M[C],k=E*S*4*C;for(let Q=0;Q<I.count;Q++){const H=Q*R;g===!0&&(r.fromBufferAttribute(I,Q),v[k+H+0]=r.x,v[k+H+1]=r.y,v[k+H+2]=r.z,v[k+H+3]=0),x===!0&&(r.fromBufferAttribute(F,Q),v[k+H+4]=r.x,v[k+H+5]=r.y,v[k+H+6]=r.z,v[k+H+7]=0),_===!0&&(r.fromBufferAttribute(L,Q),v[k+H+8]=r.x,v[k+H+9]=r.y,v[k+H+10]=r.z,v[k+H+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new Z(E,S)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Ab(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const bb={[pm]:"LINEAR_TONE_MAPPING",[mm]:"REINHARD_TONE_MAPPING",[gm]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[_m]:"AGX_TONE_MAPPING",[xm]:"NEUTRAL_TONE_MAPPING",[vm]:"CUSTOM_TONE_MAPPING"};function Rb(n,e,t,i,r,s){const o=new On(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new It;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));const h=new iM({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new it(u,h),d=new Bm(-1,1,1,-1,0,1);let g=null,x=null,_=!1,p,m=null,M=[],y=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let v=0;v<M.length;v++){const w=M[v];w.setSize&&w.setSize(E,S)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;const S=o.width,v=o.height;M.length>0&&a===null&&(a=new On(S,v,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new On(S,v,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&M.some(R=>R.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new No(S,v),s===!0&&(c.format=Br,c.type=Po)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let R=0;R<M.length;R++){const T=M[R];T.setSize&&T.setSize(S,v),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,S){if(_||E.toneMapping===ur&&M.length===0)return!1;if(m=S,S!==null){const v=S.width,w=S.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return y===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=ur,!0},this.hasRenderPass=function(){return y},this.end=function(E,S){E.toneMapping=p,_=!0;let v=o,w=a;for(let R=0;R<M.length;R++){const T=M[R];T.enabled!==!1&&(T.render(E,w,v,S),T.needsSwap!==!1&&(v=w,w=w===a?l:a))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,h.defines={},dt.getTransfer(g)===Mt&&(h.defines.SRGB_TRANSFER="");const R=bb[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(m),E.render(f,d),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const fM=new En,dM=new No(1,1),pM=new Xy(1),mM=new Dy,gM=new pE,vM=new Wy,ov=[],av=[],lv=new Float32Array(16),cv=new Float32Array(9),uv=new Float32Array(4);function Wo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=ov[r];if(s===void 0&&(s=new Float32Array(r),ov[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oh(n,e){let t=av[e];t===void 0&&(t=new Int32Array(e),av[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Nb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;uv.set(i),n.uniformMatrix2fv(this.addr,!1,uv),nn(t,i)}}function Db(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;cv.set(i),n.uniformMatrix3fv(this.addr,!1,cv),nn(t,i)}}function Ub(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;lv.set(i),n.uniformMatrix4fv(this.addr,!1,lv),nn(t,i)}}function Fb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function Bb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function Gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function Vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function ah(n){return n.version===0&&(n.compareFunction=Py,n.needsUpdate=!0),n}function Wb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ah(dM):s=fM,t.setTexture2D(e||s,r)}function Xb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gM,r)}function Yb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ah(pM):s=vM,t.setTextureCube(e||s,r)}function qb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||mM,r)}function $b(n){switch(n){case 5126:return Cb;case 35664:return Pb;case 35665:return Lb;case 35666:return Ib;case 35674:return Nb;case 35675:return Db;case 35676:return Ub;case 5124:case 35670:return Fb;case 35667:case 35671:return Ob;case 35668:case 35672:return zb;case 35669:case 35673:return kb;case 5125:return Bb;case 36294:return Hb;case 36295:return Gb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return qb}}function Kb(n,e){n.uniform1fv(this.addr,e)}function Zb(n,e){const t=Wo(e,this.size,2);n.uniform2fv(this.addr,t)}function Jb(n,e){const t=Wo(e,this.size,3);n.uniform3fv(this.addr,t)}function Qb(n,e){const t=Wo(e,this.size,4);n.uniform4fv(this.addr,t)}function jb(n,e){const t=Wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eR(n,e){const t=Wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tR(n,e){const t=Wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nR(n,e){n.uniform1iv(this.addr,e)}function iR(n,e){n.uniform2iv(this.addr,e)}function rR(n,e){n.uniform3iv(this.addr,e)}function sR(n,e){n.uniform4iv(this.addr,e)}function oR(n,e){n.uniform1uiv(this.addr,e)}function aR(n,e){n.uniform2uiv(this.addr,e)}function lR(n,e){n.uniform3uiv(this.addr,e)}function cR(n,e){n.uniform4uiv(this.addr,e)}function uR(n,e,t){const i=this.cache,r=e.length,s=oh(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=ah(dM):o=fM;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function hR(n,e,t){const i=this.cache,r=e.length,s=oh(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||gM,s[o])}function fR(n,e,t){const i=this.cache,r=e.length,s=oh(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ah(pM):o=vM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function dR(n,e,t){const i=this.cache,r=e.length,s=oh(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||mM,s[o])}function pR(n){switch(n){case 5126:return Kb;case 35664:return Zb;case 35665:return Jb;case 35666:return Qb;case 35674:return jb;case 35675:return eR;case 35676:return tR;case 5124:case 35670:return nR;case 35667:case 35671:return iR;case 35668:case 35672:return rR;case 35669:case 35673:return sR;case 5125:return oR;case 36294:return aR;case 36295:return lR;case 36296:return cR;case 35678:case 36198:case 36298:case 36306:case 35682:return uR;case 35679:case 36299:case 36307:return hR;case 35680:case 36300:case 36308:case 36293:return fR;case 36289:case 36303:case 36311:case 36292:return dR}}class mR{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$b(t.type)}}class gR{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pR(t.type)}}class vR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const pf=/(\w+)(\])?(\[|\.)?/g;function hv(n,e){n.seq.push(e),n.map[e.id]=e}function _R(n,e,t){const i=n.name,r=i.length;for(pf.lastIndex=0;;){const s=pf.exec(i),o=pf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){hv(t,c===void 0?new mR(a,n,e):new gR(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new vR(a),hv(t,h)),t=h}}}class $c{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);_R(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function fv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const xR=37297;let yR=0;function MR(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const dv=new tt;function SR(n){dt._getMatrix(dv,dt.workingColorSpace,n);const e=`mat3( ${dv.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Tu:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+MR(n.getShaderSource(e),a)}else return s}function wR(n,e){const t=SR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ER={[pm]:"Linear",[mm]:"Reinhard",[gm]:"Cineon",[nh]:"ACESFilmic",[_m]:"AgX",[xm]:"Neutral",[vm]:"Custom"};function TR(n,e){const t=ER[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _c=new D;function AR(){dt.getLuminanceCoefficients(_c);const n=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function RR(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function CR(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function wa(n){return n!==""}function mv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const PR=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(n){return n.replace(PR,LR)}function LR(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hp(t)}const IR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vv(n){return n.replace(IR,NR)}function NR(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _v(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const DR={[Vc]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function UR(n){return DR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const FR={[ll]:"ENVMAP_MODE_REFRACTION"};function OR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":FR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const zR={[th]:"ENVMAP_BLENDING_MULTIPLY",[Iw]:"ENVMAP_BLENDING_MIX",[Nw]:"ENVMAP_BLENDING_ADD"};function kR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zR[n.combine]||"ENVMAP_BLENDING_NONE"}function BR(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=UR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=OR(t),h=kR(t),f=bR(t),d=RR(s),g=r.createProgram();let x,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wa).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wa).join(`
`),_.length>0&&(_+=`
`)):(x=[_v(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),_=[_v(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?st.tonemapping_pars_fragment:"",t.toneMapping!==ur?TR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,wR("linearToOutputTexel",t.outputColorSpace),AR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),o=hp(o),o=mv(o,t),o=gv(o,t),a=hp(a),a=mv(a,t),a=gv(a,t),o=vv(o),a=vv(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===gg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=p+x+o,M=p+_+a,y=fv(r,r.VERTEX_SHADER,m),E=fv(r,r.FRAGMENT_SHADER,M);r.attachShader(g,y),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(T){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(y)||"",F=r.getShaderInfoLog(E)||"",L=C.trim(),k=I.trim(),Q=F.trim();let H=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,E);else{const B=pv(r,y,"vertex"),W=pv(r,E,"fragment");_t("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+B+`
`+W)}else L!==""?et("WebGLProgram: Program Info Log:",L):(k===""||Q==="")&&(G=!1);G&&(T.diagnostics={runnable:H,programLog:L,vertexShader:{log:k,prefix:x},fragmentShader:{log:Q,prefix:_}})}r.deleteShader(y),r.deleteShader(E),v=new $c(r,g),w=CR(r,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,xR)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yR++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}let HR=0;class GR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new VR(e),t.set(e,i)),i}}class VR{constructor(e){this.id=HR++,this.code=e,this.usedTimes=0}}function WR(n){return n===Es||n===Su||n===wu}function XR(n,e,t,i,r,s){const o=new Uy,a=new GR,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,w,R,T,C,I){const F=T.fog,L=C.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||k,Q),G=f[v.type];let B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));const W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=W!==void 0?W.length:0;let ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let re,j,oe,me;if(G){const ve=Hi[G];re=ve.vertexShader,j=ve.fragmentShader}else{re=v.vertexShader,j=v.fragmentShader;const ve=a.getVertexShaderStage(v),rt=a.getFragmentShaderStage(v);a.update(v,ve,rt),oe=ve.id,me=rt.id}const fe=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ie=C.isInstancedMesh===!0,Ve=C.isBatchedMesh===!0,Ee=!!v.map,He=!!v.matcap,Pe=!!H,Xe=Pe&&H.isPMREMTexture===!0,Ke=!!v.aoMap,at=!!v.lightMap,qe=!!v.bumpMap&&v.wireframe===!1,$=!!v.normalMap,ke=!!v.displacementMap,Ge=!!v.emissiveMap,Je=!!v.metalnessMap,We=!!v.roughnessMap,ue=v.anisotropy>0,O=v.clearcoat>0,pt=v.diffuseRoughness>0,lt=v.dispersion>0,Qe=v.retroreflectivity>0,ye=v.iridescence>0,vt=v.sheen>0,Ne=v.transmission>0,je=ue&&!!v.anisotropyMap,P=O&&!!v.clearcoatMap,A=O&&!!v.clearcoatNormalMap,X=O&&!!v.clearcoatRoughnessMap,he=pt&&!!v.diffuseRoughnessMap,ae=ye&&!!v.iridescenceMap,Me=ye&&!!v.iridescenceThicknessMap,Se=vt&&!!v.sheenColorMap,ne=vt&&!!v.sheenRoughnessMap,se=!!v.specularMap,ge=!!v.specularColorMap,N=!!v.specularIntensityMap,ie=Ne&&!!v.transmissionMap,te=Ne&&!!v.thicknessMap,we=!!v.gradientMap,xe=!!v.alphaMap,U=v.alphaTest>0,K=!!v.alphaHash,le=!!v.extensions;let V=ur;v.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(V=n.toneMapping);const de=Xe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:re,fragmentShader:j,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:me,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Ve,batchingColor:Ve&&C._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&C.instanceColor!==null,instancingMorph:Ie&&C.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ee,matcap:He,envMap:Pe,envMapMode:Pe&&H.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?de.length-1:null,envMapSize:Xe?de[0].width:null,aoMap:Ke,lightMap:at,bumpMap:qe,normalMap:$,displacementMap:ke,emissiveMap:Ge,normalMapObjectSpace:$&&v.normalMapType===Fw,normalMapTangentSpace:$&&v.normalMapType===Lo,packedNormalMap:$&&v.normalMapType===Lo&&WR(v.normalMap.format),metalnessMap:Je,roughnessMap:We,anisotropy:ue,anisotropyMap:je,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:pt,diffuseRoughnessMap:he,dispersion:lt,retroreflection:Qe,iridescence:ye,iridescenceMap:ae,iridescenceThicknessMap:Me,sheen:vt,sheenColorMap:Se,sheenRoughnessMap:ne,specularMap:se,specularColorMap:ge,specularIntensityMap:N,transmission:Ne,transmissionMap:ie,thicknessMap:te,gradientMap:we,opaque:v.transparent===!1&&v.blending===za&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:U,alphaHash:K,combine:v.combine,mapUv:Ee&&d(v.map.channel),aoMapUv:Ke&&d(v.aoMap.channel),lightMapUv:at&&d(v.lightMap.channel),bumpMapUv:qe&&d(v.bumpMap.channel),normalMapUv:$&&d(v.normalMap.channel),displacementMapUv:ke&&d(v.displacementMap.channel),emissiveMapUv:Ge&&d(v.emissiveMap.channel),metalnessMapUv:Je&&d(v.metalnessMap.channel),roughnessMapUv:We&&d(v.roughnessMap.channel),anisotropyMapUv:je&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(v.sheenRoughnessMap.channel),specularMapUv:se&&d(v.specularMap.channel),specularColorMapUv:ge&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:ie&&d(v.transmissionMap.channel),thicknessMapUv:te&&d(v.thicknessMap.channel),alphaMapUv:xe&&d(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&($||ue),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Ee||xe),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&$===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(ve=>ve.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:V,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ge&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===jt,flipSided:v.side===Un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:le&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&v.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(_(w,v),p(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function _(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){const w=f[v.type];let R;if(w){const T=Hi[w];R=ml.clone(T.uniforms)}else R=v.uniforms;return R}function M(v,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new BR(n,w,v,r),c.push(R),u.set(w,R)),R}function y(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:m,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:S}}function YR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function qR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,x,_,p){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:_,group:p},n[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=g,m.materialVariant=o(f),m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=_,m.group=p),e++,m}function l(f,d,g,x,_,p,m){m.reversedDepth===!0&&(_=-_);const M=a(f,d,g,x,_,p);g.transmission>0?i.push(M):g.transparent===!0?r.push(M):t.push(M)}function c(f,d,g,x,_,p){const m=a(f,d,g,x,_,p);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function u(f,d){t.length>1&&t.sort(f||qR),i.length>1&&i.sort(d||xv),r.length>1&&r.sort(d||xv)}function h(){for(let f=e,d=n.length;f<d;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function $R(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new yv,n.set(i,[o])):r>=s.length?(o=new yv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function KR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function ZR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let JR=0;function QR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jR(n){const e=new KR,t=ZR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const r=new D,s=new xt,o=new xt;function a(c){let u=0,h=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,g=0,x=0,_=0,p=0,m=0,M=0,y=0,E=0,S=0,v=0,w=0,R=0,T=0;c.sort(QR);for(let I=0,F=c.length;I<F;I++){const L=c[I],k=L.color,Q=L.intensity,H=L.distance;let G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Es?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=k.r*Q,h+=k.g*Q,f+=k.b*Q;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],Q);T++}else if(L.isSunLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=G;const ce=W.getViewportCount();for(let re=0;re<ce;re++)i.sunShadowMatrix[x+re]=W.getMatrix(re),i.sunShadowCascade[x+re]=W._cascadeData[re];x+=ce,g++}i.sun[d]=B,d++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[_]=J,i.directionalShadowMap[_]=G,i.directionalShadowMatrix[_]=L.shadow.matrix,E++}i.directional[_]=B,_++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(k).multiplyScalar(Q),B.distance=H,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[m]=B;const W=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,W.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[m]=W.matrix,L.castShadow){const J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[m]=J,i.spotShadowMap[m]=G,v++}m++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(k).multiplyScalar(Q),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=B,M++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const W=L.shadow,J=t.get(L);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=L.shadow.matrix,S++}i.point[p]=B,p++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(Q),B.groundColor.copy(L.groundColor).multiplyScalar(Q),i.hemi[y]=B,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.sunLength!==d||C.directionalLength!==_||C.pointLength!==p||C.spotLength!==m||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=_,i.spot.length=m,i.rectArea.length=M,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,C.sunLength=d,C.directionalLength=_,C.pointLength=p,C.spotLength=m,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=T,i.version=JR++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,_=0;const p=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const y=c[m];if(y.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),h++}else if(y.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(y.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Mv(n){const e=new jR(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function eC(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Mv(n),e.set(r,[a])):s>=o.length?(a=new Mv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const tC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iC=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],rC=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Sv=new xt,ua=new D,mf=new D;function sC(n,e,t){let i=new hl;const r=new Z,s=new Z,o=new Bt,a=new gT,l=new vT,c={},u=t.maxTextureSize,h={[ws]:Un,[Un]:ws,[jt]:jt},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:tC,fragmentShader:nC}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new it(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let p=this.type;this.render=function(S,v,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||S.length===0)return;this.type===_y&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vc);const R=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(vs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==this.type;F&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=S.length;L<k;L++){const Q=S[L],H=Q.shadow;if(H===void 0){et("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const G=H.getFrameExtents();r.multiply(G),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,H.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ma){if(Q.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new On(r.x,r.y,{format:Es,type:Fn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new No(r.x,r.y,bi),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=Jr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=hn,H.map.depthTexture.magFilter=hn}else Q.isPointLight?(H.map=new Hm(r.x),H.map.depthTexture=new Xy(r.x,qi)):(H.map=new On(r.x,r.y),H.map.depthTexture=new No(r.x,r.y,qi)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=Jr,this.type===Vc?(H.map.depthTexture.compareFunction=B?Cy:Ry,H.map.depthTexture.minFilter=Vn,H.map.depthTexture.magFilter=Vn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=hn,H.map.depthTexture.magFilter=hn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,w);const J=H.camera.layers.mask&4294967294?H.camera.layers:w.layers;for(let ce=0;ce<W;ce++){const re=H.getCamera(ce);if(Q.isPointLight){const j=H.camera,oe=H.matrix,me=Q.distance||j.far;me!==j.far&&(j.far=me,j.updateProjectionMatrix()),ua.setFromMatrixPosition(Q.matrixWorld),j.position.copy(ua),mf.copy(j.position),mf.add(iC[ce]),j.up.copy(rC[ce]),j.lookAt(mf),j.updateMatrixWorld(),oe.makeTranslation(-ua.x,-ua.y,-ua.z),Sv.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Sv,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(H.map),n.clear());const j=H.getViewport(ce);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),I.viewport(o)}i=H.getFrustum(ce),y(v,w,re,Q,J,this.type)}H.isPointLightShadow!==!0&&this.type===Ma&&m(H,w),H.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(R,T,C)};function m(S,v){const w=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new On(r.x,r.y,{format:Es,type:Fn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,w,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,w,d,x,null)}function M(S,v,w,R){let T=null;const C=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)T=C;else if(T=w.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=T.uuid,F=v.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let k=L[F];k===void 0&&(k=T.clone(),L[F]=k,v.addEventListener("dispose",E)),T=k}if(T.visible=v.visible,T.wireframe=v.wireframe,R===Ma?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:h[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const I=n.properties.get(T);I.light=w}return T}function y(S,v,w,R,T,C){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Ma)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const L=e.update(S),k=S.material;if(Array.isArray(k)){const Q=L.groups;for(let H=0,G=Q.length;H<G;H++){const B=Q[H],W=k[B.materialIndex];if(W&&W.visible){const J=M(S,W,R,C);S.onBeforeShadow(n,S,v,w,L,J,B),n.renderBufferDirect(w,null,L,J,S,B),S.onAfterShadow(n,S,v,w,L,J,B)}}}else if(k.visible){const Q=M(S,k,R,C);S.onBeforeShadow(n,S,v,w,L,Q,null),n.renderBufferDirect(w,null,L,Q,S,null),S.onAfterShadow(n,S,v,w,L,Q,null)}}const F=S.children;for(let L=0,k=F.length;L<k;L++)y(F[L],v,w,R,T,C)}function E(S){S.target.removeEventListener("dispose",E);for(const w in c){const R=c[w],T=S.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function oC(n,e){function t(){let N=!1;const ie=new Bt;let te=null;const we=new Bt(0,0,0,0);return{setMask:function(xe){te!==xe&&!N&&(n.colorMask(xe,xe,xe,xe),te=xe)},setLocked:function(xe){N=xe},setClear:function(xe,U,K,le,V){V===!0&&(xe*=le,U*=le,K*=le),ie.set(xe,U,K,le),we.equals(ie)===!1&&(n.clearColor(xe,U,K,le),we.copy(ie))},reset:function(){N=!1,te=null,we.set(-1,0,0,0)}}}function i(){let N=!1,ie=!1,te=null,we=null,xe=null;return{setReversed:function(U){if(ie!==U){const K=e.get("EXT_clip_control");U?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),ie=U;const le=xe;xe=null,this.setClear(le)}},getReversed:function(){return ie},setTest:function(U){U?_e(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(U){te!==U&&!N&&(n.depthMask(U),te=U)},setFunc:function(U){if(ie&&(U=Yw[U]),we!==U){switch(U){case Md:n.depthFunc(n.NEVER);break;case Sd:n.depthFunc(n.ALWAYS);break;case wd:n.depthFunc(n.LESS);break;case al:n.depthFunc(n.LEQUAL);break;case Ed:n.depthFunc(n.EQUAL);break;case Td:n.depthFunc(n.GEQUAL);break;case Ad:n.depthFunc(n.GREATER);break;case bd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=U}},setLocked:function(U){N=U},setClear:function(U){xe!==U&&(xe=U,ie&&(U=1-U),n.clearDepth(U))},reset:function(){N=!1,te=null,we=null,xe=null,ie=!1}}}function r(){let N=!1,ie=null,te=null,we=null,xe=null,U=null,K=null,le=null,V=null;return{setTest:function(de){N||(de?_e(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(de){ie!==de&&!N&&(n.stencilMask(de),ie=de)},setFunc:function(de,Ue,ve){(te!==de||we!==Ue||xe!==ve)&&(n.stencilFunc(de,Ue,ve),te=de,we=Ue,xe=ve)},setOp:function(de,Ue,ve){(U!==de||K!==Ue||le!==ve)&&(n.stencilOp(de,Ue,ve),U=de,K=Ue,le=ve)},setLocked:function(de){N=de},setClear:function(de){V!==de&&(n.clearStencil(de),V=de)},reset:function(){N=!1,ie=null,te=null,we=null,xe=null,U=null,K=null,le=null,V=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,g=[],x=null,_=!1,p=null,m=null,M=null,y=null,E=null,S=null,v=null,w=new Le(0,0,0),R=0,T=!1,C=null,I=null,F=null,L=null,k=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,G=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=G>=2);let W=null,J={};const ce=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),j=new Bt().fromArray(ce),oe=new Bt().fromArray(re);function me(N,ie,te,we){const xe=new Uint8Array(4),U=n.createTexture();n.bindTexture(N,U),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let K=0;K<te;K++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ie+K,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return U}const fe={};fe[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(al),qe(!1),$(dg),_e(n.CULL_FACE),Ke(vs);function _e(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Ie(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Ve(N,ie){return f[N]!==ie?(n.bindFramebuffer(N,ie),f[N]=ie,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ie),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ee(N,ie){let te=g,we=!1;if(N){te=d.get(ie),te===void 0&&(te=[],d.set(ie,te));const xe=N.textures;if(te.length!==xe.length||te[0]!==n.COLOR_ATTACHMENT0){for(let U=0,K=xe.length;U<K;U++)te[U]=n.COLOR_ATTACHMENT0+U;te.length=xe.length,we=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,we=!0);we&&n.drawBuffers(te)}function He(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Pe={[Qs]:n.FUNC_ADD,[mw]:n.FUNC_SUBTRACT,[gw]:n.FUNC_REVERSE_SUBTRACT};Pe[vw]=n.MIN,Pe[_w]=n.MAX;const Xe={[xw]:n.ZERO,[yw]:n.ONE,[Mw]:n.SRC_COLOR,[xy]:n.SRC_ALPHA,[bw]:n.SRC_ALPHA_SATURATE,[Tw]:n.DST_COLOR,[ww]:n.DST_ALPHA,[Sw]:n.ONE_MINUS_SRC_COLOR,[yy]:n.ONE_MINUS_SRC_ALPHA,[Aw]:n.ONE_MINUS_DST_COLOR,[Ew]:n.ONE_MINUS_DST_ALPHA,[Rw]:n.CONSTANT_COLOR,[Cw]:n.ONE_MINUS_CONSTANT_COLOR,[Pw]:n.CONSTANT_ALPHA,[Lw]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(N,ie,te,we,xe,U,K,le,V,de){if(N===vs){_===!0&&(Ie(n.BLEND),_=!1);return}if(_===!1&&(_e(n.BLEND),_=!0),N!==pw){if(N!==p||de!==T){if((m!==Qs||E!==Qs)&&(n.blendEquation(n.FUNC_ADD),m=Qs,E=Qs),de)switch(N){case za:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mu:n.blendFunc(n.ONE,n.ONE);break;case pg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",N);break}else switch(N){case za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pg:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mg:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",N);break}M=null,y=null,S=null,v=null,w.set(0,0,0),R=0,p=N,T=de}return}xe=xe||ie,U=U||te,K=K||we,(ie!==m||xe!==E)&&(n.blendEquationSeparate(Pe[ie],Pe[xe]),m=ie,E=xe),(te!==M||we!==y||U!==S||K!==v)&&(n.blendFuncSeparate(Xe[te],Xe[we],Xe[U],Xe[K]),M=te,y=we,S=U,v=K),(le.equals(w)===!1||V!==R)&&(n.blendColor(le.r,le.g,le.b,V),w.copy(le),R=V),p=N,T=!1}function at(N,ie){N.side===jt?Ie(n.CULL_FACE):_e(n.CULL_FACE);let te=N.side===Un;ie&&(te=!te),qe(te),N.blending===za&&N.transparent===!1?Ke(vs):Ke(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const we=N.stencilWrite;a.setTest(we),we&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ge(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function $(N){N!==fw?(_e(n.CULL_FACE),N!==I&&(N===dg?n.cullFace(n.BACK):N===dw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),I=N}function ke(N){N!==F&&(H&&n.lineWidth(N),F=N)}function Ge(N,ie,te){N?(_e(n.POLYGON_OFFSET_FILL),(L!==ie||k!==te)&&(L=ie,k=te,o.getReversed()&&(ie=-ie,te=-te),n.polygonOffset(ie,te))):Ie(n.POLYGON_OFFSET_FILL)}function Je(N){N?_e(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function We(N){N===void 0&&(N=n.TEXTURE0+Q-1),W!==N&&(n.activeTexture(N),W=N)}function ue(N,ie,te){te===void 0&&(W===null?te=n.TEXTURE0+Q-1:te=W);let we=J[te];we===void 0&&(we={type:void 0,texture:void 0},J[te]=we),(we.type!==N||we.texture!==ie)&&(W!==te&&(n.activeTexture(te),W=te),n.bindTexture(N,ie||fe[N]),we.type=N,we.texture=ie)}function O(){const N=J[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function Qe(){try{n.texSubImage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function ye(){try{n.texSubImage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function je(){try{n.texStorage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function P(){try{n.texStorage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function A(){try{n.texImage2D(...arguments)}catch(N){_t("WebGLState:",N)}}function X(){try{n.texImage3D(...arguments)}catch(N){_t("WebGLState:",N)}}function he(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function ae(N,ie){h[N]!==ie&&(n.pixelStorei(N,ie),h[N]=ie)}function Me(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function Se(N){oe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function ne(N,ie){let te=c.get(ie);te===void 0&&(te=new WeakMap,c.set(ie,te));let we=te.get(N);we===void 0&&(we=n.getUniformBlockIndex(ie,N.name),n.uniformBlockBinding(ie,we,we),te.set(N,we))}function se(N,ie,te){const xe=c.get(ie).get(N);l[xe]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,te),l[xe]=te)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,J={},f={},l={},d=new WeakMap,g=[],x=null,_=!1,p=null,m=null,M=null,y=null,E=null,S=null,v=null,w=new Le(0,0,0),R=0,T=!1,C=null,I=null,F=null,L=null,k=null,j.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:Ie,bindFramebuffer:Ve,drawBuffers:Ee,useProgram:He,setBlending:Ke,setMaterial:at,setFlipSided:qe,setCullFace:$,setLineWidth:ke,setPolygonOffset:Ge,setScissorTest:Je,activeTexture:We,bindTexture:ue,unbindTexture:O,compressedTexImage2D:pt,compressedTexImage3D:lt,texImage2D:A,texImage3D:X,pixelStorei:ae,getParameter:he,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:je,texStorage3D:P,texSubImage2D:Qe,texSubImage3D:ye,compressedTexSubImage2D:vt,compressedTexSubImage3D:Ne,scissor:Me,viewport:Se,reset:ge}}function aC(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Z,u=new WeakMap,h=new Set;let f;const d=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return _?new OffscreenCanvas(P,A):Au("canvas")}function m(P,A,X){let he=1;const ae=je(P);if((ae.width>X||ae.height>X)&&(he=X/Math.max(ae.width,ae.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Me=Math.floor(he*ae.width),Se=Math.floor(he*ae.height);f===void 0&&(f=p(Me,Se));const ne=A?p(Me,Se):f;return ne.width=Me,ne.height=Se,ne.getContext("2d").drawImage(P,0,0,Me,Se),et("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Me+"x"+Se+")."),ne}else return"data"in P&&et("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,A,X,he,ae,Me=!1){if(P!==null){if(n[P]!==void 0)return n[P];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se;he&&(Se=e.get("EXT_texture_norm16"),Se||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=A;if(A===n.RED&&(X===n.FLOAT&&(ne=n.R32F),X===n.HALF_FLOAT&&(ne=n.R16F),X===n.UNSIGNED_BYTE&&(ne=n.R8),X===n.UNSIGNED_SHORT&&Se&&(ne=Se.R16_EXT),X===n.SHORT&&Se&&(ne=Se.R16_SNORM_EXT)),A===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.R8UI),X===n.UNSIGNED_SHORT&&(ne=n.R16UI),X===n.UNSIGNED_INT&&(ne=n.R32UI),X===n.BYTE&&(ne=n.R8I),X===n.SHORT&&(ne=n.R16I),X===n.INT&&(ne=n.R32I)),A===n.RG&&(X===n.FLOAT&&(ne=n.RG32F),X===n.HALF_FLOAT&&(ne=n.RG16F),X===n.UNSIGNED_BYTE&&(ne=n.RG8),X===n.UNSIGNED_SHORT&&Se&&(ne=Se.RG16_EXT),X===n.SHORT&&Se&&(ne=Se.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RG8UI),X===n.UNSIGNED_SHORT&&(ne=n.RG16UI),X===n.UNSIGNED_INT&&(ne=n.RG32UI),X===n.BYTE&&(ne=n.RG8I),X===n.SHORT&&(ne=n.RG16I),X===n.INT&&(ne=n.RG32I)),A===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),X===n.UNSIGNED_INT&&(ne=n.RGB32UI),X===n.BYTE&&(ne=n.RGB8I),X===n.SHORT&&(ne=n.RGB16I),X===n.INT&&(ne=n.RGB32I)),A===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),X===n.UNSIGNED_INT&&(ne=n.RGBA32UI),X===n.BYTE&&(ne=n.RGBA8I),X===n.SHORT&&(ne=n.RGBA16I),X===n.INT&&(ne=n.RGBA32I)),A===n.RGB&&(X===n.UNSIGNED_SHORT&&Se&&(ne=Se.RGB16_EXT),X===n.SHORT&&Se&&(ne=Se.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),A===n.RGBA){const se=Me?Tu:dt.getTransfer(ae);X===n.FLOAT&&(ne=n.RGBA32F),X===n.HALF_FLOAT&&(ne=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ne=se===Mt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Se&&(ne=Se.RGBA16_EXT),X===n.SHORT&&Se&&(ne=Se.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(P,A){let X;return P?A===null||A===qi||A===Po?X=n.DEPTH24_STENCIL8:A===bi?X=n.DEPTH32F_STENCIL8:A===cl&&(X=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qi||A===Po?X=n.DEPTH_COMPONENT24:A===bi?X=n.DEPTH_COMPONENT32F:A===cl&&(X=n.DEPTH_COMPONENT16),X}function w(P,A){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==Vn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function R(P){const A=new WeakRef(P);i.get(P).__ref=A,g.add(A),x.register(P,A,A)}function T(P){const A=i.get(P).__ref;A!==void 0&&(g.delete(A),x.unregister(A))}function C(P){F(P.target)}function I(P){L(P.target)}function F(P){P.removeEventListener("dispose",C),T(P),Q(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function L(P){P.removeEventListener("dispose",I),T(P),G(P)}function k(){for(const P of g){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):F(A))}g.clear(),h.clear()}function Q(P){const A=i.get(P);if(A.__webglInit===void 0)return;const X=P.source,he=d.get(X);if(he){const ae=he[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&H(P),Object.keys(he).length===0&&d.delete(X)}i.remove(P)}function H(P){const A=i.get(P);n.deleteTexture(A.__webglTexture);const X=P.source,he=d.get(X);delete he[A.__cacheKey],o.memory.textures--}function G(P){const A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const X=P.depthTexture;if(X&&X.renderTarget===P&&F(X),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let Me=0;Me<A.__webglFramebuffer[ae].length;Me++)n.deleteFramebuffer(A.__webglFramebuffer[ae][Me]);else n.deleteFramebuffer(A.__webglFramebuffer[ae]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)n.deleteFramebuffer(A.__webglFramebuffer[ae]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)A.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ae]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const he=P.textures;for(let ae=0,Me=he.length;ae<Me;ae++){const Se=i.get(he[ae]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(he[ae])}i.remove(P)}let B=0;function W(){B=0}function J(){return B}function ce(P){B=P}function re(){const P=B;return P>=r.maxTextures&&et("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,P}function j(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function oe(P,A){const X=i.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){const he=P.image;if(he===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{at(X,P,A);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+A)}function me(P,A){const X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){at(X,P,A);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+A)}function fe(P,A){const X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){at(X,P,A);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+A)}function _e(P,A){const X=i.get(P);if(P.version>0&&X.__version!==P.version){qe(X,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+A)}const Ie={[Co]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[Rd]:n.MIRRORED_REPEAT},Ve={[hn]:n.NEAREST,[Dw]:n.NEAREST_MIPMAP_NEAREST,[Vl]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[Bh]:n.LINEAR_MIPMAP_NEAREST,[kr]:n.LINEAR_MIPMAP_LINEAR},Ee={[zw]:n.NEVER,[Py]:n.ALWAYS,[kw]:n.LESS,[Ry]:n.LEQUAL,[Bw]:n.EQUAL,[Cy]:n.GEQUAL,[Hw]:n.GREATER,[Gw]:n.NOTEQUAL};function He(P,A){if(A.type===bi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Vn||A.magFilter===Bh||A.magFilter===Vl||A.magFilter===kr||A.minFilter===Vn||A.minFilter===Bh||A.minFilter===Vl||A.minFilter===kr)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ie[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ie[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ie[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ve[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ve[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ee[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===hn||A.minFilter!==Vl&&A.minFilter!==kr||A.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Pe(P,A){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",C),R(A));const he=A.source;let ae=d.get(he);ae===void 0&&(ae={},d.set(he,ae));const Me=j(A);if(Me!==P.__cacheKey){ae[Me]===void 0&&(ae[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[Me].usedTimes++;const Se=ae[P.__cacheKey];Se!==void 0&&(ae[P.__cacheKey].usedTimes--,Se.usedTimes===0&&H(A)),P.__cacheKey=Me,P.__webglTexture=ae[Me].texture}return X}function Xe(P,A,X){return Math.floor(Math.floor(P/X)/A)}function Ke(P,A,X,he){const Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,X,he,A.data);else{Me.sort((N,ie)=>N.start-ie.start);let Se=0;for(let N=1;N<Me.length;N++){const ie=Me[Se],te=Me[N],we=ie.start+ie.count,xe=Xe(te.start,A.width,4),U=Xe(ie.start,A.width,4);te.start<=we+1&&xe===U&&Xe(te.start+te.count-1,A.width,4)===xe?ie.count=Math.max(ie.count,te.start+te.count-ie.start):(++Se,Me[Se]=te)}Me.length=Se+1;const ne=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let N=0,ie=Me.length;N<ie;N++){const te=Me[N],we=Math.floor(te.start/4),xe=Math.ceil(te.count/4),U=we%A.width,K=Math.floor(we/A.width),le=xe,V=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,K),t.texSubImage2D(n.TEXTURE_2D,0,U,K,le,V,X,he,A.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function at(P,A,X){let he=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(he=n.TEXTURE_3D);const ae=Pe(P,A),Me=A.source;t.bindTexture(he,P.__webglTexture,n.TEXTURE0+X);const Se=i.get(Me);if(Me.version!==Se.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const V=dt.getPrimaries(dt.workingColorSpace),de=A.colorSpace===Fr?null:dt.getPrimaries(A.colorSpace),Ue=A.colorSpace===Fr||V===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let se=m(A.image,!1,r.maxTextureSize);se=Ne(A,se);const ge=s.convert(A.format,A.colorSpace),N=s.convert(A.type);let ie=S(A.internalFormat,ge,N,A.normalized,A.colorSpace,A.isVideoTexture);He(he,A);let te;const we=A.mipmaps,xe=A.isVideoTexture!==!0,U=Se.__version===void 0||ae===!0,K=Me.dataReady,le=w(A,se);if(A.isDepthTexture)ie=v(A.format===Br,A.type),U&&(xe?t.texStorage2D(n.TEXTURE_2D,1,ie,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,ie,se.width,se.height,0,ge,N,null));else if(A.isDataTexture)if(we.length>0){xe&&U&&t.texStorage2D(n.TEXTURE_2D,le,ie,we[0].width,we[0].height);for(let V=0,de=we.length;V<de;V++)te=we[V],xe?K&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,te.width,te.height,ge,N,te.data):t.texImage2D(n.TEXTURE_2D,V,ie,te.width,te.height,0,ge,N,te.data);A.generateMipmaps=!1}else xe?(U&&t.texStorage2D(n.TEXTURE_2D,le,ie,se.width,se.height),K&&Ke(A,se,ge,N)):t.texImage2D(n.TEXTURE_2D,0,ie,se.width,se.height,0,ge,N,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xe&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,ie,we[0].width,we[0].height,se.depth);for(let V=0,de=we.length;V<de;V++)if(te=we[V],A.format!==Vi)if(ge!==null)if(xe){if(K)if(A.layerUpdates.size>0){const Ue=tv(te.width,te.height,A.format,A.type);for(const ve of A.layerUpdates){const rt=te.data.subarray(ve*Ue/te.data.BYTES_PER_ELEMENT,(ve+1)*Ue/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,ve,te.width,te.height,1,ge,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,te.width,te.height,se.depth,ge,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,ie,te.width,te.height,se.depth,0,te.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,te.width,te.height,se.depth,ge,N,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,ie,te.width,te.height,se.depth,0,ge,N,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xe&&U&&t.texStorage2D(n.TEXTURE_2D,le,ie,we[0].width,we[0].height);for(let V=0,de=we.length;V<de;V++)te=we[V],A.format!==Vi?ge!==null?xe?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,te.width,te.height,ge,te.data):t.compressedTexImage2D(n.TEXTURE_2D,V,ie,te.width,te.height,0,te.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?K&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,te.width,te.height,ge,N,te.data):t.texImage2D(n.TEXTURE_2D,V,ie,te.width,te.height,0,ge,N,te.data)}else if(A.isDataArrayTexture)if(xe){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,ie,se.width,se.height,se.depth),K)if(A.layerUpdates.size>0){const V=tv(se.width,se.height,A.format,A.type);for(const de of A.layerUpdates){const Ue=se.data.subarray(de*V/se.data.BYTES_PER_ELEMENT,(de+1)*V/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,se.width,se.height,1,ge,N,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,N,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,se.width,se.height,se.depth,0,ge,N,se.data);else if(A.isData3DTexture)xe?(U&&t.texStorage3D(n.TEXTURE_3D,le,ie,se.width,se.height,se.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,N,se.data)):t.texImage3D(n.TEXTURE_3D,0,ie,se.width,se.height,se.depth,0,ge,N,se.data);else if(A.isFramebufferTexture){if(U)if(xe)t.texStorage2D(n.TEXTURE_2D,le,ie,se.width,se.height);else{let V=se.width,de=se.height;for(let Ue=0;Ue<le;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,ie,V,de,0,ge,N,null),V>>=1,de>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const V=n.canvas;if(V.hasAttribute("layoutsubtree")||V.setAttribute("layoutsubtree","true"),se.parentNode!==V){V.appendChild(se),h.add(A),V.onpaint=de=>{const Ue=de.changedElements;for(const ve of h)Ue.includes(ve.image)&&(ve.needsUpdate=!0)},V.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{const Ue=n.RGBA,ve=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,ve,rt,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(we.length>0){if(xe&&U){const V=je(we[0]);t.texStorage2D(n.TEXTURE_2D,le,ie,V.width,V.height)}for(let V=0,de=we.length;V<de;V++)te=we[V],xe?K&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,ge,N,te):t.texImage2D(n.TEXTURE_2D,V,ie,ge,N,te);A.generateMipmaps=!1}else if(xe){if(U){const V=je(se);t.texStorage2D(n.TEXTURE_2D,le,ie,V.width,V.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,N,se)}else t.texImage2D(n.TEXTURE_2D,0,ie,ge,N,se);M(A)&&A.mipmapsAutoUpdate===!0&&y(he),Se.__version=Me.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function qe(P,A,X){if(A.image.length!==6)return;const he=Pe(P,A),ae=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);const Me=i.get(ae);if(ae.version!==Me.__version||he===!0){t.activeTexture(n.TEXTURE0+X);const Se=dt.getPrimaries(dt.workingColorSpace),ne=A.colorSpace===Fr?null:dt.getPrimaries(A.colorSpace),se=A.colorSpace===Fr||Se===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ge=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,ie=[];for(let ve=0;ve<6;ve++)!ge&&!N?ie[ve]=m(A.image[ve],!0,r.maxCubemapSize):ie[ve]=N?A.image[ve].image:A.image[ve],ie[ve]=Ne(A,ie[ve]);const te=ie[0],we=s.convert(A.format,A.colorSpace),xe=s.convert(A.type);let U=S(A.internalFormat,we,xe,A.normalized,A.colorSpace);const K=A.isVideoTexture!==!0,le=Me.__version===void 0||he===!0,V=ae.dataReady;let de=w(A,te);He(n.TEXTURE_CUBE_MAP,A);let Ue;if(A.isDepthTexture){if(U=v(A.format===Br,A.type),le)if(K)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,te.width,te.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,U,te.width,te.height,0,we,xe,null)}else if(ge){K&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,U,te.width,te.height);for(let ve=0;ve<6;ve++){Ue=ie[ve].mipmaps;for(let rt=0;rt<Ue.length;rt++){const Tt=Ue[rt];A.format!==Vi?we!==null?K?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt,0,0,Tt.width,Tt.height,we,Tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt,U,Tt.width,Tt.height,0,Tt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt,0,0,Tt.width,Tt.height,we,xe,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt,U,Tt.width,Tt.height,0,we,xe,Tt.data)}}}else{if(Ue=A.mipmaps,K&&le){Ue.length>0&&de++;const ve=je(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,U,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(N){K?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie[ve].width,ie[ve].height,we,xe,ie[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,U,ie[ve].width,ie[ve].height,0,we,xe,ie[ve].data);for(let rt=0;rt<Ue.length;rt++){const Nt=Ue[rt].image[ve].image;K?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt+1,0,0,Nt.width,Nt.height,we,xe,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt+1,U,Nt.width,Nt.height,0,we,xe,Nt.data)}}else{K?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,we,xe,ie[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,U,we,xe,ie[ve]);for(let rt=0;rt<Ue.length;rt++){const Tt=Ue[rt];K?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt+1,0,0,we,xe,Tt.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,rt+1,U,we,xe,Tt.image[ve])}}}M(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Me.__version=ae.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function $(P,A,X,he,ae,Me){const Se=s.convert(X.format,X.colorSpace),ne=s.convert(X.type),se=S(X.internalFormat,Se,ne,X.normalized,X.colorSpace),ge=i.get(A),N=i.get(X);if(N.__renderTarget=A,!ge.__hasExternalTextures){const ie=Math.max(1,A.width>>Me),te=Math.max(1,A.height>>Me);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Me,se,ie,te,A.depth,0,Se,ne,null):t.texImage2D(ae,Me,se,ie,te,0,Se,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ae,N.__webglTexture,0,Qe(A)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ae,N.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(P,A,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){const he=A.depthTexture,ae=he&&he.isDepthTexture?he.type:null,Me=v(A.stencilBuffer,ae),Se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(A),Me,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(A),Me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Me,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,P)}else{const he=A.textures;for(let ae=0;ae<he.length;ae++){const Me=he[ae],Se=s.convert(Me.format,Me.colorSpace),ne=s.convert(Me.type),se=S(Me.internalFormat,Se,ne,Me.normalized,Me.colorSpace);ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(A),se,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(A),se,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,se,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(P,A,X){const he=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(A.depthTexture);ae.__renderTarget=A;const Me=he?A.depthTexture.image[0]:A.depthTexture.image;(!ae.__webglTexture||Me.width!==A.width||Me.height!==A.height)&&(Me.width=A.width,Me.height=A.height,A.depthTexture.needsUpdate=!0),he?_e(A.depthTexture,0):oe(A.depthTexture,0);const Se=ae.__webglTexture,ne=Qe(A),se=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,ge=A.depthTexture.format===Br?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Jr)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,se,Se,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,ge,se,Se,0);else if(A.depthTexture.format===Br)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,se,Se,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,ge,se,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(P){const A=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const he=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),he){const ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=he}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let he=0;he<6;he++)Ge(A.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?Ge(A.__webglFramebuffer[0],P,0):Ge(A.__webglFramebuffer,P,0);else if(X){A.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[he]),A.__webglDepthbuffer[he]===void 0)A.__webglDepthbuffer[he]=n.createRenderbuffer(),ke(A.__webglDepthbuffer[he],P,!1);else{const ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ke(A.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(P,A,X){const he=i.get(P);A!==void 0&&$(he.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Je(P)}function ue(P){const A=P.texture,X=i.get(P),he=i.get(A);P.addEventListener("dispose",I),R(P);const ae=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(Se||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=A.version,o.memory.textures++),Me){X.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0){X.__webglFramebuffer[ne]=[];for(let se=0;se<A.mipmaps.length;se++)X.__webglFramebuffer[ne][se]=n.createFramebuffer()}else X.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let ne=0;ne<A.mipmaps.length;ne++)X.__webglFramebuffer[ne]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ne=0,se=ae.length;ne<se;ne++){const ge=i.get(ae[ne]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){const se=ae[ne];X.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);const ge=s.convert(se.format,se.colorSpace),N=s.convert(se.type),ie=S(se.internalFormat,ge,N,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),te=Qe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,ie,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,X.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),He(n.TEXTURE_CUBE_MAP,A);for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)$(X.__webglFramebuffer[ne][se],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else $(X.__webglFramebuffer[ne],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ne=0,se=ae.length;ne<se;ne++){const ge=ae[ne],N=i.get(ge);let ie=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,N.__webglTexture),He(ie,ge),$(X.__webglFramebuffer,P,ge,n.COLOR_ATTACHMENT0+ne,ie,0),M(ge)&&y(ie)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,he.__webglTexture),He(ne,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)$(X.__webglFramebuffer[se],P,A,n.COLOR_ATTACHMENT0,ne,se);else $(X.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,ne,0);M(A)?y(ne):A.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Je(P)}function O(P){const A=P.textures;for(let X=0,he=A.length;X<he;X++){const ae=A[X];if(M(ae)&&ae.mipmapsAutoUpdate===!0){const Me=E(P),Se=i.get(ae).__webglTexture;t.bindTexture(Me,Se),y(Me),t.unbindTexture()}}}const pt=[];function lt(P){if(P.samples>0){if(ye(P)===!1){const A=P.textures,X=P.width,he=P.height;let ae=n.COLOR_BUFFER_BIT;const Me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(P),ne=A.length>1;if(ne)for(let ge=0;ge<A.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ge=0;ge<A.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const N=i.get(A[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,X,he,0,0,X,he,ae,n.NEAREST),l===!0&&(pt.length=0,pt.push(n.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&pt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let ge=0;ge<A.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const N=i.get(A[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Qe(P){return Math.min(r.maxSamples,P.samples)}function ye(P){const A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function vt(P){const A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Ne(P,A){const X=P.colorSpace,he=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Eu&&X!==Fr&&(dt.getTransfer(X)===Mt?(he!==Vi||ae!==Qn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",X)),A}function je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=ce,this.setTexture2D=oe,this.setTexture2DArray=me,this.setTexture3D=fe,this.setTextureCube=_e,this.rebindTextures=We,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ye,this.dispose=k}function lC(n,e){function t(i,r=Fr){let s;const o=dt.getTransfer(r);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Mm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ey)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ty)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sy)return n.BYTE;if(i===wy)return n.SHORT;if(i===cl)return n.UNSIGNED_SHORT;if(i===ym)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Ay)return n.ALPHA;if(i===by)return n.RGB;if(i===Vi)return n.RGBA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===Br)return n.DEPTH_STENCIL;if(i===wm)return n.RED;if(i===Em)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Tm)return n.RG_INTEGER;if(i===Am)return n.RGBA_INTEGER;if(i===Wc||i===Xc||i===Yc||i===qc)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cd||i===Pd||i===Ld||i===Id)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ld)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Id)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nd||i===Dd||i===Ud||i===Fd||i===Od||i===Su||i===zd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nd||i===Dd)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ud)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fd)return s.COMPRESSED_R11_EAC;if(i===Od)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Su)return s.COMPRESSED_RG11_EAC;if(i===zd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kd||i===Bd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===Yd||i===qd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$d)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jd||i===ep||i===tp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===jd)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ep)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===np||i===ip||i===wu||i===rp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===np)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ip)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const cC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uC=`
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

}`;class hC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Yy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ei({vertexShader:cC,fragmentShader:uC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fC extends Rs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",_=new hC,p={},m=t.getContextAttributes();let M=null,y=null;const E=[],S=[],v=new Z;let w=null,R=null;const T=new Nn;T.viewport=new Bt;const C=new Nn;C.viewport=new Bt;const I=[T,C],F=new ST;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=E[j];return oe===void 0&&(oe=new qh,E[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=E[j];return oe===void 0&&(oe=new qh,E[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=E[j];return oe===void 0&&(oe=new qh,E[j]=oe),oe.getHandSpace()};function Q(j){const oe=S.indexOf(j.inputSource);if(oe===-1)return;const me=E[oe];me!==void 0&&(me.update(j.inputSource,j.frame,c||o),me.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",G);for(let j=0;j<E.length;j++){const oe=S[j];oe!==null&&(S[j]=null,E[j].disconnect(oe))}L=null,k=null,_.reset();for(const j in p)delete p[j];if(e.setRenderTarget(M),d=null,f=null,h=null,r=null,y=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),R!==null){const j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",H),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,fe=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?Br:Jr,fe=m.stencil?Po:qi);const Ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new On(f.textureWidth,f.textureHeight,{format:Vi,type:Qn,depthTexture:new No(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new On(d.framebufferWidth,d.framebufferHeight,{format:Vi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(j){for(let oe=0;oe<j.removed.length;oe++){const me=j.removed[oe],fe=S.indexOf(me);fe>=0&&(S[fe]=null,E[fe].disconnect(me))}for(let oe=0;oe<j.added.length;oe++){const me=j.added[oe];let fe=S.indexOf(me);if(fe===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=S.length){S.push(me),fe=Ie;break}else if(S[Ie]===null){S[Ie]=me,fe=Ie;break}if(fe===-1)break}const _e=E[fe];_e&&_e.connect(me)}}function B(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let oe=j.near,me=j.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(me=_.depthFar)),F.near=C.near=T.near=oe,F.far=C.far=T.far=me,(L!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,k=F.far),F.layers.mask=j.layers.mask|6,T.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;const fe=j.parent,_e=F.cameras;B(F,fe);for(let Ie=0;Ie<_e.length;Ie++)B(_e[Ie],fe);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),W(j,F,fe)};function W(j,oe,me){me===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(me.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Io*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(F)},this.getCameraTexture=function(j){return p[j]};let J=null;function ce(j,oe){if(u=oe.getViewerPose(c||o),g=oe,u!==null){const me=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;me.length!==F.cameras.length&&(F.cameras.length=0,fe=!0);for(let Ee=0;Ee<me.length;Ee++){const He=me[Ee];let Pe=null;if(d!==null)Pe=d.getViewport(He);else{const Ke=h.getViewSubImage(f,He);Pe=Ke.viewport,Ee===0&&(e.setRenderTargetTextures(y,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(y))}let Xe=I[Ee];Xe===void 0&&(Xe=new Nn,Xe.layers.enable(Ee),Xe.viewport=new Bt,I[Ee]=Xe),Xe.matrix.fromArray(He.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(He.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Ee===0&&(F.matrix.copy(Xe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),fe===!0&&F.cameras.push(Xe)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Ee=h.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&_.init(Ee,r.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ee=0;Ee<me.length;Ee++){const He=me[Ee].camera;if(He){let Pe=p[He];Pe||(Pe=new Yy,p[He]=Pe);const Xe=h.getCameraImage(He);Pe.sourceTexture=Xe}}}}for(let me=0;me<E.length;me++){const fe=S[me],_e=E[me];fe!==null&&_e!==void 0&&_e.update(fe,oe,c||o)}J&&J(j,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}const re=new lM;re.setAnimationLoop(ce),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}}const dC=new xt,_M=new tt;_M.set(-1,0,0,0,1,0,0,0,1);function pC(n,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,nM(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,m,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(_,p):p.isMeshLambertMaterial?(s(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(_,p),h(_,p)):p.isMeshPhongMaterial?(s(_,p),u(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&d(_,p,y)):p.isMeshMatcapMaterial?(s(_,p),g(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),x(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,m,M):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Un&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Un&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const m=e.get(p),M=m.envMap,y=m.envMapRotation;M&&(_.envMap.value=M,_.envMapRotation.value.setFromMatrix4(dC.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(_M),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,m,M){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*m,_.scale.value=M*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function h(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,m){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){const m=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function mC(n,e,t,i){let r={},s={};function o(m,M){const y=M.program;i.uniformBlockBinding(m,y,r[m.id])}function a(m,M){let y=r[m.id];y===void 0&&(g(m),y=l(m),r[m.id]=y,m.addEventListener("dispose",_));const E=M.program;i.updateUBOMapping(m,E);const S=e.render.frame;s[m.id]!==S&&(c(m),s[m.id]=S)}function l(m){const M=n.createBuffer(),y=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(m){const M=r[m.id],y=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,v=y.length;S<v;S++){const w=y[S];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)u(w[R],S,R,E);else u(w,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,M,y,E){if(f(m,M,y,E)===!0){const S=m.__offset,v=m.value;if(Array.isArray(v)){let w=0;for(let R=0;R<v.length;R++){const T=v[R],C=x(T,!0);h(T,m.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,m.__data)}}function h(m,M,y){typeof m=="number"||typeof m=="boolean"?M[y]=m:m.isMatrix3?(M[y]=m.elements[0],M[y+1]=m.elements[1],M[y+2]=m.elements[2],M[y+3]=0,M[y+4]=m.elements[3],M[y+5]=m.elements[4],M[y+6]=m.elements[5],M[y+7]=0,M[y+8]=m.elements[6],M[y+9]=m.elements[7],M[y+10]=m.elements[8],M[y+11]=0):ArrayBuffer.isView(m)?M.set(m.subarray(0,M.length-y),y):m.toArray(M,y)}function f(m,M,y,E){const S=m.value,v=M+"_"+y;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);const w=E[v];let R=!1;for(let T=0;T<S.length;T++)d(S[T],w,T)===!0&&(R=!0);return R}return d(S,E,v)}function d(m,M,y){if(M[y]===void 0)return typeof m=="number"||typeof m=="boolean"?M[y]=m:ArrayBuffer.isView(m)?M[y]=m.slice():M[y]=m.clone(),!0;{const E=M[y];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return M[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const M=m.uniforms;let y=0;const E=16;for(let v=0,w=M.length;v<w;v++){const R=Array.isArray(M[v])?M[v]:[M[v]];for(let T=0,C=R.length;T<C;T++){const I=R[T],F=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[v])||Array.isArray(I.value);let k=y;for(let H=0,G=F.length;H<G;H++){const B=F[H],W=x(B,L),J=y%E,ce=J%W.boundary,re=J+ce;y+=ce,re!==0&&E-re<W.storage&&(y+=E-re),H===0&&(k=y),y+=W.storage}const Q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Q((y-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}const S=y%E;return S>0&&(y+=E-S),m.__size=y,m.__cache={},this}function x(m,M){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):et("WebGLRenderer: Unsupported uniform value type.",m),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(m){const M=m.target;M.removeEventListener("dispose",_),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:p}}const gC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function vC(){return Oi===null&&(Oi=new Gy(gC,16,16,Es,Fn),Oi.name="DFG_LUT",Oi.minFilter=Vn,Oi.magFilter=Vn,Oi.wrapS=ar,Oi.wrapT=ar,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class _C{constructor(e={}){const{canvas:t=Ww(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const x=d,_=new Set([Am,Tm,Em]),p=new Set([Qn,qi,cl,Po,Mm,Sm]),m=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,S=null;const v=[],w=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,I=null,F=null,L=null,k=null;this._outputColorSpace=Bn;let Q=0,H=0,G=null,B=-1,W=null;const J=new Bt,ce=new Bt;let re=null;const j=new Le(0);let oe=0,me=t.width,fe=t.height,_e=1,Ie=null,Ve=null;const Ee=new Bt(0,0,me,fe),He=new Bt(0,0,me,fe);let Pe=!1;const Xe=new hl,Ke=new Nm;let at=!1,qe=!1;const $=new xt,ke=new D,Ge=new Bt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function ue(){return G===null?_e:1}let O=i;function pt(b,z){return t.getContext(b,z)}let lt,Qe,ye,vt,Ne,je,P,A,X,he,ae,Me,Se,ne,se,ge,N,ie,te,we,xe,U,K;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dm}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){const z="webgl2";if(O=pt(z,b),O===null)throw pt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(b){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),_t("WebGLRenderer: "+b.message),b}function le(){lt=new Mb(O),lt.init(),xe=new lC(O,lt),Qe=new ub(O,lt,e,xe),ye=new oC(O,lt),Qe.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),F=O.createFramebuffer(),L=O.createFramebuffer(),k=O.createFramebuffer(),vt=new Eb(O),Ne=new YR,je=new aC(O,lt,ye,Ne,Qe,xe,vt),P=new yb(T),A=new AT(O),U=new lb(O,A),X=new Sb(O,A,vt,U),he=new Ab(O,X,A,U,vt),ie=new Tb(O,Qe,je),se=new hb(Ne),ae=new XR(T,P,lt,Qe,U,se),Me=new pC(T,Ne),Se=new $R,ne=new eC(lt),N=new ab(T,P,ye,he,g,l),ge=new sC(T,he,Qe),K=new mC(O,vt,Qe,ye),te=new cb(O,lt,vt),we=new wb(O,lt,vt),vt.programs=ae.programs,T.capabilities=Qe,T.extensions=lt,T.properties=Ne,T.renderLists=Se,T.shadowMap=ge,T.state=ye,T.info=vt}x!==Qn&&(R=new Rb(x,t.width,t.height,a,r,s));const V=new fC(T,O);this.xr=V,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b!==void 0&&(_e=b,this.setSize(me,fe,!1))},this.getSize=function(b){return b.set(me,fe)},this.setSize=function(b,z,ee=!0){if(V.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}me=b,fe=z,t.width=Math.floor(b*_e),t.height=Math.floor(z*_e),ee===!0&&(t.style.width=b+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(me*_e,fe*_e).floor()},this.setDrawingBufferSize=function(b,z,ee){me=b,fe=z,_e=ee,t.width=Math.floor(b*ee),t.height=Math.floor(z*ee),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(x===Qn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(J)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,z,ee,Y){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,z,ee,Y),ye.viewport(J.copy(Ee).multiplyScalar(ue()).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,z,ee,Y){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,z,ee,Y),ye.scissor(ce.copy(He).multiplyScalar(ue()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(b){ye.setScissorTest(Pe=b)},this.setOpaqueSort=function(b){Ie=b},this.setTransparentSort=function(b){Ve=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,ee=!0){let Y=0;if(b){let q=!1;if(G!==null){const Ae=G.texture.format;q=_.has(Ae)}if(q){const Ae=G.texture.type,Fe=p.has(Ae),Te=N.getClearColor(),Ce=N.getClearAlpha(),Be=Te.r,nt=Te.g,ht=Te.b;Fe?(m[0]=Be,m[1]=nt,m[2]=ht,m[3]=Ce,O.clearBufferuiv(O.COLOR,0,m)):(M[0]=Be,M[1]=nt,M[2]=ht,M[3]=Ce,O.clearBufferiv(O.COLOR,0,M))}else Y|=O.COLOR_BUFFER_BIT}z&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),N.dispose(),Se.dispose(),ne.dispose(),je.dispose(),Ne.dispose(),P.dispose(),he.dispose(),X.dispose(),U.dispose(),K.dispose(),ae.dispose(),V.dispose(),V.removeEventListener("sessionstart",Zi),V.removeEventListener("sessionend",Di),$t.stop()};function de(b){b.preventDefault(),bu("WebGLRenderer: Context Lost."),C=!0}function Ue(){bu("WebGLRenderer: Context Restored."),C=!1;const b=vt.autoReset,z=ge.enabled,ee=ge.autoUpdate,Y=ge.needsUpdate,q=ge.type;le(),vt.autoReset=b,ge.enabled=z,ge.autoUpdate=ee,ge.needsUpdate=Y,ge.type=q}function ve(b){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function rt(b){const z=b.target;z.removeEventListener("dispose",rt),Tt(z)}function Tt(b){Nt(b),Ne.remove(b)}function Nt(b){const z=Ne.get(b).programs;z!==void 0&&(z.forEach(function(ee){ae.releaseProgram(ee)}),b.isShaderMaterial&&ae.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,ee,Y,q,Ae){z===null&&(z=Je);const Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Te=DM(b,z,ee,Y,q);ye.setMaterial(Y,Fe);let Ce=ee.index,Be=1;if(Y.wireframe===!0){if(Ce=X.getWireframeAttribute(ee),Ce===void 0)return;Be=2}const nt=ee.drawRange,ht=ee.attributes.position;let Oe=nt.start*Be,ft=(nt.start+nt.count)*Be;Ae!==null&&(Oe=Math.max(Oe,Ae.start*Be),ft=Math.min(ft,(Ae.start+Ae.count)*Be)),Ce!==null?(Oe=Math.max(Oe,0),ft=Math.min(ft,Ce.count)):ht!=null&&(Oe=Math.max(Oe,0),ft=Math.min(ft,ht.count));const Kt=ft-Oe;if(Kt<0||Kt===1/0)return;U.setup(q,Y,Te,ee,Ce);let At,wt=te;if(Ce!==null&&(At=A.get(Ce),wt=we,wt.setIndex(At)),q.isMesh)Y.wireframe===!0?(ye.setLineWidth(Y.wireframeLinewidth*ue()),wt.setMode(O.LINES)):wt.setMode(O.TRIANGLES);else if(q.isLine){let mn=Y.linewidth;mn===void 0&&(mn=1),ye.setLineWidth(mn*ue()),q.isLineSegments?wt.setMode(O.LINES):q.isLineLoop?wt.setMode(O.LINE_LOOP):wt.setMode(O.LINE_STRIP)}else q.isPoints?wt.setMode(O.POINTS):q.isSprite&&wt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))wt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const mn=q._multiDrawStarts,ze=q._multiDrawCounts,bn=q._multiDrawCount,yt=Ce?A.get(Ce).bytesPerElement:1,is=Ne.get(Y).currentProgram.getUniforms();for(let gn=0;gn<bn;gn++)is.setValue(O,"_gl_DrawID",gn),wt.render(mn[gn]/yt,ze[gn])}else if(q.isInstancedMesh)wt.renderInstances(Oe,Kt,q.count);else if(ee.isInstancedBufferGeometry){const mn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ze=Math.min(ee.instanceCount,mn);wt.renderInstances(Oe,Kt,ze)}else wt.render(Oe,Kt)};function qt(b,z,ee,Y){I!==null&&b.isNodeMaterial&&I.setObject(Y,b),at===!0&&se.setState(b,ee,!1),b.transparent===!0&&b.side===jt&&b.forceSinglePass===!1?(b.side=Un,b.needsUpdate=!0,Yo(b,z,Y),b.side=ws,b.needsUpdate=!0,Yo(b,z,Y),b.side=jt):Yo(b,z,Y)}this.compile=function(b,z,ee=null){ee===null&&(ee=b),I!==null&&I.renderStart(b,z,ee),S=ne.get(ee),S.init(z),w.push(S),ee.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),b!==ee&&b.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),qe=this.localClippingEnabled,at=se.init(this.clippingPlanes,qe),at===!0&&se.setGlobalState(this.clippingPlanes,z),I!==null&&ge.render(S.state.shadowsArray,ee,z);const Y=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){const Te=Ae[Fe];qt(Te,ee,z,q),Y.add(Te)}else qt(Ae,ee,z,q),Y.add(Ae)}),S=w.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(b,z,ee=null){const Y=this.compile(b,z,ee);return new Promise(q=>{function Ae(){if(Y.forEach(function(Fe){const Ce=Ne.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&Y.delete(Fe)}),Y.size===0){q(b);return}setTimeout(Ae,10)}lt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let An=null;function qn(b){An&&An(b)}function Zi(){$t.stop()}function Di(){$t.start()}const $t=new lM;$t.setAnimationLoop(qn),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(b){An=b,V.setAnimationLoop(b),b===null?$t.stop():$t.start()},V.addEventListener("sessionstart",Zi),V.addEventListener("sessionend",Di),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(b,z);const ee=V.enabled===!0&&V.isPresenting===!0,Y=R!==null&&(G===null||ee)&&R.begin(T,G);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(z),z=V.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,z,G),S=ne.get(b,w.length),S.init(z),S.state.textureUnits=je.getTextureUnits(),w.push(S),$.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ke.setFromArrayCamera(z):Xe.setFromProjectionMatrix($,Ri,z.reversedDepth),qe=this.localClippingEnabled,at=se.init(this.clippingPlanes,qe),E=Se.get(b,v.length),E.init(),v.push(E),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){const Fe=T.xr.getDepthSensingMesh();Fe!==null&&$n(Fe,z,-1/0,T.sortObjects)}$n(b,z,0,T.sortObjects),E.finish(),I!==null&&I.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(Ie,Ve),We=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,We&&N.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),at===!0&&se.beginShadows();const q=S.state.shadowsArray;if(ge.render(q,b,z),at===!0&&se.endShadows(),(Y&&R.hasRenderPass())===!1){const Fe=E.opaque,Te=E.transmissive;if(S.setupLights(),z.isArrayCamera){const Ce=z.cameras;if(Te.length>0)for(let Be=0,nt=Ce.length;Be<nt;Be++){const ht=Ce[Be];oi(Fe,Te,b,ht)}We&&N.render(b);for(let Be=0,nt=Ce.length;Be<nt;Be++){const ht=Ce[Be];vi(E,b,ht,ht.viewport)}}else Te.length>0&&oi(Fe,Te,b,z),We&&N.render(b),vi(E,b,z)}G!==null&&H===0&&(je.updateMultisampleRenderTarget(G),je.updateRenderTargetMipmap(G)),Y&&R.end(T),b.isScene===!0&&b.onAfterRender(T,b,z),U.resetDefaultState(),B=-1,W=null,w.pop(),w.length>0?(S=w[w.length-1],je.setTextureUnits(S.state.textureUnits),at===!0&&se.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,I!==null&&I.renderEnd()};function $n(b,z,ee,Y){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){const Fe=z.isArrayCamera?Ke:Xe;if(!b.frustumCulled||b.intersectsFrustum(Fe)){Y&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);const Te=he.update(b),Ce=b.material;Ce.visible&&E.push(b,Te,Ce,ee,Ge.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const Fe=z.isArrayCamera?Ke:Xe;if(!b.frustumCulled||b.intersectsFrustum(Fe)){const Te=he.update(b),Ce=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ge.copy(Te.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(Ce)){const Be=Te.groups;for(let nt=0,ht=Be.length;nt<ht;nt++){const Oe=Be[nt],ft=Ce[Oe.materialIndex];ft&&ft.visible&&E.push(b,Te,ft,ee,Ge.z,Oe,z)}}else Ce.visible&&E.push(b,Te,Ce,ee,Ge.z,null,z)}}}const Ae=b.children;for(let Fe=0,Te=Ae.length;Fe<Te;Fe++)$n(Ae[Fe],z,ee,Y)}function vi(b,z,ee,Y){const{opaque:q,transmissive:Ae,transparent:Fe}=b;S.setupLightsView(ee),at===!0&&se.setGlobalState(T.clippingPlanes,ee),Y&&ye.viewport(J.copy(Y)),q.length>0&&_i(q,z,ee),Ae.length>0&&_i(Ae,z,ee),Fe.length>0&&_i(Fe,z,ee),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function oi(b,z,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){const Oe=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new On(1,1,{generateMipmaps:!0,type:Oe?Fn:Qn,minFilter:kr,samples:Math.max(4,Qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Ae=S.state.transmissionRenderTarget[Y.id],Fe=Y.viewport||J;Ae.setSize(Fe.z*T.transmissionResolutionScale,Fe.w*T.transmissionResolutionScale);const Te=T.getRenderTarget(),Ce=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor(j),oe=T.getClearAlpha(),oe<1&&T.setClearColor(16777215,.5),T.clear(),We&&N.render(ee);const nt=T.toneMapping;T.toneMapping=ur;const ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),at===!0&&se.setGlobalState(T.clippingPlanes,Y),_i(b,ee,Y),je.updateMultisampleRenderTarget(Ae),je.updateRenderTargetMipmap(Ae),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ft=0,Kt=z.length;ft<Kt;ft++){const At=z[ft],{object:wt,geometry:mn,material:ze,group:bn}=At;if(ze.side===jt&&wt.layers.test(Y.layers)){const yt=ze.side;ze.side=Un,ze.needsUpdate=!0,Jm(wt,ee,Y,mn,ze,bn),ze.side=yt,ze.needsUpdate=!0,Oe=!0}}Oe===!0&&(je.updateMultisampleRenderTarget(Ae),je.updateRenderTargetMipmap(Ae))}T.setRenderTarget(Te,Ce,Be),T.setClearColor(j,oe),ht!==void 0&&(Y.viewport=ht),T.toneMapping=nt}function _i(b,z,ee){const Y=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Ae=b.length;q<Ae;q++){const Fe=b[q],{object:Te,geometry:Ce,group:Be}=Fe;let nt=Fe.material;nt.allowOverride===!0&&Y!==null&&(nt=Y),Te.layers.test(ee.layers)&&Jm(Te,z,ee,Ce,nt,Be)}}function Jm(b,z,ee,Y,q,Ae){I!==null&&q.isNodeMaterial&&I.setObject(b,q),b.onBeforeRender(T,z,ee,Y,q,Ae),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(T,z,ee,Y,b,Ae),q.transparent===!0&&q.side===jt&&q.forceSinglePass===!1?(q.side=Un,q.needsUpdate=!0,T.renderBufferDirect(ee,z,Y,q,b,Ae),q.side=ws,q.needsUpdate=!0,T.renderBufferDirect(ee,z,Y,q,b,Ae),q.side=jt):T.renderBufferDirect(ee,z,Y,q,b,Ae),b.onAfterRender(T,z,ee,Y,q,Ae)}function Qm(b){let z=0;for(const ee of b)ee.texture!==null&&z++;return z}function Yo(b,z,ee){z.isScene!==!0&&(z=Je);const Y=Ne.get(b),q=S.state.lights,Ae=S.state.shadowsArray,Fe=q.state.version,Te=ae.getParameters(b,q.state,Ae,z,ee,S.state.lightProbeGridArray),Ce=ae.getProgramCacheKey(Te);let Be=Y.programs;Y.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;const nt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Y.envMap=P.get(b.envMap||Y.environment,nt),Y.envMapRotation=Y.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Be===void 0&&(b.addEventListener("dispose",rt),Be=new Map,Y.programs=Be,Y.programVariants=new Map);let ht=Be.get(Ce);if(ht!==void 0){if(Y.currentProgram===ht&&Y.lightsStateVersion===Fe)return e0(b,Te),ht}else Te.uniforms=ae.getUniforms(b),I!==null&&b.isNodeMaterial&&I.build(b,ee,Te),b.onBeforeCompile(Te,T),ht=ae.acquireProgram(Te,Ce),Be.set(Ce,ht),Y.uniforms=Te.uniforms;const Oe=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Oe.clippingPlanes=se.uniform),e0(b,Te),Y.needsLights=FM(b),Y.lightsStateVersion=Fe,Y.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.lightProbe.value=q.state.probe,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=Qm(S.state.lightProbeGridArray),Y.currentProgram=ht,Y.uniformsList=null,ht}function NM(b,z,ee,Y,q){const Ae=Ne.get(b),Fe=Ae.currentProgram.id+","+Y+","+q;let Te=Ae.programVariants.get(Fe);return Te===void 0?(Te=Yo(b,z,ee),Ae.programVariants.set(Fe,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=Y,Ae.toneMapping=q),Te}function jm(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=$c.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function e0(b,z){const ee=Ne.get(b);ee.outputColorSpace=z.outputColorSpace,ee.batching=z.batching,ee.batchingColor=z.batchingColor,ee.instancing=z.instancing,ee.instancingColor=z.instancingColor,ee.instancingMorph=z.instancingMorph,ee.skinning=z.skinning,ee.morphTargets=z.morphTargets,ee.morphNormals=z.morphNormals,ee.morphColors=z.morphColors,ee.morphTargetsCount=z.morphTargetsCount,ee.numClippingPlanes=z.numClippingPlanes,ee.numIntersection=z.numClipIntersection,ee.vertexAlphas=z.vertexAlphas,ee.vertexTangents=z.vertexTangents,ee.toneMapping=z.toneMapping}function DM(b,z,ee,Y,q){z.isScene!==!0&&(z=Je),je.resetTextureUnits();const Ae=z.fog,Fe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Te=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:dt.workingColorSpace,Ce=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Be=P.get(Y.envMap||Fe,Ce),nt=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ht=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!ee.morphAttributes.position,ft=!!ee.morphAttributes.normal,Kt=!!ee.morphAttributes.color;let At=ur;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(At=T.toneMapping);const wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,mn=wt!==void 0?wt.length:0,ze=Ne.get(Y),bn=S.state.lights;if(at===!0&&(qe===!0||b!==W)){const Ft=b===W&&Y.id===B;se.setState(Y,b,Ft)}let yt=!1,is=!1;Y.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==bn.state.version||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==Be||Y.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==se.numPlanes||ze.numIntersection!==se.numIntersection)||ze.vertexAlphas!==nt||ze.vertexTangents!==ht||ze.morphTargets!==Oe||ze.morphNormals!==ft||ze.morphColors!==Kt||ze.morphTargetsCount!==mn||ze.numLightProbeGrids!==Qm(S.state.lightProbeGridArray)?yt=!0:(ze.outputColorSpace!==Te||ze.toneMapping!==At)&&(is=!0):(yt=!0,ze.__version=Y.version);let gn=ze.currentProgram;(yt===!0||is===!0)&&(gn=is===!0?NM(Y,z,q,Te,At):Yo(Y,z,q),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,gn,ze));let Tl=!1,yr=!1,rs=!1;const mt=gn.getUniforms(),cn=ze.uniforms;if(ye.useProgram(gn.program)&&(Tl=!0,yr=!0,rs=!0),Y.id!==B&&(B=Y.id,yr=!0),Tl||W!==b){ye.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",b.projectionMatrix),mt.setValue(O,"viewMatrix",b.matrixWorldInverse);const rn=mt.map.cameraPosition;rn!==void 0&&rn.setValue(O,ke.setFromMatrixPosition(b.matrixWorld)),Qe.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&mt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,yr=!0,rs=!0)}if(ze.needsLights&&(bn.state.sunShadowMap.length>0&&mt.setValue(O,"sunShadowMap",bn.state.sunShadowMap,je),bn.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",bn.state.directionalShadowMap,je),bn.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",bn.state.spotShadowMap,je),bn.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",bn.state.pointShadowMap,je)),q.isSkinnedMesh){mt.setOptional(O,q,"bindMatrix"),mt.setOptional(O,q,"bindMatrixInverse");const Ft=q.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),mt.setValue(O,"boneTexture",Ft.boneTexture,je))}q.isBatchedMesh&&(mt.setOptional(O,q,"batchingTexture"),mt.setValue(O,"batchingTexture",q._matricesTexture,je),mt.setOptional(O,q,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",q._indirectTexture,je),mt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",q._colorsTexture,je));const xi=ee.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ie.update(q,ee,gn),(yr||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,mt.setValue(O,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(cn.envMapIntensity.value=z.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=vC()),yr){if(mt.setValue(O,"toneMappingExposure",T.toneMappingExposure),ze.needsLights&&UM(cn,rs),Ae&&Y.fog===!0&&Me.refreshFogUniforms(cn,Ae),Me.refreshMaterialUniforms(cn,Y,_e,fe,S.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Ft=y;let rn=0;for(const Ji of S.state.lightProbeGridArray)Ji.texture!==null&&(Ft.textures[rn]=Ji.texture,Ft.min[rn]=Ji.boundingBox.min,Ft.max[rn]=Ji.boundingBox.max,Ft.resolution[rn]=Ji.resolution,rn++);for(const Ji in Ft)Ft[Ji].length=rn;cn.probesSH.value=Ft.textures,cn.probesMin.value=Ft.min,cn.probesMax.value=Ft.max,cn.probesResolution.value=Ft.resolution}$c.upload(O,jm(ze),cn,je)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&($c.upload(O,jm(ze),cn,je),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&mt.setValue(O,"center",q.center),mt.setValue(O,"modelViewMatrix",q.modelViewMatrix),mt.setValue(O,"normalMatrix",q.normalMatrix),mt.setValue(O,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){const Ft=Y.uniformsGroups;for(let rn=0,Ji=Ft.length;rn<Ji;rn++){const n0=Ft[rn];K.update(n0,gn),K.bind(n0,gn)}}return gn}function UM(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function FM(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(b,z,ee){const Y=Ne.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ne.get(b.texture).__webglTexture=z,Ne.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const ee=Ne.get(b);ee.__webglFramebuffer=z,ee.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,ee=0){G=b,Q=z,H=ee;let Y=null,q=!1,Ae=!1;if(b){const Te=Ne.get(b);if(Te.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(O.FRAMEBUFFER,Te.__webglFramebuffer),J.copy(b.viewport),ce.copy(b.scissor),re=b.scissorTest,ye.viewport(J),ye.scissor(ce),ye.setScissorTest(re),B=-1;return}else if(Te.__webglFramebuffer===void 0)je.setupRenderTarget(b);else if(Te.__hasExternalTextures)je.rebindTextures(b,Ne.get(b.texture).__webglTexture,Ne.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const nt=b.depthTexture;if(Te.__boundDepthTexture!==nt){if(nt!==null&&Ne.has(nt)&&(b.width!==nt.image.width||b.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(b)}}const Ce=b.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ae=!0);const Be=Ne.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Be[z])?Y=Be[z][ee]:Y=Be[z],q=!0):b.samples>0&&je.useMultisampledRTT(b)===!1?Y=Ne.get(b).__webglMultisampledFramebuffer:Array.isArray(Be)?Y=Be[ee]:Y=Be,J.copy(b.viewport),ce.copy(b.scissor),re=b.scissorTest}else J.copy(Ee).multiplyScalar(_e).floor(),ce.copy(He).multiplyScalar(_e).floor(),re=Pe;if(ee!==0&&(Y=F),ye.bindFramebuffer(O.FRAMEBUFFER,Y)&&ye.drawBuffers(b,Y),ye.viewport(J),ye.scissor(ce),ye.setScissorTest(re),q){const Te=Ne.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,ee)}else if(Ae){const Te=z;for(let Ce=0;Ce<b.textures.length;Ce++){const Be=Ne.get(b.textures[Ce]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ce,Be.__webglTexture,ee,Te)}}else if(b!==null&&ee!==0){const Te=Ne.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Te.__webglTexture,ee)}B=-1};function t0(b){const z=Ne.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Qe.textureFormatReadable(b.format),z.__typeReadable=Qe.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,ee,Y,q,Ae,Fe,Te=0){if(!(b&&b.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ye.bindFramebuffer(O.FRAMEBUFFER,Ce);try{const Be=b.textures[Te],nt=Be.format,ht=Be.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Te);const Oe=t0(Be);if(Oe.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-Y&&ee>=0&&ee<=b.height-q&&O.readPixels(z,ee,Y,q,xe.convert(nt),xe.convert(ht),Ae)}finally{const Be=G!==null?Ne.get(G).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(b,z,ee,Y,q,Ae,Fe,Te=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(z>=0&&z<=b.width-Y&&ee>=0&&ee<=b.height-q){ye.bindFramebuffer(O.FRAMEBUFFER,Ce);const Be=b.textures[Te],nt=Be.format,ht=Be.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Te);const Oe=t0(Be);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ft),O.bufferData(O.PIXEL_PACK_BUFFER,Ae.byteLength,O.STREAM_READ),O.readPixels(z,ee,Y,q,xe.convert(nt),xe.convert(ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Kt=G!==null?Ne.get(G).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,Kt);const At=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xw(O,At,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ft),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ae),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ft),O.deleteSync(At),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,ee=0){const Y=Math.pow(2,-ee),q=Math.floor(b.image.width*Y),Ae=Math.floor(b.image.height*Y),Fe=z!==null?z.x:0,Te=z!==null?z.y:0;je.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,ee,0,0,Fe,Te,q,Ae),ye.unbindTexture()},this.copyTextureToTexture=function(b,z,ee=null,Y=null,q=0,Ae=0){let Fe,Te,Ce,Be,nt,ht,Oe,ft,Kt;const At=b.isCompressedTexture?b.mipmaps[Ae]:b.image;if(ee!==null)Fe=ee.max.x-ee.min.x,Te=ee.max.y-ee.min.y,Ce=ee.isBox3?ee.max.z-ee.min.z:1,Be=ee.min.x,nt=ee.min.y,ht=ee.isBox3?ee.min.z:0;else{const mt=Math.pow(2,-q);Fe=Math.floor(At.width*mt),Te=Math.floor(At.height*mt),b.isDataArrayTexture?Ce=At.depth:b.isData3DTexture?Ce=Math.floor(At.depth*mt):Ce=1,Be=0,nt=0,ht=0}Y!==null?(Oe=Y.x,ft=Y.y,Kt=Y.z):(Oe=0,ft=0,Kt=0);const wt=xe.convert(z.format),mn=xe.convert(z.type);let ze;z.isData3DTexture?(je.setTexture3D(z,0),ze=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(je.setTexture2DArray(z,0),ze=O.TEXTURE_2D_ARRAY):(je.setTexture2D(z,0),ze=O.TEXTURE_2D),ye.activeTexture(O.TEXTURE0),ye.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ye.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ye.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const bn=ye.getParameter(O.UNPACK_ROW_LENGTH),yt=ye.getParameter(O.UNPACK_IMAGE_HEIGHT),is=ye.getParameter(O.UNPACK_SKIP_PIXELS),gn=ye.getParameter(O.UNPACK_SKIP_ROWS),Tl=ye.getParameter(O.UNPACK_SKIP_IMAGES);ye.pixelStorei(O.UNPACK_ROW_LENGTH,At.width),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At.height),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),ye.pixelStorei(O.UNPACK_SKIP_ROWS,nt),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);const yr=b.isDataArrayTexture||b.isData3DTexture,rs=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const mt=Ne.get(b),cn=Ne.get(z),xi=Ne.get(mt.__renderTarget),Ft=Ne.get(cn.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,xi.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let rn=0;rn<Ce;rn++)yr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(b).__webglTexture,q,ht+rn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(z).__webglTexture,Ae,Kt+rn)),O.blitFramebuffer(Be,nt,Be+Fe,nt+Te,Oe,ft,Oe+Fe,ft+Te,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||Ne.has(b)){const mt=Ne.get(b),cn=Ne.get(z);ye.bindFramebuffer(O.READ_FRAMEBUFFER,L),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let xi=0;xi<Ce;xi++)yr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.__webglTexture,q,ht+xi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,q),rs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,Ae,Kt+xi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,Ae),q!==0?O.blitFramebuffer(Be,nt,Be+Fe,nt+Te,Oe,ft,Oe+Fe,ft+Te,O.COLOR_BUFFER_BIT,O.NEAREST):rs?O.copyTexSubImage3D(ze,Ae,Oe,ft,Kt+xi,Be,nt,Fe,Te):O.copyTexSubImage2D(ze,Ae,Oe,ft,Be,nt,Fe,Te);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else rs?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(ze,Ae,Oe,ft,Kt,Fe,Te,Ce,wt,mn,At.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,Ae,Oe,ft,Kt,Fe,Te,Ce,wt,At.data):O.texSubImage3D(ze,Ae,Oe,ft,Kt,Fe,Te,Ce,wt,mn,At):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ae,Oe,ft,Fe,Te,wt,mn,At.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ae,Oe,ft,At.width,At.height,wt,At.data):O.texSubImage2D(O.TEXTURE_2D,Ae,Oe,ft,Fe,Te,wt,mn,At);ye.pixelStorei(O.UNPACK_ROW_LENGTH,bn),ye.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt),ye.pixelStorei(O.UNPACK_SKIP_PIXELS,is),ye.pixelStorei(O.UNPACK_SKIP_ROWS,gn),ye.pixelStorei(O.UNPACK_SKIP_IMAGES,Tl),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(ze),ye.unbindTexture()},this.initRenderTarget=function(b){Ne.get(b).__webglFramebuffer===void 0&&je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?je.setTextureCube(b,0):b.isData3DTexture?je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?je.setTexture2DArray(b,0):je.setTexture2D(b,0),ye.unbindTexture()},this.resetState=function(){Q=0,H=0,G=null,ye.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const Kc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Xo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xC=new Bm(-1,1,1,-1,0,1);class yC extends It{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const MC=new yC;class Gm{constructor(e){this._mesh=new it(MC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class xM extends Xo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ei?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ml.clone(e.uniforms),this.material=new ei({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wv extends Xo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class SC extends Xo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class wC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Z);this._width=i.width,this._height=i.height,t=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xM(Kc),this.copyPass.material.blending=vs,this.timer=new wT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wv!==void 0&&(o instanceof wv?i=!0:o instanceof SC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const xc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class EC extends Xo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ml.clone(xc.uniforms),this.material=new iM({name:xc.name,uniforms:this.uniforms,vertexShader:xc.vertexShader,fragmentShader:xc.fragmentShader}),this._fsQuad=new Gm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_m?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class TC extends Xo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const AC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fo extends Xo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Z(e.x,e.y):new Z(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new On(s,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new On(s,o,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new On(s,o,{type:Fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=AC;this.highPassUniforms=ml.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ei({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Z(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ml.clone(Kc.uniforms),this.blendMaterial=new ei({uniforms:this.copyUniforms,vertexShader:Kc.vertexShader,fragmentShader:Kc.fragmentShader,premultipliedAlpha:!0,blending:Mu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new gi,this._fsQuad=new Gm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Z(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new ei({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ei({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Fo.BlurDirectionX=new Z(1,0);Fo.BlurDirectionY=new Z(0,1);const bC=146.83,$s=n=>bC*Math.pow(2,n/12),Ea=-99,$e=Ea,RC=[[12,$e,14,12,9,$e,7,$e],[9,12,$e,14,17,$e,14,$e],[19,$e,17,14,12,$e,14,9],[7,$e,9,12,$e,$e,$e,$e],[12,$e,14,12,9,$e,7,$e],[9,12,$e,14,17,$e,19,$e],[21,19,17,$e,19,17,14,$e],[12,$e,9,$e,12,$e,$e,$e]],CC=[[5,$e,5,7,9,$e,$e,$e],[12,9,7,$e,5,$e,$e,$e],[7,$e,7,9,12,$e,$e,$e],[14,12,9,$e,7,$e,$e,$e],[17,$e,17,19,21,$e,19,17],[19,$e,17,14,12,$e,$e,$e],[14,17,14,12,9,12,9,7],[5,$e,7,$e,9,$e,7,$e]],PC=[0,0,-5,-5,0,-7,-5,0],LC=[-7,-7,0,0,-7,0,-10,-5],IC=[1,0,0,0,.55,0,0,0],NC=[1,0,0,.45,.7,0,.5,.3],DC=[1,0,.6,0,.9,0,.6,.45],Ev=[0,0,1,0,0,.6,1,0],UC=n=>{const e=(n%12+12)%12;return e===2||e===9?n-1:n};class FC{constructor(e,t){this.band=e,this.out=t,this.next=0,this.beat=0,this.wasPlaying=!1}pluck(e,t,i,r=.42){const{band:s,out:o}=this,a=$s(e);s.tone("sawtooth",a,a*.998,t,.07,i*.32,o),s.tone("triangle",a,a*.999,t,r,i*.62,o),s.tone("sine",a*2,a*2,t,r*.45,i*.2,o),s.hiss("bandpass",3400,2200,t,.018,i*.55,o,1.2)}drum(e,t){const{band:i,out:r}=this;i.tone("sine",128,52,e,.3,t*.95,r),i.tone("triangle",196,90,e,.07,t*.3,r),i.hiss("lowpass",900,160,e,.06,t*.4,r)}block(e,t){this.band.tone("sine",1080,980,e,.045,t*.32,this.out),this.band.tone("triangle",1630,1500,e,.03,t*.14,this.out)}play(e,t){for(t.playing!==this.wasPlaying&&(this.wasPlaying=t.playing,this.beat=0,this.next=e+.1),this.next<e-.3&&(this.next=e+.06);this.next<e+.14;){this.step(this.next,t);const i=t.playing?t.hurry?.19:.252-t.round*.008:.3;this.next+=i*(this.beat%2===0?1.12:.88),this.beat+=1}}step(e,t){const{band:i,out:r}=this,s=this.beat%8,o=Math.floor(this.beat/8)%32,a=o%8,l=Math.floor(o/8),c=l===2,u=c?CC:RC,h=(c?LC:PC)[a],f=_=>t.hurry?UC(_):_,d=u[a][s];if(!t.playing){d!==Ea&&a%4!==3&&this.pluck(d,e,.6,.7),s===0&&i.tone("triangle",$s(h-12),$s(h-12),e,1.5,.3,r),s===4&&a%2===1&&this.block(e,.45);return}d!==Ea&&(this.pluck(f(d),e,c?.62:.74),t.round>0&&(c||l===3)&&i.tone("sine",$s(f(d)+12),$s(f(d)+12),e+.012,.34,.15,r));const g=s===0?h:s===3?h+7:s===4?h+12:s===6?h+7:Ea;if(g!==Ea){const _=$s(f(g)-12);i.tone("triangle",_,_,e,s===0?.4:.22,.5,r),i.tone("sine",_,_,e,.2,.28,r)}const x=t.hurry?DC:t.round>0||c?NC:IC;if(x[s]>0&&this.drum(e,x[s]*(t.hurry?.95:.72)),Ev[s]>0&&this.block(e,Ev[s]*.7),(s%2===1||t.round===2)&&i.hiss("highpass",7600,6400,e,s%2===1?.045:.025,.1,r),a===7&&s>=6)for(let _=0;_<2;_+=1)this.drum(e+.12*_,.3+.12*(s-6)+.08*_)}}const OC=146.83,yc=n=>OC*Math.pow(2,n/12);function zC(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5;const r=e.createDynamicsCompressor();r.threshold.value=-5,r.knee.value=2,r.ratio.value=18,r.attack.value=.002,r.release.value=.12,i.connect(r).connect(t);const s=e.createGain();s.gain.value=.26,s.connect(i);const o=e.createGain();o.gain.value=.9,o.connect(i);const a=e.createBuffer(1,e.sampleRate,e.sampleRate),l=a.getChannelData(0);for(let M=0;M<l.length;M+=1)l[M]=Math.random()*2-1;const c=e.createOscillator();c.type="triangle",c.frequency.value=50;const u=e.createGain();u.gain.value=.035,c.connect(u).connect(i),c.start();const h=()=>{const M=e.createOscillator();M.type="sawtooth",M.frequency.value=80;const y=e.createOscillator();y.type="triangle",y.frequency.value=300;const E=e.createGain();E.gain.value=0;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=400;const v=e.createGain();v.gain.value=0;const w=e.createStereoPanner();M.connect(S).connect(v),y.connect(E).connect(v);const R=e.createBufferSource();R.buffer=a,R.loop=!0;const T=e.createBiquadFilter();T.type="bandpass",T.frequency.value=700,T.Q.value=.9;const C=e.createGain();return C.gain.value=0,R.connect(T).connect(C).connect(v),R.start(0,Math.random()*.9),v.connect(w).connect(i),M.start(),y.start(),{osc:M,whine:y,whineGain:E,air:T,airGain:C,filter:S,gain:v,pan:w}},f=[h(),h()],d=(M,y,E,S,v,w,R)=>{const T=e.createOscillator();T.type=M,T.frequency.setValueAtTime(y,S),T.frequency.exponentialRampToValueAtTime(Math.max(20,E),S+v);const C=e.createGain();C.gain.setValueAtTime(1e-4,S),C.gain.linearRampToValueAtTime(w,S+.006),C.gain.exponentialRampToValueAtTime(1e-4,S+v),T.connect(C).connect(R),T.start(S),T.stop(S+v+.02)},g=(M,y,E,S,v,w,R,T=1)=>{const C=e.createBufferSource();C.buffer=a,C.loop=!0;const I=e.createBiquadFilter();I.type=M,I.Q.value=T,I.frequency.setValueAtTime(y,S),I.frequency.exponentialRampToValueAtTime(Math.max(30,E),S+v);const F=e.createGain();F.gain.setValueAtTime(w,S),F.gain.exponentialRampToValueAtTime(1e-4,S+v),C.connect(I).connect(F).connect(R),C.start(S,Math.random()*.9),C.stop(S+v+.02)},x=new FC({tone:d,hiss:g},s);let _=0,p=0;const m=M=>{p=Math.max(p,e.currentTime+M)};return{update(M,y){if(e.state!=="running")return;const E=e.currentTime;x.play(E,{playing:y.playing,round:y.round,hurry:y.hurry}),s.gain.setTargetAtTime(E<p?.12:y.playing?.29:.26,E,E<p?.05:.35);for(let S=0;S<2;S+=1){const v=y.vacs[S],w=f[S],R=Math.hypot(v.vx,v.vz),T=S===0?86:68;w.osc.frequency.setTargetAtTime(T+R*9+v.charge*120+(v.boost>0?30:0),E,.04),w.filter.frequency.setTargetAtTime(280+R*110+v.charge*1300,E,.05),w.whine.frequency.setTargetAtTime((S===0?330:262)*Math.pow(2,v.charge*1.6),E,.02),w.whineGain.gain.setTargetAtTime(v.charging?.35+v.charge*.5:0,E,.03),w.air.frequency.setTargetAtTime(600+R*190+v.charge*900,E,.06),w.airGain.gain.setTargetAtTime(.25+Math.min(1.5,R*.12)+(v.wet?.5:0),E,.06),w.gain.gain.setTargetAtTime(y.playing&&!v.landed?S===0?.075:.05:0,E,.08),w.pan.pan.setTargetAtTime(Math.max(-.6,Math.min(.6,v.x/12)),E,.05)}_-=M,y.edge&&_<=0&&(_=.17,d("square",1175,1175,E,.05,.07,o))},play(M,y=1,E=0){if(e.state!=="running")return;const S=e.currentTime,v=e.createStereoPanner();v.pan.value=Math.max(-.7,Math.min(.7,E*.7)),v.connect(o);const w=(T,C,I,F)=>{T.forEach((L,k)=>{d("triangle",yc(L),yc(L),S+k*C,I,F,v),d("sine",yc(L+12),yc(L+12),S+k*C,I*.6,F*.4,v)})},R=(T,C)=>{d("sine",1460,1390,T,.07,C,v),d("triangle",2350,2200,T,.035,C*.6,v),g("bandpass",2600,1800,T,.02,C*.7,v,1.5)};switch(M){case"round":for(const T of[0,.42,.72,.92,1.05,1.14])R(S+T,T<.5?.42:.3);break;case"go":d("sine",120,40,S,.55,.9,v),g("lowpass",1400,200,S,.12,.45,v),w([12,19,24],.05,.4,.26);break;case"tick":R(S,.3),d("square",880,880,S,.08,.16,v);break;case"lead":d("triangle",y>.5?740:494,y>.5?988:370,S,.16,.36,v);break;case"time":for(const[T,C]of[[1,.4],[2.76,.2],[5.4,.1]])d("sine",523*T,520*T,S,1.3/Math.sqrt(T),C,v);break;case"full":d("sine",1318,1330,S,.15,.3*y,v),d("sine",1976,1990,S+.05,.18,.24*y,v);break;case"clink":d("sine",2650,2600,S,.22,.12*y,v),d("sine",4120,4080,S,.13,.07*y,v);break;case"dash":g("bandpass",500+y*500,3600,S,.24+y*.18,.95+y*.7,v,.8),d("sawtooth",150+y*80,60,S,.24,.26+y*.16,v);break;case"bump":d("sine",190,80,S,.1,.25+y*.25,v),g("bandpass",1300,500,S,.05,.22,v,1.4);break;case"ram":d("sine",170,42,S,.34,.6+y*.4,v),g("lowpass",2600+y*2600,300,S,.2,.55+y*.4,v),d("square",640-y*160,210,S,.09,.16,v);break;case"crumbs":for(let T=0;T<7;T+=1)g("bandpass",2400+Math.random()*2600,3e3,S+T*.034,.04,.95,v,4);d("triangle",420,1180,S+.05,.26,.32,v);break;case"spill":g("lowpass",1500,320,S,.34,.85,v,3),d("sine",300,760,S,.2,.24,v);break;case"patter":for(let T=0;T<6;T+=1)d("sine",500+Math.random()*500,260,S+T*.028+Math.random()*.02,.05,.2*y,v);break;case"spent":d("triangle",700,330,S,.22,.24,v);break;case"gasp":g("bandpass",500,1500,S,.45,2*y,v,2);for(let T=0;T<3;T+=1)d("sine",1900+Math.random()*900,1800,S+.05+T*.06,.09,.11*y,v);break;case"applause":for(let T=0;T<26*y;T+=1){const C=S+.12+Math.pow(Math.random(),1.5)*(.9+y*.7),I=900+Math.random()*2300;d(T%3===0?"triangle":"sine",I,I*.97,C,.05+Math.random()*.09,.08+Math.random()*.09,v)}break;case"over":d("sine",1250,210,S,.75,.26,v),g("bandpass",1400,300,S,.6,.3,v,1.5),m(1.3);break;case"crash":g("lowpass",4200,180,S,.55,.9,v),d("sine",120,34,S,.4,.85,v);for(let T=0;T<4;T+=1)d("square",500+Math.random()*900,300,S+.08+T*.07,.05,.1,v);break;case"won":m(1.1),w([12,14,19,24],.09,.4,.3);break;case"lost":m(1.1),w([12,9,5],.15,.4,.26);break;case"matchWon":m(2.6),w([12,14,19,14,19,24,26,31],.13,.6,.3);for(const T of[0,.26,.52,.78,.91])d("sine",130,48,S+T,.35,.6,v);break;case"matchLost":m(2.4),w([7,5,2,0,-5],.2,.7,.28),d("sine",110,40,S+.8,.7,.6,v);break}}}}const Ze=7.5,Ta=1,Ot=-6.5,kC=.95,yM=3.2,MM=5,BC=.42,HC=1.5,GC=1.15,VC=6.5,WC=9.8,XC=.6,SM=5.5,YC=5,qC=.13;function Tv(){return{x:0,z:0,vx:0,vz:0,heading:0,charge:0,charging:!1,dash:0,power:0,lunge:0,cooldown:0,blind:0,boost:0,grip:1,wet:!1,stun:0,sinceHit:99,firm:0,off:!1,landed:!1,y:0,vy:0,tilt:0,motor:1}}function Av(n,e,t,i){n.x=e,n.z=t,n.vx=0,n.vz=0,n.heading=i,n.charge=0,n.charging=!1,n.dash=0,n.power=0,n.lunge=0,n.cooldown=0,n.blind=0,n.boost=0,n.grip=1,n.wet=!1,n.stun=0,n.sinceHit=99,n.firm=YC,n.off=!1,n.landed=!1,n.y=0,n.vy=0,n.tilt=0}const zt=n=>Math.hypot(n.x,n.z),Pu=n=>Math.hypot(n.vx,n.vz);function fp(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}const wM=(n,e=!1)=>(VC+WC*n)*(e?GC:1),EM=n=>.14+.13*n,Zc=(n,e=!1)=>wM(n,e)*(EM(n)*.93+.86/SM);function bv(n,e,t){n.cooldown=Math.max(0,n.cooldown-t),n.boost=Math.max(0,n.boost-t),n.stun=Math.max(0,n.stun-t),n.dash=Math.max(0,n.dash-t),n.lunge=Math.max(0,n.lunge-t),n.blind=Math.max(0,n.blind-t),n.sinceHit+=t,n.firm=Math.max(0,n.firm-t),n.grip+=((n.wet?qC:1)-n.grip)*Math.min(1,t*(n.wet?14:3.5));const i=Math.min(1,Math.hypot(e.x,e.z)),r=n.stun<=0&&n.dash<=0;let s=!1;if(e.charge&&r&&(n.charging||n.cooldown<=0))n.charging=!0,n.charge=Math.min(1,n.charge+t/kC);else if(n.charging){if(n.charging=!1,n.stun<=0){const f=wM(n.charge,n.boost>0)*(.55+.45*n.grip);n.power=n.charge,n.dash=EM(n.charge),n.lunge=n.dash+.35,n.cooldown=XC+n.dash,n.blind=n.dash+.4*n.power,n.vx=n.vx*.25+Math.cos(n.heading)*f,n.vz=n.vz*.25+Math.sin(n.heading)*f,s=!0}n.charge=0}if(i>.12&&n.dash<=0){const f=(n.charging?6.5-5*n.charge:9)*(.4+.6*n.grip)*(n.stun>0?.3:1)*t,d=fp(n.heading,Math.atan2(e.z,e.x));n.heading+=Math.max(-f,Math.min(f,d))}n.heading+=e.trim;const o=MM*n.motor*(n.charging?BC:1)*(n.boost>0?HC:1)*(n.stun>0?.3:1);let a=e.x*o,l=e.z*o;const c=zt(n);if(c>Ze-1.25&&n.blind<=0&&n.stun<=0){const f=n.x/c,d=n.z/c,g=Math.max(0,(Ze-.4-c)/.85),x=a*f+l*d;if(x>0){const p=x*(1-Math.min(1,g));a-=f*p,l-=d*p}const _=n.vx*f+n.vz*d;if(_>0){const p=_*(1-Math.exp(-7*n.grip*t));n.vx-=f*p,n.vz-=d*p}}const u=n.dash>0?.5:SM*n.grip*(n.stun>0?.62:1),h=1-Math.exp(-u*t);return n.vx+=(a-n.vx)*h,n.vz+=(l-n.vz)*h,n.x+=n.vx*t,n.z+=n.vz*t,zt(n)>Ze&&$C(n),s}function $C(n){n.off=!0,n.charging=!1,n.charge=0,n.dash=0;const e=zt(n)||1,t=2.6,i=(n.vx*n.x+n.vz*n.z)/e;i<t&&(n.vx+=n.x/e*(t-i),n.vz+=n.z/e*(t-i))}function KC(n,e){if(n.landed){const t=Math.exp(-5*e);return n.vx*=t,n.vz*=t,n.x+=n.vx*e,n.z+=n.vz*e,n.tilt+=(Math.PI-n.tilt)*Math.min(1,e*9),!1}return n.vy-=20*e,n.y+=n.vy*e,n.x+=n.vx*e,n.z+=n.vz*e,n.tilt=Math.min(Math.PI*.9,n.tilt+e*(1.6+n.tilt*4)),n.y>Ot+.55?!1:(n.y=Ot+.55,n.landed=!0,!0)}const ZC=.5,JC=1.4,QC=.52,Rv=n=>(n.sinceHit<JC||n.firm>0?QC:1)*(1+(n.charging?ZC*n.charge:0)),Cv=(n,e,t)=>Math.cos(n.heading)*e+Math.sin(n.heading)*t,Pv=n=>n.dash>0||n.lunge>0&&Pu(n)>MM*1.25;function Lv(n,e){if(n.off||e.off)return null;let t=e.x-n.x,i=e.z-n.z;const r=Math.hypot(t,i);if(r>=Ta*2)return null;r<1e-4?(t=1,i=0):(t/=r,i/=r);const s=(Ta*2-r)/2;n.x-=t*s,n.z-=i*s,e.x+=t*s,e.z+=i*s;const o=(n.vx-e.vx)*t+(n.vz-e.vz)*i;if(o<=0)return null;const a=Pv(n),l=Pv(e),c=a?1.1+.36*n.power:1,u=l?1.1+.36*e.power:1,h=Cv(n,t,i),f=Cv(e,-t,-i),d=y=>y>.65?.78:y<-.35?1.28:1.08;let g=o*.56*(c/u)*d(f)*(a?Rv(e):1),x=o*.56*(u/c)*d(h)*(l?Rv(n):1);const _=x+g;if(_<o*1.06){const y=o*1.06-_;a&&!l?x+=y:l&&!a?g+=y:(x+=y/2,g+=y/2)}n.vx-=t*x,n.vz-=i*x,e.vx+=t*g,e.vz+=i*g;const p=a&&(!l||n.power>=e.power)?0:l?1:-1,m=p===1?h:f,M=p>=0&&(p===0?e:n).charge>.25;if(p>=0){const y=p===0?n:e,E=p===0?e:n;y.dash=0,y.lunge=0,y.blind=0,y.vx*=.55,y.vz*=.55,E.dash=0,E.lunge=0,E.stun=Math.max(E.stun,.22+Math.min(.4,o*.026)),E.charging=!1,E.charge=0,E.sinceHit=0}return{force:o,rammer:p,x:n.x+t*Ta,z:n.z+i*Ta,caught:M,side:m>.65?"front":m<-.35?"back":"side"}}const Aa=3,on=48,Lu=[{spill:.88,away:3.9,crumbs:5},{spill:1.14,away:3.7,crumbs:4.2},{spill:1.32,away:2.9,crumbs:3.4}];function jC(){const n=[];for(let e=0;e<Aa;e+=1)n.push({x:0,z:0,live:!1,age:0});return{piles:n,spill:{x:0,z:0,reach:new Array(on).fill(1.5)},nextPile:Lu[0].crumbs,every:Lu[0].crumbs}}function e3(n,e,t){const i=Lu[Math.min(e,Lu.length-1)],r=e%2===0?1:-1,s=r*(Math.PI/2)+(t()-.5)*.7,o=i.away+(t()-.5)*.5;n.spill.x=Math.cos(s)*o,n.spill.z=Math.sin(s)*o;const a=t()*6.28,l=t()*6.28,c=t()*6.28;for(let h=0;h<on;h+=1){const f=h/on*Math.PI*2;n.spill.reach[h]=i.spill*(1.62+.3*Math.sin(2*f+a)+.2*Math.sin(3*f+l)+.1*Math.sin(5*f+c))}n.piles.forEach(h=>{h.live=!1});const u=(t()-.5)*.5;dp(n.piles[0],Math.cos(-r*(Math.PI/2)+u)*4.4,Math.sin(-r*(Math.PI/2)+u)*4.4),dp(n.piles[1],0,0),n.every=i.crumbs,n.nextPile=n.every}function dp(n,e,t){n.x=e,n.z=t,n.live=!0,n.age=0}function Iu(n,e,t){const i=e-n.spill.x,r=t-n.spill.z,s=(Math.atan2(r,i)/(Math.PI*2)+1)%1*on,o=Math.floor(s)%on,a=(o+1)%on,l=s-Math.floor(s);return Math.hypot(i,r)<n.spill.reach[o]*(1-l)+n.spill.reach[a]*l+.2}function t3(n,e,t,i){for(const s of n.piles)s.age+=e;if(n.nextPile-=e,n.nextPile>0)return!1;n.nextPile=n.every;const r=n.piles.find(s=>!s.live);if(!r)return!1;for(let s=0;s<12;s+=1){const o=t()*Math.PI*2,a=1.2+t()*(Ze-2.6),l=Math.cos(o)*a,c=Math.sin(o)*a;if(!(i(l,c)<2.4||[-.8,0,.8].some(u=>Iu(n,l+u,c)||Iu(n,l,c+u)))&&!n.piles.some(u=>u.live&&Math.hypot(u.x-l,u.z-c)<2.5))return dp(r,l,c),!0}return!1}const Lr=30,Iv=3,pp=2,Nu=10,Ye=0,In=1,Nv=4,n3=2.4,i3=1.6,r3=2.8,Dv=1/120,s3={x:0,z:0,trim:0,charge:!1};class o3{constructor(e){this.random=e,this.vacs=[Tv(),Tv()],this.table=jC(),this.wins=[0,0],this.rounds=[],this.events=[],this.stage="ready",this.round=0,this.since=0,this.played=0,this.score=0,this.tally={rams:0,hardest:0,crumbs:0},this.leader=-1,this.ledFor=0,this.wasWet=[!1,!1],this.quiet=0,this.lastRam=-1}get left(){return Math.max(0,Lr-this.played)}get readyFor(){return this.round===0?n3:i3}get progress(){if(this.stage==="done")return 1;const e=this.stage==="settled"?1:this.played/Lr;return Math.min(1,(this.round+e)/Iv)}begin(){this.wins[0]=0,this.wins[1]=0,this.rounds.length=0,this.score=0,this.tally={rams:0,hardest:0,crumbs:0},this.events.length=0,this.openRound(0)}dropCharge(){const e=this.vacs[Ye];e.charging=!1,e.charge=0}openRound(e){this.round=e,this.stage="ready",this.since=0,this.played=0,this.lastRam=-1,this.leader=-1,this.ledFor=0,this.wasWet=[!1,!1],Av(this.vacs[0],-Nv,0,0),Av(this.vacs[1],Nv,0,Math.PI),e3(this.table,e,this.random),this.events.push({kind:"round",round:e})}advance(e,t,i,r=1){if(this.events.length=0,this.since+=e,this.quiet=Math.max(0,this.quiet-e),this.stage==="ready"){for(const s of this.table.piles)s.age+=e;if(this.since<this.readyFor)return;this.stage="live",this.since=0,this.events.push({kind:"go"});return}if(this.stage==="live"){this.play(e,t,i);return}if(this.coast(e*r),this.stage==="settled"&&this.since>=r3)if(this.wins[0]>=pp||this.wins[1]>=pp||this.round+1>=Iv){const s=this.wins[0]>this.wins[1]?Ye:In;this.stage="done",this.since=0,s===Ye&&(this.score+=1e3),this.events.push({kind:"done",winner:s})}else this.openRound(this.round+1)}play(e,t,i){const r=Math.max(1,Math.ceil(e/Dv-.001)),s=Math.ceil(this.left);for(let l=0;l<r;l+=1){const c=Math.min(e/r,Lr-this.played);if(this.step(c,l===0?t:{...t,trim:0},l===0?i:{...i,trim:0}),this.played=this.played+c>=Lr-1e-9?Lr:this.played+c,this.vacs[0].off||this.vacs[1].off){this.settleFall();return}if(this.played>=Lr){this.settleTime();return}}const o=zt(this.vacs[0])<zt(this.vacs[1])?Ye:In;this.ledFor+=e,o!==this.leader&&(this.leader>=0&&this.left<=Nu&&this.ledFor>.5&&this.events.push({kind:"lead",who:o}),this.leader=o,this.ledFor=0);const a=Math.ceil(this.left);a!==s&&a<=5&&this.events.push({kind:"tick",left:a})}step(e,t,i){const{vacs:r,table:s}=this;for(let a=0;a<2;a+=1){const l=r[a];l.wet=Iu(s,l.x,l.z),l.wet&&!this.wasWet[a]&&this.events.push({kind:"spill",who:a}),this.wasWet[a]=l.wet;const c=l.charge;bv(l,a===0?t:i,e)&&this.events.push({kind:"dash",who:a,power:c}),c<1&&l.charge>=1&&this.events.push({kind:"full",who:a}),l.off&&this.events.push({kind:"over",who:a})}const o=Lv(r[0],r[1]);o&&this.bumped(o);for(let a=0;a<2;a+=1){const l=r[a];if(!l.off)for(let c=0;c<s.piles.length;c+=1){const u=s.piles[c];!u.live||u.age<.35||Math.hypot(u.x-l.x,u.z-l.z)>1.35||(u.live=!1,l.boost=yM,a===Ye&&(this.tally.crumbs+=1,this.score+=10),this.events.push({kind:"crumbs",who:a,pile:c,x:u.x,z:u.z}))}}t3(s,e,this.random,(a,l)=>Math.min(Math.hypot(a-r[0].x,l-r[0].z),Math.hypot(a-r[1].x,l-r[1].z)))}bumped(e){let t=0;if(e.rammer>=0)this.lastRam=e.rammer,e.rammer===Ye&&(this.tally.rams+=1,this.tally.hardest=Math.max(this.tally.hardest,e.force),t=Math.round(e.force*(e.side==="front"&&!e.caught?2:4)),this.score+=t);else if(e.force<1.2||this.quiet>0)return;this.quiet=.12,this.events.push({kind:"bump",bump:e,points:t})}settleFall(){const[e,t]=this.vacs,i=e.off&&t.off?zt(e)>zt(t)?Ye:In:e.off?Ye:In;this.settle(i===Ye?In:Ye,this.vacs[i].sinceHit<2?"push":"slip")}settleTime(){const e=zt(this.vacs[0]),t=zt(this.vacs[1]),i=Math.abs(e-t)<1e-6?this.lastRam===In?In:Ye:e<t?Ye:In;this.settle(i,"time")}settle(e,t){const i={winner:e,how:t,left:this.left,you:zt(this.vacs[0]),rival:zt(this.vacs[1])};this.wins[e]+=1,this.rounds.push(i),e===Ye&&(this.score+=t==="time"?500:750+Math.round(i.left*20)),this.stage="settled",this.since=0;for(const r of this.vacs)r.charging=!1,r.charge=0,r.dash=0;this.events.push({kind:"settled",result:i})}coast(e){const t=Math.max(1,Math.ceil(e/Dv)),i=e/t,r=this.rounds[this.rounds.length-1];for(let s=0;s<t;s+=1){for(let o=0;o<2;o+=1){const a=this.vacs[o];if(a.off){KC(a,i)&&this.events.push({kind:"crash",who:o});continue}a.vx*=Math.exp(-6*i),a.vz*=Math.exp(-6*i);const l=zt(a);if(l>Ze-.5){const c=(Ze-.5)/l;a.x*=c,a.z*=c,a.vx=0,a.vz=0}bv(a,s3,i),r&&r.winner===o&&this.since>.7&&(a.heading+=i*5.5)}Lv(this.vacs[0],this.vacs[1])}}}const Oo="#fff6e6",TM="#1d1512",lh="#ffcf56",a3="rgba(29, 21, 18, 0.86)",Ir="#4fe0ca",Nr="#ff8a70",ch="Rubik, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",gf=`700 14px ${ch}`,Du=`600 16px ${ch}`,AM=`800 28px ${ch}`,l3=`800 40px ${ch}`,Uv=12,vf=new D,mp=1,lr=(n,e,t,i)=>({left:n,top:e,right:t,bottom:i});function c3(n){const{width:e,height:t,inset:i,objective:r,pause:s,counters:o,free:a,shape:l}=n,c=l==="wide"?300:206,u=48,h=(r?r.right:i.left)+Uv,d=(o&&o.bottom<t/2?o.left:s?s.left:e-i.right)-Uv,g=d-h>=c,x=Math.min(d-c/2,Math.max(h+c/2,e/2)),_=g?x:e/2,p=g?i.top+(l==="wide"?14:8):a.top+8,m=lr(_-c/2,p,_+c/2,p+u),M=m.bottom+30,y=l==="upright"?lr(i.left+8,M,e-i.right-8,Math.max(M+120,a.bottom-8)):l==="short"?lr((n.meters?n.meters.right:i.left)+8,M-6,(n.actions?n.actions.left:e-i.right)-8,t-i.bottom-8):lr(i.left+24,M,e-i.right-24,t-i.bottom-22);return{board:m,table:y}}function bM(n,e){const{width:t,height:i,inset:r}=n,s=(i-(e?486:580))/2;return n.shape==="upright"&&s>96?lr(12,r.top+10,t-12,s-8):n.shape==="upright"||t<900?t>i?lr(t*.5,12,t-12,i-12):lr(8,i*.04,t-8,i*.96):lr(Math.max(t*.46,600),40,t-40,i-40)}const br=(n,e,t,i,r,s)=>(vf.set(i,r,s).project(n),[(vf.x*.5+.5)*e,(.5-vf.y*.5)*t]),Uu=[],Mc=(n,e,t,i)=>Uu.every(r=>n+t<=r.left||n>=r.right||e+i<=r.top||e>=r.bottom);function js(n,e,t,i,r,s){Uu.push(lr(e,t,e+i,t+r)),n.fillStyle=a3,n.beginPath(),n.roundRect(e,t,i,r,s),n.fill()}function u3(n,e){const t=n.getContext("2d");if(!t)return;const i=n.width,r=n.height;if(t.clearRect(0,0,i,r),i<900&&r>i){t.fillStyle="rgba(29, 21, 18, 0.14)",t.fillRect(0,0,i,r);return}const s=bM(e,!0).left,o=t.createLinearGradient(0,0,Math.min(i,s*1.35),0);o.addColorStop(0,"rgba(29, 21, 18, 0.42)"),o.addColorStop(.6,"rgba(29, 21, 18, 0.24)"),o.addColorStop(1,"rgba(29, 21, 18, 0)"),t.fillStyle=o,t.fillRect(0,0,i,r)}function RM(n){return n.how==="time"?`Nearer the middle: ${Math.min(n.you,n.rival).toFixed(1)} to ${Math.max(n.you,n.rival).toFixed(1)}`:n.winner===Ye?n.how==="push"?"You knocked Grit off the table":"Grit went over the edge":n.how==="push"?"Grit knocked you off the table":"You went over the edge"}function h3(n,e,t,i,r,s,o){const a=n.getContext("2d");if(!a)return;const l=n.width,c=n.height;a.clearRect(0,0,l,c),a.textBaseline="middle",Uu.length=0,s&&Uu.push(s);const{board:u,table:h}=e,f=(u.left+u.right)/2,d=(u.top+u.bottom)/2+1,[g,x]=t.vacs,_=t.rounds[t.rounds.length-1];js(a,u.left,u.top,u.right-u.left,u.bottom-u.top,12);const p=t.stage==="ready"?Lr:t.left,m=t.stage==="live"&&p<=Nu;a.font=AM,a.textAlign="center",a.fillStyle=m?lh:Oo;const M=m&&!o?Math.max(0,1-(Math.ceil(p)-p)/.22):0;a.save(),a.translate(f,d),a.scale(1+M*.16,1+M*.16),a.fillText(p>9.95?String(Math.ceil(p)):p.toFixed(1),0,0),a.restore(),a.font=gf;const y=[["You",-1,Ir,t.wins[Ye]],["Grit",1,Nr,t.wins[In]]];for(const[E,S,v,w]of y){const R=S<0?u.left+14:u.right-14;a.textAlign=S<0?"left":"right",a.fillStyle=v,a.fillText(E,R,d-9);for(let T=0;T<pp;T+=1){const I=t.stage==="settled"&&!!_&&T===w-1&&_.winner===Ye==S<0&&!o?Math.max(0,1-t.since/.4)*2.5:0;a.beginPath(),a.arc(R-S*(5+T*16),d+10,5+I,0,Math.PI*2),T<w?a.fill():(a.strokeStyle=v,a.lineWidth=1.5,a.stroke())}}if(t.stage==="live"){const E=zt(g)<zt(x),S=E?"You are nearer the middle":"Grit is nearer the middle";a.font=gf,a.textAlign="center";const v=a.measureText(S).width+20;js(a,f-v/2,u.bottom+4,v,22,11);const w=o?0:Math.max(0,1-t.ledFor/.5);w>0&&(a.globalAlpha=w*.5,a.fillStyle=E?Ir:Nr,a.beginPath(),a.roundRect(f-v/2,u.bottom+4,v,22,11),a.fill(),a.globalAlpha=1),a.fillStyle=w>.15?Oo:E?Ir:Nr,a.fillText(S,f,u.bottom+16)}if(t.stage==="settled"&&_&&_.how==="time"){const[E,S]=br(i,l,c,0,0,0),v=[[g.x,g.z,Ir,_.you],[x.x,x.z,Nr,_.rival]];v.sort((R,T)=>T[3]-R[3]);const w=Math.min(1,t.since/.5);a.lineWidth=4,a.lineCap="round";for(const[R,T,C,I]of v){const[F,L]=br(i,l,c,R,.8,T),k=E+(F-E)*w,Q=S+(L-S)*w;a.strokeStyle=TM,a.lineWidth=8,a.beginPath(),a.moveTo(E,S),a.lineTo(k,Q),a.stroke(),a.strokeStyle=C,a.lineWidth=4,a.beginPath(),a.moveTo(E,S),a.lineTo(k,Q),a.stroke()}}if(f3(a,u,h,t,_,E=>br(i,l,c,0,.3,E)[1]),a.textAlign="center",t.stage==="settled"&&_&&_.how==="time"&&t.since>=.5){const E=[[g.x,g.z,Ir,_.you],[x.x,x.z,Nr,_.rival]];a.font=Du;for(const[S,v,w,R]of E){const[T,C]=br(i,l,c,S,.6,v-1.4),I=Mc(T-22,C-13,44,26)?C:C-30;Mc(T-22,I-13,44,26)&&(js(a,T-22,I-13,44,26,13),a.fillStyle=w,a.fillText(R.toFixed(1),T,I+1))}}if(t.stage==="live"&&r){a.font=Du;const E=a.measureText(r.text).width+24,S=br(i,l,c,r.x,.6,r.z)[0],v=Math.max(h.left+E/2,Math.min(h.right-E/2,S)),w=[g,x].filter(F=>Math.hypot(F.x-r.x,F.z-r.z)<3).map(F=>F.z),R=br(i,l,c,r.x,.6,Math.min(r.z,...w)-1.2)[1]-16,T=br(i,l,c,r.x,0,Math.max(r.z,...w)+1.2)[1]+18,C=o?0:(1-Math.pow(1-r.age/mp,3))*14,I=[R-C,T].find(F=>F-14>h.top&&F+14<c-8&&Mc(v-E/2,F-14,E,28));I!==void 0&&(a.globalAlpha=Math.min(1,(mp-r.age)*5),js(a,v-E/2,I-14,E,28,14),a.fillStyle=r.color,a.fillText(r.text,v,I+1),a.globalAlpha=1)}else if(t.stage==="ready"||t.stage==="live"&&t.played<2.5){a.font=gf;const E=[["You",g.x,g.z,Ir],["Grit",x.x,x.z,Nr]];for(const[S,v,w,R]of E){const[T,C]=br(i,l,c,v,.6,w-1.35),I=a.measureText(S).width+18;Mc(T-I/2,C-12,I,24)&&(js(a,T-I/2,C-12,I,24,12),a.fillStyle=R,a.fillText(S,T,C+1))}}}function f3(n,e,t,i,r,s){let o="",a="",l=Oo;if(i.stage==="ready"?(o=`Round ${i.round+1} of 3`,a=i.round===0?"First to two rounds wins":i.wins[Ye]===i.wins[In]?"This one decides it":i.wins[Ye]>0?"Win this and the table is yours":"Lose this and the table is lost"):i.stage==="live"&&i.played<.7?(o="Go!",l=lh):i.stage==="settled"&&r&&(o=r.winner===Ye?"Your round":"Grit's round",a=RM(r),l=r.winner===Ye?Ir:Nr),!o)return;const c=(t.left+t.right)/2,u=t.right-t.left<340,h=u?AM:l3,f=a?u?74:92:u?48:64;n.textAlign="center",n.font=h;let d=n.measureText(o).width;a&&(n.font=Du,d=Math.max(d,n.measureText(a).width));const g=i.stage==="settled"&&r?i.vacs[r.winner]:null,x=t.bottom-t.top,_=e.bottom+6;let p=t.top+x*.2-34;g&&g.z<.4?p=Math.max(t.top+x*.66-34,s(g.z+1.1)+8):i.stage!=="live"&&(p=Math.min(p,s((g?g.z:0)-1.7)-8-f)),p=Math.max(_,Math.min(p,t.bottom+8-f)),js(n,c-d/2-24,p,d+48,f,14),n.font=h,n.fillStyle=l,n.fillText(o,c,p+(u?25:34)),a&&(n.font=Du,n.fillStyle=Oo,n.fillText(a,c,p+(u?53:70)))}const _f=.4,xf=34,Fv=24;class d3{constructor(){this.camera=new Nn(xf,16/9,1,320),this.probe=new Nn(xf,16/9,1,320),this.now=new D(0,30,0),this.goal=new D(0,30,0),this.point=new D,this.fitted="",this.snap=!0,this.shake=0,this.lean=0,this.leanFor=0,this.leanX=0,this.leanZ=0,this.shot=new D}get distance(){return this.now.y}resized(){this.fitted="",this.snap=!0,this.leanFor=0,this.lean=0}watch(e,t){this.leanX=e,this.leanZ=t,this.leanFor=1.5}bump(e){this.shake=Math.max(this.shake,e)}update(e,t,i,r,s){const o=[t.left,t.top,t.right,t.bottom,i,r].join(" ");o!==this.fitted&&(this.fitted=o,this.solve(t,i,r));const a=this.snap?1:1-Math.exp(-e*5);this.snap=!1,this.now.lerp(this.goal,a),this.leanFor=s?0:Math.max(0,this.leanFor-e),this.lean+=((this.leanFor>0?1:0)-this.lean)*(1-Math.exp(-e*(this.leanFor>0?5:3))),s&&(this.lean=0);const{now:l,lean:c}=this;this.stand(this.camera,this.shot.set(l.x+this.leanX*.1*c,l.y*(1-.07*c),l.z+this.leanZ*.1*c)),this.shake=s?0:this.shake*Math.exp(-e*9),this.shake>.004&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.z+=(Math.random()-.5)*this.shake)}stand(e,t){e.position.set(t.x,Math.cos(_f)*t.y,t.z+Math.sin(_f)*t.y),e.lookAt(t.x,0,t.z)}solve(e,t,i){const r=this.probe;r.aspect=t/Math.max(1,i),r.updateProjectionMatrix();const s=this.goal;s.set(0,34,0);const o=Math.max(40,e.right-e.left),a=Math.max(40,e.bottom-e.top),l=2*Math.tan(lE.degToRad(xf/2));for(let c=0;c<14;c+=1){this.stand(r,s),r.updateMatrixWorld(!0);let u=1/0,h=-1/0,f=1/0,d=-1/0;for(let x=0;x<Fv;x+=1){const _=x/Fv*Math.PI*2;this.point.set(Math.cos(_)*(Ze+.15),.3,Math.sin(_)*(Ze+.15)).project(r);const p=(this.point.x*.5+.5)*t,m=(.5-this.point.y*.5)*i;u=Math.min(u,p),h=Math.max(h,p),f=Math.min(f,m),d=Math.max(d,m)}const g=l*s.y/i;s.x+=((u+h)/2-(e.left+e.right)/2)*g,s.z+=((f+d)/2-(e.top+e.bottom)/2)*g/Math.cos(_f),s.y*=Math.max((h-u)/o,(d-f)/a)}}}function uh(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function hh(n,e,t,i){const r=n.canvas2d(e,e),s=n.canvas2d(e,e),o=r.getContext("2d"),a=s.getContext("2d");o&&a&&(a.fillStyle="#808080",a.fillRect(0,0,e,e),i(o,a,e,uh(t)));const l=new Cu(r);l.colorSpace=Bn;const c=new Cu(s);for(const u of[l,c])u.wrapS=Co,u.wrapT=Co,u.anisotropy=8;return{map:l,bump:c}}function p3(n){return hh(n,n.quality==="low"?1024:2048,11,(e,t,i,r)=>{const s=i/(Ze*2),o=i/9;for(let u=0;u<9;u+=1){const h=48+r()*9;e.fillStyle=`hsl(${(26+r()*5).toFixed(1)}, 52%, ${h.toFixed(1)}%)`,e.fillRect(0,u*o,i,o+1);for(let f=0;f<46;f+=1){const d=u*o+r()*o,g=(r()-.5)*o*.24,x=r();e.strokeStyle=`rgba(${x>.4?"108, 58, 22":"255, 220, 165"}, ${(.05+r()*.13).toFixed(3)})`,e.lineWidth=1+r()*i*.0016,e.beginPath(),e.moveTo(0,d),e.bezierCurveTo(i*.3,d+g,i*.65,d-g,i,d+g*.4),e.stroke(),t.strokeStyle=`rgba(40, 40, 40, ${(.08+r()*.14).toFixed(3)})`,t.lineWidth=e.lineWidth,t.beginPath(),t.moveTo(0,d),t.bezierCurveTo(i*.3,d+g,i*.65,d-g,i,d+g*.4),t.stroke()}for(let f=0;f<2;f+=1){const d=r()*i,g=(u+.25+r()*.5)*o;for(let x=5;x>0;x-=1)e.strokeStyle=`rgba(92, 46, 16, ${(.1+.05*(5-x)).toFixed(2)})`,e.lineWidth=i*.0014,e.beginPath(),e.ellipse(d,g,x*i*.0042,x*i*.0021,0,0,Math.PI*2),e.stroke()}e.fillStyle="rgba(70, 34, 10, 0.55)",e.fillRect(0,u*o-1.5,i,3),t.fillStyle="#101010",t.fillRect(0,u*o-2,i,4)}const a=i/2,l=[[1.5,"rgba(255, 244, 222, 0.5)"],[1.32,"rgba(178, 58, 40, 0.72)"],[.78,"rgba(255, 244, 222, 0.78)"],[.3,"rgba(178, 58, 40, 0.9)"]];for(const[u,h]of l)e.fillStyle=h,e.beginPath(),e.arc(a,a,u*s,0,Math.PI*2),e.fill();e.fillStyle="rgba(255, 244, 222, 0.75)";for(const u of[-2.75,2.55])e.fillRect(a+u*s,a-.9*s,.2*s,1.8*s);e.strokeStyle="rgba(178, 58, 40, 0.55)",e.lineWidth=.12*s,e.setLineDash([.42*s,.3*s]),e.beginPath(),e.arc(a,a,(Ze-1.25)*s,0,Math.PI*2),e.stroke(),e.setLineDash([]);const c=e.createRadialGradient(a,a,i*.3,a,a,i*.5);c.addColorStop(0,"rgba(60, 26, 6, 0)"),c.addColorStop(1,"rgba(60, 26, 6, 0.28)"),e.fillStyle=c,e.fillRect(0,0,i,i)})}function m3(n){return hh(n,512,23,(e,t,i,r)=>{const s=i/2;for(let o=0;o<4;o+=1){const a=o%2*s,l=Math.floor(o/2)*s,c=o%2===Math.floor(o/2);e.fillStyle=c?"#a3957c":"#41595a",e.fillRect(a,l,s,s);for(let u=0;u<420;u+=1){e.fillStyle=r()>.5?"rgba(255, 255, 255, 0.06)":"rgba(20, 20, 20, 0.07)";const h=1+r()*5;e.fillRect(a+r()*s,l+r()*s,h,h)}t.fillStyle="#9a9a9a",t.fillRect(a+5,l+5,s-10,s-10)}e.fillStyle="#4b4236",t.fillStyle="#1c1c1c";for(const o of[0,s])for(const a of[e,t])a.fillRect(o-4,0,8,i),a.fillRect(0,o-4,i,8);for(const o of[e,t])o.fillRect(i-4,0,4,i),o.fillRect(0,i-4,i,4)})}function xr(n){return hh(n,256,37,(e,t,i,r)=>{e.fillStyle="#f4f4f4",e.fillRect(0,0,i,i);for(let s=0;s<2600;s+=1){const o=r()*i,a=r()*i,l=Math.floor(r()*255);e.fillStyle=`rgba(${l}, ${l}, ${l}, 0.09)`,e.fillRect(o,a,2,2),t.fillStyle=`rgba(${l}, ${l}, ${l}, 0.3)`,t.fillRect(o,a,2,2)}})}function CM(n){return hh(n,256,41,(e,t,i,r)=>{const o=i/32;for(let a=0;a<32;a+=1)for(let l=0;l<32;l+=1){const c=(l+a)%2===0,u=(c?244:206)-r()*22;e.fillStyle=`rgb(${u.toFixed(0)}, ${u.toFixed(0)}, ${u.toFixed(0)})`,e.fillRect(l*o,a*o,o,o),t.fillStyle=c?"#d8d8d8":"#4a4a4a",t.fillRect(l*o+1,a*o+1,o-2,o-2)}})}function g3(n){const e=n.canvas2d(128,128),t=e.getContext("2d");t&&(t.clearRect(0,0,128,128),t.fillStyle="rgba(255, 255, 255, 0.28)",t.fillRect(0,0,128,128),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(20,0),t.lineTo(64,0),t.lineTo(108,64),t.lineTo(64,128),t.lineTo(20,128),t.lineTo(64,64),t.closePath(),t.fill());const i=new Cu(e);return i.wrapS=Co,i}function PM(n){const e=n.canvas2d(64,64),t=e.getContext("2d");if(t){const r=t.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.35,"rgba(255, 255, 255, 0.55)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=r,t.fillRect(0,0,64,64)}const i=new Cu(e);return i.colorSpace=Bn,i}const v3=new D,_3=new Ni,yf=new ii,x3=new D,y3=new xt,M3={name:"LevelLight",uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    float level(float v) { return v >= 0.0 && v < 1000.0 ? min(v, 6.0) : 0.4; }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      gl_FragColor = vec4(level(c.r), level(c.g), level(c.b), 1.0);
    }`},ha=16,Ov=.26;class zv{constructor(e,t,i){this.kit=e,this.spots=[],this.points=new dn(new Float32Array(ha*6),3),this.tints=new dn(new Float32Array(ha*8),4),this.tint=new Le(i);const r=new It;r.setAttribute("position",this.points),r.setAttribute("color",this.tints);const s=[];for(let o=0;o+1<ha;o+=1)s.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);r.setIndex(s),this.mesh=new it(r,new gi({vertexColors:!0,transparent:!0,depthWrite:!1,side:jt})),this.mesh.position.y=.075,this.mesh.renderOrder=2,this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}clear(){this.spots.length=0,this.mesh.visible=!1}update(e,t){for(const s of this.spots)s.age+=e;for(;this.spots.length>0&&this.spots[0].age>Ov;)this.spots.shift();(t.dash>0||t.lunge>.2)&&!t.off&&(this.spots.push({x:t.x,z:t.z,age:0}),this.spots.length>ha&&this.spots.shift());const i=this.spots.length;if(this.mesh.visible=i>1,i<2)return;const r=this.kit.reducedMotion?.35:.75;for(let s=0;s<ha;s+=1){const o=this.spots[Math.min(s,i-1)],a=this.spots[Math.max(0,Math.min(s,i-1)-1)],l=this.spots[Math.min(i-1,s+1)],c=Math.hypot(l.x-a.x,l.z-a.z)||1,u=-(l.z-a.z)/c,h=(l.x-a.x)/c,f=1-o.age/Ov,d=.18+.68*f,g=Math.hypot(o.x,o.z)<Ze-.5?1:0;for(const[x,_]of[[0,1],[1,-1]])this.points.setXYZ(s*2+x,o.x+u*d*_,0,o.z+h*d*_),this.tints.setXYZW(s*2+x,this.tint.r,this.tint.g,this.tint.b,f*f*r*g)}this.points.needsUpdate=!0,this.tints.needsUpdate=!0}}function kv(n,e){const t=[0,0,0],i=[],r=n*2;for(let o=0;o<r;o+=1){const a=o/r*Math.PI*2,l=o%2===0?.72+.28*Math.sin(o*2.7+1):e;t.push(Math.cos(a)*l,0,Math.sin(a)*l),i.push(0,(o+1)%r+1,o+1)}const s=new It;return s.setAttribute("position",new dn(new Float32Array(t),3)),s.setIndex(i),s}class S3{constructor(e,t){this.kit=e,this.stars=[],this.next=0;const i=kv(11,.42),r=kv(11,.3).scale(.62,1,.62);for(let s=0;s<3;s+=1){const o=new gi({color:16777215,transparent:!0,depthWrite:!1,depthTest:!1,side:jt}),a=new gi({color:16774880,transparent:!0,depthWrite:!1,depthTest:!1,side:jt}),l=new bt,c=new it(i,o),u=new it(r,a);c.renderOrder=5,u.renderOrder=6,l.add(c,u),l.visible=!1,t.add(l),this.stars.push({group:l,rim:o,heart:a,age:1,reach:1})}}burst(e,t,i,r){if(this.kit.reducedMotion)return;const s=this.stars[this.next];this.next=(this.next+1)%this.stars.length,s.age=0,s.reach=.9+i*1.5,s.rim.color.set(r),s.group.position.set(e,.9,t),s.group.rotation.y=Math.random()*6,s.group.visible=!0}update(e){for(const t of this.stars){if(t.age>=1)continue;t.age=Math.min(1,t.age+e*4.6);const i=1-Math.pow(1-t.age,3);t.group.scale.setScalar(t.reach*(.35+.65*i)),t.rim.opacity=(1-t.age)*.95,t.heart.opacity=Math.max(0,1-t.age*1.5)*.85,t.age>=1&&(t.group.visible=!1)}}}class w3{constructor(e,t){this.scraps=[],this.next=0,this.busy=!1;const i=xr(e),r=e.quality==="low"?50:130;this.mesh=new Vo(new ns(.24,.15).rotateX(-Math.PI/2),new Dt({color:16777215,roughness:.8,side:jt,map:i.map,bumpMap:i.bump}),r),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.visible=!1;const s=new Le(16777215);for(let o=0;o<r;o+=1)this.scraps.push({x:0,y:0,z:0,drift:0,fall:1,spin:0,age:1,life:1}),this.mesh.setColorAt(o,s);t.add(this.mesh)}clear(){for(const e of this.scraps)e.age=e.life}drop(e,t){const i=Math.round(this.scraps.length*e);for(let r=0;r<i;r+=1){const s=this.next;this.next=(this.next+1)%this.scraps.length;const o=this.scraps[s],a=Math.random()*Math.PI*2,l=Math.sqrt(Math.random())*(Ze-.8);o.x=Math.cos(a)*l,o.z=Math.sin(a)*l,o.y=6+Math.random()*7,o.drift=Math.random()*6,o.fall=3+Math.random()*2.2,o.spin=2+Math.random()*5,o.age=0,o.life=6+Math.random()*2,this.mesh.setColorAt(s,t[r%t.length])}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.busy=!0}update(e){if(this.mesh.visible=this.busy,!!this.busy){this.busy=!1;for(let t=0;t<this.scraps.length;t+=1){const i=this.scraps[t];i.age=Math.min(i.life,i.age+e);const r=i.life-i.age;r>0&&(this.busy=!0),i.y>.03+t%5*.004?(i.y-=i.fall*e,i.x+=Math.sin(i.age*2.6+i.drift)*e*.9,i.z+=Math.cos(i.age*2.1+i.drift)*e*.7,yf.set(Math.sin(i.age*i.spin)*.9,i.drift+i.age,Math.cos(i.age*i.spin)*.7)):yf.set(0,i.drift,0);const o=r>0?Math.min(1,r*2):0;this.mesh.setMatrixAt(t,y3.compose(v3.set(i.x,i.y,i.z),_3.setFromEuler(yf),x3.set(o,o,o)))}this.mesh.instanceMatrix.needsUpdate=!0}}}class E3{constructor(e,t){if(this.kit=e,this.points=null,e.quality==="low")return;const i=90,r=new Float32Array(i*3);for(let o=0;o<i;o+=1)r[o*3]=(Math.random()-.5)*24,r[o*3+1]=.6+Math.random()*9,r[o*3+2]=(Math.random()-.5)*20;const s=new It;s.setAttribute("position",new dn(r,3)),this.points=new NE(s,new Vy({color:16768164,size:.13,map:PM(e),transparent:!0,opacity:.55,depthWrite:!1,blending:Mu})),this.points.renderOrder=4,t.add(this.points)}update(e){!this.points||this.kit.reducedMotion||(this.points.position.set(Math.sin(e*.09)*1.6,Math.sin(e*.13)*.5,Math.cos(e*.07)*1.4),this.points.rotation.y=e*.012)}}const Ks=.42,fa=1.15;function T3(n,e){const t=xr(n),i=new bt,r=new bt;i.add(r);const s=[new Z(.001,0),new Z(.3,0),new Z(.33,.05),new Z(Ks,fa),new Z(Ks-.045,fa),new Z(.28,.12),new Z(.001,.12)],o=new fr({color:11128786,roughness:.04,clearcoat:1,transparent:!0,opacity:.2,side:jt,envMapIntensity:1.1,bumpMap:t.bump,bumpScale:.15,depthWrite:!1}),a=new it(new Yi(s,40),o);a.position.y=-fa/2,a.castShadow=!0;const l=new it(new Et(.315,.285,.16,28),new fr({color:7149136,roughness:.12,clearcoat:1,bumpMap:t.bump,bumpScale:.2}));l.position.y=-fa/2+.2;const c=new it(new Ci(Ks-.02,.022,8,40).rotateX(Math.PI/2),new fr({color:15924218,roughness:.08,clearcoat:1,transparent:!0,opacity:.85,bumpMap:t.bump,bumpScale:.1}));c.position.y=fa/2;const u=new it(new Et(.05,.05,1.7,10),new Dt({color:15249980,roughness:.6,map:t.map,bumpMap:t.bump}));u.position.set(.12,.36,0),u.rotation.z=-.24,u.castShadow=!0,r.add(a,l,c,u),r.rotation.z=Math.PI/2,e.add(i);const h={x:0,y:0,z:0,vx:0,vy:0,vz:0,turn:0,spin:0,over:!1,still:!0},f=()=>{i.position.set(h.x,h.y+Ks,h.z),i.rotation.y=h.turn,r.rotation.x=h.spin};return{get x(){return h.x},get z(){return h.z},lay(d){const g=Math.hypot(d.x,d.z)||1,x=d.x/g,_=d.z/g,p=Math.min(Ze-1.05,g+1.75);h.x=x*p,h.z=_*p,h.y=0,h.vx=0,h.vy=0,h.vz=0,h.turn=Math.atan2(-_,x)+.35,h.spin=.4,h.over=!1,h.still=!0,f()},update(d,g){let x=null;if(h.over)h.y>Ot+.25?(h.vy-=20*d,h.y+=h.vy*d,h.y<=Ot+.25&&(h.y=Ot+.25,h.vx*=.3,h.vz*=.3,x="fell")):(h.vx*=Math.exp(-3*d),h.vz*=Math.exp(-3*d));else{for(const m of g){if(m.off)continue;const M=h.x-m.x,y=h.z-m.z,E=Math.hypot(M,y)||1,S=Ta+Ks+.08;if(E>=S)continue;h.x=m.x+M/E*S,h.z=m.z+y/E*S;const v=Math.max(.8,(m.vx*M+m.vz*y)/E),w=(h.vx*M+h.vz*y)/E;v>w&&(h.vx+=M/E*(v*1.25-w),h.vz+=y/E*(v*1.25-w),v-w>1.5&&(x="knocked")),h.still=!1}const p=Math.exp(-1.5*d);h.vx*=p,h.vz*=p,Math.hypot(h.x,h.z)>Ze+.05&&(h.over=!0)}if(h.still)return null;h.x+=h.vx*d,h.z+=h.vz*d;const _=Math.hypot(h.vx,h.vz);if(_>.3){let m=(Math.atan2(h.vx,h.vz)-h.turn)%Math.PI;m>Math.PI/2&&(m-=Math.PI),m<-Math.PI/2&&(m+=Math.PI),h.turn+=m*Math.min(1,d*6)}return h.spin+=_/Ks*d,f(),x}}}class A3 extends Im{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Cs;e.deleteAttribute("uv");const t=new Dt({side:Un}),i=new Dt,r=new aM(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new it(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Vo(e,i,6),a=new Xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new it(e,Zs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new it(e,Zs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new it(e,Zs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new it(e,Zs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new it(e,Zs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new it(e,Zs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Zs(n){return new rM({color:0,emissive:16777215,emissiveIntensity:n})}const da=new D;function li(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;da.copy(e),da[i]=0,da.normalize();const c=.5*o/(o+a),u=1-da.angleTo(n)/l;return Math.sign(da[t])===1?u*c:a/(o+a)+c+c*(1-u)}class Pt extends Cs{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,u=new D(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new D,_=.5/o;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[m+0]=li(x,c,"z","y",s,i),d[m+1]=1-li(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[m+0]=1-li(x,c,"z","y",s,i),d[m+1]=1-li(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[m+0]=1-li(x,c,"x","z",s,e),d[m+1]=li(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),d[m+0]=1-li(x,c,"x","z",s,e),d[m+1]=1-li(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),d[m+0]=1-li(x,c,"x","y",s,e),d[m+1]=1-li(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[m+0]=li(x,c,"x","y",s,e),d[m+1]=1-li(x,c,"y","x",s,t);break}}static fromJSON(e){return new Pt(e.width,e.height,e.depth,e.segments,e.radius)}}function b3(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Bv(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);const g=Bv(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Bv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new dn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){const x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Fu(n,e){n.updateMatrixWorld(!0);const t=n.matrixWorld.clone().invert(),i=new Map;for(const r of e){const s=i.get(r.material);s?s.push(r):i.set(r.material,[r])}i.forEach((r,s)=>{if(r.length<2)return;const o=r.map(c=>(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(t.clone().multiply(c.mesh.matrixWorld))),a=b3(o);if(!a)return;const l=new it(a,s);l.castShadow=!0,l.receiveShadow=!0,n.add(l);for(const c of r)c.mesh.removeFromParent()})}const LM=-2.47,Hv=7;function R3(n,e,t){const i=xr(n),r=(R,T=.3,C=0)=>new fr({color:R,roughness:T,metalness:C,clearcoat:.6,clearcoatRoughness:.25,map:i.map,bumpMap:i.bump,bumpScale:.3}),s=r(14014680,.22,.85),o=r(2367261,.55),a=new Dt({color:16777215,emissive:16773848,emissiveIntensity:.35,roughness:.25}),l=new wn(.3,20,14),c=new wn(.155,14,10),u=[],h=(R,T,C)=>{const I=t[R],F=new bt;F.position.set(I.x,LM,I.z),F.rotation.y=Math.PI-I.angle;const L=new bt;F.add(L),e.add(F);const k=[];C((H,G,B,W,J,ce=L)=>{const re=new it(H,G);return re.position.set(B,W,J),re.castShadow=!0,re.receiveShadow=!0,ce.add(re),ce===L&&k.push({mesh:re,geometry:H,material:G}),re},L);const Q=[];for(const H of[-1,1]){const G=new bt;G.position.set(T.x,T.y,T.gap*H);const B=new it(l,a);B.castShadow=!0;const W=new bt,J=new it(c,o);J.position.set(.17,.17,0),W.add(J),G.add(B,W),L.add(G),Q.push(W)}F.updateMatrixWorld(!0),Fu(L,k),u.push({group:F,body:L,pupils:Q,hop:0,speed:0,keen:.75+R*.13,blink:R*1.7})},f=new bt;let d=0,g=0;h(2,{x:.72,y:1.75,gap:.42},(R,T)=>{const C=r(15196364,.28);R(new Pt(1.5,1.6,2.4,4,.34),C,0,.85,0),R(new Pt(1.56,.26,2.46,2,.1),s,0,.16,0),R(new Pt(.26,.06,1.7,1,.02),o,-.36,1.65,0),R(new Pt(.26,.06,1.7,1,.02),o,.16,1.65,0),R(new Pt(.3,.14,.36,2,.05),s,.1,1.1,1.3);const I=r(13208133,.9),F=r(9064994,.9);for(const L of[-.36,.16])R(new Pt(.16,1,1.4,3,.07),F,L,1.2,0,f),R(new Pt(.18,.84,1.22,3,.07),I,L,1.2,0,f);T.add(f)});const x=new bt;let _=0,p=0,m=new D;h(3,{x:.82,y:1.5,gap:.4},(R,T)=>{const C=r(3116934,.2),I=r(15853260,.3),F=[new Z(.001,0),new Z(.75,0),new Z(1.12,.42),new Z(1.2,.86),new Z(1,1.34),new Z(.62,1.6),new Z(.6,1.66)];R(new Yi(F,40),C,0,0,0),R(new Ci(1.17,.05,8,44).rotateX(Math.PI/2),I,0,.7,0);const L=R(new Et(.15,.3,1.25,16),C,.1,1.05,-1.45);L.rotation.x=-.75;const k=R(new Ci(.52,.12,10,24,Math.PI*1.25),I,0,.9,1.2);k.rotation.set(0,Math.PI/2,0),k.rotation.z=Math.PI*1.35,R(new wn(.62,28,10,0,Math.PI*2,0,Math.PI/2).scale(1,.42,1),C,0,1.64,0,x),R(new wn(.17,16,12),I,0,1.98,0,x),T.add(x),m=new D(.1,1.55,-1.9)}),h(0,{x:.7,y:1.62,gap:.38},R=>{const T=r(14247231,.28),C=r(16050123,.32),I=[new Z(.001,0),new Z(.86,0),new Z(.95,.1),new Z(.95,1.62),new Z(.9,1.68),new Z(.82,1.62),new Z(.82,1.3),new Z(.001,1.3)];R(new Yi(I,40),T,0,0,0),R(new Et(.965,.965,.34,40,1,!0),C,0,.62,0),R(new Et(.82,.82,.04,32),r(4859411,.12),0,1.4,0),R(new Ci(.44,.13,10,24,Math.PI),T,0,.85,.95).rotation.set(0,-Math.PI/2,-Math.PI/2)}),h(1,{x:.36,y:1.62,gap:.3},R=>{const T=r(8078374,.4),C=[new Z(.001,0),new Z(.62,0),new Z(.6,.24),new Z(.36,.7),new Z(.5,1.2),new Z(.52,1.6),new Z(.34,1.86),new Z(.001,1.95)];R(new Yi(C,32),T,0,0,0),R(new wn(.15,14,10),s,0,2.02,0);const I=r(15986400,.3);R(new Et(.36,.5,.95,28),I,-.1,.5,1.15),R(new wn(.36,24,10,0,Math.PI*2,0,Math.PI/2),s,-.1,.97,1.15)});const M=PM(n),y=[];for(let R=0;R<Hv;R+=1){const T=new ky({map:M,color:16774370,transparent:!0,opacity:0,depthWrite:!1}),C=new CE(T);C.visible=!1,e.add(C),y.push({sprite:C,material:T,age:1})}let E=0,S=1,v=0;const w=new D;return{cheer(R){for(const T of u)T.hop<=.02&&(T.speed=Math.max(T.speed,(1.4+R*3.6)*T.keen*(.8+Math.random()*.4)));v=Math.max(v,R*.7),R>.6&&(p=Math.max(p,3*R))},salute(){for(const R of u)R.speed=Math.max(R.speed,4.4+Math.random()*1.6);g=7.5,p=5,v=1.4},update(R,T,C,I){const F=n.reducedMotion;for(let L=0;L<u.length;L+=1){const k=u[L];k.speed-=17*R,k.hop=Math.max(0,k.hop+k.speed*R),k.hop<=0&&k.speed<0&&(k.speed=0);const Q=F?0:k.hop,H=F?0:Math.max(-.12,Math.min(.14,k.speed*.022));k.body.position.y=Q,k.body.scale.set(1-H*.5,1+H,1-H*.5),k.body.rotation.x=F?0:Math.sin(T*1.5+L*1.9)*.035;const G=Math.atan2(I-k.group.position.z,C-k.group.position.x)+k.group.rotation.y,B=Math.sin(T*.8+k.blink)>.993;for(const W of k.pupils)W.rotation.y=-Math.max(-.9,Math.min(.9,Math.atan2(Math.sin(G),Math.cos(G))))*1.3,W.scale.y=B?.2:1}if(g-=15*R,d=Math.max(0,d+g*R),d<=0&&(g=Math.max(0,g)),f.position.y=F?0:d,p-=20*R,_=Math.max(0,_+p*R),_<=0&&(p=Math.max(0,p)),x.position.y=F?0:_,v=Math.max(0,v-R),S-=R*(v>0?6:1),S<=0&&n.quality!=="low"){S=1.1;const L=y[E];E=(E+1)%Hv;const k=u[1].body;k.updateWorldMatrix(!0,!1),L.sprite.position.copy(k.localToWorld(w.copy(m))),L.sprite.visible=!0,L.age=0}for(const L of y)L.sprite.visible&&(L.age+=R/1.8,L.sprite.position.y+=R*1.5,L.sprite.position.x+=R*.25,L.sprite.scale.setScalar(.5+L.age*1.9),L.material.opacity=Math.min(1,L.age*6)*Math.max(0,1-L.age)*.38,L.age>=1&&(L.sprite.visible=!1))}}}const Gv=12.6;function C3(n){const e=new gl(n.renderer),t=e.fromScene(new A3,.04).texture;return e.dispose(),t}function pa(n,e,t){const i=n.map.clone(),r=n.bump.clone();return i.repeat.set(e,t),r.repeat.set(e,t),{map:i,bump:r}}function P3(n,e){const t=xr(n),i=CM(n),r=(Ve,Ee,He=0)=>new Dt({color:Ve,roughness:Ee,metalness:He,map:t.map,bumpMap:t.bump,bumpScale:.6}),s=new bt;e.add(s);const o=[],a=(Ve,Ee,He,Pe,Xe,Ke=s,at=!0)=>{const qe=new it(Ve,Ee);return qe.position.set(He,Pe,Xe),qe.castShadow=!0,qe.receiveShadow=!0,Ke.add(qe),at&&o.push({mesh:qe,geometry:Ve,material:Ee}),qe},l=pa(m3(n),40,40),c=new it(new ns(320,320).rotateX(-Math.PI/2),new Dt({color:11840162,map:l.map,bumpMap:l.bump,bumpScale:3,roughness:.55}));c.position.y=Ot,c.receiveShadow=!0,e.add(c);const u=pa(i,16,16),h=[[12.4,9190190,.1],[11.5,14730129,.13],[11,4154472,.16],[8.6,14730129,.19],[8.2,9190190,.22]];for(const[Ve,Ee,He]of h){const Pe=new it(new Et(Ve,Ve+.05,.12,72),new Dt({color:Ee,roughness:.96,map:u.map,bumpMap:u.bump,bumpScale:4}));Pe.position.y=Ot+He-.05,Pe.receiveShadow=!0,e.add(Pe)}const f=p3(n),d=new it(new rh(Ze-.16,128).rotateX(-Math.PI/2),new fr({map:f.map,bumpMap:f.bump,bumpScale:1.4,roughness:.44,clearcoat:.35,clearcoatRoughness:.3}));d.receiveShadow=!0,e.add(d);const g=pa(f,6,.06),x=[new Z(Ze-.18,-.001),new Z(Ze-.06,-.03),new Z(Ze,-.13),new Z(Ze,-.42),new Z(Ze-.12,-.56),new Z(Ze-.9,-.62),new Z(.5,-.62)],_=a(new Yi(x,128),new Dt({color:12089928,map:g.map,bumpMap:g.bump,roughness:.5,side:jt}),0,0,0);_.receiveShadow=!0;const p=pa(i,90,1),m=new it(new Ci(Ze-.42,.085,10,160).rotateX(Math.PI/2),new Dt({color:15255939,roughness:.92,map:p.map,bumpMap:p.bump,bumpScale:5}));m.scale.y=.55,m.receiveShadow=!0,e.add(m);const M=r(8013092,.6);a(new Et(.8,1.2,5.4,24),M,0,Ot+3.2,0),a(new Et(3,3.4,.5,40),M,0,Ot+.5,0);const y=r(10116916,.55),E=[14263361,5212806,12999493,15128501],S=pa(i,3,3),v=[];E.forEach((Ve,Ee)=>{const He=Math.PI/4+Ee*Math.PI/2+(Ee%2===0?.13:-.1),Pe=new bt;Pe.position.set(Math.cos(He)*Gv,0,Math.sin(He)*Gv),v.push({x:Pe.position.x,z:Pe.position.z,angle:He}),Pe.rotation.y=-He+(Ee%2===0?.18:-.22),a(new Et(2.1,1.95,.35,36),y,0,-3,0,Pe);const Xe=a(new wn(1.85,32,16),new Dt({color:Ve,roughness:.94,map:S.map,bumpMap:S.bump,bumpScale:3}),0,LM-.28,0,Pe);Xe.scale.y=.17;for(let at=0;at<4;at+=1){const qe=at/4*Math.PI*2+Math.PI/4;a(new Et(.16,.12,3.4,10),y,Math.cos(qe)*1.5,Ot+1.7,Math.sin(qe)*1.5,Pe)}for(let at=-2;at<=2;at+=1)a(new Et(.09,.09,2.8,8),y,1.85-Math.abs(at)*.09,-1.6,at*.6,Pe);const Ke=a(new Ci(2,.17,10,28,1.7),y,-.1,-.2,0,Pe);Ke.rotation.x=Math.PI/2,Ke.rotation.z=-.85,s.add(Pe)});const w=r(15326400,.6),R=new fr({color:5003092,roughness:.5,clearcoat:.2,map:t.map,bumpMap:t.bump,bumpScale:.3}),T=r(13094096,.28,.9),C=r(2369322,.5,.4),I=r(12999493,.25);a(new Pt(60,4.6,5,3,.15),w,0,Ot+2.3,-21.5),a(new Pt(60.4,.35,5.5,3,.12),R,0,Ot+4.75,-21.4),a(new Pt(5,4.6,40,3,.15),w,-24,Ot+2.3,2),a(new Pt(5.5,.35,40.4,3,.12),R,-23.9,Ot+4.75,2);const F=Ot+4.93;a(new Pt(6,.12,4.2,2,.05),C,7,F+.05,-21.3);for(let Ve=0;Ve<4;Ve+=1){const Ee=a(new Ci(.72,.09,8,28),C,5.5+Ve%2*3,F+.2,-22.3+Math.floor(Ve/2)*2);Ee.rotation.x=Math.PI/2}a(new wn(.95,28,18),I,5.5,F+.95,-20.3),a(new wn(.18,12,8),C,5.5,F+1.95,-20.3);const L=a(new Et(.14,.24,1,12),I,6.35,F+1.2,-19.9);L.rotation.z=-.9;const k=a(new Et(1.05,.9,.34,32),T,8.5,F+.4,-22.3);k.rotation.y=.4,a(new Pt(.3,.14,2,2,.05),C,8.9,F+.5,-20.6),a(new Pt(4.6,.24,2.9,3,.1),r(11958853,.7),-3,F+.12,-21.2);const Q=r(11890735,.85),H=a(new Dm(.72,1.6,8,20),Q,-3.5,F+.8,-21.3);H.rotation.z=Math.PI/2,a(new Et(.66,.66,.22,24),Q,-1.7,F+.34,-20.8),a(new Pt(5,.2,3.6,3,.1),T,-12,F+.02,-21.4),a(new Pt(4.4,.24,3,3,.1),C,-12,F+.04,-21.4);const G=a(new Ci(.75,.11,10,20,Math.PI),T,-12,F+.8,-22.6);G.rotation.y=Math.PI/2;const B=(Ve,Ee,He,Pe)=>{const Xe=new bt;Xe.position.set(Ve,Ot,Ee),Xe.rotation.y=He,a(new Pt(2.2,.16,2,2,.06),C,0,.1,0,Xe),a(new Pt(2.2,1.6,.6,3,.18),r(Pe,.35),0,.85,-.9,Xe),s.add(Xe)};B(-19.6,-4,Math.PI/2,3520678),B(-19.6,1,Math.PI/2,14239791),a(new Et(1.1,1.35,.55,32),I,17.4,Ot+.3,-4.4),a(new Et(.88,.88,.1,28),r(8081972,.95),17.4,Ot+.56,-4.4);const W=uh(5),J=new bt;J.position.set(18.6,Ot,5.5),a(new Et(1.7,1.25,2.4,28),r(13202511,.85),0,1.2,0,J),a(new Et(1.5,1.5,.1,24),r(3811869,1),0,2.36,0,J);const ce=new Dt({color:5016138,roughness:.6,map:t.map,bumpMap:t.bump,side:jt}),re=new wn(1,14,8),j=[];for(let Ve=0;Ve<15;Ve+=1){const Ee=new bt;Ee.position.y=2.5+W()*.6,Ee.rotation.y=Ve*2.4;const He=a(re,ce,1.5,.9+W()*1.3,0,Ee,!1);He.scale.set(1.25+W()*.5,.08,.5),He.rotation.z=.25-W()*.6,J.add(Ee),j.push(Ee)}s.add(J),Fu(s,o),e.add(new sM(16772822,4207916,.5));const oe=new cp(16765600,1.75);oe.position.set(-17,21,-13),oe.castShadow=n.quality!=="low";const me=n.quality==="high"?2048:1024;oe.shadow.mapSize.set(me,me),oe.shadow.camera.left=-27,oe.shadow.camera.right=27,oe.shadow.camera.top=27,oe.shadow.camera.bottom=-27,oe.shadow.camera.near=4,oe.shadow.camera.far=60,oe.shadow.bias=-6e-4,oe.shadow.normalBias=.03,oe.shadow.radius=4,e.add(oe,oe.target);const fe=new xT(16769202,330,50,.44,.8,1.75);fe.position.set(3,19,12),e.add(fe,fe.target);const _e=new Jy([new Z(-60,-60),new Z(60,-60),new Z(60,60),new Z(-60,60)]);for(const[Ve,Ee]of[[-20,-11.2],[-10.4,10.4],[11.2,20]])for(const[He,Pe]of[[-14,9.6],[10.4,17]])_e.holes.push(new op([new Z(Ve,He),new Z(Ve,Pe),new Z(Ee,Pe),new Z(Ee,He)]));const Ie=new it(new zm(_e),new gi({colorWrite:!1,depthWrite:!1,side:jt}));return Ie.castShadow=!0,Ie.position.copy(oe.position).multiplyScalar(.74),Ie.lookAt(oe.position),e.add(Ie),{crowd:R3(n,e,v),update(Ve){j.forEach((Ee,He)=>{Ee.rotation.z=Math.sin(Ve*.7+He)*.03})}}}const Vv=new ii,L3=new D,I3=new Ni,N3=new D,D3=new xt,IM=.36,Wv=.5,U3=1.1;class Xv{constructor(e,t,i,r){this.height=r,this.marks=[],this.next=0,this.mesh=new Vo(new ns(1,1).rotateX(-Math.PI/2),t,i),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0;for(let s=0;s<i;s+=1)this.marks.push({x:0,z:0,heading:0,age:1,life:1,wide:0});e.add(this.mesh)}add(e,t,i,r,s){if(Math.hypot(e,t)>Ze-.62)return;const o=this.marks[this.next];this.next=(this.next+1)%this.marks.length,o.x=e,o.z=t,o.heading=i,o.wide=r,o.age=0,o.life=s}clear(){for(const e of this.marks)e.age=e.life}update(e){for(let t=0;t<this.marks.length;t+=1){const i=this.marks[t];i.age=Math.min(i.life,i.age+e);const r=1-i.age/i.life,s=i.wide*Math.min(1,r*1.7);Vv.set(0,-i.heading,0),this.mesh.setMatrixAt(t,D3.compose(L3.set(i.x,this.height,i.z),I3.setFromEuler(Vv),N3.set(r>0?IM*1.25:0,1,s)))}this.mesh.instanceMatrix.needsUpdate=!0}}class F3{constructor(e,t){this.wheels=[{soak:0,x:0,z:0},{soak:0,x:0,z:0}];const i=xr(e),r=e.quality==="low"?60:150;this.wet=new Xv(t,new fr({color:8002648,roughness:.1,clearcoat:1,transparent:!0,opacity:.62,depthWrite:!1,bumpMap:i.bump,bumpScale:.3}),r,.012),this.scuff=new Xv(t,new Dt({color:3809555,roughness:.95,transparent:!0,opacity:.34,depthWrite:!1,map:i.map,bumpMap:i.bump}),r,.009)}clear(){this.wet.clear(),this.scuff.clear();for(const e of this.wheels)e.soak=0}update(e,t){for(let i=0;i<2;i+=1){const r=t[i],s=this.wheels[i];if(s.soak=r.wet?1:Math.max(0,s.soak-e/U3),r.off||Math.hypot(r.x-s.x,r.z-s.z)<IM)continue;const o=Math.atan2(r.z-s.z,r.x-s.x);s.x=r.x,s.z=r.z;const a=!r.wet&&s.soak>0;if(!(!a&&r.dash<=0&&r.stun<=0))for(const l of[-Wv,Wv]){const c=r.x-Math.sin(o)*l,u=r.z+Math.cos(o)*l;a?this.wet.add(c,u,o,.1+s.soak*.16,3.4):this.scuff.add(c,u,o,.17,2.6)}}this.wet.update(e),this.scuff.update(e)}}class Yv{constructor(e,t,i){this.kit=e,this.shown=0,this.material=new gi({color:new Le(i).multiplyScalar(1.5),transparent:!0,opacity:0,depthWrite:!1}),this.mesh=new it(new Sl(Ze-.33,Ze-.14,48,1,-.42,.84).rotateX(-Math.PI/2),this.material),this.mesh.position.y=.02,this.mesh.renderOrder=2,this.mesh.visible=!1,t.add(this.mesh)}update(e,t,i,r){const s=zt(t),o=i&&!t.off?Math.max(0,Math.min(1,(s-(Ze-2.5))/1.8)):0;if(this.shown+=(o-this.shown)*Math.min(1,e*14),this.mesh.visible=this.shown>.02,!this.mesh.visible)return;s>.5&&(this.mesh.rotation.y=-Math.atan2(t.z,t.x));const a=this.shown>.65&&!this.kit.reducedMotion?.75+.25*Math.sin(r*16):1;this.material.opacity=this.shown*.95*a}}const Sc=96;class qv{constructor(e,t){this.shown=0;const i=new It;this.points=new dn(new Float32Array((Sc+1)*6),3),i.setAttribute("position",this.points);const r=[];for(let s=0;s<Sc;s+=1)r.push(s*2,s*2+1,s*2+2,s*2+1,s*2+3,s*2+2);i.setIndex(r),this.material=new gi({color:t,transparent:!0,opacity:0,depthWrite:!1,side:jt}),this.mesh=new it(i,this.material),this.mesh.position.y=.062,this.mesh.renderOrder=2,this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}update(e,t,i,r){if(this.shown+=((i&&!t.off?1:0)-this.shown)*Math.min(1,e*8),this.mesh.visible=this.shown>.02,!this.mesh.visible)return;const s=Math.min(Ze-.55,zt(t)),o=r?.075:.045;for(let a=0;a<=Sc;a+=1){const l=a/Sc*Math.PI*2;this.points.setXYZ(a*2,Math.cos(l)*Math.max(0,s-o),0,Math.sin(l)*Math.max(0,s-o)),this.points.setXYZ(a*2+1,Math.cos(l)*(s+o),0,Math.sin(l)*(s+o))}this.points.needsUpdate=!0,this.material.opacity=this.shown*(r?.95:.75)}}class O3{constructor(e,t){this.kit=e,this.lamp=new aM(16777215,0,11,1.5),this.lamp.position.y=2.2,t.add(this.lamp)}flash(e,t,i,r){this.kit.reducedMotion||(this.lamp.color.set(i),this.lamp.position.x=e,this.lamp.position.z=t,this.lamp.intensity=Math.max(this.lamp.intensity,4+r*16))}update(e){this.lamp.intensity=this.lamp.intensity<.05?0:this.lamp.intensity*Math.exp(-e*8)}}const Js=13,Vm=new xt,zo=new D,Wm=new Ni,Ou=new ii,Xm=new D;function z3(n,e){const t=xr(n),i=new Vo(new sh(1,1),new Dt({color:16777215,roughness:.95,map:t.map,bumpMap:t.bump,bumpScale:6,flatShading:!0}),Aa*Js);i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1;const r=uh(71),s=[],o=new Le;for(let c=0;c<Aa*Js;c+=1){const u=r()*Math.PI*2,h=c%Js===0,f=h?0:.2+Math.sqrt(r())*.55;s.push({x:Math.cos(u)*f,z:Math.sin(u)*f,s:h?.3:.08+r()*.13,r:r()*6}),o.setHSL(.055+r()*.03,.7,.2+r()*.2),i.setColorAt(c,o)}e.add(i);const a=[],l=new gi({color:16773304,transparent:!0,opacity:.75,depthWrite:!1});for(let c=0;c<Aa;c+=1){const u=new it(new Sl(.86,.95,48).rotateX(-Math.PI/2),l);u.position.y=.012,e.add(u),a.push(u)}return{update(c,u){for(let h=0;h<Aa;h+=1){const f=c[h],d=Math.max(0,1-f.age/.35);a[h].visible=f.live&&f.age>.35,a[h].position.set(f.x,.012,f.z),a[h].scale.setScalar(n.reducedMotion?1:1+Math.sin(u*4+h)*.06);for(let g=0;g<Js;g+=1){const x=s[h*Js+g],_=f.live?x.s:0;zo.set(f.x+x.x,x.s*.55+d*d*(3+x.r*.5),f.z+x.z),Ou.set(x.r,x.r*2+d*5,x.r*.7),i.setMatrixAt(h*Js+g,Vm.compose(zo,Wm.setFromEuler(Ou),Xm.set(_,_*.8,_)))}}i.instanceMatrix.needsUpdate=!0}}}const wc=[0,.45,.78,.91,.97,1],k3=[.03,.034,.045,.05,.035,.004];function B3(n,e){const t=xr(n),i=wc.length*on,r=new Float32Array(i*3),s=new Float32Array(i*2),o=[];for(let d=0;d+1<wc.length;d+=1)for(let g=0;g<on;g+=1){const x=(g+1)%on,_=d*on+g,p=d*on+x,m=_+on,M=p+on;o.push(_,p,m,p,M,m)}const a=new It,l=new dn(r,3);a.setAttribute("position",l),a.setAttribute("uv",new dn(s,2)),a.setIndex(o);const c=new fr({color:6165062,roughness:.08,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.93,side:jt,bumpMap:t.bump,bumpScale:.35,envMapIntensity:1.3}),u=new it(a,c);u.receiveShadow=!0,e.add(u);const h=new Vo(new wn(1,16,10),c,9);h.receiveShadow=!0,h.frustumCulled=!1,e.add(h);const f=uh(9);return{lay(d){for(let g=0;g<wc.length;g+=1)for(let x=0;x<on;x+=1){const _=x/on*Math.PI*2,p=d.reach[x]*wc[g],m=g*on+x,M=Math.cos(_)*p,y=Math.sin(_)*p;l.setXYZ(m,M,k3[g],y),s[m*2]=M*.4,s[m*2+1]=y*.4}l.needsUpdate=!0,a.getAttribute("uv").needsUpdate=!0,a.computeVertexNormals(),a.computeBoundingSphere(),u.position.set(d.x,.004,d.z);for(let g=0;g<9;g+=1){const x=Math.floor(f()*on),_=x/on*Math.PI*2,p=d.reach[x]+.12+f()*.35,m=.05+f()*.09;zo.set(d.x+Math.cos(_)*p,.004,d.z+Math.sin(_)*p),h.setMatrixAt(g,Vm.compose(zo,Wm.identity(),Xm.set(m,m*.3,m)))}h.instanceMatrix.needsUpdate=!0},update(d){t.bump.offset.set(Math.sin(d*.2)*.04,d*.006)}}}function $v(n,e,t){const i=g3(n),r=new gi({map:i,color:t,transparent:!0,opacity:0,depthWrite:!1}),s=new it(new ns(1,.8).rotateX(-Math.PI/2).translate(.5,0,0),r);s.position.y=.05,s.renderOrder=2,s.visible=!1,e.add(s);let o=0;return{update(a,l){if(o+=((a.charging&&!a.off?1:0)-o)*Math.min(1,l*18),s.visible=o>.02,!!s.visible){if(a.charging){const c=Math.max(.4,Zc(a.charge,a.boost>0)-.2);s.scale.set(c,1,.75+a.charge*.6),i.repeat.x=c/.8}s.position.x=a.x+Math.cos(a.heading)*1.05,s.position.z=a.z+Math.sin(a.heading)*1.05,s.rotation.y=-a.heading,n.reducedMotion||(i.offset.x-=l*(1.2+a.charge*3)),r.opacity=o*(.5+a.charge*.4)}},hide(){o=0,s.visible=!1}}}class H3{constructor(e,t){this.bits=[],this.next=0,this.rings=[],this.ringNext=0;const i=xr(e),r=e.quality==="low"?90:240;this.mesh=new Vo(new sh(1,0),new Dt({color:16777215,roughness:.6,map:i.map,bumpMap:i.bump}),r),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0;const s=new Le(16777215);for(let o=0;o<r;o+=1)this.bits.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,full:1,s:0,to:null}),this.mesh.setColorAt(o,s);t.add(this.mesh);for(let o=0;o<8;o+=1){const a=new gi({color:16777215,transparent:!0,opacity:0,depthWrite:!1}),l=new it(new Sl(.88,1,64).rotateX(-Math.PI/2),a);l.visible=!1,l.renderOrder=3,t.add(l),this.rings.push({mesh:l,material:a,age:1,reach:1})}}throwFrom(e,t,i,r,s,o,a,l=0,c=0,u=null){for(let h=0;h<r;h+=1){const f=this.next;this.next=(this.next+1)%this.bits.length;const d=this.bits[f],g=Math.random()*Math.PI*2,x=s*(.35+Math.random()*.65);d.x=e+Math.cos(g)*.2,d.y=t,d.z=i+Math.sin(g)*.2,d.vx=Math.cos(g)*x+l,d.vz=Math.sin(g)*x+c,d.vy=s*(.3+Math.random()*.5),d.full=u?.35:.45+Math.random()*.5,d.life=d.full,d.s=o*(.6+Math.random()*.8),d.to=u,this.mesh.setColorAt(f,a)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}ring(e,t,i,r,s){const o=this.rings[this.ringNext];this.ringNext=(this.ringNext+1)%this.rings.length,o.age=0,o.reach=r,o.material.color.set(s),o.mesh.position.set(e,t,i),o.mesh.visible=!0}update(e,t){for(let i=0;i<this.bits.length;i+=1){const r=this.bits[i];if(r.life>0)if(r.life-=e,r.to){const o=Math.min(1,e*14);r.x+=(r.to.x-r.x)*o,r.z+=(r.to.z-r.z)*o,r.y+=(.15-r.y)*o}else{r.vy-=16*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;const o=t(r.x,r.z)+r.s;r.y<o&&r.vy<0&&(r.y=o,r.vy*=-.35,r.vx*=.6,r.vz*=.6)}const s=r.life>0?r.s*Math.min(1,r.life/r.full*1.6):0;zo.set(r.x,r.y,r.z),Ou.set(r.life*9,r.life*7+i,0),this.mesh.setMatrixAt(i,Vm.compose(zo,Wm.setFromEuler(Ou),Xm.set(s,s,s)))}this.mesh.instanceMatrix.needsUpdate=!0;for(const i of this.rings){if(i.age>=1)continue;i.age=Math.min(1,i.age+e*3);const r=1-Math.pow(1-i.age,3);i.mesh.scale.setScalar(.3+r*i.reach),i.material.opacity=(1-i.age)*.9,i.age>=1&&(i.mesh.visible=!1)}}}const Kv={easy:{react:.4,wobble:.28,dodge:.2,opening:2.4,rest:1.7,least:.3,most:.7,reckless:.3,punish:0,motor:.84},medium:{react:.24,wobble:.19,dodge:.55,opening:1.4,rest:1.25,least:.4,most:.85,reckless:.2,punish:.12,motor:.92},hard:{react:.1,wobble:.05,dodge:.9,opening:.2,rest:.3,least:.5,most:1,reckless:.12,punish:.6,motor:1}};class Zv{constructor(e){this.random=e,this.skill=Kv.easy,this.mode="roam",this.look=0,this.rest=1,this.hold=0,this.goal=.5,this.aimError=0,this.toX=0,this.toZ=0,this.drive={x:0,z:0,trim:0,charge:!1}}begin(e,t){this.skill=Kv[e],t.motor=this.skill.motor,this.mode="roam",this.look=0,this.hold=0,this.rest=this.skill.opening*(.8+this.random()*.5)}steer(e,t,i,r,s){this.look-=e,this.rest-=e,this.hold-=e,i.wet&&(this.rest-=e),this.look<=0&&(this.look=this.skill.react*(.7+this.random()*.6),this.think(t,i,r,s));const o=this.drive;if(o.charge=!1,this.mode==="wind"){const h=Math.min(.4,Math.hypot(i.x-t.x,i.z-t.z)/26),f=Math.atan2(i.z+i.vz*h-t.z,i.x+i.vx*h-t.x)+this.aimError;o.x=Math.cos(f),o.z=Math.sin(f);const d=t.charge>=this.goal&&Math.abs(fp(t.heading,f))<.14;return t.stun>0||i.off||this.hold<=0||d?(this.mode="roam",this.rest=this.skill.rest*(.6+this.random()*.8)):o.charge=!0,o}const a=this.toX-t.x,l=this.toZ-t.z,c=Math.hypot(a,l),u=Math.min(1,c/.8);return o.x=c>.05?a/c*u:0,o.z=c>.05?l/c*u:0,o}go(e,t){const i=Math.hypot(e,t),r=Ze-1.4,s=i>r?r/i:1;this.toX=e*s,this.toZ=t*s}think(e,t,i,r){const{skill:s,random:o}=this;if(t.off){this.mode="roam",this.go(0,0);return}const a=Math.hypot(t.x-e.x,t.z-e.z),l=zt(e),c=zt(t),u=t.charging&&t.charge>.25?Math.abs(fp(t.heading,Math.atan2(e.z-t.z,e.x-t.x))):9;if(this.mode==="wind"){u<.5&&a<5&&e.charge>.15&&o()<s.dodge&&(this.goal=Math.min(this.goal,e.charge)),l>Ze-1&&t.x*e.x+t.z*e.z>l*l&&(this.mode="evade",this.hold=.4,this.go(0,0));return}if(this.mode==="evade"&&this.hold>0)return;this.mode="roam",e.sinceHit<.8&&(this.rest=Math.min(this.rest,s.rest*.45)),t.cooldown>.25&&a<4.5&&o()<s.punish&&(this.rest=0);const h=Math.min(.95,s.dodge+(l>2.8?.4:0));if(u<.4&&a<6.5&&o()<h){if(a<4.4&&t.charge<.6&&e.cooldown<=0&&this.rest<this.skill.rest*.7){this.mode="wind",this.goal=.12+o()*.15,this.hold=.8,this.aimError=(o()-.5)*s.wobble;return}const x=-(e.z-t.z)/a,_=(e.x-t.x)/a,p=Math.hypot(e.x+x,e.z+_)<Math.hypot(e.x-x,e.z-_)?1:-1;this.mode="evade",this.hold=.4+o()*.25,this.go(e.x+x*p*3,e.z+_*p*3);return}if(l>Ze-1.7&&(this.go(e.x*.2,e.z*.2),o()<.7))return;if(this.rest<=0&&e.cooldown<=0&&e.stun<=0&&a<6.8&&!(e.wet&&o()<.6)&&!(u<.5&&a<4&&o()<.75)){let x=Math.min(1,Math.max(s.least,(a-1.2)/7)+o()*(s.most-s.least));const _=(t.x-e.x)/a,p=(t.z-e.z)/a,m=()=>Math.hypot(e.x+_*Zc(x,e.boost>0),e.z+p*Zc(x,e.boost>0))<Ze-.35;for(;!m()&&x>s.least&&Zc(x-.1)>a-1.4;)x-=.1;if(m()||o()<s.reckless||c>Ze-2.6&&a<3.6&&o()<.5){this.mode="wind",this.goal=x,this.hold=1.5,this.aimError=(o()-.5)*2*s.wobble;return}}if(r<9&&l>c-.2){this.go(0,0);return}if(e.boost<=.4){const x=i.piles.filter(_=>_.live&&Math.hypot(_.x-e.x,_.z-e.z)<Math.min(4.2,a+.5)).sort((_,p)=>Math.hypot(_.x-e.x,_.z-e.z)-Math.hypot(p.x-e.x,p.z-e.z))[0];if(x){this.go(x.x,x.z);return}}const f=c>.4?Math.max(0,c-3)/c:0;let d=t.x*f+(o()-.5)*1.6,g=t.z*f+(o()-.5)*1.6;Iu(i,d,g)&&(d-=i.spill.x*.6,g-=i.spill.z*.6),c<1.6&&a<3.4&&Pu(t)<3&&(d=e.x+(e.z-t.z)*.6,g=e.z-(e.x-t.x)*.6),this.go(d,g)}}const G3={shell:15328470,trim:2337690,light:3535060,belt:2337690,fierce:!1},V3={shell:3091248,trim:14237994,light:16730668,belt:14237994,fierce:!0};function Jv(n,e){const t=new bt,i=new bt;t.add(i);const r=xr(n),s=CM(n);s.map.repeat.set(14,1),s.bump.repeat.set(14,1);const o=(ce,re)=>new fr({color:ce,roughness:re,clearcoat:.7,clearcoatRoughness:.2,map:r.map,bumpMap:r.bump,bumpScale:.25}),a=o(e.shell,.38),l=o(e.trim,.32),c=new Dt({color:1908e3,roughness:.85,map:r.map,bumpMap:r.bump}),u=new Dt({color:e.belt,roughness:.95,map:s.map,bumpMap:s.bump,bumpScale:4}),h=[],f=(ce,re,j,oe,me,fe=i,_e=fe!==i)=>{const Ie=new it(ce,re);return Ie.position.set(j,oe,me),Ie.castShadow=!0,Ie.receiveShadow=!0,fe.add(Ie),_e||h.push({mesh:Ie,geometry:ce,material:re}),Ie};f(new Et(.9,.86,.14,48),c,0,.13,0);const d=[new Z(.88,.14),new Z(.95,.2),new Z(.95,.44),new Z(.92,.51),new Z(.85,.55),new Z(.72,.565),new Z(.7,.545),new Z(.001,.56)];f(new Yi(d,72),a,0,0,0);const g=[new Z(.95,.15),new Z(1.01,.2),new Z(1.01,.42),new Z(.95,.48)],x=f(new Yi(g,48,Math.PI*.02,Math.PI*.96),l,0,0,0,i,!0),_=[new Z(.955,.22),new Z(.99,.26),new Z(.99,.4),new Z(.955,.44)];f(new Yi(_,40,Math.PI*1.02,Math.PI*.96),u,0,0,0),f(new Pt(.2,.24,.34,2,.07),u,-.99,.34,0);const p=[];for(const ce of[-.12,.12]){const re=f(new Pt(.42,.05,.15,2,.02),u,-1.24,.24,ce*1.5,i,!0);re.rotation.y=ce*1.4,re.rotation.z=.35,p.push(re)}const m=new Le(e.light),M=new Dt({color:1118481,emissive:m,emissiveIntensity:1,roughness:.4}),y=f(new Ci(.75,.032,10,72),M,0,.565,0);y.rotation.x=Math.PI/2,y.castShadow=!1,f(new Et(.3,.33,.13,36),l,-.16,.62,0);const E=f(new Et(.25,.28,.06,36),a,-.16,.71,0);E.receiveShadow=!1;const S=new Dt({color:1512207,roughness:.55,map:r.map,bumpMap:r.bump}),v=new bt;v.position.set(-.16,.74,0),i.add(v),f(new Et(.09,.13,.12,16),S,0,.04,0,v),f(new Et(.1,.1,.05,16),u,0,.1,0,v),f(new wn(.15,18,12),S,.05,.2,0,v).scale.set(1.35,.75,.85);const R=new Dt({color:16777215,emissive:16773848,emissiveIntensity:.55,roughness:.25}),T=new Dt({color:1183502,roughness:.2}),C=[],I=f(new Pt(.4,.05,.98,4,.024),c,.45,.555,0);I.receiveShadow=!1;for(const ce of[-.25,.25]){const re=new bt;re.position.set(.44,.585,ce);const j=f(new wn(.175,22,14),R,0,0,0,re);j.scale.y=.45;const oe=f(new wn(.095,16,12),T,.05,.055,0,re);if(oe.scale.y=.4,oe.name="pupil",e.fierce){const me=f(new Pt(.1,.07,.42,2,.03),l,.13,.1,0,re);me.rotation.y=ce>0?.5:-.5,me.position.x=.14}i.add(re),C.push(re)}f(new Et(.075,.075,.03,20),l,-.62,.565,0);const F=[];for(const ce of[-.62,.62]){const re=new bt,j=[];re.position.set(.6,.07,ce);for(let oe=0;oe<3;oe+=1){const me=new bt;me.rotation.y=oe/3*Math.PI*2;const fe=new Pt(.44,.02,.07,1,.008);j.push({mesh:f(fe,c,.24,0,0,me),geometry:fe,material:c}),re.add(me)}Fu(re,j),i.add(re),F.push(re)}Fu(i,h);let L=0,k=0,Q=0;const H=new Z,G=new Ni,B=new Ni,W=new D,J=new D(0,1,0);return{group:t,update(ce,re,j,oe){re.stun>k+.05&&(L=1),k=re.stun,L=Math.max(0,L-ce*5);const me=Math.hypot(re.vx,re.vz);if(t.position.set(re.x,re.y,re.z),G.setFromAxisAngle(J,-re.heading),re.tilt>0){const Ke=Math.hypot(re.x,re.z)||1;W.set(re.z/Ke,0,-re.x/Ke),B.setFromAxisAngle(W,re.tilt),t.quaternion.copy(B).multiply(G)}else t.quaternion.copy(G);const fe=re.vx*Math.cos(re.heading)+re.vz*Math.sin(re.heading),_e=-re.vx*Math.sin(re.heading)+re.vz*Math.cos(re.heading);H.x+=(re.charge*.13-Math.min(.12,Math.max(-.12,fe*.008))-H.x)*Math.min(1,ce*14),H.y+=(Math.min(.12,Math.max(-.12,_e*.012))-H.y)*Math.min(1,ce*14);const Ie=n.reducedMotion?0:re.charge*re.charge*.022;i.rotation.set(-H.y,Math.sin(oe*61)*Ie,H.x),i.position.set(-re.charge*.1+Math.sin(oe*83)*Ie,Math.abs(H.x)*.45+Math.abs(H.y)*.4,0),x.position.x=-L*.07,v.rotation.z=-fe*.022+L*.5,v.rotation.x=_e*.022;for(let Ke=0;Ke<2;Ke+=1)F[Ke].rotation.y+=ce*(re.off?4:9+me*1.4)*(Ke===0?1:-1),p[Ke].rotation.y=(Ke===0?-.2:.2)+Math.sin(oe*(6+me)+Ke*2)*(.08+Math.min(.3,me*.03));const Ve=Math.atan2(j.z-re.z,j.x-re.x)-re.heading,Ee=Math.sin(oe*.9+(e.fierce?2:0))>.992?.15:1,He=re.off?1.35:re.stun>0?1.25:1-re.charge*.45;for(const Ke of C){Ke.scale.set(He*Ee,1,1+(re.off?.25:0));const at=Ke.getObjectByName("pupil");at&&at.position.set(.025+Math.cos(Ve)*.055,.055,Math.sin(Ve)*.06)}const Pe=n.reducedMotion?.5:.5+.5*Math.sin(oe*(re.charge>=1?26:5)),Xe=re.off?.15+Pe*.5:.9+re.charge*1.9+(re.charge>=1?Pe*1.4:0)+(re.boost>0?.8+Pe*.6:0)+(re.dash>0?1.8:0);Q+=(Xe-Q)*Math.min(1,ce*16),M.emissiveIntensity=Q,M.emissive.copy(m),re.boost>0&&M.emissive.lerp(W3,.65)}}}const W3=new Le(16761402),Mf=new Le(14129740),Ec=new Le(13616308),X3=new Le(16769946),Y3=new Le(9053544),q3=new Le(14283504),gp=new Le(5234890),vp=new Le(16734780),$3=[gp,new Le(16774102),new Le(16764758),new Le(2071692)],K3=[vp,new Le(3813942),new Le(15260093)],zi=6288862,ki=16738893,Z3=12,J3=400,Q3=2.4,Tc={x:0,z:0,trim:0,charge:!1};function j3(n){const e=new Im;e.background=new Le(1774866);const t=new Lm(1774866,60,130);e.fog=t,e.environment=C3(n),e.environmentIntensity=.36,n.renderer.toneMappingExposure=1;const i=new d3,r=i.camera,s=P3(n,e),o=[Jv(n,G3),Jv(n,V3)];for(const $ of o)e.add($.group);const a=z3(n,e),l=B3(n,e),c=[$v(n,e,zi),$v(n,e,ki)],u=T3(n,e),h=new F3(n,e),f=[new Yv(n,e,zi),new Yv(n,e,ki)],d=[new qv(e,757632),new qv(e,11739151)],g=new O3(n,e),x=new H3(n,e),_=[new zv(n,e,zi),new zv(n,e,ki)],p=new S3(n,e),m=new w3(n,e),M=new E3(n,e),{crowd:y}=s,E=zC(n),S=new o3(Math.random),v=new Zv(Math.random),w=new Zv(Math.random),R={x:0,z:0,trim:0,charge:!1};let T="easy",C=!1,I=!0,F=0,L=0,k=0,Q=0,H=null,G=0;const B=[],W=[!1,!1];let J=0,ce=!1;const re=()=>{S.vacs[Ye].motor=1,v.begin(T,S.vacs[In]),C&&w.begin("medium",S.vacs[Ye])},j=$=>S.round===0?$.device==="touch"?"Drag on the left to steer. Hold Dash to charge, let go to ram.":$.device==="gamepad"?"Steer with the left stick. Hold A to charge, let go to ram.":"Steer with WASD or the arrows. Hold Space to charge, let go to ram.":S.round===1?"Crumbs speed you up, dash too. The spill has no grip.":"Charging leaves you open: a hit then throws you further.",oe=$=>$?$.how==="time"?"On time":`${Math.max(1,Math.round(Lr-$.left))} s`:"",me=$=>{const[ke,Ge]=S.wins,Je=S.rounds[S.rounds.length-1],We=[{label:"Rounds",value:`${ke} to ${Ge}`}];S.rounds.forEach((O,pt)=>We.push({label:`Round ${pt+1} ${O.winner===Ye?"won":"lost"}`,value:oe(O)})),We.push({label:"Rams landed",value:String(S.tally.rams)}),We.length<6&&We.push({label:"Crumbs eaten",value:String(S.tally.crumbs)});const ue=Je?`${RM(Je)}. `:"";n.end({won:$===Ye,title:$===Ye?"The table is yours":"Grit keeps the table",reason:$===Ye?`${ue}Grit wants a rematch: choose Play again.`:`${ue}Choose Play again for a rematch.`,results:We})},fe=($,ke,Ge,Je,We=!1)=>{We&&H&&H.age<.6||(H={text:$,color:ke,x:Ge,z:Je,age:0})},_e=()=>{const $=`Round ${S.round+1}`,ke=S.rounds[S.round];return S.stage==="settled"&&ke?ke.winner===Ye?`${$} to you`:`${$} to Grit`:S.stage!=="live"||S.left>Nu?`${$}: ram Grit off`:S.leader===Ye?`${$}: hold the middle`:`${$}: get to the middle`},Ie=($,ke)=>{const{vacs:Ge,table:Je}=S,We=ke!==null;if($.kind==="round"){re(),l.lay(Je.spill),u.lay(Je.spill),h.clear();for(const ue of _)ue.clear();S.round===0&&m.clear(),H=null,ke&&(E.play("round"),J=S.readyFor+Q3,n.hud.say(j(ke),J))}else if($.kind==="go")x.ring(0,.09,0,3.2,16764758),y.cheer(.5),We&&E.play("go");else if($.kind==="tick")We&&E.play("tick");else if($.kind==="dash"){const ue=Ge[$.who];x.throwFrom(ue.x-Math.cos(ue.heading),.12,ue.z-Math.sin(ue.heading),6+Math.round($.power*10),2+$.power*3,.09,Ec,-ue.vx*.12,-ue.vz*.12),x.ring(ue.x,.07,ue.z,1.1+$.power*.9,$.who===Ye?zi:ki),g.flash(ue.x,ue.z,$.who===Ye?zi:ki,$.power*.25),We&&E.play("dash",$.power,ue.x/Ze)}else if($.kind==="full"){const ue=Ge[$.who];x.ring(ue.x,.6,ue.z,1.5,$.who===Ye?zi:ki),We&&E.play("full",$.who===Ye?1:.5,ue.x/Ze)}else if($.kind==="lead")We&&E.play("lead",$.who===Ye?1:0);else if($.kind==="bump"){const{bump:ue}=$,O=Math.min(1,ue.force/17);if(ue.rammer>=0){if(x.throwFrom(ue.x,.4,ue.z,8+Math.round(O*18),3+O*6,.08,X3),x.ring(ue.x,.09,ue.z,1.4+O*2,ue.rammer===Ye?9436137:16751232),g.flash(ue.x,ue.z,ue.rammer===Ye?zi:ki,O),p.burst(ue.x,ue.z,O,ue.rammer===Ye?zi:ki),y.cheer(O),We&&zt(Ge[ue.rammer===Ye?In:Ye])>Ze-2.2&&E.play("gasp",.4+O*.6,ue.x/Ze),ue.rammer===Ye){const pt=ue.caught?"Caught Grit charging":ue.side==="back"?"From behind":ue.side==="side"?"Side hit":"Head-on";fe(`${pt} +${$.points}`,Ir,ue.x,ue.z)}else fe(ue.caught?"Grit caught you charging":ue.side==="back"?"Grit hit you from behind":ue.side==="side"?"Grit hit your side":"Grit hit you head-on",Nr,ue.x,ue.z);We&&(E.play("ram",O,ue.x/Ze),i.bump(O*.75))}else x.throwFrom(ue.x,.3,ue.z,3+Math.round(O*6),1.6,.05,Ec),We&&E.play("bump",O,ue.x/Ze)}else if($.kind==="crumbs")x.throwFrom($.x,.2,$.z,14,2,.12,Mf,0,0,Ge[$.who]),x.ring($.x,.08,$.z,1.8,16767370),g.flash($.x,$.z,16762980,.2),$.who===Ye&&fe("Faster",lh,$.x,$.z,!0),We&&E.play("crumbs",1,$.x/Ze);else if($.kind==="spill"){const ue=Ge[$.who];x.throwFrom(ue.x,.08,ue.z,12,2.6,.075,Y3,ue.vx*.3,ue.vz*.3),x.ring(ue.x,.08,ue.z,1.5,13198500),$.who===Ye&&fe("No grip",Oo,ue.x,ue.z,!0),We&&E.play("spill",1,ue.x/Ze)}else if($.kind==="over"){const ue=Ge[$.who];k=n.reducedMotion||!We?0:.55;const O=zt(ue)||1,pt=ue.x/O*(Ze-.3),lt=ue.z/O*(Ze-.3);x.throwFrom(pt,.2,lt,16,3.4,.09,Ec,ue.vx*.25,ue.vz*.25),x.ring(pt,.12,lt,2,$.who===Ye?ki:zi),We&&i.watch(ue.x,ue.z),We&&E.play("over",1,ue.x/Ze)}else if($.kind==="crash"){const ue=Ge[$.who];x.throwFrom(ue.x,Ot+.4,ue.z,26,6,.13,Ec),x.ring(ue.x,Ot+.35,ue.z,3.4,16771010),We&&(E.play("crash",1,ue.x/Ze),i.bump(.5))}else if($.kind==="settled"){const{winner:ue,how:O}=$.result,pt=Ge[ue];H=null,We&&(J=0,n.hud.say("")),x.throwFrom(pt.x,.7,pt.z,22,5,.1,ue===Ye?gp:vp),x.ring(pt.x,.1,pt.z,2.6,ue===Ye?zi:ki),y.salute(),We&&ue===Ye&&E.play("applause",.6),We&&O==="time"&&E.play("time"),We&&E.play(ue===Ye?"won":"lost")}else if($.kind==="done"){const ue=Ge[$.winner];x.throwFrom(ue.x,.8,ue.z,40,7,.12,$.winner===Ye?gp:vp),ke&&(m.drop($.winner===Ye?1:.35,$.winner===Ye?$3:K3),y.salute(),E.play("applause",$.winner===Ye?1:.4),ce=!0,E.play($.winner===Ye?"matchWon":"matchLost"),me($.winner))}},Ve=($,ke,Ge)=>{const[Je,We]=S.vacs,ue=S.stage==="live"?v.steer($,We,Je,S.table,S.left):Tc,O=k>0?.35:1;k=Math.max(0,k-$),S.advance($,ke,ue,O);for(const pt of S.events.slice())Ie(pt,Ge)},Ee=($,ke)=>Math.hypot($,ke)<Ze?0:Ot+.25,He=($,ke)=>{F+=$,t.near=i.distance+26,t.far=i.distance+96;const[Ge,Je]=S.vacs;o[0].update($,Ge,Je,F),o[1].update($,Je,Ge,F),c[0].update(Ge,$),c[1].update(Je,$),a.update(S.table.piles,F),l.update(F);const We=u.update($,S.vacs);We&&x.throwFrom(u.x,We==="fell"?Ot+.3:.4,u.z,We==="fell"?14:5,We==="fell"?3:1.6,.06,q3),We&&ke&&E.play("clink",We==="fell"?1:.7,u.x/Ze),h.update($,S.vacs),g.update($),p.update($),m.update($),M.update(F),_[0].update($,Ge),_[1].update($,Je);const ue=Ge.off?Ge:Je.off?Je:null;y.update($,F,ue?ue.x:(Ge.x+Je.x)/2,ue?ue.z:(Ge.z+Je.z)/2),S.table.piles.forEach((Qe,ye)=>{const vt=Qe.live&&Qe.age>=.35;vt&&B[ye]===!1&&(x.throwFrom(Qe.x,.1,Qe.z,6,1.3,.05,Mf),x.ring(Qe.x,.05,Qe.z,1.1,16769700),ke&&E.play("patter",1,Qe.x/Ze)),B[ye]=vt});for(const Qe of[Ye,In]){const ye=S.vacs[Qe],vt=ye.boost>0;W[Qe]&&!vt&&!ye.off&&S.stage==="live"&&(x.ring(ye.x,.1,ye.z,.9,14203274),ke&&Qe===Ye&&E.play("spent",1,ye.x/Ze)),W[Qe]=vt}const O=S.stage==="live";f[0].update($,Ge,O,F),f[1].update($,Je,O,F);const pt=ke&&O&&S.left<=Nu;if(d[0].update($,Ge,pt,S.leader===Ye),d[1].update($,Je,pt,S.leader===In),s.update(F),Q-=$,Q<=0){Q=.045;for(const Qe of S.vacs)Qe.boost>0&&!Qe.off&&Pu(Qe)>2&&x.throwFrom(Qe.x-Math.cos(Qe.heading)*.95,.15,Qe.z-Math.sin(Qe.heading)*.95,1,.7,.08,Mf)}x.update($,Ee);const lt=ke&&O&&!Ge.off&&zt(Ge)>Ze-.95;E.update($,{vacs:S.vacs,playing:ke,round:S.round,hurry:pt,edge:lt})};let Pe=null,Xe="";const Ke=new Z,at=$=>{if(n.quality==="low"){$.render(e,r);return}if($.getDrawingBufferSize(Ke),!Pe){const Ge=new On(Ke.x,Ke.y,{type:Fn,samples:n.quality==="high"?4:0});Pe=new wC($,Ge),Pe.addPass(new TC(e,r)),Pe.addPass(new xM(M3)),Pe.addPass(new Fo(new Z(Ke.x/2,Ke.y/2),.26,.4,1.15)),Pe.addPass(new EC)}const ke=`${Ke.x}x${Ke.y}`;ke!==Xe&&(Xe=ke,Pe.setSize(Ke.x,Ke.y)),Pe.render()},qe=()=>{C=!0,H=null,T="medium",S.begin();for(const $ of S.events.slice())Ie($,null)};return qe(),{scene:e,camera:r,render:at,resize(){i.resized()},start($){C=!1,ce=!1,H=null,G=performance.now(),i.resized(),T=$.rival==="hard"?"hard":$.rival==="medium"?"medium":"easy",L=0,k=0;for(const ke of c)ke.hide();S.begin(),I=!1},update($,ke){const Ge=performance.now();Ge-G>J3&&S.dropCharge(),G=Ge,I||(I=!0,Ie({kind:"round"},ke)),R.x=ke.move.x,R.z=-ke.move.y,R.trim=0,R.charge=ke.held("jump")||ke.held("primary")||ke.held("dash");const Je=S.vacs[Ye];if(L=Math.max(0,L-$),Je.charging&&Math.abs(ke.look.x)>8e-4&&(L=.35),Je.charging&&L>0){const ue=Math.hypot(R.x,R.z);R.trim=ke.look.x,R.x=Math.cos(Je.heading)*ue,R.z=Math.sin(Je.heading)*ue}Ve($,R,ke),n.hud.objective(_e()),n.hud.counter("score","Score",String(S.score)),n.hud.meter("dash","Dash",Je.charging?Je.charge:0),J=Math.max(0,J-$),H&&(H.age+=$,H.age>=mp&&(H=null)),n.hud.meter("boost","Crumb boost",Je.boost/yM);const We=c3(n.hud.layout());i.update($,We.table,n.hud.layout().width,n.hud.layout().height,n.reducedMotion),He($,!0),r.updateMatrixWorld(),S.stage!=="done"&&h3(n.hud.canvas,We,S,r,H,J>0?n.hud.layout().say:null,n.reducedMotion)},idle($){if(S.stage!=="done"||C||S.since>Z3){(!C||S.stage==="done")&&qe();const[Ge,Je]=S.vacs;Ve($,S.stage==="live"?w.steer($,Ge,Je,S.table,S.left):Tc,null)}else S.advance($,Tc,Tc);const ke=n.hud.layout();i.update($,bM(ke,!ce),ke.width,ke.height,!0),He($,!1),u3(n.hud.canvas,ke)},snapshot(){const[$,ke]=S.vacs;return{score:S.score,progress:C?0:S.progress,health:1,stats:{round:S.round+1,roundsWon:S.wins[Ye],roundsLost:S.wins[In],secondsLeft:Math.round(S.left*100)/100,fromMiddle:Math.round(zt($)*100)/100,rivalFromMiddle:Math.round(zt(ke)*100)/100,speed:Math.round(Pu($)*100)/100,charge:Math.round($.charge*100)/100,boost:Math.round($.boost*100)/100,grip:Math.round($.grip*100)/100,rams:S.tally.rams,rivalX:Math.round(ke.x*100)/100,rivalZ:Math.round(ke.z*100)/100,x:Math.round($.x*100)/100,z:Math.round($.z*100)/100}}}}}const eP={title:"Vacuum Sumo",tagline:"Two robot vacuums. One table.",briefing:"Charge a dash and ram Grit, the dark vacuum, off the kitchen table. If nobody falls in 30 seconds, whoever is nearer the middle wins the round. Best of three.",theme:{accent:lh,ink:Oo,surface:TM},actions:{jump:"Dash"},options:[{id:"rival",label:"Opponent",choices:[{id:"easy",label:"Easy"},{id:"medium",label:"Medium"},{id:"hard",label:"Hard"}]}],setup:j3},tP=["primary","secondary","jump","dash","use"],Qv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],jv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Ac={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},nP={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Sf=56,iP=.16;class rP{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Sf);this.stickVector={x:s/a*(l/Sf),y:-o/a*(l/Sf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)Ac[g]&&a.add(Ac[g]);for(const g of this.tapped)Ac[g]&&a.add(Ac[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const x=E=>Math.abs(g.axes[E]??0)>iP?g.axes[E]:0,_=x(0),p=x(1),m=x(2),M=x(3);let y=_!==0||p!==0||m!==0||M!==0;i+=_,r-=p,s+=m*2.6*e,o-=M*1.8*e;for(const[E,S]of Object.entries(nP))(f=g.buttons[Number(E)])!=null&&f.pressed&&(a.add(S),y=!0);(d=g.buttons[9])!=null&&d.pressed&&(c=!0),y&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const sP=[],wf={items:sP},e_=wf==null?void 0:wf.items,Ym=(Array.isArray(e_)?e_:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),oP=new Set(Ym.map(n=>n.id)),t_=Ym.some(n=>n.kind==="coin"),bc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},aP={low:1,medium:1.5,high:2},lP={low:1e6,medium:16e5,high:16e5},_p=new Set,Cn=n=>(n&&_p.size<4e3&&_p.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[..._p],writable:!1,configurable:!1});function be(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function cP(n,e){var xe;await oS();let t={...bc},i={},r=0;try{const U=JSON.parse(vn.loadSaved()||"{}");if(U&&typeof U=="object"){const K=U.settings||{};t={volume:typeof K.volume=="number"?Math.min(1,Math.max(0,K.volume)):bc.volume,sensitivity:typeof K.sensitivity=="number"?Math.min(3,Math.max(.2,K.sensitivity)):bc.sensitivity,invertY:K.invertY===!0,quality:["low","medium","high"].includes(K.quality)?K.quality:bc.quality,reducedMotion:typeof K.reducedMotion=="boolean"?K.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>vn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=be("canvas",{id:"toki-view",tabindex:0}),u=be("canvas",{id:"toki-hud-canvas"}),h=be("div",{class:"toki-objective"}),f=be("div",{class:"toki-meters"}),d=be("div",{class:"toki-counters"}),g=be("div",{class:"toki-say",role:"status"}),x=be("div",{class:"toki-crosshair",hidden:!0}),_=be("div",{class:"toki-say-room"},[g]),p=be("div",{id:"toki-hud"},[h,f,d,_,x]),m=be("div",{class:"toki-safe"}),M=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),y=be("div",{class:"toki-touch-buttons",hidden:!0}),E=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>We()}),S=be("div",{id:"toki-screen",hidden:!0}),v=be("div",{id:"toki-shell"},[c,u,p,M,y,E,S,m]);v.style.setProperty("--accent",n.theme.accent),v.style.setProperty("--ink",n.theme.ink),v.style.setProperty("--surface",n.theme.surface),e.replaceChildren(v),document.title=n.title;const w=new _C({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=_y,w.toneMapping=nh,w.info.autoReset=!1;let R=1,T=0,C=!1;const I=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),K=Math.sqrt(lP[t.quality]/U),le=Math.min(window.devicePixelRatio||1,aP[t.quality],K)*R;Math.abs(le-w.getPixelRatio())>.01&&w.setPixelRatio(le)};I();const F=new AudioContext,L=F.createGain(),k=F.createAnalyser();k.fftSize=512,L.gain.value=t.volume,L.connect(k),k.connect(F.destination);const Q=new Float32Array(k.fftSize);let H=0;const G=new Map,B=new Map;let W=0,J=null,ce=!1;const re=[],j=()=>{const U=v.getBoundingClientRect(),K=e.clientWidth||1,le=e.clientHeight||1,V=oi=>{const _i=oi.getBoundingClientRect();return _i.width<1||_i.height<1?null:Object.freeze({left:Math.floor(_i.left-U.left),top:Math.floor(_i.top-U.top),right:Math.ceil(_i.right-U.left),bottom:Math.ceil(_i.bottom-U.top)})},de=window.getComputedStyle(m),Ue=oi=>Math.max(0,Math.round(parseFloat(oi)||0)),ve=Object.freeze({top:Ue(de.paddingTop),right:Ue(de.paddingRight),bottom:Ue(de.paddingBottom),left:Ue(de.paddingLeft)}),rt=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),Tt=V(h),Nt=V(f),qt=V(d),An=V(_),qn=V(y),Zi=V(E);let Di=ve.left,$t=ve.top,$n=K-ve.right,vi=le-ve.bottom;for(const oi of[Tt,Zi,qt,Nt,An])oi&&(oi.top+oi.bottom<le?$t=Math.max($t,oi.bottom):vi=Math.min(vi,oi.top));return qn&&qn.top<vi&&qn.bottom>$t&&((qn.left-Di)*(vi-$t)>=($n-Di)*(qn.top-$t)?$n=Math.min($n,qn.left):vi=qn.top),$n=Math.max(Di,$n),vi=Math.max($t,vi),Object.freeze({width:K,height:le,shape:rt==="upright"||rt==="short"?rt:"wide",touch:!E.hidden,inset:ve,objective:Tt,meters:Nt,counters:qt,say:An,actions:qn,pause:Zi,free:Object.freeze({left:Di,top:$t,right:$n,bottom:vi})})},oe={layout(){return J??(J=j())},onLayout(U){typeof U=="function"&&re.length<8&&re.push(U)},objective(U){h.textContent!==U&&(J=null),h.textContent=Cn(U),h.hidden=!U},meter(U,K,le){let V=G.get(U);if(le===null){V==null||V.row.remove(),G.delete(U),J=null;return}if(!V){J=null;const de=be("div",{class:"toki-meter-fill"}),Ue=be("div",{class:"toki-meter"},[be("span",{text:Cn(K)}),be("div",{class:"toki-meter-track"},[de])]);f.append(Ue),V={row:Ue,fill:de},G.set(U,V)}V.fill.style.width=`${Math.round(Math.min(1,Math.max(0,le))*100)}%`},counter(U,K,le){let V=B.get(U);if(le===null){V==null||V.row.remove(),B.delete(U),J=null;return}if(!V){J=null;const de=be("strong"),Ue=be("div",{class:"toki-counter"},[be("span",{text:Cn(K)}),de]);d.append(Ue),V={row:Ue,value:de},B.set(U,V)}V.value.textContent!==le&&((V.value.textContent||"").length!==le.length&&(J=null),V.value.textContent=Cn(le))},say(U,K=4){g.textContent=Cn(U),g.hidden=!U,J=null,window.clearTimeout(W),U&&(W=window.setTimeout(()=>{g.hidden=!0,J=null},K*1e3))},crosshair(U){x.hidden=!U},canvas:u},me=()=>{var U;oe.objective("");for(const K of[...G.keys()])oe.meter(K,"",null);for(const K of[...B.keys()])oe.counter(K,"",null);oe.say(""),oe.crosshair(!1),(U=u.getContext("2d"))==null||U.clearRect(0,0,u.width,u.height)};let fe=a?"preview":"title",_e=!1,Ie={title:"",reason:"",results:[],newBest:!1};const Ve=(U,K)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,K):"",Ee={renderer:w,audio:{ctx:F,out:L},hud:oe,owns:U=>oP.has(U)&&vn.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,K){const le=document.createElement("canvas");return le.width=Math.max(1,Math.min(4096,Math.floor(U))),le.height=Math.max(1,Math.min(4096,Math.floor(K))),le},end(U){if(fe!=="playing")return;fe="ended",_e=!!(U!=null&&U.won),Pe.releaseAll(),at();const K=Math.max(0,Math.floor(qe.snapshot().score||0)),le=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(de=>({label:Ve(de==null?void 0:de.label,24),value:Ve(de==null?void 0:de.value,24)})).filter(de=>de.label&&de.value),V=K>r;V&&(r=K,s()),Ie={title:Ve(U==null?void 0:U.title,40),reason:Ve(U==null?void 0:U.reason,160),results:le,newBest:V},vn.gameOver(K,_e),he("ended")},store:{get:U=>i[U],set(U,K){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof K=="string"?K.slice(0,120):K,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);vn.setOwnedForPreview(U),p.hidden=!0;const K=new Im;K.background=new Le(1645345),K.add(new sM(14673663,2105898,1.1));const le=new cp(16777215,2.4);le.position.set(3,5,4),le.castShadow=!0,K.add(le);const V=new cp(10467327,1.2);V.position.set(-4,2,-3),K.add(V);const de=new it(new rh(1.6,48),new Dt({color:2369070,roughness:.9}));de.rotation.x=-Math.PI/2,de.receiveShadow=!0,K.add(de);const Ue=n.preview?n.preview(Ee,U):new bt,ve=new ts().setFromObject(Ue),rt=ve.getSize(new D),Tt=ve.getCenter(new D),Nt=1.5/Math.max(rt.x,rt.y,rt.z,.001),qt=new bt;Ue.position.sub(Tt),qt.add(Ue),qt.scale.setScalar(Nt),qt.position.y=rt.y*Nt/2+.02,K.add(qt);const An=new Nn(38,1,.1,50);An.position.set(2.1,1.5,2.6),An.lookAt(0,.7,0);const qn=()=>{const $t=e.clientWidth||1,$n=e.clientHeight||1;w.setSize($t,$n,!1),An.aspect=$t/$n,An.updateProjectionMatrix()};new ResizeObserver(qn).observe(e),qn();let Zi=0;const Di=$t=>{l||(qt.rotation.y=$t*6e-4),w.info.reset(),w.render(K,An),Zi+=1,vn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Zi,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:Pc,audioPeak:0,camera:[An.position.x,An.position.y,An.position.z],yaw:0,pitch:0,device:"keyboard"}),Zi===3&&vn.ready(),window.requestAnimationFrame(Di)};window.requestAnimationFrame(Di);return}const He=tP.filter(U=>typeof n.actions[U]=="string"),Pe=new rP({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{fe==="playing"?We():fe==="paused"&&lt==="pause"&&ue()},onTouch:()=>{Qe=!0,ye()},onStick:U=>{M.hidden=!U,U&&(M.style.left=`${U.x}px`,M.style.top=`${U.y}px`,M.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of He){const K=be("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Cn(n.actions[U])}),le=V=>de=>{de.preventDefault(),Pe.setTouchAction(U,V)};K.addEventListener("pointerdown",le(!0));for(const V of["pointerup","pointercancel","pointerleave"])K.addEventListener(V,le(!1));y.append(K)}let Xe=!1;const Ke=()=>{var U;if(Pe.device==="keyboard")try{const K=c.requestPointerLock();(U=K==null?void 0:K.catch)==null||U.call(K,()=>{})}catch{}},at=()=>{document.pointerLockElement&&document.exitPointerLock(),Xe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Xe=!0:Xe&&fe==="playing"&&(Xe=!1,We())}),document.addEventListener("visibilitychange",()=>{document.hidden&&fe==="playing"&&We()}),c.addEventListener("pointerdown",U=>{window.focus(),fe==="playing"&&U.pointerType==="mouse"&&Ke()});const qe=n.setup(Ee),$={};for(const U of n.options||[])$[U.id]=((xe=U.choices[0])==null?void 0:xe.id)??"";let ke=0,Ge=0;const Je=()=>{me(),Pe.releaseAll(),qe.start({...$}),ke=0,Ge=0,H=0,fe="playing",he(null),F.resume(),vn.gameplayStart(),Ke(),C=!1,T=0},We=()=>{fe==="playing"&&(fe="paused",Pe.releaseAll(),at(),F.suspend(),he("pause"))},ue=()=>{fe==="paused"&&(fe="playing",he(null),F.resume(),Ke())},O=()=>{me(),fe="title",F.resume(),he("title")};vn.onPause(()=>We()),vn.onContinue(()=>{fe!=="ended"||_e||!t_||!qe.resume||(Pe.releaseAll(),qe.resume(),fe="playing",he(null),F.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||lt!=="title"&&lt!=="ended"&&lt!=="pause"||(U.preventDefault(),lt==="pause"?ue():Je())});const pt=U=>{var K;U&&(window.parent===window||(K=navigator.userActivation)!=null&&K.hasBeenActive)&&U.focus({preventScroll:!0})};let lt=null,Qe=!1;function ye(){const U=Qe&&lt===null;y.hidden===U&&(J=null,ce=!0),y.hidden=!U,E.hidden=!U}let vt="title";const Ne=(U,K,le,V=!1)=>be("button",{id:U,type:"button",class:V?"toki-button toki-primary":"toki-button",text:K,onclick:le}),je=(U,K,le,V)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:U}),be("div",{class:"toki-segmented",role:"group","aria-label":U},K.map(de=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(le()===de.id),text:de.label,onclick:()=>{V(de.id),he(lt)}})))]),P=(U,K,le,V,de,Ue)=>{const ve=be("input",{type:"range",min:K,max:le,step:V,value:de,"aria-label":U,oninput:()=>{Ue(Number(ve.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:U}),ve])},A=(U,K,le)=>{const V=be("input",{type:"checkbox","aria-label":U,oninput:()=>{le(V.checked),s()}});return V.checked=K,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:U}),V])},X=()=>Ym.length>0&&vn.hasStore()?Ne("toki-store","Store",()=>vn.openStore()):null;function he(U){if(lt=U,ye(),S.hidden=U===null,S.dataset.screen=U??"",p.hidden=fe!=="playing"&&fe!=="paused",J=null,U===null){S.replaceChildren(),pt(c);return}let K;if(U==="title")K=be("div",{class:"toki-panel toki-title"},[be("h1",{text:Cn(n.title)}),be("p",{class:"toki-tagline",text:Cn(n.tagline)}),be("p",{class:"toki-briefing",text:Cn(n.briefing)}),...(n.options||[]).map(le=>je(Cn(le.label),le.choices.map(V=>({id:V.id,label:Cn(V.label)})),()=>$[le.id],V=>{$[le.id]=V})),be("div",{class:"toki-row"},[Ne("toki-play","Play",Je,!0),X(),Ne("toki-settings","Settings",()=>{vt="title",he("settings")}),Ne("toki-controls","Controls",()=>{vt="title",he("controls")})])]);else if(U==="pause")K=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[Ne("toki-resume","Resume",ue,!0),X(),Ne("toki-settings","Settings",()=>{vt="pause",he("settings")}),Ne("toki-controls","Controls",()=>{vt="pause",he("controls")}),Ne("toki-restart","Restart",Je),Ne("toki-title","Quit to title",O)])]);else if(U==="ended"){const le=Math.max(0,Math.floor(qe.snapshot().score||0)),V=de=>de.toLocaleString("en-US");K=be("div",{class:`toki-panel toki-ended ${_e?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:_e?"Run complete":"Run over"}),be("h2",{text:Cn(Ie.title)||(_e?"You made it":"Not this time")}),Ie.reason?be("p",{class:"toki-briefing",text:Cn(Ie.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:V(le)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:Ie.newBest?"New best":"Best"}),be("strong",{text:V(Math.max(r,le))})])]),Ie.results.length?be("dl",{class:"toki-results"},Ie.results.flatMap(de=>[be("dt",{text:Cn(de.label)}),be("dd",{text:Cn(de.value)})])):null,be("div",{class:"toki-row"},[Ne("toki-again","Play again",Je,!0),!_e&&t_&&qe.resume&&vn.hasContinue()?Ne("toki-continue","Continue",()=>vn.offerContinue()):null,X(),Ne("toki-title","Title",O)])])}else if(U==="settings")K=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,le=>{t.volume=le,L.gain.value=le}),P("Look sensitivity",.2,3,.1,t.sensitivity,le=>{t.sensitivity=le}),A("Invert look up and down",t.invertY,le=>{t.invertY=le}),je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,le=>{t.quality=le,w.shadowMap.enabled=le!=="low",R=1,C=!1,T=0,I(),s()}),A("Reduce motion",t.reducedMotion,le=>{t.reducedMotion=le}),be("div",{class:"toki-row"},[Ne("toki-back","Back",()=>he(vt),!0)])]);else{const le=[["Move",Qv[0][1],"Left stick"],["Look",Qv[1][1],"Right stick"],...He.map(V=>[n.actions[V],jv[V].keyboard,jv[V].controller]),["Pause","Esc or P","Start"]];K=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},le.map(([V,de,Ue])=>be("tr",{},[be("th",{text:V}),be("td",{text:de}),be("td",{text:Ue})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[Ne("toki-back","Back",()=>he(vt),!0)])])}S.replaceChildren(K),S.scrollTop=0,pt(K.querySelector(".toki-primary"))}const ae=()=>{var le;const U=e.clientWidth||1,K=e.clientHeight||1;I(),w.setSize(U,K,!1),qe.camera.aspect=U/K,qe.camera.updateProjectionMatrix(),u.width=U,u.height=K,J=null,ce=!0,(le=qe.resize)==null||le.call(qe,U,K)};new ResizeObserver(ae).observe(e),ae();const Me=new D,Se=new D;let ne=Pc;const se=()=>{const U=qe.scene,K={...Pc,environment:U.environment!==null,fog:U.fog!==null,post:typeof qe.render=="function"};return U.traverseVisible(le=>{if(le instanceof wl){K.lights+=1,le.castShadow&&(K.shadowLights+=1);return}if(!(le instanceof it))return;K.meshes+=1,le.castShadow&&(K.casters+=1);const V=Array.isArray(le.material)?le.material[0]:le.material;V&&(V instanceof Dt?(K.lit+=1,(V.map||V.bumpMap||V.normalMap||V.roughnessMap)&&(K.textured+=1),(V.bumpMap||V.normalMap)&&(K.relief+=1),(K.environment||V.envMap)&&(K.reflecting+=1)):V instanceof rM||V instanceof mT||V instanceof Zg?(K.lit+=1,(V.map||V.bumpMap||V.normalMap)&&(K.textured+=1),(V.bumpMap||V.normalMap)&&(K.relief+=1),!(V instanceof Zg)&&V.envMap&&(K.reflecting+=1)):V instanceof gi?K.unlit+=1:K.custom+=1)}),K},ge=[];let N=performance.now(),ie=0,te=0;const we=U=>{var Tt;const K=(U-N)/1e3;N=U;const le=Math.min(Math.max(K,0),1/20);if(te+=1,ce){ce=!1;const Nt=oe.layout();for(const qt of re)qt(Nt)}fe==="playing"?(Pe.beginFrame(le),qe.update(le,Pe),ke+=1,Ge+=le):(fe==="title"||fe==="ended")&&((Tt=qe.idle)==null||Tt.call(qe,le)),w.info.reset(),qe.render?qe.render(w):w.render(qe.scene,qe.camera);const V=K>.25;fe!=="paused"&&!V&&(ge.push(K),ge.length>90&&ge.shift());const de=ge.reduce((Nt,qt)=>Nt+qt,0)/Math.max(1,ge.length),Ue=de>0?1/de:0;if(te%6===0&&F.state==="running"){k.getFloatTimeDomainData(Q);let Nt=0;for(let qt=0;qt<Q.length;qt+=1)Nt+=Q[qt]*Q[qt];H=Math.max(H,Math.sqrt(Nt/Q.length))}if(V)ie=0;else if(fe!=="paused"&&ge.length>=45&&!C){if(T>0)Ue<T*1.1&&(C=!0,R=1,I(),ge.length=0),T=0,ie=0;else if(ie=Ue<50?ie+K:0,ie>1.5&&R>.5){const Nt=R===1;Nt&&(T=Ue),R=Math.max(.5,R*(Nt?.7:.85)),I(),ie=0,ge.length=0}}(te===2||te%60===0)&&(ne=se());const ve=qe.snapshot();qe.camera.getWorldPosition(Se),qe.camera.getWorldDirection(Me);const rt={phase:fe,score:Math.max(0,Math.floor(ve.score||0)),progress:Math.min(1,Math.max(0,ve.progress||0)),health:Math.min(1,Math.max(0,ve.health??1)),stats:ve.stats||{},tick:ke,runSeconds:Ge,fps:Ue,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:ne,audioPeak:H,camera:[Se.x,Se.y,Se.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:Pe.device};vn.report(rt),te===2&&vn.ready(),window.requestAnimationFrame(we)};he("title"),window.requestAnimationFrame(we)}function uP(){const n=ba.useRef(null),e=ba.useRef(!1);return ba.useEffect(()=>{e.current||!n.current||(e.current=!0,cP(eP,n.current))},[]),d_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}vy(document.getElementById("root")).render(d_.jsx(uP,{}));
