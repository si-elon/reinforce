var I,$t,Ba,fe,Na,ua,ft,ca,gt,za,qa,ln,Ge=Symbol.for("pv"),pa={},va=[],on=/^m(i|n|o|s|text|space)$/,bt=Array.isArray,ja=va.slice,Se=Object.assign;function we(a){a&&a.parentNode&&a.remove()}function Ke(a,e,t){var s,i,n,l={},r=arguments.length;for(n in e)n=="key"?s=e[n]:n=="ref"&&typeof a!="function"?i=e[n]:l[n]=e[n];return r>2&&(l.children=r>3?ja.call(arguments,2):t),He(a,l,s,i,null)}function He(a,e,t,s,i){var n={type:a,props:e,key:t,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ge,__v:i||++$t,__i:-1,__u:0};return!i&&I.vnode&&I.vnode(n),n}function Te(a){return a.children}function ge(a,e){this.props=a,this.context=e,this.__g=0}function Ce(a,e){if(e!=null){for(var t;e<a.__k.length;e++)if((t=a.__k[e])&&t.__e)return t.__e;if(typeof a.type!="function"||a.props.__P)return null}return a.__&&Ce(a.__,a.__i+1)}function ht(a){(8&a.__g||(a.__g|=8,fe.push(a),ua++))&&Na==I.debounceRendering||((Na=I.debounceRendering)||queueMicrotask)(kt)}function kt(){try{for(var a,e,t,s,i,n,l,r=1;fe.length;)if(I.__k&&I.__k(),fe.length>r&&fe.sort(ft),a=fe.shift(),r=fe.length,a&&8&a.__g&&(i=a.__P)&&(s=(e=a.__v).__e,n=[],l=[],(t=Se({constructor:Ge},e)).__v=e.__v+1,I.vnode&&I.vnode(t),Oa(i,t,e,a.__n,i.namespaceURI,32&e.__u?[s]:null,n,s||Ce(e),32&e.__u,l),t.__v=e.__v,t.__.__k[t.__i]=t,St(n,t,l),e.__=e.__e=null,t.__e!=s))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(c){return c&&(t.__e=c.__e)})}finally{(ua=fe.length)&&(Na||queueMicrotask)(kt)}}function _t(a,e,t,s,i,n,l,r,c,u,d){var v,k,m,T,q,p,x,_=s.__k||va;for(bt(e)||(e=[e]),c=rn(t,e,_,c,p=e.length),v=0;v<p;v++)(m=t.__k[v])!=null&&(k=~m.__i&&_[m.__i]||pa,m.__i=v,x=Oa(a,m,k,i,n,l,r,c,u,d),T=m.__e,(k.ref!=m.ref||8&k.__u)&&(k.ref&&Wa(k.ref,null,m,k),m.ref&&d.push(m.ref,m.__c||T,m)),q=q||T,!(4&m.__u)||m.__v&&c&&c==k.__e&&typeof m.type=="function"?typeof m.type=="function"&&x!==void 0?c=x:T&&(c=T.nextSibling):c=xt(m,c,a,!k.__v),k.__&&(k.__=k.__e=null),m.__u&=-21);return t.__e=q,c}function rn(a,e,t,s,i){var n,l,r,c,u,d,v,k,m,T=t.length,q=T,p=0,x=0,_=a.__k=Array(i);for(n=0;n<i;n++)(l=e[n])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l!="object"||l.constructor===String?l=_[n]=He(null,l):bt(l)?l=_[n]=He(Te,{children:l}):l.constructor===Ge&&l.__b?l=_[n]=He(l.type,l.props,l.key,l.ref,l.__v):_[n]=l,c=n+p,l.__=a,l.__b=a.__b+1,r=null,~(u=l.__i=cn(l,t,c,q))&&(q--,(r=t[u])&&(r.__u|=2)),r&&r.__v?(l.__u|=16,u==c-1?p--:u==c+1?p++:u!=c&&(u>c?p--:p++,x=1)):(~u||(i>T?p--:i<T&&p++),typeof l.type!="function"&&(l.__u|=4))):_[n]=null;if(x){for(d=[],v=[],n=0;n<i;n++)if((l=_[n])&&16&l.__u){for(p=0,k=d.length;p<k;)d[m=p+k>>1]<l.__i?p=m+1:k=m;d[p]=l.__i,v[n]=p+1}for(p=d.length;n--;)v[n]&&(v[n]==p?p--:_[n].__u|=4)}if(q)for(n=0;n<T;n++)!(r=t[n])||2&r.__u||(r.__e==s&&(s=Ce(r)),Fa(r,r));return s}function xt(a,e,t,s){var i,n,l,r,c;if(typeof a.type=="function"){if(a.props.__P)return e;if(i=a.__k)for(n=0;n<i.length;n++)(l=i[n])&&(l.__=a,e=xt(l,e,t,!1));return e}for(e&&!e.parentNode&&(e=Ce(a))&&!e.parentNode&&(e=null),r=a.__e,c=e;c&&c.nodeType==8;)c=c.nextSibling;for(r!=c&&(!s&&t.moveBefore&&r.parentNode?t.moveBefore(r,e):t.insertBefore(r,e||null)),e=r;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function cn(a,e,t,s){var i,{key:n,type:l}=a,r=e[t],c=r&&!(2&r.__u);if(r===null&&n==null||c&&n==r.key&&l==r.type)return t;if(s>(c?1:0)){for(i=t-1;i>=0;i--)if((r=e[i])&&!(2&r.__u)&&n==r.key&&l==r.type)return i;for(i=t+1;i<e.length;i++)if((r=e[i])&&!(2&r.__u)&&n==r.key&&l==r.type)return i}return-1}function yt(a,e,t){t==null&&(t=""),e[0]=="-"?a.setProperty(e,t):a[e]=t}function ra(a,e,t,s,i){var n,l;if(e=="style")if(typeof t=="string")a.style.cssText=t;else{if(typeof s=="string"&&(a.style.cssText=s=""),s)for(e in s)t&&e in t||yt(a.style,e);if(t)for(e in t)s&&t[e]===s[e]||yt(a.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(a.__e||(a.__e={}))[e]=t,t&&typeof s=="function"||(l=qa[e]||(qa[e]=dn(e)),(a.__a||(a.__a={}))[e]=za,n=e!=(e=e.replace(gt,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?a.addEventListener(e,l,n):a.removeEventListener(e,l,n));else{if(i=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in a)try{return void(a[e]=t==null?"":t)}catch(r){}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?a.removeAttribute(e):a.setAttribute(e,e=="popover"&&t==1?"":t)}}function dn(a){return function(e){var t=this.__e;if(t){if(t=t[a],e[ca]==null)e[ca]=za++;else if(e[ca]<this.__a[a])return;return t(I.event?I.event(e):e)}}}function Oa(a,e,t,s,i,n,l,r,c,u){var d,v,k,m,T,q,p,x,_,M,E,Ae,ye,oa,_e,vt,$e,xe,de=e.type;if(e.constructor!==Ge)return null;128&t.__u&&(c=32&t.__u,d=t.__c.__z)&&(e.__u|=c,v=n=[],d.nodeType==8?r=da(d,n):n.push(d),r=n[0]||r),(d=I.__b)&&d(e);e:if(typeof de=="function"){k=l.length;try{if(x=e.props,_=(d=de.prototype)&&d.render,M=(d=de.contextType)&&s[d.__c],E=d?M?M.props.value:d.__:s,(m=t.__c)?(e.__c=m,2&m.__g&&(m.__g|=1)):(_?e.__c=m=new de(x,E):(e.__c=m=new ge(x,E),m.constructor=de,m.render=pn),M&&M.sub(m),m.state||(m.state={}),m.__n=s,m.__g|=8,m.__h=[],m.__k=[]),_&&(m.__s||(m.__s=m.state),de.getDerivedStateFromProps&&(m.__s==m.state&&(m.__s=Se({},m.__s)),Se(m.__s,de.getDerivedStateFromProps(x,m.__s)))),T=m.props,q=m.state,m.__v=e,t.__c){if(x!==T&&_&&!de.getDerivedStateFromProps&&m.componentWillReceiveProps&&m.componentWillReceiveProps(x,E),e.__v==t.__v&&!(8&m.__g)||!(4&m.__g)&&m.shouldComponentUpdate&&m.shouldComponentUpdate(x,m.__s,E)===!1){e.__v!=t.__v&&(m.props=x,m.state=m.__s,m.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(se){se&&(se.__=e)}),va.push.apply(m.__h,m.__k),m.__k=[],m.__h.length&&l.push(m),r=Ce(t);break e}m.componentWillUpdate&&m.componentWillUpdate(x,m.__s,E),_&&m.componentDidUpdate&&m.__h.push(function(){m.componentDidUpdate(T,q,p)})}else _&&!de.getDerivedStateFromProps&&m.componentWillMount&&m.componentWillMount(),_&&m.componentDidMount&&m.__h.push(m.componentDidMount);m.context=E,m.props=x,m.__P=a,m.__g&=-5,Ae=I.__r,ye=_?1:25;do m.__g&=-9,Ae&&Ae(e),d=m.render(m.props,m.state=m.__s,m.context);while(8&m.__g&&--ye);_&&(va.push.apply(m.__h,m.__k),m.__k=[]),m.state=m.__s,m.getChildContext&&(s=Se({},s,m.getChildContext())),_&&t.__c&&m.getSnapshotBeforeUpdate&&(p=m.getSnapshotBeforeUpdate(T,q)),oa=d&&d.type===Te&&d.key==null?d.props.children:d,x.__P&&(d=r,i=(a=x.__P).namespaceURI,c=n=null,t.props&&t.props.__P!=a&&(t.__k.some(function(se){se&&Fa(se,se)}),t.__k=null),r=t.__k&&Ce(t,0)),r=_t(a,oa,e,t,s,i,n,l,r,c,u),x.__P&&(e.__e=null,r=d),e.__u&=-161,v&&v.some(we),m.__h.length&&l.push(m),1&m.__g&&(m.__g&=-4)}catch(se){if(l.length=k,e.__v=null,c||n)if(se&&se.then){if(e.__u|=128|c,n){for(~($e=n.indexOf(r||void 0))||($e=n.length);(xe=n[$e-1])&&xe.nodeType==8;)$e--;for(;$e<n.length;$e++)if(xe=n[$e])if(n[$e]=null,_e){if(xe==vt)break}else{if(xe.nodeType!=8)break;xe.data.startsWith("$s")&&(vt=da(_e=xe))}}if(!_e){for(;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;_e=r}(d=da(_e=e.__c.__z||(e.__c.__z=_e)))?(e.__e=_e,r=d):e.__e=r,r=r&&r.nextSibling}else n&&n.some(we);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(mt){mt&&(mt.__=e)}),se&&se.then||wt(e),(d=t.__c)&&d.__v!=e&&((e.__c=d).__v=e),I.__e(se,e,t)}}else r=e.__e=un(t.__e,e,t,s,i,n,l,c,u,a);return(d=I.diffed)&&d(e),r}function da(a,e){if(a&&a.nodeType==8&&a.data.startsWith("$s"))for(var t=1;a=a.nextSibling;){if(a.nodeType==8){if(a.data.startsWith("$s"))t++;else if(a.data.startsWith("/$s")&&!--t)return a}e&&e.push(a)}}function wt(a){a&&(a.__c&&(a.__c.__g|=4),a.__k&&a.__k.some(wt))}function St(a,e,t){for(var s=0;s<t.length;)Wa(t[s++],t[s++],t[s++]);I.__c&&I.__c(e,a),a.some(function(i){try{a=i.__h,i.__h=[],a.some(function(n){n.call(i)})}catch(n){I.__e(n,i.__v)}})}function un(a,e,t,s,i,n,l,r,c,u){var d,v,k,m,T,q,p,x,_=t.props||pa,{props:M,type:E}=e;if(E=="svg"?i="http://www.w3.org/2000/svg":E=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),n){for(d=0;d<n.length;d++)if((T=n[d])&&(E?T.localName==E:T.nodeType==3)){a=T,n[d]=null;break}}if(!a){if(x=u.ownerDocument||document,!E)return x.createTextNode(M);a=x.createElementNS(i,E,M.is?M:u),r&&(I.__m&&I.__m(e,n),r=!1),n=null}if(E){if(u=E=="template"&&a.content||a,n=E=="textarea"&&M.defaultValue!=null?null:n&&ja.call(u.childNodes),!r&&n)for(_={},d=0;d<a.attributes.length;d++)_[(T=a.attributes[d]).name]=T.value;for(d in _)T=_[d],d=="dangerouslySetInnerHTML"?k=T:d=="children"||d in M||d=="value"&&"defaultValue"in M||d=="checked"&&"defaultChecked"in M||ra(a,d,null,T,i);for(d in M)T=M[d],d=="children"?m=T:d=="dangerouslySetInnerHTML"?v=T:d=="value"?q=T:d=="checked"?p=T:r&&typeof T!="function"||_[d]===T||ra(a,d,T,_[d],i);v?(r||k&&(v.__html==k.__html||v.__html==a.innerHTML)||(a.innerHTML=v.__html),e.__k=[]):(k&&(a.textContent=""),(E=="foreignObject"||i=="http://www.w3.org/1998/Math/MathML"&&on.test(E))&&(i="http://www.w3.org/1999/xhtml"),_t(u,m,e,t,s,i,n,l,n?n[0]:t.__k&&Ce(t,0),r,c),n&&n.some(we)),r&&E!="textarea"||(d="value",E=="progress"&&q==null?a.removeAttribute(d):q==null||q===a[d]&&(E!="progress"||q)||ra(a,d,q,_[d],i),d="checked",p!=null&&p!=a[d]&&ra(a,d,p,_[d],i))}else _===M||r&&a.data==M||(a.data=M);return a}function Wa(a,e,t,s){try{typeof a=="function"?e?e.__x=a(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():a(null)):a.current=e}catch(i){I.__e(i,t)}}function Fa(a,e,t){var s,i,n,l;if(I.unmount&&I.unmount(a),!(s=a.ref)||s.current&&s.current!=a.__e||Wa(s,null,e,a),s=a.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(r){I.__e(r,e)}s.__P=s.__n=null}if(s=a.__k)for(l=0;l<s.length;l++)s[l]&&Fa(s[l],e,typeof a.type!="function"||t&&!a.props.__P);t||((s=a.__c)&&(s=s.__z)&&(i=da(s,n=[]))&&(s==a.__e&&n.some(we),we(i),we(s)),we(a.__e)),a.__e=a.__c=a.__=null}function pn(a,e,t){return this.constructor(a,t)}function ma(a,e){var t,s,i,n;I.__&&I.__(a,e),e.nodeType==9&&(e=e.documentElement),s=(t=a&&32&a.__u)?null:e.__k,e.__k=He(Te,{children:[a]}),i=[],n=[],Oa(e,e.__k,s||pa,pa,e.namespaceURI,s?null:e.firstChild?ja.call(e.childNodes):null,i,s?s.__e:e.firstChild,t,n),St(i,e.__k,n),e.__k.props.children=null}I={__e:function(a,e,t,s){for(var i,n,l;e=e.__;)if((i=e.__c)&&(e=i.__v)&&!(1&i.__g)){i.__g|=4;try{if((l=(n=i.constructor)&&n.getDerivedStateFromError)&&i.setState(n.getDerivedStateFromError(a)),i.componentDidCatch&&(i.componentDidCatch(a,s||{}),l=1),l&&8&i.__g)return void(i.__g|=2)}catch(r){a=r}}throw ua=0,a}},$t=0,Ba=function(a){return a!=null&&a.constructor===Ge},ge.prototype.setState=function(a,e){var t=this.__s;t&&t!=this.state||(t=this.__s=Se({},this.state)),typeof a=="function"&&(a=a(Se({},t),this.props)),a&&(Se(t,a),this.__v&&(e&&this.__k.push(e),ht(this)))},ge.prototype.forceUpdate=function(a){this.__v&&(this.__g|=4,a&&this.__h.push(a),ht(this))},ge.prototype.render=Te,fe=[],ua=0,ft=function(a,e){return a.__v.__b-e.__v.__b},ca=Symbol(),gt=/(PointerCapture)$|Capture$/i,za=0,qa={},ln=0;var Tt=function(a,e,t,s){var i;e[0]=0;for(var n=1;n<e.length;n++){var l=e[n++],r=e[n]?(e[0]|=l?1:2,t[e[n++]]):e[++n];l===3?s[0]=r:l===4?s[1]=Object.assign(s[1]||{},r):l===5?(s[1]=s[1]||{})[e[++n]]=r:l===6?s[1][e[++n]]+=r+"":l?(i=a.apply(r,Tt(a,r,t,["",null])),s.push(i),r[0]?e[0]|=2:(e[n-2]=0,e[n]=i)):s.push(r)}return s},Ct=new Map;function Ua(a){var e=Ct.get(this);return e||(e=new Map,Ct.set(this,e)),(e=Tt(this,e.get(a)||(e.set(a,e=function(t){for(var s,i,n=1,l="",r="",c=[0],u=function(k){n===1&&(k||(l=l.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,k,l):n===3&&(k||l)?(c.push(3,k,l),n=2):n===2&&l==="..."&&k?c.push(4,k,0):n===2&&l&&!k?c.push(5,0,!0,l):n>=5&&((l||!k&&n===5)&&(c.push(n,0,l,i),n=6),k&&(c.push(n,k,0,i),n=6)),l=""},d=0;d<t.length;d++){d&&(n===1&&u(),u(d));for(var v=0;v<t[d].length;v++)s=t[d][v],n===1?s==="<"?(u(),c=[c],n=3):l+=s:n===4?l==="--"&&s===">"?(n=1,l=""):l=s+l[0]:r?s===r?r="":l+=s:s==='"'||s==="'"?r=s:s===">"?(u(),n=1):n&&(s==="="?(n=5,i=l,l=""):s==="/"&&(n<5||t[d][v+1]===">")?(u(),n===3&&(c=c[0]),n=c,(c=c[0]).push(2,0,n),n=0):s===" "||s==="\t"||s===`
`||s==="\r"?(u(),n=2):l+=s),n===3&&l==="!--"&&(n=4,c=c[0])}return u(),c}(a)),e),arguments,[])).length>1?e:e[0]}var o=Ua.bind(Ke);var Nt,Ie,Mt,vn=Object.is,Pt=0,qt=[],ha=[],Q=I,{__r:Rt,diffed:Dt,__c:At,unmount:It}=Q;function mn(a){var e=Nt++;Q.__h&&Q.__h(Ie,e,Pt||a),Pt=0;var t=Ie.__H||(Ie.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function Ha(a,e){var t=mn(7);return $n(t.__H,e)&&(t.__=a(),t.__H=e),t.__}function Bt(a){for(var e,t=[],s=function(){try{Qe(e)}catch(i){a?Q.__e(i,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw i},t.push(e))}};e=ha.shift();)s();ha=t}function hn(){var a;do for(Bt(1);a=qt.shift();){var e=a.__H;if(a.__P&&e)try{e.__h.some(Qe),e.__h.some(Va),e.__h=[]}catch(t){e.__h=[],Q.__e(t,a.__v)}}while(ha.length)}Q.__k=Bt,Q.__r=function(a){Rt&&Rt(a);var e=a.__c,t=e.__H;t&&(Ie==e?e.__h=[]:(t.__h.some(Qe),t.__h.some(Va)),t.__h=[],t.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),Ie=e,Nt=0},Q.diffed=function(a){Dt&&Dt(a);var e=a.__c;e&&e.__H&&(e.__H.__h.length&&Lt(qt.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Ie=null},Q.__c=function(a,e){e.some(function(t){try{t.__h.some(Qe),t.__h=t.__h.filter(function(s){return!s.__||Va(s)})}catch(s){t.__h=[function(){throw s}]}}),At&&At(a,e)},Q.unmount=function(a){It&&It(a);var e,t,s=a.__c;s&&s.__H&&(s.__H.__.some(function(i){try{if(i.__P&&i.__c){if(t===void 0){for(t=a.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}i.__P=t,Lt(ha.push(i))}else Qe(i)}catch(n){e=n}}),s.__H=void 0,e&&Q.__e(e,s.__v))};var Et=typeof requestAnimationFrame=="function";function yn(a){var e=function(){clearTimeout(t),Et&&cancelAnimationFrame(s),setTimeout(a)},t=setTimeout(e,35),s=Et&&requestAnimationFrame(e)}function Lt(a){a!=1&&Mt==Q.requestAnimationFrame||((Mt=Q.requestAnimationFrame)||yn)(hn)}function Qe(a){var e=a.__c;typeof e=="function"&&(a.__c=void 0,e())}function Va(a){a.__c=a.__()}function $n(a,e){return!a||a.length!=e.length||e.some(function(t,s){return!vn(t,a[s])})}var fn=Symbol.for("preact-signals");function ga(){if(!(ue>1)){var a,e=!1;(function(){var i=$a;$a=void 0;while(i!==void 0){var n=i.S;if(n.v===i.v){for(var l=n.t;l!==void 0;l=l.x)if(l.i===i.i)l.i=n.i}i=i.o}})();while(Ye!==void 0){var t=Ye;Ye=void 0,ya++;while(t!==void 0){var s=t.u;if(t.u=void 0,t.f&=-3,!(8&t.f)&&jt(t))try{t.c()}catch(i){if(!e)a=i,e=!0}t=s}}if(ya=0,ue--,e)throw a}else ue--}function Ka(a){if(ue>0)return a();Ga=++gn,ue++;try{return a()}finally{ga()}}var Je,W=void 0;function Ze(a){var e=W,t=Je;W=void 0,Je=void 0;try{return a()}finally{W=e,Je=t}}var Ye=void 0,ue=0,ya=0,gn=0,Ga=0,$a=void 0,fa=0;function zt(a){if(W!==void 0){var e=a.n;if(e===void 0||e.t!==W){if(e={i:0,S:a,p:W.s,n:void 0,t:W,e:void 0,x:void 0,r:e},W.s!==void 0)W.s.n=e;if(W.s=e,a.n=e,32&W.f)a.S(e);return e}else if(e.i===-1){if(e.i=0,e.n!==void 0){if(e.n.p=e.p,e.p!==void 0)e.p.n=e.n;e.p=W.s,e.n=void 0,W.s.n=e,W.s=e}return e}}}function H(a,e){this.v=a,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=e==null?void 0:e.watched,this.Z=e==null?void 0:e.unwatched,this.name=e==null?void 0:e.name}H.prototype.brand=fn;H.prototype.h=function(){return!0};H.prototype.S=function(a){var e=this,t=this.t;if(t!==a&&a.e===void 0)if(a.x=t,this.t=a,t!==void 0)t.e=a;else Ze(function(){var s;(s=e.W)==null||s.call(e)})};H.prototype.U=function(a){var e=this;if(this.t!==void 0){var{e:t,x:s}=a;if(t!==void 0)t.x=s,a.e=void 0;if(s!==void 0)s.e=t,a.x=void 0;if(a===this.t){if(this.t=s,s===void 0)Ze(function(){var i;(i=e.Z)==null||i.call(e)})}}};H.prototype.subscribe=function(a){var e=this;return ne(function(){var t=e.value;Ze(function(){return a(t)})},{name:"sub"})};H.prototype.valueOf=function(){return this.value};H.prototype.toString=function(){return this.value+""};H.prototype.toJSON=function(){return this.value};H.prototype.peek=function(){var a=this;return Ze(function(){return a.value})};Object.defineProperty(H.prototype,"value",{get:function(){var a=zt(this);if(a!==void 0)a.i=this.i;return this.v},set:function(a){if(a!==this.v){if(ya>100)throw Error("Cycle detected");(function(t){if(ue!==0&&ya===0){if(t.l!==Ga)t.l=Ga,$a={S:t,v:t.v,i:t.i,o:$a}}})(this),this.v=a,this.i++,fa++,ue++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{ga()}}}});function g(a,e){return new H(a,e)}function jt(a){for(var e=a.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function Ot(a){for(var e=a.s;e!==void 0;e=e.n){var t=e.S.n;if(t!==void 0)e.r=t;if(e.S.n=e,e.i=-1,e.n===void 0){a.s=e;break}}}function Wt(a){var e=a.s,t=void 0;while(e!==void 0){var s=e.p;if(e.i===-1){if(e.S.U(e),s!==void 0)s.n=e.n;if(e.n!==void 0)e.n.p=s}else t=e;if(e.S.n=e.r,e.r!==void 0)e.r=void 0;e=s}a.s=t}function Me(a,e){H.call(this,void 0,e),this.x=a,this.s=void 0,this.g=fa-1,this.f=4}Me.prototype=new H;Me.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32)return!0;if(this.f&=-5,this.g===fa)return!0;if(this.g=fa,this.f|=1,this.i>0&&!jt(this))return this.f&=-2,!0;var a=W;try{Ot(this),W=this;var e=this.x();if(16&this.f||this.v!==e||this.i===0)this.v=e,this.f&=-17,this.i++}catch(t){this.v=t,this.f|=16,this.i++}return W=a,Wt(this),this.f&=-2,!0};Me.prototype.S=function(a){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}H.prototype.S.call(this,a)};Me.prototype.U=function(a){if(this.t!==void 0){if(H.prototype.U.call(this,a),this.t===void 0){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}}};Me.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var a=this.t;a!==void 0;a=a.x)a.t.N()}};Object.defineProperty(Me.prototype,"value",{get:function(){if(1&this.f)throw Error("Cycle detected");var a=zt(this);if(this.h(),a!==void 0)a.i=this.i;if(16&this.f)throw this.v;return this.v}});function Ee(a,e){return new Me(a,e)}function Ft(a){var e=a.j;if(a.j=void 0,typeof e=="function"){ue++;var t=W;W=void 0;try{e()}catch(s){throw a.f&=-2,a.f|=8,Qa(a),s}finally{W=t,ga()}}}function Qa(a){for(var e=a.s;e!==void 0;e=e.n)e.S.U(e);a.x=void 0,a.s=void 0,Ft(a)}function bn(a){if(W!==this)throw Error("Out-of-order effect");Wt(this),W=a,this.f&=-2;try{if(8&this.f)Qa(this)}finally{ga()}}function Le(a,e){if(this.x=a,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=e==null?void 0:e.name,Je)Je.push(this)}Le.prototype.c=function(){var a=this.S();try{if(8&this.f)return;if(this.x===void 0)return;var e=this.x();if(typeof e=="function")this.j=e}finally{a()}};Le.prototype.S=function(){if(1&this.f)throw Error("Cycle detected");this.f|=1,this.f&=-9,Ft(this),Ot(this),ue++;var a=W;return W=this,bn.bind(this,a)};Le.prototype.N=function(){if(!(2&this.f))this.f|=2,this.u=Ye,Ye=this};Le.prototype.d=function(){if(this.f|=8,!(1&this.f))Qa(this)};Le.prototype.dispose=function(){this.d()};function ne(a,e){var t=new Le(a,e);try{t.c()}catch(i){throw t.d(),i}var s=t.d.bind(t);return s[Symbol.dispose]=s,s}var Ut,ka,ba,kn=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__;var Vt=[];ne(function(){Ut=this.N})();function Ne(a,e){I[a]=e.bind(null,I[a]||function(){})}function Xe(a){if(ba){var e=ba;ba=void 0,e()}ba=a&&a.S()}function Ht(a){var e=this,t=a.data,s=xn(t);s.name="ReactiveDom",s.value=t;var i=Ha(function(){var r=e,c=e.__v;while(c=c.__)if(c.__c){c.__c.__$f|=4;break}var u=Ee(function(){var m=s.value.value;return m===0?0:m===!0?"":m||""}),d=Ee(function(){return!Array.isArray(u.value)&&!Ba(u.value)}),v=ne(function(){if(this.N=Gt,d.value){var m=u.value;if(r.__v&&r.__v.__e&&r.__v.__e.nodeType===3)r.__v.__e.data=m}}),k=e.__$u.d;return e.__$u.d=function(){v(),k.call(this)},[d,u]},[]),n=i[0],l=i[1];return n.value?l.peek():l.value}Ht.displayName="ReactiveTextNode";Object.defineProperties(H.prototype,{constructor:{configurable:!0,value:Ke(Te,null).constructor},type:{configurable:!0,value:Ht},props:{configurable:!0,get:function(){var a=this;return{data:{get value(){return a.value}}}}},__b:{configurable:!0,value:1}});Ne("__b",function(a,e){if(Xe(),ka=void 0,typeof e.type=="string"){var t,s=e.props;for(var i in s)if(i!=="children"){var n=s[i];if(n instanceof H){if(!t)e.__np=t={};t[i]=n,s[i]=n.peek()}}}a(e)});Ne("__r",function(a,e){if(a(e),e.type!==Te){Xe();var t,s=e.__c;if(s){if(s.__$f&=-2,(t=s.__$u)===void 0)s.__$u=t=function(i,n){var l;return ne(function(){l=this},{name:n}),l.c=i,l}(function(i){return function(){var n;if(kn)(n=this.y)==null||n.call(this);i.__$f|=1,i.setState({})}}(s),typeof e.type=="function"?e.type.displayName||e.type.name:"")}ka=s,Xe(t)}});Ne("__e",function(a,e,t,s){Xe(),ka=void 0,a(e,t,s)});Ne("diffed",function(a,e){Xe(),ka=void 0;var t;if(typeof e.type=="string"&&(t=e.__e)){var{__np:s,props:i}=e,n=t.U;if(n)for(var l in n){var r=n[l];if(!(r===void 0||s&&(l in s)))r.d(),n[l]=void 0}if(s){if(!n)n={},t.U=n;for(var c in s){var u=n[c],d=s[c];if(u===void 0)u=_n(t,c,d,i),n[c]=u;else u.o(d,i)}}}a(e)});function _n(a,e,t,s){var i=e in a&&a.ownerSVGElement===void 0,n=g(t);return{o:function(l,r){n.value=l,s=r},d:ne(function(){this.N=Gt;var l=n.value.value;if(s[e]!==l)if(s[e]=l,i)a[e]=l;else if(l!=null&&(l!==!1||e[4]==="-"))a.setAttribute(e,l);else a.removeAttribute(e)})}}Ne("unmount",function(a,e){if(typeof e.type=="string"){var t=e.__e;if(t){var s=t.U;if(s){t.U=void 0;for(var i in s){var n=s[i];if(n)n.d()}}}var l=e.__np;if(l){var r=e.props;for(var c in l)r[c]=l[c]}e.__np=void 0}else{var u=e.__c;if(u){u.__$f|=8;var d=u.__$u;if(d)u.__$u=void 0,d.d()}}a(e)});Ne("__h",function(a,e,t,s){if(s<3)e.__$f|=2;a(e,t,s)});ge.prototype.shouldComponentUpdate=function(a,e){if(this.__R)return!0;var t=this.__$u,s=t&&t.s!==void 0;for(var i in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var n=2&this.__$f;if(!(s||n||4&this.__$f))return!0;if(1&this.__$f)return!0}else{if(!(s||4&this.__$f))return!0;if(3&this.__$f)return!0}for(var l in a)if(l!=="__source"&&a[l]!==this.props[l])return!0;for(var r in this.props)if(!(r in a))return!0;return!1};function xn(a,e){return Ha(function(){return g(a,e)},[])}var wn=function(a){queueMicrotask(function(){queueMicrotask(a)})};function Sn(){Ka(function(){var a;while(a=Vt.shift())Ut.call(a)})}function Gt(){if(Vt.push(this)===1)(I.requestAnimationFrame||wn)(Sn)}var Ja={home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',square:'<rect x="4" y="4" width="16" height="16" rx="3"/>',letter:'<path d="M4 20 12 4l8 16"/><path d="M8.5 14h7"/>',headphones:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',pen:'<path d="m16 3 5 5-9.5 9.5L7 19l1.5-4.5z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',flag:'<path d="M5 21V4h13l-2.5 4.5L18 13H5"/>',check:'<path d="m4 12.5 5 5L20 6.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chevronRight:'<path d="m9 5 7 7-7 7"/>',chevronLeft:'<path d="m15 5-7 7 7 7"/>',chevronDown:'<path d="m5 9 7 7 7-7"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.1 2.1M19.1 4.9 16.9 7.1M7.1 16.9 4.9 19.1"/>',download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 21h16"/>',upload:'<path d="M12 21V9m0 0 4 4M12 9 8 13"/><path d="M4 3h16"/>',database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',shield:'<path d="M12 3 4 6v6c0 5 3.4 7.7 8 9 4.6-1.3 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',sparkles:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2"/>',warn:'<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17.5v.5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 8v.5M12 11v6"/>',keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.5M9 10h.5M12 10h.5M15 10h.5M18 10h.5M6 14h12"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',pause:'<path d="M7 4v16M17 4v16"/>',edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="m13 7 4 4"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',external:'<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v6H4V6h6"/>',brain:'<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5.5A3 3 0 0 0 6 17a3 3 0 0 0 3 3 2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5.5A3 3 0 0 1 18 17a3 3 0 0 1-3 3 2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'};var Cn=(a,e)=>a===null||a===void 0?e:a,S=({name:a,size:e=20,label:t})=>o`
  <svg width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden=${t?void 0:"true"} role=${t?"img":void 0} aria-label=${t}
    dangerouslySetInnerHTML=${{__html:Ja[a]||Ja.square}}></svg>`,h=({variant:a="subtle",size:e="md",loading:t,disabled:s,icon:i,children:n,...l})=>o`
  <button class=${["btn",`btn-${a}`,e==="sm"?"btn-sm":"",e==="lg"?"btn-lg":"",t?"loading":""].join(" ")}
    disabled=${s||t} aria-busy=${t?"true":"false"} ...${l}>
    ${i?S({name:i,size:e==="sm"?14:16}):null}${n}
  </button>`,Kt=({name:a,label:e,size:t=18,...s})=>o`
  <button class="icon-btn" aria-label=${e} title=${e} ...${s}>${S({name:a,size:t})}</button>`,f=({variant:a="",children:e,...t})=>o`
  <span class=${["badge",a?`badge-${a}`:""].join(" ")} ...${t}>${e}</span>`,aa={"not-started":"",learned:"accent",practised:"warning",mastered:"success",proven:"success",needs:"danger",uncertain:"warning",missed:"danger",completed:"success"},Y=({value:a,max:e=100,variant:t=""})=>o`
  <div class=${["progress",t].join(" ")} role="progressbar" aria-valuenow=${Math.round(a)} aria-valuemin="0" aria-valuemax=${e}>
    <span style=${"width:"+Math.max(0,Math.min(100,a/e*100))+"%"}></span>
  </div>`,b=({pad:a=!0,children:e,...t})=>o`<div class="card ${a?"card-pad":""}" ...${t}>${e}</div>`;var D=({label:a,value:e,unit:t,delta:s,icon:i,empty:n})=>o`
  <div class="card stat">
    ${i?o`<div class="row muted">${S({name:i,size:16})}</div>`:null}
    <span class="kicker">${a}</span>
    <b class="num">${n?"—":e}${t?o`<span class="xs muted"> ${t}</span>`:null}</b>
    ${s!==void 0?o`<span class="delta">${s}</span>`:null}
  </div>`,Qt=({tabs:a,active:e,onSelect:t})=>o`
  <div class="tabs" role="tablist">
    ${a.map((s)=>o`
      <button class="tab" role="tab" aria-selected=${String(e===s.id)} onClick=${()=>t(s.id)}>${s.label}</button>`)}
  </div>`,_a=()=>o`<span class="spin" role="status" aria-label="Loading"></span>`,R=({lines:a=3})=>o`<div aria-hidden="true">${Array.from({length:a},()=>o`<div class="skeleton" style=${"height:14px;margin:8px 0"}>·</div>`)}</div>`,C=({icon:a="info",title:e,body:t,action:s})=>o`
  <div class="empty">
    ${S({name:a,size:28})}
    <b>${e}</b>
    ${t?o`<p class="small">${t}</p>`:null}
    ${s||null}
  </div>`,j=({label:a,help:e,error:t,children:s})=>o`
  <div class="field">
    ${a?o`<label>${a}</label>`:null}
    ${s}
    ${e&&!t?o`<span class="help">${e}</span>`:null}
    ${t?o`<span class="error" role="alert">${t}</span>`:null}
  </div>`,N=(a)=>o`<input class="input" ...${a} />`;var Z=({options:a,...e})=>o`
  <select class="select" ...${e}>
    ${a.map((t)=>o`<option value=${t.value} selected=${t.value===e.value?!0:void 0}>${t.label}</option>`)}
  </select>`;var Jt=({value:a,onInput:e,placeholder:t,...s})=>o`
  <div class="search">
    <span class="search-icon">${S({name:"search",size:14})}</span>
    <input class="input" type="search" value=${a} placeholder=${t||"Search…"} onInput=${(i)=>e(i.target.value)} ...${s} />
  </div>`,pe=({columns:a,rows:e,rowKey:t,empty:s})=>o`
  ${e.length===0&&s?s:o`
  <div class="table-wrap"><table class="data">
    <thead><tr>${a.map((i)=>o`<th class=${i.sortable?"sortable":""} style=${i.align?"text-align:"+i.align:""} title=${i.sortable?"Sort":void 0}>${i.title}</th>`)}</tr></thead>
    <tbody>${e.map((i,n)=>o`<tr>${a.map((l)=>o`<td class=${l.mono?"mono":""}>${l.render?l.render(i,n):Cn(i[l.key],"—")}</td>`)}</tr>`)}</tbody>
  </table></div>`}`,ta=({page:a,pages:e,total:t,onPage:s})=>o`
  <nav class="pagination" aria-label="Pagination">
    <button class="icon-btn" aria-label="Previous page" disabled=${a<=1} onClick=${()=>s(a-1)}>${S({name:"chevronLeft",size:16})}</button>
    <span class="num">${t===0?0:(a-1)*1+1}–${Math.min(a*1,e)} / ${e} pages · ${t}</span>
    <button class="icon-btn" aria-label="Next page" disabled=${a>=e} onClick=${()=>s(a+1)}>${S({name:"chevronRight",size:16})}</button>
  </nav>`,Yt=(a)=>{if(!a)return;a.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")[0]?.focus()},xa=({open:a,title:e,onClose:t,children:s,footer:i,width:n})=>a?o`
  <div class="overlay-scrim" role="presentation" onClick=${(l)=>{if(l.target===l.currentTarget)t()}}>
    <div class="dialog" role="dialog" aria-modal="true" aria-label=${e} ref=${Yt} style=${n?"width:min("+n+",100%)":""}>
      <div class="dialog-head"><h2>${e}</h2>${Kt({name:"x",label:"Close",onClick:t})}</div>
      <div class="dialog-body">${s}</div>
      ${i?o`<div class="dialog-foot">${i}</div>`:null}
    </div>
  </div>`:null,Zt=({open:a,title:e,onClose:t,children:s})=>a?o`
  <div class="drawer-scrim" role="presentation" onClick=${t}></div>
  <aside class="drawer" role="dialog" aria-modal="true" aria-label=${e} ref=${Yt}>
    <div class="drawer-head"><h3>${e}</h3>${Kt({name:"x",label:"Close",onClick:t})}</div>
    <div class="drawer-body">${s}</div>
  </aside>`:null,ea=g([]),Tn=0;function w(a,e="ok"){let t=++Tn;ea.value=[...ea.value,{id:t,text:a,kind:e}],setTimeout(()=>{ea.value=ea.value.filter((s)=>s.id!==t)},3600)}var Xt=()=>o`<div class="toast-root" aria-live="polite" aria-atomic="true">
  ${ea.value.map((a)=>o`<div class=${["toast",a.kind].join(" ")} key=${a.id}>${a.text}</div>`)}
</div>`,es=({onClick:a,active:e})=>o`
  <button class="btn btn-subtle andon-btn" aria-label=${e?"Recovery mode is active":"Stop the line — recovery mode"}
    title=${e?"Recovery mode is active":"Stop the line"} onClick=${a}>
    ${S({name:e?"play":"stop",size:16})}
    <span class="andon-label">${e?"Recovery mode":"Andon · stop the line"}</span>
  </button>`,as=({reason:a,onClear:e})=>o`
  <div class="recovery-banner" role="status" aria-live="polite">
    <div class="row" style=${"gap:var(--sp-2);align-items:center"}>
      ${S({name:"alertCircle",size:18,label:"Recovery mode"})}
      <div style=${"flex:1;min-width:0"}>
        <div class="kicker" style=${"text-transform:none;font-weight:600"}>Recovery mode</div>
        <div class="small">${a||"The line is stopped. Protected core takes priority; everything else is deferred."}</div>
      </div>
      ${e?o`<button class="btn btn-sm" onClick=${e}>Resume normal plan</button>`:null}
    </div>
  </div>`,ts=({mark:a})=>{let e=a||{},t=e.capacity||{},s=e.items||{},i=t.spentPct===null||t.spentPct===void 0?null:Math.min(100,Math.round(t.spentPct));return o`<div class="stack" style=${"gap:12px"}>
    <div>
      <div class="spread"><span class="kicker">Minutes</span><span class="xs muted">${e.minutesPlannedSource?"planned: "+e.minutesPlannedSource:"no snapshot yet"}</span></div>
      <div class="spread"><b class="num">${e.minutesActual??0}</b><span class="small muted">of ${e.minutesPlanned??"—"} min planned${i!==null?" · "+i+"%":""}</span></div>
      ${e.minutesPlanned?o`<${Y} value=${i??0} max=${100} variant=${i>=100?"success":""} />`:null}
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
  </div>`};var be=({series:a,labels:e,width:t=560,height:s=180,yMax:i})=>{let n=e.length;if(!n)return C({title:"No data yet",body:"Charts appear after your first attempts."});let l=i||Math.max(1,...a.flatMap((u)=>u.map((d)=>d||0))),r=(u)=>u/Math.max(1,n-1)*(t-40)+30,c=(u)=>s-24-(u||0)/l*(s-40);return o`<svg class="chart" viewBox=${"0 0 "+t+" "+s} role="img" aria-label="Line chart">
    ${[0,.5,1].map((u)=>o`<line class="grid-line" x1="30" x2=${t-10} y1=${s-24-u*(s-40)} y2=${s-24-u*(s-40)} />`)}
    ${a.map((u,d)=>o`<polyline class="series" style=${"stroke:var(--chart-"+(d%6+1)+")"} points=${u.map((v,k)=>r(k)+","+c(v)).join(" ")} />`)}
    ${a.length===1?a[0].map((u,d)=>o`<circle cx=${r(d)} cy=${c(u)} r="2.5" style=${"fill:var(--accent)"} />`):null}
    ${e.map((u,d)=>(n<=14||d%Math.ceil(n/8)===0)&&d>0?o`<text x=${r(d)} y=${s-8} text-anchor="middle">${u}</text>`:null)}
  </svg>`},Ya=({values:a,labels:e,width:t=560,height:s=180,color:i=1})=>{let n=a.length;if(!n)return C({title:"No data yet"});let l=Math.max(1,...a),r=(t-40)/n,c=(u)=>s-24-u/l*(s-40);return o`<svg class="chart" viewBox=${"0 0 "+t+" "+s} role="img" aria-label="Bar chart">
    ${a.map((u,d)=>o`<rect class="bar" x=${20+d*r+r*.15} y=${c(u)} width=${r*.7} height=${Math.max(1,s-24-c(u))} style=${"fill:var(--chart-"+i+")"} />`)}
    ${e.map((u,d)=>n<=12||d%Math.ceil(n/8)===0?o`<text x=${20+d*r+r/2} y=${s-8} text-anchor="middle">${u}</text>`:null)}
  </svg>`};var Za={offline:!1};async function wa(a,e="GET",t){try{let s=await fetch(a,{method:e,headers:t===void 0?void 0:{"content-type":"application/json"},body:t===void 0?void 0:JSON.stringify(t)}),n=(s.headers.get("content-type")||"").includes("json")?await s.json().catch(()=>({})):await s.text();if(!s.ok){let l=n&&n.error||`Request failed (${s.status})`;if(s.status>=500)throw Za.offline=!0,Error(l);if(s.status>=400&&s.status<500)w(l,"err");let r=Error(l);throw r.status=s.status,r}return Za.offline=!1,n}catch(s){if(s instanceof TypeError)Za.offline=!0,w("Cannot reach the local Rainforce server.","err");throw s}}var P=(a)=>wa(a),A=(a,e)=>wa(a,"POST",e);var ss=(a,e)=>wa(a,"PUT",e),ns=(a)=>wa(a,"DELETE");function qe(a,e,t="application/json"){let s=new Blob([e],{type:`${t}; charset=utf-8`}),i=URL.createObjectURL(s),n=document.createElement("a");n.href=i,n.download=a,n.click(),setTimeout(()=>URL.revokeObjectURL(i),4e3)}var U=g(null),Be=g(!1),J=g("idle"),ze=g("system"),X=g("/"),ke=g(!1);async function ie(){try{U.value=await P("/api/bootstrap"),Be.value=!0,ze.value=U.value?.settings?.theme||"system",is()}catch{Be.value=!1}}function is(){let a=ze.value,e=a==="dark"||a==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",e?"dark":"light"),document.documentElement.setAttribute("data-density",U.value?.settings?.density||"standard"),document.documentElement.setAttribute("data-text",U.value?.settings?.text_size==="large"?"large":"standard")}async function Sa(a){ze.value=a,is(),await Mn({theme:a})}async function Mn(a){J.value="saving";try{await Pn(a),J.value="saved",setTimeout(()=>{if(J.value==="saved")J.value="idle"},1800)}catch{J.value="failed"}}var Pn=async(a)=>{if(!(await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(a)})).ok)throw Error("Settings update failed")};function ee(){J.value="saving"}function ae(){J.value="saved",setTimeout(()=>{if(J.value==="saved")J.value="idle"},1800)}function te(){J.value="failed"}function ls(){A("/api/state/route",{route:X.value,selectedDay:U.value?.state?.selected_day??2,anchor:null}).catch(()=>{})}var Ri=Ee(()=>U.value?.counters??null);var Rn=[{from:"/home",to:"/",match:"exact"},{from:"/math",to:"/sat/math",match:"exact"},{from:"/reading",to:"/sat/reading-writing",match:"exact"},{from:"/math/",to:"/sat/topic/",match:"legacyTopic"},{from:"/reading/",to:"/sat/topic/",match:"legacyTopic"},{from:"/desmos",to:"/sat/desmos",match:"exact"},{from:"/desmos/",to:"/sat/desmos/",match:"prefix"},{from:"/vocabulary",to:"/revision/vocabulary",match:"exact"},{from:"/vocabulary/day-",to:"/revision/vocabulary?day=",match:"legacyVocab"},{from:"/mocks",to:"/analytics/mocks",match:"exact"},{from:"/mocks/day-",to:"/analytics/mocks",match:"dropSuffix"}];function os(a,e=""){for(let t of Rn){if(t.match==="exact"&&a===t.from)return t.to+(e||"");if(t.match==="prefix"&&a.startsWith(t.from)&&a!==t.from)return t.to+a.slice(t.from.length);if(t.match==="dropSuffix"&&a.startsWith(t.from))return t.to+(e||"");if(t.match==="legacyTopic"&&a.startsWith(t.from)){let s=a.split("/").filter(Boolean);if(s.length===4)return`/sat/topic/${s[2]}/${s[3]}`+(e||"");continue}if(t.match==="legacyVocab"&&a.startsWith("/vocabulary/day-"))return`/revision/vocabulary?day=${a.slice(16)}`+(e&&!e.startsWith("?")?`&${e.slice(1)}`:e||"")}if(/^\/task\/[^/]+$/.test(a))return"/plan"+(e||"");return null}var rs=[];function cs(a,e,t,s){rs.push({path:a,title:e,render:t,sub:s})}function Dn(a,e){let t=a.split("/").filter(Boolean),s=e.split("/").filter(Boolean);if(t.length!==s.length)return null;let i={};for(let n=0;n<t.length;n++){if(t[n].startsWith(":")){i[t[n].slice(1)]=decodeURIComponent(s[n]);continue}if(t[n]!==s[n])return null}return i}function y(a,e=!1){if(e)history.replaceState(null,"",a);else history.pushState(null,"",a);X.value=a,ke.value=!1,ls(),window.scrollTo({top:0})}function ds(a){let e=String(a).split(/[?#]/)[0]||"/",t=os(e,location.search||"");if(t&&t!==e)return{redirect:t};for(let s of rs){let i=Dn(s.path,e);if(i)return{def:s,params:i}}return null}function us(){window.addEventListener("popstate",()=>{X.value=`${location.pathname}${location.search}${location.hash}`}),document.addEventListener("click",(a)=>{let e=a.target?.closest?.("a");if(!e)return;let t=e.getAttribute("href");if(!t||!t.startsWith("/")||t.startsWith("//"))return;if(e.hasAttribute("download")||e.getAttribute("target")==="_blank")return;a.preventDefault(),y(t)})}var Ca="2.1.5";var ps=[{group:"Workspace",items:[{path:"/",label:"Overview",icon:"home"},{path:"/ledger",label:"Ledger",icon:"chart"},{path:"/verdict",label:"Verdict",icon:"flag"},{path:"/plan",label:"Plan",icon:"calendar"}]},{group:"SAT",items:[{path:"/sat",label:"SAT Workspace",icon:"target"},{path:"/sat/math",label:"Math",icon:"square"},{path:"/sat/reading-writing",label:"Reading & Writing",icon:"book"},{path:"/sat/desmos",label:"Desmos mini-course",icon:"chart"},{path:"/sat/progress",label:"SAT Progress",icon:"layers"}]},{group:"IELTS",items:[{path:"/ielts",label:"IELTS Workspace",icon:"globe"},{path:"/ielts/assessments",label:"Assessments",icon:"pen"},{path:"/ielts/progress",label:"IELTS Progress",icon:"layers"}]},{group:"Shared",items:[{path:"/practice",label:"Practice",icon:"brain"},{path:"/practice/exam",label:"Examination Center",icon:"clock"},{path:"/revision",label:"Revision",icon:"refresh"},{path:"/revision/vocabulary",label:"Vocabulary Deck",icon:"letter"},{path:"/revision/mistakes",label:"Mistake Library",icon:"warn"},{path:"/analytics",label:"Analytics",icon:"chart"},{path:"/resources",label:"Resources",icon:"list"}]},{group:"System",items:[{path:"/data",label:"Data",icon:"database"},{path:"/settings",label:"Settings",icon:"settings"}]}],oe=g(!1),Xa=g(""),je=g([]);function et(){let a=[];for(let e of ps)for(let t of e.items)a.push({label:t.label,kicker:"Page",run:()=>y(t.path)});a.push({label:"Start exam module",kicker:"Action",run:()=>y("/practice/exam")},{label:"Review due vocabulary",kicker:"Action",run:()=>y("/revision/vocabulary?due=true")},{label:"Mistake library",kicker:"Action",run:()=>y("/revision/mistakes")},{label:"Export backup",kicker:"Action",run:()=>y("/data")},{label:"Data inspection",kicker:"Action",run:()=>y("/data/inspect")},{label:"Settings",kicker:"Action",run:()=>y("/settings")}),P("/api/sat/topics").then((e)=>{for(let t of e.topics||[])a.push({label:t.title,kicker:`SAT · ${t.domain}`,run:()=>y(`/sat/topic/${t.id}/foundation`)});je.value=a}).catch(()=>{je.value=a}),P("/api/revision/vocabulary?pageSize=100").then((e)=>{for(let t of e.items||[])a.push({label:t.word,kicker:"Vocabulary",run:()=>y("/revision/vocabulary")});je.value=a}).catch(()=>{}),je.value=a}var An=()=>{let a=Xa.value.toLowerCase().trim();if(!a)return je.value.slice(0,30);return je.value.filter((e)=>e.label.toLowerCase().includes(a)||e.kicker.toLowerCase().includes(a)).slice(0,30)};function In(){if(!oe.value)return null;let a=An();return o`<div class="palette-scrim" role="presentation" onClick=${(e)=>{if(e.target===e.currentTarget)oe.value=!1}}>
    <div class="palette" onKeyDown=${(e)=>{if(e.key==="Escape")oe.value=!1}}>
      <input placeholder="Search pages, topics, words, actions…" value=${Xa.value}
        onInput=${(e)=>Xa.value=e.target.value}
        onKeyDown=${(e)=>{if(e.key==="Enter"&&a[0])a[0].run(),oe.value=!1}} autoFocus />
      <div class="palette-list" role="listbox">
        ${a.map((e,t)=>o`<button class="palette-item" role="option" aria-selected=${t===0}
          onClick=${()=>{e.run(),oe.value=!1}}>${S({name:"chevronRight",size:14})}<span>${e.label}</span><span class="kicker">${e.kicker}</span></button>`)}
        ${a.length===0?o`<div class="empty" style=${"padding:16px"}><span class="small muted">No matches.</span></div>`:null}
      </div>
    </div>
  </div>`}function vs({page:a}){let e=(s)=>s==="/"?X.value==="/":X.value===s||X.value.startsWith(s+"/")||s==="/sat"&&X.value.startsWith("/sat/"),t=ze.value!=="light";return o`<div class=${["app",ke.value?"nav-open":""].join(" ")}>
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div>
      ${ps.map((s)=>o`
        <div class="nav-group">
          <div class="nav-group-label">${s.group}</div>
          ${s.items.map((i)=>o`
            <button class="nav-item" aria-current=${e(i.path)?"page":void 0} onClick=${()=>y(i.path)}>
              ${S({name:i.icon,size:16})}<span class="nav-label">${i.label}</span>
            </button>`)}
        </div>`)}
      <div style=${"margin-top:auto"} class="row small muted">
        <span>v${Ca} · local-first</span>
      </div>
    </aside>
    ${ke.value?o`<button class="nav-scrim" aria-label="Close navigation" onClick=${()=>ke.value=!1}></button>`:null}
    <div class="main">
      <header class="topbar">
        <button class="icon-btn" aria-label="Toggle navigation" onClick=${()=>ke.value=!ke.value}>${S({name:"menu",size:18})}</button>
        <div>
          <h1>${a?.title||"Rainforce"}</h1>
          ${a?.sub?o`<div class="sub">${a.sub}</div>`:null}
        </div>
        <div class="topbar-actions">
          <span class=${"save-state "+(J.value==="saving"?"saving":J.value==="failed"?"failed":"")} role="status">
            <span class="save-dot"></span>${J.value==="saving"?"Saving…":J.value==="failed"?"Save failed":"All changes saved"}
          </span>
          <button class="icon-btn" aria-label="Search (Ctrl+K)" onClick=${()=>{et(),oe.value=!0}}>${S({name:"search",size:16})}</button>
          <button class="icon-btn" aria-label="Toggle theme" onClick=${()=>Sa(t?"light":"dark")}>${S({name:t?"sun":"moon",size:16})}</button>
        </div>
      </header>
      ${J.value==="failed"?o`<div class="banner offline" style=${"margin:12px 24px"}>${S({name:"warn",size:16})} Some changes could not be saved. Your latest actions may not have persisted.</div>`:null}
      <main class="content" id="main">
        ${Be.value?a?.content:o`<div class="stack">${_a()}<span class="muted small">Opening Rainforce…</span></div>`}
      </main>
    </div>
    ${In()}
    ${Xt()}
  </div>`}function ms(){document.addEventListener("keydown",(a)=>{if((a.ctrlKey||a.metaKey)&&a.key.toLowerCase()==="k")a.preventDefault(),et(),oe.value=!oe.value;if(a.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName||""))a.preventDefault(),et(),oe.value=!0;if(a.key==="Escape")oe.value=!1}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(ze.value==="system")document.documentElement.setAttribute("data-theme",window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})}var Oe=new Map,hs="",En=64;ne(()=>{let a=X.value;if(a!==hs){hs=a;for(let e of Oe.values())e.stale=!0}});function F(a,e){let t=Oe.get(a);if(!t){let s=g({loading:!0,data:null,error:null}),i=async()=>{try{await e(s)}catch(n){s.value={loading:!1,data:null,error:n?.message||"Failed to load"}}};if(t={s,run:i,stale:!1},Oe.size>En)Oe.clear();Oe.set(a,t),queueMicrotask(i)}else if(t.stale)t.stale=!1,queueMicrotask(t.run);return t.s}function z(a){let e=Oe.get(a);if(e)queueMicrotask(e.run)}function V(a){return F(`api:${a}`,async(e)=>{let t=await P(a);e.value={loading:!1,data:t,error:null}})}var O=(a)=>a?String(a).slice(0,10):"—";var le=(a)=>a>=60?`${Math.floor(a/60)}h ${a%60}m`:`${a}m`,Pe=(a)=>a<=7?"Foundation":a===8?"Checkpoint 1":a<=14?"Correction":a===15?"Checkpoint 2":a<=18?"Consolidation":"Taper";function $s(){let a=V("/api/analytics/trend"),e=U.value;if(!e)return R({lines:5});let t=e.nextAction,s=e.today||{day_num:1,tasks:[]},i=(s.tasks||[]).find((v)=>!v.completed),n=e.counters,l=Number(n?.today?.completed||0),r=Number(n?.today?.total||0),u=(a.value.data?.series||[]).slice(-7),d=window.__streak??null;return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div>
        <span class="kicker">Today · Day ${s.day_num} · ${Pe(s.day_num)}</span>
        <h1 style=${"font-size:24px"}>${s.focus||"Your study day"}</h1>
      </div>
      <div class="actions">
        <${h} variant="primary" icon="play" onClick=${()=>t?.route?y(t.route):i?ys(i):y("/plan")}>${t?.title?`Next: ${t.title}`:i?"Continue: next task":"Open the plan"}<//>
        <${h} icon="clock" onClick=${()=>y("/practice/exam")}>Exam center<//>
      </div>
    </div>
    ${t?o`<${b}><div class="spread"><div><span class="kicker">Next action</span><h3>${t.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${t.why||""}</p></div>${f({variant:t.blocked?"warning":"accent",children:t.kind||"next"})}</div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${t.durationMin?f({children:`${t.durationMin} min`}):null}${t.quota?.items?f({children:`${t.quota.items} items`}):null}${t.successCriteria?.[0]?o`<span class="xs muted">Done when: ${t.successCriteria[0]}</span>`:null}</div></${b}>`:null}

    <div class="grid-2">
      <${b} pad=${!1}>
        <div class="card-header"><div><span class="kicker">Today</span><h3>Day ${s.day_num} of 19</h3></div>
          <${f} variant="accent">${Pe(s.day_num)}</${f}></div>
        <div class="card-body stack">
          <div class="spread"><span class="muted small">${l}/${r} tasks complete</span><span class="muted small">${le(s.tasks?.reduce?.((v,k)=>v+k.estimate_min,0)||0)} planned</span></div>
          <${Y} value=${l} max=${Math.max(1,r)} variant=${l>=r?"success":""} />
          ${i?o`<button class="task-row" style=${"cursor:pointer;width:100%"} onClick=${()=>ys(i)}>
            <input type="checkbox" class="task-check" aria-label="Complete task" onClick=${(v)=>{v.preventDefault()}} />
            <div style=${"flex:1;text-align:left"}><div class="task-title">${i.title}</div>
              <div class="xs muted">${i.kind} · ${le(i.estimate_min)} ${i.topic_id?"· lesson":""}</div></div>
            ${S({name:"chevronRight",size:16})}
          </button>`:o`<${C} icon="check" title="Day complete" body="All of today's tasks are done. Rest is part of the plan." />`}
          ${e.resume?.openSessions?.length?o`<button class="banner info" onClick=${()=>y("/practice/session/"+e.resume.openSessions[0].id)} style=${"cursor:pointer"}>${S({name:"play",size:16})} Resume ${e.resume.openSessions[0].mode} session from earlier</button>`:null}
        </div>
      <//>

      <div class="grid-2">
        <${D} label=${"Accuracy (n="+n.attempts.total+")"} value=${n.attempts.accuracy===null?"—":n.attempts.accuracy} unit="%" icon="target" empty=${n.attempts.total===0} delta=${n.attempts.correct+" correct of "+n.attempts.total} />
        <${D} label="Tasks completed" value=${n.tasks.completed} unit=${"/ "+n.tasks.total} icon="check" />
        <${D} label="Due now" value=${(n.dueTopicsCount||0)+(n.vocabDue||0)} unit="items" icon="refresh" delta=${(n.dueTopicsCount||0)+" topics · "+(n.vocabDue||0)+" words"} />
        <${D} label="Mastered topics" value=${n.mastery?.mastered||0} unit="/ 26" icon="layers" />
      </div>
    </div>

    <div class="grid-3">
      <${b}>
        <span class="kicker">Due strip</span>
        <h3>Revision needs you</h3>
        <div class="stack" style=${"margin-top:8px"}>
          <button class="task-row" onClick=${()=>y("/revision")}><div style=${"flex:1;text-align:left"}><div class="task-title">${n.dueTopicsCount||0} topics due</div><div class="xs muted">Spaced revision queue</div></div>${S({name:"chevronRight",size:16})}</button>
          <button class="task-row" onClick=${()=>y("/revision/vocabulary?due=true")}><div style=${"flex:1;text-align:left"}><div class="task-title">${n.vocabDue||0} vocabulary words due</div><div class="xs muted">Flashcard retrieval</div></div>${S({name:"chevronRight",size:16})}</button>
        </div>
      <//>
      <${b}>
        <span class="kicker">Checkpoint radar</span><h3>Official mocks</h3>
        <div class="stack" style=${"margin-top:8px"}>
          ${(n.mocks||[]).map((v)=>o`<div class="spread"><span class="small">Day ${v.planned_day} (${O(v.test_date)})</span>
            ${v.total_score?o`<${f} variant="success">${v.total_score} · ${v.rw_score}R + ${v.math_score}M</${f}>`:o`<${f}>not taken</${f}>`}</div>`)}
          <${h} size="sm" onClick=${()=>y("/analytics/mocks")}>Record mock scores<//>
        </div>
      <//>
      <${b}>
        <span class="kicker">Consistency</span><h3>Last 7 active days</h3>
        ${a.value.loading?R({lines:2}):u.length===0?o`<${C} icon="chart" title="No attempts yet" body="Activity appears after your first practice session." />`:o`<div class="stack" style=${"gap:6px"}>${u.map((v)=>o`<div class="spread"><span class="xs muted">${v.date.slice(5)}</span><${Y} value=${v.attempts} max=${Math.max(1,...u.map((k)=>k.attempts))} /></div>`)}</div>`}
      <//>
    </div>

    <${b}>
      <div class="spread"><div><span class="kicker">Campaign</span><h3>Targets</h3></div><${f} variant="accent">SAT 200–800 per section</${f}></div>
      <div class="grid-3" style=${"margin-top:8px"}>
        <${D} label="Total target" value=${e.settings.target_total} />
        <${D} label="R&W target" value=${e.settings.target_rw} />
        <${D} label="Math target" value=${e.settings.target_math} />
      </div>
    <//>
  </div>`}function ys(a){let e=U.value?.today?.day_num||1;y("/plan/day/"+e+"?task="+encodeURIComponent(a.id))}function fs({nextAction:a,onStart:e,onClose:t,onAbort:s,onDefer:i,active:n,deferOpen:l,deferReason:r,onDeferToggle:c,onDeferChange:u,onDeferSubmit:d}){let v=a;if(!v)return null;let k=Boolean(v.blocked),m=v.priorityClass==="recovery",T=v.kind==="complete",q=!k&&!m&&!T&&!n,p=n&&!T,x=k?"Open gate":"Start block",_=k?"Blocked":m?"Recovery mode":T?"Day complete":"Next action",M=k?"warning":m?"accent":T?"success":"";return o`<div class=${["mission-card",k?"blocked":"",m?"recovery":"",T?"complete":""].join(" ")}>
    <div class="mission-card-head">
      <div><span class="kicker">${_}</span></div>
      <${f} variant=${M}>${v.priorityClass||v.kind}</${f}>
    </div>
    <div class="mission-card-body">
      <h2 class="mission-card-title">${v.title}</h2>
      <p class="mission-card-why">${v.why}</p>
      <div class="mission-card-meta">
        ${v.durationMin?o`<${f}>${v.durationMin} min</${f}>`:null}
        ${v.quota?.items?o`<${f}>${v.quota.items} items</${f}>`:null}
      </div>
      ${v.successCriteria?.length?o`<div class="stack" style=${"gap:6px;margin-top:8px"}>
        <span class="xs" style=${"color:var(--muted)"}>Done when:</span>
        ${v.successCriteria.map((E)=>o`<div class="row" style=${"gap:6px;align-items:flex-start"}><span style=${"color:var(--ink-2)"}>&#10003;</span><div style=${"flex:1;min-width:0"}>${E}</div></div>`)}
      </div>`:null}
    </div>
    <div class="mission-card-actions">
      ${q?o`<${h} variant="primary" icon="play" onClick=${()=>e(v)}>${x}</${h}>`:null}
      ${p?o`<${h} variant="primary" icon="play" onClick=${()=>e(v)}>Resume block</${h}>`:null}
      ${n?o`<${h} variant="primary" icon="check" onClick=${()=>t(v)}>Close block</${h}>`:null}
      ${n?o`<${h} icon="stop" onClick=${()=>s(v)}>Abort</${h}>`:null}
      ${!k&&!m&&!T?o`<${h} icon="pause" onClick=${c}>Defer with reason</${h}>`:null}
      ${v.fallback&&k?o`<${h} size="sm" onClick=${()=>e(v.fallback)}>${v.fallback.title}</${h}>`:null}
    </div>
    ${v.fallback&&k?o`<div class="mission-card-fallback">Fallback: ${v.fallback.why}</div>`:null}
    ${l?o`<div class="mission-card-body" style=${"padding-top:0"}>
      <label class="kicker" style=${"margin-bottom:6px;display:block"}>Reason for deferring</label>
      <textarea class="input" value=${r} onInput=${(E)=>u(E.target.value)} rows="2" placeholder="Why are you deferring this block?"></textarea>
      <div class="row" style=${"gap:6px;margin-top:8px;justify-content:flex-end"}>
        <${h} onClick=${c}>Cancel</${h}>
        <${h} variant="primary" disabled=${!r.trim()} onClick=${d}>Defer</${h}>
      </div>
    </div>`:null}
  </div>`}function at(){let a=V("/api/mission"),e=g(!1),t=g(!1),s=g(""),i=a.value;if(i.loading)return o`<div class="stack"><${C} icon="spin" title="Loading Mission Control…" /></div>`;if(i.error)return o`<div class="stack"><${C} icon="alertCircle" title="Mission Control unavailable" body=${i.error} /></div>`;let n=i.data||{},l=n.nextAction,r=n.dayProgress||{},c=Boolean(n.inRecovery)||e.value,u=l?Number(l.day):1,d=new Date(`${i.campaignStart||"2026-12-19"}T00:00:00Z`),v=new Date(d.getTime()+(u-1)*864e5).toISOString().slice(0,10),k=async(x)=>{try{await A("/api/blocks/start",{blockId:x.blockId})}catch(_){if(_.status!==409){w(_.message||"Could not start block.","err");return}}y(x.route||"/plan")},m=async(x)=>{let _=n.activeBlockId;if(!_)return;try{await A(`/api/blocks/${encodeURIComponent(_)}/close`,{status:"completed",successCriteria:x?.successCriteria||[]}),z("api:/api/mission"),w("Block closed — minutes and progress recorded.")}catch(M){w(M.message||"Could not close block.","err")}},T=async(x)=>{let _=n.activeBlockId;if(!_)return;try{await A(`/api/blocks/${encodeURIComponent(_)}/abort`,{reason:"Stopped by learner."}),z("api:/api/mission"),w("Block aborted.")}catch(M){w(M.message||"Could not abort block.","err")}},q=async(x)=>{let _=String(s.value||"").trim();if(!_)return;try{await A("/api/evidence",{kind:"note",day:x.day,payload:{text:`Deferred: ${_}`,blockId:x.blockId}}),await A("/api/plan/rederive",{trigger:"defer",reason:_}),z("api:/api/mission"),w("Deferred — reason logged, plan re-derived.")}catch(M){w(M.message||"Deferral failed.","err")}},p=async()=>{try{await A("/api/andon",{reason:e.value?void 0:"Learner stopped the line."}),e.value=!0,z("api:/api/mission"),w("Line stopped. Recovery mode: protected core takes priority.")}catch(x){w(x.message||"Andon failed.","err")}};return o`<div class="mission-surface" role="main" aria-label="Mission Control">
    <div class="mission-day-header">
      <div>
        <span class="kicker">Mission Control · Day ${u} of 19</span>
        <div class="day-number">${Pe(u)} · ${O(v)}</div>
      </div>
      <div class="row" style=${"gap:6px"}>
        ${c?f({variant:"accent",children:"Recovery"}):null}
        ${r.capacityMinutes?o`<${f}>${Math.round((r.minutesSpent||0)/r.capacityMinutes*100)}% of ${le(r.capacityMinutes)}</${f}>`:null}
      </div>
    </div>

    ${c?o`<${as} reason=${`${a.value.data?.snapshot?.trigger||"Stop the line"} — ${c?"protected core takes priority; everything else is deferred.":""}`} onClear=${()=>{e.value=!1,z("api:/api/mission")}} />`:null}

    ${l?o`<${fs} nextAction=${l} onStart=${k} onClose=${m} onAbort=${T} onDefer=${q} active=${Boolean(n.activeBlockId)}
      deferOpen=${t.value} deferReason=${s.value}
      onDeferToggle=${()=>t.value=!t.value}
      onDeferChange=${(x)=>s.value=x.target.value}
      onDeferSubmit=${()=>q(l)} />`:o`<${C} icon="check" title="Day complete" body="All admitted blocks are closed. Rest is part of the plan." />`}

    <div class="row" style=${"gap:10px;align-items:center"}>
      <div class="day-progress" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Day progress</span><span class="xs muted">${Number(r.closed||0)}/${Number(r.admitted||0)} blocks closed</span></div>
        <${Y} value=${r.admitted?Math.round((r.closed||0)/r.admitted*100):0} max=${100}
          variant=${r.admitted&&r.closed>=r.admitted?"success":""} />
      </div>
      <div class="mark-strip" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Mark strip</span><span class="xs muted">${le(Number(r.minutesSpent||0))} spent</span></div>
        <button class="btn btn-sm btn-subtle" onClick=${()=>y("/ledger")}>Open the ledger →</button>
      </div>
      <div class="due-glance" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Due glance</span><span class="xs muted">${c?"recovery":"normal"}</span></div>
        <${es} onClick=${p} active=${c} />
      </div>
    </div>
  </div>`}var Ta=g(null);function gs(){let a=V("/api/plan");if(a.value.loading)return R({lines:6});let e=a.value.data?.days||[],t=a.value.data?.nextAction,s=["Foundation","Checkpoint 1","Correction","Checkpoint 2","Consolidation","Taper"],i=(l)=>l.day_num<=7?"Foundation":l.day_num===8?"Checkpoint 1":l.day_num<=14?"Correction":l.day_num===15?"Checkpoint 2":l.day_num<=18?"Consolidation":"Taper",n=a.value.data?.todayDay;return o`<div class="stack">
    <div class="page-head">
      <div><span class="kicker">Campaign</span><h1 style=${"font-size:24px"}>The 19-day plan</h1>
      <p class="muted small" style=${"max-width:640px"}>A fixed arc: foundation, two official checkpoints, correction, consolidation, and a light final taper. Day details keep the tasks and IELTS missions in one place.</p></div>
      <${h} icon="refresh" onClick=${()=>z("api:/api/plan")}>Refresh<//>
    </div>
    ${t?o`<${b}><div class="spread"><div><span class="kicker">Next action</span><h3>${t.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${t.why||""}</p></div><${f} variant=${t.blocked?"warning":"accent"}>${t.kind||"next"}</${f}></div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${t.durationMin?f({children:`${t.durationMin} min`}):null}${t.quota?.items?f({children:`${t.quota.items} items`}):null}${t.route?h({size:"sm",variant:"primary",icon:"play",children:"Open",onClick:()=>y(t.route)}):null}</div></${b}>`:null}
    ${s.map((l)=>{let r=e.filter((c)=>i(c)===l);if(!r.length)return null;return o`<section key=${l}>
        <div class="section-head" style=${"position:sticky;top:56px;background:var(--canvas);padding:4px 0;z-index:5"}><h2>${l}</h2><span class="xs muted">${r.length} days</span></div>
        <div class="stack" style=${"gap:8px"}>
        ${r.map((c)=>o`<button class="card card-pad" style=${"cursor:pointer;display:flex;gap:16px;align-items:center;width:100%;text-align:left;font:inherit;color:inherit"}
          aria-label=${"Open day "+c.day_num} onClick=${()=>y("/plan/day/"+c.day_num)}>
          <div style=${"width:52px;flex:none"}><b class="num">${c.day_num}</b><div class="xs muted">${O(c.date)}</div></div>
          <div style=${"flex:1;min-width:0"}>
            <div class="row" style=${"gap:6px"}>${c.mock_number?f({variant:"warning",children:"Official checkpoint "+c.mock_number}):null}${c.day_num===n?f({variant:"accent",children:"Today"}):null}</div>
            <div class="small" style=${"margin-top:4px"}>${c.focus}</div>
            <div class="xs muted">${c.taskCount} tasks · ${c.completedCount}/${c.taskCount} done</div>
            <${Y} value=${c.completedCount} max=${Math.max(1,c.taskCount)} />
          </div>
          ${S({name:"chevronRight",size:18})}
        </button>`)}
        </div>
      </section>`})}
    ${_s()}
  </div>`}function bs({n:a}){let e=V("/api/plan/day/"+a);if(e.value.loading)return R({lines:6});let t=e.value.data;if(!t)return C({title:"Day not found",body:"Days run from 1 to 19.",action:h({children:"Back to the plan",onClick:()=>y("/plan")})});let s=(i)=>{Ta.value=i};return o`<div class="stack">
    <nav class="crumbs"><a href="/plan" onClick=${(i)=>{i.preventDefault(),y("/plan")}}>Plan</a><span class="sep">/</span><span>Day ${t.day_num}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${Pe(t.day_num)} · ${O(t.date)}</span><h1 style=${"font-size:24px"}>Day ${t.day_num}: ${t.focus}</h1></div>
      <div class="actions">
        <${h} size="sm" icon="chevronLeft" disabled=${t.day_num<=1} onClick=${()=>y("/plan/day/"+t.prevDay)}>Day ${t.prevDay}<//>
        <${h} size="sm" disabled=${!t.nextDay} onClick=${()=>y("/plan/day/"+t.nextDay)}>Day ${t.nextDay}<//>
      </div>
    </div>
    <${b}>
      <div class="stack" style=${"gap:8px"}>
        ${t.tasks.map((i)=>Ln({task:i,onOpen:()=>s(i)}))}
      </div>
    <//>
    ${_s()}
  </div>`}function Ln({task:a,onOpen:e}){let t=ks(a.href);return o`<div class=${["task-row",a.completed?"done":""].join(" ")}>
    <input type="checkbox" class="task-check" checked=${a.completed} disabled aria-label=${a.completed?"Completed":"Open"} />
    <div style=${"flex:1;min-width:0"}>
      <div class="task-title" onClick=${e}>${a.title}</div>
      <div class="xs muted">${a.completed?"completed":a.kind} · ${le(a.estimate_min)}${a.optional?" · optional":""}</div>
    </div>
    <button class="icon-btn" aria-label="Task details" onClick=${e}>${S({name:"info",size:16})}</button>
    <a class="icon-btn" href=${t} onClick=${(s)=>{s.preventDefault(),y(t)}} aria-label="Open task destination">${S({name:"external",size:16})}</a>
  </div>`}function ks(a){let e={"/mocks":"/analytics/mocks","/revision":"/revision","/practice":"/practice","/resources":"/resources","/ielts/assessments":"/ielts/assessments"};if(e[a])return e[a];if(a.startsWith("/vocabulary/day-"))return"/revision/vocabulary?day="+a.slice(16);if(a.startsWith("/mocks/day-"))return"/analytics/mocks";if(a.startsWith("/desmos/"))return"/sat/desmos/"+a.slice(8);let t=a.match(/^\/(math|reading)\/[^/]+\/([^/]+)\/(foundation|advanced)$/);if(t)return"/sat/topic/"+t[2]+"/"+t[3];if(a.startsWith("/ielts/mission/"))return"/ielts/mission/"+a.slice(15);return a.startsWith("/ielts")?a:"/"}function _s(){let a=Ta.value;return Zt({open:Boolean(a),title:a?.title||"",onClose:()=>Ta.value=null,children:a?o`<div class="stack">
      <p class="small">${a.description}</p>
      <div class="row">${f({children:a.kind})}${a.completed?f({variant:"success",children:"Completed"}):f({children:"Open"})}${le(a.estimate_min)}</div>
      <${h} variant="primary" icon="external" onClick=${()=>{y(ks(a.href)),Ta.value=null}}>Open<//>
    </div>`:null})}function xs(){let a=V("/api/sat/overview");if(a.value.loading)return R({lines:6});let e=a.value.data;return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">SAT Workspace</span><h1 style=${"font-size:24px"}>Digital SAT · your position</h1></div>
      <div class="actions"><${h} icon="square" onClick=${()=>y("/sat/math")}>Math topics<//><${h} icon="book" onClick=${()=>y("/sat/reading-writing")}>Reading & Writing<//></div>
    </div>
    <div class="grid-3">
      <${D} label="Topics" value=${e.topicCount} icon="layers" delta="26 across 4 domains each side" />
      <${D} label="Mastered" value=${Object.values(e.domains).filter((t)=>t.mastered).reduce((t,s)=>t+s.mastered,0)} icon="check" />
      <${D} label="Desmos lessons" value=${e.desmosCount} icon="chart" />
    </div>
    <${b}>
      <div class="spread"><div><span class="kicker">Mastery heat</span><h3>By domain</h3></div><${f} variant="accent">SAT sections 200–800</${f}></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        ${Object.entries(e.domains).map(([t,s])=>o`<div>
          <div class="spread"><span class="small">${t}</span><span class="xs muted">${s.started}/${s.total} started · ${s.mastered} mastered · ${s.attempts} attempts${s.accuracy!==null?" · "+s.accuracy+"%":""}</span></div>
          <${Y} value=${s.started} max=${s.total} />
        </div>`)}
      </div>
    <//>
    ${e.resume.length?o`<${b}><span class="kicker">Lesson continuity</span><h3>Resume where you stopped</h3>
      <div class="stack" style=${"margin-top:8px"}>
        ${e.resume.map((t)=>o`<button class="task-row" onClick=${()=>y("/sat/topic/"+t.id+"/"+t.lessonsRead)}>
          <div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">Last read: ${t.lessonsRead} page</div></div>${S({name:"chevronRight",size:16})}</button>`)}
      </div><//>`:null}
    <div class="grid-2">
      <${b}><span class="kicker">Checkpoints</span><h3>Official Bluebook tests</h3>
        <div class="stack" style=${"margin-top:8px"}>${e.mocks.map((t)=>o`<div class="spread"><span class="small">Day ${t.planned_day} · ${O(t.test_date)}</span>${t.total_score?f({variant:"success",children:""+t.total_score+" ("+t.rw_score+" + "+t.math_score+")"}):f({children:"not taken"})}</div>`)}</div>
      <//>
      <${b}><span class="kicker">Mini-course</span><h3>Desmos calculator</h3>
        <p class="small muted">Nine short lessons on the tool you will actually use on test day.</p>
        <${h} onClick=${()=>y("/sat/desmos")}>Open the mini-course<//>
      <//>
    </div>
  </div>`}function tt({subject:a}){let e=V("/api/sat/topics?subject="+a);if(e.value.loading)return R({lines:6});let t=e.value.data?.topics||[],s=a==="math"?"Math":"Reading & Writing",i=[...new Set(t.map((n)=>n.domain))];return o`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>${s}</span></nav>
    <div class="page-head"><div><span class="kicker">SAT curriculum</span><h1 style=${"font-size:24px"}>${s} topics</h1></div></div>
    ${i.map((n)=>o`<section key=${n}>
      <div class="section-head"><h2>${n}</h2><span class="xs muted">${t.filter((l)=>l.domain===n).length} topics</span></div>
      <div class="grid-3">
        ${t.filter((l)=>l.domain===n).map((l)=>o`
          <button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
            onClick=${()=>y("/sat/topic/"+l.id+"/foundation")}>
            <div class="spread"><b>${l.title}</b>${f({variant:aa[l.mastery?.status]||"",children:l.mastery?.status||"not-started"})}</div>
            <p class="xs muted" style=${"margin:0;flex:1"}>${l.summary}</p>
            <div class="row xs muted" style=${"gap:10px"}><span>${l.question_count} questions</span>${l.mastery?.attempts?o`<span>${l.mastery.correct}/${l.mastery.attempts} correct</span>`:null}</div>
            ${l.prerequisites?.length?o`<div class="row">${l.prerequisites.slice(0,2).map((r)=>f({children:"needs "+r.split("-")[0]}))}${l.prerequisites.length>2?f({children:"+"+(l.prerequisites.length-2)}):null}</div>`:null}
          </button>`)}
      </div>
    </section>`)}
    ${t.length===0?C({title:"No topics"}):null}
  </div>`}var sa=g("foundation");function ws({topicId:a,page:e}){sa.value=e||"foundation";let t=V("/api/sat/topic/"+a);if(t.value.loading)return R({lines:8});let s=t.value.data;if(!s?.topic)return C({title:"Topic not found",action:h({children:"Back to SAT",onClick:()=>y("/sat")})});let i=s.topic,n=s.lessons.find((r)=>r.page===sa.value)||s.lessons[0],l=async()=>{ee();try{await A("/api/lessons/"+i.id+"-"+sa.value+"/complete",{}),ae(),w("Lesson marked complete"),z(`sat-topic-${i.id}-${sa.value}`)}catch{te()}};return o`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href=${i.subject==="Math"?"/sat/math":"/sat/reading-writing"}>${i.subject}</a><span class="sep">/</span><span>${i.title}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${i.domain} · ${i.subject}</span><h1 style=${"font-size:24px"}>${i.title}</h1></div>
      <${Qt} tabs=${[{id:"foundation",label:"Foundation + Intermediate"},{id:"advanced",label:"Advanced + Complete Revision"}]} active=${sa.value} onSelect=${(r)=>y("/sat/topic/"+i.id+"/"+r)} />
    </div>
    <div style=${"display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:24px"}>
      <article class="lesson-body stack">
        ${(n?.content?.sections||[]).map((r,c)=>o`<section key=${c}>
          <h3>${r.heading}</h3>
          ${(r.paragraphs||[]).map((u,d)=>o`<p key=${d}>${u}</p>`)}
          ${r.list?o`<ul>${r.list.map((u,d)=>o`<li key=${d}><b>${u.lead}</b> — ${u.detail}</li>`)}</ul>`:null}
        </section>`)}
        ${n?.content?.example?o`<section>
          <h3>Worked example</h3>
          <pre>${n.content.example.prompt||""}\n${n.content.example.steps?.map((r)=>r.step+": "+r.detail).join(`
`)||n.content.example.reasoning||""}</pre>
          ${n.content.example.answer?o`<p><b>Answer:</b> <span class="mono">${n.content.example.answer}</span></p>`:null}
        </section>`:null}
        <hr class="divider" />
        <${h} variant="primary" icon="check" size="lg" onClick=${l}>Mark lesson complete →<//>
        <p class="xs muted">Performs exactly the calendar checkbox: task completion, mastery status, and revision enrollment.</p>
      </article>
      <aside class="lesson-side stack">
        <${b}><span class="kicker">Status</span>
          <div class="row" style=${"margin-top:6px"}>${f({variant:aa[s.mastery?.status]||"",children:s.mastery?.status||"not-started"})}${s.mastery?.attempt_count?f({children:s.mastery.correct+"/"+s.mastery.attempt_count}):null}</div>
          <${h} size="sm" icon="brain" style=${"margin-top:10px"} onClick=${()=>y("/practice?topic="+i.id)}>Practice this topic<//>
        <//>
        ${s.related?.length?o`<${b}><span class="kicker">Prerequisites</span>
          <div class="stack" style=${"margin-top:8px;gap:6px"}>${s.related.map((r)=>o`<a class="small" href=${"/sat/topic/"+r.id+"/foundation"} onClick=${(c)=>{c.preventDefault(),y("/sat/topic/"+r.id+"/foundation")}}>${r.title}</a>`)}</div><//>`:null}
        <${b}><span class="kicker">Skills</span><div class="stack xs muted" style=${"margin-top:6px;gap:4px"}>${(i.skills||[]).map((r)=>o`<div>· ${r}</div>`)}</div><//>
      </aside>
    </div>
  </div>`}function Ss(){let a=V("/api/sat/desmos");if(a.value.loading)return R({lines:5});let e=a.value.data?.lessons||[];return o`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>Desmos mini-course</span></nav>
    <div class="page-head"><div><span class="kicker">Tools</span><h1 style=${"font-size:24px"}>Desmos mini-course</h1></div></div>
    <div class="grid-3">
      ${e.map((t)=>o`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit"} onClick=${()=>y("/sat/desmos/"+t.id)}>
        <b>${t.title}</b><p class="xs muted" style=${"margin:6px 0 0"}>${t.body.slice(0,120)}…</p>
      </button>`)}
    </div>
  </div>`}function Cs({id:a}){let e=V("/api/sat/desmos/"+a);if(e.value.loading)return R({lines:4});let t=e.value.data?.lesson;if(!t)return C({title:"Lesson not found",action:h({children:"Back to mini-course",onClick:()=>y("/sat/desmos")})});return o`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href="/sat/desmos">Desmos mini-course</a><span class="sep">/</span><span>${t.title}</span></nav>
    <${b}><span class="kicker">Lesson ${t.sort_order}</span><h2>${t.title}</h2><p>${t.body}</p>
      <${b} pad=${!0} style=${"background:var(--surface-2)"}><b class="small">Practice prompt</b><p class="small" style=${"margin:6px 0 0"}>${t.practice}</p><//>
    <//>
  </div>`}function Ts(){let a=V("/api/sat/progress");if(a.value.loading)return R({lines:6});let e=a.value.data;return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">SAT only</span><h1 style=${"font-size:24px"}>SAT progress</h1></div></div>
    <div class="grid-4">
      ${Object.entries(e.counts).map(([t,s])=>D({label:t,value:s,icon:"layers"}))}
    </div>
    <${b}><span class="kicker">Accuracy</span><h3>By domain and difficulty</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Domain</th><th>Difficulty</th><th>Attempts</th><th>Accuracy</th></tr></thead>
        <tbody>${e.domainDifficulty.map((t)=>o`<tr><td>${t.domain}</td><td>${t.difficulty}</td><td class="num">${t.attempts}</td><td>${t.accuracy===null?"—":""+t.accuracy+"% ("+t.attempts+")"}</td></tr>`)}</tbody></table></div>
    <//>
    <${b}><span class="kicker">Needs work</span><h3>Topics below 70% (3+ attempts)</h3>
      ${e.needingWork.length===0?C({icon:"check",title:"Nothing flagged yet",body:"Topics appear here once they have three or more attempts below 70%."}):o`<div class="stack" style=${"margin-top:8px;gap:6px"}>${e.needingWork.map((t)=>o`<button class="task-row" onClick=${()=>y("/sat/topic/"+t.id+"/foundation")}><div style=${"flex:1;text-align:left"}><div class="task-title">${t.title}</div><div class="xs muted">${t.correct}/${t.attempts} correct</div></div>${S({name:"chevronRight",size:16})}</button>`)}</div>`}
    <//>
  </div>`}var Nn=[{id:"rw",label:"Reading & Writing",questions:27,minutes:32},{id:"math",label:"Math",questions:22,minutes:35}],Rs=(a)=>{let e=new URLSearchParams(a),t=e.get("topic")||"",s=e.get("math")||"",i=e.get("reading")||"",n=e.get("subject")||"",l=e.get("difficulty")||"",r=["math","reading","rw","reading-writing"].includes(n.toLowerCase())?["math","rw"].includes(n.toLowerCase())?"Math":"Reading & Writing":["Math","Reading & Writing"].includes(n)?n:"",c=["Easy","Medium","Hard"].includes(l)?l:"";return{subject:r,difficulty:c,topics:t?[t]:s&&i?[s,i]:s?[s]:i?[i]:[]}},na=Rs(location.search),Ma=g(!1),Pa=g(na.topics),B=g({mode:"learning",subject:na.subject,difficulty:na.difficulty,topic:na.topics.length===1?na.topics[0]:"",size:10}),Ms=g(null),st=g(!1);function Ds(){let a=V("/api/questions?limit=120"),e=location.search;if(Ms.value!==e){Ms.value=e;let i=Rs(e);Pa.value=i.topics,B.value={mode:"learning",subject:i.subject,difficulty:i.difficulty,topic:i.topics.length===1?i.topics[0]:"",size:10},Ma.value=!1}let t=async()=>{st.value=!0;try{let i={};if(B.value.subject)i.subject=B.value.subject;if(B.value.difficulty)i.difficulty=B.value.difficulty;let n=Ma.value?[]:Pa.value;if(n.length===1)i.topic=n[0];else if(n.length>1)i.topics=n;let l=B.value.mode==="exam"?{mode:"exam",subject:B.value.subject==="Math"?"math":"rw"}:{mode:"learning",filters:i,size:Number(B.value.size)||10},r=await A("/api/practice/sessions",l);y("/practice/session/"+r.sessionId)}catch{w("Could not start the session","err")}st.value=!1},s=a.value.data?.questions||[];return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Shared practice</span><h1 style=${"font-size:24px"}>Practice</h1>
        <p class="muted small" style=${"max-width:640px"}>Build a question set and keep it running in a server-side session — reloads resume. Learning mode reveals verdicts per question; the exam center hides everything until submit.</p></div>
    </div>
    ${Pa.value.length&&!Ma.value?o`<div class="banner info">${S({name:"info",size:16})}
      <span class="small">Linked filter: ${Pa.value.join(" + ")}. ${B.value.subject?"Subject: "+B.value.subject+".":""} ${B.value.difficulty?"Difficulty: "+B.value.difficulty+".":""}</span>
      <button class="btn btn-sm btn-subtle" onClick=${()=>Ma.value=!0}>Clear link filter</button></div>`:null}
    <${b}>
      <div class="spread"><div><span class="kicker">Session builder</span><h3>New set</h3></div>
        <${qn} /></div>
      <div class="grid-3" style=${"margin-top:12px"}>
        <${Z} options=${[{value:"",label:"Either subject"},{value:"Math",label:"Math"},{value:"Reading & Writing",label:"Reading & Writing"}]} value=${B.value.subject}
          onChange=${(i)=>B.value={...B.value,subject:i.target.value}} aria-label="Subject" />
        <${Z} options=${[{value:"",label:"Any difficulty"},{value:"Easy",label:"Easy"},{value:"Medium",label:"Medium"},{value:"Hard",label:"Hard"}]} value=${B.value.difficulty}
          onChange=${(i)=>B.value={...B.value,difficulty:i.target.value}} aria-label="Difficulty" />
        <${N} type="number" min="1" max="40" value=${B.value.size} onInput=${(i)=>B.value={...B.value,size:i.target.value}} aria-label="Set size" />
      </div>
      ${B.value.mode==="exam"?o`<p class="xs muted" style=${"margin:12px 0 0"}>Examination mode uses the official module composition: 27 R&W questions in 32 minutes, or 22 Math questions in 35 minutes. The server holds the timer.</p>`:null}
      <div class="row" style=${"margin-top:12px"}>
        <${h} variant="primary" icon="play" loading=${st.value} onClick=${t}>Start session<//>
        <${h} icon="clock" onClick=${()=>y("/practice/exam")}>Exam center<//>
      </div>
    <//>
    <div class="banner info">${S({name:"info",size:16})} Original SAT-style items authored for this application; they are not official College Board questions. ${s.length} items in the pool.</div>
    ${a.value.loading?R({lines:4}):null}
  </div>`}var qn=()=>o`
  <div class="tabs" role="tablist">
    <button class="tab" role="tab" aria-selected=${String(B.value.mode==="learning")} onClick=${()=>B.value={...B.value,mode:"learning"}}>Learning</button>
    <button class="tab" role="tab" aria-selected=${String(B.value.mode==="exam")} onClick=${()=>B.value={...B.value,mode:"exam"}}>Examination</button>
  </div>`,re=g({loading:!0,data:null,error:null}),ce=g(0),ve=g(""),K=g(null),We=g(null),Fe=g(!1),nt=g("sure"),Ps="";function As({id:a}){if(re.value.id!==a)re.value={id:a,loading:!0,data:null,error:null},(async()=>{try{let d=await P("/api/practice/sessions/"+a);if(re.value={id:a,loading:!1,data:d,error:null},ce.value=Math.min(d.session.currentIndex,(d.questions||[]).length-1),!d.session.finishedAt)We.value=null}catch(d){re.value={id:a,loading:!1,data:null,error:d?.message}}})();if(re.value.loading)return R({lines:6});if(re.value.error)return C({icon:"warn",title:"Session not found",action:h({children:"Back to practice",onClick:()=>y("/practice")})});let e=re.value.data.session,t=re.value.data.questions||[];if(e.finishedAt&&!We.value)return(async()=>{We.value=await A("/api/practice/sessions/"+a+"/finish",{})})(),o`<div class="stack">${_a()}<span class="muted small">Loading results…</span></div>`;if(We.value)return Bn(We.value,()=>y("/practice"));if(!t.length)return C({title:"Empty session",action:h({children:"New session",onClick:()=>y("/practice")})});let s=t[ce.value];if(s){let d=`${a}:${s.id}`;if(Ps!==d)Ps=d,A(`/api/practice/sessions/${a}/shown`,{questionId:s.id}).catch(()=>{})}let i=e.mode==="exam",n=re.value.data.answered?.length||0,l=(s.choices||[]).map((d,v)=>{let k=K.value&&!i?v===Number(K.value.correctAnswer)?"choice correct":ve.value===String(v)?"choice wrong":"choice":"choice";return o`<button class=${k} aria-pressed=${ve.value===String(v)}
      onClick=${()=>ve.value=String(v)} disabled=${Boolean(K.value)}>
      <b class="num">${String.fromCharCode(65+v)}</b><span>${d}</span>
    </button>`}),r=async()=>{if(!ve.value)return w("Select or enter an answer first","err");Fe.value=!0;try{let d=await A("/api/practice/sessions/"+a+"/attempt",{questionId:s.id,selectedAnswer:ve.value,mode:e.mode,confidence:nt.value});K.value=d;let v=await P("/api/practice/sessions/"+a);re.value={id:a,loading:!1,data:v,error:null}}catch{}Fe.value=!1},c=()=>{if(K.value=null,ve.value="",ce.value<t.length-1)ce.value=ce.value+1},u=async()=>{Fe.value=!0;try{We.value=await A("/api/practice/sessions/"+a+"/finish",{})}catch{}Fe.value=!1};return o`<div class="stack" style=${"gap:16px"}>
    <div class="page-head">
      <div><span class="kicker">${i?"Examination":"Learning"} session</span><h1 style=${"font-size:24px"}>Question ${ce.value+1} of ${t.length}</h1></div>
      <${h} icon="x" variant="ghost" onClick=${u} loading=${Fe.value}>End session<//>
    </div>
    <${Y} value=${n} max=${t.length} />
    ${i&&e.exam?o`<div class="banner">${S({name:"clock",size:16})} Window closes ${new Date(e.exam.endsAt).toLocaleTimeString()} — the server clock is authoritative.</div>`:null}
    <${b} pad=${!0}>
      ${s.passage?o`<blockquote class="small muted" style=${"border-left:3px solid var(--line);padding-left:12px;margin:0 0 12px"}>${s.passage}</blockquote>`:null}
      <p style=${"font-weight:600"}>${s.stem}</p>
      ${s.questionType==="mcq"?o`<div class="stack" style=${"gap:8px;margin-top:12px"}>${l}</div>`:o`<${N} placeholder="Enter your answer (fractions like 7/2 accepted)" value=${ve.value} onInput=${(d)=>ve.value=d.target.value} disabled=${Boolean(K.value)} aria-label="Numeric answer" />`}
      ${!i?o`<div class="row" style=${"margin-top:12px"}>
        <${Z} value=${nt.value} options=${[{value:"sure",label:"Confident"},{value:"unsure",label:"Unsure"},{value:"guess",label:"Guessed"}]} onChange=${(d)=>nt.value=d.target.value} aria-label="Confidence" />
      </div>`:null}
      <div class="row" style=${"margin-top:16px"}>
        ${K.value&&!i?o`<${h} variant="primary" icon="chevronRight" onClick=${c}>${ce.value===t.length-1?"See summary":"Next question"}<//>`:o`<${h} variant="primary" icon="check" loading=${Fe.value} disabled=${Boolean(K.value)} onClick=${r}>Submit answer<//>`}
        ${K.value&&!i&&ce.value===t.length-1?o`<${h} onClick=${u}>Finish session<//>`:null}
        ${!i&&s.hints?.length&&!K.value?o`<${h} icon="info" variant="ghost" onClick=${()=>w(s.hints[0])}>Hint<//>`:null}
      </div>
      ${K.value&&!i?o`<div class=${["banner",K.value.correct?"info":""].join(" ")} style=${"margin-top:16px"}>
        ${S({name:K.value.correct?"check":"warn",size:16})}
        <div><b>${K.value.correct?"Correct":"Incorrect — answer: "+K.value.correctAnswer}</b>
        <p class="xs" style=${"margin:4px 0 0"}>${K.value.explanation}</p></div>
      </div>`:null}
    <//>
    <div class="row">${t.map((d,v)=>o`<button class="flag-pill ${v===ce.value?"flagged":""}" aria-label=${"Question "+(v+1)} onClick=${()=>{K.value=null,ve.value="",ce.value=v}}>${v+1}</button>`)}</div>
  </div>`}function Bn(a,e){let t=a.summary;return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Session complete</span><h1 style=${"font-size:24px"}>${t.correct}/${t.answered} correct${t.accuracy!==null?" · "+t.accuracy+"%":""}</h1></div>
      <div class="actions"><${h} variant="primary" onClick=${e}>Back to practice<//></div></div>
    <div class="grid-4">
      <${D} label="Answered" value=${t.answered} unit=${"/ "+t.questions} />
      <${D} label="Accuracy" value=${t.accuracy===null?"—":t.accuracy} unit="%" />
      <${D} label="Time on task" value=${le(Math.round(t.totalSeconds/60))} />
      ${t.timing?o`<${D} label="Exam window" value=${t.timing.withinWindow?"within":"late"} />`:null}
    </div>
    ${a.questions?o`<${b}><span class="kicker">Review</span><h3>Per-question results</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>#</th><th>Answered</th><th>Correct</th><th>Right answer</th></tr></thead><tbody>
        ${a.questions.map((s,i)=>o`<tr><td class="num">${i+1}</td><td>${s.answered?s.selectedAnswer:"—"}</td><td>${s.answered?s.correct?"✓":"✗":"—"}</td><td class="mono">${s.answered?String(s.answer):"—"}</td></tr>`)}
      </tbody></table></div><//>`:null}
  </div>`}var it=g(!1);function Is(){let a=async(e)=>{it.value=!0;try{let t=await A("/api/practice/sessions",{mode:"exam",subject:e});y("/practice/session/"+t.sessionId)}catch{}it.value=!1};return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Examination center</span><h1 style=${"font-size:24px"}>Timed module simulator</h1>
      <p class="muted small" style=${"max-width:640px"}>Each module matches the official Digital SAT composition and timing. The server owns the clock: reloads resume with the remaining window, and results appear only after you submit.</p></div></div>
    <div class="grid-2">
      ${Nn.map((e)=>o`<${b}>
        <div class="spread"><div><span class="kicker">Digital SAT module</span><h3>${e.label}</h3></div><${f} variant="accent">${e.questions} q · ${e.minutes} min</${f}></div>
        <p class="small muted">Fixed composition drawn from the original item pool, shuffled. No reveals until submit; flag and return inside the runner.</p>
        <${h} variant="primary" icon="play" loading=${it.value} onClick=${()=>a(e.id)}>Start ${e.label} module<//>
      <//>`)}
    </div>
    ${U.value?.resume?.openSessions?.some((e)=>e.mode==="exam")?o`<${b}><span class="kicker">Resume</span><h3>An exam window is open</h3>
      <${h} onClick=${()=>y("/practice/session/"+U.value.resume.openSessions.find((e)=>e.mode==="exam").id)}>Continue the running exam<//><//>`:null}
  </div>`}function Es(){let a=F("revision-hub",async(s)=>{s.value={loading:!1,data:await P("/api/revision/queue"),error:null}});if(a.value.loading)return R({lines:6});let e=a.value.data,t=async(s,i)=>{ee();try{await A("/api/revision/"+s,{rating:i}),ae(),w("Topic rated "+i),z("revision-hub")}catch{te()}};return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Spaced repetition</span><h1 style=${"font-size:24px"}>Revision</h1>
      <p class="muted small" style=${"max-width:640px"}>Due topics and vocabulary in one hub. Ratings use the same three buttons as the calendar; intervals adapt (SM-2-lite).</p></div>
      <div class="actions"><${h} icon="letter" onClick=${()=>y("/revision/vocabulary?due=true")}>Vocabulary deck<//><${h} icon="warn" onClick=${()=>y("/revision/mistakes")}>Mistake library<//></div></div>
    <div class="grid-3">
      <${D} label="Topics due" value=${e.dueTopics.length} icon="refresh" />
      <${D} label="Words due" value=${e.vocabDue} icon="letter" />
      <${D} label="Upcoming topics" value=${e.upcomingTopics.length} icon="calendar" />
    </div>
    <${b}><span class="kicker">Due now</span><h3>Topic rating</h3>
      ${e.dueTopics.length===0?C({icon:"check",title:"Nothing due",body:"Complete lessons and attempts to enroll topics in the queue."}):o`<div class="stack" style=${"margin-top:8px;gap:10px"}>
        ${e.dueTopics.map((s)=>o`<div class="task-row">
          <div style=${"flex:1;min-width:0"}><div class="task-title">${s.title}</div><div class="xs muted">${s.subject} · ${s.domain} · interval ${s.interval_days}d</div></div>
          <div class="row">${f({variant:s.difficulty==="needs-work"?"danger":s.difficulty==="uncertain"?"warning":"",children:s.difficulty})}
            ${["known","unsure","missed"].map((i)=>h({size:"sm",variant:i==="known"?"primary":i==="missed"?"danger":"subtle",children:i==="known"?"Known":i==="unsure"?"Unsure":"Missed",onClick:()=>t(s.topic_id,i)}))}
          </div>
        </div>`)}
      </div>`}
    <//>
  </div>`}var L=g({q:"",day:"",status:"",due:new URLSearchParams(location.search).get("due")||"",page:1,pageSize:25}),Ue=g(null),Ls=()=>`vocab:${L.value.q}:${L.value.day}:${L.value.status}:${L.value.due}:${L.value.page}:${L.value.pageSize}`,Ve=()=>z(Ls());function Ns(){let a=F(Ls(),async(s)=>{let i=new URLSearchParams;if(L.value.q)i.set("q",L.value.q);if(L.value.day)i.set("day",L.value.day);if(L.value.status)i.set("status",L.value.status);if(L.value.due)i.set("due",L.value.due);i.set("page",String(L.value.page)),i.set("pageSize",String(L.value.pageSize)),s.value={loading:!1,data:await P("/api/revision/vocabulary?"+i),error:null}});if(a.value.loading)return R({lines:6});let e=a.value.data,t=async(s,i)=>{ee();try{let n=await A("/api/vocabulary/review",{id:s,rating:i});if(ae(),w("Next review in "+n.srs.intervalDays+"d (ease "+n.srs.ease+")"),Ue.value)Ue.value={...Ue.value,res:n.srs};Ve()}catch{te()}};return o`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Vocabulary</span></nav>
    <div class="page-head"><div><span class="kicker">380-word academic deck</span><h1 style=${"font-size:24px"}>Vocabulary</h1></div>
      <div class="actions">${e.items?.some((s)=>s.next_review&&s.next_review<=new Date().toISOString())?h({variant:"primary",icon:"refresh",children:"Flashcards: due set",onClick:()=>{Ue.value={list:e.items.filter((s)=>s.next_review&&s.next_review<=new Date().toISOString()),i:0,flipped:!1}}}):null}</div></div>
    <div class="row" style=${"gap:12px;align-items:end;flex-wrap:wrap"}>
      <${Jt} value=${L.value.q} onInput=${(s)=>{L.value={...L.value,q:s,page:1},Ve()}} placeholder="Search words, definitions, examples… (FTS)" style=${"min-width:260px;flex:1"} />
      <select class="select" style=${"max-width:140px"} value=${L.value.day} onChange=${(s)=>{L.value={...L.value,day:s.target.value,page:1},Ve()}} aria-label="Day filter">
        <option value="">Any day</option>${Array.from({length:19},(s,i)=>o`<option value=${String(i+1)}>Day ${i+1}</option>`)}
      </select>
      <select class="select" style=${"max-width:160px"} value=${L.value.status} onChange=${(s)=>{L.value={...L.value,status:s.target.value,page:1},Ve()}} aria-label="Status filter">
        <option value="">Any status</option><option value="new">New</option><option value="learned">Learned</option><option value="uncertain">Uncertain</option><option value="missed">Missed</option>
      </select>
      <${h} icon="refresh" variant=${L.value.due?"primary":"ghost"} onClick=${()=>{L.value={...L.value,due:L.value.due?"":"true",page:1},Ve()}}>Due only<//>
    </div>
    ${e.fts?o`<span class="xs muted">Search mode: ${e.fts}</span>`:null}
    ${Ue.value?zn(Ue,t):o`
    <${pe} columns=${[{key:"word",title:"Word",render:(s)=>o`<b>${s.word}</b>`},{key:"definition",title:"Definition"},{key:"day_num",title:"Day"},{key:"status",title:"Status",render:(s)=>f({variant:aa[s.status]||"",children:s.status})},{key:"next_review",title:"Next review",render:(s)=>o`<span class="xs muted">${s.next_review?O(s.next_review):"—"}</span>`},{key:"ease",title:"Ease",render:(s)=>o`<span class="num xs">${s.ease??2.5}</span>`}]} rows=${e.items} rowKey="id" empty=${C({title:"No words match",body:"Adjust the search or filters."})} />
    <${ta} page=${e.page} pages=${e.pages} total=${e.total} onPage=${(s)=>{L.value={...L.value,page:s},Ve()}} />`}
  </div>`}function zn(a,e){let t=a.value,s=t.list[t.i];if(!s)return o`<div>${C({icon:"check",title:"Deck done",body:"All due words reviewed.",action:h({children:"Close",onClick:()=>a.value=null})})}</div>`;return o`<div class="stack" style=${"gap:12px"}>
    <div class=${"flashcard "+(t.flipped?"flipped":"")} role="button" tabIndex="0" aria-label="Vocabulary card — press to flip" onClick=${()=>a.value={...t,flipped:!t.flipped}}>
      <div class="word">${s.word}</div>
      <div class="def"><p>${s.definition}</p><p class="xs muted">${s.example}</p></div>
      <span class="xs muted">${t.flipped?"Grade yourself below":"Tap to reveal"}</span>
    </div>
    <div class="row" style=${"justify-content:center;gap:12px"}>
      <${h} variant="danger" icon="x" onClick=${()=>{e(s.id,"missed"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Missed<//>
      <${h} icon="warn" onClick=${()=>{e(s.id,"unsure"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Unsure<//>
      <${h} variant="primary" icon="check" onClick=${()=>{e(s.id,"known"),a.value={...t,i:Math.min(t.i+1,t.list.length-1),flipped:!1}}}>Known<//>
    </div>
    <div class="row xs muted" style=${"justify-content:center"}>${t.i+1} / ${t.list.length} in the due set</div>
  </div>`}var me=g({mode:"",page:1,pageSize:25}),lt=g(null),qs=()=>`mistakes:${me.value.mode}:${me.value.page}:${me.value.pageSize}`,jn=()=>z(qs());function Bs(){let a=F(qs(),async(s)=>{let i=new URLSearchParams;if(me.value.mode)i.set("mode",me.value.mode);i.set("page",String(me.value.page)),i.set("pageSize",String(me.value.pageSize)),s.value={loading:!1,data:await P("/api/practice/mistakes?"+i),error:null}});if(a.value.loading)return R({lines:6});let e=a.value.data;return o`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Mistake library</span></nav>
    <div class="page-head"><div><span class="kicker">Wrong or low-confidence</span><h1 style=${"font-size:24px"}>Mistake library</h1></div>
      <div class="actions"><${h} variant="primary" icon="refresh" onClick=${async()=>{let s=(e.items||[]).filter((i)=>i.kind==="attempt").map((i)=>i.questionId);if(!s.length)return w("No question mistakes to re-quiz","err");try{let i=await A("/api/practice/sessions",{mode:"learning",questionIds:s.slice(0,40)});y("/practice/session/"+i.sessionId)}catch{}}}>Re-quiz these<//></div></div>
    ${e.total===0?C({icon:"check",title:"No mistakes recorded yet",body:"Wrong answers, unsure and guessed attempts, plus missed vocabulary will collect here."}):o`
    <${pe} columns=${[{key:"kind",title:"Type",render:(s)=>f({variant:s.kind==="attempt"?"danger":"warning",children:s.kind})},{key:"stem",title:"Item",render:(s)=>s.kind==="attempt"?o`<button class="small" style=${"text-align:left;cursor:pointer;font:inherit;border:0;background:none;color:var(--ink)"} onClick=${()=>lt.value=s}>${s.stem.slice(0,90)}…</button>`:o`<b>${s.word}</b> — ${s.definition.slice(0,80)}…`},{key:"chosen",title:"Chosen / status",render:(s)=>s.kind==="attempt"?o`<span class="mono xs">${s.selectedAnswer}</span>`:f({children:s.status})},{key:"topic",title:"Topic / mode",render:(s)=>o`<span class="xs muted">${s.kind==="attempt"?s.topicTitle+" · "+s.mode:"vocabulary"}</span>`},{key:"created",title:"When",render:(s)=>o`<span class="xs muted">${s.createdAt?O(s.createdAt):"—"}</span>`}]} rows=${e.items} rowKey=${(s)=>s.kind==="attempt"?"a"+s.attemptId:"v"+s.wordId} />
    <${ta} page=${e.page} pages=${e.pages} total=${e.total} onPage=${(s)=>{me.value={...me.value,page:s},jn()}} />`}
    ${lt.value?On(lt):null}
  </div>`}function On(a){let e=a.value,t=e.answerIndex!==void 0?e.answerIndex:"?";return o`<div class="drawer-scrim" onClick=${()=>a.value=null} role="presentation"></div>
  <aside class="drawer" role="dialog" aria-label="Question review">
    <div class="drawer-head"><h3>Question review</h3><button class="icon-btn" aria-label="Close" onClick=${()=>a.value=null}>${S({name:"x",size:16})}</button></div>
    <div class="drawer-body stack">
      <p class="small">${e.stem}</p>
      ${e.choices?.length?o`<div class="stack" style=${"gap:6px"}>${e.choices.map((s,i)=>o`<div class=${["choice",i===Number(t)?"correct":"",String(i)===e.selectedAnswer?"wrong":""].join(" ")} style=${"cursor:default"}><b class="num">${String.fromCharCode(65+i)}</b><span>${s}</span></div>`)}</div>`:o`<p><b>Correct answer:</b> <span class="mono">${t}</span> — you wrote <span class="mono">${e.selectedAnswer}</span></p>`}
      ${e.explanation?o`<div class="banner info">${S({name:"info",size:16})}${e.explanation}</div>`:null}
      <${h} icon="brain" onClick=${()=>y("/practice?topic="+e.topicId)}>Practice this topic<//>
    </div>
  </aside>`}function zs(){let a=F("review-deviations",async(p)=>{p.value={loading:!1,data:await P("/api/review/deviations"),error:null}});if(a.value.loading)return o`<div class="stack"><${C} icon="spin" title="Loading deviation queue…" /></div>`;if(a.value.error)return o`<div class="stack"><${C} icon="alertCircle" title="Unable to load deviations" body=${a.value.error} /></div>`;let e=a.value.data&&a.value.data.deviations||[],t=g(!1),s=g(""),i=g(""),n=g(""),l=g(""),r=g(""),c=g(null),u=g(""),d=g(""),v=()=>z("review-deviations"),k=async()=>{let p=String(s.value).trim(),x=String(i.value).trim(),_=String(n.value).trim();if(!p||!x||!_){w("What happened, cause, and correction rule are all required.","err");return}ee();try{await A("/api/evidence",{kind:"deviation",payload:{whatHappened:p,cause:x,correctionRule:_,topicId:l.value||null,questionId:r.value||null}}),ae(),t.value=!1,s.value="",i.value="",n.value="",l.value="",r.value="",w("Deviation logged — it clears after the exit rule is met (2 clean / 2 rungs)."),v()}catch{te()}},m=(p)=>{u.value="",d.value="",c.value=p,ee(),P(`/api/review/deviations/${p.id}/requiz`).then((x)=>{if(ae(),x.question)c.value={...p,question:x.question};else w("No re-quiz question available for this topic.","err"),c.value=null}).catch(()=>{te(),w("Re-quiz could not be loaded.","err"),c.value=null})},T=async()=>{let p=c.value;if(!p||!p.question)return;let x=String(u.value).trim();if(!x){w("Select an answer before submitting.","err");return}ee();try{let _=await A(`/api/review/deviations/${p.id}/answer`,{questionId:p.question.id,selectedAnswer:x});if(ae(),_.closed)w("Deviation closed — exit rule met (2 clean across 2 rungs)."),c.value=null,v();else w(`Re-quiz recorded (${_.lastResult}). Streak ${_.cleanStreak}/2, rung ${_.rung}.`),c.value=null,v()}catch(_){te(),d.value=_.message||"Re-quiz failed."}},q=e.length?o`<${pe} columns=${[{key:"questionStem",title:"Item",render:(p)=>o`<div><b>${(p.questionStem||p.topicTitle||"deviation").slice(0,120)}</b><div class="xs muted">${p.questionDifficulty?p.questionDifficulty+" · ":""}${p.topicTitle||""}</div></div>`},{key:"cause",title:"Cause",render:(p)=>o`<span class="xs">${p.cause||"—"}</span>`},{key:"rule",title:"Correction rule",render:(p)=>o`<span class="xs">${p.correctionRule||"—"}</span>`},{key:"rung",title:"Rung",render:(p)=>o`<span class="num xs">${p.rung}</span>`},{key:"streak",title:"Clean streak",render:(p)=>o`<span class="num xs">${p.cleanStreak} / 2</span>`},{key:"actions",title:"Next step",render:(p)=>h({size:"sm",variant:"primary",onClick:()=>m(p),children:p.cleanStreak>=1?"Re-quiz (rung 2)":"Re-quiz"})}]} rows=${e} rowKey="id" />`:null;return o`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Deviation Review</span></nav>
    <div class="page-head"><div><span class="kicker">Correction loop · blameless</span><h1 style=${"font-size:24px"}>Deviation Review</h1>
      <p class="small muted" style=${"max-width:720px"}>Wrong answers and guesses open a deviation here. Record cause + correction rule, then re-quiz on a hard item. Two clean solves across two rungs close it; a miss resets the streak.</p></div>
      <div class="actions">${h({variant:"primary",icon:"plus",onClick:()=>t.value=!0,children:"Log a deviation"})}</div></div>

    ${t?o`<div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">Log a deviation (blameless)</span><h3>What happened?</h3></div></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        <div class="field"><label>What happened?</label><span class="help">Describe the outcome factually, without blame.</span><textarea class="textarea" value=${s.value} onInput=${(p)=>s.value=p.target.value} rows=${2} /></div>
        <div class="field"><label>Cause</label><span class="help">What contributed to the mistake (e.g. time pressure, misread, rusty skill).</span><input class="input" value=${i.value} onInput=${(p)=>i.value=p.target.value} /></div>
        <div class="field"><label>Correction rule</label><span class="help">One sentence you will apply next time.</span><input class="input" value=${n.value} onInput=${(p)=>n.value=p.target.value} /></div>
        <div class="field"><label>Topic (optional)</label><input class="input" value=${l.value} onInput=${(p)=>l.value=p.target.value} placeholder="e.g. linear-equations" /></div>
        <div class="field"><label>Question (optional)</label><input class="input" value=${r.value} onInput=${(p)=>r.value=p.target.value} placeholder="question id" /></div>
      </div>
      <div class="row" style=${"margin-top:12px;gap:8px"}>
        ${h({onClick:()=>t.value=!1,children:"Cancel"})}
        ${h({variant:"primary",onClick:k,disabled:!(s.value&&i.value&&n.value),children:"Log deviation"})}
      </div>
    </div>`:null}

    ${e.length===0?C({icon:"check",title:"Deviation queue is empty",body:"All corrections have met the exit rule. New wrong or guessed answers open deviations here."}):q}
    ${c.value?Wn(c.value,u,T,()=>c.value=null,d.value):null}
  </div>`}function Wn(a,e,t,s,i){let n=a.question,l=(c)=>{e.value=String(c)},r=n.choices?.length?n.choices.map((c,u)=>h({size:"sm",variant:e.value===String(u)?"primary":"subtle",onClick:()=>l(u),children:o`<b class="num">${String.fromCharCode(65+u)}</b> <span>${c}</span>`})):null;return o`<div class="overlay-scrim" role="presentation" onClick=${s}></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Re-quiz" style=${"width:min(560px,92vw)"}>
    <div class="drawer-head"><h3>Re-quiz · ${a.topicTitle||a.topicId}</h3><button class="icon-btn" aria-label="Close" onClick=${s}>${String.fromCharCode(215)}</button></div>
    <div class="drawer-body stack" style=${"gap:12px"}>
      <p class="small muted">Rung ${a.rung} · clean streak ${a.cleanStreak} / 2</p>
      <p>${n.stem}</p>
      ${r?o`<div class="stack" style=${"gap:8px"}>${r}</div>`:o`<div class="field"><label>Your answer</label><input class="input" value=${e.value} onInput=${(c)=>e.value=c.target.value} /></div>`}
      ${i?o`<span class="error" role="alert">${i}</span>`:null}
    </div>
    <div class="drawer-foot row" style=${"justify-content:flex-end;gap:8px"}>
      <button class="btn btn-subtle" onClick=${s}>Cancel</button>
      <button class="btn btn-primary" onClick=${t} disabled=${!e.value}>Submit</button>
    </div>
  </aside>`}function js({day:a}){let e=Number(a),t=F(`gate-ceremony-${e}`,async(p)=>{p.value={loading:!1,data:await P(`/api/gates/${e}`),error:null}});if(t.value.loading)return o`<div class="stack"><${C} icon="spin" title="Loading gate ceremony…" /></div>`;if(t.value.error)return o`<div class="stack"><${C} icon="alertCircle" title="Gate ceremony unavailable" body=${t.value.error} /></div>`;let s=t.value.data||{},i=s.gateRun,n=g(!1),l=g(""),r=async()=>{let p=String(l.value);if(!p)return;try{await A(`/api/gates/${e}/apply`,{contingencyId:p}),n.value=!1,w("Contingency applied — the day's plan is re-derived."),z(`gate-ceremony-${e}`),y("/mission")}catch(x){w(x.message||"Contingency could not be applied.","err")}},c=Boolean(s.passed),u=s.band||"—",d=s.contingency||"—",v=Boolean(i),k=v?"Gate score · "+O(i.created_at):"No score recorded yet",m=v?"Band decision":"Record the gate score",T=!v?o`<p class="small muted">This checkpoint has no gate score on file. Record it through the Mocks / score-entry surface (source-labeled), then return here for the band decision and contingency.</p>
    <div class="row" style=${"gap:8px"}>
      ${h({variant:"primary",onClick:()=>y("/analytics/mocks"),children:"Record score in Mocks"})}
      ${h({onClick:()=>y("/mission"),children:"Back to Mission Control"})}
    </div>`:null,q=s.actions&&s.actions.length?o`<ul class="xs muted" style=${"margin:6px 0 0 18px"}>${s.actions.map((p)=>o`<li>${p}</li>`)}</ul>`:o`<p class="xs muted">No contingency actions defined for this band.</p>`;return o`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/mission">Mission Control</a><span class="sep">/</span><span>Gate · Day ${e}</span></nav>
    <div class="page-head"><div><span class="kicker">Gate ceremony</span><h1 style=${"font-size:24px"}>Day ${e} checkpoint</h1></div></div>

    <div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">${k}</span><h3>${m}</h3></div></div>
      ${T}
      ${v?o`
        <div class="grid-3" style=${"margin-top:10px"}>
          <${D} label="Total" value=${i.total_score} icon="target" /><${D} label="R&W" value=${i.rw_score} icon="target" /><${D} label="Math" value=${i.math_score} icon="target" /><${D} label="Source" value=${i.source||"—"} icon="info" />
        </div>
        <div class="row" style=${"gap:10px;align-items:center;margin-top:12px"}>
          ${f({variant:c?"success":"danger",children:c?"Passed · "+u:"Below band · "+u})}
          <span class="xs muted">Band thresholds come from policy data (gate_band), not code.</span>
        </div>
        <div class="stack" style=${"margin-top:12px"}>
          <span class="kicker">Contingency: ${d}</span>
          ${q}
        </div>
        <div class="actions" style=${"margin-top:14px"}>
          ${h({variant:"primary",icon:"refresh",onClick:()=>{l.value=d,n.value=!0},children:"Apply contingency"})}
          ${h({onClick:()=>y("/mission"),children:"Back to Mission Control"})}
        </div>`:null}
    </div>

    ${n.value?o`<div class="overlay-scrim" role="presentation" onClick=${()=>n.value=!1}></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Apply contingency" style=${"width:min(520px,92vw)"}>
      <div class="drawer-head"><h3>Apply contingency</h3><button class="icon-btn" aria-label="Close" onClick=${()=>n.value=!1}>${String.fromCharCode(215)}</button></div>
      <div class="drawer-body stack" style=${"gap:10px"}>
        <div class="field"><label>Contingency to apply</label><span class="help">Applying re-derives today's plan under this contingency (load curve, protected core). The gate record itself stays immutable.</span><input class="input" value=${l.value} onInput=${(p)=>l.value=p.target.value} /></div>
      </div>
      <div class="drawer-foot row" style=${"justify-content:flex-end;gap:8px"}>
        <button class="btn btn-subtle" onClick=${()=>n.value=!1}>Cancel</button>
        <button class="btn btn-primary" onClick=${r} disabled=${!l.value}>Apply</button>
      </div>
    </aside>`:null}
  </div>`}var ia=(a,e)=>a===null||a===void 0?e:a,ot=[["listening","Listening"],["academic-reading","Academic Reading"],["writing-task-1","Writing Task 1"],["writing-task-2","Writing Task 2"],["speaking","Speaking"]],Fn={listening:{module:"listening"},"academic-reading":{module:"reading"},"writing-task-1":{module:"writing",titlePrefix:"Task 1"},"writing-task-2":{module:"writing",titlePrefix:"Task 2"},speaking:{module:"speaking"}};function Ws(){let a=F("ielts-overview",async(t)=>{t.value={loading:!1,data:await P("/api/ielts/overview")}});if(a.value.loading)return R({lines:6});let e=a.value.data;return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS Academic Workspace</span><h1 style=${"font-size:24px"}>IELTS position</h1></div>
      <div class="actions"><${h} icon="pen" onClick=${()=>y("/ielts/assessments")}>Assessments<//><${h} icon="layers" onClick=${()=>y("/ielts/progress")}>Progress<//></div></div>
    <div class="banner">${S({name:"info",size:16})} ${e.boundary}</div>
    <div class="grid-3">
      ${e.modules.map((t)=>o`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
        onClick=${()=>y("/ielts/"+t.module)}>
        <div class="spread"><b>${ot.find((s)=>s[0]===t.module)?.[1]||t.module}</b>${t.latestBand!==null&&t.latestBand!==void 0?f({variant:"accent",children:"band "+t.latestBand}):f({children:"no band yet"})}</div>
        <div class="xs muted">${t.assessmentsLogged} assessments logged${t.bandsTotal?" · "+t.bandsTotal+" bands":""}</div>
        ${S({name:"chevronRight",size:16})}
      </button>`)}
    </div>
    <${b}><span class="kicker">Fixed mission timeline</span><h3>IELTS missions inside the 19-day plan</h3>
      <div class="stack" style=${"margin-top:8px;gap:6px"}>
        ${e.missions.map((t)=>o`<div class="task-row ${t.completed?"done":""}">
          <input type="checkbox" class="task-check" checked=${t.completed} disabled aria-label=${t.title} />
          <div style=${"flex:1"}><div class="task-title" onClick=${()=>y("/ielts/mission/"+t.id)}>${t.title}</div><div class="xs muted">Day ${t.day} · ${t.minutes} min${t.kind&&t.kind!=="ielts"?" · "+t.kind:""}</div></div>
        </div>`)}
      </div>
    <//>
  </div>`}function Fs({module:a}){let e=ot.find((r)=>r[0]===a)?.[1];if(!e)return C({title:"Module not found",action:h({children:"Back to IELTS",onClick:()=>y("/ielts")})});let t=F("ielts-statics",async(r)=>{r.value={loading:!1,data:await P("/api/ielts/statics")}});if(t.value.loading)return R({lines:6});let s=t.value.data,i=Fn[a],n=i?(s.lessons||[]).filter((r)=>r.module===i.module&&(!i.titlePrefix||String(r.title||"").startsWith(i.titlePrefix))):[],l=(s.actions||[]).filter((r)=>r.pillarId===a);return o`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${e}</span></nav>
    <div class="page-head"><div><span class="kicker">IELTS module</span><h1 style=${"font-size:24px"}>${e}</h1></div>
      <${h} icon="pen" onClick=${()=>y("/ielts/assessments")}>Log an assessment<//></div>
    ${n.length?o`<${b}><span class="kicker">Lessons</span><h3>${n.length} lesson${n.length===1?"":"s"}</h3>
      <div class="stack" style=${"margin-top:8px;gap:12px"}>${n.map((r,c)=>o`<section key=${c}>
        <h4>${r.title}</h4>
        <p class="small">${r.principle}</p>
        <div class="banner info" style=${"margin:8px 0"}><b class="xs">Worked example</b><div class="small">${r.example}</div></div>
        ${r.checklist?.length?o`<ul class="small muted" style=${"margin:6px 0 0"}>${r.checklist.map((u,d)=>o`<li key=${d}>${u}</li>`)}</ul>`:null}
        ${r.timeGuidance?o`<div class="xs muted" style=${"margin-top:6px"}>Time: ${r.timeGuidance}</div>`:null}
      </section>`)}</div>
    <//>`:null}
    <${b}><span class="kicker">Pillar actions</span><h3>Practice actions for this module</h3>
      ${l.length===0?o`<p class="small muted">No practice actions are mapped to this module yet.</p>`:o`<div class="stack" style=${"margin-top:8px;gap:6px"}>${l.map((r)=>o`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${r.title}</div><div class="xs muted">${r.learningIntent||r.kind||"practice"}${r.decision?" · "+r.decision:""}</div></div></div>`)}</div>`}
    <//>
  </div>`}function Us({id:a}){let e=a.match(/^(?:day-)?(\d+)$/),t=e?"day:"+e[1]:"id:"+a,s=V(e?"/api/ielts/overview":"/api/ielts/missions/"+encodeURIComponent(a));if(s.value.loading)return R({lines:4});if(s.value.error)return C({title:"Mission unavailable",body:s.value.error,action:h({children:"Back to IELTS",onClick:()=>y("/ielts")})});let i=[],n="IELTS mission";if(e){if(i=(s.value.data?.missions||[]).filter((r)=>String(r.day)===e[1]),n=`Day ${e[1]} IELTS mission`,!i.length)return C({title:"No mission on this day",body:"No fixed IELTS mission is scheduled for that day.",action:h({children:"Back to IELTS",onClick:()=>y("/ielts")})})}else{let l=s.value.data?.mission;if(!l)return C({title:"Mission not found",body:`No IELTS mission with id "${a}".`,action:h({children:"Back to IELTS",onClick:()=>y("/ielts")})});i=[l],n=l.title}return o`<div class="stack">
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${i[0]?.day?"Day "+i[0].day:a}</span></nav>
    <div class="page-head"><div><span class="kicker">Fixed mission</span><h1 style=${"font-size:24px"}>${n}</h1></div></div>
    ${i.map((l)=>o`<${b} key=${l.id}>
      <div class="spread"><h3>${l.title}</h3>${l.completed?f({variant:"success",children:"completed"}):f({children:"open"})}</div>
      <p class="small">${l.description}</p>
      <div class="row xs muted" style=${"gap:12px"}><span>Day ${l.day}</span><span>${l.minutes} min</span>${l.kind&&l.kind!=="ielts"?f({children:l.kind}):null}</div>
      ${l.actions?.length?o`<${b} pad=${!0} style=${"background:var(--surface-2);margin-top:10px"}><span class="kicker">Actions</span>
        <div class="stack" style=${"margin-top:6px;gap:6px"}>${l.actions.map((r)=>o`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${r.title}</div><div class="xs muted">${r.learningIntent||""}</div></div></div>`)}</div>
      <//>`:l.actionIds?o`<div class="xs muted" style=${"margin-top:8px"}>${l.actionIds.length} action${l.actionIds.length===1?"":"s"} scheduled for this mission.</div>`:null}
      <div class="row" style=${"gap:10px;margin-top:10px"}>
        ${l.kind==="ielts-mock"?h({variant:"primary",icon:"pen",children:"Record full-mock scores",onClick:()=>y("/ielts/assessments?new=full-mock")}):h({variant:"primary",icon:"pen",children:"Record the outcome",onClick:()=>y("/ielts/assessments")})}
        <${h} icon="calendar" onClick=${()=>y("/plan/day/"+l.day)}>Day tasks<//>
      </div>
    <//>`)}
  </div>`}var Re=g(null),Os=g(null);function Vs(){let a=F("ielts-assessments",async(l)=>{l.value={loading:!1,data:await P("/api/ielts/assessments")}}),e=()=>z("ielts-assessments"),s=new URLSearchParams(location.search).get("new");if(s&&Os.value!==s)Os.value=s,Re.value={type:s,date:"",scores:[],completionState:"completed"};if(a.value.loading)return R({lines:6});let i=a.value.data?.assessments||[],n=async(l)=>{if(!confirm("Delete this assessment record? This cannot be undone."))return;await ns("/api/ielts/assessments/"+l),w("Assessment deleted"),e()};return o`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Score tracker · manual entry</span><h1 style=${"font-size:24px"}>IELTS assessments</h1>
      <p class="muted small" style=${"max-width:640px"}>Bands are entered by hand from a teacher or a scored practice test — Rainforce never auto-scores essays or speech. Full mocks carry five component bands.</p></div>
      <div class="actions"><${h} variant="primary" icon="plus" onClick=${()=>Re.value={date:"",type:"listening",scores:[]}}>New assessment<//></div></div>
    ${i.length===0?C({icon:"pen",title:"No assessments yet",body:"Log your first scored practice to start the band history.",action:h({variant:"primary",children:"Add assessment",onClick:()=>Re.value={date:"",type:"listening",scores:[]}})}):o`
    <${pe} columns=${[{key:"assessmentDate",title:"Date",render:(l)=>O(l.assessmentDate)},{key:"type",title:"Type",render:(l)=>f({children:l.type})},{key:"title",title:"Title / provider",render:(l)=>o`<span class="small">${l.title||"—"}<span class="xs muted"> · ${l.provider||""}</span></span>`},{key:"bands",title:"Bands (0–9)",render:(l)=>o`<span class="num">${(l.scores||[]).map((r)=>r.component.split("-")[0]+" "+r.band).join(" · ")||"planned"}</span>`},{key:"completionState",title:"State",render:(l)=>f({variant:l.completionState==="completed"?"success":l.completionState==="planned"?"":"accent",children:l.completionState})},{key:"actions",title:"",render:(l)=>o`<div class="row"><button class="icon-btn" aria-label="Edit" onClick=${()=>Re.value=l}>${S({name:"edit",size:14})}</button><button class="icon-btn" aria-label="Delete" onClick=${()=>n(l.id)}>${S({name:"trash",size:14})}</button></div>`}]} rows=${i} rowKey="id" />`}
    ${Re.value?Qn(Re,()=>{Re.value=null,e()}):null}
  </div>`}var Un=[{value:"listening",label:"Listening"},{value:"academic-reading",label:"Academic Reading"},{value:"writing-task-1",label:"Writing Task 1"},{value:"writing-task-2",label:"Writing Task 2"},{value:"speaking",label:"Speaking"},{value:"full-mock",label:"Full mock (5 components)"}],Vn=[{id:"listening",label:"Listening",raw:!0},{id:"academic-reading",label:"Academic Reading",raw:!0},{id:"writing",label:"Writing"},{id:"speaking",label:"Speaking"},{id:"overall",label:"Overall"}],Hn={"writing-task-1":[{value:"task-achievement",label:"Task Achievement"},{value:"coherence-cohesion",label:"Coherence & Cohesion"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"}],"writing-task-2":[{value:"task-response",label:"Task Response"},{value:"coherence-cohesion",label:"Coherence & Cohesion"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"}],speaking:[{value:"fluency-coherence",label:"Fluency & Coherence"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"},{value:"pronunciation",label:"Pronunciation"}]},Gn=(a)=>a===""||a===null||a===void 0||Number.isFinite(Number(a))&&Number(a)>=0&&Number(a)<=9&&Number(a)*2===Math.round(Number(a)*2);function Kn(a){let e={};for(let t of a?.scores||[])e[t.component]={band:t.band??"",rawCorrect:t.rawCorrect??"",rawTotal:t.rawTotal??"",criteria:Object.fromEntries((t.criteria||[]).map((s)=>[s.criterion,s.band??""]))};return{date:a?.assessmentDate||"",type:a?.type||"listening",completionState:a?.completionState||"completed",title:a?.title||"",provider:a?.provider||"",sourceRef:a?.sourceRef||"",evaluator:a?.evaluator||"",durationMin:a?.durationMin??"",feedback:a?.feedback||"",scores:e}}var De=g(null);function Qn(a,e){let t=a.value,s=!t.id,i=t.id||"new";if(De.value===null||De.value._id!==i||s&&t.type&&De.value._type!==t.type)De.value={...Kn(t),_id:i,_type:t.type};let n=De,l=n.value.type,r=l==="full-mock",c=r?Vn:[{id:l,label:ot.find((p)=>p[0]===l)?.[1]||l,raw:l==="listening"||l==="academic-reading"}],u=!r?Hn[l]||[]:[],d=c.filter((p)=>n.value.scores[p.id]?.band===""||n.value.scores[p.id]?.band===null||n.value.scores[p.id]?.band===void 0||!Gn(n.value.scores[p.id]?.band)),v=n.value.completionState==="planned",k=v||d.length===0,m=(p,x)=>n.value={...n.value,scores:{...n.value.scores,[p]:{...n.value.scores[p],...x}}},T=(p,x,_)=>{let M=n.value.scores[p]||{};m(p,{criteria:{...M.criteria||{},[x]:_}})},q=async()=>{if(!v&&d.length)return;let p=[];for(let _ of c){let M=n.value.scores[_.id];if(!M||M.band===""||M.band===null||M.band===void 0)continue;let E={component:_.id,band:Number(M.band)};if(_.raw){if(M.rawCorrect!==""&&M.rawCorrect!==null&&M.rawCorrect!==void 0)E.rawCorrect=Number(M.rawCorrect);if(M.rawTotal!==""&&M.rawTotal!==null&&M.rawTotal!==void 0)E.rawTotal=Number(M.rawTotal)}if(u.length&&(M.criteria||{})){let Ae=Object.entries(M.criteria).filter(([,ye])=>ye!==""&&ye!==null&&ye!==void 0).map(([ye,oa])=>({criterion:ye,band:Number(oa)}));if(Ae.length)E.criteria=Ae}p.push(E)}let x={assessmentDate:n.value.date,type:l,completionState:n.value.completionState,title:n.value.title||null,provider:n.value.provider||null,sourceRef:n.value.sourceRef||null,evaluator:n.value.evaluator||null,feedback:n.value.feedback||null,durationMin:n.value.durationMin===""||n.value.durationMin===null||n.value.durationMin===void 0?null:Number(n.value.durationMin),scores:p};try{if(s)await A("/api/ielts/assessments",x);else await ss("/api/ielts/assessments/"+t.id,x);De.value=null,w(s?"Assessment recorded":"Assessment updated"),e()}catch{}};return xa({open:!0,title:s?"New IELTS assessment":"Edit: "+(t.title||t.type),width:"min(720px, 95vw)",onClose:()=>{a.value=null,De.value=null},children:o`<div class="stack" style=${"gap:10px"}>
      <div class="grid-2">
        <${j} label="Assessment date"><${N} type="date" value=${n.value.date} onInput=${(p)=>n.value={...n.value,date:p.target.value}} /><//>
        <${j} label="Type"><${Z} options=${Un} value=${l} disabled=${!s} onChange=${(p)=>{n.value={...n.value,type:p.target.value,_type:p.target.value,scores:{}}}} /><//>
      </div>
      <div class="grid-3">
        <${j} label="Status"><${Z} options=${[{value:"planned",label:"Planned"},{value:"completed",label:"Completed"},{value:"reviewed",label:"Reviewed"}]} value=${n.value.completionState} onChange=${(p)=>n.value={...n.value,completionState:p.target.value}} /><//>
        <${j} label="Duration (min)"><${N} type="number" min="1" max="600" value=${ia(n.value.durationMin,"")} onInput=${(p)=>n.value={...n.value,durationMin:p.target.value}} /><//>
        <${j} label="Evaluator"><${N} value=${n.value.evaluator} onInput=${(p)=>n.value={...n.value,evaluator:p.target.value}} /><//>
      </div>
      <div class="grid-2">
        <${j} label="Title"><${N} value=${n.value.title} onInput=${(p)=>n.value={...n.value,title:p.target.value}} /><//>
        <${j} label="Provider"><${N} value=${n.value.provider} onInput=${(p)=>n.value={...n.value,provider:p.target.value}} /><//>
      </div>
      <div class="grid-2">
        <${j} label="Source reference"><${N} value=${n.value.sourceRef} onInput=${(p)=>n.value={...n.value,sourceRef:p.target.value}} /><//>
        <${j} label="Feedback"><${N} value=${n.value.feedback} onInput=${(p)=>n.value={...n.value,feedback:p.target.value}} /><//>
      </div>
      ${!v?o`<div>
        <span class="kicker">Component bands (0–9, half steps)</span>
        ${r?o`<p class="xs muted" style=${"margin:2px 0 6px"}>A full mock requires all five component bands — Listening, Academic Reading, Writing, Speaking, and Overall.</p>`:null}
        <div class="stack" style=${"gap:8px"}>
          ${c.map((p)=>{let x=n.value.scores[p.id]||{};return o`<div class="grid-3" key=${p.id} style=${"align-items:end;gap:8px"}>
              <${j} label=${p.label}><${N} type="number" step="0.5" min="0" max="9" value=${ia(x.band,"")} onInput=${(_)=>m(p.id,{band:_.target.value})} /><//>
              ${p.raw?o`<${j} label="Raw correct"><${N} type="number" min="0" value=${ia(x.rawCorrect,"")} onInput=${(_)=>m(p.id,{rawCorrect:_.target.value})} /><//>`:null}
              ${p.raw?o`<${j} label="Raw total"><${N} type="number" min="1" value=${ia(x.rawTotal,"")} onInput=${(_)=>m(p.id,{rawTotal:_.target.value})} /><//>`:null}
            </div>`})}
        </div>
        ${!r&&u.length?o`<div style=${"margin-top:8px"}>
          <span class="kicker">Criteria (optional)</span>
          <div class="grid-2" style=${"margin-top:4px"}>
            ${u.map((p)=>o`<${j} label=${p.label} key=${p.value}><${N} type="number" step="0.5" min="0" max="9" value=${ia((n.value.scores[l]?.criteria||{})[p.value],"")} onInput=${(x)=>T(l,p.value,x.target.value)} /><//>`)}
          </div>
        </div>`:null}
        ${d.length&&!v?o`<p class="error small" role="alert">${d.length} component${d.length===1?"":"s"} still need${d.length===1?"s":""} a band: ${d.map((p)=>p.label).join(", ")}.</p>`:null}
      </div>`:o`<div class="banner info">${S({name:"info",size:16})} Planned activities carry no bands; scores can be added when the activity is completed.</div>`}
    </div>`,footer:[h({variant:"ghost",children:"Cancel",onClick:()=>a.value=null}),h({variant:"primary",disabled:!k,children:s?"Record":"Save",onClick:q})]})}function Hs(){let a=F("ielts-progress",async(t)=>{t.value={loading:!1,data:await P("/api/ielts/progress")}});if(a.value.loading)return R({lines:6});let e=a.value.data;return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS only</span><h1 style=${"font-size:24px"}>Band history</h1></div>
      <${f} variant="accent">IELTS 0–9 half bands</${f}></div>
    ${e.n===0?C({icon:"chart",title:"No assessments yet",body:"Band trends appear after your first logged assessment."}):o`<div class="grid-2">
      ${Object.entries(e.series).filter(([,t])=>t.length).map(([t,s])=>o`<${b}>
        <span class="kicker">${t}</span><h3>Band over time</h3>
        ${be({series:[s.map((i)=>i.band)],labels:s.map((i)=>i.date.slice(5))})}
        <div class="xs muted">Latest: <b class="num">${s[s.length-1].band}</b> over ${s.length} assessments</div>
      <//>`)}
    </div>`}
  </div>`}var rt=(a,e)=>a===null||a===void 0?e:a;function Gs(){let a=F("analytics-main",async(r)=>{let[c,u,d,v,k]=await Promise.all([P("/api/analytics/summary"),P("/api/analytics/trend"),P("/api/analytics/domains"),P("/api/analytics/weakness"),P("/api/analytics/pace")]);r.value={loading:!1,data:{summary:c,trend:u,domains:d,weakness:v,pace:k}}});if(a.value.loading)return R({lines:8});let{summary:e,trend:t,domains:s,weakness:i,pace:n}=a.value.data,l=e.attempts.total>0;return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Measured, honestly</span><h1 style=${"font-size:24px"}>Analytics</h1></div>
      <div class="actions"><${h} icon="clock" onClick=${()=>y("/analytics/mocks")}>Mocks & bands<//><${h} icon="list" onClick=${()=>y("/analytics/history")}>Attempt history<//></div></div>
    ${!l?o`<div class="banner info">${S({name:"info",size:16})} Accuracy and pace charts appear after your first 10 attempts — small samples mislead.</div>`:null}
    <div class="grid-4">
      <${D} label="Accuracy" value=${e.attempts.accuracy} unit="%" icon="target" delta=${"n = "+e.attempts.n} empty=${e.attempts.n===0} />
      <${D} label="Learning pace" value=${e.pace.learning.secondsPerQuestion} unit="s/q" icon="clock" delta=${"n = "+e.pace.learning.n} empty=${!e.pace.learning.n} />
      <${D} label="Active days" value=${e.streakDays} icon="calendar" />
      <${D} label="Coverage" value=${e.coverage.topicsPractised} unit=${"/ "+e.coverage.topicsTotal+" topics"} icon="layers" />
    </div>
    <div class="grid-2">
      <${b}><span class="kicker">Trend</span><h3>Accuracy over time</h3>
        ${t.series.length===0?C({icon:"chart",title:"No attempts yet"}):be({series:[t.series.map((r)=>r.rolling7??r.accuracy??0)],labels:t.series.map((r)=>r.date.slice(5)),yMax:100})}
        <div class="xs muted">7-day rolling accuracy; each point carries its n.</div>
      <//>
      <${b}><span class="kicker">Domains</span><h3>Accuracy by area</h3>
        ${Ya({values:s.domains.map((r)=>r.accuracy??0),labels:s.domains.map((r)=>r.domain.split(" ").map((c)=>c.slice(0,6)).join(" ")),color:2})}
        <div class="xs muted">${s.domains.map((r)=>r.subject+" · "+r.domain+": "+(r.accuracy===null?"—":r.accuracy+"%")+" (n="+r.attempts+")").join(" · ")}</div>
      <//>
    </div>
    <div class="grid-2">
      <${b}><span class="kicker">Weakness ranking</span><h3>Where to spend time</h3>
        ${i.weakness.length===0?C({title:"Nothing ranked yet",body:i.note}):o`<div class="stack" style=${"margin-top:8px;gap:6px"}>${i.weakness.slice(0,8).map((r)=>o`<div class="spread"><span class="small">${r.title}</span><span class="xs muted">${r.accuracy}% (n=${r.attempts}) · score ${r.score}</span></div>`)}</div>`}
        <div class="xs muted">${i.note}</div>
      <//>
      <${b}><span class="kicker">Pace</span><h3>Seconds per question</h3>
        ${Ya({values:[n.distribution.under15,n.distribution.from15to30,n.distribution.from30to45,n.distribution.from45to60,n.distribution.over60],labels:["<15s","15–30","30–45","45–60",">60s"],color:3})}
        <div class="xs muted">n = ${n.n} timed attempts.</div>
      <//>
    </div>
  </div>`}var Ra=g(null),ct=g(!1);function Jn({mocks:a,sources:e}){if(Ra.value===null){let l=a.find((r)=>!r.total_score)||a[0];Ra.value=l?{id:String(l.id),rwScore:l.rw_score??"",mathScore:l.math_score??"",source:l.source||"bluebook",notes:l.notes||""}:{id:"1",rwScore:"",mathScore:"",source:"bluebook",notes:""}}let t=Ra,s=async()=>{ct.value=!0;try{await A("/api/mock",{id:Number(t.value.id),rwScore:Number(t.value.rwScore),mathScore:Number(t.value.mathScore),source:t.value.source,notes:t.value.notes}),w("Checkpoint score recorded"),Ra.value=null,z("analytics-mocks"),await ie()}catch{}ct.value=!1},i=String(t.value.rwScore)!==""&&String(t.value.mathScore)!=="",n=a.find((l)=>String(l.id)===t.value.id);return o`<${b}><div class="spread"><div><span class="kicker">Score entry</span><h3>Record a checkpoint score</h3></div>
      ${n?.source==="simulation"?o`<${f} variant="warning">non-adaptive simulation</${f}>`:null}</div>
    <p class="small muted">Official checkpoints are Bluebook; paper tests and Question Bank sessions are labeled as such. Section simulations are practice, not official — they are always labeled non-adaptive.</p>
    <div class="grid-3" style=${"margin-top:10px"}>
      <${Z} options=${a.map((l)=>({value:String(l.id),label:`Test ${l.id} — Day ${l.planned_day}${l.total_score?" (scored)":""}`}))} value=${t.value.id}
        onChange=${(l)=>{let r=a.find((c)=>String(c.id)===l.target.value);t.value={id:l.target.value,rwScore:r?.rw_score??"",mathScore:r?.math_score??"",source:r?.source||"bluebook",notes:r?.notes||""}}} aria-label="Checkpoint test" />
      <${N} type="number" min="200" max="800" placeholder="R&W (200–800)" value=${t.value.rwScore} onInput=${(l)=>t.value={...t.value,rwScore:l.target.value}} aria-label="R&W score" />
      <${N} type="number" min="200" max="800" placeholder="Math (200–800)" value=${t.value.mathScore} onInput=${(l)=>t.value={...t.value,mathScore:l.target.value}} aria-label="Math score" />
      <${Z} options=${e.map((l)=>({value:l.id,label:l.label}))} value=${t.value.source} onChange=${(l)=>t.value={...t.value,source:l.target.value}} aria-label="Score source" />
      <${N} placeholder="Notes (optional)" value=${t.value.notes} onInput=${(l)=>t.value={...t.value,notes:l.target.value}} aria-label="Score notes" />
      <${h} variant="primary" icon="check" loading=${ct.value} disabled=${!i} onClick=${s}>${n?.total_score?"Replace score":"Record score"}</${h}>
    </div>
  <//>`}function Ks(){let a=F("analytics-mocks",async(n)=>{let[l,r]=await Promise.all([P("/api/analytics/mocks"),P("/api/ielts/progress")]);n.value={loading:!1,data:{mocks:l,ielts:r}}});if(a.value.loading)return R({lines:6});let e=a.value.data.mocks.mocks,t=a.value.data.mocks.sources||[],s=a.value.data.ielts,i=(n)=>t.find((l)=>l.id===n)?.label||n||"—";return o`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Mocks & assessments</span></nav>
    <div class="page-head"><div><span class="kicker">Official checkpoints</span><h1 style=${"font-size:24px"}>Mock results</h1></div></div>
    <${Jn} mocks=${e} sources=${t} />
    <${b}><div class="spread"><div><span class="kicker">SAT scale</span><h3>Bluebook practice tests</h3></div><${f} variant="accent">Sections 200–800</${f}></div>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Test</th><th>Planned day</th><th>R&W</th><th>Math</th><th>Total</th><th>Source</th><th>Submitted</th></tr></thead><tbody>
        ${e.map((n)=>o`<tr><td>${n.id===1?"Bluebook 1":"Bluebook 2"}</td><td>Day ${n.planned_day} (${O(n.test_date)})</td>
          <td class="num">${rt(n.rw_score,"—")}</td><td class="num">${rt(n.math_score,"—")}</td><td class="num">${rt(n.total_score,"—")}</td>
          <td class="xs">${n.total_score?i(n.source):"—"}</td><td class="xs">${n.submitted_at?O(n.submitted_at):"—"}</td></tr>`)}
      </tbody></table></div>
    <//>
    <${b}><div class="spread"><div><span class="kicker">IELTS scale</span><h3>Assessment bands</h3></div><${f} variant="accent">0–9 half bands</${f}></div>
      ${s.n===0?C({title:"No IELTS assessments yet",action:h({children:"Open assessments",onClick:()=>y("/ielts/assessments")})}):o`<div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${Object.entries(s.series).filter(([,n])=>n.length).map(([n,l])=>o`<div class="spread"><span class="small">${n}</span><span class="num"><b>${l[l.length-1].band}</b> <span class="xs muted">· ${l.length} assessments</span></span></div>`)}
        <${h} size="sm" onClick=${()=>y("/ielts/progress")}>Open band history<//>
      </div>`}
    <//>
  </div>`}var G=g({topic:"",mode:"",outcome:"",page:1,pageSize:25});function Qs(){let a=()=>`history:${G.value.mode}:${G.value.outcome}:${G.value.page}:${G.value.pageSize}`,e=F(a(),async(n)=>{let l=new URLSearchParams;if(G.value.mode)l.set("mode",G.value.mode);if(G.value.outcome)l.set("outcome",G.value.outcome);l.set("page",String(G.value.page)),l.set("pageSize",String(G.value.pageSize)),n.value={loading:!1,data:await P("/api/analytics/history?"+l)}}),t=()=>z(a());if(e.value.loading)return R({lines:6});let s=e.value.data;return o`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Attempt history</span></nav>
    <div class="page-head"><div><span class="kicker">Append-only log</span><h1 style=${"font-size:24px"}>Attempt history</h1></div>
      <div class="actions"><${h} icon="download" onClick=${()=>{let n=[["id","date","question","topic","mode","selected","correct","seconds","confidence"]].concat(s.items.map((l)=>[l.id,l.createdAt,l.stem.replace(/"/g,"'").slice(0,80),l.topicTitle,l.mode,l.selectedAnswer,l.correct?1:0,l.seconds,l.confidence||""]));qe("rainforce-attempt-history.csv",n.map((l)=>l.map((r)=>`"${r}"`).join(",")).join(`
`),"text/csv"),w("CSV downloaded")}}>Export CSV (page)<//></div></div>
    <div class="row" style=${"gap:12px"}>
      <${Z} options=${[{value:"",label:"Any mode"},{value:"learning",label:"Learning"},{value:"exam",label:"Exam"}]} value=${G.value.mode}
        onChange=${(n)=>{G.value={...G.value,mode:n.target.value,page:1},t()}} aria-label="Mode filter" />
      <${Z} options=${[{value:"",label:"Any outcome"},{value:"correct",label:"Correct"},{value:"wrong",label:"Wrong"}]} value=${G.value.outcome}
        onChange=${(n)=>{G.value={...G.value,outcome:n.target.value,page:1},t()}} aria-label="Outcome filter" />
    </div>
    ${s.total===0?C({title:"No attempts match"}):o`
    <${pe} columns=${[{key:"createdAt",title:"Date",render:(n)=>O(n.createdAt)},{key:"stem",title:"Question",render:(n)=>o`<span class="small">${n.stem.slice(0,70)}…</span>`},{key:"topicTitle",title:"Topic"},{key:"mode",title:"Mode",render:(n)=>f({children:n.mode})},{key:"correct",title:"Result",render:(n)=>f({variant:n.correct?"success":"danger",children:n.correct?"correct":"wrong"})},{key:"confidence",title:"Confidence"},{key:"seconds",title:"Time",render:(n)=>o`<span class="num xs">${n.seconds}s</span>`}]} rows=${s.items} rowKey="id" />
    <${ta} page=${s.page} pages=${s.pages} total=${s.total} onPage=${(n)=>{G.value={...G.value,page:n},t()}} />`}
  </div>`}var Js=(a)=>{let e=String(U.value?.campaignStart||"2026-12-19"),t=new Date(`${e}T00:00:00Z`);return new Date(t.getTime()+(a-1)*864e5).toISOString().slice(0,10)};function Ys(){let a=V("/api/ledger");if(a.value.loading)return R({lines:8});if(a.value.error)return C({title:"Ledger unavailable",body:a.value.error,action:h({children:"Retry",onClick:()=>z("api:/api/ledger")})});let e=a.value.data||{},t=e.mark||{},s=e.trajectory||{},i=e.riskOff||{anyFired:!1,triggers:[]},n=e.queue||{openTribunal:0,dueTopics:0,vocabDue:0},l=s.projection||null,r=s.points||[],c=e.history||[];return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Ledger · day ${e.day} of 19</span><h1 style=${"font-size:24px"}>Daily mark & trajectory</h1>
        <p class="muted small" style=${"max-width:640px"}>The mark is computed from recorded evidence, never self-declared. Trajectory is baseline-anchored and labeled projected; risk-off triggers are policy data evaluated against the evidence.</p></div>
      <div class="actions"><${h} icon="chart" onClick=${()=>y("/verdict")}>Verdict<//></div>
    </div>

    <div class="grid-2" style=${"align-items:start"}>
      <${b}><span class="kicker">Today's mark · ${O(Js(e.day))}</span><h3>Day ${e.day}</h3>
        <${ts} mark=${t} />
      <//>
      <${b}><span class="kicker">Trajectory vs goal</span><h3>Baseline-anchored, projected-labeled</h3>
        ${r.length?o`
          ${be({series:[r.map((u)=>u.total)],labels:r.map((u)=>"d"+u.day),yMax:s.target||void 0})}
          <div class="xs muted" style=${"margin-top:6px"}>${r.map((u)=>`${u.kind} d${u.day}: ${u.total}${u.source?" ("+u.source+")":""}`).join(" · ")} — each point is one measurement (n=1)</div>`:o`<div class="banner info">${S({name:"info",size:16})} No recorded measurements yet — the trajectory starts at the baseline or the first gate.</div>`}
        <div class="stack" style=${"margin-top:12px;gap:6px"}>
          <div class="spread"><span class="small">Target</span><b class="num">${s.target||"—"}</b></div>
          <div class="spread"><span class="small">Acceptable</span><b class="num">${s.acceptable||"—"}</b></div>
          <div class="spread"><span class="small">Projection (n=${l?.n??0})</span>
            <b class="num">${l?l.projected:"—"}</b></div>
          ${l?o`<div class="xs muted">${l.label}${l.band?" ±"+l.band:""}</div>`:null}
          ${s.gap!==null&&s.gap!==void 0?o`<div class="spread"><span class="small">Gap to target</span><b class="num">${s.gap>0?"+":""}${s.gap}</b></div>`:null}
          ${s.requiredPerDay!==null&&s.requiredPerDay!==void 0?o`<div class="spread"><span class="small">Required gain/day (remaining days)</span><b class="num">${s.requiredPerDay}</b></div>`:null}
          ${s.onPace!==null&&s.onPace!==void 0?o`<div class="row" style=${"margin-top:6px"}>${s.onPace?f({variant:"success",children:"on pace"}):f({variant:"warning",children:"behind pace"})}</div>`:null}
        </div>
      <//>
    </div>

    <${b}><span class="kicker">Risk-off board</span><h3>${i.anyFired?"A trigger has fired — recovery responses are listed":"No triggers fired"}</h3>
      <div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${(i.triggers||[]).map((u)=>o`<div class="task-row" key=${u.id}>
          <div style=${"flex:1"}>
            <div class="task-title">${u.label} ${u.fired?f({variant:"warning",children:"fired"}):f({children:"ok"})}</div>
            <div class="xs muted">${u.detail}</div>
            <div class="xs muted">threshold: ${u.threshold} · response: ${u.response}${u.loadCurve?" ("+u.loadCurve+")":""} · n=${u.n}</div>
          </div>
        </div>`)}
      </div>
      ${i.anyFired?o`<p class="small" style=${"margin-top:8px"}>A fired trigger is a decision point, not a failure: the recovery response (andon, reduced load, or extended session) is the plan working.</p>`:null}
    <//>

    <${b}><span class="kicker">Queue health</span><h3>Due work (with n)</h3>
      <div class="row" style=${"gap:16px;margin-top:8px;flex-wrap:wrap"}>
        <div><span class="kicker">Open deviations</span><div class="small">${n.openTribunal??0}</div></div>
        <div><span class="kicker">Due topic reviews</span><div class="small">${n.dueTopics??0}</div></div>
        <div><span class="kicker">Due vocabulary</span><div class="small">${n.vocabDue??0}</div></div>
      </div>
    <//>

    ${c.length?o`<${b}><span class="kicker">Mark history</span><h3>Every recorded day</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Day</th><th>Date</th><th>Minutes (actual/planned)</th><th>Hard</th><th>Accuracy (n)</th><th>Sleep</th></tr></thead>
        <tbody>${c.map((u)=>o`<tr key=${u.day}>
          <td class="num">${u.day}</td><td>${O(Js(u.day))}</td>
          <td class="num">${u.minutesActual??0}/${u.minutesPlanned??"—"}</td>
          <td class="num">${u.items?.hard??0}</td>
          <td class="num">${u.items?.accuracy!==null&&u.items?.accuracy!==void 0?u.items.accuracy+"% (n="+u.items.answers+")":"—"}</td>
          <td class="num">${u.vocabulary?.sleepHours??"—"}</td>
        </tr>`)}</tbody></table></div>
    <//>`:o`<${b}><span class="kicker">Mark history</span><h3>Every recorded day</h3>
      <p class="small muted">No days have recorded evidence yet. The history fills as the evidence stream grows.</p><//>`}
  </div>`}var Yn={"carry-forward":"success",rest:"accent","re-plan":"warning",insufficient:"danger"},Da=g(!1),la=g({loading:!0,data:null,error:null}),Zs=!1,dt=async()=>{la.value={loading:!0,data:null,error:null};try{let a=await P("/api/verdict");la.value={loading:!1,data:a,error:null}}catch(a){if(a?.status===404)la.value={loading:!1,data:null,error:"none"};else la.value={loading:!1,data:null,error:a?.message||"Failed to load"}}};function Xs(){let a=la;if(!Zs)Zs=!0,dt();let e=async(v)=>{Da.value=!0;try{await A("/api/verdict",v?{manual:!0}:{}),w(v?"Early (manual) verdict recorded":"Verdict recorded"),await dt()}catch(k){if(k?.status===409)w(k.message||"The verdict closes the campaign — use the manual option to produce it early.","err")}finally{Da.value=!1}};if(a.value.loading)return R({lines:8});if(a.value.error&&a.value.error!=="none")return C({title:"Verdict unavailable",body:a.value.error,action:h({children:"Retry",onClick:()=>{dt()}})});if(!a.value.data)return o`<div class="stack" style=${"gap:24px"}>
      <div class="page-head"><div><span class="kicker">Verdict · NL7</span><h1 style=${"font-size:24px"}>Campaign verdict</h1>
        <p class="muted small" style=${"max-width:640px"}>The verdict assembles from evidence only: baseline → gates → trajectory → clear-rate → capacity → IELTS coverage → honest projection → cycle decision. It is immutable once produced.</p></div></div>
      <${b}><span class="kicker">Not yet produced</span><h3>Close the campaign with a verdict</h3>
        <p class="small muted">The verdict is normally produced on the final campaign day. Producing it early is a manual decision — an early verdict is recorded and labeled as such.</p>
        <div class="row" style=${"margin-top:10px;gap:10px"}>
          <${h} variant="primary" icon="chart" loading=${Da.value} onClick=${()=>e(!1)}>Produce verdict now<//>
          <${h} icon="clock" loading=${Da.value} onClick=${()=>e(!0)}>Produce early (manual)<//>
          <${h} icon="book" onClick=${()=>y("/ledger")}>Open the ledger<//>
        </div>
      <//>
    </div>`;let t=a.value.data.verdict,s=t.payload,i=()=>qe(`rainforce-verdict-day${s.day}.json`,JSON.stringify({id:t.id,createdAt:t.createdAt,...s},null,2)),n=s.gates?.runs||[],l=s.trajectory||{},r=l.projection||null,c=s.capacity||{},u=s.ielts||{},d=s.clearRate||{};return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Verdict · day ${s.day} · recorded ${O(String(t.createdAt))}${t.manual?" · manual":""}</span><h1 style=${"font-size:24px"}>Campaign verdict${t.manual?" (early, manual)":""}</h1>
        <p class="muted small" style=${"max-width:640px"}>Immutable record ${t.id}. Every figure below is computed from recorded evidence; projections are labeled as projections.</p></div>
      <div class="actions">
        <${h} icon="download" onClick=${i}>Export JSON<//>
        <${h} icon="book" onClick=${()=>window.print()}>Print<//>
      </div>
    </div>

    <div class="grid-3">
      <${b}><span class="kicker">Cycle decision</span>
        <h3>${f({variant:Yn[s.decision?.outcome]||"",children:s.decision?.outcome||"—"})}</h3>
        <p class="small">${s.decision?.rationale||""}</p>
      <//>
      <${b}><span class="kicker">Projection (n=${r?.n??0})</span>
        <b class="num" style=${"font-size:24px"}>${r?r.projected:"—"}</b>
        ${r?o`<div class="xs muted">${r.label}${r.band?" ±"+r.band:""}</div>`:null}
      <//>
      <${b}><span class="kicker">Baseline</span>
        ${s.baseline?o`<b class="num" style=${"font-size:24px"}>${s.baseline.total}</b>
          <div class="xs muted">${s.baseline.rw}R + ${s.baseline.math}M · ${s.baseline.source||"unlabeled"} · ${s.baseline.at||"date unknown"}</div>`:o`<${f} variant="warning">no baseline recorded<//>`}
      <//>
    </div>

    <${b}><span class="kicker">Trajectory vs goal</span><h3>Baseline-anchored; each point is one measurement</h3>
      ${l.points?.length?o`
        ${be({series:[l.points.map((v)=>v.total)],labels:l.points.map((v)=>"d"+v.day),yMax:s.campaign?.targetTotal||void 0})}
        <div class="xs muted" style=${"margin-top:6px"}>${l.points.map((v)=>`${v.kind} d${v.day}: ${v.total}${v.source?" ("+v.source+")":""}`).join(" · ")}</div>`:o`<div class="banner info">${S({name:"info",size:16})} No recorded measurements — the trajectory is unanchored.</div>`}
      <div class="row" style=${"gap:16px;margin-top:10px;flex-wrap:wrap"}>
        <div><span class="kicker">Target</span><div class="small">${s.campaign?.targetTotal??"—"}</div></div>
        <div><span class="kicker">Acceptable</span><div class="small">${s.campaign?.acceptableTotal??"—"}</div></div>
        <div><span class="kicker">Gap</span><div class="small">${l.gap!==null&&l.gap!==void 0?l.gap:"—"}</div></div>
        <div><span class="kicker">On pace</span><div class="small">${l.onPace===null||l.onPace===void 0?"—":l.onPace?"yes":"no"}</div></div>
        <div><span class="kicker">Required/day</span><div class="small">${l.requiredPerDay??"—"}</div></div>
      </div>
    <//>

    <${b}><span class="kicker">Gates (n=${n.length})</span><h3>Recorded gate scores</h3>
      ${n.length===0?o`<p class="small muted">No gate scores were recorded — every figure below is uncalibrated.</p>`:o`
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Day</th><th>Kind</th><th>Total</th><th>R+W</th><th>Math</th><th>Band</th><th>Contingency</th><th>Source</th></tr></thead>
        <tbody>${n.map((v)=>o`<tr key=${v.day+":"+v.recordedAt}>
          <td class="num">${v.day}</td><td>${v.kind}</td><td class="num">${v.total??"—"}</td><td class="num">${v.rw??"—"}</td><td class="num">${v.math??"—"}</td>
          <td>${v.band?f({children:v.band}):"—"}</td><td>${v.contingency||"—"}</td><td>${v.source||"—"}</td>
        </tr>`)}</tbody></table></div>`}
    <//>

    <div class="grid-2" style=${"align-items:start"}>
      <${b}><span class="kicker">Deviation clear-rate</span><h3>Exit-rule closures</h3>
        <div class="spread"><b class="num">${d.rate!==null&&d.rate!==void 0?d.rate+"%":"—"}</b><span class="small muted">${d.closed??0} closed of ${d.opened??0} opened</span></div>
        ${d.opened?o`<${Y} value=${d.rate??0} max=${100} variant=${(d.rate??0)>=60?"success":""} />`:null}
        <p class="xs muted" style=${"margin-top:6px"}>${d.note||""}</p>
      <//>
      <${b}><span class="kicker">Capacity reality</span><h3>Planned vs measured minutes</h3>
        <div class="spread"><b class="num">${c.actualMinutes??0} / ${c.plannedMinutes??0}</b><span class="small muted">${c.completionRatio!==null&&c.completionRatio!==void 0?c.completionRatio+"%":"—"}</span></div>
        <${Y} value=${c.completionRatio??0} max=${100} variant=${(c.completionRatio??0)>=80?"success":"warning"} />
        <p class="xs muted" style=${"margin-top:6px"}>${c.note||""}</p>
      <//>
    </div>

    <${b}><span class="kicker">IELTS byproduct coverage</span><h3>Fixed missions + scored assessments</h3>
      <div class="row" style=${"gap:16px;margin-top:8px;flex-wrap:wrap"}>
        <div><span class="kicker">Missions done</span><div class="small">${u.missionsDone??0} / ${u.missionsTotal??0}</div></div>
        <div><span class="kicker">Assessments</span><div class="small">${u.assessmentsTotal??0}</div></div>
        <div><span class="kicker">Full mocks</span><div class="small">${u.fullMocks??0} complete${u.partialFullMocks?" · "+u.partialFullMocks+" incomplete":""}</div></div>
      </div>
      <p class="xs muted" style=${"margin-top:6px"}>${u.note||""}</p>
    <//>

    <${b}><span class="kicker">Honesty</span><h3>What this record does and does not claim</h3>
      <ul class="small muted" style=${"margin-top:8px"}>${(s.honesty||[]).map((v)=>o`<li key=${v}>${v}</li>`)}</ul>
    <//>
  </div>`}var he=g(null),ut=g(!1);function en(){let a=async()=>{let n=await(await fetch("/api/export")).text();qe("rainforce-study-backup.json",n),w("Backup v4 downloaded")},e=async(i)=>{let n=i.target.files?.[0];if(!n)return;try{let l=JSON.parse(await n.text()),r=Object.keys(l.tables||{});he.value={version:l.schemaVersion,tables:r,counts:r.map((c)=>`${c}: ${l.tables[c].length}`),parsed:l}}catch{w("Not a valid Rainforce backup","err")}i.target.value=""},t=async()=>{if(!confirm("Importing replaces current progress with the backup's snapshot. Continue?"))return;ut.value=!0;try{let i=await A("/api/import",he.value.parsed);w(i.message||"Backup restored"),he.value=null,await ie()}catch{}ut.value=!1},s=async()=>{let i=prompt("Type RESET STUDY PROGRESS to erase all study records:");if(i!=="RESET STUDY PROGRESS")return;await A("/api/reset",{confirm:i}),w("Study progress reset"),await ie()};return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Data</span><h1 style=${"font-size:24px"}>Import, export, inspect</h1>
      <p class="muted small" style=${"max-width:640px"}>The only place study data is moved or erased. Imports replace progress with the backup's snapshot; the reset is the single destructive action and stays behind a typed confirmation.</p></div></div>
    <div class="grid-3">
      <${b}><span class="kicker">Backup</span><h3>Export (format v4)</h3>
        <p class="small muted">Full superset: SAT + IELTS records, sessions, SRS state, campaign.</p>
        <${h} variant="primary" icon="download" onClick=${a}>Download backup<//>
      <//>
      <${b}><span class="kicker">Restore</span><h3>Import (v1/v2/v3/v4)</h3>
        <p class="small muted">A preview summary appears before anything changes.</p>
        <label class="btn btn-subtle" style=${"cursor:pointer"}>${S({name:"upload",size:16})} Choose backup file<input type="file" accept=".json,application/json" style=${"display:none"} onChange=${e} /></label>
      <//>
      <${b}><span class="kicker">Inspection</span><h3>Integrity & counts</h3>
        <p class="small muted">Table counts, integrity check, schema and pack versions.</p>
        <${h} icon="database" onClick=${()=>y("/data/inspect")}>Open inspector<//>
      <//>
    </div>
    <div class="danger-zone">
      <span class="kicker" style=${"color:var(--danger)"}>Danger zone</span>
      <h3 style=${"margin-top:4px"}>Reset study progress</h3>
      <p class="small">Erases attempts, reviews, assessments, and task completion. Content stays. Requires the typed confirmation.</p>
      <${h} variant="danger" icon="trash" onClick=${s}>Reset study progress<//>
    </div>
    ${he.value?xa({open:!0,title:"Import preview",onClose:()=>he.value=null,children:o`<div class="stack">
        <p class="small">Backup format v${he.value.version} · ${he.value.tables.length} tables</p>
        <ul class="small muted" style=${"max-height:220px;overflow:auto"}>${he.value.counts.map((i)=>o`<li>${i}</li>`)}</ul>
        <p class="xs muted">This replaces current progress with the snapshot above.</p>
      </div>`,footer:[h({variant:"ghost",children:"Cancel",onClick:()=>he.value=null}),h({variant:"primary",loading:ut.value,children:"Import backup",onClick:t})]}):null}
  </div>`}function an(){let a=F("data-inspect",async(t)=>{t.value={loading:!1,data:await P("/api/data/inspect")}});if(a.value.loading)return R({lines:6});let e=a.value.data;return o`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/data">Data</a><span class="sep">/</span><span>Inspect</span></nav>
    <div class="page-head"><div><span class="kicker">Integrity</span><h1 style=${"font-size:24px"}>Database inspection</h1></div>
      <${f} variant=${e.integrity==="ok"?"success":"danger"}>integrity_check: ${e.integrity}<//></div>
    <div class="grid-4">
      <${D} label="Schema version" value=${e.schemaVersion} icon="database" />
      <${D} label="DB size" value=${(e.dbSizeBytes/1024).toFixed(1)} unit="KB" icon="database" />
      <${D} label="Vocabulary search" value=${e.ftsMode} icon="search" />
      <${D} label="Content packs" value=${Object.keys(e.packs).length} icon="layers" delta=${Object.entries(e.packs).map(([t,s])=>`${t} v${s}`).join(" · ")} />
    </div>
    <${b}><span class="kicker">Record counts</span><h3>Every table</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Table</th><th>Rows</th></tr></thead>
        <tbody>${Object.entries(e.counts).map(([t,s])=>o`<tr><td>${t}</td><td class="num">${s}</td></tr>`)}</tbody></table></div>
    <//>
  </div>`}var Aa=g(""),Ia=g("");function tn(){let a=F("resources",async(i)=>{i.value={loading:!1,data:await P("/api/resources")}});if(a.value.loading)return R({lines:5});let e=(a.value.data?.resources||[]).filter((i)=>(!Aa.value||(i.name+i.supports).toLowerCase().includes(Aa.value.toLowerCase()))&&(!Ia.value||i.kind===Ia.value)),t=[...new Set((a.value.data?.resources||[]).map((i)=>i.kind))],s={};for(let i of e)(s[i.kind]||=[]).push(i);return o`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Curated</span><h1 style=${"font-size:24px"}>Resources</h1>
      <p class="muted small" style=${"max-width:640px"}>Official, partner, and tool links with their context. External links open in a new tab; Rainforce stays local.</p></div></div>
    <div class="row" style=${"gap:12px"}>
      <input class="input" style=${"max-width:320px"} placeholder="Search resources…" value=${Aa.value} onInput=${(i)=>Aa.value=i.target.value} aria-label="Search resources" />
      <select class="select" style=${"max-width:200px"} value=${Ia.value} onChange=${(i)=>Ia.value=i.target.value} aria-label="Kind filter">
        <option value="">All kinds</option>${t.map((i)=>o`<option value=${i}>${i}</option>`)}
      </select>
    </div>
    ${Object.entries(s).map(([i,n])=>o`<section key=${i}>
      <div class="section-head"><h2>${i}</h2><span class="xs muted">${n.length} links</span></div>
      <div class="grid-2">${n.map((l)=>o`<a class="card card-pad" href=${l.url} target="_blank" rel="noopener noreferrer" style=${"text-decoration:none;color:inherit;display:block"}>
        <div class="spread"><b class="small">${l.name}</b>${l.recommended==="yes"?f({variant:"success",children:"recommended"}):null}</div>
        <p class="xs muted" style=${"margin:6px 0 0"}>${l.supports}</p>
        <div class="row xs muted" style=${"gap:10px"}><span>${l.access}</span><span>${l.kind}</span></div>
      </a>`)}</div>
    </section>`)}
    ${e.length===0?C({title:"No resources match"}):null}
  </div>`}var Ea=g(null);function Zn(){let a=F("campaign-baseline",async(c)=>{c.value={loading:!1,data:await P("/api/campaign/baseline")}});if(a.value.loading)return R({lines:4});if(a.value.error)return C({title:"Baseline unavailable",body:a.value.error});let e=a.value.data,t=e.baseline;if(Ea.value===null||Ea.value._b!==e)Ea.value={total:t?.total??"",rw:t?.rw??"",math:t?.math??"",source:t?.source||"bluebook",date:t?.at||new Date().toISOString().slice(0,10),_b:e};let s=Ea,i=async()=>{ee();let c=await fetch("/api/campaign/baseline",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({total:Number(s.value.total),rw:Number(s.value.rw),math:Number(s.value.math),source:s.value.source,date:s.value.date})}),u=await c.json().catch(()=>({}));if(c.ok)ae(),w("Baseline recorded"),z("campaign-baseline"),await ie();else te(),w(u.error||"Invalid baseline","err")},n=Number(s.value?.rw||0)+Number(s.value?.math||0)===Number(s.value?.total||0),l=(c)=>(e.sources||[]).find((u)=>u.id===c)?.label||c,r=e.posture?.label==="realistic"?"success":e.posture?.label==="aggressive"?"warning":"danger";return o`<${b}><span class="kicker">Baseline · NL8</span><h3>Day-1 diagnostic</h3>
    <p class="small muted">The honest starting point: quotas and trajectory calibrate from it. Record the full-length diagnostic (or the timed simulation fallback, labeled non-adaptive). The date is what you report taking the test — not independently verified.</p>
    ${t?o`<div class="row" style=${"gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center"}>
      <${f} variant="accent">${t.total} · ${t.rw}R + ${t.math}M<//>
      <span class="small muted">${l(t.source)} · ${t.at||"date unknown"}</span>
      ${e.posture?o`<${f} variant=${r}>posture: ${e.posture.label}<//>`:null}
    </div>
    ${e.posture?o`<div class="xs muted" style=${"margin-top:6px"}>Gap ${e.posture.gap} points over ${e.posture.daysLeft} day${e.posture.daysLeft===1?"":"s"} ≈ ${e.posture.gapPerDay}/day.${e.posture.note?" "+e.posture.note:""}</div>`:null}`:o`<div class="banner info" style=${"margin-top:8px"}>${S({name:"info",size:16})} No baseline yet — the Day-1 gate stays locked until one is recorded.</div>`}
    <div class="grid-3" style=${"margin-top:10px"}>
      <${j} label="Total (400–1600)"><${N} type="number" value=${s.value?.total} onInput=${(c)=>s.value={...s.value,total:c.target.value}} aria-label="Baseline total" /><//>
      <${j} label="R&W (200–800)" error=${n?void 0:"Section scores must add up to the total."}><${N} type="number" value=${s.value?.rw} onInput=${(c)=>s.value={...s.value,rw:c.target.value}} aria-label="Baseline R&W" /><//>
      <${j} label="Math (200–800)"><${N} type="number" value=${s.value?.math} onInput=${(c)=>s.value={...s.value,math:c.target.value}} aria-label="Baseline Math" /><//>
      <${j} label="Source"><${Z} options=${(e.sources||[]).map((c)=>({value:c.id,label:c.label}))} value=${s.value?.source} onChange=${(c)=>s.value={...s.value,source:c.target.value}} aria-label="Baseline source" /><//>
      <${j} label="Test date (self-reported)"><${N} type="date" value=${s.value?.date} onInput=${(c)=>s.value={...s.value,date:c.target.value}} aria-label="Baseline test date" /><//>
    </div>
    <${h} variant="primary" icon="check" disabled=${!n} onClick=${i}>${t?"Update baseline":"Record baseline"}<//>
  <//>`}var La=g(null);function sn(){if(La.value===null||La.value._b!==U.value)La.value={...U.value?.settings,_b:U.value};let a=La,e=async()=>{ee();let i=await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({deadline:a.value.deadline,examDate:a.value.deadline,dailyTargetHours:Number(a.value.daily_target_hours),targetTotal:Number(a.value.target_total),targetRW:Number(a.value.target_rw),targetMath:Number(a.value.target_math)})});if(i.ok)ae(),w("Settings saved"),await ie();else{te();let n=await i.json();w(n.error||"Invalid settings","err")}},t=U.value,s=Number(a.value?.target_rw||0)+Number(a.value?.target_math||0)===Number(a.value?.target_total||0);return o`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">System</span><h1 style=${"font-size:24px"}>Settings</h1></div></div>
    <${b}><span class="kicker">Campaign targets</span><h3>SAT totals (200–800 per section)</h3>
      <div class="grid-3" style=${"margin-top:10px"}>
        <${j} label="Deadline"><${N} type="date" value=${a.value?.deadline} onInput=${(i)=>a.value={...a.value,deadline:i.target.value}} /><//>
        <${j} label="Daily target hours (1–16)"><${N} type="number" min="1" max="16" step="0.5" value=${a.value?.daily_target_hours} onInput=${(i)=>a.value={...a.value,daily_target_hours:i.target.value}} /><//>
        <${j} label="Total target (400–1600)"><${N} type="number" value=${a.value?.target_total} onInput=${(i)=>a.value={...a.value,target_total:i.target.value}} /><//>
        <${j} label="R&W target (200–800)" error=${s?void 0:"Section targets must add up to the total."}><${N} type="number" value=${a.value?.target_rw} onInput=${(i)=>a.value={...a.value,target_rw:i.target.value}} /><//>
        <${j} label="Math target (200–800)"><${N} type="number" value=${a.value?.target_math} onInput=${(i)=>a.value={...a.value,target_math:i.target.value}} /><//>
      </div>
      <${h} variant="primary" icon="check" disabled=${!s} onClick=${e}>Save targets<//>
    <//>
    <${Zn} />
    <${b}><span class="kicker">Campaign calendar</span><h3>Start date</h3>
      <p class="small muted">Day 1 of the 19-day arc. Changing it shifts the current-day mapping; study records are untouched.</p>
      <${Xn} />
    <//>
    <${b}><span class="kicker">Appearance</span><h3>Theme</h3>
      <div class="row" style=${"margin-top:10px"}>${["system","light","dark"].map((i)=>h({variant:t?.settings?.theme===i?"primary":"ghost",children:i,onClick:()=>Sa(i)}))}</div>
    <//>
    <${b}><span class="kicker">About</span><h3>Rainforce ${Ca}</h3>
      <div class="stack xs muted" style=${"gap:4px;margin-top:8px"}>
        <div>Local-first: binds 127.0.0.1 only; no cloud, no telemetry.</div>
        <div>Database: rainforce.sqlite — schema version lives in the Inspect view (single source).</div>
        <div>Honest boundaries: original SAT-style items (not College Board); IELTS bands are manually assessed.</div>
      </div>
    <//>
  </div>`}function Xn(){let a=g(U.value?.campaignStart||"2026-12-19"),e=async()=>{if(ee(),(await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({startDate:a.value})})).ok)ae(),w("Campaign start updated"),await ie();else te(),w("Invalid date","err")};return o`<div class="row" style=${"margin-top:10px"}>
    <${N} type="date" value=${a.value} onInput=${(t)=>a.value=t.target.value} aria-label="Campaign start date" />
    <${h} icon="check" onClick=${e}>Update<//>
  </div>`}var nn=[{path:"/plan",title:"Plan",group:"workspace",sub:"The 19-day campaign spine (read-only archive)"},{path:"/plan/day/:n",title:"Plan · Day",group:"workspace",sub:"Day detail"},{path:"/",title:"Mission Control",group:"workspace",sub:"The one next action"},{path:"/mission",title:"Mission Control",group:"workspace",sub:"Mission Control alias"},{path:"/overview",title:"Overview",group:"workspace",sub:"What do I do now"},{path:"/ledger",title:"Ledger",group:"workspace",sub:"Daily mark, trajectory, risk-off (NL5)"},{path:"/verdict",title:"Verdict",group:"workspace",sub:"The campaign's whole story (NL7)"},{path:"/sat",title:"SAT Workspace",group:"sat",sub:"Digital SAT position"},{path:"/sat/math",title:"SAT · Math",group:"sat",sub:"Math topics"},{path:"/sat/reading-writing",title:"SAT · Reading & Writing",group:"sat",sub:"R&W topics"},{path:"/sat/desmos",title:"SAT · Desmos mini-course",group:"sat",sub:"Calculator skills"},{path:"/sat/desmos/:id",title:"SAT · Desmos lesson",group:"sat",sub:"Lesson"},{path:"/sat/progress",title:"SAT Progress",group:"sat",sub:"SAT-only mastery map"},{path:"/sat/topic/:topicId/:page",title:"SAT · Topic lesson",group:"sat",sub:"Lesson + on-page completion"},{path:"/ielts/assessments",title:"IELTS · Assessments",group:"ielts",sub:"Band tracker"},{path:"/ielts/progress",title:"IELTS Progress",group:"ielts",sub:"Band history"},{path:"/ielts/mission/:id",title:"IELTS · Mission",group:"ielts",sub:"Fixed mission (server-minted id)"},{path:"/ielts",title:"IELTS Workspace",group:"ielts",sub:"IELTS Academic position"},{path:"/ielts/:module",title:"IELTS · Module",group:"ielts",sub:"Module lessons"},{path:"/practice/exam",title:"Examination Center",group:"shared",sub:"Timed module simulator"},{path:"/practice/session/:id",title:"Practice · Session",group:"shared",sub:"Resumable session"},{path:"/practice",title:"Practice",group:"shared",sub:"Question sets"},{path:"/revision/vocabulary",title:"Revision · Vocabulary",group:"shared",sub:"380-word deck"},{path:"/revision/mistakes",title:"Revision · Mistakes",group:"shared",sub:"Mistake library"},{path:"/revision",title:"Revision",group:"shared",sub:"Spaced repetition hub"},{path:"/review/deviations",title:"Review · Deviations",group:"shared",sub:"Blameless correction queue (exit rule)"},{path:"/gates/:day",title:"Gate · Day",group:"shared",sub:"Gate ceremony, band decision, contingency"},{path:"/analytics/mocks",title:"Analytics · Mocks",group:"shared",sub:"Checkpoints & bands"},{path:"/analytics/history",title:"Analytics · History",group:"shared",sub:"Attempt log"},{path:"/analytics",title:"Analytics",group:"shared",sub:"Performance, honestly"},{path:"/resources",title:"Resources",group:"shared",sub:"Curated links"},{path:"/data/inspect",title:"Data · Inspect",group:"system",sub:"Integrity & counts"},{path:"/data",title:"Data",group:"system",sub:"Import/export/inspect"},{path:"/settings",title:"Settings",group:"system",sub:"Campaign & appearance"}];var ei={"/plan":()=>gs(),"/plan/day/:n":({n:a})=>bs({n:a}),"/":()=>at(),"/mission":()=>at(),"/overview":()=>$s(),"/sat":()=>xs(),"/sat/math":()=>tt({subject:"math"}),"/sat/reading-writing":()=>tt({subject:"rw"}),"/sat/desmos":()=>Ss(),"/sat/desmos/:id":({id:a})=>Cs({id:a}),"/sat/progress":()=>Ts(),"/sat/topic/:topicId/:page":({topicId:a,page:e})=>ws({topicId:a,page:e}),"/ielts/assessments":()=>Vs(),"/ielts/progress":()=>Hs(),"/ielts/mission/:id":({id:a})=>Us({id:a}),"/ielts":()=>Ws(),"/ielts/:module":({module:a})=>Fs({module:a}),"/practice/exam":()=>Is(),"/practice/session/:id":({id:a})=>As({id:a}),"/practice":()=>Ds(),"/revision/vocabulary":()=>Ns(),"/revision/mistakes":()=>Bs(),"/revision":()=>Es(),"/review/deviations":()=>zs(),"/gates/:day":({day:a})=>js({day:a}),"/ledger":()=>Ys(),"/verdict":()=>Xs(),"/analytics/mocks":()=>Ks(),"/analytics/history":()=>Qs(),"/analytics":()=>Gs(),"/resources":()=>tn(),"/data/inspect":()=>an(),"/data":()=>en(),"/settings":()=>sn()};for(let a of nn){let e=ei[a.path];if(!e)throw Error(`Route registry entry ${a.path} has no render binding in entry.ts.`);cs(a.path,a.title,e,a.sub)}var pt=g(null);ne(()=>{let a=ds(X.value);if(!a){pt.value={title:"Rainforce",sub:"Page not found",content:ai()};return}if("redirect"in a){let s=a.redirect;queueMicrotask(()=>y(s,!0));return}let{def:e,params:t}=a;pt.value={title:e.title,sub:e.sub,content:e.render(t)},document.title=`${e.title} · Rainforce`});window.addEventListener("rf-refresh",()=>{ie()});function ai(){return o`<div class="empty"><b>404</b><p class="small muted">The link may be from an older release; the navigation has moved.</p><button class="btn btn-primary" onClick=${()=>y("/overview")}>Go to Overview</button></div>`}var ti=()=>Be.value?o`<${vs} page=${pt.value} />`:o`<div style=${"display:grid;place-items:center;min-height:100vh"}><div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div></div>`;us();ms();if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});ie().then(()=>{X.value=location.pathname});ma(o`<${ti} />`,document.getElementById("app"));
