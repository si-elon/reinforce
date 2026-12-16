var T,lt,Aa,he,Ma,ta,ct,ea,ut,Ra,Pa,Os,We=Symbol.for("pv"),sa={},na=[],js=/^m(i|n|o|s|text|space)$/,dt=Array.isArray,Da=na.slice,ke=Object.assign;function be(a){a&&a.parentNode&&a.remove()}function Ue(a,e,t){var s,n,i,o={},l=arguments.length;for(i in e)i=="key"?s=e[i]:i=="ref"&&typeof a!="function"?n=e[i]:o[i]=e[i];return l>2&&(o.children=l>3?Da.call(arguments,2):t),qe(a,o,s,n,null)}function qe(a,e,t,s,n){var i={type:a,props:e,key:t,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:We,__v:n||++lt,__i:-1,__u:0};return!n&&T.vnode&&T.vnode(i),i}function we(a){return a.children}function fe(a,e){this.props=a,this.context=e,this.__g=0}function xe(a,e){if(e!=null){for(var t;e<a.__k.length;e++)if((t=a.__k[e])&&t.__e)return t.__e;if(typeof a.type!="function"||a.props.__P)return null}return a.__&&xe(a.__,a.__i+1)}function ot(a){(8&a.__g||(a.__g|=8,he.push(a),ta++))&&Ma==T.debounceRendering||((Ma=T.debounceRendering)||queueMicrotask)(pt)}function pt(){try{for(var a,e,t,s,n,i,o,l=1;he.length;)if(T.__k&&T.__k(),he.length>l&&he.sort(ct),a=he.shift(),l=he.length,a&&8&a.__g&&(n=a.__P)&&(s=(e=a.__v).__e,i=[],o=[],(t=ke({constructor:We},e)).__v=e.__v+1,T.vnode&&T.vnode(t),Ia(n,t,e,a.__n,n.namespaceURI,32&e.__u?[s]:null,i,s||xe(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,ft(i,t,o),e.__=e.__e=null,t.__e!=s))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(u){return u&&(t.__e=u.__e)})}finally{(ta=he.length)&&(Ma||queueMicrotask)(pt)}}function vt(a,e,t,s,n,i,o,l,u,p,c){var f,_,d,x,j,D,E,P=s.__k||na;for(dt(e)||(e=[e]),u=qs(t,e,P,u,D=e.length),f=0;f<D;f++)(d=t.__k[f])!=null&&(_=~d.__i&&P[d.__i]||sa,d.__i=f,E=Ia(a,d,_,n,i,o,l,u,p,c),x=d.__e,(_.ref!=d.ref||8&_.__u)&&(_.ref&&Ea(_.ref,null,d,_),d.ref&&c.push(d.ref,d.__c||x,d)),j=j||x,!(4&d.__u)||d.__v&&u&&u==_.__e&&typeof d.type=="function"?typeof d.type=="function"&&E!==void 0?u=E:x&&(u=x.nextSibling):u=mt(d,u,a,!_.__v),_.__&&(_.__=_.__e=null),d.__u&=-21);return t.__e=j,u}function qs(a,e,t,s,n){var i,o,l,u,p,c,f,_,d,x=t.length,j=x,D=0,E=0,P=a.__k=Array(n);for(i=0;i<n;i++)(o=e[i])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=P[i]=qe(null,o):dt(o)?o=P[i]=qe(we,{children:o}):o.constructor===We&&o.__b?o=P[i]=qe(o.type,o.props,o.key,o.ref,o.__v):P[i]=o,u=i+D,o.__=a,o.__b=a.__b+1,l=null,~(p=o.__i=Ws(o,t,u,j))&&(j--,(l=t[p])&&(l.__u|=2)),l&&l.__v?(o.__u|=16,p==u-1?D--:p==u+1?D++:p!=u&&(p>u?D--:D++,E=1)):(~p||(n>x?D--:n<x&&D++),typeof o.type!="function"&&(o.__u|=4))):P[i]=null;if(E){for(c=[],f=[],i=0;i<n;i++)if((o=P[i])&&16&o.__u){for(D=0,_=c.length;D<_;)c[d=D+_>>1]<o.__i?D=d+1:_=d;c[D]=o.__i,f[i]=D+1}for(D=c.length;i--;)f[i]&&(f[i]==D?D--:P[i].__u|=4)}if(j)for(i=0;i<x;i++)!(l=t[i])||2&l.__u||(l.__e==s&&(s=xe(l)),La(l,l));return s}function mt(a,e,t,s){var n,i,o,l,u;if(typeof a.type=="function"){if(a.props.__P)return e;if(n=a.__k)for(i=0;i<n.length;i++)(o=n[i])&&(o.__=a,e=mt(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=xe(a))&&!e.parentNode&&(e=null),l=a.__e,u=e;u&&u.nodeType==8;)u=u.nextSibling;for(l!=u&&(!s&&t.moveBefore&&l.parentNode?t.moveBefore(l,e):t.insertBefore(l,e||null)),e=l;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Ws(a,e,t,s){var n,{key:i,type:o}=a,l=e[t],u=l&&!(2&l.__u);if(l===null&&i==null||u&&i==l.key&&o==l.type)return t;if(s>(u?1:0)){for(n=t-1;n>=0;n--)if((l=e[n])&&!(2&l.__u)&&i==l.key&&o==l.type)return n;for(n=t+1;n<e.length;n++)if((l=e[n])&&!(2&l.__u)&&i==l.key&&o==l.type)return n}return-1}function rt(a,e,t){t==null&&(t=""),e[0]=="-"?a.setProperty(e,t):a[e]=t}function Ze(a,e,t,s,n){var i,o;if(e=="style")if(typeof t=="string")a.style.cssText=t;else{if(typeof s=="string"&&(a.style.cssText=s=""),s)for(e in s)t&&e in t||rt(a.style,e);if(t)for(e in t)s&&t[e]===s[e]||rt(a.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(a.__e||(a.__e={}))[e]=t,t&&typeof s=="function"||(o=Pa[e]||(Pa[e]=Us(e)),(a.__a||(a.__a={}))[e]=Ra,i=e!=(e=e.replace(ut,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?a.addEventListener(e,o,i):a.removeEventListener(e,o,i));else{if(n=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in a)try{return void(a[e]=t==null?"":t)}catch(l){}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?a.removeAttribute(e):a.setAttribute(e,e=="popover"&&t==1?"":t)}}function Us(a){return function(e){var t=this.__e;if(t){if(t=t[a],e[ea]==null)e[ea]=Ra++;else if(e[ea]<this.__a[a])return;return t(T.event?T.event(e):e)}}}function Ia(a,e,t,s,n,i,o,l,u,p){var c,f,_,d,x,j,D,E,P,q,N,Ta,tt,st,ge,nt,me,_e,le=e.type;if(e.constructor!==We)return null;128&t.__u&&(u=32&t.__u,c=t.__c.__z)&&(e.__u|=u,f=i=[],c.nodeType==8?l=aa(c,i):i.push(c),l=i[0]||l),(c=T.__b)&&c(e);e:if(typeof le=="function"){_=o.length;try{if(E=e.props,P=(c=le.prototype)&&c.render,q=(c=le.contextType)&&s[c.__c],N=c?q?q.props.value:c.__:s,(d=t.__c)?(e.__c=d,2&d.__g&&(d.__g|=1)):(P?e.__c=d=new le(E,N):(e.__c=d=new fe(E,N),d.constructor=le,d.render=Hs),q&&q.sub(d),d.state||(d.state={}),d.__n=s,d.__g|=8,d.__h=[],d.__k=[]),P&&(d.__s||(d.__s=d.state),le.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=ke({},d.__s)),ke(d.__s,le.getDerivedStateFromProps(E,d.__s)))),x=d.props,j=d.state,d.__v=e,t.__c){if(E!==x&&P&&!le.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(E,N),e.__v==t.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(E,d.__s,N)===!1){e.__v!=t.__v&&(d.props=E,d.state=d.__s,d.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(X){X&&(X.__=e)}),na.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),l=xe(t);break e}d.componentWillUpdate&&d.componentWillUpdate(E,d.__s,N),P&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(x,j,D)})}else P&&!le.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),P&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=N,d.props=E,d.__P=a,d.__g&=-5,Ta=T.__r,tt=P?1:25;do d.__g&=-9,Ta&&Ta(e),c=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&--tt);P&&(na.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(s=ke({},s,d.getChildContext())),P&&t.__c&&d.getSnapshotBeforeUpdate&&(D=d.getSnapshotBeforeUpdate(x,j)),st=c&&c.type===we&&c.key==null?c.props.children:c,E.__P&&(c=l,n=(a=E.__P).namespaceURI,u=i=null,t.props&&t.props.__P!=a&&(t.__k.some(function(X){X&&La(X,X)}),t.__k=null),l=t.__k&&xe(t,0)),l=vt(a,st,e,t,s,n,i,o,l,u,p),E.__P&&(e.__e=null,l=c),e.__u&=-161,f&&f.some(be),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(X){if(o.length=_,e.__v=null,u||i)if(X&&X.then){if(e.__u|=128|u,i){for(~(me=i.indexOf(l||void 0))||(me=i.length);(_e=i[me-1])&&_e.nodeType==8;)me--;for(;me<i.length;me++)if(_e=i[me])if(i[me]=null,ge){if(_e==nt)break}else{if(_e.nodeType!=8)break;_e.data.startsWith("$s")&&(nt=aa(ge=_e))}}if(!ge){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;ge=l}(c=aa(ge=e.__c.__z||(e.__c.__z=ge)))?(e.__e=ge,l=c):e.__e=l,l=l&&l.nextSibling}else i&&i.some(be);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(it){it&&(it.__=e)}),X&&X.then||ht(e),(c=t.__c)&&c.__v!=e&&((e.__c=c).__v=e),T.__e(X,e,t)}}else l=e.__e=Fs(t.__e,e,t,s,n,i,o,u,p,a);return(c=T.diffed)&&c(e),l}function aa(a,e){if(a&&a.nodeType==8&&a.data.startsWith("$s"))for(var t=1;a=a.nextSibling;){if(a.nodeType==8){if(a.data.startsWith("$s"))t++;else if(a.data.startsWith("/$s")&&!--t)return a}e&&e.push(a)}}function ht(a){a&&(a.__c&&(a.__c.__g|=4),a.__k&&a.__k.some(ht))}function ft(a,e,t){for(var s=0;s<t.length;)Ea(t[s++],t[s++],t[s++]);T.__c&&T.__c(e,a),a.some(function(n){try{a=n.__h,n.__h=[],a.some(function(i){i.call(n)})}catch(i){T.__e(i,n.__v)}})}function Fs(a,e,t,s,n,i,o,l,u,p){var c,f,_,d,x,j,D,E,P=t.props||sa,{props:q,type:N}=e;if(N=="svg"?n="http://www.w3.org/2000/svg":N=="math"?n="http://www.w3.org/1998/Math/MathML":n||(n="http://www.w3.org/1999/xhtml"),i){for(c=0;c<i.length;c++)if((x=i[c])&&(N?x.localName==N:x.nodeType==3)){a=x,i[c]=null;break}}if(!a){if(E=p.ownerDocument||document,!N)return E.createTextNode(q);a=E.createElementNS(n,N,q.is?q:p),l&&(T.__m&&T.__m(e,i),l=!1),i=null}if(N){if(p=N=="template"&&a.content||a,i=N=="textarea"&&q.defaultValue!=null?null:i&&Da.call(p.childNodes),!l&&i)for(P={},c=0;c<a.attributes.length;c++)P[(x=a.attributes[c]).name]=x.value;for(c in P)x=P[c],c=="dangerouslySetInnerHTML"?_=x:c=="children"||(c in q)||c=="value"&&("defaultValue"in q)||c=="checked"&&("defaultChecked"in q)||Ze(a,c,null,x,n);for(c in q)x=q[c],c=="children"?d=x:c=="dangerouslySetInnerHTML"?f=x:c=="value"?j=x:c=="checked"?D=x:l&&typeof x!="function"||P[c]===x||Ze(a,c,x,P[c],n);f?(l||_&&(f.__html==_.__html||f.__html==a.innerHTML)||(a.innerHTML=f.__html),e.__k=[]):(_&&(a.textContent=""),(N=="foreignObject"||n=="http://www.w3.org/1998/Math/MathML"&&js.test(N))&&(n="http://www.w3.org/1999/xhtml"),vt(p,d,e,t,s,n,i,o,i?i[0]:t.__k&&xe(t,0),l,u),i&&i.some(be)),l&&N!="textarea"||(c="value",N=="progress"&&j==null?a.removeAttribute(c):j==null||j===a[c]&&(N!="progress"||j)||Ze(a,c,j,P[c],n),c="checked",D!=null&&D!=a[c]&&Ze(a,c,D,P[c],n))}else P===q||l&&a.data==q||(a.data=q);return a}function Ea(a,e,t,s){try{typeof a=="function"?e?e.__x=a(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():a(null)):a.current=e}catch(n){T.__e(n,t)}}function La(a,e,t){var s,n,i,o;if(T.unmount&&T.unmount(a),!(s=a.ref)||s.current&&s.current!=a.__e||Ea(s,null,e,a),s=a.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(l){T.__e(l,e)}s.__P=s.__n=null}if(s=a.__k)for(o=0;o<s.length;o++)s[o]&&La(s[o],e,typeof a.type!="function"||t&&!a.props.__P);t||((s=a.__c)&&(s=s.__z)&&(n=aa(s,i=[]))&&(s==a.__e&&i.some(be),be(n),be(s)),be(a.__e)),a.__e=a.__c=a.__=null}function Hs(a,e,t){return this.constructor(a,t)}function ia(a,e){var t,s,n,i;T.__&&T.__(a,e),e.nodeType==9&&(e=e.documentElement),s=(t=a&&32&a.__u)?null:e.__k,e.__k=qe(we,{children:[a]}),n=[],i=[],Ia(e,e.__k,s||sa,sa,e.namespaceURI,s?null:e.firstChild?Da.call(e.childNodes):null,n,s?s.__e:e.firstChild,t,i),ft(n,e.__k,i),e.__k.props.children=null}T={__e:function(a,e,t,s){for(var n,i,o;e=e.__;)if((n=e.__c)&&(e=n.__v)&&!(1&n.__g)){n.__g|=4;try{if((o=(i=n.constructor)&&i.getDerivedStateFromError)&&n.setState(i.getDerivedStateFromError(a)),n.componentDidCatch&&(n.componentDidCatch(a,s||{}),o=1),o&&8&n.__g)return void(n.__g|=2)}catch(l){a=l}}throw ta=0,a}},lt=0,Aa=function(a){return a!=null&&a.constructor===We},fe.prototype.setState=function(a,e){var t=this.__s;t&&t!=this.state||(t=this.__s=ke({},this.state)),typeof a=="function"&&(a=a(ke({},t),this.props)),a&&(ke(t,a),this.__v&&(e&&this.__k.push(e),ot(this)))},fe.prototype.forceUpdate=function(a){this.__v&&(this.__g|=4,a&&this.__h.push(a),ot(this))},fe.prototype.render=we,he=[],ta=0,ct=function(a,e){return a.__v.__b-e.__v.__b},ea=Symbol(),ut=/(PointerCapture)$|Capture$/i,Ra=0,Pa={},Os=0;var $t=function(a,e,t,s){var n;e[0]=0;for(var i=1;i<e.length;i++){var o=e[i++],l=e[i]?(e[0]|=o?1:2,t[e[i++]]):e[++i];o===3?s[0]=l:o===4?s[1]=Object.assign(s[1]||{},l):o===5?(s[1]=s[1]||{})[e[++i]]=l:o===6?s[1][e[++i]]+=l+"":o?(n=a.apply(l,$t(a,l,t,["",null])),s.push(n),l[0]?e[0]|=2:(e[i-2]=0,e[i]=n)):s.push(l)}return s},yt=new Map;function Na(a){var e=yt.get(this);return e||(e=new Map,yt.set(this,e)),(e=$t(this,e.get(a)||(e.set(a,e=function(t){for(var s,n,i=1,o="",l="",u=[0],p=function(_){i===1&&(_||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?u.push(0,_,o):i===3&&(_||o)?(u.push(3,_,o),i=2):i===2&&o==="..."&&_?u.push(4,_,0):i===2&&o&&!_?u.push(5,0,!0,o):i>=5&&((o||!_&&i===5)&&(u.push(i,0,o,n),i=6),_&&(u.push(i,_,0,n),i=6)),o=""},c=0;c<t.length;c++){c&&(i===1&&p(),p(c));for(var f=0;f<t[c].length;f++)s=t[c][f],i===1?s==="<"?(p(),u=[u],i=3):o+=s:i===4?o==="--"&&s===">"?(i=1,o=""):o=s+o[0]:l?s===l?l="":o+=s:s==='"'||s==="'"?l=s:s===">"?(p(),i=1):i&&(s==="="?(i=5,n=o,o=""):s==="/"&&(i<5||t[c][f+1]===">")?(p(),i===3&&(u=u[0]),i=u,(u=u[0]).push(2,0,i),i=0):s===" "||s==="\t"||s===`
`||s==="\r"?(p(),i=2):o+=s),i===3&&o==="!--"&&(i=4,u=u[0])}return p(),u}(a)),e),arguments,[])).length>1?e:e[0]}var r=Na.bind(Ue);var Tt,Te,gt,Vs=Object.is,_t=0,Mt=[],oa=[],H=T,{__r:bt,diffed:kt,__c:xt,unmount:wt}=H;function Ks(a){var e=Tt++;H.__h&&H.__h(Te,e,_t||a),_t=0;var t=Te.__H||(Te.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function Ba(a,e){var t=Ks(7);return Js(t.__H,e)&&(t.__=a(),t.__H=e),t.__}function Pt(a){for(var e,t=[],s=function(){try{Fe(e)}catch(n){a?H.__e(n,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw n},t.push(e))}};e=oa.shift();)s();oa=t}function Gs(){var a;do for(Pt(1);a=Mt.shift();){var e=a.__H;if(a.__P&&e)try{e.__h.some(Fe),e.__h.some(za),e.__h=[]}catch(t){e.__h=[],H.__e(t,a.__v)}}while(oa.length)}H.__k=Pt,H.__r=function(a){bt&&bt(a);var e=a.__c,t=e.__H;t&&(Te==e?e.__h=[]:(t.__h.some(Fe),t.__h.some(za)),t.__h=[],t.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),Te=e,Tt=0},H.diffed=function(a){kt&&kt(a);var e=a.__c;e&&e.__H&&(e.__H.__h.length&&Ct(Mt.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Te=null},H.__c=function(a,e){e.some(function(t){try{t.__h.some(Fe),t.__h=t.__h.filter(function(s){return!s.__||za(s)})}catch(s){t.__h=[function(){throw s}]}}),xt&&xt(a,e)},H.unmount=function(a){wt&&wt(a);var e,t,s=a.__c;s&&s.__H&&(s.__H.__.some(function(n){try{if(n.__P&&n.__c){if(t===void 0){for(t=a.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}n.__P=t,Ct(oa.push(n))}else Fe(n)}catch(i){e=i}}),s.__H=void 0,e&&H.__e(e,s.__v))};var St=typeof requestAnimationFrame=="function";function Qs(a){var e=function(){clearTimeout(t),St&&cancelAnimationFrame(s),setTimeout(a)},t=setTimeout(e,35),s=St&&requestAnimationFrame(e)}function Ct(a){a!=1&&gt==H.requestAnimationFrame||((gt=H.requestAnimationFrame)||Qs)(Gs)}function Fe(a){var e=a.__c;typeof e=="function"&&(a.__c=void 0,e())}function za(a){a.__c=a.__()}function Js(a,e){return!a||a.length!=e.length||e.some(function(t,s){return!Vs(t,a[s])})}var Ys=Symbol.for("preact-signals");function ua(){if(!(ce>1)){var a,e=!1;(function(){var n=la;la=void 0;while(n!==void 0){var i=n.S;if(i.v===n.v){for(var o=i.t;o!==void 0;o=o.x)if(o.i===n.i)o.i=i.i}n=n.o}})();while(Ve!==void 0){var t=Ve;Ve=void 0,ra++;while(t!==void 0){var s=t.u;if(t.u=void 0,t.f&=-3,!(8&t.f)&&Rt(t))try{t.c()}catch(n){if(!e)a=n,e=!0}t=s}}if(ra=0,ce--,e)throw a}else ce--}function ja(a){if(ce>0)return a();Oa=++Xs,ce++;try{return a()}finally{ua()}}var He,L=void 0;function Ke(a){var e=L,t=He;L=void 0,He=void 0;try{return a()}finally{L=e,He=t}}var Ve=void 0,ce=0,ra=0,Xs=0,Oa=0,la=void 0,ca=0;function At(a){if(L!==void 0){var e=a.n;if(e===void 0||e.t!==L){if(e={i:0,S:a,p:L.s,n:void 0,t:L,e:void 0,x:void 0,r:e},L.s!==void 0)L.s.n=e;if(L.s=e,a.n=e,32&L.f)a.S(e);return e}else if(e.i===-1){if(e.i=0,e.n!==void 0){if(e.n.p=e.p,e.p!==void 0)e.p.n=e.n;e.p=L.s,e.n=void 0,L.s.n=e,L.s=e}return e}}}function B(a,e){this.v=a,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=e==null?void 0:e.watched,this.Z=e==null?void 0:e.unwatched,this.name=e==null?void 0:e.name}B.prototype.brand=Ys;B.prototype.h=function(){return!0};B.prototype.S=function(a){var e=this,t=this.t;if(t!==a&&a.e===void 0)if(a.x=t,this.t=a,t!==void 0)t.e=a;else Ke(function(){var s;(s=e.W)==null||s.call(e)})};B.prototype.U=function(a){var e=this;if(this.t!==void 0){var{e:t,x:s}=a;if(t!==void 0)t.x=s,a.e=void 0;if(s!==void 0)s.e=t,a.x=void 0;if(a===this.t){if(this.t=s,s===void 0)Ke(function(){var n;(n=e.Z)==null||n.call(e)})}}};B.prototype.subscribe=function(a){var e=this;return te(function(){var t=e.value;Ke(function(){return a(t)})},{name:"sub"})};B.prototype.valueOf=function(){return this.value};B.prototype.toString=function(){return this.value+""};B.prototype.toJSON=function(){return this.value};B.prototype.peek=function(){var a=this;return Ke(function(){return a.value})};Object.defineProperty(B.prototype,"value",{get:function(){var a=At(this);if(a!==void 0)a.i=this.i;return this.v},set:function(a){if(a!==this.v){if(ra>100)throw Error("Cycle detected");(function(t){if(ce!==0&&ra===0){if(t.l!==Oa)t.l=Oa,la={S:t,v:t.v,i:t.i,o:la}}})(this),this.v=a,this.i++,ca++,ce++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{ua()}}}});function y(a,e){return new B(a,e)}function Rt(a){for(var e=a.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function Dt(a){for(var e=a.s;e!==void 0;e=e.n){var t=e.S.n;if(t!==void 0)e.r=t;if(e.S.n=e,e.i=-1,e.n===void 0){a.s=e;break}}}function It(a){var e=a.s,t=void 0;while(e!==void 0){var s=e.p;if(e.i===-1){if(e.S.U(e),s!==void 0)s.n=e.n;if(e.n!==void 0)e.n.p=s}else t=e;if(e.S.n=e.r,e.r!==void 0)e.r=void 0;e=s}a.s=t}function Se(a,e){B.call(this,void 0,e),this.x=a,this.s=void 0,this.g=ca-1,this.f=4}Se.prototype=new B;Se.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32)return!0;if(this.f&=-5,this.g===ca)return!0;if(this.g=ca,this.f|=1,this.i>0&&!Rt(this))return this.f&=-2,!0;var a=L;try{Dt(this),L=this;var e=this.x();if(16&this.f||this.v!==e||this.i===0)this.v=e,this.f&=-17,this.i++}catch(t){this.v=t,this.f|=16,this.i++}return L=a,It(this),this.f&=-2,!0};Se.prototype.S=function(a){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}B.prototype.S.call(this,a)};Se.prototype.U=function(a){if(this.t!==void 0){if(B.prototype.U.call(this,a),this.t===void 0){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}}};Se.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var a=this.t;a!==void 0;a=a.x)a.t.N()}};Object.defineProperty(Se.prototype,"value",{get:function(){if(1&this.f)throw Error("Cycle detected");var a=At(this);if(this.h(),a!==void 0)a.i=this.i;if(16&this.f)throw this.v;return this.v}});function Me(a,e){return new Se(a,e)}function Et(a){var e=a.j;if(a.j=void 0,typeof e=="function"){ce++;var t=L;L=void 0;try{e()}catch(s){throw a.f&=-2,a.f|=8,qa(a),s}finally{L=t,ua()}}}function qa(a){for(var e=a.s;e!==void 0;e=e.n)e.S.U(e);a.x=void 0,a.s=void 0,Et(a)}function Zs(a){if(L!==this)throw Error("Out-of-order effect");It(this),L=a,this.f&=-2;try{if(8&this.f)qa(this)}finally{ua()}}function Pe(a,e){if(this.x=a,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=e==null?void 0:e.name,He)He.push(this)}Pe.prototype.c=function(){var a=this.S();try{if(8&this.f)return;if(this.x===void 0)return;var e=this.x();if(typeof e=="function")this.j=e}finally{a()}};Pe.prototype.S=function(){if(1&this.f)throw Error("Cycle detected");this.f|=1,this.f&=-9,Et(this),Dt(this),ce++;var a=L;return L=this,Zs.bind(this,a)};Pe.prototype.N=function(){if(!(2&this.f))this.f|=2,this.u=Ve,Ve=this};Pe.prototype.d=function(){if(this.f|=8,!(1&this.f))qa(this)};Pe.prototype.dispose=function(){this.d()};function te(a,e){var t=new Pe(a,e);try{t.c()}catch(n){throw t.d(),n}var s=t.d.bind(t);return s[Symbol.dispose]=s,s}var Lt,pa,da,en=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__;var Nt=[];te(function(){Lt=this.N})();function Ae(a,e){T[a]=e.bind(null,T[a]||function(){})}function Ge(a){if(da){var e=da;da=void 0,e()}da=a&&a.S()}function zt(a){var e=this,t=a.data,s=tn(t);s.name="ReactiveDom",s.value=t;var n=Ba(function(){var l=e,u=e.__v;while(u=u.__)if(u.__c){u.__c.__$f|=4;break}var p=Me(function(){var d=s.value.value;return d===0?0:d===!0?"":d||""}),c=Me(function(){return!Array.isArray(p.value)&&!Aa(p.value)}),f=te(function(){if(this.N=Bt,c.value){var d=p.value;if(l.__v&&l.__v.__e&&l.__v.__e.nodeType===3)l.__v.__e.data=d}}),_=e.__$u.d;return e.__$u.d=function(){f(),_.call(this)},[c,p]},[]),i=n[0],o=n[1];return i.value?o.peek():o.value}zt.displayName="ReactiveTextNode";Object.defineProperties(B.prototype,{constructor:{configurable:!0,value:Ue(we,null).constructor},type:{configurable:!0,value:zt},props:{configurable:!0,get:function(){var a=this;return{data:{get value(){return a.value}}}}},__b:{configurable:!0,value:1}});Ae("__b",function(a,e){if(Ge(),pa=void 0,typeof e.type=="string"){var t,s=e.props;for(var n in s)if(n!=="children"){var i=s[n];if(i instanceof B){if(!t)e.__np=t={};t[n]=i,s[n]=i.peek()}}}a(e)});Ae("__r",function(a,e){if(a(e),e.type!==we){Ge();var t,s=e.__c;if(s){if(s.__$f&=-2,(t=s.__$u)===void 0)s.__$u=t=function(n,i){var o;return te(function(){o=this},{name:i}),o.c=n,o}(function(n){return function(){var i;if(en)(i=this.y)==null||i.call(this);n.__$f|=1,n.setState({})}}(s),typeof e.type=="function"?e.type.displayName||e.type.name:"")}pa=s,Ge(t)}});Ae("__e",function(a,e,t,s){Ge(),pa=void 0,a(e,t,s)});Ae("diffed",function(a,e){Ge(),pa=void 0;var t;if(typeof e.type=="string"&&(t=e.__e)){var{__np:s,props:n}=e,i=t.U;if(i)for(var o in i){var l=i[o];if(!(l===void 0||s&&(o in s)))l.d(),i[o]=void 0}if(s){if(!i)i={},t.U=i;for(var u in s){var p=i[u],c=s[u];if(p===void 0)p=an(t,u,c,n),i[u]=p;else p.o(c,n)}}}a(e)});function an(a,e,t,s){var n=e in a&&a.ownerSVGElement===void 0,i=y(t);return{o:function(o,l){i.value=o,s=l},d:te(function(){this.N=Bt;var o=i.value.value;if(s[e]!==o)if(s[e]=o,n)a[e]=o;else if(o!=null&&(o!==!1||e[4]==="-"))a.setAttribute(e,o);else a.removeAttribute(e)})}}Ae("unmount",function(a,e){if(typeof e.type=="string"){var t=e.__e;if(t){var s=t.U;if(s){t.U=void 0;for(var n in s){var i=s[n];if(i)i.d()}}}var o=e.__np;if(o){var l=e.props;for(var u in o)l[u]=o[u]}e.__np=void 0}else{var p=e.__c;if(p){p.__$f|=8;var c=p.__$u;if(c)p.__$u=void 0,c.d()}}a(e)});Ae("__h",function(a,e,t,s){if(s<3)e.__$f|=2;a(e,t,s)});fe.prototype.shouldComponentUpdate=function(a,e){if(this.__R)return!0;var t=this.__$u,s=t&&t.s!==void 0;for(var n in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var i=2&this.__$f;if(!(s||i||4&this.__$f))return!0;if(1&this.__$f)return!0}else{if(!(s||4&this.__$f))return!0;if(3&this.__$f)return!0}for(var o in a)if(o!=="__source"&&a[o]!==this.props[o])return!0;for(var l in this.props)if(!(l in a))return!0;return!1};function tn(a,e){return Ba(function(){return y(a,e)},[])}var sn=function(a){queueMicrotask(function(){queueMicrotask(a)})};function nn(){ja(function(){var a;while(a=Nt.shift())Lt.call(a)})}function Bt(){if(Nt.push(this)===1)(T.requestAnimationFrame||sn)(nn)}var Wa={home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',square:'<rect x="4" y="4" width="16" height="16" rx="3"/>',letter:'<path d="M4 20 12 4l8 16"/><path d="M8.5 14h7"/>',headphones:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',pen:'<path d="m16 3 5 5-9.5 9.5L7 19l1.5-4.5z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',flag:'<path d="M5 21V4h13l-2.5 4.5L18 13H5"/>',check:'<path d="m4 12.5 5 5L20 6.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chevronRight:'<path d="m9 5 7 7-7 7"/>',chevronLeft:'<path d="m15 5-7 7 7 7"/>',chevronDown:'<path d="m5 9 7 7 7-7"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.1 2.1M19.1 4.9 16.9 7.1M7.1 16.9 4.9 19.1"/>',download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 21h16"/>',upload:'<path d="M12 21V9m0 0 4 4M12 9 8 13"/><path d="M4 3h16"/>',database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',shield:'<path d="M12 3 4 6v6c0 5 3.4 7.7 8 9 4.6-1.3 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',sparkles:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2"/>',warn:'<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17.5v.5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 8v.5M12 11v6"/>',keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.5M9 10h.5M12 10h.5M15 10h.5M18 10h.5M6 14h12"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',pause:'<path d="M7 4v16M17 4v16"/>',edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="m13 7 4 4"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',external:'<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v6H4V6h6"/>',brain:'<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5.5A3 3 0 0 0 6 17a3 3 0 0 0 3 3 2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5.5A3 3 0 0 1 18 17a3 3 0 0 1-3 3 2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'};var on=(a,e)=>a===null||a===void 0?e:a,b=({name:a,size:e=20,label:t})=>r`
  <svg width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden=${t?void 0:"true"} role=${t?"img":void 0} aria-label=${t}
    dangerouslySetInnerHTML=${{__html:Wa[a]||Wa.square}}></svg>`,m=({variant:a="subtle",size:e="md",loading:t,disabled:s,icon:n,children:i,...o})=>r`
  <button class=${["btn",`btn-${a}`,e==="sm"?"btn-sm":"",e==="lg"?"btn-lg":"",t?"loading":""].join(" ")}
    disabled=${s||t} aria-busy=${t?"true":"false"} ...${o}>
    ${n?b({name:n,size:e==="sm"?14:16}):null}${i}
  </button>`,Ot=({name:a,label:e,size:t=18,...s})=>r`
  <button class="icon-btn" aria-label=${e} title=${e} ...${s}>${b({name:a,size:t})}</button>`,h=({variant:a="",children:e,...t})=>r`
  <span class=${["badge",a?`badge-${a}`:""].join(" ")} ...${t}>${e}</span>`,Je={"not-started":"",learned:"accent",practised:"warning",mastered:"success",needs:"danger",uncertain:"warning",missed:"danger",completed:"success"},ue=({value:a,max:e=100,variant:t=""})=>r`
  <div class=${["progress",t].join(" ")} role="progressbar" aria-valuenow=${Math.round(a)} aria-valuemin="0" aria-valuemax=${e}>
    <span style=${"width:"+Math.max(0,Math.min(100,a/e*100))+"%"}></span>
  </div>`,g=({pad:a=!0,children:e,...t})=>r`<div class="card ${a?"card-pad":""}" ...${t}>${e}</div>`;var M=({label:a,value:e,unit:t,delta:s,icon:n,empty:i})=>r`
  <div class="card stat">
    ${n?r`<div class="row muted">${b({name:n,size:16})}</div>`:null}
    <span class="kicker">${a}</span>
    <b class="num">${i?"—":e}${t?r`<span class="xs muted"> ${t}</span>`:null}</b>
    ${s!==void 0?r`<span class="delta">${s}</span>`:null}
  </div>`,jt=({tabs:a,active:e,onSelect:t})=>r`
  <div class="tabs" role="tablist">
    ${a.map((s)=>r`
      <button class="tab" role="tab" aria-selected=${String(e===s.id)} onClick=${()=>t(s.id)}>${s.label}</button>`)}
  </div>`,va=()=>r`<span class="spin" role="status" aria-label="Loading"></span>`,k=({lines:a=3})=>r`<div aria-hidden="true">${Array.from({length:a},()=>r`<div class="skeleton" style=${"height:14px;margin:8px 0"}>·</div>`)}</div>`,w=({icon:a="info",title:e,body:t,action:s})=>r`
  <div class="empty">
    ${b({name:a,size:28})}
    <b>${e}</b>
    ${t?r`<p class="small">${t}</p>`:null}
    ${s||null}
  </div>`,G=({label:a,help:e,error:t,children:s})=>r`
  <div class="field">
    ${a?r`<label>${a}</label>`:null}
    ${s}
    ${e&&!t?r`<span class="help">${e}</span>`:null}
    ${t?r`<span class="error" role="alert">${t}</span>`:null}
  </div>`,z=(a)=>r`<input class="input" ...${a} />`;var se=({options:a,...e})=>r`
  <select class="select" ...${e}>
    ${a.map((t)=>r`<option value=${t.value} selected=${t.value===e.value?!0:void 0}>${t.label}</option>`)}
  </select>`;var qt=({value:a,onInput:e,placeholder:t,...s})=>r`
  <div class="search">
    <span class="search-icon">${b({name:"search",size:14})}</span>
    <input class="input" type="search" value=${a} placeholder=${t||"Search…"} onInput=${(n)=>e(n.target.value)} ...${s} />
  </div>`,Ce=({columns:a,rows:e,rowKey:t,empty:s})=>r`
  ${e.length===0&&s?s:r`
  <div class="table-wrap"><table class="data">
    <thead><tr>${a.map((n)=>r`<th class=${n.sortable?"sortable":""} style=${n.align?"text-align:"+n.align:""} title=${n.sortable?"Sort":void 0}>${n.title}</th>`)}</tr></thead>
    <tbody>${e.map((n,i)=>r`<tr>${a.map((o)=>r`<td class=${o.mono?"mono":""}>${o.render?o.render(n,i):on(n[o.key],"—")}</td>`)}</tr>`)}</tbody>
  </table></div>`}`,Ye=({page:a,pages:e,total:t,onPage:s})=>r`
  <nav class="pagination" aria-label="Pagination">
    <button class="icon-btn" aria-label="Previous page" disabled=${a<=1} onClick=${()=>s(a-1)}>${b({name:"chevronLeft",size:16})}</button>
    <span class="num">${t===0?0:(a-1)*1+1}–${Math.min(a*1,e)} / ${e} pages · ${t}</span>
    <button class="icon-btn" aria-label="Next page" disabled=${a>=e} onClick=${()=>s(a+1)}>${b({name:"chevronRight",size:16})}</button>
  </nav>`,Wt=(a)=>{if(!a)return;a.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")[0]?.focus()},ma=({open:a,title:e,onClose:t,children:s,footer:n,width:i})=>a?r`
  <div class="overlay-scrim" role="presentation" onClick=${(o)=>{if(o.target===o.currentTarget)t()}}>
    <div class="dialog" role="dialog" aria-modal="true" aria-label=${e} ref=${Wt} style=${i?"width:min("+i+",100%)":""}>
      <div class="dialog-head"><h2>${e}</h2>${Ot({name:"x",label:"Close",onClick:t})}</div>
      <div class="dialog-body">${s}</div>
      ${n?r`<div class="dialog-foot">${n}</div>`:null}
    </div>
  </div>`:null,Ut=({open:a,title:e,onClose:t,children:s})=>a?r`
  <div class="drawer-scrim" role="presentation" onClick=${t}></div>
  <aside class="drawer" role="dialog" aria-modal="true" aria-label=${e} ref=${Wt}>
    <div class="drawer-head"><h3>${e}</h3>${Ot({name:"x",label:"Close",onClick:t})}</div>
    <div class="drawer-body">${s}</div>
  </aside>`:null,Qe=y([]),rn=0;function S(a,e="ok"){let t=++rn;Qe.value=[...Qe.value,{id:t,text:a,kind:e}],setTimeout(()=>{Qe.value=Qe.value.filter((s)=>s.id!==t)},3600)}var Ft=()=>r`<div class="toast-root" aria-live="polite" aria-atomic="true">
  ${Qe.value.map((a)=>r`<div class=${["toast",a.kind].join(" ")} key=${a.id}>${a.text}</div>`)}
</div>`;var ha=({series:a,labels:e,width:t=560,height:s=180,yMax:n})=>{let i=e.length;if(!i)return w({title:"No data yet",body:"Charts appear after your first attempts."});let o=n||Math.max(1,...a.flatMap((p)=>p.map((c)=>c||0))),l=(p)=>p/Math.max(1,i-1)*(t-40)+30,u=(p)=>s-24-(p||0)/o*(s-40);return r`<svg class="chart" viewBox=${"0 0 "+t+" "+s} role="img" aria-label="Line chart">
    ${[0,0.5,1].map((p)=>r`<line class="grid-line" x1="30" x2=${t-10} y1=${s-24-p*(s-40)} y2=${s-24-p*(s-40)} />`)}
    ${a.map((p,c)=>r`<polyline class="series" style=${"stroke:var(--chart-"+(c%6+1)+")"} points=${p.map((f,_)=>l(_)+","+u(f)).join(" ")} />`)}
    ${a.length===1?a[0].map((p,c)=>r`<circle cx=${l(c)} cy=${u(p)} r="2.5" style=${"fill:var(--accent)"} />`):null}
    ${e.map((p,c)=>(i<=14||c%Math.ceil(i/8)===0)&&c>0?r`<text x=${l(c)} y=${s-8} text-anchor="middle">${p}</text>`:null)}
  </svg>`},Ua=({values:a,labels:e,width:t=560,height:s=180,color:n=1})=>{let i=a.length;if(!i)return w({title:"No data yet"});let o=Math.max(1,...a),l=(t-40)/i,u=(p)=>s-24-p/o*(s-40);return r`<svg class="chart" viewBox=${"0 0 "+t+" "+s} role="img" aria-label="Bar chart">
    ${a.map((p,c)=>r`<rect class="bar" x=${20+c*l+l*0.15} y=${u(p)} width=${l*0.7} height=${Math.max(1,s-24-u(p))} style=${"fill:var(--chart-"+n+")"} />`)}
    ${e.map((p,c)=>i<=12||c%Math.ceil(i/8)===0?r`<text x=${20+c*l+l/2} y=${s-8} text-anchor="middle">${p}</text>`:null)}
  </svg>`};var Fa={offline:!1};async function fa(a,e="GET",t){try{let s=await fetch(a,{method:e,headers:t===void 0?void 0:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),i=(s.headers.get("content-type")||"").includes("json")?await s.json().catch(()=>({})):await s.text();if(!s.ok){let o=i&&i.error||`Request failed (${s.status})`;if(s.status>=500)throw Fa.offline=!0,Error(o);if(s.status>=400&&s.status<500)S(o,"err");let l=Error(o);throw l.status=s.status,l}return Fa.offline=!1,i}catch(s){if(s instanceof TypeError)Fa.offline=!0,S("Cannot reach the local Rainforce server.","err");throw s}}var C=(a)=>fa(a),R=(a,e)=>fa(a,"POST",e);var Ht=(a,e)=>fa(a,"PUT",e),Vt=(a)=>fa(a,"DELETE");function ya(a,e,t="application/json"){let s=new Blob([e],{type:`${t}; charset=utf-8`}),n=URL.createObjectURL(s),i=document.createElement("a");i.href=n,i.download=a,i.click(),setTimeout(()=>URL.revokeObjectURL(n),4000)}var W=y(null),Re=y(!1),V=y("idle"),De=y("system"),Q=y("/"),ye=y(!1);async function ne(){try{W.value=await C("/api/bootstrap"),Re.value=!0,De.value=W.value?.settings?.theme||"system",Kt()}catch{Re.value=!1}}function Kt(){let a=De.value,e=a==="dark"||a==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",e?"dark":"light"),document.documentElement.setAttribute("data-density",W.value?.settings?.density||"standard"),document.documentElement.setAttribute("data-text",W.value?.settings?.text_size==="large"?"large":"standard")}async function $a(a){De.value=a,Kt(),await ln({theme:a})}async function ln(a){V.value="saving";try{await cn(a),V.value="saved",setTimeout(()=>{if(V.value==="saved")V.value="idle"},1800)}catch{V.value="failed"}}var cn=async(a)=>{if(!(await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(a)})).ok)throw Error("Settings update failed")};function Z(){V.value="saving"}function ee(){V.value="saved",setTimeout(()=>{if(V.value==="saved")V.value="idle"},1800)}function ae(){V.value="failed"}function Gt(){R("/api/state/route",{route:Q.value,selectedDay:W.value?.state?.selected_day??2,anchor:null}).catch(()=>{})}var ni=Me(()=>W.value?.counters??null);var un=[{from:"/home",to:"/",match:"exact"},{from:"/math",to:"/sat/math",match:"exact"},{from:"/reading",to:"/sat/reading-writing",match:"exact"},{from:"/math/",to:"/sat/topic/",match:"legacyTopic"},{from:"/reading/",to:"/sat/topic/",match:"legacyTopic"},{from:"/desmos",to:"/sat/desmos",match:"exact"},{from:"/desmos/",to:"/sat/desmos/",match:"prefix"},{from:"/vocabulary",to:"/revision/vocabulary",match:"exact"},{from:"/vocabulary/day-",to:"/revision/vocabulary?day=",match:"legacyVocab"},{from:"/mocks",to:"/analytics/mocks",match:"exact"},{from:"/mocks/day-",to:"/analytics/mocks",match:"dropSuffix"}];function Qt(a,e=""){for(let t of un){if(t.match==="exact"&&a===t.from)return t.to+(e||"");if(t.match==="prefix"&&a.startsWith(t.from)&&a!==t.from)return t.to+a.slice(t.from.length);if(t.match==="dropSuffix"&&a.startsWith(t.from))return t.to+(e||"");if(t.match==="legacyTopic"&&a.startsWith(t.from)){let s=a.split("/").filter(Boolean);if(s.length===4)return`/sat/topic/${s[2]}/${s[3]}`+(e||"");continue}if(t.match==="legacyVocab"&&a.startsWith("/vocabulary/day-"))return`/revision/vocabulary?day=${a.slice(16)}`+(e&&!e.startsWith("?")?`&${e.slice(1)}`:e||"")}if(/^\/task\/[^/]+$/.test(a))return"/plan"+(e||"");return null}var Jt=[];function Yt(a,e,t,s){Jt.push({path:a,title:e,render:t,sub:s})}function dn(a,e){let t=a.split("/").filter(Boolean),s=e.split("/").filter(Boolean);if(t.length!==s.length)return null;let n={};for(let i=0;i<t.length;i++){if(t[i].startsWith(":")){n[t[i].slice(1)]=decodeURIComponent(s[i]);continue}if(t[i]!==s[i])return null}return n}function v(a,e=!1){if(e)history.replaceState(null,"",a);else history.pushState(null,"",a);Q.value=a,ye.value=!1,Gt(),window.scrollTo({top:0})}function Xt(a){let e=Qt(a,location.search||"");if(e&&e!==a)return{redirect:e};for(let t of Jt){let s=dn(t.path,a);if(s)return{def:t,params:s}}return null}function Zt(){window.addEventListener("popstate",()=>{Q.value=location.pathname}),document.addEventListener("click",(a)=>{let e=a.target?.closest?.("a");if(!e)return;let t=e.getAttribute("href");if(!t||!t.startsWith("/")||t.startsWith("//"))return;if(e.hasAttribute("download")||e.getAttribute("target")==="_blank")return;a.preventDefault(),v(t)})}var ga="2.1.2";var es=[{group:"Workspace",items:[{path:"/",label:"Overview",icon:"home"},{path:"/plan",label:"Plan",icon:"calendar"}]},{group:"SAT",items:[{path:"/sat",label:"SAT Workspace",icon:"target"},{path:"/sat/math",label:"Math",icon:"square"},{path:"/sat/reading-writing",label:"Reading & Writing",icon:"book"},{path:"/sat/desmos",label:"Desmos mini-course",icon:"chart"},{path:"/sat/progress",label:"SAT Progress",icon:"layers"}]},{group:"IELTS",items:[{path:"/ielts",label:"IELTS Workspace",icon:"globe"},{path:"/ielts/assessments",label:"Assessments",icon:"pen"},{path:"/ielts/progress",label:"IELTS Progress",icon:"layers"}]},{group:"Shared",items:[{path:"/practice",label:"Practice",icon:"brain"},{path:"/practice/exam",label:"Examination Center",icon:"clock"},{path:"/revision",label:"Revision",icon:"refresh"},{path:"/revision/vocabulary",label:"Vocabulary Deck",icon:"letter"},{path:"/revision/mistakes",label:"Mistake Library",icon:"warn"},{path:"/analytics",label:"Analytics",icon:"chart"},{path:"/resources",label:"Resources",icon:"list"}]},{group:"System",items:[{path:"/data",label:"Data",icon:"database"},{path:"/settings",label:"Settings",icon:"settings"}]}],ie=y(!1),Ha=y(""),Ie=y([]);function Va(){let a=[];for(let e of es)for(let t of e.items)a.push({label:t.label,kicker:"Page",run:()=>v(t.path)});a.push({label:"Start exam module",kicker:"Action",run:()=>v("/practice/exam")},{label:"Review due vocabulary",kicker:"Action",run:()=>v("/revision/vocabulary?due=true")},{label:"Mistake library",kicker:"Action",run:()=>v("/revision/mistakes")},{label:"Export backup",kicker:"Action",run:()=>v("/data")},{label:"Data inspection",kicker:"Action",run:()=>v("/data/inspect")},{label:"Settings",kicker:"Action",run:()=>v("/settings")}),C("/api/sat/topics").then((e)=>{for(let t of e.topics||[])a.push({label:t.title,kicker:`SAT · ${t.domain}`,run:()=>v(`/sat/topic/${t.id}/foundation`)});Ie.value=a}).catch(()=>{Ie.value=a}),C("/api/revision/vocabulary?pageSize=100").then((e)=>{for(let t of e.items||[])a.push({label:t.word,kicker:"Vocabulary",run:()=>v("/revision/vocabulary")});Ie.value=a}).catch(()=>{}),Ie.value=a}var pn=()=>{let a=Ha.value.toLowerCase().trim();if(!a)return Ie.value.slice(0,30);return Ie.value.filter((e)=>e.label.toLowerCase().includes(a)||e.kicker.toLowerCase().includes(a)).slice(0,30)};function vn(){if(!ie.value)return null;let a=pn();return r`<div class="palette-scrim" role="presentation" onClick=${(e)=>{if(e.target===e.currentTarget)ie.value=!1}}>
    <div class="palette" onKeyDown=${(e)=>{if(e.key==="Escape")ie.value=!1}}>
      <input placeholder="Search pages, topics, words, actions…" value=${Ha.value}
        onInput=${(e)=>Ha.value=e.target.value}
        onKeyDown=${(e)=>{if(e.key==="Enter"&&a[0])a[0].run(),ie.value=!1}} autoFocus />
      <div class="palette-list" role="listbox">
        ${a.map((e,t)=>r`<button class="palette-item" role="option" aria-selected=${t===0}
          onClick=${()=>{e.run(),ie.value=!1}}>${b({name:"chevronRight",size:14})}<span>${e.label}</span><span class="kicker">${e.kicker}</span></button>`)}
        ${a.length===0?r`<div class="empty" style=${"padding:16px"}><span class="small muted">No matches.</span></div>`:null}
      </div>
    </div>
  </div>`}function as({page:a}){let e=(s)=>s==="/"?Q.value==="/":Q.value===s||Q.value.startsWith(s+"/")||s==="/sat"&&Q.value.startsWith("/sat/"),t=De.value!=="light";return r`<div class=${["app",ye.value?"nav-open":""].join(" ")}>
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div>
      ${es.map((s)=>r`
        <div class="nav-group">
          <div class="nav-group-label">${s.group}</div>
          ${s.items.map((n)=>r`
            <button class="nav-item" aria-current=${e(n.path)?"page":void 0} onClick=${()=>v(n.path)}>
              ${b({name:n.icon,size:16})}<span class="nav-label">${n.label}</span>
            </button>`)}
        </div>`)}
      <div style=${"margin-top:auto"} class="row small muted">
        <span>v${ga} · local-first</span>
      </div>
    </aside>
    ${ye.value?r`<button class="nav-scrim" aria-label="Close navigation" onClick=${()=>ye.value=!1}></button>`:null}
    <div class="main">
      <header class="topbar">
        <button class="icon-btn" aria-label="Toggle navigation" onClick=${()=>ye.value=!ye.value}>${b({name:"menu",size:18})}</button>
        <div>
          <h1>${a?.title||"Rainforce"}</h1>
          ${a?.sub?r`<div class="sub">${a.sub}</div>`:null}
        </div>
        <div class="topbar-actions">
          <span class=${"save-state "+(V.value==="saving"?"saving":V.value==="failed"?"failed":"")} role="status">
            <span class="save-dot"></span>${V.value==="saving"?"Saving…":V.value==="failed"?"Save failed":"All changes saved"}
          </span>
          <button class="icon-btn" aria-label="Search (Ctrl+K)" onClick=${()=>{Va(),ie.value=!0}}>${b({name:"search",size:16})}</button>
          <button class="icon-btn" aria-label="Toggle theme" onClick=${()=>$a(t?"light":"dark")}>${b({name:t?"sun":"moon",size:16})}</button>
        </div>
      </header>
      ${V.value==="failed"?r`<div class="banner offline" style=${"margin:12px 24px"}>${b({name:"warn",size:16})} Some changes could not be saved. Your latest actions may not have persisted.</div>`:null}
      <main class="content" id="main">
        ${Re.value?a?.content:r`<div class="stack">${va()}<span class="muted small">Opening Rainforce…</span></div>`}
      </main>
    </div>
    ${vn()}
    ${Ft()}
  </div>`}function ts(){document.addEventListener("keydown",(a)=>{if((a.ctrlKey||a.metaKey)&&a.key.toLowerCase()==="k")a.preventDefault(),Va(),ie.value=!ie.value;if(a.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName||""))a.preventDefault(),Va(),ie.value=!0;if(a.key==="Escape")ie.value=!1}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(De.value==="system")document.documentElement.setAttribute("data-theme",window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})}var Ee=new Map,ss="",mn=64;te(()=>{let a=Q.value;if(a!==ss){ss=a;for(let e of Ee.values())e.stale=!0}});function O(a,e){let t=Ee.get(a);if(!t){let s=y({loading:!0,data:null,error:null}),n=async()=>{try{await e(s)}catch(i){s.value={loading:!1,data:null,error:i?.message||"Failed to load"}}};if(t={s,run:n,stale:!1},Ee.size>mn)Ee.clear();Ee.set(a,t),queueMicrotask(n)}else if(t.stale)t.stale=!1,queueMicrotask(t.run);return t.s}function J(a){let e=Ee.get(a);if(e)queueMicrotask(e.run)}function Y(a){return O(`api:${a}`,async(e)=>{let t=await C(a);e.value={loading:!1,data:t,error:null}})}var K=(a)=>a?String(a).slice(0,10):"—";var $e=(a)=>a>=60?`${Math.floor(a/60)}h ${a%60}m`:`${a}m`,Xe=(a)=>a<=7?"Foundation":a===8?"Checkpoint 1":a<=14?"Correction":a===15?"Checkpoint 2":a<=18?"Consolidation":"Taper";function is(){let a=Y("/api/analytics/trend"),e=W.value;if(!e)return k({lines:5});let t=e.nextAction,s=e.today||{day_num:1,tasks:[]},n=(s.tasks||[]).find((f)=>!f.completed),i=e.counters,o=Number(i?.today?.completed||0),l=Number(i?.today?.total||0),p=(a.value.data?.series||[]).slice(-7),c=window.__streak??null;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div>
        <span class="kicker">Today · Day ${s.day_num} · ${Xe(s.day_num)}</span>
        <h1 style=${"font-size:24px"}>${s.focus||"Your study day"}</h1>
      </div>
      <div class="actions">
        <${m} variant="primary" icon="play" onClick=${()=>t?.route?v(t.route):n?ns(n):v("/plan")}>${t?.title?`Next: ${t.title}`:n?"Continue: next task":"Open the plan"}<//>
        <${m} icon="clock" onClick=${()=>v("/practice/exam")}>Exam center<//>
      </div>
    </div>
    ${t?r`<${g}><div class="spread"><div><span class="kicker">Next action</span><h3>${t.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${t.why||""}</p></div>${h({variant:t.blocked?"warning":"accent",children:t.kind||"next"})}</div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${t.durationMin?h({children:`${t.durationMin} min`}):null}${t.quota?.items?h({children:`${t.quota.items} items`}):null}${t.successCriteria?.[0]?r`<span class="xs muted">Done when: ${t.successCriteria[0]}</span>`:null}</div></${g}>`:null}

    <div class="grid-2">
      <${g} pad=${!1}>
        <div class="card-header"><div><span class="kicker">Today</span><h3>Day ${s.day_num} of 19</h3></div>
          <${h} variant="accent">${Xe(s.day_num)}</${h}></div>
        <div class="card-body stack">
          <div class="spread"><span class="muted small">${o}/${l} tasks complete</span><span class="muted small">${$e(s.tasks?.reduce?.((f,_)=>f+_.estimate_min,0)||0)} planned</span></div>
          <${ue} value=${o} max=${Math.max(1,l)} variant=${o>=l?"success":""} />
          ${n?r`<button class="task-row" style=${"cursor:pointer;width:100%"} onClick=${()=>ns(n)}>
            <input type="checkbox" class="task-check" aria-label="Complete task" onClick=${(f)=>{f.preventDefault()}} />
            <div style=${"flex:1;text-align:left"}><div class="task-title">${n.title}</div>
              <div class="xs muted">${n.kind} · ${$e(n.estimate_min)} ${n.topic_id?"· lesson":""}</div></div>
            ${b({name:"chevronRight",size:16})}
          </button>`:r`<${w} icon="check" title="Day complete" body="All of today's tasks are done. Rest is part of the plan." />`}
          ${e.resume?.openSessions?.length?r`<button class="banner info" onClick=${()=>v("/practice/session/"+e.resume.openSessions[0].id)} style=${"cursor:pointer"}>${b({name:"play",size:16})} Resume ${e.resume.openSessions[0].mode} session from earlier</button>`:null}
        </div>
      <//>

      <div class="grid-2">
        <${M} label=${"Accuracy (n="+i.attempts.total+")"} value=${i.attempts.accuracy===null?"—":i.attempts.accuracy} unit="%" icon="target" empty=${i.attempts.total===0} delta=${i.attempts.correct+" correct of "+i.attempts.total} />
        <${M} label="Tasks completed" value=${i.tasks.completed} unit=${"/ "+i.tasks.total} icon="check" />
        <${M} label="Due now" value=${(i.dueTopicsCount||0)+(i.vocabDue||0)} unit="items" icon="refresh" delta=${(i.dueTopicsCount||0)+" topics · "+(i.vocabDue||0)+" words"} />
        <${M} label="Mastered topics" value=${i.mastery?.mastered||0} unit="/ 26" icon="layers" />
      </div>
    </div>

    <div class="grid-3">
      <${g}>
        <span class="kicker">Due strip</span>
        <h3>Revision needs you</h3>
        <div class="stack" style=${"margin-top:8px"}>
          <button class="task-row" onClick=${()=>v("/revision")}><div style=${"flex:1;text-align:left"}><div class="task-title">${i.dueTopicsCount||0} topics due</div><div class="xs muted">Spaced revision queue</div></div>${b({name:"chevronRight",size:16})}</button>
          <button class="task-row" onClick=${()=>v("/revision/vocabulary?due=true")}><div style=${"flex:1;text-align:left"}><div class="task-title">${i.vocabDue||0} vocabulary words due</div><div class="xs muted">Flashcard retrieval</div></div>${b({name:"chevronRight",size:16})}</button>
        </div>
      <//>
      <${g}>
        <span class="kicker">Checkpoint radar</span><h3>Official mocks</h3>
        <div class="stack" style=${"margin-top:8px"}>
          ${(i.mocks||[]).map((f)=>r`<div class="spread"><span class="small">Day ${f.planned_day} (${K(f.test_date)})</span>
            ${f.total_score?r`<${h} variant="success">${f.total_score} · ${f.rw_score}R + ${f.math_score}M</${h}>`:r`<${h}>not taken</${h}>`}</div>`)}
          <${m} size="sm" onClick=${()=>v("/analytics/mocks")}>Record mock scores<//>
        </div>
      <//>
      <${g}>
        <span class="kicker">Consistency</span><h3>Last 7 active days</h3>
        ${a.value.loading?k({lines:2}):p.length===0?r`<${w} icon="chart" title="No attempts yet" body="Activity appears after your first practice session." />`:r`<div class="stack" style=${"gap:6px"}>${p.map((f)=>r`<div class="spread"><span class="xs muted">${f.date.slice(5)}</span><${ue} value=${f.attempts} max=${Math.max(1,...p.map((_)=>_.attempts))} /></div>`)}</div>`}
      <//>
    </div>

    <${g}>
      <div class="spread"><div><span class="kicker">Campaign</span><h3>Targets</h3></div><${h} variant="accent">SAT 200–800 per section</${h}></div>
      <div class="grid-3" style=${"margin-top:8px"}>
        <${M} label="Total target" value=${e.settings.target_total} />
        <${M} label="R&W target" value=${e.settings.target_rw} />
        <${M} label="Math target" value=${e.settings.target_math} />
      </div>
    <//>
  </div>`}function ns(a){let e=W.value?.today?.day_num||1;v("/plan/day/"+e+"?task="+encodeURIComponent(a.id))}var _a=y(null);function os(){let a=Y("/api/plan");if(a.value.loading)return k({lines:6});let e=a.value.data?.days||[],t=a.value.data?.nextAction,s=["Foundation","Checkpoint 1","Correction","Checkpoint 2","Consolidation","Taper"],n=(o)=>o.day_num<=7?"Foundation":o.day_num===8?"Checkpoint 1":o.day_num<=14?"Correction":o.day_num===15?"Checkpoint 2":o.day_num<=18?"Consolidation":"Taper",i=a.value.data?.todayDay;return r`<div class="stack">
    <div class="page-head">
      <div><span class="kicker">Campaign</span><h1 style=${"font-size:24px"}>The 19-day plan</h1>
      <p class="muted small" style=${"max-width:640px"}>A fixed arc: foundation, two official checkpoints, correction, consolidation, and a light final taper. Day details keep the tasks and IELTS missions in one place.</p></div>
      <${m} icon="refresh" onClick=${()=>a.value.refetch()}>Refresh<//>
    </div>
    ${t?r`<${g}><div class="spread"><div><span class="kicker">Next action</span><h3>${t.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${t.why||""}</p></div><${h} variant=${t.blocked?"warning":"accent"}>${t.kind||"next"}</${h}></div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${t.durationMin?h({children:`${t.durationMin} min`}):null}${t.quota?.items?h({children:`${t.quota.items} items`}):null}${t.route?m({size:"sm",variant:"primary",icon:"play",children:"Open",onClick:()=>v(t.route)}):null}</div></${g}>`:null}
    ${s.map((o)=>{let l=e.filter((u)=>n(u)===o);if(!l.length)return null;return r`<section key=${o}>
        <div class="section-head" style=${"position:sticky;top:56px;background:var(--canvas);padding:4px 0;z-index:5"}><h2>${o}</h2><span class="xs muted">${l.length} days</span></div>
        <div class="stack" style=${"gap:8px"}>
        ${l.map((u)=>r`<button class="card card-pad" style=${"cursor:pointer;display:flex;gap:16px;align-items:center;width:100%;text-align:left;font:inherit;color:inherit"}
          aria-label=${"Open day "+u.day_num} onClick=${()=>v("/plan/day/"+u.day_num)}>
          <div style=${"width:52px;flex:none"}><b class="num">${u.day_num}</b><div class="xs muted">${K(u.date)}</div></div>
          <div style=${"flex:1;min-width:0"}>
            <div class="row" style=${"gap:6px"}>${u.mock_number?h({variant:"warning",children:"Official checkpoint "+u.mock_number}):null}${u.day_num===i?h({variant:"accent",children:"Today"}):null}</div>
            <div class="small" style=${"margin-top:4px"}>${u.focus}</div>
            <div class="xs muted">${u.taskCount} tasks · ${u.completedCount}/${u.taskCount} done</div>
            <${ue} value=${u.completedCount} max=${Math.max(1,u.taskCount)} />
          </div>
          ${b({name:"chevronRight",size:18})}
        </button>`)}
        </div>
      </section>`})}
    ${cs()}
  </div>`}function rs({n:a}){let e=Y("/api/plan/day/"+a);if(e.value.loading)return k({lines:6});let t=e.value.data;if(!t)return w({title:"Day not found",body:"Days run from 1 to 19.",action:m({children:"Back to the plan",onClick:()=>v("/plan")})});let s=(n)=>{_a.value=n};return r`<div class="stack">
    <nav class="crumbs"><a href="/plan" onClick=${(n)=>{n.preventDefault(),v("/plan")}}>Plan</a><span class="sep">/</span><span>Day ${t.day_num}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${Xe(t.day_num)} · ${K(t.date)}</span><h1 style=${"font-size:24px"}>Day ${t.day_num}: ${t.focus}</h1></div>
      <div class="actions">
        <${m} size="sm" icon="chevronLeft" disabled=${t.day_num<=1} onClick=${()=>v("/plan/day/"+t.prevDay)}>Day ${t.prevDay}<//>
        <${m} size="sm" disabled=${!t.nextDay} onClick=${()=>v("/plan/day/"+t.nextDay)}>Day ${t.nextDay}<//>
      </div>
    </div>
    <${g}>
      <div class="stack" style=${"gap:8px"}>
        ${t.tasks.map((n)=>hn({task:n,onOpen:()=>s(n)}))}
      </div>
    <//>
    ${cs()}
  </div>`}function hn({task:a,onOpen:e}){let t=async(n)=>{Z();try{await R("/api/tasks/"+n.id,{completed:!n.completed}),n.completed=!n.completed,ee(),S(n.completed?"Task completed":"Task reopened"),window.dispatchEvent(new CustomEvent("rf-refresh")),J("api:/api/plan/day/"+n.day_num),J("api:/api/plan")}catch{ae()}},s=ls(a.href);return r`<div class=${["task-row",a.completed?"done":""].join(" ")}>
    <input type="checkbox" class="task-check" checked=${a.completed} aria-label=${"Complete "+a.title} onChange=${()=>t(a)} />
    <div style=${"flex:1;min-width:0"}>
      <div class="task-title" onClick=${e}>${a.title}</div>
      <div class="xs muted">${a.kind} · ${$e(a.estimate_min)}${a.optional?" · optional":""}</div>
    </div>
    <button class="icon-btn" aria-label="Task details" onClick=${e}>${b({name:"info",size:16})}</button>
    <a class="icon-btn" href=${s} onClick=${(n)=>{n.preventDefault(),v(s)}} aria-label="Open task destination">${b({name:"external",size:16})}</a>
  </div>`}function ls(a){let e={"/mocks":"/analytics/mocks","/revision":"/revision","/practice":"/practice","/resources":"/resources","/ielts/assessments":"/ielts/assessments"};if(e[a])return e[a];if(a.startsWith("/vocabulary/day-"))return"/revision/vocabulary?day="+a.slice(16);if(a.startsWith("/mocks/day-"))return"/analytics/mocks";if(a.startsWith("/desmos/"))return"/sat/desmos/"+a.slice(8);let t=a.match(/^\/(math|reading)\/[^/]+\/([^/]+)\/(foundation|advanced)$/);if(t)return"/sat/topic/"+t[2]+"/"+t[3];if(a.startsWith("/ielts/mission/"))return"/ielts/mission/"+a.slice(15);return a.startsWith("/ielts")?a:"/"}function cs(){let a=_a.value,e=async()=>{if(!a)return;Z();try{await R("/api/tasks/"+a.id,{completed:!a.completed}),a.completed=!a.completed,ee(),S("Saved"),window.dispatchEvent(new CustomEvent("rf-refresh"))}catch{ae()}};return Ut({open:Boolean(a),title:a?.title||"",onClose:()=>_a.value=null,children:a?r`<div class="stack">
      <p class="small">${a.description}</p>
      <div class="row">${h({children:a.kind})}${a.completed?h({variant:"success",children:"Completed"}):h({children:"Open"})}${$e(a.estimate_min)}</div>
      <${m} variant="primary" icon="external" onClick=${()=>{v(ls(a.href)),_a.value=null}}>Open<//>
      <${m} icon=${a.completed?"x":"check"} onClick=${e}>${a.completed?"Reopen task":"Complete task"}<//>
    </div>`:null})}function us(){let a=Y("/api/sat/overview");if(a.value.loading)return k({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">SAT Workspace</span><h1 style=${"font-size:24px"}>Digital SAT · your position</h1></div>
      <div class="actions"><${m} icon="square" onClick=${()=>v("/sat/math")}>Math topics<//><${m} icon="book" onClick=${()=>v("/sat/reading-writing")}>Reading & Writing<//></div>
    </div>
    <div class="grid-3">
      <${M} label="Topics" value=${e.topicCount} icon="layers" delta="26 across 4 domains each side" />
      <${M} label="Mastered" value=${Object.values(e.domains).filter((t)=>t.mastered).reduce((t,s)=>t+s.mastered,0)} icon="check" />
      <${M} label="Desmos lessons" value=${e.desmosCount} icon="chart" />
    </div>
    <${g}>
      <div class="spread"><div><span class="kicker">Mastery heat</span><h3>By domain</h3></div><${h} variant="accent">SAT sections 200–800</${h}></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        ${Object.entries(e.domains).map(([t,s])=>r`<div>
          <div class="spread"><span class="small">${t}</span><span class="xs muted">${s.started}/${s.total} started · ${s.mastered} mastered · ${s.attempts} attempts${s.accuracy!==null?" · "+s.accuracy+"%":""}</span></div>
          <${ue} value=${s.started} max=${s.total} />
        </div>`)}
      </div>
    <//>
    ${e.resume.length?r`<${g}><span class="kicker">Lesson continuity</span><h3>Resume where you stopped</h3>
      <div class="stack" style=${"margin-top:8px"}>
        ${e.resume.map((t)=>r`<button class="task-row" onClick=${()=>v("/sat/topic/"+t.id+"/"+t.lessonsRead)}>
          <div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">Last read: ${t.lessonsRead} page</div></div>${b({name:"chevronRight",size:16})}</button>`)}
      </div><//>`:null}
    <div class="grid-2">
      <${g}><span class="kicker">Checkpoints</span><h3>Official Bluebook tests</h3>
        <div class="stack" style=${"margin-top:8px"}>${e.mocks.map((t)=>r`<div class="spread"><span class="small">Day ${t.planned_day} · ${K(t.test_date)}</span>${t.total_score?h({variant:"success",children:""+t.total_score+" ("+t.rw_score+" + "+t.math_score+")"}):h({children:"not taken"})}</div>`)}</div>
      <//>
      <${g}><span class="kicker">Mini-course</span><h3>Desmos calculator</h3>
        <p class="small muted">Nine short lessons on the tool you will actually use on test day.</p>
        <${m} onClick=${()=>v("/sat/desmos")}>Open the mini-course<//>
      <//>
    </div>
  </div>`}function Ka({subject:a}){let e=Y("/api/sat/topics?subject="+a);if(e.value.loading)return k({lines:6});let t=e.value.data?.topics||[],s=a==="math"?"Math":"Reading & Writing",n=[...new Set(t.map((i)=>i.domain))];return r`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>${s}</span></nav>
    <div class="page-head"><div><span class="kicker">SAT curriculum</span><h1 style=${"font-size:24px"}>${s} topics</h1></div></div>
    ${n.map((i)=>r`<section key=${i}>
      <div class="section-head"><h2>${i}</h2><span class="xs muted">${t.filter((o)=>o.domain===i).length} topics</span></div>
      <div class="grid-3">
        ${t.filter((o)=>o.domain===i).map((o)=>r`
          <button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
            onClick=${()=>v("/sat/topic/"+o.id+"/foundation")}>
            <div class="spread"><b>${o.title}</b>${h({variant:Je[o.mastery?.status]||"",children:o.mastery?.status||"not-started"})}</div>
            <p class="xs muted" style=${"margin:0;flex:1"}>${o.summary}</p>
            <div class="row xs muted" style=${"gap:10px"}><span>${o.question_count} questions</span>${o.mastery?.attempts?r`<span>${o.mastery.correct}/${o.mastery.attempts} correct</span>`:null}</div>
            ${o.prerequisites?.length?r`<div class="row">${o.prerequisites.slice(0,2).map((l)=>h({children:"needs "+l.split("-")[0]}))}${o.prerequisites.length>2?h({children:"+"+(o.prerequisites.length-2)}):null}</div>`:null}
          </button>`)}
      </div>
    </section>`)}
    ${t.length===0?w({title:"No topics"}):null}
  </div>`}var ba=y("foundation");function ds({topicId:a,page:e}){ba.value=e||"foundation";let t=Y("/api/sat/topic/"+a);if(t.value.loading)return k({lines:8});let s=t.value.data;if(!s?.topic)return w({title:"Topic not found",action:m({children:"Back to SAT",onClick:()=>v("/sat")})});let n=s.topic,i=s.lessons.find((l)=>l.page===ba.value)||s.lessons[0],o=async()=>{Z();try{await R("/api/lessons/"+n.id+"-"+ba.value+"/read",{});let l=yn(n.id);if(l)await R("/api/tasks/"+l.id,{completed:!0});else await fn(n.id);ee(),S("Lesson marked complete"),t.value.refetch()}catch{ae()}};return r`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href=${n.subject==="Math"?"/sat/math":"/sat/reading-writing"}>${n.subject}</a><span class="sep">/</span><span>${n.title}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${n.domain} · ${n.subject}</span><h1 style=${"font-size:24px"}>${n.title}</h1></div>
      <${jt} tabs=${[{id:"foundation",label:"Foundation + Intermediate"},{id:"advanced",label:"Advanced + Complete Revision"}]} active=${ba.value} onSelect=${(l)=>v("/sat/topic/"+n.id+"/"+l)} />
    </div>
    <div style=${"display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:24px"}>
      <article class="lesson-body stack">
        ${(i?.content?.sections||[]).map((l,u)=>r`<section key=${u}>
          <h3>${l.heading}</h3>
          ${(l.paragraphs||[]).map((p,c)=>r`<p key=${c}>${p}</p>`)}
          ${l.list?r`<ul>${l.list.map((p,c)=>r`<li key=${c}><b>${p.lead}</b> — ${p.detail}</li>`)}</ul>`:null}
        </section>`)}
        ${i?.content?.example?r`<section>
          <h3>Worked example</h3>
          <pre>${i.content.example.prompt||""}\n${i.content.example.steps?.map((l)=>l.step+": "+l.detail).join(`
`)||i.content.example.reasoning||""}</pre>
          ${i.content.example.answer?r`<p><b>Answer:</b> <span class="mono">${i.content.example.answer}</span></p>`:null}
        </section>`:null}
        <hr class="divider" />
        <${m} variant="primary" icon="check" size="lg" onClick=${o}>Mark lesson complete →<//>
        <p class="xs muted">Performs exactly the calendar checkbox: task completion, mastery status, and revision enrollment.</p>
      </article>
      <aside class="lesson-side stack">
        <${g}><span class="kicker">Status</span>
          <div class="row" style=${"margin-top:6px"}>${h({variant:Je[s.mastery?.status]||"",children:s.mastery?.status||"not-started"})}${s.mastery?.attempt_count?h({children:s.mastery.correct+"/"+s.mastery.attempt_count}):null}</div>
          <${m} size="sm" icon="brain" style=${"margin-top:10px"} onClick=${()=>v("/practice?topic="+n.id)}>Practice this topic<//>
        <//>
        ${s.related?.length?r`<${g}><span class="kicker">Prerequisites</span>
          <div class="stack" style=${"margin-top:8px;gap:6px"}>${s.related.map((l)=>r`<a class="small" href=${"/sat/topic/"+l.id+"/foundation"} onClick=${(u)=>{u.preventDefault(),v("/sat/topic/"+l.id+"/foundation")}}>${l.title}</a>`)}</div><//>`:null}
        <${g}><span class="kicker">Skills</span><div class="stack xs muted" style=${"margin-top:6px;gap:4px"}>${(n.skills||[]).map((l)=>r`<div>· ${l}</div>`)}</div><//>
      </aside>
    </div>
  </div>`}async function fn(a){let e=await fetch("/api/plan").then((t)=>t.json());for(let t of e.days||[]){let n=((await fetch("/api/plan/day/"+t.day_num).then((i)=>i.json())).tasks||[]).find((i)=>i.topic_id===a&&i.kind==="lesson"&&!i.completed);if(n){await R("/api/tasks/"+n.id,{completed:!0});return}}}async function yn(a){return null}function ps(){let a=Y("/api/sat/desmos");if(a.value.loading)return k({lines:5});let e=a.value.data?.lessons||[];return r`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>Desmos mini-course</span></nav>
    <div class="page-head"><div><span class="kicker">Tools</span><h1 style=${"font-size:24px"}>Desmos mini-course</h1></div></div>
    <div class="grid-3">
      ${e.map((t)=>r`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit"} onClick=${()=>v("/sat/desmos/"+t.id)}>
        <b>${t.title}</b><p class="xs muted" style=${"margin:6px 0 0"}>${t.body.slice(0,120)}…</p>
      </button>`)}
    </div>
  </div>`}function vs({id:a}){let e=Y("/api/sat/desmos/"+a);if(e.value.loading)return k({lines:4});let t=e.value.data?.lesson;if(!t)return w({title:"Lesson not found",action:m({children:"Back to mini-course",onClick:()=>v("/sat/desmos")})});return r`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href="/sat/desmos">Desmos mini-course</a><span class="sep">/</span><span>${t.title}</span></nav>
    <${g}><span class="kicker">Lesson ${t.sort_order}</span><h2>${t.title}</h2><p>${t.body}</p>
      <${g} pad=${!0} style=${"background:var(--surface-2)"}><b class="small">Practice prompt</b><p class="small" style=${"margin:6px 0 0"}>${t.practice}</p><//>
    <//>
  </div>`}function ms(){let a=Y("/api/sat/progress");if(a.value.loading)return k({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">SAT only</span><h1 style=${"font-size:24px"}>SAT progress</h1></div></div>
    <div class="grid-4">
      ${Object.entries(e.counts).map(([t,s])=>M({label:t,value:s,icon:"layers"}))}
    </div>
    <${g}><span class="kicker">Accuracy</span><h3>By domain and difficulty</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Domain</th><th>Difficulty</th><th>Attempts</th><th>Accuracy</th></tr></thead>
        <tbody>${e.domainDifficulty.map((t)=>r`<tr><td>${t.domain}</td><td>${t.difficulty}</td><td class="num">${t.attempts}</td><td>${t.accuracy===null?"—":""+t.accuracy+"% ("+t.attempts+")"}</td></tr>`)}</tbody></table></div>
    <//>
    <${g}><span class="kicker">Needs work</span><h3>Topics below 70% (3+ attempts)</h3>
      ${e.needingWork.length===0?w({icon:"check",title:"Nothing flagged yet",body:"Topics appear here once they have three or more attempts below 70%."}):r`<div class="stack" style=${"margin-top:8px;gap:6px"}>${e.needingWork.map((t)=>r`<button class="task-row" onClick=${()=>v("/sat/topic/"+t.id+"/foundation")}><div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">${t.correct}/${t.attempts} correct</div></div>${b({name:"chevronRight",size:16})}</button>`)}</div>`}
    <//>
  </div>`}var $n=[{id:"rw",label:"Reading & Writing",questions:27,minutes:32},{id:"math",label:"Math",questions:22,minutes:35}],I=y({mode:"learning",subject:"",difficulty:"",topic:"",size:10}),Ga=y(!1);function fs(){let a=Y("/api/questions?limit=120"),e=async()=>{Ga.value=!0;try{let s={};if(I.value.subject)s.subject=I.value.subject;if(I.value.difficulty)s.difficulty=I.value.difficulty;if(I.value.topic)s.topic=I.value.topic;let n=I.value.mode==="exam"?{mode:"exam",subject:I.value.subject==="Math"?"math":"rw"}:{mode:"learning",filters:s,size:Number(I.value.size)||10},i=await R("/api/practice/sessions",n);v("/practice/session/"+i.sessionId)}catch{S("Could not start the session","err")}Ga.value=!1},t=a.value.data?.questions||[];return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Shared practice</span><h1 style=${"font-size:24px"}>Practice</h1>
        <p class="muted small" style=${"max-width:640px"}>Build a question set and keep it running in a server-side session — reloads resume. Learning mode reveals verdicts per question; the exam center hides everything until submit.</p></div>
    </div>
    <${g}>
      <div class="spread"><div><span class="kicker">Session builder</span><h3>New set</h3></div>
        <${gn} /></div>
      <div class="grid-3" style=${"margin-top:12px"}>
        <${se} options=${[{value:"",label:"Either subject"},{value:"Math",label:"Math"},{value:"Reading & Writing",label:"Reading & Writing"}]} value=${I.value.subject}
          onChange=${(s)=>I.value={...I.value,subject:s.target.value}} aria-label="Subject" />
        <${se} options=${[{value:"",label:"Any difficulty"},{value:"Easy",label:"Easy"},{value:"Medium",label:"Medium"},{value:"Hard",label:"Hard"}]} value=${I.value.difficulty}
          onChange=${(s)=>I.value={...I.value,difficulty:s.target.value}} aria-label="Difficulty" />
        <${z} type="number" min="1" max="40" value=${I.value.size} onInput=${(s)=>I.value={...I.value,size:s.target.value}} aria-label="Set size" />
      </div>
      ${I.value.mode==="exam"?r`<p class="xs muted" style=${"margin:12px 0 0"}>Examination mode uses the official module composition: 27 R&W questions in 32 minutes, or 22 Math questions in 35 minutes. The server holds the timer.</p>`:null}
      <div class="row" style=${"margin-top:12px"}>
        <${m} variant="primary" icon="play" loading=${Ga.value} onClick=${e}>Start session<//>
        <${m} icon="clock" onClick=${()=>v("/practice/exam")}>Exam center<//>
      </div>
    <//>
    <div class="banner info">${b({name:"info",size:16})} Original SAT-style items authored for this application; they are not official College Board questions. ${t.length} items in the pool.</div>
    ${a.value.loading?k({lines:4}):null}
  </div>`}var gn=()=>r`
  <div class="tabs" role="tablist">
    <button class="tab" role="tab" aria-selected=${String(I.value.mode==="learning")} onClick=${()=>I.value={...I.value,mode:"learning"}}>Learning</button>
    <button class="tab" role="tab" aria-selected=${String(I.value.mode==="exam")} onClick=${()=>I.value={...I.value,mode:"exam"}}>Examination</button>
  </div>`,oe=y({loading:!0,data:null,error:null}),re=y(0),de=y(""),F=y(null),Le=y(null),Ne=y(!1),Qa=y("sure"),hs="";function ys({id:a}){if(oe.value.id!==a)oe.value={id:a,loading:!0,data:null,error:null},(async()=>{try{let c=await C("/api/practice/sessions/"+a);if(oe.value={id:a,loading:!1,data:c,error:null},re.value=Math.min(c.session.currentIndex,(c.questions||[]).length-1),!c.session.finishedAt)Le.value=null}catch(c){oe.value={id:a,loading:!1,data:null,error:c?.message}}})();if(oe.value.loading)return k({lines:6});if(oe.value.error)return w({icon:"warn",title:"Session not found",action:m({children:"Back to practice",onClick:()=>v("/practice")})});let e=oe.value.data.session,t=oe.value.data.questions||[];if(e.finishedAt&&!Le.value)return(async()=>{Le.value=await R("/api/practice/sessions/"+a+"/finish",{})})(),r`<div class="stack">${va()}<span class="muted small">Loading results…</span></div>`;if(Le.value)return _n(Le.value,()=>v("/practice"));if(!t.length)return w({title:"Empty session",action:m({children:"New session",onClick:()=>v("/practice")})});let s=t[re.value];if(s){let c=`${a}:${s.id}`;if(hs!==c)hs=c,R(`/api/practice/sessions/${a}/shown`,{questionId:s.id}).catch(()=>{})}let n=e.mode==="exam",i=oe.value.data.answered?.length||0,o=(s.choices||[]).map((c,f)=>{let _=F.value&&!n?f===Number(F.value.correctAnswer)?"choice correct":de.value===String(f)?"choice wrong":"choice":"choice";return r`<button class=${_} aria-pressed=${de.value===String(f)}
      onClick=${()=>de.value=String(f)} disabled=${Boolean(F.value)}>
      <b class="num">${String.fromCharCode(65+f)}</b><span>${c}</span>
    </button>`}),l=async()=>{if(!de.value)return S("Select or enter an answer first","err");Ne.value=!0;try{let c=await R("/api/practice/sessions/"+a+"/attempt",{questionId:s.id,selectedAnswer:de.value,mode:e.mode,confidence:Qa.value});F.value=c;let f=await C("/api/practice/sessions/"+a);oe.value={id:a,loading:!1,data:f,error:null}}catch{}Ne.value=!1},u=()=>{if(F.value=null,de.value="",re.value<t.length-1)re.value=re.value+1},p=async()=>{Ne.value=!0;try{Le.value=await R("/api/practice/sessions/"+a+"/finish",{})}catch{}Ne.value=!1};return r`<div class="stack" style=${"gap:16px"}>
    <div class="page-head">
      <div><span class="kicker">${n?"Examination":"Learning"} session</span><h1 style=${"font-size:24px"}>Question ${re.value+1} of ${t.length}</h1></div>
      <${m} icon="x" variant="ghost" onClick=${p} loading=${Ne.value}>End session<//>
    </div>
    <${ue} value=${i} max=${t.length} />
    ${n&&e.exam?r`<div class="banner">${b({name:"clock",size:16})} Window closes ${new Date(e.exam.endsAt).toLocaleTimeString()} — the server clock is authoritative.</div>`:null}
    <${g} pad=${!0}>
      ${s.passage?r`<blockquote class="small muted" style=${"border-left:3px solid var(--line);padding-left:12px;margin:0 0 12px"}>${s.passage}</blockquote>`:null}
      <p style=${"font-weight:600"}>${s.stem}</p>
      ${s.questionType==="mcq"?r`<div class="stack" style=${"gap:8px;margin-top:12px"}>${o}</div>`:r`<${z} placeholder="Enter your answer (fractions like 7/2 accepted)" value=${de.value} onInput=${(c)=>de.value=c.target.value} disabled=${Boolean(F.value)} aria-label="Numeric answer" />`}
      ${!n?r`<div class="row" style=${"margin-top:12px"}>
        <${se} value=${Qa.value} options=${[{value:"sure",label:"Confident"},{value:"unsure",label:"Unsure"},{value:"guess",label:"Guessed"}]} onChange=${(c)=>Qa.value=c.target.value} aria-label="Confidence" />
      </div>`:null}
      <div class="row" style=${"margin-top:16px"}>
        ${F.value&&!n?r`<${m} variant="primary" icon="chevronRight" onClick=${u}>${re.value===t.length-1?"See summary":"Next question"}<//>`:r`<${m} variant="primary" icon="check" loading=${Ne.value} disabled=${Boolean(F.value)} onClick=${l}>Submit answer<//>`}
        ${F.value&&!n&&re.value===t.length-1?r`<${m} onClick=${p}>Finish session<//>`:null}
        ${!n&&s.hints?.length&&!F.value?r`<${m} icon="info" variant="ghost" onClick=${()=>S(s.hints[0])}>Hint<//>`:null}
      </div>
      ${F.value&&!n?r`<div class=${["banner",F.value.correct?"info":""].join(" ")} style=${"margin-top:16px"}>
        ${b({name:F.value.correct?"check":"warn",size:16})}
        <div><b>${F.value.correct?"Correct":"Incorrect — answer: "+F.value.correctAnswer}</b>
        <p class="xs" style=${"margin:4px 0 0"}>${F.value.explanation}</p></div>
      </div>`:null}
    <//>
    <div class="row">${t.map((c,f)=>r`<button class="flag-pill ${f===re.value?"flagged":""}" aria-label=${"Question "+(f+1)} onClick=${()=>{F.value=null,de.value="",re.value=f}}>${f+1}</button>`)}</div>
  </div>`}function _n(a,e){let t=a.summary;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Session complete</span><h1 style=${"font-size:24px"}>${t.correct}/${t.answered} correct${t.accuracy!==null?" · "+t.accuracy+"%":""}</h1></div>
      <div class="actions"><${m} variant="primary" onClick=${e}>Back to practice<//></div></div>
    <div class="grid-4">
      <${M} label="Answered" value=${t.answered} unit=${"/ "+t.questions} />
      <${M} label="Accuracy" value=${t.accuracy===null?"—":t.accuracy} unit="%" />
      <${M} label="Time on task" value=${$e(Math.round(t.totalSeconds/60))} />
      ${t.timing?r`<${M} label="Exam window" value=${t.timing.withinWindow?"within":"late"} />`:null}
    </div>
    ${a.questions?r`<${g}><span class="kicker">Review</span><h3>Per-question results</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>#</th><th>Answered</th><th>Correct</th><th>Right answer</th></tr></thead><tbody>
        ${a.questions.map((s,n)=>r`<tr><td class="num">${n+1}</td><td>${s.answered?s.selectedAnswer:"—"}</td><td>${s.answered?s.correct?"✓":"✗":"—"}</td><td class="mono">${s.answered?String(s.answer):"—"}</td></tr>`)}
      </tbody></table></div><//>`:null}
  </div>`}var Ja=y(!1);function $s(){let a=async(e)=>{Ja.value=!0;try{let t=await R("/api/practice/sessions",{mode:"exam",subject:e});v("/practice/session/"+t.sessionId)}catch{}Ja.value=!1};return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Examination center</span><h1 style=${"font-size:24px"}>Timed module simulator</h1>
      <p class="muted small" style=${"max-width:640px"}>Each module matches the official Digital SAT composition and timing. The server owns the clock: reloads resume with the remaining window, and results appear only after you submit.</p></div></div>
    <div class="grid-2">
      ${$n.map((e)=>r`<${g}>
        <div class="spread"><div><span class="kicker">Digital SAT module</span><h3>${e.label}</h3></div><${h} variant="accent">${e.questions} q · ${e.minutes} min</${h}></div>
        <p class="small muted">Fixed composition drawn from the original item pool, shuffled. No reveals until submit; flag and return inside the runner.</p>
        <${m} variant="primary" icon="play" loading=${Ja.value} onClick=${()=>a(e.id)}>Start ${e.label} module<//>
      <//>`)}
    </div>
    ${W.value?.resume?.openSessions?.some((e)=>e.mode==="exam")?r`<${g}><span class="kicker">Resume</span><h3>An exam window is open</h3>
      <${m} onClick=${()=>v("/practice/session/"+W.value.resume.openSessions.find((e)=>e.mode==="exam").id)}>Continue the running exam<//><//>`:null}
  </div>`}function gs(){let a=O("revision-hub",async(s)=>{s.value={loading:!1,data:await C("/api/revision/queue"),error:null}});if(a.value.loading)return k({lines:6});let e=a.value.data,t=async(s,n)=>{Z();try{await R("/api/revision/"+s,{rating:n}),ee(),S("Topic rated "+n),J("revision-hub")}catch{ae()}};return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Spaced repetition</span><h1 style=${"font-size:24px"}>Revision</h1>
      <p class="muted small" style=${"max-width:640px"}>Due topics and vocabulary in one hub. Ratings use the same three buttons as the calendar; intervals adapt (SM-2-lite).</p></div>
      <div class="actions"><${m} icon="letter" onClick=${()=>v("/revision/vocabulary?due=true")}>Vocabulary deck<//><${m} icon="warn" onClick=${()=>v("/revision/mistakes")}>Mistake library<//></div></div>
    <div class="grid-3">
      <${M} label="Topics due" value=${e.dueTopics.length} icon="refresh" />
      <${M} label="Words due" value=${e.vocabDue} icon="letter" />
      <${M} label="Upcoming topics" value=${e.upcomingTopics.length} icon="calendar" />
    </div>
    <${g}><span class="kicker">Due now</span><h3>Topic rating</h3>
      ${e.dueTopics.length===0?w({icon:"check",title:"Nothing due",body:"Complete lessons and attempts to enroll topics in the queue."}):r`<div class="stack" style=${"margin-top:8px;gap:10px"}>
        ${e.dueTopics.map((s)=>r`<div class="task-row">
          <div style=${"flex:1;min-width:0"}><div class="task-title">${s.title}</div><div class="xs muted">${s.subject} · ${s.domain} · interval ${s.interval_days}d</div></div>
          <div class="row">${h({variant:s.difficulty==="needs-work"?"danger":s.difficulty==="uncertain"?"warning":"",children:s.difficulty})}
            ${["known","unsure","missed"].map((n)=>m({size:"sm",variant:n==="known"?"primary":n==="missed"?"danger":"subtle",children:n==="known"?"Known":n==="unsure"?"Unsure":"Missed",onClick:()=>t(s.topic_id,n)}))}
          </div>
        </div>`)}
      </div>`}
    <//>
  </div>`}var A=y({q:"",day:"",status:"",due:new URLSearchParams(location.search).get("due")||"",page:1,pageSize:25}),ze=y(null),_s=()=>`vocab:${A.value.q}:${A.value.day}:${A.value.status}:${A.value.due}:${A.value.page}:${A.value.pageSize}`,Be=()=>J(_s());function bs(){let a=O(_s(),async(s)=>{let n=new URLSearchParams;if(A.value.q)n.set("q",A.value.q);if(A.value.day)n.set("day",A.value.day);if(A.value.status)n.set("status",A.value.status);if(A.value.due)n.set("due",A.value.due);n.set("page",String(A.value.page)),n.set("pageSize",String(A.value.pageSize)),s.value={loading:!1,data:await C("/api/revision/vocabulary?"+n),error:null}});if(a.value.loading)return k({lines:6});let e=a.value.data,t=async(s,n)=>{Z();try{let i=await R("/api/vocabulary/review",{id:s,rating:n});if(ee(),S("Next review in "+i.srs.intervalDays+"d (ease "+i.srs.ease+")"),ze.value)ze.value={...ze.value,res:i.srs};Be()}catch{ae()}};return r`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Vocabulary</span></nav>
    <div class="page-head"><div><span class="kicker">380-word academic deck</span><h1 style=${"font-size:24px"}>Vocabulary</h1></div>
      <div class="actions">${e.items?.some((s)=>s.next_review&&s.next_review<=new Date().toISOString())?m({variant:"primary",icon:"refresh",children:"Flashcards: due set",onClick:()=>{ze.value={list:e.items.filter((s)=>s.next_review&&s.next_review<=new Date().toISOString()),i:0,flipped:!1}}}):null}</div></div>
    <div class="row" style=${"gap:12px;align-items:end;flex-wrap:wrap"}>
      <${qt} value=${A.value.q} onInput=${(s)=>{A.value={...A.value,q:s,page:1},Be()}} placeholder="Search words, definitions, examples… (FTS)" style=${"min-width:260px;flex:1"} />
      <select class="select" style=${"max-width:140px"} value=${A.value.day} onChange=${(s)=>{A.value={...A.value,day:s.target.value,page:1},Be()}} aria-label="Day filter">
        <option value="">Any day</option>${Array.from({length:19},(s,n)=>r`<option value=${String(n+1)}>Day ${n+1}</option>`)}
      </select>
      <select class="select" style=${"max-width:160px"} value=${A.value.status} onChange=${(s)=>{A.value={...A.value,status:s.target.value,page:1},Be()}} aria-label="Status filter">
        <option value="">Any status</option><option value="new">New</option><option value="learned">Learned</option><option value="uncertain">Uncertain</option><option value="missed">Missed</option>
      </select>
      <${m} icon="refresh" variant=${A.value.due?"primary":"ghost"} onClick=${()=>{A.value={...A.value,due:A.value.due?"":"true",page:1},Be()}}>Due only<//>
    </div>
    ${e.fts?r`<span class="xs muted">Search mode: ${e.fts}</span>`:null}
    ${ze.value?bn(ze,t):r`
    <${Ce} columns=${[{key:"word",title:"Word",render:(s)=>r`<b>${s.word}</b>`},{key:"definition",title:"Definition"},{key:"day_num",title:"Day"},{key:"status",title:"Status",render:(s)=>h({variant:Je[s.status]||"",children:s.status})},{key:"next_review",title:"Next review",render:(s)=>r`<span class="xs muted">${s.next_review?K(s.next_review):"—"}</span>`},{key:"ease",title:"Ease",render:(s)=>r`<span class="num xs">${s.ease??2.5}</span>`}]} rows=${e.items} rowKey="id" empty=${w({title:"No words match",body:"Adjust the search or filters."})} />
    <${Ye} page=${e.page} pages=${e.pages} total=${e.total} onPage=${(s)=>{A.value={...A.value,page:s},Be()}} />`}
  </div>`}function bn(a,e){let t=a.value,s=t.list[t.i];if(!s)return r`<div>${w({icon:"check",title:"Deck done",body:"All due words reviewed.",action:m({children:"Close",onClick:()=>a.value=null})})}</div>`;return r`<div class="stack" style=${"gap:12px"}>
    <div class=${"flashcard "+(t.flipped?"flipped":"")} role="button" tabIndex="0" aria-label="Vocabulary card — press to flip" onClick=${()=>a.value={...t,flipped:!t.flipped}}>
      <div class="word">${s.word}</div>
      <div class="def"><p>${s.definition}</p><p class="xs muted">${s.example}</p></div>
      <span class="xs muted">${t.flipped?"Grade yourself below":"Tap to reveal"}</span>
    </div>
    <div class="row" style=${"justify-content:center;gap:12px"}>
      <${m} variant="danger" icon="x" onClick=${()=>{e(s.id,"missed"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Missed<//>
      <${m} icon="warn" onClick=${()=>{e(s.id,"unsure"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Unsure<//>
      <${m} variant="primary" icon="check" onClick=${()=>{e(s.id,"known"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Known<//>
    </div>
    <div class="row xs muted" style=${"justify-content:center"}>${t.i+1} / ${t.list.length} in the due set</div>
  </div>`}var pe=y({mode:"",page:1,pageSize:25}),Ya=y(null),ks=()=>`mistakes:${pe.value.mode}:${pe.value.page}:${pe.value.pageSize}`,kn=()=>J(ks());function xs(){let a=O(ks(),async(s)=>{let n=new URLSearchParams;if(pe.value.mode)n.set("mode",pe.value.mode);n.set("page",String(pe.value.page)),n.set("pageSize",String(pe.value.pageSize)),s.value={loading:!1,data:await C("/api/practice/mistakes?"+n),error:null}});if(a.value.loading)return k({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Mistake library</span></nav>
    <div class="page-head"><div><span class="kicker">Wrong or low-confidence</span><h1 style=${"font-size:24px"}>Mistake library</h1></div>
      <div class="actions"><${m} variant="primary" icon="refresh" onClick=${async()=>{let s=(e.items||[]).filter((n)=>n.kind==="attempt").map((n)=>n.questionId);if(!s.length)return S("No question mistakes to re-quiz","err");try{let n=await R("/api/practice/sessions",{mode:"learning",questionIds:s.slice(0,40)});v("/practice/session/"+n.sessionId)}catch{}}}>Re-quiz these<//></div></div>
    ${e.total===0?w({icon:"check",title:"No mistakes recorded yet",body:"Wrong answers, unsure and guessed attempts, plus missed vocabulary will collect here."}):r`
    <${Ce} columns=${[{key:"kind",title:"Type",render:(s)=>h({variant:s.kind==="attempt"?"danger":"warning",children:s.kind})},{key:"stem",title:"Item",render:(s)=>s.kind==="attempt"?r`<button class="small" style=${"text-align:left;cursor:pointer;font:inherit;border:0;background:none;color:var(--ink)"} onClick=${()=>Ya.value=s}>${s.stem.slice(0,90)}…</button>`:r`<b>${s.word}</b> — ${s.definition.slice(0,80)}…`},{key:"chosen",title:"Chosen / status",render:(s)=>s.kind==="attempt"?r`<span class="mono xs">${s.selectedAnswer}</span>`:h({children:s.status})},{key:"topic",title:"Topic / mode",render:(s)=>r`<span class="xs muted">${s.kind==="attempt"?s.topicTitle+" · "+s.mode:"vocabulary"}</span>`},{key:"created",title:"When",render:(s)=>r`<span class="xs muted">${s.createdAt?K(s.createdAt):"—"}</span>`}]} rows=${e.items} rowKey=${(s)=>s.kind==="attempt"?"a"+s.attemptId:"v"+s.wordId} />
    <${Ye} page=${e.page} pages=${e.pages} total=${e.total} onPage=${(s)=>{pe.value={...pe.value,page:s},kn()}} />`}
    ${Ya.value?xn(Ya):null}
  </div>`}function xn(a){let e=a.value,t=e.answerIndex!==void 0?e.answerIndex:"?";return r`<div class="drawer-scrim" onClick=${()=>a.value=null} role="presentation"></div>
  <aside class="drawer" role="dialog" aria-label="Question review">
    <div class="drawer-head"><h3>Question review</h3><button class="icon-btn" aria-label="Close" onClick=${()=>a.value=null}>${b({name:"x",size:16})}</button></div>
    <div class="drawer-body stack">
      <p class="small">${e.stem}</p>
      ${e.choices?.length?r`<div class="stack" style=${"gap:6px"}>${e.choices.map((s,n)=>r`<div class=${["choice",n===Number(t)?"correct":"",String(n)===e.selectedAnswer?"wrong":""].join(" ")} style=${"cursor:default"}><b class="num">${String.fromCharCode(65+n)}</b><span>${s}</span></div>`)}</div>`:r`<p><b>Correct answer:</b> <span class="mono">${t}</span> — you wrote <span class="mono">${e.selectedAnswer}</span></p>`}
      ${e.explanation?r`<div class="banner info">${b({name:"info",size:16})}${e.explanation}</div>`:null}
      <${m} icon="brain" onClick=${()=>v("/practice?topic="+e.topicId)}>Practice this topic<//>
    </div>
  </aside>`}var ws=(a,e)=>a===null||a===void 0?e:a,Ss=[["listening","Listening"],["academic-reading","Academic Reading"],["writing-task-1","Writing Task 1"],["writing-task-2","Writing Task 2"],["speaking","Speaking"]];function Cs(){let a=O("ielts-overview",async(t)=>{t.value={loading:!1,data:await C("/api/ielts/overview")}});if(a.value.loading)return k({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS Academic Workspace</span><h1 style=${"font-size:24px"}>IELTS position</h1></div>
      <div class="actions"><${m} icon="pen" onClick=${()=>v("/ielts/assessments")}>Assessments<//><${m} icon="layers" onClick=${()=>v("/ielts/progress")}>Progress<//></div></div>
    <div class="banner">${b({name:"info",size:16})} ${e.boundary}</div>
    <div class="grid-3">
      ${e.modules.map((t)=>r`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
        onClick=${()=>v("/ielts/"+t.module)}>
        <div class="spread"><b>${Ss.find((s)=>s[0]===t.module)?.[1]||t.module}</b>${t.latestBand!==null&&t.latestBand!==void 0?h({variant:"accent",children:"band "+t.latestBand}):h({children:"no band yet"})}</div>
        <div class="xs muted">${t.assessmentsLogged} assessments logged${t.bandsTotal?" · "+t.bandsTotal+" bands":""}</div>
        ${b({name:"chevronRight",size:16})}
      </button>`)}
    </div>
    <${g}><span class="kicker">Fixed mission timeline</span><h3>IELTS missions inside the 19-day plan</h3>
      <div class="stack" style=${"margin-top:8px;gap:6px"}>
        ${e.missions.map((t)=>r`<div class="task-row ${t.completed?"done":""}">
          <input type="checkbox" class="task-check" checked=${t.completed} disabled aria-label=${t.title} />
          <div style=${"flex:1"}><div class="task-title" onClick=${()=>v("/ielts/mission/day-"+String(t.day).padStart(2,"0"))}>${t.title}</div><div class="xs muted">Day ${t.day} · ${t.minutes} min</div></div>
        </div>`)}
      </div>
    <//>
  </div>`}function Ts({module:a}){let e=Ss.find((o)=>o[0]===a)?.[1];if(!e)return w({title:"Module not found",action:m({children:"Back to IELTS",onClick:()=>v("/ielts")})});let t=O("ielts-statics",async(o)=>{o.value={loading:!1,data:await C("/api/ielts/statics")}});if(t.value.loading)return k({lines:6});let s=t.value.data,n=(s.lessons||[]).find((o)=>o.module===a),i=(s.actions||[]).filter((o)=>o.module===a);return r`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${e}</span></nav>
    <div class="page-head"><div><span class="kicker">IELTS module</span><h1 style=${"font-size:24px"}>${e}</h1></div>
      <${m} icon="pen" onClick=${()=>v("/ielts/assessments")}>Log an assessment<//></div>
    ${n?r`<${g}><span class="kicker">Lesson</span><h3>${n.title}</h3>
      <div class="lesson-body stack" style=${"margin-top:8px"}>${(n.pages||[]).map((o,l)=>r`<section key=${l}><h4>${o.heading}</h4><p class="small">${o.body}</p></section>`)}</div>
    <//>`:null}
    <${g}><span class="kicker">Pillar actions</span><h3>Practice actions for this module</h3>
      <div class="stack" style=${"margin-top:8px;gap:6px"}>${i.map((o)=>r`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${o.title}</div><div class="xs muted">${ws(o.minutes,20)} min · ${o.kind||"practice"}</div></div></div>`)}</div>
    <//>
  </div>`}function Ms({day:a}){let e=O("ielts-overview",async(s)=>{s.value={loading:!1,data:await C("/api/ielts/overview")}});if(e.value.loading)return k({lines:4});let t=(e.value.data?.missions||[]).filter((s)=>String(s.day)===a);if(!t.length)return w({title:"No mission on this day",action:m({children:"Back to IELTS",onClick:()=>v("/ielts")})});return r`<div class="stack">
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>Day ${a}</span></nav>
    <div class="page-head"><div><span class="kicker">Fixed mission</span><h1 style=${"font-size:24px"}>Day ${a} IELTS mission</h1></div></div>
    ${t.map((s)=>r`<${g}><div class="spread"><h3>${s.title}</h3>${s.completed?h({variant:"success",children:"completed"}):h({children:"open"})}</div>
      <p class="small">${s.description}</p>
      <div class="row xs muted" style=${"gap:12px"}><span>${s.minutes} min</span><span>${(s.actionIds||[]).length} actions</span></div>
      <${m} size="sm" icon="pen" style=${"margin-top:8px"} onClick=${()=>v("/ielts/assessments")}>Record the outcome<//>
    <//>`)}
  </div>`}var Oe=y(null);function Ps(){let a=O("ielts-assessments",async(n)=>{n.value={loading:!1,data:await C("/api/ielts/assessments")}}),e=()=>J("ielts-assessments");if(a.value.loading)return k({lines:6});let t=a.value.data?.assessments||[],s=async(n)=>{if(!confirm("Delete this assessment record? This cannot be undone."))return;await Vt("/api/ielts/assessments/"+n),S("Assessment deleted"),e()};return r`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Score tracker · manual entry</span><h1 style=${"font-size:24px"}>IELTS assessments</h1>
      <p class="muted small" style=${"max-width:640px"}>Bands are entered by hand from a teacher or a scored practice test — Rainforce never auto-scores essays or speech. Full mocks carry five component bands.</p></div>
      <div class="actions"><${m} variant="primary" icon="plus" onClick=${()=>Oe.value={date:"",type:"listening",scores:[]}}>New assessment<//></div></div>
    ${t.length===0?w({icon:"pen",title:"No assessments yet",body:"Log your first scored practice to start the band history.",action:m({variant:"primary",children:"Add assessment",onClick:()=>Oe.value={date:"",type:"listening",scores:[]}})}):r`
    <${Ce} columns=${[{key:"assessmentDate",title:"Date",render:(n)=>K(n.assessmentDate)},{key:"type",title:"Type",render:(n)=>h({children:n.type})},{key:"title",title:"Title / provider",render:(n)=>r`<span class="small">${n.title||"—"}<span class="xs muted"> · ${n.provider||""}</span></span>`},{key:"bands",title:"Bands (0–9)",render:(n)=>r`<span class="num">${(n.scores||[]).map((i)=>i.component.split("-")[0]+" "+i.band).join(" · ")||"planned"}</span>`},{key:"completionState",title:"State",render:(n)=>h({variant:n.completionState==="completed"?"success":n.completionState==="planned"?"":"accent",children:n.completionState})},{key:"actions",title:"",render:(n)=>r`<div class="row"><button class="icon-btn" aria-label="Edit" onClick=${()=>Oe.value=n}>${b({name:"edit",size:14})}</button><button class="icon-btn" aria-label="Delete" onClick=${()=>s(n.id)}>${b({name:"trash",size:14})}</button></div>`}]} rows=${t} rowKey="id" />`}
    ${Oe.value?wn(Oe,()=>{Oe.value=null,e()}):null}
  </div>`}var je=y(null);function wn(a,e){let t=a.value,s=!t.id;if(je.value===null||je.value._id!==(t.id||"new"))je.value={...t,band:t.scores?.[0]?.band??null,_id:t.id||"new"};let n=je,i=async()=>{let o={assessmentDate:n.value.date||t.assessmentDate,type:t.type||n.value.type,completionState:t.completionState||"completed",title:t.title,provider:t.provider,scores:n.value.band!==null&&n.value.band!==""?[{component:t.type==="full-mock"?"listening":t.type,band:Number(n.value.band)}]:[]};try{if(s)await R("/api/ielts/assessments",o);else await Ht("/api/ielts/assessments/"+t.id,o);je.value=null,S(s?"Assessment recorded":"Assessment updated"),e()}catch{}};return ma({open:!0,title:s?"New IELTS assessment":"Edit: "+(t.title||t.type),onClose:()=>{a.value=null,je.value=null},children:r`<div>
      <${G} label="Assessment date"><${z} type="date" value=${n.value.date||t.assessmentDate||""} onInput=${(o)=>n.value={...n.value,date:o.target.value}} /><//>
      <${G} label="Band (0–9, half steps)" help="Entered manually from your scored practice or teacher feedback."><${z} type="number" step="0.5" min="0" max="9" value=${ws(n.value.band,"")} onInput=${(o)=>n.value={...n.value,band:o.target.value}} /><//>
      <p class="xs muted">Type: ${t.type} · provider: ${t.provider||"—"}</p>
    </div>`,footer:[m({variant:"ghost",children:"Cancel",onClick:()=>a.value=null}),m({variant:"primary",children:s?"Record":"Save",onClick:i})]})}function As(){let a=O("ielts-progress",async(t)=>{t.value={loading:!1,data:await C("/api/ielts/progress")}});if(a.value.loading)return k({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS only</span><h1 style=${"font-size:24px"}>Band history</h1></div>
      <${h} variant="accent">IELTS 0–9 half bands</${h}></div>
    ${e.n===0?w({icon:"chart",title:"No assessments yet",body:"Band trends appear after your first logged assessment."}):r`<div class="grid-2">
      ${Object.entries(e.series).filter(([,t])=>t.length).map(([t,s])=>r`<${g}>
        <span class="kicker">${t}</span><h3>Band over time</h3>
        ${ha({series:[s.map((n)=>n.band)],labels:s.map((n)=>n.date.slice(5))})}
        <div class="xs muted">Latest: <b class="num">${s[s.length-1].band}</b> over ${s.length} assessments</div>
      <//>`)}
    </div>`}
  </div>`}var Xa=(a,e)=>a===null||a===void 0?e:a;function Rs(){let a=O("analytics-main",async(l)=>{let[u,p,c,f,_]=await Promise.all([C("/api/analytics/summary"),C("/api/analytics/trend"),C("/api/analytics/domains"),C("/api/analytics/weakness"),C("/api/analytics/pace")]);l.value={loading:!1,data:{summary:u,trend:p,domains:c,weakness:f,pace:_}}});if(a.value.loading)return k({lines:8});let{summary:e,trend:t,domains:s,weakness:n,pace:i}=a.value.data,o=e.attempts.total>0;return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Measured, honestly</span><h1 style=${"font-size:24px"}>Analytics</h1></div>
      <div class="actions"><${m} icon="clock" onClick=${()=>v("/analytics/mocks")}>Mocks & bands<//><${m} icon="list" onClick=${()=>v("/analytics/history")}>Attempt history<//></div></div>
    ${!o?r`<div class="banner info">${b({name:"info",size:16})} Accuracy and pace charts appear after your first 10 attempts — small samples mislead.</div>`:null}
    <div class="grid-4">
      <${M} label="Accuracy" value=${e.attempts.accuracy} unit="%" icon="target" delta=${"n = "+e.attempts.n} empty=${e.attempts.n===0} />
      <${M} label="Learning pace" value=${e.pace.learning.secondsPerQuestion} unit="s/q" icon="clock" delta=${"n = "+e.pace.learning.n} empty=${!e.pace.learning.n} />
      <${M} label="Active days" value=${e.streakDays} icon="calendar" />
      <${M} label="Coverage" value=${e.coverage.topicsPractised} unit=${"/ "+e.coverage.topicsTotal+" topics"} icon="layers" />
    </div>
    <div class="grid-2">
      <${g}><span class="kicker">Trend</span><h3>Accuracy over time</h3>
        ${t.series.length===0?w({icon:"chart",title:"No attempts yet"}):ha({series:[t.series.map((l)=>l.rolling7??l.accuracy??0)],labels:t.series.map((l)=>l.date.slice(5)),yMax:100})}
        <div class="xs muted">7-day rolling accuracy; each point carries its n.</div>
      <//>
      <${g}><span class="kicker">Domains</span><h3>Accuracy by area</h3>
        ${Ua({values:s.domains.map((l)=>l.accuracy??0),labels:s.domains.map((l)=>l.domain.split(" ").map((u)=>u.slice(0,6)).join(" ")),color:2})}
        <div class="xs muted">${s.domains.map((l)=>l.subject+" · "+l.domain+": "+(l.accuracy===null?"—":l.accuracy+"%")+" (n="+l.attempts+")").join(" · ")}</div>
      <//>
    </div>
    <div class="grid-2">
      <${g}><span class="kicker">Weakness ranking</span><h3>Where to spend time</h3>
        ${n.weakness.length===0?w({title:"Nothing ranked yet",body:n.note}):r`<div class="stack" style=${"margin-top:8px;gap:6px"}>${n.weakness.slice(0,8).map((l)=>r`<div class="spread"><span class="small">${l.title}</span><span class="xs muted">${l.accuracy}% (n=${l.attempts}) · score ${l.score}</span></div>`)}</div>`}
        <div class="xs muted">${n.note}</div>
      <//>
      <${g}><span class="kicker">Pace</span><h3>Seconds per question</h3>
        ${Ua({values:[i.distribution.under15,i.distribution.from15to30,i.distribution.from30to45,i.distribution.from45to60,i.distribution.over60],labels:["<15s","15–30","30–45","45–60",">60s"],color:3})}
        <div class="xs muted">n = ${i.n} timed attempts.</div>
      <//>
    </div>
  </div>`}var ka=y(null),Za=y(!1);function Sn({mocks:a,sources:e}){if(ka.value===null){let o=a.find((l)=>!l.total_score)||a[0];ka.value=o?{id:String(o.id),rwScore:o.rw_score??"",mathScore:o.math_score??"",source:o.source||"bluebook",notes:o.notes||""}:{id:"1",rwScore:"",mathScore:"",source:"bluebook",notes:""}}let t=ka,s=async()=>{Za.value=!0;try{await R("/api/mock",{id:Number(t.value.id),rwScore:Number(t.value.rwScore),mathScore:Number(t.value.mathScore),source:t.value.source,notes:t.value.notes}),S("Checkpoint score recorded"),ka.value=null,J("analytics-mocks"),await ne()}catch{}Za.value=!1},n=String(t.value.rwScore)!==""&&String(t.value.mathScore)!=="",i=a.find((o)=>String(o.id)===t.value.id);return r`<${g}><div class="spread"><div><span class="kicker">Score entry</span><h3>Record a checkpoint score</h3></div>
      ${i?.source==="simulation"?r`<${h} variant="warning">non-adaptive simulation</${h}>`:null}</div>
    <p class="small muted">Official checkpoints are Bluebook; paper tests and Question Bank sessions are labeled as such. Section simulations are practice, not official — they are always labeled non-adaptive.</p>
    <div class="grid-3" style=${"margin-top:10px"}>
      <${se} options=${a.map((o)=>({value:String(o.id),label:`Test ${o.id} — Day ${o.planned_day}${o.total_score?" (scored)":""}`}))} value=${t.value.id}
        onChange=${(o)=>{let l=a.find((u)=>String(u.id)===o.target.value);t.value={id:o.target.value,rwScore:l?.rw_score??"",mathScore:l?.math_score??"",source:l?.source||"bluebook",notes:l?.notes||""}}} aria-label="Checkpoint test" />
      <${z} type="number" min="200" max="800" placeholder="R&W (200–800)" value=${t.value.rwScore} onInput=${(o)=>t.value={...t.value,rwScore:o.target.value}} aria-label="R&W score" />
      <${z} type="number" min="200" max="800" placeholder="Math (200–800)" value=${t.value.mathScore} onInput=${(o)=>t.value={...t.value,mathScore:o.target.value}} aria-label="Math score" />
      <${se} options=${e.map((o)=>({value:o.id,label:o.label}))} value=${t.value.source} onChange=${(o)=>t.value={...t.value,source:o.target.value}} aria-label="Score source" />
      <${z} placeholder="Notes (optional)" value=${t.value.notes} onInput=${(o)=>t.value={...t.value,notes:o.target.value}} aria-label="Score notes" />
      <${m} variant="primary" icon="check" loading=${Za.value} disabled=${!n} onClick=${s}>${i?.total_score?"Replace score":"Record score"}</${m}>
    </div>
  <//>`}function Ds(){let a=O("analytics-mocks",async(i)=>{let[o,l]=await Promise.all([C("/api/analytics/mocks"),C("/api/ielts/progress")]);i.value={loading:!1,data:{mocks:o,ielts:l}}});if(a.value.loading)return k({lines:6});let e=a.value.data.mocks.mocks,t=a.value.data.mocks.sources||[],s=a.value.data.ielts,n=(i)=>t.find((o)=>o.id===i)?.label||i||"—";return r`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Mocks & assessments</span></nav>
    <div class="page-head"><div><span class="kicker">Official checkpoints</span><h1 style=${"font-size:24px"}>Mock results</h1></div></div>
    <${Sn} mocks=${e} sources=${t} />
    <${g}><div class="spread"><div><span class="kicker">SAT scale</span><h3>Bluebook practice tests</h3></div><${h} variant="accent">Sections 200–800</${h}></div>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Test</th><th>Planned day</th><th>R&W</th><th>Math</th><th>Total</th><th>Source</th><th>Submitted</th></tr></thead><tbody>
        ${e.map((i)=>r`<tr><td>${i.id===1?"Bluebook 1":"Bluebook 2"}</td><td>Day ${i.planned_day} (${K(i.test_date)})</td>
          <td class="num">${Xa(i.rw_score,"—")}</td><td class="num">${Xa(i.math_score,"—")}</td><td class="num">${Xa(i.total_score,"—")}</td>
          <td class="xs">${i.total_score?n(i.source):"—"}</td><td class="xs">${i.submitted_at?K(i.submitted_at):"—"}</td></tr>`)}
      </tbody></table></div>
    <//>
    <${g}><div class="spread"><div><span class="kicker">IELTS scale</span><h3>Assessment bands</h3></div><${h} variant="accent">0–9 half bands</${h}></div>
      ${s.n===0?w({title:"No IELTS assessments yet",action:m({children:"Open assessments",onClick:()=>v("/ielts/assessments")})}):r`<div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${Object.entries(s.series).filter(([,i])=>i.length).map(([i,o])=>r`<div class="spread"><span class="small">${i}</span><span class="num"><b>${o[o.length-1].band}</b> <span class="xs muted">· ${o.length} assessments</span></span></div>`)}
        <${m} size="sm" onClick=${()=>v("/ielts/progress")}>Open band history<//>
      </div>`}
    <//>
  </div>`}var U=y({topic:"",mode:"",outcome:"",page:1,pageSize:25});function Is(){let a=()=>`history:${U.value.mode}:${U.value.outcome}:${U.value.page}:${U.value.pageSize}`,e=O(a(),async(i)=>{let o=new URLSearchParams;if(U.value.mode)o.set("mode",U.value.mode);if(U.value.outcome)o.set("outcome",U.value.outcome);o.set("page",String(U.value.page)),o.set("pageSize",String(U.value.pageSize)),i.value={loading:!1,data:await C("/api/analytics/history?"+o)}}),t=()=>J(a());if(e.value.loading)return k({lines:6});let s=e.value.data;return r`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Attempt history</span></nav>
    <div class="page-head"><div><span class="kicker">Append-only log</span><h1 style=${"font-size:24px"}>Attempt history</h1></div>
      <div class="actions"><${m} icon="download" onClick=${()=>{let i=[["id","date","question","topic","mode","selected","correct","seconds","confidence"]].concat(s.items.map((o)=>[o.id,o.createdAt,o.stem.replace(/"/g,"'").slice(0,80),o.topicTitle,o.mode,o.selectedAnswer,o.correct?1:0,o.seconds,o.confidence||""]));ya("rainforce-attempt-history.csv",i.map((o)=>o.map((l)=>`"${l}"`).join(",")).join(`
`),"text/csv"),S("CSV downloaded")}}>Export CSV (page)<//></div></div>
    <div class="row" style=${"gap:12px"}>
      <${se} options=${[{value:"",label:"Any mode"},{value:"learning",label:"Learning"},{value:"exam",label:"Exam"}]} value=${U.value.mode}
        onChange=${(i)=>{U.value={...U.value,mode:i.target.value,page:1},t()}} aria-label="Mode filter" />
      <${se} options=${[{value:"",label:"Any outcome"},{value:"correct",label:"Correct"},{value:"wrong",label:"Wrong"}]} value=${U.value.outcome}
        onChange=${(i)=>{U.value={...U.value,outcome:i.target.value,page:1},t()}} aria-label="Outcome filter" />
    </div>
    ${s.total===0?w({title:"No attempts match"}):r`
    <${Ce} columns=${[{key:"createdAt",title:"Date",render:(i)=>K(i.createdAt)},{key:"stem",title:"Question",render:(i)=>r`<span class="small">${i.stem.slice(0,70)}…</span>`},{key:"topicTitle",title:"Topic"},{key:"mode",title:"Mode",render:(i)=>h({children:i.mode})},{key:"correct",title:"Result",render:(i)=>h({variant:i.correct?"success":"danger",children:i.correct?"correct":"wrong"})},{key:"confidence",title:"Confidence"},{key:"seconds",title:"Time",render:(i)=>r`<span class="num xs">${i.seconds}s</span>`}]} rows=${s.items} rowKey="id" />
    <${Ye} page=${s.page} pages=${s.pages} total=${s.total} onPage=${(i)=>{U.value={...U.value,page:i},t()}} />`}
  </div>`}var ve=y(null),et=y(!1);function Es(){let a=async()=>{let i=await(await fetch("/api/export")).text();ya("rainforce-study-backup.json",i),S("Backup v4 downloaded")},e=async(n)=>{let i=n.target.files?.[0];if(!i)return;try{let o=JSON.parse(await i.text()),l=Object.keys(o.tables||{});ve.value={version:o.schemaVersion,tables:l,counts:l.map((u)=>`${u}: ${o.tables[u].length}`),parsed:o}}catch{S("Not a valid Rainforce backup","err")}n.target.value=""},t=async()=>{if(!confirm("Importing replaces current progress with the backup's snapshot. Continue?"))return;et.value=!0;try{let n=await R("/api/import",ve.value.parsed);S(n.message||"Backup restored"),ve.value=null,await ne()}catch{}et.value=!1},s=async()=>{let n=prompt("Type RESET STUDY PROGRESS to erase all study records:");if(n!=="RESET STUDY PROGRESS")return;await R("/api/reset",{confirm:n}),S("Study progress reset"),await ne()};return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Data</span><h1 style=${"font-size:24px"}>Import, export, inspect</h1>
      <p class="muted small" style=${"max-width:640px"}>The only place study data is moved or erased. Imports replace progress with the backup's snapshot; the reset is the single destructive action and stays behind a typed confirmation.</p></div></div>
    <div class="grid-3">
      <${g}><span class="kicker">Backup</span><h3>Export (format v4)</h3>
        <p class="small muted">Full superset: SAT + IELTS records, sessions, SRS state, campaign.</p>
        <${m} variant="primary" icon="download" onClick=${a}>Download backup<//>
      <//>
      <${g}><span class="kicker">Restore</span><h3>Import (v1/v2/v3/v4)</h3>
        <p class="small muted">A preview summary appears before anything changes.</p>
        <label class="btn btn-subtle" style=${"cursor:pointer"}>${b({name:"upload",size:16})} Choose backup file<input type="file" accept=".json,application/json" style=${"display:none"} onChange=${e} /></label>
      <//>
      <${g}><span class="kicker">Inspection</span><h3>Integrity & counts</h3>
        <p class="small muted">Table counts, integrity check, schema and pack versions.</p>
        <${m} icon="database" onClick=${()=>v("/data/inspect")}>Open inspector<//>
      <//>
    </div>
    <div class="danger-zone">
      <span class="kicker" style=${"color:var(--danger)"}>Danger zone</span>
      <h3 style=${"margin-top:4px"}>Reset study progress</h3>
      <p class="small">Erases attempts, reviews, assessments, and task completion. Content stays. Requires the typed confirmation.</p>
      <${m} variant="danger" icon="trash" onClick=${s}>Reset study progress<//>
    </div>
    ${ve.value?ma({open:!0,title:"Import preview",onClose:()=>ve.value=null,children:r`<div class="stack">
        <p class="small">Backup format v${ve.value.version} · ${ve.value.tables.length} tables</p>
        <ul class="small muted" style=${"max-height:220px;overflow:auto"}>${ve.value.counts.map((n)=>r`<li>${n}</li>`)}</ul>
        <p class="xs muted">This replaces current progress with the snapshot above.</p>
      </div>`,footer:[m({variant:"ghost",children:"Cancel",onClick:()=>ve.value=null}),m({variant:"primary",loading:et.value,children:"Import backup",onClick:t})]}):null}
  </div>`}function Ls(){let a=O("data-inspect",async(t)=>{t.value={loading:!1,data:await C("/api/data/inspect")}});if(a.value.loading)return k({lines:6});let e=a.value.data;return r`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/data">Data</a><span class="sep">/</span><span>Inspect</span></nav>
    <div class="page-head"><div><span class="kicker">Integrity</span><h1 style=${"font-size:24px"}>Database inspection</h1></div>
      <${h} variant=${e.integrity==="ok"?"success":"danger"}>integrity_check: ${e.integrity}<//></div>
    <div class="grid-4">
      <${M} label="Schema version" value=${e.schemaVersion} icon="database" />
      <${M} label="DB size" value=${(e.dbSizeBytes/1024).toFixed(1)} unit="KB" icon="database" />
      <${M} label="Vocabulary search" value=${e.ftsMode} icon="search" />
      <${M} label="Content packs" value=${Object.keys(e.packs).length} icon="layers" delta=${Object.entries(e.packs).map(([t,s])=>`${t} v${s}`).join(" · ")} />
    </div>
    <${g}><span class="kicker">Record counts</span><h3>Every table</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Table</th><th>Rows</th></tr></thead>
        <tbody>${Object.entries(e.counts).map(([t,s])=>r`<tr><td>${t}</td><td class="num">${s}</td></tr>`)}</tbody></table></div>
    <//>
  </div>`}var xa=y(""),wa=y("");function Ns(){let a=O("resources",async(n)=>{n.value={loading:!1,data:await C("/api/resources")}});if(a.value.loading)return k({lines:5});let e=(a.value.data?.resources||[]).filter((n)=>(!xa.value||(n.name+n.supports).toLowerCase().includes(xa.value.toLowerCase()))&&(!wa.value||n.kind===wa.value)),t=[...new Set((a.value.data?.resources||[]).map((n)=>n.kind))],s={};for(let n of e)(s[n.kind]||=[]).push(n);return r`<div class="stack" style=${"gap:16px"}>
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
        <div class="spread"><b class="small">${o.name}</b>${o.recommended==="yes"?h({variant:"success",children:"recommended"}):null}</div>
        <p class="xs muted" style=${"margin:6px 0 0"}>${o.supports}</p>
        <div class="row xs muted" style=${"gap:10px"}><span>${o.access}</span><span>${o.kind}</span></div>
      </a>`)}</div>
    </section>`)}
    ${e.length===0?w({title:"No resources match"}):null}
  </div>`}var Sa=y(null);function Cn(){let a=O("campaign-baseline",async(u)=>{u.value={loading:!1,data:await C("/api/campaign/baseline")}});if(a.value.loading)return k({lines:4});if(a.value.error)return w({title:"Baseline unavailable",body:a.value.error});let e=a.value.data,t=e.baseline;if(Sa.value===null||Sa.value._b!==e)Sa.value={total:t?.total??"",rw:t?.rw??"",math:t?.math??"",source:t?.source||"bluebook",date:t?.at||new Date().toISOString().slice(0,10),_b:e};let s=Sa,n=async()=>{Z();let u=await fetch("/api/campaign/baseline",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({total:Number(s.value.total),rw:Number(s.value.rw),math:Number(s.value.math),source:s.value.source,date:s.value.date})}),p=await u.json().catch(()=>({}));if(u.ok)ee(),S("Baseline recorded"),J("campaign-baseline"),await ne();else ae(),S(p.error||"Invalid baseline","err")},i=Number(s.value?.rw||0)+Number(s.value?.math||0)===Number(s.value?.total||0),o=(u)=>(e.sources||[]).find((p)=>p.id===u)?.label||u,l=e.posture?.label==="realistic"?"success":e.posture?.label==="aggressive"?"warning":"danger";return r`<${g}><span class="kicker">Baseline · NL8</span><h3>Day-1 diagnostic</h3>
    <p class="small muted">The honest starting point: quotas and trajectory calibrate from it. Record the full-length diagnostic (or the timed simulation fallback, labeled non-adaptive). The date is what you report taking the test — not independently verified.</p>
    ${t?r`<div class="row" style=${"gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center"}>
      <${h} variant="accent">${t.total} · ${t.rw}R + ${t.math}M<//>
      <span class="small muted">${o(t.source)} · ${t.at||"date unknown"}</span>
      ${e.posture?r`<${h} variant=${l}>posture: ${e.posture.label}<//>`:null}
    </div>
    ${e.posture?r`<div class="xs muted" style=${"margin-top:6px"}>Gap ${e.posture.gap} points over ${e.posture.daysLeft} day${e.posture.daysLeft===1?"":"s"} ≈ ${e.posture.gapPerDay}/day.${e.posture.note?" "+e.posture.note:""}</div>`:null}`:r`<div class="banner info" style=${"margin-top:8px"}>${b({name:"info",size:16})} No baseline yet — the Day-1 gate stays locked until one is recorded.</div>`}
    <div class="grid-3" style=${"margin-top:10px"}>
      <${G} label="Total (400–1600)"><${z} type="number" value=${s.value?.total} onInput=${(u)=>s.value={...s.value,total:u.target.value}} aria-label="Baseline total" /><//>
      <${G} label="R&W (200–800)" error=${i?void 0:"Section scores must add up to the total."}><${z} type="number" value=${s.value?.rw} onInput=${(u)=>s.value={...s.value,rw:u.target.value}} aria-label="Baseline R&W" /><//>
      <${G} label="Math (200–800)"><${z} type="number" value=${s.value?.math} onInput=${(u)=>s.value={...s.value,math:u.target.value}} aria-label="Baseline Math" /><//>
      <${G} label="Source"><${se} options=${(e.sources||[]).map((u)=>({value:u.id,label:u.label}))} value=${s.value?.source} onChange=${(u)=>s.value={...s.value,source:u.target.value}} aria-label="Baseline source" /><//>
      <${G} label="Test date (self-reported)"><${z} type="date" value=${s.value?.date} onInput=${(u)=>s.value={...s.value,date:u.target.value}} aria-label="Baseline test date" /><//>
    </div>
    <${m} variant="primary" icon="check" disabled=${!i} onClick=${n}>${t?"Update baseline":"Record baseline"}<//>
  <//>`}var Ca=y(null);function zs(){if(Ca.value===null||Ca.value._b!==W.value)Ca.value={...W.value?.settings,_b:W.value};let a=Ca,e=async()=>{Z();try{await R("/api/settings",{method:"PATCH"})}catch{}let n=await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({deadline:a.value.deadline,dailyTargetHours:Number(a.value.daily_target_hours),targetTotal:Number(a.value.target_total),targetRW:Number(a.value.target_rw),targetMath:Number(a.value.target_math)})});if(n.ok)ee(),S("Settings saved"),await ne();else{ae();let i=await n.json();S(i.error||"Invalid settings","err")}},t=W.value,s=Number(a.value?.target_rw||0)+Number(a.value?.target_math||0)===Number(a.value?.target_total||0);return r`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">System</span><h1 style=${"font-size:24px"}>Settings</h1></div></div>
    <${g}><span class="kicker">Campaign targets</span><h3>SAT totals (200–800 per section)</h3>
      <div class="grid-3" style=${"margin-top:10px"}>
        <${G} label="Deadline"><${z} type="date" value=${a.value?.deadline} onInput=${(n)=>a.value={...a.value,deadline:n.target.value}} /><//>
        <${G} label="Daily target hours (1–16)"><${z} type="number" min="1" max="16" step="0.5" value=${a.value?.daily_target_hours} onInput=${(n)=>a.value={...a.value,daily_target_hours:n.target.value}} /><//>
        <${G} label="Total target (400–1600)"><${z} type="number" value=${a.value?.target_total} onInput=${(n)=>a.value={...a.value,target_total:n.target.value}} /><//>
        <${G} label="R&W target (200–800)" error=${s?void 0:"Section targets must add up to the total."}><${z} type="number" value=${a.value?.target_rw} onInput=${(n)=>a.value={...a.value,target_rw:n.target.value}} /><//>
        <${G} label="Math target (200–800)"><${z} type="number" value=${a.value?.target_math} onInput=${(n)=>a.value={...a.value,target_math:n.target.value}} /><//>
      </div>
      <${m} variant="primary" icon="check" disabled=${!s} onClick=${e}>Save targets<//>
    <//>
    <${Cn} />
    <${g}><span class="kicker">Campaign calendar</span><h3>Start date</h3>
      <p class="small muted">Day 1 of the 19-day arc. Changing it shifts the current-day mapping; study records are untouched.</p>
      <${Tn} />
    <//>
    <${g}><span class="kicker">Appearance</span><h3>Theme</h3>
      <div class="row" style=${"margin-top:10px"}>${["system","light","dark"].map((n)=>m({variant:t?.settings?.theme===n?"primary":"ghost",children:n,onClick:()=>$a(n)}))}</div>
    <//>
    <${g}><span class="kicker">About</span><h3>Rainforce ${ga}</h3>
      <div class="stack xs muted" style=${"gap:4px;margin-top:8px"}>
        <div>Local-first: binds 127.0.0.1 only; no cloud, no telemetry.</div>
        <div>Database: ${t?t.settings?"rainforce.sqlite (schema v5)":"":""}</div>
        <div>Honest boundaries: original SAT-style items (not College Board); IELTS bands are manually assessed.</div>
      </div>
    <//>
  </div>`}function Tn(){let a=y(W.value?.campaignStart||"2026-12-12"),e=async()=>{if(Z(),(await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({startDate:a.value})})).ok)ee(),S("Campaign start updated"),await ne();else ae(),S("Invalid date","err")};return r`<div class="row" style=${"margin-top:10px"}>
    <${z} type="date" value=${a.value} onInput=${(t)=>a.value=t.target.value} aria-label="Campaign start date" />
    <${m} icon="check" onClick=${e}>Update<//>
  </div>`}var Bs=[{path:"/plan",title:"Plan",group:"workspace",sub:"The 19-day campaign spine"},{path:"/plan/day/:n",title:"Plan · Day",group:"workspace",sub:"Day detail"},{path:"/",title:"Overview",group:"workspace",sub:"What do I do now"},{path:"/sat",title:"SAT Workspace",group:"sat",sub:"Digital SAT position"},{path:"/sat/math",title:"SAT · Math",group:"sat",sub:"Math topics"},{path:"/sat/reading-writing",title:"SAT · Reading & Writing",group:"sat",sub:"R&W topics"},{path:"/sat/desmos",title:"SAT · Desmos mini-course",group:"sat",sub:"Calculator skills"},{path:"/sat/desmos/:id",title:"SAT · Desmos lesson",group:"sat",sub:"Lesson"},{path:"/sat/progress",title:"SAT Progress",group:"sat",sub:"SAT-only mastery map"},{path:"/sat/topic/:topicId/:page",title:"SAT · Topic lesson",group:"sat",sub:"Lesson + on-page completion"},{path:"/ielts/assessments",title:"IELTS · Assessments",group:"ielts",sub:"Band tracker"},{path:"/ielts/progress",title:"IELTS Progress",group:"ielts",sub:"Band history"},{path:"/ielts/mission/:day",title:"IELTS · Mission",group:"ielts",sub:"Fixed mission"},{path:"/ielts",title:"IELTS Workspace",group:"ielts",sub:"IELTS Academic position"},{path:"/ielts/:module",title:"IELTS · Module",group:"ielts",sub:"Module lessons"},{path:"/practice/exam",title:"Examination Center",group:"shared",sub:"Timed module simulator"},{path:"/practice/session/:id",title:"Practice · Session",group:"shared",sub:"Resumable session"},{path:"/practice",title:"Practice",group:"shared",sub:"Question sets"},{path:"/revision/vocabulary",title:"Revision · Vocabulary",group:"shared",sub:"380-word deck"},{path:"/revision/mistakes",title:"Revision · Mistakes",group:"shared",sub:"Mistake library"},{path:"/revision",title:"Revision",group:"shared",sub:"Spaced repetition hub"},{path:"/analytics/mocks",title:"Analytics · Mocks",group:"shared",sub:"Checkpoints & bands"},{path:"/analytics/history",title:"Analytics · History",group:"shared",sub:"Attempt log"},{path:"/analytics",title:"Analytics",group:"shared",sub:"Performance, honestly"},{path:"/resources",title:"Resources",group:"shared",sub:"Curated links"},{path:"/data/inspect",title:"Data · Inspect",group:"system",sub:"Integrity & counts"},{path:"/data",title:"Data",group:"system",sub:"Import/export/inspect"},{path:"/settings",title:"Settings",group:"system",sub:"Campaign & appearance"}];var Mn={"/plan":()=>os(),"/plan/day/:n":({n:a})=>rs({n:a}),"/":()=>is(),"/sat":()=>us(),"/sat/math":()=>Ka({subject:"math"}),"/sat/reading-writing":()=>Ka({subject:"rw"}),"/sat/desmos":()=>ps(),"/sat/desmos/:id":({id:a})=>vs({id:a}),"/sat/progress":()=>ms(),"/sat/topic/:topicId/:page":({topicId:a,page:e})=>ds({topicId:a,page:e}),"/ielts/assessments":()=>Ps(),"/ielts/progress":()=>As(),"/ielts/mission/:day":({day:a})=>Ms({day:a}),"/ielts":()=>Cs(),"/ielts/:module":({module:a})=>Ts({module:a}),"/practice/exam":()=>$s(),"/practice/session/:id":({id:a})=>ys({id:a}),"/practice":()=>fs(),"/revision/vocabulary":()=>bs(),"/revision/mistakes":()=>xs(),"/revision":()=>gs(),"/analytics/mocks":()=>Ds(),"/analytics/history":()=>Is(),"/analytics":()=>Rs(),"/resources":()=>Ns(),"/data/inspect":()=>Ls(),"/data":()=>Es(),"/settings":()=>zs()};for(let a of Bs){let e=Mn[a.path];if(!e)throw Error(`Route registry entry ${a.path} has no render binding in entry.ts.`);Yt(a.path,a.title,e,a.sub)}var at=y(null);te(()=>{let a=Xt(Q.value);if(!a){at.value={title:"Rainforce",sub:"Page not found",content:Pn()};return}if("redirect"in a){let s=a.redirect;queueMicrotask(()=>v(s,!0));return}let{def:e,params:t}=a;at.value={title:e.title,sub:e.sub,content:e.render(t)},document.title=`${e.title} · Rainforce`});window.addEventListener("rf-refresh",()=>{ne()});function Pn(){return r`<div class="empty"><b>404</b><p class="small muted">The link may be from an older release; the navigation has moved.</p><button class="btn btn-primary" onClick=${()=>v("/")}>Go to Overview</button></div>`}var An=()=>Re.value?r`<${as} page=${at.value} />`:r`<div style=${"display:grid;place-items:center;min-height:100vh"}><div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div></div>`;Zt();ts();if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});ne().then(()=>{Q.value=location.pathname});ia(r`<${An} />`,document.getElementById("app"));
