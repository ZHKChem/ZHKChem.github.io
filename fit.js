/* Next Stop Science: every subject page fits on one screen (see fit.css). Source: _build/fit_screen.
   If the page already fits, nothing changes. If not, the richest arrangement that fits is used: columns, picture size, letter size, and how much text.
   "Show details" brings back the full scrolling page. If nothing readable fits (very small window, strong zoom), the page scrolls as before. */
(function(){
var D=document,R=D.documentElement,B=D.body,M=D.querySelector('main'),q=function(s,e){return (e||D).querySelector(s)},all=function(s,e){return [].slice.call((e||D).querySelectorAll(s))};
var KEY='nextStop.details',off=false;try{off=localStorage.getItem(KEY)==='1'}catch(e){}
var L=q('.labs,.geo,.worlds,.shelf,.spots,.city,.park ol,main>ol'),groups=all('.group'),park=q('.park'),space=!!q('main>header'),map=q('svg.map'),head=q('.banner .in,.scene .in,main>header'),foot=q('footer .in');
if(!M||!head||!foot||(!L&&!groups.length))return;
var shelf=!!q('.shelf'),kind=groups.length?'groups':L.matches('.worlds,.shelf')?'box':'cards',cards=kind==='groups'?all('.group .card'):[].slice.call(L.children),n=cards.length;
var square=kind==='groups'||space||!!park||!!L.matches('.spots'),items=[];
if(space)M.classList.add('fspace');
if(L){L.classList.add('fg');if(!park&&!space)L.parentNode.classList.add('fbox')}
if(groups.length){var w=D.createElement('div');w.className='fgs';M.insertBefore(w,groups[0]);groups.forEach(function(g){w.appendChild(g)})}
var add=function(l,c){l.forEach(function(e){e.classList.add(c)})};
cards.forEach(function(li){var a=q(':scope>a',li),b=a||li,p=null,x=null,nm;b.classList.add('fb');
 if(kind==='box'){if(li.matches('.world')){add(all('.wtop p',li),'f2');add(all('.wbody .minis',li),'f3');add(all('.wbody p:not(:last-child):not(.minis)',li),'f4')}else{add(all('.minis',li),'f3');add(all('p:not(.minis)',li),'f2')}items.push({b:b,n:q('h2',li)});return}
 if(square)b.classList.add('fq');
 p=space?q('.n',b):b.firstElementChild;p.classList.add('fp');
 if(space)x=q('.w',b);else if(a){x=D.createElement('span');x.className='fw';all(':scope>:not(.fp)',a).forEach(function(e){x.appendChild(e)});a.appendChild(x)}else x=q(':scope>div:not(.fp)',b);
 x.classList.add('fx');nm=q('h2,h3,strong',x)||q('b',x);nm.classList.add('fn');
 if(q('.q',x)){add(all('.q',x),'f2');add(all('.t',x),'f3')}else if(q('.topic',x)){add(all('.topic',x),'f2');add(all('p:not(.topic):not(.k)',x),'f3')}else add(all('.t',x),'f2');
 items.push({b:b,p:p,x:x,n:nm})});
var btn=D.createElement('button');btn.type='button';btn.className='fbtn';btn.hidden=true;head.appendChild(btn);
btn.onclick=function(){off=!off;try{off?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch(e){}fit();scrollTo(0,0);btn.focus()};
var sf=D.createElement('p'),cr=q('a',foot);sf.className='sfoot';sf.textContent='Games built by Claude, an AI model. \u00a9 2026 ZHK_NSK. ';if(cr)sf.appendChild(cr.cloneNode(true));foot.appendChild(sf);
var GR=q('.fgs')||L,set=function(k,v){(/^--(H|e|g|m|w)$/.test(k)?R:GR).style.setProperty(k,v)},fitAttr=function(v){v=v.trim();if(R.getAttribute('data-fit')!==v)R.setAttribute('data-fit',v)},ratio=map?map.viewBox.baseVal.width/map.viewBox.baseVal.height:1;
/* from the richest page to the shortest one; m = height of the map picture */
var S=kind==='box'?['','h4','h4 hb sf','h3 h4 hb sf','h2 h3 h4 hb sf']:['','hh','h3 hh','h3 hh hb sf','h2 h3 hh hb sf','h2 h3 hh hb sf tight','h2 h3 hh hb sf tight np'],ST=[];
if(map)[.46,.4,.34,.28,.23].forEach(function(m){ST.push({c:'',m:m})}),[.34,.28,.23,.18].forEach(function(m){ST.push({c:'h3',m:m})}),ST.push({c:'h3 nomap',m:0},{c:'h3 hb sf nomap',m:0},{c:'h2 h3 hb sf nomap',m:0,mini:1},{c:'h2 h3 hb sf nomap tight',m:0,mini:2},{c:'h2 h3 hb sf nomap tight np',m:0,mini:3});
else S.forEach(function(s,i){ST.push({c:s,m:0,mini:!s.indexOf('h2')?(kind==='box'?2:i-S.length+4):0})});
function test(st,W,H,g,small){
 var f=st.mini?[1.05,.95,.87,.8]:shelf?[1,.92,.85]:[1.35,1.2,1.08,1,.92],i,k,best=null;
 for(i=0;i<f.length&&!best;i++){k=f[i];var N=Math.round((st.mini?17.500:kind==='box'?23:20)*k*10)/10,X=Math.round((st.mini?15:15.200)*k*10)/10;
  if(k>1.1&&(shelf||R.clientHeight<700))continue;set('--n',N);set('--tx',X);
  var opts=[],lo=st.mini===2?(square?24:30):st.mini?(square?36:46):square?40:R.clientHeight<600?56:84;
  if(kind==='groups')[1,2,3,6].forEach(function(G){[1,3].forEach(function(cc){var hh=Math.round(N*1.35),w=(W-(G-1)*g*1.6)/G,h=((H-(6/G-1)*g)/(6/G)-hh-(3/cc-1)*g)/(3/cc);opts.push({G:G,cc:cc,hh:hh,w:(w-(cc-1)*g)/cc,h:h})})});
  else for(var c=1;c<=Math.min(n,9);c++){var r=Math.ceil(n/c);opts.push({c:c,r:r,w:(W-(c-1)*g)/c,h:(H-(r-1)*g)/r})}
  opts.forEach(function(o){var cap=kind==='box'?(shelf?190:430):square?230:430;o.h=Math.floor(Math.min(o.h,cap));if(o.w<92||o.h<(st.mini===3?28:st.mini?40:58)||o.w/o.h>(st.mini?9:7))return;
   (kind==='box'?['box']:st.mini===3?['names']:['top','side']).forEach(function(t){
    if(t==='side'&&(o.w<(st.mini?130:210)||(st.mini&&!square)))return;if(t==='top'&&o.h<N+(st.mini?0:X)+lo)return;
    put(o,t,st,0);var P=0,j,it,ih=o.h-(st.mini===3?2:4),max=0;
    if(t==='side'){P=square?Math.min(ih-10,o.w*.3,130):Math.min(o.w*.42,ih*1.9);if(P<(st.mini?26:square?44:96))return;set('--p',Math.floor(P)+'px')}
    for(j=0;j<n;j++){it=items[j];if(it.n.scrollWidth>it.n.clientWidth+1)return;if(kind==='box'){if(it.b.scrollHeight>it.b.clientHeight+1||it.b.scrollWidth>it.b.clientWidth+1)return}else max=Math.max(max,it.x.offsetHeight)}
    if((t==='side'||t==='names')&&max>ih)return;
    if(t==='top'){P=ih-max-(square?X*.4:0);if(square)P=Math.min(P,o.w*.6,150);if(P<lo)return}
    var pw=square?P:t==='top'?o.w:P,ph=t==='top'?P:square?P:ih,as=pw/ph,sc=kind==='box'||t==='names'?-Math.abs(Math.log(o.w/o.h/(t==='names'?3:1.7))):Math.min(pw*ph,9e4)*(as>3.4?3.4/as:as<1?as:1);
    if(square&&t==='side')sc*=1.8;if(o.c)sc*=sc>0?1-.05*(o.c*o.r-n):1+.12*(o.c*o.r-n);
    if(!best||sc>best.sc)best={o:o,t:t,P:Math.floor(P),sc:sc,N:N,X:X}})})}
 return best}
function put(o,t,st,P){fitAttr('on cards '+t+' '+st.c+(P?'':' try'));set('--h',o.h+'px');
 if(o.G){set('--G',o.G);set('--cc',o.cc);set('--hh',o.hh+'px')}else{set('--c2',o.c*2);var rest=n-(o.r-1)*o.c;cards.forEach(function(li,i){rest<o.c&&i===n-rest?li.style.setProperty('grid-column-start',1+o.c-rest,'important'):li.style.removeProperty('grid-column-start')})}
 set('--p',P+'px')}
function clear(){R.removeAttribute('data-fit');cards.forEach(function(li){li.style.removeProperty('grid-column-start')})}
function label(){btn.textContent=off?'Fit on one screen':'Show details'}
function mapFit(){ /* the park map with its labels */
 var F=['','hb','hb sf'],i;for(i=0;i<F.length;i++){fitAttr('on map '+F[i]);set('--w','100px');var box=park.parentNode,cs=getComputedStyle(box),w=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),h=box.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),W=Math.floor(Math.min(w,h*2.4,1700));if(W<900)continue;set('--w',W+'px');
  var pr=park.getBoundingClientRect(),rs=items.map(function(it){return it.b.getBoundingClientRect()}),ok=rs.every(function(r,a){return r.bottom<=pr.bottom-1&&items[a].n.scrollWidth<=items[a].n.clientWidth+1&&rs.every(function(s,b){return a===b||r.right<=s.left||s.right<=r.left||r.bottom<=s.top||s.bottom<=r.top})});
  if(ok&&R.scrollHeight<=R.clientHeight+1)return true}
 return false}
/* the drawings are taken out while sizes are tried: then it is fast */
function fit(){var t0=performance.now(),box=all('#defs,svg.fp,.fp svg').map(function(e){var f=D.createDocumentFragment();while(e.firstChild)f.appendChild(e.firstChild);return[e,f]});try{fit1()}finally{box.forEach(function(b){b[0].appendChild(b[1])})}R.dataset.fitms=Math.round(performance.now()-t0)}
function fit1(){
 clear();btn.hidden=true;var W=R.clientWidth,H=R.clientHeight,z=parseFloat(M.style.zoom||1)*parseFloat(B.style.zoom||1);
 if(W<300||H<260||z>1.01||R.classList.contains('sp')||R.scrollHeight<=H+1)return;
 if(off){label();btn.hidden=false;return}
 label();btn.hidden=false;set('--H',(devicePixelRatio%1?H-1:H)+'px')/* 125% Windows scaling: half a pixel too much would show a scroll bar */;set('--e',(W<760?12:W<1200?20:28)+'px');var g=W<500||H<480?6:H<760?10:14;set('--g',g+'px');
 if(park&&!B.classList.contains('aslist')&&mapFit()){btn.hidden=!/hb/.test(R.getAttribute('data-fit'));return}
 for(var i=0;i<ST.length;i++){var st=ST[i];btn.hidden=!st.c;
  if(st.m){var m=Math.floor(Math.min(H*st.m,(Math.min(W,space?1500:1840)-60)/ratio));if(m<100)continue;set('--m',m+'px')}
  fitAttr('on cards top try '+st.c);set('--h','10px');
  var box=kind==='groups'?q('.fgs'):L,cs=getComputedStyle(box),w=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),h=box.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  if(h<60)continue;var b=test(st,w,h,g);if(!b)continue;
  set('--n',b.N);set('--tx',b.X);put(b.o,b.t,st,b.P||1);if(R.scrollHeight<=H+1&&R.scrollWidth<=R.clientWidth)return}
 clear();btn.hidden=true}
var t=0,again=function(){cancelAnimationFrame(t);t=requestAnimationFrame(function(){all('.labs .s').forEach(function(s){s.classList.toggle('fo',s.textContent==='Open')});fit()})};
all('.labs .s').forEach(function(s){s.classList.toggle('fo',s.textContent==='Open')});
fit();addEventListener('resize',again);addEventListener('load',again);addEventListener('pageshow',function(e){if(e.persisted)again()});
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(again);
var o=new MutationObserver(again);o.observe(R,{attributes:true,attributeFilter:['class']});o.observe(B,{attributes:true,attributeFilter:['class','style']});o.observe(M,{attributes:true,attributeFilter:['style']});
})();