var I,lt,Ra,ye,Ma,ta,ct,ea,dt,Da,Pa,Hs,Ue=Symbol.for("pv"),sa={},na=[],Vs=/^m(i|n|o|s|text|space)$/,ut=Array.isArray,Aa=na.slice,xe=Object.assign;function ke(a){a&&a.parentNode&&a.remove()}function Fe(a,e,t){var s,n,i,o={},l=arguments.length;for(i in e)i=="key"?s=e[i]:i=="ref"&&typeof a!="function"?n=e[i]:o[i]=e[i];return l>2&&(o.children=l>3?Aa.call(arguments,2):t),We(a,o,s,n,null)}function We(a,e,t,s,n){var i={type:a,props:e,key:t,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ue,__v:n||++lt,__i:-1,__u:0};return!n&&I.vnode&&I.vnode(i),i}function Se(a){return a.children}function $e(a,e){this.props=a,this.context=e,this.__g=0}function we(a,e){if(e!=null){for(var t;e<a.__k.length;e++)if((t=a.__k[e])&&t.__e)return t.__e;if(typeof a.type!="function"||a.props.__P)return null}return a.__&&we(a.__,a.__i+1)}function ot(a){(8&a.__g||(a.__g|=8,ye.push(a),ta++))&&Ma==I.debounceRendering||((Ma=I.debounceRendering)||queueMicrotask)(pt)}function pt(){try{for(var a,e,t,s,n,i,o,l=1;ye.length;)if(I.__k&&I.__k(),ye.length>l&&ye.sort(ct),a=ye.shift(),l=ye.length,a&&8&a.__g&&(n=a.__P)&&(s=(e=a.__v).__e,i=[],o=[],(t=xe({constructor:Ue},e)).__v=e.__v+1,I.vnode&&I.vnode(t),Ia(n,t,e,a.__n,n.namespaceURI,32&e.__u?[s]:null,i,s||we(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,ft(i,t,o),e.__=e.__e=null,t.__e!=s))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(c){return c&&(t.__e=c.__e)})}finally{(ta=ye.length)&&(Ma||queueMicrotask)(pt)}}function vt(a,e,t,s,n,i,o,l,c,p,d){var f,b,u,C,D,m,T,x=s.__k||na;for(ut(e)||(e=[e]),c=Gs(t,e,x,c,m=e.length),f=0;f<m;f++)(u=t.__k[f])!=null&&(b=~u.__i&&x[u.__i]||sa,u.__i=f,T=Ia(a,u,b,n,i,o,l,c,p,d),C=u.__e,(b.ref!=u.ref||8&b.__u)&&(b.ref&&Ea(b.ref,null,u,b),u.ref&&d.push(u.ref,u.__c||C,u)),D=D||C,!(4&u.__u)||u.__v&&c&&c==b.__e&&typeof u.type=="function"?typeof u.type=="function"&&T!==void 0?c=T:C&&(c=C.nextSibling):c=mt(u,c,a,!b.__v),b.__&&(b.__=b.__e=null),u.__u&=-21);return t.__e=D,c}function Gs(a,e,t,s,n){var i,o,l,c,p,d,f,b,u,C=t.length,D=C,m=0,T=0,x=a.__k=Array(n);for(i=0;i<n;i++)(o=e[i])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=x[i]=We(null,o):ut(o)?o=x[i]=We(Se,{children:o}):o.constructor===Ue&&o.__b?o=x[i]=We(o.type,o.props,o.key,o.ref,o.__v):x[i]=o,c=i+m,o.__=a,o.__b=a.__b+1,l=null,~(p=o.__i=Ks(o,t,c,D))&&(D--,(l=t[p])&&(l.__u|=2)),l&&l.__v?(o.__u|=16,p==c-1?m--:p==c+1?m++:p!=c&&(p>c?m--:m++,T=1)):(~p||(n>C?m--:n<C&&m++),typeof o.type!="function"&&(o.__u|=4))):x[i]=null;if(T){for(d=[],f=[],i=0;i<n;i++)if((o=x[i])&&16&o.__u){for(m=0,b=d.length;m<b;)d[u=m+b>>1]<o.__i?m=u+1:b=u;d[m]=o.__i,f[i]=m+1}for(m=d.length;i--;)f[i]&&(f[i]==m?m--:x[i].__u|=4)}if(D)for(i=0;i<C;i++)!(l=t[i])||2&l.__u||(l.__e==s&&(s=we(l)),za(l,l));return s}function mt(a,e,t,s){var n,i,o,l,c;if(typeof a.type=="function"){if(a.props.__P)return e;if(n=a.__k)for(i=0;i<n.length;i++)(o=n[i])&&(o.__=a,e=mt(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=we(a))&&!e.parentNode&&(e=null),l=a.__e,c=e;c&&c.nodeType==8;)c=c.nextSibling;for(l!=c&&(!s&&t.moveBefore&&l.parentNode?t.moveBefore(l,e):t.insertBefore(l,e||null)),e=l;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Ks(a,e,t,s){var n,{key:i,type:o}=a,l=e[t],c=l&&!(2&l.__u);if(l===null&&i==null||c&&i==l.key&&o==l.type)return t;if(s>(c?1:0)){for(n=t-1;n>=0;n--)if((l=e[n])&&!(2&l.__u)&&i==l.key&&o==l.type)return n;for(n=t+1;n<e.length;n++)if((l=e[n])&&!(2&l.__u)&&i==l.key&&o==l.type)return n}return-1}function rt(a,e,t){t==null&&(t=""),e[0]=="-"?a.setProperty(e,t):a[e]=t}function Ze(a,e,t,s,n){var i,o;if(e=="style")if(typeof t=="string")a.style.cssText=t;else{if(typeof s=="string"&&(a.style.cssText=s=""),s)for(e in s)t&&e in t||rt(a.style,e);if(t)for(e in t)s&&t[e]===s[e]||rt(a.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(a.__e||(a.__e={}))[e]=t,t&&typeof s=="function"||(o=Pa[e]||(Pa[e]=Qs(e)),(a.__a||(a.__a={}))[e]=Da,i=e!=(e=e.replace(dt,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?a.addEventListener(e,o,i):a.removeEventListener(e,o,i));else{if(n=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in a)try{return void(a[e]=t==null?"":t)}catch(l){}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?a.removeAttribute(e):a.setAttribute(e,e=="popover"&&t==1?"":t)}}function Qs(a){return function(e){var t=this.__e;if(t){if(t=t[a],e[ea]==null)e[ea]=Da++;else if(e[ea]<this.__a[a])return;return t(I.event?I.event(e):e)}}}function Ia(a,e,t,s,n,i,o,l,c,p){var d,f,b,u,C,D,m,T,x,W,N,Ta,tt,st,be,nt,fe,_e,de=e.type;if(e.constructor!==Ue)return null;128&t.__u&&(c=32&t.__u,d=t.__c.__z)&&(e.__u|=c,f=i=[],d.nodeType==8?l=aa(d,i):i.push(d),l=i[0]||l),(d=I.__b)&&d(e);e:if(typeof de=="function"){b=o.length;try{if(T=e.props,x=(d=de.prototype)&&d.render,W=(d=de.contextType)&&s[d.__c],N=d?W?W.props.value:d.__:s,(u=t.__c)?(e.__c=u,2&u.__g&&(u.__g|=1)):(x?e.__c=u=new de(T,N):(e.__c=u=new $e(T,N),u.constructor=de,u.render=Ys),W&&W.sub(u),u.state||(u.state={}),u.__n=s,u.__g|=8,u.__h=[],u.__k=[]),x&&(u.__s||(u.__s=u.state),de.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=xe({},u.__s)),xe(u.__s,de.getDerivedStateFromProps(T,u.__s)))),C=u.props,D=u.state,u.__v=e,t.__c){if(T!==C&&x&&!de.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(T,N),e.__v==t.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(T,u.__s,N)===!1){e.__v!=t.__v&&(u.props=T,u.state=u.__s,u.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(ae){ae&&(ae.__=e)}),na.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&o.push(u),l=we(t);break e}u.componentWillUpdate&&u.componentWillUpdate(T,u.__s,N),x&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(C,D,m)})}else x&&!de.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),x&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=N,u.props=T,u.__P=a,u.__g&=-5,Ta=I.__r,tt=x?1:25;do u.__g&=-9,Ta&&Ta(e),d=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&--tt);x&&(na.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(s=xe({},s,u.getChildContext())),x&&t.__c&&u.getSnapshotBeforeUpdate&&(m=u.getSnapshotBeforeUpdate(C,D)),st=d&&d.type===Se&&d.key==null?d.props.children:d,T.__P&&(d=l,n=(a=T.__P).namespaceURI,c=i=null,t.props&&t.props.__P!=a&&(t.__k.some(function(ae){ae&&za(ae,ae)}),t.__k=null),l=t.__k&&we(t,0)),l=vt(a,st,e,t,s,n,i,o,l,c,p),T.__P&&(e.__e=null,l=d),e.__u&=-161,f&&f.some(ke),u.__h.length&&o.push(u),1&u.__g&&(u.__g&=-4)}catch(ae){if(o.length=b,e.__v=null,c||i)if(ae&&ae.then){if(e.__u|=128|c,i){for(~(fe=i.indexOf(l||void 0))||(fe=i.length);(_e=i[fe-1])&&_e.nodeType==8;)fe--;for(;fe<i.length;fe++)if(_e=i[fe])if(i[fe]=null,be){if(_e==nt)break}else{if(_e.nodeType!=8)break;_e.data.startsWith("$s")&&(nt=aa(be=_e))}}if(!be){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;be=l}(d=aa(be=e.__c.__z||(e.__c.__z=be)))?(e.__e=be,l=d):e.__e=l,l=l&&l.nextSibling}else i&&i.some(ke);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(it){it&&(it.__=e)}),ae&&ae.then||ht(e),(d=t.__c)&&d.__v!=e&&((e.__c=d).__v=e),I.__e(ae,e,t)}}else l=e.__e=Js(t.__e,e,t,s,n,i,o,c,p,a);return(d=I.diffed)&&d(e),l}function aa(a,e){if(a&&a.nodeType==8&&a.data.startsWith("$s"))for(var t=1;a=a.nextSibling;){if(a.nodeType==8){if(a.data.startsWith("$s"))t++;else if(a.data.startsWith("/$s")&&!--t)return a}e&&e.push(a)}}function ht(a){a&&(a.__c&&(a.__c.__g|=4),a.__k&&a.__k.some(ht))}function ft(a,e,t){for(var s=0;s<t.length;)Ea(t[s++],t[s++],t[s++]);I.__c&&I.__c(e,a),a.some(function(n){try{a=n.__h,n.__h=[],a.some(function(i){i.call(n)})}catch(i){I.__e(i,n.__v)}})}function Js(a,e,t,s,n,i,o,l,c,p){var d,f,b,u,C,D,m,T,x=t.props||sa,{props:W,type:N}=e;if(N=="svg"?n="http://www.w3.org/2000/svg":N=="math"?n="http://www.w3.org/1998/Math/MathML":n||(n="http://www.w3.org/1999/xhtml"),i){for(d=0;d<i.length;d++)if((C=i[d])&&(N?C.localName==N:C.nodeType==3)){a=C,i[d]=null;break}}if(!a){if(T=p.ownerDocument||document,!N)return T.createTextNode(W);a=T.createElementNS(n,N,W.is?W:p),l&&(I.__m&&I.__m(e,i),l=!1),i=null}if(N){if(p=N=="template"&&a.content||a,i=N=="textarea"&&W.defaultValue!=null?null:i&&Aa.call(p.childNodes),!l&&i)for(x={},d=0;d<a.attributes.length;d++)x[(C=a.attributes[d]).name]=C.value;for(d in x)C=x[d],d=="dangerouslySetInnerHTML"?b=C:d=="children"||(d in W)||d=="value"&&("defaultValue"in W)||d=="checked"&&("defaultChecked"in W)||Ze(a,d,null,C,n);for(d in W)C=W[d],d=="children"?u=C:d=="dangerouslySetInnerHTML"?f=C:d=="value"?D=C:d=="checked"?m=C:l&&typeof C!="function"||x[d]===C||Ze(a,d,C,x[d],n);f?(l||b&&(f.__html==b.__html||f.__html==a.innerHTML)||(a.innerHTML=f.__html),e.__k=[]):(b&&(a.textContent=""),(N=="foreignObject"||n=="http://www.w3.org/1998/Math/MathML"&&Vs.test(N))&&(n="http://www.w3.org/1999/xhtml"),vt(p,u,e,t,s,n,i,o,i?i[0]:t.__k&&we(t,0),l,c),i&&i.some(ke)),l&&N!="textarea"||(d="value",N=="progress"&&D==null?a.removeAttribute(d):D==null||D===a[d]&&(N!="progress"||D)||Ze(a,d,D,x[d],n),d="checked",m!=null&&m!=a[d]&&Ze(a,d,m,x[d],n))}else x===W||l&&a.data==W||(a.data=W);return a}function Ea(a,e,t,s){try{typeof a=="function"?e?e.__x=a(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():a(null)):a.current=e}catch(n){I.__e(n,t)}}function za(a,e,t){var s,n,i,o;if(I.unmount&&I.unmount(a),!(s=a.ref)||s.current&&s.current!=a.__e||Ea(s,null,e,a),s=a.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(l){I.__e(l,e)}s.__P=s.__n=null}if(s=a.__k)for(o=0;o<s.length;o++)s[o]&&za(s[o],e,typeof a.type!="function"||t&&!a.props.__P);t||((s=a.__c)&&(s=s.__z)&&(n=aa(s,i=[]))&&(s==a.__e&&i.some(ke),ke(n),ke(s)),ke(a.__e)),a.__e=a.__c=a.__=null}function Ys(a,e,t){return this.constructor(a,t)}function ia(a,e){var t,s,n,i;I.__&&I.__(a,e),e.nodeType==9&&(e=e.documentElement),s=(t=a&&32&a.__u)?null:e.__k,e.__k=We(Se,{children:[a]}),n=[],i=[],Ia(e,e.__k,s||sa,sa,e.namespaceURI,s?null:e.firstChild?Aa.call(e.childNodes):null,n,s?s.__e:e.firstChild,t,i),ft(n,e.__k,i),e.__k.props.children=null}I={__e:function(a,e,t,s){for(var n,i,o;e=e.__;)if((n=e.__c)&&(e=n.__v)&&!(1&n.__g)){n.__g|=4;try{if((o=(i=n.constructor)&&i.getDerivedStateFromError)&&n.setState(i.getDerivedStateFromError(a)),n.componentDidCatch&&(n.componentDidCatch(a,s||{}),o=1),o&&8&n.__g)return void(n.__g|=2)}catch(l){a=l}}throw ta=0,a}},lt=0,Ra=function(a){return a!=null&&a.constructor===Ue},$e.prototype.setState=function(a,e){var t=this.__s;t&&t!=this.state||(t=this.__s=xe({},this.state)),typeof a=="function"&&(a=a(xe({},t),this.props)),a&&(xe(t,a),this.__v&&(e&&this.__k.push(e),ot(this)))},$e.prototype.forceUpdate=function(a){this.__v&&(this.__g|=4,a&&this.__h.push(a),ot(this))},$e.prototype.render=Se,ye=[],ta=0,ct=function(a,e){return a.__v.__b-e.__v.__b},ea=Symbol(),dt=/(PointerCapture)$|Capture$/i,Da=0,Pa={},Hs=0;var $t=function(a,e,t,s){var n;e[0]=0;for(var i=1;i<e.length;i++){var o=e[i++],l=e[i]?(e[0]|=o?1:2,t[e[i++]]):e[++i];o===3?s[0]=l:o===4?s[1]=Object.assign(s[1]||{},l):o===5?(s[1]=s[1]||{})[e[++i]]=l:o===6?s[1][e[++i]]+=l+"":o?(n=a.apply(l,$t(a,l,t,["",null])),s.push(n),l[0]?e[0]|=2:(e[i-2]=0,e[i]=n)):s.push(l)}return s},yt=new Map;function qa(a){var e=yt.get(this);return e||(e=new Map,yt.set(this,e)),(e=$t(this,e.get(a)||(e.set(a,e=function(t){for(var s,n,i=1,o="",l="",c=[0],p=function(b){i===1&&(b||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,b,o):i===3&&(b||o)?(c.push(3,b,o),i=2):i===2&&o==="..."&&b?c.push(4,b,0):i===2&&o&&!b?c.push(5,0,!0,o):i>=5&&((o||!b&&i===5)&&(c.push(i,0,o,n),i=6),b&&(c.push(i,b,0,n),i=6)),o=""},d=0;d<t.length;d++){d&&(i===1&&p(),p(d));for(var f=0;f<t[d].length;f++)s=t[d][f],i===1?s==="<"?(p(),c=[c],i=3):o+=s:i===4?o==="--"&&s===">"?(i=1,o=""):o=s+o[0]:l?s===l?l="":o+=s:s==='"'||s==="'"?l=s:s===">"?(p(),i=1):i&&(s==="="?(i=5,n=o,o=""):s==="/"&&(i<5||t[d][f+1]===">")?(p(),i===3&&(c=c[0]),i=c,(c=c[0]).push(2,0,i),i=0):s===" "||s==="\t"||s===`
`||s==="\r"?(p(),i=2):o+=s),i===3&&o==="!--"&&(i=4,c=c[0])}return p(),c}(a)),e),arguments,[])).length>1?e:e[0]}var r=qa.bind(Fe);var Tt,Me,gt,Xs=Object.is,bt=0,Mt=[],oa=[],V=I,{__r:_t,diffed:kt,__c:xt,unmount:wt}=V;function Zs(a){var e=Tt++;V.__h&&V.__h(Me,e,bt||a),bt=0;var t=Me.__H||(Me.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function Na(a,e){var t=Zs(7);return tn(t.__H,e)&&(t.__=a(),t.__H=e),t.__}function Pt(a){for(var e,t=[],s=function(){try{He(e)}catch(n){a?V.__e(n,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw n},t.push(e))}};e=oa.shift();)s();oa=t}function en(){var a;do for(Pt(1);a=Mt.shift();){var e=a.__H;if(a.__P&&e)try{e.__h.some(He),e.__h.some(La),e.__h=[]}catch(t){e.__h=[],V.__e(t,a.__v)}}while(oa.length)}V.__k=Pt,V.__r=function(a){_t&&_t(a);var e=a.__c,t=e.__H;t&&(Me==e?e.__h=[]:(t.__h.some(He),t.__h.some(La)),t.__h=[],t.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),Me=e,Tt=0},V.diffed=function(a){kt&&kt(a);var e=a.__c;e&&e.__H&&(e.__H.__h.length&&Ct(Mt.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Me=null},V.__c=function(a,e){e.some(function(t){try{t.__h.some(He),t.__h=t.__h.filter(function(s){return!s.__||La(s)})}catch(s){t.__h=[function(){throw s}]}}),xt&&xt(a,e)},V.unmount=function(a){wt&&wt(a);var e,t,s=a.__c;s&&s.__H&&(s.__H.__.some(function(n){try{if(n.__P&&n.__c){if(t===void 0){for(t=a.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}n.__P=t,Ct(oa.push(n))}else He(n)}catch(i){e=i}}),s.__H=void 0,e&&V.__e(e,s.__v))};var St=typeof requestAnimationFrame=="function";function an(a){var e=function(){clearTimeout(t),St&&cancelAnimationFrame(s),setTimeout(a)},t=setTimeout(e,35),s=St&&requestAnimationFrame(e)}function Ct(a){a!=1&&gt==V.requestAnimationFrame||((gt=V.requestAnimationFrame)||an)(en)}function He(a){var e=a.__c;typeof e=="function"&&(a.__c=void 0,e())}function La(a){a.__c=a.__()}function tn(a,e){return!a||a.length!=e.length||e.some(function(t,s){return!Xs(t,a[s])})}var sn=Symbol.for("preact-signals");function da(){if(!(ue>1)){var a,e=!1;(function(){var n=la;la=void 0;while(n!==void 0){var i=n.S;if(i.v===n.v){for(var o=i.t;o!==void 0;o=o.x)if(o.i===n.i)o.i=i.i}n=n.o}})();while(Ge!==void 0){var t=Ge;Ge=void 0,ra++;while(t!==void 0){var s=t.u;if(t.u=void 0,t.f&=-3,!(8&t.f)&&Dt(t))try{t.c()}catch(n){if(!e)a=n,e=!0}t=s}}if(ra=0,ue--,e)throw a}else ue--}function Oa(a){if(ue>0)return a();Ba=++nn,ue++;try{return a()}finally{da()}}var Ve,q=void 0;function Ke(a){var e=q,t=Ve;q=void 0,Ve=void 0;try{return a()}finally{q=e,Ve=t}}var Ge=void 0,ue=0,ra=0,nn=0,Ba=0,la=void 0,ca=0;function Rt(a){if(q!==void 0){var e=a.n;if(e===void 0||e.t!==q){if(e={i:0,S:a,p:q.s,n:void 0,t:q,e:void 0,x:void 0,r:e},q.s!==void 0)q.s.n=e;if(q.s=e,a.n=e,32&q.f)a.S(e);return e}else if(e.i===-1){if(e.i=0,e.n!==void 0){if(e.n.p=e.p,e.p!==void 0)e.p.n=e.n;e.p=q.s,e.n=void 0,q.s.n=e,q.s=e}return e}}}function j(a,e){this.v=a,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=e==null?void 0:e.watched,this.Z=e==null?void 0:e.unwatched,this.name=e==null?void 0:e.name}j.prototype.brand=sn;j.prototype.h=function(){return!0};j.prototype.S=function(a){var e=this,t=this.t;if(t!==a&&a.e===void 0)if(a.x=t,this.t=a,t!==void 0)t.e=a;else Ke(function(){var s;(s=e.W)==null||s.call(e)})};j.prototype.U=function(a){var e=this;if(this.t!==void 0){var{e:t,x:s}=a;if(t!==void 0)t.x=s,a.e=void 0;if(s!==void 0)s.e=t,a.x=void 0;if(a===this.t){if(this.t=s,s===void 0)Ke(function(){var n;(n=e.Z)==null||n.call(e)})}}};j.prototype.subscribe=function(a){var e=this;return te(function(){var t=e.value;Ke(function(){return a(t)})},{name:"sub"})};j.prototype.valueOf=function(){return this.value};j.prototype.toString=function(){return this.value+""};j.prototype.toJSON=function(){return this.value};j.prototype.peek=function(){var a=this;return Ke(function(){return a.value})};Object.defineProperty(j.prototype,"value",{get:function(){var a=Rt(this);if(a!==void 0)a.i=this.i;return this.v},set:function(a){if(a!==this.v){if(ra>100)throw Error("Cycle detected");(function(t){if(ue!==0&&ra===0){if(t.l!==Ba)t.l=Ba,la={S:t,v:t.v,i:t.i,o:la}}})(this),this.v=a,this.i++,ca++,ue++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{da()}}}});function g(a,e){return new j(a,e)}function Dt(a){for(var e=a.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function At(a){for(var e=a.s;e!==void 0;e=e.n){var t=e.S.n;if(t!==void 0)e.r=t;if(e.S.n=e,e.i=-1,e.n===void 0){a.s=e;break}}}function It(a){var e=a.s,t=void 0;while(e!==void 0){var s=e.p;if(e.i===-1){if(e.S.U(e),s!==void 0)s.n=e.n;if(e.n!==void 0)e.n.p=s}else t=e;if(e.S.n=e.r,e.r!==void 0)e.r=void 0;e=s}a.s=t}function Ce(a,e){j.call(this,void 0,e),this.x=a,this.s=void 0,this.g=ca-1,this.f=4}Ce.prototype=new j;Ce.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32)return!0;if(this.f&=-5,this.g===ca)return!0;if(this.g=ca,this.f|=1,this.i>0&&!Dt(this))return this.f&=-2,!0;var a=q;try{At(this),q=this;var e=this.x();if(16&this.f||this.v!==e||this.i===0)this.v=e,this.f&=-17,this.i++}catch(t){this.v=t,this.f|=16,this.i++}return q=a,It(this),this.f&=-2,!0};Ce.prototype.S=function(a){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}j.prototype.S.call(this,a)};Ce.prototype.U=function(a){if(this.t!==void 0){if(j.prototype.U.call(this,a),this.t===void 0){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}}};Ce.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var a=this.t;a!==void 0;a=a.x)a.t.N()}};Object.defineProperty(Ce.prototype,"value",{get:function(){if(1&this.f)throw Error("Cycle detected");var a=Rt(this);if(this.h(),a!==void 0)a.i=this.i;if(16&this.f)throw this.v;return this.v}});function Pe(a,e){return new Ce(a,e)}function Et(a){var e=a.j;if(a.j=void 0,typeof e=="function"){ue++;var t=q;q=void 0;try{e()}catch(s){throw a.f&=-2,a.f|=8,ja(a),s}finally{q=t,da()}}}function ja(a){for(var e=a.s;e!==void 0;e=e.n)e.S.U(e);a.x=void 0,a.s=void 0,Et(a)}function on(a){if(q!==this)throw Error("Out-of-order effect");It(this),q=a,this.f&=-2;try{if(8&this.f)ja(this)}finally{da()}}function Re(a,e){if(this.x=a,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=e==null?void 0:e.name,Ve)Ve.push(this)}Re.prototype.c=function(){var a=this.S();try{if(8&this.f)return;if(this.x===void 0)return;var e=this.x();if(typeof e=="function")this.j=e}finally{a()}};Re.prototype.S=function(){if(1&this.f)throw Error("Cycle detected");this.f|=1,this.f&=-9,Et(this),At(this),ue++;var a=q;return q=this,on.bind(this,a)};Re.prototype.N=function(){if(!(2&this.f))this.f|=2,this.u=Ge,Ge=this};Re.prototype.d=function(){if(this.f|=8,!(1&this.f))ja(this)};Re.prototype.dispose=function(){this.d()};function te(a,e){var t=new Re(a,e);try{t.c()}catch(n){throw t.d(),n}var s=t.d.bind(t);return s[Symbol.dispose]=s,s}var zt,pa,ua,rn=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__;var qt=[];te(function(){zt=this.N})();function De(a,e){I[a]=e.bind(null,I[a]||function(){})}function Qe(a){if(ua){var e=ua;ua=void 0,e()}ua=a&&a.S()}function Lt(a){var e=this,t=a.data,s=cn(t);s.name="ReactiveDom",s.value=t;var n=Na(function(){var l=e,c=e.__v;while(c=c.__)if(c.__c){c.__c.__$f|=4;break}var p=Pe(function(){var u=s.value.value;return u===0?0:u===!0?"":u||""}),d=Pe(function(){return!Array.isArray(p.value)&&!Ra(p.value)}),f=te(function(){if(this.N=Nt,d.value){var u=p.value;if(l.__v&&l.__v.__e&&l.__v.__e.nodeType===3)l.__v.__e.data=u}}),b=e.__$u.d;return e.__$u.d=function(){f(),b.call(this)},[d,p]},[]),i=n[0],o=n[1];return i.value?o.peek():o.value}Lt.displayName="ReactiveTextNode";Object.defineProperties(j.prototype,{constructor:{configurable:!0,value:Fe(Se,null).constructor},type:{configurable:!0,value:Lt},props:{configurable:!0,get:function(){var a=this;return{data:{get value(){return a.value}}}}},__b:{configurable:!0,value:1}});De("__b",function(a,e){if(Qe(),pa=void 0,typeof e.type=="string"){var t,s=e.props;for(var n in s)if(n!=="children"){var i=s[n];if(i instanceof j){if(!t)e.__np=t={};t[n]=i,s[n]=i.peek()}}}a(e)});De("__r",function(a,e){if(a(e),e.type!==Se){Qe();var t,s=e.__c;if(s){if(s.__$f&=-2,(t=s.__$u)===void 0)s.__$u=t=function(n,i){var o;return te(function(){o=this},{name:i}),o.c=n,o}(function(n){return function(){var i;if(rn)(i=this.y)==null||i.call(this);n.__$f|=1,n.setState({})}}(s),typeof e.type=="function"?e.type.displayName||e.type.name:"")}pa=s,Qe(t)}});De("__e",function(a,e,t,s){Qe(),pa=void 0,a(e,t,s)});De("diffed",function(a,e){Qe(),pa=void 0;var t;if(typeof e.type=="string"&&(t=e.__e)){var{__np:s,props:n}=e,i=t.U;if(i)for(var o in i){var l=i[o];if(!(l===void 0||s&&(o in s)))l.d(),i[o]=void 0}if(s){if(!i)i={},t.U=i;for(var c in s){var p=i[c],d=s[c];if(p===void 0)p=ln(t,c,d,n),i[c]=p;else p.o(d,n)}}}a(e)});function ln(a,e,t,s){var n=e in a&&a.ownerSVGElement===void 0,i=g(t);return{o:function(o,l){i.value=o,s=l},d:te(function(){this.N=Nt;var o=i.value.value;if(s[e]!==o)if(s[e]=o,n)a[e]=o;else if(o!=null&&(o!==!1||e[4]==="-"))a.setAttribute(e,o);else a.removeAttribute(e)})}}De("unmount",function(a,e){if(typeof e.type=="string"){var t=e.__e;if(t){var s=t.U;if(s){t.U=void 0;for(var n in s){var i=s[n];if(i)i.d()}}}var o=e.__np;if(o){var l=e.props;for(var c in o)l[c]=o[c]}e.__np=void 0}else{var p=e.__c;if(p){p.__$f|=8;var d=p.__$u;if(d)p.__$u=void 0,d.d()}}a(e)});De("__h",function(a,e,t,s){if(s<3)e.__$f|=2;a(e,t,s)});$e.prototype.shouldComponentUpdate=function(a,e){if(this.__R)return!0;var t=this.__$u,s=t&&t.s!==void 0;for(var n in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var i=2&this.__$f;if(!(s||i||4&this.__$f))return!0;if(1&this.__$f)return!0}else{if(!(s||4&this.__$f))return!0;if(3&this.__$f)return!0}for(var o in a)if(o!=="__source"&&a[o]!==this.props[o])return!0;for(var l in this.props)if(!(l in a))return!0;return!1};function cn(a,e){return Na(function(){return g(a,e)},[])}var dn=function(a){queueMicrotask(function(){queueMicrotask(a)})};function un(){Oa(function(){var a;while(a=qt.shift())zt.call(a)})}function Nt(){if(qt.push(this)===1)(I.requestAnimationFrame||dn)(un)}var Wa={home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',square:'<rect x="4" y="4" width="16" height="16" rx="3"/>',letter:'<path d="M4 20 12 4l8 16"/><path d="M8.5 14h7"/>',headphones:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',pen:'<path d="m16 3 5 5-9.5 9.5L7 19l1.5-4.5z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',flag:'<path d="M5 21V4h13l-2.5 4.5L18 13H5"/>',check:'<path d="m4 12.5 5 5L20 6.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chevronRight:'<path d="m9 5 7 7-7 7"/>',chevronLeft:'<path d="m15 5-7 7 7 7"/>',chevronDown:'<path d="m5 9 7 7 7-7"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.1 2.1M19.1 4.9 16.9 7.1M7.1 16.9 4.9 19.1"/>',download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 21h16"/>',upload:'<path d="M12 21V9m0 0 4 4M12 9 8 13"/><path d="M4 3h16"/>',database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',shield:'<path d="M12 3 4 6v6c0 5 3.4 7.7 8 9 4.6-1.3 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',sparkles:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2"/>',warn:'<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17.5v.5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 8v.5M12 11v6"/>',keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.5M9 10h.5M12 10h.5M15 10h.5M18 10h.5M6 14h12"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',pause:'<path d="M7 4v16M17 4v16"/>',edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="m13 7 4 4"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',external:'<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v6H4V6h6"/>',brain:'<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5.5A3 3 0 0 0 6 17a3 3 0 0 0 3 3 2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5.5A3 3 0 0 1 18 17a3 3 0 0 1-3 3 2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'};var pn=(a,e)=>a===null||a===void 0?e:a,w=({name:a,size:e=20,label:t})=>r`
  <svg width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden=${t?void 0:"true"} role=${t?"img":void 0} aria-label=${t}
    dangerouslySetInnerHTML=${{__html:Wa[a]||Wa.square}}></svg>`,v=({variant:a="subtle",size:e="md",loading:t,disabled:s,icon:n,children:i,...o})=>r`
  <button class=${["btn",`btn-${a}`,e==="sm"?"btn-sm":"",e==="lg"?"btn-lg":"",t?"loading":""].join(" ")}
    disabled=${s||t} aria-busy=${t?"true":"false"} ...${o}>
    ${n?w({name:n,size:e==="sm"?14:16}):null}${i}
  </button>`,Bt=({name:a,label:e,size:t=18,...s})=>r`
  <button class="icon-btn" aria-label=${e} title=${e} ...${s}>${w({name:a,size:t})}</button>`,y=({variant:a="",children:e,...t})=>r`
  <span class=${["badge",a?`badge-${a}`:""].join(" ")} ...${t}>${e}</span>`,Ye={"not-started":"",learned:"accent",practised:"warning",mastered:"success",proven:"success",needs:"danger",uncertain:"warning",missed:"danger",completed:"success"},se=({value:a,max:e=100,variant:t=""})=>r`
  <div class=${["progress",t].join(" ")} role="progressbar" aria-valuenow=${Math.round(a)} aria-valuemin="0" aria-valuemax=${e}>
    <span style=${"width:"+Math.max(0,Math.min(100,a/e*100))+"%"}></span>
  </div>`,_=({pad:a=!0,children:e,...t})=>r`<div class="card ${a?"card-pad":""}" ...${t}>${e}</div>`;var P=({label:a,value:e,unit:t,delta:s,icon:n,empty:i})=>r`
  <div class="card stat">
    ${n?r`<div class="row muted">${w({name:n,size:16})}</div>`:null}
    <span class="kicker">${a}</span>
    <b class="num">${i?"—":e}${t?r`<span class="xs muted"> ${t}</span>`:null}</b>
    ${s!==void 0?r`<span class="delta">${s}</span>`:null}
  </div>`,Ot=({tabs:a,active:e,onSelect:t})=>r`
  <div class="tabs" role="tablist">
    ${a.map((s)=>r`
      <button class="tab" role="tab" aria-selected=${String(e===s.id)} onClick=${()=>t(s.id)}>${s.label}</button>`)}
  </div>`,va=()=>r`<span class="spin" role="status" aria-label="Loading"></span>`,A=({lines:a=3})=>r`<div aria-hidden="true">${Array.from({length:a},()=>r`<div class="skeleton" style=${"height:14px;margin:8px 0"}>·</div>`)}</div>`,S=({icon:a="info",title:e,body:t,action:s})=>r`
  <div class="empty">
    ${w({name:a,size:28})}
    <b>${e}</b>
    ${t?r`<p class="small">${t}</p>`:null}
    ${s||null}
  </div>`,Q=({label:a,help:e,error:t,children:s})=>r`
  <div class="field">
    ${a?r`<label>${a}</label>`:null}
    ${s}
    ${e&&!t?r`<span class="help">${e}</span>`:null}
    ${t?r`<span class="error" role="alert">${t}</span>`:null}
  </div>`,B=(a)=>r`<input class="input" ...${a} />`;var ne=({options:a,...e})=>r`
  <select class="select" ...${e}>
    ${a.map((t)=>r`<option value=${t.value} selected=${t.value===e.value?!0:void 0}>${t.label}</option>`)}
  </select>`;var jt=({value:a,onInput:e,placeholder:t,...s})=>r`
  <div class="search">
    <span class="search-icon">${w({name:"search",size:14})}</span>
    <input class="input" type="search" value=${a} placeholder=${t||"Search…"} onInput=${(n)=>e(n.target.value)} ...${s} />
  </div>`,pe=({columns:a,rows:e,rowKey:t,empty:s})=>r`
  ${e.length===0&&s?s:r`
  <div class="table-wrap"><table class="data">
    <thead><tr>${a.map((n)=>r`<th class=${n.sortable?"sortable":""} style=${n.align?"text-align:"+n.align:""} title=${n.sortable?"Sort":void 0}>${n.title}</th>`)}</tr></thead>
    <tbody>${e.map((n,i)=>r`<tr>${a.map((o)=>r`<td class=${o.mono?"mono":""}>${o.render?o.render(n,i):pn(n[o.key],"—")}</td>`)}</tr>`)}</tbody>
  </table></div>`}`,Xe=({page:a,pages:e,total:t,onPage:s})=>r`
  <nav class="pagination" aria-label="Pagination">
    <button class="icon-btn" aria-label="Previous page" disabled=${a<=1} onClick=${()=>s(a-1)}>${w({name:"chevronLeft",size:16})}</button>
    <span class="num">${t===0?0:(a-1)*1+1}–${Math.min(a*1,e)} / ${e} pages · ${t}</span>
    <button class="icon-btn" aria-label="Next page" disabled=${a>=e} onClick=${()=>s(a+1)}>${w({name:"chevronRight",size:16})}</button>
  </nav>`,Wt=(a)=>{if(!a)return;a.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")[0]?.focus()},ma=({open:a,title:e,onClose:t,children:s,footer:n,width:i})=>a?r`
  <div class="overlay-scrim" role="presentation" onClick=${(o)=>{if(o.target===o.currentTarget)t()}}>
    <div class="dialog" role="dialog" aria-modal="true" aria-label=${e} ref=${Wt} style=${i?"width:min("+i+",100%)":""}>
      <div class="dialog-head"><h2>${e}</h2>${Bt({name:"x",label:"Close",onClick:t})}</div>
      <div class="dialog-body">${s}</div>
      ${n?r`<div class="dialog-foot">${n}</div>`:null}
    </div>
  </div>`:null,Ut=({open:a,title:e,onClose:t,children:s})=>a?r`
  <div class="drawer-scrim" role="presentation" onClick=${t}></div>
  <aside class="drawer" role="dialog" aria-modal="true" aria-label=${e} ref=${Wt}>
    <div class="drawer-head"><h3>${e}</h3>${Bt({name:"x",label:"Close",onClick:t})}</div>
    <div class="drawer-body">${s}</div>
  </aside>`:null,Je=g([]),vn=0;function k(a,e="ok"){let t=++vn;Je.value=[...Je.value,{id:t,text:a,kind:e}],setTimeout(()=>{Je.value=Je.value.filter((s)=>s.id!==t)},3600)}var Ft=()=>r`<div class="toast-root" aria-live="polite" aria-atomic="true">
  ${Je.value.map((a)=>r`<div class=${["toast",a.kind].join(" ")} key=${a.id}>${a.text}</div>`)}
</div>`,Ht=({onClick:a,active:e})=>r`
  <button class="btn btn-subtle andon-btn" aria-label=${e?"Recovery mode is active":"Stop the line — recovery mode"}
    title=${e?"Recovery mode is active":"Stop the line"} onClick=${a}>
    ${w({name:e?"play":"stop",size:16})}
    <span class="andon-label">${e?"Recovery mode":"Andon · stop the line"}</span>
  </button>`,Vt=({reason:a,onClear:e})=>r`
  <div class="recovery-banner" role="status" aria-live="polite">
    <div class="row" style=${"gap:var(--sp-2);align-items:center"}>
      ${w({name:"alertCircle",size:18,label:"Recovery mode"})}
      <div style=${"flex:1;min-width:0"}>
        <div class="kicker" style=${"text-transform:none;font-weight:600"}>Recovery mode</div>
        <div class="small">${a||"The line is stopped. Protected core takes priority; everything else is deferred."}</div>
      </div>
      ${e?r`<button class="btn btn-sm" onClick=${e}>Resume normal plan</button>`:null}
    </div>
  </div>`;var ha=({series:a,labels:e,width:t=560,height:s=180,yMax:n})=>{let i=e.length;if(!i)return S({title:"No data yet",body:"Charts appear after your first attempts."});let o=n||Math.max(1,...a.flatMap((p)=>p.map((d)=>d||0))),l=(p)=>p/Math.max(1,i-1)*(t-40)+30,c=(p)=>s-24-(p||0)/o*(s-40);return r`<svg class="chart" viewBox=${"0 0 "+t+" "+s} role="img" aria-label="Line chart">
    ${[0,0.5,1].map((p)=>r`<line class="grid-line" x1="30" x2=${t-10} y1=${s-24-p*(s-40)} y2=${s-24-p*(s-40)} />`)}
    ${a.map((p,d)=>r`<polyline class="series" style=${"stroke:var(--chart-"+(d%6+1)+")"} points=${p.map((f,b)=>l(b)+","+c(f)).join(" ")} />`)}
    ${a.length===1?a[0].map((p,d)=>r`<circle cx=${l(d)} cy=${c(p)} r="2.5" style=${"fill:var(--accent)"} />`):null}
    ${e.map((p,d)=>(i<=14||d%Math.ceil(i/8)===0)&&d>0?r`<text x=${l(d)} y=${s-8} text-anchor="middle">${p}</text>`:null)}
  </svg>`},Ua=({values:a,labels:e,width:t=560,height:s=180,color:n=1})=>{let i=a.length;if(!i)return S({title:"No data yet"});let o=Math.max(1,...a),l=(t-40)/i,c=(p)=>s-24-p/o*(s-40);return r`<svg class="chart" viewBox=${"0 0 "+t+" "+s} role="img" aria-label="Bar chart">
    ${a.map((p,d)=>r`<rect class="bar" x=${20+d*l+l*0.15} y=${c(p)} width=${l*0.7} height=${Math.max(1,s-24-c(p))} style=${"fill:var(--chart-"+n+")"} />`)}
    ${e.map((p,d)=>i<=12||d%Math.ceil(i/8)===0?r`<text x=${20+d*l+l/2} y=${s-8} text-anchor="middle">${p}</text>`:null)}
  </svg>`};var Fa={offline:!1};async function fa(a,e="GET",t){try{let s=await fetch(a,{method:e,headers:t===void 0?void 0:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),i=(s.headers.get("content-type")||"").includes("json")?await s.json().catch(()=>({})):await s.text();if(!s.ok){let o=i&&i.error||`Request failed (${s.status})`;if(s.status>=500)throw Fa.offline=!0,Error(o);if(s.status>=400&&s.status<500)k(o,"err");let l=Error(o);throw l.status=s.status,l}return Fa.offline=!1,i}catch(s){if(s instanceof TypeError)Fa.offline=!0,k("Cannot reach the local Rainforce server.","err");throw s}}var M=(a)=>fa(a),R=(a,e)=>fa(a,"POST",e);var Gt=(a,e)=>fa(a,"PUT",e),Kt=(a)=>fa(a,"DELETE");function ya(a,e,t="application/json"){let s=new Blob([e],{type:`${t}; charset=utf-8`}),n=URL.createObjectURL(s),i=document.createElement("a");i.href=n,i.download=a,i.click(),setTimeout(()=>URL.revokeObjectURL(n),4000)}var U=g(null),Ae=g(!1),G=g("idle"),Ie=g("system"),J=g("/"),ge=g(!1);async function ie(){try{U.value=await M("/api/bootstrap"),Ae.value=!0,Ie.value=U.value?.settings?.theme||"system",Qt()}catch{Ae.value=!1}}function Qt(){let a=Ie.value,e=a==="dark"||a==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",e?"dark":"light"),document.documentElement.setAttribute("data-density",U.value?.settings?.density||"standard"),document.documentElement.setAttribute("data-text",U.value?.settings?.text_size==="large"?"large":"standard")}async function $a(a){Ie.value=a,Qt(),await mn({theme:a})}async function mn(a){G.value="saving";try{await hn(a),G.value="saved",setTimeout(()=>{if(G.value==="saved")G.value="idle"},1800)}catch{G.value="failed"}}var hn=async(a)=>{if(!(await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(a)})).ok)throw Error("Settings update failed")};function Y(){G.value="saving"}function X(){G.value="saved",setTimeout(()=>{if(G.value==="saved")G.value="idle"},1800)}function Z(){G.value="failed"}function Jt(){R("/api/state/route",{route:J.value,selectedDay:U.value?.state?.selected_day??2,anchor:null}).catch(()=>{})}var ui=Pe(()=>U.value?.counters??null);var fn=[{from:"/home",to:"/",match:"exact"},{from:"/math",to:"/sat/math",match:"exact"},{from:"/reading",to:"/sat/reading-writing",match:"exact"},{from:"/math/",to:"/sat/topic/",match:"legacyTopic"},{from:"/reading/",to:"/sat/topic/",match:"legacyTopic"},{from:"/desmos",to:"/sat/desmos",match:"exact"},{from:"/desmos/",to:"/sat/desmos/",match:"prefix"},{from:"/vocabulary",to:"/revision/vocabulary",match:"exact"},{from:"/vocabulary/day-",to:"/revision/vocabulary?day=",match:"legacyVocab"},{from:"/mocks",to:"/analytics/mocks",match:"exact"},{from:"/mocks/day-",to:"/analytics/mocks",match:"dropSuffix"}];function Yt(a,e=""){for(let t of fn){if(t.match==="exact"&&a===t.from)return t.to+(e||"");if(t.match==="prefix"&&a.startsWith(t.from)&&a!==t.from)return t.to+a.slice(t.from.length);if(t.match==="dropSuffix"&&a.startsWith(t.from))return t.to+(e||"");if(t.match==="legacyTopic"&&a.startsWith(t.from)){let s=a.split("/").filter(Boolean);if(s.length===4)return`/sat/topic/${s[2]}/${s[3]}`+(e||"");continue}if(t.match==="legacyVocab"&&a.startsWith("/vocabulary/day-"))return`/revision/vocabulary?day=${a.slice(16)}`+(e&&!e.startsWith("?")?`&${e.slice(1)}`:e||"")}if(/^\/task\/[^/]+$/.test(a))return"/plan"+(e||"");return null}var Xt=[];function Zt(a,e,t,s){Xt.push({path:a,title:e,render:t,sub:s})}function yn(a,e){let t=a.split("/").filter(Boolean),s=e.split("/").filter(Boolean);if(t.length!==s.length)return null;let n={};for(let i=0;i<t.length;i++){if(t[i].startsWith(":")){n[t[i].slice(1)]=decodeURIComponent(s[i]);continue}if(t[i]!==s[i])return null}return n}function h(a,e=!1){if(e)history.replaceState(null,"",a);else history.pushState(null,"",a);J.value=a,ge.value=!1,Jt(),window.scrollTo({top:0})}function es(a){let e=Yt(a,location.search||"");if(e&&e!==a)return{redirect:e};for(let t of Xt){let s=yn(t.path,a);if(s)return{def:t,params:s}}return null}function as(){window.addEventListener("popstate",()=>{J.value=location.pathname}),document.addEventListener("click",(a)=>{let e=a.target?.closest?.("a");if(!e)return;let t=e.getAttribute("href");if(!t||!t.startsWith("/")||t.startsWith("//"))return;if(e.hasAttribute("download")||e.getAttribute("target")==="_blank")return;a.preventDefault(),h(t)})}var ga="2.1.3";var ts=[{group:"Workspace",items:[{path:"/",label:"Overview",icon:"home"},{path:"/plan",label:"Plan",icon:"calendar"}]},{group:"SAT",items:[{path:"/sat",label:"SAT Workspace",icon:"target"},{path:"/sat/math",label:"Math",icon:"square"},{path:"/sat/reading-writing",label:"Reading & Writing",icon:"book"},{path:"/sat/desmos",label:"Desmos mini-course",icon:"chart"},{path:"/sat/progress",label:"SAT Progress",icon:"layers"}]},{group:"IELTS",items:[{path:"/ielts",label:"IELTS Workspace",icon:"globe"},{path:"/ielts/assessments",label:"Assessments",icon:"pen"},{path:"/ielts/progress",label:"IELTS Progress",icon:"layers"}]},{group:"Shared",items:[{path:"/practice",label:"Practice",icon:"brain"},{path:"/practice/exam",label:"Examination Center",icon:"clock"},{path:"/revision",label:"Revision",icon:"refresh"},{path:"/revision/vocabulary",label:"Vocabulary Deck",icon:"letter"},{path:"/revision/mistakes",label:"Mistake Library",icon:"warn"},{path:"/analytics",label:"Analytics",icon:"chart"},{path:"/resources",label:"Resources",icon:"list"}]},{group:"System",items:[{path:"/data",label:"Data",icon:"database"},{path:"/settings",label:"Settings",icon:"settings"}]}],re=g(!1),Ha=g(""),Ee=g([]);function Va(){let a=[];for(let e of ts)for(let t of e.items)a.push({label:t.label,kicker:"Page",run:()=>h(t.path)});a.push({label:"Start exam module",kicker:"Action",run:()=>h("/practice/exam")},{label:"Review due vocabulary",kicker:"Action",run:()=>h("/revision/vocabulary?due=true")},{label:"Mistake library",kicker:"Action",run:()=>h("/revision/mistakes")},{label:"Export backup",kicker:"Action",run:()=>h("/data")},{label:"Data inspection",kicker:"Action",run:()=>h("/data/inspect")},{label:"Settings",kicker:"Action",run:()=>h("/settings")}),M("/api/sat/topics").then((e)=>{for(let t of e.topics||[])a.push({label:t.title,kicker:`SAT · ${t.domain}`,run:()=>h(`/sat/topic/${t.id}/foundation`)});Ee.value=a}).catch(()=>{Ee.value=a}),M("/api/revision/vocabulary?pageSize=100").then((e)=>{for(let t of e.items||[])a.push({label:t.word,kicker:"Vocabulary",run:()=>h("/revision/vocabulary")});Ee.value=a}).catch(()=>{}),Ee.value=a}var $n=()=>{let a=Ha.value.toLowerCase().trim();if(!a)return Ee.value.slice(0,30);return Ee.value.filter((e)=>e.label.toLowerCase().includes(a)||e.kicker.toLowerCase().includes(a)).slice(0,30)};function gn(){if(!re.value)return null;let a=$n();return r`<div class="palette-scrim" role="presentation" onClick=${(e)=>{if(e.target===e.currentTarget)re.value=!1}}>
    <div class="palette" onKeyDown=${(e)=>{if(e.key==="Escape")re.value=!1}}>
      <input placeholder="Search pages, topics, words, actions…" value=${Ha.value}
        onInput=${(e)=>Ha.value=e.target.value}
        onKeyDown=${(e)=>{if(e.key==="Enter"&&a[0])a[0].run(),re.value=!1}} autoFocus />
      <div class="palette-list" role="listbox">
        ${a.map((e,t)=>r`<button class="palette-item" role="option" aria-selected=${t===0}
          onClick=${()=>{e.run(),re.value=!1}}>${w({name:"chevronRight",size:14})}<span>${e.label}</span><span class="kicker">${e.kicker}</span></button>`)}
        ${a.length===0?r`<div class="empty" style=${"padding:16px"}><span class="small muted">No matches.</span></div>`:null}
      </div>
    </div>
  </div>`}function ss({page:a}){let e=(s)=>s==="/"?J.value==="/":J.value===s||J.value.startsWith(s+"/")||s==="/sat"&&J.value.startsWith("/sat/"),t=Ie.value!=="light";return r`<div class=${["app",ge.value?"nav-open":""].join(" ")}>
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div>
      ${ts.map((s)=>r`
        <div class="nav-group">
          <div class="nav-group-label">${s.group}</div>
          ${s.items.map((n)=>r`
            <button class="nav-item" aria-current=${e(n.path)?"page":void 0} onClick=${()=>h(n.path)}>
              ${w({name:n.icon,size:16})}<span class="nav-label">${n.label}</span>
            </button>`)}
        </div>`)}
      <div style=${"margin-top:auto"} class="row small muted">
        <span>v${ga} · local-first</span>
      </div>
    </aside>
    ${ge.value?r`<button class="nav-scrim" aria-label="Close navigation" onClick=${()=>ge.value=!1}></button>`:null}
    <div class="main">
      <header class="topbar">
        <button class="icon-btn" aria-label="Toggle navigation" onClick=${()=>ge.value=!ge.value}>${w({name:"menu",size:18})}</button>
        <div>
          <h1>${a?.title||"Rainforce"}</h1>
          ${a?.sub?r`<div class="sub">${a.sub}</div>`:null}
        </div>
        <div class="topbar-actions">
          <span class=${"save-state "+(G.value==="saving"?"saving":G.value==="failed"?"failed":"")} role="status">
            <span class="save-dot"></span>${G.value==="saving"?"Saving…":G.value==="failed"?"Save failed":"All changes saved"}
          </span>
          <button class="icon-btn" aria-label="Search (Ctrl+K)" onClick=${()=>{Va(),re.value=!0}}>${w({name:"search",size:16})}</button>
          <button class="icon-btn" aria-label="Toggle theme" onClick=${()=>$a(t?"light":"dark")}>${w({name:t?"sun":"moon",size:16})}</button>
        </div>
      </header>
      ${G.value==="failed"?r`<div class="banner offline" style=${"margin:12px 24px"}>${w({name:"warn",size:16})} Some changes could not be saved. Your latest actions may not have persisted.</div>`:null}
      <main class="content" id="main">
        ${Ae.value?a?.content:r`<div class="stack">${va()}<span class="muted small">Opening Rainforce…</span></div>`}
      </main>
    </div>
    ${gn()}
    ${Ft()}
  </div>`}function ns(){document.addEventListener("keydown",(a)=>{if((a.ctrlKey||a.metaKey)&&a.key.toLowerCase()==="k")a.preventDefault(),Va(),re.value=!re.value;if(a.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName||""))a.preventDefault(),Va(),re.value=!0;if(a.key==="Escape")re.value=!1}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(Ie.value==="system")document.documentElement.setAttribute("data-theme",window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})}var ze=new Map,is="",bn=64;te(()=>{let a=J.value;if(a!==is){is=a;for(let e of ze.values())e.stale=!0}});function L(a,e){let t=ze.get(a);if(!t){let s=g({loading:!0,data:null,error:null}),n=async()=>{try{await e(s)}catch(i){s.value={loading:!1,data:null,error:i?.message||"Failed to load"}}};if(t={s,run:n,stale:!1},ze.size>bn)ze.clear();ze.set(a,t),queueMicrotask(n)}else if(t.stale)t.stale=!1,queueMicrotask(t.run);return t.s}function ee(a){let e=ze.get(a);if(e)queueMicrotask(e.run)}function K(a){return L(`api:${a}`,async(e)=>{let t=await M(a);e.value={loading:!1,data:t,error:null}})}var O=(a)=>a?String(a).slice(0,10):"—";var oe=(a)=>a>=60?`${Math.floor(a/60)}h ${a%60}m`:`${a}m`,Te=(a)=>a<=7?"Foundation":a===8?"Checkpoint 1":a<=14?"Correction":a===15?"Checkpoint 2":a<=18?"Consolidation":"Taper";function rs(){let a=K("/api/analytics/trend"),e=U.value;if(!e)return A({lines:5});let t=e.nextAction,s=e.today||{day_num:1,tasks:[]},n=(s.tasks||[]).find((f)=>!f.completed),i=e.counters,o=Number(i?.today?.completed||0),l=Number(i?.today?.total||0),p=(a.value.data?.series||[]).slice(-7),d=window.__streak??null;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div>
        <span class="kicker">Today · Day ${s.day_num} · ${Te(s.day_num)}</span>
        <h1 style=${"font-size:24px"}>${s.focus||"Your study day"}</h1>
      </div>
      <div class="actions">
        <${v} variant="primary" icon="play" onClick=${()=>t?.route?h(t.route):n?os(n):h("/plan")}>${t?.title?`Next: ${t.title}`:n?"Continue: next task":"Open the plan"}<//>
        <${v} icon="clock" onClick=${()=>h("/practice/exam")}>Exam center<//>
      </div>
    </div>
    ${t?r`<${_}><div class="spread"><div><span class="kicker">Next action</span><h3>${t.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${t.why||""}</p></div>${y({variant:t.blocked?"warning":"accent",children:t.kind||"next"})}</div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${t.durationMin?y({children:`${t.durationMin} min`}):null}${t.quota?.items?y({children:`${t.quota.items} items`}):null}${t.successCriteria?.[0]?r`<span class="xs muted">Done when: ${t.successCriteria[0]}</span>`:null}</div></${_}>`:null}

    <div class="grid-2">
      <${_} pad=${!1}>
        <div class="card-header"><div><span class="kicker">Today</span><h3>Day ${s.day_num} of 19</h3></div>
          <${y} variant="accent">${Te(s.day_num)}</${y}></div>
        <div class="card-body stack">
          <div class="spread"><span class="muted small">${o}/${l} tasks complete</span><span class="muted small">${oe(s.tasks?.reduce?.((f,b)=>f+b.estimate_min,0)||0)} planned</span></div>
          <${se} value=${o} max=${Math.max(1,l)} variant=${o>=l?"success":""} />
          ${n?r`<button class="task-row" style=${"cursor:pointer;width:100%"} onClick=${()=>os(n)}>
            <input type="checkbox" class="task-check" aria-label="Complete task" onClick=${(f)=>{f.preventDefault()}} />
            <div style=${"flex:1;text-align:left"}><div class="task-title">${n.title}</div>
              <div class="xs muted">${n.kind} · ${oe(n.estimate_min)} ${n.topic_id?"· lesson":""}</div></div>
            ${w({name:"chevronRight",size:16})}
          </button>`:r`<${S} icon="check" title="Day complete" body="All of today's tasks are done. Rest is part of the plan." />`}
          ${e.resume?.openSessions?.length?r`<button class="banner info" onClick=${()=>h("/practice/session/"+e.resume.openSessions[0].id)} style=${"cursor:pointer"}>${w({name:"play",size:16})} Resume ${e.resume.openSessions[0].mode} session from earlier</button>`:null}
        </div>
      <//>

      <div class="grid-2">
        <${P} label=${"Accuracy (n="+i.attempts.total+")"} value=${i.attempts.accuracy===null?"—":i.attempts.accuracy} unit="%" icon="target" empty=${i.attempts.total===0} delta=${i.attempts.correct+" correct of "+i.attempts.total} />
        <${P} label="Tasks completed" value=${i.tasks.completed} unit=${"/ "+i.tasks.total} icon="check" />
        <${P} label="Due now" value=${(i.dueTopicsCount||0)+(i.vocabDue||0)} unit="items" icon="refresh" delta=${(i.dueTopicsCount||0)+" topics · "+(i.vocabDue||0)+" words"} />
        <${P} label="Mastered topics" value=${i.mastery?.mastered||0} unit="/ 26" icon="layers" />
      </div>
    </div>

    <div class="grid-3">
      <${_}>
        <span class="kicker">Due strip</span>
        <h3>Revision needs you</h3>
        <div class="stack" style=${"margin-top:8px"}>
          <button class="task-row" onClick=${()=>h("/revision")}><div style=${"flex:1;text-align:left"}><div class="task-title">${i.dueTopicsCount||0} topics due</div><div class="xs muted">Spaced revision queue</div></div>${w({name:"chevronRight",size:16})}</button>
          <button class="task-row" onClick=${()=>h("/revision/vocabulary?due=true")}><div style=${"flex:1;text-align:left"}><div class="task-title">${i.vocabDue||0} vocabulary words due</div><div class="xs muted">Flashcard retrieval</div></div>${w({name:"chevronRight",size:16})}</button>
        </div>
      <//>
      <${_}>
        <span class="kicker">Checkpoint radar</span><h3>Official mocks</h3>
        <div class="stack" style=${"margin-top:8px"}>
          ${(i.mocks||[]).map((f)=>r`<div class="spread"><span class="small">Day ${f.planned_day} (${O(f.test_date)})</span>
            ${f.total_score?r`<${y} variant="success">${f.total_score} · ${f.rw_score}R + ${f.math_score}M</${y}>`:r`<${y}>not taken</${y}>`}</div>`)}
          <${v} size="sm" onClick=${()=>h("/analytics/mocks")}>Record mock scores<//>
        </div>
      <//>
      <${_}>
        <span class="kicker">Consistency</span><h3>Last 7 active days</h3>
        ${a.value.loading?A({lines:2}):p.length===0?r`<${S} icon="chart" title="No attempts yet" body="Activity appears after your first practice session." />`:r`<div class="stack" style=${"gap:6px"}>${p.map((f)=>r`<div class="spread"><span class="xs muted">${f.date.slice(5)}</span><${se} value=${f.attempts} max=${Math.max(1,...p.map((b)=>b.attempts))} /></div>`)}</div>`}
      <//>
    </div>

    <${_}>
      <div class="spread"><div><span class="kicker">Campaign</span><h3>Targets</h3></div><${y} variant="accent">SAT 200–800 per section</${y}></div>
      <div class="grid-3" style=${"margin-top:8px"}>
        <${P} label="Total target" value=${e.settings.target_total} />
        <${P} label="R&W target" value=${e.settings.target_rw} />
        <${P} label="Math target" value=${e.settings.target_math} />
      </div>
    <//>
  </div>`}function os(a){let e=U.value?.today?.day_num||1;h("/plan/day/"+e+"?task="+encodeURIComponent(a.id))}function ls({nextAction:a,onStart:e,onDefer:t,active:s,deferOpen:n,deferReason:i,onDeferToggle:o,onDeferChange:l,onDeferSubmit:c}){let p=a;if(!p)return null;let d=Boolean(p.blocked),f=p.priorityClass==="recovery",b=p.kind==="complete",u=!d&&!f&&!b&&!s,C=s&&!b,D=d?"Open gate":"Start block",m=d?"Blocked":f?"Recovery mode":b?"Day complete":"Next action",T=d?"warning":f?"accent":b?"success":"";return r`<div class=${["mission-card",d?"blocked":"",f?"recovery":"",b?"complete":""].join(" ")}>
    <div class="mission-card-head">
      <div><span class="kicker">${m}</span></div>
      <${y} variant=${T}>${p.priorityClass||p.kind}</${y}>
    </div>
    <div class="mission-card-body">
      <h2 class="mission-card-title">${p.title}</h2>
      <p class="mission-card-why">${p.why}</p>
      <div class="mission-card-meta">
        ${p.durationMin?r`<${y}>${p.durationMin} min</${y}>`:null}
        ${p.quota?.items?r`<${y}>${p.quota.items} items</${y}>`:null}
      </div>
      ${p.successCriteria?.length?r`<div class="stack" style=${"gap:6px;margin-top:8px"}>
        <span class="xs" style=${"color:var(--muted)"}>Done when:</span>
        ${p.successCriteria.map((x)=>r`<div class="row" style=${"gap:6px;align-items:flex-start"}><span style=${"color:var(--ink-2)"}>&#10003;</span><div style=${"flex:1;min-width:0"}>${x}</div></div>`)}
      </div>`:null}
    </div>
    <div class="mission-card-actions">
      ${u?r`<${v} variant="primary" icon="play" onClick=${()=>e(p)}>${D}</${v}>`:null}
      ${C?r`<${v} variant="primary" icon="play" onClick=${()=>e(p)}>Resume block</${v}>`:null}
      ${!d&&!f&&!b?r`<${v} icon="pause" onClick=${o}>Defer with reason</${v}>`:null}
      ${p.fallback&&d?r`<${v} size="sm" onClick=${()=>e(p.fallback)}>${p.fallback.title}</${v}>`:null}
    </div>
    ${p.fallback&&d?r`<div class="mission-card-fallback">Fallback: ${p.fallback.why}</div>`:null}
    ${n?r`<div class="mission-card-body" style=${"padding-top:0"}>
      <label class="kicker" style=${"margin-bottom:6px;display:block"}>Reason for deferring</label>
      <textarea class="input" value=${i} onInput=${(x)=>l(x.target.value)} rows="2" placeholder="Why are you deferring this block?"></textarea>
      <div class="row" style=${"gap:6px;margin-top:8px;justify-content:flex-end"}>
        <${v} onClick=${o}>Cancel</${v}>
        <${v} variant="primary" disabled=${!i.trim()} onClick=${c}>Defer</${v}>
      </div>
    </div>`:null}
  </div>`}function cs(){let a=K("/api/mission"),e=g(!1),t=g(!1),s=g(""),n=a.value;if(n.loading)return r`<div class="stack"><${S} icon="spin" title="Loading Mission Control…" /></div>`;if(n.error)return r`<div class="stack"><${S} icon="alertCircle" title="Mission Control unavailable" body=${n.error} /></div>`;let i=n.data||{},o=i.nextAction,l=i.dayProgress||{},c=Boolean(i.inRecovery)||e.value,p=o?Number(o.day):1,f=new Date(new Date("2026-12-17T00:00:00").getTime()+(p-1)*86400000).toISOString().slice(0,10),b=async(D)=>{try{await R("/api/blocks/start",{blockId:D.blockId})}catch(m){if(m.status!==409){k(m.message||"Could not start block.","err");return}}h(D.route||"/plan")},u=async(D)=>{let m=String(s.value||"").trim();if(!m)return;try{await R("/api/evidence",{kind:"note",day:D.day,payload:{text:`Deferred: ${m}`,blockId:D.blockId}}),await R("/api/plan/rederive",{trigger:"defer",reason:m}),a.value.refetch(),k("Deferred — reason logged, plan re-derived.")}catch(T){k(T.message||"Deferral failed.","err")}},C=async()=>{try{await R("/api/andon",{reason:e.value?void 0:"Learner stopped the line."}),e.value=!0,a.value.refetch(),k("Line stopped. Recovery mode: protected core takes priority.")}catch(D){k(D.message||"Andon failed.","err")}};return r`<div class="mission-surface" role="main" aria-label="Mission Control">
    <div class="mission-day-header">
      <div>
        <span class="kicker">Mission Control · Day ${p} of 19</span>
        <div class="day-number">${Te(p)} · ${O(f)}</div>
      </div>
      <div class="row" style=${"gap:6px"}>
        ${c?y({variant:"accent",children:"Recovery"}):null}
        ${l.capacityMinutes?r`<${y}>${Math.round((l.minutesSpent||0)/l.capacityMinutes*100)}% of ${oe(l.capacityMinutes)}</${y}>`:null}
      </div>
    </div>

    ${c?r`<${Vt} reason=${`${a.value.data?.snapshot?.trigger||"Stop the line"} — ${c?"protected core takes priority; everything else is deferred.":""}`} onClear=${()=>{e.value=!1,a.value.refetch()}} />`:null}

    ${o?r`<${ls} nextAction=${o} onStart=${b} onDefer=${u} active=${Boolean(o.kind==="task"&&o.blockId&&/active/i.test(String(o.priorityClass)))}
      deferOpen=${t.value} deferReason=${s.value}
      onDeferToggle=${()=>t.value=!t.value}
      onDeferChange=${(D)=>s.value=D.target.value}
      onDeferSubmit=${()=>u(o)} />`:r`<${S} icon="check" title="Day complete" body="All admitted blocks are closed. Rest is part of the plan." />`}

    <div class="row" style=${"gap:10px;align-items:center"}>
      <div class="day-progress" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Day progress</span><span class="xs muted">${Number(l.closed||0)}/${Number(l.admitted||0)} blocks closed</span></div>
        <${se} value=${l.admitted?Math.round((l.closed||0)/l.admitted*100):0} max=${100}
          variant=${l.admitted&&l.closed>=l.admitted?"success":""} />
      </div>
      <div class="mark-strip" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Mark strip</span><span class="xs muted">${oe(Number(l.minutesSpent||0))} spent</span></div>
        <span class="small muted">${l.deferred>0?`${l.deferred} deferred`:"On track"}</span>
      </div>
      <div class="due-glance" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Due glance</span><span class="xs muted">${c?"recovery":"normal"}</span></div>
        <${Ht} onClick=${C} active=${c} />
      </div>
    </div>
  </div>`}var ba=g(null);function ds(){let a=K("/api/plan");if(a.value.loading)return A({lines:6});let e=a.value.data?.days||[],t=a.value.data?.nextAction,s=["Foundation","Checkpoint 1","Correction","Checkpoint 2","Consolidation","Taper"],n=(o)=>o.day_num<=7?"Foundation":o.day_num===8?"Checkpoint 1":o.day_num<=14?"Correction":o.day_num===15?"Checkpoint 2":o.day_num<=18?"Consolidation":"Taper",i=a.value.data?.todayDay;return r`<div class="stack">
    <div class="page-head">
      <div><span class="kicker">Campaign</span><h1 style=${"font-size:24px"}>The 19-day plan</h1>
      <p class="muted small" style=${"max-width:640px"}>A fixed arc: foundation, two official checkpoints, correction, consolidation, and a light final taper. Day details keep the tasks and IELTS missions in one place.</p></div>
      <${v} icon="refresh" onClick=${()=>a.value.refetch()}>Refresh<//>
    </div>
    ${t?r`<${_}><div class="spread"><div><span class="kicker">Next action</span><h3>${t.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${t.why||""}</p></div><${y} variant=${t.blocked?"warning":"accent"}>${t.kind||"next"}</${y}></div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${t.durationMin?y({children:`${t.durationMin} min`}):null}${t.quota?.items?y({children:`${t.quota.items} items`}):null}${t.route?v({size:"sm",variant:"primary",icon:"play",children:"Open",onClick:()=>h(t.route)}):null}</div></${_}>`:null}
    ${s.map((o)=>{let l=e.filter((c)=>n(c)===o);if(!l.length)return null;return r`<section key=${o}>
        <div class="section-head" style=${"position:sticky;top:56px;background:var(--canvas);padding:4px 0;z-index:5"}><h2>${o}</h2><span class="xs muted">${l.length} days</span></div>
        <div class="stack" style=${"gap:8px"}>
        ${l.map((c)=>r`<button class="card card-pad" style=${"cursor:pointer;display:flex;gap:16px;align-items:center;width:100%;text-align:left;font:inherit;color:inherit"}
          aria-label=${"Open day "+c.day_num} onClick=${()=>h("/plan/day/"+c.day_num)}>
          <div style=${"width:52px;flex:none"}><b class="num">${c.day_num}</b><div class="xs muted">${O(c.date)}</div></div>
          <div style=${"flex:1;min-width:0"}>
            <div class="row" style=${"gap:6px"}>${c.mock_number?y({variant:"warning",children:"Official checkpoint "+c.mock_number}):null}${c.day_num===i?y({variant:"accent",children:"Today"}):null}</div>
            <div class="small" style=${"margin-top:4px"}>${c.focus}</div>
            <div class="xs muted">${c.taskCount} tasks · ${c.completedCount}/${c.taskCount} done</div>
            <${se} value=${c.completedCount} max=${Math.max(1,c.taskCount)} />
          </div>
          ${w({name:"chevronRight",size:18})}
        </button>`)}
        </div>
      </section>`})}
    ${vs()}
  </div>`}function us({n:a}){let e=K("/api/plan/day/"+a);if(e.value.loading)return A({lines:6});let t=e.value.data;if(!t)return S({title:"Day not found",body:"Days run from 1 to 19.",action:v({children:"Back to the plan",onClick:()=>h("/plan")})});let s=(n)=>{ba.value=n};return r`<div class="stack">
    <nav class="crumbs"><a href="/plan" onClick=${(n)=>{n.preventDefault(),h("/plan")}}>Plan</a><span class="sep">/</span><span>Day ${t.day_num}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${Te(t.day_num)} · ${O(t.date)}</span><h1 style=${"font-size:24px"}>Day ${t.day_num}: ${t.focus}</h1></div>
      <div class="actions">
        <${v} size="sm" icon="chevronLeft" disabled=${t.day_num<=1} onClick=${()=>h("/plan/day/"+t.prevDay)}>Day ${t.prevDay}<//>
        <${v} size="sm" disabled=${!t.nextDay} onClick=${()=>h("/plan/day/"+t.nextDay)}>Day ${t.nextDay}<//>
      </div>
    </div>
    <${_}>
      <div class="stack" style=${"gap:8px"}>
        ${t.tasks.map((n)=>_n({task:n,onOpen:()=>s(n)}))}
      </div>
    <//>
    ${vs()}
  </div>`}function _n({task:a,onOpen:e}){let t=ps(a.href);return r`<div class=${["task-row",a.completed?"done":""].join(" ")}>
    <input type="checkbox" class="task-check" checked=${a.completed} disabled aria-label=${a.completed?"Completed":"Open"} />
    <div style=${"flex:1;min-width:0"}>
      <div class="task-title" onClick=${e}>${a.title}</div>
      <div class="xs muted">${a.completed?"completed":a.kind} · ${oe(a.estimate_min)}${a.optional?" · optional":""}</div>
    </div>
    <button class="icon-btn" aria-label="Task details" onClick=${e}>${w({name:"info",size:16})}</button>
    <a class="icon-btn" href=${t} onClick=${(s)=>{s.preventDefault(),h(t)}} aria-label="Open task destination">${w({name:"external",size:16})}</a>
  </div>`}function ps(a){let e={"/mocks":"/analytics/mocks","/revision":"/revision","/practice":"/practice","/resources":"/resources","/ielts/assessments":"/ielts/assessments"};if(e[a])return e[a];if(a.startsWith("/vocabulary/day-"))return"/revision/vocabulary?day="+a.slice(16);if(a.startsWith("/mocks/day-"))return"/analytics/mocks";if(a.startsWith("/desmos/"))return"/sat/desmos/"+a.slice(8);let t=a.match(/^\/(math|reading)\/[^/]+\/([^/]+)\/(foundation|advanced)$/);if(t)return"/sat/topic/"+t[2]+"/"+t[3];if(a.startsWith("/ielts/mission/"))return"/ielts/mission/"+a.slice(15);return a.startsWith("/ielts")?a:"/"}function vs(){let a=ba.value;return Ut({open:Boolean(a),title:a?.title||"",onClose:()=>ba.value=null,children:a?r`<div class="stack">
      <p class="small">${a.description}</p>
      <div class="row">${y({children:a.kind})}${a.completed?y({variant:"success",children:"Completed"}):y({children:"Open"})}${oe(a.estimate_min)}</div>
      <${v} variant="primary" icon="external" onClick=${()=>{h(ps(a.href)),ba.value=null}}>Open<//>
    </div>`:null})}function ms(){let a=K("/api/sat/overview");if(a.value.loading)return A({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">SAT Workspace</span><h1 style=${"font-size:24px"}>Digital SAT · your position</h1></div>
      <div class="actions"><${v} icon="square" onClick=${()=>h("/sat/math")}>Math topics<//><${v} icon="book" onClick=${()=>h("/sat/reading-writing")}>Reading & Writing<//></div>
    </div>
    <div class="grid-3">
      <${P} label="Topics" value=${e.topicCount} icon="layers" delta="26 across 4 domains each side" />
      <${P} label="Mastered" value=${Object.values(e.domains).filter((t)=>t.mastered).reduce((t,s)=>t+s.mastered,0)} icon="check" />
      <${P} label="Desmos lessons" value=${e.desmosCount} icon="chart" />
    </div>
    <${_}>
      <div class="spread"><div><span class="kicker">Mastery heat</span><h3>By domain</h3></div><${y} variant="accent">SAT sections 200–800</${y}></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        ${Object.entries(e.domains).map(([t,s])=>r`<div>
          <div class="spread"><span class="small">${t}</span><span class="xs muted">${s.started}/${s.total} started · ${s.mastered} mastered · ${s.attempts} attempts${s.accuracy!==null?" · "+s.accuracy+"%":""}</span></div>
          <${se} value=${s.started} max=${s.total} />
        </div>`)}
      </div>
    <//>
    ${e.resume.length?r`<${_}><span class="kicker">Lesson continuity</span><h3>Resume where you stopped</h3>
      <div class="stack" style=${"margin-top:8px"}>
        ${e.resume.map((t)=>r`<button class="task-row" onClick=${()=>h("/sat/topic/"+t.id+"/"+t.lessonsRead)}>
          <div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">Last read: ${t.lessonsRead} page</div></div>${w({name:"chevronRight",size:16})}</button>`)}
      </div><//>`:null}
    <div class="grid-2">
      <${_}><span class="kicker">Checkpoints</span><h3>Official Bluebook tests</h3>
        <div class="stack" style=${"margin-top:8px"}>${e.mocks.map((t)=>r`<div class="spread"><span class="small">Day ${t.planned_day} · ${O(t.test_date)}</span>${t.total_score?y({variant:"success",children:""+t.total_score+" ("+t.rw_score+" + "+t.math_score+")"}):y({children:"not taken"})}</div>`)}</div>
      <//>
      <${_}><span class="kicker">Mini-course</span><h3>Desmos calculator</h3>
        <p class="small muted">Nine short lessons on the tool you will actually use on test day.</p>
        <${v} onClick=${()=>h("/sat/desmos")}>Open the mini-course<//>
      <//>
    </div>
  </div>`}function Ga({subject:a}){let e=K("/api/sat/topics?subject="+a);if(e.value.loading)return A({lines:6});let t=e.value.data?.topics||[],s=a==="math"?"Math":"Reading & Writing",n=[...new Set(t.map((i)=>i.domain))];return r`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>${s}</span></nav>
    <div class="page-head"><div><span class="kicker">SAT curriculum</span><h1 style=${"font-size:24px"}>${s} topics</h1></div></div>
    ${n.map((i)=>r`<section key=${i}>
      <div class="section-head"><h2>${i}</h2><span class="xs muted">${t.filter((o)=>o.domain===i).length} topics</span></div>
      <div class="grid-3">
        ${t.filter((o)=>o.domain===i).map((o)=>r`
          <button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
            onClick=${()=>h("/sat/topic/"+o.id+"/foundation")}>
            <div class="spread"><b>${o.title}</b>${y({variant:Ye[o.mastery?.status]||"",children:o.mastery?.status||"not-started"})}</div>
            <p class="xs muted" style=${"margin:0;flex:1"}>${o.summary}</p>
            <div class="row xs muted" style=${"gap:10px"}><span>${o.question_count} questions</span>${o.mastery?.attempts?r`<span>${o.mastery.correct}/${o.mastery.attempts} correct</span>`:null}</div>
            ${o.prerequisites?.length?r`<div class="row">${o.prerequisites.slice(0,2).map((l)=>y({children:"needs "+l.split("-")[0]}))}${o.prerequisites.length>2?y({children:"+"+(o.prerequisites.length-2)}):null}</div>`:null}
          </button>`)}
      </div>
    </section>`)}
    ${t.length===0?S({title:"No topics"}):null}
  </div>`}var _a=g("foundation");function hs({topicId:a,page:e}){_a.value=e||"foundation";let t=K("/api/sat/topic/"+a);if(t.value.loading)return A({lines:8});let s=t.value.data;if(!s?.topic)return S({title:"Topic not found",action:v({children:"Back to SAT",onClick:()=>h("/sat")})});let n=s.topic,i=s.lessons.find((l)=>l.page===_a.value)||s.lessons[0],o=async()=>{Y();try{await R("/api/lessons/"+n.id+"-"+_a.value+"/read",{});let l=xn(n.id);if(l)await R("/api/tasks/"+l.id,{completed:!0});else await kn(n.id);X(),k("Lesson marked complete"),t.value.refetch()}catch{Z()}};return r`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href=${n.subject==="Math"?"/sat/math":"/sat/reading-writing"}>${n.subject}</a><span class="sep">/</span><span>${n.title}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${n.domain} · ${n.subject}</span><h1 style=${"font-size:24px"}>${n.title}</h1></div>
      <${Ot} tabs=${[{id:"foundation",label:"Foundation + Intermediate"},{id:"advanced",label:"Advanced + Complete Revision"}]} active=${_a.value} onSelect=${(l)=>h("/sat/topic/"+n.id+"/"+l)} />
    </div>
    <div style=${"display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:24px"}>
      <article class="lesson-body stack">
        ${(i?.content?.sections||[]).map((l,c)=>r`<section key=${c}>
          <h3>${l.heading}</h3>
          ${(l.paragraphs||[]).map((p,d)=>r`<p key=${d}>${p}</p>`)}
          ${l.list?r`<ul>${l.list.map((p,d)=>r`<li key=${d}><b>${p.lead}</b> — ${p.detail}</li>`)}</ul>`:null}
        </section>`)}
        ${i?.content?.example?r`<section>
          <h3>Worked example</h3>
          <pre>${i.content.example.prompt||""}\n${i.content.example.steps?.map((l)=>l.step+": "+l.detail).join(`
`)||i.content.example.reasoning||""}</pre>
          ${i.content.example.answer?r`<p><b>Answer:</b> <span class="mono">${i.content.example.answer}</span></p>`:null}
        </section>`:null}
        <hr class="divider" />
        <${v} variant="primary" icon="check" size="lg" onClick=${o}>Mark lesson complete →<//>
        <p class="xs muted">Performs exactly the calendar checkbox: task completion, mastery status, and revision enrollment.</p>
      </article>
      <aside class="lesson-side stack">
        <${_}><span class="kicker">Status</span>
          <div class="row" style=${"margin-top:6px"}>${y({variant:Ye[s.mastery?.status]||"",children:s.mastery?.status||"not-started"})}${s.mastery?.attempt_count?y({children:s.mastery.correct+"/"+s.mastery.attempt_count}):null}</div>
          <${v} size="sm" icon="brain" style=${"margin-top:10px"} onClick=${()=>h("/practice?topic="+n.id)}>Practice this topic<//>
        <//>
        ${s.related?.length?r`<${_}><span class="kicker">Prerequisites</span>
          <div class="stack" style=${"margin-top:8px;gap:6px"}>${s.related.map((l)=>r`<a class="small" href=${"/sat/topic/"+l.id+"/foundation"} onClick=${(c)=>{c.preventDefault(),h("/sat/topic/"+l.id+"/foundation")}}>${l.title}</a>`)}</div><//>`:null}
        <${_}><span class="kicker">Skills</span><div class="stack xs muted" style=${"margin-top:6px;gap:4px"}>${(n.skills||[]).map((l)=>r`<div>· ${l}</div>`)}</div><//>
      </aside>
    </div>
  </div>`}async function kn(a){let e=await fetch("/api/plan").then((t)=>t.json());for(let t of e.days||[]){let n=((await fetch("/api/plan/day/"+t.day_num).then((i)=>i.json())).tasks||[]).find((i)=>i.topic_id===a&&i.kind==="lesson"&&!i.completed);if(n){await R("/api/tasks/"+n.id,{completed:!0});return}}}async function xn(a){return null}function fs(){let a=K("/api/sat/desmos");if(a.value.loading)return A({lines:5});let e=a.value.data?.lessons||[];return r`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>Desmos mini-course</span></nav>
    <div class="page-head"><div><span class="kicker">Tools</span><h1 style=${"font-size:24px"}>Desmos mini-course</h1></div></div>
    <div class="grid-3">
      ${e.map((t)=>r`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit"} onClick=${()=>h("/sat/desmos/"+t.id)}>
        <b>${t.title}</b><p class="xs muted" style=${"margin:6px 0 0"}>${t.body.slice(0,120)}…</p>
      </button>`)}
    </div>
  </div>`}function ys({id:a}){let e=K("/api/sat/desmos/"+a);if(e.value.loading)return A({lines:4});let t=e.value.data?.lesson;if(!t)return S({title:"Lesson not found",action:v({children:"Back to mini-course",onClick:()=>h("/sat/desmos")})});return r`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href="/sat/desmos">Desmos mini-course</a><span class="sep">/</span><span>${t.title}</span></nav>
    <${_}><span class="kicker">Lesson ${t.sort_order}</span><h2>${t.title}</h2><p>${t.body}</p>
      <${_} pad=${!0} style=${"background:var(--surface-2)"}><b class="small">Practice prompt</b><p class="small" style=${"margin:6px 0 0"}>${t.practice}</p><//>
    <//>
  </div>`}function $s(){let a=K("/api/sat/progress");if(a.value.loading)return A({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">SAT only</span><h1 style=${"font-size:24px"}>SAT progress</h1></div></div>
    <div class="grid-4">
      ${Object.entries(e.counts).map(([t,s])=>P({label:t,value:s,icon:"layers"}))}
    </div>
    <${_}><span class="kicker">Accuracy</span><h3>By domain and difficulty</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Domain</th><th>Difficulty</th><th>Attempts</th><th>Accuracy</th></tr></thead>
        <tbody>${e.domainDifficulty.map((t)=>r`<tr><td>${t.domain}</td><td>${t.difficulty}</td><td class="num">${t.attempts}</td><td>${t.accuracy===null?"—":""+t.accuracy+"% ("+t.attempts+")"}</td></tr>`)}</tbody></table></div>
    <//>
    <${_}><span class="kicker">Needs work</span><h3>Topics below 70% (3+ attempts)</h3>
      ${e.needingWork.length===0?S({icon:"check",title:"Nothing flagged yet",body:"Topics appear here once they have three or more attempts below 70%."}):r`<div class="stack" style=${"margin-top:8px;gap:6px"}>${e.needingWork.map((t)=>r`<button class="task-row" onClick=${()=>h("/sat/topic/"+t.id+"/foundation")}><div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">${t.correct}/${t.attempts} correct</div></div>${w({name:"chevronRight",size:16})}</button>`)}</div>`}
    <//>
  </div>`}var wn=[{id:"rw",label:"Reading & Writing",questions:27,minutes:32},{id:"math",label:"Math",questions:22,minutes:35}],z=g({mode:"learning",subject:"",difficulty:"",topic:"",size:10}),Ka=g(!1);function bs(){let a=K("/api/questions?limit=120"),e=async()=>{Ka.value=!0;try{let s={};if(z.value.subject)s.subject=z.value.subject;if(z.value.difficulty)s.difficulty=z.value.difficulty;if(z.value.topic)s.topic=z.value.topic;let n=z.value.mode==="exam"?{mode:"exam",subject:z.value.subject==="Math"?"math":"rw"}:{mode:"learning",filters:s,size:Number(z.value.size)||10},i=await R("/api/practice/sessions",n);h("/practice/session/"+i.sessionId)}catch{k("Could not start the session","err")}Ka.value=!1},t=a.value.data?.questions||[];return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Shared practice</span><h1 style=${"font-size:24px"}>Practice</h1>
        <p class="muted small" style=${"max-width:640px"}>Build a question set and keep it running in a server-side session — reloads resume. Learning mode reveals verdicts per question; the exam center hides everything until submit.</p></div>
    </div>
    <${_}>
      <div class="spread"><div><span class="kicker">Session builder</span><h3>New set</h3></div>
        <${Sn} /></div>
      <div class="grid-3" style=${"margin-top:12px"}>
        <${ne} options=${[{value:"",label:"Either subject"},{value:"Math",label:"Math"},{value:"Reading & Writing",label:"Reading & Writing"}]} value=${z.value.subject}
          onChange=${(s)=>z.value={...z.value,subject:s.target.value}} aria-label="Subject" />
        <${ne} options=${[{value:"",label:"Any difficulty"},{value:"Easy",label:"Easy"},{value:"Medium",label:"Medium"},{value:"Hard",label:"Hard"}]} value=${z.value.difficulty}
          onChange=${(s)=>z.value={...z.value,difficulty:s.target.value}} aria-label="Difficulty" />
        <${B} type="number" min="1" max="40" value=${z.value.size} onInput=${(s)=>z.value={...z.value,size:s.target.value}} aria-label="Set size" />
      </div>
      ${z.value.mode==="exam"?r`<p class="xs muted" style=${"margin:12px 0 0"}>Examination mode uses the official module composition: 27 R&W questions in 32 minutes, or 22 Math questions in 35 minutes. The server holds the timer.</p>`:null}
      <div class="row" style=${"margin-top:12px"}>
        <${v} variant="primary" icon="play" loading=${Ka.value} onClick=${e}>Start session<//>
        <${v} icon="clock" onClick=${()=>h("/practice/exam")}>Exam center<//>
      </div>
    <//>
    <div class="banner info">${w({name:"info",size:16})} Original SAT-style items authored for this application; they are not official College Board questions. ${t.length} items in the pool.</div>
    ${a.value.loading?A({lines:4}):null}
  </div>`}var Sn=()=>r`
  <div class="tabs" role="tablist">
    <button class="tab" role="tab" aria-selected=${String(z.value.mode==="learning")} onClick=${()=>z.value={...z.value,mode:"learning"}}>Learning</button>
    <button class="tab" role="tab" aria-selected=${String(z.value.mode==="exam")} onClick=${()=>z.value={...z.value,mode:"exam"}}>Examination</button>
  </div>`,le=g({loading:!0,data:null,error:null}),ce=g(0),ve=g(""),H=g(null),qe=g(null),Le=g(!1),Qa=g("sure"),gs="";function _s({id:a}){if(le.value.id!==a)le.value={id:a,loading:!0,data:null,error:null},(async()=>{try{let d=await M("/api/practice/sessions/"+a);if(le.value={id:a,loading:!1,data:d,error:null},ce.value=Math.min(d.session.currentIndex,(d.questions||[]).length-1),!d.session.finishedAt)qe.value=null}catch(d){le.value={id:a,loading:!1,data:null,error:d?.message}}})();if(le.value.loading)return A({lines:6});if(le.value.error)return S({icon:"warn",title:"Session not found",action:v({children:"Back to practice",onClick:()=>h("/practice")})});let e=le.value.data.session,t=le.value.data.questions||[];if(e.finishedAt&&!qe.value)return(async()=>{qe.value=await R("/api/practice/sessions/"+a+"/finish",{})})(),r`<div class="stack">${va()}<span class="muted small">Loading results…</span></div>`;if(qe.value)return Cn(qe.value,()=>h("/practice"));if(!t.length)return S({title:"Empty session",action:v({children:"New session",onClick:()=>h("/practice")})});let s=t[ce.value];if(s){let d=`${a}:${s.id}`;if(gs!==d)gs=d,R(`/api/practice/sessions/${a}/shown`,{questionId:s.id}).catch(()=>{})}let n=e.mode==="exam",i=le.value.data.answered?.length||0,o=(s.choices||[]).map((d,f)=>{let b=H.value&&!n?f===Number(H.value.correctAnswer)?"choice correct":ve.value===String(f)?"choice wrong":"choice":"choice";return r`<button class=${b} aria-pressed=${ve.value===String(f)}
      onClick=${()=>ve.value=String(f)} disabled=${Boolean(H.value)}>
      <b class="num">${String.fromCharCode(65+f)}</b><span>${d}</span>
    </button>`}),l=async()=>{if(!ve.value)return k("Select or enter an answer first","err");Le.value=!0;try{let d=await R("/api/practice/sessions/"+a+"/attempt",{questionId:s.id,selectedAnswer:ve.value,mode:e.mode,confidence:Qa.value});H.value=d;let f=await M("/api/practice/sessions/"+a);le.value={id:a,loading:!1,data:f,error:null}}catch{}Le.value=!1},c=()=>{if(H.value=null,ve.value="",ce.value<t.length-1)ce.value=ce.value+1},p=async()=>{Le.value=!0;try{qe.value=await R("/api/practice/sessions/"+a+"/finish",{})}catch{}Le.value=!1};return r`<div class="stack" style=${"gap:16px"}>
    <div class="page-head">
      <div><span class="kicker">${n?"Examination":"Learning"} session</span><h1 style=${"font-size:24px"}>Question ${ce.value+1} of ${t.length}</h1></div>
      <${v} icon="x" variant="ghost" onClick=${p} loading=${Le.value}>End session<//>
    </div>
    <${se} value=${i} max=${t.length} />
    ${n&&e.exam?r`<div class="banner">${w({name:"clock",size:16})} Window closes ${new Date(e.exam.endsAt).toLocaleTimeString()} — the server clock is authoritative.</div>`:null}
    <${_} pad=${!0}>
      ${s.passage?r`<blockquote class="small muted" style=${"border-left:3px solid var(--line);padding-left:12px;margin:0 0 12px"}>${s.passage}</blockquote>`:null}
      <p style=${"font-weight:600"}>${s.stem}</p>
      ${s.questionType==="mcq"?r`<div class="stack" style=${"gap:8px;margin-top:12px"}>${o}</div>`:r`<${B} placeholder="Enter your answer (fractions like 7/2 accepted)" value=${ve.value} onInput=${(d)=>ve.value=d.target.value} disabled=${Boolean(H.value)} aria-label="Numeric answer" />`}
      ${!n?r`<div class="row" style=${"margin-top:12px"}>
        <${ne} value=${Qa.value} options=${[{value:"sure",label:"Confident"},{value:"unsure",label:"Unsure"},{value:"guess",label:"Guessed"}]} onChange=${(d)=>Qa.value=d.target.value} aria-label="Confidence" />
      </div>`:null}
      <div class="row" style=${"margin-top:16px"}>
        ${H.value&&!n?r`<${v} variant="primary" icon="chevronRight" onClick=${c}>${ce.value===t.length-1?"See summary":"Next question"}<//>`:r`<${v} variant="primary" icon="check" loading=${Le.value} disabled=${Boolean(H.value)} onClick=${l}>Submit answer<//>`}
        ${H.value&&!n&&ce.value===t.length-1?r`<${v} onClick=${p}>Finish session<//>`:null}
        ${!n&&s.hints?.length&&!H.value?r`<${v} icon="info" variant="ghost" onClick=${()=>k(s.hints[0])}>Hint<//>`:null}
      </div>
      ${H.value&&!n?r`<div class=${["banner",H.value.correct?"info":""].join(" ")} style=${"margin-top:16px"}>
        ${w({name:H.value.correct?"check":"warn",size:16})}
        <div><b>${H.value.correct?"Correct":"Incorrect — answer: "+H.value.correctAnswer}</b>
        <p class="xs" style=${"margin:4px 0 0"}>${H.value.explanation}</p></div>
      </div>`:null}
    <//>
    <div class="row">${t.map((d,f)=>r`<button class="flag-pill ${f===ce.value?"flagged":""}" aria-label=${"Question "+(f+1)} onClick=${()=>{H.value=null,ve.value="",ce.value=f}}>${f+1}</button>`)}</div>
  </div>`}function Cn(a,e){let t=a.summary;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Session complete</span><h1 style=${"font-size:24px"}>${t.correct}/${t.answered} correct${t.accuracy!==null?" · "+t.accuracy+"%":""}</h1></div>
      <div class="actions"><${v} variant="primary" onClick=${e}>Back to practice<//></div></div>
    <div class="grid-4">
      <${P} label="Answered" value=${t.answered} unit=${"/ "+t.questions} />
      <${P} label="Accuracy" value=${t.accuracy===null?"—":t.accuracy} unit="%" />
      <${P} label="Time on task" value=${oe(Math.round(t.totalSeconds/60))} />
      ${t.timing?r`<${P} label="Exam window" value=${t.timing.withinWindow?"within":"late"} />`:null}
    </div>
    ${a.questions?r`<${_}><span class="kicker">Review</span><h3>Per-question results</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>#</th><th>Answered</th><th>Correct</th><th>Right answer</th></tr></thead><tbody>
        ${a.questions.map((s,n)=>r`<tr><td class="num">${n+1}</td><td>${s.answered?s.selectedAnswer:"—"}</td><td>${s.answered?s.correct?"✓":"✗":"—"}</td><td class="mono">${s.answered?String(s.answer):"—"}</td></tr>`)}
      </tbody></table></div><//>`:null}
  </div>`}var Ja=g(!1);function ks(){let a=async(e)=>{Ja.value=!0;try{let t=await R("/api/practice/sessions",{mode:"exam",subject:e});h("/practice/session/"+t.sessionId)}catch{}Ja.value=!1};return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Examination center</span><h1 style=${"font-size:24px"}>Timed module simulator</h1>
      <p class="muted small" style=${"max-width:640px"}>Each module matches the official Digital SAT composition and timing. The server owns the clock: reloads resume with the remaining window, and results appear only after you submit.</p></div></div>
    <div class="grid-2">
      ${wn.map((e)=>r`<${_}>
        <div class="spread"><div><span class="kicker">Digital SAT module</span><h3>${e.label}</h3></div><${y} variant="accent">${e.questions} q · ${e.minutes} min</${y}></div>
        <p class="small muted">Fixed composition drawn from the original item pool, shuffled. No reveals until submit; flag and return inside the runner.</p>
        <${v} variant="primary" icon="play" loading=${Ja.value} onClick=${()=>a(e.id)}>Start ${e.label} module<//>
      <//>`)}
    </div>
    ${U.value?.resume?.openSessions?.some((e)=>e.mode==="exam")?r`<${_}><span class="kicker">Resume</span><h3>An exam window is open</h3>
      <${v} onClick=${()=>h("/practice/session/"+U.value.resume.openSessions.find((e)=>e.mode==="exam").id)}>Continue the running exam<//><//>`:null}
  </div>`}function xs(){let a=L("revision-hub",async(s)=>{s.value={loading:!1,data:await M("/api/revision/queue"),error:null}});if(a.value.loading)return A({lines:6});let e=a.value.data,t=async(s,n)=>{Y();try{await R("/api/revision/"+s,{rating:n}),X(),k("Topic rated "+n),ee("revision-hub")}catch{Z()}};return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Spaced repetition</span><h1 style=${"font-size:24px"}>Revision</h1>
      <p class="muted small" style=${"max-width:640px"}>Due topics and vocabulary in one hub. Ratings use the same three buttons as the calendar; intervals adapt (SM-2-lite).</p></div>
      <div class="actions"><${v} icon="letter" onClick=${()=>h("/revision/vocabulary?due=true")}>Vocabulary deck<//><${v} icon="warn" onClick=${()=>h("/revision/mistakes")}>Mistake library<//></div></div>
    <div class="grid-3">
      <${P} label="Topics due" value=${e.dueTopics.length} icon="refresh" />
      <${P} label="Words due" value=${e.vocabDue} icon="letter" />
      <${P} label="Upcoming topics" value=${e.upcomingTopics.length} icon="calendar" />
    </div>
    <${_}><span class="kicker">Due now</span><h3>Topic rating</h3>
      ${e.dueTopics.length===0?S({icon:"check",title:"Nothing due",body:"Complete lessons and attempts to enroll topics in the queue."}):r`<div class="stack" style=${"margin-top:8px;gap:10px"}>
        ${e.dueTopics.map((s)=>r`<div class="task-row">
          <div style=${"flex:1;min-width:0"}><div class="task-title">${s.title}</div><div class="xs muted">${s.subject} · ${s.domain} · interval ${s.interval_days}d</div></div>
          <div class="row">${y({variant:s.difficulty==="needs-work"?"danger":s.difficulty==="uncertain"?"warning":"",children:s.difficulty})}
            ${["known","unsure","missed"].map((n)=>v({size:"sm",variant:n==="known"?"primary":n==="missed"?"danger":"subtle",children:n==="known"?"Known":n==="unsure"?"Unsure":"Missed",onClick:()=>t(s.topic_id,n)}))}
          </div>
        </div>`)}
      </div>`}
    <//>
  </div>`}var E=g({q:"",day:"",status:"",due:new URLSearchParams(location.search).get("due")||"",page:1,pageSize:25}),Ne=g(null),ws=()=>`vocab:${E.value.q}:${E.value.day}:${E.value.status}:${E.value.due}:${E.value.page}:${E.value.pageSize}`,Be=()=>ee(ws());function Ss(){let a=L(ws(),async(s)=>{let n=new URLSearchParams;if(E.value.q)n.set("q",E.value.q);if(E.value.day)n.set("day",E.value.day);if(E.value.status)n.set("status",E.value.status);if(E.value.due)n.set("due",E.value.due);n.set("page",String(E.value.page)),n.set("pageSize",String(E.value.pageSize)),s.value={loading:!1,data:await M("/api/revision/vocabulary?"+n),error:null}});if(a.value.loading)return A({lines:6});let e=a.value.data,t=async(s,n)=>{Y();try{let i=await R("/api/vocabulary/review",{id:s,rating:n});if(X(),k("Next review in "+i.srs.intervalDays+"d (ease "+i.srs.ease+")"),Ne.value)Ne.value={...Ne.value,res:i.srs};Be()}catch{Z()}};return r`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Vocabulary</span></nav>
    <div class="page-head"><div><span class="kicker">380-word academic deck</span><h1 style=${"font-size:24px"}>Vocabulary</h1></div>
      <div class="actions">${e.items?.some((s)=>s.next_review&&s.next_review<=new Date().toISOString())?v({variant:"primary",icon:"refresh",children:"Flashcards: due set",onClick:()=>{Ne.value={list:e.items.filter((s)=>s.next_review&&s.next_review<=new Date().toISOString()),i:0,flipped:!1}}}):null}</div></div>
    <div class="row" style=${"gap:12px;align-items:end;flex-wrap:wrap"}>
      <${jt} value=${E.value.q} onInput=${(s)=>{E.value={...E.value,q:s,page:1},Be()}} placeholder="Search words, definitions, examples… (FTS)" style=${"min-width:260px;flex:1"} />
      <select class="select" style=${"max-width:140px"} value=${E.value.day} onChange=${(s)=>{E.value={...E.value,day:s.target.value,page:1},Be()}} aria-label="Day filter">
        <option value="">Any day</option>${Array.from({length:19},(s,n)=>r`<option value=${String(n+1)}>Day ${n+1}</option>`)}
      </select>
      <select class="select" style=${"max-width:160px"} value=${E.value.status} onChange=${(s)=>{E.value={...E.value,status:s.target.value,page:1},Be()}} aria-label="Status filter">
        <option value="">Any status</option><option value="new">New</option><option value="learned">Learned</option><option value="uncertain">Uncertain</option><option value="missed">Missed</option>
      </select>
      <${v} icon="refresh" variant=${E.value.due?"primary":"ghost"} onClick=${()=>{E.value={...E.value,due:E.value.due?"":"true",page:1},Be()}}>Due only<//>
    </div>
    ${e.fts?r`<span class="xs muted">Search mode: ${e.fts}</span>`:null}
    ${Ne.value?Tn(Ne,t):r`
    <${pe} columns=${[{key:"word",title:"Word",render:(s)=>r`<b>${s.word}</b>`},{key:"definition",title:"Definition"},{key:"day_num",title:"Day"},{key:"status",title:"Status",render:(s)=>y({variant:Ye[s.status]||"",children:s.status})},{key:"next_review",title:"Next review",render:(s)=>r`<span class="xs muted">${s.next_review?O(s.next_review):"—"}</span>`},{key:"ease",title:"Ease",render:(s)=>r`<span class="num xs">${s.ease??2.5}</span>`}]} rows=${e.items} rowKey="id" empty=${S({title:"No words match",body:"Adjust the search or filters."})} />
    <${Xe} page=${e.page} pages=${e.pages} total=${e.total} onPage=${(s)=>{E.value={...E.value,page:s},Be()}} />`}
  </div>`}function Tn(a,e){let t=a.value,s=t.list[t.i];if(!s)return r`<div>${S({icon:"check",title:"Deck done",body:"All due words reviewed.",action:v({children:"Close",onClick:()=>a.value=null})})}</div>`;return r`<div class="stack" style=${"gap:12px"}>
    <div class=${"flashcard "+(t.flipped?"flipped":"")} role="button" tabIndex="0" aria-label="Vocabulary card — press to flip" onClick=${()=>a.value={...t,flipped:!t.flipped}}>
      <div class="word">${s.word}</div>
      <div class="def"><p>${s.definition}</p><p class="xs muted">${s.example}</p></div>
      <span class="xs muted">${t.flipped?"Grade yourself below":"Tap to reveal"}</span>
    </div>
    <div class="row" style=${"justify-content:center;gap:12px"}>
      <${v} variant="danger" icon="x" onClick=${()=>{e(s.id,"missed"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Missed<//>
      <${v} icon="warn" onClick=${()=>{e(s.id,"unsure"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Unsure<//>
      <${v} variant="primary" icon="check" onClick=${()=>{e(s.id,"known"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Known<//>
    </div>
    <div class="row xs muted" style=${"justify-content:center"}>${t.i+1} / ${t.list.length} in the due set</div>
  </div>`}var me=g({mode:"",page:1,pageSize:25}),Ya=g(null),Cs=()=>`mistakes:${me.value.mode}:${me.value.page}:${me.value.pageSize}`,Mn=()=>ee(Cs());function Ts(){let a=L(Cs(),async(s)=>{let n=new URLSearchParams;if(me.value.mode)n.set("mode",me.value.mode);n.set("page",String(me.value.page)),n.set("pageSize",String(me.value.pageSize)),s.value={loading:!1,data:await M("/api/practice/mistakes?"+n),error:null}});if(a.value.loading)return A({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Mistake library</span></nav>
    <div class="page-head"><div><span class="kicker">Wrong or low-confidence</span><h1 style=${"font-size:24px"}>Mistake library</h1></div>
      <div class="actions"><${v} variant="primary" icon="refresh" onClick=${async()=>{let s=(e.items||[]).filter((n)=>n.kind==="attempt").map((n)=>n.questionId);if(!s.length)return k("No question mistakes to re-quiz","err");try{let n=await R("/api/practice/sessions",{mode:"learning",questionIds:s.slice(0,40)});h("/practice/session/"+n.sessionId)}catch{}}}>Re-quiz these<//></div></div>
    ${e.total===0?S({icon:"check",title:"No mistakes recorded yet",body:"Wrong answers, unsure and guessed attempts, plus missed vocabulary will collect here."}):r`
    <${pe} columns=${[{key:"kind",title:"Type",render:(s)=>y({variant:s.kind==="attempt"?"danger":"warning",children:s.kind})},{key:"stem",title:"Item",render:(s)=>s.kind==="attempt"?r`<button class="small" style=${"text-align:left;cursor:pointer;font:inherit;border:0;background:none;color:var(--ink)"} onClick=${()=>Ya.value=s}>${s.stem.slice(0,90)}…</button>`:r`<b>${s.word}</b> — ${s.definition.slice(0,80)}…`},{key:"chosen",title:"Chosen / status",render:(s)=>s.kind==="attempt"?r`<span class="mono xs">${s.selectedAnswer}</span>`:y({children:s.status})},{key:"topic",title:"Topic / mode",render:(s)=>r`<span class="xs muted">${s.kind==="attempt"?s.topicTitle+" · "+s.mode:"vocabulary"}</span>`},{key:"created",title:"When",render:(s)=>r`<span class="xs muted">${s.createdAt?O(s.createdAt):"—"}</span>`}]} rows=${e.items} rowKey=${(s)=>s.kind==="attempt"?"a"+s.attemptId:"v"+s.wordId} />
    <${Xe} page=${e.page} pages=${e.pages} total=${e.total} onPage=${(s)=>{me.value={...me.value,page:s},Mn()}} />`}
    ${Ya.value?Pn(Ya):null}
  </div>`}function Pn(a){let e=a.value,t=e.answerIndex!==void 0?e.answerIndex:"?";return r`<div class="drawer-scrim" onClick=${()=>a.value=null} role="presentation"></div>
  <aside class="drawer" role="dialog" aria-label="Question review">
    <div class="drawer-head"><h3>Question review</h3><button class="icon-btn" aria-label="Close" onClick=${()=>a.value=null}>${w({name:"x",size:16})}</button></div>
    <div class="drawer-body stack">
      <p class="small">${e.stem}</p>
      ${e.choices?.length?r`<div class="stack" style=${"gap:6px"}>${e.choices.map((s,n)=>r`<div class=${["choice",n===Number(t)?"correct":"",String(n)===e.selectedAnswer?"wrong":""].join(" ")} style=${"cursor:default"}><b class="num">${String.fromCharCode(65+n)}</b><span>${s}</span></div>`)}</div>`:r`<p><b>Correct answer:</b> <span class="mono">${t}</span> — you wrote <span class="mono">${e.selectedAnswer}</span></p>`}
      ${e.explanation?r`<div class="banner info">${w({name:"info",size:16})}${e.explanation}</div>`:null}
      <${v} icon="brain" onClick=${()=>h("/practice?topic="+e.topicId)}>Practice this topic<//>
    </div>
  </aside>`}function Ms(){let a=L("review-deviations",async(m)=>{m.value={loading:!1,data:await M("/api/review/deviations"),error:null}});if(a.value.loading)return r`<div class="stack"><${S} icon="spin" title="Loading deviation queue…" /></div>`;if(a.value.error)return r`<div class="stack"><${S} icon="alertCircle" title="Unable to load deviations" body=${a.value.error} /></div>`;let e=a.value.data&&a.value.data.deviations||[],t=g(!1),s=g(""),n=g(""),i=g(""),o=g(""),l=g(""),c=g(null),p=g(""),d=g(""),f=()=>ee("review-deviations"),b=async()=>{let m=String(s.value).trim(),T=String(n.value).trim(),x=String(i.value).trim();if(!m||!T||!x){k("What happened, cause, and correction rule are all required.","err");return}Y();try{await R("/api/evidence",{kind:"deviation",payload:{whatHappened:m,cause:T,correctionRule:x,topicId:o.value||null,questionId:l.value||null}}),X(),t.value=!1,s.value="",n.value="",i.value="",o.value="",l.value="",k("Deviation logged — it clears after the exit rule is met (2 clean / 2 rungs)."),f()}catch{Z()}},u=(m)=>{p.value="",d.value="",c.value=m,Y(),M(`/api/review/deviations/${m.id}/requiz`).then((T)=>{if(X(),T.question)c.value={...m,question:T.question};else k("No re-quiz question available for this topic.","err"),c.value=null}).catch(()=>{Z(),k("Re-quiz could not be loaded.","err"),c.value=null})},C=async()=>{let m=c.value;if(!m||!m.question)return;let T=String(p.value).trim();if(!T){k("Select an answer before submitting.","err");return}Y();try{let x=await R(`/api/review/deviations/${m.id}/answer`,{questionId:m.question.id,selectedAnswer:T});if(X(),x.closed)k("Deviation closed — exit rule met (2 clean across 2 rungs)."),c.value=null,f();else k(`Re-quiz recorded (${x.lastResult}). Streak ${x.cleanStreak}/2, rung ${x.rung}.`),c.value=null,f()}catch(x){Z(),d.value=x.message||"Re-quiz failed."}},D=e.length?r`<${pe} columns=${[{key:"questionStem",title:"Item",render:(m)=>r`<div><b>${(m.questionStem||m.topicTitle||"deviation").slice(0,120)}</b><div class="xs muted">${m.questionDifficulty?m.questionDifficulty+" · ":""}${m.topicTitle||""}</div></div>`},{key:"cause",title:"Cause",render:(m)=>r`<span class="xs">${m.cause||"—"}</span>`},{key:"rule",title:"Correction rule",render:(m)=>r`<span class="xs">${m.correctionRule||"—"}</span>`},{key:"rung",title:"Rung",render:(m)=>r`<span class="num xs">${m.rung}</span>`},{key:"streak",title:"Clean streak",render:(m)=>r`<span class="num xs">${m.cleanStreak} / 2</span>`},{key:"actions",title:"Next step",render:(m)=>v({size:"sm",variant:"primary",onClick:()=>u(m),children:m.cleanStreak>=1?"Re-quiz (rung 2)":"Re-quiz"})}]} rows=${e} rowKey="id" />`:null;return r`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Deviation Review</span></nav>
    <div class="page-head"><div><span class="kicker">Correction loop · blameless</span><h1 style=${"font-size:24px"}>Deviation Review</h1>
      <p class="small muted" style=${"max-width:720px"}>Wrong answers and guesses open a deviation here. Record cause + correction rule, then re-quiz on a hard item. Two clean solves across two rungs close it; a miss resets the streak.</p></div>
      <div class="actions">${v({variant:"primary",icon:"plus",onClick:()=>t.value=!0,children:"Log a deviation"})}</div></div>

    ${t?r`<div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">Log a deviation (blameless)</span><h3>What happened?</h3></div></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        <div class="field"><label>What happened?</label><span class="help">Describe the outcome factually, without blame.</span><textarea class="textarea" value=${s.value} onInput=${(m)=>s.value=m.target.value} rows=${2} /></div>
        <div class="field"><label>Cause</label><span class="help">What contributed to the mistake (e.g. time pressure, misread, rusty skill).</span><input class="input" value=${n.value} onInput=${(m)=>n.value=m.target.value} /></div>
        <div class="field"><label>Correction rule</label><span class="help">One sentence you will apply next time.</span><input class="input" value=${i.value} onInput=${(m)=>i.value=m.target.value} /></div>
        <div class="field"><label>Topic (optional)</label><input class="input" value=${o.value} onInput=${(m)=>o.value=m.target.value} placeholder="e.g. linear-equations" /></div>
        <div class="field"><label>Question (optional)</label><input class="input" value=${l.value} onInput=${(m)=>l.value=m.target.value} placeholder="question id" /></div>
      </div>
      <div class="row" style=${"margin-top:12px;gap:8px"}>
        ${v({onClick:()=>t.value=!1,children:"Cancel"})}
        ${v({variant:"primary",onClick:b,disabled:!(s.value&&n.value&&i.value),children:"Log deviation"})}
      </div>
    </div>`:null}

    ${e.length===0?S({icon:"check",title:"Deviation queue is empty",body:"All corrections have met the exit rule. New wrong or guessed answers open deviations here."}):D}
    ${c.value?Rn(c.value,p,C,()=>c.value=null,d.value):null}
  </div>`}function Rn(a,e,t,s,n){let i=a.question,o=(c)=>{e.value=String(c)},l=i.choices?.length?i.choices.map((c,p)=>v({size:"sm",variant:e.value===String(p)?"primary":"subtle",onClick:()=>o(p),children:r`<b class="num">${String.fromCharCode(65+p)}</b> <span>${c}</span>`})):null;return r`<div class="overlay-scrim" role="presentation" onClick=${s}></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Re-quiz" style=${"width:min(560px,92vw)"}>
    <div class="drawer-head"><h3>Re-quiz · ${a.topicTitle||a.topicId}</h3><button class="icon-btn" aria-label="Close" onClick=${s}>${String.fromCharCode(215)}</button></div>
    <div class="drawer-body stack" style=${"gap:12px"}>
      <p class="small muted">Rung ${a.rung} · clean streak ${a.cleanStreak} / 2</p>
      <p>${i.stem}</p>
      ${l?r`<div class="stack" style=${"gap:8px"}>${l}</div>`:r`<div class="field"><label>Your answer</label><input class="input" value=${e.value} onInput=${(c)=>e.value=c.target.value} /></div>`}
      ${n?r`<span class="error" role="alert">${n}</span>`:null}
    </div>
    <div class="drawer-foot row" style=${"justify-content:flex-end;gap:8px"}>
      <button class="btn btn-subtle" onClick=${s}>Cancel</button>
      <button class="btn btn-primary" onClick=${t} disabled=${!e.value}>Submit</button>
    </div>
  </aside>`}function Ps({day:a}){let e=Number(a),t=L(`gate-ceremony-${e}`,async(m)=>{m.value={loading:!1,data:await M(`/api/gates/${e}`),error:null}});if(t.value.loading)return r`<div class="stack"><${S} icon="spin" title="Loading gate ceremony…" /></div>`;if(t.value.error)return r`<div class="stack"><${S} icon="alertCircle" title="Gate ceremony unavailable" body=${t.value.error} /></div>`;let s=t.value.data||{},n=s.gateRun,i=g(!1),o=g(""),l=async()=>{let m=String(o.value);if(!m)return;try{await R(`/api/gates/${e}/apply`,{contingencyId:m}),i.value=!1,k("Contingency applied — the day's plan is re-derived."),t.value.refetch(),h("/mission")}catch(T){k(T.message||"Contingency could not be applied.","err")}},c=Boolean(s.passed),p=s.band||"—",d=s.contingency||"—",f=Boolean(n),b=f?"Gate score · "+O(n.created_at):"No score recorded yet",u=f?"Band decision":"Record the gate score",C=!f?r`<p class="small muted">This checkpoint has no gate score on file. Record it through the Mocks / score-entry surface (source-labeled), then return here for the band decision and contingency.</p>
    <div class="row" style=${"gap:8px"}>
      ${v({variant:"primary",onClick:()=>h("/analytics/mocks"),children:"Record score in Mocks"})}
      ${v({onClick:()=>h("/mission"),children:"Back to Mission Control"})}
    </div>`:null,D=s.actions&&s.actions.length?r`<ul class="xs muted" style=${"margin:6px 0 0 18px"}>${s.actions.map((m)=>r`<li>${m}</li>`)}</ul>`:r`<p class="xs muted">No contingency actions defined for this band.</p>`;return r`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/mission">Mission Control</a><span class="sep">/</span><span>Gate · Day ${e}</span></nav>
    <div class="page-head"><div><span class="kicker">Gate ceremony</span><h1 style=${"font-size:24px"}>Day ${e} checkpoint</h1></div></div>

    <div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">${b}</span><h3>${u}</h3></div></div>
      ${C}
      ${f?r`
        <div class="grid-3" style=${"margin-top:10px"}>
          <${P} label="Total" value=${n.total_score} icon="target" /><${P} label="R&W" value=${n.rw_score} icon="target" /><${P} label="Math" value=${n.math_score} icon="target" /><${P} label="Source" value=${n.source||"—"} icon="info" />
        </div>
        <div class="row" style=${"gap:10px;align-items:center;margin-top:12px"}>
          ${y({variant:c?"success":"danger",children:c?"Passed · "+p:"Below band · "+p})}
          <span class="xs muted">Band thresholds come from policy data (gate_band), not code.</span>
        </div>
        <div class="stack" style=${"margin-top:12px"}>
          <span class="kicker">Contingency: ${d}</span>
          ${D}
        </div>
        <div class="actions" style=${"margin-top:14px"}>
          ${v({variant:"primary",icon:"refresh",onClick:()=>{o.value=d,i.value=!0},children:"Apply contingency"})}
          ${v({onClick:()=>h("/mission"),children:"Back to Mission Control"})}
        </div>`:null}
    </div>

    ${i.value?r`<div class="overlay-scrim" role="presentation" onClick=${()=>i.value=!1}></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Apply contingency" style=${"width:min(520px,92vw)"}>
      <div class="drawer-head"><h3>Apply contingency</h3><button class="icon-btn" aria-label="Close" onClick=${()=>i.value=!1}>${String.fromCharCode(215)}</button></div>
      <div class="drawer-body stack" style=${"gap:10px"}>
        <div class="field"><label>Contingency to apply</label><span class="help">Applying re-derives today's plan under this contingency (load curve, protected core). The gate record itself stays immutable.</span><input class="input" value=${o.value} onInput=${(m)=>o.value=m.target.value} /></div>
      </div>
      <div class="drawer-foot row" style=${"justify-content:flex-end;gap:8px"}>
        <button class="btn btn-subtle" onClick=${()=>i.value=!1}>Cancel</button>
        <button class="btn btn-primary" onClick=${l} disabled=${!o.value}>Apply</button>
      </div>
    </aside>`:null}
  </div>`}var Rs=(a,e)=>a===null||a===void 0?e:a,Ds=[["listening","Listening"],["academic-reading","Academic Reading"],["writing-task-1","Writing Task 1"],["writing-task-2","Writing Task 2"],["speaking","Speaking"]];function As(){let a=L("ielts-overview",async(t)=>{t.value={loading:!1,data:await M("/api/ielts/overview")}});if(a.value.loading)return A({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS Academic Workspace</span><h1 style=${"font-size:24px"}>IELTS position</h1></div>
      <div class="actions"><${v} icon="pen" onClick=${()=>h("/ielts/assessments")}>Assessments<//><${v} icon="layers" onClick=${()=>h("/ielts/progress")}>Progress<//></div></div>
    <div class="banner">${w({name:"info",size:16})} ${e.boundary}</div>
    <div class="grid-3">
      ${e.modules.map((t)=>r`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
        onClick=${()=>h("/ielts/"+t.module)}>
        <div class="spread"><b>${Ds.find((s)=>s[0]===t.module)?.[1]||t.module}</b>${t.latestBand!==null&&t.latestBand!==void 0?y({variant:"accent",children:"band "+t.latestBand}):y({children:"no band yet"})}</div>
        <div class="xs muted">${t.assessmentsLogged} assessments logged${t.bandsTotal?" · "+t.bandsTotal+" bands":""}</div>
        ${w({name:"chevronRight",size:16})}
      </button>`)}
    </div>
    <${_}><span class="kicker">Fixed mission timeline</span><h3>IELTS missions inside the 19-day plan</h3>
      <div class="stack" style=${"margin-top:8px;gap:6px"}>
        ${e.missions.map((t)=>r`<div class="task-row ${t.completed?"done":""}">
          <input type="checkbox" class="task-check" checked=${t.completed} disabled aria-label=${t.title} />
          <div style=${"flex:1"}><div class="task-title" onClick=${()=>h("/ielts/mission/day-"+String(t.day).padStart(2,"0"))}>${t.title}</div><div class="xs muted">Day ${t.day} · ${t.minutes} min</div></div>
        </div>`)}
      </div>
    <//>
  </div>`}function Is({module:a}){let e=Ds.find((o)=>o[0]===a)?.[1];if(!e)return S({title:"Module not found",action:v({children:"Back to IELTS",onClick:()=>h("/ielts")})});let t=L("ielts-statics",async(o)=>{o.value={loading:!1,data:await M("/api/ielts/statics")}});if(t.value.loading)return A({lines:6});let s=t.value.data,n=(s.lessons||[]).find((o)=>o.module===a),i=(s.actions||[]).filter((o)=>o.module===a);return r`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${e}</span></nav>
    <div class="page-head"><div><span class="kicker">IELTS module</span><h1 style=${"font-size:24px"}>${e}</h1></div>
      <${v} icon="pen" onClick=${()=>h("/ielts/assessments")}>Log an assessment<//></div>
    ${n?r`<${_}><span class="kicker">Lesson</span><h3>${n.title}</h3>
      <div class="lesson-body stack" style=${"margin-top:8px"}>${(n.pages||[]).map((o,l)=>r`<section key=${l}><h4>${o.heading}</h4><p class="small">${o.body}</p></section>`)}</div>
    <//>`:null}
    <${_}><span class="kicker">Pillar actions</span><h3>Practice actions for this module</h3>
      <div class="stack" style=${"margin-top:8px;gap:6px"}>${i.map((o)=>r`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${o.title}</div><div class="xs muted">${Rs(o.minutes,20)} min · ${o.kind||"practice"}</div></div></div>`)}</div>
    <//>
  </div>`}function Es({day:a}){let e=L("ielts-overview",async(s)=>{s.value={loading:!1,data:await M("/api/ielts/overview")}});if(e.value.loading)return A({lines:4});let t=(e.value.data?.missions||[]).filter((s)=>String(s.day)===a);if(!t.length)return S({title:"No mission on this day",action:v({children:"Back to IELTS",onClick:()=>h("/ielts")})});return r`<div class="stack">
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>Day ${a}</span></nav>
    <div class="page-head"><div><span class="kicker">Fixed mission</span><h1 style=${"font-size:24px"}>Day ${a} IELTS mission</h1></div></div>
    ${t.map((s)=>r`<${_}><div class="spread"><h3>${s.title}</h3>${s.completed?y({variant:"success",children:"completed"}):y({children:"open"})}</div>
      <p class="small">${s.description}</p>
      <div class="row xs muted" style=${"gap:12px"}><span>${s.minutes} min</span><span>${(s.actionIds||[]).length} actions</span></div>
      <${v} size="sm" icon="pen" style=${"margin-top:8px"} onClick=${()=>h("/ielts/assessments")}>Record the outcome<//>
    <//>`)}
  </div>`}var Oe=g(null);function zs(){let a=L("ielts-assessments",async(n)=>{n.value={loading:!1,data:await M("/api/ielts/assessments")}}),e=()=>ee("ielts-assessments");if(a.value.loading)return A({lines:6});let t=a.value.data?.assessments||[],s=async(n)=>{if(!confirm("Delete this assessment record? This cannot be undone."))return;await Kt("/api/ielts/assessments/"+n),k("Assessment deleted"),e()};return r`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Score tracker · manual entry</span><h1 style=${"font-size:24px"}>IELTS assessments</h1>
      <p class="muted small" style=${"max-width:640px"}>Bands are entered by hand from a teacher or a scored practice test — Rainforce never auto-scores essays or speech. Full mocks carry five component bands.</p></div>
      <div class="actions"><${v} variant="primary" icon="plus" onClick=${()=>Oe.value={date:"",type:"listening",scores:[]}}>New assessment<//></div></div>
    ${t.length===0?S({icon:"pen",title:"No assessments yet",body:"Log your first scored practice to start the band history.",action:v({variant:"primary",children:"Add assessment",onClick:()=>Oe.value={date:"",type:"listening",scores:[]}})}):r`
    <${pe} columns=${[{key:"assessmentDate",title:"Date",render:(n)=>O(n.assessmentDate)},{key:"type",title:"Type",render:(n)=>y({children:n.type})},{key:"title",title:"Title / provider",render:(n)=>r`<span class="small">${n.title||"—"}<span class="xs muted"> · ${n.provider||""}</span></span>`},{key:"bands",title:"Bands (0–9)",render:(n)=>r`<span class="num">${(n.scores||[]).map((i)=>i.component.split("-")[0]+" "+i.band).join(" · ")||"planned"}</span>`},{key:"completionState",title:"State",render:(n)=>y({variant:n.completionState==="completed"?"success":n.completionState==="planned"?"":"accent",children:n.completionState})},{key:"actions",title:"",render:(n)=>r`<div class="row"><button class="icon-btn" aria-label="Edit" onClick=${()=>Oe.value=n}>${w({name:"edit",size:14})}</button><button class="icon-btn" aria-label="Delete" onClick=${()=>s(n.id)}>${w({name:"trash",size:14})}</button></div>`}]} rows=${t} rowKey="id" />`}
    ${Oe.value?Dn(Oe,()=>{Oe.value=null,e()}):null}
  </div>`}var je=g(null);function Dn(a,e){let t=a.value,s=!t.id;if(je.value===null||je.value._id!==(t.id||"new"))je.value={...t,band:t.scores?.[0]?.band??null,_id:t.id||"new"};let n=je,i=async()=>{let o={assessmentDate:n.value.date||t.assessmentDate,type:t.type||n.value.type,completionState:t.completionState||"completed",title:t.title,provider:t.provider,scores:n.value.band!==null&&n.value.band!==""?[{component:t.type==="full-mock"?"listening":t.type,band:Number(n.value.band)}]:[]};try{if(s)await R("/api/ielts/assessments",o);else await Gt("/api/ielts/assessments/"+t.id,o);je.value=null,k(s?"Assessment recorded":"Assessment updated"),e()}catch{}};return ma({open:!0,title:s?"New IELTS assessment":"Edit: "+(t.title||t.type),onClose:()=>{a.value=null,je.value=null},children:r`<div>
      <${Q} label="Assessment date"><${B} type="date" value=${n.value.date||t.assessmentDate||""} onInput=${(o)=>n.value={...n.value,date:o.target.value}} /><//>
      <${Q} label="Band (0–9, half steps)" help="Entered manually from your scored practice or teacher feedback."><${B} type="number" step="0.5" min="0" max="9" value=${Rs(n.value.band,"")} onInput=${(o)=>n.value={...n.value,band:o.target.value}} /><//>
      <p class="xs muted">Type: ${t.type} · provider: ${t.provider||"—"}</p>
    </div>`,footer:[v({variant:"ghost",children:"Cancel",onClick:()=>a.value=null}),v({variant:"primary",children:s?"Record":"Save",onClick:i})]})}function qs(){let a=L("ielts-progress",async(t)=>{t.value={loading:!1,data:await M("/api/ielts/progress")}});if(a.value.loading)return A({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS only</span><h1 style=${"font-size:24px"}>Band history</h1></div>
      <${y} variant="accent">IELTS 0–9 half bands</${y}></div>
    ${e.n===0?S({icon:"chart",title:"No assessments yet",body:"Band trends appear after your first logged assessment."}):r`<div class="grid-2">
      ${Object.entries(e.series).filter(([,t])=>t.length).map(([t,s])=>r`<${_}>
        <span class="kicker">${t}</span><h3>Band over time</h3>
        ${ha({series:[s.map((n)=>n.band)],labels:s.map((n)=>n.date.slice(5))})}
        <div class="xs muted">Latest: <b class="num">${s[s.length-1].band}</b> over ${s.length} assessments</div>
      <//>`)}
    </div>`}
  </div>`}var Xa=(a,e)=>a===null||a===void 0?e:a;function Ls(){let a=L("analytics-main",async(l)=>{let[c,p,d,f,b]=await Promise.all([M("/api/analytics/summary"),M("/api/analytics/trend"),M("/api/analytics/domains"),M("/api/analytics/weakness"),M("/api/analytics/pace")]);l.value={loading:!1,data:{summary:c,trend:p,domains:d,weakness:f,pace:b}}});if(a.value.loading)return A({lines:8});let{summary:e,trend:t,domains:s,weakness:n,pace:i}=a.value.data,o=e.attempts.total>0;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Measured, honestly</span><h1 style=${"font-size:24px"}>Analytics</h1></div>
      <div class="actions"><${v} icon="clock" onClick=${()=>h("/analytics/mocks")}>Mocks & bands<//><${v} icon="list" onClick=${()=>h("/analytics/history")}>Attempt history<//></div></div>
    ${!o?r`<div class="banner info">${w({name:"info",size:16})} Accuracy and pace charts appear after your first 10 attempts — small samples mislead.</div>`:null}
    <div class="grid-4">
      <${P} label="Accuracy" value=${e.attempts.accuracy} unit="%" icon="target" delta=${"n = "+e.attempts.n} empty=${e.attempts.n===0} />
      <${P} label="Learning pace" value=${e.pace.learning.secondsPerQuestion} unit="s/q" icon="clock" delta=${"n = "+e.pace.learning.n} empty=${!e.pace.learning.n} />
      <${P} label="Active days" value=${e.streakDays} icon="calendar" />
      <${P} label="Coverage" value=${e.coverage.topicsPractised} unit=${"/ "+e.coverage.topicsTotal+" topics"} icon="layers" />
    </div>
    <div class="grid-2">
      <${_}><span class="kicker">Trend</span><h3>Accuracy over time</h3>
        ${t.series.length===0?S({icon:"chart",title:"No attempts yet"}):ha({series:[t.series.map((l)=>l.rolling7??l.accuracy??0)],labels:t.series.map((l)=>l.date.slice(5)),yMax:100})}
        <div class="xs muted">7-day rolling accuracy; each point carries its n.</div>
      <//>
      <${_}><span class="kicker">Domains</span><h3>Accuracy by area</h3>
        ${Ua({values:s.domains.map((l)=>l.accuracy??0),labels:s.domains.map((l)=>l.domain.split(" ").map((c)=>c.slice(0,6)).join(" ")),color:2})}
        <div class="xs muted">${s.domains.map((l)=>l.subject+" · "+l.domain+": "+(l.accuracy===null?"—":l.accuracy+"%")+" (n="+l.attempts+")").join(" · ")}</div>
      <//>
    </div>
    <div class="grid-2">
      <${_}><span class="kicker">Weakness ranking</span><h3>Where to spend time</h3>
        ${n.weakness.length===0?S({title:"Nothing ranked yet",body:n.note}):r`<div class="stack" style=${"margin-top:8px;gap:6px"}>${n.weakness.slice(0,8).map((l)=>r`<div class="spread"><span class="small">${l.title}</span><span class="xs muted">${l.accuracy}% (n=${l.attempts}) · score ${l.score}</span></div>`)}</div>`}
        <div class="xs muted">${n.note}</div>
      <//>
      <${_}><span class="kicker">Pace</span><h3>Seconds per question</h3>
        ${Ua({values:[i.distribution.under15,i.distribution.from15to30,i.distribution.from30to45,i.distribution.from45to60,i.distribution.over60],labels:["<15s","15–30","30–45","45–60",">60s"],color:3})}
        <div class="xs muted">n = ${i.n} timed attempts.</div>
      <//>
    </div>
  </div>`}var ka=g(null),Za=g(!1);function An({mocks:a,sources:e}){if(ka.value===null){let o=a.find((l)=>!l.total_score)||a[0];ka.value=o?{id:String(o.id),rwScore:o.rw_score??"",mathScore:o.math_score??"",source:o.source||"bluebook",notes:o.notes||""}:{id:"1",rwScore:"",mathScore:"",source:"bluebook",notes:""}}let t=ka,s=async()=>{Za.value=!0;try{await R("/api/mock",{id:Number(t.value.id),rwScore:Number(t.value.rwScore),mathScore:Number(t.value.mathScore),source:t.value.source,notes:t.value.notes}),k("Checkpoint score recorded"),ka.value=null,ee("analytics-mocks"),await ie()}catch{}Za.value=!1},n=String(t.value.rwScore)!==""&&String(t.value.mathScore)!=="",i=a.find((o)=>String(o.id)===t.value.id);return r`<${_}><div class="spread"><div><span class="kicker">Score entry</span><h3>Record a checkpoint score</h3></div>
      ${i?.source==="simulation"?r`<${y} variant="warning">non-adaptive simulation</${y}>`:null}</div>
    <p class="small muted">Official checkpoints are Bluebook; paper tests and Question Bank sessions are labeled as such. Section simulations are practice, not official — they are always labeled non-adaptive.</p>
    <div class="grid-3" style=${"margin-top:10px"}>
      <${ne} options=${a.map((o)=>({value:String(o.id),label:`Test ${o.id} — Day ${o.planned_day}${o.total_score?" (scored)":""}`}))} value=${t.value.id}
        onChange=${(o)=>{let l=a.find((c)=>String(c.id)===o.target.value);t.value={id:o.target.value,rwScore:l?.rw_score??"",mathScore:l?.math_score??"",source:l?.source||"bluebook",notes:l?.notes||""}}} aria-label="Checkpoint test" />
      <${B} type="number" min="200" max="800" placeholder="R&W (200–800)" value=${t.value.rwScore} onInput=${(o)=>t.value={...t.value,rwScore:o.target.value}} aria-label="R&W score" />
      <${B} type="number" min="200" max="800" placeholder="Math (200–800)" value=${t.value.mathScore} onInput=${(o)=>t.value={...t.value,mathScore:o.target.value}} aria-label="Math score" />
      <${ne} options=${e.map((o)=>({value:o.id,label:o.label}))} value=${t.value.source} onChange=${(o)=>t.value={...t.value,source:o.target.value}} aria-label="Score source" />
      <${B} placeholder="Notes (optional)" value=${t.value.notes} onInput=${(o)=>t.value={...t.value,notes:o.target.value}} aria-label="Score notes" />
      <${v} variant="primary" icon="check" loading=${Za.value} disabled=${!n} onClick=${s}>${i?.total_score?"Replace score":"Record score"}</${v}>
    </div>
  <//>`}function Ns(){let a=L("analytics-mocks",async(i)=>{let[o,l]=await Promise.all([M("/api/analytics/mocks"),M("/api/ielts/progress")]);i.value={loading:!1,data:{mocks:o,ielts:l}}});if(a.value.loading)return A({lines:6});let e=a.value.data.mocks.mocks,t=a.value.data.mocks.sources||[],s=a.value.data.ielts,n=(i)=>t.find((o)=>o.id===i)?.label||i||"—";return r`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Mocks & assessments</span></nav>
    <div class="page-head"><div><span class="kicker">Official checkpoints</span><h1 style=${"font-size:24px"}>Mock results</h1></div></div>
    <${An} mocks=${e} sources=${t} />
    <${_}><div class="spread"><div><span class="kicker">SAT scale</span><h3>Bluebook practice tests</h3></div><${y} variant="accent">Sections 200–800</${y}></div>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Test</th><th>Planned day</th><th>R&W</th><th>Math</th><th>Total</th><th>Source</th><th>Submitted</th></tr></thead><tbody>
        ${e.map((i)=>r`<tr><td>${i.id===1?"Bluebook 1":"Bluebook 2"}</td><td>Day ${i.planned_day} (${O(i.test_date)})</td>
          <td class="num">${Xa(i.rw_score,"—")}</td><td class="num">${Xa(i.math_score,"—")}</td><td class="num">${Xa(i.total_score,"—")}</td>
          <td class="xs">${i.total_score?n(i.source):"—"}</td><td class="xs">${i.submitted_at?O(i.submitted_at):"—"}</td></tr>`)}
      </tbody></table></div>
    <//>
    <${_}><div class="spread"><div><span class="kicker">IELTS scale</span><h3>Assessment bands</h3></div><${y} variant="accent">0–9 half bands</${y}></div>
      ${s.n===0?S({title:"No IELTS assessments yet",action:v({children:"Open assessments",onClick:()=>h("/ielts/assessments")})}):r`<div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${Object.entries(s.series).filter(([,i])=>i.length).map(([i,o])=>r`<div class="spread"><span class="small">${i}</span><span class="num"><b>${o[o.length-1].band}</b> <span class="xs muted">· ${o.length} assessments</span></span></div>`)}
        <${v} size="sm" onClick=${()=>h("/ielts/progress")}>Open band history<//>
      </div>`}
    <//>
  </div>`}var F=g({topic:"",mode:"",outcome:"",page:1,pageSize:25});function Bs(){let a=()=>`history:${F.value.mode}:${F.value.outcome}:${F.value.page}:${F.value.pageSize}`,e=L(a(),async(i)=>{let o=new URLSearchParams;if(F.value.mode)o.set("mode",F.value.mode);if(F.value.outcome)o.set("outcome",F.value.outcome);o.set("page",String(F.value.page)),o.set("pageSize",String(F.value.pageSize)),i.value={loading:!1,data:await M("/api/analytics/history?"+o)}}),t=()=>ee(a());if(e.value.loading)return A({lines:6});let s=e.value.data;return r`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Attempt history</span></nav>
    <div class="page-head"><div><span class="kicker">Append-only log</span><h1 style=${"font-size:24px"}>Attempt history</h1></div>
      <div class="actions"><${v} icon="download" onClick=${()=>{let i=[["id","date","question","topic","mode","selected","correct","seconds","confidence"]].concat(s.items.map((o)=>[o.id,o.createdAt,o.stem.replace(/"/g,"'").slice(0,80),o.topicTitle,o.mode,o.selectedAnswer,o.correct?1:0,o.seconds,o.confidence||""]));ya("rainforce-attempt-history.csv",i.map((o)=>o.map((l)=>`"${l}"`).join(",")).join(`
`),"text/csv"),k("CSV downloaded")}}>Export CSV (page)<//></div></div>
    <div class="row" style=${"gap:12px"}>
      <${ne} options=${[{value:"",label:"Any mode"},{value:"learning",label:"Learning"},{value:"exam",label:"Exam"}]} value=${F.value.mode}
        onChange=${(i)=>{F.value={...F.value,mode:i.target.value,page:1},t()}} aria-label="Mode filter" />
      <${ne} options=${[{value:"",label:"Any outcome"},{value:"correct",label:"Correct"},{value:"wrong",label:"Wrong"}]} value=${F.value.outcome}
        onChange=${(i)=>{F.value={...F.value,outcome:i.target.value,page:1},t()}} aria-label="Outcome filter" />
    </div>
    ${s.total===0?S({title:"No attempts match"}):r`
    <${pe} columns=${[{key:"createdAt",title:"Date",render:(i)=>O(i.createdAt)},{key:"stem",title:"Question",render:(i)=>r`<span class="small">${i.stem.slice(0,70)}…</span>`},{key:"topicTitle",title:"Topic"},{key:"mode",title:"Mode",render:(i)=>y({children:i.mode})},{key:"correct",title:"Result",render:(i)=>y({variant:i.correct?"success":"danger",children:i.correct?"correct":"wrong"})},{key:"confidence",title:"Confidence"},{key:"seconds",title:"Time",render:(i)=>r`<span class="num xs">${i.seconds}s</span>`}]} rows=${s.items} rowKey="id" />
    <${Xe} page=${s.page} pages=${s.pages} total=${s.total} onPage=${(i)=>{F.value={...F.value,page:i},t()}} />`}
  </div>`}var he=g(null),et=g(!1);function Os(){let a=async()=>{let i=await(await fetch("/api/export")).text();ya("rainforce-study-backup.json",i),k("Backup v4 downloaded")},e=async(n)=>{let i=n.target.files?.[0];if(!i)return;try{let o=JSON.parse(await i.text()),l=Object.keys(o.tables||{});he.value={version:o.schemaVersion,tables:l,counts:l.map((c)=>`${c}: ${o.tables[c].length}`),parsed:o}}catch{k("Not a valid Rainforce backup","err")}n.target.value=""},t=async()=>{if(!confirm("Importing replaces current progress with the backup's snapshot. Continue?"))return;et.value=!0;try{let n=await R("/api/import",he.value.parsed);k(n.message||"Backup restored"),he.value=null,await ie()}catch{}et.value=!1},s=async()=>{let n=prompt("Type RESET STUDY PROGRESS to erase all study records:");if(n!=="RESET STUDY PROGRESS")return;await R("/api/reset",{confirm:n}),k("Study progress reset"),await ie()};return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Data</span><h1 style=${"font-size:24px"}>Import, export, inspect</h1>
      <p class="muted small" style=${"max-width:640px"}>The only place study data is moved or erased. Imports replace progress with the backup's snapshot; the reset is the single destructive action and stays behind a typed confirmation.</p></div></div>
    <div class="grid-3">
      <${_}><span class="kicker">Backup</span><h3>Export (format v4)</h3>
        <p class="small muted">Full superset: SAT + IELTS records, sessions, SRS state, campaign.</p>
        <${v} variant="primary" icon="download" onClick=${a}>Download backup<//>
      <//>
      <${_}><span class="kicker">Restore</span><h3>Import (v1/v2/v3/v4)</h3>
        <p class="small muted">A preview summary appears before anything changes.</p>
        <label class="btn btn-subtle" style=${"cursor:pointer"}>${w({name:"upload",size:16})} Choose backup file<input type="file" accept=".json,application/json" style=${"display:none"} onChange=${e} /></label>
      <//>
      <${_}><span class="kicker">Inspection</span><h3>Integrity & counts</h3>
        <p class="small muted">Table counts, integrity check, schema and pack versions.</p>
        <${v} icon="database" onClick=${()=>h("/data/inspect")}>Open inspector<//>
      <//>
    </div>
    <div class="danger-zone">
      <span class="kicker" style=${"color:var(--danger)"}>Danger zone</span>
      <h3 style=${"margin-top:4px"}>Reset study progress</h3>
      <p class="small">Erases attempts, reviews, assessments, and task completion. Content stays. Requires the typed confirmation.</p>
      <${v} variant="danger" icon="trash" onClick=${s}>Reset study progress<//>
    </div>
    ${he.value?ma({open:!0,title:"Import preview",onClose:()=>he.value=null,children:r`<div class="stack">
        <p class="small">Backup format v${he.value.version} · ${he.value.tables.length} tables</p>
        <ul class="small muted" style=${"max-height:220px;overflow:auto"}>${he.value.counts.map((n)=>r`<li>${n}</li>`)}</ul>
        <p class="xs muted">This replaces current progress with the snapshot above.</p>
      </div>`,footer:[v({variant:"ghost",children:"Cancel",onClick:()=>he.value=null}),v({variant:"primary",loading:et.value,children:"Import backup",onClick:t})]}):null}
  </div>`}function js(){let a=L("data-inspect",async(t)=>{t.value={loading:!1,data:await M("/api/data/inspect")}});if(a.value.loading)return A({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/data">Data</a><span class="sep">/</span><span>Inspect</span></nav>
    <div class="page-head"><div><span class="kicker">Integrity</span><h1 style=${"font-size:24px"}>Database inspection</h1></div>
      <${y} variant=${e.integrity==="ok"?"success":"danger"}>integrity_check: ${e.integrity}<//></div>
    <div class="grid-4">
      <${P} label="Schema version" value=${e.schemaVersion} icon="database" />
      <${P} label="DB size" value=${(e.dbSizeBytes/1024).toFixed(1)} unit="KB" icon="database" />
      <${P} label="Vocabulary search" value=${e.ftsMode} icon="search" />
      <${P} label="Content packs" value=${Object.keys(e.packs).length} icon="layers" delta=${Object.entries(e.packs).map(([t,s])=>`${t} v${s}`).join(" · ")} />
    </div>
    <${_}><span class="kicker">Record counts</span><h3>Every table</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Table</th><th>Rows</th></tr></thead>
        <tbody>${Object.entries(e.counts).map(([t,s])=>r`<tr><td>${t}</td><td class="num">${s}</td></tr>`)}</tbody></table></div>
    <//>
  </div>`}var xa=g(""),wa=g("");function Ws(){let a=L("resources",async(n)=>{n.value={loading:!1,data:await M("/api/resources")}});if(a.value.loading)return A({lines:5});let e=(a.value.data?.resources||[]).filter((n)=>(!xa.value||(n.name+n.supports).toLowerCase().includes(xa.value.toLowerCase()))&&(!wa.value||n.kind===wa.value)),t=[...new Set((a.value.data?.resources||[]).map((n)=>n.kind))],s={};for(let n of e)(s[n.kind]||=[]).push(n);return r`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Curated</span><h1 style=${"font-size:24px"}>Resources</h1>
      <p class="muted small" style=${"max-width:640px"}>Official, partner, and tool links with their context. External links open in a new tab; Rainforce stays local.</p></div></div>
    <div class="row" style=${"gap:12px"}>
      <input class="input" style=${"max-width:320px"} placeholder="Search resources…" value=${xa.value} onInput=${(n)=>xa.value=n.target.value} aria-label="Search resources" />
      <select class="select" style=${"max-width:200px"} value=${wa.value} onChange=${(n)=>wa.value=n.target.value} aria-label="Kind filter">
        <option value="">All kinds</option>${t.map((n)=>r`<option value=${n}>${n}</option>`)}
      </select>
    </div>
    ${Object.entries(s).map(([n,i])=>r`<section key=${n}>
      <div class="section-head"><h2>${n}</h2><span class="xs muted">${i.length} links</span></div>
      <div class="grid-2">${i.map((o)=>r`<a class="card card-pad" href=${o.url} target="_blank" rel="noopener noreferrer" style=${"text-decoration:none;color:inherit;display:block"}>
        <div class="spread"><b class="small">${o.name}</b>${o.recommended==="yes"?y({variant:"success",children:"recommended"}):null}</div>
        <p class="xs muted" style=${"margin:6px 0 0"}>${o.supports}</p>
        <div class="row xs muted" style=${"gap:10px"}><span>${o.access}</span><span>${o.kind}</span></div>
      </a>`)}</div>
    </section>`)}
    ${e.length===0?S({title:"No resources match"}):null}
  </div>`}var Sa=g(null);function In(){let a=L("campaign-baseline",async(c)=>{c.value={loading:!1,data:await M("/api/campaign/baseline")}});if(a.value.loading)return A({lines:4});if(a.value.error)return S({title:"Baseline unavailable",body:a.value.error});let e=a.value.data,t=e.baseline;if(Sa.value===null||Sa.value._b!==e)Sa.value={total:t?.total??"",rw:t?.rw??"",math:t?.math??"",source:t?.source||"bluebook",date:t?.at||new Date().toISOString().slice(0,10),_b:e};let s=Sa,n=async()=>{Y();let c=await fetch("/api/campaign/baseline",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({total:Number(s.value.total),rw:Number(s.value.rw),math:Number(s.value.math),source:s.value.source,date:s.value.date})}),p=await c.json().catch(()=>({}));if(c.ok)X(),k("Baseline recorded"),ee("campaign-baseline"),await ie();else Z(),k(p.error||"Invalid baseline","err")},i=Number(s.value?.rw||0)+Number(s.value?.math||0)===Number(s.value?.total||0),o=(c)=>(e.sources||[]).find((p)=>p.id===c)?.label||c,l=e.posture?.label==="realistic"?"success":e.posture?.label==="aggressive"?"warning":"danger";return r`<${_}><span class="kicker">Baseline · NL8</span><h3>Day-1 diagnostic</h3>
    <p class="small muted">The honest starting point: quotas and trajectory calibrate from it. Record the full-length diagnostic (or the timed simulation fallback, labeled non-adaptive). The date is what you report taking the test — not independently verified.</p>
    ${t?r`<div class="row" style=${"gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center"}>
      <${y} variant="accent">${t.total} · ${t.rw}R + ${t.math}M<//>
      <span class="small muted">${o(t.source)} · ${t.at||"date unknown"}</span>
      ${e.posture?r`<${y} variant=${l}>posture: ${e.posture.label}<//>`:null}
    </div>
    ${e.posture?r`<div class="xs muted" style=${"margin-top:6px"}>Gap ${e.posture.gap} points over ${e.posture.daysLeft} day${e.posture.daysLeft===1?"":"s"} ≈ ${e.posture.gapPerDay}/day.${e.posture.note?" "+e.posture.note:""}</div>`:null}`:r`<div class="banner info" style=${"margin-top:8px"}>${w({name:"info",size:16})} No baseline yet — the Day-1 gate stays locked until one is recorded.</div>`}
    <div class="grid-3" style=${"margin-top:10px"}>
      <${Q} label="Total (400–1600)"><${B} type="number" value=${s.value?.total} onInput=${(c)=>s.value={...s.value,total:c.target.value}} aria-label="Baseline total" /><//>
      <${Q} label="R&W (200–800)" error=${i?void 0:"Section scores must add up to the total."}><${B} type="number" value=${s.value?.rw} onInput=${(c)=>s.value={...s.value,rw:c.target.value}} aria-label="Baseline R&W" /><//>
      <${Q} label="Math (200–800)"><${B} type="number" value=${s.value?.math} onInput=${(c)=>s.value={...s.value,math:c.target.value}} aria-label="Baseline Math" /><//>
      <${Q} label="Source"><${ne} options=${(e.sources||[]).map((c)=>({value:c.id,label:c.label}))} value=${s.value?.source} onChange=${(c)=>s.value={...s.value,source:c.target.value}} aria-label="Baseline source" /><//>
      <${Q} label="Test date (self-reported)"><${B} type="date" value=${s.value?.date} onInput=${(c)=>s.value={...s.value,date:c.target.value}} aria-label="Baseline test date" /><//>
    </div>
    <${v} variant="primary" icon="check" disabled=${!i} onClick=${n}>${t?"Update baseline":"Record baseline"}<//>
  <//>`}var Ca=g(null);function Us(){if(Ca.value===null||Ca.value._b!==U.value)Ca.value={...U.value?.settings,_b:U.value};let a=Ca,e=async()=>{Y();try{await R("/api/settings",{method:"PATCH"})}catch{}let n=await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({deadline:a.value.deadline,dailyTargetHours:Number(a.value.daily_target_hours),targetTotal:Number(a.value.target_total),targetRW:Number(a.value.target_rw),targetMath:Number(a.value.target_math)})});if(n.ok)X(),k("Settings saved"),await ie();else{Z();let i=await n.json();k(i.error||"Invalid settings","err")}},t=U.value,s=Number(a.value?.target_rw||0)+Number(a.value?.target_math||0)===Number(a.value?.target_total||0);return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">System</span><h1 style=${"font-size:24px"}>Settings</h1></div></div>
    <${_}><span class="kicker">Campaign targets</span><h3>SAT totals (200–800 per section)</h3>
      <div class="grid-3" style=${"margin-top:10px"}>
        <${Q} label="Deadline"><${B} type="date" value=${a.value?.deadline} onInput=${(n)=>a.value={...a.value,deadline:n.target.value}} /><//>
        <${Q} label="Daily target hours (1–16)"><${B} type="number" min="1" max="16" step="0.5" value=${a.value?.daily_target_hours} onInput=${(n)=>a.value={...a.value,daily_target_hours:n.target.value}} /><//>
        <${Q} label="Total target (400–1600)"><${B} type="number" value=${a.value?.target_total} onInput=${(n)=>a.value={...a.value,target_total:n.target.value}} /><//>
        <${Q} label="R&W target (200–800)" error=${s?void 0:"Section targets must add up to the total."}><${B} type="number" value=${a.value?.target_rw} onInput=${(n)=>a.value={...a.value,target_rw:n.target.value}} /><//>
        <${Q} label="Math target (200–800)"><${B} type="number" value=${a.value?.target_math} onInput=${(n)=>a.value={...a.value,target_math:n.target.value}} /><//>
      </div>
      <${v} variant="primary" icon="check" disabled=${!s} onClick=${e}>Save targets<//>
    <//>
    <${In} />
    <${_}><span class="kicker">Campaign calendar</span><h3>Start date</h3>
      <p class="small muted">Day 1 of the 19-day arc. Changing it shifts the current-day mapping; study records are untouched.</p>
      <${En} />
    <//>
    <${_}><span class="kicker">Appearance</span><h3>Theme</h3>
      <div class="row" style=${"margin-top:10px"}>${["system","light","dark"].map((n)=>v({variant:t?.settings?.theme===n?"primary":"ghost",children:n,onClick:()=>$a(n)}))}</div>
    <//>
    <${_}><span class="kicker">About</span><h3>Rainforce ${ga}</h3>
      <div class="stack xs muted" style=${"gap:4px;margin-top:8px"}>
        <div>Local-first: binds 127.0.0.1 only; no cloud, no telemetry.</div>
        <div>Database: ${t?t.settings?"rainforce.sqlite (schema v5)":"":""}</div>
        <div>Honest boundaries: original SAT-style items (not College Board); IELTS bands are manually assessed.</div>
      </div>
    <//>
  </div>`}function En(){let a=g(U.value?.campaignStart||"2026-12-12"),e=async()=>{if(Y(),(await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({startDate:a.value})})).ok)X(),k("Campaign start updated"),await ie();else Z(),k("Invalid date","err")};return r`<div class="row" style=${"margin-top:10px"}>
    <${B} type="date" value=${a.value} onInput=${(t)=>a.value=t.target.value} aria-label="Campaign start date" />
    <${v} icon="check" onClick=${e}>Update<//>
  </div>`}var Fs=[{path:"/plan",title:"Plan",group:"workspace",sub:"The 19-day campaign spine (read-only archive)"},{path:"/plan/day/:n",title:"Plan · Day",group:"workspace",sub:"Day detail"},{path:"/",title:"Mission Control",group:"workspace",sub:"The one next action"},{path:"/overview",title:"Overview",group:"workspace",sub:"What do I do now"},{path:"/sat",title:"SAT Workspace",group:"sat",sub:"Digital SAT position"},{path:"/sat/math",title:"SAT · Math",group:"sat",sub:"Math topics"},{path:"/sat/reading-writing",title:"SAT · Reading & Writing",group:"sat",sub:"R&W topics"},{path:"/sat/desmos",title:"SAT · Desmos mini-course",group:"sat",sub:"Calculator skills"},{path:"/sat/desmos/:id",title:"SAT · Desmos lesson",group:"sat",sub:"Lesson"},{path:"/sat/progress",title:"SAT Progress",group:"sat",sub:"SAT-only mastery map"},{path:"/sat/topic/:topicId/:page",title:"SAT · Topic lesson",group:"sat",sub:"Lesson + on-page completion"},{path:"/ielts/assessments",title:"IELTS · Assessments",group:"ielts",sub:"Band tracker"},{path:"/ielts/progress",title:"IELTS Progress",group:"ielts",sub:"Band history"},{path:"/ielts/mission/:day",title:"IELTS · Mission",group:"ielts",sub:"Fixed mission"},{path:"/ielts",title:"IELTS Workspace",group:"ielts",sub:"IELTS Academic position"},{path:"/ielts/:module",title:"IELTS · Module",group:"ielts",sub:"Module lessons"},{path:"/practice/exam",title:"Examination Center",group:"shared",sub:"Timed module simulator"},{path:"/practice/session/:id",title:"Practice · Session",group:"shared",sub:"Resumable session"},{path:"/practice",title:"Practice",group:"shared",sub:"Question sets"},{path:"/revision/vocabulary",title:"Revision · Vocabulary",group:"shared",sub:"380-word deck"},{path:"/revision/mistakes",title:"Revision · Mistakes",group:"shared",sub:"Mistake library"},{path:"/revision",title:"Revision",group:"shared",sub:"Spaced repetition hub"},{path:"/review/deviations",title:"Review · Deviations",group:"shared",sub:"Blameless correction queue (exit rule)"},{path:"/gates/:day",title:"Gate · Day",group:"shared",sub:"Gate ceremony, band decision, contingency"},{path:"/analytics/mocks",title:"Analytics · Mocks",group:"shared",sub:"Checkpoints & bands"},{path:"/analytics/history",title:"Analytics · History",group:"shared",sub:"Attempt log"},{path:"/analytics",title:"Analytics",group:"shared",sub:"Performance, honestly"},{path:"/resources",title:"Resources",group:"shared",sub:"Curated links"},{path:"/data/inspect",title:"Data · Inspect",group:"system",sub:"Integrity & counts"},{path:"/data",title:"Data",group:"system",sub:"Import/export/inspect"},{path:"/settings",title:"Settings",group:"system",sub:"Campaign & appearance"}];var zn={"/plan":()=>ds(),"/plan/day/:n":({n:a})=>us({n:a}),"/":()=>cs(),"/overview":()=>rs(),"/sat":()=>ms(),"/sat/math":()=>Ga({subject:"math"}),"/sat/reading-writing":()=>Ga({subject:"rw"}),"/sat/desmos":()=>fs(),"/sat/desmos/:id":({id:a})=>ys({id:a}),"/sat/progress":()=>$s(),"/sat/topic/:topicId/:page":({topicId:a,page:e})=>hs({topicId:a,page:e}),"/ielts/assessments":()=>zs(),"/ielts/progress":()=>qs(),"/ielts/mission/:day":({day:a})=>Es({day:a}),"/ielts":()=>As(),"/ielts/:module":({module:a})=>Is({module:a}),"/practice/exam":()=>ks(),"/practice/session/:id":({id:a})=>_s({id:a}),"/practice":()=>bs(),"/revision/vocabulary":()=>Ss(),"/revision/mistakes":()=>Ts(),"/revision":()=>xs(),"/review/deviations":()=>Ms(),"/gates/:day":({day:a})=>Ps({day:a}),"/analytics/mocks":()=>Ns(),"/analytics/history":()=>Bs(),"/analytics":()=>Ls(),"/resources":()=>Ws(),"/data/inspect":()=>js(),"/data":()=>Os(),"/settings":()=>Us()};for(let a of Fs){let e=zn[a.path];if(!e)throw Error(`Route registry entry ${a.path} has no render binding in entry.ts.`);Zt(a.path,a.title,e,a.sub)}var at=g(null);te(()=>{let a=es(J.value);if(!a){at.value={title:"Rainforce",sub:"Page not found",content:qn()};return}if("redirect"in a){let s=a.redirect;queueMicrotask(()=>h(s,!0));return}let{def:e,params:t}=a;at.value={title:e.title,sub:e.sub,content:e.render(t)},document.title=`${e.title} · Rainforce`});window.addEventListener("rf-refresh",()=>{ie()});function qn(){return r`<div class="empty"><b>404</b><p class="small muted">The link may be from an older release; the navigation has moved.</p><button class="btn btn-primary" onClick=${()=>h("/overview")}>Go to Overview</button></div>`}var Ln=()=>Ae.value?r`<${ss} page=${at.value} />`:r`<div style=${"display:grid;place-items:center;min-height:100vh"}><div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div></div>`;as();ns();if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});ie().then(()=>{J.value=location.pathname});ia(r`<${Ln} />`,document.getElementById("app"));
