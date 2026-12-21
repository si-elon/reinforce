var D,gt,Na,be,qa,pa,$t,da,bt,za,Ba,sn,Je=Symbol.for("pv"),va={},ma=[],nn=/^m(i|n|o|s|text|space)$/,kt=Array.isArray,Oa=ma.slice,Te=Object.assign;function Ce(a){a&&a.parentNode&&a.remove()}function Pe(a,e,t){var s,o,n,i={},r=arguments.length;for(n in e)n=="key"?s=e[n]:n=="ref"&&typeof a!="function"?o=e[n]:i[n]=e[n];return r>2&&(i.children=r>3?Oa.call(arguments,2):t),Qe(a,i,s,o,null)}function Qe(a,e,t,s,o){var n={type:a,props:e,key:t,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Je,__v:o||++gt,__i:-1,__u:0};return!o&&D.vnode&&D.vnode(n),n}function Re(a){return a.children}function ke(a,e){this.props=a,this.context=e,this.__g=0}function Me(a,e){if(e!=null){for(var t;e<a.__k.length;e++)if((t=a.__k[e])&&t.__e)return t.__e;if(typeof a.type!="function"||a.props.__P)return null}return a.__&&Me(a.__,a.__i+1)}function ft(a){(8&a.__g||(a.__g|=8,be.push(a),pa++))&&qa==D.debounceRendering||((qa=D.debounceRendering)||queueMicrotask)(_t)}function _t(){try{for(var a,e,t,s,o,n,i,r=1;be.length;)if(D.__k&&D.__k(),be.length>r&&be.sort($t),a=be.shift(),r=be.length,a&&8&a.__g&&(o=a.__P)&&(s=(e=a.__v).__e,n=[],i=[],(t=Te({constructor:Je},e)).__v=e.__v+1,D.vnode&&D.vnode(t),ja(o,t,e,a.__n,o.namespaceURI,32&e.__u?[s]:null,n,s||Me(e),32&e.__u,i),t.__v=e.__v,t.__.__k[t.__i]=t,Ct(n,t,i),e.__=e.__e=null,t.__e!=s))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(c){return c&&(t.__e=c.__e)})}finally{(pa=be.length)&&(qa||queueMicrotask)(_t)}}function xt(a,e,t,s,o,n,i,r,c,u,d){var h,b,p,P,j,v,S,_=s.__k||ma;for(kt(e)||(e=[e]),c=on(t,e,_,c,v=e.length),h=0;h<v;h++)(p=t.__k[h])!=null&&(b=~p.__i&&_[p.__i]||va,p.__i=h,S=ja(a,p,b,o,n,i,r,c,u,d),P=p.__e,(b.ref!=p.ref||8&b.__u)&&(b.ref&&Wa(b.ref,null,p,b),p.ref&&d.push(p.ref,p.__c||P,p)),j=j||P,!(4&p.__u)||p.__v&&c&&c==b.__e&&typeof p.type=="function"?typeof p.type=="function"&&S!==void 0?c=S:P&&(c=P.nextSibling):c=wt(p,c,a,!b.__v),b.__&&(b.__=b.__e=null),p.__u&=-21);return t.__e=j,c}function on(a,e,t,s,o){var n,i,r,c,u,d,h,b,p,P=t.length,j=P,v=0,S=0,_=a.__k=Array(o);for(n=0;n<o;n++)(i=e[n])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i!="object"||i.constructor===String?i=_[n]=Qe(null,i):kt(i)?i=_[n]=Qe(Re,{children:i}):i.constructor===Je&&i.__b?i=_[n]=Qe(i.type,i.props,i.key,i.ref,i.__v):_[n]=i,c=n+v,i.__=a,i.__b=a.__b+1,r=null,~(u=i.__i=ln(i,t,c,j))&&(j--,(r=t[u])&&(r.__u|=2)),r&&r.__v?(i.__u|=16,u==c-1?v--:u==c+1?v++:u!=c&&(u>c?v--:v++,S=1)):(~u||(o>P?v--:o<P&&v++),typeof i.type!="function"&&(i.__u|=4))):_[n]=null;if(S){for(d=[],h=[],n=0;n<o;n++)if((i=_[n])&&16&i.__u){for(v=0,b=d.length;v<b;)d[p=v+b>>1]<i.__i?v=p+1:b=p;d[v]=i.__i,h[n]=v+1}for(v=d.length;n--;)h[n]&&(h[n]==v?v--:_[n].__u|=4)}if(j)for(n=0;n<P;n++)!(r=t[n])||2&r.__u||(r.__e==s&&(s=Me(r)),Fa(r,r));return s}function wt(a,e,t,s){var o,n,i,r,c;if(typeof a.type=="function"){if(a.props.__P)return e;if(o=a.__k)for(n=0;n<o.length;n++)(i=o[n])&&(i.__=a,e=wt(i,e,t,!1));return e}for(e&&!e.parentNode&&(e=Me(a))&&!e.parentNode&&(e=null),r=a.__e,c=e;c&&c.nodeType==8;)c=c.nextSibling;for(r!=c&&(!s&&t.moveBefore&&r.parentNode?t.moveBefore(r,e):t.insertBefore(r,e||null)),e=r;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function ln(a,e,t,s){var o,{key:n,type:i}=a,r=e[t],c=r&&!(2&r.__u);if(r===null&&n==null||c&&n==r.key&&i==r.type)return t;if(s>(c?1:0)){for(o=t-1;o>=0;o--)if((r=e[o])&&!(2&r.__u)&&n==r.key&&i==r.type)return o;for(o=t+1;o<e.length;o++)if((r=e[o])&&!(2&r.__u)&&n==r.key&&i==r.type)return o}return-1}function yt(a,e,t){t==null&&(t=""),e[0]=="-"?a.setProperty(e,t):a[e]=t}function ca(a,e,t,s,o){var n,i;if(e=="style")if(typeof t=="string")a.style.cssText=t;else{if(typeof s=="string"&&(a.style.cssText=s=""),s)for(e in s)t&&e in t||yt(a.style,e);if(t)for(e in t)s&&t[e]===s[e]||yt(a.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(a.__e||(a.__e={}))[e]=t,t&&typeof s=="function"||(i=Ba[e]||(Ba[e]=rn(e)),(a.__a||(a.__a={}))[e]=za,n=e!=(e=e.replace(bt,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?a.addEventListener(e,i,n):a.removeEventListener(e,i,n));else{if(o=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in a)try{return void(a[e]=t==null?"":t)}catch(r){}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?a.removeAttribute(e):a.setAttribute(e,e=="popover"&&t==1?"":t)}}function rn(a){return function(e){var t=this.__e;if(t){if(t=t[a],e[da]==null)e[da]=za++;else if(e[da]<this.__a[a])return;return t(D.event?D.event(e):e)}}}function ja(a,e,t,s,o,n,i,r,c,u){var d,h,b,p,P,j,v,S,_,A,q,Le,ge,ra,we,mt,$e,Se,ce=e.type;if(e.constructor!==Je)return null;128&t.__u&&(c=32&t.__u,d=t.__c.__z)&&(e.__u|=c,h=n=[],d.nodeType==8?r=ua(d,n):n.push(d),r=n[0]||r),(d=D.__b)&&d(e);e:if(typeof ce=="function"){b=i.length;try{if(S=e.props,_=(d=ce.prototype)&&d.render,A=(d=ce.contextType)&&s[d.__c],q=d?A?A.props.value:d.__:s,(p=t.__c)?(e.__c=p,2&p.__g&&(p.__g|=1)):(_?e.__c=p=new ce(S,q):(e.__c=p=new ke(S,q),p.constructor=ce,p.render=dn),A&&A.sub(p),p.state||(p.state={}),p.__n=s,p.__g|=8,p.__h=[],p.__k=[]),_&&(p.__s||(p.__s=p.state),ce.getDerivedStateFromProps&&(p.__s==p.state&&(p.__s=Te({},p.__s)),Te(p.__s,ce.getDerivedStateFromProps(S,p.__s)))),P=p.props,j=p.state,p.__v=e,t.__c){if(S!==P&&_&&!ce.getDerivedStateFromProps&&p.componentWillReceiveProps&&p.componentWillReceiveProps(S,q),e.__v==t.__v&&!(8&p.__g)||!(4&p.__g)&&p.shouldComponentUpdate&&p.shouldComponentUpdate(S,p.__s,q)===!1){e.__v!=t.__v&&(p.props=S,p.state=p.__s,p.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(te){te&&(te.__=e)}),ma.push.apply(p.__h,p.__k),p.__k=[],p.__h.length&&i.push(p),r=Me(t);break e}p.componentWillUpdate&&p.componentWillUpdate(S,p.__s,q),_&&p.componentDidUpdate&&p.__h.push(function(){p.componentDidUpdate(P,j,v)})}else _&&!ce.getDerivedStateFromProps&&p.componentWillMount&&p.componentWillMount(),_&&p.componentDidMount&&p.__h.push(p.componentDidMount);p.context=q,p.props=S,p.__P=a,p.__g&=-5,Le=D.__r,ge=_?1:25;do p.__g&=-9,Le&&Le(e),d=p.render(p.props,p.state=p.__s,p.context);while(8&p.__g&&--ge);_&&(ma.push.apply(p.__h,p.__k),p.__k=[]),p.state=p.__s,p.getChildContext&&(s=Te({},s,p.getChildContext())),_&&t.__c&&p.getSnapshotBeforeUpdate&&(v=p.getSnapshotBeforeUpdate(P,j)),ra=d&&d.type===Re&&d.key==null?d.props.children:d,S.__P&&(d=r,o=(a=S.__P).namespaceURI,c=n=null,t.props&&t.props.__P!=a&&(t.__k.some(function(te){te&&Fa(te,te)}),t.__k=null),r=t.__k&&Me(t,0)),r=xt(a,ra,e,t,s,o,n,i,r,c,u),S.__P&&(e.__e=null,r=d),e.__u&=-161,h&&h.some(Ce),p.__h.length&&i.push(p),1&p.__g&&(p.__g&=-4)}catch(te){if(i.length=b,e.__v=null,c||n)if(te&&te.then){if(e.__u|=128|c,n){for(~($e=n.indexOf(r||void 0))||($e=n.length);(Se=n[$e-1])&&Se.nodeType==8;)$e--;for(;$e<n.length;$e++)if(Se=n[$e])if(n[$e]=null,we){if(Se==mt)break}else{if(Se.nodeType!=8)break;Se.data.startsWith("$s")&&(mt=ua(we=Se))}}if(!we){for(;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;we=r}(d=ua(we=e.__c.__z||(e.__c.__z=we)))?(e.__e=we,r=d):e.__e=r,r=r&&r.nextSibling}else n&&n.some(Ce);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(ht){ht&&(ht.__=e)}),te&&te.then||St(e),(d=t.__c)&&d.__v!=e&&((e.__c=d).__v=e),D.__e(te,e,t)}}else r=e.__e=cn(t.__e,e,t,s,o,n,i,c,u,a);return(d=D.diffed)&&d(e),r}function ua(a,e){if(a&&a.nodeType==8&&a.data.startsWith("$s"))for(var t=1;a=a.nextSibling;){if(a.nodeType==8){if(a.data.startsWith("$s"))t++;else if(a.data.startsWith("/$s")&&!--t)return a}e&&e.push(a)}}function St(a){a&&(a.__c&&(a.__c.__g|=4),a.__k&&a.__k.some(St))}function Ct(a,e,t){for(var s=0;s<t.length;)Wa(t[s++],t[s++],t[s++]);D.__c&&D.__c(e,a),a.some(function(o){try{a=o.__h,o.__h=[],a.some(function(n){n.call(o)})}catch(n){D.__e(n,o.__v)}})}function cn(a,e,t,s,o,n,i,r,c,u){var d,h,b,p,P,j,v,S,_=t.props||va,{props:A,type:q}=e;if(q=="svg"?o="http://www.w3.org/2000/svg":q=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),n){for(d=0;d<n.length;d++)if((P=n[d])&&(q?P.localName==q:P.nodeType==3)){a=P,n[d]=null;break}}if(!a){if(S=u.ownerDocument||document,!q)return S.createTextNode(A);a=S.createElementNS(o,q,A.is?A:u),r&&(D.__m&&D.__m(e,n),r=!1),n=null}if(q){if(u=q=="template"&&a.content||a,n=q=="textarea"&&A.defaultValue!=null?null:n&&Oa.call(u.childNodes),!r&&n)for(_={},d=0;d<a.attributes.length;d++)_[(P=a.attributes[d]).name]=P.value;for(d in _)P=_[d],d=="dangerouslySetInnerHTML"?b=P:d=="children"||d in A||d=="value"&&"defaultValue"in A||d=="checked"&&"defaultChecked"in A||ca(a,d,null,P,o);for(d in A)P=A[d],d=="children"?p=P:d=="dangerouslySetInnerHTML"?h=P:d=="value"?j=P:d=="checked"?v=P:r&&typeof P!="function"||_[d]===P||ca(a,d,P,_[d],o);h?(r||b&&(h.__html==b.__html||h.__html==a.innerHTML)||(a.innerHTML=h.__html),e.__k=[]):(b&&(a.textContent=""),(q=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&nn.test(q))&&(o="http://www.w3.org/1999/xhtml"),xt(u,p,e,t,s,o,n,i,n?n[0]:t.__k&&Me(t,0),r,c),n&&n.some(Ce)),r&&q!="textarea"||(d="value",q=="progress"&&j==null?a.removeAttribute(d):j==null||j===a[d]&&(q!="progress"||j)||ca(a,d,j,_[d],o),d="checked",v!=null&&v!=a[d]&&ca(a,d,v,_[d],o))}else _===A||r&&a.data==A||(a.data=A);return a}function Wa(a,e,t,s){try{typeof a=="function"?e?e.__x=a(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():a(null)):a.current=e}catch(o){D.__e(o,t)}}function Fa(a,e,t){var s,o,n,i;if(D.unmount&&D.unmount(a),!(s=a.ref)||s.current&&s.current!=a.__e||Wa(s,null,e,a),s=a.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(r){D.__e(r,e)}s.__P=s.__n=null}if(s=a.__k)for(i=0;i<s.length;i++)s[i]&&Fa(s[i],e,typeof a.type!="function"||t&&!a.props.__P);t||((s=a.__c)&&(s=s.__z)&&(o=ua(s,n=[]))&&(s==a.__e&&n.some(Ce),Ce(o),Ce(s)),Ce(a.__e)),a.__e=a.__c=a.__=null}function dn(a,e,t){return this.constructor(a,t)}function ha(a,e){var t,s,o,n;D.__&&D.__(a,e),e.nodeType==9&&(e=e.documentElement),s=(t=a&&32&a.__u)?null:e.__k,e.__k=Qe(Re,{children:[a]}),o=[],n=[],ja(e,e.__k,s||va,va,e.namespaceURI,s?null:e.firstChild?Oa.call(e.childNodes):null,o,s?s.__e:e.firstChild,t,n),Ct(o,e.__k,n),e.__k.props.children=null}D={__e:function(a,e,t,s){for(var o,n,i;e=e.__;)if((o=e.__c)&&(e=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((i=(n=o.constructor)&&n.getDerivedStateFromError)&&o.setState(n.getDerivedStateFromError(a)),o.componentDidCatch&&(o.componentDidCatch(a,s||{}),i=1),i&&8&o.__g)return void(o.__g|=2)}catch(r){a=r}}throw pa=0,a}},gt=0,Na=function(a){return a!=null&&a.constructor===Je},ke.prototype.setState=function(a,e){var t=this.__s;t&&t!=this.state||(t=this.__s=Te({},this.state)),typeof a=="function"&&(a=a(Te({},t),this.props)),a&&(Te(t,a),this.__v&&(e&&this.__k.push(e),ft(this)))},ke.prototype.forceUpdate=function(a){this.__v&&(this.__g|=4,a&&this.__h.push(a),ft(this))},ke.prototype.render=Re,be=[],pa=0,$t=function(a,e){return a.__v.__b-e.__v.__b},da=Symbol(),bt=/(PointerCapture)$|Capture$/i,za=0,Ba={},sn=0;var Mt=function(a,e,t,s){var o;e[0]=0;for(var n=1;n<e.length;n++){var i=e[n++],r=e[n]?(e[0]|=i?1:2,t[e[n++]]):e[++n];i===3?s[0]=r:i===4?s[1]=Object.assign(s[1]||{},r):i===5?(s[1]=s[1]||{})[e[++n]]=r:i===6?s[1][e[++n]]+=r+"":i?(o=a.apply(r,Mt(a,r,t,["",null])),s.push(o),r[0]?e[0]|=2:(e[n-2]=0,e[n]=o)):s.push(r)}return s},Tt=new Map;function Ua(a){var e=Tt.get(this);return e||(e=new Map,Tt.set(this,e)),(e=Mt(this,e.get(a)||(e.set(a,e=function(t){for(var s,o,n=1,i="",r="",c=[0],u=function(b){n===1&&(b||(i=i.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,b,i):n===3&&(b||i)?(c.push(3,b,i),n=2):n===2&&i==="..."&&b?c.push(4,b,0):n===2&&i&&!b?c.push(5,0,!0,i):n>=5&&((i||!b&&n===5)&&(c.push(n,0,i,o),n=6),b&&(c.push(n,b,0,o),n=6)),i=""},d=0;d<t.length;d++){d&&(n===1&&u(),u(d));for(var h=0;h<t[d].length;h++)s=t[d][h],n===1?s==="<"?(u(),c=[c],n=3):i+=s:n===4?i==="--"&&s===">"?(n=1,i=""):i=s+i[0]:r?s===r?r="":i+=s:s==='"'||s==="'"?r=s:s===">"?(u(),n=1):n&&(s==="="?(n=5,o=i,i=""):s==="/"&&(n<5||t[d][h+1]===">")?(u(),n===3&&(c=c[0]),n=c,(c=c[0]).push(2,0,n),n=0):s===" "||s==="\t"||s===`
`||s==="\r"?(u(),n=2):i+=s),n===3&&i==="!--"&&(n=4,c=c[0])}return u(),c}(a)),e),arguments,[])).length>1?e:e[0]}var l=Ua.bind(Pe);var Bt,qe,Pt,un=Object.is,Rt=0,Nt=[],fa=[],K=D,{__r:At,diffed:Dt,__c:It,unmount:Et}=K;function pn(a){var e=Bt++;K.__h&&K.__h(qe,e,Rt||a),Rt=0;var t=qe.__H||(qe.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function Ha(a,e){var t=pn(7);return hn(t.__H,e)&&(t.__=a(),t.__H=e),t.__}function zt(a){for(var e,t=[],s=function(){try{Ye(e)}catch(o){a?K.__e(o,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw o},t.push(e))}};e=fa.shift();)s();fa=t}function vn(){var a;do for(zt(1);a=Nt.shift();){var e=a.__H;if(a.__P&&e)try{e.__h.some(Ye),e.__h.some(Va),e.__h=[]}catch(t){e.__h=[],K.__e(t,a.__v)}}while(fa.length)}K.__k=zt,K.__r=function(a){At&&At(a);var e=a.__c,t=e.__H;t&&(qe==e?e.__h=[]:(t.__h.some(Ye),t.__h.some(Va)),t.__h=[],t.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),qe=e,Bt=0},K.diffed=function(a){Dt&&Dt(a);var e=a.__c;e&&e.__H&&(e.__H.__h.length&&qt(Nt.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),qe=null},K.__c=function(a,e){e.some(function(t){try{t.__h.some(Ye),t.__h=t.__h.filter(function(s){return!s.__||Va(s)})}catch(s){t.__h=[function(){throw s}]}}),It&&It(a,e)},K.unmount=function(a){Et&&Et(a);var e,t,s=a.__c;s&&s.__H&&(s.__H.__.some(function(o){try{if(o.__P&&o.__c){if(t===void 0){for(t=a.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}o.__P=t,qt(fa.push(o))}else Ye(o)}catch(n){e=n}}),s.__H=void 0,e&&K.__e(e,s.__v))};var Lt=typeof requestAnimationFrame=="function";function mn(a){var e=function(){clearTimeout(t),Lt&&cancelAnimationFrame(s),setTimeout(a)},t=setTimeout(e,35),s=Lt&&requestAnimationFrame(e)}function qt(a){a!=1&&Pt==K.requestAnimationFrame||((Pt=K.requestAnimationFrame)||mn)(vn)}function Ye(a){var e=a.__c;typeof e=="function"&&(a.__c=void 0,e())}function Va(a){a.__c=a.__()}function hn(a,e){return!a||a.length!=e.length||e.some(function(t,s){return!un(t,a[s])})}var fn=Symbol.for("preact-signals");function ba(){if(!(de>1)){var a,e=!1;(function(){var o=ga;ga=void 0;while(o!==void 0){var n=o.S;if(n.v===o.v){for(var i=n.t;i!==void 0;i=i.x)if(i.i===o.i)i.i=n.i}o=o.o}})();while(Xe!==void 0){var t=Xe;Xe=void 0,ya++;while(t!==void 0){var s=t.u;if(t.u=void 0,t.f&=-3,!(8&t.f)&&jt(t))try{t.c()}catch(o){if(!e)a=o,e=!0}t=s}}if(ya=0,de--,e)throw a}else de--}function Ka(a){if(de>0)return a();Ga=++yn,de++;try{return a()}finally{ba()}}var Ze,z=void 0;function ea(a){var e=z,t=Ze;z=void 0,Ze=void 0;try{return a()}finally{z=e,Ze=t}}var Xe=void 0,de=0,ya=0,yn=0,Ga=0,ga=void 0,$a=0;function Ot(a){if(z!==void 0){var e=a.n;if(e===void 0||e.t!==z){if(e={i:0,S:a,p:z.s,n:void 0,t:z,e:void 0,x:void 0,r:e},z.s!==void 0)z.s.n=e;if(z.s=e,a.n=e,32&z.f)a.S(e);return e}else if(e.i===-1){if(e.i=0,e.n!==void 0){if(e.n.p=e.p,e.p!==void 0)e.p.n=e.n;e.p=z.s,e.n=void 0,z.s.n=e,z.s=e}return e}}}function V(a,e){this.v=a,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=e==null?void 0:e.watched,this.Z=e==null?void 0:e.unwatched,this.name=e==null?void 0:e.name}V.prototype.brand=fn;V.prototype.h=function(){return!0};V.prototype.S=function(a){var e=this,t=this.t;if(t!==a&&a.e===void 0)if(a.x=t,this.t=a,t!==void 0)t.e=a;else ea(function(){var s;(s=e.W)==null||s.call(e)})};V.prototype.U=function(a){var e=this;if(this.t!==void 0){var{e:t,x:s}=a;if(t!==void 0)t.x=s,a.e=void 0;if(s!==void 0)s.e=t,a.x=void 0;if(a===this.t){if(this.t=s,s===void 0)ea(function(){var o;(o=e.Z)==null||o.call(e)})}}};V.prototype.subscribe=function(a){var e=this;return se(function(){var t=e.value;ea(function(){return a(t)})},{name:"sub"})};V.prototype.valueOf=function(){return this.value};V.prototype.toString=function(){return this.value+""};V.prototype.toJSON=function(){return this.value};V.prototype.peek=function(){var a=this;return ea(function(){return a.value})};Object.defineProperty(V.prototype,"value",{get:function(){var a=Ot(this);if(a!==void 0)a.i=this.i;return this.v},set:function(a){if(a!==this.v){if(ya>100)throw Error("Cycle detected");(function(t){if(de!==0&&ya===0){if(t.l!==Ga)t.l=Ga,ga={S:t,v:t.v,i:t.i,o:ga}}})(this),this.v=a,this.i++,$a++,de++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{ba()}}}});function k(a,e){return new V(a,e)}function jt(a){for(var e=a.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function Wt(a){for(var e=a.s;e!==void 0;e=e.n){var t=e.S.n;if(t!==void 0)e.r=t;if(e.S.n=e,e.i=-1,e.n===void 0){a.s=e;break}}}function Ft(a){var e=a.s,t=void 0;while(e!==void 0){var s=e.p;if(e.i===-1){if(e.S.U(e),s!==void 0)s.n=e.n;if(e.n!==void 0)e.n.p=s}else t=e;if(e.S.n=e.r,e.r!==void 0)e.r=void 0;e=s}a.s=t}function Ae(a,e){V.call(this,void 0,e),this.x=a,this.s=void 0,this.g=$a-1,this.f=4}Ae.prototype=new V;Ae.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32)return!0;if(this.f&=-5,this.g===$a)return!0;if(this.g=$a,this.f|=1,this.i>0&&!jt(this))return this.f&=-2,!0;var a=z;try{Wt(this),z=this;var e=this.x();if(16&this.f||this.v!==e||this.i===0)this.v=e,this.f&=-17,this.i++}catch(t){this.v=t,this.f|=16,this.i++}return z=a,Ft(this),this.f&=-2,!0};Ae.prototype.S=function(a){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}V.prototype.S.call(this,a)};Ae.prototype.U=function(a){if(this.t!==void 0){if(V.prototype.U.call(this,a),this.t===void 0){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}}};Ae.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var a=this.t;a!==void 0;a=a.x)a.t.N()}};Object.defineProperty(Ae.prototype,"value",{get:function(){if(1&this.f)throw Error("Cycle detected");var a=Ot(this);if(this.h(),a!==void 0)a.i=this.i;if(16&this.f)throw this.v;return this.v}});function Be(a,e){return new Ae(a,e)}function Ut(a){var e=a.j;if(a.j=void 0,typeof e=="function"){de++;var t=z;z=void 0;try{e()}catch(s){throw a.f&=-2,a.f|=8,Qa(a),s}finally{z=t,ba()}}}function Qa(a){for(var e=a.s;e!==void 0;e=e.n)e.S.U(e);a.x=void 0,a.s=void 0,Ut(a)}function gn(a){if(z!==this)throw Error("Out-of-order effect");Ft(this),z=a,this.f&=-2;try{if(8&this.f)Qa(this)}finally{ba()}}function Ne(a,e){if(this.x=a,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=e==null?void 0:e.name,Ze)Ze.push(this)}Ne.prototype.c=function(){var a=this.S();try{if(8&this.f)return;if(this.x===void 0)return;var e=this.x();if(typeof e=="function")this.j=e}finally{a()}};Ne.prototype.S=function(){if(1&this.f)throw Error("Cycle detected");this.f|=1,this.f&=-9,Ut(this),Wt(this),de++;var a=z;return z=this,gn.bind(this,a)};Ne.prototype.N=function(){if(!(2&this.f))this.f|=2,this.u=Xe,Xe=this};Ne.prototype.d=function(){if(this.f|=8,!(1&this.f))Qa(this)};Ne.prototype.dispose=function(){this.d()};function se(a,e){var t=new Ne(a,e);try{t.c()}catch(o){throw t.d(),o}var s=t.d.bind(t);return s[Symbol.dispose]=s,s}var Vt,_a,ka,$n=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__;var Ht=[];se(function(){Vt=this.N})();function ze(a,e){D[a]=e.bind(null,D[a]||function(){})}function aa(a){if(ka){var e=ka;ka=void 0,e()}ka=a&&a.S()}function Gt(a){var e=this,t=a.data,s=ee(t);s.name="ReactiveDom",s.value=t;var o=Ha(function(){var r=e,c=e.__v;while(c=c.__)if(c.__c){c.__c.__$f|=4;break}var u=Be(function(){var p=s.value.value;return p===0?0:p===!0?"":p||""}),d=Be(function(){return!Array.isArray(u.value)&&!Na(u.value)}),h=se(function(){if(this.N=Kt,d.value){var p=u.value;if(r.__v&&r.__v.__e&&r.__v.__e.nodeType===3)r.__v.__e.data=p}}),b=e.__$u.d;return e.__$u.d=function(){h(),b.call(this)},[d,u]},[]),n=o[0],i=o[1];return n.value?i.peek():i.value}Gt.displayName="ReactiveTextNode";Object.defineProperties(V.prototype,{constructor:{configurable:!0,value:Pe(Re,null).constructor},type:{configurable:!0,value:Gt},props:{configurable:!0,get:function(){var a=this;return{data:{get value(){return a.value}}}}},__b:{configurable:!0,value:1}});ze("__b",function(a,e){if(aa(),_a=void 0,typeof e.type=="string"){var t,s=e.props;for(var o in s)if(o!=="children"){var n=s[o];if(n instanceof V){if(!t)e.__np=t={};t[o]=n,s[o]=n.peek()}}}a(e)});ze("__r",function(a,e){if(a(e),e.type!==Re){aa();var t,s=e.__c;if(s){if(s.__$f&=-2,(t=s.__$u)===void 0)s.__$u=t=function(o,n){var i;return se(function(){i=this},{name:n}),i.c=o,i}(function(o){return function(){var n;if($n)(n=this.y)==null||n.call(this);o.__$f|=1,o.setState({})}}(s),typeof e.type=="function"?e.type.displayName||e.type.name:"")}_a=s,aa(t)}});ze("__e",function(a,e,t,s){aa(),_a=void 0,a(e,t,s)});ze("diffed",function(a,e){aa(),_a=void 0;var t;if(typeof e.type=="string"&&(t=e.__e)){var{__np:s,props:o}=e,n=t.U;if(n)for(var i in n){var r=n[i];if(!(r===void 0||s&&(i in s)))r.d(),n[i]=void 0}if(s){if(!n)n={},t.U=n;for(var c in s){var u=n[c],d=s[c];if(u===void 0)u=bn(t,c,d,o),n[c]=u;else u.o(d,o)}}}a(e)});function bn(a,e,t,s){var o=e in a&&a.ownerSVGElement===void 0,n=k(t);return{o:function(i,r){n.value=i,s=r},d:se(function(){this.N=Kt;var i=n.value.value;if(s[e]!==i)if(s[e]=i,o)a[e]=i;else if(i!=null&&(i!==!1||e[4]==="-"))a.setAttribute(e,i);else a.removeAttribute(e)})}}ze("unmount",function(a,e){if(typeof e.type=="string"){var t=e.__e;if(t){var s=t.U;if(s){t.U=void 0;for(var o in s){var n=s[o];if(n)n.d()}}}var i=e.__np;if(i){var r=e.props;for(var c in i)r[c]=i[c]}e.__np=void 0}else{var u=e.__c;if(u){u.__$f|=8;var d=u.__$u;if(d)u.__$u=void 0,d.d()}}a(e)});ze("__h",function(a,e,t,s){if(s<3)e.__$f|=2;a(e,t,s)});ke.prototype.shouldComponentUpdate=function(a,e){if(this.__R)return!0;var t=this.__$u,s=t&&t.s!==void 0;for(var o in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var n=2&this.__$f;if(!(s||n||4&this.__$f))return!0;if(1&this.__$f)return!0}else{if(!(s||4&this.__$f))return!0;if(3&this.__$f)return!0}for(var i in a)if(i!=="__source"&&a[i]!==this.props[i])return!0;for(var r in this.props)if(!(r in a))return!0;return!1};function ee(a,e){return Ha(function(){return k(a,e)},[])}var kn=function(a){queueMicrotask(function(){queueMicrotask(a)})};function _n(){Ka(function(){var a;while(a=Ht.shift())Vt.call(a)})}function Kt(){if(Ht.push(this)===1)(D.requestAnimationFrame||kn)(_n)}var Ja={home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',square:'<rect x="4" y="4" width="16" height="16" rx="3"/>',letter:'<path d="M4 20 12 4l8 16"/><path d="M8.5 14h7"/>',headphones:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',pen:'<path d="m16 3 5 5-9.5 9.5L7 19l1.5-4.5z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',flag:'<path d="M5 21V4h13l-2.5 4.5L18 13H5"/>',check:'<path d="m4 12.5 5 5L20 6.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chevronRight:'<path d="m9 5 7 7-7 7"/>',chevronLeft:'<path d="m15 5-7 7 7 7"/>',chevronDown:'<path d="m5 9 7 7 7-7"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.1 2.1M19.1 4.9 16.9 7.1M7.1 16.9 4.9 19.1"/>',download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 21h16"/>',upload:'<path d="M12 21V9m0 0 4 4M12 9 8 13"/><path d="M4 3h16"/>',database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',shield:'<path d="M12 3 4 6v6c0 5 3.4 7.7 8 9 4.6-1.3 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',sparkles:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2"/>',warn:'<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17.5v.5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 8v.5M12 11v6"/>',keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.5M9 10h.5M12 10h.5M15 10h.5M18 10h.5M6 14h12"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',pause:'<path d="M7 4v16M17 4v16"/>',edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="m13 7 4 4"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',external:'<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v6H4V6h6"/>',brain:'<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5.5A3 3 0 0 0 6 17a3 3 0 0 0 3 3 2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5.5A3 3 0 0 1 18 17a3 3 0 0 1-3 3 2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'};var xn=(a,e)=>a===null||a===void 0?e:a,x=({name:a,size:e=20,label:t})=>l`
  <svg width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden=${t?void 0:"true"} role=${t?"img":void 0} aria-label=${t}
    dangerouslySetInnerHTML=${{__html:Ja[a]||Ja.square}}></svg>`,m=({variant:a="subtle",size:e="md",loading:t,disabled:s,icon:o,children:n,...i})=>l`
  <button class=${["btn",`btn-${a}`,e==="sm"?"btn-sm":"",e==="lg"?"btn-lg":"",t?"loading":""].join(" ")}
    disabled=${s||t} aria-busy=${t?"true":"false"} ...${i}>
    ${o?x({name:o,size:e==="sm"?14:16}):null}${n}
  </button>`,Qt=({name:a,label:e,size:t=18,...s})=>l`
  <button class="icon-btn" aria-label=${e} title=${e} ...${s}>${x({name:a,size:t})}</button>`,f=({variant:a="",children:e,...t})=>l`
  <span class=${["badge",a?`badge-${a}`:""].join(" ")} ...${t}>${e}</span>`,sa={"not-started":"",learned:"accent",practised:"warning",mastered:"success",proven:"success",needs:"danger",uncertain:"warning",missed:"danger",completed:"success"},J=({value:a,max:e=100,variant:t=""})=>l`
  <div class=${["progress",t].join(" ")} role="progressbar" aria-valuenow=${Math.round(a)} aria-valuemin="0" aria-valuemax=${e}>
    <span style=${"width:"+Math.max(0,Math.min(100,a/e*100))+"%"}></span>
  </div>`,g=({pad:a=!0,children:e,...t})=>l`<div class="card ${a?"card-pad":""}" ...${t}>${e}</div>`;var R=({label:a,value:e,unit:t,delta:s,icon:o,empty:n})=>l`
  <div class="card stat">
    ${o?l`<div class="row muted">${x({name:o,size:16})}</div>`:null}
    <span class="kicker">${a}</span>
    <b class="num">${n?"—":e}${t?l`<span class="xs muted"> ${t}</span>`:null}</b>
    ${s!==void 0?l`<span class="delta">${s}</span>`:null}
  </div>`,Jt=({tabs:a,active:e,onSelect:t})=>l`
  <div class="tabs" role="tablist">
    ${a.map((s)=>l`
      <button class="tab" role="tab" aria-selected=${String(e===s.id)} onClick=${()=>t(s.id)}>${s.label}</button>`)}
  </div>`,xa=()=>l`<span class="spin" role="status" aria-label="Loading"></span>`,M=({lines:a=3})=>l`<div aria-hidden="true">${Array.from({length:a},()=>l`<div class="skeleton" style=${"height:14px;margin:8px 0"}>·</div>`)}</div>`,w=({icon:a="info",title:e,body:t,action:s})=>l`
  <div class="empty">
    ${x({name:a,size:28})}
    <b>${e}</b>
    ${t?l`<p class="small">${t}</p>`:null}
    ${s||null}
  </div>`,U=({label:a,help:e,error:t,children:s})=>l`
  <div class="field">
    ${a?l`<label>${a}</label>`:null}
    ${s}
    ${e&&!t?l`<span class="help">${e}</span>`:null}
    ${t?l`<span class="error" role="alert">${t}</span>`:null}
  </div>`,O=(a)=>l`<input class="input" ...${a} />`;var X=({options:a,...e})=>l`
  <select class="select" ...${e}>
    ${a.map((t)=>l`<option value=${t.value} selected=${t.value===e.value?!0:void 0}>${t.label}</option>`)}
  </select>`;var Yt=({value:a,onInput:e,placeholder:t,...s})=>l`
  <div class="search">
    <span class="search-icon">${x({name:"search",size:14})}</span>
    <input class="input" type="search" value=${a} placeholder=${t||"Search…"} onInput=${(o)=>e(o.target.value)} ...${s} />
  </div>`,ue=({columns:a,rows:e,rowKey:t,empty:s})=>l`
  ${e.length===0&&s?s:l`
  <div class="table-wrap"><table class="data">
    <thead><tr>${a.map((o)=>l`<th class=${o.sortable?"sortable":""} style=${o.align?"text-align:"+o.align:""} title=${o.sortable?"Sort":void 0}>${o.title}</th>`)}</tr></thead>
    <tbody>${e.map((o,n)=>l`<tr>${a.map((i)=>l`<td class=${i.mono?"mono":""}>${i.render?i.render(o,n):xn(o[i.key],"—")}</td>`)}</tr>`)}</tbody>
  </table></div>`}`,na=({page:a,pages:e,total:t,onPage:s})=>l`
  <nav class="pagination" aria-label="Pagination">
    <button class="icon-btn" aria-label="Previous page" disabled=${a<=1} onClick=${()=>s(a-1)}>${x({name:"chevronLeft",size:16})}</button>
    <span class="num">${t===0?0:(a-1)*1+1}–${Math.min(a*1,e)} / ${e} pages · ${t}</span>
    <button class="icon-btn" aria-label="Next page" disabled=${a>=e} onClick=${()=>s(a+1)}>${x({name:"chevronRight",size:16})}</button>
  </nav>`,Zt=(a)=>{if(!a)return;a.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")[0]?.focus()},wa=({open:a,title:e,onClose:t,children:s,footer:o,width:n})=>a?l`
  <div class="overlay-scrim" role="presentation" onClick=${(i)=>{if(i.target===i.currentTarget)t()}}>
    <div class="dialog" role="dialog" aria-modal="true" aria-label=${e} ref=${Zt} style=${n?"width:min("+n+",100%)":""}>
      <div class="dialog-head"><h2>${e}</h2>${Qt({name:"x",label:"Close",onClick:t})}</div>
      <div class="dialog-body">${s}</div>
      ${o?l`<div class="dialog-foot">${o}</div>`:null}
    </div>
  </div>`:null,Xt=({open:a,title:e,onClose:t,children:s})=>a?l`
  <div class="drawer-scrim" role="presentation" onClick=${t}></div>
  <aside class="drawer" role="dialog" aria-modal="true" aria-label=${e} ref=${Zt}>
    <div class="drawer-head"><h3>${e}</h3>${Qt({name:"x",label:"Close",onClick:t})}</div>
    <div class="drawer-body">${s}</div>
  </aside>`:null,ta=k([]),wn=0;function C(a,e="ok"){let t=++wn;ta.value=[...ta.value,{id:t,text:a,kind:e}],setTimeout(()=>{ta.value=ta.value.filter((s)=>s.id!==t)},3600)}var es=()=>l`<div class="toast-root" aria-live="polite" aria-atomic="true">
  ${ta.value.map((a)=>l`<div class=${["toast",a.kind].join(" ")} key=${a.id}>${a.text}</div>`)}
</div>`;var as=({mark:a})=>{let e=a||{},t=e.capacity||{},s=e.items||{},o=t.spentPct===null||t.spentPct===void 0?null:Math.min(100,Math.round(t.spentPct));return l`<div class="stack" style=${"gap:12px"}>
    <div>
      <div class="spread"><span class="kicker">Minutes</span><span class="xs muted">${e.minutesPlannedSource?"planned: "+e.minutesPlannedSource:"no snapshot yet"}</span></div>
      <div class="spread"><b class="num">${e.minutesActual??0}</b><span class="small muted">of ${e.minutesPlanned??"—"} min planned${o!==null?" · "+o+"%":""}</span></div>
      ${e.minutesPlanned?l`<${J} value=${o??0} max=${100} variant=${o>=100?"success":""} />`:null}
    </div>
    <div>
      <div class="spread"><span class="kicker">Capacity</span><span class="xs muted">n=${t.admitted??0} admitted</span></div>
      <div class="spread"><b class="num">${t.closed??0}/${t.admitted??0}</b><span class="small muted">blocks closed${t.deferred?" · "+t.deferred+" deferred":""}</span></div>
    </div>
    <div>
      <div class="spread"><span class="kicker">Accuracy</span><span class="xs muted">n=${s.answers??0} answers</span></div>
      <div class="spread"><b class="num">${s.accuracy!==null&&s.accuracy!==void 0?s.accuracy+"%":"—"}</b>
        <span class="small muted">${s.correct??0} correct of ${s.answers??0}${s.hard?" · hard "+s.hardCorrect+"/"+s.hard+" ("+(s.hardAccuracy??"—")+"%)":" · no Hard items yet"}</span></div>
    </div>
    <div class="row" style=${"gap:16px"}>
      <div><span class="kicker">Sleep</span><div class="small">${e.vocabulary?.sleepHours!==null&&e.vocabulary?.sleepHours!==void 0?e.vocabulary.sleepHours+" h":"not logged"}</div></div>
      <div><span class="kicker">Energy</span><div class="small">${e.vocabulary?.energy!==null&&e.vocabulary?.energy!==void 0?e.vocabulary.energy+"/5":"not logged"}</div></div>
      <div><span class="kicker">Vocab reviews</span><div class="small">${e.vocabulary?.reviewsDone??"—"}</div></div>
    </div>
  </div>`};var _e=({series:a,labels:e,width:t=560,height:s=180,yMax:o})=>{let n=e.length;if(!n)return w({title:"No data yet",body:"Charts appear after your first attempts."});let i=o||Math.max(1,...a.flatMap((u)=>u.map((d)=>d||0))),r=(u)=>u/Math.max(1,n-1)*(t-40)+30,c=(u)=>s-24-(u||0)/i*(s-40);return l`<svg class="chart" viewBox=${"0 0 "+t+" "+s} role="img" aria-label="Line chart">
    ${[0,.5,1].map((u)=>l`<line class="grid-line" x1="30" x2=${t-10} y1=${s-24-u*(s-40)} y2=${s-24-u*(s-40)} />`)}
    ${a.map((u,d)=>l`<polyline class="series" style=${"stroke:var(--chart-"+(d%6+1)+")"} points=${u.map((h,b)=>r(b)+","+c(h)).join(" ")} />`)}
    ${a.length===1?a[0].map((u,d)=>l`<circle cx=${r(d)} cy=${c(u)} r="2.5" style=${"fill:var(--accent)"} />`):null}
    ${e.map((u,d)=>(n<=14||d%Math.ceil(n/8)===0)&&d>0?l`<text x=${r(d)} y=${s-8} text-anchor="middle">${u}</text>`:null)}
  </svg>`},Ya=({values:a,labels:e,width:t=560,height:s=180,color:o=1})=>{let n=a.length;if(!n)return w({title:"No data yet"});let i=Math.max(1,...a),r=(t-40)/n,c=(u)=>s-24-u/i*(s-40);return l`<svg class="chart" viewBox=${"0 0 "+t+" "+s} role="img" aria-label="Bar chart">
    ${a.map((u,d)=>l`<rect class="bar" x=${20+d*r+r*.15} y=${c(u)} width=${r*.7} height=${Math.max(1,s-24-c(u))} style=${"fill:var(--chart-"+o+")"} />`)}
    ${e.map((u,d)=>n<=12||d%Math.ceil(n/8)===0?l`<text x=${20+d*r+r/2} y=${s-8} text-anchor="middle">${u}</text>`:null)}
  </svg>`};var Za={offline:!1};async function Sa(a,e="GET",t){try{let s=await fetch(a,{method:e,headers:t===void 0?void 0:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),n=(s.headers.get("content-type")||"").includes("json")?await s.json().catch(()=>({})):await s.text();if(!s.ok){let i=n&&n.error||`Request failed (${s.status})`;if(s.status>=500)throw Za.offline=!0,Error(i);if(s.status>=400&&s.status<500)C(i,"err");let r=Error(i);throw r.status=s.status,r}return Za.offline=!1,n}catch(s){if(s instanceof TypeError)Za.offline=!0,C("Cannot reach the local Rainforce server.","err");throw s}}var T=(a)=>Sa(a),I=(a,e)=>Sa(a,"POST",e);var ts=(a,e)=>Sa(a,"PUT",e),ss=(a)=>Sa(a,"DELETE");function Oe(a,e,t="application/json"){let s=new Blob([e],{type:`${t}; charset=utf-8`}),o=URL.createObjectURL(s),n=document.createElement("a");n.href=o,n.download=a,n.click(),setTimeout(()=>URL.revokeObjectURL(o),4e3)}var Y=k(null),je=k(!1),Q=k("idle"),We=k("system"),Z=k("/"),xe=k(!1);async function ae(){try{Y.value=await T("/api/bootstrap"),je.value=!0,We.value=Y.value?.settings?.theme||"system",ns()}catch{je.value=!1}}function ns(){let a=We.value,e=a==="dark"||a==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",e?"dark":"light"),document.documentElement.setAttribute("data-density",Y.value?.settings?.density||"standard"),document.documentElement.setAttribute("data-text",Y.value?.settings?.text_size==="large"?"large":"standard")}async function Ca(a){We.value=a,ns(),await Sn({theme:a})}async function Sn(a){Q.value="saving";try{await Cn(a),Q.value="saved",setTimeout(()=>{if(Q.value==="saved")Q.value="idle"},1800)}catch{Q.value="failed"}}var Cn=async(a)=>{if(!(await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(a)})).ok)throw Error("Settings update failed")};function pe(){Q.value="saving"}function ve(){Q.value="saved",setTimeout(()=>{if(Q.value==="saved")Q.value="idle"},1800)}function me(){Q.value="failed"}function is(){I("/api/state/route",{route:Z.value,selectedDay:Y.value?.state?.selected_day??2,anchor:null}).catch(()=>{})}var Ci=Be(()=>Y.value?.counters??null);var Tn=[{from:"/home",to:"/",match:"exact"},{from:"/math",to:"/sat/math",match:"exact"},{from:"/reading",to:"/sat/reading-writing",match:"exact"},{from:"/math/",to:"/sat/topic/",match:"legacyTopic"},{from:"/reading/",to:"/sat/topic/",match:"legacyTopic"},{from:"/desmos",to:"/sat/desmos",match:"exact"},{from:"/desmos/",to:"/sat/desmos/",match:"prefix"},{from:"/vocabulary",to:"/revision/vocabulary",match:"exact"},{from:"/vocabulary/day-",to:"/revision/vocabulary?day=",match:"legacyVocab"},{from:"/mocks",to:"/analytics/mocks",match:"exact"},{from:"/mocks/day-",to:"/analytics/mocks",match:"dropSuffix"}];function os(a,e=""){for(let t of Tn){if(t.match==="exact"&&a===t.from)return t.to+(e||"");if(t.match==="prefix"&&a.startsWith(t.from)&&a!==t.from)return t.to+a.slice(t.from.length);if(t.match==="dropSuffix"&&a.startsWith(t.from))return t.to+(e||"");if(t.match==="legacyTopic"&&a.startsWith(t.from)){let s=a.split("/").filter(Boolean);if(s.length===4)return`/sat/topic/${s[2]}/${s[3]}`+(e||"");continue}if(t.match==="legacyVocab"&&a.startsWith("/vocabulary/day-"))return`/revision/vocabulary?day=${a.slice(16)}`+(e&&!e.startsWith("?")?`&${e.slice(1)}`:e||"")}if(/^\/task\/[^/]+$/.test(a))return"/plan"+(e||"");return null}var ls=[];function rs(a,e,t,s){ls.push({path:a,title:e,render:t,sub:s})}function Mn(a,e){let t=a.split("/").filter(Boolean),s=e.split("/").filter(Boolean);if(t.length!==s.length)return null;let o={};for(let n=0;n<t.length;n++){if(t[n].startsWith(":")){o[t[n].slice(1)]=decodeURIComponent(s[n]);continue}if(t[n]!==s[n])return null}return o}function y(a,e=!1){if(e)history.replaceState(null,"",a);else history.pushState(null,"",a);Z.value=a,xe.value=!1,is(),window.scrollTo({top:0})}function cs(a){let e=String(a).split(/[?#]/)[0]||"/",t=os(e,location.search||"");if(t&&t!==e)return{redirect:t};for(let s of ls){let o=Mn(s.path,e);if(o)return{def:s,params:o}}return null}function ds(){window.addEventListener("popstate",()=>{Z.value=`${location.pathname}${location.search}${location.hash}`}),document.addEventListener("click",(a)=>{let e=a.target?.closest?.("a");if(!e)return;let t=e.getAttribute("href");if(!t||!t.startsWith("/")||t.startsWith("//"))return;if(e.hasAttribute("download")||e.getAttribute("target")==="_blank")return;a.preventDefault(),y(t)})}var Ta="2.1.6.3";var Fe=new Map,us="",Pn=64;se(()=>{let a=Z.value;if(a!==us){us=a;for(let e of Fe.values())e.stale=!0}});function W(a,e){let t=Fe.get(a);if(!t){let s=k({loading:!0,data:null,error:null}),o=async()=>{try{await e(s)}catch(n){s.value={loading:!1,data:null,error:n?.message||"Failed to load"}}};if(t={s,run:o,stale:!1},Fe.size>Pn)Fe.clear();Fe.set(a,t),queueMicrotask(o)}else if(t.stale)t.stale=!1,queueMicrotask(t.run);return t.s}function B(a){let e=Fe.get(a);if(e)queueMicrotask(e.run)}function F(a){return W(`api:${a}`,async(e)=>{let t=await T(a);e.value={loading:!1,data:t,error:null}})}var N=(a)=>a?String(a).slice(0,10):"—";var ne=(a)=>a>=60?`${Math.floor(a/60)}h ${a%60}m`:`${a}m`,De=(a)=>a<=7?"Foundation":a===8?"Checkpoint 1":a<=14?"Correction":a===15?"Checkpoint 2":a<=18?"Consolidation":"Taper";var ps=[{group:"Workspace",items:[{path:"/mission",label:"Mission Control",icon:"play"},{path:"/",label:"Overview",icon:"home"},{path:"/ledger",label:"Ledger",icon:"chart"},{path:"/verdict",label:"Verdict",icon:"flag"},{path:"/plan",label:"Plan",icon:"calendar"}]},{group:"SAT",items:[{path:"/sat",label:"SAT Workspace",icon:"target"},{path:"/sat/math",label:"Math",icon:"square"},{path:"/sat/reading-writing",label:"Reading & Writing",icon:"book"},{path:"/sat/desmos",label:"Desmos mini-course",icon:"chart"},{path:"/sat/progress",label:"SAT Progress",icon:"layers"}]},{group:"IELTS",items:[{path:"/ielts",label:"IELTS Workspace",icon:"globe"},{path:"/ielts/assessments",label:"Assessments",icon:"pen"},{path:"/ielts/progress",label:"IELTS Progress",icon:"layers"}]},{group:"Shared",items:[{path:"/practice",label:"Practice",icon:"brain"},{path:"/practice/exam",label:"Examination Center",icon:"clock"},{path:"/revision",label:"Revision",icon:"refresh"},{path:"/revision/vocabulary",label:"Vocabulary Deck",icon:"letter"},{path:"/revision/mistakes",label:"Mistake Library",icon:"warn"},{path:"/analytics",label:"Analytics",icon:"chart"},{path:"/resources",label:"Resources",icon:"list"}]},{group:"System",items:[{path:"/data",label:"Data",icon:"database"},{path:"/settings",label:"Settings",icon:"settings"}]}],ie=k(!1),Xa=k(""),Ue=k([]);function et(){let a=[];for(let e of ps)for(let t of e.items)a.push({label:t.label,kicker:"Page",run:()=>y(t.path)});a.push({label:"Start exam module",kicker:"Action",run:()=>y("/practice/exam")},{label:"Review due vocabulary",kicker:"Action",run:()=>y("/revision/vocabulary?due=true")},{label:"Mistake library",kicker:"Action",run:()=>y("/revision/mistakes")},{label:"Export backup",kicker:"Action",run:()=>y("/data")},{label:"Data inspection",kicker:"Action",run:()=>y("/data/inspect")},{label:"Settings",kicker:"Action",run:()=>y("/settings")}),T("/api/sat/topics").then((e)=>{for(let t of e.topics||[])a.push({label:t.title,kicker:`SAT · ${t.domain}`,run:()=>y(`/sat/topic/${t.id}/foundation`)});Ue.value=a}).catch(()=>{Ue.value=a}),T("/api/revision/vocabulary?pageSize=100").then((e)=>{for(let t of e.items||[])a.push({label:t.word,kicker:"Vocabulary",run:()=>y("/revision/vocabulary")});Ue.value=a}).catch(()=>{}),Ue.value=a}var Rn=()=>{let a=Xa.value.toLowerCase().trim();if(!a)return Ue.value.slice(0,30);return Ue.value.filter((e)=>e.label.toLowerCase().includes(a)||e.kicker.toLowerCase().includes(a)).slice(0,30)};function An(){if(!ie.value)return null;let a=Rn();return l`<div class="palette-scrim" role="presentation" onClick=${(e)=>{if(e.target===e.currentTarget)ie.value=!1}}>
    <div class="palette" onKeyDown=${(e)=>{if(e.key==="Escape")ie.value=!1}}>
      <input placeholder="Search pages, topics, words, actions…" value=${Xa.value}
        onInput=${(e)=>Xa.value=e.target.value}
        onKeyDown=${(e)=>{if(e.key==="Enter"&&a[0])a[0].run(),ie.value=!1}} autoFocus />
      <div class="palette-list" role="listbox">
        ${a.map((e,t)=>l`<button class="palette-item" role="option" aria-selected=${t===0}
          onClick=${()=>{e.run(),ie.value=!1}}>${x({name:"chevronRight",size:14})}<span>${e.label}</span><span class="kicker">${e.kicker}</span></button>`)}
        ${a.length===0?l`<div class="empty" style=${"padding:16px"}><span class="small muted">No matches.</span></div>`:null}
      </div>
    </div>
  </div>`}function vs({page:a}){let e=F("/api/mission"),t=ee(!1),s=e.value.data?.activeBlockId,o=e.value.data?.nextAction,n=(c)=>c==="/"?Z.value==="/":Z.value===c||Z.value.startsWith(c+"/")||c==="/sat"&&Z.value.startsWith("/sat/"),i=We.value!=="light",r=async()=>{if(!s||t.value)return;t.value=!0;try{await I(`/api/blocks/${encodeURIComponent(s)}/close`,{status:"completed",successCriteria:o?.successCriteria||[]}),B("api:/api/mission"),B("api:/api/plan"),await ae(),C("Task completed and saved.")}catch(c){B("api:/api/mission"),C(c.message||"Could not complete the task.","err")}finally{t.value=!1}};return l`<div class=${["app",xe.value?"nav-open":""].join(" ")}>
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div>
      ${ps.map((c)=>l`
        <div class="nav-group">
          <div class="nav-group-label">${c.group}</div>
          ${c.items.map((u)=>l`
            <button class="nav-item" aria-current=${n(u.path)?"page":void 0} onClick=${()=>y(u.path)}>
              ${x({name:u.icon,size:16})}<span class="nav-label">${u.label}</span>
            </button>`)}
        </div>`)}
      <div style=${"margin-top:auto"} class="row small muted">
        <span>v${Ta} · local-first</span>
      </div>
    </aside>
    ${xe.value?l`<button class="nav-scrim" aria-label="Close navigation" onClick=${()=>xe.value=!1}></button>`:null}
    <div class="main">
      <header class="topbar">
        <button class="icon-btn" aria-label="Toggle navigation" onClick=${()=>xe.value=!xe.value}>${x({name:"menu",size:18})}</button>
        <div>
          <h1>${a?.title||"Rainforce"}</h1>
          ${a?.sub?l`<div class="sub">${a.sub}</div>`:null}
        </div>
        <div class="topbar-actions">
          <span class=${"save-state "+(Q.value==="saving"?"saving":Q.value==="failed"?"failed":"")} role="status">
            <span class="save-dot"></span>${Q.value==="saving"?"Saving…":Q.value==="failed"?"Save failed":"All changes saved"}
          </span>
          <button class="icon-btn" aria-label="Search (Ctrl+K)" onClick=${()=>{et(),ie.value=!0}}>${x({name:"search",size:16})}</button>
          <button class="icon-btn" aria-label="Toggle theme" onClick=${()=>Ca(i?"light":"dark")}>${x({name:i?"sun":"moon",size:16})}</button>
        </div>
      </header>
      ${Q.value==="failed"?l`<div class="banner offline" style=${"margin:12px 24px"}>${x({name:"warn",size:16})} Some changes could not be saved. Your latest actions may not have persisted.</div>`:null}
      ${s&&Z.value!=="/mission"?l`<div class="banner info" role="status" style=${"margin:12px 24px;display:flex;align-items:center;justify-content:space-between;gap:12px"}>
        <span>${x({name:"clock",size:16})} Active: ${o?.title||"scheduled work"}</span>
        <${m} size="sm" variant="primary" loading=${t.value} onClick=${r}>Complete current block<//>
      </div>`:null}
      <main class="content" id="main">
        ${je.value?a?.content:l`<div class="stack">${xa()}<span class="muted small">Opening Rainforce…</span></div>`}
      </main>
    </div>
    ${An()}
    ${es()}
  </div>`}function ms(){document.addEventListener("keydown",(a)=>{if((a.ctrlKey||a.metaKey)&&a.key.toLowerCase()==="k")a.preventDefault(),et(),ie.value=!ie.value;if(a.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName||""))a.preventDefault(),et(),ie.value=!0;if(a.key==="Escape")ie.value=!1}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(We.value==="system")document.documentElement.setAttribute("data-theme",window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})}function hs(){let a=F("/api/analytics/trend"),e=Y.value;if(!e)return M({lines:5});let t=e.nextAction,s=e.today||{day_num:1,tasks:[]},o=(s.tasks||[]).find((h)=>!h.completed),n=e.counters,i=Number(n?.today?.completed||0),r=Number(n?.today?.total||0),u=(a.value.data?.series||[]).slice(-7),d=window.__streak??null;return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div>
        <span class="kicker">Today · Day ${s.day_num} · ${De(s.day_num)}</span>
        <h1 style=${"font-size:24px"}>${s.focus||"Your study day"}</h1>
      </div>
      <div class="actions">
        <${m} variant="primary" icon="play" onClick=${()=>y(t?.kind==="complete"?"/plan":"/mission")}>${t?.kind==="complete"?"Review the plan":"Continue in Mission Control"}<//>
        <${m} icon="clock" onClick=${()=>y("/practice/exam")}>Exam center<//>
      </div>
    </div>
    ${t?l`<${g}><div class="spread"><div><span class="kicker">Next action</span><h3>${t.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${t.why||""}</p></div>${f({variant:t.blocked?"warning":"accent",children:t.kind||"next"})}</div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${t.durationMin?f({children:`${t.durationMin} min`}):null}${t.quota?.items?f({children:`${t.quota.items} items`}):null}${t.successCriteria?.[0]?l`<span class="xs muted">Done when: ${t.successCriteria[0]}</span>`:null}</div></${g}>`:null}

    <div class="grid-2">
      <${g} pad=${!1}>
        <div class="card-header"><div><span class="kicker">Today</span><h3>Day ${s.day_num} of 19</h3></div>
          <${f} variant="accent">${De(s.day_num)}</${f}></div>
        <div class="card-body stack">
          <div class="spread"><span class="muted small">${i}/${r} tasks complete</span><span class="muted small">${ne(s.tasks?.reduce?.((h,b)=>h+b.estimate_min,0)||0)} planned</span></div>
          <${J} value=${i} max=${Math.max(1,r)} variant=${i>=r?"success":""} />
          ${o?l`<button class="task-row" onClick=${()=>y("/mission")} aria-label=${"Open Mission Control for "+o.title}>
            <div style=${"flex:1;text-align:left"}><div class="task-title">${o.title}</div>
              <div class="xs muted">Next scheduled task · ${o.kind} · ${ne(o.estimate_min)}</div></div>
            ${x({name:"chevronRight",size:16})}
          </button>`:l`<${w} icon="check" title="Day complete" body="All of today's tasks are done. Rest is part of the plan." />`}
          ${e.resume?.openSessions?.length?l`<button class="banner info" onClick=${()=>y("/practice/session/"+e.resume.openSessions[0].id)} style=${"cursor:pointer"}>${x({name:"play",size:16})} Resume ${e.resume.openSessions[0].mode} session from earlier</button>`:null}
        </div>
      <//>

      <div class="grid-2">
        <${R} label=${"Accuracy (n="+n.attempts.total+")"} value=${n.attempts.accuracy===null?"—":n.attempts.accuracy} unit="%" icon="target" empty=${n.attempts.total===0} delta=${n.attempts.correct+" correct of "+n.attempts.total} />
        <${R} label="Tasks completed" value=${n.tasks.completed} unit=${"/ "+n.tasks.total} icon="check" />
        <${R} label="Due now" value=${(n.dueTopicsCount||0)+(n.vocabDue||0)} unit="items" icon="refresh" delta=${(n.dueTopicsCount||0)+" topics · "+(n.vocabDue||0)+" words"} />
        <${R} label="Mastered topics" value=${n.mastery?.mastered||0} unit="/ 26" icon="layers" />
      </div>
    </div>

    <div class="grid-3">
      <${g}>
        <span class="kicker">Due strip</span>
        <h3>Revision needs you</h3>
        <div class="stack" style=${"margin-top:8px"}>
          <button class="task-row" onClick=${()=>y("/revision")}><div style=${"flex:1;text-align:left"}><div class="task-title">${n.dueTopicsCount||0} topics due</div><div class="xs muted">Spaced revision queue</div></div>${x({name:"chevronRight",size:16})}</button>
          <button class="task-row" onClick=${()=>y("/revision/vocabulary?due=true")}><div style=${"flex:1;text-align:left"}><div class="task-title">${n.vocabDue||0} vocabulary words due</div><div class="xs muted">Flashcard retrieval</div></div>${x({name:"chevronRight",size:16})}</button>
        </div>
      <//>
      <${g}>
        <span class="kicker">Checkpoint radar</span><h3>Official mocks</h3>
        <div class="stack" style=${"margin-top:8px"}>
          ${(n.mocks||[]).map((h)=>l`<div class="spread"><span class="small">Day ${h.planned_day} (${N(h.test_date)})</span>
            ${h.total_score?l`<${f} variant="success">${h.total_score} · ${h.rw_score}R + ${h.math_score}M</${f}>`:l`<${f}>not taken</${f}>`}</div>`)}
          <${m} size="sm" onClick=${()=>y("/analytics/mocks")}>Record mock scores<//>
        </div>
      <//>
      <${g}>
        <span class="kicker">Consistency</span><h3>Last 7 active days</h3>
        ${a.value.loading?M({lines:2}):u.length===0?l`<${w} icon="chart" title="No attempts yet" body="Activity appears after your first practice session." />`:l`<div class="stack" style=${"gap:6px"}>${u.map((h)=>l`<div class="spread"><span class="xs muted">${h.date.slice(5)}</span><${J} value=${h.attempts} max=${Math.max(1,...u.map((b)=>b.attempts))} /></div>`)}</div>`}
      <//>
    </div>

    <${g}>
      <div class="spread"><div><span class="kicker">Campaign</span><h3>Targets</h3></div><${f} variant="accent">SAT 200–800 per section</${f}></div>
      <div class="grid-3" style=${"margin-top:8px"}>
        <${R} label="Total target" value=${e.settings.target_total} />
        <${R} label="R&W target" value=${e.settings.target_rw} />
        <${R} label="Math target" value=${e.settings.target_math} />
      </div>
    <//>
  </div>`}function fs({nextAction:a,onStart:e,onClose:t,onAbort:s,active:o}){let n=a;if(!n)return null;let i=Boolean(n.blocked),r=n.kind==="complete",c=!i&&!r&&!o,u=o&&!r,d=i?"Open gate":"Start block",h=i?"Blocked":r?"Day complete":"Next scheduled block",b=i?"warning":r?"success":"";return l`<div class=${["mission-card",i?"blocked":"",r?"complete":""].join(" ")}>
    <div class="mission-card-head">
      <div><span class="kicker">${h}</span></div>
      <${f} variant=${b}>${n.priorityClass||n.kind}</${f}>
    </div>
    <div class="mission-card-body">
      <h2 class="mission-card-title">${n.title}</h2>
      <p class="mission-card-why">${n.why}</p>
      <div class="mission-card-meta">
        ${n.durationMin?l`<${f}>${n.durationMin} min</${f}>`:null}
        ${n.quota?.items?l`<${f}>${n.quota.items} items</${f}>`:null}
      </div>
      ${n.successCriteria?.length?l`<div class="stack" style=${"gap:6px;margin-top:8px"}>
        <span class="xs" style=${"color:var(--muted)"}>Done when:</span>
        ${n.successCriteria.map((p)=>l`<div class="row" style=${"gap:6px;align-items:flex-start"}><span style=${"color:var(--ink-2)"}>&#10003;</span><div style=${"flex:1;min-width:0"}>${p}</div></div>`)}
      </div>`:null}
    </div>
    <div class="mission-card-actions">
      ${c?l`<${m} variant="primary" icon="play" onClick=${()=>e(n)}>${d}</${m}>`:null}
      ${u?l`<${m} variant="primary" icon="play" onClick=${()=>e(n)}>Resume block</${m}>`:null}
      ${o?l`<${m} variant="primary" icon="check" onClick=${()=>t(n)}>Close block</${m}>`:null}
      ${o?l`<${m} icon="stop" onClick=${()=>s(n)}>Stop block</${m}>`:null}
      ${n.fallback&&i?l`<${m} size="sm" onClick=${()=>e(n.fallback)}>${n.fallback.title}</${m}>`:null}
    </div>
    ${n.fallback&&i?l`<div class="mission-card-fallback">Fallback: ${n.fallback.why}</div>`:null}
  </div>`}function at(){let e=F("/api/mission").value;if(e.loading)return l`<div class="stack"><${w} icon="spin" title="Loading Mission Control…" /></div>`;if(e.error)return l`<div class="stack"><${w} icon="alertCircle" title="Mission Control unavailable" body=${e.error} /></div>`;let t=e.data||{},s=t.nextAction,o=t.dayProgress||{},n=s?Number(s.day):1,i=new Date(`${e.campaignStart||"2026-12-19"}T00:00:00Z`),r=new Date(i.getTime()+(n-1)*864e5).toISOString().slice(0,10),c=async(h)=>{try{await I("/api/blocks/start",{blockId:h.blockId})}catch(b){if(b.status!==409){C(b.message||"Could not start block.","err");return}}y(h.route||"/plan")},u=async(h)=>{let b=t.activeBlockId;if(!b)return;try{await I(`/api/blocks/${encodeURIComponent(b)}/close`,{status:"completed",successCriteria:h?.successCriteria||[]}),B("api:/api/mission"),B("api:/api/plan"),await ae(),C("Block closed — minutes and progress recorded.")}catch(p){C(p.message||"Could not close block.","err")}},d=async(h)=>{let b=t.activeBlockId;if(!b)return;try{await I(`/api/blocks/${encodeURIComponent(b)}/abort`,{reason:"Stopped by learner."}),B("api:/api/mission"),C("Block aborted.")}catch(p){C(p.message||"Could not abort block.","err")}};return l`<div class="mission-surface" role="main" aria-label="Mission Control">
    <div class="mission-day-header">
      <div>
        <span class="kicker">Mission Control · Day ${n} of 19</span>
        <div class="day-number">${De(n)} · ${N(r)}</div>
      </div>
      <div class="row" style=${"gap:6px"}>
        ${o.capacityMinutes?l`<${f}>${Math.round((o.minutesSpent||0)/o.capacityMinutes*100)}% of ${ne(o.capacityMinutes)}</${f}>`:null}
      </div>
    </div>

    ${s?l`<${fs} nextAction=${s} onStart=${c} onClose=${u} onAbort=${d} active=${Boolean(t.activeBlockId)} />`:l`<${w} icon="check" title="Day complete" body="All scheduled blocks are closed. Rest is part of the plan." />`}

    <div class="row" style=${"gap:10px;align-items:center"}>
      <div class="day-progress" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Day progress</span><span class="xs muted">${Number(o.closed||0)}/${Number(o.admitted||0)} blocks · ${ne(Number(o.minutesSpent||0))} spent</span></div>
        <${J} value=${o.admitted?Math.round((o.closed||0)/o.admitted*100):0} max=${100}
          variant=${o.admitted&&o.closed>=o.admitted?"success":""} />
      </div>
      <div class="mark-strip" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Study record</span></div>
        <button class="btn btn-sm btn-subtle" onClick=${()=>y("/ledger")}>Open the ledger →</button>
      </div>
    </div>
  </div>`}var Ma=k(null);function ys(){let a=F("/api/plan");if(a.value.loading)return M({lines:6});let e=a.value.data?.days||[],t=a.value.data?.nextAction,s=["Foundation","Checkpoint 1","Correction","Checkpoint 2","Consolidation","Taper"],o=(i)=>i.day_num<=7?"Foundation":i.day_num===8?"Checkpoint 1":i.day_num<=14?"Correction":i.day_num===15?"Checkpoint 2":i.day_num<=18?"Consolidation":"Taper",n=new Date().toISOString().slice(0,10);return l`<div class="stack">
    <div class="page-head">
      <div><span class="kicker">Campaign</span><h1 style=${"font-size:24px"}>The 19-day plan</h1>
      <p class="muted small" style=${"max-width:640px"}>A fixed arc: foundation, two official checkpoints, correction, consolidation, and a light final taper. Day details keep the tasks and IELTS missions in one place.</p></div>
      <${m} icon="refresh" onClick=${()=>B("api:/api/plan")}>Refresh<//>
    </div>
    ${t?l`<${g}><div class="spread"><div><span class="kicker">Next action</span><h3>${t.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${t.why||""}</p></div><${f} variant=${t.blocked?"warning":"accent"}>${t.kind||"next"}</${f}></div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${t.durationMin?f({children:`${t.durationMin} min`}):null}${t.quota?.items?f({children:`${t.quota.items} items`}):null}${t.kind!=="complete"?m({size:"sm",variant:"primary",icon:"play",children:"Open Mission Control",onClick:()=>y("/mission")}):null}</div></${g}>`:null}
    ${s.map((i)=>{let r=e.filter((c)=>o(c)===i);if(!r.length)return null;return l`<section key=${i}>
        <div class="section-head" style=${"position:sticky;top:56px;background:var(--canvas);padding:4px 0;z-index:5"}><h2>${i}</h2><span class="xs muted">${r.length} days</span></div>
        <div class="stack" style=${"gap:8px"}>
        ${r.map((c)=>{let u=c.date<n&&c.completedCount<c.taskCount;return l`<button class="card card-pad" style=${"cursor:pointer;display:flex;gap:16px;align-items:center;width:100%;text-align:left;font:inherit;color:inherit"}
          aria-label=${`${u?"Missed; ":""}Open day ${c.day_num}`} onClick=${()=>y("/plan/day/"+c.day_num)}>
          <div style=${"width:52px;flex:none"}><b class="num">${c.day_num}</b><div class="xs muted">${N(c.date)}</div></div>
          <div style=${"flex:1;min-width:0"}>
            <div class="row" style=${"gap:6px"}>${c.mock_number?f({variant:"warning",children:"Official checkpoint "+c.mock_number}):null}${c.day_num===todayDay?f({variant:"accent",children:"Today"}):null}${u?f({variant:"danger",children:"Missed"}):null}</div>
            <div class="small" style=${"margin-top:4px"}>${c.focus}</div>
            <div class="xs muted">${c.taskCount} tasks · ${c.completedCount}/${c.taskCount} done</div>
            <${J} value=${c.completedCount} max=${Math.max(1,c.taskCount)} />
          </div>
          ${x({name:"chevronRight",size:18})}
        </button>`})}
        </div>
      </section>`})}
    ${bs()}
  </div>`}function gs({n:a}){let e=F("/api/plan/day/"+a);if(e.value.loading)return M({lines:6});let t=e.value.data;if(!t)return w({title:"Day not found",body:"Days run from 1 to 19.",action:m({children:"Back to the plan",onClick:()=>y("/plan")})});let s=(i)=>{Ma.value=i},o=t.date<new Date().toISOString().slice(0,10),n=o&&t.tasks.some((i)=>!i.completed);return l`<div class="stack">
    <nav class="crumbs"><a href="/plan" onClick=${(i)=>{i.preventDefault(),y("/plan")}}>Plan</a><span class="sep">/</span><span>Day ${t.day_num}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${De(t.day_num)} · ${N(t.date)}</span><h1 style=${"font-size:24px"}>Day ${t.day_num}: ${t.focus}</h1>${n?f({variant:"danger",children:"Missed"}):null}</div>
      <div class="actions">
        <${m} size="sm" icon="chevronLeft" disabled=${t.day_num<=1} onClick=${()=>y("/plan/day/"+t.prevDay)}>Day ${t.prevDay}<//>
        <${m} size="sm" disabled=${!t.nextDay} onClick=${()=>y("/plan/day/"+t.nextDay)}>Day ${t.nextDay}<//>
      </div>
    </div>
    ${n?l`<p class="xs muted">This day's work stays on its scheduled date; the next day is unchanged.</p>`:null}
    <${g}>
      <div class="stack" style=${"gap:8px"}>
        ${t.tasks.map((i)=>Dn({task:i,dayPast:o,onOpen:()=>s(i)}))}
      </div>
    <//>
    ${bs()}
  </div>`}function Dn({task:a,dayPast:e,onOpen:t}){let s=$s(a.href),o=!a.completed&&e;return l`<div class=${["task-row",a.completed?"done":""].join(" ")}>
    <div style=${"flex:1;min-width:0"}>
      <button class="task-title" style=${"border:0;background:none;padding:0;color:inherit;text-align:left;font:inherit"} onClick=${t}>${a.title}</button>
      <div class="xs muted">${a.completed?"completed":a.kind} · ${ne(a.estimate_min)}${a.optional?" · optional":""}${o?" · missed":""}</div>
    </div>
    ${o?f({variant:"danger",children:"Missed"}):null}
    <button class="icon-btn" aria-label="Task details" onClick=${t}>${x({name:"info",size:16})}</button>
    <a class="icon-btn" href=${s} onClick=${(n)=>{n.preventDefault(),y(s)}} aria-label="Open task destination">${x({name:"external",size:16})}</a>
  </div>`}function $s(a){let e={"/mocks":"/analytics/mocks","/revision":"/revision","/practice":"/practice","/resources":"/resources","/ielts/assessments":"/ielts/assessments"};if(e[a])return e[a];if(a.startsWith("/vocabulary/day-"))return"/revision/vocabulary?day="+a.slice(16);if(a.startsWith("/mocks/day-"))return"/analytics/mocks";if(a.startsWith("/desmos/"))return"/sat/desmos/"+a.slice(8);let t=a.match(/^\/(math|reading)\/[^/]+\/([^/]+)\/(foundation|advanced)$/);if(t)return"/sat/topic/"+t[2]+"/"+t[3];if(a.startsWith("/ielts/mission/"))return"/ielts/mission/"+a.slice(15);return a.startsWith("/ielts")?a:"/"}function bs(){let a=Ma.value;return Xt({open:Boolean(a),title:a?.title||"",onClose:()=>Ma.value=null,children:a?l`<div class="stack">
      <p class="small">${a.description}</p>
      <div class="row">${f({children:a.kind})}${a.completed?f({variant:"success",children:"Completed"}):f({children:"Open"})}${ne(a.estimate_min)}</div>
      <${m} variant="primary" icon="external" onClick=${()=>{y($s(a.href)),Ma.value=null}}>Open<//>
    </div>`:null})}function ks(){let a=F("/api/sat/overview");if(a.value.loading)return M({lines:6});let e=a.value.data;return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">SAT Workspace</span><h1 style=${"font-size:24px"}>Digital SAT · your position</h1></div>
      <div class="actions"><${m} icon="square" onClick=${()=>y("/sat/math")}>Math topics<//><${m} icon="book" onClick=${()=>y("/sat/reading-writing")}>Reading & Writing<//></div>
    </div>
    <div class="grid-3">
      <${R} label="Topics" value=${e.topicCount} icon="layers" delta="26 across 4 domains each side" />
      <${R} label="Mastered" value=${Object.values(e.domains).filter((t)=>t.mastered).reduce((t,s)=>t+s.mastered,0)} icon="check" />
      <${R} label="Desmos lessons" value=${e.desmosCount} icon="chart" />
    </div>
    <${g}>
      <div class="spread"><div><span class="kicker">Mastery heat</span><h3>By domain</h3></div><${f} variant="accent">SAT sections 200–800</${f}></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        ${Object.entries(e.domains).map(([t,s])=>l`<div>
          <div class="spread"><span class="small">${t}</span><span class="xs muted">${s.started}/${s.total} started · ${s.mastered} mastered · ${s.attempts} attempts${s.accuracy!==null?" · "+s.accuracy+"%":""}</span></div>
          <${J} value=${s.started} max=${s.total} />
        </div>`)}
      </div>
    <//>
    ${e.resume.length?l`<${g}><span class="kicker">Lesson continuity</span><h3>Resume where you stopped</h3>
      <div class="stack" style=${"margin-top:8px"}>
        ${e.resume.map((t)=>l`<button class="task-row" onClick=${()=>y("/sat/topic/"+t.id+"/"+t.lessonsRead)}>
          <div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">Last read: ${t.lessonsRead} page</div></div>${x({name:"chevronRight",size:16})}</button>`)}
      </div><//>`:null}
    <div class="grid-2">
      <${g}><span class="kicker">Checkpoints</span><h3>Official Bluebook tests</h3>
        <div class="stack" style=${"margin-top:8px"}>${e.mocks.map((t)=>l`<div class="spread"><span class="small">Day ${t.planned_day} · ${N(t.test_date)}</span>${t.total_score?f({variant:"success",children:""+t.total_score+" ("+t.rw_score+" + "+t.math_score+")"}):f({children:"not taken"})}</div>`)}</div>
      <//>
      <${g}><span class="kicker">Mini-course</span><h3>Desmos calculator</h3>
        <p class="small muted">Nine short lessons on the tool you will actually use on test day.</p>
        <${m} onClick=${()=>y("/sat/desmos")}>Open the mini-course<//>
      <//>
    </div>
  </div>`}function st({subject:a}){let e=F("/api/sat/topics?subject="+a);if(e.value.loading)return M({lines:6});let t=e.value.data?.topics||[],s=a==="math"?"Math":"Reading & Writing",o=[...new Set(t.map((n)=>n.domain))];return l`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>${s}</span></nav>
    <div class="page-head"><div><span class="kicker">SAT curriculum</span><h1 style=${"font-size:24px"}>${s} topics</h1></div></div>
    ${o.map((n)=>l`<section key=${n}>
      <div class="section-head"><h2>${n}</h2><span class="xs muted">${t.filter((i)=>i.domain===n).length} topics</span></div>
      <div class="grid-3">
        ${t.filter((i)=>i.domain===n).map((i)=>l`
          <button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
            onClick=${()=>y("/sat/topic/"+i.id+"/foundation")}>
            <div class="spread"><b>${i.title}</b>${f({variant:sa[i.mastery?.status]||"",children:i.mastery?.status||"not-started"})}</div>
            <p class="xs muted" style=${"margin:0;flex:1"}>${i.summary}</p>
            <div class="row xs muted" style=${"gap:10px"}><span>${i.question_count} questions</span>${i.mastery?.attempts?l`<span>${i.mastery.correct}/${i.mastery.attempts} correct</span>`:null}</div>
            ${i.prerequisites?.length?l`<div class="row">${i.prerequisites.slice(0,2).map((r)=>f({children:"needs "+r.split("-")[0]}))}${i.prerequisites.length>2?f({children:"+"+(i.prerequisites.length-2)}):null}</div>`:null}
          </button>`)}
      </div>
    </section>`)}
    ${t.length===0?w({title:"No topics"}):null}
  </div>`}var tt=k("foundation");function _s({topicId:a,page:e}){tt.value=e||"foundation";let t=F("/api/sat/topic/"+a);if(t.value.loading)return M({lines:8});let s=t.value.data;if(!s?.topic)return w({title:"Topic not found",action:m({children:"Back to SAT",onClick:()=>y("/sat")})});let o=s.topic,n=s.lessons.find((i)=>i.page===tt.value)||s.lessons[0];return l`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href=${o.subject==="Math"?"/sat/math":"/sat/reading-writing"}>${o.subject}</a><span class="sep">/</span><span>${o.title}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${o.domain} · ${o.subject}</span><h1 style=${"font-size:24px"}>${o.title}</h1></div>
      <${Jt} tabs=${[{id:"foundation",label:"Foundation + Intermediate"},{id:"advanced",label:"Advanced + Complete Revision"}]} active=${tt.value} onSelect=${(i)=>y("/sat/topic/"+o.id+"/"+i)} />
    </div>
    <div style=${"display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:24px"}>
      <article class="lesson-body stack">
        ${(n?.content?.sections||[]).map((i,r)=>l`<section key=${r}>
          <h3>${i.heading}</h3>
          ${(i.paragraphs||[]).map((c,u)=>l`<p key=${u}>${c}</p>`)}
          ${i.list?l`<ul>${i.list.map((c,u)=>l`<li key=${u}><b>${c.lead}</b> — ${c.detail}</li>`)}</ul>`:null}
        </section>`)}
        ${n?.content?.example?l`<section>
          <h3>Worked example</h3>
          <pre>${n.content.example.prompt||""}\n${n.content.example.steps?.map((i)=>i.step+": "+i.detail).join(`
`)||n.content.example.reasoning||""}</pre>
          ${n.content.example.answer?l`<p><b>Answer:</b> <span class="mono">${n.content.example.answer}</span></p>`:null}
        </section>`:null}
        <hr class="divider" />
        <p class="xs muted">When this lesson is today's scheduled block, close it from Mission Control to record completion. Reading other lessons does not change the fixed sequence.</p>
      </article>
      <aside class="lesson-side stack">
        <${g}><span class="kicker">Status</span>
          <div class="row" style=${"margin-top:6px"}>${f({variant:sa[s.mastery?.status]||"",children:s.mastery?.status||"not-started"})}${s.mastery?.attempt_count?f({children:s.mastery.correct+"/"+s.mastery.attempt_count}):null}</div>
          <${m} size="sm" icon="brain" style=${"margin-top:10px"} onClick=${()=>y("/practice?topic="+o.id)}>Practice this topic<//>
        <//>
        ${s.related?.length?l`<${g}><span class="kicker">Prerequisites</span>
          <div class="stack" style=${"margin-top:8px;gap:6px"}>${s.related.map((i)=>l`<a class="small" href=${"/sat/topic/"+i.id+"/foundation"} onClick=${(r)=>{r.preventDefault(),y("/sat/topic/"+i.id+"/foundation")}}>${i.title}</a>`)}</div><//>`:null}
        <${g}><span class="kicker">Skills</span><div class="stack xs muted" style=${"margin-top:6px;gap:4px"}>${(o.skills||[]).map((i)=>l`<div>· ${i}</div>`)}</div><//>
      </aside>
    </div>
  </div>`}function xs(){let a=F("/api/sat/desmos");if(a.value.loading)return M({lines:5});let e=a.value.data?.lessons||[];return l`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>Desmos mini-course</span></nav>
    <div class="page-head"><div><span class="kicker">Tools</span><h1 style=${"font-size:24px"}>Desmos mini-course</h1></div></div>
    <div class="grid-3">
      ${e.map((t)=>l`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit"} onClick=${()=>y("/sat/desmos/"+t.id)}>
        <b>${t.title}</b><p class="xs muted" style=${"margin:6px 0 0"}>${t.body.slice(0,120)}…</p>
      </button>`)}
    </div>
  </div>`}function ws({id:a}){let e=F("/api/sat/desmos/"+a);if(e.value.loading)return M({lines:4});let t=e.value.data?.lesson;if(!t)return w({title:"Lesson not found",action:m({children:"Back to mini-course",onClick:()=>y("/sat/desmos")})});return l`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href="/sat/desmos">Desmos mini-course</a><span class="sep">/</span><span>${t.title}</span></nav>
    <${g}><span class="kicker">Lesson ${t.sort_order}</span><h2>${t.title}</h2><p>${t.body}</p>
      <${g} pad=${!0} style=${"background:var(--surface-2)"}><b class="small">Practice prompt</b><p class="small" style=${"margin:6px 0 0"}>${t.practice}</p><//>
    <//>
  </div>`}function Ss(){let a=F("/api/sat/progress");if(a.value.loading)return M({lines:6});let e=a.value.data;return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">SAT only</span><h1 style=${"font-size:24px"}>SAT progress</h1></div></div>
    <div class="grid-4">
      ${Object.entries(e.counts).map(([t,s])=>R({label:t,value:s,icon:"layers"}))}
    </div>
    <${g}><span class="kicker">Accuracy</span><h3>By domain and difficulty</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Domain</th><th>Difficulty</th><th>Attempts</th><th>Accuracy</th></tr></thead>
        <tbody>${e.domainDifficulty.map((t)=>l`<tr><td>${t.domain}</td><td>${t.difficulty}</td><td class="num">${t.attempts}</td><td>${t.accuracy===null?"—":""+t.accuracy+"% ("+t.attempts+")"}</td></tr>`)}</tbody></table></div>
    <//>
    <${g}><span class="kicker">Needs work</span><h3>Topics below 70% (3+ attempts)</h3>
      ${e.needingWork.length===0?w({icon:"check",title:"Nothing flagged yet",body:"Topics appear here once they have three or more attempts below 70%."}):l`<div class="stack" style=${"margin-top:8px;gap:6px"}>${e.needingWork.map((t)=>l`<button class="task-row" onClick=${()=>y("/sat/topic/"+t.id+"/foundation")}><div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">${t.correct}/${t.attempts} correct</div></div>${x({name:"chevronRight",size:16})}</button>`)}</div>`}
    <//>
  </div>`}var In=[{id:"rw",label:"Reading & Writing",questions:27,minutes:32},{id:"math",label:"Math",questions:22,minutes:35}],Ms=(a)=>{let e=new URLSearchParams(a),t=e.get("topic")||"",s=e.get("math")||"",o=e.get("reading")||"",n=e.get("subject")||"",i=e.get("difficulty")||"",r=["math","reading","rw","reading-writing"].includes(n.toLowerCase())?["math","rw"].includes(n.toLowerCase())?"Math":"Reading & Writing":["Math","Reading & Writing"].includes(n)?n:"",c=["Easy","Medium","Hard"].includes(i)?i:"";return{subject:r,difficulty:c,topics:t?[t]:s&&o?[s,o]:s?[s]:o?[o]:[]}},ia=Ms(location.search),Pa=k(!1),Ra=k(ia.topics),L=k({mode:"learning",subject:ia.subject,difficulty:ia.difficulty,topic:ia.topics.length===1?ia.topics[0]:"",size:10}),Cs=k(null),nt=k(!1);function Ps(){let a=F("/api/questions?limit=120"),e=location.search;if(Cs.value!==e){Cs.value=e;let o=Ms(e);Ra.value=o.topics,L.value={mode:"learning",subject:o.subject,difficulty:o.difficulty,topic:o.topics.length===1?o.topics[0]:"",size:10},Pa.value=!1}let t=async()=>{nt.value=!0;try{let o={};if(L.value.subject)o.subject=L.value.subject;if(L.value.difficulty)o.difficulty=L.value.difficulty;let n=Pa.value?[]:Ra.value;if(n.length===1)o.topic=n[0];else if(n.length>1)o.topics=n;let i=L.value.mode==="exam"?{mode:"exam",subject:L.value.subject==="Math"?"math":"rw"}:{mode:"learning",filters:o,size:Number(L.value.size)||10},r=await I("/api/practice/sessions",i);y("/practice/session/"+r.sessionId)}catch{C("Could not start the session","err")}nt.value=!1},s=a.value.data?.questions||[];return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Shared practice</span><h1 style=${"font-size:24px"}>Practice</h1>
        <p class="muted small" style=${"max-width:640px"}>Build a question set and keep it running in a server-side session — reloads resume. Learning mode reveals verdicts per question; the exam center hides everything until submit.</p></div>
    </div>
    ${Ra.value.length&&!Pa.value?l`<div class="banner info">${x({name:"info",size:16})}
      <span class="small">Linked filter: ${Ra.value.join(" + ")}. ${L.value.subject?"Subject: "+L.value.subject+".":""} ${L.value.difficulty?"Difficulty: "+L.value.difficulty+".":""}</span>
      <button class="btn btn-sm btn-subtle" onClick=${()=>Pa.value=!0}>Clear link filter</button></div>`:null}
    <${g}>
      <div class="spread"><div><span class="kicker">Session builder</span><h3>New set</h3></div>
        <${En} /></div>
      <div class="grid-3" style=${"margin-top:12px"}>
        <${X} options=${[{value:"",label:"Either subject"},{value:"Math",label:"Math"},{value:"Reading & Writing",label:"Reading & Writing"}]} value=${L.value.subject}
          onChange=${(o)=>L.value={...L.value,subject:o.target.value}} aria-label="Subject" />
        <${X} options=${[{value:"",label:"Any difficulty"},{value:"Easy",label:"Easy"},{value:"Medium",label:"Medium"},{value:"Hard",label:"Hard"}]} value=${L.value.difficulty}
          onChange=${(o)=>L.value={...L.value,difficulty:o.target.value}} aria-label="Difficulty" />
        <${O} type="number" min="1" max="40" value=${L.value.size} onInput=${(o)=>L.value={...L.value,size:o.target.value}} aria-label="Set size" />
      </div>
      ${L.value.mode==="exam"?l`<p class="xs muted" style=${"margin:12px 0 0"}>Examination mode uses the official module composition: 27 R&W questions in 32 minutes, or 22 Math questions in 35 minutes. The server holds the timer.</p>`:null}
      <div class="row" style=${"margin-top:12px"}>
        <${m} variant="primary" icon="play" loading=${nt.value} onClick=${t}>Start session<//>
        <${m} icon="clock" onClick=${()=>y("/practice/exam")}>Exam center<//>
      </div>
    <//>
    <div class="banner info">${x({name:"info",size:16})} Original SAT-style items authored for this application; they are not official College Board questions. ${s.length} items in the pool.</div>
    ${a.value.loading?M({lines:4}):null}
  </div>`}var En=()=>l`
  <div class="tabs" role="tablist">
    <button class="tab" role="tab" aria-selected=${String(L.value.mode==="learning")} onClick=${()=>L.value={...L.value,mode:"learning"}}>Learning</button>
    <button class="tab" role="tab" aria-selected=${String(L.value.mode==="exam")} onClick=${()=>L.value={...L.value,mode:"exam"}}>Examination</button>
  </div>`,oe=k({loading:!0,data:null,error:null}),le=k(0),he=k(""),G=k(null),Ve=k(null),He=k(!1),it=k("sure"),Ts="";function Rs({id:a}){if(oe.value.id!==a)oe.value={id:a,loading:!0,data:null,error:null},(async()=>{try{let d=await T("/api/practice/sessions/"+a);if(oe.value={id:a,loading:!1,data:d,error:null},le.value=Math.min(d.session.currentIndex,(d.questions||[]).length-1),!d.session.finishedAt)Ve.value=null}catch(d){oe.value={id:a,loading:!1,data:null,error:d?.message}}})();if(oe.value.loading)return M({lines:6});if(oe.value.error)return w({icon:"warn",title:"Session not found",action:m({children:"Back to practice",onClick:()=>y("/practice")})});let e=oe.value.data.session,t=oe.value.data.questions||[];if(e.finishedAt&&!Ve.value)return(async()=>{Ve.value=await I("/api/practice/sessions/"+a+"/finish",{})})(),l`<div class="stack">${xa()}<span class="muted small">Loading results…</span></div>`;if(Ve.value)return Ln(Ve.value,()=>y("/practice"));if(!t.length)return w({title:"Empty session",action:m({children:"New session",onClick:()=>y("/practice")})});let s=t[le.value];if(s){let d=`${a}:${s.id}`;if(Ts!==d)Ts=d,I(`/api/practice/sessions/${a}/shown`,{questionId:s.id}).catch(()=>{})}let o=e.mode==="exam",n=oe.value.data.answered?.length||0,i=(s.choices||[]).map((d,h)=>{let b=G.value&&!o?h===Number(G.value.correctAnswer)?"choice correct":he.value===String(h)?"choice wrong":"choice":"choice";return l`<button class=${b} aria-pressed=${he.value===String(h)}
      onClick=${()=>he.value=String(h)} disabled=${Boolean(G.value)}>
      <b class="num">${String.fromCharCode(65+h)}</b><span>${d}</span>
    </button>`}),r=async()=>{if(!he.value)return C("Select or enter an answer first","err");He.value=!0;try{let d=await I("/api/practice/sessions/"+a+"/attempt",{questionId:s.id,selectedAnswer:he.value,mode:e.mode,confidence:it.value});G.value=d;let h=await T("/api/practice/sessions/"+a);oe.value={id:a,loading:!1,data:h,error:null}}catch{}He.value=!1},c=()=>{if(G.value=null,he.value="",le.value<t.length-1)le.value=le.value+1},u=async()=>{He.value=!0;try{Ve.value=await I("/api/practice/sessions/"+a+"/finish",{})}catch{}He.value=!1};return l`<div class="stack" style=${"gap:16px"}>
    <div class="page-head">
      <div><span class="kicker">${o?"Examination":"Learning"} session</span><h1 style=${"font-size:24px"}>Question ${le.value+1} of ${t.length}</h1></div>
      <${m} icon="x" variant="ghost" onClick=${u} loading=${He.value}>End session<//>
    </div>
    <${J} value=${n} max=${t.length} />
    ${o&&e.exam?l`<div class="banner">${x({name:"clock",size:16})} Window closes ${new Date(e.exam.endsAt).toLocaleTimeString()} — the server clock is authoritative.</div>`:null}
    <${g} pad=${!0}>
      ${s.passage?l`<blockquote class="small muted" style=${"border-left:3px solid var(--line);padding-left:12px;margin:0 0 12px"}>${s.passage}</blockquote>`:null}
      <p style=${"font-weight:600"}>${s.stem}</p>
      ${s.questionType==="mcq"?l`<div class="stack" style=${"gap:8px;margin-top:12px"}>${i}</div>`:l`<${O} placeholder="Enter your answer (fractions like 7/2 accepted)" value=${he.value} onInput=${(d)=>he.value=d.target.value} disabled=${Boolean(G.value)} aria-label="Numeric answer" />`}
      ${!o?l`<div class="row" style=${"margin-top:12px"}>
        <${X} value=${it.value} options=${[{value:"sure",label:"Confident"},{value:"unsure",label:"Unsure"},{value:"guess",label:"Guessed"}]} onChange=${(d)=>it.value=d.target.value} aria-label="Confidence" />
      </div>`:null}
      <div class="row" style=${"margin-top:16px"}>
        ${G.value&&!o?l`<${m} variant="primary" icon="chevronRight" onClick=${c}>${le.value===t.length-1?"See summary":"Next question"}<//>`:l`<${m} variant="primary" icon="check" loading=${He.value} disabled=${Boolean(G.value)} onClick=${r}>Submit answer<//>`}
        ${G.value&&!o&&le.value===t.length-1?l`<${m} onClick=${u}>Finish session<//>`:null}
        ${!o&&s.hints?.length&&!G.value?l`<${m} icon="info" variant="ghost" onClick=${()=>C(s.hints[0])}>Hint<//>`:null}
      </div>
      ${G.value&&!o?l`<div class=${["banner",G.value.correct?"info":""].join(" ")} style=${"margin-top:16px"}>
        ${x({name:G.value.correct?"check":"warn",size:16})}
        <div><b>${G.value.correct?"Correct":"Incorrect — answer: "+G.value.correctAnswer}</b>
        <p class="xs" style=${"margin:4px 0 0"}>${G.value.explanation}</p></div>
      </div>`:null}
    <//>
    <div class="row">${t.map((d,h)=>l`<button class="flag-pill ${h===le.value?"flagged":""}" aria-label=${"Question "+(h+1)} onClick=${()=>{G.value=null,he.value="",le.value=h}}>${h+1}</button>`)}</div>
  </div>`}function Ln(a,e){let t=a.summary;return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Session complete</span><h1 style=${"font-size:24px"}>${t.correct}/${t.answered} correct${t.accuracy!==null?" · "+t.accuracy+"%":""}</h1></div>
      <div class="actions"><${m} variant="primary" onClick=${e}>Back to practice<//></div></div>
    <div class="grid-4">
      <${R} label="Answered" value=${t.answered} unit=${"/ "+t.questions} />
      <${R} label="Accuracy" value=${t.accuracy===null?"—":t.accuracy} unit="%" />
      <${R} label="Time on task" value=${ne(Math.round(t.totalSeconds/60))} />
      ${t.timing?l`<${R} label="Exam window" value=${t.timing.withinWindow?"within":"late"} />`:null}
    </div>
    ${a.questions?l`<${g}><span class="kicker">Review</span><h3>Per-question results</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>#</th><th>Answered</th><th>Correct</th><th>Right answer</th></tr></thead><tbody>
        ${a.questions.map((s,o)=>l`<tr><td class="num">${o+1}</td><td>${s.answered?s.selectedAnswer:"—"}</td><td>${s.answered?s.correct?"✓":"✗":"—"}</td><td class="mono">${s.answered?String(s.answer):"—"}</td></tr>`)}
      </tbody></table></div><//>`:null}
  </div>`}var ot=k(!1);function As(){let a=async(e)=>{ot.value=!0;try{let t=await I("/api/practice/sessions",{mode:"exam",subject:e});y("/practice/session/"+t.sessionId)}catch{}ot.value=!1};return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Examination center</span><h1 style=${"font-size:24px"}>Timed module simulator</h1>
      <p class="muted small" style=${"max-width:640px"}>Each module matches the official Digital SAT composition and timing. The server owns the clock: reloads resume with the remaining window, and results appear only after you submit.</p></div></div>
    <div class="grid-2">
      ${In.map((e)=>l`<${g}>
        <div class="spread"><div><span class="kicker">Digital SAT module</span><h3>${e.label}</h3></div><${f} variant="accent">${e.questions} q · ${e.minutes} min</${f}></div>
        <p class="small muted">Fixed composition drawn from the original item pool, shuffled. No reveals until submit; flag and return inside the runner.</p>
        <${m} variant="primary" icon="play" loading=${ot.value} onClick=${()=>a(e.id)}>Start ${e.label} module<//>
      <//>`)}
    </div>
    ${Y.value?.resume?.openSessions?.some((e)=>e.mode==="exam")?l`<${g}><span class="kicker">Resume</span><h3>An exam window is open</h3>
      <${m} onClick=${()=>y("/practice/session/"+Y.value.resume.openSessions.find((e)=>e.mode==="exam").id)}>Continue the running exam<//><//>`:null}
  </div>`}function Ds(){let a=W("revision-hub",async(s)=>{s.value={loading:!1,data:await T("/api/revision/queue"),error:null}});if(a.value.loading)return M({lines:6});let e=a.value.data,t=async(s,o)=>{pe();try{await I("/api/revision/"+s,{rating:o}),ve(),C("Topic rated "+o),B("revision-hub")}catch{me()}};return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Spaced repetition</span><h1 style=${"font-size:24px"}>Revision</h1>
      <p class="muted small" style=${"max-width:640px"}>Due topics and vocabulary in one hub. Ratings use the same three buttons as the calendar; intervals adapt (SM-2-lite).</p></div>
      <div class="actions"><${m} icon="letter" onClick=${()=>y("/revision/vocabulary?due=true")}>Vocabulary deck<//><${m} icon="warn" onClick=${()=>y("/revision/mistakes")}>Mistake library<//></div></div>
    <div class="grid-3">
      <${R} label="Topics due" value=${e.dueTopics.length} icon="refresh" />
      <${R} label="Words due" value=${e.vocabDue} icon="letter" />
      <${R} label="Upcoming topics" value=${e.upcomingTopics.length} icon="calendar" />
    </div>
    <${g}><span class="kicker">Due now</span><h3>Topic rating</h3>
      ${e.dueTopics.length===0?w({icon:"check",title:"Nothing due",body:"Complete lessons and attempts to enroll topics in the queue."}):l`<div class="stack" style=${"margin-top:8px;gap:10px"}>
        ${e.dueTopics.map((s)=>l`<div class="task-row">
          <div style=${"flex:1;min-width:0"}><div class="task-title">${s.title}</div><div class="xs muted">${s.subject} · ${s.domain} · interval ${s.interval_days}d</div></div>
          <div class="row">${f({variant:s.difficulty==="needs-work"?"danger":s.difficulty==="uncertain"?"warning":"",children:s.difficulty})}
            ${["known","unsure","missed"].map((o)=>m({size:"sm",variant:o==="known"?"primary":o==="missed"?"danger":"subtle",children:o==="known"?"Known":o==="unsure"?"Unsure":"Missed",onClick:()=>t(s.topic_id,o)}))}
          </div>
        </div>`)}
      </div>`}
    <//>
  </div>`}var E=k({q:"",day:"",status:"",due:new URLSearchParams(location.search).get("due")||"",page:1,pageSize:25}),Ge=k(null),Is=()=>`vocab:${E.value.q}:${E.value.day}:${E.value.status}:${E.value.due}:${E.value.page}:${E.value.pageSize}`,Ke=()=>B(Is());function Es(){let a=W(Is(),async(s)=>{let o=new URLSearchParams;if(E.value.q)o.set("q",E.value.q);if(E.value.day)o.set("day",E.value.day);if(E.value.status)o.set("status",E.value.status);if(E.value.due)o.set("due",E.value.due);o.set("page",String(E.value.page)),o.set("pageSize",String(E.value.pageSize)),s.value={loading:!1,data:await T("/api/revision/vocabulary?"+o),error:null}});if(a.value.loading)return M({lines:6});let e=a.value.data,t=async(s,o)=>{pe();try{let n=await I("/api/vocabulary/review",{id:s,rating:o});if(ve(),C("Next review in "+n.srs.intervalDays+"d (ease "+n.srs.ease+")"),Ge.value)Ge.value={...Ge.value,res:n.srs};Ke()}catch{me()}};return l`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Vocabulary</span></nav>
    <div class="page-head"><div><span class="kicker">380-word academic deck</span><h1 style=${"font-size:24px"}>Vocabulary</h1></div>
      <div class="actions">${e.items?.some((s)=>s.next_review&&s.next_review<=new Date().toISOString())?m({variant:"primary",icon:"refresh",children:"Flashcards: due set",onClick:()=>{Ge.value={list:e.items.filter((s)=>s.next_review&&s.next_review<=new Date().toISOString()),i:0,flipped:!1}}}):null}</div></div>
    <div class="row" style=${"gap:12px;align-items:end;flex-wrap:wrap"}>
      <${Yt} value=${E.value.q} onInput=${(s)=>{E.value={...E.value,q:s,page:1},Ke()}} placeholder="Search words, definitions, examples… (FTS)" style=${"min-width:260px;flex:1"} />
      <select class="select" style=${"max-width:140px"} value=${E.value.day} onChange=${(s)=>{E.value={...E.value,day:s.target.value,page:1},Ke()}} aria-label="Day filter">
        <option value="">Any day</option>${Array.from({length:19},(s,o)=>l`<option value=${String(o+1)}>Day ${o+1}</option>`)}
      </select>
      <select class="select" style=${"max-width:160px"} value=${E.value.status} onChange=${(s)=>{E.value={...E.value,status:s.target.value,page:1},Ke()}} aria-label="Status filter">
        <option value="">Any status</option><option value="new">New</option><option value="learned">Learned</option><option value="uncertain">Uncertain</option><option value="missed">Missed</option>
      </select>
      <${m} icon="refresh" variant=${E.value.due?"primary":"ghost"} onClick=${()=>{E.value={...E.value,due:E.value.due?"":"true",page:1},Ke()}}>Due only<//>
    </div>
    ${e.fts?l`<span class="xs muted">Search mode: ${e.fts}</span>`:null}
    ${Ge.value?qn(Ge,t):l`
    <${ue} columns=${[{key:"word",title:"Word",render:(s)=>l`<b>${s.word}</b>`},{key:"definition",title:"Definition"},{key:"day_num",title:"Day"},{key:"status",title:"Status",render:(s)=>f({variant:sa[s.status]||"",children:s.status})},{key:"next_review",title:"Next review",render:(s)=>l`<span class="xs muted">${s.next_review?N(s.next_review):"—"}</span>`},{key:"ease",title:"Ease",render:(s)=>l`<span class="num xs">${s.ease??2.5}</span>`}]} rows=${e.items} rowKey="id" empty=${w({title:"No words match",body:"Adjust the search or filters."})} />
    <${na} page=${e.page} pages=${e.pages} total=${e.total} onPage=${(s)=>{E.value={...E.value,page:s},Ke()}} />`}
  </div>`}function qn(a,e){let t=a.value,s=t.list[t.i];if(!s)return l`<div>${w({icon:"check",title:"Deck done",body:"All due words reviewed.",action:m({children:"Close",onClick:()=>a.value=null})})}</div>`;return l`<div class="stack" style=${"gap:12px"}>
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
  </div>`}var fe=k({mode:"",page:1,pageSize:25}),lt=k(null),Ls=()=>`mistakes:${fe.value.mode}:${fe.value.page}:${fe.value.pageSize}`,Bn=()=>B(Ls());function qs(){let a=W(Ls(),async(s)=>{let o=new URLSearchParams;if(fe.value.mode)o.set("mode",fe.value.mode);o.set("page",String(fe.value.page)),o.set("pageSize",String(fe.value.pageSize)),s.value={loading:!1,data:await T("/api/practice/mistakes?"+o),error:null}});if(a.value.loading)return M({lines:6});let e=a.value.data;return l`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Mistake library</span></nav>
    <div class="page-head"><div><span class="kicker">Wrong or low-confidence</span><h1 style=${"font-size:24px"}>Mistake library</h1></div>
      <div class="actions"><${m} variant="primary" icon="refresh" onClick=${async()=>{let s=(e.items||[]).filter((o)=>o.kind==="attempt").map((o)=>o.questionId);if(!s.length)return C("No question mistakes to re-quiz","err");try{let o=await I("/api/practice/sessions",{mode:"learning",questionIds:s.slice(0,40)});y("/practice/session/"+o.sessionId)}catch{}}}>Re-quiz these<//></div></div>
    ${e.total===0?w({icon:"check",title:"No mistakes recorded yet",body:"Wrong answers, unsure and guessed attempts, plus missed vocabulary will collect here."}):l`
    <${ue} columns=${[{key:"kind",title:"Type",render:(s)=>f({variant:s.kind==="attempt"?"danger":"warning",children:s.kind})},{key:"stem",title:"Item",render:(s)=>s.kind==="attempt"?l`<button class="small" style=${"text-align:left;cursor:pointer;font:inherit;border:0;background:none;color:var(--ink)"} onClick=${()=>lt.value=s}>${s.stem.slice(0,90)}…</button>`:l`<b>${s.word}</b> — ${s.definition.slice(0,80)}…`},{key:"chosen",title:"Chosen / status",render:(s)=>s.kind==="attempt"?l`<span class="mono xs">${s.selectedAnswer}</span>`:f({children:s.status})},{key:"topic",title:"Topic / mode",render:(s)=>l`<span class="xs muted">${s.kind==="attempt"?s.topicTitle+" · "+s.mode:"vocabulary"}</span>`},{key:"created",title:"When",render:(s)=>l`<span class="xs muted">${s.createdAt?N(s.createdAt):"—"}</span>`}]} rows=${e.items} rowKey=${(s)=>s.kind==="attempt"?"a"+s.attemptId:"v"+s.wordId} />
    <${na} page=${e.page} pages=${e.pages} total=${e.total} onPage=${(s)=>{fe.value={...fe.value,page:s},Bn()}} />`}
    ${lt.value?Nn(lt):null}
  </div>`}function Nn(a){let e=a.value,t=e.answerIndex!==void 0?e.answerIndex:"?";return l`<div class="drawer-scrim" onClick=${()=>a.value=null} role="presentation"></div>
  <aside class="drawer" role="dialog" aria-label="Question review">
    <div class="drawer-head"><h3>Question review</h3><button class="icon-btn" aria-label="Close" onClick=${()=>a.value=null}>${x({name:"x",size:16})}</button></div>
    <div class="drawer-body stack">
      <p class="small">${e.stem}</p>
      ${e.choices?.length?l`<div class="stack" style=${"gap:6px"}>${e.choices.map((s,o)=>l`<div class=${["choice",o===Number(t)?"correct":"",String(o)===e.selectedAnswer?"wrong":""].join(" ")} style=${"cursor:default"}><b class="num">${String.fromCharCode(65+o)}</b><span>${s}</span></div>`)}</div>`:l`<p><b>Correct answer:</b> <span class="mono">${t}</span> — you wrote <span class="mono">${e.selectedAnswer}</span></p>`}
      ${e.explanation?l`<div class="banner info">${x({name:"info",size:16})}${e.explanation}</div>`:null}
      <${m} icon="brain" onClick=${()=>y("/practice?topic="+e.topicId)}>Practice this topic<//>
    </div>
  </aside>`}function Bs(){let a=ee(!1),e=ee(""),t=ee(""),s=ee(""),o=ee(""),n=ee(""),i=ee(null),r=ee(""),c=ee(""),u=W("review-deviations",async(v)=>{v.value={loading:!1,data:await T("/api/review/deviations"),error:null}});if(u.value.loading)return l`<div class="stack"><${w} icon="spin" title="Loading deviation queue…" /></div>`;if(u.value.error)return l`<div class="stack"><${w} icon="alertCircle" title="Unable to load deviations" body=${u.value.error} /></div>`;let d=u.value.data&&u.value.data.deviations||[],h=()=>B("review-deviations"),b=async()=>{let v=String(e.value).trim(),S=String(t.value).trim(),_=String(s.value).trim();if(!v||!S||!_){C("What happened, cause, and correction rule are all required.","err");return}pe();try{await I("/api/evidence",{kind:"deviation",payload:{whatHappened:v,cause:S,correctionRule:_,topicId:o.value||null,questionId:n.value||null}}),ve(),a.value=!1,e.value="",t.value="",s.value="",o.value="",n.value="",C("Deviation logged — it clears after the exit rule is met (2 clean / 2 rungs)."),h()}catch{me()}},p=(v)=>{r.value="",c.value="",i.value=v,pe(),T(`/api/review/deviations/${v.id}/requiz`).then((S)=>{if(ve(),S.question)i.value={...v,question:S.question};else C("No re-quiz question available for this topic.","err"),i.value=null}).catch(()=>{me(),C("Re-quiz could not be loaded.","err"),i.value=null})},P=async()=>{let v=i.value;if(!v||!v.question)return;let S=String(r.value).trim();if(!S){C("Select an answer before submitting.","err");return}pe();try{let _=await I(`/api/review/deviations/${v.id}/answer`,{questionId:v.question.id,selectedAnswer:S});if(ve(),_.closed)C("Deviation closed — exit rule met (2 clean across 2 rungs)."),i.value=null,h();else C(`Re-quiz recorded (${_.lastResult}). Streak ${_.cleanStreak}/2, rung ${_.rung}.`),i.value=null,h()}catch(_){me(),c.value=_.message||"Re-quiz failed."}},j=d.length?l`<${ue} columns=${[{key:"questionStem",title:"Item",render:(v)=>l`<div><b>${(v.questionStem||v.topicTitle||"deviation").slice(0,120)}</b><div class="xs muted">${v.questionDifficulty?v.questionDifficulty+" · ":""}${v.topicTitle||""}</div></div>`},{key:"cause",title:"Cause",render:(v)=>l`<span class="xs">${v.cause||"—"}</span>`},{key:"rule",title:"Correction rule",render:(v)=>l`<span class="xs">${v.correctionRule||"—"}</span>`},{key:"rung",title:"Rung",render:(v)=>l`<span class="num xs">${v.rung}</span>`},{key:"streak",title:"Clean streak",render:(v)=>l`<span class="num xs">${v.cleanStreak} / 2</span>`},{key:"actions",title:"Next step",render:(v)=>m({size:"sm",variant:"primary",onClick:()=>p(v),children:v.cleanStreak>=1?"Re-quiz (rung 2)":"Re-quiz"})}]} rows=${d} rowKey="id" />`:null;return l`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Deviation Review</span></nav>
    <div class="page-head"><div><span class="kicker">Correction loop · blameless</span><h1 style=${"font-size:24px"}>Deviation Review</h1>
      <p class="small muted" style=${"max-width:720px"}>Wrong answers and guesses open a deviation here. Record cause + correction rule, then re-quiz on a hard item. Two clean solves across two rungs close it; a miss resets the streak.</p></div>
      <div class="actions">${m({variant:"primary",icon:"plus",onClick:()=>a.value=!0,children:"Log a deviation"})}</div></div>

    ${a.value?l`<div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">Log a deviation (blameless)</span><h3>What happened?</h3></div></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        <div class="field"><label>What happened?</label><span class="help">Describe the outcome factually, without blame.</span><textarea class="textarea" value=${e.value} onInput=${(v)=>e.value=v.target.value} rows=${2} /></div>
        <div class="field"><label>Cause</label><span class="help">What contributed to the mistake (e.g. time pressure, misread, rusty skill).</span><input class="input" value=${t.value} onInput=${(v)=>t.value=v.target.value} /></div>
        <div class="field"><label>Correction rule</label><span class="help">One sentence you will apply next time.</span><input class="input" value=${s.value} onInput=${(v)=>s.value=v.target.value} /></div>
        <div class="field"><label>Topic (optional)</label><input class="input" value=${o.value} onInput=${(v)=>o.value=v.target.value} placeholder="e.g. linear-equations" /></div>
        <div class="field"><label>Question (optional)</label><input class="input" value=${n.value} onInput=${(v)=>n.value=v.target.value} placeholder="question id" /></div>
      </div>
      <div class="row" style=${"margin-top:12px;gap:8px"}>
        ${m({onClick:()=>a.value=!1,children:"Cancel"})}
        ${m({variant:"primary",onClick:b,disabled:!(e.value&&t.value&&s.value),children:"Log deviation"})}
      </div>
    </div>`:null}

    ${d.length===0?w({icon:"check",title:"Deviation queue is empty",body:"All corrections have met the exit rule. New wrong or guessed answers open deviations here."}):j}
    ${i.value?zn(i.value,r,P,()=>i.value=null,c.value):null}
  </div>`}function zn(a,e,t,s,o){let n=a.question,i=(c)=>{e.value=String(c)},r=n.choices?.length?n.choices.map((c,u)=>m({size:"sm",variant:e.value===String(u)?"primary":"subtle",onClick:()=>i(u),children:l`<b class="num">${String.fromCharCode(65+u)}</b> <span>${c}</span>`})):null;return l`<div class="overlay-scrim" role="presentation" onClick=${s}></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Re-quiz" style=${"width:min(560px,92vw)"}>
    <div class="drawer-head"><h3>Re-quiz · ${a.topicTitle||a.topicId}</h3><button class="icon-btn" aria-label="Close" onClick=${s}>${String.fromCharCode(215)}</button></div>
    <div class="drawer-body stack" style=${"gap:12px"}>
      <p class="small muted">Rung ${a.rung} · clean streak ${a.cleanStreak} / 2</p>
      <p>${n.stem}</p>
      ${r?l`<div class="stack" style=${"gap:8px"}>${r}</div>`:l`<div class="field"><label>Your answer</label><input class="input" value=${e.value} onInput=${(c)=>e.value=c.target.value} /></div>`}
      ${o?l`<span class="error" role="alert">${o}</span>`:null}
    </div>
    <div class="drawer-foot row" style=${"justify-content:flex-end;gap:8px"}>
      <button class="btn btn-subtle" onClick=${s}>Cancel</button>
      <button class="btn btn-primary" onClick=${t} disabled=${!e.value}>Submit</button>
    </div>
  </aside>`}function Ns({day:a}){let e=Number(a),t=W(`gate-ceremony-${e}`,async(h)=>{h.value={loading:!1,data:await T(`/api/gates/${e}`),error:null}});if(t.value.loading)return l`<div class="stack"><${w} icon="spin" title="Loading gate ceremony…" /></div>`;if(t.value.error)return l`<div class="stack"><${w} icon="alertCircle" title="Gate ceremony unavailable" body=${t.value.error} /></div>`;let s=t.value.data||{},o=s.gateRun,n=Boolean(s.passed),i=s.band||"—",r=Boolean(o),c=r?"Checkpoint score · "+N(o.created_at):"No score recorded yet",u=r?"Outcome context":"Record checkpoint evidence",d=!r?l`<p class="small muted">A score is optional progress evidence. Recording it does not block or rearrange today's scheduled work.</p>
    <div class="row" style=${"gap:8px"}>
      ${m({variant:"primary",onClick:()=>y("/analytics/mocks"),children:"Record score in Mocks"})}
      ${m({onClick:()=>y("/mission"),children:"Back to Mission Control"})}
    </div>`:null;return l`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/mission">Mission Control</a><span class="sep">/</span><span>Gate · Day ${e}</span></nav>
    <div class="page-head"><div><span class="kicker">Checkpoint</span><h1 style=${"font-size:24px"}>Day ${e} checkpoint</h1></div></div>

    <div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">${c}</span><h3>${u}</h3></div></div>
      ${d}
      ${r?l`
        <div class="grid-3" style=${"margin-top:10px"}>
          <${R} label="Total" value=${o.total_score} icon="target" /><${R} label="R&W" value=${o.rw_score} icon="target" /><${R} label="Math" value=${o.math_score} icon="target" /><${R} label="Source" value=${o.source||"—"} icon="info" />
        </div>
        <div class="row" style=${"gap:10px;align-items:center;margin-top:12px"}>
          ${f({variant:n?"success":"danger",children:n?"Passed · "+i:"Below band · "+i})}
          <span class="xs muted">Band thresholds come from the versioned policy pack.</span>
        </div>
        <div class="stack" style=${"margin-top:12px"}>
          <p class="small muted">This result is recorded for progress review. The campaign dates, daily blocks, quotas, and checkpoints remain fixed.</p>
        </div>
        <div class="actions" style=${"margin-top:14px"}>
          ${m({onClick:()=>y("/mission"),children:"Back to Mission Control"})}
        </div>`:null}
    </div>
  </div>`}var oa=(a,e)=>a===null||a===void 0?e:a,rt=[["listening","Listening"],["academic-reading","Academic Reading"],["writing-task-1","Writing Task 1"],["writing-task-2","Writing Task 2"],["speaking","Speaking"]],On={listening:{module:"listening"},"academic-reading":{module:"reading"},"writing-task-1":{module:"writing",titlePrefix:"Task 1"},"writing-task-2":{module:"writing",titlePrefix:"Task 2"},speaking:{module:"speaking"}};function Os(){let a=W("ielts-overview",async(t)=>{t.value={loading:!1,data:await T("/api/ielts/overview")}});if(a.value.loading)return M({lines:6});let e=a.value.data;return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS Academic Workspace</span><h1 style=${"font-size:24px"}>IELTS position</h1></div>
      <div class="actions"><${m} icon="pen" onClick=${()=>y("/ielts/assessments")}>Assessments<//><${m} icon="layers" onClick=${()=>y("/ielts/progress")}>Progress<//></div></div>
    <div class="banner">${x({name:"info",size:16})} ${e.boundary}</div>
    <div class="grid-3">
      ${e.modules.map((t)=>l`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
        onClick=${()=>y("/ielts/"+t.module)}>
        <div class="spread"><b>${rt.find((s)=>s[0]===t.module)?.[1]||t.module}</b>${t.latestBand!==null&&t.latestBand!==void 0?f({variant:"accent",children:"band "+t.latestBand}):f({children:"no band yet"})}</div>
        <div class="xs muted">${t.assessmentsLogged} assessments logged${t.bandsTotal?" · "+t.bandsTotal+" bands":""}</div>
        ${x({name:"chevronRight",size:16})}
      </button>`)}
    </div>
    <${g}><span class="kicker">Fixed mission timeline</span><h3>IELTS missions inside the 19-day plan</h3>
      <div class="stack" style=${"margin-top:8px;gap:6px"}>
        ${e.missions.map((t)=>l`<button class="task-row ${t.completed?"done":""}" onClick=${()=>y("/ielts/mission/"+t.id)} aria-label=${`Open ${t.title}`}>
          <div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">Day ${t.day} · ${t.minutes} min${t.kind&&t.kind!=="ielts"?" · "+t.kind:""}${t.completed?" · completed":""}</div></div>
          ${t.completed?f({variant:"success",children:"Done"}):x({name:"chevronRight",size:16})}
        </button>`)}
      </div>
    <//>
  </div>`}function js({module:a}){let e=rt.find((r)=>r[0]===a)?.[1];if(!e)return w({title:"Module not found",action:m({children:"Back to IELTS",onClick:()=>y("/ielts")})});let t=W("ielts-statics",async(r)=>{r.value={loading:!1,data:await T("/api/ielts/statics")}});if(t.value.loading)return M({lines:6});let s=t.value.data,o=On[a],n=o?(s.lessons||[]).filter((r)=>r.module===o.module&&(!o.titlePrefix||String(r.title||"").startsWith(o.titlePrefix))):[],i=(s.actions||[]).filter((r)=>r.pillarId===a);return l`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${e}</span></nav>
    <div class="page-head"><div><span class="kicker">IELTS module</span><h1 style=${"font-size:24px"}>${e}</h1></div>
      <${m} icon="pen" onClick=${()=>y("/ielts/assessments")}>Log an assessment<//></div>
    ${n.length?l`<${g}><span class="kicker">Lessons</span><h3>${n.length} lesson${n.length===1?"":"s"}</h3>
      <div class="stack" style=${"margin-top:8px;gap:12px"}>${n.map((r,c)=>l`<section key=${c}>
        <h4>${r.title}</h4>
        <p class="small">${r.principle}</p>
        <div class="banner info" style=${"margin:8px 0"}><b class="xs">Worked example</b><div class="small">${r.example}</div></div>
        ${r.checklist?.length?l`<ul class="small muted" style=${"margin:6px 0 0"}>${r.checklist.map((u,d)=>l`<li key=${d}>${u}</li>`)}</ul>`:null}
        ${r.timeGuidance?l`<div class="xs muted" style=${"margin-top:6px"}>Time: ${r.timeGuidance}</div>`:null}
      </section>`)}</div>
    <//>`:null}
    <${g}><span class="kicker">Pillar actions</span><h3>Practice actions for this module</h3>
      ${i.length===0?l`<p class="small muted">No practice actions are mapped to this module yet.</p>`:l`<div class="stack" style=${"margin-top:8px;gap:6px"}>${i.map((r)=>l`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${r.title}</div><div class="xs muted">${r.learningIntent||r.kind||"practice"}${r.decision?" · "+r.decision:""}</div></div></div>`)}</div>`}
    <//>
  </div>`}function Ws({id:a}){let e=a.match(/^(?:day-)?(\d+)$/),t=e?"day:"+e[1]:"id:"+a,s=F(e?"/api/ielts/overview":"/api/ielts/missions/"+encodeURIComponent(a));if(s.value.loading)return M({lines:4});if(s.value.error)return w({title:"Mission unavailable",body:s.value.error,action:m({children:"Back to IELTS",onClick:()=>y("/ielts")})});let o=[],n="IELTS mission";if(e){if(o=(s.value.data?.missions||[]).filter((r)=>String(r.day)===e[1]),n=`Day ${e[1]} IELTS mission`,!o.length)return w({title:"No mission on this day",body:"No fixed IELTS mission is scheduled for that day.",action:m({children:"Back to IELTS",onClick:()=>y("/ielts")})})}else{let i=s.value.data?.mission;if(!i)return w({title:"Mission not found",body:`No IELTS mission with id "${a}".`,action:m({children:"Back to IELTS",onClick:()=>y("/ielts")})});o=[i],n=i.title}return l`<div class="stack">
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${o[0]?.day?"Day "+o[0].day:a}</span></nav>
    <div class="page-head"><div><span class="kicker">Fixed mission</span><h1 style=${"font-size:24px"}>${n}</h1></div></div>
    ${o.map((i)=>l`<${g} key=${i.id}>
      <div class="spread"><h3>${i.title}</h3>${i.completed?f({variant:"success",children:"completed"}):f({children:"open"})}</div>
      <p class="small">${i.description}</p>
      <div class="row xs muted" style=${"gap:12px"}><span>Day ${i.day}</span><span>${i.minutes} min</span>${i.kind&&i.kind!=="ielts"?f({children:i.kind}):null}</div>
      ${i.actions?.length?l`<${g} pad=${!0} style=${"background:var(--surface-2);margin-top:10px"}><span class="kicker">Actions</span>
        <div class="stack" style=${"margin-top:6px;gap:6px"}>${i.actions.map((r)=>l`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${r.title}</div><div class="xs muted">${r.learningIntent||""}</div></div></div>`)}</div>
      <//>`:i.actionIds?l`<div class="xs muted" style=${"margin-top:8px"}>${i.actionIds.length} action${i.actionIds.length===1?"":"s"} scheduled for this mission.</div>`:null}
      ${i.resources?.length?l`<${g} pad=${!0} style=${"background:var(--surface-2);margin-top:10px"}><span class="kicker">Practice links</span>
        <div class="stack" style=${"margin-top:6px;gap:6px"}>${i.resources.map((r)=>l`<a class="small" href=${r.url} target="_blank" rel="noopener noreferrer">${r.name} ↗</a>`)}</div>
        <p class="xs muted" style=${"margin:8px 0 0"}>Practice stays on the provider's site; Rainforce stores no IELTS audio, transcripts, or writing responses.</p>
      <//>`:null}
      <div class="row" style=${"gap:10px;margin-top:10px"}>
        ${i.kind==="ielts-mock"?m({variant:"primary",icon:"pen",children:"Record full-mock scores",onClick:()=>y("/ielts/assessments?new=full-mock")}):i.kind==="ielts-review"?m({variant:"primary",icon:"pen",children:"Record mock scores",onClick:()=>y("/ielts/assessments")}):null}
        <${m} icon="calendar" onClick=${()=>y("/plan/day/"+i.day)}>Day tasks<//>
      </div>
    <//>`)}
  </div>`}var Ie=k(null),zs=k(null);function Fs(){let a=W("ielts-assessments",async(i)=>{i.value={loading:!1,data:await T("/api/ielts/assessments")}}),e=()=>B("ielts-assessments"),s=new URLSearchParams(location.search).get("new");if(s&&zs.value!==s)zs.value=s,Ie.value={type:s,date:"",scores:[],completionState:"completed"};if(a.value.loading)return M({lines:6});let o=a.value.data?.assessments||[],n=async(i)=>{if(!confirm("Delete this assessment record? This cannot be undone."))return;await ss("/api/ielts/assessments/"+i),C("Assessment deleted"),e()};return l`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Score tracker · manual entry</span><h1 style=${"font-size:24px"}>IELTS assessments</h1>
      <p class="muted small" style=${"max-width:640px"}>Bands are entered by hand from a teacher or a scored practice test — Rainforce never auto-scores essays or speech. Full mocks carry five component bands.</p></div>
      <div class="actions"><${m} variant="primary" icon="plus" onClick=${()=>Ie.value={date:"",type:"listening",scores:[]}}>New assessment<//></div></div>
    ${o.length===0?w({icon:"pen",title:"No assessments yet",body:"Log your first scored practice to start the band history.",action:m({variant:"primary",children:"Add assessment",onClick:()=>Ie.value={date:"",type:"listening",scores:[]}})}):l`
    <${ue} columns=${[{key:"assessmentDate",title:"Date",render:(i)=>N(i.assessmentDate)},{key:"type",title:"Type",render:(i)=>f({children:i.type})},{key:"title",title:"Title / provider",render:(i)=>l`<span class="small">${i.title||"—"}<span class="xs muted"> · ${i.provider||""}</span></span>`},{key:"bands",title:"Bands (0–9)",render:(i)=>l`<span class="num">${(i.scores||[]).map((r)=>r.component.split("-")[0]+" "+r.band).join(" · ")||"planned"}</span>`},{key:"completionState",title:"State",render:(i)=>f({variant:i.completionState==="completed"?"success":i.completionState==="planned"?"":"accent",children:i.completionState})},{key:"actions",title:"",render:(i)=>l`<div class="row"><button class="icon-btn" aria-label="Edit" onClick=${()=>Ie.value=i}>${x({name:"edit",size:14})}</button><button class="icon-btn" aria-label="Delete" onClick=${()=>n(i.id)}>${x({name:"trash",size:14})}</button></div>`}]} rows=${o} rowKey="id" />`}
    ${Ie.value?Hn(Ie,()=>{Ie.value=null,e()}):null}
  </div>`}var jn=[{value:"listening",label:"Listening"},{value:"academic-reading",label:"Academic Reading"},{value:"writing-task-1",label:"Writing Task 1"},{value:"writing-task-2",label:"Writing Task 2"},{value:"speaking",label:"Speaking"},{value:"full-mock",label:"Full mock (5 components)"}],Wn=[{id:"listening",label:"Listening",raw:!0},{id:"academic-reading",label:"Academic Reading",raw:!0},{id:"writing",label:"Writing"},{id:"speaking",label:"Speaking"},{id:"overall",label:"Overall"}],Fn={"writing-task-1":[{value:"task-achievement",label:"Task Achievement"},{value:"coherence-cohesion",label:"Coherence & Cohesion"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"}],"writing-task-2":[{value:"task-response",label:"Task Response"},{value:"coherence-cohesion",label:"Coherence & Cohesion"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"}],speaking:[{value:"fluency-coherence",label:"Fluency & Coherence"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"},{value:"pronunciation",label:"Pronunciation"}]},Un=(a)=>a===""||a===null||a===void 0||Number.isFinite(Number(a))&&Number(a)>=0&&Number(a)<=9&&Number(a)*2===Math.round(Number(a)*2);function Vn(a){let e={};for(let t of a?.scores||[])e[t.component]={band:t.band??"",rawCorrect:t.rawCorrect??"",rawTotal:t.rawTotal??"",criteria:Object.fromEntries((t.criteria||[]).map((s)=>[s.criterion,s.band??""]))};return{date:a?.assessmentDate||"",type:a?.type||"listening",completionState:a?.completionState||"completed",title:a?.title||"",provider:a?.provider||"",sourceRef:a?.sourceRef||"",evaluator:a?.evaluator||"",durationMin:a?.durationMin??"",feedback:a?.feedback||"",scores:e}}var Ee=k(null);function Hn(a,e){let t=a.value,s=!t.id,o=t.id||"new";if(Ee.value===null||Ee.value._id!==o||s&&t.type&&Ee.value._type!==t.type)Ee.value={...Vn(t),_id:o,_type:t.type};let n=Ee,i=n.value.type,r=i==="full-mock",c=r?Wn:[{id:i,label:rt.find((v)=>v[0]===i)?.[1]||i,raw:i==="listening"||i==="academic-reading"}],u=!r?Fn[i]||[]:[],d=c.filter((v)=>n.value.scores[v.id]?.band===""||n.value.scores[v.id]?.band===null||n.value.scores[v.id]?.band===void 0||!Un(n.value.scores[v.id]?.band)),h=n.value.completionState==="planned",b=h||d.length===0,p=(v,S)=>n.value={...n.value,scores:{...n.value.scores,[v]:{...n.value.scores[v],...S}}},P=(v,S,_)=>{let A=n.value.scores[v]||{};p(v,{criteria:{...A.criteria||{},[S]:_}})},j=async()=>{if(!h&&d.length)return;let v=[];for(let _ of c){let A=n.value.scores[_.id];if(!A||A.band===""||A.band===null||A.band===void 0)continue;let q={component:_.id,band:Number(A.band)};if(_.raw){if(A.rawCorrect!==""&&A.rawCorrect!==null&&A.rawCorrect!==void 0)q.rawCorrect=Number(A.rawCorrect);if(A.rawTotal!==""&&A.rawTotal!==null&&A.rawTotal!==void 0)q.rawTotal=Number(A.rawTotal)}if(u.length&&(A.criteria||{})){let Le=Object.entries(A.criteria).filter(([,ge])=>ge!==""&&ge!==null&&ge!==void 0).map(([ge,ra])=>({criterion:ge,band:Number(ra)}));if(Le.length)q.criteria=Le}v.push(q)}let S={assessmentDate:n.value.date,type:i,completionState:n.value.completionState,title:n.value.title||null,provider:n.value.provider||null,sourceRef:n.value.sourceRef||null,evaluator:n.value.evaluator||null,feedback:n.value.feedback||null,durationMin:n.value.durationMin===""||n.value.durationMin===null||n.value.durationMin===void 0?null:Number(n.value.durationMin),scores:v};try{if(s)await I("/api/ielts/assessments",S);else await ts("/api/ielts/assessments/"+t.id,S);Ee.value=null,C(s?"Assessment recorded":"Assessment updated"),e()}catch{}};return wa({open:!0,title:s?"New IELTS assessment":"Edit: "+(t.title||t.type),width:"min(720px, 95vw)",onClose:()=>{a.value=null,Ee.value=null},children:l`<div class="stack" style=${"gap:10px"}>
      <div class="grid-2">
        <${U} label="Assessment date"><${O} type="date" value=${n.value.date} onInput=${(v)=>n.value={...n.value,date:v.target.value}} /><//>
        <${U} label="Type"><${X} options=${jn} value=${i} disabled=${!s} onChange=${(v)=>{n.value={...n.value,type:v.target.value,_type:v.target.value,scores:{}}}} /><//>
      </div>
      <div class="grid-3">
        <${U} label="Status"><${X} options=${[{value:"planned",label:"Planned"},{value:"completed",label:"Completed"},{value:"reviewed",label:"Reviewed"}]} value=${n.value.completionState} onChange=${(v)=>n.value={...n.value,completionState:v.target.value}} /><//>
        <${U} label="Duration (min)"><${O} type="number" min="1" max="600" value=${oa(n.value.durationMin,"")} onInput=${(v)=>n.value={...n.value,durationMin:v.target.value}} /><//>
        <${U} label="Evaluator"><${O} value=${n.value.evaluator} onInput=${(v)=>n.value={...n.value,evaluator:v.target.value}} /><//>
      </div>
      <div class="grid-2">
        <${U} label="Title"><${O} value=${n.value.title} onInput=${(v)=>n.value={...n.value,title:v.target.value}} /><//>
        <${U} label="Provider"><${O} value=${n.value.provider} onInput=${(v)=>n.value={...n.value,provider:v.target.value}} /><//>
      </div>
      <div class="grid-2">
        <${U} label="Source reference"><${O} value=${n.value.sourceRef} onInput=${(v)=>n.value={...n.value,sourceRef:v.target.value}} /><//>
        <${U} label="Feedback"><${O} value=${n.value.feedback} onInput=${(v)=>n.value={...n.value,feedback:v.target.value}} /><//>
      </div>
      ${!h?l`<div>
        <span class="kicker">Component bands (0–9, half steps)</span>
        ${r?l`<p class="xs muted" style=${"margin:2px 0 6px"}>A full mock requires all five component bands — Listening, Academic Reading, Writing, Speaking, and Overall.</p>`:null}
        <div class="stack" style=${"gap:8px"}>
          ${c.map((v)=>{let S=n.value.scores[v.id]||{};return l`<div class="grid-3" key=${v.id} style=${"align-items:end;gap:8px"}>
              <${U} label=${v.label}><${O} type="number" step="0.5" min="0" max="9" value=${oa(S.band,"")} onInput=${(_)=>p(v.id,{band:_.target.value})} /><//>
              ${v.raw?l`<${U} label="Raw correct"><${O} type="number" min="0" value=${oa(S.rawCorrect,"")} onInput=${(_)=>p(v.id,{rawCorrect:_.target.value})} /><//>`:null}
              ${v.raw?l`<${U} label="Raw total"><${O} type="number" min="1" value=${oa(S.rawTotal,"")} onInput=${(_)=>p(v.id,{rawTotal:_.target.value})} /><//>`:null}
            </div>`})}
        </div>
        ${!r&&u.length?l`<div style=${"margin-top:8px"}>
          <span class="kicker">Criteria (optional)</span>
          <div class="grid-2" style=${"margin-top:4px"}>
            ${u.map((v)=>l`<${U} label=${v.label} key=${v.value}><${O} type="number" step="0.5" min="0" max="9" value=${oa((n.value.scores[i]?.criteria||{})[v.value],"")} onInput=${(S)=>P(i,v.value,S.target.value)} /><//>`)}
          </div>
        </div>`:null}
        ${d.length&&!h?l`<p class="error small" role="alert">${d.length} component${d.length===1?"":"s"} still need${d.length===1?"s":""} a band: ${d.map((v)=>v.label).join(", ")}.</p>`:null}
      </div>`:l`<div class="banner info">${x({name:"info",size:16})} Planned activities carry no bands; scores can be added when the activity is completed.</div>`}
    </div>`,footer:[m({variant:"ghost",children:"Cancel",onClick:()=>a.value=null}),m({variant:"primary",disabled:!b,children:s?"Record":"Save",onClick:j})]})}function Us(){let a=W("ielts-progress",async(t)=>{t.value={loading:!1,data:await T("/api/ielts/progress")}});if(a.value.loading)return M({lines:6});let e=a.value.data;return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS only</span><h1 style=${"font-size:24px"}>Band history</h1></div>
      <${f} variant="accent">IELTS 0–9 half bands</${f}></div>
    ${e.n===0?w({icon:"chart",title:"No assessments yet",body:"Band trends appear after your first logged assessment."}):l`<div class="grid-2">
      ${Object.entries(e.series).filter(([,t])=>t.length).map(([t,s])=>l`<${g}>
        <span class="kicker">${t}</span><h3>Band over time</h3>
        ${_e({series:[s.map((o)=>o.band)],labels:s.map((o)=>o.date.slice(5))})}
        <div class="xs muted">Latest: <b class="num">${s[s.length-1].band}</b> over ${s.length} assessments</div>
      <//>`)}
    </div>`}
  </div>`}var ct=(a,e)=>a===null||a===void 0?e:a;function Vs(){let a=W("analytics-main",async(r)=>{let[c,u,d,h,b]=await Promise.all([T("/api/analytics/summary"),T("/api/analytics/trend"),T("/api/analytics/domains"),T("/api/analytics/weakness"),T("/api/analytics/pace")]);r.value={loading:!1,data:{summary:c,trend:u,domains:d,weakness:h,pace:b}}});if(a.value.loading)return M({lines:8});let{summary:e,trend:t,domains:s,weakness:o,pace:n}=a.value.data,i=e.attempts.total>0;return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Measured, honestly</span><h1 style=${"font-size:24px"}>Analytics</h1></div>
      <div class="actions"><${m} icon="clock" onClick=${()=>y("/analytics/mocks")}>Mocks & bands<//><${m} icon="list" onClick=${()=>y("/analytics/history")}>Attempt history<//></div></div>
    ${!i?l`<div class="banner info">${x({name:"info",size:16})} Accuracy and pace charts appear after your first 10 attempts — small samples mislead.</div>`:null}
    <div class="grid-4">
      <${R} label="Accuracy" value=${e.attempts.accuracy} unit="%" icon="target" delta=${"n = "+e.attempts.n} empty=${e.attempts.n===0} />
      <${R} label="Learning pace" value=${e.pace.learning.secondsPerQuestion} unit="s/q" icon="clock" delta=${"n = "+e.pace.learning.n} empty=${!e.pace.learning.n} />
      <${R} label="Active days" value=${e.streakDays} icon="calendar" />
      <${R} label="Coverage" value=${e.coverage.topicsPractised} unit=${"/ "+e.coverage.topicsTotal+" topics"} icon="layers" />
    </div>
    <div class="grid-2">
      <${g}><span class="kicker">Trend</span><h3>Accuracy over time</h3>
        ${t.series.length===0?w({icon:"chart",title:"No attempts yet"}):_e({series:[t.series.map((r)=>r.rolling7??r.accuracy??0)],labels:t.series.map((r)=>r.date.slice(5)),yMax:100})}
        <div class="xs muted">7-day rolling accuracy; each point carries its n.</div>
      <//>
      <${g}><span class="kicker">Domains</span><h3>Accuracy by area</h3>
        ${Ya({values:s.domains.map((r)=>r.accuracy??0),labels:s.domains.map((r)=>r.domain.split(" ").map((c)=>c.slice(0,6)).join(" ")),color:2})}
        <div class="xs muted">${s.domains.map((r)=>r.subject+" · "+r.domain+": "+(r.accuracy===null?"—":r.accuracy+"%")+" (n="+r.attempts+")").join(" · ")}</div>
      <//>
    </div>
    <div class="grid-2">
      <${g}><span class="kicker">Weakness ranking</span><h3>Where to spend time</h3>
        ${o.weakness.length===0?w({title:"Nothing ranked yet",body:o.note}):l`<div class="stack" style=${"margin-top:8px;gap:6px"}>${o.weakness.slice(0,8).map((r)=>l`<div class="spread"><span class="small">${r.title}</span><span class="xs muted">${r.accuracy}% (n=${r.attempts}) · score ${r.score}</span></div>`)}</div>`}
        <div class="xs muted">${o.note}</div>
      <//>
      <${g}><span class="kicker">Pace</span><h3>Seconds per question</h3>
        ${Ya({values:[n.distribution.under15,n.distribution.from15to30,n.distribution.from30to45,n.distribution.from45to60,n.distribution.over60],labels:["<15s","15–30","30–45","45–60",">60s"],color:3})}
        <div class="xs muted">n = ${n.n} timed attempts.</div>
      <//>
    </div>
  </div>`}var Aa=k(null),dt=k(!1);function Gn({mocks:a,sources:e}){if(Aa.value===null){let i=a.find((r)=>!r.total_score)||a[0];Aa.value=i?{id:String(i.id),rwScore:i.rw_score??"",mathScore:i.math_score??"",source:i.source||"bluebook",notes:i.notes||""}:{id:"1",rwScore:"",mathScore:"",source:"bluebook",notes:""}}let t=Aa,s=async()=>{dt.value=!0;try{await I("/api/mock",{id:Number(t.value.id),rwScore:Number(t.value.rwScore),mathScore:Number(t.value.mathScore),source:t.value.source,notes:t.value.notes}),C("Checkpoint score recorded"),Aa.value=null,B("analytics-mocks"),await ae()}catch{}dt.value=!1},o=String(t.value.rwScore)!==""&&String(t.value.mathScore)!=="",n=a.find((i)=>String(i.id)===t.value.id);return l`<${g}><div class="spread"><div><span class="kicker">Score entry</span><h3>Record a checkpoint score</h3></div>
      ${n?.source==="simulation"?l`<${f} variant="warning">non-adaptive simulation</${f}>`:null}</div>
    <p class="small muted">Official checkpoints are Bluebook; paper tests and Question Bank sessions are labeled as such. Section simulations are practice, not official — they are always labeled non-adaptive.</p>
    <div class="grid-3" style=${"margin-top:10px"}>
      <${X} options=${a.map((i)=>({value:String(i.id),label:`Test ${i.id} — Day ${i.planned_day}${i.total_score?" (scored)":""}`}))} value=${t.value.id}
        onChange=${(i)=>{let r=a.find((c)=>String(c.id)===i.target.value);t.value={id:i.target.value,rwScore:r?.rw_score??"",mathScore:r?.math_score??"",source:r?.source||"bluebook",notes:r?.notes||""}}} aria-label="Checkpoint test" />
      <${O} type="number" min="200" max="800" placeholder="R&W (200–800)" value=${t.value.rwScore} onInput=${(i)=>t.value={...t.value,rwScore:i.target.value}} aria-label="R&W score" />
      <${O} type="number" min="200" max="800" placeholder="Math (200–800)" value=${t.value.mathScore} onInput=${(i)=>t.value={...t.value,mathScore:i.target.value}} aria-label="Math score" />
      <${X} options=${e.map((i)=>({value:i.id,label:i.label}))} value=${t.value.source} onChange=${(i)=>t.value={...t.value,source:i.target.value}} aria-label="Score source" />
      <${O} placeholder="Notes (optional)" value=${t.value.notes} onInput=${(i)=>t.value={...t.value,notes:i.target.value}} aria-label="Score notes" />
      <${m} variant="primary" icon="check" loading=${dt.value} disabled=${!o} onClick=${s}>${n?.total_score?"Replace score":"Record score"}</${m}>
    </div>
  <//>`}function Hs(){let a=W("analytics-mocks",async(n)=>{let[i,r]=await Promise.all([T("/api/analytics/mocks"),T("/api/ielts/progress")]);n.value={loading:!1,data:{mocks:i,ielts:r}}});if(a.value.loading)return M({lines:6});let e=a.value.data.mocks.mocks,t=a.value.data.mocks.sources||[],s=a.value.data.ielts,o=(n)=>t.find((i)=>i.id===n)?.label||n||"—";return l`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Mocks & assessments</span></nav>
    <div class="page-head"><div><span class="kicker">Official checkpoints</span><h1 style=${"font-size:24px"}>Mock results</h1></div></div>
    <${Gn} mocks=${e} sources=${t} />
    <${g}><div class="spread"><div><span class="kicker">SAT scale</span><h3>Bluebook practice tests</h3></div><${f} variant="accent">Sections 200–800</${f}></div>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Test</th><th>Planned day</th><th>R&W</th><th>Math</th><th>Total</th><th>Source</th><th>Submitted</th></tr></thead><tbody>
        ${e.map((n)=>l`<tr><td>${n.id===1?"Bluebook 1":"Bluebook 2"}</td><td>Day ${n.planned_day} (${N(n.test_date)})</td>
          <td class="num">${ct(n.rw_score,"—")}</td><td class="num">${ct(n.math_score,"—")}</td><td class="num">${ct(n.total_score,"—")}</td>
          <td class="xs">${n.total_score?o(n.source):"—"}</td><td class="xs">${n.submitted_at?N(n.submitted_at):"—"}</td></tr>`)}
      </tbody></table></div>
    <//>
    <${g}><div class="spread"><div><span class="kicker">IELTS scale</span><h3>Assessment bands</h3></div><${f} variant="accent">0–9 half bands</${f}></div>
      ${s.n===0?w({title:"No IELTS assessments yet",action:m({children:"Open assessments",onClick:()=>y("/ielts/assessments")})}):l`<div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${Object.entries(s.series).filter(([,n])=>n.length).map(([n,i])=>l`<div class="spread"><span class="small">${n}</span><span class="num"><b>${i[i.length-1].band}</b> <span class="xs muted">· ${i.length} assessments</span></span></div>`)}
        <${m} size="sm" onClick=${()=>y("/ielts/progress")}>Open band history<//>
      </div>`}
    <//>
  </div>`}var H=k({topic:"",mode:"",outcome:"",page:1,pageSize:25});function Gs(){let a=()=>`history:${H.value.mode}:${H.value.outcome}:${H.value.page}:${H.value.pageSize}`,e=W(a(),async(n)=>{let i=new URLSearchParams;if(H.value.mode)i.set("mode",H.value.mode);if(H.value.outcome)i.set("outcome",H.value.outcome);i.set("page",String(H.value.page)),i.set("pageSize",String(H.value.pageSize)),n.value={loading:!1,data:await T("/api/analytics/history?"+i)}}),t=()=>B(a());if(e.value.loading)return M({lines:6});let s=e.value.data;return l`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Attempt history</span></nav>
    <div class="page-head"><div><span class="kicker">Append-only log</span><h1 style=${"font-size:24px"}>Attempt history</h1></div>
      <div class="actions"><${m} icon="download" onClick=${()=>{let n=[["id","date","question","topic","mode","selected","correct","seconds","confidence"]].concat(s.items.map((i)=>[i.id,i.createdAt,i.stem.replace(/"/g,"'").slice(0,80),i.topicTitle,i.mode,i.selectedAnswer,i.correct?1:0,i.seconds,i.confidence||""]));Oe("rainforce-attempt-history.csv",n.map((i)=>i.map((r)=>`"${r}"`).join(",")).join(`
`),"text/csv"),C("CSV downloaded")}}>Export CSV (page)<//></div></div>
    <div class="row" style=${"gap:12px"}>
      <${X} options=${[{value:"",label:"Any mode"},{value:"learning",label:"Learning"},{value:"exam",label:"Exam"}]} value=${H.value.mode}
        onChange=${(n)=>{H.value={...H.value,mode:n.target.value,page:1},t()}} aria-label="Mode filter" />
      <${X} options=${[{value:"",label:"Any outcome"},{value:"correct",label:"Correct"},{value:"wrong",label:"Wrong"}]} value=${H.value.outcome}
        onChange=${(n)=>{H.value={...H.value,outcome:n.target.value,page:1},t()}} aria-label="Outcome filter" />
    </div>
    ${s.total===0?w({title:"No attempts match"}):l`
    <${ue} columns=${[{key:"createdAt",title:"Date",render:(n)=>N(n.createdAt)},{key:"stem",title:"Question",render:(n)=>l`<span class="small">${n.stem.slice(0,70)}…</span>`},{key:"topicTitle",title:"Topic"},{key:"mode",title:"Mode",render:(n)=>f({children:n.mode})},{key:"correct",title:"Result",render:(n)=>f({variant:n.correct?"success":"danger",children:n.correct?"correct":"wrong"})},{key:"confidence",title:"Confidence"},{key:"seconds",title:"Time",render:(n)=>l`<span class="num xs">${n.seconds}s</span>`}]} rows=${s.items} rowKey="id" />
    <${na} page=${s.page} pages=${s.pages} total=${s.total} onPage=${(n)=>{H.value={...H.value,page:n},t()}} />`}
  </div>`}var Ks=(a)=>{let e=String(Y.value?.campaignStart||"2026-12-19"),t=new Date(`${e}T00:00:00Z`);return new Date(t.getTime()+(a-1)*864e5).toISOString().slice(0,10)};function Qs(){let a=F("/api/ledger");if(a.value.loading)return M({lines:8});if(a.value.error)return w({title:"Ledger unavailable",body:a.value.error,action:m({children:"Retry",onClick:()=>B("api:/api/ledger")})});let e=a.value.data||{},t=e.mark||{},s=e.trajectory||{},o=e.riskOff||{anyFired:!1,triggers:[]},n=e.queue||{openTribunal:0,dueTopics:0,vocabDue:0},i=s.projection||null,r=s.points||[],c=e.history||[];return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Ledger · day ${e.day} of 19</span><h1 style=${"font-size:24px"}>Daily mark & trajectory</h1>
        <p class="muted small" style=${"max-width:640px"}>The mark is computed from recorded evidence, never self-declared. Trajectory is baseline-anchored and labeled projected; risk-off triggers are policy data evaluated against the evidence.</p></div>
      <div class="actions"><${m} icon="chart" onClick=${()=>y("/verdict")}>Verdict<//></div>
    </div>

    <div class="grid-2" style=${"align-items:start"}>
      <${g}><span class="kicker">Today's mark · ${N(Ks(e.day))}</span><h3>Day ${e.day}</h3>
        <${as} mark=${t} />
      <//>
      <${g}><span class="kicker">Trajectory vs goal</span><h3>Baseline-anchored, projected-labeled</h3>
        ${r.length?l`
          ${_e({series:[r.map((u)=>u.total)],labels:r.map((u)=>"d"+u.day),yMax:s.target||void 0})}
          <div class="xs muted" style=${"margin-top:6px"}>${r.map((u)=>`${u.kind} d${u.day}: ${u.total}${u.source?" ("+u.source+")":""}`).join(" · ")} — each point is one measurement (n=1)</div>`:l`<div class="banner info">${x({name:"info",size:16})} No recorded measurements yet — the trajectory starts at the baseline or the first gate.</div>`}
        <div class="stack" style=${"margin-top:12px;gap:6px"}>
          <div class="spread"><span class="small">Target</span><b class="num">${s.target||"—"}</b></div>
          <div class="spread"><span class="small">Acceptable</span><b class="num">${s.acceptable||"—"}</b></div>
          <div class="spread"><span class="small">Projection (n=${i?.n??0})</span>
            <b class="num">${i?i.projected:"—"}</b></div>
          ${i?l`<div class="xs muted">${i.label}${i.band?" ±"+i.band:""}</div>`:null}
          ${s.gap!==null&&s.gap!==void 0?l`<div class="spread"><span class="small">Gap to target</span><b class="num">${s.gap>0?"+":""}${s.gap}</b></div>`:null}
          ${s.requiredPerDay!==null&&s.requiredPerDay!==void 0?l`<div class="spread"><span class="small">Required gain/day (remaining days)</span><b class="num">${s.requiredPerDay}</b></div>`:null}
          ${s.onPace!==null&&s.onPace!==void 0?l`<div class="row" style=${"margin-top:6px"}>${s.onPace?f({variant:"success",children:"on pace"}):f({variant:"warning",children:"behind pace"})}</div>`:null}
        </div>
      <//>
    </div>

    <${g}><span class="kicker">Progress signals</span><h3>${o.anyFired?"A progress signal is present":"No progress signals"}</h3>
      <div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${(o.triggers||[]).map((u)=>l`<div class="task-row" key=${u.id}>
          <div style=${"flex:1"}>
            <div class="task-title">${u.label} ${u.fired?f({variant:"warning",children:"fired"}):f({children:"ok"})}</div>
            <div class="xs muted">${u.detail}</div>
            <div class="xs muted">threshold: ${u.threshold} · n=${u.n}</div>
          </div>
        </div>`)}
      </div>
      <p class="small muted" style=${"margin-top:8px"}>These signals are for reflection only. They never change the fixed campaign schedule or move missed work.</p>
    <//>

    <${g}><span class="kicker">Queue health</span><h3>Due work (with n)</h3>
      <div class="row" style=${"gap:16px;margin-top:8px;flex-wrap:wrap"}>
        <div><span class="kicker">Open deviations</span><div class="small">${n.openTribunal??0}</div></div>
        <div><span class="kicker">Due topic reviews</span><div class="small">${n.dueTopics??0}</div></div>
        <div><span class="kicker">Due vocabulary</span><div class="small">${n.vocabDue??0}</div></div>
      </div>
    <//>

    ${c.length?l`<${g}><span class="kicker">Mark history</span><h3>Every recorded day</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Day</th><th>Date</th><th>Minutes (actual/planned)</th><th>Hard</th><th>Accuracy (n)</th><th>Sleep</th></tr></thead>
        <tbody>${c.map((u)=>l`<tr key=${u.day}>
          <td class="num">${u.day}</td><td>${N(Ks(u.day))}</td>
          <td class="num">${u.minutesActual??0}/${u.minutesPlanned??"—"}</td>
          <td class="num">${u.items?.hard??0}</td>
          <td class="num">${u.items?.accuracy!==null&&u.items?.accuracy!==void 0?u.items.accuracy+"% (n="+u.items.answers+")":"—"}</td>
          <td class="num">${u.vocabulary?.sleepHours??"—"}</td>
        </tr>`)}</tbody></table></div>
    <//>`:l`<${g}><span class="kicker">Mark history</span><h3>Every recorded day</h3>
      <p class="small muted">No days have recorded evidence yet. The history fills as the evidence stream grows.</p><//>`}
  </div>`}var Kn={"carry-forward":"success",rest:"accent","re-plan":"warning",insufficient:"danger"},Da=k(!1),la=k({loading:!0,data:null,error:null}),Js=!1,ut=async()=>{la.value={loading:!0,data:null,error:null};try{let a=await T("/api/verdict");la.value={loading:!1,data:a,error:null}}catch(a){if(a?.status===404)la.value={loading:!1,data:null,error:"none"};else la.value={loading:!1,data:null,error:a?.message||"Failed to load"}}};function Ys(){let a=la;if(!Js)Js=!0,ut();let e=async(h)=>{Da.value=!0;try{await I("/api/verdict",h?{manual:!0}:{}),C(h?"Early (manual) verdict recorded":"Verdict recorded"),await ut()}catch(b){if(b?.status===409)C(b.message||"The verdict closes the campaign — use the manual option to produce it early.","err")}finally{Da.value=!1}};if(a.value.loading)return M({lines:8});if(a.value.error&&a.value.error!=="none")return w({title:"Verdict unavailable",body:a.value.error,action:m({children:"Retry",onClick:()=>{ut()}})});if(!a.value.data)return l`<div class="stack" style=${"gap:24px"}>
      <div class="page-head"><div><span class="kicker">Verdict · NL7</span><h1 style=${"font-size:24px"}>Campaign verdict</h1>
        <p class="muted small" style=${"max-width:640px"}>The verdict assembles from evidence only: baseline → gates → trajectory → clear-rate → capacity → IELTS coverage → honest projection → cycle decision. It is immutable once produced.</p></div></div>
      <${g}><span class="kicker">Not yet produced</span><h3>Close the campaign with a verdict</h3>
        <p class="small muted">The verdict is normally produced on the final campaign day. Producing it early is a manual decision — an early verdict is recorded and labeled as such.</p>
        <div class="row" style=${"margin-top:10px;gap:10px"}>
          <${m} variant="primary" icon="chart" loading=${Da.value} onClick=${()=>e(!1)}>Produce verdict now<//>
          <${m} icon="clock" loading=${Da.value} onClick=${()=>e(!0)}>Produce early (manual)<//>
          <${m} icon="book" onClick=${()=>y("/ledger")}>Open the ledger<//>
        </div>
      <//>
    </div>`;let t=a.value.data.verdict,s=t.payload,o=()=>Oe(`rainforce-verdict-day${s.day}.json`,JSON.stringify({id:t.id,createdAt:t.createdAt,...s},null,2)),n=s.gates?.runs||[],i=s.trajectory||{},r=i.projection||null,c=s.capacity||{},u=s.ielts||{},d=s.clearRate||{};return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Verdict · day ${s.day} · recorded ${N(String(t.createdAt))}${t.manual?" · manual":""}</span><h1 style=${"font-size:24px"}>Campaign verdict${t.manual?" (early, manual)":""}</h1>
        <p class="muted small" style=${"max-width:640px"}>Immutable record ${t.id}. Every figure below is computed from recorded evidence; projections are labeled as projections.</p></div>
      <div class="actions">
        <${m} icon="download" onClick=${o}>Export JSON<//>
        <${m} icon="book" onClick=${()=>window.print()}>Print<//>
      </div>
    </div>

    <div class="grid-3">
      <${g}><span class="kicker">Cycle decision</span>
        <h3>${f({variant:Kn[s.decision?.outcome]||"",children:s.decision?.outcome||"—"})}</h3>
        <p class="small">${s.decision?.rationale||""}</p>
      <//>
      <${g}><span class="kicker">Projection (n=${r?.n??0})</span>
        <b class="num" style=${"font-size:24px"}>${r?r.projected:"—"}</b>
        ${r?l`<div class="xs muted">${r.label}${r.band?" ±"+r.band:""}</div>`:null}
      <//>
      <${g}><span class="kicker">Baseline</span>
        ${s.baseline?l`<b class="num" style=${"font-size:24px"}>${s.baseline.total}</b>
          <div class="xs muted">${s.baseline.rw}R + ${s.baseline.math}M · ${s.baseline.source||"unlabeled"} · ${s.baseline.at||"date unknown"}</div>`:l`<${f} variant="warning">no baseline recorded<//>`}
      <//>
    </div>

    <${g}><span class="kicker">Trajectory vs goal</span><h3>Baseline-anchored; each point is one measurement</h3>
      ${i.points?.length?l`
        ${_e({series:[i.points.map((h)=>h.total)],labels:i.points.map((h)=>"d"+h.day),yMax:s.campaign?.targetTotal||void 0})}
        <div class="xs muted" style=${"margin-top:6px"}>${i.points.map((h)=>`${h.kind} d${h.day}: ${h.total}${h.source?" ("+h.source+")":""}`).join(" · ")}</div>`:l`<div class="banner info">${x({name:"info",size:16})} No recorded measurements — the trajectory is unanchored.</div>`}
      <div class="row" style=${"gap:16px;margin-top:10px;flex-wrap:wrap"}>
        <div><span class="kicker">Target</span><div class="small">${s.campaign?.targetTotal??"—"}</div></div>
        <div><span class="kicker">Acceptable</span><div class="small">${s.campaign?.acceptableTotal??"—"}</div></div>
        <div><span class="kicker">Gap</span><div class="small">${i.gap!==null&&i.gap!==void 0?i.gap:"—"}</div></div>
        <div><span class="kicker">On pace</span><div class="small">${i.onPace===null||i.onPace===void 0?"—":i.onPace?"yes":"no"}</div></div>
        <div><span class="kicker">Required/day</span><div class="small">${i.requiredPerDay??"—"}</div></div>
      </div>
    <//>

    <${g}><span class="kicker">Checkpoints (n=${n.length})</span><h3>Recorded checkpoint evidence</h3>
      <p class="xs muted">Scores and bands inform progress review only; the fixed campaign does not change.</p>
      ${n.length===0?l`<p class="small muted">No gate scores were recorded — every figure below is uncalibrated.</p>`:l`
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Day</th><th>Kind</th><th>Total</th><th>R+W</th><th>Math</th><th>Band</th><th>Source</th></tr></thead>
        <tbody>${n.map((h)=>l`<tr key=${h.day+":"+h.recordedAt}>
          <td class="num">${h.day}</td><td>${h.kind}</td><td class="num">${h.total??"—"}</td><td class="num">${h.rw??"—"}</td><td class="num">${h.math??"—"}</td>
          <td>${h.band?f({children:h.band}):"—"}</td><td>${h.source||"—"}</td>
        </tr>`)}</tbody></table></div>`}
    <//>

    <div class="grid-2" style=${"align-items:start"}>
      <${g}><span class="kicker">Deviation clear-rate</span><h3>Exit-rule closures</h3>
        <div class="spread"><b class="num">${d.rate!==null&&d.rate!==void 0?d.rate+"%":"—"}</b><span class="small muted">${d.closed??0} closed of ${d.opened??0} opened</span></div>
        ${d.opened?l`<${J} value=${d.rate??0} max=${100} variant=${(d.rate??0)>=60?"success":""} />`:null}
        <p class="xs muted" style=${"margin-top:6px"}>${d.note||""}</p>
      <//>
      <${g}><span class="kicker">Capacity reality</span><h3>Planned vs measured minutes</h3>
        <div class="spread"><b class="num">${c.actualMinutes??0} / ${c.plannedMinutes??0}</b><span class="small muted">${c.completionRatio!==null&&c.completionRatio!==void 0?c.completionRatio+"%":"—"}</span></div>
        <${J} value=${c.completionRatio??0} max=${100} variant=${(c.completionRatio??0)>=80?"success":"warning"} />
        <p class="xs muted" style=${"margin-top:6px"}>${c.note||""}</p>
      <//>
    </div>

    <${g}><span class="kicker">IELTS byproduct coverage</span><h3>Fixed missions + scored assessments</h3>
      <div class="row" style=${"gap:16px;margin-top:8px;flex-wrap:wrap"}>
        <div><span class="kicker">Missions done</span><div class="small">${u.missionsDone??0} / ${u.missionsTotal??0}</div></div>
        <div><span class="kicker">Assessments</span><div class="small">${u.assessmentsTotal??0}</div></div>
        <div><span class="kicker">Full mocks</span><div class="small">${u.fullMocks??0} complete${u.partialFullMocks?" · "+u.partialFullMocks+" incomplete":""}</div></div>
      </div>
      <p class="xs muted" style=${"margin-top:6px"}>${u.note||""}</p>
    <//>

    <${g}><span class="kicker">Honesty</span><h3>What this record does and does not claim</h3>
      <ul class="small muted" style=${"margin-top:8px"}>${(s.honesty||[]).map((h)=>l`<li key=${h}>${h}</li>`)}</ul>
    <//>
  </div>`}var re={startDate:"2026-12-19",deadline:"2027-01-06",dailyTargetHours:8,targetTotal:1590,targetReadingWriting:790,targetMath:800,acceptableTotal:1580,stretchTotal:1600};var ye=k(null),pt=k(!1);function Zs(){let a=async()=>{let n=await(await fetch("/api/export")).text();Oe("rainforce-study-backup.json",n),C("Backup v4 downloaded")},e=async(o)=>{let n=o.target.files?.[0];if(!n)return;try{let i=JSON.parse(await n.text()),r=Object.keys(i.tables||{});ye.value={version:i.schemaVersion,tables:r,counts:r.map((c)=>`${c}: ${i.tables[c].length}`),parsed:i}}catch{C("Not a valid Rainforce backup","err")}o.target.value=""},t=async()=>{if(!confirm("Importing replaces current progress with the backup's snapshot. Continue?"))return;pt.value=!0;try{let o=await I("/api/import",ye.value.parsed);C(o.message||"Backup restored"),ye.value=null,await ae()}catch{}pt.value=!1},s=async()=>{let o=prompt("Type RESET STUDY PROGRESS to erase all study records:");if(o!=="RESET STUDY PROGRESS")return;await I("/api/reset",{confirm:o}),C("Study progress reset"),await ae()};return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Data</span><h1 style=${"font-size:24px"}>Import, export, inspect</h1>
      <p class="muted small" style=${"max-width:640px"}>The only place study data is moved or erased. Imports replace progress with the backup's snapshot; the reset is the single destructive action and stays behind a typed confirmation.</p></div></div>
    <div class="grid-3">
      <${g}><span class="kicker">Backup</span><h3>Export (format v4)</h3>
        <p class="small muted">Full superset: SAT + IELTS records, sessions, SRS state, campaign.</p>
        <${m} variant="primary" icon="download" onClick=${a}>Download backup<//>
      <//>
      <${g}><span class="kicker">Restore</span><h3>Import (v1/v2/v3/v4)</h3>
        <p class="small muted">A preview summary appears before anything changes.</p>
        <label class="btn btn-subtle" style=${"cursor:pointer"}>${x({name:"upload",size:16})} Choose backup file<input type="file" accept=".json,application/json" style=${"display:none"} onChange=${e} /></label>
      <//>
      <${g}><span class="kicker">Inspection</span><h3>Integrity & counts</h3>
        <p class="small muted">Table counts, integrity check, schema and pack versions.</p>
        <${m} icon="database" onClick=${()=>y("/data/inspect")}>Open inspector<//>
      <//>
    </div>
    <div class="danger-zone">
      <span class="kicker" style=${"color:var(--danger)"}>Danger zone</span>
      <h3 style=${"margin-top:4px"}>Reset study progress</h3>
      <p class="small">Erases attempts, reviews, assessments, and task completion. Content stays. Requires the typed confirmation.</p>
      <${m} variant="danger" icon="trash" onClick=${s}>Reset study progress<//>
    </div>
    ${ye.value?wa({open:!0,title:"Import preview",onClose:()=>ye.value=null,children:l`<div class="stack">
        <p class="small">Backup format v${ye.value.version} · ${ye.value.tables.length} tables</p>
        <ul class="small muted" style=${"max-height:220px;overflow:auto"}>${ye.value.counts.map((o)=>l`<li>${o}</li>`)}</ul>
        <p class="xs muted">This replaces current progress with the snapshot above.</p>
      </div>`,footer:[m({variant:"ghost",children:"Cancel",onClick:()=>ye.value=null}),m({variant:"primary",loading:pt.value,children:"Import backup",onClick:t})]}):null}
  </div>`}function Xs(){let a=W("data-inspect",async(t)=>{t.value={loading:!1,data:await T("/api/data/inspect")}});if(a.value.loading)return M({lines:6});let e=a.value.data;return l`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/data">Data</a><span class="sep">/</span><span>Inspect</span></nav>
    <div class="page-head"><div><span class="kicker">Integrity</span><h1 style=${"font-size:24px"}>Database inspection</h1></div>
      <${f} variant=${e.integrity==="ok"?"success":"danger"}>integrity_check: ${e.integrity}<//></div>
    <div class="grid-4">
      <${R} label="Schema version" value=${e.schemaVersion} icon="database" />
      <${R} label="DB size" value=${(e.dbSizeBytes/1024).toFixed(1)} unit="KB" icon="database" />
      <${R} label="Vocabulary search" value=${e.ftsMode} icon="search" />
      <${R} label="Content packs" value=${Object.keys(e.packs).length} icon="layers" delta=${Object.entries(e.packs).map(([t,s])=>`${t} v${s}`).join(" · ")} />
    </div>
    <${g}><span class="kicker">Record counts</span><h3>Every table</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Table</th><th>Rows</th></tr></thead>
        <tbody>${Object.entries(e.counts).map(([t,s])=>l`<tr><td>${t}</td><td class="num">${s}</td></tr>`)}</tbody></table></div>
    <//>
  </div>`}var Ia=k(""),Ea=k("");function en(){let a=W("resources",async(o)=>{o.value={loading:!1,data:await T("/api/resources")}});if(a.value.loading)return M({lines:5});let e=(a.value.data?.resources||[]).filter((o)=>(!Ia.value||(o.name+o.supports).toLowerCase().includes(Ia.value.toLowerCase()))&&(!Ea.value||o.kind===Ea.value)),t=[...new Set((a.value.data?.resources||[]).map((o)=>o.kind))],s={};for(let o of e)(s[o.kind]||=[]).push(o);return l`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Curated</span><h1 style=${"font-size:24px"}>Resources</h1>
      <p class="muted small" style=${"max-width:640px"}>Official, partner, and tool links with their context. External links open in a new tab; Rainforce stays local.</p></div></div>
    <div class="row" style=${"gap:12px"}>
      <input class="input" style=${"max-width:320px"} placeholder="Search resources…" value=${Ia.value} onInput=${(o)=>Ia.value=o.target.value} aria-label="Search resources" />
      <select class="select" style=${"max-width:200px"} value=${Ea.value} onChange=${(o)=>Ea.value=o.target.value} aria-label="Kind filter">
        <option value="">All kinds</option>${t.map((o)=>l`<option value=${o}>${o}</option>`)}
      </select>
    </div>
    ${Object.entries(s).map(([o,n])=>l`<section key=${o}>
      <div class="section-head"><h2>${o}</h2><span class="xs muted">${n.length} links</span></div>
      <div class="grid-2">${n.map((i)=>l`<a class="card card-pad" href=${i.url} target="_blank" rel="noopener noreferrer" style=${"text-decoration:none;color:inherit;display:block"}>
        <div class="spread"><b class="small">${i.name}</b>${i.recommended==="yes"?f({variant:"success",children:"recommended"}):null}</div>
        <p class="xs muted" style=${"margin:6px 0 0"}>${i.supports}</p>
        <div class="row xs muted" style=${"gap:10px"}><span>${i.access}</span><span>${i.kind}</span></div>
      </a>`)}</div>
    </section>`)}
    ${e.length===0?w({title:"No resources match"}):null}
  </div>`}var La=k(null);function Qn(){let a=W("campaign-baseline",async(c)=>{c.value={loading:!1,data:await T("/api/campaign/baseline")}});if(a.value.loading)return M({lines:4});if(a.value.error)return w({title:"Baseline unavailable",body:a.value.error});let e=a.value.data,t=e.baseline;if(La.value===null||La.value._b!==e)La.value={total:t?.total??"",rw:t?.rw??"",math:t?.math??"",source:t?.source||"bluebook",date:t?.at||new Date().toISOString().slice(0,10),_b:e};let s=La,o=async()=>{pe();let c=await fetch("/api/campaign/baseline",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({total:Number(s.value.total),rw:Number(s.value.rw),math:Number(s.value.math),source:s.value.source,date:s.value.date})}),u=await c.json().catch(()=>({}));if(c.ok)ve(),C("Baseline recorded"),B("campaign-baseline"),await ae();else me(),C(u.error||"Invalid baseline","err")},n=Number(s.value?.rw||0)+Number(s.value?.math||0)===Number(s.value?.total||0),i=(c)=>(e.sources||[]).find((u)=>u.id===c)?.label||c,r=e.posture?.label==="realistic"?"success":e.posture?.label==="aggressive"?"warning":"danger";return l`<${g}><span class="kicker">Baseline · NL8</span><h3>Day-1 diagnostic</h3>
    <p class="small muted">A source-labeled starting point for progress context. It does not change the fixed daily work. Record a full-length diagnostic (or the timed simulation fallback, labeled non-adaptive); the test date is self-reported.</p>
    ${t?l`<div class="row" style=${"gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center"}>
      <${f} variant="accent">${t.total} · ${t.rw}R + ${t.math}M<//>
      <span class="small muted">${i(t.source)} · ${t.at||"date unknown"}</span>
      ${e.posture?l`<${f} variant=${r}>posture: ${e.posture.label}<//>`:null}
    </div>
    ${e.posture?l`<div class="xs muted" style=${"margin-top:6px"}>Gap ${e.posture.gap} points over ${e.posture.daysLeft} day${e.posture.daysLeft===1?"":"s"} ≈ ${e.posture.gapPerDay}/day.${e.posture.note?" "+e.posture.note:""}</div>`:null}`:l`<div class="banner info" style=${"margin-top:8px"}>${x({name:"info",size:16})} No baseline yet — the scheduled sequence is available; baseline evidence is optional.</div>`}
    <div class="grid-3" style=${"margin-top:10px"}>
      <${U} label="Total (400–1600)"><${O} type="number" value=${s.value?.total} onInput=${(c)=>s.value={...s.value,total:c.target.value}} aria-label="Baseline total" /><//>
      <${U} label="R&W (200–800)" error=${n?void 0:"Section scores must add up to the total."}><${O} type="number" value=${s.value?.rw} onInput=${(c)=>s.value={...s.value,rw:c.target.value}} aria-label="Baseline R&W" /><//>
      <${U} label="Math (200–800)"><${O} type="number" value=${s.value?.math} onInput=${(c)=>s.value={...s.value,math:c.target.value}} aria-label="Baseline Math" /><//>
      <${U} label="Source"><${X} options=${(e.sources||[]).map((c)=>({value:c.id,label:c.label}))} value=${s.value?.source} onChange=${(c)=>s.value={...s.value,source:c.target.value}} aria-label="Baseline source" /><//>
      <${U} label="Test date (self-reported)"><${O} type="date" value=${s.value?.date} onInput=${(c)=>s.value={...s.value,date:c.target.value}} aria-label="Baseline test date" /><//>
    </div>
    <${m} variant="primary" icon="check" disabled=${!n} onClick=${o}>${t?"Update baseline":"Record baseline"}<//>
  <//>`}function an(){let a=Y.value;return l`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">System</span><h1 style=${"font-size:24px"}>Settings</h1></div></div>
    <${g}><span class="kicker">Fixed campaign</span><h3>The 19-day schedule and targets are locked</h3>
      <div class="grid-3" style=${"margin-top:10px"}>
        <div><span class="xs muted">Dates</span><div class="small">${re.startDate} – ${re.deadline}</div></div>
        <div><span class="xs muted">Daily capacity</span><div class="small">${re.dailyTargetHours} hours · ${re.dailyTargetHours*60} minutes</div></div>
        <div><span class="xs muted">SAT target</span><div class="small">${re.targetTotal} total · ${re.targetReadingWriting} R&W + ${re.targetMath} Math</div></div>
        <div><span class="xs muted">Score range</span><div class="small">${re.acceptableTotal} acceptable · ${re.stretchTotal} stretch</div></div>
        <div><span class="xs muted">SAT checkpoints</span><div class="small">Day 8 and Day 15</div></div>
        <div><span class="xs muted">IELTS full mock</span><div class="small">Day 12 · external practice</div></div>
      </div>
      <p class="xs muted" style=${"margin-top:12px"}>Missed work is marked on its scheduled day; it never shifts or blocks the next day.</p>
    <//>
    <${Qn} />
    <${g}><span class="kicker">Appearance</span><h3>Theme</h3>
      <div class="row" style=${"margin-top:10px"}>${["system","light","dark"].map((e)=>m({variant:a?.settings?.theme===e?"primary":"ghost",children:e,onClick:()=>Ca(e)}))}</div>
    <//>
    <${g}><span class="kicker">About</span><h3>Rainforce ${Ta}</h3>
      <div class="stack xs muted" style=${"gap:4px;margin-top:8px"}>
        <div>Local-first: binds 127.0.0.1 only; no cloud, no telemetry.</div>
        <div>Database: rainforce.sqlite — schema version lives in the Inspect view (single source).</div>
        <div>Honest boundaries: original SAT-style items (not College Board); IELTS bands are manually assessed.</div>
      </div>
    <//>
  </div>`}var tn=[{path:"/plan",title:"Plan",group:"workspace",sub:"The 19-day campaign spine (read-only archive)"},{path:"/plan/day/:n",title:"Plan · Day",group:"workspace",sub:"Day detail"},{path:"/",title:"Mission Control",group:"workspace",sub:"The one next action"},{path:"/mission",title:"Mission Control",group:"workspace",sub:"Mission Control alias"},{path:"/overview",title:"Overview",group:"workspace",sub:"What do I do now"},{path:"/ledger",title:"Ledger",group:"workspace",sub:"Daily mark, trajectory, risk-off (NL5)"},{path:"/verdict",title:"Verdict",group:"workspace",sub:"The campaign's whole story (NL7)"},{path:"/sat",title:"SAT Workspace",group:"sat",sub:"Digital SAT position"},{path:"/sat/math",title:"SAT · Math",group:"sat",sub:"Math topics"},{path:"/sat/reading-writing",title:"SAT · Reading & Writing",group:"sat",sub:"R&W topics"},{path:"/sat/desmos",title:"SAT · Desmos mini-course",group:"sat",sub:"Calculator skills"},{path:"/sat/desmos/:id",title:"SAT · Desmos lesson",group:"sat",sub:"Lesson"},{path:"/sat/progress",title:"SAT Progress",group:"sat",sub:"SAT-only mastery map"},{path:"/sat/topic/:topicId/:page",title:"SAT · Topic lesson",group:"sat",sub:"Lesson + on-page completion"},{path:"/ielts/assessments",title:"IELTS · Assessments",group:"ielts",sub:"Band tracker"},{path:"/ielts/progress",title:"IELTS Progress",group:"ielts",sub:"Band history"},{path:"/ielts/mission/:id",title:"IELTS · Mission",group:"ielts",sub:"Fixed mission (server-minted id)"},{path:"/ielts",title:"IELTS Workspace",group:"ielts",sub:"IELTS Academic position"},{path:"/ielts/:module",title:"IELTS · Module",group:"ielts",sub:"Module lessons"},{path:"/practice/exam",title:"Examination Center",group:"shared",sub:"Timed module simulator"},{path:"/practice/session/:id",title:"Practice · Session",group:"shared",sub:"Resumable session"},{path:"/practice",title:"Practice",group:"shared",sub:"Question sets"},{path:"/revision/vocabulary",title:"Revision · Vocabulary",group:"shared",sub:"380-word deck"},{path:"/revision/mistakes",title:"Revision · Mistakes",group:"shared",sub:"Mistake library"},{path:"/revision",title:"Revision",group:"shared",sub:"Spaced repetition hub"},{path:"/review/deviations",title:"Review · Deviations",group:"shared",sub:"Blameless correction queue (exit rule)"},{path:"/gates/:day",title:"Checkpoint · Day",group:"shared",sub:"Checkpoint score and band context"},{path:"/analytics/mocks",title:"Analytics · Mocks",group:"shared",sub:"Checkpoints & bands"},{path:"/analytics/history",title:"Analytics · History",group:"shared",sub:"Attempt log"},{path:"/analytics",title:"Analytics",group:"shared",sub:"Performance, honestly"},{path:"/resources",title:"Resources",group:"shared",sub:"Curated links"},{path:"/data/inspect",title:"Data · Inspect",group:"system",sub:"Integrity & counts"},{path:"/data",title:"Data",group:"system",sub:"Import/export/inspect"},{path:"/settings",title:"Settings",group:"system",sub:"Campaign & appearance"}];var Jn={"/plan":()=>ys(),"/plan/day/:n":({n:a})=>gs({n:a}),"/":()=>at(),"/mission":()=>at(),"/overview":()=>hs(),"/sat":()=>ks(),"/sat/math":()=>st({subject:"math"}),"/sat/reading-writing":()=>st({subject:"rw"}),"/sat/desmos":()=>xs(),"/sat/desmos/:id":({id:a})=>ws({id:a}),"/sat/progress":()=>Ss(),"/sat/topic/:topicId/:page":({topicId:a,page:e})=>_s({topicId:a,page:e}),"/ielts/assessments":()=>Fs(),"/ielts/progress":()=>Us(),"/ielts/mission/:id":({id:a})=>Ws({id:a}),"/ielts":()=>Os(),"/ielts/:module":({module:a})=>js({module:a}),"/practice/exam":()=>As(),"/practice/session/:id":({id:a})=>Rs({id:a}),"/practice":()=>Ps(),"/revision/vocabulary":()=>Es(),"/revision/mistakes":()=>qs(),"/revision":()=>Ds(),"/review/deviations":()=>Bs(),"/gates/:day":({day:a})=>Ns({day:a}),"/ledger":()=>Qs(),"/verdict":()=>Ys(),"/analytics/mocks":()=>Hs(),"/analytics/history":()=>Gs(),"/analytics":()=>Vs(),"/resources":()=>en(),"/data/inspect":()=>Xs(),"/data":()=>Zs(),"/settings":()=>an()};for(let a of tn){let e=Jn[a.path];if(!e)throw Error(`Route registry entry ${a.path} has no render binding in entry.ts.`);rs(a.path,a.title,e,a.sub)}var vt=k(null);se(()=>{let a=cs(Z.value);if(!a){vt.value={title:"Rainforce",sub:"Page not found",content:Yn()};return}if("redirect"in a){let s=a.redirect;queueMicrotask(()=>y(s,!0));return}let{def:e,params:t}=a;vt.value={title:e.title,sub:e.sub,content:Pe(e.render,t)},document.title=`${e.title} · Rainforce`});window.addEventListener("rf-refresh",()=>{ae()});function Yn(){return l`<div class="empty"><b>404</b><p class="small muted">The link may be from an older release; the navigation has moved.</p><button class="btn btn-primary" onClick=${()=>y("/overview")}>Go to Overview</button></div>`}var Zn=()=>je.value?l`<${vs} page=${vt.value} />`:l`<div style=${"display:grid;place-items:center;min-height:100vh"}><div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div></div>`;ds();ms();if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});ae().then(()=>{Z.value=location.pathname});ha(l`<${Zn} />`,document.getElementById("app"));
