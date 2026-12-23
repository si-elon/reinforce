var q,Rc,Gs,Wa,_s,ys,Dc,us,Wc,Os,Cs,cl,ha=Symbol.for("pv"),ks={},bs=[],$l=/^m(i|n|o|s|text|space)$/,Tc=Array.isArray,Qs=bs.slice,La=Object.assign;function Ya(s){s&&s.parentNode&&s.remove()}function Va(s,a,c){var $,d,l,v={},p=arguments.length;for(l in a)l=="key"?$=a[l]:l=="ref"&&typeof s!="function"?d=a[l]:v[l]=a[l];return p>2&&(v.children=p>3?Qs.call(arguments,2):c),Ba(s,v,$,d,null)}function Ba(s,a,c,$,d){var l={type:s,props:a,key:c,ref:$,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ha,__v:d||++Rc,__i:-1,__u:0};return!d&&q.vnode&&q.vnode(l),l}function Aa(s){return s.children}function Ta(s,a){this.props=s,this.context=a,this.__g=0}function Ja(s,a){if(a!=null){for(var c;a<s.__k.length;a++)if((c=s.__k[a])&&c.__e)return c.__e;if(typeof s.type!="function"||s.props.__P)return null}return s.__&&Ja(s.__,s.__i+1)}function oc(s){(8&s.__g||(s.__g|=8,Wa.push(s),ys++))&&_s==q.debounceRendering||((_s=q.debounceRendering)||queueMicrotask)(Zc)}function Zc(){try{for(var s,a,c,$,d,l,v,p=1;Wa.length;)if(q.__k&&q.__k(),Wa.length>p&&Wa.sort(Dc),s=Wa.shift(),p=Wa.length,s&&8&s.__g&&(d=s.__P)&&($=(a=s.__v).__e,l=[],v=[],(c=La({constructor:ha},a)).__v=a.__v+1,q.vnode&&q.vnode(c),Fs(d,c,a,s.__n,d.namespaceURI,32&a.__u?[$]:null,l,$||Ja(a),32&a.__u,v),c.__v=a.__v,c.__.__k[c.__i]=c,Yc(l,c,v),a.__=a.__e=null,c.__e!=$))for(;(c=c.__)&&c.__c&&!c.props.__P;)c.__e=null,c.__k.some(function(u){return u&&(c.__e=u.__e)})}finally{(ys=Wa.length)&&(_s||queueMicrotask)(Zc)}}function zc(s,a,c,$,d,l,v,p,u,y,i){var o,W,k,V,F,b,X,Z=$.__k||bs;for(Tc(a)||(a=[a]),u=ll(c,a,Z,u,b=a.length),o=0;o<b;o++)(k=c.__k[o])!=null&&(W=~k.__i&&Z[k.__i]||ks,k.__i=o,X=Fs(s,k,W,d,l,v,p,u,y,i),V=k.__e,(W.ref!=k.ref||8&W.__u)&&(W.ref&&Es(W.ref,null,k,W),k.ref&&i.push(k.ref,k.__c||V,k)),F=F||V,!(4&k.__u)||k.__v&&u&&u==W.__e&&typeof k.type=="function"?typeof k.type=="function"&&X!==void 0?u=X:V&&(u=V.nextSibling):u=Hc(k,u,s,!W.__v),W.__&&(W.__=W.__e=null),k.__u&=-21);return c.__e=F,u}function ll(s,a,c,$,d){var l,v,p,u,y,i,o,W,k,V=c.length,F=V,b=0,X=0,Z=s.__k=Array(d);for(l=0;l<d;l++)(v=a[l])!=null&&typeof v!="boolean"&&typeof v!="function"?(typeof v!="object"||v.constructor===String?v=Z[l]=Ba(null,v):Tc(v)?v=Z[l]=Ba(Aa,{children:v}):v.constructor===ha&&v.__b?v=Z[l]=Ba(v.type,v.props,v.key,v.ref,v.__v):Z[l]=v,u=l+b,v.__=s,v.__b=s.__b+1,p=null,~(y=v.__i=vl(v,c,u,F))&&(F--,(p=c[y])&&(p.__u|=2)),p&&p.__v?(v.__u|=16,y==u-1?b--:y==u+1?b++:y!=u&&(y>u?b--:b++,X=1)):(~y||(d>V?b--:d<V&&b++),typeof v.type!="function"&&(v.__u|=4))):Z[l]=null;if(X){for(i=[],o=[],l=0;l<d;l++)if((v=Z[l])&&16&v.__u){for(b=0,W=i.length;b<W;)i[k=b+W>>1]<v.__i?b=k+1:W=k;i[b]=v.__i,o[l]=b+1}for(b=i.length;l--;)o[l]&&(o[l]==b?b--:Z[l].__u|=4)}if(F)for(l=0;l<V;l++)!(p=c[l])||2&p.__u||(p.__e==$&&($=Ja(p)),es(p,p));return $}function Hc(s,a,c,$){var d,l,v,p,u;if(typeof s.type=="function"){if(s.props.__P)return a;if(d=s.__k)for(l=0;l<d.length;l++)(v=d[l])&&(v.__=s,a=Hc(v,a,c,!1));return a}for(a&&!a.parentNode&&(a=Ja(s))&&!a.parentNode&&(a=null),p=s.__e,u=a;u&&u.nodeType==8;)u=u.nextSibling;for(p!=u&&(!$&&c.moveBefore&&p.parentNode?c.moveBefore(p,a):c.insertBefore(p,a||null)),a=p;(a=a&&a.nextSibling)&&a.nodeType==8&&!a.data.startsWith("$s"););return a}function vl(s,a,c,$){var d,l=s.key,v=s.type,p=a[c],u=p&&!(2&p.__u);if(p===null&&l==null||u&&l==p.key&&v==p.type)return c;if($>(u?1:0)){for(d=c-1;d>=0;d--)if((p=a[d])&&!(2&p.__u)&&l==p.key&&v==p.type)return d;for(d=c+1;d<a.length;d++)if((p=a[d])&&!(2&p.__u)&&l==p.key&&v==p.type)return d}return-1}function Mc(s,a,c){c==null&&(c=""),a[0]=="-"?s.setProperty(a,c):s[a]=c}function ps(s,a,c,$,d){var l,v;if(a=="style")if(typeof c=="string")s.style.cssText=c;else{if(typeof $=="string"&&(s.style.cssText=$=""),$)for(a in $)c&&a in c||Mc(s.style,a);if(c)for(a in c)$&&c[a]===$[a]||Mc(s.style,a,c[a])}else if(a[0]=="o"&&a[1]=="n")typeof c!="function"&&(c=null),(s.__e||(s.__e={}))[a]=c,c&&typeof $=="function"||(v=Cs[a]||(Cs[a]=dl(a)),(s.__a||(s.__a={}))[a]=Os,l=a!=(a=a.replace(Wc,"$1")),(a=a.slice(2))[0]<"a"&&(a=a.toLowerCase()),c?s.addEventListener(a,v,l):s.removeEventListener(a,v,l));else{if(d=="http://www.w3.org/2000/svg")a=a.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(a!="width"&&a!="height"&&a!="href"&&a!="list"&&a!="form"&&a!="tabIndex"&&a!="download"&&a!="rowSpan"&&a!="colSpan"&&a!="role"&&a!="popover"&&a in s)try{return void(s[a]=c==null?"":c)}catch(p){}if(typeof c=="function")return;c==null||c===!1&&a[4]!="-"?s.removeAttribute(a):s.setAttribute(a,a=="popover"&&c==1?"":c)}}function dl(s){return function(a){var c=this.__e;if(c){if(c=c[s],a[us]==null)a[us]=Os++;else if(a[us]<this.__a[s])return;return c(q.event?q.event(a):a)}}}function Fs(s,a,c,$,d,l,v,p,u,y){var i,o,W,k,V,F,b,X,Z,U,_,Ka,Ra,ns,Ha,bc,Da,Xa,pa=a.type;if(a.constructor!==ha)return null;128&c.__u&&(u=32&c.__u,i=c.__c.__z)&&(a.__u|=u,o=l=[],i.nodeType==8?p=is(i,l):l.push(i),p=l[0]||p),(i=q.__b)&&i(a);a:if(typeof pa=="function"){W=v.length;try{if(X=a.props,Z=(i=pa.prototype)&&i.render,U=(i=pa.contextType)&&$[i.__c],_=i?U?U.props.value:i.__:$,(k=c.__c)?(a.__c=k,2&k.__g&&(k.__g|=1)):(Z?a.__c=k=new pa(X,_):(a.__c=k=new Ta(X,_),k.constructor=pa,k.render=pl),U&&U.sub(k),k.state||(k.state={}),k.__n=$,k.__g|=8,k.__h=[],k.__k=[]),Z&&(k.__s||(k.__s=k.state),pa.getDerivedStateFromProps&&(k.__s==k.state&&(k.__s=La({},k.__s)),La(k.__s,pa.getDerivedStateFromProps(X,k.__s)))),V=k.props,F=k.state,k.__v=a,c.__c){if(X!==V&&Z&&!pa.getDerivedStateFromProps&&k.componentWillReceiveProps&&k.componentWillReceiveProps(X,_),a.__v==c.__v&&!(8&k.__g)||!(4&k.__g)&&k.shouldComponentUpdate&&k.shouldComponentUpdate(X,k.__s,_)===!1){a.__v!=c.__v&&(k.props=X,k.state=k.__s,k.__g&=-9),a.__e=c.__e,a.__k=c.__k,a.__k.some(function(sa){sa&&(sa.__=a)}),bs.push.apply(k.__h,k.__k),k.__k=[],k.__h.length&&v.push(k),p=Ja(c);break a}k.componentWillUpdate&&k.componentWillUpdate(X,k.__s,_),Z&&k.componentDidUpdate&&k.__h.push(function(){k.componentDidUpdate(V,F,b)})}else Z&&!pa.getDerivedStateFromProps&&k.componentWillMount&&k.componentWillMount(),Z&&k.componentDidMount&&k.__h.push(k.componentDidMount);k.context=_,k.props=X,k.__P=s,k.__g&=-5,Ka=q.__r,Ra=Z?1:25;do k.__g&=-9,Ka&&Ka(a),i=k.render(k.props,k.state=k.__s,k.context);while(8&k.__g&&--Ra);Z&&(bs.push.apply(k.__h,k.__k),k.__k=[]),k.state=k.__s,k.getChildContext&&($=La({},$,k.getChildContext())),Z&&c.__c&&k.getSnapshotBeforeUpdate&&(b=k.getSnapshotBeforeUpdate(V,F)),ns=i&&i.type===Aa&&i.key==null?i.props.children:i,X.__P&&(i=p,d=(s=X.__P).namespaceURI,u=l=null,c.props&&c.props.__P!=s&&(c.__k.some(function(sa){sa&&es(sa,sa)}),c.__k=null),p=c.__k&&Ja(c,0)),p=zc(s,ns,a,c,$,d,l,v,p,u,y),X.__P&&(a.__e=null,p=i),a.__u&=-161,o&&o.some(Ya),k.__h.length&&v.push(k),1&k.__g&&(k.__g&=-4)}catch(sa){if(v.length=W,a.__v=null,u||l)if(sa&&sa.then){if(a.__u|=128|u,l){for(~(Da=l.indexOf(p||void 0))||(Da=l.length);(Xa=l[Da-1])&&Xa.nodeType==8;)Da--;for(;Da<l.length;Da++)if(Xa=l[Da])if(l[Da]=null,Ha){if(Xa==bc)break}else{if(Xa.nodeType!=8)break;Xa.data.startsWith("$s")&&(bc=is(Ha=Xa))}}if(!Ha){for(;p&&p.nodeType==8&&p.nextSibling;)p=p.nextSibling;Ha=p}(i=is(Ha=a.__c.__z||(a.__c.__z=Ha)))?(a.__e=Ha,p=i):a.__e=p,p=p&&p.nextSibling}else l&&l.some(Ya);else a.__e=c.__e;a.__k||(a.__k=c.__k||[]),a.__k.some(function(xc){xc&&(xc.__=a)}),sa&&sa.then||Xc(a),(i=c.__c)&&i.__v!=a&&((a.__c=i).__v=a),q.__e(sa,a,c)}}else p=a.__e=nl(c.__e,a,c,$,d,l,v,u,y,s);return(i=q.diffed)&&i(a),p}function is(s,a){if(s&&s.nodeType==8&&s.data.startsWith("$s"))for(var c=1;s=s.nextSibling;){if(s.nodeType==8){if(s.data.startsWith("$s"))c++;else if(s.data.startsWith("/$s")&&!--c)return s}a&&a.push(s)}}function Xc(s){s&&(s.__c&&(s.__c.__g|=4),s.__k&&s.__k.some(Xc))}function Yc(s,a,c){for(var $=0;$<c.length;)Es(c[$++],c[$++],c[$++]);q.__c&&q.__c(a,s),s.some(function(d){try{s=d.__h,d.__h=[],s.some(function(l){l.call(d)})}catch(l){q.__e(l,d.__v)}})}function nl(s,a,c,$,d,l,v,p,u,y){var i,o,W,k,V,F,b,X,Z=c.props||ks,U=a.props,_=a.type;if(_=="svg"?d="http://www.w3.org/2000/svg":_=="math"?d="http://www.w3.org/1998/Math/MathML":d||(d="http://www.w3.org/1999/xhtml"),l){for(i=0;i<l.length;i++)if((V=l[i])&&(_?V.localName==_:V.nodeType==3)){s=V,l[i]=null;break}}if(!s){if(X=y.ownerDocument||document,!_)return X.createTextNode(U);s=X.createElementNS(d,_,U.is?U:y),p&&(q.__m&&q.__m(a,l),p=!1),l=null}if(_){if(y=_=="template"&&s.content||s,l=_=="textarea"&&U.defaultValue!=null?null:l&&Qs.call(y.childNodes),!p&&l)for(Z={},i=0;i<s.attributes.length;i++)Z[(V=s.attributes[i]).name]=V.value;for(i in Z)V=Z[i],i=="dangerouslySetInnerHTML"?W=V:i=="children"||(i in U)||i=="value"&&("defaultValue"in U)||i=="checked"&&("defaultChecked"in U)||ps(s,i,null,V,d);for(i in U)V=U[i],i=="children"?k=V:i=="dangerouslySetInnerHTML"?o=V:i=="value"?F=V:i=="checked"?b=V:p&&typeof V!="function"||Z[i]===V||ps(s,i,V,Z[i],d);o?(p||W&&(o.__html==W.__html||o.__html==s.innerHTML)||(s.innerHTML=o.__html),a.__k=[]):(W&&(s.textContent=""),(_=="foreignObject"||d=="http://www.w3.org/1998/Math/MathML"&&$l.test(_))&&(d="http://www.w3.org/1999/xhtml"),zc(y,k,a,c,$,d,l,v,l?l[0]:c.__k&&Ja(c,0),p,u),l&&l.some(Ya)),p&&_!="textarea"||(i="value",_=="progress"&&F==null?s.removeAttribute(i):F==null||F===s[i]&&(_!="progress"||F)||ps(s,i,F,Z[i],d),i="checked",b!=null&&b!=s[i]&&ps(s,i,b,Z[i],d))}else Z===U||p&&s.data==U||(s.data=U);return s}function Es(s,a,c,$){try{typeof s=="function"?a?a.__x=s(a)||1:$&&($=$.__c||$.__e)&&(a=$.__x)&&($.__x=null,typeof a=="function"?a():s(null)):s.current=a}catch(d){q.__e(d,c)}}function es(s,a,c){var $,d,l,v;if(q.unmount&&q.unmount(s),!($=s.ref)||$.current&&$.current!=s.__e||Es($,null,a,s),$=s.__c){if($.componentWillUnmount)try{$.componentWillUnmount()}catch(p){q.__e(p,a)}$.__P=$.__n=null}if($=s.__k)for(v=0;v<$.length;v++)$[v]&&es($[v],a,typeof s.type!="function"||c&&!s.props.__P);c||(($=s.__c)&&($=$.__z)&&(d=is($,l=[]))&&($==s.__e&&l.some(Ya),Ya(d),Ya($)),Ya(s.__e)),s.__e=s.__c=s.__=null}function pl(s,a,c){return this.constructor(s,c)}function xs(s,a){var c,$,d,l;q.__&&q.__(s,a),a.nodeType==9&&(a=a.documentElement),$=(c=s&&32&s.__u)?null:a.__k,a.__k=Ba(Aa,{children:[s]}),d=[],l=[],Fs(a,a.__k,$||ks,ks,a.namespaceURI,$?null:a.firstChild?Qs.call(a.childNodes):null,d,$?$.__e:a.firstChild,c,l),Yc(d,a.__k,l),a.__k.props.children=null}q={__e:function(s,a,c,$){for(var d,l,v;a=a.__;)if((d=a.__c)&&(a=d.__v)&&!(1&d.__g)){d.__g|=4;try{if((v=(l=d.constructor)&&l.getDerivedStateFromError)&&d.setState(l.getDerivedStateFromError(s)),d.componentDidCatch&&(d.componentDidCatch(s,$||{}),v=1),v&&8&d.__g)return void(d.__g|=2)}catch(p){s=p}}throw ys=0,s}},Rc=0,Gs=function(s){return s!=null&&s.constructor===ha},Ta.prototype.setState=function(s,a){var c=this.__s;c&&c!=this.state||(c=this.__s=La({},this.state)),typeof s=="function"&&(s=s(La({},c),this.props)),s&&(La(c,s),this.__v&&(a&&this.__k.push(a),oc(this)))},Ta.prototype.forceUpdate=function(s){this.__v&&(this.__g|=4,s&&this.__h.push(s),oc(this))},Ta.prototype.render=Aa,Wa=[],ys=0,Dc=function(s,a){return s.__v.__b-a.__v.__b},us=Symbol(),Wc=/(PointerCapture)$|Capture$/i,Os=0,Cs={},cl=0;var Jc=function(s,a,c,$){var d;a[0]=0;for(var l=1;l<a.length;l++){var v=a[l++],p=a[l]?(a[0]|=v?1:2,c[a[l++]]):a[++l];v===3?$[0]=p:v===4?$[1]=Object.assign($[1]||{},p):v===5?($[1]=$[1]||{})[a[++l]]=p:v===6?$[1][a[++l]]+=p+"":v?(d=s.apply(p,Jc(s,p,c,["",null])),$.push(d),p[0]?a[0]|=2:(a[l-2]=0,a[l]=d)):$.push(p)}return $},Lc=new Map;function ws(s){var a=Lc.get(this);return a||(a=new Map,Lc.set(this,a)),(a=Jc(this,a.get(s)||(a.set(s,a=function(c){for(var $,d,l=1,v="",p="",u=[0],y=function(W){l===1&&(W||(v=v.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?u.push(0,W,v):l===3&&(W||v)?(u.push(3,W,v),l=2):l===2&&v==="..."&&W?u.push(4,W,0):l===2&&v&&!W?u.push(5,0,!0,v):l>=5&&((v||!W&&l===5)&&(u.push(l,0,v,d),l=6),W&&(u.push(l,W,0,d),l=6)),v=""},i=0;i<c.length;i++){i&&(l===1&&y(),y(i));for(var o=0;o<c[i].length;o++)$=c[i][o],l===1?$==="<"?(y(),u=[u],l=3):v+=$:l===4?v==="--"&&$===">"?(l=1,v=""):v=$+v[0]:p?$===p?p="":v+=$:$==='"'||$==="'"?p=$:$===">"?(y(),l=1):l&&($==="="?(l=5,d=v,v=""):$==="/"&&(l<5||c[i][o+1]===">")?(y(),l===3&&(u=u[0]),l=u,(u=u[0]).push(2,0,l),l=0):$===" "||$==="\t"||$===`
`||$==="\r"?(y(),l=2):v+=$),l===3&&v==="!--"&&(l=4,u=u[0])}return y(),u}(s)),a),arguments,[])).length>1?a:a[0]}var n=ws.bind(Va);var Cc,_a,Vc,ul=Object.is,Ac=0,Gc=[],os=[],g=q,Uc=g.__r,qc=g.diffed,Nc=g.__c,jc=g.unmount;function il(s){var a=Cc++;g.__h&&g.__h(_a,a,Ac||s),Ac=0;var c=_a.__H||(_a.__H={__:[],__h:[]});return c.__[a]||(c.__[a]={})}function Ss(s,a){var c=il(7);return bl(c.__H,a)&&(c.__=s(),c.__H=a),c.__}function Oc(s){for(var a,c=[],$=function(){try{fa(a)}catch(d){s?g.__e(d,{__:(a=a.__P)&&a.__v}):(a.__c=function(){throw d},c.push(a))}};a=os.shift();)$();os=c}function yl(){var s;do for(Oc(1);s=Gc.shift();){var a=s.__H;if(s.__P&&a)try{a.__h.some(fa),a.__h.some(Ps),a.__h=[]}catch(c){a.__h=[],g.__e(c,s.__v)}}while(os.length)}g.__k=Oc,g.__r=function(s){Uc&&Uc(s);var a=s.__c,c=a.__H;c&&(_a==a?a.__h=[]:(c.__h.some(fa),c.__h.some(Ps)),c.__h=[],c.__.some(function($){$.__N&&($.__=$.__N),$.u=$.__N=void 0})),_a=a,Cc=0},g.diffed=function(s){qc&&qc(s);var a=s.__c;a&&a.__H&&(a.__H.__h.length&&_c(Gc.push(a)),a.__H.__.some(function(c){c.u&&(c.__H=c.u)})),_a=null},g.__c=function(s,a){a.some(function(c){try{c.__h.some(fa),c.__h=c.__h.filter(function($){return!$.__||Ps($)})}catch($){c.__h=[function(){throw $}]}}),Nc&&Nc(s,a)},g.unmount=function(s){jc&&jc(s);var a,c,$=s.__c;$&&$.__H&&($.__H.__.some(function(d){try{if(d.__P&&d.__c){if(c===void 0){for(c=s.__;c&&(!c.__c||!c.__c.__P);)c=c.__;c=c&&c.__c}d.__P=c,_c(os.push(d))}else fa(d)}catch(l){a=l}}),$.__H=void 0,a&&g.__e(a,$.__v))};var Kc=typeof requestAnimationFrame=="function";function kl(s){var a=function(){clearTimeout(c),Kc&&cancelAnimationFrame($),setTimeout(s)},c=setTimeout(a,35),$=Kc&&requestAnimationFrame(a)}function _c(s){s!=1&&Vc==g.requestAnimationFrame||((Vc=g.requestAnimationFrame)||kl)(yl)}function fa(s){var a=s.__c;typeof a=="function"&&(s.__c=void 0,a())}function Ps(s){s.__c=s.__()}function bl(s,a){return!s||s.length!=a.length||a.some(function(c,$){return!ul(c,s[$])})}var xl=Symbol.for("preact-signals");function Ws(){if(!(ua>1)){var s,a=!1;(function(){var d=Rs;Rs=void 0;while(d!==void 0){var l=d.S;if(l.v===d.v){for(var v=l.t;v!==void 0;v=v.x)if(v.i===d.i)v.i=l.i}d=d.o}})();while(ra!==void 0){var c=ra;ra=void 0,Ms++;while(c!==void 0){var $=c.u;if(c.u=void 0,c.f&=-3,!(8&c.f)&&Fc(c))try{c.c()}catch(d){if(!a)s=d,a=!0}c=$}}if(Ms=0,ua--,a)throw s}else ua--}function gs(s){if(ua>0)return s();Is=++ol,ua++;try{return s()}finally{Ws()}}var ma,O=void 0;function ta(s){var a=O,c=ma;O=void 0,ma=void 0;try{return s()}finally{O=a,ma=c}}var ra=void 0,ua=0,Ms=0,ol=0,Is=0,Rs=void 0,Ds=0;function Qc(s){if(O!==void 0){var a=s.n;if(a===void 0||a.t!==O){if(a={i:0,S:s,p:O.s,n:void 0,t:O,e:void 0,x:void 0,r:a},O.s!==void 0)O.s.n=a;if(O.s=a,s.n=a,32&O.f)s.S(a);return a}else if(a.i===-1){if(a.i=0,a.n!==void 0){if(a.n.p=a.p,a.p!==void 0)a.p.n=a.n;a.p=O.s,a.n=void 0,O.s.n=a,O.s=a}return a}}}function P(s,a){this.v=s,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=a==null?void 0:a.watched,this.Z=a==null?void 0:a.unwatched,this.name=a==null?void 0:a.name}P.prototype.brand=xl;P.prototype.h=function(){return!0};P.prototype.S=function(s){var a=this,c=this.t;if(c!==s&&s.e===void 0)if(s.x=c,this.t=s,c!==void 0)c.e=s;else ta(function(){var $;($=a.W)==null||$.call(a)})};P.prototype.U=function(s){var a=this;if(this.t!==void 0){var{e:c,x:$}=s;if(c!==void 0)c.x=$,s.e=void 0;if($!==void 0)$.e=c,s.x=void 0;if(s===this.t){if(this.t=$,$===void 0)ta(function(){var d;(d=a.Z)==null||d.call(a)})}}};P.prototype.subscribe=function(s){var a=this;return ca(function(){var c=a.value;ta(function(){return s(c)})},{name:"sub"})};P.prototype.valueOf=function(){return this.value};P.prototype.toString=function(){return this.value+""};P.prototype.toJSON=function(){return this.value};P.prototype.peek=function(){var s=this;return ta(function(){return s.value})};Object.defineProperty(P.prototype,"value",{get:function(){var s=Qc(this);if(s!==void 0)s.i=this.i;return this.v},set:function(s){if(s!==this.v){if(Ms>100)throw Error("Cycle detected");(function(c){if(ua!==0&&Ms===0){if(c.l!==Is)c.l=Is,Rs={S:c,v:c.v,i:c.i,o:Rs}}})(this),this.v=s,this.i++,Ds++,ua++;try{for(var a=this.t;a!==void 0;a=a.x)a.t.N()}finally{Ws()}}}});function T(s,a){return new P(s,a)}function Fc(s){for(var a=s.s;a!==void 0;a=a.n)if(a.S.i!==a.i||!a.S.h()||a.S.i!==a.i)return!0;return!1}function Ec(s){for(var a=s.s;a!==void 0;a=a.n){var c=a.S.n;if(c!==void 0)a.r=c;if(a.S.n=a,a.i=-1,a.n===void 0){s.s=a;break}}}function ec(s){var a=s.s,c=void 0;while(a!==void 0){var $=a.p;if(a.i===-1){if(a.S.U(a),$!==void 0)$.n=a.n;if(a.n!==void 0)a.n.p=$}else c=a;if(a.S.n=a.r,a.r!==void 0)a.r=void 0;a=$}s.s=c}function Ua(s,a){P.call(this,void 0,a),this.x=s,this.s=void 0,this.g=Ds-1,this.f=4}Ua.prototype=new P;Ua.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32)return!0;if(this.f&=-5,this.g===Ds)return!0;if(this.g=Ds,this.f|=1,this.i>0&&!Fc(this))return this.f&=-2,!0;var s=O;try{Ec(this),O=this;var a=this.x();if(16&this.f||this.v!==a||this.i===0)this.v=a,this.f&=-17,this.i++}catch(c){this.v=c,this.f|=16,this.i++}return O=s,ec(this),this.f&=-2,!0};Ua.prototype.S=function(s){if(this.t===void 0){this.f|=36;for(var a=this.s;a!==void 0;a=a.n)a.S.S(a)}P.prototype.S.call(this,s)};Ua.prototype.U=function(s){if(this.t!==void 0){if(P.prototype.U.call(this,s),this.t===void 0){this.f&=-33;for(var a=this.s;a!==void 0;a=a.n)a.S.U(a)}}};Ua.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var s=this.t;s!==void 0;s=s.x)s.t.N()}};Object.defineProperty(Ua.prototype,"value",{get:function(){if(1&this.f)throw Error("Cycle detected");var s=Qc(this);if(this.h(),s!==void 0)s.i=this.i;if(16&this.f)throw this.v;return this.v}});function Ca(s,a){return new Ua(s,a)}function wc(s){var a=s.j;if(s.j=void 0,typeof a=="function"){ua++;var c=O;O=void 0;try{a()}catch($){throw s.f&=-2,s.f|=8,Bs(s),$}finally{O=c,Ws()}}}function Bs(s){for(var a=s.s;a!==void 0;a=a.n)a.S.U(a);s.x=void 0,s.s=void 0,wc(s)}function Ml(s){if(O!==this)throw Error("Out-of-order effect");ec(this),O=s,this.f&=-2;try{if(8&this.f)Bs(this)}finally{Ws()}}function Ga(s,a){if(this.x=s,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=a==null?void 0:a.name,ma)ma.push(this)}Ga.prototype.c=function(){var s=this.S();try{if(8&this.f)return;if(this.x===void 0)return;var a=this.x();if(typeof a=="function")this.j=a}finally{s()}};Ga.prototype.S=function(){if(1&this.f)throw Error("Cycle detected");this.f|=1,this.f&=-9,wc(this),Ec(this),ua++;var s=O;return O=this,Ml.bind(this,s)};Ga.prototype.N=function(){if(!(2&this.f))this.f|=2,this.u=ra,ra=this};Ga.prototype.d=function(){if(this.f|=8,!(1&this.f))Bs(this)};Ga.prototype.dispose=function(){this.d()};function ca(s,a){var c=new Ga(s,a);try{c.c()}catch(d){throw c.d(),d}var $=c.d.bind(c);return $[Symbol.dispose]=$,$}var Pc,Zs,Ts,Rl=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__;var Sc=[];ca(function(){Pc=this.N})();function Oa(s,a){q[s]=a.bind(null,q[s]||function(){})}function as(s){if(Ts){var a=Ts;Ts=void 0,a()}Ts=s&&s.S()}function Ic(s){var a=this,c=s.data,$=t(c);$.name="ReactiveDom",$.value=c;var d=Ss(function(){var p=a,u=a.__v;while(u=u.__)if(u.__c){u.__c.__$f|=4;break}var y=Ca(function(){var k=$.value.value;return k===0?0:k===!0?"":k||""}),i=Ca(function(){return!Array.isArray(y.value)&&!Gs(y.value)}),o=ca(function(){if(this.N=gc,i.value){var k=y.value;if(p.__v&&p.__v.__e&&p.__v.__e.nodeType===3)p.__v.__e.data=k}}),W=a.__$u.d;return a.__$u.d=function(){o(),W.call(this)},[i,y]},[]),l=d[0],v=d[1];return l.value?v.peek():v.value}Ic.displayName="ReactiveTextNode";Object.defineProperties(P.prototype,{constructor:{configurable:!0,value:Va(Aa,null).constructor},type:{configurable:!0,value:Ic},props:{configurable:!0,get:function(){var s=this;return{data:{get value(){return s.value}}}}},__b:{configurable:!0,value:1}});Oa("__b",function(s,a){if(as(),Zs=void 0,typeof a.type=="string"){var c,$=a.props;for(var d in $)if(d!=="children"){var l=$[d];if(l instanceof P){if(!c)a.__np=c={};c[d]=l,$[d]=l.peek()}}}s(a)});Oa("__r",function(s,a){if(s(a),a.type!==Aa){as();var c,$=a.__c;if($){if($.__$f&=-2,(c=$.__$u)===void 0)$.__$u=c=function(d,l){var v;return ca(function(){v=this},{name:l}),v.c=d,v}(function(d){return function(){var l;if(Rl)(l=this.y)==null||l.call(this);d.__$f|=1,d.setState({})}}($),typeof a.type=="function"?a.type.displayName||a.type.name:"")}Zs=$,as(c)}});Oa("__e",function(s,a,c,$){as(),Zs=void 0,s(a,c,$)});Oa("diffed",function(s,a){as(),Zs=void 0;var c;if(typeof a.type=="string"&&(c=a.__e)){var{__np:$,props:d}=a,l=c.U;if(l)for(var v in l){var p=l[v];if(!(p===void 0||$&&(v in $)))p.d(),l[v]=void 0}if($){if(!l)l={},c.U=l;for(var u in $){var y=l[u],i=$[u];if(y===void 0)y=Dl(c,u,i,d),l[u]=y;else y.o(i,d)}}}s(a)});function Dl(s,a,c,$){var d=a in s&&s.ownerSVGElement===void 0,l=T(c);return{o:function(v,p){l.value=v,$=p},d:ca(function(){this.N=gc;var v=l.value.value;if($[a]!==v)if($[a]=v,d)s[a]=v;else if(v!=null&&(v!==!1||a[4]==="-"))s.setAttribute(a,v);else s.removeAttribute(a)})}}Oa("unmount",function(s,a){if(typeof a.type=="string"){var c=a.__e;if(c){var $=c.U;if($){c.U=void 0;for(var d in $){var l=$[d];if(l)l.d()}}}var v=a.__np;if(v){var p=a.props;for(var u in v)p[u]=v[u]}a.__np=void 0}else{var y=a.__c;if(y){y.__$f|=8;var i=y.__$u;if(i)y.__$u=void 0,i.d()}}s(a)});Oa("__h",function(s,a,c,$){if($<3)a.__$f|=2;s(a,c,$)});Ta.prototype.shouldComponentUpdate=function(s,a){if(this.__R)return!0;var c=this.__$u,$=c&&c.s!==void 0;for(var d in a)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var l=2&this.__$f;if(!($||l||4&this.__$f))return!0;if(1&this.__$f)return!0}else{if(!($||4&this.__$f))return!0;if(3&this.__$f)return!0}for(var v in s)if(v!=="__source"&&s[v]!==this.props[v])return!0;for(var p in this.props)if(!(p in s))return!0;return!1};function t(s,a){return Ss(function(){return T(s,a)},[])}var Wl=function(s){queueMicrotask(function(){queueMicrotask(s)})};function Tl(){gs(function(){var s;while(s=Sc.shift())Pc.call(s)})}function gc(){if(Sc.push(this)===1)(q.requestAnimationFrame||Wl)(Tl)}var hs={home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',square:'<rect x="4" y="4" width="16" height="16" rx="3"/>',letter:'<path d="M4 20 12 4l8 16"/><path d="M8.5 14h7"/>',headphones:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',pen:'<path d="m16 3 5 5-9.5 9.5L7 19l1.5-4.5z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',flag:'<path d="M5 21V4h13l-2.5 4.5L18 13H5"/>',check:'<path d="m4 12.5 5 5L20 6.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chevronRight:'<path d="m9 5 7 7-7 7"/>',chevronLeft:'<path d="m15 5-7 7 7 7"/>',chevronDown:'<path d="m5 9 7 7 7-7"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.1 2.1M19.1 4.9 16.9 7.1M7.1 16.9 4.9 19.1"/>',download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 21h16"/>',upload:'<path d="M12 21V9m0 0 4 4M12 9 8 13"/><path d="M4 3h16"/>',database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',shield:'<path d="M12 3 4 6v6c0 5 3.4 7.7 8 9 4.6-1.3 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',sparkles:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2"/>',warn:'<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17.5v.5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 8v.5M12 11v6"/>',keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.5M9 10h.5M12 10h.5M15 10h.5M18 10h.5M6 14h12"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',pause:'<path d="M7 4v16M17 4v16"/>',edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="m13 7 4 4"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',external:'<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v6H4V6h6"/>',brain:'<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5.5A3 3 0 0 0 6 17a3 3 0 0 0 3 3 2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5.5A3 3 0 0 1 18 17a3 3 0 0 1-3 3 2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'};var Zl=(s,a)=>s===null||s===void 0?a:s,z=({name:s,size:a=20,label:c})=>n`
  <svg width=${a} height=${a} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden=${c?void 0:"true"} role=${c?"img":void 0} aria-label=${c}
    dangerouslySetInnerHTML=${{__html:hs[s]||hs.square}}></svg>`,x=({variant:s="subtle",size:a="md",loading:c,disabled:$,icon:d,children:l,...v})=>n`
  <button class=${["btn",`btn-${s}`,a==="sm"?"btn-sm":"",a==="lg"?"btn-lg":"",c?"loading":""].join(" ")}
    disabled=${$||c} aria-busy=${c?"true":"false"} ...${v}>
    ${d?z({name:d,size:a==="sm"?14:16}):null}${l}
  </button>`,Bc=({name:s,label:a,size:c=18,...$})=>n`
  <button class="icon-btn" aria-label=${a} title=${a} ...${$}>${z({name:s,size:c})}</button>`,M=({variant:s="",children:a,...c})=>n`
  <span class=${["badge",s?`badge-${s}`:""].join(" ")} ...${c}>${a}</span>`,cs={"not-started":"",learned:"accent",practised:"warning",mastered:"success",proven:"success",needs:"danger",uncertain:"warning",missed:"danger",completed:"success"},h=({value:s,max:a=100,variant:c=""})=>n`
  <div class=${["progress",c].join(" ")} role="progressbar" aria-valuenow=${Math.round(s)} aria-valuemin="0" aria-valuemax=${a}>
    <span style=${"width:"+Math.max(0,Math.min(100,s/a*100))+"%"}></span>
  </div>`,D=({pad:s=!0,children:a,...c})=>n`<div class="card ${s?"card-pad":""}" ...${c}>${a}</div>`;var A=({label:s,value:a,unit:c,delta:$,icon:d,empty:l})=>n`
  <div class="card stat">
    ${d?n`<div class="row muted">${z({name:d,size:16})}</div>`:null}
    <span class="kicker">${s}</span>
    <b class="num">${l?"—":a}${c?n`<span class="xs muted"> ${c}</span>`:null}</b>
    ${$!==void 0?n`<span class="delta">${$}</span>`:null}
  </div>`,hc=({tabs:s,active:a,onSelect:c})=>n`
  <div class="tabs" role="tablist">
    ${s.map(($)=>n`
      <button class="tab" role="tab" aria-selected=${String(a===$.id)} onClick=${()=>c($.id)}>${$.label}</button>`)}
  </div>`,zs=()=>n`<span class="spin" role="status" aria-label="Loading"></span>`,J=({lines:s=3})=>n`<div aria-hidden="true">${Array.from({length:s},()=>n`<div class="skeleton" style=${"height:14px;margin:8px 0"}>·</div>`)}</div>`,H=({icon:s="info",title:a,body:c,action:$})=>n`
  <div class="empty">
    ${z({name:s,size:28})}
    <b>${a}</b>
    ${c?n`<p class="small">${c}</p>`:null}
    ${$||null}
  </div>`,w=({label:s,help:a,error:c,children:$})=>n`
  <div class="field">
    ${s?n`<label>${s}</label>`:null}
    ${$}
    ${a&&!c?n`<span class="help">${a}</span>`:null}
    ${c?n`<span class="error" role="alert">${c}</span>`:null}
  </div>`,Q=(s)=>n`<input class="input" ...${s} />`;var r=({options:s,...a})=>n`
  <select class="select" ...${a}>
    ${s.map((c)=>n`<option value=${c.value} selected=${c.value===a.value?!0:void 0}>${c.label}</option>`)}
  </select>`;var fc=({value:s,onInput:a,placeholder:c,...$})=>n`
  <div class="search">
    <span class="search-icon">${z({name:"search",size:14})}</span>
    <input class="input" type="search" value=${s} placeholder=${c||"Search…"} onInput=${(d)=>a(d.target.value)} ...${$} />
  </div>`,ia=({columns:s,rows:a,rowKey:c,empty:$})=>n`
  ${a.length===0&&$?$:n`
  <div class="table-wrap"><table class="data">
    <thead><tr>${s.map((d)=>n`<th class=${d.sortable?"sortable":""} style=${d.align?"text-align:"+d.align:""} title=${d.sortable?"Sort":void 0}>${d.title}</th>`)}</tr></thead>
    <tbody>${a.map((d,l)=>n`<tr>${s.map((v)=>n`<td class=${v.mono?"mono":""}>${v.render?v.render(d,l):Zl(d[v.key],"—")}</td>`)}</tr>`)}</tbody>
  </table></div>`}`,$s=({page:s,pages:a,total:c,onPage:$})=>n`
  <nav class="pagination" aria-label="Pagination">
    <button class="icon-btn" aria-label="Previous page" disabled=${s<=1} onClick=${()=>$(s-1)}>${z({name:"chevronLeft",size:16})}</button>
    <span class="num">${c===0?0:(s-1)*1+1}–${Math.min(s*1,a)} / ${a} pages · ${c}</span>
    <button class="icon-btn" aria-label="Next page" disabled=${s>=a} onClick=${()=>$(s+1)}>${z({name:"chevronRight",size:16})}</button>
  </nav>`,mc=(s)=>{if(!s)return;s.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")[0]?.focus()},Hs=({open:s,title:a,onClose:c,children:$,footer:d,width:l})=>s?n`
  <div class="overlay-scrim" role="presentation" onClick=${(v)=>{if(v.target===v.currentTarget)c()}}>
    <div class="dialog" role="dialog" aria-modal="true" aria-label=${a} ref=${mc} style=${l?"width:min("+l+",100%)":""}>
      <div class="dialog-head"><h2>${a}</h2>${Bc({name:"x",label:"Close",onClick:c})}</div>
      <div class="dialog-body">${$}</div>
      ${d?n`<div class="dialog-foot">${d}</div>`:null}
    </div>
  </div>`:null,rc=({open:s,title:a,onClose:c,children:$})=>s?n`
  <div class="drawer-scrim" role="presentation" onClick=${c}></div>
  <aside class="drawer" role="dialog" aria-modal="true" aria-label=${a} ref=${mc}>
    <div class="drawer-head"><h3>${a}</h3>${Bc({name:"x",label:"Close",onClick:c})}</div>
    <div class="drawer-body">${$}</div>
  </aside>`:null,ss=T([]),zl=0;function Y(s,a="ok"){let c=++zl;ss.value=[...ss.value,{id:c,text:s,kind:a}],setTimeout(()=>{ss.value=ss.value.filter(($)=>$.id!==c)},3600)}var tc=()=>n`<div class="toast-root" aria-live="polite" aria-atomic="true">
  ${ss.value.map((s)=>n`<div class=${["toast",s.kind].join(" ")} key=${s.id}>${s.text}</div>`)}
</div>`;var a$=({mark:s})=>{let a=s||{},c=a.capacity||{},$=a.items||{},d=c.spentPct===null||c.spentPct===void 0?null:Math.min(100,Math.round(c.spentPct));return n`<div class="stack" style=${"gap:12px"}>
    <div>
      <div class="spread"><span class="kicker">Minutes</span><span class="xs muted">${a.minutesPlannedSource?"planned: "+a.minutesPlannedSource:"no snapshot yet"}</span></div>
      <div class="spread"><b class="num">${a.minutesActual??0}</b><span class="small muted">of ${a.minutesPlanned??"—"} min planned${d!==null?" · "+d+"%":""}</span></div>
      ${a.minutesPlanned?n`<${h} value=${d??0} max=${100} variant=${d>=100?"success":""} />`:null}
    </div>
    <div>
      <div class="spread"><span class="kicker">Capacity</span><span class="xs muted">n=${c.admitted??0} admitted</span></div>
      <div class="spread"><b class="num">${c.closed??0}/${c.admitted??0}</b><span class="small muted">blocks closed${c.deferred?" · "+c.deferred+" deferred":""}</span></div>
    </div>
    <div>
      <div class="spread"><span class="kicker">Accuracy</span><span class="xs muted">n=${$.answers??0} answers</span></div>
      <div class="spread"><b class="num">${$.accuracy!==null&&$.accuracy!==void 0?$.accuracy+"%":"—"}</b>
        <span class="small muted">${$.correct??0} correct of ${$.answers??0}${$.hard?" · hard "+$.hardCorrect+"/"+$.hard+" ("+($.hardAccuracy??"—")+"%)":" · no Hard items yet"}</span></div>
    </div>
    <div class="row" style=${"gap:16px"}>
      <div><span class="kicker">Sleep</span><div class="small">${a.vocabulary?.sleepHours!==null&&a.vocabulary?.sleepHours!==void 0?a.vocabulary.sleepHours+" h":"not logged"}</div></div>
      <div><span class="kicker">Energy</span><div class="small">${a.vocabulary?.energy!==null&&a.vocabulary?.energy!==void 0?a.vocabulary.energy+"/5":"not logged"}</div></div>
      <div><span class="kicker">Vocab reviews</span><div class="small">${a.vocabulary?.reviewsDone??"—"}</div></div>
    </div>
  </div>`};var Za=({series:s,labels:a,width:c=560,height:$=180,yMax:d})=>{let l=a.length;if(!l)return H({title:"No data yet",body:"Charts appear after your first attempts."});let v=d||Math.max(1,...s.flatMap((y)=>y.map((i)=>i||0))),p=(y)=>y/Math.max(1,l-1)*(c-40)+30,u=(y)=>$-24-(y||0)/v*($-40);return n`<svg class="chart" viewBox=${"0 0 "+c+" "+$} role="img" aria-label="Line chart">
    ${[0,0.5,1].map((y)=>n`<line class="grid-line" x1="30" x2=${c-10} y1=${$-24-y*($-40)} y2=${$-24-y*($-40)} />`)}
    ${s.map((y,i)=>n`<polyline class="series" style=${"stroke:var(--chart-"+(i%6+1)+")"} points=${y.map((o,W)=>p(W)+","+u(o)).join(" ")} />`)}
    ${s.length===1?s[0].map((y,i)=>n`<circle cx=${p(i)} cy=${u(y)} r="2.5" style=${"fill:var(--accent)"} />`):null}
    ${a.map((y,i)=>(l<=14||i%Math.ceil(l/8)===0)&&i>0?n`<text x=${p(i)} y=${$-8} text-anchor="middle">${y}</text>`:null)}
  </svg>`},fs=({values:s,labels:a,width:c=560,height:$=180,color:d=1})=>{let l=s.length;if(!l)return H({title:"No data yet"});let v=Math.max(1,...s),p=(c-40)/l,u=(y)=>$-24-y/v*($-40);return n`<svg class="chart" viewBox=${"0 0 "+c+" "+$} role="img" aria-label="Bar chart">
    ${s.map((y,i)=>n`<rect class="bar" x=${20+i*p+p*0.15} y=${u(y)} width=${p*0.7} height=${Math.max(1,$-24-u(y))} style=${"fill:var(--chart-"+d+")"} />`)}
    ${a.map((y,i)=>l<=12||i%Math.ceil(l/8)===0?n`<text x=${20+i*p+p/2} y=${$-8} text-anchor="middle">${y}</text>`:null)}
  </svg>`};var ms={offline:!1};async function Xs(s,a="GET",c){try{let $=await fetch(s,{method:a,headers:c===void 0?void 0:{"content-type":"application/json"},body:c===void 0?void 0:JSON.stringify(c)}),l=($.headers.get("content-type")||"").includes("json")?await $.json().catch(()=>({})):await $.text();if(!$.ok){let v=l&&l.error||`Request failed (${$.status})`;if($.status>=500)throw ms.offline=!0,Error(v);if($.status>=400&&$.status<500)Y(v,"err");let p=Error(v);throw p.status=$.status,p}return ms.offline=!1,l}catch($){if($ instanceof TypeError)ms.offline=!0,Y("Cannot reach the local Rainforce server.","err");throw $}}var L=(s)=>Xs(s),N=(s,a)=>Xs(s,"POST",a);var s$=(s,a)=>Xs(s,"PUT",a),c$=(s)=>Xs(s,"DELETE");function Qa(s,a,c="application/json"){let $=new Blob([a],{type:`${c}; charset=utf-8`}),d=URL.createObjectURL($),l=document.createElement("a");l.href=d,l.download=s,l.click(),setTimeout(()=>URL.revokeObjectURL(d),4000)}var f=T(null),Fa=T(!1),B=T("idle"),Ea=T("system"),m=T("/"),za=T(!1);async function aa(){try{f.value=await L("/api/bootstrap"),Fa.value=!0,Ea.value=f.value?.settings?.theme||"system",$$()}catch{Fa.value=!1}}function $$(){let s=Ea.value,a=s==="dark"||s==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",a?"dark":"light"),document.documentElement.setAttribute("data-density",f.value?.settings?.density||"standard"),document.documentElement.setAttribute("data-text",f.value?.settings?.text_size==="large"?"large":"standard")}async function Ys(s){Ea.value=s,$$(),await Hl({theme:s})}async function Hl(s){B.value="saving";try{await Xl(s),B.value="saved",setTimeout(()=>{if(B.value==="saved")B.value="idle"},1800)}catch{B.value="failed"}}var Xl=async(s)=>{if(!(await fetch("/api/settings",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(s)})).ok)throw Error("Settings update failed")};function ya(){B.value="saving"}function ka(){B.value="saved",setTimeout(()=>{if(B.value==="saved")B.value="idle"},1800)}function ba(){B.value="failed"}function l$(){N("/api/state/route",{route:m.value,selectedDay:f.value?.state?.selected_day??2,anchor:null}).catch(()=>{})}var Y1=Ca(()=>f.value?.counters??null);var Yl=[{from:"/home",to:"/",match:"exact"},{from:"/math",to:"/sat/math",match:"exact"},{from:"/reading",to:"/sat/reading-writing",match:"exact"},{from:"/math/",to:"/sat/topic/",match:"legacyTopic"},{from:"/reading/",to:"/sat/topic/",match:"legacyTopic"},{from:"/desmos",to:"/sat/desmos",match:"exact"},{from:"/desmos/",to:"/sat/desmos/",match:"prefix"},{from:"/vocabulary",to:"/revision/vocabulary",match:"exact"},{from:"/vocabulary/day-",to:"/revision/vocabulary?day=",match:"legacyVocab"},{from:"/mocks",to:"/analytics/mocks",match:"exact"},{from:"/mocks/day-",to:"/analytics/mocks",match:"dropSuffix"}];function v$(s,a=""){for(let c of Yl){if(c.match==="exact"&&s===c.from)return c.to+(a||"");if(c.match==="prefix"&&s.startsWith(c.from)&&s!==c.from)return c.to+s.slice(c.from.length);if(c.match==="dropSuffix"&&s.startsWith(c.from))return c.to+(a||"");if(c.match==="legacyTopic"&&s.startsWith(c.from)){let $=s.split("/").filter(Boolean);if($.length===4)return`/sat/topic/${$[2]}/${$[3]}`+(a||"");continue}if(c.match==="legacyVocab"&&s.startsWith("/vocabulary/day-"))return`/revision/vocabulary?day=${s.slice(16)}`+(a&&!a.startsWith("?")?`&${a.slice(1)}`:a||"")}if(/^\/task\/[^/]+$/.test(s))return"/plan"+(a||"");return null}var d$=[];function n$(s,a,c,$){d$.push({path:s,title:a,render:c,sub:$})}function Ll(s,a){let c=s.split("/").filter(Boolean),$=a.split("/").filter(Boolean);if(c.length!==$.length)return null;let d={};for(let l=0;l<c.length;l++){if(c[l].startsWith(":")){d[c[l].slice(1)]=decodeURIComponent($[l]);continue}if(c[l]!==$[l])return null}return d}function R(s,a=!1){if(a)history.replaceState(null,"",s);else history.pushState(null,"",s);m.value=s,za.value=!1,l$(),window.scrollTo({top:0})}function p$(s){let a=String(s).split(/[?#]/)[0]||"/",c=v$(a,location.search||"");if(c&&c!==a)return{redirect:c};for(let $ of d$){let d=Ll($.path,a);if(d)return{def:$,params:d}}return null}function u$(){window.addEventListener("popstate",()=>{m.value=`${location.pathname}${location.search}${location.hash}`}),document.addEventListener("click",(s)=>{let a=s.target?.closest?.("a");if(!a)return;let c=a.getAttribute("href");if(!c||!c.startsWith("/")||c.startsWith("//"))return;if(a.hasAttribute("download")||a.getAttribute("target")==="_blank")return;s.preventDefault(),R(c)})}var Ls="2.1.6.4";var ea=new Map,i$="",Jl=64;ca(()=>{let s=m.value;if(s!==i$){i$=s;for(let a of ea.values())a.stale=!0}});function E(s,a){let c=ea.get(s);if(!c){let $=T({loading:!0,data:null,error:null}),d=async()=>{try{await a($)}catch(l){$.value={loading:!1,data:null,error:l?.message||"Failed to load"}}};if(c={s:$,run:d,stale:!1},ea.size>Jl)ea.clear();ea.set(s,c),queueMicrotask(d)}else if(c.stale)c.stale=!1,queueMicrotask(c.run);return c.s}function C(s){let a=ea.get(s);if(a)queueMicrotask(a.run)}function e(s){return E(`api:${s}`,async(a)=>{let c=await L(s);a.value={loading:!1,data:c,error:null}})}var G=(s)=>s?String(s).slice(0,10):"—";var $a=(s)=>s>=60?`${Math.floor(s/60)}h ${s%60}m`:`${s}m`,qa=(s)=>s<=7?"Foundation":s===8?"Checkpoint 1":s<=14?"Correction":s===15?"Checkpoint 2":s<=18?"Consolidation":"Taper";var y$=[{group:"Workspace",items:[{path:"/mission",label:"Mission Control",icon:"play"},{path:"/",label:"Overview",icon:"home"},{path:"/ledger",label:"Ledger",icon:"chart"},{path:"/verdict",label:"Verdict",icon:"flag"},{path:"/plan",label:"Plan",icon:"calendar"}]},{group:"SAT",items:[{path:"/sat",label:"SAT Workspace",icon:"target"},{path:"/sat/math",label:"Math",icon:"square"},{path:"/sat/reading-writing",label:"Reading & Writing",icon:"book"},{path:"/sat/desmos",label:"Desmos mini-course",icon:"chart"},{path:"/sat/progress",label:"SAT Progress",icon:"layers"}]},{group:"IELTS",items:[{path:"/ielts",label:"IELTS Workspace",icon:"globe"},{path:"/ielts/assessments",label:"Assessments",icon:"pen"},{path:"/ielts/progress",label:"IELTS Progress",icon:"layers"}]},{group:"Shared",items:[{path:"/practice",label:"Practice",icon:"brain"},{path:"/practice/exam",label:"Examination Center",icon:"clock"},{path:"/revision",label:"Revision",icon:"refresh"},{path:"/revision/vocabulary",label:"Vocabulary Deck",icon:"letter"},{path:"/revision/mistakes",label:"Mistake Library",icon:"warn"},{path:"/analytics",label:"Analytics",icon:"chart"},{path:"/resources",label:"Resources",icon:"list"}]},{group:"System",items:[{path:"/data",label:"Data",icon:"database"},{path:"/settings",label:"Settings",icon:"settings"}]}],la=T(!1),rs=T(""),wa=T([]);function ts(){let s=[];for(let a of y$)for(let c of a.items)s.push({label:c.label,kicker:"Page",run:()=>R(c.path)});s.push({label:"Start exam module",kicker:"Action",run:()=>R("/practice/exam")},{label:"Review due vocabulary",kicker:"Action",run:()=>R("/revision/vocabulary?due=true")},{label:"Mistake library",kicker:"Action",run:()=>R("/revision/mistakes")},{label:"Export backup",kicker:"Action",run:()=>R("/data")},{label:"Data inspection",kicker:"Action",run:()=>R("/data/inspect")},{label:"Settings",kicker:"Action",run:()=>R("/settings")}),L("/api/sat/topics").then((a)=>{for(let c of a.topics||[])s.push({label:c.title,kicker:`SAT · ${c.domain}`,run:()=>R(`/sat/topic/${c.id}/foundation`)});wa.value=s}).catch(()=>{wa.value=s}),L("/api/revision/vocabulary?pageSize=100").then((a)=>{for(let c of a.items||[])s.push({label:c.word,kicker:"Vocabulary",run:()=>R("/revision/vocabulary")});wa.value=s}).catch(()=>{}),wa.value=s}var Vl=()=>{let s=rs.value.toLowerCase().trim();if(!s)return wa.value.slice(0,30);return wa.value.filter((a)=>a.label.toLowerCase().includes(s)||a.kicker.toLowerCase().includes(s)).slice(0,30)};function Al(){if(!la.value)return null;let s=Vl();return n`<div class="palette-scrim" role="presentation" onClick=${(a)=>{if(a.target===a.currentTarget)la.value=!1}}>
    <div class="palette" onKeyDown=${(a)=>{if(a.key==="Escape")la.value=!1}}>
      <input placeholder="Search pages, topics, words, actions…" value=${rs.value}
        onInput=${(a)=>rs.value=a.target.value}
        onKeyDown=${(a)=>{if(a.key==="Enter"&&s[0])s[0].run(),la.value=!1}} autoFocus />
      <div class="palette-list" role="listbox">
        ${s.map((a,c)=>n`<button class="palette-item" role="option" aria-selected=${c===0}
          onClick=${()=>{a.run(),la.value=!1}}>${z({name:"chevronRight",size:14})}<span>${a.label}</span><span class="kicker">${a.kicker}</span></button>`)}
        ${s.length===0?n`<div class="empty" style=${"padding:16px"}><span class="small muted">No matches.</span></div>`:null}
      </div>
    </div>
  </div>`}function k$({page:s}){let a=e("/api/mission"),c=t(!1),$=a.value.data?.activeBlockId,d=a.value.data?.nextAction,l=(u)=>u==="/"?m.value==="/":m.value===u||m.value.startsWith(u+"/")||u==="/sat"&&m.value.startsWith("/sat/"),v=Ea.value!=="light",p=async()=>{if(!$||c.value)return;c.value=!0;try{await N(`/api/blocks/${encodeURIComponent($)}/close`,{status:"completed",successCriteria:d?.successCriteria||[]}),C("api:/api/mission"),C("api:/api/plan"),await aa(),Y("Task completed and saved.")}catch(u){C("api:/api/mission"),Y(u.message||"Could not complete the task.","err")}finally{c.value=!1}};return n`<div class=${["app",za.value?"nav-open":""].join(" ")}>
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div>
      ${y$.map((u)=>n`
        <div class="nav-group">
          <div class="nav-group-label">${u.group}</div>
          ${u.items.map((y)=>n`
            <button class="nav-item" aria-current=${l(y.path)?"page":void 0} onClick=${()=>R(y.path)}>
              ${z({name:y.icon,size:16})}<span class="nav-label">${y.label}</span>
            </button>`)}
        </div>`)}
      <div style=${"margin-top:auto"} class="row small muted">
        <span>v${Ls} · local-first</span>
      </div>
    </aside>
    ${za.value?n`<button class="nav-scrim" aria-label="Close navigation" onClick=${()=>za.value=!1}></button>`:null}
    <div class="main">
      <header class="topbar">
        <button class="icon-btn" aria-label="Toggle navigation" onClick=${()=>za.value=!za.value}>${z({name:"menu",size:18})}</button>
        <div>
          <h1>${s?.title||"Rainforce"}</h1>
          ${s?.sub?n`<div class="sub">${s.sub}</div>`:null}
        </div>
        <div class="topbar-actions">
          <span class=${"save-state "+(B.value==="saving"?"saving":B.value==="failed"?"failed":"")} role="status">
            <span class="save-dot"></span>${B.value==="saving"?"Saving…":B.value==="failed"?"Save failed":"All changes saved"}
          </span>
          <button class="icon-btn" aria-label="Search (Ctrl+K)" onClick=${()=>{ts(),la.value=!0}}>${z({name:"search",size:16})}</button>
          <button class="icon-btn" aria-label="Toggle theme" onClick=${()=>Ys(v?"light":"dark")}>${z({name:v?"sun":"moon",size:16})}</button>
        </div>
      </header>
      ${B.value==="failed"?n`<div class="banner offline" style=${"margin:12px 24px"}>${z({name:"warn",size:16})} Some changes could not be saved. Your latest actions may not have persisted.</div>`:null}
      ${$&&m.value!=="/mission"?n`<div class="banner info" role="status" style=${"margin:12px 24px;display:flex;align-items:center;justify-content:space-between;gap:12px"}>
        <span>${z({name:"clock",size:16})} Active: ${d?.title||"scheduled work"}</span>
        <${x} size="sm" variant="primary" loading=${c.value} onClick=${p}>Complete current block<//>
      </div>`:null}
      <main class="content" id="main">
        ${Fa.value?s?.content:n`<div class="stack">${zs()}<span class="muted small">Opening Rainforce…</span></div>`}
      </main>
    </div>
    ${Al()}
    ${tc()}
  </div>`}function b$(){document.addEventListener("keydown",(s)=>{if((s.ctrlKey||s.metaKey)&&s.key.toLowerCase()==="k")s.preventDefault(),ts(),la.value=!la.value;if(s.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName||""))s.preventDefault(),ts(),la.value=!0;if(s.key==="Escape")la.value=!1}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(Ea.value==="system")document.documentElement.setAttribute("data-theme",window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})}function x$(){let s=e("/api/analytics/trend"),a=f.value;if(!a)return J({lines:5});let c=a.nextAction,$=a.today||{day_num:1,tasks:[]},d=($.tasks||[]).find((o)=>!o.completed),l=a.counters,v=Number(l?.today?.completed||0),p=Number(l?.today?.total||0),y=(s.value.data?.series||[]).slice(-7),i=window.__streak??null;return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div>
        <span class="kicker">Today · Day ${$.day_num} · ${qa($.day_num)}</span>
        <h1 style=${"font-size:24px"}>${$.focus||"Your study day"}</h1>
      </div>
      <div class="actions">
        <${x} variant="primary" icon="play" onClick=${()=>R(c?.kind==="complete"?"/plan":"/mission")}>${c?.kind==="complete"?"Review the plan":"Continue in Mission Control"}<//>
        <${x} icon="clock" onClick=${()=>R("/practice/exam")}>Exam center<//>
      </div>
    </div>
    ${c?n`<${D}><div class="spread"><div><span class="kicker">Next action</span><h3>${c.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${c.why||""}</p></div>${M({variant:c.blocked?"warning":"accent",children:c.kind||"next"})}</div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${c.durationMin?M({children:`${c.durationMin} min`}):null}${c.quota?.items?M({children:`${c.quota.items} items`}):null}${c.successCriteria?.[0]?n`<span class="xs muted">Done when: ${c.successCriteria[0]}</span>`:null}</div></${D}>`:null}

    <div class="grid-2">
      <${D} pad=${!1}>
        <div class="card-header"><div><span class="kicker">Today</span><h3>Day ${$.day_num} of 19</h3></div>
          <${M} variant="accent">${qa($.day_num)}</${M}></div>
        <div class="card-body stack">
          <div class="spread"><span class="muted small">${v}/${p} tasks complete</span><span class="muted small">${$a($.tasks?.reduce?.((o,W)=>o+W.estimate_min,0)||0)} planned</span></div>
          <${h} value=${v} max=${Math.max(1,p)} variant=${v>=p?"success":""} />
          ${d?n`<button class="task-row" onClick=${()=>R("/mission")} aria-label=${"Open Mission Control for "+d.title}>
            <div style=${"flex:1;text-align:left"}><div class="task-title">${d.title}</div>
              <div class="xs muted">Next scheduled task · ${d.kind} · ${$a(d.estimate_min)}</div></div>
            ${z({name:"chevronRight",size:16})}
          </button>`:n`<${H} icon="check" title="Day complete" body="All of today's tasks are done. Rest is part of the plan." />`}
          ${a.resume?.openSessions?.length?n`<button class="banner info" onClick=${()=>R("/practice/session/"+a.resume.openSessions[0].id)} style=${"cursor:pointer"}>${z({name:"play",size:16})} Resume ${a.resume.openSessions[0].mode} session from earlier</button>`:null}
        </div>
      <//>

      <div class="grid-2">
        <${A} label=${"Accuracy (n="+l.attempts.total+")"} value=${l.attempts.accuracy===null?"—":l.attempts.accuracy} unit="%" icon="target" empty=${l.attempts.total===0} delta=${l.attempts.correct+" correct of "+l.attempts.total} />
        <${A} label="Tasks completed" value=${l.tasks.completed} unit=${"/ "+l.tasks.total} icon="check" />
        <${A} label="Due now" value=${(l.dueTopicsCount||0)+(l.vocabDue||0)} unit="items" icon="refresh" delta=${(l.dueTopicsCount||0)+" topics · "+(l.vocabDue||0)+" words"} />
        <${A} label="Mastered topics" value=${l.mastery?.mastered||0} unit="/ 26" icon="layers" />
      </div>
    </div>

    <div class="grid-3">
      <${D}>
        <span class="kicker">Due strip</span>
        <h3>Revision needs you</h3>
        <div class="stack" style=${"margin-top:8px"}>
          <button class="task-row" onClick=${()=>R("/revision")}><div style=${"flex:1;text-align:left"}><div class="task-title">${l.dueTopicsCount||0} topics due</div><div class="xs muted">Spaced revision queue</div></div>${z({name:"chevronRight",size:16})}</button>
          <button class="task-row" onClick=${()=>R("/revision/vocabulary?due=true")}><div style=${"flex:1;text-align:left"}><div class="task-title">${l.vocabDue||0} vocabulary words due</div><div class="xs muted">Flashcard retrieval</div></div>${z({name:"chevronRight",size:16})}</button>
        </div>
      <//>
      <${D}>
        <span class="kicker">Checkpoint radar</span><h3>Official mocks</h3>
        <div class="stack" style=${"margin-top:8px"}>
          ${(l.mocks||[]).map((o)=>n`<div class="spread"><span class="small">Day ${o.planned_day} (${G(o.test_date)})</span>
            ${o.total_score?n`<${M} variant="success">${o.total_score} · ${o.rw_score}R + ${o.math_score}M</${M}>`:n`<${M}>not taken</${M}>`}</div>`)}
          <${x} size="sm" onClick=${()=>R("/analytics/mocks")}>Record mock scores<//>
        </div>
      <//>
      <${D}>
        <span class="kicker">Consistency</span><h3>Last 7 active days</h3>
        ${s.value.loading?J({lines:2}):y.length===0?n`<${H} icon="chart" title="No attempts yet" body="Activity appears after your first practice session." />`:n`<div class="stack" style=${"gap:6px"}>${y.map((o)=>n`<div class="spread"><span class="xs muted">${o.date.slice(5)}</span><${h} value=${o.attempts} max=${Math.max(1,...y.map((W)=>W.attempts))} /></div>`)}</div>`}
      <//>
    </div>

    <${D}>
      <div class="spread"><div><span class="kicker">Campaign</span><h3>Targets</h3></div><${M} variant="accent">SAT 200–800 per section</${M}></div>
      <div class="grid-3" style=${"margin-top:8px"}>
        <${A} label="Total target" value=${a.settings.target_total} />
        <${A} label="R&W target" value=${a.settings.target_rw} />
        <${A} label="Math target" value=${a.settings.target_math} />
      </div>
    <//>
  </div>`}function o$({nextAction:s,onStart:a,onClose:c,onAbort:$,active:d}){let l=s;if(!l)return null;let v=Boolean(l.blocked),p=l.kind==="complete",u=!v&&!p&&!d,y=d&&!p,i=v?"Open gate":"Start block",o=v?"Blocked":p?"Day complete":"Next scheduled block",W=v?"warning":p?"success":"";return n`<div class=${["mission-card",v?"blocked":"",p?"complete":""].join(" ")}>
    <div class="mission-card-head">
      <div><span class="kicker">${o}</span></div>
      <${M} variant=${W}>${l.priorityClass||l.kind}</${M}>
    </div>
    <div class="mission-card-body">
      <h2 class="mission-card-title">${l.title}</h2>
      <p class="mission-card-why">${l.why}</p>
      <div class="mission-card-meta">
        ${l.durationMin?n`<${M}>${l.durationMin} min</${M}>`:null}
        ${l.quota?.items?n`<${M}>${l.quota.items} items</${M}>`:null}
      </div>
      ${l.successCriteria?.length?n`<div class="stack" style=${"gap:6px;margin-top:8px"}>
        <span class="xs" style=${"color:var(--muted)"}>Done when:</span>
        ${l.successCriteria.map((k)=>n`<div class="row" style=${"gap:6px;align-items:flex-start"}><span style=${"color:var(--ink-2)"}>&#10003;</span><div style=${"flex:1;min-width:0"}>${k}</div></div>`)}
      </div>`:null}
    </div>
    <div class="mission-card-actions">
      ${u?n`<${x} variant="primary" icon="play" onClick=${()=>a(l)}>${i}</${x}>`:null}
      ${y?n`<${x} variant="primary" icon="play" onClick=${()=>a(l)}>Resume block</${x}>`:null}
      ${d?n`<${x} variant="primary" icon="check" onClick=${()=>c(l)}>Close block</${x}>`:null}
      ${d?n`<${x} icon="stop" onClick=${()=>$(l)}>Stop block</${x}>`:null}
      ${l.fallback&&v?n`<${x} size="sm" onClick=${()=>a(l.fallback)}>${l.fallback.title}</${x}>`:null}
    </div>
    ${l.fallback&&v?n`<div class="mission-card-fallback">Fallback: ${l.fallback.why}</div>`:null}
  </div>`}function ac(){let a=e("/api/mission").value;if(a.loading)return n`<div class="stack"><${H} icon="spin" title="Loading Mission Control…" /></div>`;if(a.error)return n`<div class="stack"><${H} icon="alertCircle" title="Mission Control unavailable" body=${a.error} /></div>`;let c=a.data||{},$=c.nextAction,d=c.dayProgress||{},l=$?Number($.day):1,v=new Date(`${a.campaignStart||"2026-12-19"}T00:00:00Z`),p=new Date(v.getTime()+(l-1)*86400000).toISOString().slice(0,10),u=async(o)=>{try{await N("/api/blocks/start",{blockId:o.blockId})}catch(W){if(W.status!==409){Y(W.message||"Could not start block.","err");return}}R(o.route||"/plan")},y=async(o)=>{let W=c.activeBlockId;if(!W)return;try{await N(`/api/blocks/${encodeURIComponent(W)}/close`,{status:"completed",successCriteria:o?.successCriteria||[]}),C("api:/api/mission"),C("api:/api/plan"),await aa(),Y("Block closed — minutes and progress recorded.")}catch(k){Y(k.message||"Could not close block.","err")}},i=async(o)=>{let W=c.activeBlockId;if(!W)return;try{await N(`/api/blocks/${encodeURIComponent(W)}/abort`,{reason:"Stopped by learner."}),C("api:/api/mission"),Y("Block aborted.")}catch(k){Y(k.message||"Could not abort block.","err")}};return n`<div class="mission-surface" role="main" aria-label="Mission Control">
    <div class="mission-day-header">
      <div>
        <span class="kicker">Mission Control · Day ${l} of 19</span>
        <div class="day-number">${qa(l)} · ${G(p)}</div>
      </div>
      <div class="row" style=${"gap:6px"}>
        ${d.capacityMinutes?n`<${M}>${Math.round((d.minutesSpent||0)/d.capacityMinutes*100)}% of ${$a(d.capacityMinutes)}</${M}>`:null}
      </div>
    </div>

    ${$?n`<${o$} nextAction=${$} onStart=${u} onClose=${y} onAbort=${i} active=${Boolean(c.activeBlockId)} />`:n`<${H} icon="check" title="Day complete" body="All scheduled blocks are closed. Rest is part of the plan." />`}

    <div class="row" style=${"gap:10px;align-items:center"}>
      <div class="day-progress" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Day progress</span><span class="xs muted">${Number(d.closed||0)}/${Number(d.admitted||0)} blocks · ${$a(Number(d.minutesSpent||0))} spent</span></div>
        <${h} value=${d.admitted?Math.round((d.closed||0)/d.admitted*100):0} max=${100}
          variant=${d.admitted&&d.closed>=d.admitted?"success":""} />
      </div>
      <div class="mark-strip" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Study record</span></div>
        <button class="btn btn-sm btn-subtle" onClick=${()=>R("/ledger")}>Open the ledger →</button>
      </div>
    </div>
  </div>`}var Js=T(null);function M$(){let s=e("/api/plan");if(s.value.loading)return J({lines:6});let a=s.value.data?.days||[],c=s.value.data?.nextAction,$=["Foundation","Checkpoint 1","Correction","Checkpoint 2","Consolidation","Taper"],d=(v)=>v.day_num<=7?"Foundation":v.day_num===8?"Checkpoint 1":v.day_num<=14?"Correction":v.day_num===15?"Checkpoint 2":v.day_num<=18?"Consolidation":"Taper",l=s.value.data?.todayDay;return n`<div class="stack">
    <div class="page-head">
      <div><span class="kicker">Campaign</span><h1 style=${"font-size:24px"}>The 19-day plan</h1>
      <p class="muted small" style=${"max-width:640px"}>A fixed arc: foundation, two official checkpoints, correction, consolidation, and a light final taper. Day details keep the tasks and IELTS missions in one place.</p></div>
      <${x} icon="refresh" onClick=${()=>C("api:/api/plan")}>Refresh<//>
    </div>
    ${c?n`<${D}><div class="spread"><div><span class="kicker">Next action</span><h3>${c.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${c.why||""}</p></div><${M} variant=${c.blocked?"warning":"accent"}>${c.kind||"next"}</${M}></div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${c.durationMin?M({children:`${c.durationMin} min`}):null}${c.quota?.items?M({children:`${c.quota.items} items`}):null}${c.kind!=="complete"?x({size:"sm",variant:"primary",icon:"play",children:"Open Mission Control",onClick:()=>R("/mission")}):null}</div></${D}>`:null}
    ${$.map((v)=>{let p=a.filter((u)=>d(u)===v);if(!p.length)return null;return n`<section key=${v}>
        <div class="section-head" style=${"position:sticky;top:56px;background:var(--canvas);padding:4px 0;z-index:5"}><h2>${v}</h2><span class="xs muted">${p.length} days</span></div>
        <div class="stack" style=${"gap:8px"}>
        ${p.map((u)=>{let y=u.day_num<l&&u.completedCount<u.taskCount;return n`<button class="card card-pad" style=${"cursor:pointer;display:flex;gap:16px;align-items:center;width:100%;text-align:left;font:inherit;color:inherit"}
          aria-label=${`${y?"Missed; ":""}Open day ${u.day_num}`} onClick=${()=>R("/plan/day/"+u.day_num)}>
          <div style=${"width:52px;flex:none"}><b class="num">${u.day_num}</b><div class="xs muted">${G(u.date)}</div></div>
          <div style=${"flex:1;min-width:0"}>
            <div class="row" style=${"gap:6px"}>${u.mock_number?M({variant:"warning",children:"Official checkpoint "+u.mock_number}):null}${u.day_num===l?M({variant:"accent",children:"Today"}):null}${y?M({variant:"danger",children:"Missed"}):null}</div>
            <div class="small" style=${"margin-top:4px"}>${u.focus}</div>
            <div class="xs muted">${u.taskCount} tasks · ${u.completedCount}/${u.taskCount} done</div>
            <${h} value=${u.completedCount} max=${Math.max(1,u.taskCount)} />
          </div>
          ${z({name:"chevronRight",size:18})}
        </button>`})}
        </div>
      </section>`})}
    ${W$()}
  </div>`}function R$({n:s}){let a=e("/api/plan/day/"+s);if(a.value.loading)return J({lines:6});let c=a.value.data;if(!c)return H({title:"Day not found",body:"Days run from 1 to 19.",action:x({children:"Back to the plan",onClick:()=>R("/plan")})});let $=(v)=>{Js.value=v},d=c.day_num<c.today,l=d&&c.tasks.some((v)=>!v.completed);return n`<div class="stack">
    <nav class="crumbs"><a href="/plan" onClick=${(v)=>{v.preventDefault(),R("/plan")}}>Plan</a><span class="sep">/</span><span>Day ${c.day_num}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${qa(c.day_num)} · ${G(c.date)}</span><h1 style=${"font-size:24px"}>Day ${c.day_num}: ${c.focus}</h1>${l?M({variant:"danger",children:"Missed"}):null}</div>
      <div class="actions">
        <${x} size="sm" icon="chevronLeft" disabled=${c.day_num<=1} onClick=${()=>R("/plan/day/"+c.prevDay)}>Day ${c.prevDay}<//>
        <${x} size="sm" disabled=${!c.nextDay} onClick=${()=>R("/plan/day/"+c.nextDay)}>Day ${c.nextDay}<//>
      </div>
    </div>
    ${l?n`<p class="xs muted">This day's work stays on its scheduled date; the next day is unchanged.</p>`:null}
    <${D}>
      <div class="stack" style=${"gap:8px"}>
        ${c.tasks.map((v)=>Ul({task:v,dayPast:d,onOpen:()=>$(v)}))}
      </div>
    <//>
    ${W$()}
  </div>`}function Ul({task:s,dayPast:a,onOpen:c}){let $=D$(s.href),d=!s.completed&&a;return n`<div class=${["task-row",s.completed?"done":""].join(" ")}>
    <div style=${"flex:1;min-width:0"}>
      <button class="task-title" style=${"border:0;background:none;padding:0;color:inherit;text-align:left;font:inherit"} onClick=${c}>${s.title}</button>
      <div class="xs muted">${s.completed?"completed":s.kind} · ${$a(s.estimate_min)}${s.optional?" · optional":""}${d?" · missed":""}</div>
    </div>
    ${d?M({variant:"danger",children:"Missed"}):null}
    <button class="icon-btn" aria-label="Task details" onClick=${c}>${z({name:"info",size:16})}</button>
    <a class="icon-btn" href=${$} onClick=${(l)=>{l.preventDefault(),R($)}} aria-label="Open task destination">${z({name:"external",size:16})}</a>
  </div>`}function D$(s){let a={"/mocks":"/analytics/mocks","/revision":"/revision","/practice":"/practice","/resources":"/resources","/ielts/assessments":"/ielts/assessments"};if(a[s])return a[s];if(s.startsWith("/vocabulary/day-"))return"/revision/vocabulary?day="+s.slice(16);if(s.startsWith("/mocks/day-"))return"/analytics/mocks";if(s.startsWith("/desmos/"))return"/sat/desmos/"+s.slice(8);let c=s.match(/^\/(math|reading)\/[^/]+\/([^/]+)\/(foundation|advanced)$/);if(c)return"/sat/topic/"+c[2]+"/"+c[3];if(s.startsWith("/ielts/mission/"))return"/ielts/mission/"+s.slice(15);return s.startsWith("/ielts")?s:"/"}function W$(){let s=Js.value;return rc({open:Boolean(s),title:s?.title||"",onClose:()=>Js.value=null,children:s?n`<div class="stack">
      <p class="small">${s.description}</p>
      <div class="row">${M({children:s.kind})}${s.completed?M({variant:"success",children:"Completed"}):M({children:"Open"})}${$a(s.estimate_min)}</div>
      <${x} variant="primary" icon="external" onClick=${()=>{R(D$(s.href)),Js.value=null}}>Open<//>
    </div>`:null})}function T$(){let s=e("/api/sat/overview");if(s.value.loading)return J({lines:6});let a=s.value.data;return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">SAT Workspace</span><h1 style=${"font-size:24px"}>Digital SAT · your position</h1></div>
      <div class="actions"><${x} icon="square" onClick=${()=>R("/sat/math")}>Math topics<//><${x} icon="book" onClick=${()=>R("/sat/reading-writing")}>Reading & Writing<//></div>
    </div>
    <div class="grid-3">
      <${A} label="Topics" value=${a.topicCount} icon="layers" delta="26 across 4 domains each side" />
      <${A} label="Mastered" value=${Object.values(a.domains).filter((c)=>c.mastered).reduce((c,$)=>c+$.mastered,0)} icon="check" />
      <${A} label="Desmos lessons" value=${a.desmosCount} icon="chart" />
    </div>
    <${D}>
      <div class="spread"><div><span class="kicker">Mastery heat</span><h3>By domain</h3></div><${M} variant="accent">SAT sections 200–800</${M}></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        ${Object.entries(a.domains).map(([c,$])=>n`<div>
          <div class="spread"><span class="small">${c}</span><span class="xs muted">${$.started}/${$.total} started · ${$.mastered} mastered · ${$.attempts} attempts${$.accuracy!==null?" · "+$.accuracy+"%":""}</span></div>
          <${h} value=${$.started} max=${$.total} />
        </div>`)}
      </div>
    <//>
    ${a.resume.length?n`<${D}><span class="kicker">Lesson continuity</span><h3>Resume where you stopped</h3>
      <div class="stack" style=${"margin-top:8px"}>
        ${a.resume.map((c)=>n`<button class="task-row" onClick=${()=>R("/sat/topic/"+c.id+"/"+c.lessonsRead)}>
          <div style=${"flex:1;text-align:left"}><div class="task-title">${c.title}</div><div class="xs muted">Last read: ${c.lessonsRead} page</div></div>${z({name:"chevronRight",size:16})}</button>`)}
      </div><//>`:null}
    <div class="grid-2">
      <${D}><span class="kicker">Checkpoints</span><h3>Official Bluebook tests</h3>
        <div class="stack" style=${"margin-top:8px"}>${a.mocks.map((c)=>n`<div class="spread"><span class="small">Day ${c.planned_day} · ${G(c.test_date)}</span>${c.total_score?M({variant:"success",children:""+c.total_score+" ("+c.rw_score+" + "+c.math_score+")"}):M({children:"not taken"})}</div>`)}</div>
      <//>
      <${D}><span class="kicker">Mini-course</span><h3>Desmos calculator</h3>
        <p class="small muted">Nine short lessons on the tool you will actually use on test day.</p>
        <${x} onClick=${()=>R("/sat/desmos")}>Open the mini-course<//>
      <//>
    </div>
  </div>`}function cc({subject:s}){let a=e("/api/sat/topics?subject="+s);if(a.value.loading)return J({lines:6});let c=a.value.data?.topics||[],$=s==="math"?"Math":"Reading & Writing",d=[...new Set(c.map((l)=>l.domain))];return n`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>${$}</span></nav>
    <div class="page-head"><div><span class="kicker">SAT curriculum</span><h1 style=${"font-size:24px"}>${$} topics</h1></div></div>
    ${d.map((l)=>n`<section key=${l}>
      <div class="section-head"><h2>${l}</h2><span class="xs muted">${c.filter((v)=>v.domain===l).length} topics</span></div>
      <div class="grid-3">
        ${c.filter((v)=>v.domain===l).map((v)=>n`
          <button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
            onClick=${()=>R("/sat/topic/"+v.id+"/foundation")}>
            <div class="spread"><b>${v.title}</b>${M({variant:cs[v.mastery?.status]||"",children:v.mastery?.status||"not-started"})}</div>
            <p class="xs muted" style=${"margin:0;flex:1"}>${v.summary}</p>
            <div class="row xs muted" style=${"gap:10px"}><span>${v.question_count} questions</span>${v.mastery?.attempts?n`<span>${v.mastery.correct}/${v.mastery.attempts} correct</span>`:null}</div>
            ${v.prerequisites?.length?n`<div class="row">${v.prerequisites.slice(0,2).map((p)=>M({children:"needs "+p.split("-")[0]}))}${v.prerequisites.length>2?M({children:"+"+(v.prerequisites.length-2)}):null}</div>`:null}
          </button>`)}
      </div>
    </section>`)}
    ${c.length===0?H({title:"No topics"}):null}
  </div>`}var sc=T("foundation");function Z$({topicId:s,page:a}){sc.value=a||"foundation";let c=e("/api/sat/topic/"+s);if(c.value.loading)return J({lines:8});let $=c.value.data;if(!$?.topic)return H({title:"Topic not found",action:x({children:"Back to SAT",onClick:()=>R("/sat")})});let d=$.topic,l=$.lessons.find((v)=>v.page===sc.value)||$.lessons[0];return n`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href=${d.subject==="Math"?"/sat/math":"/sat/reading-writing"}>${d.subject}</a><span class="sep">/</span><span>${d.title}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${d.domain} · ${d.subject}</span><h1 style=${"font-size:24px"}>${d.title}</h1></div>
      <${hc} tabs=${[{id:"foundation",label:"Foundation + Intermediate"},{id:"advanced",label:"Advanced + Complete Revision"}]} active=${sc.value} onSelect=${(v)=>R("/sat/topic/"+d.id+"/"+v)} />
    </div>
    <div style=${"display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:24px"}>
      <article class="lesson-body stack">
        ${(l?.content?.sections||[]).map((v,p)=>n`<section key=${p}>
          <h3>${v.heading}</h3>
          ${(v.paragraphs||[]).map((u,y)=>n`<p key=${y}>${u}</p>`)}
          ${v.list?n`<ul>${v.list.map((u,y)=>n`<li key=${y}><b>${u.lead}</b> — ${u.detail}</li>`)}</ul>`:null}
        </section>`)}
        ${l?.content?.example?n`<section>
          <h3>Worked example</h3>
          <pre>${l.content.example.prompt||""}\n${l.content.example.steps?.map((v)=>v.step+": "+v.detail).join(`
`)||l.content.example.reasoning||""}</pre>
          ${l.content.example.answer?n`<p><b>Answer:</b> <span class="mono">${l.content.example.answer}</span></p>`:null}
        </section>`:null}
        <hr class="divider" />
        <p class="xs muted">When this lesson is today's scheduled block, close it from Mission Control to record completion. Reading other lessons does not change the fixed sequence.</p>
      </article>
      <aside class="lesson-side stack">
        <${D}><span class="kicker">Status</span>
          <div class="row" style=${"margin-top:6px"}>${M({variant:cs[$.mastery?.status]||"",children:$.mastery?.status||"not-started"})}${$.mastery?.attempt_count?M({children:$.mastery.correct+"/"+$.mastery.attempt_count}):null}</div>
          <${x} size="sm" icon="brain" style=${"margin-top:10px"} onClick=${()=>R("/practice?topic="+d.id)}>Practice this topic<//>
        <//>
        ${$.related?.length?n`<${D}><span class="kicker">Prerequisites</span>
          <div class="stack" style=${"margin-top:8px;gap:6px"}>${$.related.map((v)=>n`<a class="small" href=${"/sat/topic/"+v.id+"/foundation"} onClick=${(p)=>{p.preventDefault(),R("/sat/topic/"+v.id+"/foundation")}}>${v.title}</a>`)}</div><//>`:null}
        <${D}><span class="kicker">Skills</span><div class="stack xs muted" style=${"margin-top:6px;gap:4px"}>${(d.skills||[]).map((v)=>n`<div>· ${v}</div>`)}</div><//>
      </aside>
    </div>
  </div>`}function z$(){let s=e("/api/sat/desmos");if(s.value.loading)return J({lines:5});let a=s.value.data?.lessons||[];return n`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><span>Desmos mini-course</span></nav>
    <div class="page-head"><div><span class="kicker">Tools</span><h1 style=${"font-size:24px"}>Desmos mini-course</h1></div></div>
    <div class="grid-3">
      ${a.map((c)=>n`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit"} onClick=${()=>R("/sat/desmos/"+c.id)}>
        <b>${c.title}</b><p class="xs muted" style=${"margin:6px 0 0"}>${c.body.slice(0,120)}…</p>
      </button>`)}
    </div>
  </div>`}function H$({id:s}){let a=e("/api/sat/desmos/"+s);if(a.value.loading)return J({lines:4});let c=a.value.data?.lesson;if(!c)return H({title:"Lesson not found",action:x({children:"Back to mini-course",onClick:()=>R("/sat/desmos")})});return n`<div class="stack">
    <nav class="crumbs"><a href="/sat">SAT</a><span class="sep">/</span><a href="/sat/desmos">Desmos mini-course</a><span class="sep">/</span><span>${c.title}</span></nav>
    <${D}><span class="kicker">Lesson ${c.sort_order}</span><h2>${c.title}</h2><p>${c.body}</p>
      <${D} pad=${!0} style=${"background:var(--surface-2)"}><b class="small">Practice prompt</b><p class="small" style=${"margin:6px 0 0"}>${c.practice}</p><//>
    <//>
  </div>`}function X$(){let s=e("/api/sat/progress");if(s.value.loading)return J({lines:6});let a=s.value.data;return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">SAT only</span><h1 style=${"font-size:24px"}>SAT progress</h1></div></div>
    <div class="grid-4">
      ${Object.entries(a.counts).map(([c,$])=>A({label:c,value:$,icon:"layers"}))}
    </div>
    <${D}><span class="kicker">Accuracy</span><h3>By domain and difficulty</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Domain</th><th>Difficulty</th><th>Attempts</th><th>Accuracy</th></tr></thead>
        <tbody>${a.domainDifficulty.map((c)=>n`<tr><td>${c.domain}</td><td>${c.difficulty}</td><td class="num">${c.attempts}</td><td>${c.accuracy===null?"—":""+c.accuracy+"% ("+c.attempts+")"}</td></tr>`)}</tbody></table></div>
    <//>
    <${D}><span class="kicker">Needs work</span><h3>Topics below 70% (3+ attempts)</h3>
      ${a.needingWork.length===0?H({icon:"check",title:"Nothing flagged yet",body:"Topics appear here once they have three or more attempts below 70%."}):n`<div class="stack" style=${"margin-top:8px;gap:6px"}>${a.needingWork.map((c)=>n`<button class="task-row" onClick=${()=>R("/sat/topic/"+c.id+"/foundation")}><div style=${"flex:1;text-align:left"}><div class="task-title">${c.title}</div><div class="xs muted">${c.correct}/${c.attempts} correct</div></div>${z({name:"chevronRight",size:16})}</button>`)}</div>`}
    <//>
  </div>`}var ql=[{id:"rw",label:"Reading & Writing",questions:27,minutes:32},{id:"math",label:"Math",questions:22,minutes:35}],J$=(s)=>{let a=new URLSearchParams(s),c=a.get("topic")||"",$=a.get("math")||"",d=a.get("reading")||"",l=a.get("subject")||"",v=a.get("difficulty")||"",p=["math","reading","rw","reading-writing"].includes(l.toLowerCase())?["math","rw"].includes(l.toLowerCase())?"Math":"Reading & Writing":["Math","Reading & Writing"].includes(l)?l:"",u=["Easy","Medium","Hard"].includes(v)?v:"";return{subject:p,difficulty:u,topics:c?[c]:$&&d?[$,d]:$?[$]:d?[d]:[]}},ls=J$(location.search),Vs=T(!1),As=T(ls.topics),K=T({mode:"learning",subject:ls.subject,difficulty:ls.difficulty,topic:ls.topics.length===1?ls.topics[0]:"",size:10}),Y$=T(null),$c=T(!1);function V$(){let s=e("/api/questions?limit=120"),a=location.search;if(Y$.value!==a){Y$.value=a;let d=J$(a);As.value=d.topics,K.value={mode:"learning",subject:d.subject,difficulty:d.difficulty,topic:d.topics.length===1?d.topics[0]:"",size:10},Vs.value=!1}let c=async()=>{$c.value=!0;try{let d={};if(K.value.subject)d.subject=K.value.subject;if(K.value.difficulty)d.difficulty=K.value.difficulty;let l=Vs.value?[]:As.value;if(l.length===1)d.topic=l[0];else if(l.length>1)d.topics=l;let v=K.value.mode==="exam"?{mode:"exam",subject:K.value.subject==="Math"?"math":"rw"}:{mode:"learning",filters:d,size:Number(K.value.size)||10},p=await N("/api/practice/sessions",v);R("/practice/session/"+p.sessionId)}catch{Y("Could not start the session","err")}$c.value=!1},$=s.value.data?.questions||[];return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Shared practice</span><h1 style=${"font-size:24px"}>Practice</h1>
        <p class="muted small" style=${"max-width:640px"}>Build a question set and keep it running in a server-side session — reloads resume. Learning mode reveals verdicts per question; the exam center hides everything until submit.</p></div>
    </div>
    ${As.value.length&&!Vs.value?n`<div class="banner info">${z({name:"info",size:16})}
      <span class="small">Linked filter: ${As.value.join(" + ")}. ${K.value.subject?"Subject: "+K.value.subject+".":""} ${K.value.difficulty?"Difficulty: "+K.value.difficulty+".":""}</span>
      <button class="btn btn-sm btn-subtle" onClick=${()=>Vs.value=!0}>Clear link filter</button></div>`:null}
    <${D}>
      <div class="spread"><div><span class="kicker">Session builder</span><h3>New set</h3></div>
        <${Nl} /></div>
      <div class="grid-3" style=${"margin-top:12px"}>
        <${r} options=${[{value:"",label:"Either subject"},{value:"Math",label:"Math"},{value:"Reading & Writing",label:"Reading & Writing"}]} value=${K.value.subject}
          onChange=${(d)=>K.value={...K.value,subject:d.target.value}} aria-label="Subject" />
        <${r} options=${[{value:"",label:"Any difficulty"},{value:"Easy",label:"Easy"},{value:"Medium",label:"Medium"},{value:"Hard",label:"Hard"}]} value=${K.value.difficulty}
          onChange=${(d)=>K.value={...K.value,difficulty:d.target.value}} aria-label="Difficulty" />
        <${Q} type="number" min="1" max="40" value=${K.value.size} onInput=${(d)=>K.value={...K.value,size:d.target.value}} aria-label="Set size" />
      </div>
      ${K.value.mode==="exam"?n`<p class="xs muted" style=${"margin:12px 0 0"}>Examination mode uses the official module composition: 27 R&W questions in 32 minutes, or 22 Math questions in 35 minutes. The server holds the timer.</p>`:null}
      <div class="row" style=${"margin-top:12px"}>
        <${x} variant="primary" icon="play" loading=${$c.value} onClick=${c}>Start session<//>
        <${x} icon="clock" onClick=${()=>R("/practice/exam")}>Exam center<//>
      </div>
    <//>
    <div class="banner info">${z({name:"info",size:16})} Original SAT-style items authored for this application; they are not official College Board questions. ${$.length} items in the pool.</div>
    ${s.value.loading?J({lines:4}):null}
  </div>`}var Nl=()=>n`
  <div class="tabs" role="tablist">
    <button class="tab" role="tab" aria-selected=${String(K.value.mode==="learning")} onClick=${()=>K.value={...K.value,mode:"learning"}}>Learning</button>
    <button class="tab" role="tab" aria-selected=${String(K.value.mode==="exam")} onClick=${()=>K.value={...K.value,mode:"exam"}}>Examination</button>
  </div>`,va=T({loading:!0,data:null,error:null}),da=T(0),xa=T(""),I=T(null),Pa=T(null),Sa=T(!1),lc=T("sure"),L$="";function A$({id:s}){if(va.value.id!==s)va.value={id:s,loading:!0,data:null,error:null},(async()=>{try{let i=await L("/api/practice/sessions/"+s);if(va.value={id:s,loading:!1,data:i,error:null},da.value=Math.min(i.session.currentIndex,(i.questions||[]).length-1),!i.session.finishedAt)Pa.value=null}catch(i){va.value={id:s,loading:!1,data:null,error:i?.message}}})();if(va.value.loading)return J({lines:6});if(va.value.error)return H({icon:"warn",title:"Session not found",action:x({children:"Back to practice",onClick:()=>R("/practice")})});let a=va.value.data.session,c=va.value.data.questions||[];if(a.finishedAt&&!Pa.value)return(async()=>{Pa.value=await N("/api/practice/sessions/"+s+"/finish",{})})(),n`<div class="stack">${zs()}<span class="muted small">Loading results…</span></div>`;if(Pa.value)return jl(Pa.value,()=>R("/practice"));if(!c.length)return H({title:"Empty session",action:x({children:"New session",onClick:()=>R("/practice")})});let $=c[da.value];if($){let i=`${s}:${$.id}`;if(L$!==i)L$=i,N(`/api/practice/sessions/${s}/shown`,{questionId:$.id}).catch(()=>{})}let d=a.mode==="exam",l=va.value.data.answered?.length||0,v=($.choices||[]).map((i,o)=>{let W=I.value&&!d?o===Number(I.value.correctAnswer)?"choice correct":xa.value===String(o)?"choice wrong":"choice":"choice";return n`<button class=${W} aria-pressed=${xa.value===String(o)}
      onClick=${()=>xa.value=String(o)} disabled=${Boolean(I.value)}>
      <b class="num">${String.fromCharCode(65+o)}</b><span>${i}</span>
    </button>`}),p=async()=>{if(!xa.value)return Y("Select or enter an answer first","err");Sa.value=!0;try{let i=await N("/api/practice/sessions/"+s+"/attempt",{questionId:$.id,selectedAnswer:xa.value,mode:a.mode,confidence:lc.value});I.value=i;let o=await L("/api/practice/sessions/"+s);va.value={id:s,loading:!1,data:o,error:null}}catch{}Sa.value=!1},u=()=>{if(I.value=null,xa.value="",da.value<c.length-1)da.value=da.value+1},y=async()=>{Sa.value=!0;try{Pa.value=await N("/api/practice/sessions/"+s+"/finish",{})}catch{}Sa.value=!1};return n`<div class="stack" style=${"gap:16px"}>
    <div class="page-head">
      <div><span class="kicker">${d?"Examination":"Learning"} session</span><h1 style=${"font-size:24px"}>Question ${da.value+1} of ${c.length}</h1></div>
      <${x} icon="x" variant="ghost" onClick=${y} loading=${Sa.value}>End session<//>
    </div>
    <${h} value=${l} max=${c.length} />
    ${d&&a.exam?n`<div class="banner">${z({name:"clock",size:16})} Window closes ${new Date(a.exam.endsAt).toLocaleTimeString()} — the server clock is authoritative.</div>`:null}
    <${D} pad=${!0}>
      ${$.passage?n`<blockquote class="small muted" style=${"border-left:3px solid var(--line);padding-left:12px;margin:0 0 12px"}>${$.passage}</blockquote>`:null}
      <p style=${"font-weight:600"}>${$.stem}</p>
      ${$.questionType==="mcq"?n`<div class="stack" style=${"gap:8px;margin-top:12px"}>${v}</div>`:n`<${Q} placeholder="Enter your answer (fractions like 7/2 accepted)" value=${xa.value} onInput=${(i)=>xa.value=i.target.value} disabled=${Boolean(I.value)} aria-label="Numeric answer" />`}
      ${!d?n`<div class="row" style=${"margin-top:12px"}>
        <${r} value=${lc.value} options=${[{value:"sure",label:"Confident"},{value:"unsure",label:"Unsure"},{value:"guess",label:"Guessed"}]} onChange=${(i)=>lc.value=i.target.value} aria-label="Confidence" />
      </div>`:null}
      <div class="row" style=${"margin-top:16px"}>
        ${I.value&&!d?n`<${x} variant="primary" icon="chevronRight" onClick=${u}>${da.value===c.length-1?"See summary":"Next question"}<//>`:n`<${x} variant="primary" icon="check" loading=${Sa.value} disabled=${Boolean(I.value)} onClick=${p}>Submit answer<//>`}
        ${I.value&&!d&&da.value===c.length-1?n`<${x} onClick=${y}>Finish session<//>`:null}
        ${!d&&$.hints?.length&&!I.value?n`<${x} icon="info" variant="ghost" onClick=${()=>Y($.hints[0])}>Hint<//>`:null}
      </div>
      ${I.value&&!d?n`<div class=${["banner",I.value.correct?"info":""].join(" ")} style=${"margin-top:16px"}>
        ${z({name:I.value.correct?"check":"warn",size:16})}
        <div><b>${I.value.correct?"Correct":"Incorrect — answer: "+I.value.correctAnswer}</b>
        <p class="xs" style=${"margin:4px 0 0"}>${I.value.explanation}</p></div>
      </div>`:null}
    <//>
    <div class="row">${c.map((i,o)=>n`<button class="flag-pill ${o===da.value?"flagged":""}" aria-label=${"Question "+(o+1)} onClick=${()=>{I.value=null,xa.value="",da.value=o}}>${o+1}</button>`)}</div>
  </div>`}function jl(s,a){let c=s.summary;return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Session complete</span><h1 style=${"font-size:24px"}>${c.correct}/${c.answered} correct${c.accuracy!==null?" · "+c.accuracy+"%":""}</h1></div>
      <div class="actions"><${x} variant="primary" onClick=${a}>Back to practice<//></div></div>
    <div class="grid-4">
      <${A} label="Answered" value=${c.answered} unit=${"/ "+c.questions} />
      <${A} label="Accuracy" value=${c.accuracy===null?"—":c.accuracy} unit="%" />
      <${A} label="Time on task" value=${$a(Math.round(c.totalSeconds/60))} />
      ${c.timing?n`<${A} label="Exam window" value=${c.timing.withinWindow?"within":"late"} />`:null}
    </div>
    ${s.questions?n`<${D}><span class="kicker">Review</span><h3>Per-question results</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>#</th><th>Answered</th><th>Correct</th><th>Right answer</th></tr></thead><tbody>
        ${s.questions.map(($,d)=>n`<tr><td class="num">${d+1}</td><td>${$.answered?$.selectedAnswer:"—"}</td><td>${$.answered?$.correct?"✓":"✗":"—"}</td><td class="mono">${$.answered?String($.answer):"—"}</td></tr>`)}
      </tbody></table></div><//>`:null}
  </div>`}var vc=T(!1);function U$(){let s=async(a)=>{vc.value=!0;try{let c=await N("/api/practice/sessions",{mode:"exam",subject:a});R("/practice/session/"+c.sessionId)}catch{}vc.value=!1};return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Examination center</span><h1 style=${"font-size:24px"}>Timed module simulator</h1>
      <p class="muted small" style=${"max-width:640px"}>Each module matches the official Digital SAT composition and timing. The server owns the clock: reloads resume with the remaining window, and results appear only after you submit.</p></div></div>
    <div class="grid-2">
      ${ql.map((a)=>n`<${D}>
        <div class="spread"><div><span class="kicker">Digital SAT module</span><h3>${a.label}</h3></div><${M} variant="accent">${a.questions} q · ${a.minutes} min</${M}></div>
        <p class="small muted">Fixed composition drawn from the original item pool, shuffled. No reveals until submit; flag and return inside the runner.</p>
        <${x} variant="primary" icon="play" loading=${vc.value} onClick=${()=>s(a.id)}>Start ${a.label} module<//>
      <//>`)}
    </div>
    ${f.value?.resume?.openSessions?.some((a)=>a.mode==="exam")?n`<${D}><span class="kicker">Resume</span><h3>An exam window is open</h3>
      <${x} onClick=${()=>R("/practice/session/"+f.value.resume.openSessions.find((a)=>a.mode==="exam").id)}>Continue the running exam<//><//>`:null}
  </div>`}function q$(){let s=E("revision-hub",async($)=>{$.value={loading:!1,data:await L("/api/revision/queue"),error:null}});if(s.value.loading)return J({lines:6});let a=s.value.data,c=async($,d)=>{ya();try{await N("/api/revision/"+$,{rating:d}),ka(),Y("Topic rated "+d),C("revision-hub")}catch{ba()}};return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Spaced repetition</span><h1 style=${"font-size:24px"}>Revision</h1>
      <p class="muted small" style=${"max-width:640px"}>Due topics and vocabulary in one hub. Ratings use the same three buttons as the calendar; intervals adapt (SM-2-lite).</p></div>
      <div class="actions"><${x} icon="letter" onClick=${()=>R("/revision/vocabulary?due=true")}>Vocabulary deck<//><${x} icon="warn" onClick=${()=>R("/revision/mistakes")}>Mistake library<//></div></div>
    <div class="grid-3">
      <${A} label="Topics due" value=${a.dueTopics.length} icon="refresh" />
      <${A} label="Words due" value=${a.vocabDue} icon="letter" />
      <${A} label="Upcoming topics" value=${a.upcomingTopics.length} icon="calendar" />
    </div>
    <${D}><span class="kicker">Due now</span><h3>Topic rating</h3>
      ${a.dueTopics.length===0?H({icon:"check",title:"Nothing due",body:"Complete lessons and attempts to enroll topics in the queue."}):n`<div class="stack" style=${"margin-top:8px;gap:10px"}>
        ${a.dueTopics.map(($)=>n`<div class="task-row">
          <div style=${"flex:1;min-width:0"}><div class="task-title">${$.title}</div><div class="xs muted">${$.subject} · ${$.domain} · interval ${$.interval_days}d</div></div>
          <div class="row">${M({variant:$.difficulty==="needs-work"?"danger":$.difficulty==="uncertain"?"warning":"",children:$.difficulty})}
            ${["known","unsure","missed"].map((d)=>x({size:"sm",variant:d==="known"?"primary":d==="missed"?"danger":"subtle",children:d==="known"?"Known":d==="unsure"?"Unsure":"Missed",onClick:()=>c($.topic_id,d)}))}
          </div>
        </div>`)}
      </div>`}
    <//>
  </div>`}var j=T({q:"",day:"",status:"",due:new URLSearchParams(location.search).get("due")||"",page:1,pageSize:25}),Ia=T(null),N$=()=>`vocab:${j.value.q}:${j.value.day}:${j.value.status}:${j.value.due}:${j.value.page}:${j.value.pageSize}`,ga=()=>C(N$());function j$(){let s=E(N$(),async($)=>{let d=new URLSearchParams;if(j.value.q)d.set("q",j.value.q);if(j.value.day)d.set("day",j.value.day);if(j.value.status)d.set("status",j.value.status);if(j.value.due)d.set("due",j.value.due);d.set("page",String(j.value.page)),d.set("pageSize",String(j.value.pageSize)),$.value={loading:!1,data:await L("/api/revision/vocabulary?"+d),error:null}});if(s.value.loading)return J({lines:6});let a=s.value.data,c=async($,d)=>{ya();try{let l=await N("/api/vocabulary/review",{id:$,rating:d});if(ka(),Y("Next review in "+l.srs.intervalDays+"d (ease "+l.srs.ease+")"),Ia.value)Ia.value={...Ia.value,res:l.srs};ga()}catch{ba()}};return n`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Vocabulary</span></nav>
    <div class="page-head"><div><span class="kicker">380-word academic deck</span><h1 style=${"font-size:24px"}>Vocabulary</h1></div>
      <div class="actions">${a.items?.some(($)=>$.next_review&&$.next_review<=new Date().toISOString())?x({variant:"primary",icon:"refresh",children:"Flashcards: due set",onClick:()=>{Ia.value={list:a.items.filter(($)=>$.next_review&&$.next_review<=new Date().toISOString()),i:0,flipped:!1}}}):null}</div></div>
    <div class="row" style=${"gap:12px;align-items:end;flex-wrap:wrap"}>
      <${fc} value=${j.value.q} onInput=${($)=>{j.value={...j.value,q:$,page:1},ga()}} placeholder="Search words, definitions, examples… (FTS)" style=${"min-width:260px;flex:1"} />
      <select class="select" style=${"max-width:140px"} value=${j.value.day} onChange=${($)=>{j.value={...j.value,day:$.target.value,page:1},ga()}} aria-label="Day filter">
        <option value="">Any day</option>${Array.from({length:19},($,d)=>n`<option value=${String(d+1)}>Day ${d+1}</option>`)}
      </select>
      <select class="select" style=${"max-width:160px"} value=${j.value.status} onChange=${($)=>{j.value={...j.value,status:$.target.value,page:1},ga()}} aria-label="Status filter">
        <option value="">Any status</option><option value="new">New</option><option value="learned">Learned</option><option value="uncertain">Uncertain</option><option value="missed">Missed</option>
      </select>
      <${x} icon="refresh" variant=${j.value.due?"primary":"ghost"} onClick=${()=>{j.value={...j.value,due:j.value.due?"":"true",page:1},ga()}}>Due only<//>
    </div>
    ${a.fts?n`<span class="xs muted">Search mode: ${a.fts}</span>`:null}
    ${Ia.value?Kl(Ia,c):n`
    <${ia} columns=${[{key:"word",title:"Word",render:($)=>n`<b>${$.word}</b>`},{key:"definition",title:"Definition"},{key:"day_num",title:"Day"},{key:"status",title:"Status",render:($)=>M({variant:cs[$.status]||"",children:$.status})},{key:"next_review",title:"Next review",render:($)=>n`<span class="xs muted">${$.next_review?G($.next_review):"—"}</span>`},{key:"ease",title:"Ease",render:($)=>n`<span class="num xs">${$.ease??2.5}</span>`}]} rows=${a.items} rowKey="id" empty=${H({title:"No words match",body:"Adjust the search or filters."})} />
    <${$s} page=${a.page} pages=${a.pages} total=${a.total} onPage=${($)=>{j.value={...j.value,page:$},ga()}} />`}
  </div>`}function Kl(s,a){let c=s.value,$=c.list[c.i];if(!$)return n`<div>${H({icon:"check",title:"Deck done",body:"All due words reviewed.",action:x({children:"Close",onClick:()=>s.value=null})})}</div>`;return n`<div class="stack" style=${"gap:12px"}>
    <div class=${"flashcard "+(c.flipped?"flipped":"")} role="button" tabIndex="0" aria-label="Vocabulary card — press to flip" onClick=${()=>s.value={...c,flipped:!c.flipped}}>
      <div class="word">${$.word}</div>
      <div class="def"><p>${$.definition}</p><p class="xs muted">${$.example}</p></div>
      <span class="xs muted">${c.flipped?"Grade yourself below":"Tap to reveal"}</span>
    </div>
    <div class="row" style=${"justify-content:center;gap:12px"}>
      <${x} variant="danger" icon="x" onClick=${()=>{a($.id,"missed"),s.value={...c,i:Math.min(c.i+1,c.list.length-1),flipped:!1}}}>Missed<//>
      <${x} icon="warn" onClick=${()=>{a($.id,"unsure"),s.value={...c,i:Math.min(c.i+1,c.list.length-1),flipped:!1}}}>Unsure<//>
      <${x} variant="primary" icon="check" onClick=${()=>{a($.id,"known"),s.value={...c,i:Math.min(c.i+1,c.list.length-1),flipped:!1}}}>Known<//>
    </div>
    <div class="row xs muted" style=${"justify-content:center"}>${c.i+1} / ${c.list.length} in the due set</div>
  </div>`}var oa=T({mode:"",page:1,pageSize:25}),dc=T(null),K$=()=>`mistakes:${oa.value.mode}:${oa.value.page}:${oa.value.pageSize}`,_l=()=>C(K$());function _$(){let s=E(K$(),async($)=>{let d=new URLSearchParams;if(oa.value.mode)d.set("mode",oa.value.mode);d.set("page",String(oa.value.page)),d.set("pageSize",String(oa.value.pageSize)),$.value={loading:!1,data:await L("/api/practice/mistakes?"+d),error:null}});if(s.value.loading)return J({lines:6});let a=s.value.data;return n`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Mistake library</span></nav>
    <div class="page-head"><div><span class="kicker">Wrong or low-confidence</span><h1 style=${"font-size:24px"}>Mistake library</h1></div>
      <div class="actions"><${x} variant="primary" icon="refresh" onClick=${async()=>{let $=(a.items||[]).filter((d)=>d.kind==="attempt").map((d)=>d.questionId);if(!$.length)return Y("No question mistakes to re-quiz","err");try{let d=await N("/api/practice/sessions",{mode:"learning",questionIds:$.slice(0,40)});R("/practice/session/"+d.sessionId)}catch{}}}>Re-quiz these<//></div></div>
    ${a.total===0?H({icon:"check",title:"No mistakes recorded yet",body:"Wrong answers, unsure and guessed attempts, plus missed vocabulary will collect here."}):n`
    <${ia} columns=${[{key:"kind",title:"Type",render:($)=>M({variant:$.kind==="attempt"?"danger":"warning",children:$.kind})},{key:"stem",title:"Item",render:($)=>$.kind==="attempt"?n`<button class="small" style=${"text-align:left;cursor:pointer;font:inherit;border:0;background:none;color:var(--ink)"} onClick=${()=>dc.value=$}>${$.stem.slice(0,90)}…</button>`:n`<b>${$.word}</b> — ${$.definition.slice(0,80)}…`},{key:"chosen",title:"Chosen / status",render:($)=>$.kind==="attempt"?n`<span class="mono xs">${$.selectedAnswer}</span>`:M({children:$.status})},{key:"topic",title:"Topic / mode",render:($)=>n`<span class="xs muted">${$.kind==="attempt"?$.topicTitle+" · "+$.mode:"vocabulary"}</span>`},{key:"created",title:"When",render:($)=>n`<span class="xs muted">${$.createdAt?G($.createdAt):"—"}</span>`}]} rows=${a.items} rowKey=${($)=>$.kind==="attempt"?"a"+$.attemptId:"v"+$.wordId} />
    <${$s} page=${a.page} pages=${a.pages} total=${a.total} onPage=${($)=>{oa.value={...oa.value,page:$},_l()}} />`}
    ${dc.value?Cl(dc):null}
  </div>`}function Cl(s){let a=s.value,c=a.answerIndex!==void 0?a.answerIndex:"?";return n`<div class="drawer-scrim" onClick=${()=>s.value=null} role="presentation"></div>
  <aside class="drawer" role="dialog" aria-label="Question review">
    <div class="drawer-head"><h3>Question review</h3><button class="icon-btn" aria-label="Close" onClick=${()=>s.value=null}>${z({name:"x",size:16})}</button></div>
    <div class="drawer-body stack">
      <p class="small">${a.stem}</p>
      ${a.choices?.length?n`<div class="stack" style=${"gap:6px"}>${a.choices.map(($,d)=>n`<div class=${["choice",d===Number(c)?"correct":"",String(d)===a.selectedAnswer?"wrong":""].join(" ")} style=${"cursor:default"}><b class="num">${String.fromCharCode(65+d)}</b><span>${$}</span></div>`)}</div>`:n`<p><b>Correct answer:</b> <span class="mono">${c}</span> — you wrote <span class="mono">${a.selectedAnswer}</span></p>`}
      ${a.explanation?n`<div class="banner info">${z({name:"info",size:16})}${a.explanation}</div>`:null}
      <${x} icon="brain" onClick=${()=>R("/practice?topic="+a.topicId)}>Practice this topic<//>
    </div>
  </aside>`}function C$(){let s=t(!1),a=t(""),c=t(""),$=t(""),d=t(""),l=t(""),v=t(null),p=t(""),u=t(""),y=E("review-deviations",async(b)=>{b.value={loading:!1,data:await L("/api/review/deviations"),error:null}});if(y.value.loading)return n`<div class="stack"><${H} icon="spin" title="Loading deviation queue…" /></div>`;if(y.value.error)return n`<div class="stack"><${H} icon="alertCircle" title="Unable to load deviations" body=${y.value.error} /></div>`;let i=y.value.data&&y.value.data.deviations||[],o=()=>C("review-deviations"),W=async()=>{let b=String(a.value).trim(),X=String(c.value).trim(),Z=String($.value).trim();if(!b||!X||!Z){Y("What happened, cause, and correction rule are all required.","err");return}ya();try{await N("/api/evidence",{kind:"deviation",payload:{whatHappened:b,cause:X,correctionRule:Z,topicId:d.value||null,questionId:l.value||null}}),ka(),s.value=!1,a.value="",c.value="",$.value="",d.value="",l.value="",Y("Deviation logged — it clears after the exit rule is met (2 clean / 2 rungs)."),o()}catch{ba()}},k=(b)=>{p.value="",u.value="",v.value=b,ya(),L(`/api/review/deviations/${b.id}/requiz`).then((X)=>{if(ka(),X.question)v.value={...b,question:X.question};else Y("No re-quiz question available for this topic.","err"),v.value=null}).catch(()=>{ba(),Y("Re-quiz could not be loaded.","err"),v.value=null})},V=async()=>{let b=v.value;if(!b||!b.question)return;let X=String(p.value).trim();if(!X){Y("Select an answer before submitting.","err");return}ya();try{let Z=await N(`/api/review/deviations/${b.id}/answer`,{questionId:b.question.id,selectedAnswer:X});if(ka(),Z.closed)Y("Deviation closed — exit rule met (2 clean across 2 rungs)."),v.value=null,o();else Y(`Re-quiz recorded (${Z.lastResult}). Streak ${Z.cleanStreak}/2, rung ${Z.rung}.`),v.value=null,o()}catch(Z){ba(),u.value=Z.message||"Re-quiz failed."}},F=i.length?n`<${ia} columns=${[{key:"questionStem",title:"Item",render:(b)=>n`<div><b>${(b.questionStem||b.topicTitle||"deviation").slice(0,120)}</b><div class="xs muted">${b.questionDifficulty?b.questionDifficulty+" · ":""}${b.topicTitle||""}</div></div>`},{key:"cause",title:"Cause",render:(b)=>n`<span class="xs">${b.cause||"—"}</span>`},{key:"rule",title:"Correction rule",render:(b)=>n`<span class="xs">${b.correctionRule||"—"}</span>`},{key:"rung",title:"Rung",render:(b)=>n`<span class="num xs">${b.rung}</span>`},{key:"streak",title:"Clean streak",render:(b)=>n`<span class="num xs">${b.cleanStreak} / 2</span>`},{key:"actions",title:"Next step",render:(b)=>x({size:"sm",variant:"primary",onClick:()=>k(b),children:b.cleanStreak>=1?"Re-quiz (rung 2)":"Re-quiz"})}]} rows=${i} rowKey="id" />`:null;return n`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Deviation Review</span></nav>
    <div class="page-head"><div><span class="kicker">Correction loop · blameless</span><h1 style=${"font-size:24px"}>Deviation Review</h1>
      <p class="small muted" style=${"max-width:720px"}>Wrong answers and guesses open a deviation here. Record cause + correction rule, then re-quiz on a hard item. Two clean solves across two rungs close it; a miss resets the streak.</p></div>
      <div class="actions">${x({variant:"primary",icon:"plus",onClick:()=>s.value=!0,children:"Log a deviation"})}</div></div>

    ${s.value?n`<div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">Log a deviation (blameless)</span><h3>What happened?</h3></div></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        <div class="field"><label>What happened?</label><span class="help">Describe the outcome factually, without blame.</span><textarea class="textarea" value=${a.value} onInput=${(b)=>a.value=b.target.value} rows=${2} /></div>
        <div class="field"><label>Cause</label><span class="help">What contributed to the mistake (e.g. time pressure, misread, rusty skill).</span><input class="input" value=${c.value} onInput=${(b)=>c.value=b.target.value} /></div>
        <div class="field"><label>Correction rule</label><span class="help">One sentence you will apply next time.</span><input class="input" value=${$.value} onInput=${(b)=>$.value=b.target.value} /></div>
        <div class="field"><label>Topic (optional)</label><input class="input" value=${d.value} onInput=${(b)=>d.value=b.target.value} placeholder="e.g. linear-equations" /></div>
        <div class="field"><label>Question (optional)</label><input class="input" value=${l.value} onInput=${(b)=>l.value=b.target.value} placeholder="question id" /></div>
      </div>
      <div class="row" style=${"margin-top:12px;gap:8px"}>
        ${x({onClick:()=>s.value=!1,children:"Cancel"})}
        ${x({variant:"primary",onClick:W,disabled:!(a.value&&c.value&&$.value),children:"Log deviation"})}
      </div>
    </div>`:null}

    ${i.length===0?H({icon:"check",title:"Deviation queue is empty",body:"All corrections have met the exit rule. New wrong or guessed answers open deviations here."}):F}
    ${v.value?Gl(v.value,p,V,()=>v.value=null,u.value):null}
  </div>`}function Gl(s,a,c,$,d){let l=s.question,v=(u)=>{a.value=String(u)},p=l.choices?.length?l.choices.map((u,y)=>x({size:"sm",variant:a.value===String(y)?"primary":"subtle",onClick:()=>v(y),children:n`<b class="num">${String.fromCharCode(65+y)}</b> <span>${u}</span>`})):null;return n`<div class="overlay-scrim" role="presentation" onClick=${$}></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Re-quiz" style=${"width:min(560px,92vw)"}>
    <div class="drawer-head"><h3>Re-quiz · ${s.topicTitle||s.topicId}</h3><button class="icon-btn" aria-label="Close" onClick=${$}>${String.fromCharCode(215)}</button></div>
    <div class="drawer-body stack" style=${"gap:12px"}>
      <p class="small muted">Rung ${s.rung} · clean streak ${s.cleanStreak} / 2</p>
      <p>${l.stem}</p>
      ${p?n`<div class="stack" style=${"gap:8px"}>${p}</div>`:n`<div class="field"><label>Your answer</label><input class="input" value=${a.value} onInput=${(u)=>a.value=u.target.value} /></div>`}
      ${d?n`<span class="error" role="alert">${d}</span>`:null}
    </div>
    <div class="drawer-foot row" style=${"justify-content:flex-end;gap:8px"}>
      <button class="btn btn-subtle" onClick=${$}>Cancel</button>
      <button class="btn btn-primary" onClick=${c} disabled=${!a.value}>Submit</button>
    </div>
  </aside>`}function G$({day:s}){let a=Number(s),c=E(`gate-ceremony-${a}`,async(o)=>{o.value={loading:!1,data:await L(`/api/gates/${a}`),error:null}});if(c.value.loading)return n`<div class="stack"><${H} icon="spin" title="Loading gate ceremony…" /></div>`;if(c.value.error)return n`<div class="stack"><${H} icon="alertCircle" title="Gate ceremony unavailable" body=${c.value.error} /></div>`;let $=c.value.data||{},d=$.gateRun,l=Boolean($.passed),v=$.band||"—",p=Boolean(d),u=p?"Checkpoint score · "+G(d.created_at):"No score recorded yet",y=p?"Outcome context":"Record checkpoint evidence",i=!p?n`<p class="small muted">A score is optional progress evidence. Recording it does not block or rearrange today's scheduled work.</p>
    <div class="row" style=${"gap:8px"}>
      ${x({variant:"primary",onClick:()=>R("/analytics/mocks"),children:"Record score in Mocks"})}
      ${x({onClick:()=>R("/mission"),children:"Back to Mission Control"})}
    </div>`:null;return n`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/mission">Mission Control</a><span class="sep">/</span><span>Gate · Day ${a}</span></nav>
    <div class="page-head"><div><span class="kicker">Checkpoint</span><h1 style=${"font-size:24px"}>Day ${a} checkpoint</h1></div></div>

    <div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">${u}</span><h3>${y}</h3></div></div>
      ${i}
      ${p?n`
        <div class="grid-3" style=${"margin-top:10px"}>
          <${A} label="Total" value=${d.total_score} icon="target" /><${A} label="R&W" value=${d.rw_score} icon="target" /><${A} label="Math" value=${d.math_score} icon="target" /><${A} label="Source" value=${d.source||"—"} icon="info" />
        </div>
        <div class="row" style=${"gap:10px;align-items:center;margin-top:12px"}>
          ${M({variant:l?"success":"danger",children:l?"Passed · "+v:"Below band · "+v})}
          <span class="xs muted">Band thresholds come from the versioned policy pack.</span>
        </div>
        <div class="stack" style=${"margin-top:12px"}>
          <p class="small muted">This result is recorded for progress review. The campaign dates, daily blocks, quotas, and checkpoints remain fixed.</p>
        </div>
        <div class="actions" style=${"margin-top:14px"}>
          ${x({onClick:()=>R("/mission"),children:"Back to Mission Control"})}
        </div>`:null}
    </div>
  </div>`}var vs=(s,a)=>s===null||s===void 0?a:s,nc=[["listening","Listening"],["academic-reading","Academic Reading"],["writing-task-1","Writing Task 1"],["writing-task-2","Writing Task 2"],["speaking","Speaking"]],Ol={listening:{module:"listening"},"academic-reading":{module:"reading"},"writing-task-1":{module:"writing",titlePrefix:"Task 1"},"writing-task-2":{module:"writing",titlePrefix:"Task 2"},speaking:{module:"speaking"}};function Q$(){let s=E("ielts-overview",async(c)=>{c.value={loading:!1,data:await L("/api/ielts/overview")}});if(s.value.loading)return J({lines:6});let a=s.value.data;return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS Academic Workspace</span><h1 style=${"font-size:24px"}>IELTS position</h1></div>
      <div class="actions"><${x} icon="pen" onClick=${()=>R("/ielts/assessments")}>Assessments<//><${x} icon="layers" onClick=${()=>R("/ielts/progress")}>Progress<//></div></div>
    <div class="banner">${z({name:"info",size:16})} ${a.boundary}</div>
    <div class="grid-3">
      ${a.modules.map((c)=>n`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
        onClick=${()=>R("/ielts/"+c.module)}>
        <div class="spread"><b>${nc.find(($)=>$[0]===c.module)?.[1]||c.module}</b>${c.latestBand!==null&&c.latestBand!==void 0?M({variant:"accent",children:"band "+c.latestBand}):M({children:"no band yet"})}</div>
        <div class="xs muted">${c.assessmentsLogged} assessments logged${c.bandsTotal?" · "+c.bandsTotal+" bands":""}</div>
        ${z({name:"chevronRight",size:16})}
      </button>`)}
    </div>
    <${D}><span class="kicker">Fixed mission timeline</span><h3>IELTS missions inside the 19-day plan</h3>
      <div class="stack" style=${"margin-top:8px;gap:6px"}>
        ${a.missions.map((c)=>n`<button class="task-row ${c.completed?"done":""}" onClick=${()=>R("/ielts/mission/"+c.id)} aria-label=${`Open ${c.title}`}>
          <div style=${"flex:1;text-align:left"}><div class="task-title">${c.title}</div><div class="xs muted">Day ${c.day} · ${c.minutes} min${c.kind&&c.kind!=="ielts"?" · "+c.kind:""}${c.completed?" · completed":""}</div></div>
          ${c.completed?M({variant:"success",children:"Done"}):z({name:"chevronRight",size:16})}
        </button>`)}
      </div>
    <//>
  </div>`}function F$({module:s}){let a=nc.find((p)=>p[0]===s)?.[1];if(!a)return H({title:"Module not found",action:x({children:"Back to IELTS",onClick:()=>R("/ielts")})});let c=E("ielts-statics",async(p)=>{p.value={loading:!1,data:await L("/api/ielts/statics")}});if(c.value.loading)return J({lines:6});let $=c.value.data,d=Ol[s],l=d?($.lessons||[]).filter((p)=>p.module===d.module&&(!d.titlePrefix||String(p.title||"").startsWith(d.titlePrefix))):[],v=($.actions||[]).filter((p)=>p.pillarId===s);return n`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${a}</span></nav>
    <div class="page-head"><div><span class="kicker">IELTS module</span><h1 style=${"font-size:24px"}>${a}</h1></div>
      <${x} icon="pen" onClick=${()=>R("/ielts/assessments")}>Log an assessment<//></div>
    ${l.length?n`<${D}><span class="kicker">Lessons</span><h3>${l.length} lesson${l.length===1?"":"s"}</h3>
      <div class="stack" style=${"margin-top:8px;gap:12px"}>${l.map((p,u)=>n`<section key=${u}>
        <h4>${p.title}</h4>
        <p class="small">${p.principle}</p>
        <div class="banner info" style=${"margin:8px 0"}><b class="xs">Worked example</b><div class="small">${p.example}</div></div>
        ${p.checklist?.length?n`<ul class="small muted" style=${"margin:6px 0 0"}>${p.checklist.map((y,i)=>n`<li key=${i}>${y}</li>`)}</ul>`:null}
        ${p.timeGuidance?n`<div class="xs muted" style=${"margin-top:6px"}>Time: ${p.timeGuidance}</div>`:null}
      </section>`)}</div>
    <//>`:null}
    <${D}><span class="kicker">Pillar actions</span><h3>Practice actions for this module</h3>
      ${v.length===0?n`<p class="small muted">No practice actions are mapped to this module yet.</p>`:n`<div class="stack" style=${"margin-top:8px;gap:6px"}>${v.map((p)=>n`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${p.title}</div><div class="xs muted">${p.learningIntent||p.kind||"practice"}${p.decision?" · "+p.decision:""}</div></div></div>`)}</div>`}
    <//>
  </div>`}function E$({id:s}){let a=s.match(/^(?:day-)?(\d+)$/),c=a?"day:"+a[1]:"id:"+s,$=e(a?"/api/ielts/overview":"/api/ielts/missions/"+encodeURIComponent(s));if($.value.loading)return J({lines:4});if($.value.error)return H({title:"Mission unavailable",body:$.value.error,action:x({children:"Back to IELTS",onClick:()=>R("/ielts")})});let d=[],l="IELTS mission";if(a){if(d=($.value.data?.missions||[]).filter((p)=>String(p.day)===a[1]),l=`Day ${a[1]} IELTS mission`,!d.length)return H({title:"No mission on this day",body:"No fixed IELTS mission is scheduled for that day.",action:x({children:"Back to IELTS",onClick:()=>R("/ielts")})})}else{let v=$.value.data?.mission;if(!v)return H({title:"Mission not found",body:`No IELTS mission with id "${s}".`,action:x({children:"Back to IELTS",onClick:()=>R("/ielts")})});d=[v],l=v.title}return n`<div class="stack">
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${d[0]?.day?"Day "+d[0].day:s}</span></nav>
    <div class="page-head"><div><span class="kicker">Fixed mission</span><h1 style=${"font-size:24px"}>${l}</h1></div></div>
    ${d.map((v)=>n`<${D} key=${v.id}>
      <div class="spread"><h3>${v.title}</h3>${v.completed?M({variant:"success",children:"completed"}):M({children:"open"})}</div>
      <p class="small">${v.description}</p>
      <div class="row xs muted" style=${"gap:12px"}><span>Day ${v.day}</span><span>${v.minutes} min</span>${v.kind&&v.kind!=="ielts"?M({children:v.kind}):null}</div>
      ${v.actions?.length?n`<${D} pad=${!0} style=${"background:var(--surface-2);margin-top:10px"}><span class="kicker">Actions</span>
        <div class="stack" style=${"margin-top:6px;gap:6px"}>${v.actions.map((p)=>n`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${p.title}</div><div class="xs muted">${p.learningIntent||""}</div></div></div>`)}</div>
      <//>`:v.actionIds?n`<div class="xs muted" style=${"margin-top:8px"}>${v.actionIds.length} action${v.actionIds.length===1?"":"s"} scheduled for this mission.</div>`:null}
      ${v.resources?.length?n`<${D} pad=${!0} style=${"background:var(--surface-2);margin-top:10px"}><span class="kicker">Practice links</span>
        <div class="stack" style=${"margin-top:6px;gap:6px"}>${v.resources.map((p)=>n`<a class="small" href=${p.url} target="_blank" rel="noopener noreferrer">${p.name} ↗</a>`)}</div>
        <p class="xs muted" style=${"margin:8px 0 0"}>Practice stays on the provider's site; Rainforce stores no IELTS audio, transcripts, or writing responses.</p>
      <//>`:null}
      <div class="row" style=${"gap:10px;margin-top:10px"}>
        ${v.kind==="ielts-mock"?x({variant:"primary",icon:"pen",children:"Record full-mock scores",onClick:()=>R("/ielts/assessments?new=full-mock")}):v.kind==="ielts-review"?x({variant:"primary",icon:"pen",children:"Record mock scores",onClick:()=>R("/ielts/assessments")}):null}
        <${x} icon="calendar" onClick=${()=>R("/plan/day/"+v.day)}>Day tasks<//>
      </div>
    <//>`)}
  </div>`}var Na=T(null),O$=T(null);function e$(){let s=E("ielts-assessments",async(v)=>{v.value={loading:!1,data:await L("/api/ielts/assessments")}}),a=()=>C("ielts-assessments"),$=new URLSearchParams(location.search).get("new");if($&&O$.value!==$)O$.value=$,Na.value={type:$,date:"",scores:[],completionState:"completed"};if(s.value.loading)return J({lines:6});let d=s.value.data?.assessments||[],l=async(v)=>{if(!confirm("Delete this assessment record? This cannot be undone."))return;await c$("/api/ielts/assessments/"+v),Y("Assessment deleted"),a()};return n`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Score tracker · manual entry</span><h1 style=${"font-size:24px"}>IELTS assessments</h1>
      <p class="muted small" style=${"max-width:640px"}>Bands are entered by hand from a teacher or a scored practice test — Rainforce never auto-scores essays or speech. Full mocks carry five component bands.</p></div>
      <div class="actions"><${x} variant="primary" icon="plus" onClick=${()=>Na.value={date:"",type:"listening",scores:[]}}>New assessment<//></div></div>
    ${d.length===0?H({icon:"pen",title:"No assessments yet",body:"Log your first scored practice to start the band history.",action:x({variant:"primary",children:"Add assessment",onClick:()=>Na.value={date:"",type:"listening",scores:[]}})}):n`
    <${ia} columns=${[{key:"assessmentDate",title:"Date",render:(v)=>G(v.assessmentDate)},{key:"type",title:"Type",render:(v)=>M({children:v.type})},{key:"title",title:"Title / provider",render:(v)=>n`<span class="small">${v.title||"—"}<span class="xs muted"> · ${v.provider||""}</span></span>`},{key:"bands",title:"Bands (0–9)",render:(v)=>n`<span class="num">${(v.scores||[]).map((p)=>p.component.split("-")[0]+" "+p.band).join(" · ")||"planned"}</span>`},{key:"completionState",title:"State",render:(v)=>M({variant:v.completionState==="completed"?"success":v.completionState==="planned"?"":"accent",children:v.completionState})},{key:"actions",title:"",render:(v)=>n`<div class="row"><button class="icon-btn" aria-label="Edit" onClick=${()=>Na.value=v}>${z({name:"edit",size:14})}</button><button class="icon-btn" aria-label="Delete" onClick=${()=>l(v.id)}>${z({name:"trash",size:14})}</button></div>`}]} rows=${d} rowKey="id" />`}
    ${Na.value?Pl(Na,()=>{Na.value=null,a()}):null}
  </div>`}var Ql=[{value:"listening",label:"Listening"},{value:"academic-reading",label:"Academic Reading"},{value:"writing-task-1",label:"Writing Task 1"},{value:"writing-task-2",label:"Writing Task 2"},{value:"speaking",label:"Speaking"},{value:"full-mock",label:"Full mock (5 components)"}],Fl=[{id:"listening",label:"Listening",raw:!0},{id:"academic-reading",label:"Academic Reading",raw:!0},{id:"writing",label:"Writing"},{id:"speaking",label:"Speaking"},{id:"overall",label:"Overall"}],El={"writing-task-1":[{value:"task-achievement",label:"Task Achievement"},{value:"coherence-cohesion",label:"Coherence & Cohesion"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"}],"writing-task-2":[{value:"task-response",label:"Task Response"},{value:"coherence-cohesion",label:"Coherence & Cohesion"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"}],speaking:[{value:"fluency-coherence",label:"Fluency & Coherence"},{value:"lexical-resource",label:"Lexical Resource"},{value:"grammatical-range-accuracy",label:"Grammatical Range & Accuracy"},{value:"pronunciation",label:"Pronunciation"}]},el=(s)=>s===""||s===null||s===void 0||Number.isFinite(Number(s))&&Number(s)>=0&&Number(s)<=9&&Number(s)*2===Math.round(Number(s)*2);function wl(s){let a={};for(let c of s?.scores||[])a[c.component]={band:c.band??"",rawCorrect:c.rawCorrect??"",rawTotal:c.rawTotal??"",criteria:Object.fromEntries((c.criteria||[]).map(($)=>[$.criterion,$.band??""]))};return{date:s?.assessmentDate||"",type:s?.type||"listening",completionState:s?.completionState||"completed",title:s?.title||"",provider:s?.provider||"",sourceRef:s?.sourceRef||"",evaluator:s?.evaluator||"",durationMin:s?.durationMin??"",feedback:s?.feedback||"",scores:a}}var ja=T(null);function Pl(s,a){let c=s.value,$=!c.id,d=c.id||"new";if(ja.value===null||ja.value._id!==d||$&&c.type&&ja.value._type!==c.type)ja.value={...wl(c),_id:d,_type:c.type};let l=ja,v=l.value.type,p=v==="full-mock",u=p?Fl:[{id:v,label:nc.find((b)=>b[0]===v)?.[1]||v,raw:v==="listening"||v==="academic-reading"}],y=!p?El[v]||[]:[],i=u.filter((b)=>l.value.scores[b.id]?.band===""||l.value.scores[b.id]?.band===null||l.value.scores[b.id]?.band===void 0||!el(l.value.scores[b.id]?.band)),o=l.value.completionState==="planned",W=o||i.length===0,k=(b,X)=>l.value={...l.value,scores:{...l.value.scores,[b]:{...l.value.scores[b],...X}}},V=(b,X,Z)=>{let U=l.value.scores[b]||{};k(b,{criteria:{...U.criteria||{},[X]:Z}})},F=async()=>{if(!o&&i.length)return;let b=[];for(let Z of u){let U=l.value.scores[Z.id];if(!U||U.band===""||U.band===null||U.band===void 0)continue;let _={component:Z.id,band:Number(U.band)};if(Z.raw){if(U.rawCorrect!==""&&U.rawCorrect!==null&&U.rawCorrect!==void 0)_.rawCorrect=Number(U.rawCorrect);if(U.rawTotal!==""&&U.rawTotal!==null&&U.rawTotal!==void 0)_.rawTotal=Number(U.rawTotal)}if(y.length&&(U.criteria||{})){let Ka=Object.entries(U.criteria).filter(([,Ra])=>Ra!==""&&Ra!==null&&Ra!==void 0).map(([Ra,ns])=>({criterion:Ra,band:Number(ns)}));if(Ka.length)_.criteria=Ka}b.push(_)}let X={assessmentDate:l.value.date,type:v,completionState:l.value.completionState,title:l.value.title||null,provider:l.value.provider||null,sourceRef:l.value.sourceRef||null,evaluator:l.value.evaluator||null,feedback:l.value.feedback||null,durationMin:l.value.durationMin===""||l.value.durationMin===null||l.value.durationMin===void 0?null:Number(l.value.durationMin),scores:b};try{if($)await N("/api/ielts/assessments",X);else await s$("/api/ielts/assessments/"+c.id,X);ja.value=null,Y($?"Assessment recorded":"Assessment updated"),a()}catch{}};return Hs({open:!0,title:$?"New IELTS assessment":"Edit: "+(c.title||c.type),width:"min(720px, 95vw)",onClose:()=>{s.value=null,ja.value=null},children:n`<div class="stack" style=${"gap:10px"}>
      <div class="grid-2">
        <${w} label="Assessment date"><${Q} type="date" value=${l.value.date} onInput=${(b)=>l.value={...l.value,date:b.target.value}} /><//>
        <${w} label="Type"><${r} options=${Ql} value=${v} disabled=${!$} onChange=${(b)=>{l.value={...l.value,type:b.target.value,_type:b.target.value,scores:{}}}} /><//>
      </div>
      <div class="grid-3">
        <${w} label="Status"><${r} options=${[{value:"planned",label:"Planned"},{value:"completed",label:"Completed"},{value:"reviewed",label:"Reviewed"}]} value=${l.value.completionState} onChange=${(b)=>l.value={...l.value,completionState:b.target.value}} /><//>
        <${w} label="Duration (min)"><${Q} type="number" min="1" max="600" value=${vs(l.value.durationMin,"")} onInput=${(b)=>l.value={...l.value,durationMin:b.target.value}} /><//>
        <${w} label="Evaluator"><${Q} value=${l.value.evaluator} onInput=${(b)=>l.value={...l.value,evaluator:b.target.value}} /><//>
      </div>
      <div class="grid-2">
        <${w} label="Title"><${Q} value=${l.value.title} onInput=${(b)=>l.value={...l.value,title:b.target.value}} /><//>
        <${w} label="Provider"><${Q} value=${l.value.provider} onInput=${(b)=>l.value={...l.value,provider:b.target.value}} /><//>
      </div>
      <div class="grid-2">
        <${w} label="Source reference"><${Q} value=${l.value.sourceRef} onInput=${(b)=>l.value={...l.value,sourceRef:b.target.value}} /><//>
        <${w} label="Feedback"><${Q} value=${l.value.feedback} onInput=${(b)=>l.value={...l.value,feedback:b.target.value}} /><//>
      </div>
      ${!o?n`<div>
        <span class="kicker">Component bands (0–9, half steps)</span>
        ${p?n`<p class="xs muted" style=${"margin:2px 0 6px"}>A full mock requires all five component bands — Listening, Academic Reading, Writing, Speaking, and Overall.</p>`:null}
        <div class="stack" style=${"gap:8px"}>
          ${u.map((b)=>{let X=l.value.scores[b.id]||{};return n`<div class="grid-3" key=${b.id} style=${"align-items:end;gap:8px"}>
              <${w} label=${b.label}><${Q} type="number" step="0.5" min="0" max="9" value=${vs(X.band,"")} onInput=${(Z)=>k(b.id,{band:Z.target.value})} /><//>
              ${b.raw?n`<${w} label="Raw correct"><${Q} type="number" min="0" value=${vs(X.rawCorrect,"")} onInput=${(Z)=>k(b.id,{rawCorrect:Z.target.value})} /><//>`:null}
              ${b.raw?n`<${w} label="Raw total"><${Q} type="number" min="1" value=${vs(X.rawTotal,"")} onInput=${(Z)=>k(b.id,{rawTotal:Z.target.value})} /><//>`:null}
            </div>`})}
        </div>
        ${!p&&y.length?n`<div style=${"margin-top:8px"}>
          <span class="kicker">Criteria (optional)</span>
          <div class="grid-2" style=${"margin-top:4px"}>
            ${y.map((b)=>n`<${w} label=${b.label} key=${b.value}><${Q} type="number" step="0.5" min="0" max="9" value=${vs((l.value.scores[v]?.criteria||{})[b.value],"")} onInput=${(X)=>V(v,b.value,X.target.value)} /><//>`)}
          </div>
        </div>`:null}
        ${i.length&&!o?n`<p class="error small" role="alert">${i.length} component${i.length===1?"":"s"} still need${i.length===1?"s":""} a band: ${i.map((b)=>b.label).join(", ")}.</p>`:null}
      </div>`:n`<div class="banner info">${z({name:"info",size:16})} Planned activities carry no bands; scores can be added when the activity is completed.</div>`}
    </div>`,footer:[x({variant:"ghost",children:"Cancel",onClick:()=>s.value=null}),x({variant:"primary",disabled:!W,children:$?"Record":"Save",onClick:F})]})}function w$(){let s=E("ielts-progress",async(c)=>{c.value={loading:!1,data:await L("/api/ielts/progress")}});if(s.value.loading)return J({lines:6});let a=s.value.data;return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS only</span><h1 style=${"font-size:24px"}>Band history</h1></div>
      <${M} variant="accent">IELTS 0–9 half bands</${M}></div>
    ${a.n===0?H({icon:"chart",title:"No assessments yet",body:"Band trends appear after your first logged assessment."}):n`<div class="grid-2">
      ${Object.entries(a.series).filter(([,c])=>c.length).map(([c,$])=>n`<${D}>
        <span class="kicker">${c}</span><h3>Band over time</h3>
        ${Za({series:[$.map((d)=>d.band)],labels:$.map((d)=>d.date.slice(5))})}
        <div class="xs muted">Latest: <b class="num">${$[$.length-1].band}</b> over ${$.length} assessments</div>
      <//>`)}
    </div>`}
  </div>`}var pc=(s,a)=>s===null||s===void 0?a:s;function P$(){let s=E("analytics-main",async(p)=>{let[u,y,i,o,W]=await Promise.all([L("/api/analytics/summary"),L("/api/analytics/trend"),L("/api/analytics/domains"),L("/api/analytics/weakness"),L("/api/analytics/pace")]);p.value={loading:!1,data:{summary:u,trend:y,domains:i,weakness:o,pace:W}}});if(s.value.loading)return J({lines:8});let{summary:a,trend:c,domains:$,weakness:d,pace:l}=s.value.data,v=a.attempts.total>0;return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Measured, honestly</span><h1 style=${"font-size:24px"}>Analytics</h1></div>
      <div class="actions"><${x} icon="clock" onClick=${()=>R("/analytics/mocks")}>Mocks & bands<//><${x} icon="list" onClick=${()=>R("/analytics/history")}>Attempt history<//></div></div>
    ${!v?n`<div class="banner info">${z({name:"info",size:16})} Accuracy and pace charts appear after your first 10 attempts — small samples mislead.</div>`:null}
    <div class="grid-4">
      <${A} label="Accuracy" value=${a.attempts.accuracy} unit="%" icon="target" delta=${"n = "+a.attempts.n} empty=${a.attempts.n===0} />
      <${A} label="Learning pace" value=${a.pace.learning.secondsPerQuestion} unit="s/q" icon="clock" delta=${"n = "+a.pace.learning.n} empty=${!a.pace.learning.n} />
      <${A} label="Active days" value=${a.streakDays} icon="calendar" />
      <${A} label="Coverage" value=${a.coverage.topicsPractised} unit=${"/ "+a.coverage.topicsTotal+" topics"} icon="layers" />
    </div>
    <div class="grid-2">
      <${D}><span class="kicker">Trend</span><h3>Accuracy over time</h3>
        ${c.series.length===0?H({icon:"chart",title:"No attempts yet"}):Za({series:[c.series.map((p)=>p.rolling7??p.accuracy??0)],labels:c.series.map((p)=>p.date.slice(5)),yMax:100})}
        <div class="xs muted">7-day rolling accuracy; each point carries its n.</div>
      <//>
      <${D}><span class="kicker">Domains</span><h3>Accuracy by area</h3>
        ${fs({values:$.domains.map((p)=>p.accuracy??0),labels:$.domains.map((p)=>p.domain.split(" ").map((u)=>u.slice(0,6)).join(" ")),color:2})}
        <div class="xs muted">${$.domains.map((p)=>p.subject+" · "+p.domain+": "+(p.accuracy===null?"—":p.accuracy+"%")+" (n="+p.attempts+")").join(" · ")}</div>
      <//>
    </div>
    <div class="grid-2">
      <${D}><span class="kicker">Weakness ranking</span><h3>Where to spend time</h3>
        ${d.weakness.length===0?H({title:"Nothing ranked yet",body:d.note}):n`<div class="stack" style=${"margin-top:8px;gap:6px"}>${d.weakness.slice(0,8).map((p)=>n`<div class="spread"><span class="small">${p.title}</span><span class="xs muted">${p.accuracy}% (n=${p.attempts}) · score ${p.score}</span></div>`)}</div>`}
        <div class="xs muted">${d.note}</div>
      <//>
      <${D}><span class="kicker">Pace</span><h3>Seconds per question</h3>
        ${fs({values:[l.distribution.under15,l.distribution.from15to30,l.distribution.from30to45,l.distribution.from45to60,l.distribution.over60],labels:["<15s","15–30","30–45","45–60",">60s"],color:3})}
        <div class="xs muted">n = ${l.n} timed attempts.</div>
      <//>
    </div>
  </div>`}var Us=T(null),uc=T(!1);function Sl({mocks:s,sources:a}){if(Us.value===null){let v=s.find((p)=>!p.total_score)||s[0];Us.value=v?{id:String(v.id),rwScore:v.rw_score??"",mathScore:v.math_score??"",source:v.source||"bluebook",notes:v.notes||""}:{id:"1",rwScore:"",mathScore:"",source:"bluebook",notes:""}}let c=Us,$=async()=>{uc.value=!0;try{await N("/api/mock",{id:Number(c.value.id),rwScore:Number(c.value.rwScore),mathScore:Number(c.value.mathScore),source:c.value.source,notes:c.value.notes}),Y("Checkpoint score recorded"),Us.value=null,C("analytics-mocks"),await aa()}catch{}uc.value=!1},d=String(c.value.rwScore)!==""&&String(c.value.mathScore)!=="",l=s.find((v)=>String(v.id)===c.value.id);return n`<${D}><div class="spread"><div><span class="kicker">Score entry</span><h3>Record a checkpoint score</h3></div>
      ${l?.source==="simulation"?n`<${M} variant="warning">non-adaptive simulation</${M}>`:null}</div>
    <p class="small muted">Official checkpoints are Bluebook; paper tests and Question Bank sessions are labeled as such. Section simulations are practice, not official — they are always labeled non-adaptive.</p>
    <div class="grid-3" style=${"margin-top:10px"}>
      <${r} options=${s.map((v)=>({value:String(v.id),label:`Test ${v.id} — Day ${v.planned_day}${v.total_score?" (scored)":""}`}))} value=${c.value.id}
        onChange=${(v)=>{let p=s.find((u)=>String(u.id)===v.target.value);c.value={id:v.target.value,rwScore:p?.rw_score??"",mathScore:p?.math_score??"",source:p?.source||"bluebook",notes:p?.notes||""}}} aria-label="Checkpoint test" />
      <${Q} type="number" min="200" max="800" placeholder="R&W (200–800)" value=${c.value.rwScore} onInput=${(v)=>c.value={...c.value,rwScore:v.target.value}} aria-label="R&W score" />
      <${Q} type="number" min="200" max="800" placeholder="Math (200–800)" value=${c.value.mathScore} onInput=${(v)=>c.value={...c.value,mathScore:v.target.value}} aria-label="Math score" />
      <${r} options=${a.map((v)=>({value:v.id,label:v.label}))} value=${c.value.source} onChange=${(v)=>c.value={...c.value,source:v.target.value}} aria-label="Score source" />
      <${Q} placeholder="Notes (optional)" value=${c.value.notes} onInput=${(v)=>c.value={...c.value,notes:v.target.value}} aria-label="Score notes" />
      <${x} variant="primary" icon="check" loading=${uc.value} disabled=${!d} onClick=${$}>${l?.total_score?"Replace score":"Record score"}</${x}>
    </div>
  <//>`}function S$(){let s=E("analytics-mocks",async(l)=>{let[v,p]=await Promise.all([L("/api/analytics/mocks"),L("/api/ielts/progress")]);l.value={loading:!1,data:{mocks:v,ielts:p}}});if(s.value.loading)return J({lines:6});let a=s.value.data.mocks.mocks,c=s.value.data.mocks.sources||[],$=s.value.data.ielts,d=(l)=>c.find((v)=>v.id===l)?.label||l||"—";return n`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Mocks & assessments</span></nav>
    <div class="page-head"><div><span class="kicker">Official checkpoints</span><h1 style=${"font-size:24px"}>Mock results</h1></div></div>
    <${Sl} mocks=${a} sources=${c} />
    <${D}><div class="spread"><div><span class="kicker">SAT scale</span><h3>Bluebook practice tests</h3></div><${M} variant="accent">Sections 200–800</${M}></div>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Test</th><th>Planned day</th><th>R&W</th><th>Math</th><th>Total</th><th>Source</th><th>Submitted</th></tr></thead><tbody>
        ${a.map((l)=>n`<tr><td>${l.id===1?"Bluebook 1":"Bluebook 2"}</td><td>Day ${l.planned_day} (${G(l.test_date)})</td>
          <td class="num">${pc(l.rw_score,"—")}</td><td class="num">${pc(l.math_score,"—")}</td><td class="num">${pc(l.total_score,"—")}</td>
          <td class="xs">${l.total_score?d(l.source):"—"}</td><td class="xs">${l.submitted_at?G(l.submitted_at):"—"}</td></tr>`)}
      </tbody></table></div>
    <//>
    <${D}><div class="spread"><div><span class="kicker">IELTS scale</span><h3>Assessment bands</h3></div><${M} variant="accent">0–9 half bands</${M}></div>
      ${$.n===0?H({title:"No IELTS assessments yet",action:x({children:"Open assessments",onClick:()=>R("/ielts/assessments")})}):n`<div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${Object.entries($.series).filter(([,l])=>l.length).map(([l,v])=>n`<div class="spread"><span class="small">${l}</span><span class="num"><b>${v[v.length-1].band}</b> <span class="xs muted">· ${v.length} assessments</span></span></div>`)}
        <${x} size="sm" onClick=${()=>R("/ielts/progress")}>Open band history<//>
      </div>`}
    <//>
  </div>`}var S=T({topic:"",mode:"",outcome:"",page:1,pageSize:25});function I$(){let s=()=>`history:${S.value.mode}:${S.value.outcome}:${S.value.page}:${S.value.pageSize}`,a=E(s(),async(l)=>{let v=new URLSearchParams;if(S.value.mode)v.set("mode",S.value.mode);if(S.value.outcome)v.set("outcome",S.value.outcome);v.set("page",String(S.value.page)),v.set("pageSize",String(S.value.pageSize)),l.value={loading:!1,data:await L("/api/analytics/history?"+v)}}),c=()=>C(s());if(a.value.loading)return J({lines:6});let $=a.value.data;return n`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Attempt history</span></nav>
    <div class="page-head"><div><span class="kicker">Append-only log</span><h1 style=${"font-size:24px"}>Attempt history</h1></div>
      <div class="actions"><${x} icon="download" onClick=${()=>{let l=[["id","date","question","topic","mode","selected","correct","seconds","confidence"]].concat($.items.map((v)=>[v.id,v.createdAt,v.stem.replace(/"/g,"'").slice(0,80),v.topicTitle,v.mode,v.selectedAnswer,v.correct?1:0,v.seconds,v.confidence||""]));Qa("rainforce-attempt-history.csv",l.map((v)=>v.map((p)=>`"${p}"`).join(",")).join(`
`),"text/csv"),Y("CSV downloaded")}}>Export CSV (page)<//></div></div>
    <div class="row" style=${"gap:12px"}>
      <${r} options=${[{value:"",label:"Any mode"},{value:"learning",label:"Learning"},{value:"exam",label:"Exam"}]} value=${S.value.mode}
        onChange=${(l)=>{S.value={...S.value,mode:l.target.value,page:1},c()}} aria-label="Mode filter" />
      <${r} options=${[{value:"",label:"Any outcome"},{value:"correct",label:"Correct"},{value:"wrong",label:"Wrong"}]} value=${S.value.outcome}
        onChange=${(l)=>{S.value={...S.value,outcome:l.target.value,page:1},c()}} aria-label="Outcome filter" />
    </div>
    ${$.total===0?H({title:"No attempts match"}):n`
    <${ia} columns=${[{key:"createdAt",title:"Date",render:(l)=>G(l.createdAt)},{key:"stem",title:"Question",render:(l)=>n`<span class="small">${l.stem.slice(0,70)}…</span>`},{key:"topicTitle",title:"Topic"},{key:"mode",title:"Mode",render:(l)=>M({children:l.mode})},{key:"correct",title:"Result",render:(l)=>M({variant:l.correct?"success":"danger",children:l.correct?"correct":"wrong"})},{key:"confidence",title:"Confidence"},{key:"seconds",title:"Time",render:(l)=>n`<span class="num xs">${l.seconds}s</span>`}]} rows=${$.items} rowKey="id" />
    <${$s} page=${$.page} pages=${$.pages} total=${$.total} onPage=${(l)=>{S.value={...S.value,page:l},c()}} />`}
  </div>`}var g$=(s)=>{let a=String(f.value?.campaignStart||"2026-12-19"),c=new Date(`${a}T00:00:00Z`);return new Date(c.getTime()+(s-1)*86400000).toISOString().slice(0,10)};function B$(){let s=e("/api/ledger");if(s.value.loading)return J({lines:8});if(s.value.error)return H({title:"Ledger unavailable",body:s.value.error,action:x({children:"Retry",onClick:()=>C("api:/api/ledger")})});let a=s.value.data||{},c=a.mark||{},$=a.trajectory||{},d=a.riskOff||{anyFired:!1,triggers:[]},l=a.queue||{openTribunal:0,dueTopics:0,vocabDue:0},v=$.projection||null,p=$.points||[],u=a.history||[];return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Ledger · day ${a.day} of 19</span><h1 style=${"font-size:24px"}>Daily mark & trajectory</h1>
        <p class="muted small" style=${"max-width:640px"}>The mark is computed from recorded evidence, never self-declared. Trajectory is baseline-anchored and labeled projected; risk-off triggers are policy data evaluated against the evidence.</p></div>
      <div class="actions"><${x} icon="chart" onClick=${()=>R("/verdict")}>Verdict<//></div>
    </div>

    <div class="grid-2" style=${"align-items:start"}>
      <${D}><span class="kicker">Today's mark · ${G(g$(a.day))}</span><h3>Day ${a.day}</h3>
        <${a$} mark=${c} />
      <//>
      <${D}><span class="kicker">Trajectory vs goal</span><h3>Baseline-anchored, projected-labeled</h3>
        ${p.length?n`
          ${Za({series:[p.map((y)=>y.total)],labels:p.map((y)=>"d"+y.day),yMax:$.target||void 0})}
          <div class="xs muted" style=${"margin-top:6px"}>${p.map((y)=>`${y.kind} d${y.day}: ${y.total}${y.source?" ("+y.source+")":""}`).join(" · ")} — each point is one measurement (n=1)</div>`:n`<div class="banner info">${z({name:"info",size:16})} No recorded measurements yet — the trajectory starts at the baseline or the first gate.</div>`}
        <div class="stack" style=${"margin-top:12px;gap:6px"}>
          <div class="spread"><span class="small">Target</span><b class="num">${$.target||"—"}</b></div>
          <div class="spread"><span class="small">Acceptable</span><b class="num">${$.acceptable||"—"}</b></div>
          <div class="spread"><span class="small">Projection (n=${v?.n??0})</span>
            <b class="num">${v?v.projected:"—"}</b></div>
          ${v?n`<div class="xs muted">${v.label}${v.band?" ±"+v.band:""}</div>`:null}
          ${$.gap!==null&&$.gap!==void 0?n`<div class="spread"><span class="small">Gap to target</span><b class="num">${$.gap>0?"+":""}${$.gap}</b></div>`:null}
          ${$.requiredPerDay!==null&&$.requiredPerDay!==void 0?n`<div class="spread"><span class="small">Required gain/day (remaining days)</span><b class="num">${$.requiredPerDay}</b></div>`:null}
          ${$.onPace!==null&&$.onPace!==void 0?n`<div class="row" style=${"margin-top:6px"}>${$.onPace?M({variant:"success",children:"on pace"}):M({variant:"warning",children:"behind pace"})}</div>`:null}
        </div>
      <//>
    </div>

    <${D}><span class="kicker">Progress signals</span><h3>${d.anyFired?"A progress signal is present":"No progress signals"}</h3>
      <div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${(d.triggers||[]).map((y)=>n`<div class="task-row" key=${y.id}>
          <div style=${"flex:1"}>
            <div class="task-title">${y.label} ${y.fired?M({variant:"warning",children:"fired"}):M({children:"ok"})}</div>
            <div class="xs muted">${y.detail}</div>
            <div class="xs muted">threshold: ${y.threshold} · n=${y.n}</div>
          </div>
        </div>`)}
      </div>
      <p class="small muted" style=${"margin-top:8px"}>These signals are for reflection only. They never change the fixed campaign schedule or move missed work.</p>
    <//>

    <${D}><span class="kicker">Queue health</span><h3>Due work (with n)</h3>
      <div class="row" style=${"gap:16px;margin-top:8px;flex-wrap:wrap"}>
        <div><span class="kicker">Open deviations</span><div class="small">${l.openTribunal??0}</div></div>
        <div><span class="kicker">Due topic reviews</span><div class="small">${l.dueTopics??0}</div></div>
        <div><span class="kicker">Due vocabulary</span><div class="small">${l.vocabDue??0}</div></div>
      </div>
    <//>

    ${u.length?n`<${D}><span class="kicker">Mark history</span><h3>Every recorded day</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Day</th><th>Date</th><th>Minutes (actual/planned)</th><th>Hard</th><th>Accuracy (n)</th><th>Sleep</th></tr></thead>
        <tbody>${u.map((y)=>n`<tr key=${y.day}>
          <td class="num">${y.day}</td><td>${G(g$(y.day))}</td>
          <td class="num">${y.minutesActual??0}/${y.minutesPlanned??"—"}</td>
          <td class="num">${y.items?.hard??0}</td>
          <td class="num">${y.items?.accuracy!==null&&y.items?.accuracy!==void 0?y.items.accuracy+"% (n="+y.items.answers+")":"—"}</td>
          <td class="num">${y.vocabulary?.sleepHours??"—"}</td>
        </tr>`)}</tbody></table></div>
    <//>`:n`<${D}><span class="kicker">Mark history</span><h3>Every recorded day</h3>
      <p class="small muted">No days have recorded evidence yet. The history fills as the evidence stream grows.</p><//>`}
  </div>`}var Il={"carry-forward":"success",rest:"accent","re-plan":"warning",insufficient:"danger"},qs=T(!1),ds=T({loading:!0,data:null,error:null}),h$=!1,ic=async()=>{ds.value={loading:!0,data:null,error:null};try{let s=await L("/api/verdict");ds.value={loading:!1,data:s,error:null}}catch(s){if(s?.status===404)ds.value={loading:!1,data:null,error:"none"};else ds.value={loading:!1,data:null,error:s?.message||"Failed to load"}}};function f$(){let s=ds;if(!h$)h$=!0,ic();let a=async(o)=>{qs.value=!0;try{await N("/api/verdict",o?{manual:!0}:{}),Y(o?"Early (manual) verdict recorded":"Verdict recorded"),await ic()}catch(W){if(W?.status===409)Y(W.message||"The verdict closes the campaign — use the manual option to produce it early.","err")}finally{qs.value=!1}};if(s.value.loading)return J({lines:8});if(s.value.error&&s.value.error!=="none")return H({title:"Verdict unavailable",body:s.value.error,action:x({children:"Retry",onClick:()=>{ic()}})});if(!s.value.data)return n`<div class="stack" style=${"gap:24px"}>
      <div class="page-head"><div><span class="kicker">Verdict · NL7</span><h1 style=${"font-size:24px"}>Campaign verdict</h1>
        <p class="muted small" style=${"max-width:640px"}>The verdict assembles from evidence only: baseline → gates → trajectory → clear-rate → capacity → IELTS coverage → honest projection → cycle decision. It is immutable once produced.</p></div></div>
      <${D}><span class="kicker">Not yet produced</span><h3>Close the campaign with a verdict</h3>
        <p class="small muted">The verdict is normally produced on the final campaign day. Producing it early is a manual decision — an early verdict is recorded and labeled as such.</p>
        <div class="row" style=${"margin-top:10px;gap:10px"}>
          <${x} variant="primary" icon="chart" loading=${qs.value} onClick=${()=>a(!1)}>Produce verdict now<//>
          <${x} icon="clock" loading=${qs.value} onClick=${()=>a(!0)}>Produce early (manual)<//>
          <${x} icon="book" onClick=${()=>R("/ledger")}>Open the ledger<//>
        </div>
      <//>
    </div>`;let c=s.value.data.verdict,$=c.payload,d=()=>Qa(`rainforce-verdict-day${$.day}.json`,JSON.stringify({id:c.id,createdAt:c.createdAt,...$},null,2)),l=$.gates?.runs||[],v=$.trajectory||{},p=v.projection||null,u=$.capacity||{},y=$.ielts||{},i=$.clearRate||{};return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Verdict · day ${$.day} · recorded ${G(String(c.createdAt))}${c.manual?" · manual":""}</span><h1 style=${"font-size:24px"}>Campaign verdict${c.manual?" (early, manual)":""}</h1>
        <p class="muted small" style=${"max-width:640px"}>Immutable record ${c.id}. Every figure below is computed from recorded evidence; projections are labeled as projections.</p></div>
      <div class="actions">
        <${x} icon="download" onClick=${d}>Export JSON<//>
        <${x} icon="book" onClick=${()=>window.print()}>Print<//>
      </div>
    </div>

    <div class="grid-3">
      <${D}><span class="kicker">Cycle decision</span>
        <h3>${M({variant:Il[$.decision?.outcome]||"",children:$.decision?.outcome||"—"})}</h3>
        <p class="small">${$.decision?.rationale||""}</p>
      <//>
      <${D}><span class="kicker">Projection (n=${p?.n??0})</span>
        <b class="num" style=${"font-size:24px"}>${p?p.projected:"—"}</b>
        ${p?n`<div class="xs muted">${p.label}${p.band?" ±"+p.band:""}</div>`:null}
      <//>
      <${D}><span class="kicker">Baseline</span>
        ${$.baseline?n`<b class="num" style=${"font-size:24px"}>${$.baseline.total}</b>
          <div class="xs muted">${$.baseline.rw}R + ${$.baseline.math}M · ${$.baseline.source||"unlabeled"} · ${$.baseline.at||"date unknown"}</div>`:n`<${M} variant="warning">no baseline recorded<//>`}
      <//>
    </div>

    <${D}><span class="kicker">Trajectory vs goal</span><h3>Baseline-anchored; each point is one measurement</h3>
      ${v.points?.length?n`
        ${Za({series:[v.points.map((o)=>o.total)],labels:v.points.map((o)=>"d"+o.day),yMax:$.campaign?.targetTotal||void 0})}
        <div class="xs muted" style=${"margin-top:6px"}>${v.points.map((o)=>`${o.kind} d${o.day}: ${o.total}${o.source?" ("+o.source+")":""}`).join(" · ")}</div>`:n`<div class="banner info">${z({name:"info",size:16})} No recorded measurements — the trajectory is unanchored.</div>`}
      <div class="row" style=${"gap:16px;margin-top:10px;flex-wrap:wrap"}>
        <div><span class="kicker">Target</span><div class="small">${$.campaign?.targetTotal??"—"}</div></div>
        <div><span class="kicker">Acceptable</span><div class="small">${$.campaign?.acceptableTotal??"—"}</div></div>
        <div><span class="kicker">Gap</span><div class="small">${v.gap!==null&&v.gap!==void 0?v.gap:"—"}</div></div>
        <div><span class="kicker">On pace</span><div class="small">${v.onPace===null||v.onPace===void 0?"—":v.onPace?"yes":"no"}</div></div>
        <div><span class="kicker">Required/day</span><div class="small">${v.requiredPerDay??"—"}</div></div>
      </div>
    <//>

    <${D}><span class="kicker">Checkpoints (n=${l.length})</span><h3>Recorded checkpoint evidence</h3>
      <p class="xs muted">Scores and bands inform progress review only; the fixed campaign does not change.</p>
      ${l.length===0?n`<p class="small muted">No gate scores were recorded — every figure below is uncalibrated.</p>`:n`
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Day</th><th>Kind</th><th>Total</th><th>R+W</th><th>Math</th><th>Band</th><th>Source</th></tr></thead>
        <tbody>${l.map((o)=>n`<tr key=${o.day+":"+o.recordedAt}>
          <td class="num">${o.day}</td><td>${o.kind}</td><td class="num">${o.total??"—"}</td><td class="num">${o.rw??"—"}</td><td class="num">${o.math??"—"}</td>
          <td>${o.band?M({children:o.band}):"—"}</td><td>${o.source||"—"}</td>
        </tr>`)}</tbody></table></div>`}
    <//>

    <div class="grid-2" style=${"align-items:start"}>
      <${D}><span class="kicker">Deviation clear-rate</span><h3>Exit-rule closures</h3>
        <div class="spread"><b class="num">${i.rate!==null&&i.rate!==void 0?i.rate+"%":"—"}</b><span class="small muted">${i.closed??0} closed of ${i.opened??0} opened</span></div>
        ${i.opened?n`<${h} value=${i.rate??0} max=${100} variant=${(i.rate??0)>=60?"success":""} />`:null}
        <p class="xs muted" style=${"margin-top:6px"}>${i.note||""}</p>
      <//>
      <${D}><span class="kicker">Capacity reality</span><h3>Planned vs measured minutes</h3>
        <div class="spread"><b class="num">${u.actualMinutes??0} / ${u.plannedMinutes??0}</b><span class="small muted">${u.completionRatio!==null&&u.completionRatio!==void 0?u.completionRatio+"%":"—"}</span></div>
        <${h} value=${u.completionRatio??0} max=${100} variant=${(u.completionRatio??0)>=80?"success":"warning"} />
        <p class="xs muted" style=${"margin-top:6px"}>${u.note||""}</p>
      <//>
    </div>

    <${D}><span class="kicker">IELTS byproduct coverage</span><h3>Fixed missions + scored assessments</h3>
      <div class="row" style=${"gap:16px;margin-top:8px;flex-wrap:wrap"}>
        <div><span class="kicker">Missions done</span><div class="small">${y.missionsDone??0} / ${y.missionsTotal??0}</div></div>
        <div><span class="kicker">Assessments</span><div class="small">${y.assessmentsTotal??0}</div></div>
        <div><span class="kicker">Full mocks</span><div class="small">${y.fullMocks??0} complete${y.partialFullMocks?" · "+y.partialFullMocks+" incomplete":""}</div></div>
      </div>
      <p class="xs muted" style=${"margin-top:6px"}>${y.note||""}</p>
    <//>

    <${D}><span class="kicker">Honesty</span><h3>What this record does and does not claim</h3>
      <ul class="small muted" style=${"margin-top:8px"}>${($.honesty||[]).map((o)=>n`<li key=${o}>${o}</li>`)}</ul>
    <//>
  </div>`}var na={startDate:"2026-12-19",deadline:"2027-01-06",dailyTargetHours:8,targetTotal:1590,targetReadingWriting:790,targetMath:800,acceptableTotal:1580,stretchTotal:1600};var Ma=T(null),yc=T(!1),gl=()=>{let s=new Date;return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`};function m$(){let s=async()=>{let l=await(await fetch("/api/export")).text();Qa("rainforce-study-backup.json",l),Y("Backup v4 downloaded")},a=async(d)=>{let l=d.target.files?.[0];if(!l)return;try{let v=JSON.parse(await l.text()),p=Object.keys(v.tables||{});Ma.value={version:v.schemaVersion,tables:p,counts:p.map((u)=>`${u}: ${v.tables[u].length}`),parsed:v}}catch{Y("Not a valid Rainforce backup","err")}d.target.value=""},c=async()=>{if(!confirm("Importing replaces current progress with the backup's snapshot. Continue?"))return;yc.value=!0;try{let d=await N("/api/import",Ma.value.parsed);Y(d.message||"Backup restored"),Ma.value=null,await aa()}catch{}yc.value=!1},$=async()=>{let d=prompt("Type RESET STUDY PROGRESS to erase all study records:");if(d!=="RESET STUDY PROGRESS")return;await N("/api/reset",{confirm:d}),Y("Study progress reset"),await aa()};return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Data</span><h1 style=${"font-size:24px"}>Import, export, inspect</h1>
      <p class="muted small" style=${"max-width:640px"}>The only place study data is moved or erased. Imports replace progress with the backup's snapshot; the reset is the single destructive action and stays behind a typed confirmation.</p></div></div>
    <div class="grid-3">
      <${D}><span class="kicker">Backup</span><h3>Export (format v4)</h3>
        <p class="small muted">Full superset: SAT + IELTS records, sessions, SRS state, campaign.</p>
        <${x} variant="primary" icon="download" onClick=${s}>Download backup<//>
      <//>
      <${D}><span class="kicker">Restore</span><h3>Import (v1/v2/v3/v4)</h3>
        <p class="small muted">A preview summary appears before anything changes.</p>
        <label class="btn btn-subtle" style=${"cursor:pointer"}>${z({name:"upload",size:16})} Choose backup file<input type="file" accept=".json,application/json" style=${"display:none"} onChange=${a} /></label>
      <//>
      <${D}><span class="kicker">Inspection</span><h3>Integrity & counts</h3>
        <p class="small muted">Table counts, integrity check, schema and pack versions.</p>
        <${x} icon="database" onClick=${()=>R("/data/inspect")}>Open inspector<//>
      <//>
    </div>
    <div class="danger-zone">
      <span class="kicker" style=${"color:var(--danger)"}>Danger zone</span>
      <h3 style=${"margin-top:4px"}>Reset study progress</h3>
      <p class="small">Erases attempts, reviews, assessments, and task completion. Content stays. Requires the typed confirmation.</p>
      <${x} variant="danger" icon="trash" onClick=${$}>Reset study progress<//>
    </div>
    ${Ma.value?Hs({open:!0,title:"Import preview",onClose:()=>Ma.value=null,children:n`<div class="stack">
        <p class="small">Backup format v${Ma.value.version} · ${Ma.value.tables.length} tables</p>
        <ul class="small muted" style=${"max-height:220px;overflow:auto"}>${Ma.value.counts.map((d)=>n`<li>${d}</li>`)}</ul>
        <p class="xs muted">This replaces current progress with the snapshot above.</p>
      </div>`,footer:[x({variant:"ghost",children:"Cancel",onClick:()=>Ma.value=null}),x({variant:"primary",loading:yc.value,children:"Import backup",onClick:c})]}):null}
  </div>`}function r$(){let s=E("data-inspect",async(c)=>{c.value={loading:!1,data:await L("/api/data/inspect")}});if(s.value.loading)return J({lines:6});let a=s.value.data;return n`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/data">Data</a><span class="sep">/</span><span>Inspect</span></nav>
    <div class="page-head"><div><span class="kicker">Integrity</span><h1 style=${"font-size:24px"}>Database inspection</h1></div>
      <${M} variant=${a.integrity==="ok"?"success":"danger"}>integrity_check: ${a.integrity}<//></div>
    <div class="grid-4">
      <${A} label="Schema version" value=${a.schemaVersion} icon="database" />
      <${A} label="DB size" value=${(a.dbSizeBytes/1024).toFixed(1)} unit="KB" icon="database" />
      <${A} label="Vocabulary search" value=${a.ftsMode} icon="search" />
      <${A} label="Content packs" value=${Object.keys(a.packs).length} icon="layers" delta=${Object.entries(a.packs).map(([c,$])=>`${c} v${$}`).join(" · ")} />
    </div>
    <${D}><span class="kicker">Record counts</span><h3>Every table</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Table</th><th>Rows</th></tr></thead>
        <tbody>${Object.entries(a.counts).map(([c,$])=>n`<tr><td>${c}</td><td class="num">${$}</td></tr>`)}</tbody></table></div>
    <//>
  </div>`}var Ns=T(""),js=T("");function t$(){let s=E("resources",async(d)=>{d.value={loading:!1,data:await L("/api/resources")}});if(s.value.loading)return J({lines:5});let a=(s.value.data?.resources||[]).filter((d)=>(!Ns.value||(d.name+d.supports).toLowerCase().includes(Ns.value.toLowerCase()))&&(!js.value||d.kind===js.value)),c=[...new Set((s.value.data?.resources||[]).map((d)=>d.kind))],$={};for(let d of a)($[d.kind]||=[]).push(d);return n`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Curated</span><h1 style=${"font-size:24px"}>Resources</h1>
      <p class="muted small" style=${"max-width:640px"}>Official, partner, and tool links with their context. External links open in a new tab; Rainforce stays local.</p></div></div>
    <div class="row" style=${"gap:12px"}>
      <input class="input" style=${"max-width:320px"} placeholder="Search resources…" value=${Ns.value} onInput=${(d)=>Ns.value=d.target.value} aria-label="Search resources" />
      <select class="select" style=${"max-width:200px"} value=${js.value} onChange=${(d)=>js.value=d.target.value} aria-label="Kind filter">
        <option value="">All kinds</option>${c.map((d)=>n`<option value=${d}>${d}</option>`)}
      </select>
    </div>
    ${Object.entries($).map(([d,l])=>n`<section key=${d}>
      <div class="section-head"><h2>${d}</h2><span class="xs muted">${l.length} links</span></div>
      <div class="grid-2">${l.map((v)=>n`<a class="card card-pad" href=${v.url} target="_blank" rel="noopener noreferrer" style=${"text-decoration:none;color:inherit;display:block"}>
        <div class="spread"><b class="small">${v.name}</b>${v.recommended==="yes"?M({variant:"success",children:"recommended"}):null}</div>
        <p class="xs muted" style=${"margin:6px 0 0"}>${v.supports}</p>
        <div class="row xs muted" style=${"gap:10px"}><span>${v.access}</span><span>${v.kind}</span></div>
      </a>`)}</div>
    </section>`)}
    ${a.length===0?H({title:"No resources match"}):null}
  </div>`}var Ks=T(null);function Bl(){let s=E("campaign-baseline",async(u)=>{u.value={loading:!1,data:await L("/api/campaign/baseline")}});if(s.value.loading)return J({lines:4});if(s.value.error)return H({title:"Baseline unavailable",body:s.value.error});let a=s.value.data,c=a.baseline;if(Ks.value===null||Ks.value._b!==a)Ks.value={total:c?.total??"",rw:c?.rw??"",math:c?.math??"",source:c?.source||"bluebook",date:c?.at||gl(),_b:a};let $=Ks,d=async()=>{ya();let u=await fetch("/api/campaign/baseline",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({total:Number($.value.total),rw:Number($.value.rw),math:Number($.value.math),source:$.value.source,date:$.value.date})}),y=await u.json().catch(()=>({}));if(u.ok)ka(),Y("Baseline recorded"),C("campaign-baseline"),await aa();else ba(),Y(y.error||"Invalid baseline","err")},l=Number($.value?.rw||0)+Number($.value?.math||0)===Number($.value?.total||0),v=(u)=>(a.sources||[]).find((y)=>y.id===u)?.label||u,p=a.posture?.label==="realistic"?"success":a.posture?.label==="aggressive"?"warning":"danger";return n`<${D}><span class="kicker">Baseline · NL8</span><h3>Day-1 diagnostic</h3>
    <p class="small muted">A source-labeled starting point for progress context. It does not change the fixed daily work. Record a full-length diagnostic (or the timed simulation fallback, labeled non-adaptive); the test date is self-reported.</p>
    ${c?n`<div class="row" style=${"gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center"}>
      <${M} variant="accent">${c.total} · ${c.rw}R + ${c.math}M<//>
      <span class="small muted">${v(c.source)} · ${c.at||"date unknown"}</span>
      ${a.posture?n`<${M} variant=${p}>posture: ${a.posture.label}<//>`:null}
    </div>
    ${a.posture?n`<div class="xs muted" style=${"margin-top:6px"}>Gap ${a.posture.gap} points over ${a.posture.daysLeft} day${a.posture.daysLeft===1?"":"s"} ≈ ${a.posture.gapPerDay}/day.${a.posture.note?" "+a.posture.note:""}</div>`:null}`:n`<div class="banner info" style=${"margin-top:8px"}>${z({name:"info",size:16})} No baseline yet — the scheduled sequence is available; baseline evidence is optional.</div>`}
    <div class="grid-3" style=${"margin-top:10px"}>
      <${w} label="Total (400–1600)"><${Q} type="number" value=${$.value?.total} onInput=${(u)=>$.value={...$.value,total:u.target.value}} aria-label="Baseline total" /><//>
      <${w} label="R&W (200–800)" error=${l?void 0:"Section scores must add up to the total."}><${Q} type="number" value=${$.value?.rw} onInput=${(u)=>$.value={...$.value,rw:u.target.value}} aria-label="Baseline R&W" /><//>
      <${w} label="Math (200–800)"><${Q} type="number" value=${$.value?.math} onInput=${(u)=>$.value={...$.value,math:u.target.value}} aria-label="Baseline Math" /><//>
      <${w} label="Source"><${r} options=${(a.sources||[]).map((u)=>({value:u.id,label:u.label}))} value=${$.value?.source} onChange=${(u)=>$.value={...$.value,source:u.target.value}} aria-label="Baseline source" /><//>
      <${w} label="Test date (self-reported)"><${Q} type="date" value=${$.value?.date} onInput=${(u)=>$.value={...$.value,date:u.target.value}} aria-label="Baseline test date" /><//>
    </div>
    <${x} variant="primary" icon="check" disabled=${!l} onClick=${d}>${c?"Update baseline":"Record baseline"}<//>
  <//>`}function al(){let s=f.value;return n`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">System</span><h1 style=${"font-size:24px"}>Settings</h1></div></div>
    <${D}><span class="kicker">Fixed campaign</span><h3>The 19-day schedule and targets are locked</h3>
      <div class="grid-3" style=${"margin-top:10px"}>
        <div><span class="xs muted">Dates</span><div class="small">${na.startDate} – ${na.deadline}</div></div>
        <div><span class="xs muted">Daily capacity</span><div class="small">${na.dailyTargetHours} hours · ${na.dailyTargetHours*60} minutes</div></div>
        <div><span class="xs muted">SAT target</span><div class="small">${na.targetTotal} total · ${na.targetReadingWriting} R&W + ${na.targetMath} Math</div></div>
        <div><span class="xs muted">Score range</span><div class="small">${na.acceptableTotal} acceptable · ${na.stretchTotal} stretch</div></div>
        <div><span class="xs muted">SAT checkpoints</span><div class="small">Day 8 and Day 15</div></div>
        <div><span class="xs muted">IELTS full mock</span><div class="small">Day 12 · external practice</div></div>
      </div>
      <p class="xs muted" style=${"margin-top:12px"}>Missed work is marked on its scheduled day; it never shifts or blocks the next day.</p>
    <//>
    <${Bl} />
    <${D}><span class="kicker">Appearance</span><h3>Theme</h3>
      <div class="row" style=${"margin-top:10px"}>${["system","light","dark"].map((a)=>x({variant:s?.settings?.theme===a?"primary":"ghost",children:a,onClick:()=>Ys(a)}))}</div>
    <//>
    <${D}><span class="kicker">About</span><h3>Rainforce ${Ls}</h3>
      <div class="stack xs muted" style=${"gap:4px;margin-top:8px"}>
        <div>Private by default: loopback locally; hosted access requires a password; no telemetry.</div>
        <div>Database: rainforce.sqlite — schema version lives in the Inspect view (single source).</div>
        <div>Honest boundaries: original SAT-style items (not College Board); IELTS bands are manually assessed.</div>
      </div>
    <//>
  </div>`}var sl=[{path:"/plan",title:"Plan",group:"workspace",sub:"The 19-day campaign spine (read-only archive)"},{path:"/plan/day/:n",title:"Plan · Day",group:"workspace",sub:"Day detail"},{path:"/",title:"Mission Control",group:"workspace",sub:"The one next action"},{path:"/mission",title:"Mission Control",group:"workspace",sub:"Mission Control alias"},{path:"/overview",title:"Overview",group:"workspace",sub:"What do I do now"},{path:"/ledger",title:"Ledger",group:"workspace",sub:"Daily mark, trajectory, risk-off (NL5)"},{path:"/verdict",title:"Verdict",group:"workspace",sub:"The campaign's whole story (NL7)"},{path:"/sat",title:"SAT Workspace",group:"sat",sub:"Digital SAT position"},{path:"/sat/math",title:"SAT · Math",group:"sat",sub:"Math topics"},{path:"/sat/reading-writing",title:"SAT · Reading & Writing",group:"sat",sub:"R&W topics"},{path:"/sat/desmos",title:"SAT · Desmos mini-course",group:"sat",sub:"Calculator skills"},{path:"/sat/desmos/:id",title:"SAT · Desmos lesson",group:"sat",sub:"Lesson"},{path:"/sat/progress",title:"SAT Progress",group:"sat",sub:"SAT-only mastery map"},{path:"/sat/topic/:topicId/:page",title:"SAT · Topic lesson",group:"sat",sub:"Lesson + on-page completion"},{path:"/ielts/assessments",title:"IELTS · Assessments",group:"ielts",sub:"Band tracker"},{path:"/ielts/progress",title:"IELTS Progress",group:"ielts",sub:"Band history"},{path:"/ielts/mission/:id",title:"IELTS · Mission",group:"ielts",sub:"Fixed mission (server-minted id)"},{path:"/ielts",title:"IELTS Workspace",group:"ielts",sub:"IELTS Academic position"},{path:"/ielts/:module",title:"IELTS · Module",group:"ielts",sub:"Module lessons"},{path:"/practice/exam",title:"Examination Center",group:"shared",sub:"Timed module simulator"},{path:"/practice/session/:id",title:"Practice · Session",group:"shared",sub:"Resumable session"},{path:"/practice",title:"Practice",group:"shared",sub:"Question sets"},{path:"/revision/vocabulary",title:"Revision · Vocabulary",group:"shared",sub:"380-word deck"},{path:"/revision/mistakes",title:"Revision · Mistakes",group:"shared",sub:"Mistake library"},{path:"/revision",title:"Revision",group:"shared",sub:"Spaced repetition hub"},{path:"/review/deviations",title:"Review · Deviations",group:"shared",sub:"Blameless correction queue (exit rule)"},{path:"/gates/:day",title:"Checkpoint · Day",group:"shared",sub:"Checkpoint score and band context"},{path:"/analytics/mocks",title:"Analytics · Mocks",group:"shared",sub:"Checkpoints & bands"},{path:"/analytics/history",title:"Analytics · History",group:"shared",sub:"Attempt log"},{path:"/analytics",title:"Analytics",group:"shared",sub:"Performance, honestly"},{path:"/resources",title:"Resources",group:"shared",sub:"Curated links"},{path:"/data/inspect",title:"Data · Inspect",group:"system",sub:"Integrity & counts"},{path:"/data",title:"Data",group:"system",sub:"Import/export/inspect"},{path:"/settings",title:"Settings",group:"system",sub:"Campaign & appearance"}];var hl={"/plan":()=>M$(),"/plan/day/:n":({n:s})=>R$({n:s}),"/":()=>ac(),"/mission":()=>ac(),"/overview":()=>x$(),"/sat":()=>T$(),"/sat/math":()=>cc({subject:"math"}),"/sat/reading-writing":()=>cc({subject:"rw"}),"/sat/desmos":()=>z$(),"/sat/desmos/:id":({id:s})=>H$({id:s}),"/sat/progress":()=>X$(),"/sat/topic/:topicId/:page":({topicId:s,page:a})=>Z$({topicId:s,page:a}),"/ielts/assessments":()=>e$(),"/ielts/progress":()=>w$(),"/ielts/mission/:id":({id:s})=>E$({id:s}),"/ielts":()=>Q$(),"/ielts/:module":({module:s})=>F$({module:s}),"/practice/exam":()=>U$(),"/practice/session/:id":({id:s})=>A$({id:s}),"/practice":()=>V$(),"/revision/vocabulary":()=>j$(),"/revision/mistakes":()=>_$(),"/revision":()=>q$(),"/review/deviations":()=>C$(),"/gates/:day":({day:s})=>G$({day:s}),"/ledger":()=>B$(),"/verdict":()=>f$(),"/analytics/mocks":()=>S$(),"/analytics/history":()=>I$(),"/analytics":()=>P$(),"/resources":()=>t$(),"/data/inspect":()=>r$(),"/data":()=>m$(),"/settings":()=>al()};for(let s of sl){let a=hl[s.path];if(!a)throw Error(`Route registry entry ${s.path} has no render binding in entry.ts.`);n$(s.path,s.title,a,s.sub)}var kc=T(null);ca(()=>{let s=p$(m.value);if(!s){kc.value={title:"Rainforce",sub:"Page not found",content:fl()};return}if("redirect"in s){let $=s.redirect;queueMicrotask(()=>R($,!0));return}let{def:a,params:c}=s;kc.value={title:a.title,sub:a.sub,content:Va(a.render,c)},document.title=`${a.title} · Rainforce`});window.addEventListener("rf-refresh",()=>{aa()});function fl(){return n`<div class="empty"><b>404</b><p class="small muted">The link may be from an older release; the navigation has moved.</p><button class="btn btn-primary" onClick=${()=>R("/overview")}>Go to Overview</button></div>`}var ml=()=>Fa.value?n`<${k$} page=${kc.value} />`:n`<div style=${"display:grid;place-items:center;min-height:100vh"}><div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div></div>`;u$();b$();if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});aa().then(()=>{m.value=location.pathname});xs(n`<${ml} />`,document.getElementById("app"));
