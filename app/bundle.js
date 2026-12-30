(()=>{var Me=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var A_=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function I_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function C_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dg(){let s=Kr("canvas");return s.style.display="block",s}function no(...s){let e="THREE."+s.shift();Jr?Jr("log",e,...s):console.log(e,...s)}function hg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ae(...s){s=hg(s);let e="THREE."+s.shift();if(Jr)Jr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Oe(...s){s=hg(s);let e="THREE."+s.shift();if(Jr)Jr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function rr(...s){let e=s.join(" ");e in qp||(qp[e]=!0,Ae(...s))}function fg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function pi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Ue(s,e,t){return Math.max(e,Math.min(t,s))}function kh(s,e){return(s%e+e)%e}function R_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function P_(s,e,t){return s!==e?(t-s)/(e-s):0}function eo(s,e,t){return(1-t)*s+t*e}function L_(s,e,t,n){return eo(s,e,1-Math.exp(-t*n))}function B_(s,e=1){return e-Math.abs(kh(s,e*2)-e)}function N_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function D_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function F_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function O_(s,e){return s+Math.random()*(e-s)}function k_(s){return s*(.5-Math.random())}function U_(s){s!==void 0&&(Xp=s);let e=Xp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z_(s){return s*$r}function V_(s){return s*ur}function H_(s){return(s&s-1)===0&&s!==0}function G_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function W_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function q_(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*u,o*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function X_(){let s={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(i.r=jr(i.r),i.g=jr(i.g),i.b=jr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===os?to:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return rr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return rr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Rn]:{primaries:e,whitePoint:n,transfer:to,toXYZ:jp,fromXYZ:Yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:at,toXYZ:jp,fromXYZ:Yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),s}function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function jr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Cd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}function Ld(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function zd(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Qs.fromArray(s,r);let o=i.x*Math.abs(Qs.x)+i.y*Math.abs(Qs.y)+i.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),u=n.dot(Qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function ax(s,e,t,n,i,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Mn,o),l===null)return null;wl.copy(o),wl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:s}}function Al(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Sl),s.getVertexPosition(l,Ml),s.getVertexPosition(c,El);let u=ax(s,e,t,n,Sl,Ml,El,am);if(u){let d=new I;tn.getBarycoord(am,Sl,Ml,El,d),i&&(u.uv=tn.getInterpolatedAttribute(i,o,l,c,d,new be)),r&&(u.uv1=tn.getInterpolatedAttribute(r,o,l,c,d,new be)),a&&(u.normal=tn.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};tn.getNormal(Sl,Ml,El,h.normal),u.face=h,u.barycoord=d}return u}function Zd(s,e){return s-e}function fx(s,e){return s.z-e.z}function px(s,e){return e.z-s.z}function xx(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function ir(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}function Nl(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(rc.fromBufferAttribute(o,i),ac.fromBufferAttribute(o,r),t.distanceSqToSegment(rc,ac,Jd,ym)>n)return;Jd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jd);if(!(c<e.near||c>e.far))return{distance:c,point:ym.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}function bm(s,e,t,n,i,r,a){let o=uh.distanceSqToPoint(s);if(o<t){let l=new I;uh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function mr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Sm(i))i.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Sm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Tn(s){let e={};for(let t=0;t<s.length;t++){let n=mr(s[t]);for(let i in n)e[i]=n[i]}return e}function Sm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function vx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Uh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}function zl(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Mx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Mm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Ex(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function Tx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return Cs;case"color":return mo;case"quaternion":return ss;case"bool":case"boolean":return ns;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Tx(s.type);if(s.times===void 0){let t=[],n=[];Ex(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function Em(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Rm(s,e){return s.distance-e.distance}function gh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)gh(r[a],e,t,!0)}}function Hh(s,e,t,n){let i=Ox(n);switch(t){case Nh:return s*e;case wc:return s*e/i.components*i.byteLength;case Ro:return s*e/i.components*i.byteLength;case Ds:return s*e*2/i.components*i.byteLength;case Ac:return s*e*2/i.components*i.byteLength;case Dh:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case Ic:return s*e*4/i.components*i.byteLength;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bo:case No:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Lc:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Pc:return Math.max(s,8)*Math.max(e,8)/2;case Bc:case Nc:case Fc:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Do:case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eu:case tu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nu:case iu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fo:case su:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ox(s){switch(s){case zn:case Rh:return{byteLength:1,components:1};case da:case Ph:case Ni:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case ri:case Mc:case In:return{byteLength:4,components:1};case Lh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Ls,_i,Lm,_h,Bm,Ao,Nm,ca,Mn,pn,Nt,Bi,ar,xh,vh,bh,Dm,Es,Fm,Om,km,Um,zm,Vm,Hm,Gm,ql,Xl,Wm,qm,Xm,$m,jm,Ym,Zm,Km,Jm,$l,jl,Yl,or,Zl,Kl,Jl,Ql,Sh,Qm,eg,xi,Mh,Eh,Th,Io,wh,Ah,Ih,ih,tg,Ch,Bs,fr,vc,bc,Co,$n,ni,Yr,Gt,Sc,pr,Wt,ua,vi,zn,Rh,Ph,da,Mc,ri,In,Ni,Ec,Tc,ha,Lh,Bh,Nh,Dh,Cn,Ii,Ns,wc,Ro,Ds,Ac,Ic,Po,Lo,Bo,No,Cc,Rc,Pc,Lc,Bc,Nc,Dc,Fc,Oc,Do,kc,Uc,zc,Vc,Hc,Gc,Wc,qc,Xc,$c,jc,Yc,Zc,Kc,Jc,Qc,eu,tu,nu,iu,Fo,su,lr,cr,Wl,sh,rh,ah,oh,ng,Fh,Oo,fa,ig,ru,sg,os,en,Rn,to,at,sr,lh,rg,ag,og,au,lg,cg,ou,ug,ec,Oh,ii,Zr,qp,Jr,pg,mi,xn,Xp,$r,ur,Ln,be,En,I,Ad,$p,ze,Id,jp,Yp,Xe,Pr,tc,$_,Qr,j_,Rd,nn,ht,nc,jn,io,ic,Se,Lr,ui,Y_,Z_,_s,hl,qn,Zp,Kp,Ji,ea,K_,Jp,Br,Wi,fl,qa,J_,Q_,Qp,em,tm,nm,ex,Nr,Pd,Rt,Sn,tx,ta,mg,xs,pl,_e,vn,so,di,qi,Bd,Xi,Dr,Fr,im,Nd,Dd,Fd,Od,kd,Ud,tn,ke,$i,hi,ml,Or,kr,Ur,vs,bs,Js,Xa,gl,yl,Qs,Yt,_l,nx,dt,ro,ao,kt,ix,$a,Vd,Kt,sx,ti,Hd,zr,Xn,ja,cn,It,na,An,ia,rx,On,ji,Gd,xl,Ss,Wd,vl,qd,si,fn,sm,er,bl,rm,Sl,Ml,El,Xd,Tl,am,wl,ot,Ya,om,lm,ox,cm,Il,$d,um,jd,oo,sa,Ki,dm,lx,lo,Ts,Vr,hm,Cl,fm,cx,Za,Ka,co,Yd,ux,dx,un,tr,hx,Rl,Qi,pm,sc,ch,Fn,mx,gx,yx,Pl,nr,Ja,mm,_x,Kd,bn,Ll,uo,ws,rc,ac,gm,Qa,Bl,Jd,ym,Ci,_m,xm,Ri,As,es,vm,uh,Dl,Fl,gi,ho,Is,ts,oc,fo,ra,Ol,kl,Qd,Ul,po,dr,aa,hr,gg,bx,Sx,Yn,lc,Ut,kn,cc,uc,Pi,dc,hc,fc,pc,Un,ns,mo,is,mc,ss,rs,Cs,go,Ai,gc,yg,Li,Yi,dh,oa,Hr,yc,yo,Rs,_o,eh,Tm,wm,xo,Vl,Hl,wi,vo,Ms,Am,Im,Zt,hh,bo,fh,So,Ps,ph,yi,Mo,as,th,Eo,Gr,Wr,_c,xc,zh,Ax,Vh,Ix,Cx,Rx,Px,Lx,Bx,Nx,mh,St,Lw,Cm,To,la,yh,Pm,Gl,qr,Xr,nh,Dx,Fx,Pn,wo,Gh=Me(()=>{Ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lm=0,_h=1,Bm=2,Ao=1,Nm=2,ca=3,Mn=0,pn=1,Nt=2,Bi=0,ar=1,xh=2,vh=3,bh=4,Dm=5,Es=100,Fm=101,Om=102,km=103,Um=104,zm=200,Vm=201,Hm=202,Gm=203,ql=204,Xl=205,Wm=206,qm=207,Xm=208,$m=209,jm=210,Ym=211,Zm=212,Km=213,Jm=214,$l=0,jl=1,Yl=2,or=3,Zl=4,Kl=5,Jl=6,Ql=7,Sh=0,Qm=1,eg=2,xi=0,Mh=1,Eh=2,Th=3,Io=4,wh=5,Ah=6,Ih=7,ih="attached",tg="detached",Ch=300,Bs=301,fr=302,vc=303,bc=304,Co=306,$n=1e3,ni=1001,Yr=1002,Gt=1003,Sc=1004,pr=1005,Wt=1006,ua=1007,vi=1008,zn=1009,Rh=1010,Ph=1011,da=1012,Mc=1013,ri=1014,In=1015,Ni=1016,Ec=1017,Tc=1018,ha=1020,Lh=35902,Bh=35899,Nh=1021,Dh=1022,Cn=1023,Ii=1026,Ns=1027,wc=1028,Ro=1029,Ds=1030,Ac=1031,Ic=1033,Po=33776,Lo=33777,Bo=33778,No=33779,Cc=35840,Rc=35841,Pc=35842,Lc=35843,Bc=36196,Nc=37492,Dc=37496,Fc=37488,Oc=37489,Do=37490,kc=37491,Uc=37808,zc=37809,Vc=37810,Hc=37811,Gc=37812,Wc=37813,qc=37814,Xc=37815,$c=37816,jc=37817,Yc=37818,Zc=37819,Kc=37820,Jc=37821,Qc=36492,eu=36494,tu=36495,nu=36283,iu=36284,Fo=36285,su=36286,lr=2300,cr=2301,Wl=2302,sh=2303,rh=2400,ah=2401,oh=2402,ng=2500,Fh=0,Oo=1,fa=2,ig=3200,ru=0,sg=1,os="",en="srgb",Rn="srgb-linear",to="linear",at="srgb",sr=7680,lh=519,rg=512,ag=513,og=514,au=515,lg=516,cg=517,ou=518,ug=519,ec=35044,Oh="300 es",ii=2e3,Zr=2001;qp={},Jr=null;pg={[$l]:jl,[Yl]:Jl,[Zl]:Ql,[or]:Kl,[jl]:$l,[Jl]:Yl,[Ql]:Zl,[Kl]:or},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xp=1234567,$r=Math.PI/180,ur=180/Math.PI;Ln={DEG2RAD:$r,RAD2DEG:ur,generateUUID:pi,clamp:Ue,euclideanModulo:kh,mapLinear:R_,inverseLerp:P_,lerp:eo,damp:L_,pingpong:B_,smoothstep:N_,smootherstep:D_,randInt:F_,randFloat:O_,randFloatSpread:k_,seededRandom:U_,degToRad:z_,radToDeg:V_,isPowerOfTwo:H_,ceilPowerOfTwo:G_,floorPowerOfTwo:W_,setQuaternionFromProperEuler:q_,normalize:ut,denormalize:fi},be=class s{static{s.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ue(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==f||u!==m){let g=l*h+c*f+u*m+d*y;g<0&&(h=-h,f=-f,m=-m,y=-y,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+y*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ue(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{static{s.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this.z=Ue(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this.z=Ue(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ue(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ad=new I,$p=new En,ze=class s{static{s.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],y=i[0],g=i[3],p=i[6],v=i[1],b=i[4],_=i[7],S=i[2],T=i[5],E=i[8];return r[0]=a*y+o*v+l*S,r[3]=a*g+o*b+l*T,r[6]=a*p+o*_+l*E,r[1]=c*y+u*v+d*S,r[4]=c*g+u*b+d*T,r[7]=c*p+u*_+d*E,r[2]=h*y+f*v+m*S,r[5]=h*g+f*b+m*T,r[8]=h*p+f*_+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=t*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(i*c-u*n)*y,e[2]=(o*n-i*a)*y,e[3]=h*y,e[4]=(u*t-i*l)*y,e[5]=(i*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Id.makeScale(e,t)),this}rotate(e){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Id.makeRotation(-e)),this}translate(e,t){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Id.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Id=new ze,jp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xe=X_();tc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=Kr("canvas")),Pr.width=e.width,Pr.height=e.height;let i=Pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$_=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Cd(i[a].image)):r.push(Cd(i[a]))}else r=Cd(i);n.url=r}return t||(e.images[this.uuid]=n),n}};j_=0,Rd=new I,nn=class s extends mi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ni,i=ni,r=Wt,a=vi,o=Cn,l=zn,c=s.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=pi(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Rd).x}get height(){return this.source.getSize(Rd).y}get depth(){return this.source.getSize(Rd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Ch;nn.DEFAULT_ANISOTROPY=1;ht=class s{static{s.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(f+1)/2,S=(p+1)/2,T=(u+h)/4,E=(d+y)/4,x=(m+g)/4;return b>_&&b>S?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=E/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=x/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=E/r,i=x/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this.z=Ue(this.z,e.z,t.z),this.w=Ue(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this.z=Ue(this.z,e,t),this.w=Ue(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},r=new nn(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},io=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ic=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Se=class s{static{s.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,u,d,h,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,d,h,f,m,y,g)}set(e,t,n,i,r,a,o,l,c,u,d,h,f,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,m=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,y=c*d;t[0]=h+y*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,m=o*u,y=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y_,e,Z_)}lookAt(e,t,n){let i=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),_s.crossVectors(n,qn),_s.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),_s.crossVectors(n,qn)),_s.normalize(),hl.crossVectors(qn,_s),i[0]=_s.x,i[4]=hl.x,i[8]=qn.x,i[1]=_s.y,i[5]=hl.y,i[9]=qn.y,i[2]=_s.z,i[6]=hl.z,i[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],y=n[6],g=n[10],p=n[14],v=n[3],b=n[7],_=n[11],S=n[15],T=i[0],E=i[4],x=i[8],w=i[12],A=i[1],R=i[5],L=i[9],D=i[13],O=i[2],P=i[6],F=i[10],V=i[14],j=i[3],ee=i[7],ie=i[11],ne=i[15];return r[0]=a*T+o*A+l*O+c*j,r[4]=a*E+o*R+l*P+c*ee,r[8]=a*x+o*L+l*F+c*ie,r[12]=a*w+o*D+l*V+c*ne,r[1]=u*T+d*A+h*O+f*j,r[5]=u*E+d*R+h*P+f*ee,r[9]=u*x+d*L+h*F+f*ie,r[13]=u*w+d*D+h*V+f*ne,r[2]=m*T+y*A+g*O+p*j,r[6]=m*E+y*R+g*P+p*ee,r[10]=m*x+y*L+g*F+p*ie,r[14]=m*w+y*D+g*V+p*ne,r[3]=v*T+b*A+_*O+S*j,r[7]=v*E+b*R+_*P+S*ee,r[11]=v*x+b*L+_*F+S*ie,r[15]=v*w+b*D+_*V+S*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15],v=l*f-c*h,b=o*f-c*d,_=o*h-l*d,S=a*f-c*u,T=a*h-l*u,E=a*d-o*u;return t*(y*v-g*b+p*_)-n*(m*v-g*S+p*T)+i*(m*b-y*S+p*E)-r*(m*_-y*T+g*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],v=t*o-n*a,b=t*l-i*a,_=t*c-r*a,S=n*l-i*o,T=n*c-r*o,E=i*c-r*l,x=u*y-d*m,w=u*g-h*m,A=u*p-f*m,R=d*g-h*y,L=d*p-f*y,D=h*p-f*g,O=v*D-b*L+_*R+S*A-T*w+E*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/O;return e[0]=(o*D-l*L+c*R)*P,e[1]=(i*L-n*D-r*R)*P,e[2]=(y*E-g*T+p*S)*P,e[3]=(h*T-d*E-f*S)*P,e[4]=(l*A-a*D-c*w)*P,e[5]=(t*D-i*A+r*w)*P,e[6]=(g*_-m*E-p*b)*P,e[7]=(u*E-h*_+f*b)*P,e[8]=(a*L-o*A+c*x)*P,e[9]=(n*A-t*L-r*x)*P,e[10]=(m*T-y*_+p*v)*P,e[11]=(d*_-u*T-f*v)*P,e[12]=(o*w-a*R-l*x)*P,e[13]=(t*R-n*w+i*x)*P,e[14]=(y*b-m*S-g*v)*P,e[15]=(u*S-d*b+h*v)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,y=a*u,g=a*d,p=o*d,v=l*c,b=l*u,_=l*d,S=n.x,T=n.y,E=n.z;return i[0]=(1-(y+p))*S,i[1]=(f+_)*S,i[2]=(m-b)*S,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(h+p))*T,i[6]=(g+v)*T,i[7]=0,i[8]=(m+b)*E,i[9]=(g-v)*E,i[10]=(1-(h+y))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Lr.set(i[0],i[1],i[2]).length(),o=Lr.set(i[4],i[5],i[6]).length(),l=Lr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,u=1/o,d=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,t.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ii,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ii,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===ii)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lr=new I,ui=new Se,Y_=new I(0,0,0),Z_=new I(1,1,1),_s=new I,hl=new I,qn=new I,Zp=new Se,Kp=new En,Ji=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},K_=0,Jp=new I,Br=new En,Wi=new Se,fl=new I,qa=new I,J_=new I,Q_=new En,Qp=new I(1,0,0),em=new I(0,1,0),tm=new I(0,0,1),nm={type:"added"},ex={type:"removed"},Nr={type:"childadded",child:null},Pd={type:"childremoved",child:null},Rt=class s extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new Ji,n=new En,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new ze}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(Qp,e)}rotateY(e){return this.rotateOnAxis(em,e)}rotateZ(e){return this.rotateOnAxis(tm,e)}translateOnAxis(e,t){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qp,e)}translateY(e){return this.translateOnAxis(em,e)}translateZ(e){return this.translateOnAxis(tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fl.copy(e):fl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(qa,fl,this.up):Wi.lookAt(fl,qa,this.up),this.quaternion.setFromRotationMatrix(Wi),i&&(Wi.extractRotation(i.matrixWorld),Br.setFromRotationMatrix(Wi),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nm),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ex),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nm),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,J_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,Q_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Rt.DEFAULT_UP=new I(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Sn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tx={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},pl={h:0,s:0,l:0};_e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=kh(e,1),t=Ue(t,0,1),n=Ue(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ld(a,r,e+1/3),this.g=Ld(a,r,e),this.b=Ld(a,r,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=mg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Xe.workingToColorSpace(vn.copy(this),e),Math.round(Ue(vn.r*255,0,255))*65536+Math.round(Ue(vn.g*255,0,255))*256+Math.round(Ue(vn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(vn.copy(this),t);let n=vn.r,i=vn.g,r=vn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=en){Xe.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,i=vn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(pl);let n=eo(xs.h,pl.h,t),i=eo(xs.s,pl.s,t),r=eo(xs.l,pl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new _e;_e.NAMES=mg;so=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new I,qi=new I,Bd=new I,Xi=new I,Dr=new I,Fr=new I,im=new I,Nd=new I,Dd=new I,Fd=new I,Od=new ht,kd=new ht,Ud=new ht,tn=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),di.subVectors(e,t),i.cross(di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){di.subVectors(i,t),qi.subVectors(n,t),Bd.subVectors(e,t);let a=di.dot(di),o=di.dot(qi),l=di.dot(Bd),c=qi.dot(qi),u=qi.dot(Bd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Od.setScalar(0),kd.setScalar(0),Ud.setScalar(0),Od.fromBufferAttribute(e,t),kd.fromBufferAttribute(e,n),Ud.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Od,r.x),a.addScaledVector(kd,r.y),a.addScaledVector(Ud,r.z),a}static isFrontFacing(e,t,n,i){return di.subVectors(n,t),qi.subVectors(e,t),di.cross(qi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),di.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Dr.subVectors(i,n),Fr.subVectors(r,n),Nd.subVectors(e,n);let l=Dr.dot(Nd),c=Fr.dot(Nd);if(l<=0&&c<=0)return t.copy(n);Dd.subVectors(e,i);let u=Dr.dot(Dd),d=Fr.dot(Dd);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Dr,a);Fd.subVectors(e,r);let f=Dr.dot(Fd),m=Fr.dot(Fd);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Fr,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return im.subVectors(r,i),o=(d-u)/(d-u+(f-m)),t.copy(i).addScaledVector(im,o);let p=1/(g+y+h);return a=y*p,o=h*p,t.copy(n).addScaledVector(Dr,a).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ke=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),gl.subVectors(this.max,Xa),Or.subVectors(e.a,Xa),kr.subVectors(e.b,Xa),Ur.subVectors(e.c,Xa),vs.subVectors(kr,Or),bs.subVectors(Ur,kr),Js.subVectors(Or,Ur);let t=[0,-vs.z,vs.y,0,-bs.z,bs.y,0,-Js.z,Js.y,vs.z,0,-vs.x,bs.z,0,-bs.x,Js.z,0,-Js.x,-vs.y,vs.x,0,-bs.y,bs.x,0,-Js.y,Js.x,0];return!zd(t,Or,kr,Ur,gl)||(t=[1,0,0,0,1,0,0,0,1],!zd(t,Or,kr,Ur,gl))?!1:(yl.crossVectors(vs,bs),t=[yl.x,yl.y,yl.z],zd(t,Or,kr,Ur,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new I,new I,new I,new I,new I,new I,new I,new I],hi=new I,ml=new ke,Or=new I,kr=new I,Ur=new I,vs=new I,bs=new I,Js=new I,Xa=new I,gl=new I,yl=new I,Qs=new I;Yt=new I,_l=new be,nx=0,dt=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ec&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}},ro=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ao=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},kt=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ix=new ke,$a=new I,Vd=new I,Kt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ix.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);let t=$a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($a,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(Vd)),this.expandByPoint($a.copy(e.center).sub(Vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sx=0,ti=new Se,Hd=new Rt,zr=new I,Xn=new ke,ja=new ke,cn=new I,It=class s extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I_(e)?ao:ro)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Hd.lookAt(e),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Xn.min,ja.min),Xn.expandByPoint(cn),cn.addVectors(Xn.max,ja.max),Xn.expandByPoint(cn)):(Xn.expandByPoint(ja.min),Xn.expandByPoint(ja.max))}Xn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)cn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)cn.fromBufferAttribute(o,c),l&&(zr.fromBufferAttribute(e,c),cn.add(zr)),i=Math.max(i,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new I,l[x]=new I;let c=new I,u=new I,d=new I,h=new be,f=new be,m=new be,y=new I,g=new I;function p(x,w,A){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,A),h.fromBufferAttribute(r,x),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,A),u.sub(c),d.sub(c),f.sub(h),m.sub(h);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(R),o[x].add(y),o[w].add(y),o[A].add(y),l[x].add(g),l[w].add(g),l[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let x=0,w=v.length;x<w;++x){let A=v[x],R=A.start,L=A.count;for(let D=R,O=R+L;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new I,_=new I,S=new I,T=new I;function E(x){S.fromBufferAttribute(i,x),T.copy(S);let w=o[x];b.copy(w),b.sub(S.multiplyScalar(S.dot(w))).normalize(),_.crossVectors(T,w);let R=_.dot(l[x])<0?-1:1;a.setXYZW(x,b.x,b.y,b.z,R)}for(let x=0,w=v.length;x<w;++x){let A=v[x],R=A.start,L=A.count;for(let D=R,O=R+L;D<O;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new dt(h,u,d)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},na=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new I,ia=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rx=0,On=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=ar,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Xl,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ql&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ji=new I,Gd=new I,xl=new I,Ss=new I,Wd=new I,vl=new I,qd=new I,si=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gd.copy(e).add(t).multiplyScalar(.5),xl.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub(Gd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xl),o=Ss.dot(this.direction),l=-Ss.dot(xl),c=Ss.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Gd).addScaledVector(xl,h),f}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),i=ji.dot(ji)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,i,r){Wd.subVectors(t,e),vl.subVectors(n,e),qd.crossVectors(Wd,vl);let a=this.direction.dot(qd),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ss.subVectors(this.origin,e);let l=o*this.direction.dot(vl.crossVectors(Ss,vl));if(l<0)return null;let c=o*this.direction.dot(Wd.cross(Ss));if(c<0||l+c>a)return null;let u=-o*Ss.dot(qd);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sm=new Se,er=new si,bl=new Kt,rm=new I,Sl=new I,Ml=new I,El=new I,Xd=new I,Tl=new I,am=new I,wl=new I,ot=class extends Rt{constructor(e=new It,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Xd.fromBufferAttribute(d,e),a?Tl.addScaledVector(Xd,u):Tl.addScaledVector(Xd.sub(t),u))}t.add(Tl)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),er.copy(e.ray).recast(e.near),!(bl.containsPoint(er.origin)===!1&&(er.intersectSphere(bl,rm)===null||er.origin.distanceToSquared(rm)>(e.far-e.near)**2))&&(sm.copy(r).invert(),er.copy(e.ray).applyMatrix4(sm),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,S=b;_<S;_+=3){let T=o.getX(_),E=o.getX(_+1),x=o.getX(_+2);i=Al(this,p,e,n,c,u,d,T,E,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let v=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);i=Al(this,a,e,n,c,u,d,v,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,S=b;_<S;_+=3){let T=_,E=_+1,x=_+2;i=Al(this,p,e,n,c,u,d,T,E,x),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let v=g,b=g+1,_=g+2;i=Al(this,a,e,n,c,u,d,v,b,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};Ya=new ht,om=new ht,lm=new ht,ox=new ht,cm=new Se,Il=new I,$d=new Kt,um=new Se,jd=new si,oo=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ih,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ke),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Il),this.boundingBox.expandByPoint(Il)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Il),this.boundingSphere.expandByPoint(Il)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$d.copy(this.boundingSphere),$d.applyMatrix4(i),e.ray.intersectsSphere($d)!==!1&&(um.copy(i).invert(),jd.copy(e.ray).applyMatrix4(um),!(this.boundingBox!==null&&jd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;om.fromBufferAttribute(i.attributes.skinIndex,e),lm.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ya.copy(t),t.set(0,0,0,0)):(Ya.set(...t,1),t.set(0,0,0)),Ya.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=lm.getComponent(r);if(a!==0){let o=om.getComponent(r);cm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ox.copy(Ya).applyMatrix4(cm),a)}}return t.isVector4&&(t.w=Ya.w),t.applyMatrix4(this.bindMatrixInverse)}},sa=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends nn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Gt,u=Gt,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dm=new Se,lx=new Se,lo=class s{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Se;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:lx;dm.multiplyMatrices(o,t[r]),dm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,Cn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ae("Skeleton: No bone found with UUID:",r),a=new sa),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ts=class extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new Se,hm=new Se,Cl=[],fm=new ke,cx=new Se,Za=new ot,Ka=new Kt,co=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ke),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),fm.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(fm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Ka.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),e.ray.intersectsSphere(Ka)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vr),hm.multiplyMatrices(n,Vr),Za.matrixWorld=hm,Za.raycast(e,Cl);for(let a=0,o=Cl.length;a<o;a++){let l=Cl[a];l.instanceId=r,l.object=this,t.push(l)}Cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(i*this.count),i,this.count,wc,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yd=new I,ux=new I,dx=new ze,un=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yd.subVectors(n,t).cross(ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Yd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dx.getNormalMatrix(e),i=this.coplanarPoint(Yd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Kt,hx=new be(.5,.5),Rl=new I,Qi=class{constructor(e=new un,t=new un,n=new un,i=new un,r=new un,a=new un){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],y=r[9],g=r[10],p=r[11],v=r[12],b=r[13],_=r[14],S=r[15];if(i[0].setComponents(c-a,f-u,p-m,S-v).normalize(),i[1].setComponents(c+a,f+u,p+m,S+v).normalize(),i[2].setComponents(c+o,f+d,p+y,S+b).normalize(),i[3].setComponents(c-o,f-d,p-y,S-b).normalize(),n)i[4].setComponents(l,h,g,_).normalize(),i[5].setComponents(c-l,f-h,p-g,S-_).normalize();else if(i[4].setComponents(c-l,f-h,p-g,S-_).normalize(),t===ii)i[5].setComponents(c+l,f+h,p+g,S+_).normalize();else if(t===Zr)i[5].setComponents(l,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=hx.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Rl.x=i.normal.x>0?e.max.x:e.min.x,Rl.y=i.normal.y>0?e.max.y:e.min.y,Rl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pm=new Se,sc=class s{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];pm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Qi),n[i].setFromProjectionMatrix(pm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Qi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};ch=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Fn=new Se,mx=new _e(1,1,1),gx=new Qi,yx=new sc,Pl=new ke,nr=new Kt,Ja=new I,mm=new I,_x=new I,Kd=new ch,bn=new ot,Ll=[];uo=class extends ot{constructor(e,t,n=t*2,i){super(new It,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Ki(t,e,e,Cn,In);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Ki(t,e,e,Ro,ri);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Ki(t,e,e,Cn,In);n.colorSpace=Xe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(n*l),d=new dt(u,l,c);t.setAttribute(r,d)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new dt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Fn),this.getBoundingBoxAt(r,Pl).applyMatrix4(Fn),e.union(Pl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Fn),this.getBoundingSphereAt(r,nr).applyMatrix4(Fn),e.union(nr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Zd),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Fn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(mx.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Zd),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let d=t.getAttribute(u),h=n.getAttribute(u);xx(d,h,l);let f=d.itemSize;for(let m=d.count,y=c;m<y;m++){let g=l+m;for(let p=0;p<f;p++)h.setComponent(g,p,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(i){let u=o.indexStart,d=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let h=0;h<a.count;h++)r.setX(u+h,l+a.getX(h));for(let h=a.count,f=d;h<f;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=r.index,m=f.array,y=e-d;for(let g=u;g<u+h;g++)m[g]=m[g]+y;f.array.copyWithin(t,u,u+h),f.addUpdateRange(t,h),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:d}=c,h=r.attributes;for(let f in h){let m=h[f],{array:y,itemSize:g}=m;y.copyWithin(e*g,u*g,(u+d)*g),m.addUpdateRange(e*g,d*g),m.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new ke,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;a&&(u=a.getX(u)),r.expandByPoint(Ja.fromBufferAttribute(o,u))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Kt;this.getBoundingBoxAt(e,Pl),Pl.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let d=c;a&&(d=a.getX(d)),Ja.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(Ja))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Zd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);ir(this._multiDrawCounts,i),ir(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),ir(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),ir(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),ir(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new It,this._initializeGeometry(r));let a=this.geometry;r.index&&ir(r.index.array,a.index.array);for(let o in r.attributes)ir(r.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;bn.material=this.material,bn.geometry.index=a.index,bn.geometry.attributes=a.attributes,bn.geometry.boundingBox===null&&(bn.geometry.boundingBox=new ke),bn.geometry.boundingSphere===null&&(bn.geometry.boundingSphere=new Kt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,u=i[c];bn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,bn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,bn.geometry.boundingBox),this.getBoundingSphereAt(c,bn.geometry.boundingSphere),bn.raycast(e,Ll);for(let d=0,h=Ll.length;d<h;d++){let f=Ll[d];f.object=this,f.batchId=o,t.push(f)}Ll.length=0}bn.material=null,bn.geometry.index=null,bn.geometry.attributes={},bn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;r.wireframe&&(l=2,o=i.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,d=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,m=this._indirectTexture,y=m.image.data,g=n.isArrayCamera?yx:gx;f&&(n.isArrayCamera?g.setFromArrayCamera(n):(Fn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),g.setFromProjectionMatrix(Fn,n.coordinateSystem,n.reversedDepth)));let p=0;if(this.sortObjects){Fn.copy(this.matrixWorld).invert(),Ja.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Fn),mm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Fn);for(let _=0,S=c.length;_<S;_++)if(c[_].visible&&c[_].active){let T=c[_].geometryIndex;this.getMatrixAt(_,Fn),this.getBoundingSphereAt(T,nr).applyMatrix4(Fn);let E=!1;if(f&&(E=!g.intersectsSphere(nr)),!E){let x=h[T],w=_x.subVectors(nr.center,Ja).dot(mm);Kd.push(x.start,x.count,w,_)}}let v=Kd.list,b=this.customSort;b===null?v.sort(r.transparent?px:fx):b.call(this,v,n);for(let _=0,S=v.length;_<S;_++){let T=v[_];u[p]=T.start*o*l,d[p]=T.count*l,y[p]=T.index,p++}Kd.reset()}else for(let v=0,b=c.length;v<b;v++)if(c[v].visible&&c[v].active){let _=c[v].geometryIndex,S=!1;if(f&&(this.getMatrixAt(v,Fn),this.getBoundingSphereAt(_,nr).applyMatrix4(Fn),S=!g.intersectsSphere(nr)),!S){let T=h[_];u[p]=T.start*o*l,d[p]=T.count*l,y[p]=v,p++}}m.needsUpdate=!0,this._multiDrawCount=p,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,a){this.onBeforeRender(e,null,i,r,a)}},ws=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new I,ac=new I,gm=new Se,Qa=new si,Bl=new Kt,Jd=new I,ym=new I,Ci=class extends Rt{constructor(e=new It,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)rc.fromBufferAttribute(t,i-1),ac.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=rc.distanceTo(ac);e.setAttribute("lineDistance",new kt(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(i),Bl.radius+=r,e.ray.intersectsSphere(Bl)===!1)return;gm.copy(i).invert(),Qa.copy(e.ray).applyMatrix4(gm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=f,g=m-1;y<g;y+=c){let p=u.getX(y),v=u.getX(y+1),b=Nl(this,e,Qa,l,p,v,y);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(f),p=Nl(this,e,Qa,l,y,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=f,g=m-1;y<g;y+=c){let p=Nl(this,e,Qa,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Nl(this,e,Qa,l,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};_m=new I,xm=new I,Ri=class extends Ci{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)_m.fromBufferAttribute(t,i),xm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_m.distanceTo(xm);e.setAttribute("lineDistance",new kt(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},As=class extends Ci{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},es=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vm=new Se,uh=new si,Dl=new Kt,Fl=new I,gi=class extends Rt{constructor(e=new It,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(i),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;vm.copy(i).invert(),uh.copy(e.ray).applyMatrix4(vm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,y=f;m<y;m++){let g=c.getX(m);Fl.fromBufferAttribute(d,g),bm(Fl,g,l,i,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,y=f;m<y;m++)Fl.fromBufferAttribute(d,m),bm(Fl,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ho=class extends nn{constructor(e=[],t=Bs,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends nn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class extends nn{constructor(e,t,n=ri,i,r,a,o=Gt,l=Gt,c,u=Ii,d=1){if(u!==Ii&&u!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oc=class extends ts{constructor(e,t=ri,n=Bs,i,r,a=Gt,o=Gt,l,c=Ii){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fo=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ra=class s extends It{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function m(y,g,p,v,b,_,S,T,E,x,w){let A=_/E,R=S/x,L=_/2,D=S/2,O=T/2,P=E+1,F=x+1,V=0,j=0,ee=new I;for(let ie=0;ie<F;ie++){let ne=ie*R-D;for(let he=0;he<P;he++){let Ve=he*A-L;ee[y]=Ve*v,ee[g]=ne*b,ee[p]=O,c.push(ee.x,ee.y,ee.z),ee[y]=0,ee[g]=0,ee[p]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),d.push(he/E),d.push(1-ie/x),V+=1}}for(let ie=0;ie<x;ie++)for(let ne=0;ne<E;ne++){let he=h+ne+P*ie,Ve=h+ne+P*(ie+1),Je=h+(ne+1)+P*(ie+1),qe=h+(ne+1)+P*ie;l.push(he,Ve,qe),l.push(Ve,Je,qe),j+=6}o.addGroup(f,j,w),f+=j,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ol=new I,kl=new I,Qd=new I,Ul=new tn,po=class extends It{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos($r*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:y,b:g,c:p}=Ul;if(y.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Ul.getNormal(Qd),d[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){let b=(v+1)%3,_=d[v],S=d[b],T=Ul[u[v]],E=Ul[u[b]],x=`${_}_${S}`,w=`${S}_${_}`;w in h&&h[w]?(Qd.dot(h[w].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(E.x,E.y,E.z)),h[w]=null):x in h||(h[x]={index0:c[v],index1:c[b],normal:Qd.clone()})}}for(let m in h)if(h[m]){let{index0:y,index1:g}=h[m];Ol.fromBufferAttribute(o,y),kl.fromBufferAttribute(o,g),f.push(Ol.x,Ol.y,Ol.z),f.push(kl.x,kl.y,kl.z)}this.setAttribute("position",new kt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},dr=class s extends It{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let v=p*h-a;for(let b=0;b<c;b++){let _=b*d-r;m.push(_,-v,0),y.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let b=v+c*p,_=v+c*(p+1),S=v+1+c*(p+1),T=v+1+c*p;f.push(b,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},aa=class s extends It{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new I,m=new be;for(let y=0;y<=i;y++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let y=0;y<i;y++){let g=y*(n+1);for(let p=0;p<n;p++){let v=p+g,b=v,_=v+n+1,S=v+n+2,T=v+1;o.push(b,_,T),o.push(_,S,T)}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hr=class s extends It{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new I,h=new I,f=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let v=[],b=p/n,_=a+b*o,S=e*Math.cos(_),T=Math.sqrt(e*e-S*S),E=0;p===0&&a===0?E=.5/t:p===n&&l===Math.PI&&(E=-.5/t);for(let x=0;x<=t;x++){let w=x/t,A=i+w*r;d.x=-T*Math.cos(A),d.y=S,d.z=T*Math.sin(A),m.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(w+E,1-b),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let b=u[p][v+1],_=u[p][v],S=u[p+1][v],T=u[p+1][v+1];(p!==0||a>0)&&f.push(b,_,T),(p!==n-1||l<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};gg={clone:mr,merge:Tn},bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bx,this.fragmentShader=Sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=vx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lc=class extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ut=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kn=class extends Ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},cc=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=e,o=2*t-n;break;case oh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=e,l=2*n-t;break;case oh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),y=m*m,g=y*m,p=-h*g+2*h*y-h*m,v=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*m+1,b=(-1-f)*g+(1.5+f)*y+.5*m,_=f*g-f*y;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+v*a[c+S]+b*a[l+S]+_*a[d+S];return r}},hc=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},fc=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pc=class extends Pi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(i-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let h=o*2,f=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],p=f*h+m*2,v=d[p],b=d[p+1],_=e*h+m*2,S=u[_],T=u[_+1],E=(n-t)/(i-t),x,w,A,R,L;for(let D=0;D<8;D++){x=E*E,w=x*E,A=1-E,R=A*A,L=R*A;let P=L*t+3*R*E*v+3*A*x*S+w*i-n;if(Math.abs(P)<1e-10)break;let F=3*R*(v-t)+6*A*E*(S-v)+3*x*(i-S);if(Math.abs(F)<1e-10)break;E=E-P/F,E=Math.max(0,Math.min(1,E))}r[m]=L*y+3*R*E*b+3*A*x*T+w*g}return r}},Un=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zl(t,this.TimeBufferType),this.values=zl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zl(e.times,Array),values:zl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break;case sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&C_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let y=t[d+m];if(y!==t[h+m]||y!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=cr;ns=class extends Un{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=lr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;mo=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};mo.prototype.ValueTypeName="color";is=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};is.prototype.ValueTypeName="number";mc=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},ss=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;rs=class extends Un{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=lr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;Cs=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};Cs.prototype.ValueTypeName="vector";go=class{constructor(e="",t=-1,n=[],i=ng){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(wx(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Mx(l);l=Mm(l,1,u),c=Mm(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new is(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Em(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Em(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};gc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yg=new gc,Li=class{constructor(e){this.manager=e!==void 0?e:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";Yi={},dh=class extends Error{constructor(e,t){super(e),this.response=t}},oa=class extends Li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Yi[e]!==void 0){Yi[e].push({onLoad:t,onProgress:n,onError:i});return}Yi[e]=[],Yi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Yi[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0,y=0,g=new ReadableStream({start(p){v();function v(){d.read().then(({done:b,value:_})=>{if(b)p.close();else{y+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let T=0,E=u.length;T<E;T++){let x=u[T];x.onProgress&&x.onProgress(S)}p.enqueue(_),v()}},b=>{p.error(b)})}}});return new Response(g)}else throw new dh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ai.add(`file:${e}`,c);let u=Yi[e];delete Yi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Yi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Yi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Hr=new WeakMap,yc=class extends Li{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Hr.get(a);d===void 0&&(d=[],Hr.set(a,d)),d.push({onLoad:t,onError:i})}return a}let o=Kr("img");function l(){u(),t&&t(this);let d=Hr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Hr.delete(this),r.manager.itemEnd(e)}function c(d){u(),i&&i(d),Ai.remove(`image:${e}`);let h=Hr.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(d)}Hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},yo=class extends Li{constructor(e){super(e)}load(e,t,n,i){let r=new nn,a=new yc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Rs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_o=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eh=new Se,Tm=new I,wm=new I,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tm),wm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wm),t.updateMatrixWorld(),eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Zr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vl=new I,Hl=new En,wi=new I,vo=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vl,Hl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Hl,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Vl,Hl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Hl,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new I,Am=new be,Im=new be,Zt=class extends vo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Am,Im),t.subVectors(Im,Am)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hh=class extends xo{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},bo=class extends Rs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fh=class extends xo{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},So=class extends Rs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ps=class extends vo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends xo{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yi=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Mo=class extends Rs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},as=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},th=new WeakMap,Eo=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{th.has(a)===!0?(i&&i(th.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){Ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e)}).catch(function(c){i&&i(c),th.set(l,c),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Gr=-90,Wr=1,_c=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Zt(Gr,Wr,e,t);i.layers=this.layers,this.add(i);let r=new Zt(Gr,Wr,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Gr,Wr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Gr,Wr,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Gr,Wr,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Gr,Wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xc=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},zh="\\[\\]\\.:\\/",Ax=new RegExp("["+zh+"]","g"),Vh="[^"+zh+"]",Ix="[^"+zh.replace("\\.","")+"]",Cx=/((?:WC+[\/:])*)/.source.replace("WC",Vh),Rx=/(WCOD+)?/.source.replace("WCOD",Ix),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),Lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),Bx=new RegExp("^"+Cx+Rx+Px+Lx+"$"),Nx=["material","materials","bones","map"],mh=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ax,"")}static parseTrackName(e){let t=Bx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=mh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Lw=new Float32Array(1),Cm=new Se,To=class{constructor(e,t,n=0,i=1/0){this.ray=new si(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cm),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(Rm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)gh(e[i],this,n,t);return n.sort(Rm),n}};la=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ue(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},yh=class s{static{s.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},Pm=new I,Gl=new I,qr=new I,Xr=new I,nh=new I,Dx=new I,Fx=new I,Pn=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Pm.subVectors(e,this.start),Gl.subVectors(this.end,this.start);let n=Gl.dot(Gl);if(n===0)return 0;let r=Gl.dot(Pm)/n;return t&&(r=Ue(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Dx,n=Fx){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,u=e.end;qr.subVectors(c,o),Xr.subVectors(u,l),nh.subVectors(o,l);let d=qr.dot(qr),h=Xr.dot(Xr),f=Xr.dot(nh);if(d<=i&&h<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(d<=i)r=0,a=f/h,a=Ue(a,0,1);else{let m=qr.dot(nh);if(h<=i)a=0,r=Ue(-m/d,0,1);else{let y=qr.dot(Xr),g=d*h-y*y;g!==0?r=Ue((y*f-m*h)/g,0,1):r=0,a=(y*r+f)/h,a<0?(a=0,r=Ue(-m/d,0,1)):a>1&&(a=1,r=Ue((y-m)/d,0,1))}}return t.copy(o).addScaledVector(qr,r),n.copy(l).addScaledVector(Xr,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},wo=class extends mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ae("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185")});function zg(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function kx(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],y=d[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let y=d[f];s.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}function vS(s,e,t,n,i,r){let a=new _e(0),o=i===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let _=v.backgroundBlurriness>0;b=e.get(b,_)}return b}function m(v){let b=!1,_=f(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(v,b){let _=f(b);_&&(_.isCubeTexture||_.mapping===Co)?(c===void 0&&(c=new ot(new ra(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:mr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xS.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vg),c.material.toneMapped=Xe.getTransfer(_.colorSpace)!==at,(u!==_||d!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ot(new dr(2,2),new Yn({name:"BackgroundMaterial",uniforms:mr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,b){v.getRGB(lu,Uh(s)),t.buffers.color.setClear(lu.r,lu.g,lu.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:y,dispose:p}}function bS(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(R,L,D,O,P){let F=!1,V=d(R,O,D,L);r!==V&&(r=V,c(r.object)),F=f(R,O,D,P),F&&m(R,O,D,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,_(R,L,D,O),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function d(R,L,D,O){let P=O.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let V=R.isInstancedMesh===!0?R.id:0,j=F[V];j===void 0&&(j={},F[V]=j);let ee=j[D.id];ee===void 0&&(ee={},j[D.id]=ee);let ie=ee[P];return ie===void 0&&(ie=h(l()),ee[P]=ie),ie}function h(R){let L=[],D=[],O=[];for(let P=0;P<t;P++)L[P]=0,D[P]=0,O[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:R,attributes:{},index:null}}function f(R,L,D,O){let P=r.attributes,F=L.attributes,V=0,j=D.getAttributes();for(let ee in j)if(j[ee].location>=0){let ne=P[ee],he=F[ee];if(he===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),ne===void 0||ne.attribute!==he||he&&ne.data!==he.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function m(R,L,D,O){let P={},F=L.attributes,V=0,j=D.getAttributes();for(let ee in j)if(j[ee].location>=0){let ne=F[ee];ne===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor));let he={};he.attribute=ne,ne&&ne.data&&(he.data=ne.data),P[ee]=he,V++}r.attributes=P,r.attributesNum=V,r.index=O}function y(){let R=r.newAttributes;for(let L=0,D=R.length;L<D;L++)R[L]=0}function g(R){p(R,0)}function p(R,L){let D=r.newAttributes,O=r.enabledAttributes,P=r.attributeDivisors;D[R]=1,O[R]===0&&(s.enableVertexAttribArray(R),O[R]=1),P[R]!==L&&(s.vertexAttribDivisor(R,L),P[R]=L)}function v(){let R=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==R[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function b(R,L,D,O,P,F,V){V===!0?s.vertexAttribIPointer(R,L,D,P,F):s.vertexAttribPointer(R,L,D,O,P,F)}function _(R,L,D,O){y();let P=O.attributes,F=D.getAttributes(),V=L.defaultAttributeValues;for(let j in F){let ee=F[j];if(ee.location>=0){let ie=P[j];if(ie===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),ie!==void 0){let ne=ie.normalized,he=ie.itemSize,Ve=e.get(ie);if(Ve===void 0)continue;let Je=Ve.buffer,qe=Ve.type,K=Ve.bytesPerElement,ae=qe===s.INT||qe===s.UNSIGNED_INT||ie.gpuType===Mc;if(ie.isInterleavedBufferAttribute){let se=ie.data,De=se.stride,He=ie.offset;if(se.isInstancedInterleavedBuffer){for(let Ne=0;Ne<ee.locationSize;Ne++)p(ee.location+Ne,se.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ne=0;Ne<ee.locationSize;Ne++)g(ee.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let Ne=0;Ne<ee.locationSize;Ne++)b(ee.location+Ne,he/ee.locationSize,qe,ne,De*K,(He+he/ee.locationSize*Ne)*K,ae)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<ee.locationSize;se++)p(ee.location+se,ie.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<ee.locationSize;se++)g(ee.location+se);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let se=0;se<ee.locationSize;se++)b(ee.location+se,he/ee.locationSize,qe,ne,he*K,he/ee.locationSize*se*K,ae)}}else if(V!==void 0){let ne=V[j];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(ee.location,ne);break;case 3:s.vertexAttrib3fv(ee.location,ne);break;case 4:s.vertexAttrib4fv(ee.location,ne);break;default:s.vertexAttrib1fv(ee.location,ne)}}}}v()}function S(){w();for(let R in n){let L=n[R];for(let D in L){let O=L[D];for(let P in O){let F=O[P];for(let V in F)u(F[V].object),delete F[V];delete O[P]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let D in L){let O=L[D];for(let P in O){let F=O[P];for(let V in F)u(F[V].object),delete F[V];delete O[P]}}delete n[R.id]}function E(R){for(let L in n){let D=n[L];for(let O in D){let P=D[O];if(P[R.id]===void 0)continue;let F=P[R.id];for(let V in F)u(F[V].object),delete F[V];delete P[R.id]}}}function x(R){for(let L in n){let D=n[L],O=R.isInstancedMesh===!0?R.id:0,P=D[O];if(P!==void 0){for(let F in P){let V=P[F];for(let j in V)u(V[j].object),delete V[j];delete P[F]}delete D[O],Object.keys(D).length===0&&delete n[L]}}}function w(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function SS(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function MS(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Cn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let x=E===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==In&&!x)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ae("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:T}}function ES(s){let e=this,t=null,n=0,i=!1,r=!1,a=new un,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,b=v*4,_=p.clippingState||null;l.value=_,_=u(m,h,b,f);for(let S=0;S!==b;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=f+y*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=f;b!==y;++b,_+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function AS(s){let e=[],t=[],n=[],i=s,r=s-Fs+1+_g.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Fs?l=_g[a-s+Fs-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,y=3,g=2,p=1,v=new Float32Array(y*m*f),b=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,x=T>2?0:-1,w=[E,x,0,E+2/3,x,0,E+2/3,x+1,0,E,x,0,E+2/3,x+1,0,E,x+1,0];v.set(w,y*m*T),b.set(h,g*m*T);let A=[T,T,T,T,T,T];_.set(A,p*m*T)}let S=new It;S.setAttribute("position",new dt(v,y)),S.setAttribute("uv",new dt(b,g)),S.setAttribute("faceIndex",new dt(_,p)),n.push(new ot(S,null)),i>Fs&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function vg(s,e,t){let n=new jn(s,e,t);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function IS(s,e,t){return new Yn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:TS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function CS(s,e,t){let n=new Float32Array(gr),i=new I(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function bg(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Sg(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function fu(){return`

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
	`}function RS(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===vc||f===bc)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new du(m.height);return y.fromEquirectangularTexture(s,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,m=f===vc||f===bc,y=f===Bs||f===fr;if(m||y){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new uu(s)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return m&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new uu(s)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===vc?h.mapping=Bs:f===bc&&(h.mapping=fr),h}function l(h){let f=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function PS(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&rr("WebGLRenderer: "+n+" extension not supported."),i}}}function LS(s,e,t,n){let i={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete i[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],s.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,m=d.attributes.position,y=0;if(m===void 0)return;if(f!==null){let v=f.array;y=f.version;for(let b=0,_=v.length;b<_;b+=3){let S=v[b+0],T=v[b+1],E=v[b+2];h.push(S,T,T,E,E,S)}}else{let v=m.array;y=m.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let S=b+0,T=b+1,E=b+2;h.push(S,T,T,E,E,S)}}let g=new(m.count>=65535?ao:ro)(h,1);g.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function BS(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=h[g];t.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function NS(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function DS(s,e,t){let n=new WeakMap,i=new ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let _=o.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*S*4*d),E=new io(T,_,S,d);E.type=In,E.needsUpdate=!0;let x=b*4;for(let A=0;A<d;A++){let R=g[A],L=p[A],D=v[A],O=_*S*4*A;for(let P=0;P<R.count;P++){let F=P*x;f===!0&&(i.fromBufferAttribute(R,P),T[O+F+0]=i.x,T[O+F+1]=i.y,T[O+F+2]=i.z,T[O+F+3]=0),m===!0&&(i.fromBufferAttribute(L,P),T[O+F+4]=i.x,T[O+F+5]=i.y,T[O+F+6]=i.z,T[O+F+7]=0),y===!0&&(i.fromBufferAttribute(D,P),T[O+F+8]=i.x,T[O+F+9]=i.y,T[O+F+10]=i.z,T[O+F+11]=D.itemSize===4?i.w:1)}}h={count:d,texture:E,size:new be(_,S)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function FS(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function kS(s,e,t,n,i,r){let a=new jn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,depthTexture:i?new ts(e,t):void 0}),o=new jn(e,t,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new It;l.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new kt([0,2,0,0,2,0],2));let c=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ot(l,c),d=new Ps(-1,1,1,-1,0,1),h=null,f=null,m=!1,y,g=null,p=[],v=!1;this.setSize=function(b,_){a.setSize(b,_),o.setSize(b,_);for(let S=0;S<p.length;S++){let T=p[S];T.setSize&&T.setSize(b,_)}},this.setEffects=function(b){p=b,v=p.length>0&&p[0].isRenderPass===!0;let _=a.width,S=a.height;for(let T=0;T<p.length;T++){let E=p[T];E.setSize&&E.setSize(_,S)}},this.begin=function(b,_){if(m||b.toneMapping===xi&&p.length===0)return!1;if(g=_,_!==null){let S=_.width,T=_.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return v===!1&&b.setRenderTarget(a),y=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return v},this.end=function(b,_){b.toneMapping=y,m=!0;let S=a,T=o;for(let E=0;E<p.length;E++){let x=p[E];if(x.enabled!==!1&&(x.render(b,T,S,_),x.needsSwap!==!1)){let w=S;S=T,T=w}}if(h!==b.outputColorSpace||f!==b.toneMapping){h=b.outputColorSpace,f=b.toneMapping,c.defines={},Xe.getTransfer(h)===at&&(c.defines.SRGB_TRANSFER="");let E=OS[f];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(g),b.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}function ga(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Mg[i];if(r===void 0&&(r=new Float32Array(i),Mg[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function pu(s,e){let t=Eg[e];t===void 0&&(t=new Int32Array(e),Eg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function US(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function VS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function HS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function GS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Ag.set(n),s.uniformMatrix2fv(this.addr,!1,Ag),rn(t,n)}}function WS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;wg.set(n),s.uniformMatrix3fv(this.addr,!1,wg),rn(t,n)}}function qS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Tg.set(n),s.uniformMatrix4fv(this.addr,!1,Tg),rn(t,n)}}function XS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $S(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function jS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function YS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function ZS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function KS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function JS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function QS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function eM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Zh.compareFunction=t.isReversedDepthBuffer()?ou:au,r=Zh):r=Hg,t.setTexture2D(e||r,i)}function tM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Wg,i)}function nM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qg,i)}function iM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Gg,i)}function sM(s){switch(s){case 5126:return US;case 35664:return zS;case 35665:return VS;case 35666:return HS;case 35674:return GS;case 35675:return WS;case 35676:return qS;case 5124:case 35670:return XS;case 35667:case 35671:return $S;case 35668:case 35672:return jS;case 35669:case 35673:return YS;case 5125:return ZS;case 36294:return KS;case 36295:return JS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function rM(s,e){s.uniform1fv(this.addr,e)}function aM(s,e){let t=ga(e,this.size,2);s.uniform2fv(this.addr,t)}function oM(s,e){let t=ga(e,this.size,3);s.uniform3fv(this.addr,t)}function lM(s,e){let t=ga(e,this.size,4);s.uniform4fv(this.addr,t)}function cM(s,e){let t=ga(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function uM(s,e){let t=ga(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function dM(s,e){let t=ga(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function hM(s,e){s.uniform1iv(this.addr,e)}function fM(s,e){s.uniform2iv(this.addr,e)}function pM(s,e){s.uniform3iv(this.addr,e)}function mM(s,e){s.uniform4iv(this.addr,e)}function gM(s,e){s.uniform1uiv(this.addr,e)}function yM(s,e){s.uniform2uiv(this.addr,e)}function _M(s,e){s.uniform3uiv(this.addr,e)}function xM(s,e){s.uniform4uiv(this.addr,e)}function vM(s,e,t){let n=this.cache,i=e.length,r=pu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Zh:a=Hg;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function bM(s,e,t){let n=this.cache,i=e.length,r=pu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Wg,r[a])}function SM(s,e,t){let n=this.cache,i=e.length,r=pu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||qg,r[a])}function MM(s,e,t){let n=this.cache,i=e.length,r=pu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Gg,r[a])}function EM(s){switch(s){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return lM;case 35674:return cM;case 35675:return uM;case 35676:return dM;case 5124:case 35670:return hM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return yM;case 36295:return _M;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return MM}}function Ig(s,e){s.seq.push(e),s.map[e.id]=e}function TM(s,e,t){let n=s.name,i=n.length;for(jh.lastIndex=0;;){let r=jh.exec(n),a=jh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ig(t,c===void 0?new Kh(o,s,e):new Jh(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Qh(o),Ig(t,d)),t=d}}}function Cg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function IM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function CM(s){Xe._getMatrix(Rg,Xe.workingColorSpace,s);let e=`mat3( ${Rg.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(s)){case to:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+IM(s.getShaderSource(e),o)}else return r}function RM(s,e){let t=CM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function LM(s,e){let t=PM[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function BM(){Xe.getLuminanceCoefficients(cu);let s=cu.x.toFixed(4),e=cu.y.toFixed(4),t=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function DM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function FM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function zo(s){return s!==""}function Lg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ef(s){return s.replace(OM,UM)}function UM(s,e){let t=$e[e];if(t===void 0){let n=kM.get(e);if(n!==void 0)t=$e[n],Ae('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ef(t)}function Ng(s){return s.replace(zM,VM)}function VM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Dg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function GM(s){return HM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function qM(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":WM[s.envMapMode]||"ENVMAP_TYPE_CUBE"}function $M(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":XM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function YM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":jM[s.combine]||"ENVMAP_BLENDING_NONE"}function ZM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function KM(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=GM(t),c=qM(t),u=$M(t),d=YM(t),h=ZM(t),f=NM(t),m=DM(r),y=i.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(zo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(zo).join(`
`),p.length>0&&(p+=`
`)):(g=[Dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),p=[Dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?$e.tonemapping_pars_fragment:"",t.toneMapping!==xi?LM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,RM("linearToOutputTexel",t.outputColorSpace),BM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),a=ef(a),a=Lg(a,t),a=Bg(a,t),o=ef(o),o=Lg(o,t),o=Bg(o,t),a=Ng(a),o=Ng(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+g+a,_=v+p+o,S=Cg(i,i.VERTEX_SHADER,b),T=Cg(i,i.FRAGMENT_SHADER,_);i.attachShader(y,S),i.attachShader(y,T),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function E(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(y)||"",D=i.getShaderInfoLog(S)||"",O=i.getShaderInfoLog(T)||"",P=L.trim(),F=D.trim(),V=O.trim(),j=!0,ee=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,S,T);else{let ie=Pg(i,S,"vertex"),ne=Pg(i,T,"fragment");Oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+ie+`
`+ne)}else P!==""?Ae("WebGLProgram: Program Info Log:",P):(F===""||V==="")&&(ee=!1);ee&&(R.diagnostics={runnable:j,programLog:P,vertexShader:{log:F,prefix:g},fragmentShader:{log:V,prefix:p}})}i.deleteShader(S),i.deleteShader(T),x=new ma(i,y),w=FM(i,y)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(y,wM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=T,this}function QM(s){return s===Ds||s===Do||s===Fo}function eE(s,e,t,n,i,r){let a=new ea,o=new tf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,w,A,R,L,D){let O=R.fog,P=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||F,V),ee=j&&j.mapping===Co?j.image.height:null,ie=f[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Ae("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,he=ne!==void 0?ne.length:0,Ve=0;P.morphAttributes.position!==void 0&&(Ve=1),P.morphAttributes.normal!==void 0&&(Ve=2),P.morphAttributes.color!==void 0&&(Ve=3);let Je,qe,K,ae;if(ie){let Te=Fi[ie];Je=Te.vertexShader,qe=Te.fragmentShader}else{Je=x.vertexShader,qe=x.fragmentShader;let Te=o.getVertexShaderStage(x),Ft=o.getFragmentShaderStage(x);o.update(x,Te,Ft),K=Te.id,ae=Ft.id}let se=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),He=L.isInstancedMesh===!0,Ne=L.isBatchedMesh===!0,Ct=!!x.map,Ke=!!x.matcap,xt=!!j,it=!!x.aoMap,et=!!x.lightMap,$t=!!x.bumpMap&&x.wireframe===!1,Qt=!!x.normalMap,ln=!!x.displacementMap,hn=!!x.emissiveMap,Dt=!!x.metalnessMap,jt=!!x.roughnessMap,U=x.anisotropy>0,Dn=x.clearcoat>0,ct=x.dispersion>0,B=x.iridescence>0,M=x.sheen>0,H=x.transmission>0,X=U&&!!x.anisotropyMap,Y=Dn&&!!x.clearcoatMap,re=Dn&&!!x.clearcoatNormalMap,le=Dn&&!!x.clearcoatRoughnessMap,Z=B&&!!x.iridescenceMap,Q=B&&!!x.iridescenceThicknessMap,ce=M&&!!x.sheenColorMap,Ce=M&&!!x.sheenRoughnessMap,fe=!!x.specularMap,ue=!!x.specularColorMap,Le=!!x.specularIntensityMap,Fe=H&&!!x.transmissionMap,Ge=H&&!!x.thicknessMap,k=!!x.gradientMap,oe=!!x.alphaMap,J=x.alphaTest>0,de=!!x.alphaHash,ye=!!x.extensions,te=xi;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(te=s.toneMapping);let Ie={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:qe,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Ne,batchingColor:Ne&&L._colorsTexture!==null,instancing:He,instancingColor:He&&L.instanceColor!==null,instancingMorph:He&&L.morphTexture!==null,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Ke,envMap:xt,envMapMode:xt&&j.mapping,envMapCubeUVHeight:ee,aoMap:it,lightMap:et,bumpMap:$t,normalMap:Qt,displacementMap:ln,emissiveMap:hn,normalMapObjectSpace:Qt&&x.normalMapType===sg,normalMapTangentSpace:Qt&&x.normalMapType===ru,packedNormalMap:Qt&&x.normalMapType===ru&&QM(x.normalMap.format),metalnessMap:Dt,roughnessMap:jt,anisotropy:U,anisotropyMap:X,clearcoat:Dn,clearcoatMap:Y,clearcoatNormalMap:re,clearcoatRoughnessMap:le,dispersion:ct,iridescence:B,iridescenceMap:Z,iridescenceThicknessMap:Q,sheen:M,sheenColorMap:ce,sheenRoughnessMap:Ce,specularMap:fe,specularColorMap:ue,specularIntensityMap:Le,transmission:H,transmissionMap:Fe,thicknessMap:Ge,gradientMap:k,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:J,alphaHash:de,combine:x.combine,mapUv:Ct&&m(x.map.channel),aoMapUv:it&&m(x.aoMap.channel),lightMapUv:et&&m(x.lightMap.channel),bumpMapUv:$t&&m(x.bumpMap.channel),normalMapUv:Qt&&m(x.normalMap.channel),displacementMapUv:ln&&m(x.displacementMap.channel),emissiveMapUv:hn&&m(x.emissiveMap.channel),metalnessMapUv:Dt&&m(x.metalnessMap.channel),roughnessMapUv:jt&&m(x.roughnessMap.channel),anisotropyMapUv:X&&m(x.anisotropyMap.channel),clearcoatMapUv:Y&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:re&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(x.sheenRoughnessMap.channel),specularMapUv:fe&&m(x.specularMap.channel),specularColorMapUv:ue&&m(x.specularColorMap.channel),specularIntensityMapUv:Le&&m(x.specularIntensityMap.channel),transmissionMapUv:Fe&&m(x.transmissionMap.channel),thicknessMapUv:Ge&&m(x.thicknessMap.channel),alphaMapUv:oe&&m(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Qt||U),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ct||oe),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:De,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ve,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&Xe.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:hn&&x.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nt,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&x.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function g(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)w.push(A),w.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(p(w,x),v(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function v(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let w=f[x.type],A;if(w){let R=Fi[w];A=gg.clone(R.uniforms)}else A=x.uniforms;return A}function _(x,w){let A=u.get(w);return A!==void 0?++A.usedTimes:(A=new KM(s,w,x,i),c.push(A),u.set(w,A)),A}function S(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:b,acquireProgram:_,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:E}}function tE(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function nE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Fg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Og(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,y,g,p){let v=s[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:p},s[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=m,v.materialVariant=a(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=g,v.group=p),e++,v}function l(h,f,m,y,g,p){let v=o(h,f,m,y,g,p);m.transmission>0?n.push(v):m.transparent===!0?i.push(v):t.push(v)}function c(h,f,m,y,g,p){let v=o(h,f,m,y,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,f,m){t.length>1&&t.sort(h||nE),n.length>1&&n.sort(f||Fg),i.length>1&&i.sort(f||Fg),m&&(t.reverse(),n.reverse(),i.reverse())}function d(){for(let h=e,f=s.length;h<f;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function iE(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Og,s.set(n,[a])):i>=r.length?(a=new Og,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function sE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new _e};break;case"SpotLight":t={position:new I,direction:new I,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function rE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function oE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lE(s){let e=new sE,t=rE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new Se,a=new Se;function o(c){let u=0,d=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,v=0,b=0,_=0,S=0,T=0,E=0;c.sort(oE);for(let w=0,A=c.length;w<A;w++){let R=c[w],L=R.color,D=R.intensity,O=R.distance,P=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ds?P=R.shadow.map.texture:P=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=L.r*D,d+=L.g*D,h+=L.b*D;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],D);E++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,j=t.get(R);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=F,f++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(L).multiplyScalar(D),F.distance=O,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[y]=F;let V=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,V.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[y]=V.matrix,R.castShadow){let j=t.get(R);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=P,_++}y++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(L).multiplyScalar(D),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=F,g++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let V=R.shadow,j=t.get(R);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=F,m++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(D),F.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=F,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let x=n.hash;(x.directionalLength!==f||x.pointLength!==m||x.spotLength!==y||x.rectAreaLength!==g||x.hemiLength!==p||x.numDirectionalShadows!==v||x.numPointShadows!==b||x.numSpotShadows!==_||x.numSpotMaps!==S||x.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,x.directionalLength=f,x.pointLength=m,x.spotLength=y,x.rectAreaLength=g,x.hemiLength=p,x.numDirectionalShadows=v,x.numPointShadows=b,x.numSpotShadows=_,x.numSpotMaps=S,x.numLightProbes=E,n.version=aE++)}function l(c,u){let d=0,h=0,f=0,m=0,y=0,g=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let b=c[p];if(b.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function kg(s){let e=new lE(s),t=[],n=[],i=[];function r(h){d.camera=h,t.length=0,n.length=0,i.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){i.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function cE(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new kg(s),e.set(i,[o])):r>=a.length?(o=new kg(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function pE(s,e,t){let n=new Qi,i=new be,r=new be,a=new ht,o=new cc,l=new uc,c={},u=t.maxTextureSize,d={[Mn]:pn,[pn]:Mn,[Nt]:Nt},h=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:uE,fragmentShader:dE}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new It;m.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ot(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let p=this.type;this.render=function(T,E,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Nm&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ao);let w=s.getRenderTarget(),A=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==this.type;D&&E.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(P=>P.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,P=T.length;O<P;O++){let F=T[O],V=F.shadow;if(V===void 0){Ae("WebGLShadowMap:",F,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let j=V.getFrameExtents();i.multiply(j),r.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,V.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,V.mapSize.y=r.y));let ee=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=ee,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ca){if(F.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new jn(i.x,i.y,{format:Ds,type:Ni,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),V.map.texture.name=F.name+".shadowMap",V.map.depthTexture=new ts(i.x,i.y,In),V.map.depthTexture.name=F.name+".shadowMapDepth",V.map.depthTexture.format=Ii,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt}else F.isPointLight?(V.map=new du(i.x),V.map.depthTexture=new oc(i.x,ri)):(V.map=new jn(i.x,i.y),V.map.depthTexture=new ts(i.x,i.y,ri)),V.map.depthTexture.name=F.name+".shadowMap",V.map.depthTexture.format=Ii,this.type===Ao?(V.map.depthTexture.compareFunction=ee?ou:au,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt);V.camera.updateProjectionMatrix()}let ie=V.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<ie;ne++){if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,ne),s.clear();else{ne===0&&(s.setRenderTarget(V.map),s.clear());let he=V.getViewport(ne);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),L.viewport(a)}if(F.isPointLight){let he=V.camera,Ve=V.matrix,Je=F.distance||he.far;Je!==he.far&&(he.far=Je,he.updateProjectionMatrix()),Uo.setFromMatrixPosition(F.matrixWorld),he.position.copy(Uo),Yh.copy(he.position),Yh.add(hE[ne]),he.up.copy(fE[ne]),he.lookAt(Yh),he.updateMatrixWorld(),Ve.makeTranslation(-Uo.x,-Uo.y,-Uo.z),Ug.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ug,he.coordinateSystem,he.reversedDepth)}else V.updateMatrices(F);n=V.getFrustum(),_(E,x,V.camera,F,this.type)}V.isPointLightShadow!==!0&&this.type===ca&&v(V,x),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,A,R)};function v(T,E){let x=e.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new jn(i.x,i.y,{format:Ds,type:Ni})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,x,h,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,x,f,y,null)}function b(T,E,x,w){let A=null,R=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)A=R;else if(A=x.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=A.uuid,D=E.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let P=O[D];P===void 0&&(P=A.clone(),O[D]=P,E.addEventListener("dispose",S)),A=P}if(A.visible=E.visible,A.wireframe=E.wireframe,w===ca?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:d[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=s.properties.get(A);L.light=x}return A}function _(T,E,x,w,A){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===ca)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let D=e.update(T),O=T.material;if(Array.isArray(O)){let P=D.groups;for(let F=0,V=P.length;F<V;F++){let j=P[F],ee=O[j.materialIndex];if(ee&&ee.visible){let ie=b(T,ee,w,A);T.onBeforeShadow(s,T,E,x,D,ie,j),s.renderBufferDirect(x,null,D,ie,T,j),T.onAfterShadow(s,T,E,x,D,ie,j)}}}else if(O.visible){let P=b(T,O,w,A);T.onBeforeShadow(s,T,E,x,D,P,null),s.renderBufferDirect(x,null,D,P,T,null),T.onAfterShadow(s,T,E,x,D,P,null)}}let L=T.children;for(let D=0,O=L.length;D<O;D++)_(L[D],E,x,w,A)}function S(T){T.target.removeEventListener("dispose",S);for(let x in c){let w=c[x],A=T.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function mE(s,e){function t(){let k=!1,oe=new ht,J=null,de=new ht(0,0,0,0);return{setMask:function(ye){J!==ye&&!k&&(s.colorMask(ye,ye,ye,ye),J=ye)},setLocked:function(ye){k=ye},setClear:function(ye,te,Ie,Te,Ft){Ft===!0&&(ye*=Te,te*=Te,Ie*=Te),oe.set(ye,te,Ie,Te),de.equals(oe)===!1&&(s.clearColor(ye,te,Ie,Te),de.copy(oe))},reset:function(){k=!1,J=null,de.set(-1,0,0,0)}}}function n(){let k=!1,oe=!1,J=null,de=null,ye=null;return{setReversed:function(te){if(oe!==te){let Ie=e.get("EXT_clip_control");te?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),oe=te;let Te=ye;ye=null,this.setClear(Te)}},getReversed:function(){return oe},setTest:function(te){te?se(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(te){J!==te&&!k&&(s.depthMask(te),J=te)},setFunc:function(te){if(oe&&(te=pg[te]),de!==te){switch(te){case $l:s.depthFunc(s.NEVER);break;case jl:s.depthFunc(s.ALWAYS);break;case Yl:s.depthFunc(s.LESS);break;case or:s.depthFunc(s.LEQUAL);break;case Zl:s.depthFunc(s.EQUAL);break;case Kl:s.depthFunc(s.GEQUAL);break;case Jl:s.depthFunc(s.GREATER);break;case Ql:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=te}},setLocked:function(te){k=te},setClear:function(te){ye!==te&&(ye=te,oe&&(te=1-te),s.clearDepth(te))},reset:function(){k=!1,J=null,de=null,ye=null,oe=!1}}}function i(){let k=!1,oe=null,J=null,de=null,ye=null,te=null,Ie=null,Te=null,Ft=null;return{setTest:function(wt){k||(wt?se(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(wt){oe!==wt&&!k&&(s.stencilMask(wt),oe=wt)},setFunc:function(wt,Mi,Ei){(J!==wt||de!==Mi||ye!==Ei)&&(s.stencilFunc(wt,Mi,Ei),J=wt,de=Mi,ye=Ei)},setOp:function(wt,Mi,Ei){(te!==wt||Ie!==Mi||Te!==Ei)&&(s.stencilOp(wt,Mi,Ei),te=wt,Ie=Mi,Te=Ei)},setLocked:function(wt){k=wt},setClear:function(wt){Ft!==wt&&(s.clearStencil(wt),Ft=wt)},reset:function(){k=!1,oe=null,J=null,de=null,ye=null,te=null,Ie=null,Te=null,Ft=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],y=null,g=!1,p=null,v=null,b=null,_=null,S=null,T=null,E=null,x=new _e(0,0,0),w=0,A=!1,R=null,L=null,D=null,O=null,P=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),V=j>=1):ee.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),V=j>=2);let ie=null,ne={},he=s.getParameter(s.SCISSOR_BOX),Ve=s.getParameter(s.VIEWPORT),Je=new ht().fromArray(he),qe=new ht().fromArray(Ve);function K(k,oe,J,de){let ye=new Uint8Array(4),te=s.createTexture();s.bindTexture(k,te),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<J;Ie++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(oe+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return te}let ae={};ae[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(s.DEPTH_TEST),a.setFunc(or),$t(!1),Qt(_h),se(s.CULL_FACE),it(Bi);function se(k){u[k]!==!0&&(s.enable(k),u[k]=!0)}function De(k){u[k]!==!1&&(s.disable(k),u[k]=!1)}function He(k,oe){return h[k]!==oe?(s.bindFramebuffer(k,oe),h[k]=oe,k===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),k===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ne(k,oe){let J=m,de=!1;if(k){J=f.get(oe),J===void 0&&(J=[],f.set(oe,J));let ye=k.textures;if(J.length!==ye.length||J[0]!==s.COLOR_ATTACHMENT0){for(let te=0,Ie=ye.length;te<Ie;te++)J[te]=s.COLOR_ATTACHMENT0+te;J.length=ye.length,de=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,de=!0);de&&s.drawBuffers(J)}function Ct(k){return y!==k?(s.useProgram(k),y=k,!0):!1}let Ke={[Es]:s.FUNC_ADD,[Fm]:s.FUNC_SUBTRACT,[Om]:s.FUNC_REVERSE_SUBTRACT};Ke[km]=s.MIN,Ke[Um]=s.MAX;let xt={[zm]:s.ZERO,[Vm]:s.ONE,[Hm]:s.SRC_COLOR,[ql]:s.SRC_ALPHA,[jm]:s.SRC_ALPHA_SATURATE,[Xm]:s.DST_COLOR,[Wm]:s.DST_ALPHA,[Gm]:s.ONE_MINUS_SRC_COLOR,[Xl]:s.ONE_MINUS_SRC_ALPHA,[$m]:s.ONE_MINUS_DST_COLOR,[qm]:s.ONE_MINUS_DST_ALPHA,[Ym]:s.CONSTANT_COLOR,[Zm]:s.ONE_MINUS_CONSTANT_COLOR,[Km]:s.CONSTANT_ALPHA,[Jm]:s.ONE_MINUS_CONSTANT_ALPHA};function it(k,oe,J,de,ye,te,Ie,Te,Ft,wt){if(k===Bi){g===!0&&(De(s.BLEND),g=!1);return}if(g===!1&&(se(s.BLEND),g=!0),k!==Dm){if(k!==p||wt!==A){if((v!==Es||S!==Es)&&(s.blendEquation(s.FUNC_ADD),v=Es,S=Es),wt)switch(k){case ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xh:s.blendFunc(s.ONE,s.ONE);break;case vh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",k);break}else switch(k){case ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vh:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",k);break}b=null,_=null,T=null,E=null,x.set(0,0,0),w=0,p=k,A=wt}return}ye=ye||oe,te=te||J,Ie=Ie||de,(oe!==v||ye!==S)&&(s.blendEquationSeparate(Ke[oe],Ke[ye]),v=oe,S=ye),(J!==b||de!==_||te!==T||Ie!==E)&&(s.blendFuncSeparate(xt[J],xt[de],xt[te],xt[Ie]),b=J,_=de,T=te,E=Ie),(Te.equals(x)===!1||Ft!==w)&&(s.blendColor(Te.r,Te.g,Te.b,Ft),x.copy(Te),w=Ft),p=k,A=!1}function et(k,oe){k.side===Nt?De(s.CULL_FACE):se(s.CULL_FACE);let J=k.side===pn;oe&&(J=!J),$t(J),k.blending===ar&&k.transparent===!1?it(Bi):it(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let de=k.stencilWrite;o.setTest(de),de&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),hn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function $t(k){R!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),R=k)}function Qt(k){k!==Lm?(se(s.CULL_FACE),k!==L&&(k===_h?s.cullFace(s.BACK):k===Bm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),L=k}function ln(k){k!==D&&(V&&s.lineWidth(k),D=k)}function hn(k,oe,J){k?(se(s.POLYGON_OFFSET_FILL),(O!==oe||P!==J)&&(O=oe,P=J,a.getReversed()&&(oe=-oe),s.polygonOffset(oe,J))):De(s.POLYGON_OFFSET_FILL)}function Dt(k){k?se(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function jt(k){k===void 0&&(k=s.TEXTURE0+F-1),ie!==k&&(s.activeTexture(k),ie=k)}function U(k,oe,J){J===void 0&&(ie===null?J=s.TEXTURE0+F-1:J=ie);let de=ne[J];de===void 0&&(de={type:void 0,texture:void 0},ne[J]=de),(de.type!==k||de.texture!==oe)&&(ie!==J&&(s.activeTexture(J),ie=J),s.bindTexture(k,oe||ae[k]),de.type=k,de.texture=oe)}function Dn(){let k=ne[ie];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function M(){try{s.texSubImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function H(){try{s.texSubImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function Y(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function re(){try{s.texStorage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function le(){try{s.texStorage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function Z(){try{s.texImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function Q(){try{s.texImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function ce(k){return d[k]!==void 0?d[k]:s.getParameter(k)}function Ce(k,oe){d[k]!==oe&&(s.pixelStorei(k,oe),d[k]=oe)}function fe(k){Je.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Je.copy(k))}function ue(k){qe.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),qe.copy(k))}function Le(k,oe){let J=c.get(oe);J===void 0&&(J=new WeakMap,c.set(oe,J));let de=J.get(k);de===void 0&&(de=s.getUniformBlockIndex(oe,k.name),J.set(k,de))}function Fe(k,oe){let de=c.get(oe).get(k);l.get(oe)!==de&&(s.uniformBlockBinding(oe,de,k.__bindingPointIndex),l.set(oe,de))}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ne={},h={},f=new WeakMap,m=[],y=null,g=!1,p=null,v=null,b=null,_=null,S=null,T=null,E=null,x=new _e(0,0,0),w=0,A=!1,R=null,L=null,D=null,O=null,P=null,Je.set(0,0,s.canvas.width,s.canvas.height),qe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:De,bindFramebuffer:He,drawBuffers:Ne,useProgram:Ct,setBlending:it,setMaterial:et,setFlipSided:$t,setCullFace:Qt,setLineWidth:ln,setPolygonOffset:hn,setScissorTest:Dt,activeTexture:jt,bindTexture:U,unbindTexture:Dn,compressedTexImage2D:ct,compressedTexImage3D:B,texImage2D:Z,texImage3D:Q,pixelStorei:Ce,getParameter:ce,updateUBOMapping:Le,uniformBlockBinding:Fe,texStorage2D:re,texStorage3D:le,texSubImage2D:M,texSubImage3D:H,compressedTexSubImage2D:X,compressedTexSubImage3D:Y,scissor:fe,viewport:ue,reset:Ge}}function gE(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(B,M){return m?new OffscreenCanvas(B,M):Kr("canvas")}function g(B,M,H){let X=1,Y=ct(B);if((Y.width>H||Y.height>H)&&(X=H/Math.max(Y.width,Y.height)),X<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let re=Math.floor(X*Y.width),le=Math.floor(X*Y.height);h===void 0&&(h=y(re,le));let Z=M?y(re,le):h;return Z.width=re,Z.height=le,Z.getContext("2d").drawImage(B,0,0,re,le),Ae("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+re+"x"+le+")."),Z}else return"data"in B&&Ae("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),B;return B}function p(B){return B.generateMipmaps}function v(B){s.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(B,M,H,X,Y,re=!1){if(B!==null){if(s[B]!==void 0)return s[B];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let le;X&&(le=e.get("EXT_texture_norm16"),le||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&le&&(Z=le.R16_EXT),H===s.SHORT&&le&&(Z=le.R16_SNORM_EXT)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),M===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&le&&(Z=le.RG16_EXT),H===s.SHORT&&le&&(Z=le.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_SHORT&&le&&(Z=le.RGB16_EXT),H===s.SHORT&&le&&(Z=le.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),M===s.RGBA){let Q=re?to:Xe.getTransfer(Y);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=Q===at?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&le&&(Z=le.RGBA16_EXT),H===s.SHORT&&le&&(Z=le.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function S(B,M){let H;return B?M===null||M===ri||M===ha?H=s.DEPTH24_STENCIL8:M===In?H=s.DEPTH32F_STENCIL8:M===da&&(H=s.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ri||M===ha?H=s.DEPTH_COMPONENT24:M===In?H=s.DEPTH_COMPONENT32F:M===da&&(H=s.DEPTH_COMPONENT16),H}function T(B,M){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==Gt&&B.minFilter!==Wt?Math.log2(Math.max(M.width,M.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?M.mipmaps.length:1}function E(B){let M=B.target;M.removeEventListener("dispose",E),w(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&d.delete(M)}function x(B){let M=B.target;M.removeEventListener("dispose",x),R(M)}function w(B){let M=n.get(B);if(M.__webglInit===void 0)return;let H=B.source,X=f.get(H);if(X){let Y=X[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&A(B),Object.keys(X).length===0&&f.delete(H)}n.remove(B)}function A(B){let M=n.get(B);s.deleteTexture(M.__webglTexture);let H=B.source,X=f.get(H);delete X[M.__cacheKey],a.memory.textures--}function R(B){let M=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let Y=0;Y<M.__webglFramebuffer[X].length;Y++)s.deleteFramebuffer(M.__webglFramebuffer[X][Y]);else s.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)s.deleteFramebuffer(M.__webglFramebuffer[X]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=B.textures;for(let X=0,Y=H.length;X<Y;X++){let re=n.get(H[X]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(H[X])}n.remove(B)}let L=0;function D(){L=0}function O(){return L}function P(B){L=B}function F(){let B=L;return B>=i.maxTextures&&Ae("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),L+=1,B}function V(B){let M=[];return M.push(B.wrapS),M.push(B.wrapT),M.push(B.wrapR||0),M.push(B.magFilter),M.push(B.minFilter),M.push(B.anisotropy),M.push(B.internalFormat),M.push(B.format),M.push(B.type),M.push(B.generateMipmaps),M.push(B.premultiplyAlpha),M.push(B.flipY),M.push(B.unpackAlignment),M.push(B.colorSpace),M.join()}function j(B,M){let H=n.get(B);if(B.isVideoTexture&&U(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&H.__version!==B.version){let X=B.image;if(X===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{De(H,B,M);return}}else B.isExternalTexture&&(H.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function ee(B,M){let H=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){De(H,B,M);return}else B.isExternalTexture&&(H.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function ie(B,M){let H=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){De(H,B,M);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function ne(B,M){let H=n.get(B);if(B.isCubeDepthTexture!==!0&&B.version>0&&H.__version!==B.version){He(H,B,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let he={[$n]:s.REPEAT,[ni]:s.CLAMP_TO_EDGE,[Yr]:s.MIRRORED_REPEAT},Ve={[Gt]:s.NEAREST,[Sc]:s.NEAREST_MIPMAP_NEAREST,[pr]:s.NEAREST_MIPMAP_LINEAR,[Wt]:s.LINEAR,[ua]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},Je={[rg]:s.NEVER,[ug]:s.ALWAYS,[ag]:s.LESS,[au]:s.LEQUAL,[og]:s.EQUAL,[ou]:s.GEQUAL,[lg]:s.GREATER,[cg]:s.NOTEQUAL};function qe(B,M){if(M.type===In&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Wt||M.magFilter===ua||M.magFilter===pr||M.magFilter===vi||M.minFilter===Wt||M.minFilter===ua||M.minFilter===pr||M.minFilter===vi)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,he[M.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,he[M.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,he[M.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,Ve[M.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,Ve[M.minFilter]),M.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,Je[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gt||M.minFilter!==pr&&M.minFilter!==vi||M.type===In&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(B,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function K(B,M){let H=!1;B.__webglInit===void 0&&(B.__webglInit=!0,M.addEventListener("dispose",E));let X=M.source,Y=f.get(X);Y===void 0&&(Y={},f.set(X,Y));let re=V(M);if(re!==B.__cacheKey){Y[re]===void 0&&(Y[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Y[re].usedTimes++;let le=Y[B.__cacheKey];le!==void 0&&(Y[B.__cacheKey].usedTimes--,le.usedTimes===0&&A(M)),B.__cacheKey=re,B.__webglTexture=Y[re].texture}return H}function ae(B,M,H){return Math.floor(Math.floor(B/H)/M)}function se(B,M,H,X){let re=B.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,X,M.data);else{re.sort((Ce,fe)=>Ce.start-fe.start);let le=0;for(let Ce=1;Ce<re.length;Ce++){let fe=re[le],ue=re[Ce],Le=fe.start+fe.count,Fe=ae(ue.start,M.width,4),Ge=ae(fe.start,M.width,4);ue.start<=Le+1&&Fe===Ge&&ae(ue.start+ue.count-1,M.width,4)===Fe?fe.count=Math.max(fe.count,ue.start+ue.count-fe.start):(++le,re[le]=ue)}re.length=le+1;let Z=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Ce=0,fe=re.length;Ce<fe;Ce++){let ue=re[Ce],Le=Math.floor(ue.start/4),Fe=Math.ceil(ue.count/4),Ge=Le%M.width,k=Math.floor(Le/M.width),oe=Fe,J=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,Ge,k,oe,J,H,X,M.data)}B.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce)}}function De(B,M,H){let X=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=s.TEXTURE_3D);let Y=K(B,M),re=M.source;t.bindTexture(X,B.__webglTexture,s.TEXTURE0+H);let le=n.get(re);if(re.version!==le.__version||Y===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let J=Xe.getPrimaries(Xe.workingColorSpace),de=M.colorSpace===os?null:Xe.getPrimaries(M.colorSpace),ye=M.colorSpace===os||J===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=g(M.image,!1,i.maxTextureSize);Q=Dn(M,Q);let ce=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),fe=_(M.internalFormat,ce,Ce,M.normalized,M.colorSpace,M.isVideoTexture);qe(X,M);let ue,Le=M.mipmaps,Fe=M.isVideoTexture!==!0,Ge=le.__version===void 0||Y===!0,k=re.dataReady,oe=T(M,Q);if(M.isDepthTexture)fe=S(M.format===Ns,M.type),Ge&&(Fe?t.texStorage2D(s.TEXTURE_2D,1,fe,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,fe,Q.width,Q.height,0,ce,Ce,null));else if(M.isDataTexture)if(Le.length>0){Fe&&Ge&&t.texStorage2D(s.TEXTURE_2D,oe,fe,Le[0].width,Le[0].height);for(let J=0,de=Le.length;J<de;J++)ue=Le[J],Fe?k&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,Ce,ue.data):t.texImage2D(s.TEXTURE_2D,J,fe,ue.width,ue.height,0,ce,Ce,ue.data);M.generateMipmaps=!1}else Fe?(Ge&&t.texStorage2D(s.TEXTURE_2D,oe,fe,Q.width,Q.height),k&&se(M,Q,ce,Ce)):t.texImage2D(s.TEXTURE_2D,0,fe,Q.width,Q.height,0,ce,Ce,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Fe&&Ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,fe,Le[0].width,Le[0].height,Q.depth);for(let J=0,de=Le.length;J<de;J++)if(ue=Le[J],M.format!==Cn)if(ce!==null)if(Fe){if(k)if(M.layerUpdates.size>0){let ye=Hh(ue.width,ue.height,M.format,M.type);for(let te of M.layerUpdates){let Ie=ue.data.subarray(te*ye/ue.data.BYTES_PER_ELEMENT,(te+1)*ye/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,te,ue.width,ue.height,1,ce,Ie)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,Q.depth,ce,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,fe,ue.width,ue.height,Q.depth,0,ue.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?k&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,Q.depth,ce,Ce,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,fe,ue.width,ue.height,Q.depth,0,ce,Ce,ue.data)}else{Fe&&Ge&&t.texStorage2D(s.TEXTURE_2D,oe,fe,Le[0].width,Le[0].height);for(let J=0,de=Le.length;J<de;J++)ue=Le[J],M.format!==Cn?ce!==null?Fe?k&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,J,fe,ue.width,ue.height,0,ue.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?k&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,Ce,ue.data):t.texImage2D(s.TEXTURE_2D,J,fe,ue.width,ue.height,0,ce,Ce,ue.data)}else if(M.isDataArrayTexture)if(Fe){if(Ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,fe,Q.width,Q.height,Q.depth),k)if(M.layerUpdates.size>0){let J=Hh(Q.width,Q.height,M.format,M.type);for(let de of M.layerUpdates){let ye=Q.data.subarray(de*J/Q.data.BYTES_PER_ELEMENT,(de+1)*J/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,Q.width,Q.height,1,ce,Ce,ye)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,Ce,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,fe,Q.width,Q.height,Q.depth,0,ce,Ce,Q.data);else if(M.isData3DTexture)Fe?(Ge&&t.texStorage3D(s.TEXTURE_3D,oe,fe,Q.width,Q.height,Q.depth),k&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,Ce,Q.data)):t.texImage3D(s.TEXTURE_3D,0,fe,Q.width,Q.height,Q.depth,0,ce,Ce,Q.data);else if(M.isFramebufferTexture){if(Ge)if(Fe)t.texStorage2D(s.TEXTURE_2D,oe,fe,Q.width,Q.height);else{let J=Q.width,de=Q.height;for(let ye=0;ye<oe;ye++)t.texImage2D(s.TEXTURE_2D,ye,fe,J,de,0,ce,Ce,null),J>>=1,de>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let J=s.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),Q.parentNode!==J){J.appendChild(Q),d.add(M),J.onpaint=de=>{let ye=de.changedElements;for(let te of d)ye.includes(te.image)&&(te.needsUpdate=!0)},J.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let ye=s.RGBA,te=s.RGBA,Ie=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ye,te,Ie,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Fe&&Ge){let J=ct(Le[0]);t.texStorage2D(s.TEXTURE_2D,oe,fe,J.width,J.height)}for(let J=0,de=Le.length;J<de;J++)ue=Le[J],Fe?k&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ce,Ce,ue):t.texImage2D(s.TEXTURE_2D,J,fe,ce,Ce,ue);M.generateMipmaps=!1}else if(Fe){if(Ge){let J=ct(Q);t.texStorage2D(s.TEXTURE_2D,oe,fe,J.width,J.height)}k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,Ce,Q)}else t.texImage2D(s.TEXTURE_2D,0,fe,ce,Ce,Q);p(M)&&v(X),le.__version=re.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function He(B,M,H){if(M.image.length!==6)return;let X=K(B,M),Y=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+H);let re=n.get(Y);if(Y.version!==re.__version||X===!0){t.activeTexture(s.TEXTURE0+H);let le=Xe.getPrimaries(Xe.workingColorSpace),Z=M.colorSpace===os?null:Xe.getPrimaries(M.colorSpace),Q=M.colorSpace===os||le===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,Ce=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let te=0;te<6;te++)!ce&&!Ce?fe[te]=g(M.image[te],!0,i.maxCubemapSize):fe[te]=Ce?M.image[te].image:M.image[te],fe[te]=Dn(M,fe[te]);let ue=fe[0],Le=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type),Ge=_(M.internalFormat,Le,Fe,M.normalized,M.colorSpace),k=M.isVideoTexture!==!0,oe=re.__version===void 0||X===!0,J=Y.dataReady,de=T(M,ue);qe(s.TEXTURE_CUBE_MAP,M);let ye;if(ce){k&&oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Ge,ue.width,ue.height);for(let te=0;te<6;te++){ye=fe[te].mipmaps;for(let Ie=0;Ie<ye.length;Ie++){let Te=ye[Ie];M.format!==Cn?Le!==null?k?J&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie,0,0,Te.width,Te.height,Le,Te.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie,Ge,Te.width,Te.height,0,Te.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie,0,0,Te.width,Te.height,Le,Fe,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie,Ge,Te.width,Te.height,0,Le,Fe,Te.data)}}}else{if(ye=M.mipmaps,k&&oe){ye.length>0&&de++;let te=ct(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Ge,te.width,te.height)}for(let te=0;te<6;te++)if(Ce){k?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,fe[te].width,fe[te].height,Le,Fe,fe[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,fe[te].width,fe[te].height,0,Le,Fe,fe[te].data);for(let Ie=0;Ie<ye.length;Ie++){let Ft=ye[Ie].image[te].image;k?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie+1,0,0,Ft.width,Ft.height,Le,Fe,Ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie+1,Ge,Ft.width,Ft.height,0,Le,Fe,Ft.data)}}else{k?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le,Fe,fe[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,Le,Fe,fe[te]);for(let Ie=0;Ie<ye.length;Ie++){let Te=ye[Ie];k?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie+1,0,0,Le,Fe,Te.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie+1,Ge,Le,Fe,Te.image[te])}}}p(M)&&v(s.TEXTURE_CUBE_MAP),re.__version=Y.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function Ne(B,M,H,X,Y,re){let le=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),Q=_(H.internalFormat,le,Z,H.normalized,H.colorSpace),ce=n.get(M),Ce=n.get(H);if(Ce.__renderTarget=M,!ce.__hasExternalTextures){let fe=Math.max(1,M.width>>re),ue=Math.max(1,M.height>>re);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?t.texImage3D(Y,re,Q,fe,ue,M.depth,0,le,Z,null):t.texImage2D(Y,re,Q,fe,ue,0,le,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,B),jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,Y,Ce.__webglTexture,0,Dt(M)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,Y,Ce.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(B,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,B),M.depthBuffer){let X=M.depthTexture,Y=X&&X.isDepthTexture?X.type:null,re=S(M.stencilBuffer,Y),le=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;jt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(M),re,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(M),re,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,re,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,B)}else{let X=M.textures;for(let Y=0;Y<X.length;Y++){let re=X[Y],le=r.convert(re.format,re.colorSpace),Z=r.convert(re.type),Q=_(re.internalFormat,le,Z,re.normalized,re.colorSpace);jt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt(M),Q,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt(M),Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ke(B,M,H){let X=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,B),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(M.depthTexture);if(Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,M.depthTexture.addEventListener("dispose",E)),Y.__webglTexture===void 0){Y.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),qe(s.TEXTURE_CUBE_MAP,M.depthTexture);let ce=r.convert(M.depthTexture.format),Ce=r.convert(M.depthTexture.type),fe;M.depthTexture.format===Ii?fe=s.DEPTH_COMPONENT24:M.depthTexture.format===Ns&&(fe=s.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,fe,M.width,M.height,0,ce,Ce,null)}}else j(M.depthTexture,0);let re=Y.__webglTexture,le=Dt(M),Z=X?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,Q=M.depthTexture.format===Ns?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ii)jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,Z,re,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Q,Z,re,0);else if(M.depthTexture.format===Ns)jt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,Z,re,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Q,Z,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(B){let M=n.get(B),H=B.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==B.depthTexture){let X=B.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let Y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",Y)};X.addEventListener("dispose",Y),M.__depthDisposeCallback=Y}M.__boundDepthTexture=X}if(B.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let X=0;X<6;X++)Ke(M.__webglFramebuffer[X],B,X);else{let X=B.texture.mipmaps;X&&X.length>0?Ke(M.__webglFramebuffer[0],B,0):Ke(M.__webglFramebuffer,B,0)}else if(H){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=s.createRenderbuffer(),Ct(M.__webglDepthbuffer[X],B,!1);else{let Y=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,re)}}else{let X=B.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Ct(M.__webglDepthbuffer,B,!1);else{let Y=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(B,M,H){let X=n.get(B);M!==void 0&&Ne(X.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&xt(B)}function et(B){let M=B.texture,H=n.get(B),X=n.get(M);B.addEventListener("dispose",x);let Y=B.textures,re=B.isWebGLCubeRenderTarget===!0,le=Y.length>1;if(le||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=M.version,a.memory.textures++),re){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[Z][Q]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(le)for(let Z=0,Q=Y.length;Z<Q;Z++){let ce=n.get(Y[Z]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(B.samples>0&&jt(B)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<Y.length;Z++){let Q=Y[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ce=r.convert(Q.format,Q.colorSpace),Ce=r.convert(Q.type),fe=_(Q.internalFormat,ce,Ce,Q.normalized,Q.colorSpace,B.isXRRenderTarget===!0),ue=Dt(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,fe,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ct(H.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),qe(s.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps&&M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ne(H.__webglFramebuffer[Z][Q],B,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Ne(H.__webglFramebuffer[Z],B,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);p(M)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let Z=0,Q=Y.length;Z<Q;Z++){let ce=Y[Z],Ce=n.get(ce),fe=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(fe=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,Ce.__webglTexture),qe(fe,ce),Ne(H.__webglFramebuffer,B,ce,s.COLOR_ATTACHMENT0+Z,fe,0),p(ce)&&v(fe)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Z=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,X.__webglTexture),qe(Z,M),M.mipmaps&&M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ne(H.__webglFramebuffer[Q],B,M,s.COLOR_ATTACHMENT0,Z,Q);else Ne(H.__webglFramebuffer,B,M,s.COLOR_ATTACHMENT0,Z,0);p(M)&&v(Z),t.unbindTexture()}B.depthBuffer&&xt(B)}function $t(B){let M=B.textures;for(let H=0,X=M.length;H<X;H++){let Y=M[H];if(p(Y)){let re=b(B),le=n.get(Y).__webglTexture;t.bindTexture(re,le),v(re),t.unbindTexture()}}}let Qt=[],ln=[];function hn(B){if(B.samples>0){if(jt(B)===!1){let M=B.textures,H=B.width,X=B.height,Y=s.COLOR_BUFFER_BIT,re=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=n.get(B),Z=M.length>1;if(Z)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let Q=B.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Ce=n.get(M[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ce,0)}s.blitFramebuffer(0,0,H,X,0,0,H,X,Y,s.NEAREST),l===!0&&(Qt.length=0,ln.length=0,Qt.push(s.COLOR_ATTACHMENT0+ce),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Qt.push(re),ln.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ln)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Ce=n.get(M[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,Ce,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let M=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Dt(B){return Math.min(i.maxSamples,B.samples)}function jt(B){let M=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(B){let M=a.render.frame;u.get(B)!==M&&(u.set(B,M),B.update())}function Dn(B,M){let H=B.colorSpace,X=B.format,Y=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||H!==Rn&&H!==os&&(Xe.getTransfer(H)===at?(X!==Cn||Y!==zn)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",H)),M}function ct(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.getTextureUnits=O,this.setTextureUnits=P,this.setTexture2D=j,this.setTexture2DArray=ee,this.setTexture3D=ie,this.setTextureCube=ne,this.rebindTextures=it,this.setupRenderTarget=et,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=jt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function yE(s,e){function t(n,i=os){let r,a=Xe.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return s.BYTE;if(n===Ph)return s.SHORT;if(n===da)return s.UNSIGNED_SHORT;if(n===Mc)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Ni)return s.HALF_FLOAT;if(n===Nh)return s.ALPHA;if(n===Dh)return s.RGB;if(n===Cn)return s.RGBA;if(n===Ii)return s.DEPTH_COMPONENT;if(n===Ns)return s.DEPTH_STENCIL;if(n===wc)return s.RED;if(n===Ro)return s.RED_INTEGER;if(n===Ds)return s.RG;if(n===Ac)return s.RG_INTEGER;if(n===Ic)return s.RGBA_INTEGER;if(n===Po||n===Lo||n===Bo||n===No)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Rc||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===Nc||n===Dc||n===Fc||n===Oc||n===Do||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===Nc)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===zc||n===Vc||n===Hc||n===Gc||n===Wc||n===qc||n===Xc||n===$c||n===jc||n===Yc||n===Zc||n===Kc||n===Jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===eu||n===tu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nu||n===iu||n===Fo||n===su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ha?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function bE(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Uh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,b,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(vE.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xg),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function SE(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){let T=S.program;n.uniformBlockBinding(_,T)}function c(_,S){let T=i[_.id];T===void 0&&(g(_),T=u(_),i[_.id]=T,_.addEventListener("dispose",v));let E=S.program;n.updateUBOMapping(_,E);let x=e.render.frame;r[_.id]!==x&&(h(_),r[_.id]=x)}function u(_){let S=d();_.__bindingPointIndex=S;let T=s.createBuffer(),E=_.__size,x=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,E,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,T),T}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let S=i[_.id],T=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let x=0,w=T.length;x<w;x++){let A=T[x];if(Array.isArray(A))for(let R=0,L=A.length;R<L;R++)f(A[R],x,R,E);else f(A,x,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,S,T,E){if(y(_,S,T,E)===!0){let x=_.__offset,w=_.value;if(Array.isArray(w)){let A=0;for(let R=0;R<w.length;R++){let L=w[R],D=p(L);m(L,_.__data,A),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(A+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(w,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,_.__data)}}function m(_,S,T){typeof _=="number"||typeof _=="boolean"?S[0]=_:_.isMatrix3?(S[0]=_.elements[0],S[1]=_.elements[1],S[2]=_.elements[2],S[3]=0,S[4]=_.elements[3],S[5]=_.elements[4],S[6]=_.elements[5],S[7]=0,S[8]=_.elements[6],S[9]=_.elements[7],S[10]=_.elements[8],S[11]=0):ArrayBuffer.isView(_)?S.set(new _.constructor(_.buffer,_.byteOffset,S.length)):_.toArray(S,T)}function y(_,S,T,E){let x=_.value,w=S+"_"+T;if(E[w]===void 0)return typeof x=="number"||typeof x=="boolean"?E[w]=x:ArrayBuffer.isView(x)?E[w]=x.slice():E[w]=x.clone(),!0;{let A=E[w];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(_){let S=_.uniforms,T=0,E=16;for(let w=0,A=S.length;w<A;w++){let R=Array.isArray(S[w])?S[w]:[S[w]];for(let L=0,D=R.length;L<D;L++){let O=R[L],P=Array.isArray(O.value)?O.value:[O.value];for(let F=0,V=P.length;F<V;F++){let j=P[F],ee=p(j),ie=T%E,ne=ie%ee.boundary,he=ie+ne;T+=ne,he!==0&&E-he<ee.storage&&(T+=E-he),O.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=T,T+=ee.storage}}}let x=T%E;return x>0&&(T+=E-x),_.__size=T,_.__cache={},this}function p(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",_),S}function v(_){let S=_.target;S.removeEventListener("dispose",v);let T=a.indexOf(S.__bindingPointIndex);a.splice(T,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function b(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:b}}function EE(){return Di===null&&(Di=new Ki(ME,16,16,Ds,Ni),Di.name="DFG_LUT",Di.minFilter=Wt,Di.magFilter=Wt,Di.wrapS=ni,Di.wrapT=ni,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Ux,zx,Vx,Hx,Gx,Wx,qx,Xx,$x,jx,Yx,Zx,Kx,Jx,Qx,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,uv,dv,hv,fv,pv,mv,gv,yv,_v,xv,vv,bv,Sv,Mv,Ev,Tv,wv,Av,Iv,Cv,Rv,Pv,Lv,Bv,Nv,Dv,Fv,Ov,kv,Uv,zv,Vv,Hv,Gv,Wv,qv,Xv,$v,jv,Yv,Zv,Kv,Jv,Qv,eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,ub,db,hb,fb,pb,mb,gb,yb,_b,xb,vb,bb,Sb,Mb,Eb,Tb,wb,Ab,Ib,Cb,Rb,Pb,Lb,Bb,Nb,Db,Fb,Ob,kb,Ub,zb,Vb,Hb,Gb,Wb,qb,Xb,$b,jb,Yb,Zb,Kb,Jb,Qb,eS,tS,nS,iS,sS,rS,aS,oS,lS,cS,uS,dS,hS,fS,pS,mS,gS,yS,_S,$e,pe,Fi,lu,xS,Vg,Fs,_g,gr,TS,ko,xg,Wh,qh,Xh,$h,wS,uu,du,OS,Hg,Zh,Gg,Wg,qg,Mg,Eg,Tg,wg,Ag,Kh,Jh,Qh,jh,ma,wM,AM,Rg,PM,cu,OM,kM,zM,HM,WM,XM,jM,JM,tf,nf,aE,uE,dE,hE,fE,Ug,Uo,Yh,_E,xE,sf,rf,vE,Xg,ME,Di,hu,Pt=Me(()=>{Gh();Gh();Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zx=`#ifdef USE_ALPHAHASH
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
#endif`,Vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lv=`#define PI 3.141592653589793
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
} // validated`,cv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uv=`vec3 transformedNormal = objectNormal;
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
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",gv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Ov=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,kv=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,zv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yv=`#if defined( USE_POINTS_UV )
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
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`#ifdef USE_MORPHTARGETS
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
#endif`,nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lb=`#ifdef USE_NORMALMAP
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
#endif`,cb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ub=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_b=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Eb=`float getShadowMask() {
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
}`,Tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Ab=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ib=`#ifdef USE_SKINNING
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
#endif`,Cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bb=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ub=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zb=`uniform sampler2D t2D;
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`#include <common>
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
}`,Xb=`#if DEPTH_PACKING == 3200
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
}`,$b=`#define DISTANCE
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
}`,jb=`#define DISTANCE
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
}`,Yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kb=`uniform float scale;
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
}`,Jb=`uniform vec3 diffuse;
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
}`,Qb=`#include <common>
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
}`,eS=`uniform vec3 diffuse;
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
}`,tS=`#define LAMBERT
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
}`,nS=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,iS=`#define MATCAP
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
}`,sS=`#define MATCAP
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
}`,rS=`#define NORMAL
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
}`,aS=`#define NORMAL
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
}`,oS=`#define PHONG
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
}`,lS=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,cS=`#define STANDARD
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
}`,uS=`#define STANDARD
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
}`,dS=`#define TOON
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
}`,hS=`#define TOON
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
}`,fS=`uniform float size;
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
}`,pS=`uniform vec3 diffuse;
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
}`,mS=`#include <common>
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
}`,gS=`uniform vec3 color;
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
}`,yS=`uniform float rotation;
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
}`,_S=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Ux,alphahash_pars_fragment:zx,alphamap_fragment:Vx,alphamap_pars_fragment:Hx,alphatest_fragment:Gx,alphatest_pars_fragment:Wx,aomap_fragment:qx,aomap_pars_fragment:Xx,batching_pars_vertex:$x,batching_vertex:jx,begin_vertex:Yx,beginnormal_vertex:Zx,bsdfs:Kx,iridescence_fragment:Jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:ev,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:sv,color_pars_fragment:rv,color_pars_vertex:av,color_vertex:ov,common:lv,cube_uv_reflection_fragment:cv,defaultnormal_vertex:uv,displacementmap_pars_vertex:dv,displacementmap_vertex:hv,emissivemap_fragment:fv,emissivemap_pars_fragment:pv,colorspace_fragment:mv,colorspace_pars_fragment:gv,envmap_fragment:yv,envmap_common_pars_fragment:_v,envmap_pars_fragment:xv,envmap_pars_vertex:vv,envmap_physical_pars_fragment:Pv,envmap_vertex:bv,fog_vertex:Sv,fog_pars_vertex:Mv,fog_fragment:Ev,fog_pars_fragment:Tv,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Av,lights_lambert_fragment:Iv,lights_lambert_pars_fragment:Cv,lights_pars_begin:Rv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Bv,lights_phong_fragment:Nv,lights_phong_pars_fragment:Dv,lights_physical_fragment:Fv,lights_physical_pars_fragment:Ov,lights_fragment_begin:kv,lights_fragment_maps:Uv,lights_fragment_end:zv,lightprobes_pars_fragment:Vv,logdepthbuf_fragment:Hv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:qv,map_fragment:Xv,map_pars_fragment:$v,map_particle_fragment:jv,map_particle_pars_fragment:Yv,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Jv,morphcolor_vertex:Qv,morphnormal_vertex:eb,morphtarget_pars_vertex:tb,morphtarget_vertex:nb,normal_fragment_begin:ib,normal_fragment_maps:sb,normal_pars_fragment:rb,normal_pars_vertex:ab,normal_vertex:ob,normalmap_pars_fragment:lb,clearcoat_normal_fragment_begin:cb,clearcoat_normal_fragment_maps:ub,clearcoat_pars_fragment:db,iridescence_pars_fragment:hb,opaque_fragment:fb,packing:pb,premultiplied_alpha_fragment:mb,project_vertex:gb,dithering_fragment:yb,dithering_pars_fragment:_b,roughnessmap_fragment:xb,roughnessmap_pars_fragment:vb,shadowmap_pars_fragment:bb,shadowmap_pars_vertex:Sb,shadowmap_vertex:Mb,shadowmask_pars_fragment:Eb,skinbase_vertex:Tb,skinning_pars_vertex:wb,skinning_vertex:Ab,skinnormal_vertex:Ib,specularmap_fragment:Cb,specularmap_pars_fragment:Rb,tonemapping_fragment:Pb,tonemapping_pars_fragment:Lb,transmission_fragment:Bb,transmission_pars_fragment:Nb,uv_pars_fragment:Db,uv_pars_vertex:Fb,uv_vertex:Ob,worldpos_vertex:kb,background_vert:Ub,background_frag:zb,backgroundCube_vert:Vb,backgroundCube_frag:Hb,cube_vert:Gb,cube_frag:Wb,depth_vert:qb,depth_frag:Xb,distance_vert:$b,distance_frag:jb,equirect_vert:Yb,equirect_frag:Zb,linedashed_vert:Kb,linedashed_frag:Jb,meshbasic_vert:Qb,meshbasic_frag:eS,meshlambert_vert:tS,meshlambert_frag:nS,meshmatcap_vert:iS,meshmatcap_frag:sS,meshnormal_vert:rS,meshnormal_frag:aS,meshphong_vert:oS,meshphong_frag:lS,meshphysical_vert:cS,meshphysical_frag:uS,meshtoon_vert:dS,meshtoon_frag:hS,points_vert:fS,points_frag:pS,shadow_vert:mS,shadow_frag:gS,sprite_vert:yS,sprite_frag:_S},pe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Fi={basic:{uniforms:Tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Tn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Tn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new _e(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Tn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Tn([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Tn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Tn([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Tn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Tn([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Tn([pe.common,pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Tn([pe.lights,pe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Fi.physical={uniforms:Tn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};lu={r:0,b:0,g:0},xS=new Se,Vg=new ze;Vg.set(-1,0,0,0,1,0,0,0,1);Fs=4,_g=[.125,.215,.35,.446,.526,.582],gr=20,TS=256,ko=new Ps,xg=new _e,Wh=null,qh=0,Xh=0,$h=!1,wS=new I,uu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=wS}=r;Wh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Wh,qh,Xh),this._renderer.xr.enabled=$h,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Ni,format:Cn,colorSpace:Rn,depthBuffer:!1},i=vg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vg(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=AS(r)),this._blurMaterial=CS(r,e,t),this._ggxMaterial=IS(r,e,t)}return i}_compileMaterial(e){let t=new ot(new It,e);this._renderer.compile(t,ko)}_sceneToCubeUV(e,t,n,i,r){let l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(xg),d.toneMapping=xi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ot(new ra,new fn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,g=y.material,p=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(xg),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let S=this._cubeSize;pa(i,_*S,b>2?S:0,S,S),d.setRenderTarget(i),p&&d.render(y,l),d.render(e,l)}d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Bs||e.mapping===fr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bg());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;pa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ko)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,f=d*h,{_lodMax:m}=this,y=this._sizeLods[n],g=3*y*(n>m-Fs?n-m+Fs:0),p=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,pa(r,g,p,3*y,2*y),i.setRenderTarget(r),i.render(o,ko),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,pa(e,g,p,3*y,2*y),i.setRenderTarget(e),i.render(o,ko)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Oe("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[i];d.material=c;let h=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gr-1),y=r/m,g=isFinite(r)?1+Math.floor(u*y):gr;g>gr&&Ae(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gr}`);let p=[],v=0;for(let E=0;E<gr;++E){let x=E/y,w=Math.exp(-x*x/2);p.push(w),E===0?v+=w:E<g&&(v+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=m,h.mipInt.value=b-n;let _=this._sizeLods[i],S=3*_*(i>b-Fs?i-b+Fs:0),T=4*(this._cubeSize-_);pa(t,S,T,3*_,2*_),l.setRenderTarget(t),l.render(d,ko)}};du=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ho(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ra(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Bi});r.uniforms.tEquirect.value=t;let a=new ot(i,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=Wt),new _c(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}};OS={[Mh]:"LINEAR_TONE_MAPPING",[Eh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};Hg=new nn,Zh=new ts(1,1),Gg=new io,Wg=new ic,qg=new ho,Mg=[],Eg=[],Tg=new Float32Array(16),wg=new Float32Array(9),Ag=new Float32Array(4);Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sM(t.type)}},Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=EM(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);TM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};wM=37297,AM=0;Rg=new ze;PM={[Mh]:"Linear",[Eh]:"Reinhard",[Th]:"Cineon",[Io]:"ACESFilmic",[Ah]:"AgX",[Ih]:"Neutral",[wh]:"Custom"};cu=new I;OM=/^[ \t]*#include +<([\w\d./]+)>/gm;kM=new Map;zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;HM={[Ao]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};WM={[Bs]:"ENVMAP_TYPE_CUBE",[fr]:"ENVMAP_TYPE_CUBE",[Co]:"ENVMAP_TYPE_CUBE_UV"};XM={[fr]:"ENVMAP_MODE_REFRACTION"};jM={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[Qm]:"ENVMAP_BLENDING_MIX",[eg]:"ENVMAP_BLENDING_ADD"};JM=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nf(e),t.set(e,n)),n}},nf=class{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}};aE=0;uE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dE=`uniform sampler2D shadow_pass;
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
}`,hE=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],fE=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ug=new Se,Uo=new I,Yh=new I;_E=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xE=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:_E,fragmentShader:xE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends mi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new sf,p={},v=t.getContextAttributes(),b=null,_=null,S=[],T=[],E=new be,x=null,w=new Zt;w.viewport=new ht;let A=new Zt;A.viewport=new ht;let R=[w,A],L=new xc,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=S[K];return ae===void 0&&(ae=new ta,S[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=S[K];return ae===void 0&&(ae=new ta,S[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=S[K];return ae===void 0&&(ae=new ta,S[K]=ae),ae.getHandSpace()};function P(K){let ae=T.indexOf(K.inputSource);if(ae===-1)return;let se=S[ae];se!==void 0&&(se.update(K.inputSource,K.frame,c||a),se.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",V);for(let K=0;K<S.length;K++){let ae=T[K];ae!==null&&(T[K]=null,S[K].disconnect(ae))}D=null,O=null,g.reset();for(let K in p)delete p[K];e.setRenderTarget(b),f=null,h=null,d=null,i=null,_=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",F),i.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,De=null,He=null;v.depth&&(He=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?Ns:Ii,De=v.stencil?ha:ri);let Ne={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ne),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new jn(h.textureWidth,h.textureHeight,{format:Cn,type:zn,depthTexture:new ts(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new jn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),qe.setContext(i),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(K){for(let ae=0;ae<K.removed.length;ae++){let se=K.removed[ae],De=T.indexOf(se);De>=0&&(T[De]=null,S[De].disconnect(se))}for(let ae=0;ae<K.added.length;ae++){let se=K.added[ae],De=T.indexOf(se);if(De===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=T.length){T.push(se),De=Ne;break}else if(T[Ne]===null){T[Ne]=se,De=Ne;break}if(De===-1)break}let He=S[De];He&&He.connect(se)}}let j=new I,ee=new I;function ie(K,ae,se){j.setFromMatrixPosition(ae.matrixWorld),ee.setFromMatrixPosition(se.matrixWorld);let De=j.distanceTo(ee),He=ae.projectionMatrix.elements,Ne=se.projectionMatrix.elements,Ct=He[14]/(He[10]-1),Ke=He[14]/(He[10]+1),xt=(He[9]+1)/He[5],it=(He[9]-1)/He[5],et=(He[8]-1)/He[0],$t=(Ne[8]+1)/Ne[0],Qt=Ct*et,ln=Ct*$t,hn=De/(-et+$t),Dt=hn*-et;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Dt),K.translateZ(hn),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),He[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let jt=Ct+hn,U=Ke+hn,Dn=Qt-Dt,ct=ln+(De-Dt),B=xt*Ke/U*jt,M=it*Ke/U*jt;K.projectionMatrix.makePerspective(Dn,ct,B,M,jt,U),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ne(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ae=K.near,se=K.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(se=g.depthFar)),L.near=A.near=w.near=ae,L.far=A.far=w.far=se,(D!==L.near||O!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,O=L.far),L.layers.mask=K.layers.mask|6,w.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let De=K.parent,He=L.cameras;ne(L,De);for(let Ne=0;Ne<He.length;Ne++)ne(He[Ne],De);He.length===2?ie(L,w,A):L.projectionMatrix.copy(w.projectionMatrix),he(K,L,De)};function he(K,ae,se){se===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ur*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let Ve=null;function Je(K,ae){if(u=ae.getViewerPose(c||a),m=ae,u!==null){let se=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let De=!1;se.length!==L.cameras.length&&(L.cameras.length=0,De=!0);for(let Ke=0;Ke<se.length;Ke++){let xt=se[Ke],it=null;if(f!==null)it=f.getViewport(xt);else{let $t=d.getViewSubImage(h,xt);it=$t.viewport,Ke===0&&(e.setRenderTargetTextures(_,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(_))}let et=R[Ke];et===void 0&&(et=new Zt,et.layers.enable(Ke),et.viewport=new ht,R[Ke]=et),et.matrix.fromArray(xt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(xt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(it.x,it.y,it.width,it.height),Ke===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),De===!0&&L.cameras.push(et)}let He=i.enabledFeatures;if(He&&He.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ke=d.getDepthInformation(se[0]);Ke&&Ke.isValid&&Ke.texture&&g.init(Ke,i.renderState)}if(He&&He.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Ke=0;Ke<se.length;Ke++){let xt=se[Ke].camera;if(xt){let it=p[xt];it||(it=new fo,p[xt]=it);let et=d.getCameraImage(xt);it.sourceTexture=et}}}}for(let se=0;se<S.length;se++){let De=T[se],He=S[se];De!==null&&He!==void 0&&He.update(De,ae,c||a)}Ve&&Ve(K,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}let qe=new zg;qe.setAnimationLoop(Je),this.setAnimationLoop=function(K){Ve=K},this.dispose=function(){}}},vE=new Se,Xg=new ze;Xg.set(-1,0,0,0,1,0,0,0,1);ME=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;hu=class{constructor(e={}){let{canvas:t=dg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=zn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=f,g=new Set([Ic,Ac,Ro]),p=new Set([zn,ri,da,ha,Ec,Tc]),v=new Uint32Array(4),b=new Int32Array(4),_=new I,S=null,T=null,E=[],x=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,L=null,D=null,O=null,P=null;this._outputColorSpace=en;let F=0,V=0,j=null,ee=-1,ie=null,ne=new ht,he=new ht,Ve=null,Je=new _e(0),qe=0,K=t.width,ae=t.height,se=1,De=null,He=null,Ne=new ht(0,0,K,ae),Ct=new ht(0,0,K,ae),Ke=!1,xt=new Qi,it=!1,et=!1,$t=new Se,Qt=new I,ln=new ht,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function jt(){return j===null?se:1}let U=n;function Dn(C,z){return t.getContext(C,z)}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Ft,!1),t.addEventListener("webglcontextrestored",wt,!1),t.addEventListener("webglcontextcreationerror",Mi,!1),U===null){let z="webgl2";if(U=Dn(z,C),U===null)throw Dn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(C){throw Oe("WebGLRenderer: "+C.message),C}let ct,B,M,H,X,Y,re,le,Z,Q,ce,Ce,fe,ue,Le,Fe,Ge,k,oe,J,de,ye,te;function Ie(){ct=new PS(U),ct.init(),de=new yE(U,ct),B=new MS(U,ct,e,de),M=new mE(U,ct),B.reversedDepthBuffer&&h&&M.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),P=U.createFramebuffer(),H=new NS(U),X=new tE,Y=new gE(U,ct,M,X,B,de,H),re=new RS(A),le=new kx(U),ye=new bS(U,le),Z=new LS(U,le,H,ye),Q=new FS(U,Z,le,ye,H),k=new DS(U,B,Y),Le=new ES(X),ce=new eE(A,re,ct,B,ye,Le),Ce=new bE(A,X),fe=new iE,ue=new cE(ct),Ge=new vS(A,re,M,Q,m,l),Fe=new pE(A,Q,B),te=new SE(U,H,B,M),oe=new SS(U,ct,H),J=new BS(U,ct,H),H.programs=ce.programs,A.capabilities=B,A.extensions=ct,A.properties=X,A.renderLists=fe,A.shadowMap=Fe,A.state=M,A.info=H}Ie(),y!==zn&&(w=new kS(y,t.width,t.height,o,i,r));let Te=new rf(A,U);this.xr=Te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(C){C!==void 0&&(se=C,this.setSize(K,ae,!1))},this.getSize=function(C){return C.set(K,ae)},this.setSize=function(C,z,$=!0){if(Te.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,ae=z,t.width=Math.floor(C*se),t.height=Math.floor(z*se),$===!0&&(t.style.width=C+"px",t.style.height=z+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(K*se,ae*se).floor()},this.setDrawingBufferSize=function(C,z,$){K=C,ae=z,se=$,t.width=Math.floor(C*$),t.height=Math.floor(z*$),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(y===zn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(Ne)},this.setViewport=function(C,z,$,G){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,z,$,G),M.viewport(ne.copy(Ne).multiplyScalar(se).round())},this.getScissor=function(C){return C.copy(Ct)},this.setScissor=function(C,z,$,G){C.isVector4?Ct.set(C.x,C.y,C.z,C.w):Ct.set(C,z,$,G),M.scissor(he.copy(Ct).multiplyScalar(se).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(C){M.setScissorTest(Ke=C)},this.setOpaqueSort=function(C){De=C},this.setTransparentSort=function(C){He=C},this.getClearColor=function(C){return C.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,$=!0){let G=0;if(C){let W=!1;if(j!==null){let ge=j.texture.format;W=g.has(ge)}if(W){let ge=j.texture.type,ve=p.has(ge),me=Ge.getClearColor(),we=Ge.getClearAlpha(),Re=me.r,We=me.g,je=me.b;ve?(v[0]=Re,v[1]=We,v[2]=je,v[3]=we,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=Re,b[1]=We,b[2]=je,b[3]=we,U.clearBufferiv(U.COLOR,0,b))}else G|=U.COLOR_BUFFER_BIT}z&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",Mi,!1),Ge.dispose(),fe.dispose(),ue.dispose(),X.dispose(),re.dispose(),Q.dispose(),ye.dispose(),te.dispose(),ce.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Op),Te.removeEventListener("sessionend",kp),Ks.stop()};function Ft(C){C.preventDefault(),no("WebGLRenderer: Context Lost."),R=!0}function wt(){no("WebGLRenderer: Context Restored."),R=!1;let C=H.autoReset,z=Fe.enabled,$=Fe.autoUpdate,G=Fe.needsUpdate,W=Fe.type;Ie(),H.autoReset=C,Fe.enabled=z,Fe.autoUpdate=$,Fe.needsUpdate=G,Fe.type=W}function Mi(C){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ei(C){let z=C.target;z.removeEventListener("dispose",Ei),v_(z)}function v_(C){b_(C),X.remove(C)}function b_(C){let z=X.get(C).programs;z!==void 0&&(z.forEach(function($){ce.releaseProgram($)}),C.isShaderMaterial&&ce.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,$,G,W,ge){z===null&&(z=hn);let ve=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=E_(C,z,$,G,W);M.setMaterial(G,ve);let we=$.index,Re=1;if(G.wireframe===!0){if(we=Z.getWireframeAttribute($),we===void 0)return;Re=2}let We=$.drawRange,je=$.attributes.position,Pe=We.start*Re,pt=(We.start+We.count)*Re;ge!==null&&(Pe=Math.max(Pe,ge.start*Re),pt=Math.min(pt,(ge.start+ge.count)*Re)),we!==null?(Pe=Math.max(Pe,0),pt=Math.min(pt,we.count)):je!=null&&(Pe=Math.max(Pe,0),pt=Math.min(pt,je.count));let Vt=pt-Pe;if(Vt<0||Vt===1/0)return;ye.setup(W,G,me,$,we);let Ot,vt=oe;if(we!==null&&(Ot=le.get(we),vt=J,vt.setIndex(Ot)),W.isMesh)G.wireframe===!0?(M.setLineWidth(G.wireframeLinewidth*jt()),vt.setMode(U.LINES)):vt.setMode(U.TRIANGLES);else if(W.isLine){let _n=G.linewidth;_n===void 0&&(_n=1),M.setLineWidth(_n*jt()),W.isLineSegments?vt.setMode(U.LINES):W.isLineLoop?vt.setMode(U.LINE_LOOP):vt.setMode(U.LINE_STRIP)}else W.isPoints?vt.setMode(U.POINTS):W.isSprite&&vt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let _n=W._multiDrawStarts,xe=W._multiDrawCounts,Wn=W._multiDrawCount,tt=we?le.get(we).bytesPerElement:1,ei=X.get(G).currentProgram.getUniforms();for(let Ti=0;Ti<Wn;Ti++)ei.setValue(U,"_gl_DrawID",Ti),vt.render(_n[Ti]/tt,xe[Ti])}else if(W.isInstancedMesh)vt.renderInstances(Pe,Vt,W.count);else if($.isInstancedBufferGeometry){let _n=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,xe=Math.min($.instanceCount,_n);vt.renderInstances(Pe,Vt,xe)}else vt.render(Pe,Vt)};function Fp(C,z,$){C.transparent===!0&&C.side===Nt&&C.forceSinglePass===!1?(C.side=pn,C.needsUpdate=!0,dl(C,z,$),C.side=Mn,C.needsUpdate=!0,dl(C,z,$),C.side=Nt):dl(C,z,$)}this.compile=function(C,z,$=null){$===null&&($=C),T=ue.get($),T.init(z),x.push(T),$.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights();let G=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let ve=0;ve<ge.length;ve++){let me=ge[ve];Fp(me,$,W),G.add(me)}else Fp(ge,$,W),G.add(ge)}),T=x.pop(),G},this.compileAsync=function(C,z,$=null){let G=this.compile(C,z,$);return new Promise(W=>{function ge(){if(G.forEach(function(ve){X.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){W(C);return}setTimeout(ge,10)}ct.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Td=null;function S_(C){Td&&Td(C)}function Op(){Ks.stop()}function kp(){Ks.start()}let Ks=new zg;Ks.setAnimationLoop(S_),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(C){Td=C,Te.setAnimationLoop(C),C===null?Ks.stop():Ks.start()},Te.addEventListener("sessionstart",Op),Te.addEventListener("sessionend",kp),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(C,z);let $=Te.enabled===!0&&Te.isPresenting===!0,G=w!==null&&(j===null||$)&&w.begin(A,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(z),z=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,z,j),T=ue.get(C,x.length),T.init(z),T.state.textureUnits=Y.getTextureUnits(),x.push(T),$t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),xt.setFromProjectionMatrix($t,ii,z.reversedDepth),et=this.localClippingEnabled,it=Le.init(this.clippingPlanes,et),S=fe.get(C,E.length),S.init(),E.push(S),Te.enabled===!0&&Te.isPresenting===!0){let ve=A.xr.getDepthSensingMesh();ve!==null&&wd(ve,z,-1/0,A.sortObjects)}wd(C,z,0,A.sortObjects),S.finish(),A.sortObjects===!0&&S.sort(De,He,z.reversedDepth),Dt=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Dt&&Ge.addToRenderList(S,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),it===!0&&Le.beginShadows();let W=T.state.shadowsArray;if(Fe.render(W,C,z),it===!0&&Le.endShadows(),(G&&w.hasRenderPass())===!1){let ve=S.opaque,me=S.transmissive;if(T.setupLights(),z.isArrayCamera){let we=z.cameras;if(me.length>0)for(let Re=0,We=we.length;Re<We;Re++){let je=we[Re];zp(ve,me,C,je)}Dt&&Ge.render(C);for(let Re=0,We=we.length;Re<We;Re++){let je=we[Re];Up(S,C,je,je.viewport)}}else me.length>0&&zp(ve,me,C,z),Dt&&Ge.render(C),Up(S,C,z)}j!==null&&V===0&&(Y.updateMultisampleRenderTarget(j),Y.updateRenderTargetMipmap(j)),G&&w.end(A),C.isScene===!0&&C.onAfterRender(A,C,z),ye.resetDefaultState(),ee=-1,ie=null,x.pop(),x.length>0?(T=x[x.length-1],Y.setTextureUnits(T.state.textureUnits),it===!0&&Le.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,L!==null&&L.renderEnd()};function wd(C,z,$,G){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLightProbeGrid)T.pushLightProbeGrid(C);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||xt.intersectsSprite(C)){G&&ln.setFromMatrixPosition(C.matrixWorld).applyMatrix4($t);let ve=Q.update(C),me=C.material;me.visible&&S.push(C,ve,me,$,ln.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||xt.intersectsObject(C))){let ve=Q.update(C),me=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ln.copy(C.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ln.copy(ve.boundingSphere.center)),ln.applyMatrix4(C.matrixWorld).applyMatrix4($t)),Array.isArray(me)){let we=ve.groups;for(let Re=0,We=we.length;Re<We;Re++){let je=we[Re],Pe=me[je.materialIndex];Pe&&Pe.visible&&S.push(C,ve,Pe,$,ln.z,je)}}else me.visible&&S.push(C,ve,me,$,ln.z,null)}}let ge=C.children;for(let ve=0,me=ge.length;ve<me;ve++)wd(ge[ve],z,$,G)}function Up(C,z,$,G){let{opaque:W,transmissive:ge,transparent:ve}=C;T.setupLightsView($),it===!0&&Le.setGlobalState(A.clippingPlanes,$),G&&M.viewport(ne.copy(G)),W.length>0&&ul(W,z,$),ge.length>0&&ul(ge,z,$),ve.length>0&&ul(ve,z,$),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function zp(C,z,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Pe=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new jn(1,1,{generateMipmaps:!0,type:Pe?Ni:zn,minFilter:vi,samples:Math.max(4,B.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ge=T.state.transmissionRenderTarget[G.id],ve=G.viewport||ne;ge.setSize(ve.z*A.transmissionResolutionScale,ve.w*A.transmissionResolutionScale);let me=A.getRenderTarget(),we=A.getActiveCubeFace(),Re=A.getActiveMipmapLevel();A.setRenderTarget(ge),A.getClearColor(Je),qe=A.getClearAlpha(),qe<1&&A.setClearColor(16777215,.5),A.clear(),Dt&&Ge.render($);let We=A.toneMapping;A.toneMapping=xi;let je=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),it===!0&&Le.setGlobalState(A.clippingPlanes,G),ul(C,$,G),Y.updateMultisampleRenderTarget(ge),Y.updateRenderTargetMipmap(ge),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let pt=0,Vt=z.length;pt<Vt;pt++){let Ot=z[pt],{object:vt,geometry:_n,material:xe,group:Wn}=Ot;if(xe.side===Nt&&vt.layers.test(G.layers)){let tt=xe.side;xe.side=pn,xe.needsUpdate=!0,Vp(vt,$,G,_n,xe,Wn),xe.side=tt,xe.needsUpdate=!0,Pe=!0}}Pe===!0&&(Y.updateMultisampleRenderTarget(ge),Y.updateRenderTargetMipmap(ge))}A.setRenderTarget(me,we,Re),A.setClearColor(Je,qe),je!==void 0&&(G.viewport=je),A.toneMapping=We}function ul(C,z,$){let G=z.isScene===!0?z.overrideMaterial:null;for(let W=0,ge=C.length;W<ge;W++){let ve=C[W],{object:me,geometry:we,group:Re}=ve,We=ve.material;We.allowOverride===!0&&G!==null&&(We=G),me.layers.test($.layers)&&Vp(me,z,$,we,We,Re)}}function Vp(C,z,$,G,W,ge){C.onBeforeRender(A,z,$,G,W,ge),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(A,z,$,G,C,ge),W.transparent===!0&&W.side===Nt&&W.forceSinglePass===!1?(W.side=pn,W.needsUpdate=!0,A.renderBufferDirect($,z,G,W,C,ge),W.side=Mn,W.needsUpdate=!0,A.renderBufferDirect($,z,G,W,C,ge),W.side=Nt):A.renderBufferDirect($,z,G,W,C,ge),C.onAfterRender(A,z,$,G,W,ge)}function dl(C,z,$){z.isScene!==!0&&(z=hn);let G=X.get(C),W=T.state.lights,ge=T.state.shadowsArray,ve=W.state.version,me=ce.getParameters(C,W.state,ge,z,$,T.state.lightProbeGridArray),we=ce.getProgramCacheKey(me),Re=G.programs;G.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,G.fog=z.fog;let We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;G.envMap=re.get(C.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Re===void 0&&(C.addEventListener("dispose",Ei),Re=new Map,G.programs=Re);let je=Re.get(we);if(je!==void 0){if(G.currentProgram===je&&G.lightsStateVersion===ve)return Gp(C,me),je}else me.uniforms=ce.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,$,me),C.onBeforeCompile(me,A),je=ce.acquireProgram(me,we),Re.set(we,je),G.uniforms=me.uniforms;let Pe=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pe.clippingPlanes=Le.uniform),Gp(C,me),G.needsLights=w_(C),G.lightsStateVersion=ve,G.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=T.state.lightProbeGridArray.length>0,G.currentProgram=je,G.uniformsList=null,je}function Hp(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=ma.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Gp(C,z){let $=X.get(C);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function M_(C,z){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;_.setFromMatrixPosition(z.matrixWorld);for(let $=0,G=C.length;$<G;$++){let W=C[$];if(W.texture!==null&&W.boundingBox.containsPoint(_))return W}return null}function E_(C,z,$,G,W){z.isScene!==!0&&(z=hn),Y.resetTextureUnits();let ge=z.fog,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?z.environment:null,me=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xe.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Re=re.get(G.envMap||ve,we),We=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,je=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!$.morphAttributes.position,pt=!!$.morphAttributes.normal,Vt=!!$.morphAttributes.color,Ot=xi;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ot=A.toneMapping);let vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_n=vt!==void 0?vt.length:0,xe=X.get(G),Wn=T.state.lights;if(it===!0&&(et===!0||C!==ie)){let At=C===ie&&G.id===ee;Le.setState(G,C,At)}let tt=!1;G.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==Wn.state.version||xe.outputColorSpace!==me||W.isBatchedMesh&&xe.batching===!1||!W.isBatchedMesh&&xe.batching===!0||W.isBatchedMesh&&xe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&xe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&xe.instancing===!1||!W.isInstancedMesh&&xe.instancing===!0||W.isSkinnedMesh&&xe.skinning===!1||!W.isSkinnedMesh&&xe.skinning===!0||W.isInstancedMesh&&xe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&xe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&xe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&xe.instancingMorph===!1&&W.morphTexture!==null||xe.envMap!==Re||G.fog===!0&&xe.fog!==ge||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Le.numPlanes||xe.numIntersection!==Le.numIntersection)||xe.vertexAlphas!==We||xe.vertexTangents!==je||xe.morphTargets!==Pe||xe.morphNormals!==pt||xe.morphColors!==Vt||xe.toneMapping!==Ot||xe.morphTargetsCount!==_n||!!xe.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(tt=!0):(tt=!0,xe.__version=G.version);let ei=xe.currentProgram;tt===!0&&(ei=dl(G,z,W),L&&G.isNodeMaterial&&L.onUpdateProgram(G,ei,xe));let Ti=!1,ms=!1,Cr=!1,bt=ei.getUniforms(),Ht=xe.uniforms;if(M.useProgram(ei.program)&&(Ti=!0,ms=!0,Cr=!0),G.id!==ee&&(ee=G.id,ms=!0),xe.needsLights){let At=M_(T.state.lightProbeGridArray,W);xe.lightProbeGrid!==At&&(xe.lightProbeGrid=At,ms=!0)}if(Ti||ie!==C){M.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),bt.setValue(U,"projectionMatrix",C.projectionMatrix),bt.setValue(U,"viewMatrix",C.matrixWorldInverse);let ys=bt.map.cameraPosition;ys!==void 0&&ys.setValue(U,Qt.setFromMatrixPosition(C.matrixWorld)),B.logarithmicDepthBuffer&&bt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&bt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),ie!==C&&(ie=C,ms=!0,Cr=!0)}if(xe.needsLights&&(Wn.state.directionalShadowMap.length>0&&bt.setValue(U,"directionalShadowMap",Wn.state.directionalShadowMap,Y),Wn.state.spotShadowMap.length>0&&bt.setValue(U,"spotShadowMap",Wn.state.spotShadowMap,Y),Wn.state.pointShadowMap.length>0&&bt.setValue(U,"pointShadowMap",Wn.state.pointShadowMap,Y)),W.isSkinnedMesh){bt.setOptional(U,W,"bindMatrix"),bt.setOptional(U,W,"bindMatrixInverse");let At=W.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),bt.setValue(U,"boneTexture",At.boneTexture,Y))}W.isBatchedMesh&&(bt.setOptional(U,W,"batchingTexture"),bt.setValue(U,"batchingTexture",W._matricesTexture,Y),bt.setOptional(U,W,"batchingIdTexture"),bt.setValue(U,"batchingIdTexture",W._indirectTexture,Y),bt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&bt.setValue(U,"batchingColorTexture",W._colorsTexture,Y));let gs=$.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&k.update(W,$,ei),(ms||xe.receiveShadow!==W.receiveShadow)&&(xe.receiveShadow=W.receiveShadow,bt.setValue(U,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&z.environment!==null&&(Ht.envMapIntensity.value=z.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=EE()),ms){if(bt.setValue(U,"toneMappingExposure",A.toneMappingExposure),xe.needsLights&&T_(Ht,Cr),ge&&G.fog===!0&&Ce.refreshFogUniforms(Ht,ge),Ce.refreshMaterialUniforms(Ht,G,se,ae,T.state.transmissionRenderTarget[C.id]),xe.needsLights&&xe.lightProbeGrid){let At=xe.lightProbeGrid;Ht.probesSH.value=At.texture,Ht.probesMin.value.copy(At.boundingBox.min),Ht.probesMax.value.copy(At.boundingBox.max),Ht.probesResolution.value.copy(At.resolution)}ma.upload(U,Hp(xe),Ht,Y)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ma.upload(U,Hp(xe),Ht,Y),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&bt.setValue(U,"center",W.center),bt.setValue(U,"modelViewMatrix",W.modelViewMatrix),bt.setValue(U,"normalMatrix",W.normalMatrix),bt.setValue(U,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let At=G.uniformsGroups;for(let ys=0,Rr=At.length;ys<Rr;ys++){let Wp=At[ys];te.update(Wp,ei),te.bind(Wp,ei)}}return ei}function T_(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function w_(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,z,$){let G=X.get(C);G.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),X.get(C.texture).__webglTexture=z,X.get(C.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let $=X.get(C);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,$=0){j=C,F=z,V=$;let G=null,W=!1,ge=!1;if(C){let me=X.get(C);if(me.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(C.viewport),he.copy(C.scissor),Ve=C.scissorTest,M.viewport(ne),M.scissor(he),M.setScissorTest(Ve),ee=-1;return}else if(me.__webglFramebuffer===void 0)Y.setupRenderTarget(C);else if(me.__hasExternalTextures)Y.rebindTextures(C,X.get(C.texture).__webglTexture,X.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(me.__boundDepthTexture!==We){if(We!==null&&X.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(C)}}let we=C.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);let Re=X.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Re[z])?G=Re[z][$]:G=Re[z],W=!0):C.samples>0&&Y.useMultisampledRTT(C)===!1?G=X.get(C).__webglMultisampledFramebuffer:Array.isArray(Re)?G=Re[$]:G=Re,ne.copy(C.viewport),he.copy(C.scissor),Ve=C.scissorTest}else ne.copy(Ne).multiplyScalar(se).floor(),he.copy(Ct).multiplyScalar(se).floor(),Ve=Ke;if($!==0&&(G=D),M.bindFramebuffer(U.FRAMEBUFFER,G)&&M.drawBuffers(C,G),M.viewport(ne),M.scissor(he),M.setScissorTest(Ve),W){let me=X.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,me.__webglTexture,$)}else if(ge){let me=z;for(let we=0;we<C.textures.length;we++){let Re=X.get(C.textures[we]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+we,Re.__webglTexture,$,me)}}else if(C!==null&&$!==0){let me=X.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,$)}ee=-1},this.readRenderTargetPixels=function(C,z,$,G,W,ge,ve,me=0){if(!(C&&C.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){M.bindFramebuffer(U.FRAMEBUFFER,we);try{let Re=C.textures[me],We=Re.format,je=Re.type;if(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me),!B.textureFormatReadable(We)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(je)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-G&&$>=0&&$<=C.height-W&&U.readPixels(z,$,G,W,de.convert(We),de.convert(je),ge)}finally{let Re=j!==null?X.get(j).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(C,z,$,G,W,ge,ve,me=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we)if(z>=0&&z<=C.width-G&&$>=0&&$<=C.height-W){M.bindFramebuffer(U.FRAMEBUFFER,we);let Re=C.textures[me],We=Re.format,je=Re.type;if(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me),!B.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),U.readPixels(z,$,G,W,de.convert(We),de.convert(je),0);let pt=j!==null?X.get(j).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,pt);let Vt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fg(U,Vt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.deleteBuffer(Pe),U.deleteSync(Vt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,$=0){let G=Math.pow(2,-$),W=Math.floor(C.image.width*G),ge=Math.floor(C.image.height*G),ve=z!==null?z.x:0,me=z!==null?z.y:0;Y.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,ve,me,W,ge),M.unbindTexture()},this.copyTextureToTexture=function(C,z,$=null,G=null,W=0,ge=0){let ve,me,we,Re,We,je,Pe,pt,Vt,Ot=C.isCompressedTexture?C.mipmaps[ge]:C.image;if($!==null)ve=$.max.x-$.min.x,me=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,Re=$.min.x,We=$.min.y,je=$.isBox3?$.min.z:0;else{let Ht=Math.pow(2,-W);ve=Math.floor(Ot.width*Ht),me=Math.floor(Ot.height*Ht),C.isDataArrayTexture?we=Ot.depth:C.isData3DTexture?we=Math.floor(Ot.depth*Ht):we=1,Re=0,We=0,je=0}G!==null?(Pe=G.x,pt=G.y,Vt=G.z):(Pe=0,pt=0,Vt=0);let vt=de.convert(z.format),_n=de.convert(z.type),xe;z.isData3DTexture?(Y.setTexture3D(z,0),xe=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Y.setTexture2DArray(z,0),xe=U.TEXTURE_2D_ARRAY):(Y.setTexture2D(z,0),xe=U.TEXTURE_2D),M.activeTexture(U.TEXTURE0),M.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),M.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),M.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Wn=M.getParameter(U.UNPACK_ROW_LENGTH),tt=M.getParameter(U.UNPACK_IMAGE_HEIGHT),ei=M.getParameter(U.UNPACK_SKIP_PIXELS),Ti=M.getParameter(U.UNPACK_SKIP_ROWS),ms=M.getParameter(U.UNPACK_SKIP_IMAGES);M.pixelStorei(U.UNPACK_ROW_LENGTH,Ot.width),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ot.height),M.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),M.pixelStorei(U.UNPACK_SKIP_ROWS,We),M.pixelStorei(U.UNPACK_SKIP_IMAGES,je);let Cr=C.isDataArrayTexture||C.isData3DTexture,bt=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let Ht=X.get(C),gs=X.get(z),At=X.get(Ht.__renderTarget),ys=X.get(gs.__renderTarget);M.bindFramebuffer(U.READ_FRAMEBUFFER,At.__webglFramebuffer),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let Rr=0;Rr<we;Rr++)Cr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(C).__webglTexture,W,je+Rr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(z).__webglTexture,ge,Vt+Rr)),U.blitFramebuffer(Re,We,ve,me,Pe,pt,ve,me,U.DEPTH_BUFFER_BIT,U.NEAREST);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||X.has(C)){let Ht=X.get(C),gs=X.get(z);M.bindFramebuffer(U.READ_FRAMEBUFFER,O),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,P);for(let At=0;At<we;At++)Cr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,W,je+At):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,W),bt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gs.__webglTexture,ge,Vt+At):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gs.__webglTexture,ge),W!==0?U.blitFramebuffer(Re,We,ve,me,Pe,pt,ve,me,U.COLOR_BUFFER_BIT,U.NEAREST):bt?U.copyTexSubImage3D(xe,ge,Pe,pt,Vt+At,Re,We,ve,me):U.copyTexSubImage2D(xe,ge,Pe,pt,Re,We,ve,me);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bt?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(xe,ge,Pe,pt,Vt,ve,me,we,vt,_n,Ot.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(xe,ge,Pe,pt,Vt,ve,me,we,vt,Ot.data):U.texSubImage3D(xe,ge,Pe,pt,Vt,ve,me,we,vt,_n,Ot):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ge,Pe,pt,ve,me,vt,_n,Ot.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ge,Pe,pt,Ot.width,Ot.height,vt,Ot.data):U.texSubImage2D(U.TEXTURE_2D,ge,Pe,pt,ve,me,vt,_n,Ot);M.pixelStorei(U.UNPACK_ROW_LENGTH,Wn),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt),M.pixelStorei(U.UNPACK_SKIP_PIXELS,ei),M.pixelStorei(U.UNPACK_SKIP_ROWS,Ti),M.pixelStorei(U.UNPACK_SKIP_IMAGES,ms),ge===0&&z.generateMipmaps&&U.generateMipmap(xe),M.unbindTexture()},this.initRenderTarget=function(C){X.get(C).__webglFramebuffer===void 0&&Y.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Y.setTextureCube(C,0):C.isData3DTexture?Y.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Y.setTexture2DArray(C,0):Y.setTexture2D(C,0),M.unbindTexture()},this.resetState=function(){F=0,V=0,j=null,M.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}});function wE(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function AE(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function IE(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yg),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function CE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=mt.DOLLY;break;case Ls.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=mt.ROTATE}break;case Ls.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(lf)}function RE(s){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function PE(s){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(s.preventDefault(),this.dispatchEvent(lf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Yg))}function LE(s){this.enabled!==!1&&this._handleKeyDown(s)}function BE(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=mt.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=mt.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(lf)}function NE(s){switch(this._trackPointer(s),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=mt.NONE}}function DE(s){this.enabled!==!1&&s.preventDefault()}function FE(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function OE(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $g,lf,Yg,mu,jg,TE,an,Vn,mt,of,gu,Zg=Me(()=>{Pt();$g={type:"change"},lf={type:"start"},Yg={type:"end"},mu=new si,jg=new un,TE=Math.cos(70*Ln.DEG2RAD),an=new I,Vn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},of=1e-6,gu=class extends wo{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ls.ROTATE,MIDDLE:Ls.DOLLY,RIGHT:Ls.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new En,this._lastTargetPosition=new I,this._quat=new En().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new la,this._sphericalDelta=new la,this._scale=1,this._panOffset=new I,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new I,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AE.bind(this),this._onPointerDown=wE.bind(this),this._onPointerUp=IE.bind(this),this._onContextMenu=DE.bind(this),this._onMouseWheel=PE.bind(this),this._onKeyDown=LE.bind(this),this._onTouchStart=BE.bind(this),this._onTouchMove=NE.bind(this),this._onMouseDown=CE.bind(this),this._onMouseMove=RE.bind(this),this._interceptControlDown=FE.bind(this),this._interceptControlUp=OE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($g),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Vn:n>Math.PI&&(n-=Vn),i<-Math.PI?i+=Vn:i>Math.PI&&(i-=Vn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=an.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(mu.origin.copy(this.object.position),mu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mu.direction))<TE?this.object.lookAt(this.target):(jg.setFromNormalAndCoplanarPoint(this.object.up,this.target),mu.intersectPlane(jg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>of||8*(1-this._lastQuaternion.dot(this.object.quaternion))>of||this._lastTargetPosition.distanceToSquared(this.target)>of?(this.dispatchEvent($g),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;an.copy(i).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function cf(s,e){if(e===Fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===fa||e===Oo){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===fa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Kg=Me(()=>{Pt()});function Jg(s){let e=new Map,t=new Map,n=s.clone();return Qg(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Qg(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Qg(s.children[n],e.children[n],t)}var e0=Me(()=>{});function kE(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function qt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function VE(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mn})),s.DefaultMaterial}function yr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function HE(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(h)}if(i){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function GE(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function WE(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hf(t.attributes):e=s.indices+":"+hf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+hf(s.targets[n]);return e}function hf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ff(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qE(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function $E(s,e,t){let n=e.attributes,i=new ke;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let u=Ff(ya[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){let y=Ff(ya[h.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Kt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function s0(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Df[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Xe.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Oi(s,e),$E(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?HE(s,e.targets,t):s})}var yu,Ye,ff,pf,mf,gf,yf,_f,xf,vf,bf,Sf,Mf,Ef,Tf,wf,Af,If,_u,Cf,r0,Vo,t0,Rf,Pf,Lf,Bf,xu,UE,Nf,ai,ya,n0,i0,uf,Df,ks,zE,df,XE,Of,a0=Me(()=>{Pt();Kg();e0();yu=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new _u(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _u(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cf(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);a=as.resolveURL(c,this.path)}else a=as.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new oa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===r0){try{a[Ye.KHR_BINARY_GLTF]=new Rf(e)}catch(d){i&&i(d);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Of(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case Ye.KHR_MATERIALS_UNLIT:a[d]=new pf;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[d]=new Pf(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[d]=new Lf;break;case Ye.KHR_MESH_QUANTIZATION:a[d]=new Bf;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ff=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new _e(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Rn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new So(u),c.distance=d;break;case"spot":c=new bo(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},pf=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){let i=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(i)}},mf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(r,r)}return Promise.all(i)}},yf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},xf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,en)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},vf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},bf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(r[0],r[1],r[2],Rn),Promise.all(i)}},Sf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(r[0],r[1],r[2],Rn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,en)),Promise.all(i)}},Ef=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Tf=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},wf=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Af=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},If=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},_u=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,d=i.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,i.mode,i.filter),f})})}else return null}},Cf=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let m of d){let y=new Se,g=new I,p=new En,v=new I(1,1,1),b=new co(m.geometry,m.material,h);for(let _=0;_<h;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,y.compose(g,p,v));for(let _ in l)if(_==="_COLOR_0"){let S=l[_];b.instanceColor=new Ts(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);Rt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},r0="glTF",Vo=12,t0={JSON:1313821514,BIN:5130562},Rf=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==r0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Vo,r=new DataView(e,Vo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===t0.JSON){let c=new Uint8Array(e,Vo+a,o);this.content=n.decode(c)}else if(l===t0.BIN){let c=Vo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let d=Df[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Df[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=ya[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){i.decodeDracoFile(u,function(f){for(let m in f.attributes){let y=f.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}d(f)},o,c,Rn,h)})})}},Lf=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bf=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},xu=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,d=(n-t)/u,h=d*d,f=h*d,m=e*c,y=m-c,g=-2*f+3*h,p=f-h,v=1-g,b=p-h+d;for(let _=0;_!==o;_++){let S=a[y+_+o],T=a[y+_+l]*u,E=a[m+_+o],x=a[m+_]*u;r[_]=v*S+b*T+g*E+p*x}return r}},UE=new En,Nf=class extends xu{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return UE.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ya={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n0={9728:Gt,9729:Wt,9984:Sc,9985:ua,9986:pr,9987:vi},i0={33071:ni,33648:Yr,10497:$n},uf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Df={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zE={CUBICSPLINE:void 0,LINEAR:cr,STEP:lr},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};XE=new Se,Of=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new kE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new yo(this.options.manager):this.textureLoader=new Eo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return yr(r,o,i),Oi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(as.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=uf[i.type],o=ya[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new dt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=uf[i.type],c=ya[i.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,y,g;if(f&&f!==d){let p=Math.floor(h/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(v);b||(y=new c(o,p*f,i.count*f/u),b=new na(y,f/u),t.cache.add(v,b)),g=new ia(b,l,h%f/u,m)}else o===null?y=new c(i.count*l):y=new c(o,h,i.count*l),g=new dt(y,l,m);if(i.sparse!==void 0){let p=uf.SCALAR,v=ya[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new v(a[1],b,i.sparse.count*p),T=new c(a[2],_,i.sparse.count*l);o!==null&&(g=new dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,x=S.length;E<x;E++){let w=S[E];if(g.setX(w,T[E*l]),l>=2&&g.setY(w,T[E*l+1]),l>=3&&g.setZ(w,T[E*l+2]),l>=4&&g.setW(w,T[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=n0[h.magFilter]||Wt,u.minFilter=n0[h.minFilter]||vi,u.wrapS=i0[h.wrapS]||$n,u.wrapT=i0[h.wrapT]||$n,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==Wt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(d){return new Promise(function(h,f){let m=h;t.isImageBitmapLoader===!0&&(m=function(y){let g=new nn(y);g.needsUpdate=!0,h(g)}),t.load(as.resolveURL(d,r.path),m,void 0,f)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Oi(d,a),d.userData.mimeType=a.mimeType||qE(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new es,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ws,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ut}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let d=i[Ye.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Rn),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,en)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Nt);let u=r.alphaMode||df.OPAQUE;if(u===df.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===df.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==fn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==fn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==fn){let d=r.emissiveFactor;o.emissive=new _e().setRGB(d[0],d[1],d[2],Rn)}return r.emissiveTexture!==void 0&&a!==fn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,en)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Oi(d,r),t.associations.set(d,{materials:e}),r.extensions&&yr(i,d,r),d})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return s0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=WE(c),d=i[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=s0(new It,c,t),i[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?VE(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,m=u.length;f<m;f++){let y=u[f],g=a[f],p,v=c[f];if(g.mode===ai.TRIANGLES||g.mode===ai.TRIANGLE_STRIP||g.mode===ai.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new oo(y,v):new ot(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ai.TRIANGLE_STRIP?p.geometry=cf(p.geometry,Oo):g.mode===ai.TRIANGLE_FAN&&(p.geometry=cf(p.geometry,fa));else if(g.mode===ai.LINES)p=new Ri(y,v);else if(g.mode===ai.LINE_STRIP)p=new Ci(y,v);else if(g.mode===ai.LINE_LOOP)p=new As(y,v);else if(g.mode===ai.POINTS)p=new gi(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&GE(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Oi(p,r),g.extensions&&yr(i,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&yr(i,d[0],r),d[0];let h=new Sn;r.extensions&&yr(i,h,r),t.associations.set(h,{meshes:e});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(Ln.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ps(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let d=a[c];if(d){o.push(d);let h=new Se;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new lo(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=i.channels.length;d<h;d++){let f=i.channels[d],m=i.samplers[f.sampler],y=f.target,g=y.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],m=d[2],y=d[3],g=d[4],p=[];for(let b=0,_=h.length;b<_;b++){let S=h[b],T=f[b],E=m[b],x=y[b],w=g[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let A=n._createAnimationTracks(S,T,E,x,w);if(A)for(let R=0;R<A.length;R++)p.push(A[R])}let v=new go(r,void 0,p);return Oi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,XE)});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,m=d[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new sa:c.length>1?u=new Sn:c.length===1?u=c[0]:u=new Rt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Oi(u,r),r.extensions&&yr(n,u,r),r.matrix!==void 0){let d=new Se;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Sn;n.name&&(r.name=i.createUniqueName(n.name)),Oi(r,n),n.extensions&&yr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++){let h=l[u];h.parent!==null?r.add(Jg(h)):r.add(h)}let c=u=>{let d=new Map;for(let[h,f]of i.associations)(h instanceof On||h instanceof nn)&&d.set(h,f);return u.traverse(h=>{let f=i.associations.get(h);f!=null&&d.set(h,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ks[r.path]===ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ks[r.path]){case ks.weights:u=is;break;case ks.rotation:u=ss;break;case ks.translation:case ks.scale:u=Cs;break;default:n.itemSize===1?u=is:u=Cs;break}let d=i.interpolation!==void 0?zE[i.interpolation]:cr,h=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let y=new u(l[f]+"."+ks[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ff(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ss?Nf:xu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var _a,Ho,vu,bu=Me(()=>{_a=Math.pow(2,-24),Ho=Symbol("SKIP_GENERATION"),vu={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ho]:!1}});function Mt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function Go(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function kf(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],a=i-r,o=i+r;a<t[n]&&(t[n]=a),o>t[n+3]&&(t[n+3]=o)}}function Su(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}var Us=Me(()=>{});function Qe(s,e){return e[s+15]===65535}function lt(s,e){return e[s+6]}function gt(s,e){return e[s+14]}function st(s){return s+8}function rt(s,e){let t=e[s+6];return s+t*8}function xa(s,e){return e[s+7]}var Hn=Me(()=>{});function Mu(s,e,t,n,i){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,u=-1/0,d=1/0,h=1/0,f=1/0,m=-1/0,y=-1/0,g=-1/0,p=s.offset||0;for(let v=(e-p)*6,b=(e+t-p)*6;v<b;v+=6){let _=s[v+0],S=s[v+1],T=_-S,E=_+S;T<r&&(r=T),E>l&&(l=E),_<d&&(d=_),_>m&&(m=_);let x=s[v+2],w=s[v+3],A=x-w,R=x+w;A<a&&(a=A),R>c&&(c=R),x<h&&(h=x),x>y&&(y=x);let L=s[v+4],D=s[v+5],O=L-D,P=L+D;O<o&&(o=O),P>u&&(u=P),L<f&&(f=L),L>g&&(g=L)}n[0]=r,n[1]=a,n[2]=o,n[3]=l,n[4]=c,n[5]=u,i[0]=d,i[1]=h,i[2]=f,i[3]=m,i[4]=y,i[5]=g}var o0=Me(()=>{});function ZE(s,e,t,n){for(let i=0;i<3;i++){let r=e[s+2*i],a=e[s+2*i+1],o=r-a,l=r+a;o<t[n+i]&&(t[n+i]=o),l>t[n+i+3]&&(t[n+i+3]=l)}}function u0(s,e){let t=s[e+3]-s[e],n=s[e+4]-s[e+1],i=s[e+5]-s[e+2];return 2*(t*n+n*i+i*t)}function d0(s,e,t,n,i,r){let a=-1,o=0;if(r===0)a=Go(e),a!==-1&&(o=(e[a]+e[a+3])/2);else if(r===1)a=Go(s),a!==-1&&(o=KE(t,n,i,a));else if(r===2){let l=Su(s),c=1.25*i,u=t.offset||0,d=(n-u)*6,h=(n+i-u)*6;for(let f=0;f<3;f++){let m=e[f],p=(e[f+3]-m)/Ui;if(i<zf){for(let v=0;v<i;v++){let b=d+v*6,_=t[b+2*f],S=v;for(;S>0&&t[zs[S-1]+2*f]>_;)zs[S]=zs[S-1],S--;zs[S]=b}for(let v=0;v<3;v++)bi[v]=1/0,bi[v+3]=-1/0,Eu[v]=1/0,Eu[v+3]=-1/0;for(let v=i-1;v>=0;v--)kf(zs[v],t,Eu),c0.set(Eu,v*6);for(let v=0;v<i-1;v++){kf(zs[v],t,bi);let b=t[zs[v+1]+2*f];if(t[zs[v]+2*f]===b)continue;let _=v+1,S=i-_,T=Su(bi)/l,E=u0(c0,_*6)/l,x=1+1.25*(T*_+E*S);x<c&&(a=f,c=x,o=b)}}else{for(let _=0;_<Ui;_++){Uf[_]=0;for(let S=0;S<3;S++)ki[_*6+S]=1/0,ki[_*6+S+3]=-1/0}for(let _=d;_<h;_+=6){let E=~~((t[_+2*f]-m)/p);E>=Ui&&(E=Ui-1),Uf[E]++,ZE(_,t,ki,E*6)}let v=(Ui-1)*6;for(let _=0;_<6;_++)va[v+_]=ki[v+_];for(let _=Ui-2;_>=0;_--){let S=_*6,T=S+6;for(let E=0;E<3;E++)va[S+E]=Math.min(ki[S+E],va[T+E]),va[S+E+3]=Math.max(ki[S+E+3],va[T+E+3])}let b=0;for(let _=0;_<Ui-1;_++){let S=_*6,T=Uf[_];if(T!==0)for(let R=0;R<3;R++)b===0?(bi[R]=ki[S+R],bi[R+3]=ki[S+R+3]):(bi[R]=Math.min(bi[R],ki[S+R]),bi[R+3]=Math.max(bi[R+3],ki[S+R+3]));b+=T;let E=0,x=0;b!==0&&(E=Su(bi)/l);let w=i-b;w!==0&&(x=u0(va,S+6)/l);let A=1+1.25*(E*b+x*w);A<c&&(a=f,c=A,o=m+p+_*p)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:a,pos:o}}function KE(s,e,t,n){let i=0,r=s.offset;for(let a=e,o=e+t;a<o;a++)i+=s[(a-r)*6+n*2];return i/t}var Ui,zf,Uf,ki,va,bi,Eu,zs,c0,h0=Me(()=>{Us();Ui=8,zf=8,Uf=new Int32Array(Ui),ki=new Float32Array(Ui*6),va=new Float32Array(Ui*6),bi=new Float32Array(6),Eu=new Float32Array(6),zs=new Int32Array(zf),c0=new Float32Array(zf*6)});function f0(s,e,t,n,i,r){let a=n,o=n+i-1,l=r.pos,c=r.axis*2,u=t.offset||0;for(;;){for(;a<=o&&t[(a-u)*6+c]<l;)a++;for(;a<=o&&t[(o-u)*6+c]>=l;)o--;if(a<o){for(let d=0;d<e;d++){let h=s[a*e+d];s[a*e+d]=s[o*e+d],s[o*e+d]=h}for(let d=0;d<6;d++){let h=a-u,f=o-u,m=t[h*6+d];t[h*6+d]=t[f*6+d],t[f*6+d]=m}a++,o--}else return a}}var p0=Me(()=>{});function QE(s,e,t,n,i,r){let{maxDepth:a,verbose:o,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:h=!1}=i,f=s.primitiveBuffer,m=s.primitiveBufferStride,y=h?SharedArrayBuffer:ArrayBuffer,g=new y(32*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(g),v=new Uint32Array(g),b=new Uint16Array(g),_=0,S=!1;return Mu(e,t,n,ba,Tu),x(t,n,0),g.slice(0,_*32);function T(w){d&&d((w-r.offset)/r.count)}function E(w,A,R){let L=w*2;v[w+6]=A,b[L+14]=R,b[L+15]=65535,T(A+R)}function x(w,A,R){let L=_++,D=L*8;p.set(ba,D),!S&&R>=a&&(S=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));let O=A>c;if(A<=l&&!O||R>=a){E(D,w,A);return}let P=d0(ba,Tu,e,w,A,u),F=P.axis===-1?-1:f0(f,m,e,w,A,P);if(P.axis===-1||F===w||F===w+A){if(!O){E(D,w,A);return}P.axis=Math.max(0,Go(ba)),F=w+Math.max(1,Math.floor(A/2))}v[D+7]=P.axis;let V=F-w;Mu(e,w,V,ba,Tu),x(w,V,R+1);let j=_-L;if(j>JE)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[D+6]=j;let ee=A-V;Mu(e,F,ee,ba,Tu),x(F,ee,R+1)}}function m0(s,e){let t=s.getRootRanges(e.range),n=t[0],i=t[t.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},a=new Float32Array(6*r.count);a.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,a),s._roots=t.map(o=>QE(s,a,o.offset,o.count,e,r))}var JE,ba,Tu,g0=Me(()=>{o0();h0();Us();p0();JE=Math.pow(2,32),ba=new Float32Array(6),Tu=new Float32Array(6)});var Vs,wu=Me(()=>{Vs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}});var Vf,Ze,ls=Me(()=>{Vf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Ze=new Vf});function y0(s,e,t,n,i,r){Hs=Au.getPrimitive(),Ma=Au.getPrimitive(),Sa.push(Hs,Ma),Ze.setBuffer(s._roots[e]);let a=Hf(0,s.geometry,t,n,i,r);Ze.clearBuffer(),Au.releasePrimitive(Hs),Au.releasePrimitive(Ma),Sa.pop(),Sa.pop();let o=Sa.length;return o>0&&(Ma=Sa[o-1],Hs=Sa[o-2]),a}function Hf(s,e,t,n,i=null,r=0,a=0){let{float32Array:o,uint16Array:l,uint32Array:c}=Ze,u=s*2;if(Qe(u,l)){let h=lt(s,c),f=gt(u,l);return Mt(s,o,Hs),n(h,f,!1,a,r+s/8,Hs)}else{let A=function(L){let{uint16Array:D,uint32Array:O}=Ze,P=L*2;for(;!Qe(P,D);)L=st(L),P=L*2;return lt(L,O)},R=function(L){let{uint16Array:D,uint32Array:O}=Ze,P=L*2;for(;!Qe(P,D);)L=rt(L,O),P=L*2;return lt(L,O)+gt(P,D)},h=st(s),f=rt(s,c),m=h,y=f,g,p,v,b;if(i&&(v=Hs,b=Ma,Mt(m,o,v),Mt(y,o,b),g=i(v),p=i(b),p<g)){m=f,y=h;let L=g;g=p,p=L,v=b}v||(v=Hs,Mt(m,o,v));let _=Qe(m*2,l),S=t(v,_,g,a+1,r+m/8),T;if(S===2){let L=A(m),O=R(m)-L;T=n(L,O,!0,a+1,r+m/8,v)}else T=S&&Hf(m,e,t,n,i,r,a+1);if(T)return!0;b=Ma,Mt(y,o,b);let E=Qe(y*2,l),x=t(b,E,p,a+1,r+y/8),w;if(x===2){let L=A(y),O=R(y)-L;w=n(L,O,!0,a+1,r+y/8,b)}else w=x&&Hf(y,e,t,n,i,r,a+1);return!!w}}var Hs,Ma,Sa,Au,_0=Me(()=>{Pt();Us();wu();Hn();ls();Sa=[],Au=new Vs(()=>new ke)});function x0(s,e,t,n){if(Xf)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Xf=!0;let i=s._roots,r=e._roots,a,o=0,l=0,c=new Se().copy(t).invert();for(let u=0,d=i.length;u<d;u++){Wo.setBuffer(i[u]),l=0;let h=Gs.getPrimitive();Mt(0,Wo.float32Array,h),h.applyMatrix4(c);for(let f=0,m=r.length;f<m&&(Iu.setBuffer(r[f]),a=Si(0,0,t,c,n,o,l,0,0,h),Iu.clearBuffer(),l+=r[f].byteLength/32,!a);f++);if(Gs.releasePrimitive(h),Wo.clearBuffer(),o+=i[u].byteLength/32,a)break}return Xf=!1,a}function Si(s,e,t,n,i,r=0,a=0,o=0,l=0,c=null,u=!1){let d,h;u?(d=Iu,h=Wo):(d=Wo,h=Iu);let f=d.float32Array,m=d.uint32Array,y=d.uint16Array,g=h.float32Array,p=h.uint32Array,v=h.uint16Array,b=s*2,_=e*2,S=Qe(b,y),T=Qe(_,v),E=!1;if(T&&S)u?E=i(lt(e,p),gt(e*2,v),lt(s,m),gt(s*2,y),l,a+e/8,o,r+s/8):E=i(lt(s,m),gt(s*2,y),lt(e,p),gt(e*2,v),o,r+s/8,l,a+e/8);else if(T){let x=Gs.getPrimitive();Mt(e,g,x),x.applyMatrix4(t);let w=st(s),A=rt(s,m);Mt(w,f,Ea),Mt(A,f,Ta);let R=x.intersectsBox(Ea),L=x.intersectsBox(Ta);E=R&&Si(e,w,n,t,i,a,r,l,o+1,x,!u)||L&&Si(e,A,n,t,i,a,r,l,o+1,x,!u),Gs.releasePrimitive(x)}else{let x=st(e),w=rt(e,p);Mt(x,g,Wf),Mt(w,g,qf);let A=c.intersectsBox(Wf),R=c.intersectsBox(qf);if(A&&R)E=Si(s,x,t,n,i,r,a,o,l+1,c,u)||Si(s,w,t,n,i,r,a,o,l+1,c,u);else if(A)if(S)E=Si(s,x,t,n,i,r,a,o,l+1,c,u);else{let L=Gs.getPrimitive();L.copy(Wf).applyMatrix4(t);let D=st(s),O=rt(s,m);Mt(D,f,Ea),Mt(O,f,Ta);let P=L.intersectsBox(Ea),F=L.intersectsBox(Ta);E=P&&Si(x,D,n,t,i,a,r,l,o+1,L,!u)||F&&Si(x,O,n,t,i,a,r,l,o+1,L,!u),Gs.releasePrimitive(L)}else if(R)if(S)E=Si(s,w,t,n,i,r,a,o,l+1,c,u);else{let L=Gs.getPrimitive();L.copy(qf).applyMatrix4(t);let D=st(s),O=rt(s,m);Mt(D,f,Ea),Mt(O,f,Ta);let P=L.intersectsBox(Ea),F=L.intersectsBox(Ta);E=P&&Si(w,D,n,t,i,a,r,l,o+1,L,!u)||F&&Si(w,O,n,t,i,a,r,l,o+1,L,!u),Gs.releasePrimitive(L)}}return E}var Wo,Iu,Gs,Ea,Ta,Wf,qf,Xf,v0=Me(()=>{Pt();ls();Hn();Us();wu();Wo=new Ze.constructor,Iu=new Ze.constructor,Gs=new Vs(()=>new ke),Ea=new ke,Ta=new ke,Wf=new ke,qf=new ke,Xf=!1});var Cu,b0=Me(()=>{Hn();Cu=new class{constructor(){let s=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=s=r._roots[a],this.uint16Array=t=new Uint16Array(s),this.uint32Array=e=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let a=r*2;for(;!Qe(a,t);)r=st(r),a=r*2;return lt(r,e)},this.getRangeEnd=r=>{let a=r*2;for(;!Qe(a,t);)r=rt(r,e),a=r*2;return lt(r,e)+gt(a,t)};let i=(r,a,o)=>{let l=a*2,c=Qe(l,t);if(!r(o,c,a)&&!c){let d=st(a),h=rt(a,e);i(r,d,o+1),i(r,h,o+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((a,o,l)=>{if(o){let c=l*2,u=e[l+6],d=t[c+14];return r(a,o,new Float32Array(s,l*4,6),u,d)}else{let c=xa(l,e);return r(a,o,new Float32Array(s,l*4,6),c)}})}}}});var S0,wa,Ru,$f=Me(()=>{Pt();bu();Us();Hn();g0();_0();v0();b0();S0=new ke,wa=new Float32Array(6),Ru=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...vu,...e},"maxLeafSize"in e&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafSize}),m0(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,u=-1/0;for(let d=e,h=e+t;d<h;d++){this.writePrimitiveBounds(d,wa,0);let[f,m,y,g,p,v]=wa;f<r&&(r=f),g>l&&(l=g),m<a&&(a=m),p>c&&(c=p),y<o&&(o=y),v>u&&(u=v)}return n[i+0]=r,n[i+1]=a,n[i+2]=o,n[i+3]=l,n[i+4]=c,n[i+5]=u,n}computePrimitiveBounds(e,t,n){let i=n.offset||0;for(let r=e,a=e+t;r<a;r++){this.writePrimitiveBounds(r,wa,0);let[o,l,c,u,d,h]=wa,f=(o+u)/2,m=(l+d)/2,y=(c+h)/2,g=(u-o)/2,p=(d-l)/2,v=(h-c)/2,b=(r-i)*6;n[b+0]=f,n[b+1]=g+(Math.abs(f)+g)*_a,n[b+2]=m,n[b+3]=p+(Math.abs(m)+p)*_a,n[b+4]=y,n[b+5]=v+(Math.abs(y)+v)*_a}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,i=t.length;n<i;n++)t[n]+=e;else{let n=this._roots;for(let i=0;i<n.length;i++){let r=n[i],a=new Uint32Array(r),o=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,d=2*u;Qe(d,o)&&(a[u+6]+=e)}}}}traverse(e,t=0){Cu.setBVH(this,t),Cu.traverse(e),Cu.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let i=e[t],r=new Uint32Array(i),a=new Uint16Array(i),o=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,d=u*2;if(Qe(d,a)){let f=lt(u,r),m=gt(d,a);this.writePrimitiveRangeBounds(f,m,wa,0),o.set(wa,u)}else{let f=st(u),m=rt(u,r);for(let y=0;y<3;y++){let g=o[f+y],p=o[f+y+3],v=o[m+y],b=o[m+y+3];o[u+y]=g<v?g:v,o[u+y+3]=p>b?p:b}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{Mt(0,new Float32Array(n),S0),e.union(S0)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:a,iterate:o}=e;if(i&&r){let d=i;i=(h,f,m,y,g)=>d(h,f,m,y,g)?!0:o(h,f,this,r,m,y,a)}else i||(r?i=(d,h,f,m)=>o(d,h,this,r,f,m,a):i=(d,h,f)=>f);let l=!1,c=0,u=this._roots;for(let d=0,h=u.length;d<h;d++){let f=u[d];if(l=y0(this,d,n,i,t,c),l)break;c+=f.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:i}=n;return x0(this,e,t,i)}}});function M0(){return typeof SharedArrayBuffer<"u"}var E0=Me(()=>{});function jf(s){return s.index?s.index.count:s.attributes.position.count}function Ws(s){return jf(s)/3}function tT(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function T0(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=tT(t,n);s.setIndex(new dt(i,1));for(let r=0;r<t;r++)i[r]=r}}function nT(s,e,t){let n=jf(s)/t,i=e||s.drawRange,r=i.start/t,a=(i.start+i.count)/t,o=Math.max(0,r),l=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(l)}}function iT(s,e){return s.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function Yf(s,e,t){let n=nT(s,e,t),i=iT(s,t);if(!i.length)return[n];let r=[],a=n.offset,o=n.offset+n.count,l=jf(s)/t,c=[];for(let h of i){let{offset:f,count:m}=h,y=f,g=isFinite(m)?m:l-f,p=f+g;y<o&&p>a&&(c.push({pos:Math.max(a,y),isStart:!0}),c.push({pos:Math.min(o,p),isStart:!1}))}c.sort((h,f)=>h.pos!==f.pos?h.pos-f.pos:h.type==="end"?-1:1);let u=0,d=null;for(let h of c){let f=h.pos;u!==0&&f!==d&&r.push({offset:d,count:f-d}),u+=h.isStart?1:-1,d=f}return r}var Aa=Me(()=>{Pt()});function sT(s,e){let t=s[s.length-1],n=t.offset+t.count>2**16,i=s.reduce((c,u)=>c+u.count,0),r=n?4:2,a=e?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),o=n?new Uint32Array(a):new Uint16Array(a),l=0;for(let c=0;c<s.length;c++){let{offset:u,count:d}=s[c];for(let h=0;h<d;h++)o[l+h]=u+h;l+=d}return o}var Pu,Zf=Me(()=>{Pt();bu();E0();Aa();$f();Pu=class extends Ru{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!M0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...vu,...t},t[Ho]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let i=Yf(t,e.range,n),r=sT(i,e.useSharedArrayBuffer);this._indirectBuffer=r}else T0(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ke))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Yf(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}});var Kn,Kf=Me(()=>{Pt();Kn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,a=e.length;r<a;r++){let l=e[r][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,a=t.length;r<a;r++){let o=t[r],l=e.dot(o);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};Kn.prototype.setFromBox=(function(){let s=new I;return function(t,n){let i=n.min,r=n.max,a=1/0,o=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){s.x=i.x*l+r.x*(1-l),s.y=i.y*c+r.y*(1-c),s.z=i.z*u+r.z*(1-u);let d=t.dot(s);a=Math.min(d,a),o=Math.max(d,o)}this.min=a,this.max=o}})()});var rT,qo,w0,Jf=Me(()=>{Pt();rT=(function(){let s=new I,e=new I,t=new I;return function(i,r,a){let o=i.start,l=s,c=r.start,u=e;t.subVectors(o,c),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let d=t.dot(u),h=u.dot(l),f=u.dot(u),m=t.dot(l),g=l.dot(l)*f-h*h,p,v;g!==0?p=(d*h-m*f)/g:p=0,v=(d+p*h)/f,a.x=p,a.y=v}})(),qo=(function(){let s=new be,e=new I,t=new I;return function(i,r,a,o){rT(i,r,s);let l=s.x,c=s.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,a),r.at(c,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),i.closestPointToPoint(o,!0,a);return}else if(c>=0&&c<=1){l<0?i.at(0,a):i.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let u;l<0?u=i.start:u=i.end;let d;c<0?d=r.start:d=r.end;let h=e,f=t;if(i.closestPointToPoint(d,!0,e),r.closestPointToPoint(u,!0,t),h.distanceToSquared(d)<=f.distanceToSquared(u)){a.copy(h),o.copy(d);return}else{a.copy(u),o.copy(f);return}}}})(),w0=(function(){let s=new I,e=new I,t=new un,n=new Pn;return function(r,a){let{radius:o,center:l}=r,{a:c,b:u,c:d}=a;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,s).distanceTo(l)<=o||(n.start=c,n.end=d,n.closestPointToPoint(l,!0,s).distanceTo(l)<=o)||(n.start=u,n.end=d,n.closestPointToPoint(l,!0,s).distanceTo(l)<=o))return!0;let y=a.getPlane(t);if(Math.abs(y.distanceToPoint(l))<=o){let p=y.projectPoint(l,e);if(a.containsPoint(p))return!0}return!1}})()});function oi(s){return Math.abs(s)<cs}var aT,cs,A0,mn,Ia=Me(()=>{Pt();Kf();Jf();aT=["x","y","z"],cs=1e-15,A0=cs*cs;mn=class extends tn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new Kn),this.points=[this.a,this.b,this.c],this.plane=new un,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Pn,this.needsUpdate=!0}intersectsSphere(e){return w0(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,a=this.satBounds,o=r[0],l=a[0];this.getNormal(o),l.setFromPoints(o,i);let c=r[1],u=a[1];c.subVectors(e,t),u.setFromPoints(c,i);let d=r[2],h=a[2];d.subVectors(t,n),h.setFromPoints(d,i);let f=r[3],m=a[3];f.subVectors(n,e),m.setFromPoints(f,i);let y=c.length(),g=d.length(),p=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<cs?g<cs||p<cs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):g<cs?p<cs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<cs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};mn.prototype.closestPointToSegment=(function(){let s=new I,e=new I,t=new Pn;return function(i,r=null,a=null){this.needsUpdate&&this.update();let{start:o,end:l}=i,c=this.points,u,d=1/0,h=this.plane.distanceToPoint(o),f=this.plane.distanceToPoint(l);if(h*f<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),a&&a.copy(s),0;for(let m=0;m<3;m++){let y=(m+1)%3;t.start.copy(c[m]),t.end.copy(c[y]),qo(t,i,s,e),u=s.distanceToSquared(e),u<d&&(d=u,r&&r.copy(s),a&&a.copy(e))}return this.closestPointToPoint(o,s),u=o.distanceToSquared(s),u<d&&(d=u,r&&r.copy(s),a&&a.copy(o)),this.closestPointToPoint(l,s),u=l.distanceToSquared(s),u<d&&(d=u,r&&r.copy(s),a&&a.copy(l)),Math.sqrt(d)}})();mn.prototype.intersectsTriangle=(function(){let s=new mn,e=new Kn,t=new Kn,n=new I,i=new I,r=new I,a=new I,o=new Pn,l=new Pn,c=new I,u=new be,d=new be;function h(b,_,S,T){let E=n;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?E.copy(b.plane.normal):E.copy(_.plane.normal);let x=b.satBounds,w=b.satAxes;for(let L=1;L<4;L++){let D=x[L],O=w[L];if(e.setFromPoints(O,_.points),D.isSeparated(e)||(a.copy(E).cross(O),e.setFromPoints(a,b.points),t.setFromPoints(a,_.points),e.isSeparated(t)))return!1}let A=_.satBounds,R=_.satAxes;for(let L=1;L<4;L++){let D=A[L],O=R[L];if(e.setFromPoints(O,b.points),D.isSeparated(e)||(a.crossVectors(E,O),e.setFromPoints(a,b.points),t.setFromPoints(a,_.points),e.isSeparated(t)))return!1}return S&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),S.start.set(0,0,0),S.end.set(0,0,0)),!0}function f(b,_,S,T,E,x,w,A,R,L,D){let O=w/(w-A);L.x=T+(E-T)*O,D.start.subVectors(_,b).multiplyScalar(O).add(b),O=w/(w-R),L.y=T+(x-T)*O,D.end.subVectors(S,b).multiplyScalar(O).add(b)}function m(b,_,S,T,E,x,w,A,R,L,D){if(E>0)f(b.c,b.a,b.b,T,_,S,R,w,A,L,D);else if(x>0)f(b.b,b.a,b.c,S,_,T,A,w,R,L,D);else if(A*R>0||w!=0)f(b.a,b.b,b.c,_,S,T,w,A,R,L,D);else if(A!=0)f(b.b,b.a,b.c,S,_,T,A,w,R,L,D);else if(R!=0)f(b.c,b.a,b.b,T,_,S,R,w,A,L,D);else return!0;return!1}function y(b,_,S,T){let E=_.degenerateSegment,x=b.plane.distanceToPoint(E.start),w=b.plane.distanceToPoint(E.end);return oi(x)?oi(w)?h(b,_,S,T):(S&&(S.start.copy(E.start),S.end.copy(E.start)),b.containsPoint(E.start)):oi(w)?(S&&(S.start.copy(E.end),S.end.copy(E.end)),b.containsPoint(E.end)):b.plane.intersectLine(E,n)!=null?(S&&(S.start.copy(n),S.end.copy(n)),b.containsPoint(n)):!1}function g(b,_,S){let T=_.a;return oi(b.plane.distanceToPoint(T))&&b.containsPoint(T)?(S&&(S.start.copy(T),S.end.copy(T)),!0):!1}function p(b,_,S){let T=b.degenerateSegment,E=_.a;return T.closestPointToPoint(E,!0,n),E.distanceToSquared(n)<A0?(S&&(S.start.copy(E),S.end.copy(E)),!0):!1}function v(b,_,S,T){if(b.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let E=b.degenerateSegment,x=_.degenerateSegment,w=i,A=r;E.delta(w),x.delta(A);let R=n.subVectors(x.start,E.start),L=w.x*A.y-w.y*A.x;if(oi(L))return!1;let D=(R.x*A.y-R.y*A.x)/L,O=-(w.x*R.y-w.y*R.x)/L;if(D<0||D>1||O<0||O>1)return!1;let P=E.start.z+w.z*D,F=x.start.z+A.z*O;return oi(P-F)?(S&&(S.start.copy(E.start).addScaledVector(w,D),S.end.copy(E.start).addScaledVector(w,D)),!0):!1}else return _.isDegenerateIntoPoint?p(b,_,S):y(_,b,S,T);else{if(b.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(b.a)<A0?(S&&(S.start.copy(b.a),S.end.copy(b.a)),!0):!1:_.isDegenerateIntoSegment?p(_,b,S):g(_,b,S);if(_.isDegenerateIntoPoint)return g(b,_,S);if(_.isDegenerateIntoSegment)return y(b,_,S,T)}}return function(_,S=null,T=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(s.copy(_),s.update(),_=s);let E=v(this,_,S,T);if(E!==void 0)return E;let x=this.plane,w=_.plane,A=w.distanceToPoint(this.a),R=w.distanceToPoint(this.b),L=w.distanceToPoint(this.c);oi(A)&&(A=0),oi(R)&&(R=0),oi(L)&&(L=0);let D=A*R,O=A*L;if(D>0&&O>0)return!1;let P=x.distanceToPoint(_.a),F=x.distanceToPoint(_.b),V=x.distanceToPoint(_.c);oi(P)&&(P=0),oi(F)&&(F=0),oi(V)&&(V=0);let j=P*F,ee=P*V;if(j>0&&ee>0)return!1;i.copy(x.normal),r.copy(w.normal);let ie=i.cross(r),ne=0,he=Math.abs(ie.x),Ve=Math.abs(ie.y);Ve>he&&(he=Ve,ne=1),Math.abs(ie.z)>he&&(ne=2);let qe=aT[ne],K=this.a[qe],ae=this.b[qe],se=this.c[qe],De=_.a[qe],He=_.b[qe],Ne=_.c[qe];if(m(this,K,ae,se,D,O,A,R,L,u,o))return h(this,_,S,T);if(m(_,De,He,Ne,j,ee,P,F,V,d,l))return h(this,_,S,T);if(u.y<u.x){let Ct=u.y;u.y=u.x,u.x=Ct,c.copy(o.start),o.start.copy(o.end),o.end.copy(c)}if(d.y<d.x){let Ct=d.y;d.y=d.x,d.x=Ct,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<d.x||d.y<u.x?!1:(S&&(d.x>u.x?S.start.copy(l.start):S.start.copy(o.start),d.y<u.y?S.end.copy(l.end):S.end.copy(o.end)),!0)}})();mn.prototype.distanceToPoint=(function(){let s=new I;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();mn.prototype.distanceToTriangle=(function(){let s=new I,e=new I,t=["a","b","c"],n=new Pn,i=new Pn;return function(a,o=null,l=null){let c=o||l?n:null;if(this.intersectsTriangle(a,c,!0))return(o||l)&&(o&&c.getCenter(o),l&&c.getCenter(l)),0;let u=1/0;for(let d=0;d<3;d++){let h,f=t[d],m=a[f];this.closestPointToPoint(m,s),h=m.distanceToSquared(s),h<u&&(u=h,o&&o.copy(s),l&&l.copy(m));let y=this[f];a.closestPointToPoint(y,s),h=y.distanceToSquared(s),h<u&&(u=h,o&&o.copy(y),l&&l.copy(s))}for(let d=0;d<3;d++){let h=t[d],f=t[(d+1)%3];n.set(this[h],this[f]);for(let m=0;m<3;m++){let y=t[m],g=t[(m+1)%3];i.set(a[y],a[g]),qo(n,i,s,e);let p=s.distanceToSquared(e);p<u&&(u=p,o&&o.copy(s),l&&l.copy(e))}}return Math.sqrt(u)}})()});var zt,_r=Me(()=>{Pt();Kf();Ia();Jf();zt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new Se,this.invMatrix=new Se,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new Kn),this.alignedSatBounds=new Array(3).fill().map(()=>new Kn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};zt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let d=0;d<=1;d++){let h=1*c|2*u|4*d,f=i[h];f.x=c?n.x:t.x,f.y=u?n.y:t.y,f.z=d?n.z:t.z,f.applyMatrix4(e)}let r=this.satBounds,a=this.satAxes,o=i[0];for(let c=0;c<3;c++){let u=a[c],d=r[c],h=1<<c,f=i[h];u.subVectors(o,f),d.setFromPoints(u,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();zt.prototype.intersectsBox=(function(){let s=new Kn;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,o[0].isSeparated(s)||(s.min=n.y,s.max=i.y,o[1].isSeparated(s))||(s.min=n.z,s.max=i.z,o[2].isSeparated(s)))return!1;for(let l=0;l<3;l++){let c=a[l],u=r[l];if(s.setFromBox(c,t),u.isSeparated(s))return!1}return!0}})();zt.prototype.intersectsTriangle=(function(){let s=new mn,e=new Array(3),t=new Kn,n=new Kn,i=new I;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(s.copy(a),s.update(),a=s);let o=this.satBounds,l=this.satAxes;e[0]=a.a,e[1]=a.b,e[2]=a.c;for(let h=0;h<3;h++){let f=o[h],m=l[h];if(t.setFromPoints(m,e),f.isSeparated(t))return!1}let c=a.satBounds,u=a.satAxes,d=this.points;for(let h=0;h<3;h++){let f=c[h],m=u[h];if(t.setFromPoints(m,d),f.isSeparated(t))return!1}for(let h=0;h<3;h++){let f=l[h];for(let m=0;m<4;m++){let y=u[m];if(i.crossVectors(f,y),t.setFromPoints(i,e),n.setFromPoints(i,d),t.isSeparated(n))return!1}}return!0}})();zt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();zt.prototype.distanceToPoint=(function(){let s=new I;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();zt.prototype.distanceToBox=(function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new Pn),t=new Array(12).fill().map(()=>new Pn),n=new I,i=new I;return function(a,o=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(l||c)&&(a.getCenter(i),this.closestPointToPoint(i,n),a.closestPointToPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let u=o*o,d=a.min,h=a.max,f=this.points,m=1/0;for(let g=0;g<8;g++){let p=f[g];i.copy(p).clamp(d,h);let v=p.distanceToSquared(i);if(v<m&&(m=v,l&&l.copy(p),c&&c.copy(i),v<u))return Math.sqrt(v)}let y=0;for(let g=0;g<3;g++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let b=(g+1)%3,_=(g+2)%3,S=p<<b|v<<_,T=1<<g|p<<b|v<<_,E=f[S],x=f[T];e[y].set(E,x);let A=s[g],R=s[b],L=s[_],D=t[y],O=D.start,P=D.end;O[A]=d[A],O[R]=p?d[R]:h[R],O[L]=v?d[L]:h[L],P[A]=h[A],P[R]=p?d[R]:h[R],P[L]=v?d[L]:h[L],y++}for(let g=0;g<=1;g++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=g?h.x:d.x,i.y=p?h.y:d.y,i.z=v?h.z:d.z,this.closestPointToPoint(i,n);let b=i.distanceToSquared(n);if(b<m&&(m=b,l&&l.copy(n),c&&c.copy(i),b<u))return Math.sqrt(b)}for(let g=0;g<12;g++){let p=e[g];for(let v=0;v<12;v++){let b=t[v];qo(p,b,n,i);let _=n.distanceToSquared(i);if(_<m&&(m=_,l&&l.copy(n),c&&c.copy(i),_<u))return Math.sqrt(_)}}return Math.sqrt(m)}})()});var Qf,Bn,Lu=Me(()=>{Ia();wu();Qf=class extends Vs{constructor(){super(()=>new mn)}},Bn=new Qf});function I0(s,e,t={},n=0,i=1/0){let r=n*n,a=i*i,o=1/0,l=null;if(s.shapecast({boundsTraverseOrder:u=>(Xo.copy(e).clamp(u.min,u.max),Xo.distanceToSquared(e)),intersectsBounds:(u,d,h)=>h<o&&h<a,intersectsTriangle:(u,d)=>{u.closestPointToPoint(e,Xo);let h=e.distanceToSquared(Xo);return h<o&&(ep.copy(Xo),o=h,l=d),h<r}}),o===1/0)return null;let c=Math.sqrt(o);return t.point?t.point.copy(ep):t.point=ep.clone(),t.distance=c,t.faceIndex=l,t}var Xo,ep,C0=Me(()=>{Pt();Xo=new I,ep=new I});function lT(s,e,t,n,i,r,a,o){let l;if(r===pn?l=s.intersectTriangle(n,t,e,!0,i):l=s.intersectTriangle(e,t,n,r!==Nt,i),l===null)return null;let c=s.origin.distanceTo(i);return c<a||c>o?null:{distance:c,point:i.clone()}}function B0(s,e,t,n,i,r,a,o,l,c,u){xr.fromBufferAttribute(e,r),vr.fromBufferAttribute(e,a),br.fromBufferAttribute(e,o);let d=lT(s,xr,vr,br,$o,l,c,u);if(d){if(n){Nu.fromBufferAttribute(n,r),Du.fromBufferAttribute(n,a),Fu.fromBufferAttribute(n,o),d.uv=new be;let f=tn.getInterpolation($o,xr,vr,br,Nu,Du,Fu,d.uv);Bu||(d.uv=f)}if(i){Nu.fromBufferAttribute(i,r),Du.fromBufferAttribute(i,a),Fu.fromBufferAttribute(i,o),d.uv1=new be;let f=tn.getInterpolation($o,xr,vr,br,Nu,Du,Fu,d.uv1);Bu||(d.uv1=f),oT&&(d.uv2=d.uv1)}if(t){R0.fromBufferAttribute(t,r),P0.fromBufferAttribute(t,a),L0.fromBufferAttribute(t,o),d.normal=new I;let f=tn.getInterpolation($o,xr,vr,br,R0,P0,L0,d.normal);d.normal.dot(s.direction)>0&&d.normal.multiplyScalar(-1),Bu||(d.normal=f)}let h={a:r,b:a,c:o,normal:new I,materialIndex:0};if(tn.getNormal(xr,vr,br,h.normal),d.face=h,d.faceIndex=r,Bu){let f=new I;tn.getBarycoord($o,xr,vr,br,f),d.barycoord=f}}return d}function N0(s){return s&&s.isMaterial?s.side:s}function Ca(s,e,t,n,i,r,a){let o=n*3,l=o+0,c=o+1,u=o+2,{index:d,groups:h}=s;s.index&&(l=d.getX(l),c=d.getX(c),u=d.getX(u));let{position:f,normal:m,uv:y,uv1:g}=s.attributes;if(Array.isArray(e)){let p=n*3;for(let v=0,b=h.length;v<b;v++){let{start:_,count:S,materialIndex:T}=h[v];if(p>=_&&p<_+S){let E=N0(e[T]),x=B0(t,f,m,y,g,l,c,u,E,r,a);if(x)if(x.faceIndex=n,x.face.materialIndex=T,i)i.push(x);else return x}}}else{let p=N0(e),v=B0(t,f,m,y,g,l,c,u,p,r,a);if(v)if(v.faceIndex=n,v.face.materialIndex=0,i)i.push(v);else return v}return null}var Bu,oT,xr,vr,br,Nu,Du,Fu,R0,P0,L0,$o,tp=Me(()=>{Pt();Bu=parseInt("185")>=169,oT=parseInt("185")<=161,xr=new I,vr=new I,br=new I,Nu=new be,Du=new be,Fu=new be,R0=new I,P0=new I,L0=new I,$o=new I});function Et(s,e,t,n){let i=s.a,r=s.b,a=s.c,o=e,l=e+1,c=e+2;t&&(o=t.getX(o),l=t.getX(l),c=t.getX(c)),i.x=n.getX(o),i.y=n.getY(o),i.z=n.getZ(o),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),a.x=n.getX(c),a.y=n.getY(c),a.z=n.getZ(c)}var qs=Me(()=>{});function D0(s,e,t,n,i,r,a,o){let{geometry:l,_indirectBuffer:c}=s;for(let u=n,d=n+i;u<d;u++)Ca(l,e,t,u,r,a,o)}function F0(s,e,t,n,i,r,a){let{geometry:o,_indirectBuffer:l}=s,c=1/0,u=null;for(let d=n,h=n+i;d<h;d++){let f;f=Ca(o,e,t,d,null,r,a),f&&f.distance<c&&(u=f,c=f.distance)}return u}function O0(s,e,t,n,i,r,a){let{geometry:o}=t,{index:l}=o,c=o.attributes.position;for(let u=s,d=e+s;u<d;u++){let h;if(h=u,Et(a,h*3,l,c),a.needsUpdate=!0,n(a,h,i,r))return!0}return!1}var Ou=Me(()=>{tp();qs()});function k0(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,a,o,l,c=0,u=s._roots;for(let h=0,f=u.length;h<f;h++)r=u[h],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(h,f,m=!1){let y=h*2;if(Qe(y,o)){let g=lt(h,a),p=gt(y,o),v=1/0,b=1/0,_=1/0,S=-1/0,T=-1/0,E=-1/0;for(let x=3*g,w=3*(g+p);x<w;x++){let A=n[x],R=i.getX(A),L=i.getY(A),D=i.getZ(A);R<v&&(v=R),R>S&&(S=R),L<b&&(b=L),L>T&&(T=L),D<_&&(_=D),D>E&&(E=D)}return l[h+0]!==v||l[h+1]!==b||l[h+2]!==_||l[h+3]!==S||l[h+4]!==T||l[h+5]!==E?(l[h+0]=v,l[h+1]=b,l[h+2]=_,l[h+3]=S,l[h+4]=T,l[h+5]=E,!0):!1}else{let g=st(h),p=rt(h,a),v=m,b=!1,_=!1;if(e){if(!v){let A=g/8+f/32,R=p/8+f/32;b=e.has(A),_=e.has(R),v=!b&&!_}}else b=!0,_=!0;let S=v||b,T=v||_,E=!1;S&&(E=d(g,f,v));let x=!1;T&&(x=d(p,f,v));let w=E||x;if(w)for(let A=0;A<3;A++){let R=g+A,L=p+A,D=l[R],O=l[R+3],P=l[L],F=l[L+3];l[h+A]=D<P?D:P,l[h+A+3]=O>F?O:F}return w}}}var U0=Me(()=>{Hn()});function wn(s,e,t,n,i){let r,a,o,l,c,u,d=1/t.direction.x,h=1/t.direction.y,f=1/t.direction.z,m=t.origin.x,y=t.origin.y,g=t.origin.z,p=e[s],v=e[s+3],b=e[s+1],_=e[s+3+1],S=e[s+2],T=e[s+3+2];return d>=0?(r=(p-m)*d,a=(v-m)*d):(r=(v-m)*d,a=(p-m)*d),h>=0?(o=(b-y)*h,l=(_-y)*h):(o=(_-y)*h,l=(b-y)*h),r>l||o>a||((o>r||isNaN(r))&&(r=o),(l<a||isNaN(a))&&(a=l),f>=0?(c=(S-g)*f,u=(T-g)*f):(c=(T-g)*f,u=(S-g)*f),r>u||c>a)?!1:((c>r||r!==r)&&(r=c),(u<a||a!==a)&&(a=u),r<=i&&a>=n)}var jo=Me(()=>{});function z0(s,e,t,n,i,r,a,o){let{geometry:l,_indirectBuffer:c}=s;for(let u=n,d=n+i;u<d;u++){let h=c?c[u]:u;Ca(l,e,t,h,r,a,o)}}function V0(s,e,t,n,i,r,a){let{geometry:o,_indirectBuffer:l}=s,c=1/0,u=null;for(let d=n,h=n+i;d<h;d++){let f;f=Ca(o,e,t,l?l[d]:d,null,r,a),f&&f.distance<c&&(u=f,c=f.distance)}return u}function H0(s,e,t,n,i,r,a){let{geometry:o}=t,{index:l}=o,c=o.attributes.position;for(let u=s,d=e+s;u<d;u++){let h;if(h=t.resolveTriangleIndex(u),Et(a,h*3,l,c),a.needsUpdate=!0,n(a,h,i,r))return!0}return!1}var ku=Me(()=>{tp();qs()});function G0(s,e,t,n,i,r,a){Ze.setBuffer(s._roots[e]),wn(0,Ze.float32Array,n,r,a)&&np(0,s,t,n,i,r,a),Ze.clearBuffer()}function np(s,e,t,n,i,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=Ze,u=s*2;if(Qe(u,l)){let h=lt(s,c),f=gt(u,l);D0(e,t,n,h,f,i,r,a)}else{let h=st(s);wn(h,o,n,r,a)&&np(h,e,t,n,i,r,a);let f=rt(s,c);wn(f,o,n,r,a)&&np(f,e,t,n,i,r,a)}}var W0=Me(()=>{jo();Hn();ls();Ou()});function q0(s,e,t,n,i,r){Ze.setBuffer(s._roots[e]);let a=null;return wn(0,Ze.float32Array,n,i,r)&&(a=ip(0,s,t,n,i,r)),Ze.clearBuffer(),a}function ip(s,e,t,n,i,r){let{float32Array:a,uint16Array:o,uint32Array:l}=Ze,c=s*2;if(Qe(c,o)){let d=lt(s,l),h=gt(c,o);return F0(e,t,n,d,h,i,r)}else{let d=xa(s,l),h=cT[d],m=n.direction[h]>=0,y,g;m?(y=st(s),g=rt(s,l)):(y=rt(s,l),g=st(s));let v=wn(y,a,n,i,r)?ip(y,e,t,n,i,r):null;if(v){let S=v.point[h];if(m?S<=a[g+d]:S>=a[g+d+3])return v}let _=wn(g,a,n,i,r)?ip(g,e,t,n,i,r):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var cT,X0=Me(()=>{Hn();ls();jo();Ou();cT=["x","y","z"]});function j0(s,e,t,n){Ze.setBuffer(s._roots[e]);let i=sp(0,s,t,n);return Ze.clearBuffer(),i}function sp(s,e,t,n,i=null){let{float32Array:r,uint16Array:a,uint32Array:o}=Ze,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),$0.set(t.boundingBox.min,t.boundingBox.max,n),i=$0),Qe(l,a)){let u=e.geometry,d=u.index,h=u.attributes.position,f=t.index,m=t.attributes.position,y=lt(s,o),g=gt(l,a);if(Yo.copy(n).invert(),t.boundsTree)return Mt(s,r,zu),zu.matrix.copy(Yo),zu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>zu.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let b=y*3,_=(g+y)*3;b<_;b+=3)if(Et(Pa,b,d,h),Pa.needsUpdate=!0,v.intersectsTriangle(Pa))return!0;return!1}});{let p=Ws(t);for(let v=y*3,b=(g+y)*3;v<b;v+=3){Et(Ra,v,d,h),Ra.a.applyMatrix4(Yo),Ra.b.applyMatrix4(Yo),Ra.c.applyMatrix4(Yo),Ra.needsUpdate=!0;for(let _=0,S=p*3;_<S;_+=3)if(Et(Pa,_,f,m),Pa.needsUpdate=!0,Ra.intersectsTriangle(Pa))return!0}}}else{let u=st(s),d=rt(s,o);return Mt(u,r,Uu),!!(i.intersectsBox(Uu)&&sp(u,e,t,n,i)||(Mt(d,r,Uu),i.intersectsBox(Uu)&&sp(d,e,t,n,i)))}}var Uu,Ra,Pa,Yo,$0,zu,Y0=Me(()=>{Pt();_r();Ia();qs();Us();Hn();ls();Aa();Uu=new ke,Ra=new mn,Pa=new mn,Yo=new Se,$0=new zt,zu=new zt});function Z0(s,e,t,n={},i={},r=0,a=1/0){e.boundingBox||e.computeBoundingBox(),rp.set(e.boundingBox.min,e.boundingBox.max,t),rp.needsUpdate=!0;let o=s.geometry,l=o.attributes.position,c=o.index,u=e.attributes.position,d=e.index,h=Bn.getPrimitive(),f=Bn.getPrimitive(),m=uT,y=dT,g=null,p=null;i&&(g=hT,p=fT);let v=1/0,b=null,_=null;return Vu.copy(t).invert(),Zo.matrix.copy(Vu),s.shapecast({boundsTraverseOrder:S=>rp.distanceToBox(S),intersectsBounds:(S,T,E)=>E<v&&E<a?(T&&(Zo.min.copy(S.min),Zo.max.copy(S.max),Zo.needsUpdate=!0),!0):!1,intersectsRange:(S,T)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:x=>Zo.distanceToBox(x),intersectsBounds:(x,w,A)=>A<v&&A<a,intersectsRange:(x,w)=>{for(let A=x,R=x+w;A<R;A++){Et(f,3*A,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let L=S,D=S+T;L<D;L++){Et(h,3*L,c,l),h.needsUpdate=!0;let O=h.distanceToTriangle(f,m,g);if(O<v&&(y.copy(m),p&&p.copy(g),v=O,b=L,_=A),O<r)return!0}}}});{let E=Ws(e);for(let x=0,w=E;x<w;x++){Et(f,3*x,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let A=S,R=S+T;A<R;A++){Et(h,3*A,c,l),h.needsUpdate=!0;let L=h.distanceToTriangle(f,m,g);if(L<v&&(y.copy(m),p&&p.copy(g),v=L,b=A,_=x),L<r)return!0}}}}}),Bn.releasePrimitive(h),Bn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=b,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Vu),y.applyMatrix4(Vu),i.distance=y.sub(i.point).length(),i.faceIndex=_),n)}var Vu,rp,Zo,uT,dT,hT,fT,K0=Me(()=>{Pt();_r();qs();Aa();Lu();Vu=new Se,rp=new zt,Zo=new zt,uT=new I,dT=new I,hT=new I,fT=new I});function J0(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,a,o,l,c=0,u=s._roots;for(let h=0,f=u.length;h<f;h++)r=u[h],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(h,f,m=!1){let y=h*2;if(Qe(y,o)){let g=lt(h,a),p=gt(y,o),v=1/0,b=1/0,_=1/0,S=-1/0,T=-1/0,E=-1/0;for(let x=g,w=g+p;x<w;x++){let A=3*s.resolveTriangleIndex(x);for(let R=0;R<3;R++){let L=A+R;L=n?n[L]:L;let D=i.getX(L),O=i.getY(L),P=i.getZ(L);D<v&&(v=D),D>S&&(S=D),O<b&&(b=O),O>T&&(T=O),P<_&&(_=P),P>E&&(E=P)}}return l[h+0]!==v||l[h+1]!==b||l[h+2]!==_||l[h+3]!==S||l[h+4]!==T||l[h+5]!==E?(l[h+0]=v,l[h+1]=b,l[h+2]=_,l[h+3]=S,l[h+4]=T,l[h+5]=E,!0):!1}else{let g=st(h),p=rt(h,a),v=m,b=!1,_=!1;if(e){if(!v){let A=g/8+f/32,R=p/8+f/32;b=e.has(A),_=e.has(R),v=!b&&!_}}else b=!0,_=!0;let S=v||b,T=v||_,E=!1;S&&(E=d(g,f,v));let x=!1;T&&(x=d(p,f,v));let w=E||x;if(w)for(let A=0;A<3;A++){let R=g+A,L=p+A,D=l[R],O=l[R+3],P=l[L],F=l[L+3];l[h+A]=D<P?D:P,l[h+A+3]=O>F?O:F}return w}}}var Q0=Me(()=>{Hn()});function ey(s,e,t,n,i,r,a){Ze.setBuffer(s._roots[e]),wn(0,Ze.float32Array,n,r,a)&&ap(0,s,t,n,i,r,a),Ze.clearBuffer()}function ap(s,e,t,n,i,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=Ze,u=s*2;if(Qe(u,l)){let h=lt(s,c),f=gt(u,l);z0(e,t,n,h,f,i,r,a)}else{let h=st(s);wn(h,o,n,r,a)&&ap(h,e,t,n,i,r,a);let f=rt(s,c);wn(f,o,n,r,a)&&ap(f,e,t,n,i,r,a)}}var ty=Me(()=>{jo();Hn();ls();ku()});function ny(s,e,t,n,i,r){Ze.setBuffer(s._roots[e]);let a=null;return wn(0,Ze.float32Array,n,i,r)&&(a=op(0,s,t,n,i,r)),Ze.clearBuffer(),a}function op(s,e,t,n,i,r){let{float32Array:a,uint16Array:o,uint32Array:l}=Ze,c=s*2;if(Qe(c,o)){let d=lt(s,l),h=gt(c,o);return V0(e,t,n,d,h,i,r)}else{let d=xa(s,l),h=pT[d],m=n.direction[h]>=0,y,g;m?(y=st(s),g=rt(s,l)):(y=rt(s,l),g=st(s));let v=wn(y,a,n,i,r)?op(y,e,t,n,i,r):null;if(v){let S=v.point[h];if(m?S<=a[g+d]:S>=a[g+d+3])return v}let _=wn(g,a,n,i,r)?op(g,e,t,n,i,r):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var pT,iy=Me(()=>{Hn();ls();jo();ku();pT=["x","y","z"]});function ry(s,e,t,n){Ze.setBuffer(s._roots[e]);let i=lp(0,s,t,n);return Ze.clearBuffer(),i}function lp(s,e,t,n,i=null){let{float32Array:r,uint16Array:a,uint32Array:o}=Ze,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),sy.set(t.boundingBox.min,t.boundingBox.max,n),i=sy),Qe(l,a)){let u=e.geometry,d=u.index,h=u.attributes.position,f=t.index,m=t.attributes.position,y=lt(s,o),g=gt(l,a);if(Ko.copy(n).invert(),t.boundsTree)return Mt(s,r,Gu),Gu.matrix.copy(Ko),Gu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Gu.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let b=y,_=g+y;b<_;b++)if(Et(Ba,3*e.resolveTriangleIndex(b),d,h),Ba.needsUpdate=!0,v.intersectsTriangle(Ba))return!0;return!1}});{let p=Ws(t);for(let v=y,b=g+y;v<b;v++){let _=e.resolveTriangleIndex(v);Et(La,3*_,d,h),La.a.applyMatrix4(Ko),La.b.applyMatrix4(Ko),La.c.applyMatrix4(Ko),La.needsUpdate=!0;for(let S=0,T=p*3;S<T;S+=3)if(Et(Ba,S,f,m),Ba.needsUpdate=!0,La.intersectsTriangle(Ba))return!0}}}else{let u=st(s),d=rt(s,o);return Mt(u,r,Hu),!!(i.intersectsBox(Hu)&&lp(u,e,t,n,i)||(Mt(d,r,Hu),i.intersectsBox(Hu)&&lp(d,e,t,n,i)))}}var Hu,La,Ba,Ko,sy,Gu,ay=Me(()=>{Pt();_r();Ia();qs();Us();Hn();ls();Aa();Hu=new ke,La=new mn,Ba=new mn,Ko=new Se,sy=new zt,Gu=new zt});function oy(s,e,t,n={},i={},r=0,a=1/0){e.boundingBox||e.computeBoundingBox(),cp.set(e.boundingBox.min,e.boundingBox.max,t),cp.needsUpdate=!0;let o=s.geometry,l=o.attributes.position,c=o.index,u=e.attributes.position,d=e.index,h=Bn.getPrimitive(),f=Bn.getPrimitive(),m=mT,y=gT,g=null,p=null;i&&(g=yT,p=_T);let v=1/0,b=null,_=null;return Wu.copy(t).invert(),Jo.matrix.copy(Wu),s.shapecast({boundsTraverseOrder:S=>cp.distanceToBox(S),intersectsBounds:(S,T,E)=>E<v&&E<a?(T&&(Jo.min.copy(S.min),Jo.max.copy(S.max),Jo.needsUpdate=!0),!0):!1,intersectsRange:(S,T)=>{if(e.boundsTree){let E=e.boundsTree;return E.shapecast({boundsTraverseOrder:x=>Jo.distanceToBox(x),intersectsBounds:(x,w,A)=>A<v&&A<a,intersectsRange:(x,w)=>{for(let A=x,R=x+w;A<R;A++){let L=E.resolveTriangleIndex(A);Et(f,3*L,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let D=S,O=S+T;D<O;D++){let P=s.resolveTriangleIndex(D);Et(h,3*P,c,l),h.needsUpdate=!0;let F=h.distanceToTriangle(f,m,g);if(F<v&&(y.copy(m),p&&p.copy(g),v=F,b=D,_=A),F<r)return!0}}}})}else{let E=Ws(e);for(let x=0,w=E;x<w;x++){Et(f,3*x,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let A=S,R=S+T;A<R;A++){let L=s.resolveTriangleIndex(A);Et(h,3*L,c,l),h.needsUpdate=!0;let D=h.distanceToTriangle(f,m,g);if(D<v&&(y.copy(m),p&&p.copy(g),v=D,b=A,_=x),D<r)return!0}}}}}),Bn.releasePrimitive(h),Bn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=b,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Wu),y.applyMatrix4(Wu),i.distance=y.sub(i.point).length(),i.faceIndex=_),n)}var Wu,cp,Jo,mT,gT,yT,_T,ly=Me(()=>{Pt();_r();qs();Aa();Lu();Wu=new Se,cp=new zt,Jo=new zt,mT=new I,gT=new I,yT=new I,_T=new I});function up(s,e,t){return s===null?null:(s.point.applyMatrix4(e.matrixWorld),s.distance=s.point.distanceTo(t.ray.origin),s.object=e,s)}var cy=Me(()=>{});var qu,Xu,uy,dy,hy,dp,$u,hp=Me(()=>{Pt();bu();_r();Lu();C0();Hn();Ou();U0();W0();X0();Y0();K0();ku();Q0();ty();iy();ay();ly();qs();cy();Zf();qu=new zt,Xu=new si,uy=new I,dy=new Se,hy=new I,dp=["getX","getY","getZ"],$u=class s extends Pu{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=i.map(l=>l.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=r?r.slice():null):(o.roots=i,o.index=a?a.array:null,o.indirectBuffer=r),o}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:a}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let o=new s(t,{...n,[Ho]:!0});if(o._roots=r,o._indirectBuffer=a||null,n.setIndex){let c=t.getIndex();if(c===null){let u=new dt(e.index,1,!1);t.setIndex(u)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return o;function l(c){for(let u=0;u<c.length;u++){let d=c[u],h=new Uint32Array(d),f=new Uint16Array(d);for(let m=0,y=d.byteLength/32;m<y;m++){let g=8*m,p=2*g;Qe(p,f)||(h[g+6]=h[g+6]/8-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,c=(r?r[e]:e)*3,u=c+0,d=c+1,h=c+2;o&&(u=o[u],d=o[d],h=o[h]);for(let f=0;f<3;f++){let m=a[dp[f]](u),y=a[dp[f]](d),g=a[dp[f]](h),p=m;y<p&&(p=y),g<p&&(p=g);let v=m;y>v&&(v=y),g>v&&(v=g),t[n+f]=p,t[n+f+3]=v}return t}computePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,l=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=a.array,u=a.offset||0,d=3;a.isInterleavedBufferAttribute&&(d=a.data.stride);let h=["getX","getY","getZ"],f=n.offset;for(let m=e,y=e+t;m<y;m++){let p=(r?r[m]:m)*3,v=(m-f)*6,b=p+0,_=p+1,S=p+2;o&&(b=o[b],_=o[_],S=o[S]),l||(b=b*d+u,_=_*d+u,S=S*d+u);for(let T=0;T<3;T++){let E,x,w;l?(E=a[h[T]](b),x=a[h[T]](_),w=a[h[T]](S)):(E=c[b+T],x=c[_+T],w=c[S+T]);let A=E;x<A&&(A=x),w<A&&(A=w);let R=E;x>R&&(R=x),w>R&&(R=w);let L=(R-A)/2,D=T*2;n[v+D+0]=A+L,n[v+D+1]=L+(Math.abs(A)+L)*_a}}return n}raycastObject3D(e,t,n=[]){let{material:i}=e;if(i===void 0)return;dy.copy(e.matrixWorld).invert(),Xu.copy(t.ray).applyMatrix4(dy),hy.setFromMatrixScale(e.matrixWorld),uy.copy(Xu.direction).multiply(hy);let r=uy.length(),a=t.near/r,o=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(Xu,i,a,o);l=up(l,e,t),l&&n.push(l)}else{let l=this.raycast(Xu,i,a,o);for(let c=0,u=l.length;c<u;c++){let d=up(l[c],e,t);d&&n.push(d)}}return n}refit(e=null){return(this.indirect?J0:k0)(this,e)}raycast(e,t=Mn,n=0,i=1/0){let r=this._roots,a=[],o=this.indirect?ey:G0;for(let l=0,c=r.length;l<c;l++)o(this,l,t,e,a,n,i);return a}raycastFirst(e,t=Mn,n=0,i=1/0){let r=this._roots,a=null,o=this.indirect?ny:q0;for(let l=0,c=r.length;l<c;l++){let u=o(this,l,t,e,n,i);u!=null&&(a==null||u.distance<a.distance)&&(a=u)}return a}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?ry:j0;for(let a=0,o=i.length;a<o&&(n=r(this,a,e,t),!n);a++);return n}shapecast(e){let t=Bn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?H0:O0});return Bn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,a=Bn.getPrimitive(),o=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?m=>{let y=this.resolveTriangleIndex(m);Et(a,y*3,o,l)}:m=>{Et(a,m*3,o,l)},u=Bn.getPrimitive(),d=e.geometry.index,h=e.geometry.attributes.position,f=e.indirect?m=>{let y=e.resolveTriangleIndex(m);Et(u,y*3,d,h)}:m=>{Et(u,m*3,d,h)};if(r){if(!(e instanceof s))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let m=(y,g,p,v,b,_,S,T)=>{for(let E=p,x=p+v;E<x;E++){f(E),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let w=y,A=y+g;w<A;w++)if(c(w),a.needsUpdate=!0,r(a,u,w,E,b,_,S,T))return!0}return!1};if(i){let y=i;i=function(g,p,v,b,_,S,T,E){return y(g,p,v,b,_,S,T,E)?!0:m(g,p,v,b,_,S,T,E)}}else i=m}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return qu.set(e.min,e.max,t),qu.needsUpdate=!0,this.shapecast({intersectsBounds:n=>qu.intersectsBox(n),intersectsTriangle:n=>qu.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,a=1/0){return(this.indirect?oy:Z0)(this,e,t,n,i,r,a)}closestPointToPoint(e,t={},n=0,i=1/0){return I0(this,e,t,n,i)}}});var fy=Me(()=>{});var py=Me(()=>{});var my=Me(()=>{});var LP,BP,gy=Me(()=>{LP=parseInt("185")>=169,BP=parseInt("185")<=161});var yy=Me(()=>{});function _y(s,e){if(this.isBatchedMesh)xT.call(this,s,e);else{let{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,s,e);else{let n;if(this instanceof ot)n=Na.Mesh;else if(this instanceof Ri)n=Na.LineSegments;else if(this instanceof As)n=Na.LineLoop;else if(this instanceof Ci)n=Na.Line;else if(this instanceof gi)n=Na.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,s,e)}}}function xT(s,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,r=this.matrixWorld;gn.material=this.material,gn.geometry=this.geometry;let a=gn.geometry.boundsTree,o=gn.geometry.drawRange;gn.geometry.boundingSphere===null&&(gn.geometry.boundingSphere=new Kt);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if(gn.geometry.boundsTree=t[u],this.getMatrixAt(l,gn.matrixWorld).premultiply(r),!gn.geometry.boundsTree){this.getBoundingBoxAt(u,gn.geometry.boundingBox),this.getBoundingSphereAt(u,gn.geometry.boundingSphere);let d=i[u];gn.geometry.setDrawRange(d.start,d.count)}gn.raycast(s,ju);for(let d=0,h=ju.length;d<h;d++){let f=ju[d];f.object=this,f.batchId=l,e.push(f)}ju.length=0}gn.geometry.boundsTree=a,gn.geometry.drawRange=o,gn.material=null,gn.geometry=null}else Na.BatchedMesh.call(this,s,e)}function xy(s={}){let{type:e=$u}=s;return this.boundsTree=new e(this,s),this.boundsTree}function vy(){this.boundsTree=null}var kP,Na,gn,ju,by=Me(()=>{Pt();hp();kP=parseInt("185")>=166,Na={Mesh:ot.prototype.raycast,Line:Ci.prototype.raycast,LineSegments:Ri.prototype.raycast,LineLoop:As.prototype.raycast,Points:gi.prototype.raycast,BatchedMesh:uo.prototype.raycast},gn=new ot,ju=[]});var Sy=Me(()=>{});var My=Me(()=>{});var Ey=Me(()=>{});var Ty,wy=Me(()=>{Ty=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`});var Ay=Me(()=>{});var Iy,Cy=Me(()=>{Iy=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`});var Ry=Me(()=>{});var fp=Me(()=>{wy();Ay();Cy();Ry()});var QP,Ly=Me(()=>{$f();Zf();hp();fy();py();my();gy();yy();by();Ia();_r();My();Sy();Ey();fp();fp();QP=`
	${Ty}
	${Iy}
`});function Zu(s){return s?s.replace(/\([^)]*(dx|sx|destr|sinistr|left|right|dexter|sinister)[^)]*\)/gi,"").replace(/\b(destro|sinistro|destra|sinistra|dexter|sinister|left|right)\b/gi,"").replace(/\.[a-z0-9]+$/i,"").replace(/_/g," ").replace(/\s+/g," ").trim():""}function pp(s,e){let t=encodeURIComponent(e);return`https://${s}.wikipedia.org/w/index.php?search=${t}`}async function Yu(s,e){let t=encodeURIComponent(e.replace(/\s+/g,"_")),n=`https://${s}.wikipedia.org/api/rest_v1/page/summary/${t}`,i=await fetch(n,{headers:{Accept:"application/json"}});if(!i.ok)return null;let r=await i.json();return!r||r.type==="disambiguation"||!r.extract?null:{found:!0,lang:s.toUpperCase(),title:r.title,extract:r.extract,url:r.content_urls?.desktop?.page||`https://${s}.wikipedia.org/wiki/${t}`,thumbnail:r.thumbnail?.source||null}}async function By(s,e){let t=new URLSearchParams({action:"query",list:"search",srsearch:e,srlimit:"3",format:"json",origin:"*"}),n=await fetch(`https://${s}.wikipedia.org/w/api.php?${t.toString()}`);if(!n.ok)return null;let r=(await n.json())?.query?.search||[];if(r.length===0)return null;let a=s==="it"?/anatom|osso|ossa|muscol|nerv|arteri|ven|sutur|cranio|organ|articolaz|legament|cartilagin|fossa|foro|tessut|corpo umano|scheletr/i:/anatom|bone|muscle|nerve|artery|vein|suture|skull|crani|organ|joint|ligament|cartilage|fossa|foramen|human body|skelet/i,o=new Set(["foro","osso","ossa","nervo","sutura","muscolo","arteria","vena","fossa","canale","legamento","articolazione","della","dello","delle","degli","bone","nerve","foramen","suture","muscle","artery","vein","joint","ligament"]),l=e.toLowerCase().split(/\s+/).filter(d=>d.length>=4),c=l.filter(d=>!o.has(d)),u=c.length>0?c:l;for(let d of r){let h=`${d.title} ${d.snippet||""}`,f=d.title.toLowerCase();if(u.some(y=>f.includes(y))&&a.test(h))return d.title}return u.some(d=>r[0].title.toLowerCase().includes(d))?r[0].title:null}async function vT({nameIt:s="",nameLa:e="",nameEn:t="",contextHint:n="anatomia"}){let i=Zu(s),r=Zu(e),a=Zu(t),o=`${i.toLowerCase()}|${r.toLowerCase()}|${a.toLowerCase()}`;if(Sr.has(o))return Sr.get(o);let l={found:!1,lang:"IT",title:i||r||a,extract:"",url:pp("it",i||r||a),fallbackEnUrl:a||r?pp("en",a||r):null};if(!i&&!r&&!a)return l;try{let c=[i,i.replace(/^Ossa\s+/i,"Osso "),r].filter(Boolean);for(let d of[...new Set(c)]){let h=await Yu("it",d);if(h)return Sr.set(o,h),h}if(i){let d=await By("it",`${i} ${n}`);if(d){let h=await Yu("it",d);if(h)return Sr.set(o,h),h}}let u=a||r;if(u){let d=await Yu("en",u);if(d)return Sr.set(o,d),d;let h=await By("en",`${u} anatomy`);if(h){let f=await Yu("en",h);if(f)return Sr.set(o,f),f}}}catch(c){console.warn("[Vesalio Wikipedia] Avviso lookup:",c)}return Sr.set(o,l),l}function Nn(s,e){if(!s)return;let t=String(Date.now())+"_"+Math.random().toString(36).slice(2,7);s.dataset.wikiReq=t;let n=Zu(e.nameIt||e.nameLa||e.nameEn||"Anatomia"),i=pp("it",n);s.style.display="block",s.innerHTML=`
    <div class="wiki-source-head">
      <div class="wiki-source-brand">
        <span class="wiki-w-badge">W</span>
        <span>Fonte Wikipedia</span>
      </div>
      <a class="wiki-ext-link" href="${i}" target="_blank" rel="noopener noreferrer">Cerca \u2197</a>
    </div>
    <div class="wiki-source-body wiki-loading">Ricerca voce ufficiale su Wikipedia...</div>
  `,vT(e).then(r=>{if(s.dataset.wikiReq===t)if(r.found){let a=r.extract.length>260?r.extract.slice(0,257).trimEnd()+"...":r.extract;s.innerHTML=`
        <div class="wiki-source-head">
          <div class="wiki-source-brand">
            <span class="wiki-w-badge">W</span>
            <span>Wikipedia \xB7 <strong>${r.lang}</strong></span>
          </div>
          <a class="wiki-ext-link" href="${r.url}" target="_blank" rel="noopener noreferrer">Apri voce \u2197</a>
        </div>
        <div class="wiki-source-title">${r.title}</div>
        <p class="wiki-source-body">${a}</p>
        <div class="wiki-source-foot">Fonte libera \xB7 Licenza CC BY-SA 4.0</div>
      `}else s.innerHTML=`
        <div class="wiki-source-head">
          <div class="wiki-source-brand">
            <span class="wiki-w-badge">W</span>
            <span>Fonte Wikipedia</span>
          </div>
          <div class="wiki-fallback-links">
            <a class="wiki-ext-link" href="${r.url}" target="_blank" rel="noopener noreferrer">Cerca IT \u2197</a>
            ${r.fallbackEnUrl?`<a class="wiki-ext-link secondary" href="${r.fallbackEnUrl}" target="_blank" rel="noopener noreferrer">EN \u2197</a>`:""}
          </div>
        </div>
        <p class="wiki-source-body muted">Nessuna voce dedicata esatta trovata: usa il link diretto per consultare i risultati su Wikipedia.</p>
      `})}var Sr,Ku=Me(()=>{Sr=new Map});var Mr,Qo,el,Ju,Da,Ny,Dy,Fy,on,bT,ST,MT,Qu,Oy=Me(()=>{Pt();Ku();Mr=[{id:"frontal",name_it:"Osso Frontale",name_la:"Os frontale",category:"neurocranium",count:"Impari (1)",color:"#F59E0B",meshes:["Frontal bone"],explodeDir:[0,.45,.85],role:"Forma la fronte, la parte anteriore della volta cranica, il tetto delle cavit\xE0 orbitarie e gran parte della fossa cranica anteriore.",articulatesWith:["parietal","sphenoid","ethmoid","nasal","maxilla","lacrimal","zygomatic"],keyFeatures:["Squama frontale","Glabella & arcate sopracciliari","Margine sopraorbitario","Seni frontali","Incisura etmoidale"]},{id:"parietal",name_it:"Ossa Parietali",name_la:"Os parietale (Dx / Sx)",category:"neurocranium",count:"Pari (2)",color:"#38BDF8",meshes:["Parietal bone.l","Parietal bone.r"],explodeDir:[.85,.55,-.15],role:"Costituiscono la maggior parte della volta e delle pareti laterali del neurocranio, articolandosi tra loro sulla linea mediana.",articulatesWith:["frontal","parietal","occipital","temporal","sphenoid"],keyFeatures:["Linee temporali sup. e inf.","Solchi arteria meningea media","Solco del seno sagittale superiore","Foro parietale"]},{id:"occipital",name_it:"Osso Occipitale",name_la:"Os occipitale",category:"neurocranium",count:"Impari (1)",color:"#A855F7",meshes:["Occipital bone"],explodeDir:[0,-.05,-.95],role:"Forma la parte posteriore e inferiore della scatola cranica (fossa cranica posteriore) e si articola con la 1\xAA vertebra cervicale (Atlante).",articulatesWith:["parietal","temporal","sphenoid"],keyFeatures:["Forame magno","Condili occipitali","Clivo (parte basilare)","Protuberanza occipitale esterna (Inion)","Canale dell\u2019ipoglosso"]},{id:"temporal",name_it:"Ossa Temporali",name_la:"Os temporale (Dx / Sx)",category:"neurocranium",count:"Pari (2)",color:"#10B981",meshes:["Temporal bone.l","Temporal bone.r"],explodeDir:[.95,-.15,-.1],role:"Ospitano gli organi dell\u2019udito e dell\u2019equilibrio nella rocca petrosa e formano la fossa mandibolare per l\u2019articolazione temporo-mandibolare (ATM).",articulatesWith:["parietal","occipital","sphenoid","zygomatic","mandible"],keyFeatures:["Squama & processo zigomatico","Rocca petrosa (piramide)","Processo mastoideo e stiloideo","Meato acustico est. e int.","Fossa mandibolare (ATM)"]},{id:"sphenoid",name_it:"Osso Sfenoide",name_la:"Os sphenoideum",category:"neurocranium",count:"Impari (1)",color:"#F97316",meshes:["Sphenoid bone"],explodeDir:[0,0,0],role:"Chiave di volta della base cranica: situato al centro, si articola con tutte le altre ossa del neurocranio e molte dello splancnocranio (12 ossa in totale).",articulatesWith:["frontal","parietal","occipital","temporal","ethmoid","zygomatic","palatine","vomer"],keyFeatures:["Corpo & sella turcica (ipofisi)","Piccole e grandi ali","Fessura orbitaria superiore","Fori rotondo, ovale e spinoso","Processi pterigoidei"]},{id:"ethmoid",name_it:"Osso Etmoide",name_la:"Os ethmoideum",category:"neurocranium",count:"Impari (1)",color:"#14B8A6",meshes:["Ethmoid bone"],explodeDir:[0,.1,.55],role:"Osso leggero e pneumatico posto tra le due orbite: forma il tetto e parte del setto delle cavit\xE0 nasali e la parete mediale delle orbite.",articulatesWith:["frontal","sphenoid","nasal","maxilla","lacrimal","palatine","vomer","concha"],keyFeatures:["Lamina cribrosa & crista galli","Lamina perpendicolare (setto nasale)","Labirinti etmoidali (cellule)","Cornetti nasali sup. e medio","Lamina papiracea (orbita)"]},{id:"maxilla",name_it:"Ossa Mascellari",name_la:"Maxilla (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#FB7185",meshes:["Maxilla.l","Maxilla.r"],explodeDir:[.42,-.35,.85],role:"Formano l\u2019arcata dentaria superiore, il pavimento dell\u2019orbita, la parete laterale delle cavit\xE0 nasali e i 2/3 anteriori del palato duro.",articulatesWith:["frontal","ethmoid","nasal","lacrimal","zygomatic","palatine","vomer","concha","maxilla"],keyFeatures:["Seno mascellare (antro di Highmoro)","Processo alveolare superiore","Processo palatino","Foro infraorbitario","Processo frontale e zigomatico"]},{id:"mandible",name_it:"Mandibola",name_la:"Mandibula",category:"viscerocranium",count:"Impari (1)",color:"#EAB308",meshes:["Mandible"],explodeDir:[0,-.95,.55],role:"Unico osso mobile del cranio: ospita l\u2019arcata dentaria inferiore e si articola bilateralmente con l\u2019osso temporale tramite l\u2019ATM.",articulatesWith:["temporal"],keyFeatures:["Corpo & sinfisi mentale","Ramo mandibolare & angolo (Gonion)","Condilo & processo coronoideo","Foro mandibolare (canale)","Foro mentale"]},{id:"zygomatic",name_it:"Ossa Zigomatiche",name_la:"Os zygomaticum (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#EC4899",meshes:["Zygomatic bone.l","Zygomatic bone.r"],explodeDir:[.95,-.25,.65],role:"Formano la sporgenza della guancia (pomello), la parete latero-inferiore dell\u2019orbita e si uniscono al temporale formando l\u2019arcata zigomatica.",articulatesWith:["frontal","temporal","sphenoid","maxilla"],keyFeatures:["Processo frontale","Processo temporale (arcata)","Superficie orbitaria","Foro zigomatico-facciale"]},{id:"nasal",name_it:"Ossa Nasali",name_la:"Os nasale (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#60A5FA",meshes:["Nasal bone.l","Nasal bone.r"],explodeDir:[.22,.1,1.15],role:"Piccole lamine ossee pari che formano il ponte osseo superiore del naso e delimitano superiormente l\u2019apertura piriforme.",articulatesWith:["frontal","ethmoid","maxilla","nasal"],keyFeatures:["Margine superiore (Nasion)","Sutura internasale","Margine inferiore (cartilagini nasali)"]},{id:"lacrimal",name_it:"Ossa Lacrimali",name_la:"Os lacrimale (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#34D399",meshes:["Lacrimal bone.l","Lacrimal bone.r"],explodeDir:[.4,.05,.85],role:"Le ossa pi\xF9 piccole e fragili della faccia: situate nella parte anteriore della parete mediale dell\u2019orbita, ospitano la fossa del sacco lacrimale.",articulatesWith:["frontal","ethmoid","maxilla","concha"],keyFeatures:["Fossa del sacco lacrimale","Cresta lacrimale posteriore","Uncino lacrimale"]},{id:"palatine",name_it:"Ossa Palatine",name_la:"Os palatinum (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#C084FC",meshes:["Palatine bone.l","Palatine bone.r"],explodeDir:[.35,-.45,.45],role:'Ossa a forma di "L" poste posteriormente al mascellare: formano il terzo posteriore del palato duro, parte della cavit\xE0 nasale e il pavimento orbitario.',articulatesWith:["maxilla","sphenoid","ethmoid","vomer","concha","palatine"],keyFeatures:["Lamina orizzontale (palato duro)","Lamina perpendicolare","Foro palatino maggiore","Spina nasale posteriore"]},{id:"vomer",name_it:"Vomere",name_la:"Vomer",category:"viscerocranium",count:"Impari (1)",color:"#A3E635",meshes:["Vomer"],explodeDir:[0,-.35,.5],role:"Sottile lamina impari mediana che costituisce la porzione postero-inferiore del setto nasale osseo, incastrandosi sotto lo sfenoide.",articulatesWith:["sphenoid","ethmoid","maxilla","palatine"],keyFeatures:["Ali del vomere (schindilesi)","Margine posteriore (coane)","Solco nasopalatino"]},{id:"concha",name_it:"Cornetti Nasali Inferiori",name_la:"Concha nasalis inferior (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#22D3EE",meshes:["Inferior nasal concha bone.l","Inferior nasal concha bone.r"],explodeDir:[.38,-.22,.72],role:"Ossa indipendenti ricurve sulla parete laterale delle cavit\xE0 nasali (a differenza dei cornetti superiore e medio che appartengono all\u2019etmoide).",articulatesWith:["ethmoid","maxilla","lacrimal","palatine"],keyFeatures:["Meato nasale inferiore (sbocco dotto nasolacrimale)","Processo mascellare ed etmoidale"]},{id:"hyoid",name_it:"Osso Ioide",name_la:"Os hyoideum",category:"viscerocranium",count:"Impari (1)",color:"#94A3B8",meshes:["Hyoid bone"],explodeDir:[0,-1.35,.35],role:"Osso a ferro di cavallo sospeso sotto la mandibola tramite legamenti stiloioidei e muscoli: non si articola direttamente con nessun altro osso.",articulatesWith:[],keyFeatures:["Corpo dell\u2019ioide","Grandi corna","Piccole corna (legamento stiloioideo)"]}],Qo=[{id:"coronal",name_it:"Sutura Coronale",name_la:"Sutura coronalis",type:"Sutura dentata",group:"volta",bonesA:["frontal"],bonesB:["parietal"],exactMeshPairs:[["Frontal bone","Parietal bone.l"],["Frontal bone","Parietal bone.r"]],cameraOffset:[.16,.16,.24],landmarks:["Bregma","Pterion"],description:"Decorre trasversalmente sulla volta cranica unendo il margine posteriore dell\u2019osso frontale ai margini anteriori delle due ossa parietali. Si estende dallo Pterion di un lato fino allo Pterion controlaterale passando per il Bregma."},{id:"sagittal",name_it:"Sutura Sagittale",name_la:"Sutura sagittalis",type:"Sutura dentata",group:"volta",bonesA:["parietal"],bonesB:["parietal"],exactMeshPairs:[["Parietal bone.l","Parietal bone.r"]],singleBoneSplit:["Parietal bone.l","Parietal bone.r"],cameraOffset:[.02,.3,.04],landmarks:["Bregma","Vertex","Lambda"],description:"Decorre lungo la linea mediana della volta cranica unendo i margini superiori (sagittali) delle due ossa parietali, dal Bregma anteriormente fino al Lambda posteriormente. Internamente corrisponde al solco per il seno sagittale superiore."},{id:"lambdoid",name_it:"Sutura Lambdoidea",name_la:"Sutura lambdoidea",type:"Sutura dentata",group:"volta",bonesA:["occipital"],bonesB:["parietal"],exactMeshPairs:[["Occipital bone","Parietal bone.l"],["Occipital bone","Parietal bone.r"]],cameraOffset:[.05,.08,-.3],landmarks:["Lambda","Asterion"],description:"Cos\xEC chiamata per la forma a lettera greca Lambda (\u039B), unisce il margine posteriore delle due ossa parietali con la squama dell\u2019osso occipitale. Frequentemente ospita ossa suturali accessorie (ossa wormiane)."},{id:"squamous",name_it:"Sutura Squamosa",name_la:"Sutura squamosa",type:"Sutura squamosa",group:"laterale",bonesA:["temporal"],bonesB:["parietal"],exactMeshPairs:[["Temporal bone.l","Parietal bone.l"],["Temporal bone.r","Parietal bone.r"]],cameraOffset:[.3,.04,.04],landmarks:["Pterion","Asterion"],description:"Arcuata sulla parete laterale del cranio, unisce il margine superiore della squama dell\u2019osso temporale al margine inferiore del parietale. I margini sono tagliati a becco di flauto (a squama) sovrapponendosi a scaglia."},{id:"sphenoparietal",name_it:"Sutura Sfeno-Parietale",name_la:"Sutura sphenoparietalis",type:"Sutura squamosa",group:"laterale",bonesA:["sphenoid"],bonesB:["parietal"],exactMeshPairs:[["Sphenoid bone","Parietal bone.l"],["Sphenoid bone","Parietal bone.r"]],cameraOffset:[.26,.04,.14],landmarks:["Pterion"],description:'Breve ma cruciale sutura che unisce l\u2019estremit\xE0 superiore della grande ala dello sfenoide all\u2019angolo sfenoidale del parietale. Costituisce il tratto orizzontale della "H" dello Pterion, sopra il decorso dell\u2019arteria meningea media.'},{id:"sphenofrontal",name_it:"Sutura Sfeno-Frontale",name_la:"Sutura sphenofrontalis",type:"Sutura piana / dentata",group:"laterale",bonesA:["sphenoid"],bonesB:["frontal"],exactMeshPairs:[["Sphenoid bone","Frontal bone"]],cameraOffset:[.24,.05,.18],landmarks:["Pterion"],description:"Unisce le piccole e grandi ali dello sfenoide con la parte orbitaria e la squama dell\u2019osso frontale. Visibile sia esternamente nella fossa temporale sia internamente tra fossa cranica anteriore e media."},{id:"sphenosquamous",name_it:"Sutura Sfeno-Squamosa",name_la:"Sutura sphenosquamosa",type:"Sutura squamosa",group:"laterale",bonesA:["sphenoid"],bonesB:["temporal"],exactMeshPairs:[["Sphenoid bone","Temporal bone.l"],["Sphenoid bone","Temporal bone.r"]],cameraOffset:[.28,0,.1],landmarks:["Pterion"],description:"Decorre verticalmente nella fossa temporale tra il margine posteriore della grande ala dello sfenoide e il margine anteriore della squama del temporale."},{id:"occipitomastoid",name_it:"Sutura Occipito-Mastoidea",name_la:"Sutura occipitomastoidea",type:"Sutura dentata",group:"laterale",bonesA:["occipital"],bonesB:["temporal"],exactMeshPairs:[["Occipital bone","Temporal bone.l"],["Occipital bone","Temporal bone.r"]],cameraOffset:[.22,-.04,-.22],landmarks:["Asterion"],description:"Prosegue inferiormente la sutura lambdoidea dall\u2019Asterion fino al foro giugulare, unendo l\u2019osso occipitale alla porzione mastoidea del temporale."},{id:"sphenooccipital",name_it:"Sincondrosi Sfeno-Occipitale",name_la:"Synchondrosis sphenooccipitalis",type:"Sincondrosi (cartilaginea)",group:"laterale",bonesA:["sphenoid"],bonesB:["occipital"],exactMeshPairs:[["Sphenoid bone","Occipital bone"]],cameraOffset:[.02,.24,-.1],suggestEndocranial:!0,landmarks:["Fossa Cranica Posteriore"],description:"Articolazione cartilaginea primaria sulla linea mediana della base cranica (Clivo) tra il dorso della sella dello sfenoide e la parte basilare dell\u2019occipitale. Rimane attiva durante la crescita e sinostosa completamente intorno ai 18\u201325 anni."},{id:"tmj",name_it:"Articolazione Temporo-Mandibolare (ATM)",name_la:"Articulatio temporomandibularis",type:"Condilartrosi doppia (Diartrosi)",group:"laterale",bonesA:["mandible"],bonesB:["temporal"],exactMeshPairs:[["Mandible","Temporal bone.l"],["Mandible","Temporal bone.r"]],cameraOffset:[.26,-.03,.12],landmarks:[],description:"Unica articolazione mobile (diartrosi) del cranio: collega il condilo mandibolare alla fossa mandibolare e al tubercolo articolare del temporale, con l\u2019interposizione di un disco fibrocartilagineo bicavo. Consente apertura, chiusura, protrusione, retrusione e lateralit\xE0 masticatoria."},{id:"frontonasal",name_it:"Sutura Fronto-Nasale",name_la:"Sutura frontonasalis",type:"Sutura piana / armonica",group:"faccia",bonesA:["frontal"],bonesB:["nasal"],exactMeshPairs:[["Frontal bone","Nasal bone.l"],["Frontal bone","Nasal bone.r"]],cameraOffset:[.02,.02,.26],landmarks:["Nasion","Glabella"],description:"Unisce il margine nasale dell\u2019osso frontale ai margini superiori delle due ossa nasali. Il suo incrocio mediano con la sutura internasale definisce il punto craniometrico Nasion."},{id:"frontozygomatic",name_it:"Sutura Fronto-Zigomatica",name_la:"Sutura frontozygomatica",type:"Sutura dentata",group:"faccia",bonesA:["frontal"],bonesB:["zygomatic"],exactMeshPairs:[["Frontal bone","Zygomatic bone.l"],["Frontal bone","Zygomatic bone.r"]],cameraOffset:[.18,.02,.22],landmarks:[],description:"Unisce il processo zigomatico dell\u2019osso frontale al processo frontale dell\u2019osso zigomatico sul margine laterale dell\u2019orbita. Facilmente palpabile ed \xE8 un punto di repere nelle fratture del complesso zigomatico-orbitario."},{id:"temporozygomatic",name_it:"Sutura Temporo-Zigomatica",name_la:"Sutura temporozygomatica",type:"Sutura obliqua dentata",group:"faccia",bonesA:["temporal"],bonesB:["zygomatic"],exactMeshPairs:[["Temporal bone.l","Zygomatic bone.l"],["Temporal bone.r","Zygomatic bone.r"]],cameraOffset:[.26,-.02,.14],landmarks:[],description:"Unisce il processo temporale dello zigomatico con il processo zigomatico del temporale, completando l\u2019arcata zigomatica (ponte osseo su cui si inserisce il muscolo massetere)."},{id:"zygomaticomaxillary",name_it:"Sutura Zigomatico-Mascellare",name_la:"Sutura zygomaticomaxillaris",type:"Sutura piana / dentata",group:"faccia",bonesA:["zygomatic"],bonesB:["maxilla"],exactMeshPairs:[["Zygomatic bone.l","Maxilla.l"],["Zygomatic bone.r","Maxilla.r"]],cameraOffset:[.14,-.04,.24],landmarks:[],description:"Decorre dal pavimento orbitario fino al pilastro zigomatico-alveolare, unendo l\u2019osso zigomatico al processo zigomatico del mascellare. Punto chiave nella trasmissione dei carichi masticatori."},{id:"intermaxillary",name_it:"Sutura Intermascellare & Palatina Mediana",name_la:"Sutura intermaxillaris / palatina mediana",type:"Sutura piana",group:"faccia",bonesA:["maxilla"],bonesB:["maxilla"],exactMeshPairs:[["Maxilla.l","Maxilla.r"]],singleBoneSplit:["Maxilla.l","Maxilla.r"],cameraOffset:[0,-.18,.22],landmarks:[],description:"Unisce sulla linea mediana i due processi palatini e alveolari delle ossa mascellari (proseguendo indietro tra le lamine orizzontali dei palatini). In ortodonzia \xE8 il sito di apertura dell\u2019espansione rapida del palato (REP)."},{id:"palatina_transversa",name_it:"Sutura Palatina Trasversa",name_la:"Sutura palatina transversa",type:"Sutura piana",group:"faccia",bonesA:["maxilla"],bonesB:["palatine"],exactMeshPairs:[["Maxilla.l","Palatine bone.l"],["Maxilla.r","Palatine bone.r"]],cameraOffset:[0,-.26,.1],landmarks:[],description:'Attraversa trasversalmente il palato duro unendo il margine posteriore dei processi palatini mascellari al margine anteriore delle lamine orizzontali delle ossa palatine. Incrocia la sutura palatina mediana formando la "sutura cruciforme".'},{id:"sphenovomerian",name_it:"Schindilesi Sfeno-Vomeriana",name_la:"Schindylesis sphenovomeriana",type:"Schindilesi (incastro)",group:"faccia",bonesA:["sphenoid"],bonesB:["vomer"],exactMeshPairs:[["Sphenoid bone","Vomer"]],cameraOffset:[.22,-.04,.08],suggestSagittal:!0,landmarks:[],description:"Unico esempio classico di schindilesi nell\u2019uomo: la cresta inferiore (rostro) del corpo dello sfenoide si incastra a cuneo dentro il solco formato dalle due ali del vomere."},{id:"frontoethmoid",name_it:"Sutura Fronto-Etmoidale",name_la:"Sutura frontoethmoidalis",type:"Sutura piana",group:"faccia",bonesA:["frontal"],bonesB:["ethmoid"],exactMeshPairs:[["Frontal bone","Ethmoid bone"]],cameraOffset:[.16,.12,.22],suggestEndocranial:!0,landmarks:["Fossa Cranica Anteriore"],description:"Unisce l\u2019incisura etmoidale dell\u2019osso frontale alla lamina cribrosa e ai labirinti dell\u2019etmoide. Lungo il versante orbitario ospita i fori etmoidali anteriore e posteriore (vasi e nervi etmoidali)."}],el=[{id:"bregma",name_it:"Bregma",subtitle:"Incrocio Coronale + Sagittale",bones:["Frontal bone","Parietal bone.l","Parietal bone.r"],cameraOffset:[.06,.26,.14],description:"Punto di incontro tra la sutura coronale e la sutura sagittale sulla volta cranica. Nel neonato corrisponde alla fontanella anteriore (bregmatica), che si ossifica tra i 18 e i 24 mesi."},{id:"lambda",name_it:"Lambda",subtitle:"Incrocio Sagittale + Lambdoidea",bones:["Occipital bone","Parietal bone.l","Parietal bone.r"],cameraOffset:[.04,.16,-.26],description:"Punto posteriore in cui la sutura sagittale incontra la sutura lambdoidea. Nel neonato corrisponde alla fontanella posteriore (lambdoidea), che si chiude precocemente a 2\u20133 mesi."},{id:"pterion",name_it:"Pterion",subtitle:'Giunzione a "H" (4 ossa) \u2014 Rischio Meningea Media',bones:["Frontal bone","Parietal bone.l","Sphenoid bone","Temporal bone.l"],cameraOffset:[.26,.04,.14],description:'Area a forma di "H" nella fossa temporale dove convergono 4 ossa: Frontale, Parietale, Grande ala dello Sfenoide e Squama del Temporale. \xC8 il punto pi\xF9 sottile della volta: un trauma qui pu\xF2 lacerare il ramo anteriore dell\u2019arteria meningea media causando un ematoma epidurale.'},{id:"asterion",name_it:"Asterion",subtitle:"Incrocio Parietale + Occipitale + Temporale",bones:["Parietal bone.l","Occipital bone","Temporal bone.l"],cameraOffset:[.22,-.02,-.2],description:"Punto di incontro a stella tra le suture lambdoidea, parieto-mastoidea e occipito-mastoidea. Fondamentale repere neurochirurgico poich\xE9 corrisponde profondamente alla giunzione tra seno trasverso e seno sigmoideo."},{id:"nasion",name_it:"Nasion",subtitle:"Radice del Naso (Fronto-Nasale)",bones:["Frontal bone","Nasal bone.l","Nasal bone.r"],cameraOffset:[.02,.02,.24],description:"Punto mediano d\u2019incontro tra la sutura fronto-nasale e la sutura internasale, alla radice del naso. Punto cefalometrico cardine in ortodonzia e chirurgia maxillo-facciale."},{id:"fossa_ant",name_it:"Fossa Cranica Anteriore",subtitle:"Frontale + Etmoide + Piccole Ali Sfenoide",bones:["Frontal bone","Ethmoid bone","Sphenoid bone"],viewMode:"endocranial",cameraOffset:[0,.26,.08],description:"Ospita i lobi frontali dell\u2019encefalo. Pavimento formato dalle parti orbitarie del frontale, dalla lamina cribrosa dell\u2019etmoide (nervo olfattivo I) e dalle piccole ali dello sfenoide."},{id:"fossa_med",name_it:"Fossa Cranica Media",subtitle:"Sfenoide + Rocca Petrosa Temporale",bones:["Sphenoid bone","Temporal bone.l","Temporal bone.r"],viewMode:"endocranial",cameraOffset:[0,.28,.02],description:"Ospita i lobi temporali e l\u2019ipofisi nella sella turcica. Vi si aprono il canale ottico (II), la fessura orbitaria superiore (III, IV, V1, VI), il foro rotondo (V2), il foro ovale (V3) e il foro spinoso (a. meningea media)."},{id:"fossa_post",name_it:"Fossa Cranica Posteriore",subtitle:"Occipitale + Faccia Post. Temporale",bones:["Occipital bone","Temporal bone.l","Temporal bone.r"],viewMode:"endocranial",cameraOffset:[0,.26,-.06],description:"La pi\xF9 profonda: ospita cervelletto, ponte e bulbo. Contiene il forame magno, il meato acustico interno (VII, VIII), il foro giugulare (IX, X, XI e vena giugulare interna) e il canale dell\u2019ipoglosso (XII)."}],Ju=[{id:"lamina_cribrosa",name_it:"Lamina Cribrosa dell\u2019Etmoide",name_la:"Lamina cribrosa ossis ethmoidalis",fossa:"Fossa Cranica Anteriore",boneId:"ethmoid",nerves:["cn1"],structures:["Nervo Olfattivo (I \u2014 filetti olfattivi)","Vasi etmoidali anteriori"],cameraOffset:[.02,.28,.1],description:"Lamina orizzontale perforata ai lati della crista galli: mette in comunicazione la fossa cranica anteriore con la volta delle cavit\xE0 nasali, dando passaggio ai filuzzi del nervo olfattivo (I). Fratture qui possono causare anosmia e rinoliquorrea."},{id:"canale_ottico",name_it:"Canale Ottico",name_la:"Canalis opticus",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn2"],structures:["Nervo Ottico (II)","Arteria Oftalmica","Guaine meningee"],cameraOffset:[.04,.28,.06],description:"Scavato tra le due radici della piccola ala dello sfenoide: collega la fossa cranica media all\u2019apice della cavit\xE0 orbitaria, trasmettendo il nervo ottico (II) e l\u2019arteria oftalmica."},{id:"fessura_orbitaria_sup",name_it:"Fessura Orbitaria Superiore",name_la:"Fissura orbitalis superior",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn3","cn4","cn5","cn6"],structures:["Nervo Oculomotore (III)","Nervo Trocleare (IV)","Nervo Oftalmico (V1)","Nervo Abducente (VI)","Vena oftalmica superiore"],cameraOffset:[.06,.27,.05],description:"Ampia fessura tra piccola e grande ala dello sfenoide: principale porta neurovascolare verso l\u2019orbita. Una lesione qui provoca oftalmoplegia (III, IV, VI) e ipoestesia fronto-orbitaria (V1)."},{id:"foro_rotondo",name_it:"Foro Rotondo",name_la:"Foramen rotundum",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn5"],structures:["Nervo Mascellare (V2 \u2014 2\xAA branca del Trigemino)"],cameraOffset:[.08,.26,.04],description:"Situato alla base della grande ala dello sfenoide: conduce il nervo mascellare (V2) nella fossa pterigopalatina, da cui innerva l\u2019arcata dentaria superiore, il palato e la regione zigomatico-mascellare."},{id:"foro_ovale",name_it:"Foro Ovale",name_la:"Foramen ovale",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn5"],structures:["Nervo Mandibolare (V3 \u2014 sensitivo + motorio)","Arteria meningea accessoria","Nervo piccolo petroso"],cameraOffset:[.09,.26,.02],description:"Posto postero-lateralmente al foro rotondo nella grande ala dello sfenoide: porta il nervo mandibolare (V3) nella fossa infratemporale per i muscoli masticatori e l\u2019arcata dentaria inferiore."},{id:"foro_spinoso",name_it:"Foro Spinoso",name_la:"Foramen spinosum",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn5"],structures:["Arteria Meningea Media","Vena meningea media","Ramo meningeo di V3"],cameraOffset:[.1,.26,.01],description:"Piccolo foro postero-laterale al foro ovale: punto di ingresso nel cranio dell\u2019arteria meningea media (ramo della mascellare), che risale verso lo Pterion lasciando i caratteristici solchi sulla faccia interna del parietale."},{id:"meato_acustico_int",name_it:"Meato Acustico Interno",name_la:"Meatus acusticus internus",fossa:"Fossa Cranica Posteriore",boneId:"temporal",nerves:["cn7","cn8"],structures:["Nervo Faciale (VII)","Nervo Vestibolococleare (VIII)","Arteria labirintica"],cameraOffset:[.06,.26,-.05],description:"Si apre sulla faccia posteriore della rocca petrosa dell\u2019osso temporale. Lo schwannoma vestibolare (neurinoma dell\u2019acustico) in questa sede comprime VIII e VII provocando ipoacusia, acufeni e paresi facciale."},{id:"foro_giugulare",name_it:"Foro Giugulare (Lacero Posteriore)",name_la:"Foramen jugulare",fossa:"Fossa Cranica Posteriore",boneId:"occipital",nerves:["cn9","cn10","cn11"],structures:["Nervo Glossofaringeo (IX)","Nervo Vago (X)","Nervo Accessorio (XI)","Vena Giugulare Interna (dal seno sigmoideo)"],cameraOffset:[.06,.26,-.07],description:"Formato dall\u2019incisura giugulare dell\u2019occipitale e dalla rocca petrosa del temporale: d\xE0 passaggio ai nervi cranici IX, X e XI (porzione anteromediale) e alla vena giugulare interna (porzione posterolaterale)."},{id:"canale_ipoglosso",name_it:"Canale dell\u2019Ipoglosso",name_la:"Canalis nervi hypoglossi",fossa:"Fossa Cranica Posteriore",boneId:"occipital",nerves:["cn12"],structures:["Nervo Ipoglosso (XII)","Plesso venoso del canale dell\u2019ipoglosso"],cameraOffset:[.04,.25,-.08],description:"Attraversa la base dei condili occipitali subito antero-lateralmente al forame magno: trasmette il nervo ipoglosso (XII), motore puro dei muscoli intrinseci ed estrinseci della lingua."},{id:"forame_magno",name_it:"Forame Magno (Grande Foro Occipitale)",name_la:"Foramen magnum",fossa:"Fossa Cranica Posteriore",boneId:"occipital",nerves:["cn11"],structures:["Giunzione bulbo-midollare","Arterie vertebrali","Radici spinali del Nervo Accessorio (XI)","Meningi"],cameraOffset:[0,.28,-.08],description:"Il foro pi\xF9 ampio del cranio, nell\u2019osso occipitale: mette in continuit\xE0 la cavit\xE0 cranica con il canale vertebrale, consentendo il passaggio del tronco encefalico/midollo spinale e delle arterie vertebrali."}],Da=[{id:"cn1",num:"I",name_it:"Nervo Olfattivo",name_la:"Nervus olfactorius",type:"Sensitivo speciale",foramenId:"lamina_cribrosa",boneId:"ethmoid",meshRe:/olfactory nerve/i,summary:"Senso dell\u2019olfatto: i filuzzi attraversano la lamina cribrosa dell\u2019etmoide fino al bulbo olfattivo."},{id:"cn2",num:"II",name_it:"Nervo Ottico",name_la:"Nervus opticus",type:"Sensitivo speciale",foramenId:"canale_ottico",boneId:"sphenoid",meshRe:/optic nerve|optic chiasm/i,summary:"Visione: emerge dalla retina, attraversa il canale ottico dello sfenoide e forma il chiasma ottico sopra la sella turcica."},{id:"cn3",num:"III",name_it:"Nervo Oculomotore",name_la:"Nervus oculomotorius",type:"Motorio + Parasimpatico",foramenId:"fessura_orbitaria_sup",boneId:"sphenoid",meshRe:/oculomotor nerve/i,summary:"Muove la maggior parte dei muscoli estrinseci dell\u2019occhio, eleva la palpebra e costringe la pupilla (miosi)."},{id:"cn4",num:"IV",name_it:"Nervo Trocleare",name_la:"Nervus trochlearis",type:"Motorio puro",foramenId:"fessura_orbitaria_sup",boneId:"sphenoid",meshRe:/trochlear nerve/i,summary:"Unico nervo che emerge dorsalmente dal tronco encefalico: innerva il muscolo obliquo superiore dell\u2019occhio."},{id:"cn5",num:"V",name_it:"Nervo Trigemino (V1, V2, V3)",name_la:"Nervus trigeminus",type:"Misto (Sensitivo + Motorio)",foramenId:"foro_ovale",boneId:"sphenoid",meshRe:/trigeminal|ophthalmic nerve|maxillary nerve|mandibular nerve|inferior alveolar|lingual nerve|mental nerve/i,summary:"Principale nervo sensitivo di volto, cavit\xE0 orale e denti (V1 fessura orb. sup., V2 foro rotondo, V3 foro ovale) e motore dei muscoli masticatori."},{id:"cn6",num:"VI",name_it:"Nervo Abducente",name_la:"Nervus abducens",type:"Motorio puro",foramenId:"fessura_orbitaria_sup",boneId:"sphenoid",meshRe:/abducens nerve/i,summary:"Innerva il muscolo retto laterale dell\u2019occhio (abduzione oculare); lungo decorso intracranico sensibile all\u2019ipertensione endocranica."},{id:"cn7",num:"VII",name_it:"Nervo Faciale",name_la:"Nervus facialis",type:"Misto + Parasimpatico",foramenId:"meato_acustico_int",boneId:"temporal",meshRe:/facial nerve/i,summary:"Motore dei muscoli mimici del volto, gusto dei 2/3 anteriori della lingua e secrezione lacrimale/salivare (sottomandibolare e sottolinguale)."},{id:"cn8",num:"VIII",name_it:"Nervo Vestibolococleare",name_la:"Nervus vestibulocochlearis",type:"Sensitivo speciale",foramenId:"meato_acustico_int",boneId:"temporal",meshRe:/vestibulocochlear nerve/i,summary:"Udito (componente cocleare) ed equilibrio (componente vestibolare) nella rocca petrosa dell\u2019osso temporale."},{id:"cn9",num:"IX",name_it:"Nervo Glossofaringeo",name_la:"Nervus glossopharyngeus",type:"Misto + Parasimpatico",foramenId:"foro_giugulare",boneId:"occipital",meshRe:/glossopharyngeal nerve/i,summary:"Sensibilit\xE0 e gusto del terzo posteriore della lingua, faringe, riflesso faringeo e secrezione della ghiandola parotide."},{id:"cn10",num:"X",name_it:"Nervo Vago",name_la:"Nervus vagus",type:"Misto + Parasimpatico",foramenId:"foro_giugulare",boneId:"occipital",meshRe:/vagus nerve/i,summary:"Esce dal foro giugulare: fonazione (laringe), deglutizione e principale controllo parasimpatico di cuore, polmoni e visceri addominali."},{id:"cn11",num:"XI",name_it:"Nervo Accessorio",name_la:"Nervus accessorius",type:"Motorio puro",foramenId:"foro_giugulare",boneId:"occipital",meshRe:/accessory nerve/i,summary:"Innerva i muscoli sternocleidomastoideo (rotazione del capo) e trapezio (elevazione della spalla)."},{id:"cn12",num:"XII",name_it:"Nervo Ipoglosso",name_la:"Nervus hypoglossus",type:"Motorio puro",foramenId:"canale_ipoglosso",boneId:"occipital",meshRe:/hypoglossal nerve/i,summary:"Esce dal canale dell\u2019ipoglosso nell\u2019occipitale: governa tutti i movimenti della lingua (parola e deglutizione)."}],Ny=/incus|malleus|stapes|cells of ethmoid|sinus of frontal|sinus of sphenoid|nasal septal cartilage|canine|incisor|premolar|molar|tooth|temporomandibular|sphenomandibular|stylomandibular|stylohyoid|pterygospinous/i,Dy=/canine|incisor|premolar|molar|tooth/i,Fy=/temporomandibular|sphenomandibular|stylomandibular|stylohyoid|pterygospinous/i,on=s=>(s||"").toLowerCase().replace(/[^a-z0-9]/g,""),bT=new Set(["Frontal bone","Parietal bone.l","Parietal bone.r"].map(on)),ST=new Set(["Parietal bone.r","Temporal bone.r","Maxilla.r","Zygomatic bone.r","Nasal bone.r","Lacrimal bone.r","Palatine bone.r","Inferior nasal concha bone.r","Anterior cells of ethmoid bone.r","Middle cells of ethmoid bone.r","Posterior cells of ethmoid bone.r","Lateral process of nasal septal cartilage.r"].map(on)),MT=new Set(Mr.flatMap(s=>s.meshes.filter(e=>e.endsWith(".r")).map(on))),Qu=class{constructor(e){this.scene=e.scene,this.camera=e.camera,this.controls=e.controls,this.state=e.state,this.animateCameraTo=e.animateCameraTo,this.syncSceneVisibility=e.syncSceneVisibility,this.wakeRenderLoop=e.wakeRenderLoop,this.showToast=e.showToast,this.openFullAnastasi=e.openFullAnastasi,this.deselectObject=e.deselectObject,this.ensureSystemLoaded=e.ensureSystemLoaded||(()=>Promise.resolve()),this.active=!1,this.colorCoded=!0,this.explodeAmount=0,this.showTeeth=!0,this.showTMJ=!0,this.showAllSutures=!1,this.showCranialNerves=!1,this.showSkullMuscles=!1,this.showSkullArteries=!1,this.showSkullVeins=!1,this.showSkullNervesLayer=!1,this.cutMode="none",this.neighborsOnly=!1,this.activeTab="sutures",this.foraminaSubMode="foramina",this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this.boneById=new Map(Mr.map(t=>[t.id,t])),this.sutureById=new Map(Qo.map(t=>[t.id,t])),this.pointById=new Map(el.map(t=>[t.id,t])),this.foramenById=new Map(Ju.map(t=>[t.id,t])),this.nerveById=new Map(Da.map(t=>[t.id,t])),this.cranialNerveMeshes=new Map,this.allCranialNerveMeshes=new Set,this.nerveSavedMaterials=new Map,this.nerveStudioMaterials=new Map,this.meshNameToBoneId=new Map,Mr.forEach(t=>{t.meshes.forEach(n=>this.meshNameToBoneId.set(on(n),t.id))}),this.boneMeshes=new Map,this.meshByName=new Map,this.allSkullMeshes=new Set,this.teethMeshes=new Set,this.tmjMeshes=new Set,this.skullMuscleMeshes=new Set,this.skullArteryMeshes=new Set,this.skullVeinMeshes=new Set,this.skullNerveExtraMeshes=new Set,this.originalPositions=new Map,this.skullMaterials=new Map,this.savedBaseMaterials=new Map,this.skullCenter=new I(0,1.595,.015),this.sutureCache=new Map,this.pointCache=new Map,this.overlayGroup=new Sn,this.overlayGroup.name="SkullStudioOverlayHelper",this.overlayGroup.visible=!1,this.scene.add(this.overlayGroup),this.glowSpriteTexture=this._createGlowTexture(),this.activeSutureObject=null,this.allSuturesObject=null,this.activePointMarker=null,this.activePointWorldPos=null,this._uiBound=!1}_createGlowTexture(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,3,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.32,"rgba(255,230,70,1)"),n.addColorStop(.58,"rgba(245,158,11,0.92)"),n.addColorStop(.78,"rgba(17,17,20,0.55)"),n.addColorStop(1,"rgba(17,17,20,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new Is(e);return i.needsUpdate=!0,i}indexSkullMeshes(){this.boneMeshes.clear(),this.meshByName.clear(),this.allSkullMeshes.clear(),this.teethMeshes.clear(),this.tmjMeshes.clear(),Mr.forEach(n=>this.boneMeshes.set(n.id,[]));let e=new ke,t=!1;this.scene.traverse(n=>{if(!n.isMesh)return;let i=n.userData?.canonicalName||n.name||"",r=on(i)||on(n.name),a=n.userData?.system;if(a!=="skeletal"&&a!=="joints")return;let o=this.meshNameToBoneId.get(r)||this.meshNameToBoneId.get(on(n.name));if(o){if(this.boneMeshes.get(o).push(n),this.meshByName.set(r,n),this.meshByName.set(on(n.name),n),this.allSkullMeshes.add(n),this.originalPositions.has(n)||this.originalPositions.set(n,n.position.clone()),n.updateMatrixWorld(!0),n.geometry){n.geometry.boundingBox||n.geometry.computeBoundingBox();let l=n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld);t?e.union(l):(e.copy(l),t=!0)}}else(Ny.test(i)||Ny.test(n.name))&&(this.meshByName.set(r,n),this.meshByName.set(on(n.name),n),this.allSkullMeshes.add(n),this.originalPositions.has(n)||this.originalPositions.set(n,n.position.clone()),(Dy.test(i)||Dy.test(n.name))&&this.teethMeshes.add(n),(Fy.test(i)||Fy.test(n.name))&&this.tmjMeshes.add(n))}),t&&e.getCenter(this.skullCenter),console.log(`[Skull Studio] Indicizzate ${this.allSkullMeshes.size} mesh craniche. Centro:`,this.skullCenter.toArray().map(n=>n.toFixed(3))),this.indexCranialNerves()}indexCranialNerves(){this.cranialNerveMeshes.clear(),this.allCranialNerveMeshes.clear(),Da.forEach(e=>this.cranialNerveMeshes.set(e.id,[])),this.scene.traverse(e=>{if(!e.isMesh||e.userData?.system!=="nervous")return;let t=(e.userData?.canonicalName||e.name||"").replace(/_/g," ");if(!/nucleus/i.test(t)){for(let n of Da)if(n.meshRe.test(t)){if(this.cranialNerveMeshes.get(n.id).push(e),this.allCranialNerveMeshes.add(e),this.nerveSavedMaterials.has(e)||this.nerveSavedMaterials.set(e,e.material),!this.nerveStudioMaterials.has(e)){let i=e.material.clone();i.side=Nt,this.nerveStudioMaterials.set(e,i)}break}}})}computeSutureGeometry(e){if(this.sutureCache.has(e.id))return this.sutureCache.get(e.id);this.scene.updateMatrixWorld(!0);let t=e.exactMeshPairs||[],n=[],i=new I,r=new I,a=new Se,o={point:new I,distance:0,faceIndex:0},l=e.id==="tmj"?.011:.0068;for(let[y,g]of t){let p=this.meshByName.get(on(y)),v=this.meshByName.get(on(g));if(!p||!v||!p.geometry||!v.geometry?.boundsTree)continue;p.updateMatrixWorld(!0),v.updateMatrixWorld(!0),a.copy(v.matrixWorld).invert();let b=p.geometry.attributes.position,_=b.count,S=_>2500?2:1;for(let T=0;T<_;T+=S){i.fromBufferAttribute(b,T).applyMatrix4(p.matrixWorld),r.copy(i).applyMatrix4(a);let E=v.geometry.boundsTree.closestPointToPoint(r,o);if(E){let x=E.point.clone().applyMatrix4(v.matrixWorld);if(x.distanceTo(i)<=l){let w=(i.x+x.x)*.5,A=(i.y+x.y)*.5,R=(i.z+x.z)*.5;n.push(w,A,R)}}}}let c=[],u=new Set,d=.0022,h=new I;for(let y=0;y<n.length;y+=3){let g=n[y],p=n[y+1],v=n[y+2],b=`${Math.round(g/d)},${Math.round(p/d)},${Math.round(v/d)}`;u.has(b)||(u.add(b),c.push(g,p,v),h.x+=g,h.y+=p,h.z+=v)}let f=c.length/3;f>0?h.divideScalar(f):h.copy(this.skullCenter);let m={positions:new Float32Array(c),midpoint:h,count:f};return this.sutureCache.set(e.id,m),m}computeCraniometricPoint(e){if(this.pointCache.has(e.id))return this.pointCache.get(e.id);this.scene.updateMatrixWorld(!0);let t=e.bones.map(f=>this.meshByName.get(on(f))).filter(Boolean);if(t.length<2)return this.skullCenter.clone();if(e.id.startsWith("fossa_")){let f=new I,m=0;return t.forEach(y=>{y.updateMatrixWorld(!0),y.geometry.boundingBox||y.geometry.computeBoundingBox();let g=y.geometry.boundingBox.clone().applyMatrix4(y.matrixWorld),p=new I;g.getCenter(p),f.add(p),m++}),m>0&&f.divideScalar(m),e.id==="fossa_ant"&&f.set(0,1.605,.055),e.id==="fossa_med"&&f.set(0,1.585,.015),e.id==="fossa_post"&&f.set(0,1.565,-.04),this.pointCache.set(e.id,f),f}let n=t[0],i=t.slice(1).filter(f=>f.geometry?.boundsTree);n.updateMatrixWorld(!0);let r=i.map(f=>(f.updateMatrixWorld(!0),f.matrixWorld.clone().invert())),a=n.geometry.attributes.position,o=new I,l=new I,c={point:new I,distance:0,faceIndex:0},u=1/0,d=this.skullCenter.clone(),h=a.count>2e3?2:1;for(let f=0;f<a.count;f+=h){o.fromBufferAttribute(a,f).applyMatrix4(n.matrixWorld);let m=0;for(let p=0;p<i.length;p++){l.copy(o).applyMatrix4(r[p]);let v=i[p].geometry.boundsTree.closestPointToPoint(l,c);if(!v){m=1/0;break}let _=v.point.clone().applyMatrix4(i[p].matrixWorld).distanceTo(o);_>m&&(m=_)}let y=o.distanceTo(this.skullCenter),g=m-y*.015;g<u&&(u=g,d.copy(o))}return this.pointCache.set(e.id,d),d}enter(){if(this.active)return;this.allSkullMeshes.size===0&&this.indexSkullMeshes(),this.deselectObject(!0),this.active=!0,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this.showCranialNerves=!1,this.showSkullMuscles=!1,this.showSkullArteries=!1,this.showSkullVeins=!1,this.showSkullNervesLayer=!1,this.cutMode="none",this.explodeAmount=0,this.neighborsOnly=!1;let e=document.getElementById("region-isolation-banner");e&&(e.style.display="none"),this.allSkullMeshes.forEach(a=>{if(this.savedBaseMaterials.has(a)||this.savedBaseMaterials.set(a,a.material),!this.skullMaterials.has(a)){let o=a.material.clone();o.side=Nt,this.skullMaterials.set(a,o)}a.material=this.skullMaterials.get(a)}),this.overlayGroup.visible=!0,document.body.classList.add("skull-mode");let t=document.getElementById("mode-btn-body"),n=document.getElementById("mode-btn-skull");t?.classList.remove("active"),t?.setAttribute("aria-selected","false"),n?.classList.add("active"),n?.setAttribute("aria-selected","true");let i=document.getElementById("skull-explode-slider"),r=document.getElementById("skull-explode-val");i&&(i.value="0"),r&&(r.textContent="0%"),this._syncControlButtonsUI(),this.renderPanelLists(),this.renderDetailCard(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.setSkullCamera("front-34"),this.showToast("Studio Cranio attivo \u2014 esplora suture e rapporti ossei")}exit(){if(!this.active)return;this.active=!1,this.explodeAmount=0,this.cutMode="none",this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this.showCranialNerves=!1,this.showSkullMuscles=!1,this.showSkullArteries=!1,this.showSkullVeins=!1,this.showSkullNervesLayer=!1,this.allCranialNerveMeshes.forEach(n=>{let i=this.nerveSavedMaterials.get(n);i&&(n.material=i)}),this.allSkullMeshes.forEach(n=>{let i=this.originalPositions.get(n);i&&(n.position.copy(i),n.updateMatrix(),n.updateMatrixWorld(!0));let r=this.savedBaseMaterials.get(n);r&&(n.material=r)}),this._clearSutureVisuals(),this._clearPointMarker(),this.overlayGroup.visible=!1,document.body.classList.remove("skull-mode");let e=document.getElementById("mode-btn-body"),t=document.getElementById("mode-btn-skull");e?.classList.add("active"),e?.setAttribute("aria-selected","true"),t?.classList.remove("active"),t?.setAttribute("aria-selected","false"),this.syncSceneVisibility(),this.wakeRenderLoop(30)}_indexSkullExtraLayers(){this.skullMuscleMeshes.clear(),this.skullArteryMeshes.clear(),this.skullVeinMeshes.clear(),this.skullNerveExtraMeshes.clear();let e=/(vein|vena|venous|sinus|jugular|petrosal|cavernous|sigmoid|transverse|sagittal|straight|occipital sinus|pterygoid plexus|emissary|diploic)/i,t=new ke,n=new I;this.scene.traverse(i=>{if(!i.isMesh||!i.geometry)return;let r=i.userData||{};if(r.isFascia||r.isOriginInsertion||r.isLymphatic)return;let a=r.system;if(a!=="muscular"&&a!=="cardiovascular"&&a!=="nervous"||(i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),t.copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld),t.getCenter(n),!(n.y>=1.43&&n.y<=1.76&&Math.abs(n.x)<=.16&&n.z>=-.15&&n.z<=.15)))return;let l=(r.canonicalName||i.name||"").replace(/_/g," ");a==="muscular"?this.skullMuscleMeshes.add(i):a==="cardiovascular"?e.test(l)?this.skullVeinMeshes.add(i):this.skullArteryMeshes.add(i):a==="nervous"&&(/(brain|cerebr|cerebell|cortex|gyrus|sulcus|ventricle|thalamus|hippocampus|amygdala|corpus callosum|fornix|pons|medulla oblongata|eyeball|cornea|sclera|lens|iris|retina|vitreous|choroid|dura mater|pia mater|arachnoid)/i.test(l)||this.skullNerveExtraMeshes.add(i))})}isMeshVisibleInSkullMode(e){if(this.showSkullMuscles&&this.skullMuscleMeshes.has(e)||this.showSkullArteries&&this.skullArteryMeshes.has(e)||this.showSkullVeins&&this.skullVeinMeshes.has(e)||this.showSkullNervesLayer&&(this.skullNerveExtraMeshes.has(e)||this.allCranialNerveMeshes.has(e)))return!0;if(this.allCranialNerveMeshes.has(e)){if(this.showCranialNerves)return!0;if(this.selectedNerveId)return(this.cranialNerveMeshes.get(this.selectedNerveId)||[]).includes(e);if(this.selectedForamenId){let n=this.foramenById.get(this.selectedForamenId);if(n&&n.nerves)return n.nerves.some(i=>(this.cranialNerveMeshes.get(i)||[]).includes(e))}return!1}if(!this.allSkullMeshes.has(e)||this.teethMeshes.has(e)&&!this.showTeeth||this.tmjMeshes.has(e)&&!this.showTMJ)return!1;let t=on(e.userData?.canonicalName||e.name);if(this.cutMode==="endocranial"&&bT.has(t)||this.cutMode==="sagittal"&&ST.has(t))return!1;if(this.neighborsOnly&&this.selectedBoneId){let n=this.boneById.get(this.selectedBoneId),i=this.meshNameToBoneId.get(t);if(!i||i!==this.selectedBoneId&&!(n?.articulatesWith||[]).includes(i))return!1}return!0}applySkullMaterialsAndPositions(){if(!this.active)return;let e=this.selectedBoneId?this.boneById.get(this.selectedBoneId):null,t=new Set(e?e.articulatesWith:[]),n=this.selectedSutureId?this.sutureById.get(this.selectedSutureId):null,i=this.selectedPointId?this.pointById.get(this.selectedPointId):null,r=this.selectedForamenId?this.foramenById.get(this.selectedForamenId):null,a=this.selectedNerveId?this.nerveById.get(this.selectedNerveId):null,o=r?.boneId||a?.boneId||null,l=new Set(a?[a.id]:r?r.nerves||[]:[]);this.allCranialNerveMeshes.forEach(v=>{let b=this.nerveStudioMaterials.get(v);if(!b)return;v.material=b;let _=[...l].some(S=>(this.cranialNerveMeshes.get(S)||[]).includes(v));_||l.size===0?(b.color.setHex(16436245),b.emissive&&(b.emissive.setHex(16096779),b.emissiveIntensity=_?.55:.25),b.transparent=!1,b.opacity=1,b.depthWrite=!0):(b.color.setHex(9741240),b.emissive&&(b.emissiveIntensity=0),b.transparent=!0,b.opacity=.22,b.depthWrite=!1),b.needsUpdate=!0});let c=new Set(n?n.bonesA:[]),u=new Set(n?n.bonesB:[]),d=new Set(i?i.bones.map(on):[]),h=n?.singleBoneSplit?on(n.singleBoneSplit[0]):null,f=n?.singleBoneSplit?on(n.singleBoneSplit[1]):null,m=new _e(15261384),y=new _e(16315886),g=new _e(8246268),p=.068;this.allSkullMeshes.forEach(v=>{let b=this.skullMaterials.get(v),_=this.originalPositions.get(v),S=on(v.userData?.canonicalName||v.name),T=this.meshNameToBoneId.get(S),E=T?this.boneById.get(T):null;if(_){if(this.explodeAmount>.001){let L;if(E){let D=MT.has(S)?-1:1;L=new I(E.explodeDir[0]*D,E.explodeDir[1],E.explodeDir[2])}else if(this.teethMeshes.has(v)){let D=S.includes("lower"),O=S.endsWith("r")?-1:1;L=D?new I(0,-.95,.55):new I(.42*O,-.35,.85)}else if(this.tmjMeshes.has(v)){let D=S.endsWith("r")?-1:1;L=new I(.7*D,-.35,.15)}else L=_.clone().sub(this.skullCenter).normalize();v.position.copy(_).addScaledVector(L,this.explodeAmount*p)}else v.position.copy(_);v.updateMatrix(),v.updateMatrixWorld(!0)}if(!b)return;let x=m;this.teethMeshes.has(v)?x=y:this.tmjMeshes.has(v)?x=g:this.colorCoded&&E&&(x=new _e(E.color));let w=1,A=0,R=0;if(n){let L=!1,D=!1;h&&f?(L=S===h,D=S===f):(L=T&&c.has(T),D=T&&u.has(T)),L?(x=new _e("#F59E0B"),A=16096779,R=.18,w=1):D?(x=new _e("#38BDF8"),A=3718648,R=.18,w=1):n.id==="tmj"&&this.tmjMeshes.has(v)?(x=new _e("#10B981"),A=1096065,R=.25,w=.95):w=.11}else e?T===this.selectedBoneId?(x=new _e(e.color),A=x.getHex(),R=.3,w=1):T&&t.has(T)?(this.colorCoded||(x=new _e("#7DD3FC")),A=3718648,R=.08,w=.92):w=.1:o?T===o?(A=3718648,R=.16,w=.88):w=.16:i?d.has(S)?(A=16096779,R=.16,w=1):w=.22:w=1;b.color.copy(x),b.emissive&&(b.emissive.setHex(A),b.emissiveIntensity=R),b.transparent=w<.99,b.opacity=w,b.depthWrite=w>=.99,b.roughness=this.colorCoded?.5:.62,b.metalness=.04,b.needsUpdate=!0}),this.activeSutureObject&&(this.activeSutureObject.visible=this.explodeAmount<.06),this.allSuturesObject&&(this.allSuturesObject.visible=this.showAllSutures&&!this.selectedSutureId&&this.explodeAmount<.06),this.wakeRenderLoop(25)}selectSuture(e){let t=this.sutureById.get(e);if(!t)return;window.__vesalioTrackSelection?.(),this.selectedSutureId=e,this.selectedBoneId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this._clearPointMarker(),t.suggestEndocranial&&this.cutMode!=="endocranial"?this.cutMode="endocranial":t.suggestSagittal&&this.cutMode!=="sagittal"?this.cutMode="sagittal":!t.suggestEndocranial&&!t.suggestSagittal&&this.cutMode!=="none"&&(this.cutMode="none"),this.explodeAmount>.001&&this.setExplode(0,!1);let i=this.computeSutureGeometry(t);this._renderActiveSutureSeam(i),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let r=i.count>0?i.midpoint.clone():this.skullCenter.clone(),a=new I(...t.cameraOffset||[.22,.1,.22]),o=r.clone().add(a);this.animateCameraTo(r,a.length(),o),this.showToast(`${t.name_it} (${t.type})`)}selectBone(e,t=!0){let n=this.boneById.get(e);if(!n)return;if(window.__vesalioTrackSelection?.(),this.selectedBoneId=e,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this._clearSutureVisuals(),this._clearPointMarker(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard(),t){let r=this.boneMeshes.get(e)||[];if(r.length>0){let a=new ke;r.forEach(u=>{u.updateMatrixWorld(!0),u.geometry.boundingBox||u.geometry.computeBoundingBox(),a.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))});let o=new I;a.getCenter(o);let l=o.clone().sub(this.skullCenter);l.lengthSq()<1e-4&&l.set(.18,.08,.28),l.normalize();let c=o.clone().add(l.multiplyScalar(.32));this.animateCameraTo(o,.32,c)}}let i=n.articulatesWith.length;this.showToast(`${n.name_it} \u2014 si articola con ${i} ${i===1?"gruppo osseo":"gruppi ossei"}`)}selectCraniometricPoint(e){let t=this.pointById.get(e);if(!t)return;window.__vesalioTrackSelection?.(),this.selectedPointId=e,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedForamenId=null,this.selectedNerveId=null,this._clearSutureVisuals(),t.viewMode==="endocranial"?this.cutMode="endocranial":this.cutMode!=="none"&&(this.cutMode="none"),this.explodeAmount>.001&&this.setExplode(0,!1);let n=this.computeCraniometricPoint(t);this._renderPointMarker(n,t.name_it),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let i=new I(...t.cameraOffset||[.22,.12,.22]),r=n.clone().add(i);this.animateCameraTo(n,i.length(),r),this.showToast(`Punto craniometrico: ${t.name_it}`)}async selectForamen(e){let t=this.foramenById.get(e);if(!t)return;window.__vesalioTrackSelection?.(),await this.ensureSystemLoaded("nervous"),this.indexCranialNerves(),this.selectedForamenId=e,this.selectedNerveId=null,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this._clearSutureVisuals(),this._clearPointMarker(),this.explodeAmount>.001&&this.setExplode(0,!1),this.cutMode="endocranial",this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let n=this.skullCenter.clone(),i=new I(...t.cameraOffset||[.05,.28,.02]);this.animateCameraTo(n,i.length(),n.clone().add(i)),this.showToast(`${t.name_it} (${t.fossa})`)}async selectCranialNerve(e){let t=this.nerveById.get(e);if(!t)return;window.__vesalioTrackSelection?.(),await this.ensureSystemLoaded("nervous"),this.indexCranialNerves(),this.selectedNerveId=e,this.selectedForamenId=null,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this._clearSutureVisuals(),this._clearPointMarker(),this.explodeAmount>.001&&this.setExplode(0,!1),this.cutMode="endocranial",this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let n=this.foramenById.get(t.foramenId),i=this.skullCenter.clone(),r=new I(...n?.cameraOffset||[.16,.24,.16]);this.animateCameraTo(i,r.length(),i.clone().add(r)),this.showToast(`${t.num} \xB7 ${t.name_it}`)}clearSelection(){this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this.neighborsOnly=!1,this._clearSutureVisuals(),this._clearPointMarker(),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard()}handleMeshClick(e){if(!this.active||!e)return!1;let t=this.meshNameToBoneId.get(on(e.userData?.canonicalName||e.name));return t?(this.setTab("bones"),this.selectBone(t,!1),!0):!1}_clearSutureVisuals(){this.activeSutureObject&&(this.overlayGroup.remove(this.activeSutureObject),this.activeSutureObject.geometry.dispose(),this.activeSutureObject.material.dispose(),this.activeSutureObject=null)}_renderActiveSutureSeam(e){if(this._clearSutureVisuals(),!e||e.count===0)return;let t=new It;t.setAttribute("position",new dt(e.positions,3));let n=new es({size:.013,map:this.glowSpriteTexture,color:16777215,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1,sizeAttenuation:!0}),i=new gi(t,n);i.name="SkullSutureSeamHelper",i.renderOrder=999,this.activeSutureObject=i,this.overlayGroup.add(i)}toggleAllSutures(e=null){if(this.showAllSutures=e!==null?e:!this.showAllSutures,this.showAllSutures){if(!this.allSuturesObject){let t=["coronal","sagittal","lambdoid","squamous","sphenoparietal","frontonasal","frontozygomatic","occipitomastoid"],n=[];t.forEach(a=>{let o=this.sutureById.get(a);if(!o)return;let l=this.computeSutureGeometry(o);for(let c=0;c<l.positions.length;c++)n.push(l.positions[c])});let i=new It;i.setAttribute("position",new dt(new Float32Array(n),3));let r=new es({size:.0085,map:this.glowSpriteTexture,color:16774064,transparent:!0,opacity:.92,depthTest:!1,depthWrite:!1,sizeAttenuation:!0});this.allSuturesObject=new gi(i,r),this.allSuturesObject.name="SkullAllSuturesHelper",this.allSuturesObject.renderOrder=500,this.overlayGroup.add(this.allSuturesObject)}this.allSuturesObject.visible=!this.selectedSutureId&&this.explodeAmount<.06}else this.allSuturesObject&&(this.allSuturesObject.visible=!1);this._syncControlButtonsUI(),this.wakeRenderLoop(20)}_clearPointMarker(){this.activePointMarker&&(this.overlayGroup.remove(this.activePointMarker),this.activePointMarker.geometry.dispose(),this.activePointMarker.material.dispose(),this.activePointMarker=null),this.activePointWorldPos=null;let e=document.getElementById("skull-point-tag");e&&(e.style.display="none")}_renderPointMarker(e,t){this._clearPointMarker();let n=new hr(.0042,18,18),i=new fn({color:16766011,depthTest:!1,transparent:!0,opacity:.95}),r=new ot(n,i);r.position.copy(e),r.name="SkullPointMarkerHelper",r.renderOrder=1e3,this.activePointMarker=r,this.activePointWorldPos=e.clone(),this.overlayGroup.add(r);let a=document.getElementById("skull-point-tag");a&&(a.textContent=t,a.style.display="block"),this.updateFloatingTags()}updateFloatingTags(){if(!this.active||!this.activePointWorldPos)return;let e=document.getElementById("skull-point-tag");if(!e)return;let t=this.activePointWorldPos.clone().project(this.camera);if(t.z>1){e.style.display="none";return}let n=(t.x*.5+.5)*window.innerWidth,i=(-t.y*.5+.5)*window.innerHeight;e.style.display="block",e.style.transform=`translate3d(${Math.round(n+12)}px, ${Math.round(i-16)}px, 0)`}setExplode(e,t=!0){if(this.explodeAmount=Math.max(0,Math.min(1,e)),t){let n=document.getElementById("skull-explode-slider"),i=document.getElementById("skull-explode-val");n&&(n.value=String(Math.round(this.explodeAmount*100))),i&&(i.textContent=`${Math.round(this.explodeAmount*100)}%`)}this.applySkullMaterialsAndPositions()}setCutMode(e){this.cutMode=this.cutMode===e?"none":e,this._syncControlButtonsUI(),this.syncSceneVisibility(),this.applySkullMaterialsAndPositions(),this.cutMode==="endocranial"?(this.setSkullCamera("endocranial"),this.showToast("Calotta rimossa \u2014 vista delle Fosse Craniche interne")):this.cutMode==="sagittal"?(this.setSkullCamera("sagittal"),this.showToast("Sezione sagittale \u2014 vista setto nasale, vomere e seni")):this.showToast("Cranio completo ripristinato")}setSkullCamera(e){let t=this.skullCenter.clone();t.y-=.012;let n=.44,i;switch(e){case"front":i=t.clone().add(new I(0,.01,n));break;case"front-34":i=t.clone().add(new I(.26,.09,.34));break;case"lateral":i=t.clone().add(new I(n,.02,.02));break;case"superior":i=t.clone().add(new I(0,n,.05));break;case"posterior":i=t.clone().add(new I(0,.02,-n));break;case"inferior":i=t.clone().add(new I(0,-n,.06));break;case"endocranial":i=t.clone().add(new I(0,.34,-.06));break;case"sagittal":i=t.clone().add(new I(-.38,.01,.04));break;default:i=t.clone().add(new I(0,.01,n))}this.animateCameraTo(t,i.distanceTo(t),i)}setTab(e){this.activeTab=e,document.querySelectorAll(".skull-tab-btn").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-skull-tab")===e)}),this.renderPanelLists()}initUI(){if(this._uiBound)return;this._uiBound=!0,document.getElementById("mode-btn-body")?.addEventListener("click",()=>this.exit()),document.getElementById("mode-btn-skull")?.addEventListener("click",()=>this.enter()),document.getElementById("btn-drawer-skull-studio")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),this.enter()}),document.querySelectorAll(".skull-tab-btn").forEach(r=>{r.addEventListener("click",()=>{this.setTab(r.getAttribute("data-skull-tab"))})});let e=document.getElementById("skull-explode-slider"),t=document.getElementById("skull-explode-val");e?.addEventListener("input",r=>{let a=parseInt(r.target.value,10)||0;t&&(t.textContent=`${a}%`),this.setExplode(a/100,!1)}),document.getElementById("btn-skull-colors")?.addEventListener("click",()=>{this.colorCoded=!this.colorCoded,this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.showToast(this.colorCoded?"Colori didattici per osso attivi":"Aspetto osseo naturale attivo")}),document.getElementById("btn-skull-sutures-all")?.addEventListener("click",()=>{this.toggleAllSutures(),this.showToast(this.showAllSutures?"Evidenziazione suture principali attiva":"Linee suture nascoste")}),document.getElementById("btn-skull-calvaria")?.addEventListener("click",()=>{this.setCutMode("endocranial")}),document.getElementById("btn-skull-sagittal")?.addEventListener("click",()=>{this.setCutMode("sagittal")}),document.getElementById("btn-skull-teeth")?.addEventListener("click",()=>{this.showTeeth=!this.showTeeth,this._syncControlButtonsUI(),this.syncSceneVisibility()});let n=async(r,a,o,l)=>{this[r]||(await this.ensureSystemLoaded(a),this._indexSkullExtraLayers(),a==="nervous"&&this._indexCranialNerveMeshes?.()),this[r]=!this[r],this._syncControlButtonsUI(),this.syncSceneVisibility(),this.showToast(this[r]?o:l)};document.getElementById("btn-skull-layer-muscles")?.addEventListener("click",()=>n("showSkullMuscles","muscular","Livello Muscoli del Cranio attivo","Muscoli nascosti")),document.getElementById("btn-skull-layer-arteries")?.addEventListener("click",()=>n("showSkullArteries","cardiovascular","Livello Arterie Craniche attivo","Arterie nascoste")),document.getElementById("btn-skull-layer-veins")?.addEventListener("click",()=>n("showSkullVeins","cardiovascular","Livello Vene & Seni Durali attivo","Vene nascoste")),document.getElementById("btn-skull-layer-nerves")?.addEventListener("click",()=>n("showSkullNervesLayer","nervous","Livello Nervi Cranici & Facciali attivo","Nervi nascosti")),document.getElementById("btn-skull-reset")?.addEventListener("click",()=>{this.cutMode="none",this.showTeeth=!0,this.showTMJ=!0,this.showSkullMuscles=!1,this.showSkullArteries=!1,this.showSkullVeins=!1,this.showSkullNervesLayer=!1,this.setExplode(0,!0),this.clearSelection(),this.setSkullCamera("front-34"),this.showToast("Vista Cranio ripristinata")}),document.querySelectorAll(".skull-cam-btn").forEach(r=>{r.addEventListener("click",()=>{let a=r.getAttribute("data-skull-cam");a==="endocranial"?this.cutMode!=="endocranial"?this.setCutMode("endocranial"):this.setSkullCamera("endocranial"):a==="sagittal"?this.cutMode!=="sagittal"?this.setCutMode("sagittal"):this.setSkullCamera("sagittal"):(this.cutMode!=="none"&&(this.cutMode="none",this._syncControlButtonsUI(),this.syncSceneVisibility()),this.setSkullCamera(a))})}),document.getElementById("skull-filter-input")?.addEventListener("input",()=>this.renderPanelLists()),this.renderPanelLists(),this.renderDetailCard()}_syncControlButtonsUI(){document.getElementById("btn-skull-colors")?.classList.toggle("active",this.colorCoded),document.getElementById("btn-skull-sutures-all")?.classList.toggle("active",this.showAllSutures),document.getElementById("btn-skull-calvaria")?.classList.toggle("active",this.cutMode==="endocranial"),document.getElementById("btn-skull-sagittal")?.classList.toggle("active",this.cutMode==="sagittal"),document.getElementById("btn-skull-teeth")?.classList.toggle("active",this.showTeeth),document.getElementById("btn-skull-layer-muscles")?.classList.toggle("active",this.showSkullMuscles),document.getElementById("btn-skull-layer-arteries")?.classList.toggle("active",this.showSkullArteries),document.getElementById("btn-skull-layer-veins")?.classList.toggle("active",this.showSkullVeins),document.getElementById("btn-skull-layer-nerves")?.classList.toggle("active",this.showSkullNervesLayer)}renderPanelLists(){let e=document.getElementById("skull-list-container");if(!e)return;let t=(document.getElementById("skull-filter-input")?.value||"").trim().toLowerCase();if(this.activeTab==="sutures"){let n=[{key:"volta",title:"Volta Cranica"},{key:"laterale",title:"Parete Laterale & Base"},{key:"faccia",title:"Splancnocranio & Palato"}],i="";n.forEach(r=>{let a=Qo.filter(o=>{if(o.group!==r.key)return!1;if(!t)return!0;let l=[...o.bonesA,...o.bonesB].map(c=>this.boneById.get(c)?.name_it||"").join(" ");return(o.name_it+" "+o.name_la+" "+o.type+" "+l).toLowerCase().includes(t)});a.length!==0&&(i+=`<div class="skull-group-label">${r.title}</div>`,a.forEach(o=>{let l=this.selectedSutureId===o.id?"active":"",c=o.singleBoneSplit?`${this.boneById.get(o.bonesA[0])?.name_it} (Sx \u2194 Dx)`:`${this.boneById.get(o.bonesA[0])?.name_it} \u2194 ${this.boneById.get(o.bonesB[0])?.name_it}`,u=o.type.replace(/^Sutura\s+/i,"").split(/[\s/(]/)[0],d=u.charAt(0).toUpperCase()+u.slice(1);i+=`
            <button class="skull-list-item ${l}" data-suture-id="${o.id}">
              <div class="skull-item-top">
                <span class="skull-item-title">${o.name_it}</span>
                <span class="skull-type-pill">${d}</span>
              </div>
              <div class="skull-item-sub">${c}</div>
            </button>
          `}))}),e.innerHTML=i||'<div class="skull-empty-msg">Nessuna sutura trovata.</div>',e.querySelectorAll("[data-suture-id]").forEach(r=>{r.addEventListener("click",()=>this.selectSuture(r.getAttribute("data-suture-id")))})}else if(this.activeTab==="bones"){let n=[{key:"neurocranium",title:"Neurocranio (8 ossa)"},{key:"viscerocranium",title:"Splancnocranio (14 ossa) + Ioide"}],i="";n.forEach(r=>{let a=Mr.filter(o=>o.category!==r.key?!1:t?(o.name_it+" "+o.name_la+" "+o.role).toLowerCase().includes(t):!0);a.length!==0&&(i+=`<div class="skull-group-label">${r.title}</div>`,a.forEach(o=>{let l=this.selectedBoneId===o.id?"active":"";i+=`
            <button class="skull-list-item ${l}" data-bone-id="${o.id}">
              <div class="skull-item-top">
                <span class="skull-bone-name-wrap">
                  <span class="skull-color-swatch" style="background:${o.color};"></span>
                  <span class="skull-item-title">${o.name_it}</span>
                </span>
                <span class="skull-type-pill">${o.articulatesWith.length} rapp.</span>
              </div>
              <div class="skull-item-sub">${o.name_la} \xB7 ${o.count}</div>
            </button>
          `}))}),e.innerHTML=i||'<div class="skull-empty-msg">Nessun osso trovato.</div>',e.querySelectorAll("[data-bone-id]").forEach(r=>{r.addEventListener("click",()=>this.selectBone(r.getAttribute("data-bone-id")))})}else if(this.activeTab==="foramina"){let n=`
        <div class="skull-subtoggle-row">
          <button class="skull-mini-btn ${this.foraminaSubMode==="foramina"?"active":""}" data-fmode="foramina">Fori Base (10)</button>
          <button class="skull-mini-btn ${this.foraminaSubMode==="nerves"?"active":""}" data-fmode="nerves">Nervi I\u2013XII</button>
          <button class="skull-mini-btn ${this.showCranialNerves?"active":""}" id="btn-toggle-all-cn">Tutti Nervi 3D</button>
        </div>
      `;if(this.foraminaSubMode==="foramina")["Fossa Cranica Anteriore","Fossa Cranica Media","Fossa Cranica Posteriore"].forEach(r=>{let a=Ju.filter(o=>o.fossa!==r?!1:t?(o.name_it+" "+o.name_la+" "+o.structures.join(" ")).toLowerCase().includes(t):!0);a.length!==0&&(n+=`<div class="skull-group-label">${r}</div>`,a.forEach(o=>{let l=this.selectedForamenId===o.id?"active":"";n+=`
              <button class="skull-list-item ${l}" data-foramen-id="${o.id}">
                <div class="skull-item-top">
                  <span class="skull-item-title">${o.name_it}</span>
                  <span class="skull-type-pill">${this.boneById.get(o.boneId)?.name_it.replace(/^Oss[oa]\s+/i,"")||""}</span>
                </div>
                <div class="skull-item-sub">${o.structures.slice(0,2).join(" \xB7 ")}</div>
              </button>
            `}))});else{let i=Da.filter(r=>t?(r.num+" "+r.name_it+" "+r.name_la+" "+r.summary).toLowerCase().includes(t):!0);n+='<div class="skull-group-label">12 Paia di Nervi Cranici (I\u2013XII)</div>',i.forEach(r=>{let a=this.selectedNerveId===r.id?"active":"";n+=`
            <button class="skull-list-item ${a}" data-nerve-id="${r.id}">
              <div class="skull-item-top">
                <span class="skull-bone-name-wrap">
                  <span class="cn-num-badge">${r.num}</span>
                  <span class="skull-item-title">${r.name_it}</span>
                </span>
                <span class="skull-type-pill">${r.type.split(" ")[0]}</span>
              </div>
              <div class="skull-item-sub">Foro: ${this.foramenById.get(r.foramenId)?.name_it||""}</div>
            </button>
          `})}e.innerHTML=n,e.querySelectorAll("[data-fmode]").forEach(i=>{i.addEventListener("click",()=>{this.foraminaSubMode=i.getAttribute("data-fmode"),this.renderPanelLists()})}),e.querySelector("#btn-toggle-all-cn")?.addEventListener("click",async()=>{await this.ensureSystemLoaded("nervous"),this.indexCranialNerves(),this.showCranialNerves=!this.showCranialNerves,this.showCranialNerves&&this.cutMode==="none"&&(this.cutMode="endocranial"),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.showToast(this.showCranialNerves?"Nervi Cranici I\u2013XII visibili sulla base":"Nervi cranici nascosti")}),e.querySelectorAll("[data-foramen-id]").forEach(i=>{i.addEventListener("click",()=>this.selectForamen(i.getAttribute("data-foramen-id")))}),e.querySelectorAll("[data-nerve-id]").forEach(i=>{i.addEventListener("click",()=>this.selectCranialNerve(i.getAttribute("data-nerve-id")))})}else{let n=el.filter(r=>t?(r.name_it+" "+r.subtitle+" "+r.description).toLowerCase().includes(t):!0),i='<div class="skull-group-label">Punti Suturali & Fosse Craniche</div>';n.forEach(r=>{let a=this.selectedPointId===r.id?"active":"";i+=`
          <button class="skull-list-item ${a}" data-point-id="${r.id}">
            <div class="skull-item-top">
              <span class="skull-item-title">${r.name_it}</span>
              <span class="skull-type-pill">${r.viewMode==="endocranial"?"Base":"Repere"}</span>
            </div>
            <div class="skull-item-sub">${r.subtitle}</div>
          </button>
        `}),e.innerHTML=i||'<div class="skull-empty-msg">Nessun punto trovato.</div>',e.querySelectorAll("[data-point-id]").forEach(r=>{r.addEventListener("click",()=>this.selectCraniometricPoint(r.getAttribute("data-point-id")))})}}renderDetailCard(){let e=document.getElementById("skull-detail-card");if(e){if(this.selectedSutureId){let t=this.sutureById.get(this.selectedSutureId),n=this.boneById.get(t.bonesA[0]),i=this.boneById.get(t.bonesB[0]),r=!!t.singleBoneSplit;e.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${t.type}</span>
            <h3 class="skull-detail-title">${t.name_it}</h3>
            <div class="skull-detail-latin">${t.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="Mostra tutto il cranio">\u2715</button>
        </div>

        <div class="skull-pair-legend">
          <button class="skull-pair-chip chip-a" data-jump-bone="${n.id}">
            <span class="chip-dot" style="background:#F59E0B;"></span>
            <span>${n.name_it}${r?" (Sx)":""}</span>
          </button>
          <span class="pair-arrow">\u2194</span>
          <button class="skull-pair-chip chip-b" data-jump-bone="${i.id}">
            <span class="chip-dot" style="background:#38BDF8;"></span>
            <span>${i.name_it}${r?" (Dx)":""}</span>
          </button>
        </div>

        <p class="skull-detail-desc">${t.description}</p>

        <div class="skull-detail-actions">
          <button class="skull-mini-btn" id="skull-peek-explode">
            ${this.explodeAmount>.15?"Richiudi sutura":"Apri leggermente (25%)"}
          </button>
          ${t.landmarks&&t.landmarks.length>0?t.landmarks.map(a=>{let o=el.find(l=>l.name_it.toLowerCase()===a.toLowerCase());return o?`<button class="skull-mini-btn accent" data-jump-point="${o.id}">Punto: ${o.name_it}</button>`:""}).join(""):""}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,Nn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_la,nameEn:t.name_la,contextHint:"sutura cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelector("#skull-peek-explode")?.addEventListener("click",()=>{this.setExplode(this.explodeAmount>.15?0:.28,!0),this.renderDetailCard()}),e.querySelectorAll("[data-jump-bone]").forEach(a=>{a.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(a.getAttribute("data-jump-bone"))})}),e.querySelectorAll("[data-jump-point]").forEach(a=>{a.addEventListener("click",()=>{this.setTab("points"),this.selectCraniometricPoint(a.getAttribute("data-jump-point"))})});return}if(this.selectedBoneId){let t=this.boneById.get(this.selectedBoneId),n=Qo.filter(i=>i.bonesA.includes(t.id)||i.bonesB.includes(t.id));e.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker" style="color:${t.color};">${t.category==="neurocranium"?"Neurocranio":"Splancnocranio"} \xB7 ${t.count}</span>
            <h3 class="skull-detail-title">${t.name_it}</h3>
            <div class="skull-detail-latin">${t.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="Mostra tutto il cranio">\u2715</button>
        </div>

        <p class="skull-detail-desc">${t.role}</p>

        <div class="skull-rel-header">
          <span>Rapporti Articolari (${t.articulatesWith.length})</span>
          <button class="skull-mini-btn ${this.neighborsOnly?"active":""}" id="skull-toggle-neighbors">
            ${this.neighborsOnly?"Solo vicini: ON":"Isola con vicini"}
          </button>
        </div>

        <div class="skull-chips-wrap">
          ${t.articulatesWith.length>0?t.articulatesWith.map(i=>{let r=this.boneById.get(i);return r?`
                  <button class="skull-neighbor-chip" data-jump-bone="${r.id}">
                    <span class="chip-dot" style="background:${r.color};"></span>
                    <span>${r.name_it}</span>
                  </button>
                `:""}).join(""):'<span class="skull-empty-inline">Nessun rapporto osseo diretto (sospeso da legamenti).</span>'}
        </div>

        ${n.length>0?`
          <div class="skull-rel-header" style="margin-top:10px;">
            <span>Suture & Articolazioni (${n.length})</span>
          </div>
          <div class="skull-chips-wrap">
            ${n.map(i=>`
              <button class="skull-suture-chip" data-jump-suture="${i.id}">${i.name_it}</button>
            `).join("")}
          </div>
        `:""}

        <div class="skull-rel-header" style="margin-top:10px;">
          <span>Reperi & Strutture Chiave</span>
        </div>
        <ul class="skull-features-list">
          ${t.keyFeatures.map(i=>`<li>${i}</li>`).join("")}
        </ul>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,Nn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_la,nameEn:t.meshes[0]||t.name_la,contextHint:"osso cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelector("#skull-toggle-neighbors")?.addEventListener("click",()=>{this.neighborsOnly=!this.neighborsOnly,this.syncSceneVisibility(),this.applySkullMaterialsAndPositions(),this.renderDetailCard()}),e.querySelectorAll("[data-jump-bone]").forEach(i=>{i.addEventListener("click",()=>this.selectBone(i.getAttribute("data-jump-bone")))}),e.querySelectorAll("[data-jump-suture]").forEach(i=>{i.addEventListener("click",()=>{this.setTab("sutures"),this.selectSuture(i.getAttribute("data-jump-suture"))})});return}if(this.selectedForamenId){let t=this.foramenById.get(this.selectedForamenId),n=this.boneById.get(t.boneId);e.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${t.fossa}</span>
            <h3 class="skull-detail-title">${t.name_it}</h3>
            <div class="skull-detail-latin">${t.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="Mostra tutto il cranio">\u2715</button>
        </div>
        <p class="skull-detail-desc">${t.description}</p>
        <div class="skull-rel-header"><span>Strutture che lo attraversano</span></div>
        <ul class="skull-features-list">
          ${t.structures.map(i=>`<li>${i}</li>`).join("")}
        </ul>
        <div class="skull-detail-actions">
          ${n?`<button class="skull-neighbor-chip" data-jump-bone="${n.id}"><span class="chip-dot" style="background:${n.color};"></span><span>Osso: ${n.name_it}</span></button>`:""}
          ${(t.nerves||[]).map(i=>{let r=this.nerveById.get(i);return r?`<button class="skull-mini-btn accent" data-jump-nerve="${r.id}">${r.num} \xB7 ${r.name_it.replace("Nervo ","")}</button>`:""}).join("")}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,Nn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_la,nameEn:t.name_la,contextHint:"cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelectorAll("[data-jump-bone]").forEach(i=>{i.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(i.getAttribute("data-jump-bone"))})}),e.querySelectorAll("[data-jump-nerve]").forEach(i=>{i.addEventListener("click",()=>{this.foraminaSubMode="nerves",this.selectCranialNerve(i.getAttribute("data-jump-nerve"))})});return}if(this.selectedNerveId){let t=this.nerveById.get(this.selectedNerveId),n=this.foramenById.get(t.foramenId),i=this.boneById.get(t.boneId);e.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">Nervo Cranico ${t.num} \xB7 ${t.type}</span>
            <h3 class="skull-detail-title">${t.name_it}</h3>
            <div class="skull-detail-latin">${t.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="Mostra tutto il cranio">\u2715</button>
        </div>
        <p class="skull-detail-desc">${t.summary}</p>
        <div class="skull-detail-actions">
          ${n?`<button class="skull-mini-btn accent" data-jump-foramen="${n.id}">Foro: ${n.name_it}</button>`:""}
          ${i?`<button class="skull-neighbor-chip" data-jump-bone="${i.id}"><span class="chip-dot" style="background:${i.color};"></span><span>${i.name_it}</span></button>`:""}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,Nn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it.replace(/\s*\([^)]*\)/g,""),nameLa:t.name_la,nameEn:t.name_la,contextHint:"nervo cranico anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelectorAll("[data-jump-foramen]").forEach(r=>{r.addEventListener("click",()=>{this.foraminaSubMode="foramina",this.selectForamen(r.getAttribute("data-jump-foramen"))})}),e.querySelectorAll("[data-jump-bone]").forEach(r=>{r.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(r.getAttribute("data-jump-bone"))})});return}if(this.selectedPointId){let t=this.pointById.get(this.selectedPointId),n=[...new Set(t.bones.map(i=>this.meshNameToBoneId.get(on(i))).filter(Boolean))];e.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${t.viewMode==="endocranial"?"Base Endocranica":"Punto Craniometrico"}</span>
            <h3 class="skull-detail-title">${t.name_it}</h3>
            <div class="skull-detail-latin">${t.subtitle}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="Mostra tutto il cranio">\u2715</button>
        </div>

        <p class="skull-detail-desc">${t.description}</p>

        <div class="skull-rel-header">
          <span>Ossa Coinvolte</span>
        </div>
        <div class="skull-chips-wrap">
          ${n.map(i=>{let r=this.boneById.get(i);return r?`
              <button class="skull-neighbor-chip" data-jump-bone="${r.id}">
                <span class="chip-dot" style="background:${r.color};"></span>
                <span>${r.name_it}</span>
              </button>
            `:""}).join("")}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,Nn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_it,nameEn:t.name_it,contextHint:"cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelectorAll("[data-jump-bone]").forEach(i=>{i.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(i.getAttribute("data-jump-bone"))})});return}e.innerHTML=`
      <div class="skull-welcome-box">
        <div class="skull-welcome-title">Esplora Suture e Rapporti</div>
        <p class="skull-detail-desc">
          Tocca un <strong>osso direttamente sul modello 3D</strong> oppure scegli una <strong>sutura</strong> dall'elenco per evidenziare gli incastri, vedere i rapporti articolari o usare lo slider <strong>Esplodi</strong> in basso.
        </p>
      </div>
    `}}}});var Er,tl,nl,Fa,ed,ky=Me(()=>{Pt();Ku();Er=s=>(s||"").toLowerCase().replace(/[^a-z0-9]/g,""),tl=[{fdi:"17",arch:"upper",quad:1,mesh:"Upper second molar tooth.r",name_it:"Secondo Molare Superiore Dx",name_la:"Dens molaris secundus superior dexter",roots:"3 radici (2 vestibolari, 1 palatina)",nerve:"Nervo alveolare superiore posteriore (V2)",clinical:"Stretto rapporto con il pavimento del seno mascellare."},{fdi:"16",arch:"upper",quad:1,mesh:"Upper first molar tooth.r",name_it:"Primo Molare Superiore Dx",name_la:"Dens molaris primus superior dexter",roots:"3 radici (spesso 4 canali: MB1, MB2, DB, P)",nerve:"Nervi alveolari sup. post. e medio (V2)",clinical:"Chiave di occlusione di Angle; radice palatina molto vicina al seno mascellare."},{fdi:"15",arch:"upper",quad:1,mesh:"Upper second premolar.r",name_it:"Secondo Premolare Superiore Dx",name_la:"Dens premolaris secundus superior dexter",roots:"1 radice (talvolta 2 canali)",nerve:"Nervo alveolare superiore medio (V2)",clinical:"Apice in prossimit\xE0 del pavimento del seno mascellare."},{fdi:"14",arch:"upper",quad:1,mesh:"Upper first premolar.r",name_it:"Primo Premolare Superiore Dx",name_la:"Dens premolaris primus superior dexter",roots:"2 radici (vestibolare e palatina)",nerve:"Nervo alveolare superiore medio (V2)",clinical:"Unico premolare tipicamente biradicolato."},{fdi:"13",arch:"upper",quad:1,mesh:"Upper canine.r",name_it:"Canino Superiore Dx",name_la:"Dens caninus superior dexter",roots:"1 radice (la pi\xF9 lunga dell\u2019arcata)",nerve:"Nervo alveolare superiore anteriore (V2)",clinical:"Pilastro canino: guida canina nei movimenti di lateralit\xE0."},{fdi:"12",arch:"upper",quad:1,mesh:"Upper lateral incisor.r",name_it:"Incisivo Laterale Superiore Dx",name_la:"Dens incisivus lateralis superior dexter",roots:"1 radice",nerve:"Nervo alveolare superiore anteriore (V2)",clinical:"Frequente sede di agenesia o variazione conoide."},{fdi:"11",arch:"upper",quad:1,mesh:"Upper medial incisor.r",name_it:"Incisivo Centrale Superiore Dx",name_la:"Dens incisivus centralis superior dexter",roots:"1 radice conica",nerve:"Nervo alveolare superiore anteriore + nasopalatino (V2)",clinical:"Fondamentale per estetica, fonazione e guida incisiva."},{fdi:"21",arch:"upper",quad:2,mesh:"Upper medial incisor.l",name_it:"Incisivo Centrale Superiore Sx",name_la:"Dens incisivus centralis superior sinister",roots:"1 radice conica",nerve:"Nervo alveolare superiore anteriore + nasopalatino (V2)",clinical:"Adiacente alla sutura intermascellare e al canale incisivo."},{fdi:"22",arch:"upper",quad:2,mesh:"Upper lateral incisor.l",name_it:"Incisivo Laterale Superiore Sx",name_la:"Dens incisivus lateralis superior sinister",roots:"1 radice",nerve:"Nervo alveolare superiore anteriore (V2)",clinical:"Radice spesso inclinata distalmente."},{fdi:"23",arch:"upper",quad:2,mesh:"Upper canine.l",name_it:"Canino Superiore Sx",name_la:"Dens caninus superior sinister",roots:"1 radice lunga",nerve:"Nervo alveolare superiore anteriore (V2)",clinical:"Forma la bozza canina sulla parete anteriore del mascellare."},{fdi:"24",arch:"upper",quad:2,mesh:"Upper first premolar.l",name_it:"Primo Premolare Superiore Sx",name_la:"Dens premolaris primus superior sinister",roots:"2 radici (vestibolare e palatina)",nerve:"Nervo alveolare superiore medio (V2)",clinical:"Solco mesiale caratteristico sulla corona/radice."},{fdi:"25",arch:"upper",quad:2,mesh:"Upper second premolar.l",name_it:"Secondo Premolare Superiore Sx",name_la:"Dens premolaris secundus superior sinister",roots:"1 radice",nerve:"Nervo alveolare superiore medio (V2)",clinical:"Stretto rapporto con il seno mascellare."},{fdi:"26",arch:"upper",quad:2,mesh:"Upper first molar tooth.l",name_it:"Primo Molare Superiore Sx",name_la:"Dens molaris primus superior sinister",roots:"3 radici (MB, DB, Palatina)",nerve:"Nervi alveolari sup. post. e medio (V2)",clinical:"Tubercolo di Carabelli spesso presente sulla cuspide mesiopalatina."},{fdi:"27",arch:"upper",quad:2,mesh:"Upper second molar tooth.l",name_it:"Secondo Molare Superiore Sx",name_la:"Dens molaris secundus superior sinister",roots:"3 radici (talvolta fuse)",nerve:"Nervo alveolare superiore posteriore (V2)",clinical:"Prossimo alla tuberosit\xE0 mascellare e al seno mascellare."},{fdi:"47",arch:"lower",quad:4,mesh:"Lower second molar tooth.r",name_it:"Secondo Molare Inferiore Dx",name_la:"Dens molaris secundus inferior dexter",roots:"2 radici (mesiale e distale)",nerve:"Nervo alveolare inferiore (V3)",clinical:"Apici molto vicini al canale mandibolare (blocco tronculare alla spina di Spix)."},{fdi:"46",arch:"lower",quad:4,mesh:"Lower first molar tooth.r",name_it:"Primo Molare Inferiore Dx",name_la:"Dens molaris primus inferior dexter",roots:"2 radici (mesiale con 2 canali, distale)",nerve:"Nervo alveolare inferiore (V3)",clinical:"Dente con 5 cuspidi, primo permanente a erompere (~6 anni)."},{fdi:"45",arch:"lower",quad:4,mesh:"Lower second premolar.r",name_it:"Secondo Premolare Inferiore Dx",name_la:"Dens premolaris secundus inferior dexter",roots:"1 radice",nerve:"Nervo alveolare inferiore / mentale (V3)",clinical:"Repere chiave: il foro mentale si trova tipicamente sotto il suo apice."},{fdi:"44",arch:"lower",quad:4,mesh:"Lower first premolar.r",name_it:"Primo Premolare Inferiore Dx",name_la:"Dens premolaris primus inferior dexter",roots:"1 radice",nerve:"Nervo alveolare inferiore / mentale (V3)",clinical:"Cuspide linguale ridotta; vicino al foro mentale."},{fdi:"43",arch:"lower",quad:4,mesh:"Lower canine.r",name_it:"Canino Inferiore Dx",name_la:"Dens caninus inferior dexter",roots:"1 radice robusta",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Corona pi\xF9 stretta e lunga rispetto al canino superiore."},{fdi:"42",arch:"lower",quad:4,mesh:"Lower lateral incisor.r",name_it:"Incisivo Laterale Inferiore Dx",name_la:"Dens incisivus lateralis inferior dexter",roots:"1 radice appiattita",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Leggermente pi\xF9 largo dell\u2019incisivo centrale inferiore."},{fdi:"41",arch:"lower",quad:4,mesh:"Lower medial incisor.r",name_it:"Incisivo Centrale Inferiore Dx",name_la:"Dens incisivus centralis inferior dexter",roots:"1 radice sottile",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Il dente pi\xF9 piccolo e simmetrico della dentatura umana."},{fdi:"31",arch:"lower",quad:3,mesh:"Lower medial incisor.l",name_it:"Incisivo Centrale Inferiore Sx",name_la:"Dens incisivus centralis inferior sinister",roots:"1 radice sottile",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Possibile innervazione crociata controlaterale vicino alla sinfisi."},{fdi:"32",arch:"lower",quad:3,mesh:"Lower lateral incisor.l",name_it:"Incisivo Laterale Inferiore Sx",name_la:"Dens incisivus lateralis inferior sinister",roots:"1 radice appiattita",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Superficie linguale con cingolo poco pronunciato."},{fdi:"33",arch:"lower",quad:3,mesh:"Lower canine.l",name_it:"Canino Inferiore Sx",name_la:"Dens caninus inferior sinister",roots:"1 radice robusta",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Ancoraggio fondamentale nell\u2019arcata mandibolare."},{fdi:"34",arch:"lower",quad:3,mesh:"Lower first premolar.l",name_it:"Primo Premolare Inferiore Sx",name_la:"Dens premolaris primus inferior sinister",roots:"1 radice",nerve:"Nervo alveolare inferiore / mentale (V3)",clinical:"Piano occlusale inclinato lingualmente."},{fdi:"35",arch:"lower",quad:3,mesh:"Lower second premolar.l",name_it:"Secondo Premolare Inferiore Sx",name_la:"Dens premolaris secundus inferior sinister",roots:"1 radice",nerve:"Nervo alveolare inferiore / mentale (V3)",clinical:"Apice in stretto rapporto con l\u2019emergenza del nervo mentale."},{fdi:"36",arch:"lower",quad:3,mesh:"Lower first molar tooth.l",name_it:"Primo Molare Inferiore Sx",name_la:"Dens molaris primus inferior sinister",roots:"2 radici (mesiale e distale)",nerve:"Nervo alveolare inferiore + buccale (V3)",clinical:"Elemento chiave per masticazione e dimensione verticale."},{fdi:"37",arch:"lower",quad:3,mesh:"Lower second molar tooth.l",name_it:"Secondo Molare Inferiore Sx",name_la:"Dens molaris secundus inferior sinister",roots:"2 radici (talvolta canale a C)",nerve:"Nervo alveolare inferiore (V3)",clinical:"Stretto rapporto con il nervo alveolare inferiore e il nervo linguale."}],nl=[{id:"tmj_disc",name_it:"Disco Articolare dell\u2019ATM",name_la:"Discus articulationis temporomandibularis",matchRe:/articular disc of temporomandibular/i,role:'Fibrocartilagine biconcava che divide l\u2019ATM in compartimento superiore (traslazione) e inferiore (rotazione del condilo). La sua dislocazione anteriore causa il classico "click" articolare.'},{id:"tmj_capsule",name_it:"Capsula Articolare ATM",name_la:"Capsula articularis temporomandibularis",matchRe:/articular capsule of temporomandibular/i,role:"Avvolge il condilo mandibolare e la fossa mandibolare del temporale; lassa superiormente per consentire la traslazione in apertura."},{id:"tmj_lat_lig",name_it:"Legamento Temporomandibolare Laterale",name_la:"Ligamentum temporomandibulare laterale",matchRe:/lateral temporomandibular ligament/i,role:"Principale rinforzo laterale della capsula: limita la retrusione e la dislocazione laterale/inferiore del condilo."},{id:"tmj_spheno",name_it:"Legamento Sfenomandibolare",name_la:"Ligamentum sphenomandibulare",matchRe:/sphenomandibular ligament/i,role:"Teso dalla spina dello sfenoide alla lingula mandibolare (spina di Spix): repere anatomico chiave per l\u2019anestesia tronculare del nervo alveolare inferiore!"},{id:"tmj_stylo",name_it:"Legamento Stilomandibolare",name_la:"Ligamentum stylomandibulare",matchRe:/stylomandibular ligament/i,role:"Collega il processo stiloideo del temporale all\u2019angolo della mandibola, limitandone l\u2019eccessiva protrusione."},{id:"tmj_mandible",name_it:"Mandibola (Condilo & Canale)",name_la:"Mandibula",matchRe:/^mandible$/i,role:"Unico osso mobile del cranio: ospita il canale mandibolare (dal foro mandibolare al foro mentale) in cui decorre il nervo alveolare inferiore."},{id:"tmj_nerves",name_it:"Trigemino V2/V3 & Nervo Alveolare Inf.",name_la:"Nervus alveolaris inferior / Nervus lingualis",matchRe:/inferior alveolar|lingual nerve|mental nerve|maxillary nerve|mandibular nerve/i,isNerve:!0,role:"Il nervo alveolare inferiore (V3) entra nel foro mandibolare sotto la lingula, innerva i denti inferiori ed emerge come nervo mentale. Il nervo linguale decorre medialmente, a rischio nella chirurgia del terzo molare."}],Fa={knee:{id:"knee",name_it:"Ginocchio",name_la:"Articulatio genus",type:"Ginglimo angolare modificato (Trocleartrosi)",summary:"La pi\xF9 grande e complessa articolazione del corpo umano: combina stabilit\xE0 di carico e flesso-estensione grazie ai legamenti crociati, ai collaterali e ai due menischi fibrocartilaginei.",boneNames:["Femur.r","Tibia.r","Fibula.r","Patella.r"],capsuleRe:/articular capsule of knee joint\.?r$/i,ligamentRe:/(anterior cruciate|posterior cruciate|medial meniscus|lateral meniscus|tibial collateral|fibular collateral|meniscopatellar|transverse ligament of knee|infrapatellar fat pad|meniscotibial).*\.?r$/i,muscleRe:/(rectus femoris|vastus |long head of biceps femoris|short head of biceps femoris|semitendinosus).*\.?r$/i,cameraOffset:[-.26,.06,.3],parts:[{id:"acl",name_it:"Legamento Crociato Anteriore (LCA)",name_la:"Ligamentum cruciatum anterius",matchRe:/anterior cruciate ligament\.?r$/i,color:"#EF4444",desc:"Impedisce lo scivolamento anteriore della tibia rispetto al femore e controlla la rotazione. Test clinici: Lachman e cassetto anteriore."},{id:"pcl",name_it:"Legamento Crociato Posteriore (LCP)",name_la:"Ligamentum cruciatum posterius",matchRe:/posterior cruciate ligament\.?r$/i,color:"#F97316",desc:'Pi\xF9 robusto dell\u2019LCA: impedisce la traslazione posteriore della tibia rispetto al femore (lesione tipica "da cruscotto").'},{id:"med_men",name_it:"Menisco Mediale",name_la:"Meniscus medialis",matchRe:/medial meniscus\.?r$/i,color:"#38BDF8",desc:'A forma di "C" aperta, aderente al legamento collaterale mediale (LCM): meno mobile del laterale e quindi pi\xF9 soggetto a lesioni.'},{id:"lat_men",name_it:"Menisco Laterale",name_la:"Meniscus lateralis",matchRe:/lateral meniscus\.?r$/i,color:"#22D3EE",desc:'A forma di "O" quasi chiusa, pi\xF9 mobile e non aderente al collaterale laterale.'},{id:"mcl",name_it:"Legamento Collaterale Mediale (LCM)",name_la:"Ligamentum collaterale tibiale",matchRe:/tibial collateral ligament\.?r$/i,color:"#A855F7",desc:"Stabilizza il ginocchio contro stress in valgo; la sua parte profonda si inserisce sul menisco mediale."},{id:"lcl",name_it:"Legamento Collaterale Laterale (LCL)",name_la:"Ligamentum collaterale fibulare",matchRe:/fibular collateral ligament\.?r$/i,color:"#10B981",desc:"Cordoniforme, teso dall\u2019epicondilo laterale del femore alla testa del perone: resiste allo stress in varo."}]},shoulder:{id:"shoulder",name_it:"Spalla (Gleno-omerale)",name_la:"Articulatio humeri",type:"Enartrosi (Articolazione sferica)",summary:"L\u2019articolazione pi\xF9 mobile del corpo umano: sacrifica parte della congruenza ossea a favore della mobilit\xE0, affidando la stabilit\xE0 al cercine glenoideo, ai legamenti gleno-omerali e alla cuffia dei rotatori.",boneNames:["Scapula.r","Humerus.r","Clavicle.r"],capsuleRe:/articular capsule of (glenohumeral|acromioclavicular) joint\.?r$/i,ligamentRe:/(glenoid labrum|coracohumeral|glenohumeral ligament|acromioclavicular ligament|articular disc of acromioclavicular).*\.?r$/i,muscleRe:/(supraspinatus|infraspinatus|teres minor|subscapularis|deltoid).*\.?r$/i,cameraOffset:[-.28,.08,.3],parts:[{id:"labrum",name_it:"Cercine (Labbro) Glenoideo",name_la:"Labrum glenoidale",matchRe:/glenoid labrum\.?r$/i,color:"#38BDF8",desc:"Anello fibrocartilagineo che approfondisce la cavit\xE0 glenoidea della scapola (lesioni SLAP e Bankart nelle lussazioni)."},{id:"coracohum",name_it:"Legamento Coraco-Omerale",name_la:"Ligamentum coracohumerale",matchRe:/coracohumeral ligament\.?r$/i,color:"#F59E0B",desc:"Robusto legamento superiore che sospende la testa omerale e limita la rotazione esterna in adduzione."},{id:"ighl",name_it:"Legamenti Gleno-Omerali (Sup/Med/Inf)",name_la:"Ligamenta glenohumeralia",matchRe:/glenohumeral ligament\.?r$/i,color:"#EF4444",desc:"Rinforzano la capsula anteriormente: il fascio inferiore \xE8 il principale freno contro la lussazione anteriore in abduzione-extrarotazione."},{id:"acromioclav",name_it:"Legamento Acromio-Clavicolare",name_la:"Ligamentum acromioclaviculare",matchRe:/acromioclavicular ligament\.?r$/i,color:"#A855F7",desc:"Stabilizza orizzontalmente l\u2019articolazione tra acromion scapolare ed estremit\xE0 laterale della clavicola."}]},hip:{id:"hip",name_it:"Anca (Coxo-femorale)",name_la:"Articulatio coxae",type:"Enartrosi profonda",summary:"Articolazione sferica ad altissima congruenza e stabilit\xE0 per il carico bipodalico: la testa femorale \xE8 avvolta dall\u2019acetabolo, dal labbro acetabolare e da tre potentissimi legamenti capsulari a spirale.",boneNames:["Hip bone.r","Femur.r","Sacrum"],capsuleRe:/articular capsule of hip joint\.?r$/i,ligamentRe:/(acetabular labrum|iliofemoral|ischiofemoral|pubofemoral|transverse acetabular).*\.?r$/i,muscleRe:/(gluteus maximus|gluteus medius|psoas major|piriformis).*\.?r$/i,cameraOffset:[-.3,.08,.34],parts:[{id:"iliofem",name_it:"Legamento Ileofemorale (a Y di Bertin)",name_la:"Ligamentum iliofemorale",matchRe:/iliofemoral ligament\.?r$/i,color:"#EF4444",desc:"Il legamento pi\xF9 forte del corpo umano: limita l\u2019iperestensione dell\u2019anca permettendo la stazione eretta con minimo dispendio muscolare."},{id:"pubofem",name_it:"Legamento Pubofemorale",name_la:"Ligamentum pubofemorale",matchRe:/pubofemorale? ligament\.?r$/i,color:"#F59E0B",desc:"Decorre antero-inferiormente: limita l\u2019eccessiva abduzione e l\u2019estensione dell\u2019anca."},{id:"ischiofem",name_it:"Legamento Ischiofemorale",name_la:"Ligamentum ischiofemorale",matchRe:/ischiofemoral ligament\.?r$/i,color:"#A855F7",desc:"Rinforzo posteriore a spirale: limita l\u2019intrarotazione e l\u2019adduzione."},{id:"acetab_labrum",name_it:"Labbro Acetabolare",name_la:"Labrum acetabuli",matchRe:/acetabular labrum\.?r$/i,color:"#38BDF8",desc:"Fibrocartilagine periferica che aumenta la copertura della testa femorale creando un effetto sigillo a ventosa."}]},elbow:{id:"elbow",name_it:"Gomito",name_la:"Articulatio cubiti",type:"Complesso Omero-Ulnare, Omero-Radiale, Radio-Ulnare",summary:"Unica capsula che racchiude tre articolazioni: consente flesso-estensione dell\u2019avambraccio (troclea omero-ulnare) e prono-supinazione (capitello radiale e legamento anulare).",boneNames:["Humerus.r","Radius.r","Ulna.r"],capsuleRe:/articular capsule of elbow joint\.?r$/i,ligamentRe:/(annular ligament of radius|ulnar collateral ligament|radial collateral ligament)\.?r$/i,muscleRe:/(biceps brachii|brachialis|triceps brachii).*\.?r$/i,cameraOffset:[-.24,.05,.28],parts:[{id:"annular",name_it:"Legamento Anulare del Radio",name_la:"Ligamentum anulare radii",matchRe:/annular ligament of radius\.?r$/i,color:"#38BDF8",desc:'Abbraccia a collare la testa del radio mantenendola nell\u2019incisura radiale dell\u2019ulna durante prono-supinazione (sublussazione nel "gomito della balia").'},{id:"ucl",name_it:"Legamento Collaterale Ulnare (Mediale)",name_la:"Ligamentum collaterale ulnare",matchRe:/ulnar collateral ligament\.?r$/i,color:"#EF4444",desc:"Principale stabilizzatore in valgo del gomito (molto sollecitato negli sport di lancio)."},{id:"rcl",name_it:"Legamento Collaterale Radiale (Laterale)",name_la:"Ligamentum collaterale radiale",matchRe:/radial collateral ligament\.?r$/i,color:"#10B981",desc:"Stabilizza il compartimento laterale fondendosi con il legamento anulare del radio."}]}},ed=class{constructor(e){this.scene=e.scene,this.camera=e.camera,this.controls=e.controls,this.state=e.state,this.animateCameraTo=e.animateCameraTo,this.syncSceneVisibility=e.syncSceneVisibility,this.wakeRenderLoop=e.wakeRenderLoop,this.showToast=e.showToast,this.deselectObject=e.deselectObject,this.ensureSystemLoaded=e.ensureSystemLoaded,this.exitSkullStudio=e.exitSkullStudio,this.mode=null,this.dentalTab="teeth",this.selectedToothFdi=null,this.selectedTmjId=null,this.showTrigeminal=!1,this.showDentalMuscles=!1,this.showDentalArteries=!1,this.showDentalVeins=!1,this.mouthOpenAmount=0,this.currentJointId="knee",this.selectedJointPartId=null,this.hideCapsule=!0,this.showJointMuscles=!1,this.showJointArteries=!1,this.showJointVeins=!1,this.showJointNerves=!1,this.toothByFdi=new Map(tl.map(t=>[t.fdi,t])),this.toothNormToFdi=new Map(tl.map(t=>[Er(t.mesh),t.fdi])),this.savedMaterials=new Map,this.studioMaterials=new Map,this.origPositions=new Map,this.dentalMeshes=new Set,this.dentalLowerMeshes=new Set,this.dentalNerveMeshes=new Set,this.dentalBoneGhostMeshes=new Set,this.dentalMuscleMeshes=new Set,this.dentalArteryMeshes=new Set,this.dentalVeinMeshes=new Set,this.jointBoneMeshes=new Set,this.jointCapsuleMeshes=new Set,this.jointLigamentMeshes=new Set,this.jointMuscleMeshes=new Set,this.jointArteryMeshes=new Set,this.jointVeinMeshes=new Set,this.jointNerveMeshes=new Set,this._uiBound=!1}get active(){return this.mode!==null}_getStudioMat(e){if(this.savedMaterials.has(e)||this.savedMaterials.set(e,e.material),!this.studioMaterials.has(e)){let t=e.material.clone();t.side=Nt,this.studioMaterials.set(e,t)}return this.studioMaterials.get(e)}_restoreAllMeshes(){this.origPositions.forEach((e,t)=>{t.position.copy(e),t.updateMatrix(),t.updateMatrixWorld(!0)}),this.savedMaterials.forEach((e,t)=>{t.material=e})}async enterDental(){if(this.mode==="dental")return;this.mode==="joints"&&this._restoreAllMeshes(),this.exitSkullStudio(),this.deselectObject(!0),this.mode="dental",this.dentalTab="teeth",this.selectedToothFdi=null,this.selectedTmjId=null,this.mouthOpenAmount=0,this.showDentalMuscles=!1,this.showDentalArteries=!1,this.showDentalVeins=!1;let e=document.getElementById("region-isolation-banner");e&&(e.style.display="none"),document.body.classList.remove("joints-mode"),document.body.classList.add("dental-mode"),this._syncTopModeButtons("dental"),this._syncExtraLayerButtons(),this._indexDentalMeshes();let t=document.getElementById("dental-open-slider"),n=document.getElementById("dental-open-val");t&&(t.value="0"),n&&(n.textContent="0%"),this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel(),this._frameDental("front"),this.showToast("Studio Odontoiatria & ATM attivo \u2014 clicca un dente o l\u2019odontogramma FDI")}async enterJoints(e=null){e&&(this.currentJointId=e),this.mode==="dental"&&this._restoreAllMeshes(),this.exitSkullStudio(),this.deselectObject(!0),this.mode="joints",this.selectedJointPartId=null;let t=document.getElementById("region-isolation-banner");t&&(t.style.display="none"),document.body.classList.remove("dental-mode"),document.body.classList.add("joints-mode"),this._syncTopModeButtons("joints"),this.showJointMuscles&&await this.ensureSystemLoaded("muscular"),(this.showJointArteries||this.showJointVeins)&&await this.ensureSystemLoaded("cardiovascular"),this.showJointNerves&&await this.ensureSystemLoaded("nervous"),this._indexCurrentJointMeshes(),this._syncExtraLayerButtons(),this._applyJointVisuals(),this.syncSceneVisibility(),this.renderJointsPanel(),this._frameCurrentJoint(),this.showToast(`Studio Articolazione: ${Fa[this.currentJointId].name_it}`)}exit(){this.mode&&(this.mode=null,this.mouthOpenAmount=0,this.selectedToothFdi=null,this.selectedTmjId=null,this.selectedJointPartId=null,this._restoreAllMeshes(),document.body.classList.remove("dental-mode","joints-mode"),this._syncTopModeButtons("body"),this.syncSceneVisibility(),this.wakeRenderLoop(25))}_syncTopModeButtons(e){Object.entries({body:"mode-btn-body",skull:"mode-btn-skull",dental:"mode-btn-dental",joints:"mode-btn-joints"}).forEach(([n,i])=>{let r=document.getElementById(i);r&&(r.classList.toggle("active",n===e),r.setAttribute("aria-selected",n===e?"true":"false"))})}_syncExtraLayerButtons(){document.getElementById("btn-dental-muscles")?.classList.toggle("active",this.showDentalMuscles),document.getElementById("btn-dental-arteries")?.classList.toggle("active",this.showDentalArteries),document.getElementById("btn-dental-veins")?.classList.toggle("active",this.showDentalVeins),document.getElementById("btn-dental-nerves")?.classList.toggle("active",this.showTrigeminal),document.getElementById("btn-joint-arteries")?.classList.toggle("active",this.showJointArteries),document.getElementById("btn-joint-veins")?.classList.toggle("active",this.showJointVeins),document.getElementById("btn-joint-nerves")?.classList.toggle("active",this.showJointNerves)}isMeshVisible(e){return this.mode==="dental"?this.dentalNerveMeshes.has(e)?this.showTrigeminal||this.selectedTmjId==="tmj_nerves":this.dentalMuscleMeshes.has(e)?this.showDentalMuscles:this.dentalArteryMeshes.has(e)?this.showDentalArteries:this.dentalVeinMeshes.has(e)?this.showDentalVeins:this.dentalMeshes.has(e):this.mode==="joints"?this.jointBoneMeshes.has(e)||this.jointLigamentMeshes.has(e)?!0:this.jointCapsuleMeshes.has(e)?!this.hideCapsule:this.jointMuscleMeshes.has(e)?this.showJointMuscles:this.jointArteryMeshes.has(e)?this.showJointArteries:this.jointVeinMeshes.has(e)?this.showJointVeins:this.jointNerveMeshes.has(e)?this.showJointNerves:!1:!1}handleMeshClick(e){if(!e)return!1;let t=e.userData?.canonicalName||e.name||"",n=Er(t);if(this.mode==="dental"){let i=this.toothNormToFdi.get(n);if(i)return this.dentalTab="teeth",this.selectTooth(i,!1),!0;let r=nl.find(a=>a.matchRe.test(t.replace(/_/g," ")));if(r)return this.dentalTab="tmj",this.selectTmjStructure(r.id,!1),!0}else if(this.mode==="joints"){let r=Fa[this.currentJointId].parts.find(a=>a.matchRe.test(t.replace(/_/g," ")));if(r)return this.selectJointPart(r.id),!0}return!1}_indexDentalMeshes(){this.dentalMeshes.clear(),this.dentalLowerMeshes.clear(),this.dentalNerveMeshes.clear(),this.dentalBoneGhostMeshes.clear(),this.dentalMuscleMeshes.clear(),this.dentalArteryMeshes.clear(),this.dentalVeinMeshes.clear();let e=new Set(["maxillal","maxillar","mandible","temporalbonel","temporalboner","palatinebonel","palatineboner","zygomaticbonel","zygomaticboner"]),t=/temporomandibular|sphenomandibular|stylomandibular/i,n=/trigeminal|maxillary nerve|mandibular nerve|inferior alveolar|lingual nerve|mental nerve|facial nerve|buccal nerve|auriculotemporal/i,i=/(vein|vena|venous|sinus|jugular|pterygoid plexus|retromandibular|facial vein|maxillary vein)/i,r=new ke,a=new I;this.scene.traverse(o=>{if(!o.isMesh||!o.geometry)return;let l=o.userData||{},c=(l.canonicalName||o.name||"").replace(/_/g," "),u=Er(c),d=l.system;if(d==="skeletal"||d==="joints")this.toothNormToFdi.has(u)?(this.dentalMeshes.add(o),u.includes("lower")&&this.dentalLowerMeshes.add(o),this.origPositions.has(o)||this.origPositions.set(o,o.position.clone())):e.has(u)?(this.dentalMeshes.add(o),this.dentalBoneGhostMeshes.add(o),u==="mandible"&&this.dentalLowerMeshes.add(o),this.origPositions.has(o)||this.origPositions.set(o,o.position.clone())):t.test(c)&&(this.dentalMeshes.add(o),this.origPositions.has(o)||this.origPositions.set(o,o.position.clone()));else if(d==="nervous"&&n.test(c)&&!/nucleus/i.test(c))this.dentalNerveMeshes.add(o);else if((d==="muscular"||d==="cardiovascular"||d==="nervous")&&!l.isFascia&&!l.isOriginInsertion&&!l.isLymphatic){if(o.updateWorldMatrix(!0,!1),o.geometry.boundingBox||o.geometry.computeBoundingBox(),r.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),r.getCenter(a),!(a.y>=1.43&&a.y<=1.64&&Math.abs(a.x)<=.145&&a.z>=-.08&&a.z<=.145))return;d==="muscular"?this.dentalMuscleMeshes.add(o):d==="cardiovascular"?i.test(c)?this.dentalVeinMeshes.add(o):this.dentalArteryMeshes.add(o):d==="nervous"&&!/(nucleus|brain|cerebr|cerebell|cortex|gyrus|sulcus|ventricle|thalamus|hippocampus|amygdala|pons|medulla oblongata|eyeball|cornea|sclera|lens|iris|retina|vitreous|choroid|dura mater)/i.test(c)&&this.dentalNerveMeshes.add(o)}})}_applyDentalVisuals(){if(this.mode!=="dental")return;let e=this.selectedToothFdi?this.toothByFdi.get(this.selectedToothFdi):null,t=e?Er(e.mesh):null,n=this.selectedTmjId?nl.find(r=>r.id===this.selectedTmjId):null,i=this.showTrigeminal||this.selectedTmjId==="tmj_nerves";this.dentalMeshes.forEach(r=>{let a=this._getStudioMat(r);r.material=a;let o=(r.userData?.canonicalName||r.name||"").replace(/_/g," "),l=Er(o),c=this.origPositions.get(r);c&&(this.dentalLowerMeshes.has(r)&&this.mouthOpenAmount>.001?r.position.set(c.x,c.y-this.mouthOpenAmount*.032,c.z+this.mouthOpenAmount*.008):r.position.copy(c),r.updateMatrix(),r.updateMatrixWorld(!0));let u=this.toothNormToFdi.has(l),d=/temporomandibular|sphenomandibular|stylomandibular/i.test(o),h=u?16315886:d?3718648:14537406,f=0,m=0,y=1;t?l===t?(h=16096779,f=16096779,m=.45,y=1):u?y=.72:y=i?.16:.35:n?!n.isNerve&&n.matchRe.test(o)?(h=3718648,f=3718648,m=.42,y=1):n.isNerve?y=u?.45:.16:y=d?.65:.22:i&&this.dentalBoneGhostMeshes.has(r)&&(y=.18),a.color.setHex(h),a.emissive&&(a.emissive.setHex(f),a.emissiveIntensity=m),a.transparent=y<.99,a.opacity=y,a.depthWrite=y>=.99,a.needsUpdate=!0}),this.dentalNerveMeshes.forEach(r=>{let a=this._getStudioMat(r);r.material=a,a.color.setHex(16436245),a.emissive&&(a.emissive.setHex(16096779),a.emissiveIntensity=.48),a.transparent=!1,a.opacity=1,a.depthWrite=!0,a.needsUpdate=!0}),this.wakeRenderLoop(25)}selectTooth(e,t=!0){window.__vesalioTrackSelection?.(),this.selectedToothFdi=e,this.selectedTmjId=null,this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel();let n=this.toothByFdi.get(e);if(t&&n){let i=n.quad===1||n.quad===4?-.14:.14,r=new I(0,1.545,.065);this.animateCameraTo(r,.24,r.clone().add(new I(i,.02,.22)))}n&&this.showToast(`Dente ${n.fdi} \xB7 ${n.name_it}`)}async selectTmjStructure(e,t=!0){let n=nl.find(i=>i.id===e);n&&(window.__vesalioTrackSelection?.(),n.isNerve&&(await this.ensureSystemLoaded("nervous"),this._indexDentalMeshes(),this.showTrigeminal=!0),this.selectedTmjId=e,this.selectedToothFdi=null,this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel(),t&&this._frameDental(n.isNerve?"lateral":"tmj"),this.showToast(n.name_it))}_frameDental(e="front"){let t=new I(0,1.55,.045),n;e==="tmj"?n=new I(.24,.03,.08):e==="lateral"?n=new I(.26,.01,.14):n=new I(.06,.02,.28),this.animateCameraTo(t,n.length(),t.clone().add(n))}renderDentalPanel(){let e=document.getElementById("dental-studio-panel");if(!e)return;e.querySelectorAll(".dental-tab-btn").forEach(i=>{i.classList.toggle("active",i.getAttribute("data-dental-tab")===this.dentalTab)}),document.getElementById("btn-dental-nerves")?.classList.toggle("active",this.showTrigeminal);let t=document.getElementById("dental-detail-card"),n=document.getElementById("dental-body-container");if(!(!t||!n)){if(this.selectedToothFdi){let i=this.toothByFdi.get(this.selectedToothFdi);t.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">Codice FDI ${i.fdi} \xB7 Quadrante ${i.quad}</span>
            <h3 class="skull-detail-title">${i.name_it}</h3>
            <div class="skull-detail-latin">${i.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="dental-clear-sel">\u2715</button>
        </div>
        <div class="dental-meta-list">
          <div><strong>Radici:</strong> ${i.roots}</div>
          <div><strong>Innervazione:</strong> ${i.nerve}</div>
          <div><strong>Nota clinica:</strong> ${i.clinical}</div>
        </div>
        <div class="wiki-source-card compact" id="dental-wiki-box"></div>
      `,Nn(t.querySelector("#dental-wiki-box"),{nameIt:i.name_it.replace(/\s+(Dx|Sx)$/i,""),nameLa:i.name_la,nameEn:i.mesh,contextHint:"dente odontoiatria anatomia"}),t.querySelector("#dental-clear-sel")?.addEventListener("click",()=>{this.selectedToothFdi=null,this._applyDentalVisuals(),this.renderDentalPanel()})}else if(this.selectedTmjId){let i=nl.find(r=>r.id===this.selectedTmjId);t.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">Articolazione Temporo-Mandibolare</span>
            <h3 class="skull-detail-title">${i.name_it}</h3>
            <div class="skull-detail-latin">${i.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="dental-clear-sel">\u2715</button>
        </div>
        <p class="skull-detail-desc">${i.role}</p>
        <div class="wiki-source-card compact" id="dental-wiki-box"></div>
      `,Nn(t.querySelector("#dental-wiki-box"),{nameIt:i.name_it,nameLa:i.name_la,nameEn:i.name_la,contextHint:"temporomandibolare anatomia"}),t.querySelector("#dental-clear-sel")?.addEventListener("click",()=>{this.selectedTmjId=null,this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel()})}else t.innerHTML=`
        <div class="skull-welcome-title">Odontogramma FDI &amp; Trigemino</div>
        <p class="skull-detail-desc">
          Seleziona un <strong>dente sull'odontogramma FDI</strong> (o direttamente sul 3D) per vedere radici, innervazione e rapporti anatomici. Attiva <strong>Trigemino V2/V3</strong> in basso per vedere il decorso del nervo alveolare inferiore nella mandibola.
        </p>
      `;if(this.dentalTab==="teeth"){let i=tl.filter(o=>o.arch==="upper"),r=tl.filter(o=>o.arch==="lower"),a=o=>o.map(l=>`
        <button class="fdi-tooth-btn ${this.selectedToothFdi===l.fdi?"active":""}" data-fdi="${l.fdi}" title="${l.name_it}">${l.fdi}</button>
      `).join("");n.innerHTML=`
        <div class="odontogram-box">
          <div class="odontogram-arch-label"><span>Q1 \xB7 Sup. Dx</span><span>Arcata Superiore</span><span>Sup. Sx \xB7 Q2</span></div>
          <div class="odontogram-row">${a(i)}</div>
          <div class="odontogram-midline"></div>
          <div class="odontogram-row">${a(r)}</div>
          <div class="odontogram-arch-label"><span>Q4 \xB7 Inf. Dx</span><span>Arcata Inferiore</span><span>Inf. Sx \xB7 Q3</span></div>
        </div>
        <div class="skull-group-label" style="margin-top:8px;">Elenco Rapido Elementi</div>
        <div class="dental-quick-list">
          ${tl.map(o=>`
            <button class="skull-list-item ${this.selectedToothFdi===o.fdi?"active":""}" data-fdi="${o.fdi}">
              <div class="skull-item-top">
                <span class="skull-bone-name-wrap"><span class="cn-num-badge">${o.fdi}</span><span class="skull-item-title">${o.name_it}</span></span>
              </div>
              <div class="skull-item-sub">${o.nerve}</div>
            </button>
          `).join("")}
        </div>
      `,n.querySelectorAll("[data-fdi]").forEach(o=>{o.addEventListener("click",()=>this.selectTooth(o.getAttribute("data-fdi")))})}else n.innerHTML=`
        <div class="skull-group-label">Componenti ATM, Legamenti &amp; Nervi</div>
        <div class="dental-quick-list">
          ${nl.map(i=>`
            <button class="skull-list-item ${this.selectedTmjId===i.id?"active":""}" data-tmj-id="${i.id}">
              <div class="skull-item-top">
                <span class="skull-item-title">${i.name_it}</span>
                <span class="skull-type-pill">${i.isNerve?"V2/V3":"ATM"}</span>
              </div>
              <div class="skull-item-sub">${i.name_la}</div>
            </button>
          `).join("")}
        </div>
      `,n.querySelectorAll("[data-tmj-id]").forEach(i=>{i.addEventListener("click",()=>this.selectTmjStructure(i.getAttribute("data-tmj-id")))})}}_indexCurrentJointMeshes(){this.jointBoneMeshes.clear(),this.jointCapsuleMeshes.clear(),this.jointLigamentMeshes.clear(),this.jointMuscleMeshes.clear(),this.jointArteryMeshes.clear(),this.jointVeinMeshes.clear(),this.jointNerveMeshes.clear();let e=Fa[this.currentJointId];if(!e)return;let t=new Set(e.boneNames.map(Er)),n=new ke;if(this.scene.traverse(i=>{if(!i.isMesh)return;let r=(i.userData?.canonicalName||i.name||"").replace(/_/g," "),a=Er(r),o=i.userData?.system;o==="skeletal"&&t.has(a)?(this.jointBoneMeshes.add(i),i.updateWorldMatrix(!0,!1),i.geometry&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),n.union(new ke().copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld)))):o==="joints"?e.capsuleRe.test(r)?this.jointCapsuleMeshes.add(i):e.ligamentRe.test(r)&&this.jointLigamentMeshes.add(i):o==="muscular"&&!i.userData?.isFascia&&!i.userData?.isOriginInsertion&&!/bursa/i.test(r)&&e.muscleRe.test(r)&&this.jointMuscleMeshes.add(i)}),!n.isEmpty()){let i=n.clone().expandByScalar(.065),r=/(vein|vena|venous|saphenous|cephalic|basilic|cubital|popliteal vein|femoral vein|axillary vein|subclavian vein|brachial vein|sinus)/i,a=new ke,o=new I;this.scene.traverse(l=>{if(!l.isMesh||!l.geometry)return;let c=l.userData||{};if(c.isFascia||c.isOriginInsertion||c.isLymphatic)return;let u=c.system;if(u!=="cardiovascular"&&u!=="nervous"||(l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox(),a.copy(l.geometry.boundingBox).applyMatrix4(l.matrixWorld),a.getCenter(o),!i.containsPoint(o)&&!i.intersectsBox(a)))return;let d=(c.canonicalName||l.name||"").replace(/_/g," ");u==="cardiovascular"?r.test(d)?this.jointVeinMeshes.add(l):this.jointArteryMeshes.add(l):u==="nervous"&&this.jointNerveMeshes.add(l)})}}_applyJointVisuals(){if(this.mode!=="joints")return;let e=Fa[this.currentJointId],t=this.selectedJointPartId?e.parts.find(n=>n.id===this.selectedJointPartId):null;this.jointBoneMeshes.forEach(n=>{let i=this._getStudioMat(n);n.material=i,i.color.setHex(14998214),i.emissive&&(i.emissiveIntensity=0);let r=t?.32:.92;i.transparent=r<.99,i.opacity=r,i.depthWrite=r>=.99,i.needsUpdate=!0}),this.jointCapsuleMeshes.forEach(n=>{let i=this._getStudioMat(n);n.material=i,i.color.setHex(9741240),i.emissive&&(i.emissiveIntensity=0),i.transparent=!0,i.opacity=.28,i.depthWrite=!1,i.needsUpdate=!0}),this.jointLigamentMeshes.forEach(n=>{let i=this._getStudioMat(n);n.material=i;let r=(n.userData?.canonicalName||n.name||"").replace(/_/g," "),a=e.parts.find(o=>o.matchRe.test(r));if(t){let o=t.matchRe.test(r);i.color.setHex(o?new _e(t.color).getHex():6583435),i.emissive&&(i.emissive.setHex(o?new _e(t.color).getHex():0),i.emissiveIntensity=o?.45:0),i.transparent=!o,i.opacity=o?1:.2,i.depthWrite=o}else{let o=a?new _e(a.color).getHex():8246268;i.color.setHex(o),i.emissive&&(i.emissive.setHex(o),i.emissiveIntensity=.14),i.transparent=!1,i.opacity=1,i.depthWrite=!0}i.needsUpdate=!0}),this.jointMuscleMeshes.forEach(n=>{let i=this._getStudioMat(n);n.material=i,i.color.setHex(14242639),i.emissive&&(i.emissiveIntensity=0),i.transparent=!0,i.opacity=.45,i.depthWrite=!1,i.needsUpdate=!0}),this.wakeRenderLoop(25)}selectJointPart(e){window.__vesalioTrackSelection?.(),this.selectedJointPartId=this.selectedJointPartId===e?null:e,this._applyJointVisuals(),this.renderJointsPanel()}_frameCurrentJoint(){let e=Fa[this.currentJointId],t=new ke,n=!1;(this.jointLigamentMeshes.size>0?this.jointLigamentMeshes:this.jointBoneMeshes).forEach(o=>{if(o.updateMatrixWorld(!0),o.geometry){o.geometry.boundingBox||o.geometry.computeBoundingBox();let l=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);n?t.union(l):(t.copy(l),n=!0)}});let r=new I(0,.9,0);n&&t.getCenter(r);let a=new I(...e.cameraOffset||[-.3,.08,.34]);this.animateCameraTo(r,a.length(),r.clone().add(a))}renderJointsPanel(){let e=Fa[this.currentJointId];if(!e)return;document.querySelectorAll(".joint-switch-btn").forEach(r=>{r.classList.toggle("active",r.getAttribute("data-joint-id")===this.currentJointId)}),document.getElementById("btn-joint-capsule")?.classList.toggle("active",this.hideCapsule),document.getElementById("btn-joint-muscles")?.classList.toggle("active",this.showJointMuscles);let t=document.getElementById("joints-detail-card"),n=document.getElementById("joints-list-container");if(!t||!n)return;let i=this.selectedJointPartId?e.parts.find(r=>r.id===this.selectedJointPartId):null;i?(t.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker" style="color:${i.color};">${e.name_it}</span>
            <h3 class="skull-detail-title">${i.name_it}</h3>
            <div class="skull-detail-latin">${i.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="joint-clear-sel">\u2715</button>
        </div>
        <p class="skull-detail-desc">${i.desc}</p>
        <div class="wiki-source-card compact" id="joint-wiki-box"></div>
      `,Nn(t.querySelector("#joint-wiki-box"),{nameIt:i.name_it.replace(/\s*\([^)]*\)/g,""),nameLa:i.name_la,nameEn:i.name_la,contextHint:"articolazione legamento anatomia"}),t.querySelector("#joint-clear-sel")?.addEventListener("click",()=>{this.selectedJointPartId=null,this._applyJointVisuals(),this.renderJointsPanel()})):(t.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${e.type}</span>
            <h3 class="skull-detail-title">${e.name_it}</h3>
            <div class="skull-detail-latin">${e.name_la}</div>
          </div>
        </div>
        <p class="skull-detail-desc">${e.summary}</p>
        <div class="wiki-source-card compact" id="joint-wiki-box"></div>
      `,Nn(t.querySelector("#joint-wiki-box"),{nameIt:e.name_it.replace(/\s*\([^)]*\)/g,""),nameLa:e.name_la,nameEn:e.name_la,contextHint:"articolazione anatomia"})),n.innerHTML=`
      <div class="skull-group-label">Legamenti &amp; Strutture Chiave (${e.parts.length})</div>
      ${e.parts.map(r=>`
        <button class="skull-list-item ${this.selectedJointPartId===r.id?"active":""}" data-jpart="${r.id}">
          <div class="skull-item-top">
            <span class="skull-bone-name-wrap">
              <span class="skull-color-swatch" style="background:${r.color};"></span>
              <span class="skull-item-title">${r.name_it}</span>
            </span>
          </div>
          <div class="skull-item-sub">${r.name_la}</div>
        </button>
      `).join("")}
    `,n.querySelectorAll("[data-jpart]").forEach(r=>{r.addEventListener("click",()=>this.selectJointPart(r.getAttribute("data-jpart")))})}initUI(){if(this._uiBound)return;this._uiBound=!0,document.getElementById("mode-btn-dental")?.addEventListener("click",()=>this.enterDental()),document.getElementById("mode-btn-joints")?.addEventListener("click",()=>this.enterJoints()),document.getElementById("btn-exit-dental-panel")?.addEventListener("click",()=>this.exit()),document.getElementById("btn-exit-joints-panel")?.addEventListener("click",()=>this.exit()),document.getElementById("btn-drawer-dental-studio")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),this.enterDental()}),document.getElementById("btn-drawer-joints-studio")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),this.enterJoints()}),document.querySelectorAll(".dental-tab-btn").forEach(r=>{r.addEventListener("click",()=>{this.dentalTab=r.getAttribute("data-dental-tab"),this.renderDentalPanel()})}),document.getElementById("btn-dental-nerves")?.addEventListener("click",async()=>{await this.ensureSystemLoaded("nervous"),this._indexDentalMeshes(),this.showTrigeminal=!this.showTrigeminal,this._applyDentalVisuals(),this._syncExtraLayerButtons(),this.syncSceneVisibility(),this.renderDentalPanel(),this.showToast(this.showTrigeminal?"Trigemino V2/V3 & Nervi Facciali visibili":"Nervi nascosti")});let e=async(r,a,o,l)=>{this[r]||(await this.ensureSystemLoaded(a),this._indexDentalMeshes()),this[r]=!this[r],this._syncExtraLayerButtons(),this.syncSceneVisibility(),this.showToast(this[r]?o:l)};document.getElementById("btn-dental-muscles")?.addEventListener("click",()=>e("showDentalMuscles","muscular","Muscoli masticatori & mimici attivi","Muscoli nascosti")),document.getElementById("btn-dental-arteries")?.addEventListener("click",()=>e("showDentalArteries","cardiovascular","Arterie maxillo-mandibolari attive","Arterie nascoste")),document.getElementById("btn-dental-veins")?.addEventListener("click",()=>e("showDentalVeins","cardiovascular","Vene & plesso pterigoideo attivi","Vene nascoste"));let t=document.getElementById("dental-open-slider"),n=document.getElementById("dental-open-val");t?.addEventListener("input",r=>{let a=parseInt(r.target.value,10)||0;n&&(n.textContent=`${a}%`),this.mouthOpenAmount=a/100,this._applyDentalVisuals()}),document.getElementById("btn-dental-view-front")?.addEventListener("click",()=>this._frameDental("front")),document.getElementById("btn-dental-view-tmj")?.addEventListener("click",()=>this._frameDental("tmj")),document.querySelectorAll(".joint-switch-btn").forEach(r=>{r.addEventListener("click",()=>{let a=r.getAttribute("data-joint-id");this.enterJoints(a)})}),document.getElementById("btn-joint-capsule")?.addEventListener("click",()=>{this.hideCapsule=!this.hideCapsule,this.syncSceneVisibility(),this.renderJointsPanel(),this.showToast(this.hideCapsule?"Capsula aperta \u2014 legamenti interni in evidenza":"Capsula articolare visibile")}),document.getElementById("btn-joint-muscles")?.addEventListener("click",async()=>{this.showJointMuscles||(await this.ensureSystemLoaded("muscular"),this._indexCurrentJointMeshes()),this.showJointMuscles=!this.showJointMuscles,this._applyJointVisuals(),this.syncSceneVisibility(),this.renderJointsPanel(),this.showToast(this.showJointMuscles?"Muscoli motori sovrapposti":"Muscoli motori nascosti")});let i=async(r,a,o,l)=>{this[r]||(await this.ensureSystemLoaded(a),this._indexCurrentJointMeshes()),this[r]=!this[r],this._syncExtraLayerButtons(),this.syncSceneVisibility(),this.showToast(this[r]?o:l)};document.getElementById("btn-joint-arteries")?.addEventListener("click",()=>i("showJointArteries","cardiovascular","Arterie articolari attive","Arterie nascoste")),document.getElementById("btn-joint-veins")?.addEventListener("click",()=>i("showJointVeins","cardiovascular","Vene articolari attive","Vene nascoste")),document.getElementById("btn-joint-nerves")?.addEventListener("click",()=>i("showJointNerves","nervous","Nervi articolari attivi","Nervi nascosti"))}}});var Rw=A_(()=>{Pt();Zg();a0();Ly();Oy();ky();Ku();var Ee=null,yt=null,wr=new Set,ol=new Set;It.prototype.computeBoundsTree=xy;It.prototype.disposeBoundsTree=vy;ot.prototype.raycast=_y;window.onerror=function(s,e,t,n,i){let r=document.getElementById("loading-status");r&&(r.innerHTML=`<span style="color:#ff453a; font-weight:bold;">Errore: ${s} (riga ${t})</span>`),console.error("Window error:",s,e,t,n,i)};window.addEventListener("unhandledrejection",function(s){let e=document.getElementById("loading-status");e&&(e.innerHTML=`<span style="color:#ff453a; font-weight:bold;">Errore Promise: ${s.reason}</span>`),console.error("Unhandled Promise rejection:",s.reason)});var N={structures:{},originsInsertions:{},structuresRegistry:new Map,structureLookup:new Map,meshToStructure:new Map,meshOriginalMaterials:new Map,meshSharedBaseMaterial:new Map,selectedMeshClones:new Map,activeRaycastMeshes:[],fasciaMeshes:[],originInsertionMeshes:[],lymphaticMeshes:[],hiddenMeshes:new Set,organRegistry:[],meshToOrgan:new Map,structureToOrgan:new Map,isolatedOrgan:null,isolatedOrganMeshes:null,isolatedOverlays:{cardiovascular:!1,nervous:!1,lymphatic:!1,skeletal:!1,muscular:!1},isMuscleOIMode:!1,targetMuscleStruct:null,targetMuscleMeshes:null,currentOriginObjNames:null,currentInsertionObjNames:null,hoveredMesh:null,systemStates:{skeletal:"100%",muscular:"100%",cardiovascular:"100%",nervous:"100%",visceral:"100%"},showFascia:!1,showOriginsInsertions:!1,showLymphatic:!1,isIsolated:!1,isStructureGhost:!1,selectedMesh:null,selectedStructure:null,isolatedStructure:null,currentLayer:6,toggles:{fascia:!1,originsInsertions:!1,lymphatic:!1},activeTool:"pointer",isGhostMode:!1,originInsertionViewActive:!1,currentRegion:"all",currentLanguage:localStorage.getItem("vesalio_language")||"it",historyStack:[],activeLandmarkSubpart:null,activeLandmarkCoord:null,landmarkPointer:null,systems:{skeletal:{label:"Scheletrico",color:"#dfcfb3",visible:!0,opacity:1,file:"models/skeletal.glb"},joints:{label:"Articolazioni",color:"#8fbddb",visible:!0,opacity:.95,file:"models/joints.glb"},muscular:{label:"Muscolare",color:"#a83333",visible:!0,opacity:1,file:"models/muscular.glb"},fascia:{label:"Fasce & Aponeurosi",color:"#b0c4de",visible:!1,opacity:.85,virtual:!0},insertions:{label:"Origini / Inserzioni",color:"#ff3b30",visible:!1,opacity:1,file:"models/insertions.glb"},cardiovascular:{label:"Circolatorio",color:"#dc2626",visible:!0,opacity:1,file:"models/cardiovascular.glb"},lymphatic:{label:"Linfatico",color:"#10b981",visible:!1,opacity:1,file:"models/lymphatic.glb"},nervous:{label:"Nervoso",color:"#f59e0b",visible:!0,opacity:1,file:"models/nervous.glb"},visceral:{label:"Viscerale / Organi",color:"#9333ea",visible:!0,opacity:1,file:"models/visceral.glb"}}},q=N,il=[{id:"organ_heart",name_it:"Cuore",name_la:"Cor",icon:"\u{1FAC0}",system:"cardiovascular",match:(s,e)=>{let t=s.toLowerCase();return e==="cardiovascular"&&(t.includes("atrium")||t.includes("ventricle")||t.includes("papillary muscle")||t.includes("coronary")||t.includes("leaflet")||t.includes("heart")||t.includes("sinus"))&&!t.includes("cerebr")&&!t.includes("third")&&!t.includes("fourth")&&!t.includes("lateral ventricle")}},{id:"organ_brain",name_it:"Encefalo / Cervello",name_la:"Encephalon",icon:"\u{1F9E0}",system:"nervous",match:(s,e)=>{let t=s.toLowerCase();return e==="nervous"&&(t.includes("cerebr")||t.includes("cerebel")||t.includes("thalamus")||t.includes("hypothalamus")||t.includes("midbrain")||t.includes("pons")||t.includes("medulla oblongata")||t.includes("hippocamp")||t.includes("corpus callosum")||t.includes("falx cerebri")||t.includes("tentorium"))&&!t.includes("artery")&&!t.includes("vein")}},{id:"organ_liver",name_it:"Fegato",name_la:"Hepar",icon:"\u{1FAB5}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return e==="visceral"&&(t.includes("liver")||t.includes("segment of liver"))&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("nerve")}},{id:"organ_stomach",name_it:"Stomaco",name_la:"Gaster",icon:"\u{1F963}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return e==="visceral"&&(t.includes("stomach")||t.includes("gastric"))&&!t.includes("digastric")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("nerve")}},{id:"organ_kidney_l",name_it:"Rene Sinistro",name_la:"Ren sinister",icon:"\u{1FAD8}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return(t.includes("kidney.l")||t.includes("renal pelvis.l")||t.includes("intrarenal arteries of left")||t.includes("intrarenal veins of left"))&&!t.includes("suprarenal")}},{id:"organ_kidney_r",name_it:"Rene Destro",name_la:"Ren dexter",icon:"\u{1FAD8}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return(t.includes("kidney.r")||t.includes("renal pelvis.r")||t.includes("intrarenal arteries of right")||t.includes("intrarenal veins of right"))&&!t.includes("suprarenal")}},{id:"organ_lung_l",name_it:"Polmone Sinistro",name_la:"Pulmo sinister",icon:"\u{1FAC1}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return e==="visceral"&&(t.includes("left lung")||t.endsWith(".l"))&&t.includes("lung")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("lymph")&&!t.includes("node")}},{id:"organ_lung_r",name_it:"Polmone Destro",name_la:"Pulmo dexter",icon:"\u{1FAC1}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return e==="visceral"&&(t.includes("right lung")||t.endsWith(".r"))&&t.includes("lung")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("lymph")&&!t.includes("node")}},{id:"organ_eyeball_l",name_it:"Bulbo Oculare Sinistro",name_la:"Bulbus oculi sinister",icon:"\u{1F441}\uFE0F",system:"nervous",match:(s,e)=>{let t=s.toLowerCase();return t.includes("eyeball.l")||t.includes("eyeball (left")}},{id:"organ_eyeball_r",name_it:"Bulbo Oculare Destro",name_la:"Bulbus oculi dexter",icon:"\u{1F441}\uFE0F",system:"nervous",match:(s,e)=>{let t=s.toLowerCase();return t.includes("eyeball.r")||t.includes("eyeball (right")}}];function ET(){N.organRegistry=il,il.forEach(s=>{s.meshes=[]}),Tt.traverse(s=>{if(!s.isMesh)return;let e=s.userData?.system;for(let t of il)if(t.match(s.name,e)){t.meshes.push(s),N.meshToOrgan.set(s,t);let n=N.meshToStructure.get(s);n&&N.structureToOrgan.set(n,t);break}}),console.log(`[Vesalio Organs] Inizializzati ${il.length} organi complessi.`),il.forEach(s=>{s.meshes.length>0&&console.log(`   - ${s.name_it}: ${s.meshes.length} mesh`)})}function Uy(s){if(!s)return;q.isIsolated=!0,q.isolatedOrgan=s,q.isolatedOrganMeshes=new Set(s.meshes);let e=document.getElementById("btn-action-isolate");e&&(e.classList.add("active"),e.style.backgroundColor=Ys[s.system]||"#3B82F6",e.style.color="#FFFFFF");let t=document.getElementById("btn-isolate-whole-organ"),n=document.getElementById("btn-isolate-subpart");t&&t.classList.add("active"),n&&n.classList.remove("active");let i=document.getElementById("isolated-overlays-box");i&&(i.style.display="block");let r=new ke;s.meshes.forEach(c=>{if(c.geometry){c.geometry.boundingBox||c.geometry.computeBoundingBox();let u=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld);r.union(u)}});let a=new I;r.getCenter(a);let o=new I;r.getSize(o);let l=Math.max(o.x,o.y,o.z,.25);Bt(),ft(35),js(a,l*2.2),Be(`Isolato: ${s.name_it} (Intero Organo - ${s.meshes.length} parti)`)}function zy(s){if(!s)return;q.isIsolated=!0,q.isolatedOrgan=null,q.isolatedOrganMeshes=null;let e=document.getElementById("btn-action-isolate");if(e){e.classList.add("active");let r=s.system||"skeletal";e.style.backgroundColor=Ys[r]||"#3B82F6",e.style.color="#FFFFFF"}let t=document.getElementById("btn-isolate-whole-organ"),n=document.getElementById("btn-isolate-subpart");t&&t.classList.remove("active"),n&&n.classList.add("active");let i=document.getElementById("isolated-overlays-box");i&&(i.style.display="block"),Bt(),ft(35),Ir(),Be(`Isolata singola parte: ${s.meta?.name_it||s.id}`)}function TT(){let s=document.getElementById("isolated-overlays-box");s&&s.querySelectorAll(".overlay-sys-pill").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault();let n=e.getAttribute("data-overlay");N.isolatedOverlays[n]=!N.isolatedOverlays[n],e.classList.toggle("active",N.isolatedOverlays[n]),ft(25),Bt(),Be(N.isolatedOverlays[n]?`Sovrapposizione attiva: ${N.systems[n]?.label||n}`:`Sovrapposizione rimossa: ${N.systems[n]?.label||n}`)})})}var Qy={6:{name:"Tutto",desc:"Anatomia Completa"},5:{name:"Senza Fasce",desc:"Tutti i muscoli & scheletro"},4:{name:"Muscoli Interm./Prof.",desc:"Superficiali rimossi"},3:{name:"Solo Profondi",desc:"Muscoli juxta-scheletrici"},2:{name:"Apparato Locomotore",desc:"Scheletro & articolazioni"},1:{name:"Solo Ossa",desc:"Osteologia pura"}};function wT(s,e){let t=((s||"")+" "+(e||"")).toLowerCase(),n=["pectoralis major","pettorale maggiore","deltoid","deltoide","trapezius","trapezio","latissimus","gran dorsale","gluteus maximus","grande gluteo","rectus abdominis","retto dell'addome","external abdominal oblique","obliquo esterno","gastrocnemius","gastrocnemio","sternocleidomastoid","sternocleidomastoideo","platysma","platisma","biceps brachii","bicipite brachiale","sartorius","sartorio","rectus femoris","retto femorale","gracilis","gracile","tibialis anterior","tibiale anteriore","brachioradialis","brachioradiale"],i=["transversus","trasverso","intercostal","multifid","multifido","rotator","rotatori","subclavius","succlavio","gluteus minimus","piccolo gluteo","piriformis","piriforme","obturator","otturatore","gemellus","gemello","quadratus femoris","quadrato del femore","quadratus lumborum","quadrato dei lombi","vastus intermedius","vasto intermedio","iliacus","iliaco","psoas","pronator quadratus","pronatore quadrato","supinator","supinatore","tibialis posterior","tibiale posteriore","popliteus","popliteo","levator ani","elevatore dell'ano","coccygeus","coccigeo"];for(let r of n)if(t.includes(r))return"superficial";for(let r of i)if(t.includes(r))return"deep";return"intermediate"}function AT(s,e,t=null,n=""){let i=[s.name||"",e||"",s.parent&&s.parent.name||"",s.material&&s.material.name||"",t&&t.name_it||"",t&&t.name_la||"",t&&t.name_en||"",t&&t.category||"",t&&t.region||"",t&&t.system||"",n||""].join(" ").toLowerCase(),r=/(?:origin|insertion|origine|inserzione|origini|inserzioni|\.or\b|\.ol\b|\.ir\b|\.il\b|\.er\b|\.el\b)/i.test(i)||n==="insertions"||t&&t.system==="insertions",a=!1;r||i.includes("tensor_fasciae_latae")||i.includes("tensore della fascia lata")||(a=/(?:fascia|aponeurosis|aponeurosi|retinaculum|retinacolo|septum|setto|vagina|guaina)/i.test(i));let o=!1;!r&&!a&&(o=/(?:lymph|linf|linfonod|thoracic duct|dotto toracico|cisterna|spleen|milza|thymus|timo|tonsil|tonsilla)/i.test(i)||n==="lymphatic"||t&&t.system==="lymphatic");let l="visceral";return n==="skeletal"||n==="joints"?l="skeletal":n==="muscular"?l="muscular":n==="cardiovascular"?l="cardiovascular":n==="nervous"?l="nervous":n==="visceral"?l="visceral":n==="insertions"?l="skeletal":n==="lymphatic"?l="cardiovascular":i.includes("bone")||i.includes("osso")||i.includes("skelet")||i.includes("joint")?l="skeletal":i.includes("muscl")||i.includes("muscol")?l="muscular":i.includes("arter")||i.includes("vein")||i.includes("cardio")||i.includes("heart")?l="cardiovascular":(i.includes("nerv")||i.includes("brain"))&&(l="nervous"),{isOriginInsertion:r,isFascia:a,isLymphatic:o,system:l}}function IT(){let s=document.createElement("canvas");s.width=512,s.height=512;let e=s.getContext("2d");e.fillStyle="#ded0b6",e.fillRect(0,0,512,512);let t=e.getImageData(0,0,512,512),n=t.data;for(let r=0;r<n.length;r+=4){let a=(Math.random()-.5)*18;n[r]=Math.min(255,Math.max(0,n[r]+a)),n[r+1]=Math.min(255,Math.max(0,n[r+1]+a)),n[r+2]=Math.min(255,Math.max(0,n[r+2]+a*.7))}e.putImageData(t,0,0);let i=new Is(s);return i.wrapS=$n,i.wrapT=$n,i.repeat.set(6,6),i}function CT(){let s=document.createElement("canvas");s.width=512,s.height=512;let e=s.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=e.getImageData(0,0,512,512),n=t.data;for(let r=0;r<n.length;r+=4){let a=128+(Math.random()-.5)*38;n[r]=a,n[r+1]=a,n[r+2]=a}e.putImageData(t,0,0);let i=new Is(s);return i.wrapS=$n,i.wrapT=$n,i.repeat.set(6,6),i}var RT=IT(),PT=CT(),Jn=document.getElementById("canvas3d"),Tt=new so;Tt.background=null;var _t=new Zt(38,window.innerWidth/window.innerHeight,.05,50);_t.position.set(0,1.2,2.5);var dn=new hu({canvas:Jn,antialias:!0,powerPreference:"high-performance",stencil:!0,preserveDrawingBuffer:!1});dn.setClearColor(1118484,1);dn.setSize(window.innerWidth,window.innerHeight);dn.shadowMap.enabled=!1;dn.toneMapping=Io;dn.toneMappingExposure=1;var Jt=new gu(_t,dn.domElement);Jt.enableDamping=!0;Jt.dampingFactor=.06;Jt.rotateSpeed=.8;Jt.panSpeed=.8;Jt.target.set(0,1.1,0);Jt.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN};Jt.minDistance=.1;Jt.maxDistance=10;var Ua=!1,za=null,e_=()=>Math.min(window.devicePixelRatio,1.5);dn.setPixelRatio(e_());Jt.addEventListener("start",()=>{Ua=!0,ft(30),za&&(clearTimeout(za),za=null),dn.setPixelRatio(1)});Jt.addEventListener("change",()=>{ft(15),dn.getPixelRatio()!==1&&dn.setPixelRatio(1)});Jt.addEventListener("end",()=>{Ua=!1,ft(25),za&&clearTimeout(za),za=setTimeout(()=>{dn.setPixelRatio(e_()),ft(10)},120)});var LT=new Mo(16777215,.45);Tt.add(LT);var t_=new _o(14542316,2369583,.65);t_.position.set(0,6,0);Tt.add(t_);var Ip=new yi(16775148,1.25);Ip.position.set(2,4.5,3.2);Ip.castShadow=!1;Tt.add(Ip);var Cp=new yi(8692415,.4);Cp.position.set(-3,1.5,1.8);Cp.castShadow=!1;Tt.add(Cp);var Rp=new yi(16777215,.7);Rp.position.set(0,2.8,-3.5);Rp.castShadow=!1;Tt.add(Rp);var Pp=new yi(3489096,.25);Pp.position.set(0,-3,1);Pp.castShadow=!1;Tt.add(Pp);var n_=new yi(16777215,.28);n_.castShadow=!1;_t.add(n_);Tt.add(_t);var Gn={};for(let s in N.systems)if(!N.systems[s].virtual){let e=new Sn;e.name=s,Tt.add(e),Gn[s]=e}var Qn=new To;Qn.firstHitOnly=!0;var us=new be,Vi={uLandmarkCenter:{value:new I(0,0,0)},uLandmarkRadius:{value:.035},uLandmarkZoneColor:{value:new _e(9133302)},uLandmarkIntensity:{value:0}};function Lp(s){s&&(s.customProgramCacheKey=()=>"vesalio-landmark-zone-v2",s.onBeforeCompile=e=>{e.uniforms.uLandmarkCenter=Vi.uLandmarkCenter,e.uniforms.uLandmarkRadius=Vi.uLandmarkRadius,e.uniforms.uLandmarkZoneColor=Vi.uLandmarkZoneColor,e.uniforms.uLandmarkIntensity=Vi.uLandmarkIntensity,e.vertexShader=`varying vec3 vWorldPosition;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
       vWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=`
      uniform vec3 uLandmarkCenter;
      uniform float uLandmarkRadius;
      uniform vec3 uLandmarkZoneColor;
      uniform float uLandmarkIntensity;
      varying vec3 vWorldPosition;
    `+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       if (uLandmarkIntensity > 0.001) {
         float dist = distance(vWorldPosition, uLandmarkCenter);
         if (dist < uLandmarkRadius) {
           float factor = 1.0 - smoothstep(uLandmarkRadius * 0.25, uLandmarkRadius, dist);
           gl_FragColor.rgb = mix(gl_FragColor.rgb, uLandmarkZoneColor, factor * uLandmarkIntensity);
         }
       }`)})}function xd(s,e="",t=.25){if(!s){Vi.uLandmarkIntensity.value=0;return}Vi.uLandmarkCenter.value.copy(s);let n=Ln.clamp((t||.25)*.085,.007,.036),i=(e||"").toLowerCase();i.includes("trochanter")||i.includes("trocanter")||i.includes("fossa")||i.includes("sulcus")||i.includes("solco")||i.includes("crest")||i.includes("cresta")||i.includes("head")||i.includes("testa")||i.includes("condyl")||i.includes("condil")?Vi.uLandmarkRadius.value=Math.min(.042,n*1.28):i.includes("foramen")||i.includes("foro")||i.includes("spine")||i.includes("spina")||i.includes("tubercle")||i.includes("tubercol")||i.includes("canal")||i.includes("process")?Vi.uLandmarkRadius.value=Math.max(.006,n*.72):Vi.uLandmarkRadius.value=n,Vi.uLandmarkIntensity.value=.88}var yn={skeletal:new Ut({color:14602422,roughness:.65,metalness:0,map:RT,bumpMap:PT,bumpScale:.003,transparent:!1,opacity:1,depthWrite:!0}),cartilage:new Ut({color:14870508,roughness:.32,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),suture:new Ut({color:10127210,roughness:.85,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),teeth:new Ut({color:16052970,roughness:.22,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),joints:new Ut({color:14080734,roughness:.45,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),muscular:new Ut({color:11023155,roughness:.58,metalness:.02,transparent:!1,opacity:1,depthWrite:!0}),cardiovascular_artery:new Ut({color:14427686,roughness:.42,metalness:.06,transparent:!1,opacity:1,depthWrite:!0}),cardiovascular_vein:new Ut({color:2450411,roughness:.42,metalness:.06,transparent:!1,opacity:1,depthWrite:!0}),nervous:new Ut({color:16096779,roughness:.52,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),visceral:new Ut({color:9647082,roughness:.52,metalness:.03,transparent:!1,opacity:1,depthWrite:!0}),lymphatic:new Ut({color:1096065,roughness:.52,metalness:.02,transparent:!1,opacity:1,depthWrite:!0}),fascia:new Ut({color:12898781,roughness:.55,metalness:.02,transparent:!0,opacity:.85,depthWrite:!1}),insertion_origin:new Ut({color:16726832,roughness:.35,metalness:.05,emissive:8912896,emissiveIntensity:.55,transparent:!1,opacity:1,depthWrite:!0}),insertion_ending:new Ut({color:689407,roughness:.35,metalness:.05,emissive:17578,emissiveIntensity:.55,transparent:!1,opacity:1,depthWrite:!0})};Lp(yn.skeletal);function Be(s,e=2500){let t=document.getElementById("toast");t&&(t.textContent=s,t.classList.add("show"),clearTimeout(t._timeout),t._timeout=setTimeout(()=>{t.classList.remove("show")},e))}var BT=new yu;async function NT(){if(UT(),nd(5,"Caricamento database anatomico..."),window.STRUCTURES_DATA&&(N.structures=window.STRUCTURES_DATA),window.ORIGINS_INSERTIONS_DATA&&(N.originsInsertions=window.ORIGINS_INSERTIONS_DATA),Object.keys(N.structures).length===0)try{let[c,u]=await Promise.all([fetch("data/structures.json"),fetch("data/origins_insertions.json")]);N.structures=await c.json(),N.originsInsertions=await u.json()}catch(c){console.warn("Avviso fallback fetch database:",c)}for(let c in N.structures){let u=N.structures[c];li(c,c),u.name_it&&li(u.name_it,c),u.name_la&&li(u.name_la,c),u.name_en&&li(u.name_en,c);let d=c.replace(/\.[a-z]$/i,"").replace(/_/g," ").toLowerCase();li(d,c)}console.log(`Database caricato: ${Object.keys(N.structures).length} strutture.`),vw(),Ee=new Qu({scene:Tt,camera:_t,controls:Jt,state:N,animateCameraTo:js,syncSceneVisibility:Bt,wakeRenderLoop:ft,showToast:Be,openFullAnastasi:c=>Ar(c),deselectObject:Gi,ensureSystemLoaded:Ha}),Ee.initUI(),yt=new ed({scene:Tt,camera:_t,controls:Jt,state:N,animateCameraTo:js,syncSceneVisibility:Bt,wakeRenderLoop:ft,showToast:Be,deselectObject:Gi,ensureSystemLoaded:Ha,exitSkullStudio:()=>Ee?.exit()}),yt.initUI(),document.getElementById("mode-btn-body")?.addEventListener("click",()=>yt?.exit()),document.getElementById("mode-btn-skull")?.addEventListener("click",()=>{yt?.active&&yt.exit()});let s=["skeletal","joints"],e=["muscular","visceral","cardiovascular","nervous"];e.forEach(c=>{let u=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${c}"]`);if(u){u.classList.add("loading-sys");let d=u.querySelector(".dock-state-badge");d&&(d.textContent="...")}});for(let c=0;c<s.length;c++){let u=s[c],d=N.systems[u],h=12+Math.round(c/s.length*80);nd(h,`Caricamento ${d.label}...`);try{ol.add(u),await i_(u,d.file,(f,m)=>{if(m>0){let y=f/m,g=80/s.length,p=12+Math.round(c*g+y*g);nd(Math.min(p,96),`Caricamento ${d.label} (${Math.round(y*100)}%)...`)}}),wr.add(u)}catch(f){console.warn(`Avviso caricamento sistema ${d.label}:`,f)}finally{ol.delete(u)}}ew(),Ee.indexSkullMeshes(),FT(),GT(),KT(),ps(null),nd(100,"KORP3D v2.0 Pronto!");let t=new URLSearchParams(window.location.search),n=t.get("mode"),i=t.get("joint"),r=t.get("tab"),a=t.get("region"),o=t.get("search"),l=!!(n||i||a||o);setTimeout(()=>{let c=document.getElementById("loading-overlay");c&&(c.style.opacity="0",setTimeout(()=>{c.style.display="none",l||Mw()},400))},220),Bt(),Ga("anterior"),n==="skull"?(Ee?.enter(),r&&["bones","sutures","foramina","points"].includes(r)&&Ee?.setTab(r)):n==="dental"?yt?.enterDental():n==="joints"?yt?.enterJoints(i||"knee"):a?gd(a):o&&setTimeout(()=>{_d(o)},180),document.getElementById("btn-exit-region-isolation")?.addEventListener("click",()=>{bp(!0)}),document.getElementById("mode-btn-body")?.addEventListener("click",()=>{N.isolatedRegion&&bp(!0)}),Tw(),DT(e).then(()=>{o&&!q.selectedStructure&&_d(o)})}var td=new Map;async function Ha(s){if(wr.has(s))return;if(td.has(s))return td.get(s);let e=N.systems[s];if(!e||!e.file)return;ol.add(s);let t=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${s}"]`);if(t){t.classList.add("loading-sys");let i=t.querySelector(".dock-state-badge");i&&(i.textContent="...")}let n=(async()=>{try{await i_(s,e.file),wr.add(s),ET(),Bt(),bd()}catch(i){console.warn(`Errore caricamento differito ${s}:`,i)}finally{if(ol.delete(s),td.delete(s),t){t.classList.remove("loading-sys");let i=t.querySelector(".dock-state-badge");if(i){let r=q.systemStates[s]||"100%";i.textContent=r==="100%"?"ON":r}}}})();return td.set(s,n),n}async function DT(s){for(let e of s)await Ha(e);console.log("[KORP3D] Tutti i sistemi anatomici principali pronti.")}function li(s,e){if(!s)return;let t=s.trim().toLowerCase();t.length>0&&!N.structureLookup.has(t)&&N.structureLookup.set(t,e)}function FT(){let s=[];for(let e in N.systems){if(N.systems[e].virtual||!N.systems[e].visible||e==="insertions"&&!N.originInsertionViewActive)continue;let t=Gn[e];!t||!t.visible||t.traverse(n=>{n.isMesh&&n.visible&&(!n.material||!n.material.transparent||n.material.opacity>.05)&&(!n.name||!n.name.includes("Pointer")&&!n.name.includes("Leader")&&!n.name.includes("Helper"))&&s.push(n)})}N.activeRaycastMeshes=s}function nd(s,e){let t=document.getElementById("progress-bar-fill"),n=document.getElementById("loading-status");t&&(t.style.width=`${s}%`),n&&(n.textContent=e)}function i_(s,e,t){return new Promise(n=>{BT.load(e,i=>{let r=Gn[s];i.scene.traverse(a=>{if(a.isMesh){a.userData.system=s,a.castShadow=!1,a.receiveShadow=!1,a.geometry&&!a.geometry.boundsTree&&a.geometry.computeBoundsTree(),a.matrixAutoUpdate=!1,a.updateMatrix();let o=a.name;a.parent&&a.parent!==i.scene&&!a.parent.isMesh?a.parent.userData&&a.parent.userData.name?o=a.parent.userData.name:a.parent.name&&a.parent.name.length>0&&(o=a.parent.name):a.userData&&a.userData.name&&(o=a.userData.name);let l=o.replace(/_/g," "),c=a.name.replace(/_/g," "),u=N.structures[o]||N.structures[a.name]||N.structures[l]||N.structures[c]||{name:l,name_it:l,name_la:l,system:s,region:s==="cardiovascular"?"Apparato Circolatorio":s==="lymphatic"?"Sistema Linfatico":"Corpo"};a.userData.canonicalName=o,a.userData.meta=u,s==="muscular"&&(a.userData.muscleLayer=wT(o,u.name_it));let d=AT(a,o,u,s);if(a.userData.isOriginInsertion=d.isOriginInsertion,a.userData.isFascia=d.isFascia,a.userData.isLymphatic=d.isLymphatic,a.userData.system=d.system,d.isFascia&&N.fasciaMeshes.push(a),d.isOriginInsertion&&N.originInsertionMeshes.push(a),d.isLymphatic&&N.lymphaticMeshes.push(a),a.visible=!1,a.material){let f=(a.material.name||"").toLowerCase(),m=yn[d.system]||yn.visceral;if(d.isFascia)m=yn.fascia;else if(d.isOriginInsertion){let y=o.toLowerCase();y.includes(".or")||y.includes(".ol")||y.includes("origin")||y.includes("origine")?m=yn.insertion_origin:m=yn.insertion_ending}else if(d.isLymphatic)m=yn.lymphatic;else if(d.system==="skeletal")f.includes("cartilage")||a.name.includes("_1")?m=yn.cartilage:f.includes("suture")?m=yn.suture:f.includes("teeth")?m=yn.teeth:s==="joints"?m=yn.joints:m=yn.skeletal;else if(d.system==="muscular")m=yn.muscular;else if(d.system==="cardiovascular"){let y=o.toLowerCase();y.includes("vein")||y.includes("vena")||y.includes(".v")||y.includes("jugular")?m=yn.cardiovascular_vein:m=yn.cardiovascular_artery}else d.system==="nervous"?m=yn.nervous:d.system==="visceral"&&(m=yn.visceral);a.material=m,N.meshSharedBaseMaterial.set(a,m),N.meshOriginalMaterials.set(a,{material:m,color:m.color?m.color.clone():new _e(16777215),opacity:m.opacity!==void 0?m.opacity:1,transparent:m.transparent||!1})}N.structuresRegistry.has(o)||N.structuresRegistry.set(o,{id:o,meta:u,system:d.isFascia?"fascia":d.isOriginInsertion?"insertions":d.isLymphatic?"lymphatic":d.system,meshes:[]});let h=N.structuresRegistry.get(o);h.meshes.push(a),N.meshToStructure.set(a,h),li(o,o),li(a.name,o),li(o.replace(/_/g," "),o),li(a.name.replace(/_/g," "),o),u.name_it&&li(u.name_it,o),u.name_la&&li(u.name_la,o),u.name_en&&li(u.name_en,o)}}),r.add(i.scene),n()},i=>{t&&i.total>0&&t(i.loaded,i.total)},i=>{console.warn(`Errore caricamento ${e}:`,i),n()})})}function Vy(s){N.systems.fascia.visible=s,N.fasciaMeshes.forEach(n=>{n.visible=s});let e=document.getElementById("toggle-fascia");e&&(e.textContent=s?"\u{1F441}\uFE0F":"\u{1F576}\uFE0F",e.style.opacity=s?"1":"0.4");let t=document.getElementById("btn-toggle-fascia");t&&t.classList.toggle("active",s),Be(s?"Fasce corporee visibili":"Fasce corporee nascoste")}function OT(s){N.systems.fascia.opacity=s,N.fasciaMeshes.forEach(e=>{e.material&&(e.material.transparent=s<.99,e.material.opacity=s)})}function mp(s){q.currentLayer=Math.max(1,Math.min(6,s)),N.currentLayer=q.currentLayer;let e=Qy[q.currentLayer],t=document.getElementById("layer-step-num"),n=document.getElementById("layer-step-name");if(t&&(t.textContent=`Strato ${q.currentLayer}/6`),n&&(n.textContent=e.name),document.querySelectorAll(".layer-card").forEach(i=>{let r=parseInt(i.getAttribute("data-level"),10);i.classList.toggle("active",r===q.currentLayer)}),q.currentLayer<6){q.showFascia=!1,N.toggles.fascia=!1;let i=document.getElementById("btn-quick-toggle-fascia");if(i){i.classList.remove("active");let a=i.querySelector(".toggle-state");a&&(a.textContent="OFF")}let r=document.getElementById("btn-drawer-toggle-fascia");if(r){r.classList.remove("active");let a=r.querySelector(".toggle-status");a&&(a.textContent="Nascoste (OFF)")}}Bt(),Be(`Dissezione: ${e.desc} (${q.currentLayer}/6)`)}function vd(s){if(!s)return;q.isMuscleOIMode=!0,q.targetMuscleStruct=s,q.targetMuscleMeshes=new Set(s.meshes),N.originInsertionViewActive=!0;let e=s.meta||{},t=s.id.replace(/\.[a-z]$/i,""),n=N.originsInsertions[s.id]||N.originsInsertions[t];if(!n){for(let r in N.originsInsertions)if(s.id.toLowerCase().startsWith(r.toLowerCase())||r.toLowerCase().startsWith(t.toLowerCase())){n=N.originsInsertions[r];break}}q.currentOriginObjNames=new Set(n?n.origins.map(r=>r.object):[]),q.currentInsertionObjNames=new Set(n?n.insertions.map(r=>r.object):[]);let i=document.getElementById("btn-exit-muscle-insertions");i&&(i.style.display="block"),Bt(),ft(35),kT(s,n),Ir(),Be(`Isolato sull'apparato locomotore: ${e.name_it||s.id}. Origini (Rosso) e Inserzioni (Blu) attive!`,4e3)}function s_(){q.isMuscleOIMode=!1,q.targetMuscleStruct=null,q.targetMuscleMeshes=null,q.currentOriginObjNames=null,q.currentInsertionObjNames=null,N.originInsertionViewActive=!1;let s=document.getElementById("btn-exit-muscle-insertions");s&&(s.style.display="none"),Zs(),Bt(),ft(25),Be("Ripristinata visualizzazione muscolare completa")}function kT(s,e){if(Zs(),!e)return;let t=[],n=[],i=q.currentOriginObjNames||new Set,r=q.currentInsertionObjNames||new Set;Tt.traverse(c=>{c.isMesh&&(i.has(c.name)&&t.push(c),r.has(c.name)&&n.push(c))});let a=document.getElementById("leader-callouts-container"),o=document.getElementById("landmarks-svg-overlay");function l(c,u,d){c.updateWorldMatrix(!0,!1),c.geometry.boundingBox||c.geometry.computeBoundingBox();let h=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld),f=new I;h.getCenter(f);let m=f.clone().add(new I(d?-.18:.18,.08,.05)),y=null,g=null;o&&(y=document.createElementNS("http://www.w3.org/2000/svg","path"),y.setAttribute("class","landmark-svg-path active"),y.setAttribute("stroke",d?"#EF4444":"#3B82F6"),o.appendChild(y),g=document.createElementNS("http://www.w3.org/2000/svg","circle"),g.setAttribute("class","landmark-svg-pin active"),g.setAttribute("r","4"),g.setAttribute("fill",d?"#EF4444":"#3B82F6"),o.appendChild(g));let p=null;a&&(p=document.createElement("div"),p.className=`leader-callout-pill active ${d?"origin-pill":"insertion-pill"}`,p.style.borderColor=d?"#EF4444":"#3B82F6",p.innerHTML=`<span>${d?"\u{1F534} Origine: ":"\u{1F535} Inserzione: "}${u}</span>`,a.appendChild(p)),fs.push({P0:f,P1:m,svgPath:y,svgPin:g,pill:p,isRight:!d})}t.slice(0,2).forEach(c=>{let u=c.name.replace(/\.o[a-z0-9]*/i,"").replace(/_/g," ");l(c,u,!0)}),n.slice(0,2).forEach(c=>{let u=c.name.replace(/\.e[a-z0-9]*/i,"").replace(/_/g," ");l(c,u,!1)}),Wa=!0,Np()}function bd(){let s=document.getElementById("drawer-system-hierarchy");if(!s)return;let e=["skeletal","muscular","cardiovascular","visceral","nervous"],t="skeletal";for(let a of e)if(N.systems[a]?.visible){t=a;break}let n=N.systems[t]?.label||t,i=[];for(let[a,o]of N.structuresRegistry.entries())if(o.system===t&&!a.endsWith(".l")&&o.meshes&&o.meshes.length>0){let l=o.meta?.name_it||o.id.replace(/_/g," ");i.push({id:a,name_it:l,name_la:o.meta?.name_la||"",struct:o})}if(i.length===0){s.innerHTML=`<div class="hierarchy-placeholder">Nessuna struttura nel sistema ${n}.</div>`;return}i.sort((a,o)=>a.name_it.localeCompare(o.name_it));let r=i.slice(0,35);s.innerHTML=r.map(a=>`
    <div class="hierarchy-item" data-id="${a.id}">
      <span class="hierarchy-name">${a.name_it}</span>
      <span class="hierarchy-arrow">\u2794</span>
    </div>
  `).join(""),s.querySelectorAll(".hierarchy-item").forEach(a=>{a.addEventListener("click",()=>{let o=a.getAttribute("data-id"),l=N.structuresRegistry.get(o);l&&(Ar(l),Ir(),document.getElementById("sidebar-left")?.classList.remove("open"))})})}function UT(){let s=document.getElementById("sidebar-left"),e=document.getElementById("btn-toggle-sidebar"),t=document.getElementById("btn-close-sidebar");e&&s&&e.addEventListener("click",P=>{P.stopPropagation(),s.classList.toggle("open"),s.classList.contains("open")&&bd()}),t&&s&&t.addEventListener("click",P=>{P.stopPropagation(),s.classList.remove("open")}),document.addEventListener("pointerdown",P=>{s&&s.classList.contains("open")&&!s.contains(P.target)&&!e?.contains(P.target)&&s.classList.remove("open")});let n=document.getElementById("btn-quick-toggle-fascia"),i=document.getElementById("btn-drawer-toggle-fascia");n?.addEventListener("click",P=>{P.stopPropagation(),Hy()}),i?.addEventListener("click",P=>{P.stopPropagation(),Hy()});let r=document.getElementById("btn-quick-toggle-oi"),a=document.getElementById("btn-drawer-toggle-oi");r?.addEventListener("click",P=>{P.stopPropagation(),Gy()}),a?.addEventListener("click",P=>{P.stopPropagation(),Gy()});let o=document.getElementById("btn-quick-toggle-lymphatic"),l=document.getElementById("btn-drawer-toggle-lymphatic");o?.addEventListener("click",P=>{P.stopPropagation(),Wy()}),l?.addEventListener("click",P=>{P.stopPropagation(),Wy()}),s?.querySelectorAll(".drawer-region-card").forEach(P=>{P.addEventListener("click",()=>{s.querySelectorAll(".drawer-region-card").forEach(V=>V.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-region");gd(F)})});let c=document.querySelectorAll(".tab-btn");c.forEach(P=>{P.addEventListener("click",()=>{c.forEach(j=>j.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-tab");document.querySelectorAll(".tab-content").forEach(j=>j.style.display="none");let V=document.getElementById(F);V&&(V.style.display="block")})});let u=document.getElementById("systems-list");if(u)for(let P in N.systems){let F=N.systems[P],V=document.createElement("div");V.className="system-row",V.innerHTML=`
        <div class="system-row-top">
          <div class="system-row-info">
            <div class="system-color-dot" style="background: ${F.color}"></div>
            <span class="system-name">${F.label}</span>
          </div>
          <div class="system-actions">
            <button class="toggle-icon-btn" id="toggle-${P}" title="Mostra/Nascondi">\u{1F441}\uFE0F</button>
          </div>
        </div>
        <div class="opacity-slider-row">
          <span class="slider-label">Opacit\xE0</span>
          <input type="range" class="opacity-slider" id="slider-${P}" min="0" max="100" value="${Math.round(F.opacity*100)}">
        </div>
      `,u.appendChild(V);let j=V.querySelector(`#toggle-${P}`);j.addEventListener("click",()=>{P==="fascia"?Vy(!N.systems.fascia.visible):(F.visible=!F.visible,Gn[P].visible=F.visible,j.textContent=F.visible?"\u{1F441}\uFE0F":"\u{1F576}\uFE0F",j.style.opacity=F.visible?"1":"0.4")}),V.querySelector(`#slider-${P}`).addEventListener("input",ie=>{let ne=parseFloat(ie.target.value)/100;P==="fascia"?OT(ne):(F.opacity=ne,h_(P,ne))})}document.querySelectorAll(".layer-card").forEach(P=>{P.addEventListener("click",()=>{let F=parseInt(P.getAttribute("data-level"),10);mp(F)})}),document.getElementById("btn-layer-down")?.addEventListener("click",()=>{mp(N.currentLayer-1)}),document.getElementById("btn-layer-up")?.addEventListener("click",()=>{mp(N.currentLayer+1)});let d=document.getElementById("btn-toggle-fascia");d&&(d.classList.add("active"),d.addEventListener("click",()=>{Vy(!N.systems.fascia.visible)})),document.querySelectorAll(".region-card").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".region-card").forEach(V=>V.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-region");gd(F)})});let h=document.getElementById("btn-undo");h&&h.addEventListener("click",()=>{Xy()}),qT(),document.getElementById("btn-toggle-cavity")?.addEventListener("click",()=>{YT()}),document.querySelectorAll(".cam-btn").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".cam-btn").forEach(F=>F.classList.remove("active")),P.classList.add("active"),Ga(P.getAttribute("data-cam"))})});let f=document.getElementById("btn-origin-insertion-mode");f&&f.addEventListener("click",()=>{hw()});let m=document.getElementById("btn-reset-scene");m&&m.addEventListener("click",()=>{ll()});let y=document.getElementById("btn-close-panel");y&&y.addEventListener("click",()=>{Gi()}),document.getElementById("btn-action-isolate")?.addEventListener("click",()=>Yy()),document.getElementById("btn-action-hide")?.addEventListener("click",()=>uw()),document.getElementById("btn-action-ghost")?.addEventListener("click",()=>dw()),document.getElementById("btn-action-focus")?.addEventListener("click",()=>Ir()),document.getElementById("btn-highlight-muscle-insertions")?.addEventListener("click",()=>{N.selectedStructure&&vd(N.selectedStructure)}),document.getElementById("btn-exit-muscle-insertions")?.addEventListener("click",()=>{s_()}),document.getElementById("btn-isolate-whole-organ")?.addEventListener("click",()=>{let P=N.structureToOrgan.get(q.selectedStructure)||q.selectedMesh&&N.meshToOrgan.get(q.selectedMesh);P&&Uy(P)}),document.getElementById("btn-isolate-subpart")?.addEventListener("click",()=>{q.selectedStructure&&zy(q.selectedStructure)}),TT(),bw();let g=document.getElementById("btn-dock-extra"),p=document.getElementById("dock-extra-popover");g?.addEventListener("click",P=>{P.stopPropagation();let F=p?.classList.toggle("open");if(g.classList.toggle("open",!!F),F&&p){let V=g.getBoundingClientRect(),j=p.offsetWidth||226,ee=Math.max(12,Math.min(window.innerWidth-j-12,V.right-j));p.style.left=`${ee}px`,p.style.right="auto",p.style.bottom=`${Math.max(68,window.innerHeight-V.top+10)}px`}}),document.addEventListener("pointerdown",P=>{p?.classList.contains("open")&&!p.contains(P.target)&&!g?.contains(P.target)&&(p.classList.remove("open"),g?.classList.remove("open"))}),document.getElementById("btn-exit-skull-panel")?.addEventListener("click",()=>{Ee?.exit()});let v=document.getElementById("btn-toggle-eco"),b=document.getElementById("btn-toggle-fps-hud");v&&ci&&v.classList.add("active"),v?.addEventListener("click",()=>{document.getElementById("perf-hud")?.click(),v.classList.toggle("active",ci)}),b?.addEventListener("click",()=>{let P=document.getElementById("perf-hud");if(!P)return;let F=P.style.display==="none";P.style.display=F?"block":"none",b.classList.toggle("active",F),b.textContent=F?"Nascondi FPS":"Mostra FPS"});let _=document.getElementById("credits-modal");document.getElementById("btn-open-credits")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),_&&(_.style.display="flex")}),document.getElementById("btn-close-credits")?.addEventListener("click",()=>{_&&(_.style.display="none")}),_?.addEventListener("click",P=>{P.target===_&&(_.style.display="none")}),Ew(),Cw(),document.addEventListener("keydown",P=>{if(P.key==="Escape"){let F=document.getElementById("kofi-modal");if(F&&F.style.display!=="none")return;let V=document.getElementById("onboarding-modal");if(V&&V.style.display!=="none"){rl(!0);return}if(_&&_.style.display!=="none"){_.style.display="none";return}Ee?.active?Ee.clearSelection():Gi(),document.getElementById("sidebar-left")?.classList.remove("open"),p?.classList.remove("open"),g?.classList.remove("open")}else(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="k"?(P.preventDefault(),document.getElementById("global-search-input")?.focus()):(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="z"&&!P.target.closest("input")&&(P.preventDefault(),Xy())});let S=[{id:"tool-pointer",name:"pointer",label:"Seleziona"},{id:"tool-scalpel",name:"scalpel",label:"Bisturi (tocca per nascondere)"},{id:"tool-xray",name:"xray",label:"Trasparenza (tocca per sfumare)"}];S.forEach(P=>{let F=document.getElementById(P.id);F&&F.addEventListener("click",()=>{S.forEach(V=>document.getElementById(V.id)?.classList.remove("active")),F.classList.add("active"),N.activeTool=P.name,Be(`Strumento: ${P.label}`)})}),gw();let T=0,E=0,x=!1,w=0,A=null,R=0,L=0,D=document.getElementById("hover-tooltip");function O(){A&&(A!==q.selectedMesh&&!N.selectedMeshClones.has(A)&&A.material&&A.material.emissive&&(A.material.emissive.setHex(R),A.material.emissiveIntensity=L,ft(5)),A=null),D&&(D.classList.remove("visible"),D.style.display="none"),Jn&&(Jn.style.cursor="default")}Jn.addEventListener("pointerdown",P=>{T=P.clientX,E=P.clientY,x=!1,Ua=!1,O(),ft(30)}),Jn.addEventListener("pointermove",P=>{if(Math.hypot(P.clientX-T,P.clientY-E)>5){x=!0,Ua=!0,O(),ft(15);return}if(Ua)return;let V=performance.now();if(!(V-w<45)&&(w=V,N.activeRaycastMeshes&&N.activeRaycastMeshes.length>0)){let j=Jn.getBoundingClientRect();us.x=(P.clientX-j.left)/j.width*2-1,us.y=-((P.clientY-j.top)/j.height)*2+1,Qn.setFromCamera(us,_t),Qn.firstHitOnly=!1;let ee=N.activeRaycastMeshes.filter(ne=>ne.visible&&(!ne.material?.transparent||ne.material.opacity>.05)),ie=Qn.intersectObjects(ee,!1);if(ie.length>0){ie.sort((Ve,Je)=>Ve.distance-Je.distance);let ne=ie[0];if(ne.object.material&&ne.object.material.transparent&&ne.object.material.opacity<.2){let Ve=ie.find(Je=>Je.object&&(!Je.object.material?.transparent||Je.object.material.opacity>=.5)&&Je.distance-ne.distance<.08);Ve&&(ne=Ve)}let he=ne.object;if(Jn.style.cursor="pointer",A!==he&&(O(),A=he,A!==q.selectedMesh&&!N.selectedMeshClones.has(A)&&A.material&&A.material.emissive&&(R=A.material.emissive.getHex(),L=A.material.emissiveIntensity,A.material.emissive.setHex(58879),A.material.emissiveIntensity=.35,ft(6))),D){let Ve=N.meshToStructure.get(he),Je=N.meshToOrgan.get(he),qe=Ve?.meta?.name_it||(Je?Je.name_it:he.name.replace(/_/g," ")),K=Ve?.system||Je?.system||he.userData?.system||"skeletal",ae=Ys[K]||"#38BDF8";D.innerHTML=`<span class="tooltip-dot" style="background:${ae};"></span><span>${qe}</span>`,D.style.display="flex";let se=Math.min(window.innerWidth-180,Math.max(10,P.clientX+14)),De=Math.min(window.innerHeight-40,Math.max(10,P.clientY+14));D.style.left=`${se}px`,D.style.top=`${De}px`,D.classList.add("visible")}}else O()}}),Jn.addEventListener("pointerleave",()=>{O()}),Jn.addEventListener("pointerup",P=>{let F=Math.hypot(P.clientX-T,P.clientY-E);Ua=!1,O(),ft(35),F<5&&!x&&VT(P.clientX,P.clientY)}),Jn.addEventListener("wheel",()=>{ft(25)},{passive:!0}),Jn.addEventListener("dblclick",P=>{if(Ee&&Ee.active){Ee.selectedBoneId&&(Ee.neighborsOnly=!Ee.neighborsOnly,Ee.syncSceneVisibility(),Ee.applySkullMaterialsAndPositions(),Ee.renderDetailCard(),Be(Ee.neighborsOnly?"Isolato osso con i suoi rapporti diretti":"Ripristinato tutto il cranio"));return}let F=Jn.getBoundingClientRect();us.x=(P.clientX-F.left)/F.width*2-1,us.y=-((P.clientY-F.top)/F.height)*2+1,Qn.setFromCamera(us,_t),Qn.firstHitOnly=!1;let V=N.activeRaycastMeshes&&N.activeRaycastMeshes.length>0?N.activeRaycastMeshes.filter(ee=>ee.visible&&(!ee.material?.transparent||ee.material.opacity>.05)):[],j=Qn.intersectObjects(V,!1);if(j.length>0){j.sort((he,Ve)=>he.distance-Ve.distance);let ee=j[0].object,ie=N.meshToOrgan.get(ee),ne=N.meshToStructure.get(ee);ie?q.isIsolated&&q.isolatedOrgan===ie?ne&&zy(ne):Uy(ie):ne&&Yy()}}),window.addEventListener("resize",zT)}function zT(){_t.aspect=window.innerWidth/window.innerHeight,_t.updateProjectionMatrix(),dn.setSize(window.innerWidth,window.innerHeight),Wa=!0,N.activeLandmarkCoord&&Md(),ft(20)}function VT(s,e){ft(35);let t=Jn.getBoundingClientRect();us.x=(s-t.left)/t.width*2-1,us.y=-((e-t.top)/t.height)*2+1,Qn.setFromCamera(us,_t),Qn.firstHitOnly=!1;let n=N.activeRaycastMeshes&&N.activeRaycastMeshes.length>0?N.activeRaycastMeshes.filter(r=>r.visible&&(!r.material?.transparent||r.material.opacity>.05)):[],i=Qn.intersectObjects(n,!1);if(i.length>0&&i.sort((r,a)=>r.distance-a.distance),i.length===0&&n.length>0){let r=[[-5,0],[5,0],[0,-5],[0,5],[-10,0],[10,0],[0,-10],[0,10]];for(let[a,o]of r){let l=new be((s+a-t.left)/t.width*2-1,-((e+o-t.top)/t.height)*2+1);Qn.setFromCamera(l,_t),Qn.firstHitOnly=!1;let c=Qn.intersectObjects(n,!1);if(c.length>0){c.sort((u,d)=>u.distance-d.distance),i=c;break}}}if(i.length>0){let r=i[0],a=r.object;if(a.material&&a.material.transparent&&a.material.opacity<.2){let c=i.find(u=>{let d=u.object;return d&&d!==a&&(!d.material?.transparent||d.material?.opacity>=.5)&&u.distance-r.distance<.08});c&&(r=c)}let o=r.object;if(Ee&&Ee.active&&Ee.handleMeshClick(o)||yt&&yt.active&&yt.handleMeshClick(o))return;let l=N.meshToStructure.get(o);if(N.activeTool==="scalpel"){l?(l.meshes.forEach(c=>N.hiddenMeshes.add(c)),Be(`Nascosto: ${l.meta?.name_it||l.id}`)):N.hiddenMeshes.add(o),Bt();return}else if(N.activeTool==="xray"){l?l.meshes.forEach(c=>Zy(c)):Zy(o);return}if(N.originInsertionViewActive&&l&&l.system==="muscular"){vd(l);return}l?Ar(l):HT(o)}else Ee&&Ee.active?Ee.clearSelection():Gi()}function Ar(s,e=null,t=null){Gi(!0),q.selectedStructure=s,q.selectedMesh=s.meshes&&s.meshes.length>0?s.meshes[0]:null,s.meshes.forEach(n=>{n.visible=!0;let r=(N.meshSharedBaseMaterial.get(n)||n.material).clone();(s.system||n.userData?.system)==="skeletal"&&Lp(r),r.emissive.setHex(16758531),r.emissiveIntensity=.28,n.material=r,N.selectedMeshClones.set(n,r)}),l_(s,e,t),ps(s,e),cl(s),Bt()}function HT(s){Gi(!0);let e=N.meshToStructure.get(s);if(e){Ar(e);return}let t=s.name,n=t.replace(/_/g," "),i=s.userData.meta||N.structures[t]||N.structures[n]||{name:n,name_it:n,name_la:n,system:s.userData.system||"cardiovascular",region:"Torace / Corpo"},r={id:t,meta:i,system:s.userData.system||i.system||"cardiovascular",meshes:[s]};q.selectedStructure=r,q.selectedMesh=s;let o=(N.meshSharedBaseMaterial.get(s)||s.material).clone();(r.system||s.userData?.system)==="skeletal"&&Lp(o),o.emissive.setHex(16758531),o.emissiveIntensity=.28,s.material=o,N.selectedMeshClones.set(s,o),l_(r),ps(r),cl(r),Bt()}function Gi(s=!1){Zs(),Ed(),xd(null),q.isMuscleOIMode&&s_(),q.isIsolated=!1,q.isStructureGhost=!1,q.selectedMesh=null,q.selectedStructure=null,q.isolatedOrgan=null,q.isolatedOrganMeshes=null,N.isolatedStructure=null,N.isGhostMode=!1;for(let r in N.isolatedOverlays)N.isolatedOverlays[r]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(r=>r.classList.remove("active"));let e=document.getElementById("organ-isolation-box");e&&(e.style.display="none");let t=document.getElementById("isolated-overlays-box");t&&(t.style.display="none"),N.selectedMeshClones.forEach((r,a)=>{let o=N.meshSharedBaseMaterial.get(a);o&&(a.material=o),r.dispose()}),N.selectedMeshClones.clear(),document.getElementById("inspection-panel")?.classList.remove("open"),document.body.classList.remove("panel-open");let n=document.getElementById("btn-action-isolate");n&&(n.classList.remove("active"),n.style.backgroundColor="",n.style.color="");let i=document.getElementById("btn-action-ghost");i&&(i.classList.remove("active"),i.style.backgroundColor="",i.style.color=""),ps(null),cl(null),s||Bt(),ft(25)}var Ys={skeletal:"#FFD43B",joints:"#7DD3FC",muscular:"#FF6B35",cardiovascular:"#FF3B5C",nervous:"#3B82F6",visceral:"#10B981",lymphatic:"#34D399"};function Bp(s,e,t,n){let i={inquadramento:`Struttura anatomica: ${e}. Appartiene al sistema ${N.systems[t]?.label||t} nel distretto di ${n}.`,morfologia:`Morfologia tridimensionale, dettagli di diafisi, epifisi, rilievi, faccette e conformazione caratteristica di ${e}.`,rapporti:"Rapporti topografici di contiguit\xE0 e continuit\xE0 con gli elementi anatomici e i fasci vascolo-nervosi regionali.",inserzioni:"Offre inserzione o ancoraggio a complessi muscolo-tendinei o distribuisce rami vascolari/nervosi periferici.",clinica:"Rilevanza clinica, biomeccanica articolare, siti critici di frattura, sindromi da intrappolamento canalare e reperi palpatori per la semeiotica."};if(s&&s.trim().length>0){let h=s.split(/•\s*/);for(let f of h){let m=f.trim();if(!m)continue;let y=m.indexOf(":");if(y>0){let g=m.substring(0,y).toLowerCase(),p=m.substring(y+1).trim();g.includes("inquadramento")||g.includes("sede")?i.inquadramento=p:g.includes("morfologia")||g.includes("rilievi")||g.includes("capi")?i.morfologia=p:g.includes("decorso")||g.includes("rapporti")?i.rapporti=p:g.includes("inserzioni")||g.includes("rami")?i.inserzioni=p:(g.includes("clinica")||g.includes("funzionale")||g.includes("biomeccanica"))&&(i.clinica=p)}}}function r(h){return h?h.replace(/\b(frattura|fratture|sindrome|sindromi|intrappolamento|lesione|lesioni|lussazione|lussazioni|tunnel carpale|canale di guyon|lisfranc|strangolamento|ischemia|rottura)\b/gi,'<mark class="highlighter-coral">$1</mark>').replace(/\b(arteria|arterie|vena|vene|ramo|rami|nervo|nervi|fascio|fasci|plesso|plessi|anastomosi|decorso)\b/gi,'<mark class="highlighter-cyan">$1</mark>').replace(/\b(inserzione|inserzioni|origine|origini|diafisi|epifisi|trocantere|trocanteri|tubercolo|tubercoli|faccetta|faccette|solco|solchi|fossa|fosse|spina|spine|cresta|creste)\b/gi,'<mark class="highlighter-yellow">$1</mark>'):""}let a=document.getElementById("acc-body-inquadramento");a&&(a.innerHTML=r(i.inquadramento));let o=document.getElementById("acc-body-morfologia");o&&(o.innerHTML=r(i.morfologia));let l=document.getElementById("acc-body-rapporti");l&&(l.innerHTML=r(i.rapporti));let c=document.getElementById("acc-body-inserzioni");c&&(c.innerHTML=r(i.inserzioni));let u=document.getElementById("acc-body-clinica");u&&(u.innerHTML=r(i.clinica));let d=document.getElementById("panel-hero-summary");d&&(d.textContent=i.inquadramento.split(".")[0]+".")}function GT(){let s=JSON.parse(localStorage.getItem("vesalio_accordion_states")||'{"inquadramento":true,"morfologia":true,"rapporti":false,"inserzioni":false,"clinica":true}');document.querySelectorAll(".accordion-item").forEach(e=>{let t=e.getAttribute("data-section");s[t]?e.classList.add("open"):e.classList.remove("open"),e.querySelector(".accordion-header")?.addEventListener("click",n=>{n.stopPropagation(),e.classList.toggle("open");let i={};document.querySelectorAll(".accordion-item").forEach(r=>{let a=r.getAttribute("data-section");i[a]=r.classList.contains("open")}),localStorage.setItem("vesalio_accordion_states",JSON.stringify(i))})})}function ps(s,e=null){let t=document.getElementById("anatomical-breadcrumb");if(!t)return;if(!s){t.innerHTML='<button class="breadcrumb-pill root active" data-level="root">Corpo Intero</button>',t.querySelector(".root")?.addEventListener("click",()=>ll());return}let n=s.system||s.meta?.system||"skeletal",i=N.systems[n]?.label||n,a={skeletal:"\u{1F480}",joints:"\u{1F517}",muscular:"\u{1F4AA}",cardiovascular:"\u{1FAC0}",nervous:"\u{1F9E0}",visceral:"\u{1FAC1}",lymphatic:"\u{1F7E2}"}[n]||"\u2728",o=s.meta?.region||"Corpo Umano",l=s.meta?.name_it||s.id.replace(/_/g," "),c=`
    <button class="breadcrumb-pill root" data-level="root">Corpo Intero</button>
    <span class="breadcrumb-sep">\u203A</span>
    <button class="breadcrumb-pill system-${n}" data-level="system">${a} ${i}</button>
    <span class="breadcrumb-sep">\u203A</span>
    <button class="breadcrumb-pill" data-level="region">${o}</button>
    <span class="breadcrumb-sep">\u203A</span>
    <button class="breadcrumb-pill active" data-level="struct">${l}</button>
  `;e&&(c+=`
      <span class="breadcrumb-sep">\u203A</span>
      <button class="breadcrumb-pill landmark-active" data-level="landmark">\u{1F4CD} ${e}</button>
    `),t.innerHTML=c,t.querySelector('[data-level="root"]')?.addEventListener("click",()=>ll()),t.querySelector('[data-level="system"]')?.addEventListener("click",()=>WT(n)),t.querySelector('[data-level="region"]')?.addEventListener("click",()=>gd(o)),t.querySelector('[data-level="struct"]')?.addEventListener("click",()=>{Ed(),Zs(),Ir(),ps(s,null)})}function WT(s){for(let e in N.systems){if(N.systems[e].virtual)continue;$T(e,e===s||s==="skeletal"&&e==="joints",1)}Be(`Isolato sistema: ${N.systems[s]?.label||s}`)}function Bt(){ft(25);for(let t in Gn)Gn[t]&&(Gn[t].visible=!0);let s=new Set;q.selectedMesh&&s.add(q.selectedMesh),q.selectedStructure&&Array.isArray(q.selectedStructure.meshes)&&q.selectedStructure.meshes.forEach(t=>s.add(t));let e=[];Tt.traverse(t=>{if(!t.isMesh||t.name&&(t.name.includes("Pointer")||t.name.includes("Leader")||t.name.includes("Helper")||t.name.includes("clippingOutline")))return;let n=t.userData||{};if(Ee&&Ee.active){let c=Ee.isMeshVisibleInSkullMode(t);t.visible=c,c&&e.push(t);return}if(yt&&yt.active){let c=yt.isMeshVisible(t);t.visible=c,c&&e.push(t);return}let i=!1;if(N.hiddenMeshes&&N.hiddenMeshes.has(t)){t.visible=!1;return}if(q.isMuscleOIMode)if(n.system==="skeletal"||n.system==="joints")i=!0;else if(n.system==="muscular")i=q.targetMuscleMeshes?q.targetMuscleMeshes.has(t):!1;else if(n.isOriginInsertion||n.system==="insertions"){let c=q.currentOriginObjNames&&q.currentOriginObjNames.has(t.name),u=q.currentInsertionObjNames&&q.currentInsertionObjNames.has(t.name);i=c||u,i&&t.material&&(c?(t.material.color.setHex(15680580),t.material.emissive.setHex(15680580),t.material.emissiveIntensity=.9):(t.material.color.setHex(3900150),t.material.emissive.setHex(3900150),t.material.emissiveIntensity=.9))}else i=!1;else{if(n.isOriginInsertion)i=!!q.showOriginsInsertions;else if(n.isFascia)i=!!q.showFascia;else if(n.isLymphatic)i=!!q.showLymphatic;else{let c=n.system||"visceral";(q.systemStates[c]||"100%")!=="OFF"?q.currentLayer>=6?i=!0:c==="skeletal"?i=t.name&&t.name.includes("joint")||t.parent&&t.parent.name&&t.parent.name.includes("joint")?q.currentLayer>=2:!0:c==="muscular"?q.currentLayer<=2?i=!1:q.currentLayer===3?i=n.muscleLayer==="deep":q.currentLayer===4?i=n.muscleLayer==="intermediate"||n.muscleLayer==="deep":i=!0:i=q.currentLayer>=6:i=!1}if(q.isIsolated)if(q.isolatedOrganMeshes&&q.isolatedOrganMeshes.has(t)||s.has(t))i=!0;else{let u=!1;(N.isolatedOverlays.cardiovascular&&n.system==="cardiovascular"||N.isolatedOverlays.nervous&&n.system==="nervous"||N.isolatedOverlays.lymphatic&&(n.isLymphatic||n.system==="lymphatic")||N.isolatedOverlays.skeletal&&(n.system==="skeletal"||n.system==="joints")||N.isolatedOverlays.muscular&&n.system==="muscular"&&!n.isOriginInsertion&&!n.isFascia)&&(u=!0),i=u}else i&&N.isolatedRegion&&(i=mw(t,N.isolatedRegion))}if(t.visible=i,!i||(e.push(t),!t.material))return;let r=q.isolatedOrganMeshes&&q.isolatedOrganMeshes.has(t)||s.has(t),a=!1,o=1,l=!0;if(q.isMuscleOIMode)a=!1,o=1,l=!0;else if(q.isIsolated)a=!1,o=1,l=!0;else if(q.isStructureGhost)r?(a=!1,o=1,l=!0):(a=!0,o=.14,l=!1);else if(r)a=!1,o=1,l=!0;else{let c=n.system||"visceral";(q.systemStates[c]||"100%")==="Ghost"?(a=!0,o=.15,l=!1):(a=!1,o=1,l=!0)}(t.material.transparent!==a||Math.abs(t.material.opacity-o)>.01||t.material.depthWrite!==l)&&(t.material.transparent=a,t.material.opacity=o,t.material.depthWrite=l,t.material.needsUpdate=!0)}),N.activeRaycastMeshes=e}var zi={skeletal:0,joints:0,muscular:0,cardiovascular:0,nervous:0,visceral:0,lymphatic:0};function qT(){let s=document.getElementById("quick-systems-dock");s&&s.querySelectorAll(".bento-dock-btn[data-sys]").forEach(e=>{let t=e.getAttribute("data-sys");e.addEventListener("click",n=>{n.preventDefault(),!wr.has(t)&&!ol.has(t)&&Ha(t);let i=zi[t]||0;i=(i+1)%3,zi[t]=i,XT(e,t,i)})})}function XT(s,e,t){let n=s.querySelector(".dock-state-badge");s.classList.remove("state-100","state-ghost","state-hidden");let i="100%";t===0?(i="100%",s.classList.add("state-100"),n&&(n.textContent="ON"),Be(`${N.systems[e]?.label||e}: Visibile`)):t===1?(i="Ghost",s.classList.add("state-ghost"),n&&(n.textContent="Ghost"),Be(`${N.systems[e]?.label||e}: Trasparente`)):(i="OFF",s.classList.add("state-hidden"),n&&(n.textContent="OFF"),Be(`${N.systems[e]?.label||e}: Nascosto`)),q.systemStates[e]=i,N.systems[e]&&(N.systems[e].visible=i!=="OFF",N.systems[e].opacity=i==="Ghost"?.15:1),Bt(),bd()}function $T(s,e,t=1){e?t<.99?q.systemStates[s]="Ghost":q.systemStates[s]="100%":q.systemStates[s]="OFF",Bt()}function Hy(s=null){q.showFascia=s!==null?s:!q.showFascia,N.toggles.fascia=q.showFascia;let e=q.showFascia,t=document.getElementById("btn-quick-toggle-fascia");if(t){t.classList.toggle("active",e);let i=t.querySelector(".toggle-state");i&&(i.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-fascia");if(n){n.classList.toggle("active",e);let i=n.querySelector(".toggle-status");i&&(i.textContent=e?"Attive (ON)":"Nascoste (OFF)")}Bt(),Be(e?"\u{1FA79} Fasce connettivali: VISIBILI (ON)":"\u{1FA79} Fasce connettivali: NASCOSTE (OFF)")}function Gy(s=null){q.showOriginsInsertions=s!==null?s:!q.showOriginsInsertions,N.toggles.originsInsertions=q.showOriginsInsertions;let e=q.showOriginsInsertions;e&&!wr.has("insertions")&&(Be("Caricamento Origini & Inserzioni..."),Ha("insertions"));let t=document.getElementById("btn-quick-toggle-oi");if(t){t.classList.toggle("active",e);let r=t.querySelector(".toggle-state");r&&(r.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-oi");if(n){n.classList.toggle("active",e);let r=n.querySelector(".toggle-status");r&&(r.textContent=e?"Attive (ON)":"Nascoste (OFF)")}let i=document.getElementById("btn-origin-insertion-mode");i&&i.classList.toggle("active",e),Bt(),Be(e?"\u{1F4CD} Origini & Inserzioni: VISIBILI (ON)":"\u{1F4CD} Origini & Inserzioni: NASCOSTE (OFF)")}function Wy(s=null){q.showLymphatic=s!==null?s:!q.showLymphatic,N.toggles.lymphatic=q.showLymphatic;let e=q.showLymphatic;e&&!wr.has("lymphatic")&&(Be("Caricamento Sistema Linfatico..."),Ha("lymphatic"));let t=document.getElementById("btn-quick-toggle-lymphatic");if(t){t.classList.toggle("active",e);let i=t.querySelector(".toggle-state");i&&(i.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-lymphatic");if(n){n.classList.toggle("active",e);let i=n.querySelector(".toggle-status");i&&(i.textContent=e?"Attivo (ON)":"Nascosto (OFF)")}Bt(),Be(e?"\u{1F7E2} Sistema Linfatico: VISIBILE (ON)":"\u{1F7E2} Sistema Linfatico: NASCOSTO (OFF)")}var Xs=0;function jT(s){if(!s)return!1;let e=(s.id||"").toLowerCase(),t=(s.meta?.name_it||"").toLowerCase();return e.includes("heart")||e.includes("atrium")||e.includes("ventric")||t.includes("cuore")||t.includes("atrio")||t.includes("ventricolo")}function cl(s){let e=document.getElementById("hollow-organ-controls");e&&(jT(s)?(e.style.display="block",r_()):e.style.display="none")}function r_(){let s=document.getElementById("cavity-state-label");s&&(Xs===0?s.textContent="Chiuso (100%)":Xs===1?s.textContent="Pareti Trasparenti (12%)":s.textContent="Pareti Nascoste (Esposto)")}function YT(){Xs=(Xs+1)%3,r_();let s=["Right atrium","Left atrium","Right ventricle","Left ventricle"];Tt.traverse(e=>{e.isMesh&&(s.some(n=>e.name.includes(n))||e.name.includes("_wall_anterior")||e.userData?.isCutawayWall)&&(Xs===0?(e.visible=!0,yd(e,1)):Xs===1?(e.visible=!0,yd(e,.12)):e.visible=!1)}),Be(Xs===0?"Cavit\xE0 cardiache: Pareti chiuse (100%)":Xs===1?"Cavit\xE0 cardiache: Pareti trasparenti (12% Ghost)":"Cavit\xE0 cardiache: Pareti rimosse (Interno esposto)")}var od=[],xp=null,Lt=null,Va=null;function vp(){let s=new ke,e=!1;return Tt.traverse(t=>{if(t.isMesh&&t.visible&&t!==Lt&&!t.name.includes("Helper")&&!t.name.includes("Pointer")&&t.name!=="StencilCap"&&t.geometry){t.geometry.boundingBox||t.geometry.computeBoundingBox();let n=t.geometry.boundingBox.clone().applyMatrix4(t.matrixWorld);e?s.union(n):(s.copy(n),e=!0)}}),e||(s.min.set(-.35,0,-.2),s.max.set(.35,1.8,.2)),s}function ZT(s,e,t,n){Lt&&(Tt.remove(Lt),Lt.geometry&&Lt.geometry.dispose(),Lt.material&&Lt.material.dispose(),Lt=null);let i=new dr(t,n),r=new po(i);i.dispose();let a=new ws({color:9133302,transparent:!0,opacity:.8,depthTest:!0});Lt=new Ri(r,a),Lt.name="ClippingOutline",Lt.position.copy(e),Lt.quaternion.setFromUnitVectors(new I(0,0,1),s),Lt.matrixAutoUpdate=!1,Lt.updateMatrix(),Tt.add(Lt)}function KT(){dn.localClippingEnabled=!0;let s=document.getElementById("tool-clipping"),e=document.getElementById("clipping-control-panel"),t=document.getElementById("btn-close-clipping"),n=document.getElementById("clipping-slider-container"),i=document.getElementById("clipping-slider"),r=document.getElementById("clipping-value-label");s?.addEventListener("click",()=>{let o=e.style.display!=="none";e.style.display=o?"none":"block",s.classList.toggle("active",!o),o||(Va=vp())}),t?.addEventListener("click",()=>{e.style.display="none",s?.classList.remove("active")});let a="none";e?.querySelectorAll(".clip-preset-btn").forEach(o=>{o.addEventListener("click",()=>{e.querySelectorAll(".clip-preset-btn").forEach(c=>c.classList.remove("active")),o.classList.add("active");let l=o.getAttribute("data-plane");if(a=l,l==="none")n.style.display="none",a_(),Be("Sezione anatomica disattivata");else{n.style.display="flex",Va=vp();let c=i?parseFloat(i.value):50;qy(l,c),Be(`Sezione ${o.textContent} attiva`)}})}),i?.addEventListener("input",o=>{let l=parseFloat(o.target.value);r&&(r.textContent=`${Math.round(l)}%`),a!=="none"&&qy(a,l)})}function qy(s,e=50){Va||(Va=vp());let t=Va,n=new I;t.getSize(n);let i=new I;t.getCenter(i);let r=Math.max(0,Math.min(100,e))/100,a=new I(0,-1,0),o=0,l=i.clone(),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.z*1.25);if(s==="axial"){a.set(0,-1,0);let d=t.max.y-r*(t.max.y-t.min.y);o=d,l.set(i.x,d,i.z),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.z*1.25)}else if(s==="coronal"){a.set(0,0,-1);let d=t.max.z-r*(t.max.z-t.min.z);o=d,l.set(i.x,i.y,d),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.y*1.25)}else if(s==="sagittal"){a.set(-1,0,0);let d=t.max.x-r*(t.max.x-t.min.x);o=d,l.set(d,i.y,i.z),c=Math.max(.35,n.z*1.25),u=Math.max(.35,n.y*1.25)}else if(s==="cardiac"){a.set(-.4,-.6,.7).normalize();let d=n.length()*.55;o=i.dot(a)+d-r*(2*d),l=i.clone().add(a.clone().multiplyScalar((.5-r)*(2*d))),c=Math.max(.4,n.length()*.95),u=Math.max(.4,n.length()*.95)}xp=new un(a,o),od.length=0,od.push(xp),Tt.traverse(d=>{d.isMesh&&d.material&&d!==Lt&&!d.name.includes("Pointer")&&!d.name.includes("Leader")&&(d.material.clippingPlanes=od,d.material.clipShadows=!1,d.material.side=Nt,d.material.needsUpdate=!0)}),ZT(a,l,c,u)}function a_(){od.length=0,xp=null,Va=null,Tt.traverse(s=>{s.isMesh&&s.material&&s!==Lt&&(s.material.clippingPlanes=null,s.material.side=Mn,s.material.needsUpdate=!0)}),Lt&&(Tt.remove(Lt),Lt.geometry&&Lt.geometry.dispose(),Lt.material&&Lt.material.dispose(),Lt=null)}var ld=new Map,Tr=null;function nt(s){return(s||"").toLowerCase().replace(/[^a-z0-9]/g,"")}var JT={"lateral lip of linea apera":"Labbro laterale della linea aspra","medial lip of linea apera":"Labbro mediale della linea aspra","lateral lip of linea aspera":"Labbro laterale della linea aspra","medial lip of linea aspera":"Labbro mediale della linea aspra"};function ds(s){if(!s)return"";let e=String(s).trim();return e.startsWith("(")&&e.endsWith(")")&&e.indexOf("(",1)===-1&&(e=e.slice(1,-1).trim()),JT[e.toLowerCase()]||e}function QT(){if(Tr)return Tr;Tr=new Map;let s=window.LANDMARKS_EXACT;if(!s)return Tr;for(let e in s)Array.isArray(s[e])&&Tr.set(nt(e),{key:e,list:s[e]});return Tr}function id(s,e){let t=Math.max(e.min.x-s.x,0,s.x-e.max.x),n=Math.max(e.min.y-s.y,0,s.y-e.max.y),i=Math.max(e.min.z-s.z,0,s.z-e.max.z);return Math.sqrt(t*t+n*n+i*i)}function o_(s,e,t=null){if(!e||!e.geometry)return{contact:s.clone(),normal:new I(0,1,0)};e.updateWorldMatrix(!0,!1);let n=s.clone(),i=e.worldToLocal(n.clone()),r=n.clone(),a=new I(0,1,0);if(e.geometry.boundsTree){let o={point:new I,distance:1/0,faceIndex:0},l=e.geometry.boundsTree.closestPointToPoint(i,o);if(l&&l.point){r=e.localToWorld(l.point.clone());let c=!1;if(typeof l.faceIndex=="number"&&l.faceIndex>=0){let u=e.geometry.index,d=e.geometry.attributes.position;if(d){let h=l.faceIndex*3,f=u?u.getX(h):h,m=u?u.getX(h+1):h+1,y=u?u.getX(h+2):h+2;if(f<d.count&&m<d.count&&y<d.count){let g=new I().fromBufferAttribute(d,f),p=new I().fromBufferAttribute(d,m),v=new I().fromBufferAttribute(d,y),b=new I;new tn(g,p,v).getNormal(b),b.lengthSq()>1e-8&&(a.copy(b).transformDirection(e.matrixWorld).normalize(),c=!0)}}}if(t){let u=r.clone().sub(t);u.lengthSq()>1e-8&&(u.normalize(),c?a.dot(u)<-.1&&a.negate():a.copy(u))}}}else if(t){let o=r.clone().sub(t);o.lengthSq()>1e-8&&a.copy(o).normalize()}return{contact:r,normal:a}}function ew(){ld.clear(),Tr=null}function tw(s){let e=QT(),t=(s.id||"").toLowerCase(),n=t.replace(/_/g," ").replace(/\.[a-z]$/i,"").trim(),i=nt(t),r=nt(n),a=s.meshes?.[0]?.name?nt(s.meshes[0].name):"",o=[i,a,r+"r",r+"l",r].filter(Boolean);for(let l of o)if(e.has(l))return{entry:e.get(l),isTemplate:!1};return n.includes("rib")&&!n.includes("cartilage")&&e.has(nt("sixth rib.r"))?{entry:e.get(nt("sixth rib.r")),isTemplate:!0}:/vertebra\s+t\d+/i.test(n)&&e.has(nt("vertebra t8"))?{entry:e.get(nt("vertebra t8")),isTemplate:!0}:/vertebra\s+l\d+/i.test(n)&&e.has(nt("vertebra l3"))?{entry:e.get(nt("vertebra l3")),isTemplate:!0}:/vertebra\s+c[3-7]/i.test(n)&&e.has(nt("vertebra c4"))?{entry:e.get(nt("vertebra c4")),isTemplate:!0}:n.includes("metacarpal")&&e.has(nt("third metacarpal bone.r"))?{entry:e.get(nt("third metacarpal bone.r")),isTemplate:!0}:n.includes("metatarsal")&&e.has(nt("third metatarsal bone.r"))?{entry:e.get(nt("third metatarsal bone.r")),isTemplate:!0}:{entry:null,isTemplate:!1}}function Sd(s){if(!s||s.system!=="skeletal"||!s.meshes||s.meshes.length===0)return{items:[],box:null,center:new I,size:new I(.2,.2,.2),diag:.2};let e=s.meshes[0],t=`${e.uuid}::${s.id}`;if(ld.has(t))return ld.get(t);e.updateWorldMatrix(!0,!1),e.geometry.boundingBox||e.geometry.computeBoundingBox();let n=new ke().copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),i=new I,r=new I;n.getCenter(i),n.getSize(r);let a=Math.max(.03,r.length()),o=(s.id||"").toLowerCase(),l=o.replace(/\.[a-z]$/i,"").replace(/_/g," ").trim(),c=nt(l),u=nt(s.meta?.name_it||""),d=o.endsWith(".l")||s.meta?.side==="left"||i.x>.025,h=n.max.x<.015||n.min.x>-.015,{entry:f,isTemplate:m}=tw(s),y=[],g=new Set;f&&Array.isArray(f.list)&&f.list.forEach(E=>{let x=ds(E.clean_name||E.name_en||E.name||""),w=ds(E.name_it||x||E.id),A=ds(E.name_la||"");if(nt(x)===c||u&&nt(w)===u)return;let R=nt(w||x);!R||g.has(R)||(g.add(R),y.push({id:E.id,name:x||E.name||E.id,name_it:w,name_la:A,name_en:x,description:E.description||N.structures[E.id]?.description||"",rawContact:Array.isArray(E.contact)&&E.contact.length===3?E.contact:null,rawAnchor:Array.isArray(E.anchor)&&E.anchor.length===3?E.anchor:null}))});for(let E in N.structures){let x=N.structures[E];if(!x||!x.isLandmark)continue;let w=nt((x.parentBone||"").replace(/\.[a-z]$/i,""));if(!w||w!==c)continue;let A=ds(x.name_en||x.base||x.name||E.replace(/\.j$/i,"")),R=ds(x.name_it||A);if(nt(A)===c||u&&nt(R)===u)continue;let L=nt(R||A);!L||g.has(L)||(g.add(L),y.push({id:E,name:A,name_it:R,name_la:ds(x.name_la||""),name_en:A,description:x.description||"",rawContact:Array.isArray(x.contact)&&x.contact.length===3?x.contact:null,rawAnchor:Array.isArray(x.anchor)&&x.anchor.length===3?x.anchor:null}))}let p=y.filter(E=>E.rawContact||E.rawAnchor),v=!1,b=d,_=new I(0,0,0);if(p.length>0){let E=(P,F)=>{let V=0,j=0,ee=new I;for(let ie of p){let ne=P&&ie.rawAnchor?ie.rawAnchor:ie.rawContact||ie.rawAnchor;ne&&(ee.set(F?-ne[0]:ne[0],ne[1],ne[2]),V+=id(ee,n),j++)}return j>0?V/j:999},x=[{useAnchor:!1,mirror:!1,score:E(!1,!1)},{useAnchor:!1,mirror:!0,score:E(!1,!0)},{useAnchor:!0,mirror:!1,score:E(!0,!1)},{useAnchor:!0,mirror:!0,score:E(!0,!0)}];x.sort((P,F)=>{let V=P.score-F.score;if(Math.abs(V)>.002)return V;let j=(P.useAnchor?.001:0)+(P.mirror===d?0:.0015),ee=(F.useAnchor?.001:0)+(F.mirror===d?0:.0015);return j-ee});let w=x[0];v=w.useAnchor,b=w.mirror;let A=[],R=0,L=0,D=n.clone().expandByScalar(.012),O=new I;for(let P of p){let F=v&&P.rawAnchor?P.rawAnchor:P.rawContact||P.rawAnchor;if(!F)continue;let V=new I(b?-F[0]:F[0],F[1],F[2]);A.push(V),O.add(V),D.containsPoint(V)||R++,L+=id(V,n)}A.length>0&&(O.divideScalar(A.length),L/=A.length,(m||R/A.length>.45&&L>.014)&&_.copy(i).sub(O))}let S=y.map(E=>{let x=v&&E.rawAnchor?E.rawAnchor:E.rawContact||E.rawAnchor,w;if(x){if(w=new I(b?-x[0]:x[0],x[1],x[2]).add(_),h){let P=id(w,n),F=new I(-w.x,w.y,w.z);id(F,n)+.012<P&&w.copy(F)}}else w=c_(E,s,n,i,r);let A=o_(w,e,i),R=A.contact,L=A.normal;L.lengthSq()<.001&&(L=R.clone().sub(i).normalize());let D=Ln.clamp(a*.22,.032,.11),O=R.clone().add(L.clone().multiplyScalar(D));return{id:E.id,name:E.name,name_it:E.name_it,name_la:E.name_la,name_en:E.name_en,description:E.description,contact:R,anchor:O,normal:L}});S.sort((E,x)=>E.name_it.localeCompare(x.name_it,"it"));let T={items:S,box:n,center:i,size:r,diag:a};return ld.set(t,T),T}function l_(s,e=null,t=null){let n=document.getElementById("inspection-panel");if(!n)return;x_();let i=s.meta||{},r=e||i.name_it||i.name_en||s.id.replace(/_/g," "),a=i.name_la||i.name_en||"",o=i.system||s.system||"skeletal",l=N.systems[o]?.label||o,c=i.region||"Torace / Corpo";document.getElementById("panel-title-it").textContent=r,document.getElementById("panel-title-la").textContent=a,document.getElementById("panel-badge-system").textContent=l,document.getElementById("panel-badge-region").textContent=c;let u=document.getElementById("panel-hero-card")||document.getElementById("bento-hero-card");if(u){let _=Ys[o]||"#3B82F6";u.style.backgroundColor=_;let S=o==="skeletal"||o==="joints"||o==="lymphatic";u.style.color=S?"#111114":"#FFFFFF",u.setAttribute("data-system",o)}let d=document.getElementById("muscle-attachment-card"),h=document.getElementById("muscle-attachment-details"),f=null;if(o==="muscular"){let _=s.id.replace(/\.[a-z]$/i,"");if(f=N.originsInsertions[s.id]||N.originsInsertions[_],!f){for(let S in N.originsInsertions)if(s.id.toLowerCase().startsWith(S.toLowerCase())||S.toLowerCase().startsWith(_.toLowerCase())){f=N.originsInsertions[S];break}}}if(f&&(f.origins.length>0||f.insertions.length>0)){d.style.display="block";let _="";f.origins.length>0&&(_+=`<div class="attachment-item-origin"><strong>\u25CF Origini (${f.origins.length}):</strong><br/>`,_+=f.origins.map(S=>`\u2022 ${S.object.replace(/\.o\w*/,"")} <small>(${S.actions.join(", ")})</small>`).slice(0,4).join("<br/>"),_+="</div>"),f.insertions.length>0&&(_+=`<div class="attachment-item-insertion" style="margin-top:6px;"><strong>\u25CF Inserzioni (${f.insertions.length}):</strong><br/>`,_+=f.insertions.map(S=>`\u2022 ${S.object.replace(/\.e\w*/,"")} <small>(${S.actions.join(", ")})</small>`).slice(0,4).join("<br/>"),_+="</div>"),h.innerHTML=_}else d.style.display="none";let m=t&&t.trim().length>0?t:i.description&&i.description.trim().length>0?i.description:`Struttura anatomica: ${r}. Fa parte del sistema ${l} nel distretto di ${c}.`;Bp(m,r,o,c);let y=document.getElementById("panel-wiki-card");y&&Nn(y,{nameIt:r,nameLa:i.name_la||"",nameEn:i.name_en||s.id,contextHint:"anatomia"});let g=document.getElementById("landmarks-card");o==="muscular"?(g&&(g.style.display="none"),d&&(d.style.display="block")):o==="skeletal"?(d&&(d.style.display="none"),ow(s)):(d&&(d.style.display="none"),g&&(g.style.display="none")),cl(s),ps(s,e);let p=N.structureToOrgan.get(s)||q.selectedMesh&&N.meshToOrgan.get(q.selectedMesh),v=document.getElementById("organ-isolation-box");if(v)if(p){v.style.display="block";let _=document.getElementById("organ-box-title");_&&(_.textContent=`${p.icon||"\u{1FAC0}"} Organo: ${p.name_it}`);let S=document.getElementById("btn-isolate-whole-organ"),T=document.getElementById("btn-isolate-subpart");q.isIsolated?q.isolatedOrgan?(S?.classList.add("active"),T?.classList.remove("active")):(S?.classList.remove("active"),T?.classList.add("active")):(S?.classList.remove("active"),T?.classList.remove("active"))}else v.style.display="none";let b=document.getElementById("isolated-overlays-box");b&&(b.style.display=q.isIsolated?"block":"none"),n.classList.add("open"),document.body.classList.add("panel-open")}var hs=!1;function nw(){let s=new Sn;s.name="LandmarkPointerGroup",s.renderOrder=999;let e=new hr(1,20,20),t=new fn({color:16766011,depthTest:!1,depthWrite:!1,transparent:!0,opacity:1}),n=new ot(e,t);n.renderOrder=1001,s.add(n);let i=new aa(1.42,2.05,32),r=new fn({color:11032055,side:Nt,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.95}),a=new ot(i,r);a.name="LandmarkPointerHalo",a.renderOrder=1e3,s.add(a);let o=new aa(1.05,1.42,32),l=new fn({color:16777215,side:Nt,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.95}),c=new ot(o,l);return c.name="LandmarkPointerRim",c.renderOrder=1e3,s.add(c),s.visible=!1,s}function iw(){return N.landmarkPointer||(N.landmarkPointer=nw(),Tt&&Tt.add(N.landmarkPointer)),N.landmarkPointer}var sd=new I;function sw(){let s=document.getElementById("active-landmark-svg-group");s&&(s.innerHTML="")}function rw(){let s=document.getElementById("active-landmark-svg-group");if(!s)return null;let e=s.querySelector("#active-landmark-svg-line"),t=s.querySelector("#active-landmark-svg-ring"),n=s.querySelector("#active-landmark-svg-dot");return e||(e=document.createElementNS("http://www.w3.org/2000/svg","polyline"),e.setAttribute("id","active-landmark-svg-line"),e.setAttribute("class","active-landmark-svg-line"),s.appendChild(e)),t||(t=document.createElementNS("http://www.w3.org/2000/svg","circle"),t.setAttribute("id","active-landmark-svg-ring"),t.setAttribute("class","active-landmark-svg-ring"),t.setAttribute("r","9"),s.appendChild(t)),n||(n=document.createElementNS("http://www.w3.org/2000/svg","circle"),n.setAttribute("id","active-landmark-svg-dot"),n.setAttribute("class","active-landmark-svg-dot"),n.setAttribute("r","4.2"),s.appendChild(n)),{line:e,ring:t,dot:n}}function Md(){let s=document.getElementById("landmark-floating-tag"),e=document.getElementById("active-landmark-svg-group");if(!N.activeLandmarkCoord){s&&s.style.display!=="none"&&(s.style.display="none"),e&&e.style.display!=="none"&&(e.style.display="none"),N.landmarkPointer&&(N.landmarkPointer.visible=!1);return}let t=iw();t.position.copy(N.activeLandmarkCoord),t.visible=!0;let n=_t.position.distanceTo(N.activeLandmarkCoord),i=Ln.clamp(n*.0062,.0012,.0085);t.scale.setScalar(i);let r=t.getObjectByName("LandmarkPointerHalo"),a=t.getObjectByName("LandmarkPointerRim");if(r&&r.quaternion.copy(_t.quaternion),a&&a.quaternion.copy(_t.quaternion),sd.copy(N.activeLandmarkCoord).project(_t),sd.z>1){s&&s.style.display!=="none"&&(s.style.display="none"),e&&(e.style.display="none");return}let o=window.innerWidth,l=window.innerHeight,c=(sd.x*.5+.5)*o,u=(-(sd.y*.5)+.5)*l;if(s){s.style.display!=="flex"&&(s.style.display="flex");let d=s.offsetWidth||180,h=s.offsetHeight||30,m=document.body.classList.contains("panel-open")?Math.max(260,o-404):o-18,y=c+36+d>m,g=y?c-36-d:c+36,p=u-36-h*.5;p<70&&(p=u+26),g=Ln.clamp(g,76,Math.max(76,m-d)),p=Ln.clamp(p,68,l-96-h),s.style.transform=`translate3d(${g.toFixed(1)}px, ${p.toFixed(1)}px, 0)`;let v=rw();if(v&&e){e.style.display="block";let b=y?g+d:g,_=p+h*.5,S=c+(b>=c?18:-18);v.line.setAttribute("points",`${c.toFixed(1)},${u.toFixed(1)} ${S.toFixed(1)},${_.toFixed(1)} ${b.toFixed(1)},${_.toFixed(1)}`),v.ring.setAttribute("cx",c.toFixed(1)),v.ring.setAttribute("cy",u.toFixed(1)),v.dot.setAttribute("cx",c.toFixed(1)),v.dot.setAttribute("cy",u.toFixed(1))}}}function c_(s,e,t,n,i){let r=((s.id||"")+" "+(s.name_it||"")+" "+(s.name_la||"")+" "+(s.name_en||"")).toLowerCase(),a=new I(0,0,0);r.includes("head")||r.includes("capo")||r.includes("testa")||r.includes("superior")||r.includes("superiore")||r.includes("trochanter major")||r.includes("grande trocantere")||r.includes("fovea")?a.y=i.y*.38:r.includes("neck")||r.includes("collo")||r.includes("trochanter minor")||r.includes("piccolo trocantere")||r.includes("tubercolo")||r.includes("tubercle")?a.y=i.y*.25:r.includes("condyl")||r.includes("condilo")||r.includes("inferior")||r.includes("inferiore")||r.includes("distal")||r.includes("distale")||r.includes("base")||r.includes("malleol")||r.includes("malleolo")?a.y=-i.y*.38:(r.includes("epicondyl")||r.includes("epicondilo"))&&(a.y=-i.y*.32);let l=(e.id||"").toLowerCase().endsWith(".r")||n.x<0?1:-1;return r.includes("medial")||r.includes("mediale")||r.includes("head")||r.includes("testa")||r.includes("fovea")?a.x=i.x*.32*l:(r.includes("lateral")||r.includes("laterale")||r.includes("trochanter major")||r.includes("grande trocantere"))&&(a.x=-i.x*.32*l),r.includes("anterior")||r.includes("anteriore")||r.includes("patellar")||r.includes("patellare")||r.includes("trochlea")?a.z=i.z*.35:(r.includes("posterior")||r.includes("posteriore")||r.includes("linea aspera")||r.includes("aspra")||r.includes("intercondyl")||r.includes("fossa")||r.includes("trochanter minor")||r.includes("piccolo trocantere"))&&(a.z=-i.z*.35),n.clone().add(a)}function aw(s,e){let t=Sd(e);if(t&&t.items.length>0){let l=(s.id||"").toLowerCase(),c=nt(s.name_it||""),u=nt(s.name||s.name_en||""),d=t.items.find(h=>h.id.toLowerCase()===l||c&&nt(h.name_it)===c||u&&nt(h.name_en||h.name)===u);if(d)return d.contact.clone()}let n=e.meshes&&e.meshes[0];if(!n)return new I(0,1,0);n.geometry.boundingBox||n.geometry.computeBoundingBox();let i=new ke().copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld),r=new I,a=new I;i.getCenter(r),i.getSize(a);let o=c_(s,e,i,r,a);return o_(o,n,r).contact}function pd(){let s=document.getElementById("btn-toggle-bone-pins");if(!s)return;s.classList.toggle("active",hs),s.setAttribute("aria-pressed",hs?"true":"false");let e=s.querySelector(".pin-toggle-state");e&&(e.textContent=hs?"ON":"OFF")}function ow(s){let e=document.getElementById("landmarks-card"),t=document.getElementById("landmarks-list"),n=document.getElementById("landmarks-count"),i=document.getElementById("landmarks-filter-wrap"),r=document.getElementById("landmarks-filter-input"),a=document.getElementById("btn-toggle-bone-pins");if(!e||!t)return;if(t.innerHTML="",!s||s.system!=="skeletal"){e.style.display="none";return}let l=Sd(s).items||[];if(l.length===0){e.style.display="none";return}e.style.display="block",n&&(n.textContent=l.length===1?"1 repere":`${l.length} reperi`),a&&(hs=q.isIsolated&&fs.length>0,pd(),a.onclick=u=>{u.stopPropagation(),hs=!hs,hs?(u_(s),Be(`Pin 3D attivati su ${s.meta?.name_it||s.id}`)):(Zs(),Be("Pin 3D nascosti")),pd(),ft(25)});let c=(u="")=>{t.innerHTML="";let d=u.trim().toLowerCase(),h=[d];(d==="foro"||d.startsWith("foro "))&&h.push(d.replace(/^foro/,"foram")),d==="fori"&&h.push("foram");let f=d?l.filter(y=>{let g=`${y.name_it||""} ${y.name_la||""} ${y.name_en||""}`.toLowerCase();return h.some(p=>p&&g.includes(p))}):l;if(f.length===0){let y=document.createElement("div");y.className="landmarks-empty",y.textContent="Nessun rilievo corrispondente al filtro.",t.appendChild(y);return}let m=N.activeLandmarkSubpart?.id||null;f.forEach(y=>{let g=m&&y.id===m,p=document.createElement("button");p.type="button",p.className=`landmark-item-btn${g?" active":""}`,p.setAttribute("data-landmark-id",y.id),p.title=`Evidenzia e inquadra ${y.name_it} sul modello 3D`,p.innerHTML=`
        <span class="landmark-btn-icon" aria-hidden="true">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.4 7 11.5 7.3 11.8a1 1 0 0 0 1.4 0C13 21.5 20 15.4 20 10a8 8 0 0 0-8-8Z"/></svg>
        </span>
        <span class="landmark-btn-text">
          <span class="landmark-item-name">${y.name_it}</span>
          ${y.name_la?`<span class="landmark-item-la">${y.name_la}</span>`:""}
        </span>
        <span class="landmark-btn-cta">${g?"Attivo":"Mostra \u2192"}</span>
      `,p.addEventListener("click",v=>{v.stopPropagation(),t.querySelectorAll(".landmark-item-btn").forEach(_=>{_.classList.remove("active");let S=_.querySelector(".landmark-btn-cta");S&&(S.textContent="Mostra \u2192")}),p.classList.add("active");let b=p.querySelector(".landmark-btn-cta");b&&(b.textContent="Attivo"),md(y,s)}),t.appendChild(p)})};i&&r&&(r.value="",l.length>7?(i.style.display="block",r.oninput=()=>c(r.value)):(i.style.display="none",r.oninput=null)),c("")}function md(s,e){if(!s||!e)return;lw(`Repere: ${s.name_it||s.name}`);let t=Sd(e),n=null;if(t&&t.items.length>0){let S=(s.id||"").toLowerCase(),T=nt(s.name_it||""),E=nt(s.name_en||s.name||"");n=t.items.find(x=>x.id.toLowerCase()===S||T&&nt(x.name_it)===T||E&&nt(x.name_en||x.name)===E)}let i=n||s,r=n&&n.contact?n.contact.clone():aw(s,e),a=n&&n.normal&&n.normal.lengthSq()>.01?n.normal.clone().normalize():r.clone().sub(t.center||new I(0,1,0)).normalize(),o=ds(i.name_it||i.name||i.id),l=ds(i.name_la||"");N.activeLandmarkSubpart=i,N.activeLandmarkCoord=r,xd(r,o,t.diag||.25);let c=document.getElementById("landmark-floating-tag");c&&(c.innerHTML=`<span class="tag-pin-dot"></span><span class="tag-pin-label">${o}</span>`,c.style.display="flex");let u=document.getElementById("landmarks-list");u&&u.querySelectorAll(".landmark-item-btn").forEach(S=>{let T=S.getAttribute("data-landmark-id")===i.id;S.classList.toggle("active",T);let E=S.querySelector(".landmark-btn-cta");E&&(E.textContent=T?"Attivo":"Mostra \u2192")}),fs.forEach(S=>{let T=S.subpart&&S.subpart.id===i.id;S.element?.classList.toggle("active",T),S.svgPin?.classList.toggle("active",T)});let d=document.getElementById("panel-title-it"),h=document.getElementById("panel-title-la");d&&(d.textContent=o),h&&(h.textContent=l);let f=document.getElementById("panel-hero-card");if(f){let S=e.system||"skeletal";f.style.backgroundColor=Ys[S]||"#F59E0B",f.style.color=S==="skeletal"||S==="joints"||S==="lymphatic"?"#111114":"#FFFFFF"}let m=i.description||N.structures[i.id]?.description||`${o}${l?` (${l})`:""} \xE8 un punto di repere osseo di: ${e.meta?.name_it||e.id}.`;Bp(m,o,e.system||"skeletal",e.meta?.region||"Corpo Umano");let y=document.getElementById("panel-wiki-card");y&&Nn(y,{nameIt:o,nameLa:l,nameEn:i.name_en||i.name||"",contextHint:"anatomia"}),ps(e,o),document.getElementById("inspection-panel")?.classList.add("open"),document.body.classList.add("panel-open");let g=t.diag||.25,p=Ln.clamp(g*.72,.11,.44),v=_t.position.clone().sub(r).normalize(),b=a.clone();b.lengthSq()<.01?b.copy(v):b.dot(v)>=.35?b.lerp(v,.5).normalize():b.add(new I(0,.14,0)).normalize();let _=r.clone().add(b.multiplyScalar(p));js(r,p,_),Md(),Wa=!0,ft(50),Be(`Repere: ${o}`)}function Ed(){N.landmarkPointer&&(N.landmarkPointer.visible=!1),N.activeLandmarkCoord=null,N.activeLandmarkSubpart=null,sw();let s=document.getElementById("active-landmark-svg-group");s&&(s.style.display="none");let e=document.getElementById("landmark-floating-tag");e&&(e.style.display="none")}function lw(s){if(!Tt||!_t||!Jt)return;let e={desc:s,cameraPos:_t.position.clone(),cameraTarget:Jt.target.clone(),selectedStructId:N.selectedStructure?N.selectedStructure.id:null,activeLandmark:N.activeLandmarkSubpart?{...N.activeLandmarkSubpart}:null,activeLandmarkCoord:N.activeLandmarkCoord?N.activeLandmarkCoord.clone():null,hiddenMeshes:[]};Tt.traverse(t=>{t.isMesh&&!t.visible&&e.hiddenMeshes.push(t)}),N.historyStack.push(e),N.historyStack.length>25&&N.historyStack.shift()}function Xy(){if(!N.historyStack||N.historyStack.length===0){Be("Nessuna azione precedente da annullare");return}let s=N.historyStack.pop(),e=new Set(s.hiddenMeshes);if(Tt.traverse(t=>{t.isMesh&&(t.visible=!e.has(t))}),s.selectedStructId){let t=N.structuresRegistry.get(s.selectedStructId);t&&Ar(t)}else Ee&&Ee.active?Ee.clearSelection():Gi();if(s.activeLandmark&&s.activeLandmarkCoord&&s.selectedStructId){if(N.structuresRegistry.get(s.selectedStructId)){N.activeLandmarkSubpart=s.activeLandmark,N.activeLandmarkCoord=s.activeLandmarkCoord;let n=ds(s.activeLandmark.name_it||s.activeLandmark.name||""),i=document.getElementById("landmark-floating-tag");i&&(i.innerHTML=`<span class="tag-pin-dot"></span><span class="tag-pin-label">${n}</span>`,i.style.display="flex"),xd(s.activeLandmarkCoord,n),Md()}}else Ed();js(s.cameraTarget,s.cameraPos.distanceTo(s.cameraTarget),s.cameraPos),Be(`Indietro: ${s.desc||"Ripristinato stato"}`)}var fs=[];function Zs(){let s=document.getElementById("leader-callouts-container");s&&(s.innerHTML="");let e=document.getElementById("isolated-landmarks-svg-group");if(e)e.innerHTML="";else{let t=document.getElementById("landmarks-svg-overlay");t&&t.querySelectorAll(".landmark-svg-line, .landmark-svg-pin").forEach(n=>n.remove())}fs=[],hs=!1,pd()}function u_(s){if(Zs(),!s||!s.meshes||s.meshes.length===0||s.system!=="skeletal")return;let e=Sd(s);if(!e||!e.items||e.items.length===0)return;let t=e.items,n=12,i=[];if(t.length<=n)i.push(...t);else{let o=[t[0]],l=t.slice(1);for(;o.length<n&&l.length>0;){let c=0,u=-1;for(let d=0;d<l.length;d++){let h=1/0;for(let f=0;f<o.length;f++){let m=l[d].contact.distanceToSquared(o[f].contact);m<h&&(h=m)}h>u&&(u=h,c=d)}o.push(l.splice(c,1)[0])}i.push(...o)}let r=document.getElementById("leader-callouts-container"),a=document.getElementById("isolated-landmarks-svg-group")||document.getElementById("landmarks-svg-overlay");i.forEach(o=>{let l=o.contact,c=o.anchor,u=o.normal,d=o.name_it||o.name,h=null,f=null;a&&(h=document.createElementNS("http://www.w3.org/2000/svg","polyline"),h.setAttribute("class","landmark-svg-line"),a.appendChild(h),f=document.createElementNS("http://www.w3.org/2000/svg","circle"),f.setAttribute("class","landmark-svg-pin"),f.setAttribute("r","4.2"),a.appendChild(f));let m=null;r&&(m=document.createElement("button"),m.type="button",m.className="leader-callout-pill",m.innerHTML=`<span class="callout-dot"></span><span>${d}</span>`,r.appendChild(m));let y=g=>{g.stopPropagation(),md(o,s)};m?.addEventListener("click",y),f?.addEventListener("click",y),fs.push({element:m,svgPin:f,svgLine:h,anchorPoint:c,surfacePoint:l,normal:u,subpart:o})}),hs=fs.length>0,pd(),Wa=!0,Np()}var $y=new Se,cd=!0,Wa=!0,jy=new I,rd=new I,ad=new I,cw=new I(0,1,0);function Np(){if(fs.length===0||!cd&&!Wa)return;let s=window.innerWidth,e=window.innerHeight,t=s*.5,n=e*.5,i=_t.position,a=document.body.classList.contains("panel-open")?Math.max(260,s-404):s-20,o=N.activeLandmarkSubpart?.id||null,l=[];for(let h=0;h<fs.length;h++){let f=fs[h],m=f.surfacePoint,y=f.anchorPoint,g=f.normal||cw,p=o&&f.subpart&&f.subpart.id===o;if(rd.copy(m).project(_t),ad.copy(y).project(_t),rd.z>1||ad.z>1){f.element&&(f.element.style.opacity="0",f.element.style.pointerEvents="none"),f.svgPin&&(f.svgPin.style.display="none"),f.svgLine&&(f.svgLine.style.display="none");continue}let v=rd.x*t+t,b=-(rd.y*n)+n,_=ad.x*t+t,S=-(ad.y*n)+n;jy.subVectors(i,m).normalize();let T=g.dot(jy);if(p){f.element&&(f.element.style.opacity="0",f.element.style.pointerEvents="none"),f.svgLine&&(f.svgLine.style.display="none"),f.svgPin&&(f.svgPin.setAttribute("cx",v.toFixed(1)),f.svgPin.setAttribute("cy",b.toFixed(1)),f.svgPin.style.display="block",f.svgPin.style.opacity="1");continue}if(T<-.05){f.element&&(f.element.style.opacity="0",f.element.style.pointerEvents="none"),f.svgLine&&(f.svgLine.style.display="none"),f.svgPin&&(f.svgPin.setAttribute("cx",v.toFixed(1)),f.svgPin.setAttribute("cy",b.toFixed(1)),f.svgPin.style.display="block",f.svgPin.style.opacity="0.28");continue}let E=f.element&&f.element.offsetWidth||120,x=_>=v&&v+28+E<a,w=x?Ln.clamp(Math.max(_,v+24),76,a-E):Ln.clamp(Math.min(_-E,v-24-E),76,Math.max(76,a-E)),A=Ln.clamp(S,76,e-126);l.push({item:f,x0:v,y0:b,tx:w,ty:A,pillW:E,sideRight:x,dot:T})}let c=document.getElementById("landmark-floating-tag"),u=c&&c.style.display!=="none"?c.getBoundingClientRect():null,d=h=>{h.sort((m,y)=>m.ty-y.ty);let f=30;for(let m=0;m<h.length;m++){if(u&&u.width>0){let y=!(h[m].tx+h[m].pillW<u.left-6||h[m].tx>u.right+6),g=(u.top+u.bottom)*.5;y&&Math.abs(h[m].ty-g)<28&&(h[m].ty=h[m].ty>=g?u.bottom+18:u.top-18)}m>0&&h[m].ty-h[m-1].ty<f&&(h[m].ty=Math.min(e-120,h[m-1].ty+f))}};d(l.filter(h=>h.sideRight)),d(l.filter(h=>!h.sideRight));for(let h=0;h<l.length;h++){let{item:f,x0:m,y0:y,tx:g,ty:p,pillW:v,sideRight:b,dot:_}=l[h],S=b?g:g+v,T=m+(b?14:-14),E=_<.15?"0.68":"1";f.svgLine&&(f.svgLine.setAttribute("points",`${m.toFixed(1)},${y.toFixed(1)} ${T.toFixed(1)},${p.toFixed(1)} ${S.toFixed(1)},${p.toFixed(1)}`),f.svgLine.style.display="block",f.svgLine.style.opacity=E),f.svgPin&&(f.svgPin.setAttribute("cx",m.toFixed(1)),f.svgPin.setAttribute("cy",y.toFixed(1)),f.svgPin.style.display="block",f.svgPin.style.opacity=E),f.element&&(f.element.style.transform=`translate3d(${g.toFixed(1)}px, ${p.toFixed(1)}px, 0) translateY(-50%)`,f.element.style.opacity=E,f.element.style.pointerEvents="auto")}}function Yy(){if(!q.selectedStructure&&!q.selectedMesh){Be("Seleziona prima una struttura per isolarla");return}let s=q.selectedStructure;if(q.isIsolated=!q.isIsolated,N.isolatedStructure=q.isIsolated?s:null,q.isIsolated){let n=document.getElementById("isolated-overlays-box");n&&(n.style.display="block")}else{q.isolatedOrgan=null,q.isolatedOrganMeshes=null;for(let i in N.isolatedOverlays)N.isolatedOverlays[i]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(i=>i.classList.remove("active"));let n=document.getElementById("isolated-overlays-box");n&&(n.style.display="none")}let e=document.getElementById("btn-action-isolate");if(e){e.classList.toggle("active",q.isIsolated);let n=s&&(s.system||s.meta?.system)||"skeletal";q.isIsolated?(e.style.backgroundColor=Ys[n]||"#3B82F6",e.style.color=n==="skeletal"||n==="joints"||n==="lymphatic"?"#111114":"#FFFFFF"):(e.style.backgroundColor="",e.style.color="")}q.isIsolated&&s?(Ir(),u_(s)):Zs(),Bt(),ft(35);let t=N.currentLanguage==="en";Be(q.isIsolated?t?`Isolated: ${s?.meta?.name_en||s?.id}`:`Isolato: ${s?.meta?.name_it||s?.id}`:"Isolamento disattivato")}function uw(){q.selectedStructure&&(q.selectedStructure.meshes.forEach(s=>N.hiddenMeshes.add(s)),Be(`Nascosto: ${q.selectedStructure.meta?.name_it||q.selectedStructure.id}`),Gi())}function dw(){if(!q.selectedStructure&&!q.selectedMesh){Be("Seleziona prima una struttura per la modalit\xE0 Ghost");return}q.isStructureGhost=!q.isStructureGhost,N.isGhostMode=q.isStructureGhost;let s=document.getElementById("btn-action-ghost");if(s){s.classList.toggle("active",q.isStructureGhost);let e=q.selectedStructure,t=e&&(e.system||e.meta?.system)||"skeletal";q.isStructureGhost?(s.style.backgroundColor=Ys[t]||"#3B82F6",s.style.color=t==="skeletal"||t==="joints"||t==="lymphatic"?"#111114":"#FFFFFF"):(s.style.backgroundColor="",s.style.color="")}Bt(),Be(q.isStructureGhost?"Modalit\xE0 Ghost: resto della scena trasparente (14%)":"Modalit\xE0 Ghost disattivata")}function Zy(s){let e=s.material.transparent&&s.material.opacity<.5;yd(s,e?1:.2)}function Ir(){if(!N.selectedStructure||N.selectedStructure.meshes.length===0)return;let s=new ke;N.selectedStructure.meshes.forEach(i=>s.expandByObject(i));let e=new I;s.getCenter(e);let t=s.getSize(new I),n=Math.max(t.x,t.y,t.z);js(e,Math.max(n*2.5,.4))}function hw(){N.originInsertionViewActive=!N.originInsertionViewActive,document.getElementById("btn-origin-insertion-mode")?.classList.toggle("active",N.originInsertionViewActive),N.originInsertionViewActive?N.selectedStructure&&N.selectedStructure.system==="muscular"?vd(N.selectedStructure):(Gn.skeletal.visible=!0,Gn.joints.visible=!0,Gn.insertions.visible=!0,Gn.insertions.traverse(e=>{e.isMesh&&(e.visible=!0)}),h_("muscular",.25),Be("Tocca un muscolo per isolarlo sullo scheletro con Origini e Inserzioni!",3500)):(ll(),Be("Visualizzazione standard"))}function Ga(s){let e=new I(0,1.1,0),t=new I;switch(s){case"anterior":t.set(0,1.1,2.3);break;case"posterior":t.set(0,1.1,-2.3);break;case"lateral-r":t.set(2.3,1.1,0);break;case"lateral-l":t.set(-2.3,1.1,0);break;case"superior":t.set(0,2.8,.4);break;default:t.set(0,1.1,2.3),ll();break}js(e,t.distanceTo(e),t)}var fw={head_neck:"head_neck",head:"head_neck",neck:"head_neck",thorax:"thorax",abdomen_pelvis:"abdomen_pelvis",abdomen:"abdomen_pelvis",pelvis:"abdomen_pelvis",upper_limb:"upper_limb","upper limb":"upper_limb",lower_limb:"lower_limb","lower limb":"lower_limb"},d_={head_neck:{label:"Testa e Collo",center:new I(0,1.54,.01),distance:.58,camOffset:new I(.08,.04,.58)},thorax:{label:"Torace & Mediastino",center:new I(0,1.25,.01),distance:.72,camOffset:new I(.08,.06,.72)},abdomen_pelvis:{label:"Addome & Pelvi",center:new I(0,.96,.01),distance:.74,camOffset:new I(.08,.05,.74)},upper_limb:{label:"Arto Superiore",center:new I(.24,1.12,.02),distance:.98,camOffset:new I(.18,.08,.96)},lower_limb:{label:"Arto Inferiore",center:new I(0,.48,.02),distance:1.22,camOffset:new I(.12,.08,1.2)}};function pw(s){if(!s||!s.geometry)return null;if(s.userData&&s.userData._cachedWorldBounds)return s.userData._cachedWorldBounds;s.updateWorldMatrix(!0,!1),s.geometry.boundingBox||s.geometry.computeBoundingBox();let e=new ke().copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),t=new I;e.getCenter(t);let n={box:e,center:t};return s.userData&&(s.userData._cachedWorldBounds=n),n}function mw(s,e){let t=pw(s);if(!t)return!1;let{box:n,center:i}=t,r=Math.abs(i.x),a=((s.userData?.canonicalName||s.name||"")+" "+(s.userData?.meta?.region||"")).toLowerCase();return e==="head_neck"?r>.16?!1:i.y>=1.37||n.max.y>=1.44&&n.min.y>=1.28:e==="thorax"?r>.215||/(humerus|radius|ulna|carpal|metacarpal|phalan|biceps brachii|triceps|brachialis|deltoid|forearm)/i.test(a)?!1:i.y>=1.07&&i.y<=1.45||n.min.y<=1.38&&n.max.y>=1.12&&r<=.19&&n.max.y<=1.48&&n.min.y>=.98:e==="abdomen_pelvis"?r>.215||/(humerus|radius|ulna|carpal|metacarpal|phalan|femur|patella|tibia|fibula|forearm|hand|wrist)/i.test(a)?!1:i.y>=.74&&i.y<=1.18||n.min.y<=1.1&&n.max.y>=.8&&r<=.18&&n.min.y>=.68&&n.max.y<=1.24:e==="upper_limb"?/(clavicle|scapula|humerus|radius|ulna|carpal|metacarpal|phalanx.*hand|finger of hand|deltoid|biceps brachii|triceps|coracobrachialis|brachialis|brachioradialis|pronator|supinator|flexor carpi|extensor carpi|flexor digitorum|extensor digitorum|supraspinatus|infraspinatus|subscapularis|teres major|teres minor|axillary|brachial|radial artery|ulnar artery|cephalic vein|basilic vein|median nerve|ulnar nerve|radial nerve|musculocutaneous|shoulder|elbow|wrist)/i.test(a)?i.y>=.58&&i.y<=1.48:r>=.155&&i.y>=.6&&i.y<=1.46:e==="lower_limb"?/(hand|carpal|metacarpal|radius|ulna|humerus|forearm|wrist)/i.test(a)?!1:/(femur|patella|tibia|fibula|talus|calcaneus|tarsal|metatarsal|phalanx.*foot|hip bone|glute|quadriceps|rectus femoris|vastus|biceps femoris|semitendinosus|semimembranosus|sartorius|gracilis|adductor|pectineus|piriformis|obturator|iliopsoas|gastrocnemius|soleus|tibialis|fibularis|perone|poplite|femoral|sciatic|saphenous|knee|ankle|hip joint)/i.test(a)?i.y<=1.04:i.y<=.92&&(i.y<=.72||r<=.21):!0}function Dp(){let s=document.getElementById("region-isolation-banner"),e=document.getElementById("region-isolation-label");if(s)if(N.isolatedRegion&&!(Ee&&Ee.active)&&!(yt&&yt.active)){let t=d_[N.isolatedRegion];e&&(e.textContent=t?t.label:N.isolatedRegion),s.style.display="inline-flex"}else s.style.display="none"}function bp(s=!0){N.isolatedRegion&&(N.isolatedRegion=null,N.currentRegion="all",Dp(),Bt(),Ga("anterior"),s&&Be("Vista Corpo Intero ripristinata"))}function gd(s){let e=(s||"").toString().trim().toLowerCase();if(!e||e==="all"){bp(!1),Ga("anterior");return}Ee&&Ee.active&&Ee.exit(),yt&&yt.active&&yt.exit(),Gi(!0);let t=fw[e]||e,n=d_[t];if(!n){Ga("anterior");return}N.currentRegion=t,N.isolatedRegion=t,Dp(),Bt();let i=n.center.clone().add(n.camOffset);js(n.center,n.distance,i),Be(`Distretto isolato: ${n.label}`)}function js(s,e=1,t=null){let n=_t.position.clone(),i=Jt.target.clone(),r;if(t)r=t;else{let c=_t.position.clone().sub(Jt.target).normalize();r=s.clone().add(c.multiplyScalar(e))}let a=600,o=performance.now();Tp=!0,ft(60);function l(c){let u=c-o,d=Math.min(u/a,1),h=1-Math.pow(1-d,3);_t.position.lerpVectors(n,r,h),Jt.target.lerpVectors(i,s,h),Jt.update(),ft(5),d<1?requestAnimationFrame(l):(Tp=!1,ft(15))}requestAnimationFrame(l)}function ll(){N.isolatedRegion=null,N.currentRegion="all",Dp(),q.systemStates.skeletal="100%",q.systemStates.muscular="100%",q.systemStates.cardiovascular="100%",q.systemStates.nervous="100%",q.systemStates.visceral="100%",zi.skeletal=0,zi.joints=0,zi.muscular=0,zi.cardiovascular=0,zi.nervous=0,zi.visceral=0,zi.lymphatic=0;for(let f in N.systems)N.systems[f]&&(N.systems[f].visible=f!=="fascia"&&f!=="insertions"&&f!=="lymphatic",N.systems[f].opacity=1);document.querySelectorAll("#quick-systems-dock .bento-dock-btn").forEach(f=>{let m=f.getAttribute("data-sys");if(!m)return;f.classList.remove("state-ghost","state-hidden"),f.classList.add("state-100");let y=f.querySelector(".dock-state-badge");y&&(y.textContent=wr.has(m)?"ON":"...")}),N.hiddenMeshes.clear(),q.showFascia=!1,q.showOriginsInsertions=!1,q.showLymphatic=!1,N.toggles.fascia=!1,N.toggles.originsInsertions=!1,N.toggles.lymphatic=!1,N.originInsertionViewActive=!1;let s=document.getElementById("btn-quick-toggle-fascia");if(s){s.classList.remove("active");let f=s.querySelector(".toggle-state");f&&(f.textContent="OFF")}let e=document.getElementById("btn-quick-toggle-oi");if(e){e.classList.remove("active");let f=e.querySelector(".toggle-state");f&&(f.textContent="OFF")}let t=document.getElementById("btn-quick-toggle-lymphatic");if(t){t.classList.remove("active");let f=t.querySelector(".toggle-state");f&&(f.textContent="OFF")}let n=document.getElementById("btn-drawer-toggle-fascia");if(n){n.classList.remove("active");let f=n.querySelector(".toggle-status");f&&(f.textContent="Nascoste (OFF)")}let i=document.getElementById("btn-drawer-toggle-oi");if(i){i.classList.remove("active");let f=i.querySelector(".toggle-status");f&&(f.textContent="Nascoste (OFF)")}let r=document.getElementById("btn-drawer-toggle-lymphatic");if(r){r.classList.remove("active");let f=r.querySelector(".toggle-status");f&&(f.textContent="Nascosto (OFF)")}document.getElementById("btn-origin-insertion-mode")?.classList.remove("active"),q.isMuscleOIMode=!1,q.targetMuscleStruct=null,q.targetMuscleMeshes=null,q.currentOriginObjNames=null,q.currentInsertionObjNames=null,q.isIsolated=!1,q.isStructureGhost=!1,q.selectedMesh=null,q.selectedStructure=null,q.isolatedOrgan=null,q.isolatedOrganMeshes=null,N.isolatedStructure=null,N.isGhostMode=!1;for(let f in N.isolatedOverlays)N.isolatedOverlays[f]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(f=>f.classList.remove("active"));let a=document.getElementById("organ-isolation-box");a&&(a.style.display="none");let o=document.getElementById("isolated-overlays-box");o&&(o.style.display="none");let l=document.getElementById("btn-exit-muscle-insertions");l&&(l.style.display="none"),Zs(),Ed(),xd(null),N.selectedMeshClones.forEach((f,m)=>{let y=N.meshSharedBaseMaterial.get(m);y&&(m.material=y),f.dispose()}),N.selectedMeshClones.clear(),document.getElementById("inspection-panel")?.classList.remove("open"),document.body.classList.remove("panel-open"),ps(null),cl(null);let c=document.getElementById("btn-action-isolate");c&&(c.classList.remove("active"),c.style.backgroundColor="",c.style.color="");let u=document.getElementById("btn-action-ghost");u&&(u.classList.remove("active"),u.style.backgroundColor="",u.style.color=""),q.currentLayer=6,N.currentLayer=6;let d=document.getElementById("layer-step-num"),h=document.getElementById("layer-step-name");d&&(d.textContent="Strato 6/6"),h&&(h.textContent=Qy[6]?.name||"Tutto"),document.querySelectorAll(".layer-card").forEach(f=>{let m=parseInt(f.getAttribute("data-level"),10);f.classList.toggle("active",m===6)}),a_(),document.querySelectorAll(".cam-btn").forEach(f=>f.classList.remove("active")),document.querySelector('.cam-btn[data-cam="anterior"]')?.classList.add("active"),Ga("anterior"),Bt(),bd(),ft(35),Be("Visualizzazione anatomica ripristinata (Reset 100%)")}function h_(s,e){let t=Gn[s];t&&t.traverse(n=>{n.isMesh&&yd(n,e)})}function yd(s,e){s.material&&(e>=.99?(s.material.transparent=!1,s.material.opacity=1):(s.material.transparent=!0,s.material.opacity=e))}function gw(){let s=document.getElementById("global-search-input"),e=document.getElementById("search-results-dropdown"),t=document.getElementById("search-clear-btn");if(!s||!e)return;let n=null;s.addEventListener("input",()=>{clearTimeout(n);let i=s.value.trim().toLowerCase();if(t&&(t.style.display=i?"block":"none"),i.length<2){e.style.display="none";return}n=setTimeout(()=>{xw(i)},120)}),t?.addEventListener("click",()=>{s.value="",t.style.display="none",e.style.display="none"}),document.addEventListener("pointerdown",i=>{!i.target.closest(".search-container")&&!i.target.closest(".search-container-center")&&(e.style.display="none")})}var yw=["femur","tibia","fibula","patella","humerus","radius","ulna","clavicle","scapula","sternum","rib","vertebra","sacrum","coccyx","pelvis","ilium","ischium","pubis","calcaneus","talus","mandible","maxilla","frontal","parietal","temporal","occipital","sphenoid","ethmoid","zygomatic","nasal","lacrimal","hyoid","biceps","triceps","deltoid","pectoralis","rectus","trapezius","latissimus","gluteus","gastrocnemius","soleus","quadriceps","heart","aorta","caval","carotid","jugular","pulmonary","brain","cerebellum","spinal cord","optic","sciatic","vagus","liver","stomach","lung","kidney","spleen","pancreas","bladder","colon","femore","omero","costa","scapola","clavicola","mandibola","rotula","bacino"];function gp(s){if(!s)return null;let e=s.replace(/\.[a-z]$/i,"").toLowerCase();for(let t of yw)if(e.includes(t))return t;return null}function _w(s,e,t,n,i){let r=document.getElementById("inspection-panel");if(!r)return;document.getElementById("panel-title-it").textContent=s,document.getElementById("panel-title-la").textContent=e||"",document.getElementById("panel-badge-system").textContent=N.systems[t]?.label||t,document.getElementById("panel-badge-region").textContent=n||"Corpo Umano";let a=document.getElementById("bento-hero-card");a&&(a.style.backgroundColor=Ys[t]||"#FFFFFF",a.style.color=t==="muscular"||t==="cardiovascular"||t==="nervous"?"#FFFFFF":"#141416");let o=document.getElementById("muscle-attachment-card");o&&(o.style.display="none");let l=document.getElementById("landmarks-card");l&&(l.style.display="none");let c=document.getElementById("hollow-organ-controls");c&&(c.style.display="none");let u=i||`Struttura anatomica: ${s}. Appartiene al sistema ${N.systems[t]?.label||t} nel distretto di ${n||"Corpo Umano"}.`;Bp(u,s,t,n||"Corpo Umano");let d=document.getElementById("panel-wiki-card");d&&Nn(d,{nameIt:s,nameLa:e||"",nameEn:e||s,contextHint:"anatomia"}),ps({id:s,system:t,meta:{name_it:s,region:n||"Corpo Umano"}}),r.classList.add("open"),document.body.classList.add("panel-open")}function Sp(s,e){if(!e)return!1;if(e.system==="insertions")return!0;let t=(s||"").toLowerCase(),n=(e.name_it||"").toLowerCase(),i=(e.name_en||"").toLowerCase(),r=(e.category||"").toLowerCase();if(r.includes("origin")||r.includes("insertion")||t.includes(".or")||t.includes(".ol")||t.includes(".ir")||t.includes(".il")||t.includes(".er")||t.includes(".el")||n.includes("origine del muscolo")||n.includes("inserzione del muscolo")||n.startsWith("origine ")||n.startsWith("inserzione ")||i.includes("origin of")||i.includes("insertion of"))return!0;let a=N.structuresRegistry.get(s);return!!(a&&a.meshes&&a.meshes.some(o=>o.userData?.isOriginInsertion))}function xw(s){let e=document.getElementById("search-results-dropdown"),t=s.trim().toLowerCase();if(t.length<1){e.style.display="none";return}let n=[];Qo.forEach(a=>{`${a.name_it} ${a.name_la} ${a.type}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_SUTURE:${a.id}`,name_it:a.name_it,name_la:a.name_la,system:"skull_suture",region:"Studio Cranio",sutureId:a.id,sutureType:a.type},score:a.name_it.toLowerCase().startsWith(t)?145:132,isOI:!1})}),el.forEach(a=>{`${a.name_it} ${a.subtitle}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_POINT:${a.id}`,name_it:a.name_it,name_la:a.subtitle,system:"skull_point",region:"Studio Cranio",pointId:a.id},score:a.name_it.toLowerCase().startsWith(t)?142:128,isOI:!1})}),Ju.forEach(a=>{`${a.name_it} ${a.name_la} ${a.structures.join(" ")}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_FORAMEN:${a.id}`,name_it:a.name_it,name_la:a.name_la,system:"skull_foramen",region:a.fossa},score:a.name_it.toLowerCase().includes(t)?144:126,isOI:!1})}),Da.forEach(a=>{`${a.num} ${a.name_it} ${a.name_la}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_NERVE:${a.id}`,name_it:`${a.num} \xB7 ${a.name_it}`,name_la:a.name_la,system:"skull_nerve",region:"Nervi Cranici I\u2013XII"},score:a.name_it.toLowerCase().includes(t)?143:124,isOI:!1})});for(let a in N.structures){let o=N.structures[a],l=(o.name_it||"").toLowerCase(),c=(o.name_la||"").toLowerCase(),u=(o.name_en||"").toLowerCase(),d=a.toLowerCase(),h=0;if(l===t?h=100:l.startsWith(t)?h=80:l.includes(" "+t)?h=70:l.includes(t)?h=50:c===t?h=45:c.startsWith(t)?h=40:c.includes(t)?h=30:d.includes(t)?h=25:u.includes(t)&&(h=20),h>0){let f=Sp(a,o);(N.structuresRegistry.has(a)||N.structuresRegistry.has(a.replace(/\.[a-z]$/i,"")))&&(h+=10),(o.isLandmark||o.contact)&&(h+=5),f?h-=55:h+=30,n.push({item:o,score:h,isOI:f})}}n.sort((a,o)=>o.score-a.score);let i=new Set,r=[];for(let a of n){let o=a.item,l=o.name_it||o.name;if(!i.has(l)&&(i.add(l),r.push(o),r.length>=45))break}if(r.length===0){e.innerHTML=`<div class="search-item" style="color:rgba(255,255,255,0.5)">Nessuna struttura trovata per "${s}"</div>`,e.style.display="block";return}e.innerHTML=r.map(a=>{let o=N.structuresRegistry.has(a.name)||N.structuresRegistry.has(a.name.replace(/\.[a-z]$/i,"")),l=a.isLandmark||!!a.contact,c=Sp(a.name,a),u="";a.system==="skull_suture"?u='<span class="badge" style="background:rgba(245,158,11,0.22); color:#FBBF24; font-size:10px; border:1px solid rgba(245,158,11,0.45); font-weight:700;">Sutura Cranio</span>':a.system==="skull_point"?u='<span class="badge" style="background:rgba(245,158,11,0.22); color:#FDE68A; font-size:10px; border:1px solid rgba(245,158,11,0.45); font-weight:700;">Punto Cranico</span>':a.system==="skull_foramen"?u='<span class="badge" style="background:rgba(56,189,248,0.22); color:#7DD3FC; font-size:10px; border:1px solid rgba(56,189,248,0.45); font-weight:700;">Foro Base</span>':a.system==="skull_nerve"?u='<span class="badge" style="background:rgba(250,204,21,0.22); color:#FDE047; font-size:10px; border:1px solid rgba(250,204,21,0.45); font-weight:700;">Nervo I\u2013XII</span>':c?u='<span class="badge badge-oi" style="background:rgba(239,68,68,0.22); color:#F87171; font-size:10px; border:1px solid rgba(239,68,68,0.45); font-weight:700;">[Origine/Inserzione]</span>':o?u='<span class="badge" style="background:rgba(0,229,255,0.18); color:#00e5ff; font-size:10px; border:1px solid rgba(0,229,255,0.35);">3D</span>':l&&(u='<span class="badge" style="background:rgba(255,215,0,0.18); color:#ffd700; font-size:10px; border:1px solid rgba(255,215,0,0.35);">Repere 3D</span>');let d=a.system==="skull_suture"?a.sutureType||"Sutura":a.system==="skull_point"?"Craniometria":c?"Origini / Inserzioni":N.systems[a.system]?.label||a.system;return`
      <div class="search-item ${c?"is-oi-result":""}" data-canonical="${a.name}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div class="search-item-it">${a.name_it||a.name}</div>
          ${u}
        </div>
        <div class="search-item-la">${a.name_la||a.name_en||""}</div>
        <div class="search-item-meta">
          <span class="badge badge-system">${d}</span>
          <span class="badge badge-region">${a.region||"Corpo Umano"}</span>
        </div>
      </div>
    `}).join(""),e.querySelectorAll(".search-item").forEach(a=>{let o=l=>{l.preventDefault(),l.stopPropagation();let c=a.getAttribute("data-canonical");e.style.display="none";let u=document.getElementById("global-search-input");u&&u.blur(),_d(c)};a.addEventListener("pointerdown",o),a.addEventListener("click",o)}),e.style.display="block"}function _d(s){if(!s)return;if(s.startsWith("SKULL_SUTURE:")){let a=s.slice(13);yt?.active&&yt.exit(),Ee&&(Ee.enter(),Ee.setTab("sutures"),Ee.selectSuture(a));return}if(s.startsWith("SKULL_POINT:")){let a=s.slice(12);yt?.active&&yt.exit(),Ee&&(Ee.enter(),Ee.setTab("points"),Ee.selectCraniometricPoint(a));return}if(s.startsWith("SKULL_FORAMEN:")){let a=s.slice(14);yt?.active&&yt.exit(),Ee&&(Ee.enter(),Ee.foraminaSubMode="foramina",Ee.setTab("foramina"),Ee.selectForamen(a));return}if(s.startsWith("SKULL_NERVE:")){let a=s.slice(12);yt?.active&&yt.exit(),Ee&&(Ee.enter(),Ee.foraminaSubMode="nerves",Ee.setTab("foramina"),Ee.selectCranialNerve(a));return}if(yt?.active&&yt.exit(),Ee&&Ee.active){let a=Mr.find(o=>o.meshes.includes(s));if(a){Ee.setTab("bones"),Ee.selectBone(a.id);return}Ee.exit()}let e=s.trim().toLowerCase(),t=N.structures[s]||{};if(t.isLandmark||t.parentBone){let a=(t.parentBone||"").toLowerCase().replace(/_/g," ").trim(),o=null,l=e.includes("sinistr")||e.endsWith(".l")||t.name_it&&t.name_it.toLowerCase().includes("sinistr"),c=e.includes("destr")||e.endsWith(".r")||t.name_it&&t.name_it.toLowerCase().includes("destr");for(let[u,d]of N.structuresRegistry.entries()){let h=u.toLowerCase().replace(/_/g," "),f=(d.meta?.name_it||"").toLowerCase();if(h.includes(a)||a.includes(h.replace(/\.[lr]$/i,""))||a.includes("femur")&&h.includes("femur")||a.includes("tibia")&&h.includes("tibia")||a.includes("fibula")&&h.includes("fibula")||a.includes("humerus")&&h.includes("humerus")||a.includes("radius")&&h.includes("radius")||a.includes("ulna")&&h.includes("ulna")||a.includes("scapula")&&h.includes("scapula")||a.includes("clavicle")&&h.includes("clavicle")||a.includes("rib")&&h.includes("rib")||a.includes("hip")&&(h.includes("hip")||h.includes("pelvis")||h.includes("ilium")||h.includes("ischium")||h.includes("pubis"))||a.includes("mandible")&&h.includes("mandible")||a.includes("atlas")&&h.includes("atlas")||a.includes("occipital")&&h.includes("occipital")||a.includes("temporal")&&h.includes("temporal")||a.includes("sphenoid")&&h.includes("sphenoid")||a.includes("parietal")&&h.includes("parietal")||a.includes("frontal")&&h.includes("frontal"))if(l&&(h.endsWith(".l")||d.meta?.side==="left")){o=d;break}else if(c&&(h.endsWith(".r")||d.meta?.side==="right")){o=d;break}else o||(o=d)}if(o){N.systems.skeletal.visible=!0,Gn.skeletal&&(Gn.skeletal.visible=!0);let u=document.querySelector('#quick-systems-dock .system-pill[data-sys="skeletal"]');u&&(u.classList.remove("inactive"),u.classList.add("active")),o.meshes.forEach(d=>d.visible=!0),Ar(o,t.name_it||s,t.description),md({id:s,name:t.base||t.name||s,name_it:t.name_it||s,name_la:t.name_la||t.name_en||"",description:t.description||"",contact:t.contact,anchor:t.anchor},o),Be(`Indicato repere 3D: ${t.name_it||s}`);return}}let n=N.structuresRegistry.get(s);if(!n){let a=s.replace(/\.[a-z]$/i,"");n=N.structuresRegistry.get(a)||N.structuresRegistry.get(a+".r")||N.structuresRegistry.get(a+".l")}if(!n&&N.structureLookup.has(e)){let a=N.structureLookup.get(e);n=N.structuresRegistry.get(a)}if(!n)for(let[a,o]of N.structuresRegistry.entries()){let l=a.toLowerCase(),c=(o.meta?.name_it||"").toLowerCase(),u=(o.meta?.name_la||"").toLowerCase();if(l===e||c===e||u===e||l.includes(e)||c.includes(e)||u.includes(e)){n=o;break}}let i=null,r=null;if(!n){let a=gp(s)||gp(t.name_it)||gp(t.name_la);if(a){for(let[o,l]of N.structuresRegistry.entries())if(o.toLowerCase().includes(a)){n=l,i=t.name_it||s,r=t.description||`Punto di repere / componente di: ${l.meta?.name_it||l.id}.`;break}}}if(n&&n.meshes.length>0){if(Sp(n.id,n.meta)){q.showOriginsInsertions=!0,N.toggles.originsInsertions=!0;let o=document.getElementById("btn-quick-toggle-oi");if(o){o.classList.add("active");let l=o.querySelector(".toggle-state");l&&(l.textContent="ON")}}else if(n.system==="fascia"||n.meta&&n.meta.isFascia){q.showFascia=!0,N.toggles.fascia=!0;let o=document.getElementById("btn-quick-toggle-fascia");if(o){o.classList.add("active");let l=o.querySelector(".toggle-state");l&&(l.textContent="ON")}}else if(n.system==="lymphatic"||n.meta&&n.meta.system==="lymphatic"){q.showLymphatic=!0,N.toggles.lymphatic=!0;let o=document.getElementById("btn-quick-toggle-lymphatic");if(o){o.classList.add("active");let l=o.querySelector(".toggle-state");l&&(l.textContent="ON")}}else{let o=n.system||n.meta?.system;if(o&&q.systemStates[o]==="OFF"){q.systemStates[o]="100%",zi[o]=0;let l=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${o}"]`);if(l){l.classList.remove("state-hidden","state-ghost"),l.classList.add("state-100");let c=l.querySelector(".dock-state-badge");c&&(c.textContent="100%")}}}N.originInsertionViewActive&&n.system==="muscular"?vd(n):(Ar(n,i,r),s!==n.id&&(i||t.name_it)?md({id:s,name_it:t.name_it||s,name_la:t.name_la||t.name_en||"",description:t.description||"",contact:t.contact,anchor:t.anchor},n):Ir()),Be(i?`Indicato con freccia: ${i}`:`Evidenziato: ${n.meta?.name_it||n.id}`);return}_w(t.name_it||s,t.name_la||t.name_en||"",t.system||"skeletal",t.region||"Corpo Umano",t.description),Be(`Scheda teorica: ${t.name_it||s}`)}function vw(){let s=document.getElementById("catalog-list");if(!s)return;let e=Object.values(N.structures).slice(0,100);s.innerHTML=e.map(t=>`
    <div class="search-item" data-canonical="${t.name}">
      <div class="search-item-it">${t.name_it}</div>
      <div class="search-item-la">${t.name_la}</div>
    </div>
  `).join(""),s.querySelectorAll(".search-item").forEach(t=>{let n=i=>{i.preventDefault();let r=t.getAttribute("data-canonical");_d(r)};t.addEventListener("pointerdown",n),t.addEventListener("click",n)})}var yp=performance.now(),_p=0,$s=null,ud=!0,Mp=12,dd=0,Ep=!1,Tp=!1,ci=localStorage.getItem("vesalio_eco_mode")==="1",wp=ci?30:60,f_=1e3/wp,Ky=0;function ft(s=20){dd=0,Mp<s&&(Mp=s),ud=!0,Ep=!1}function bw(){let s=document.getElementById("perf-hud");s&&(ci&&s.classList.add("eco-active"),s.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),ci=!ci,wp=ci?30:60,f_=1e3/wp,localStorage.setItem("vesalio_eco_mode",ci?"1":"0"),s.classList.toggle("eco-active",ci),ft(30),Be(ci?"\u{1F331} Risparmio Energetico Attivato (30 FPS, Minimo Consumo Batteria)":"\u26A1 Prestazioni Elevate Attivate (60 FPS, Massima Fluidit\xE0)",3e3)}))}function Sw(s){if(_p++,s-yp>=500){if($s||($s=document.getElementById("perf-hud")),$s&&dn&&dn.info){let e=Math.round(_p*1e3/(s-yp)),t=dn.info.render.calls,n=dn.info.render.triangles,i=n>=1e6?`${(n/1e6).toFixed(1)}M`:n>=1e3?`${Math.round(n/1e3)}k`:n;$s.innerHTML=`FPS: ${e} | Calls: ${t} | Triangoli: ${i} | ${ci?"\u{1F331} Eco 30":"\u26A1 60FPS"}`}_p=0,yp=s}}function p_(s){if(requestAnimationFrame(p_),Ep&&!ud)return;let e=s||performance.now();if(e-Ky<f_-1)return;Ky=e;let n=Jt.update();cd=!_t.matrixWorld.equals($y),cd&&$y.copy(_t.matrixWorld),n||cd||Tp||ud?(dd=0,ud=!1):dd++,N.activeLandmarkCoord&&Md(),Ee&&Ee.active&&Ee.updateFloatingTags(),Np(),Wa=!1,dn.render(Tt,_t),Sw(e),dd>Mp&&(Ep=!0,$s||($s=document.getElementById("perf-hud")),$s&&($s.innerHTML=`<span style="color:#10B981;font-weight:700;">\u26A1 GPU a Riposo (0 FPS)</span> | ${ci?"Eco 30":"60 FPS"} | Clicca per Eco`))}var m_="vesalio_tutorial_seen_v1",Hi=0;function hd(){let s=document.querySelectorAll("#onboarding-modal .onboarding-slide"),e=document.querySelectorAll("#onboarding-dots .dot"),t=s.length;s.forEach((o,l)=>o.classList.toggle("active",l===Hi)),e.forEach((o,l)=>o.classList.toggle("active",l===Hi));let n=document.getElementById("btn-tutorial-prev"),i=document.getElementById("btn-tutorial-next"),r=document.getElementById("btn-tutorial-go-skull");n&&(n.style.display=Hi>0?"inline-flex":"none");let a=Hi>=t-1;i&&(i.textContent=a?"Inizia ad Esplorare":"Avanti"),r&&(r.style.display=a?"inline-flex":"none")}function g_(){let s=document.getElementById("onboarding-modal");s&&(Hi=0,hd(),s.style.display="flex")}function rl(s=!0){let e=document.getElementById("onboarding-modal");if(e&&(e.style.display="none"),s)try{localStorage.setItem(m_,"1")}catch{}}function Mw(){let s=!1;try{s=localStorage.getItem(m_)==="1"}catch{}s||g_()}function Ew(){let s=document.getElementById("onboarding-modal");s&&(document.getElementById("btn-open-tutorial")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),g_()}),document.getElementById("btn-tutorial-skip")?.addEventListener("click",()=>{rl(!0)}),document.getElementById("btn-tutorial-prev")?.addEventListener("click",()=>{Hi>0&&(Hi--,hd())}),document.getElementById("btn-tutorial-next")?.addEventListener("click",()=>{let e=document.querySelectorAll("#onboarding-modal .onboarding-slide").length;Hi<e-1?(Hi++,hd()):rl(!0)}),document.getElementById("btn-tutorial-go-skull")?.addEventListener("click",()=>{rl(!0),Ee?.enter()}),document.querySelectorAll("#onboarding-dots .dot").forEach(e=>{e.addEventListener("click",()=>{Hi=parseInt(e.getAttribute("data-dot"),10)||0,hd()})}),s.addEventListener("click",e=>{e.target===s&&rl(!0)}))}var sl=null;function Tw(){let s=document.getElementById("btn-pwa-install"),e=document.getElementById("btn-pwa-offline-all"),t=document.getElementById("pwa-status-text");"serviceWorker"in navigator&&(window.location.protocol==="https:"||window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")&&(navigator.serviceWorker.register("./sw.js").then(()=>{t&&(t.textContent="Modalit\xE0 offline pronta: i modelli visitati vengono salvati in cache.")}).catch(n=>{console.warn("[KORP3D PWA] SW non registrato:",n)}),navigator.serviceWorker.addEventListener("message",n=>{if(n.data?.type==="OFFLINE_PROGRESS"){let{done:i,total:r}=n.data;t&&(t.textContent=i>=r?`Offline completo pronto (${i}/${r} modelli 3D salvati)!`:`Download offline in corso: ${i}/${r} modelli 3D...`),i>=r&&Be("Tutti i modelli 3D sono ora disponibili anche Offline!",3500)}})),window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),sl=n,s&&(s.textContent="Installa App su questo dispositivo")}),s?.addEventListener("click",async()=>{if(sl){sl.prompt();let n=await sl.userChoice;sl=null,n?.outcome==="accepted"&&Be("KORP3D installata come App!")}else/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?Be('Su iPad/iPhone: tocca Condividi \u238B in Safari \u2192 "Aggiungi a schermata Home"',5e3):Be('Nel browser: clicca l\u2019icona Installa nella barra indirizzi o "Aggiungi alla schermata Home"',4500)}),e?.addEventListener("click",async()=>{if(!("serviceWorker"in navigator)){Be("Modalit\xE0 offline non supportata da questo browser.");return}let n=await navigator.serviceWorker.ready;n.active&&(t&&(t.textContent="Avvio salvataggio completo di tutti i modelli 3D..."),n.active.postMessage({type:"PRECACHE_ALL_MODELS"}),Be("Download di tutti gli 8 modelli 3D per uso offline avviato in background"))})}var ww="calliandrea",y_="vesalio_kofi_supported_until",Aw=0,Jy=0,Oa=0,__=0,fd=0;function al(){try{let s=parseInt(localStorage.getItem(y_)||"0",10);return Date.now()<s}catch{return!1}}function Ap(){return["onboarding-modal","credits-modal","kofi-modal","loading-overlay"].some(e=>{let t=document.getElementById(e);return t&&t.style.display!=="none"&&getComputedStyle(t).display!=="none"})}function Iw(){let s=document.getElementById("kofi-embed-container");!s||s.querySelector("iframe")||(s.innerHTML=`<iframe src="https://ko-fi.com/${ww}/?hidefeed=true&widget=true&embed=true" title="Sostieni KORP3D su Ko-fi" allow="payment"></iframe>`)}function ka(){let s=document.getElementById("kofi-modal");s&&(Iw(),s.style.display="flex",__=Date.now(),fd=0,Aw++)}function x_(){if(al())return;Oa++,(Oa===10||Oa===20||Oa===30||Oa>30&&(Oa-30)%15===0)&&Date.now()-__>2e4&&setTimeout(()=>{!Ap()&&!al()&&ka()},650)}window.__vesalioTrackSelection=x_;function Cw(){let s=document.getElementById("kofi-modal");document.getElementById("btn-kofi-top-pill")?.addEventListener("click",()=>{ka()}),document.getElementById("btn-open-kofi-drawer")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),ka()}),document.getElementById("btn-close-kofi-modal")?.addEventListener("click",()=>{s&&(s.style.display="none")}),document.getElementById("btn-kofi-later")?.addEventListener("click",()=>{s&&(s.style.display="none")}),document.getElementById("btn-kofi-already")?.addEventListener("click",()=>{s&&(s.style.display="none");try{localStorage.setItem(y_,String(Date.now()+168*3600*1e3))}catch{}Be("Grazie di cuore per il tuo supporto a KORP3D! \u2665",3500)});let e=0,t=!1;setInterval(()=>{if(!(document.hidden||al()||Ap())){if(e++,fd++,!t&&e>=70){t=!0,ka();return}t&&fd>=1200&&ka()}},1e3),["mode-btn-body","mode-btn-skull","mode-btn-dental","mode-btn-joints"].forEach(n=>{document.getElementById(n)?.addEventListener("click",()=>{Jy++,Jy%3===0&&!al()&&fd>=20&&setTimeout(()=>{!Ap()&&!al()&&ka()},700)})})}NT().then(()=>{p_()})});Rw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
