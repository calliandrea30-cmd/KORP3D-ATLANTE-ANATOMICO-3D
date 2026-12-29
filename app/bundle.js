(()=>{var Me=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Yy=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function $y(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){let i=Hr("canvas");return i.style.display="block",i}function Ho(...i){let e="THREE."+i.shift();Gr?Gr("log",e,...i):console.log(e,...i)}function Fm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function we(...i){i=Fm(i);let e="THREE."+i.shift();if(Gr)Gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=Fm(i);let e="THREE."+i.shift();if(Gr)Gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ks(...i){let e=i.join(" ");e in mp||(mp[e]=!0,we(...i))}function Om(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Fe(i,e,t){return Math.max(e,Math.min(t,i))}function hd(i,e){return(i%e+e)%e}function jy(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ky(i,e,t){return i!==e?(t-i)/(e-i):0}function zo(i,e,t){return(1-t)*i+t*e}function Jy(i,e,t,n){return zo(i,e,1-Math.exp(-t*n))}function Qy(i,e=1){return e-Math.abs(hd(i,e*2)-e)}function e_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function t_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function n_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function i_(i,e){return i+Math.random()*(e-i)}function s_(i){return i*(.5-Math.random())}function r_(i){i!==void 0&&(gp=i);let e=gp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o_(i){return i*Ur}function a_(i){return i*nr}function l_(i){return(i&i-1)===0&&i!==0}function c_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function u_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function h_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function d_(){let i={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ks("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ks("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[An]:{primaries:e,whitePoint:n,transfer:Vo,toXYZ:_p,fromXYZ:xp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:_p,fromXYZ:xp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function fh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xs.fromArray(i,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=e.dot(Xs),c=t.dot(Xs),u=n.dot(Xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function w_(i,e,t,n,s,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xn,a),l===null)return null;ll.copy(a),ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ll);return c<t.near||c>t.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,ol);let u=w_(i,e,t,n,sl,rl,ol,Rp);if(u){let h=new C;jt.getBarycoord(Rp,sl,rl,ol,h),s&&(u.uv=jt.getInterpolatedAttribute(s,a,l,c,h,new ve)),r&&(u.uv1=jt.getInterpolatedAttribute(r,a,l,c,h,new ve)),o&&(u.normal=jt.getInterpolatedAttribute(o,a,l,c,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};jt.getNormal(sl,rl,ol,d.normal),u.face=d,u.barycoord=h}return u}function Mh(i,e){return i-e}function B_(i,e){return i.z-e.z}function D_(i,e){return e.z-i.z}function k_(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,i.getComponent(r,o))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Zs(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}function gl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Vl.fromBufferAttribute(a,s),Hl.fromBufferAttribute(a,r),t.distanceSqToSegment(Vl,Hl,Th,Vp)>n)return;Th.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Th);if(!(c<e.near||c>e.far))return{distance:c,point:Vp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Xp(i,e,t,n,s,r,o){let a=Oh.distanceSqToPoint(i);if(a<t){let l=new C;Oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qp(s))s.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function z_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}function Sl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function G_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Yp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function W_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function X_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return bs;case"color":return ta;case"quaternion":return es;case"bool":case"boolean":return Ji;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function q_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=X_(i.type);if(i.times===void 0){let t=[],n=[];W_(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function $p(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function em(i,e){return i.distance-e.distance}function Gh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gh(r[o],e,t,!0)}}function md(i,e,t,n){let s=ix(n);switch(t){case ad:return i*e;case lc:return i*e/s.components*s.byteLength;case ga:return i*e/s.components*s.byteLength;case As:return i*e*2/s.components*s.byteLength;case cc:return i*e*2/s.components*s.byteLength;case ld:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case uc:return i*e*4/s.components*s.byteLength;case ya:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:case pc:return Math.max(i,16)*Math.max(e,8)/4;case hc:case fc:return Math.max(i,8)*Math.max(e,8)/2;case mc:case gc:case _c:case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case ba:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(i){switch(i){case Fn:case id:return{byteLength:1,components:1};case to:case sd:case Ri:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case ti:case rc:case Tn:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Es,pi,nm,Xh,im,fa,sm,Qr,xn,hn,ln,Ii,Js,qh,Yh,$h,rm,gs,om,am,lm,cm,um,hm,dm,fm,Al,Cl,pm,mm,gm,ym,_m,xm,vm,bm,Sm,Il,Rl,Pl,Qs,Ll,Bl,Dl,Nl,Zh,Mm,Em,mi,jh,Kh,Jh,pa,Qh,ed,td,Rh,Tm,nd,Ts,sr,nc,ic,ma,Hn,Jn,zr,Ut,sc,rr,kt,eo,gi,Fn,id,sd,to,rc,ti,Tn,Ri,oc,ac,no,rd,od,ad,ld,wn,Ei,ws,lc,ga,As,cc,uc,ya,_a,xa,va,hc,dc,fc,pc,mc,gc,yc,_c,xc,ba,vc,bc,Sc,Mc,Ec,Tc,wc,Ac,Cc,Ic,Rc,Pc,Lc,Bc,Dc,Nc,Fc,Oc,Uc,kc,Sa,zc,er,tr,wl,Ph,Lh,Bh,Dh,wm,cd,Ma,io,Am,Vc,Cm,is,Zt,An,Vo,rt,js,Nh,Im,Rm,Pm,Hc,Lm,Bm,Gc,Dm,Fl,ud,Qn,Vr,mp,Gr,Um,hi,gn,gp,Ur,nr,Ea,ve,vn,C,eh,yp,Oe,th,_p,xp,qe,Sr,Ol,f_,Wr,p_,ih,Jt,ut,Ul,Gn,Go,kl,be,Mr,oi,m_,g_,us,$a,zn,vp,bp,$i,Xr,y_,Sp,Er,zi,Za,Po,__,x_,Mp,Ep,Tp,wp,v_,Tr,sh,wt,En,b_,qr,km,hs,ja,Se,yn,Wo,ai,Vi,oh,Hi,wr,Ar,Ap,ah,lh,ch,uh,hh,dh,jt,Ge,Gi,li,Ka,Cr,Ir,Rr,ds,fs,Ws,Lo,Ja,Qa,Xs,Xt,el,S_,ct,Xo,qo,Kt,M_,Bo,ph,Yt,E_,Kn,mh,Pr,Vn,Do,on,Tt,Yr,Mn,$r,T_,Bn,Wi,gh,tl,ps,yh,nl,_h,ei,Wn,Cp,qs,il,Ip,sl,rl,ol,xh,al,Rp,ll,_t,No,Pp,Lp,A_,Bp,ul,vh,Dp,bh,Yo,Zr,Yi,Np,C_,$o,ys,Lr,Fp,hl,Op,I_,Fo,Oo,Zo,Sh,R_,P_,an,Ys,L_,dl,Zi,Up,zl,Fh,Ln,N_,F_,O_,fl,$s,Uo,kp,U_,Eh,_n,pl,jo,_s,Vl,Hl,zp,ko,ml,Th,Vp,Ti,Hp,Gp,wi,xs,ji,Wp,Oh,yl,_l,di,Ko,vs,Ki,Gl,Jo,jr,xl,vl,wh,bl,Qo,ir,ea,zm,V_,H_,Xn,Wl,Dt,Dn,Xl,ql,Ai,Yl,$l,Zl,jl,Nn,Ji,ta,Qi,Kl,es,ts,bs,na,Mi,Jl,Vm,Ci,Xi,Uh,Kr,Br,Ql,ia,Ss,sa,Ah,Zp,jp,ra,Ml,El,Si,oa,ms,Kp,Jp,qt,kh,aa,zh,la,Ms,Vh,fi,ca,ns,Ch,ua,Dr,Nr,ec,tc,fd,Y_,pd,$_,Z_,j_,K_,J_,Q_,ex,Hh,yt,zT,Qp,ha,Jr,Wh,tm,Tl,Fr,Or,Ih,tx,nx,Cn,da,gd=Me(()=>{Es={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nm=0,Xh=1,im=2,fa=1,sm=2,Qr=3,xn=0,hn=1,ln=2,Ii=0,Js=1,qh=2,Yh=3,$h=4,rm=5,gs=100,om=101,am=102,lm=103,cm=104,um=200,hm=201,dm=202,fm=203,Al=204,Cl=205,pm=206,mm=207,gm=208,ym=209,_m=210,xm=211,vm=212,bm=213,Sm=214,Il=0,Rl=1,Pl=2,Qs=3,Ll=4,Bl=5,Dl=6,Nl=7,Zh=0,Mm=1,Em=2,mi=0,jh=1,Kh=2,Jh=3,pa=4,Qh=5,ed=6,td=7,Rh="attached",Tm="detached",nd=300,Ts=301,sr=302,nc=303,ic=304,ma=306,Hn=1e3,Jn=1001,zr=1002,Ut=1003,sc=1004,rr=1005,kt=1006,eo=1007,gi=1008,Fn=1009,id=1010,sd=1011,to=1012,rc=1013,ti=1014,Tn=1015,Ri=1016,oc=1017,ac=1018,no=1020,rd=35902,od=35899,ad=1021,ld=1022,wn=1023,Ei=1026,ws=1027,lc=1028,ga=1029,As=1030,cc=1031,uc=1033,ya=33776,_a=33777,xa=33778,va=33779,hc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,yc=37496,_c=37488,xc=37489,ba=37490,vc=37491,bc=37808,Sc=37809,Mc=37810,Ec=37811,Tc=37812,wc=37813,Ac=37814,Cc=37815,Ic=37816,Rc=37817,Pc=37818,Lc=37819,Bc=37820,Dc=37821,Nc=36492,Fc=36494,Oc=36495,Uc=36283,kc=36284,Sa=36285,zc=36286,er=2300,tr=2301,wl=2302,Ph=2303,Lh=2400,Bh=2401,Dh=2402,wm=2500,cd=0,Ma=1,io=2,Am=3200,Vc=0,Cm=1,is="",Zt="srgb",An="srgb-linear",Vo="linear",rt="srgb",js=7680,Nh=519,Im=512,Rm=513,Pm=514,Hc=515,Lm=516,Bm=517,Gc=518,Dm=519,Fl=35044,ud="300 es",Qn=2e3,Vr=2001;mp={},Gr=null;Um={[Il]:Rl,[Pl]:Dl,[Ll]:Nl,[Qs]:Bl,[Rl]:Il,[Dl]:Pl,[Nl]:Ll,[Bl]:Qs},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gp=1234567,Ur=Math.PI/180,nr=180/Math.PI;Ea={DEG2RAD:Ur,RAD2DEG:nr,generateUUID:ui,clamp:Fe,euclideanModulo:hd,mapLinear:jy,inverseLerp:Ky,lerp:zo,damp:Jy,pingpong:Qy,smoothstep:e_,smootherstep:t_,randInt:n_,randFloat:i_,randFloatSpread:s_,seededRandom:r_,degToRad:o_,radToDeg:a_,isPowerOfTwo:l_,ceilPowerOfTwo:c_,floorPowerOfTwo:u_,setQuaternionFromProperEuler:h_,normalize:lt,denormalize:ci},ve=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||l!==d||c!==f||u!==g){let m=l*d+c*f+u*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);p=Math.sin(p*x)/S,a=Math.sin(a*x)/S,l=l*p+d*a,c=c*p+f*a,u=u*p+g*a,h=h*p+_*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+g*a,h=h*p+_*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new C,yp=new vn,Oe=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],S=s[4],y=s[7],b=s[2],E=s[5],w=s[8];return r[0]=o*_+a*x+l*b,r[3]=o*m+a*S+l*E,r[6]=o*p+a*y+l*w,r[1]=c*_+u*x+h*b,r[4]=c*m+u*S+h*E,r[7]=c*p+u*y+h*w,r[2]=d*_+f*x+g*b,r[5]=d*m+f*S+g*E,r[8]=d*p+f*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new Oe,_p=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe=d_();Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=Hr("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f_=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nh(s[o].image)):r.push(nh(s[o]))}else r=nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};p_=0,ih=new C,Jt=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=kt,o=gi,a=wn,l=Fn,c=i.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ui(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){we(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=nd;Jt.DEFAULT_ANISOTROPY=1;ut=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(f+1)/2,b=(p+1)/2,E=(u+d)/4,w=(h+_)/4,v=(g+m)/4;return S>y&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=w/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Jt(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},kl=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},be=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m_,e,g_)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),us.crossVectors(n,zn),us.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),us.crossVectors(n,zn)),us.normalize(),$a.crossVectors(zn,us),s[0]=us.x,s[4]=$a.x,s[8]=zn.x,s[1]=us.y,s[5]=$a.y,s[9]=zn.y,s[2]=us.z,s[6]=$a.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],S=n[7],y=n[11],b=n[15],E=s[0],w=s[4],v=s[8],T=s[12],I=s[1],R=s[5],L=s[9],N=s[13],k=s[2],P=s[6],F=s[10],H=s[14],$=s[3],ee=s[7],se=s[11],ne=s[15];return r[0]=o*E+a*I+l*k+c*$,r[4]=o*w+a*R+l*P+c*ee,r[8]=o*v+a*L+l*F+c*se,r[12]=o*T+a*N+l*H+c*ne,r[1]=u*E+h*I+d*k+f*$,r[5]=u*w+h*R+d*P+f*ee,r[9]=u*v+h*L+d*F+f*se,r[13]=u*T+h*N+d*H+f*ne,r[2]=g*E+_*I+m*k+p*$,r[6]=g*w+_*R+m*P+p*ee,r[10]=g*v+_*L+m*F+p*se,r[14]=g*T+_*N+m*H+p*ne,r[3]=x*E+S*I+y*k+b*$,r[7]=x*w+S*R+y*P+b*ee,r[11]=x*v+S*L+y*F+b*se,r[15]=x*T+S*N+y*H+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=l*f-c*d,S=a*f-c*h,y=a*d-l*h,b=o*f-c*u,E=o*d-l*u,w=o*h-a*u;return t*(_*x-m*S+p*y)-n*(g*x-m*b+p*E)+s*(g*S-_*b+p*w)-r*(g*y-_*E+m*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*a-n*o,S=t*l-s*o,y=t*c-r*o,b=n*l-s*a,E=n*c-r*a,w=s*c-r*l,v=u*_-h*g,T=u*m-d*g,I=u*p-f*g,R=h*m-d*_,L=h*p-f*_,N=d*p-f*m,k=x*N-S*L+y*R+b*I-E*T+w*v;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/k;return e[0]=(a*N-l*L+c*R)*P,e[1]=(s*L-n*N-r*R)*P,e[2]=(_*w-m*E+p*b)*P,e[3]=(d*E-h*w-f*b)*P,e[4]=(l*I-o*N-c*T)*P,e[5]=(t*N-s*I+r*T)*P,e[6]=(m*y-g*w-p*S)*P,e[7]=(u*w-d*y+f*S)*P,e[8]=(o*L-a*I+c*v)*P,e[9]=(n*I-t*L-r*v)*P,e[10]=(g*E-_*y+p*x)*P,e[11]=(h*y-u*E-f*x)*P,e[12]=(a*T-o*R-l*v)*P,e[13]=(t*R-n*T+s*v)*P,e[14]=(_*S-g*b-m*x)*P,e[15]=(u*b-h*S+d*x)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,x=l*c,S=l*u,y=l*h,b=n.x,E=n.y,w=n.z;return s[0]=(1-(_+p))*b,s[1]=(f+y)*b,s[2]=(g-S)*b,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+S)*w,s[9]=(m-x)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,u=1/a,h=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Qn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Qn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Vr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Qn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Vr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new C,oi=new be,m_=new C(0,0,0),g_=new C(1,1,1),us=new C,$a=new C,zn=new C,vp=new be,bp=new vn,$i=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bp.setFromEuler(this),this.setFromQuaternion(bp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y_=0,Sp=new C,Er=new vn,zi=new be,Za=new C,Po=new C,__=new C,x_=new vn,Mp=new C(1,0,0),Ep=new C(0,1,0),Tp=new C(0,0,1),wp={type:"added"},v_={type:"removed"},Tr={type:"childadded",child:null},sh={type:"childremoved",child:null},wt=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new $i,n=new vn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Oe}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Mp,e)}rotateY(e){return this.rotateOnAxis(Ep,e)}rotateZ(e){return this.rotateOnAxis(Tp,e)}translateOnAxis(e,t){return Sp.copy(e).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mp,e)}translateY(e){return this.translateOnAxis(Ep,e)}translateZ(e){return this.translateOnAxis(Tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Po,Za,this.up):zi.lookAt(Za,Po,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(zi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wp),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v_),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wp),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,__),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,x_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wt.DEFAULT_UP=new C(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;En=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},b_={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},ja={h:0,s:0,l:0};Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=hd(e,1),t=Fe(t,0,1),n=Fe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rh(o,r,e+1/3),this.g=rh(o,r,e),this.b=rh(o,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=km[e.toLowerCase()];return n!==void 0?this.setHex(n,t):we("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return qe.workingToColorSpace(yn.copy(this),e),Math.round(Fe(yn.r*255,0,255))*65536+Math.round(Fe(yn.g*255,0,255))*256+Math.round(Fe(yn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Zt){qe.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(ja);let n=zo(hs.h,ja.h,t),s=zo(hs.s,ja.s,t),r=zo(hs.l,ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Se;Se.NAMES=km;Wo=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new C,Vi=new C,oh=new C,Hi=new C,wr=new C,Ar=new C,Ap=new C,ah=new C,lh=new C,ch=new C,uh=new ut,hh=new ut,dh=new ut,jt=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Vi.subVectors(n,t),oh.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Vi),l=ai.dot(oh),c=Vi.dot(Vi),u=Vi.dot(oh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return uh.setScalar(0),hh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Vi.subVectors(e,t),ai.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ai.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Ar.subVectors(r,n),ah.subVectors(e,n);let l=wr.dot(ah),c=Ar.dot(ah);if(l<=0&&c<=0)return t.copy(n);lh.subVectors(e,s);let u=wr.dot(lh),h=Ar.dot(lh);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(wr,o);ch.subVectors(e,r);let f=wr.dot(ch),g=Ar.dot(ch);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ar,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Ap.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Ap,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(wr,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ge=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),Ja.subVectors(this.max,Lo),Cr.subVectors(e.a,Lo),Ir.subVectors(e.b,Lo),Rr.subVectors(e.c,Lo),ds.subVectors(Ir,Cr),fs.subVectors(Rr,Ir),Ws.subVectors(Cr,Rr);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Ws.z,Ws.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Ws.z,0,-Ws.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Ws.y,Ws.x,0];return!fh(t,Cr,Ir,Rr,Ja)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,Cr,Ir,Rr,Ja))?!1:(Qa.crossVectors(ds,fs),t=[Qa.x,Qa.y,Qa.z],fh(t,Cr,Ir,Rr,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new C,new C,new C,new C,new C,new C,new C,new C],li=new C,Ka=new Ge,Cr=new C,Ir=new C,Rr=new C,ds=new C,fs=new C,Ws=new C,Lo=new C,Ja=new C,Qa=new C,Xs=new C;Xt=new C,el=new ve,S_=0,ct=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fl,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}},Xo=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}},qo=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Kt=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},M_=new Ge,Bo=new C,ph=new C,Yt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):M_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(ph)),this.expandByPoint(Bo.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E_=0,Kn=new be,mh=new wt,Pr=new C,Vn=new Ge,Do=new Ge,on=new C,Tt=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($y(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Vn.min,Do.min),Vn.expandByPoint(on),on.addVectors(Vn.max,Do.max),Vn.expandByPoint(on)):(Vn.expandByPoint(Do.min),Vn.expandByPoint(Do.max))}Vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(Pr.fromBufferAttribute(e,c),on.add(Pr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new C,l[v]=new C;let c=new C,u=new C,h=new C,d=new ve,f=new ve,g=new ve,_=new C,m=new C;function p(v,T,I){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,v),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,I),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[v].add(_),a[T].add(_),a[I].add(_),l[v].add(m),l[T].add(m),l[I].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let v=0,T=x.length;v<T;++v){let I=x[v],R=I.start,L=I.count;for(let N=R,k=R+L;N<k;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new C,y=new C,b=new C,E=new C;function w(v){b.fromBufferAttribute(s,v),E.copy(b);let T=a[v];S.copy(T),S.sub(b.multiplyScalar(b.dot(T))).normalize(),y.crossVectors(E,T);let R=y.dot(l[v])<0?-1:1;o.setXYZW(v,S.x,S.y,S.z,R)}for(let v=0,T=x.length;v<T;++v){let I=x[v],R=I.start,L=I.count;for(let N=R,k=R+L;N<k;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,h=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new ct(d,u,h)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new C,$r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},T_=0,Bn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Js,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Cl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Al&&(n.blendSrc=this.blendSrc),this.blendDst!==Cl&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wi=new C,gh=new C,tl=new C,ps=new C,yh=new C,nl=new C,_h=new C,ei=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gh.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tl),a=ps.dot(this.direction),l=-ps.dot(tl),c=ps.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gh).addScaledVector(tl,d),f}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){yh.subVectors(t,e),nl.subVectors(n,e),_h.crossVectors(yh,nl);let o=this.direction.dot(_h),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,e);let l=a*this.direction.dot(nl.crossVectors(ps,nl));if(l<0)return null;let c=a*this.direction.dot(yh.cross(ps));if(c<0||l+c>o)return null;let u=-a*ps.dot(_h);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cp=new be,qs=new ei,il=new Yt,Ip=new C,sl=new C,rl=new C,ol=new C,xh=new C,al=new C,Rp=new C,ll=new C,_t=class extends wt{constructor(e=new Tt,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(xh.fromBufferAttribute(h,e),o?al.addScaledVector(xh,u):al.addScaledVector(xh.sub(t),u))}t.add(al)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(il.containsPoint(qs.origin)===!1&&(qs.intersectSphere(il,Ip)===null||qs.origin.distanceToSquared(Ip)>(e.far-e.near)**2))&&(Cp.copy(r).invert(),qs.copy(e.ray).applyMatrix4(Cp),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,b=S;y<b;y+=3){let E=a.getX(y),w=a.getX(y+1),v=a.getX(y+2);s=cl(this,p,e,n,c,u,h,E,w,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=cl(this,o,e,n,c,u,h,x,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,b=S;y<b;y+=3){let E=y,w=y+1,v=y+2;s=cl(this,p,e,n,c,u,h,E,w,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=m,S=m+1,y=m+2;s=cl(this,o,e,n,c,u,h,x,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};No=new ut,Pp=new ut,Lp=new ut,A_=new ut,Bp=new be,ul=new C,vh=new Yt,Dp=new be,bh=new ei,Yo=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ge),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ul),this.boundingBox.expandByPoint(ul)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ul),this.boundingSphere.expandByPoint(ul)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vh.copy(this.boundingSphere),vh.applyMatrix4(s),e.ray.intersectsSphere(vh)!==!1&&(Dp.copy(s).invert(),bh.copy(e.ray).applyMatrix4(Dp),!(this.boundingBox!==null&&bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():we("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pp.fromBufferAttribute(s.attributes.skinIndex,e),Lp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(No.copy(t),t.set(0,0,0,0)):(No.set(...t,1),t.set(0,0,0)),No.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Lp.getComponent(r);if(o!==0){let a=Pp.getComponent(r);Bp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(A_.copy(No).applyMatrix4(Bp),o)}}return t.isVector4&&(t.w=No.w),t.applyMatrix4(this.bindMatrixInverse)}},Zr=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yi=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ut,u=Ut,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Np=new be,C_=new be,$o=class i{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){we("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:C_;Np.multiplyMatrices(a,t[r]),Np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yi(t,e,e,wn,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(we("Skeleton: No bone found with UUID:",r),o=new Zr),this.bones.push(o),this.boneInverses.push(new be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ys=class extends ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new be,Fp=new be,hl=[],Op=new Ge,I_=new be,Fo=new _t,Oo=new Yt,Zo=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Op.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Oo.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),e.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Fp.multiplyMatrices(n,Lr),Fo.matrixWorld=Fp,Fo.raycast(e,hl);for(let o=0,a=hl.length;o<a;o++){let l=hl[o];l.instanceId=r,l.object=this,t.push(l)}hl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(s*this.count),s,this.count,lc,Tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sh=new C,R_=new C,P_=new Oe,an=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sh.subVectors(n,t).cross(R_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P_.getNormalMatrix(e),s=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new Yt,L_=new ve(.5,.5),dl=new C,Zi=class{constructor(e=new an,t=new an,n=new an,s=new an,r=new an,o=new an){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],S=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,f-u,p-g,b-x).normalize(),s[1].setComponents(c+o,f+u,p+g,b+x).normalize(),s[2].setComponents(c+a,f+h,p+_,b+S).normalize(),s[3].setComponents(c-a,f-h,p-_,b-S).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,b-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,b-y).normalize(),t===Qn)s[5].setComponents(c+l,f+d,p+m,b+y).normalize();else if(t===Vr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=L_.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(dl.x=s.normal.x>0?e.max.x:e.min.x,dl.y=s.normal.y>0?e.max.y:e.min.y,dl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Up=new be,zl=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Up.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(Up,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};Fh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},Ln=new be,N_=new Se(1,1,1),F_=new Zi,O_=new zl,fl=new Ge,$s=new Yt,Uo=new C,kp=new C,U_=new C,Eh=new Fh,_n=new _t,pl=[];jo=class extends _t{constructor(e,t,n=t*2,s){super(new Tt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Yi(t,e,e,wn,Tn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Yi(t,e,e,ga,ti);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Yi(t,e,e,wn,Tn);n.colorSpace=qe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(n*l),h=new ct(u,l,c);t.setAttribute(r,h)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new ct(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Ln),this.getBoundingBoxAt(r,fl).applyMatrix4(Ln),e.union(fl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Ln),this.getBoundingSphereAt(r,$s).applyMatrix4(Ln),e.union($s)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Mh),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Ln.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(N_.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Mh),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(s&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let h=t.getAttribute(u),d=n.getAttribute(u);k_(h,d,l);let f=h.itemSize;for(let g=h.count,_=c;g<_;g++){let m=l+g;for(let p=0;p<f;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(s){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(u+d,l+o.getX(d));for(let d=o.count,f=h;d<f;d++)r.setX(u+d,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=s[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:d}=c,f=r.index,g=f.array,_=e-h;for(let m=u;m<u+d;m++)g[m]=g[m]+_;f.array.copyWithin(t,u,u+d),f.addUpdateRange(t,d),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=c,d=r.attributes;for(let f in d){let g=d[f],{array:_,itemSize:m}=g;_.copyWithin(e*m,u*m,(u+h)*m),g.addUpdateRange(e*m,h*m),g.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new Ge,o=n.index,a=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let u=l;o&&(u=o.getX(u)),r.expandByPoint(Uo.fromBufferAttribute(a,u))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new Yt;this.getBoundingBoxAt(e,fl),fl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=s.start,u=s.start+s.count;c<u;c++){let h=c;o&&(h=o.getX(h)),Uo.fromBufferAttribute(a,h),l=Math.max(l,r.center.distanceToSquared(Uo))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Mh);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Zs(this._multiDrawCounts,s),Zs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Zs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Zs(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Zs(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Tt,this._initializeGeometry(r));let o=this.geometry;r.index&&Zs(r.index.array,o.index.array);for(let a in r.attributes)Zs(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;_n.material=this.material,_n.geometry.index=o.index,_n.geometry.attributes=o.attributes,_n.geometry.boundingBox===null&&(_n.geometry.boundingBox=new Ge),_n.geometry.boundingSphere===null&&(_n.geometry.boundingSphere=new Yt);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=s[c];_n.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,_n.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,_n.geometry.boundingBox),this.getBoundingSphereAt(c,_n.geometry.boundingSphere),_n.raycast(e,pl);for(let h=0,d=pl.length;h<d;h++){let f=pl[h];f.object=this,f.batchId=a,t.push(f)}pl.length=0}_n.material=null,_n.geometry.index=null,_n.geometry.attributes={},_n.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=1;r.wireframe&&(l=2,a=s.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,h=this._multiDrawCounts,d=this._geometryInfo,f=this.perObjectFrustumCulled,g=this._indirectTexture,_=g.image.data,m=n.isArrayCamera?O_:F_;f&&(n.isArrayCamera?m.setFromArrayCamera(n):(Ln.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),m.setFromProjectionMatrix(Ln,n.coordinateSystem,n.reversedDepth)));let p=0;if(this.sortObjects){Ln.copy(this.matrixWorld).invert(),Uo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Ln),kp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Ln);for(let y=0,b=c.length;y<b;y++)if(c[y].visible&&c[y].active){let E=c[y].geometryIndex;this.getMatrixAt(y,Ln),this.getBoundingSphereAt(E,$s).applyMatrix4(Ln);let w=!1;if(f&&(w=!m.intersectsSphere($s)),!w){let v=d[E],T=U_.subVectors($s.center,Uo).dot(kp);Eh.push(v.start,v.count,T,y)}}let x=Eh.list,S=this.customSort;S===null?x.sort(r.transparent?D_:B_):S.call(this,x,n);for(let y=0,b=x.length;y<b;y++){let E=x[y];u[p]=E.start*a*l,h[p]=E.count*l,_[p]=E.index,p++}Eh.reset()}else for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let y=c[x].geometryIndex,b=!1;if(f&&(this.getMatrixAt(x,Ln),this.getBoundingSphereAt(y,$s).applyMatrix4(Ln),b=!m.intersectsSphere($s)),!b){let E=d[y];u[p]=E.start*a*l,h[p]=E.count*l,_[p]=x,p++}}g.needsUpdate=!0,this._multiDrawCount=p,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,r,o){this.onBeforeRender(e,null,s,r,o)}},_s=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new C,Hl=new C,zp=new be,ko=new ei,ml=new Yt,Th=new C,Vp=new C,Ti=class extends wt{constructor(e=new Tt,t=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vl.fromBufferAttribute(t,s-1),Hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Hl);e.setAttribute("lineDistance",new Kt(n,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,e.ray.intersectsSphere(ml)===!1)return;zp.copy(s).invert(),ko.copy(e.ray).applyMatrix4(zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=u.getX(_),x=u.getX(_+1),S=gl(this,e,ko,l,p,x,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(f),p=gl(this,e,ko,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=gl(this,e,ko,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=gl(this,e,ko,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Hp=new C,Gp=new C,wi=class extends Ti{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hp.fromBufferAttribute(t,s),Gp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hp.distanceTo(Gp);e.setAttribute("lineDistance",new Kt(n,1))}else we("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xs=class extends Ti{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ji=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wp=new be,Oh=new ei,yl=new Yt,_l=new C,di=class extends wt{constructor(e=new Tt,t=new ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;Wp.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(Wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);_l.fromBufferAttribute(h,m),Xp(_l,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)_l.fromBufferAttribute(h,g),Xp(_l,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ko=class extends Jt{constructor(e=[],t=Ts,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vs=class extends Jt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ki=class extends Jt{constructor(e,t,n=ti,s,r,o,a=Ut,l=Ut,c,u=Ei,h=1){if(u!==Ei&&u!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gl=class extends Ki{constructor(e,t=ti,n=Ts,s,r,o=Ut,a=Ut,l,c=Ei){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jo=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jr=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function g(_,m,p,x,S,y,b,E,w,v,T){let I=y/w,R=b/v,L=y/2,N=b/2,k=E/2,P=w+1,F=v+1,H=0,$=0,ee=new C;for(let se=0;se<F;se++){let ne=se*R-N;for(let de=0;de<P;de++){let Ue=de*I-L;ee[_]=Ue*x,ee[m]=ne*S,ee[p]=k,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[m]=0,ee[p]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(de/w),h.push(1-se/v),H+=1}}for(let se=0;se<v;se++)for(let ne=0;ne<w;ne++){let de=d+ne+P*se,Ue=d+ne+P*(se+1),Je=d+(ne+1)+P*(se+1),Xe=d+(ne+1)+P*se;l.push(de,Ue,Xe),l.push(Ue,Je,Xe),$+=6}a.addGroup(f,$,T),f+=$,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},xl=new C,vl=new C,wh=new C,bl=new jt,Qo=class extends Tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ur*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:p}=bl;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),bl.getNormal(wh),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){let S=(x+1)%3,y=h[x],b=h[S],E=bl[u[x]],w=bl[u[S]],v=`${y}_${b}`,T=`${b}_${y}`;T in d&&d[T]?(wh.dot(d[T].normal)<=r&&(f.push(E.x,E.y,E.z),f.push(w.x,w.y,w.z)),d[T]=null):v in d||(d[v]={index0:c[x],index1:c[S],normal:wh.clone()})}}for(let g in d)if(d[g]){let{index0:_,index1:m}=d[g];xl.fromBufferAttribute(a,_),vl.fromBufferAttribute(a,m),f.push(xl.x,xl.y,xl.z),f.push(vl.x,vl.y,vl.z)}this.setAttribute("position",new Kt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ir=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let x=p*d-o;for(let S=0;S<c;S++){let y=S*h-r;g.push(y,-x,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let S=x+c*p,y=x+c*(p+1),b=x+1+c*(p+1),E=x+1+c*p;f.push(S,y,E),f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ea=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new C,d=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],S=p/n,y=o+S*a,b=e*Math.cos(y),E=Math.sqrt(e*e-b*b),w=0;p===0&&o===0?w=.5/t:p===n&&l===Math.PI&&(w=-.5/t);for(let v=0;v<=t;v++){let T=v/t,I=s+T*r;h.x=-E*Math.cos(I),h.y=b,h.z=E*Math.sin(I),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(T+w,1-S),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let S=u[p][x+1],y=u[p][x],b=u[p+1][x],E=u[p+1][x+1];(p!==0||o>0)&&f.push(S,y,E),(p!==n-1||l<Math.PI)&&f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};zm={clone:or,merge:bn},V_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V_,this.fragmentShader=H_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wl=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Xl=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,a=2*t-n;break;case Dh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,l=2*n-t;break;case Dh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+x*o[c+b]+S*o[l+b]+y*o[h+b];return r}},$l=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Zl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jl=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],p=f*d+g*2,x=h[p],S=h[p+1],y=e*d+g*2,b=u[y],E=u[y+1],w=(n-t)/(s-t),v,T,I,R,L;for(let N=0;N<8;N++){v=w*w,T=v*w,I=1-w,R=I*I,L=R*I;let P=L*t+3*R*w*x+3*I*v*b+T*s-n;if(Math.abs(P)<1e-10)break;let F=3*R*(x-t)+6*I*w*(b-x)+3*v*(s-b);if(Math.abs(F)<1e-10)break;w=w-P/F,w=Math.max(0,Math.min(1,w))}r[g]=L*_+3*R*w*S+3*I*v*E+T*m}return r}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sl(t,this.TimeBufferType),this.values=Sl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sl(e.times,Array),values:Sl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break;case Ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return we("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ne("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Zy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=tr;Ji=class extends Nn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=er;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;ta=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="color";Qi=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Qi.prototype.ValueTypeName="number";Kl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},es=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;ts=class extends Nn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=er;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;bs=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};bs.prototype.ValueTypeName="vector";na=class{constructor(e="",t=-1,n=[],s=wm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(q_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=G_(l);l=Yp(l,1,u),c=Yp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Qi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($p(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$p(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Jl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vm=new Jl,Ci=class{constructor(e){this.manager=e!==void 0?e:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";Xi={},Uh=class extends Error{constructor(e,t){super(e),this.response=t}},Kr=class extends Ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:s});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&we("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Xi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){x();function x(){h.read().then(({done:S,value:y})=>{if(S)p.close();else{_+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let E=0,w=u.length;E<w;E++){let v=u[E];v.onProgress&&v.onProgress(b)}p.enqueue(y),x()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Uh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Mi.add(`file:${e}`,c);let u=Xi[e];delete Xi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Xi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Xi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Br=new WeakMap,Ql=class extends Ci{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Br.get(o);h===void 0&&(h=[],Br.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Hr("img");function l(){u(),t&&t(this);let h=Br.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Br.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Mi.remove(`image:${e}`);let d=Br.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Br.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},ia=class extends Ci{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,o=new Ql(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ss=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sa=class extends Ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ah=new be,Zp=new C,jp=new C,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zp),jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jp),t.updateMatrixWorld(),Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Vr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ml=new C,El=new vn,Si=new C,oa=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ml,El,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,El,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ml,El,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,El,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new C,Kp=new ve,Jp=new ve,qt=class extends oa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Kp,Jp),t.subVectors(Jp,Kp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kh=class extends ra{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},aa=class extends Ss{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zh=class extends ra{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},la=class extends Ss{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends oa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=class extends ra{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fi=class extends Ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ca=class extends Ss{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ns=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ch=new WeakMap,ua=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&we("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&we("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Ch.has(o)===!0?(s&&s(Ch.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){Mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e)}).catch(function(c){s&&s(c),Ch.set(l,c),Mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Dr=-90,Nr=1,ec=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Dr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new qt(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new qt(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new qt(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let l=new qt(Dr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new qt(Dr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tc=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},fd="\\[\\]\\.:\\/",Y_=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",$_="[^"+fd.replace("\\.","")+"]",Z_=/((?:WC+[\/:])*)/.source.replace("WC",pd),j_=/(WCOD+)?/.source.replace("WCOD",$_),K_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),J_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Q_=new RegExp("^"+Z_+j_+K_+J_+"$"),ex=["material","materials","bones","map"],Hh=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y_,"")}static parseTrackName(e){let t=Q_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Hh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];zT=new Float32Array(1),Qp=new be,ha=class{constructor(e,t,n=0,s=1/0){this.ray=new ei(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qp),this}intersectObject(e,t=!0,n=[]){return Gh(e,this,n,t),n.sort(em),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gh(e[s],this,n,t);return n.sort(em),n}};Jr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Fe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Wh=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},tm=new C,Tl=new C,Fr=new C,Or=new C,Ih=new C,tx=new C,nx=new C,Cn=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){tm.subVectors(e,this.start),Tl.subVectors(this.end,this.start);let n=Tl.dot(Tl);if(n===0)return 0;let r=Tl.dot(tm)/n;return t&&(r=Fe(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=tx,n=nx){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;Fr.subVectors(c,a),Or.subVectors(u,l),Ih.subVectors(a,l);let h=Fr.dot(Fr),d=Or.dot(Or),f=Or.dot(Ih);if(h<=s&&d<=s)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(h<=s)r=0,o=f/d,o=Fe(o,0,1);else{let g=Fr.dot(Ih);if(d<=s)o=0,r=Fe(-g/h,0,1);else{let _=Fr.dot(Or),m=h*d-_*_;m!==0?r=Fe((_*f-g*d)/m,0,1):r=0,o=(_*r+f)/d,o<0?(o=0,r=Fe(-g/h,0,1)):o>1&&(o=1,r=Fe((_-g)/h,0,1))}}return t.copy(a).addScaledVector(Fr,r),n.copy(l).addScaledVector(Or,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},da=class extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){we("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185")});function ug(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function zb(i,e,t,n,s,r){let o=new Se(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=e.get(S,y)}return S}function g(x){let S=!1,y=f(x);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,S){let y=f(S);y&&(y.isCubeTexture||y.mapping===ma)?(c===void 0&&(c=new _t(new jr(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:or(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kb.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hg),c.material.toneMapped=qe.getTransfer(y.colorSpace)!==rt,(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new _t(new ir(2,2),new Xn({name:"BackgroundMaterial",uniforms:or(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(Wc,dd(i)),t.buffers.color.setClear(Wc.r,Wc.g,Wc.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:g,addToRenderList:_,dispose:p}}function Vb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(R,L,N,k,P){let F=!1,H=h(R,k,N,L);r!==H&&(r=H,c(r.object)),F=f(R,k,N,P),F&&g(R,k,N,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(R,L,N,k),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,L,N,k){let P=k.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let H=R.isInstancedMesh===!0?R.id:0,$=F[H];$===void 0&&($={},F[H]=$);let ee=$[N.id];ee===void 0&&(ee={},$[N.id]=ee);let se=ee[P];return se===void 0&&(se=d(l()),ee[P]=se),se}function d(R){let L=[],N=[],k=[];for(let P=0;P<t;P++)L[P]=0,N[P]=0,k[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:k,object:R,attributes:{},index:null}}function f(R,L,N,k){let P=r.attributes,F=L.attributes,H=0,$=N.getAttributes();for(let ee in $)if($[ee].location>=0){let ne=P[ee],de=F[ee];if(de===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(de=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(de=R.instanceColor)),ne===void 0||ne.attribute!==de||de&&ne.data!==de.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function g(R,L,N,k){let P={},F=L.attributes,H=0,$=N.getAttributes();for(let ee in $)if($[ee].location>=0){let ne=F[ee];ne===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor));let de={};de.attribute=ne,ne&&ne.data&&(de.data=ne.data),P[ee]=de,H++}r.attributes=P,r.attributesNum=H,r.index=k}function _(){let R=r.newAttributes;for(let L=0,N=R.length;L<N;L++)R[L]=0}function m(R){p(R,0)}function p(R,L){let N=r.newAttributes,k=r.enabledAttributes,P=r.attributeDivisors;N[R]=1,k[R]===0&&(i.enableVertexAttribArray(R),k[R]=1),P[R]!==L&&(i.vertexAttribDivisor(R,L),P[R]=L)}function x(){let R=r.newAttributes,L=r.enabledAttributes;for(let N=0,k=L.length;N<k;N++)L[N]!==R[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function S(R,L,N,k,P,F,H){H===!0?i.vertexAttribIPointer(R,L,N,P,F):i.vertexAttribPointer(R,L,N,k,P,F)}function y(R,L,N,k){_();let P=k.attributes,F=N.getAttributes(),H=L.defaultAttributeValues;for(let $ in F){let ee=F[$];if(ee.location>=0){let se=P[$];if(se===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(se=R.instanceColor)),se!==void 0){let ne=se.normalized,de=se.itemSize,Ue=e.get(se);if(Ue===void 0)continue;let Je=Ue.buffer,Xe=Ue.type,K=Ue.bytesPerElement,oe=Xe===i.INT||Xe===i.UNSIGNED_INT||se.gpuType===rc;if(se.isInterleavedBufferAttribute){let ie=se.data,Be=ie.stride,ke=se.offset;if(ie.isInstancedInterleavedBuffer){for(let Le=0;Le<ee.locationSize;Le++)p(ee.location+Le,ie.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Le=0;Le<ee.locationSize;Le++)m(ee.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Le=0;Le<ee.locationSize;Le++)S(ee.location+Le,de/ee.locationSize,Xe,ne,Be*K,(ke+de/ee.locationSize*Le)*K,oe)}else{if(se.isInstancedBufferAttribute){for(let ie=0;ie<ee.locationSize;ie++)p(ee.location+ie,se.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ie=0;ie<ee.locationSize;ie++)m(ee.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let ie=0;ie<ee.locationSize;ie++)S(ee.location+ie,de/ee.locationSize,Xe,ne,de*K,de/ee.locationSize*ie*K,oe)}}else if(H!==void 0){let ne=H[$];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(ee.location,ne);break;case 3:i.vertexAttrib3fv(ee.location,ne);break;case 4:i.vertexAttrib4fv(ee.location,ne);break;default:i.vertexAttrib1fv(ee.location,ne)}}}}x()}function b(){T();for(let R in n){let L=n[R];for(let N in L){let k=L[N];for(let P in k){let F=k[P];for(let H in F)u(F[H].object),delete F[H];delete k[P]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let N in L){let k=L[N];for(let P in k){let F=k[P];for(let H in F)u(F[H].object),delete F[H];delete k[P]}}delete n[R.id]}function w(R){for(let L in n){let N=n[L];for(let k in N){let P=N[k];if(P[R.id]===void 0)continue;let F=P[R.id];for(let H in F)u(F[H].object),delete F[H];delete P[R.id]}}}function v(R){for(let L in n){let N=n[L],k=R.isInstancedMesh===!0?R.id:0,P=N[k];if(P!==void 0){for(let F in P){let H=P[F];for(let $ in H)u(H[$].object),delete H[$];delete P[F]}delete N[k],Object.keys(N).length===0&&delete n[L]}}}function T(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Hb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let v=w===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Fn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Tn&&!v)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(we("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:E}}function Wb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new an,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,S=x*4,y=p.clippingState||null;l.value=y,y=u(g,d,S,f);for(let b=0;b!==S;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=f;S!==_;++S,y+=4)o.copy(h[S]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Yb(i){let e=[],t=[],n=[],s=i,r=i-Cs+1+Hm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Cs?l=Hm[o-i+Cs-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),S=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let w=E%3*2/3-1,v=E>2?0:-1,T=[w,v,0,w+2/3,v,0,w+2/3,v+1,0,w,v,0,w+2/3,v+1,0,w,v+1,0];x.set(T,_*g*E),S.set(d,m*g*E);let I=[E,E,E,E,E,E];y.set(I,p*g*E)}let b=new Tt;b.setAttribute("position",new ct(x,_)),b.setAttribute("uv",new ct(S,m)),b.setAttribute("faceIndex",new ct(y,p)),n.push(new _t(b,null)),s>Cs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Wm(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $b(i,e,t){return new Xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Xb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Zb(i,e,t){let n=new Float32Array(ar),s=new C(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Xm(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function qm(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function jb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===nc||f===ic)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Yc(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,g=f===nc||f===ic,_=f===Ts||f===sr;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new qc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new qc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===nc?d.mapping=Ts:f===ic&&(d.mapping=sr),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Kb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function Jb(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,_=0;if(g===void 0)return;if(f!==null){let x=f.array;_=f.version;for(let S=0,y=x.length;S<y;S+=3){let b=x[S+0],E=x[S+1],w=x[S+2];d.push(b,E,E,w,w,b)}}else{let x=g.array;_=g.version;for(let S=0,y=x.length/3-1;S<y;S+=3){let b=S+0,E=S+1,w=S+2;d.push(b,E,E,w,w,b)}}let m=new(g.count>=65535?qo:Xo)(d,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Qb(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function eS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tS(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let T=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*b*4*h),w=new Go(E,y,b,h);w.type=Tn,w.needsUpdate=!0;let v=S*4;for(let I=0;I<h;I++){let R=m[I],L=p[I],N=x[I],k=y*b*4*I;for(let P=0;P<R.count;P++){let F=P*v;f===!0&&(s.fromBufferAttribute(R,P),E[k+F+0]=s.x,E[k+F+1]=s.y,E[k+F+2]=s.z,E[k+F+3]=0),g===!0&&(s.fromBufferAttribute(L,P),E[k+F+4]=s.x,E[k+F+5]=s.y,E[k+F+6]=s.z,E[k+F+7]=0),_===!0&&(s.fromBufferAttribute(N,P),E[k+F+8]=s.x,E[k+F+9]=s.y,E[k+F+10]=s.z,E[k+F+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:w,size:new ve(y,b)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function nS(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function sS(i,e,t,n,s,r){let o=new Gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Ki(e,t):void 0}),a=new Gn(e,t,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new Tt;l.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let c=new Wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _t(l,c),h=new Ms(-1,1,1,-1,0,1),d=null,f=null,g=!1,_,m=null,p=[],x=!1;this.setSize=function(S,y){o.setSize(S,y),a.setSize(S,y);for(let b=0;b<p.length;b++){let E=p[b];E.setSize&&E.setSize(S,y)}},this.setEffects=function(S){p=S,x=p.length>0&&p[0].isRenderPass===!0;let y=o.width,b=o.height;for(let E=0;E<p.length;E++){let w=p[E];w.setSize&&w.setSize(y,b)}},this.begin=function(S,y){if(g||S.toneMapping===mi&&p.length===0)return!1;if(m=y,y!==null){let b=y.width,E=y.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return x===!1&&S.setRenderTarget(o),_=S.toneMapping,S.toneMapping=mi,!0},this.hasRenderPass=function(){return x},this.end=function(S,y){S.toneMapping=_,g=!0;let b=o,E=a;for(let w=0;w<p.length;w++){let v=p[w];if(v.enabled!==!1&&(v.render(S,E,b,y),v.needsSwap!==!1)){let T=b;b=E,E=T}}if(d!==S.outputColorSpace||f!==S.toneMapping){d=S.outputColorSpace,f=S.toneMapping,c.defines={},qe.getTransfer(d)===rt&&(c.defines.SRGB_TRANSFER="");let w=iS[f];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(m),S.render(u,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose()}}function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ym[s];if(r===void 0&&(r=new Float32Array(s),Ym[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jc(i,e){let t=$m[e];t===void 0&&(t=new Int32Array(e),$m[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function oS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function aS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function lS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function cS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Km.set(n),i.uniformMatrix2fv(this.addr,!1,Km),en(t,n)}}function uS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;jm.set(n),i.uniformMatrix3fv(this.addr,!1,jm),en(t,n)}}function hS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Zm.set(n),i.uniformMatrix4fv(this.addr,!1,Zm),en(t,n)}}function dS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function pS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function gS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function _S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function xS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function vS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Md.compareFunction=t.isReversedDepthBuffer()?Gc:Hc,r=Md):r=dg,t.setTexture2D(e||r,s)}function bS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pg,s)}function SS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mg,s)}function MS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fg,s)}function ES(i){switch(i){case 5126:return rS;case 35664:return oS;case 35665:return aS;case 35666:return lS;case 35674:return cS;case 35675:return uS;case 35676:return hS;case 5124:case 35670:return dS;case 35667:case 35671:return fS;case 35668:case 35672:return pS;case 35669:case 35673:return mS;case 5125:return gS;case 36294:return yS;case 36295:return _S;case 36296:return xS;case 35678:case 36198:case 36298:case 36306:case 35682:return vS;case 35679:case 36299:case 36307:return bS;case 35680:case 36300:case 36308:case 36293:return SS;case 36289:case 36303:case 36311:case 36292:return MS}}function TS(i,e){i.uniform1fv(this.addr,e)}function wS(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function AS(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function CS(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function IS(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function RS(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function PS(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function LS(i,e){i.uniform1iv(this.addr,e)}function BS(i,e){i.uniform2iv(this.addr,e)}function DS(i,e){i.uniform3iv(this.addr,e)}function NS(i,e){i.uniform4iv(this.addr,e)}function FS(i,e){i.uniform1uiv(this.addr,e)}function OS(i,e){i.uniform2uiv(this.addr,e)}function US(i,e){i.uniform3uiv(this.addr,e)}function kS(i,e){i.uniform4uiv(this.addr,e)}function zS(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Md:o=dg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function VS(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pg,r[o])}function HS(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mg,r[o])}function GS(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fg,r[o])}function WS(i){switch(i){case 5126:return TS;case 35664:return wS;case 35665:return AS;case 35666:return CS;case 35674:return IS;case 35675:return RS;case 35676:return PS;case 5124:case 35670:return LS;case 35667:case 35671:return BS;case 35668:case 35672:return DS;case 35669:case 35673:return NS;case 5125:return FS;case 36294:return OS;case 36295:return US;case 36296:return kS;case 35678:case 36198:case 36298:case 36306:case 35682:return zS;case 35679:case 36299:case 36307:return VS;case 35680:case 36300:case 36308:case 36293:return HS;case 36289:case 36303:case 36311:case 36292:return GS}}function Jm(i,e){i.seq.push(e),i.map[e.id]=e}function XS(i,e,t){let n=i.name,s=n.length;for(bd.lastIndex=0;;){let r=bd.exec(n),o=bd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jm(t,c===void 0?new Ed(a,i,e):new Td(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wd(a),Jm(t,h)),t=h}}}function Qm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function $S(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ZS(i){qe._getMatrix(eg,qe.workingColorSpace,i);let e=`mat3( ${eg.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Vo:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$S(i.getShaderSource(e),a)}else return r}function jS(i,e){let t=ZS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function JS(i,e){let t=KS[e];return t===void 0?(we("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function QS(){qe.getLuminanceCoefficients(Xc);let i=Xc.x.toFixed(4),e=Xc.y.toFixed(4),t=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function tM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Aa(i){return i!==""}function ng(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ig(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ad(i){return i.replace(iM,rM)}function rM(i,e){let t=Ye[e];if(t===void 0){let n=sM.get(e);if(n!==void 0)t=Ye[n],we('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ad(t)}function sg(i){return i.replace(oM,aM)}function aM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cM(i){return lM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function hM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":uM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}function fM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function mM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pM[i.combine]||"ENVMAP_BLENDING_NONE"}function gM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=cM(t),c=hM(t),u=fM(t),h=mM(t),d=gM(t),f=eM(t),g=tM(r),_=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(m=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==mi?JS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,jS("linearToOutputTexel",t.outputColorSpace),QS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),o=Ad(o),o=ng(o,t),o=ig(o,t),a=Ad(a),a=ng(a,t),a=ig(a,t),o=sg(o),a=sg(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=x+m+o,y=x+p+a,b=Qm(s,s.VERTEX_SHADER,S),E=Qm(s,s.FRAGMENT_SHADER,y);s.attachShader(_,b),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(E)||"",P=L.trim(),F=N.trim(),H=k.trim(),$=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,E);else{let se=tg(s,b,"vertex"),ne=tg(s,E,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+se+`
`+ne)}else P!==""?we("WebGLProgram: Program Info Log:",P):(F===""||H==="")&&(ee=!1);ee&&(R.diagnostics={runnable:$,programLog:P,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(b),s.deleteShader(E),v=new ro(s,_),T=nM(s,_)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,qS)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}function xM(i){return i===As||i===ba||i===Sa}function vM(i,e,t,n,s,r){let o=new Xr,a=new Cd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,I,R,L,N){let k=R.fog,P=L.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=e.get(v.envMap||F,H),ee=$&&$.mapping===ma?$.image.height:null,se=f[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&we("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,de=ne!==void 0?ne.length:0,Ue=0;P.morphAttributes.position!==void 0&&(Ue=1),P.morphAttributes.normal!==void 0&&(Ue=2),P.morphAttributes.color!==void 0&&(Ue=3);let Je,Xe,K,oe;if(se){let Ee=Li[se];Je=Ee.vertexShader,Xe=Ee.fragmentShader}else{Je=v.vertexShader,Xe=v.fragmentShader;let Ee=a.getVertexShaderStage(v),Lt=a.getFragmentShaderStage(v);a.update(v,Ee,Lt),K=Ee.id,oe=Lt.id}let ie=i.getRenderTarget(),Be=i.state.buffers.depth.getReversed(),ke=L.isInstancedMesh===!0,Le=L.isBatchedMesh===!0,Et=!!v.map,Ke=!!v.matcap,pt=!!$,nt=!!v.aoMap,et=!!v.lightMap,Gt=!!v.bumpMap&&v.wireframe===!1,$t=!!v.normalMap,rn=!!v.displacementMap,un=!!v.emissiveMap,Pt=!!v.metalnessMap,Wt=!!v.roughnessMap,U=v.anisotropy>0,Pn=v.clearcoat>0,at=v.dispersion>0,B=v.iridescence>0,M=v.sheen>0,V=v.transmission>0,X=U&&!!v.anisotropyMap,Z=Pn&&!!v.clearcoatMap,re=Pn&&!!v.clearcoatNormalMap,le=Pn&&!!v.clearcoatRoughnessMap,j=B&&!!v.iridescenceMap,Q=B&&!!v.iridescenceThicknessMap,ce=M&&!!v.sheenColorMap,Ce=M&&!!v.sheenRoughnessMap,fe=!!v.specularMap,ue=!!v.specularColorMap,Pe=!!v.specularIntensityMap,De=V&&!!v.transmissionMap,Ve=V&&!!v.thicknessMap,O=!!v.gradientMap,ae=!!v.alphaMap,J=v.alphaTest>0,he=!!v.alphaHash,ye=!!v.extensions,te=mi;v.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ae={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:Je,fragmentShader:Xe,defines:v.defines,customVertexShaderID:K,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Le,batchingColor:Le&&L._colorsTexture!==null,instancing:ke,instancingColor:ke&&L.instanceColor!==null,instancingMorph:ke&&L.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Et,matcap:Ke,envMap:pt,envMapMode:pt&&$.mapping,envMapCubeUVHeight:ee,aoMap:nt,lightMap:et,bumpMap:Gt,normalMap:$t,displacementMap:rn,emissiveMap:un,normalMapObjectSpace:$t&&v.normalMapType===Cm,normalMapTangentSpace:$t&&v.normalMapType===Vc,packedNormalMap:$t&&v.normalMapType===Vc&&xM(v.normalMap.format),metalnessMap:Pt,roughnessMap:Wt,anisotropy:U,anisotropyMap:X,clearcoat:Pn,clearcoatMap:Z,clearcoatNormalMap:re,clearcoatRoughnessMap:le,dispersion:at,iridescence:B,iridescenceMap:j,iridescenceThicknessMap:Q,sheen:M,sheenColorMap:ce,sheenRoughnessMap:Ce,specularMap:fe,specularColorMap:ue,specularIntensityMap:Pe,transmission:V,transmissionMap:De,thicknessMap:Ve,gradientMap:O,opaque:v.transparent===!1&&v.blending===Js&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:J,alphaHash:he,combine:v.combine,mapUv:Et&&g(v.map.channel),aoMapUv:nt&&g(v.aoMap.channel),lightMapUv:et&&g(v.lightMap.channel),bumpMapUv:Gt&&g(v.bumpMap.channel),normalMapUv:$t&&g(v.normalMap.channel),displacementMapUv:rn&&g(v.displacementMap.channel),emissiveMapUv:un&&g(v.emissiveMap.channel),metalnessMapUv:Pt&&g(v.metalnessMap.channel),roughnessMapUv:Wt&&g(v.roughnessMap.channel),anisotropyMapUv:X&&g(v.anisotropyMap.channel),clearcoatMapUv:Z&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(v.sheenRoughnessMap.channel),specularMapUv:fe&&g(v.specularMap.channel),specularColorMapUv:ue&&g(v.specularColorMap.channel),specularIntensityMapUv:Pe&&g(v.specularIntensityMap.channel),transmissionMapUv:De&&g(v.transmissionMap.channel),thicknessMapUv:Ve&&g(v.thicknessMap.channel),alphaMapUv:ae&&g(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&($t||U),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Et||ae),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&$t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ue,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Et&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===rt,decodeVideoTextureEmissive:un&&v.emissiveMap.isVideoTexture===!0&&qe.getTransfer(v.emissiveMap.colorSpace)===rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===hn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function m(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)T.push(I),T.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(T,v),x(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function p(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let T=f[v.type],I;if(T){let R=Li[T];I=zm.clone(R.uniforms)}else I=v.uniforms;return I}function y(v,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new yM(i,T,v,s),c.push(I),u.set(T,I)),I}function b(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function w(){a.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:S,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:w}}function bM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function SM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function og(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ag(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function l(d,f,g,_,m,p){let x=a(d,f,g,_,m,p);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):t.push(x)}function c(d,f,g,_,m,p){let x=a(d,f,g,_,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f,g){t.length>1&&t.sort(d||SM),n.length>1&&n.sort(f||og),s.length>1&&s.sort(f||og),g&&(t.reverse(),n.reverse(),s.reverse())}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function MM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ag,i.set(n,[o])):s>=r.length?(o=new ag,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Se};break;case"SpotLight":t={position:new C,direction:new C,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function TM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function AM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CM(i){let e=new EM,t=TM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new be,o=new be;function a(c){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,S=0,y=0,b=0,E=0,w=0;c.sort(AM);for(let T=0,I=c.length;T<I;T++){let R=c[T],L=R.color,N=R.intensity,k=R.distance,P=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===As?P=R.shadow.map.texture:P=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=L.r*N,h+=L.g*N,d+=L.b*N;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],N);w++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,$=t.get(R);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=F,f++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(L).multiplyScalar(N),F.distance=k,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;let H=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,H.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[_]=H.matrix,R.castShadow){let $=t.get(R);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=P,y++}_++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(L).multiplyScalar(N),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let H=R.shadow,$=t.get(R);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(N),F.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let v=n.hash;(v.directionalLength!==f||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==m||v.hemiLength!==p||v.numDirectionalShadows!==x||v.numPointShadows!==S||v.numSpotShadows!==y||v.numSpotMaps!==b||v.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,v.directionalLength=f,v.pointLength=g,v.spotLength=_,v.rectAreaLength=m,v.hemiLength=p,v.numDirectionalShadows=x,v.numPointShadows=S,v.numSpotShadows=y,v.numSpotMaps=b,v.numLightProbes=w,n.version=wM++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let S=c[p];if(S.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(S.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function lg(i){let e=new CM(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){t.push(d)}function a(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function IM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lg(i),e.set(s,[a])):r>=o.length?(a=new lg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function DM(i,e,t){let n=new Zi,s=new ve,r=new ve,o=new ut,a=new Xl,l=new ql,c={},u=t.maxTextureSize,h={[xn]:hn,[hn]:xn,[ln]:ln},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:RM,fragmentShader:PM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let p=this.type;this.render=function(E,w,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===sm&&(we("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=fa);let T=i.getRenderTarget(),I=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ii),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==this.type;N&&w.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(P=>P.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,P=E.length;k<P;k++){let F=E[k],H=F.shadow;if(H===void 0){we("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ee,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Qr){if(F.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Gn(s.x,s.y,{format:As,type:Ri,minFilter:kt,magFilter:kt,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new Ki(s.x,s.y,Tn),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=Ei,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut}else F.isPointLight?(H.map=new Yc(s.x),H.map.depthTexture=new Gl(s.x,ti)):(H.map=new Gn(s.x,s.y),H.map.depthTexture=new Ki(s.x,s.y,ti)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=Ei,this.type===fa?(H.map.depthTexture.compareFunction=ee?Gc:Hc,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut);H.camera.updateProjectionMatrix()}let se=H.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<se;ne++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(H.map),i.clear());let de=H.getViewport(ne);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),L.viewport(o)}if(F.isPointLight){let de=H.camera,Ue=H.matrix,Je=F.distance||de.far;Je!==de.far&&(de.far=Je,de.updateProjectionMatrix()),wa.setFromMatrixPosition(F.matrixWorld),de.position.copy(wa),Sd.copy(de.position),Sd.add(LM[ne]),de.up.copy(BM[ne]),de.lookAt(Sd),de.updateMatrixWorld(),Ue.makeTranslation(-wa.x,-wa.y,-wa.z),cg.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cg,de.coordinateSystem,de.reversedDepth)}else H.updateMatrices(F);n=H.getFrustum(),y(w,v,H.camera,F,this.type)}H.isPointLightShadow!==!0&&this.type===Qr&&x(H,v),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,I,R)};function x(E,w){let v=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Gn(s.x,s.y,{format:As,type:Ri})),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,v,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,v,f,_,null)}function S(E,w,v,T){let I=null,R=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)I=R;else if(I=v.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=I.uuid,N=w.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let P=k[N];P===void 0&&(P=I.clone(),k[N]=P,w.addEventListener("dispose",b)),I=P}if(I.visible=w.visible,I.wireframe=w.wireframe,T===Qr?I.side=w.shadowSide!==null?w.shadowSide:w.side:I.side=w.shadowSide!==null?w.shadowSide:h[w.side],I.alphaMap=w.alphaMap,I.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,I.map=w.map,I.clipShadows=w.clipShadows,I.clippingPlanes=w.clippingPlanes,I.clipIntersection=w.clipIntersection,I.displacementMap=w.displacementMap,I.displacementScale=w.displacementScale,I.displacementBias=w.displacementBias,I.wireframeLinewidth=w.wireframeLinewidth,I.linewidth=w.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=i.properties.get(I);L.light=v}return I}function y(E,w,v,T,I){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Qr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let N=e.update(E),k=E.material;if(Array.isArray(k)){let P=N.groups;for(let F=0,H=P.length;F<H;F++){let $=P[F],ee=k[$.materialIndex];if(ee&&ee.visible){let se=S(E,ee,T,I);E.onBeforeShadow(i,E,w,v,N,se,$),i.renderBufferDirect(v,null,N,se,E,$),E.onAfterShadow(i,E,w,v,N,se,$)}}}else if(k.visible){let P=S(E,k,T,I);E.onBeforeShadow(i,E,w,v,N,P,null),i.renderBufferDirect(v,null,N,P,E,null),E.onAfterShadow(i,E,w,v,N,P,null)}}let L=E.children;for(let N=0,k=L.length;N<k;N++)y(L[N],w,v,T,I)}function b(E){E.target.removeEventListener("dispose",b);for(let v in c){let T=c[v],I=E.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}}function NM(i,e){function t(){let O=!1,ae=new ut,J=null,he=new ut(0,0,0,0);return{setMask:function(ye){J!==ye&&!O&&(i.colorMask(ye,ye,ye,ye),J=ye)},setLocked:function(ye){O=ye},setClear:function(ye,te,Ae,Ee,Lt){Lt===!0&&(ye*=Ee,te*=Ee,Ae*=Ee),ae.set(ye,te,Ae,Ee),he.equals(ae)===!1&&(i.clearColor(ye,te,Ae,Ee),he.copy(ae))},reset:function(){O=!1,J=null,he.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,J=null,he=null,ye=null;return{setReversed:function(te){if(ae!==te){let Ae=e.get("EXT_clip_control");te?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ae=te;let Ee=ye;ye=null,this.setClear(Ee)}},getReversed:function(){return ae},setTest:function(te){te?ie(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(te){J!==te&&!O&&(i.depthMask(te),J=te)},setFunc:function(te){if(ae&&(te=Um[te]),he!==te){switch(te){case Il:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case Dl:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=te}},setLocked:function(te){O=te},setClear:function(te){ye!==te&&(ye=te,ae&&(te=1-te),i.clearDepth(te))},reset:function(){O=!1,J=null,he=null,ye=null,ae=!1}}}function s(){let O=!1,ae=null,J=null,he=null,ye=null,te=null,Ae=null,Ee=null,Lt=null;return{setTest:function(bt){O||(bt?ie(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(bt){ae!==bt&&!O&&(i.stencilMask(bt),ae=bt)},setFunc:function(bt,xi,vi){(J!==bt||he!==xi||ye!==vi)&&(i.stencilFunc(bt,xi,vi),J=bt,he=xi,ye=vi)},setOp:function(bt,xi,vi){(te!==bt||Ae!==xi||Ee!==vi)&&(i.stencilOp(bt,xi,vi),te=bt,Ae=xi,Ee=vi)},setLocked:function(bt){O=bt},setClear:function(bt){Lt!==bt&&(i.clearStencil(bt),Lt=bt)},reset:function(){O=!1,ae=null,J=null,he=null,ye=null,te=null,Ae=null,Ee=null,Lt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,S=null,y=null,b=null,E=null,w=null,v=new Se(0,0,0),T=0,I=!1,R=null,L=null,N=null,k=null,P=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(ee)[1]),H=$>=1):ee.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),H=$>=2);let se=null,ne={},de=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),Je=new ut().fromArray(de),Xe=new ut().fromArray(Ue);function K(O,ae,J,he){let ye=new Uint8Array(4),te=i.createTexture();i.bindTexture(O,te),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<J;Ae++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ae+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return te}let oe={};oe[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Qs),Gt(!1),$t(Xh),ie(i.CULL_FACE),nt(Ii);function ie(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Be(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ke(O,ae){return d[O]!==ae?(i.bindFramebuffer(O,ae),d[O]=ae,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Le(O,ae){let J=g,he=!1;if(O){J=f.get(ae),J===void 0&&(J=[],f.set(ae,J));let ye=O.textures;if(J.length!==ye.length||J[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Ae=ye.length;te<Ae;te++)J[te]=i.COLOR_ATTACHMENT0+te;J.length=ye.length,he=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,he=!0);he&&i.drawBuffers(J)}function Et(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Ke={[gs]:i.FUNC_ADD,[om]:i.FUNC_SUBTRACT,[am]:i.FUNC_REVERSE_SUBTRACT};Ke[lm]=i.MIN,Ke[cm]=i.MAX;let pt={[um]:i.ZERO,[hm]:i.ONE,[dm]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[_m]:i.SRC_ALPHA_SATURATE,[gm]:i.DST_COLOR,[pm]:i.DST_ALPHA,[fm]:i.ONE_MINUS_SRC_COLOR,[Cl]:i.ONE_MINUS_SRC_ALPHA,[ym]:i.ONE_MINUS_DST_COLOR,[mm]:i.ONE_MINUS_DST_ALPHA,[xm]:i.CONSTANT_COLOR,[vm]:i.ONE_MINUS_CONSTANT_COLOR,[bm]:i.CONSTANT_ALPHA,[Sm]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(O,ae,J,he,ye,te,Ae,Ee,Lt,bt){if(O===Ii){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),O!==rm){if(O!==p||bt!==I){if((x!==gs||b!==gs)&&(i.blendEquation(i.FUNC_ADD),x=gs,b=gs),bt)switch(O){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qh:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",O);break}else switch(O){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yh:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",O);break}S=null,y=null,E=null,w=null,v.set(0,0,0),T=0,p=O,I=bt}return}ye=ye||ae,te=te||J,Ae=Ae||he,(ae!==x||ye!==b)&&(i.blendEquationSeparate(Ke[ae],Ke[ye]),x=ae,b=ye),(J!==S||he!==y||te!==E||Ae!==w)&&(i.blendFuncSeparate(pt[J],pt[he],pt[te],pt[Ae]),S=J,y=he,E=te,w=Ae),(Ee.equals(v)===!1||Lt!==T)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Lt),v.copy(Ee),T=Lt),p=O,I=!1}function et(O,ae){O.side===ln?Be(i.CULL_FACE):ie(i.CULL_FACE);let J=O.side===hn;ae&&(J=!J),Gt(J),O.blending===Js&&O.transparent===!1?nt(Ii):nt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let he=O.stencilWrite;a.setTest(he),he&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),un(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(O){R!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),R=O)}function $t(O){O!==nm?(ie(i.CULL_FACE),O!==L&&(O===Xh?i.cullFace(i.BACK):O===im?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),L=O}function rn(O){O!==N&&(H&&i.lineWidth(O),N=O)}function un(O,ae,J){O?(ie(i.POLYGON_OFFSET_FILL),(k!==ae||P!==J)&&(k=ae,P=J,o.getReversed()&&(ae=-ae),i.polygonOffset(ae,J))):Be(i.POLYGON_OFFSET_FILL)}function Pt(O){O?ie(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Wt(O){O===void 0&&(O=i.TEXTURE0+F-1),se!==O&&(i.activeTexture(O),se=O)}function U(O,ae,J){J===void 0&&(se===null?J=i.TEXTURE0+F-1:J=se);let he=ne[J];he===void 0&&(he={type:void 0,texture:void 0},ne[J]=he),(he.type!==O||he.texture!==ae)&&(se!==J&&(i.activeTexture(J),se=J),i.bindTexture(O,ae||oe[O]),he.type=O,he.texture=ae)}function Pn(){let O=ne[se];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function M(){try{i.texSubImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function V(){try{i.texSubImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function re(){try{i.texStorage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function le(){try{i.texStorage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function j(){try{i.texImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Q(){try{i.texImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function ce(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function Ce(O,ae){h[O]!==ae&&(i.pixelStorei(O,ae),h[O]=ae)}function fe(O){Je.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Je.copy(O))}function ue(O){Xe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Xe.copy(O))}function Pe(O,ae){let J=c.get(ae);J===void 0&&(J=new WeakMap,c.set(ae,J));let he=J.get(O);he===void 0&&(he=i.getUniformBlockIndex(ae,O.name),J.set(O,he))}function De(O,ae){let he=c.get(ae).get(O);l.get(ae)!==he&&(i.uniformBlockBinding(ae,he,O.__bindingPointIndex),l.set(ae,he))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},se=null,ne={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,S=null,y=null,b=null,E=null,w=null,v=new Se(0,0,0),T=0,I=!1,R=null,L=null,N=null,k=null,P=null,Je.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Be,bindFramebuffer:ke,drawBuffers:Le,useProgram:Et,setBlending:nt,setMaterial:et,setFlipSided:Gt,setCullFace:$t,setLineWidth:rn,setPolygonOffset:un,setScissorTest:Pt,activeTexture:Wt,bindTexture:U,unbindTexture:Pn,compressedTexImage2D:at,compressedTexImage3D:B,texImage2D:j,texImage3D:Q,pixelStorei:Ce,getParameter:ce,updateUBOMapping:Pe,uniformBlockBinding:De,texStorage2D:re,texStorage3D:le,texSubImage2D:M,texSubImage3D:V,compressedTexSubImage2D:X,compressedTexSubImage3D:Z,scissor:fe,viewport:ue,reset:Ve}}function FM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,h=new Set,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(B,M){return g?new OffscreenCanvas(B,M):Hr("canvas")}function m(B,M,V){let X=1,Z=at(B);if((Z.width>V||Z.height>V)&&(X=V/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let re=Math.floor(X*Z.width),le=Math.floor(X*Z.height);d===void 0&&(d=_(re,le));let j=M?_(re,le):d;return j.width=re,j.height=le,j.getContext("2d").drawImage(B,0,0,re,le),we("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+le+")."),j}else return"data"in B&&we("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),B;return B}function p(B){return B.generateMipmaps}function x(B){i.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(B,M,V,X,Z,re=!1){if(B!==null){if(i[B]!==void 0)return i[B];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let le;X&&(le=e.get("EXT_texture_norm16"),le||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&le&&(j=le.R16_EXT),V===i.SHORT&&le&&(j=le.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),M===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&le&&(j=le.RG16_EXT),V===i.SHORT&&le&&(j=le.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&le&&(j=le.RGB16_EXT),V===i.SHORT&&le&&(j=le.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let Q=re?Vo:qe.getTransfer(Z);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Q===rt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&le&&(j=le.RGBA16_EXT),V===i.SHORT&&le&&(j=le.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(B,M){let V;return B?M===null||M===ti||M===no?V=i.DEPTH24_STENCIL8:M===Tn?V=i.DEPTH32F_STENCIL8:M===to&&(V=i.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ti||M===no?V=i.DEPTH_COMPONENT24:M===Tn?V=i.DEPTH_COMPONENT32F:M===to&&(V=i.DEPTH_COMPONENT16),V}function E(B,M){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ut&&B.minFilter!==kt?Math.log2(Math.max(M.width,M.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?M.mipmaps.length:1}function w(B){let M=B.target;M.removeEventListener("dispose",w),T(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&h.delete(M)}function v(B){let M=B.target;M.removeEventListener("dispose",v),R(M)}function T(B){let M=n.get(B);if(M.__webglInit===void 0)return;let V=B.source,X=f.get(V);if(X){let Z=X[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&I(B),Object.keys(X).length===0&&f.delete(V)}n.remove(B)}function I(B){let M=n.get(B);i.deleteTexture(M.__webglTexture);let V=B.source,X=f.get(V);delete X[M.__cacheKey],o.memory.textures--}function R(B){let M=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let Z=0;Z<M.__webglFramebuffer[X].length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[X][Z]);else i.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)i.deleteFramebuffer(M.__webglFramebuffer[X]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=B.textures;for(let X=0,Z=V.length;X<Z;X++){let re=n.get(V[X]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(V[X])}n.remove(B)}let L=0;function N(){L=0}function k(){return L}function P(B){L=B}function F(){let B=L;return B>=s.maxTextures&&we("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),L+=1,B}function H(B){let M=[];return M.push(B.wrapS),M.push(B.wrapT),M.push(B.wrapR||0),M.push(B.magFilter),M.push(B.minFilter),M.push(B.anisotropy),M.push(B.internalFormat),M.push(B.format),M.push(B.type),M.push(B.generateMipmaps),M.push(B.premultiplyAlpha),M.push(B.flipY),M.push(B.unpackAlignment),M.push(B.colorSpace),M.join()}function $(B,M){let V=n.get(B);if(B.isVideoTexture&&U(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&V.__version!==B.version){let X=B.image;if(X===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(V,B,M);return}}else B.isExternalTexture&&(V.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function ee(B,M){let V=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&V.__version!==B.version){Be(V,B,M);return}else B.isExternalTexture&&(V.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function se(B,M){let V=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&V.__version!==B.version){Be(V,B,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function ne(B,M){let V=n.get(B);if(B.isCubeDepthTexture!==!0&&B.version>0&&V.__version!==B.version){ke(V,B,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let de={[Hn]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[zr]:i.MIRRORED_REPEAT},Ue={[Ut]:i.NEAREST,[sc]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Je={[Im]:i.NEVER,[Dm]:i.ALWAYS,[Rm]:i.LESS,[Hc]:i.LEQUAL,[Pm]:i.EQUAL,[Gc]:i.GEQUAL,[Lm]:i.GREATER,[Bm]:i.NOTEQUAL};function Xe(B,M){if(M.type===Tn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===kt||M.magFilter===eo||M.magFilter===rr||M.magFilter===gi||M.minFilter===kt||M.minFilter===eo||M.minFilter===rr||M.minFilter===gi)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,de[M.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,de[M.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,de[M.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Ue[M.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Ue[M.minFilter]),M.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Je[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ut||M.minFilter!==rr&&M.minFilter!==gi||M.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function K(B,M){let V=!1;B.__webglInit===void 0&&(B.__webglInit=!0,M.addEventListener("dispose",w));let X=M.source,Z=f.get(X);Z===void 0&&(Z={},f.set(X,Z));let re=H(M);if(re!==B.__cacheKey){Z[re]===void 0&&(Z[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Z[re].usedTimes++;let le=Z[B.__cacheKey];le!==void 0&&(Z[B.__cacheKey].usedTimes--,le.usedTimes===0&&I(M)),B.__cacheKey=re,B.__webglTexture=Z[re].texture}return V}function oe(B,M,V){return Math.floor(Math.floor(B/V)/M)}function ie(B,M,V,X){let re=B.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,X,M.data);else{re.sort((Ce,fe)=>Ce.start-fe.start);let le=0;for(let Ce=1;Ce<re.length;Ce++){let fe=re[le],ue=re[Ce],Pe=fe.start+fe.count,De=oe(ue.start,M.width,4),Ve=oe(fe.start,M.width,4);ue.start<=Pe+1&&De===Ve&&oe(ue.start+ue.count-1,M.width,4)===De?fe.count=Math.max(fe.count,ue.start+ue.count-fe.start):(++le,re[le]=ue)}re.length=le+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ce=0,fe=re.length;Ce<fe;Ce++){let ue=re[Ce],Pe=Math.floor(ue.start/4),De=Math.ceil(ue.count/4),Ve=Pe%M.width,O=Math.floor(Pe/M.width),ae=De,J=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ve,O,ae,J,V,X,M.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Be(B,M,V){let X=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=i.TEXTURE_3D);let Z=K(B,M),re=M.source;t.bindTexture(X,B.__webglTexture,i.TEXTURE0+V);let le=n.get(re);if(re.version!==le.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let J=qe.getPrimaries(qe.workingColorSpace),he=M.colorSpace===is?null:qe.getPrimaries(M.colorSpace),ye=M.colorSpace===is||J===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=m(M.image,!1,s.maxTextureSize);Q=Pn(M,Q);let ce=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),fe=y(M.internalFormat,ce,Ce,M.normalized,M.colorSpace,M.isVideoTexture);Xe(X,M);let ue,Pe=M.mipmaps,De=M.isVideoTexture!==!0,Ve=le.__version===void 0||Z===!0,O=re.dataReady,ae=E(M,Q);if(M.isDepthTexture)fe=b(M.format===ws,M.type),Ve&&(De?t.texStorage2D(i.TEXTURE_2D,1,fe,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,fe,Q.width,Q.height,0,ce,Ce,null));else if(M.isDataTexture)if(Pe.length>0){De&&Ve&&t.texStorage2D(i.TEXTURE_2D,ae,fe,Pe[0].width,Pe[0].height);for(let J=0,he=Pe.length;J<he;J++)ue=Pe[J],De?O&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,Ce,ue.data):t.texImage2D(i.TEXTURE_2D,J,fe,ue.width,ue.height,0,ce,Ce,ue.data);M.generateMipmaps=!1}else De?(Ve&&t.texStorage2D(i.TEXTURE_2D,ae,fe,Q.width,Q.height),O&&ie(M,Q,ce,Ce)):t.texImage2D(i.TEXTURE_2D,0,fe,Q.width,Q.height,0,ce,Ce,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){De&&Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,fe,Pe[0].width,Pe[0].height,Q.depth);for(let J=0,he=Pe.length;J<he;J++)if(ue=Pe[J],M.format!==wn)if(ce!==null)if(De){if(O)if(M.layerUpdates.size>0){let ye=md(ue.width,ue.height,M.format,M.type);for(let te of M.layerUpdates){let Ae=ue.data.subarray(te*ye/ue.data.BYTES_PER_ELEMENT,(te+1)*ye/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,te,ue.width,ue.height,1,ce,Ae)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,Q.depth,ce,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,fe,ue.width,ue.height,Q.depth,0,ue.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,Q.depth,ce,Ce,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,fe,ue.width,ue.height,Q.depth,0,ce,Ce,ue.data)}else{De&&Ve&&t.texStorage2D(i.TEXTURE_2D,ae,fe,Pe[0].width,Pe[0].height);for(let J=0,he=Pe.length;J<he;J++)ue=Pe[J],M.format!==wn?ce!==null?De?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,J,fe,ue.width,ue.height,0,ue.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?O&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,Ce,ue.data):t.texImage2D(i.TEXTURE_2D,J,fe,ue.width,ue.height,0,ce,Ce,ue.data)}else if(M.isDataArrayTexture)if(De){if(Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,fe,Q.width,Q.height,Q.depth),O)if(M.layerUpdates.size>0){let J=md(Q.width,Q.height,M.format,M.type);for(let he of M.layerUpdates){let ye=Q.data.subarray(he*J/Q.data.BYTES_PER_ELEMENT,(he+1)*J/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,Q.width,Q.height,1,ce,Ce,ye)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,Ce,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,Q.width,Q.height,Q.depth,0,ce,Ce,Q.data);else if(M.isData3DTexture)De?(Ve&&t.texStorage3D(i.TEXTURE_3D,ae,fe,Q.width,Q.height,Q.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,Ce,Q.data)):t.texImage3D(i.TEXTURE_3D,0,fe,Q.width,Q.height,Q.depth,0,ce,Ce,Q.data);else if(M.isFramebufferTexture){if(Ve)if(De)t.texStorage2D(i.TEXTURE_2D,ae,fe,Q.width,Q.height);else{let J=Q.width,he=Q.height;for(let ye=0;ye<ae;ye++)t.texImage2D(i.TEXTURE_2D,ye,fe,J,he,0,ce,Ce,null),J>>=1,he>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let J=i.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),Q.parentNode!==J){J.appendChild(Q),h.add(M),J.onpaint=he=>{let ye=he.changedElements;for(let te of h)ye.includes(te.image)&&(te.needsUpdate=!0)},J.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let ye=i.RGBA,te=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,te,Ae,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(De&&Ve){let J=at(Pe[0]);t.texStorage2D(i.TEXTURE_2D,ae,fe,J.width,J.height)}for(let J=0,he=Pe.length;J<he;J++)ue=Pe[J],De?O&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ce,Ce,ue):t.texImage2D(i.TEXTURE_2D,J,fe,ce,Ce,ue);M.generateMipmaps=!1}else if(De){if(Ve){let J=at(Q);t.texStorage2D(i.TEXTURE_2D,ae,fe,J.width,J.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ce,Q)}else t.texImage2D(i.TEXTURE_2D,0,fe,ce,Ce,Q);p(M)&&x(X),le.__version=re.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function ke(B,M,V){if(M.image.length!==6)return;let X=K(B,M),Z=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+V);let re=n.get(Z);if(Z.version!==re.__version||X===!0){t.activeTexture(i.TEXTURE0+V);let le=qe.getPrimaries(qe.workingColorSpace),j=M.colorSpace===is?null:qe.getPrimaries(M.colorSpace),Q=M.colorSpace===is||le===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,Ce=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let te=0;te<6;te++)!ce&&!Ce?fe[te]=m(M.image[te],!0,s.maxCubemapSize):fe[te]=Ce?M.image[te].image:M.image[te],fe[te]=Pn(M,fe[te]);let ue=fe[0],Pe=r.convert(M.format,M.colorSpace),De=r.convert(M.type),Ve=y(M.internalFormat,Pe,De,M.normalized,M.colorSpace),O=M.isVideoTexture!==!0,ae=re.__version===void 0||X===!0,J=Z.dataReady,he=E(M,ue);Xe(i.TEXTURE_CUBE_MAP,M);let ye;if(ce){O&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ve,ue.width,ue.height);for(let te=0;te<6;te++){ye=fe[te].mipmaps;for(let Ae=0;Ae<ye.length;Ae++){let Ee=ye[Ae];M.format!==wn?Pe!==null?O?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,0,0,Ee.width,Ee.height,Pe,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,Ve,Ee.width,Ee.height,0,Ee.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,0,0,Ee.width,Ee.height,Pe,De,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,Ve,Ee.width,Ee.height,0,Pe,De,Ee.data)}}}else{if(ye=M.mipmaps,O&&ae){ye.length>0&&he++;let te=at(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ve,te.width,te.height)}for(let te=0;te<6;te++)if(Ce){O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,fe[te].width,fe[te].height,Pe,De,fe[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ve,fe[te].width,fe[te].height,0,Pe,De,fe[te].data);for(let Ae=0;Ae<ye.length;Ae++){let Lt=ye[Ae].image[te].image;O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,0,0,Lt.width,Lt.height,Pe,De,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,Ve,Lt.width,Lt.height,0,Pe,De,Lt.data)}}else{O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Pe,De,fe[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ve,Pe,De,fe[te]);for(let Ae=0;Ae<ye.length;Ae++){let Ee=ye[Ae];O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,0,0,Pe,De,Ee.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,Ve,Pe,De,Ee.image[te])}}}p(M)&&x(i.TEXTURE_CUBE_MAP),re.__version=Z.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function Le(B,M,V,X,Z,re){let le=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=y(V.internalFormat,le,j,V.normalized,V.colorSpace),ce=n.get(M),Ce=n.get(V);if(Ce.__renderTarget=M,!ce.__hasExternalTextures){let fe=Math.max(1,M.width>>re),ue=Math.max(1,M.height>>re);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,Q,fe,ue,M.depth,0,le,j,null):t.texImage2D(Z,re,Q,fe,ue,0,le,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Wt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Z,Ce.__webglTexture,0,Pt(M)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Z,Ce.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(B,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,B),M.depthBuffer){let X=M.depthTexture,Z=X&&X.isDepthTexture?X.type:null,re=b(M.stencilBuffer,Z),le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Wt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(M),re,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(M),re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,re,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,B)}else{let X=M.textures;for(let Z=0;Z<X.length;Z++){let re=X[Z],le=r.convert(re.format,re.colorSpace),j=r.convert(re.type),Q=y(re.internalFormat,le,j,re.normalized,re.colorSpace);Wt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(M),Q,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(B,M,V){let X=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(M.depthTexture);if(Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,M.depthTexture.addEventListener("dispose",w)),Z.__webglTexture===void 0){Z.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,M.depthTexture);let ce=r.convert(M.depthTexture.format),Ce=r.convert(M.depthTexture.type),fe;M.depthTexture.format===Ei?fe=i.DEPTH_COMPONENT24:M.depthTexture.format===ws&&(fe=i.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,fe,M.width,M.height,0,ce,Ce,null)}}else $(M.depthTexture,0);let re=Z.__webglTexture,le=Pt(M),j=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Q=M.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ei)Wt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,j,re,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Q,j,re,0);else if(M.depthTexture.format===ws)Wt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,j,re,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Q,j,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(B){let M=n.get(B),V=B.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==B.depthTexture){let X=B.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=X}if(B.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let X=0;X<6;X++)Ke(M.__webglFramebuffer[X],B,X);else{let X=B.texture.mipmaps;X&&X.length>0?Ke(M.__webglFramebuffer[0],B,0):Ke(M.__webglFramebuffer,B,0)}else if(V){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=i.createRenderbuffer(),Et(M.__webglDepthbuffer[X],B,!1);else{let Z=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,re)}}else{let X=B.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Et(M.__webglDepthbuffer,B,!1);else{let Z=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(B,M,V){let X=n.get(B);M!==void 0&&Le(X.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&pt(B)}function et(B){let M=B.texture,V=n.get(B),X=n.get(M);B.addEventListener("dispose",v);let Z=B.textures,re=B.isWebGLCubeRenderTarget===!0,le=Z.length>1;if(le||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=M.version,o.memory.textures++),re){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<M.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(le)for(let j=0,Q=Z.length;j<Q;j++){let ce=n.get(Z[j]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Wt(B)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<Z.length;j++){let Q=Z[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ce=r.convert(Q.format,Q.colorSpace),Ce=r.convert(Q.type),fe=y(Q.internalFormat,ce,Ce,Q.normalized,Q.colorSpace,B.isXRRenderTarget===!0),ue=Pt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,fe,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(V.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps&&M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Le(V.__webglFramebuffer[j][Q],B,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Le(V.__webglFramebuffer[j],B,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(M)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let j=0,Q=Z.length;j<Q;j++){let ce=Z[j],Ce=n.get(ce),fe=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(fe=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Ce.__webglTexture),Xe(fe,ce),Le(V.__webglFramebuffer,B,ce,i.COLOR_ATTACHMENT0+j,fe,0),p(ce)&&x(fe)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(j=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,X.__webglTexture),Xe(j,M),M.mipmaps&&M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Le(V.__webglFramebuffer[Q],B,M,i.COLOR_ATTACHMENT0,j,Q);else Le(V.__webglFramebuffer,B,M,i.COLOR_ATTACHMENT0,j,0);p(M)&&x(j),t.unbindTexture()}B.depthBuffer&&pt(B)}function Gt(B){let M=B.textures;for(let V=0,X=M.length;V<X;V++){let Z=M[V];if(p(Z)){let re=S(B),le=n.get(Z).__webglTexture;t.bindTexture(re,le),x(re),t.unbindTexture()}}}let $t=[],rn=[];function un(B){if(B.samples>0){if(Wt(B)===!1){let M=B.textures,V=B.width,X=B.height,Z=i.COLOR_BUFFER_BIT,re=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(B),j=M.length>1;if(j)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let Q=B.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Ce=n.get(M[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,V,X,0,0,V,X,Z,i.NEAREST),l===!0&&($t.length=0,rn.length=0,$t.push(i.COLOR_ATTACHMENT0+ce),B.depthBuffer&&B.resolveDepthBuffer===!1&&($t.push(re),rn.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rn)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Ce=n.get(M[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let M=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Pt(B){return Math.min(s.maxSamples,B.samples)}function Wt(B){let M=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(B){let M=o.render.frame;u.get(B)!==M&&(u.set(B,M),B.update())}function Pn(B,M){let V=B.colorSpace,X=B.format,Z=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||V!==An&&V!==is&&(qe.getTransfer(V)===rt?(X!==wn||Z!==Fn)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",V)),M}function at(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.getTextureUnits=k,this.setTextureUnits=P,this.setTexture2D=$,this.setTexture2DArray=ee,this.setTexture3D=se,this.setTextureCube=ne,this.rebindTextures=nt,this.setupRenderTarget=et,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Wt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function OM(i,e){function t(n,s=is){let r,o=qe.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===ld)return i.RGB;if(n===wn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===ga)return i.RED_INTEGER;if(n===As)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===ya||n===_a||n===xa||n===va)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===yc||n===_c||n===xc||n===ba||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bc||n===Sc||n===Mc||n===Ec||n===Tc||n===wc||n===Ac||n===Cc||n===Ic||n===Rc||n===Pc||n===Lc||n===Bc||n===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Fc||n===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===kc||n===Sa||n===zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function VM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),S=x.envMap,y=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let E=b.program;n.uniformBlockBinding(y,E)}function c(y,b){let E=s[y.id];E===void 0&&(m(y),E=u(y),s[y.id]=E,y.addEventListener("dispose",x));let w=b.program;n.updateUBOMapping(y,w);let v=e.render.frame;r[y.id]!==v&&(d(y),r[y.id]=v)}function u(y){let b=h();y.__bindingPointIndex=b;let E=i.createBuffer(),w=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,E),E}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],E=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,T=E.length;v<T;v++){let I=E[v];if(Array.isArray(I))for(let R=0,L=I.length;R<L;R++)f(I[R],v,R,w);else f(I,v,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,E,w){if(_(y,b,E,w)===!0){let v=y.__offset,T=y.value;if(Array.isArray(T)){let I=0;for(let R=0;R<T.length;R++){let L=T[R],N=p(L);g(L,y.__data,I),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(I+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function g(y,b,E){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,E)}function _(y,b,E,w){let v=y.value,T=b+"_"+E;if(w[T]===void 0)return typeof v=="number"||typeof v=="boolean"?w[T]=v:ArrayBuffer.isView(v)?w[T]=v.slice():w[T]=v.clone(),!0;{let I=w[T];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return w[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function m(y){let b=y.uniforms,E=0,w=16;for(let T=0,I=b.length;T<I;T++){let R=Array.isArray(b[T])?b[T]:[b[T]];for(let L=0,N=R.length;L<N;L++){let k=R[L],P=Array.isArray(k.value)?k.value:[k.value];for(let F=0,H=P.length;F<H;F++){let $=P[F],ee=p($),se=E%w,ne=se%ee.boundary,de=se+ne;E+=ne,de!==0&&w-de<ee.storage&&(E+=w-de),k.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=E,E+=ee.storage}}}let v=E%w;return v>0&&(E+=w-v),y.__size=E,y.__cache={},this}function p(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):we("WebGLRenderer: Unsupported uniform value type.",y),b}function x(y){let b=y.target;b.removeEventListener("dispose",x);let E=o.indexOf(b.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function S(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:S}}function WM(){return Pi===null&&(Pi=new Yi(GM,16,16,As,Ri),Pi.name="DFG_LUT",Pi.minFilter=kt,Pi.magFilter=kt,Pi.wrapS=Jn,Pi.wrapT=Jn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var rx,ox,ax,lx,cx,ux,hx,dx,fx,px,mx,gx,yx,_x,xx,vx,bx,Sx,Mx,Ex,Tx,wx,Ax,Cx,Ix,Rx,Px,Lx,Bx,Dx,Nx,Fx,Ox,Ux,kx,zx,Vx,Hx,Gx,Wx,Xx,qx,Yx,$x,Zx,jx,Kx,Jx,Qx,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,yv,_v,xv,vv,bv,Sv,Mv,Ev,Tv,wv,Av,Cv,Iv,Rv,Pv,Lv,Bv,Dv,Nv,Fv,Ov,Uv,kv,zv,Vv,Hv,Gv,Wv,Xv,qv,Yv,$v,Zv,jv,Kv,Jv,Qv,eb,tb,nb,ib,sb,rb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,yb,_b,xb,vb,bb,Sb,Mb,Eb,Tb,wb,Ab,Cb,Ib,Rb,Pb,Lb,Bb,Db,Nb,Fb,Ob,Ub,Ye,pe,Li,Wc,kb,hg,Cs,Hm,ar,Xb,Ta,Gm,yd,_d,xd,vd,qb,qc,Yc,iS,dg,Md,fg,pg,mg,Ym,$m,Zm,jm,Km,Ed,Td,wd,bd,ro,qS,YS,eg,KS,Xc,iM,sM,oM,lM,uM,dM,pM,_M,Cd,Id,wM,RM,PM,LM,BM,cg,wa,Sd,UM,kM,Rd,Pd,zM,gg,GM,Pi,$c,It=Me(()=>{gd();gd();rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Ix=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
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
#endif`,iv=`uniform sampler2D dfgLUT;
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
}`,sv=`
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
#endif`,rv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,av=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mv=`#if defined( USE_POINTS_UV )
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
#endif`,gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wv=`float getShadowMask() {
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
}`,Xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,fb=`#define DISTANCE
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
}`,pb=`#define DISTANCE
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`uniform float scale;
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
}`,_b=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,vb=`uniform vec3 diffuse;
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
}`,bb=`#define LAMBERT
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
}`,Sb=`#define LAMBERT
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
}`,Mb=`#define MATCAP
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
}`,Eb=`#define MATCAP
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
}`,Tb=`#define NORMAL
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
}`,wb=`#define NORMAL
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
}`,Ab=`#define PHONG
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
}`,Cb=`#define PHONG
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
}`,Ib=`#define STANDARD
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
}`,Rb=`#define STANDARD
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
}`,Pb=`#define TOON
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
}`,Lb=`#define TOON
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
}`,Bb=`uniform float size;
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
}`,Db=`uniform vec3 diffuse;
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
}`,Nb=`#include <common>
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
}`,Fb=`uniform vec3 color;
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
}`,Ob=`uniform float rotation;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:rx,alphahash_pars_fragment:ox,alphamap_fragment:ax,alphamap_pars_fragment:lx,alphatest_fragment:cx,alphatest_pars_fragment:ux,aomap_fragment:hx,aomap_pars_fragment:dx,batching_pars_vertex:fx,batching_vertex:px,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:yx,iridescence_fragment:_x,bumpmap_pars_fragment:xx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:Mx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:wx,color_vertex:Ax,common:Cx,cube_uv_reflection_fragment:Ix,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Px,displacementmap_vertex:Lx,emissivemap_fragment:Bx,emissivemap_pars_fragment:Dx,colorspace_fragment:Nx,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:Ux,envmap_pars_fragment:kx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:Kx,envmap_vertex:Vx,fog_vertex:Hx,fog_pars_vertex:Gx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Yx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Zx,lights_pars_begin:jx,lights_toon_fragment:Jx,lights_toon_pars_fragment:Qx,lights_phong_fragment:ev,lights_phong_pars_fragment:tv,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:sv,lights_fragment_maps:rv,lights_fragment_end:ov,lightprobes_pars_fragment:av,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:cv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:hv,map_fragment:dv,map_pars_fragment:fv,map_particle_fragment:pv,map_particle_pars_fragment:mv,metalnessmap_fragment:gv,metalnessmap_pars_fragment:yv,morphinstance_vertex:_v,morphcolor_vertex:xv,morphnormal_vertex:vv,morphtarget_pars_vertex:bv,morphtarget_vertex:Sv,normal_fragment_begin:Mv,normal_fragment_maps:Ev,normal_pars_fragment:Tv,normal_pars_vertex:wv,normal_vertex:Av,normalmap_pars_fragment:Cv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Pv,iridescence_pars_fragment:Lv,opaque_fragment:Bv,packing:Dv,premultiplied_alpha_fragment:Nv,project_vertex:Fv,dithering_fragment:Ov,dithering_pars_fragment:Uv,roughnessmap_fragment:kv,roughnessmap_pars_fragment:zv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Hv,shadowmap_vertex:Gv,shadowmask_pars_fragment:Wv,skinbase_vertex:Xv,skinning_pars_vertex:qv,skinning_vertex:Yv,skinnormal_vertex:$v,specularmap_fragment:Zv,specularmap_pars_fragment:jv,tonemapping_fragment:Kv,tonemapping_pars_fragment:Jv,transmission_fragment:Qv,transmission_pars_fragment:eb,uv_pars_fragment:tb,uv_pars_vertex:nb,uv_vertex:ib,worldpos_vertex:sb,background_vert:rb,background_frag:ob,backgroundCube_vert:ab,backgroundCube_frag:lb,cube_vert:cb,cube_frag:ub,depth_vert:hb,depth_frag:db,distance_vert:fb,distance_frag:pb,equirect_vert:mb,equirect_frag:gb,linedashed_vert:yb,linedashed_frag:_b,meshbasic_vert:xb,meshbasic_frag:vb,meshlambert_vert:bb,meshlambert_frag:Sb,meshmatcap_vert:Mb,meshmatcap_frag:Eb,meshnormal_vert:Tb,meshnormal_frag:wb,meshphong_vert:Ab,meshphong_frag:Cb,meshphysical_vert:Ib,meshphysical_frag:Rb,meshtoon_vert:Pb,meshtoon_frag:Lb,points_vert:Bb,points_frag:Db,shadow_vert:Nb,shadow_frag:Fb,sprite_vert:Ob,sprite_frag:Ub},pe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Li={basic:{uniforms:bn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:bn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:bn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:bn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:bn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:bn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:bn([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:bn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:bn([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:bn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:bn([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:bn([pe.common,pe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:bn([pe.lights,pe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Li.physical={uniforms:bn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};Wc={r:0,b:0,g:0},kb=new be,hg=new Oe;hg.set(-1,0,0,0,1,0,0,0,1);Cs=4,Hm=[.125,.215,.35,.446,.526,.582],ar=20,Xb=256,Ta=new Ms,Gm=new Se,yd=null,_d=0,xd=0,vd=!1,qb=new C,qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=qb}=r;yd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yd,_d,xd),this._renderer.xr.enabled=vd,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Ri,format:wn,colorSpace:An,depthBuffer:!1},s=Wm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Yb(r)),this._blurMaterial=Zb(r,e,t),this._ggxMaterial=$b(r,e,t)}return s}_compileMaterial(e){let t=new _t(new Tt,e);this._renderer.compile(t,Ta)}_sceneToCubeUV(e,t,n,s,r){let l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Gm),h.toneMapping=mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new _t(new jr,new Wn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Gm),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let b=this._cubeSize;so(s,y*b,S>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(_,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ts||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;so(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ta)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=0+c*1.25,f=h*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-Cs?n-g+Cs:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,so(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,Ta),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,so(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(a,Ta)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ne("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=c;let d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ar-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ar;m>ar&&we(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ar}`);let p=[],x=0;for(let w=0;w<ar;++w){let v=w/_,T=Math.exp(-v*v/2);p.push(T),w===0?x+=T:w<m&&(x+=2*T)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let y=this._sizeLods[s],b=3*y*(s>S-Cs?s-S+Cs:0),E=4*(this._cubeSize-y);so(t,b,E,3*y,2*y),l.setRenderTarget(t),l.render(h,Ta)}};Yc=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Ii});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=kt),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};iS={[jh]:"LINEAR_TONE_MAPPING",[Kh]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[td]:"NEUTRAL_TONE_MAPPING",[Qh]:"CUSTOM_TONE_MAPPING"};dg=new Jt,Md=new Ki(1,1),fg=new Go,pg=new kl,mg=new Ko,Ym=[],$m=[],Zm=new Float32Array(16),jm=new Float32Array(9),Km=new Float32Array(4);Ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ES(t.type)}},Td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WS(t.type)}},wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);XS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};qS=37297,YS=0;eg=new Oe;KS={[jh]:"Linear",[Kh]:"Reinhard",[Jh]:"Cineon",[pa]:"ACESFilmic",[ed]:"AgX",[td]:"Neutral",[Qh]:"Custom"};Xc=new C;iM=/^[ \t]*#include +<([\w\d./]+)>/gm;sM=new Map;oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;lM={[fa]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};uM={[Ts]:"ENVMAP_TYPE_CUBE",[sr]:"ENVMAP_TYPE_CUBE",[ma]:"ENVMAP_TYPE_CUBE_UV"};dM={[sr]:"ENVMAP_MODE_REFRACTION"};pM={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[Mm]:"ENVMAP_BLENDING_MIX",[Em]:"ENVMAP_BLENDING_ADD"};_M=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Id(e),t.set(e,n)),n}},Id=class{constructor(e){this.id=_M++,this.code=e,this.usedTimes=0}};wM=0;RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
}`,LM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],BM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],cg=new be,wa=new C,Sd=new C;UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:UM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ir(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Rd,p={},x=t.getContextAttributes(),S=null,y=null,b=[],E=[],w=new ve,v=null,T=new qt;T.viewport=new ut;let I=new qt;I.viewport=new ut;let R=[T,I],L=new tc,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=b[K];return oe===void 0&&(oe=new qr,b[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=b[K];return oe===void 0&&(oe=new qr,b[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=b[K];return oe===void 0&&(oe=new qr,b[K]=oe),oe.getHandSpace()};function P(K){let oe=E.indexOf(K.inputSource);if(oe===-1)return;let ie=b[oe];ie!==void 0&&(ie.update(K.inputSource,K.frame,c||o),ie.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let K=0;K<b.length;K++){let oe=E[K];oe!==null&&(E[K]=null,b[K].disconnect(oe))}N=null,k=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(S),f=null,d=null,h=null,s=null,y=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Be=null,ke=null;x.depth&&(ke=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?ws:Ei,Be=x.stencil?no:ti);let Le={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Gn(d.textureWidth,d.textureHeight,{format:wn,type:Fn,depthTexture:new Ki(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Gn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(K){for(let oe=0;oe<K.removed.length;oe++){let ie=K.removed[oe],Be=E.indexOf(ie);Be>=0&&(E[Be]=null,b[Be].disconnect(ie))}for(let oe=0;oe<K.added.length;oe++){let ie=K.added[oe],Be=E.indexOf(ie);if(Be===-1){for(let Le=0;Le<b.length;Le++)if(Le>=E.length){E.push(ie),Be=Le;break}else if(E[Le]===null){E[Le]=ie,Be=Le;break}if(Be===-1)break}let ke=b[Be];ke&&ke.connect(ie)}}let $=new C,ee=new C;function se(K,oe,ie){$.setFromMatrixPosition(oe.matrixWorld),ee.setFromMatrixPosition(ie.matrixWorld);let Be=$.distanceTo(ee),ke=oe.projectionMatrix.elements,Le=ie.projectionMatrix.elements,Et=ke[14]/(ke[10]-1),Ke=ke[14]/(ke[10]+1),pt=(ke[9]+1)/ke[5],nt=(ke[9]-1)/ke[5],et=(ke[8]-1)/ke[0],Gt=(Le[8]+1)/Le[0],$t=Et*et,rn=Et*Gt,un=Be/(-et+Gt),Pt=un*-et;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Pt),K.translateZ(un),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ke[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Wt=Et+un,U=Ke+un,Pn=$t-Pt,at=rn+(Be-Pt),B=pt*Ke/U*Wt,M=nt*Ke/U*Wt;K.projectionMatrix.makePerspective(Pn,at,B,M,Wt,U),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ne(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let oe=K.near,ie=K.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),L.near=I.near=T.near=oe,L.far=I.far=T.far=ie,(N!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,k=L.far),L.layers.mask=K.layers.mask|6,T.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Be=K.parent,ke=L.cameras;ne(L,Be);for(let Le=0;Le<ke.length;Le++)ne(ke[Le],Be);ke.length===2?se(L,T,I):L.projectionMatrix.copy(T.projectionMatrix),de(K,L,Be)};function de(K,oe,ie){ie===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(ie.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=nr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let Ue=null;function Je(K,oe){if(u=oe.getViewerPose(c||o),g=oe,u!==null){let ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Be=!1;ie.length!==L.cameras.length&&(L.cameras.length=0,Be=!0);for(let Ke=0;Ke<ie.length;Ke++){let pt=ie[Ke],nt=null;if(f!==null)nt=f.getViewport(pt);else{let Gt=h.getViewSubImage(d,pt);nt=Gt.viewport,Ke===0&&(e.setRenderTargetTextures(y,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(y))}let et=R[Ke];et===void 0&&(et=new qt,et.layers.enable(Ke),et.viewport=new ut,R[Ke]=et),et.matrix.fromArray(pt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(pt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(nt.x,nt.y,nt.width,nt.height),Ke===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Be===!0&&L.cameras.push(et)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Ke=h.getDepthInformation(ie[0]);Ke&&Ke.isValid&&Ke.texture&&m.init(Ke,s.renderState)}if(ke&&ke.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ke=0;Ke<ie.length;Ke++){let pt=ie[Ke].camera;if(pt){let nt=p[pt];nt||(nt=new Jo,p[pt]=nt);let et=h.getCameraImage(pt);nt.sourceTexture=et}}}}for(let ie=0;ie<b.length;ie++){let Be=E[ie],ke=b[ie];Be!==null&&ke!==void 0&&ke.update(Be,oe,c||o)}Ue&&Ue(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Xe=new ug;Xe.setAnimationLoop(Je),this.setAnimationLoop=function(K){Ue=K},this.dispose=function(){}}},zM=new be,gg=new Oe;gg.set(-1,0,0,0,1,0,0,0,1);GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;$c=class{constructor(e={}){let{canvas:t=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,m=new Set([uc,cc,ga]),p=new Set([Fn,ti,to,no,oc,ac]),x=new Uint32Array(4),S=new Int32Array(4),y=new C,b=null,E=null,w=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,L=null,N=null,k=null,P=null;this._outputColorSpace=Zt;let F=0,H=0,$=null,ee=-1,se=null,ne=new ut,de=new ut,Ue=null,Je=new Se(0),Xe=0,K=t.width,oe=t.height,ie=1,Be=null,ke=null,Le=new ut(0,0,K,oe),Et=new ut(0,0,K,oe),Ke=!1,pt=new Zi,nt=!1,et=!1,Gt=new be,$t=new C,rn=new ut,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Wt(){return $===null?ie:1}let U=n;function Pn(A,z){return t.getContext(A,z)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",xi,!1),U===null){let z="webgl2";if(U=Pn(z,A),U===null)throw Pn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw Ne("WebGLRenderer: "+A.message),A}let at,B,M,V,X,Z,re,le,j,Q,ce,Ce,fe,ue,Pe,De,Ve,O,ae,J,he,ye,te;function Ae(){at=new Kb(U),at.init(),he=new OM(U,at),B=new Gb(U,at,e,he),M=new NM(U,at),B.reversedDepthBuffer&&d&&M.buffers.depth.setReversed(!0),N=U.createFramebuffer(),k=U.createFramebuffer(),P=U.createFramebuffer(),V=new eS(U),X=new bM,Z=new FM(U,at,M,X,B,he,V),re=new jb(I),le=new sx(U),ye=new Vb(U,le),j=new Jb(U,le,V,ye),Q=new nS(U,j,le,ye,V),O=new tS(U,B,Z),Pe=new Wb(X),ce=new vM(I,re,at,B,ye,Pe),Ce=new VM(I,X),fe=new MM,ue=new IM(at),Ve=new zb(I,re,M,Q,g,l),De=new DM(I,Q,B),te=new HM(U,V,B,M),ae=new Hb(U,at,V),J=new Qb(U,at,V),V.programs=ce.programs,I.capabilities=B,I.extensions=at,I.properties=X,I.renderLists=fe,I.shadowMap=De,I.state=M,I.info=V}Ae(),_!==Fn&&(T=new sS(_,t.width,t.height,a,s,r));let Ee=new Pd(I,U);this.xr=Ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=at.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=at.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(K,oe,!1))},this.getSize=function(A){return A.set(K,oe)},this.setSize=function(A,z,Y=!0){if(Ee.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,oe=z,t.width=Math.floor(A*ie),t.height=Math.floor(z*ie),Y===!0&&(t.style.width=A+"px",t.style.height=z+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(K*ie,oe*ie).floor()},this.setDrawingBufferSize=function(A,z,Y){K=A,oe=z,ie=Y,t.width=Math.floor(A*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===Fn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,z,Y,G){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,z,Y,G),M.viewport(ne.copy(Le).multiplyScalar(ie).round())},this.getScissor=function(A){return A.copy(Et)},this.setScissor=function(A,z,Y,G){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,z,Y,G),M.scissor(de.copy(Et).multiplyScalar(ie).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){M.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){Be=A},this.setTransparentSort=function(A){ke=A},this.getClearColor=function(A){return A.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Y=!0){let G=0;if(A){let W=!1;if($!==null){let ge=$.texture.format;W=m.has(ge)}if(W){let ge=$.texture.type,xe=p.has(ge),me=Ve.getClearColor(),Te=Ve.getClearAlpha(),Ie=me.r,He=me.g,$e=me.b;xe?(x[0]=Ie,x[1]=He,x[2]=$e,x[3]=Te,U.clearBufferuiv(U.COLOR,0,x)):(S[0]=Ie,S[1]=He,S[2]=$e,S[3]=Te,U.clearBufferiv(U.COLOR,0,S))}else G|=U.COLOR_BUFFER_BIT}z&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",xi,!1),Ve.dispose(),fe.dispose(),ue.dispose(),X.dispose(),re.dispose(),Q.dispose(),ye.dispose(),te.dispose(),ce.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",ap),Ee.removeEventListener("sessionend",lp),Gs.stop()};function Lt(A){A.preventDefault(),Ho("WebGLRenderer: Context Lost."),R=!0}function bt(){Ho("WebGLRenderer: Context Restored."),R=!1;let A=V.autoReset,z=De.enabled,Y=De.autoUpdate,G=De.needsUpdate,W=De.type;Ae(),V.autoReset=A,De.enabled=z,De.autoUpdate=Y,De.needsUpdate=G,De.type=W}function xi(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vi(A){let z=A.target;z.removeEventListener("dispose",vi),zy(z)}function zy(A){Vy(A),X.remove(A)}function Vy(A){let z=X.get(A).programs;z!==void 0&&(z.forEach(function(Y){ce.releaseProgram(Y)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Y,G,W,ge){z===null&&(z=un);let xe=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=Wy(A,z,Y,G,W);M.setMaterial(G,xe);let Te=Y.index,Ie=1;if(G.wireframe===!0){if(Te=j.getWireframeAttribute(Y),Te===void 0)return;Ie=2}let He=Y.drawRange,$e=Y.attributes.position,Re=He.start*Ie,ht=(He.start+He.count)*Ie;ge!==null&&(Re=Math.max(Re,ge.start*Ie),ht=Math.min(ht,(ge.start+ge.count)*Ie)),Te!==null?(Re=Math.max(Re,0),ht=Math.min(ht,Te.count)):$e!=null&&(Re=Math.max(Re,0),ht=Math.min(ht,$e.count));let Ft=ht-Re;if(Ft<0||Ft===1/0)return;ye.setup(W,G,me,Y,Te);let Bt,mt=ae;if(Te!==null&&(Bt=le.get(Te),mt=J,mt.setIndex(Bt)),W.isMesh)G.wireframe===!0?(M.setLineWidth(G.wireframeLinewidth*Wt()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(W.isLine){let mn=G.linewidth;mn===void 0&&(mn=1),M.setLineWidth(mn*Wt()),W.isLineSegments?mt.setMode(U.LINES):W.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else W.isPoints?mt.setMode(U.POINTS):W.isSprite&&mt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(at.get("WEBGL_multi_draw"))mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let mn=W._multiDrawStarts,_e=W._multiDrawCounts,kn=W._multiDrawCount,tt=Te?le.get(Te).bytesPerElement:1,jn=X.get(G).currentProgram.getUniforms();for(let bi=0;bi<kn;bi++)jn.setValue(U,"_gl_DrawID",bi),mt.render(mn[bi]/tt,_e[bi])}else if(W.isInstancedMesh)mt.renderInstances(Re,Ft,W.count);else if(Y.isInstancedBufferGeometry){let mn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,_e=Math.min(Y.instanceCount,mn);mt.renderInstances(Re,Ft,_e)}else mt.render(Re,Ft)};function op(A,z,Y){A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,Ya(A,z,Y),A.side=xn,A.needsUpdate=!0,Ya(A,z,Y),A.side=ln):Ya(A,z,Y)}this.compile=function(A,z,Y=null){Y===null&&(Y=A),E=ue.get(Y),E.init(z),v.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights();let G=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let xe=0;xe<ge.length;xe++){let me=ge[xe];op(me,Y,W),G.add(me)}else op(ge,Y,W),G.add(ge)}),E=v.pop(),G},this.compileAsync=function(A,z,Y=null){let G=this.compile(A,z,Y);return new Promise(W=>{function ge(){if(G.forEach(function(xe){X.get(xe).currentProgram.isReady()&&G.delete(xe)}),G.size===0){W(A);return}setTimeout(ge,10)}at.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ju=null;function Hy(A){Ju&&Ju(A)}function ap(){Gs.stop()}function lp(){Gs.start()}let Gs=new ug;Gs.setAnimationLoop(Hy),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(A){Ju=A,Ee.setAnimationLoop(A),A===null?Gs.stop():Gs.start()},Ee.addEventListener("sessionstart",ap),Ee.addEventListener("sessionend",lp),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(A,z);let Y=Ee.enabled===!0&&Ee.isPresenting===!0,G=T!==null&&($===null||Y)&&T.begin(I,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(z),z=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,z,$),E=ue.get(A,v.length),E.init(z),E.state.textureUnits=Z.getTextureUnits(),v.push(E),Gt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),pt.setFromProjectionMatrix(Gt,Qn,z.reversedDepth),et=this.localClippingEnabled,nt=Pe.init(this.clippingPlanes,et),b=fe.get(A,w.length),b.init(),w.push(b),Ee.enabled===!0&&Ee.isPresenting===!0){let xe=I.xr.getDepthSensingMesh();xe!==null&&Qu(xe,z,-1/0,I.sortObjects)}Qu(A,z,0,I.sortObjects),b.finish(),I.sortObjects===!0&&b.sort(Be,ke,z.reversedDepth),Pt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Pt&&Ve.addToRenderList(b,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),nt===!0&&Pe.beginShadows();let W=E.state.shadowsArray;if(De.render(W,A,z),nt===!0&&Pe.endShadows(),(G&&T.hasRenderPass())===!1){let xe=b.opaque,me=b.transmissive;if(E.setupLights(),z.isArrayCamera){let Te=z.cameras;if(me.length>0)for(let Ie=0,He=Te.length;Ie<He;Ie++){let $e=Te[Ie];up(xe,me,A,$e)}Pt&&Ve.render(A);for(let Ie=0,He=Te.length;Ie<He;Ie++){let $e=Te[Ie];cp(b,A,$e,$e.viewport)}}else me.length>0&&up(xe,me,A,z),Pt&&Ve.render(A),cp(b,A,z)}$!==null&&H===0&&(Z.updateMultisampleRenderTarget($),Z.updateRenderTargetMipmap($)),G&&T.end(I),A.isScene===!0&&A.onAfterRender(I,A,z),ye.resetDefaultState(),ee=-1,se=null,v.pop(),v.length>0?(E=v[v.length-1],Z.setTextureUnits(E.state.textureUnits),nt===!0&&Pe.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?b=w[w.length-1]:b=null,L!==null&&L.renderEnd()};function Qu(A,z,Y,G){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLightProbeGrid)E.pushLightProbeGrid(A);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||pt.intersectsSprite(A)){G&&rn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Gt);let xe=Q.update(A),me=A.material;me.visible&&b.push(A,xe,me,Y,rn.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||pt.intersectsObject(A))){let xe=Q.update(A),me=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),rn.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),rn.copy(xe.boundingSphere.center)),rn.applyMatrix4(A.matrixWorld).applyMatrix4(Gt)),Array.isArray(me)){let Te=xe.groups;for(let Ie=0,He=Te.length;Ie<He;Ie++){let $e=Te[Ie],Re=me[$e.materialIndex];Re&&Re.visible&&b.push(A,xe,Re,Y,rn.z,$e)}}else me.visible&&b.push(A,xe,me,Y,rn.z,null)}}let ge=A.children;for(let xe=0,me=ge.length;xe<me;xe++)Qu(ge[xe],z,Y,G)}function cp(A,z,Y,G){let{opaque:W,transmissive:ge,transparent:xe}=A;E.setupLightsView(Y),nt===!0&&Pe.setGlobalState(I.clippingPlanes,Y),G&&M.viewport(ne.copy(G)),W.length>0&&qa(W,z,Y),ge.length>0&&qa(ge,z,Y),xe.length>0&&qa(xe,z,Y),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function up(A,z,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Re=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Gn(1,1,{generateMipmaps:!0,type:Re?Ri:Fn,minFilter:gi,samples:Math.max(4,B.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ge=E.state.transmissionRenderTarget[G.id],xe=G.viewport||ne;ge.setSize(xe.z*I.transmissionResolutionScale,xe.w*I.transmissionResolutionScale);let me=I.getRenderTarget(),Te=I.getActiveCubeFace(),Ie=I.getActiveMipmapLevel();I.setRenderTarget(ge),I.getClearColor(Je),Xe=I.getClearAlpha(),Xe<1&&I.setClearColor(16777215,.5),I.clear(),Pt&&Ve.render(Y);let He=I.toneMapping;I.toneMapping=mi;let $e=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),nt===!0&&Pe.setGlobalState(I.clippingPlanes,G),qa(A,Y,G),Z.updateMultisampleRenderTarget(ge),Z.updateRenderTargetMipmap(ge),at.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ht=0,Ft=z.length;ht<Ft;ht++){let Bt=z[ht],{object:mt,geometry:mn,material:_e,group:kn}=Bt;if(_e.side===ln&&mt.layers.test(G.layers)){let tt=_e.side;_e.side=hn,_e.needsUpdate=!0,hp(mt,Y,G,mn,_e,kn),_e.side=tt,_e.needsUpdate=!0,Re=!0}}Re===!0&&(Z.updateMultisampleRenderTarget(ge),Z.updateRenderTargetMipmap(ge))}I.setRenderTarget(me,Te,Ie),I.setClearColor(Je,Xe),$e!==void 0&&(G.viewport=$e),I.toneMapping=He}function qa(A,z,Y){let G=z.isScene===!0?z.overrideMaterial:null;for(let W=0,ge=A.length;W<ge;W++){let xe=A[W],{object:me,geometry:Te,group:Ie}=xe,He=xe.material;He.allowOverride===!0&&G!==null&&(He=G),me.layers.test(Y.layers)&&hp(me,z,Y,Te,He,Ie)}}function hp(A,z,Y,G,W,ge){A.onBeforeRender(I,z,Y,G,W,ge),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(I,z,Y,G,A,ge),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,I.renderBufferDirect(Y,z,G,W,A,ge),W.side=xn,W.needsUpdate=!0,I.renderBufferDirect(Y,z,G,W,A,ge),W.side=ln):I.renderBufferDirect(Y,z,G,W,A,ge),A.onAfterRender(I,z,Y,G,W,ge)}function Ya(A,z,Y){z.isScene!==!0&&(z=un);let G=X.get(A),W=E.state.lights,ge=E.state.shadowsArray,xe=W.state.version,me=ce.getParameters(A,W.state,ge,z,Y,E.state.lightProbeGridArray),Te=ce.getProgramCacheKey(me),Ie=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,G.fog=z.fog;let He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=re.get(A.envMap||G.environment,He),G.envMapRotation=G.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ie===void 0&&(A.addEventListener("dispose",vi),Ie=new Map,G.programs=Ie);let $e=Ie.get(Te);if($e!==void 0){if(G.currentProgram===$e&&G.lightsStateVersion===xe)return fp(A,me),$e}else me.uniforms=ce.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Y,me),A.onBeforeCompile(me,I),$e=ce.acquireProgram(me,Te),Ie.set(Te,$e),G.uniforms=me.uniforms;let Re=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=Pe.uniform),fp(A,me),G.needsLights=qy(A),G.lightsStateVersion=xe,G.needsLights&&(Re.ambientLightColor.value=W.state.ambient,Re.lightProbe.value=W.state.probe,Re.directionalLights.value=W.state.directional,Re.directionalLightShadows.value=W.state.directionalShadow,Re.spotLights.value=W.state.spot,Re.spotLightShadows.value=W.state.spotShadow,Re.rectAreaLights.value=W.state.rectArea,Re.ltc_1.value=W.state.rectAreaLTC1,Re.ltc_2.value=W.state.rectAreaLTC2,Re.pointLights.value=W.state.point,Re.pointLightShadows.value=W.state.pointShadow,Re.hemisphereLights.value=W.state.hemi,Re.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Re.spotLightMatrix.value=W.state.spotLightMatrix,Re.spotLightMap.value=W.state.spotLightMap,Re.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=E.state.lightProbeGridArray.length>0,G.currentProgram=$e,G.uniformsList=null,$e}function dp(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=ro.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function fp(A,z){let Y=X.get(A);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Gy(A,z){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;y.setFromMatrixPosition(z.matrixWorld);for(let Y=0,G=A.length;Y<G;Y++){let W=A[Y];if(W.texture!==null&&W.boundingBox.containsPoint(y))return W}return null}function Wy(A,z,Y,G,W){z.isScene!==!0&&(z=un),Z.resetTextureUnits();let ge=z.fog,xe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?z.environment:null,me=$===null?I.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:qe.workingColorSpace,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ie=re.get(G.envMap||xe,Te),He=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,Ft=!!Y.morphAttributes.color,Bt=mi;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Bt=I.toneMapping);let mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mn=mt!==void 0?mt.length:0,_e=X.get(G),kn=E.state.lights;if(nt===!0&&(et===!0||A!==se)){let St=A===se&&G.id===ee;Pe.setState(G,A,St)}let tt=!1;G.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==kn.state.version||_e.outputColorSpace!==me||W.isBatchedMesh&&_e.batching===!1||!W.isBatchedMesh&&_e.batching===!0||W.isBatchedMesh&&_e.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&_e.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&_e.instancing===!1||!W.isInstancedMesh&&_e.instancing===!0||W.isSkinnedMesh&&_e.skinning===!1||!W.isSkinnedMesh&&_e.skinning===!0||W.isInstancedMesh&&_e.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&_e.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&_e.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&_e.instancingMorph===!1&&W.morphTexture!==null||_e.envMap!==Ie||G.fog===!0&&_e.fog!==ge||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==Pe.numPlanes||_e.numIntersection!==Pe.numIntersection)||_e.vertexAlphas!==He||_e.vertexTangents!==$e||_e.morphTargets!==Re||_e.morphNormals!==ht||_e.morphColors!==Ft||_e.toneMapping!==Bt||_e.morphTargetsCount!==mn||!!_e.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(tt=!0):(tt=!0,_e.__version=G.version);let jn=_e.currentProgram;tt===!0&&(jn=Ya(G,z,W),L&&G.isNodeMaterial&&L.onUpdateProgram(G,jn,_e));let bi=!1,as=!1,vr=!1,gt=jn.getUniforms(),Ot=_e.uniforms;if(M.useProgram(jn.program)&&(bi=!0,as=!0,vr=!0),G.id!==ee&&(ee=G.id,as=!0),_e.needsLights){let St=Gy(E.state.lightProbeGridArray,W);_e.lightProbeGrid!==St&&(_e.lightProbeGrid=St,as=!0)}if(bi||se!==A){M.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",A.projectionMatrix),gt.setValue(U,"viewMatrix",A.matrixWorldInverse);let cs=gt.map.cameraPosition;cs!==void 0&&cs.setValue(U,$t.setFromMatrixPosition(A.matrixWorld)),B.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&gt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),se!==A&&(se=A,as=!0,vr=!0)}if(_e.needsLights&&(kn.state.directionalShadowMap.length>0&&gt.setValue(U,"directionalShadowMap",kn.state.directionalShadowMap,Z),kn.state.spotShadowMap.length>0&&gt.setValue(U,"spotShadowMap",kn.state.spotShadowMap,Z),kn.state.pointShadowMap.length>0&&gt.setValue(U,"pointShadowMap",kn.state.pointShadowMap,Z)),W.isSkinnedMesh){gt.setOptional(U,W,"bindMatrix"),gt.setOptional(U,W,"bindMatrixInverse");let St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),gt.setValue(U,"boneTexture",St.boneTexture,Z))}W.isBatchedMesh&&(gt.setOptional(U,W,"batchingTexture"),gt.setValue(U,"batchingTexture",W._matricesTexture,Z),gt.setOptional(U,W,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",W._indirectTexture,Z),gt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",W._colorsTexture,Z));let ls=Y.morphAttributes;if((ls.position!==void 0||ls.normal!==void 0||ls.color!==void 0)&&O.update(W,Y,jn),(as||_e.receiveShadow!==W.receiveShadow)&&(_e.receiveShadow=W.receiveShadow,gt.setValue(U,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&z.environment!==null&&(Ot.envMapIntensity.value=z.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=WM()),as){if(gt.setValue(U,"toneMappingExposure",I.toneMappingExposure),_e.needsLights&&Xy(Ot,vr),ge&&G.fog===!0&&Ce.refreshFogUniforms(Ot,ge),Ce.refreshMaterialUniforms(Ot,G,ie,oe,E.state.transmissionRenderTarget[A.id]),_e.needsLights&&_e.lightProbeGrid){let St=_e.lightProbeGrid;Ot.probesSH.value=St.texture,Ot.probesMin.value.copy(St.boundingBox.min),Ot.probesMax.value.copy(St.boundingBox.max),Ot.probesResolution.value.copy(St.resolution)}ro.upload(U,dp(_e),Ot,Z)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ro.upload(U,dp(_e),Ot,Z),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&gt.setValue(U,"center",W.center),gt.setValue(U,"modelViewMatrix",W.modelViewMatrix),gt.setValue(U,"normalMatrix",W.normalMatrix),gt.setValue(U,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let St=G.uniformsGroups;for(let cs=0,br=St.length;cs<br;cs++){let pp=St[cs];te.update(pp,jn),te.bind(pp,jn)}}return jn}function Xy(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function qy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,z,Y){let G=X.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),X.get(A.texture).__webglTexture=z,X.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Y=X.get(A);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Y=0){$=A,F=z,H=Y;let G=null,W=!1,ge=!1;if(A){let me=X.get(A);if(me.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(A.viewport),de.copy(A.scissor),Ue=A.scissorTest,M.viewport(ne),M.scissor(de),M.setScissorTest(Ue),ee=-1;return}else if(me.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(me.__hasExternalTextures)Z.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(me.__boundDepthTexture!==He){if(He!==null&&X.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ge=!0);let Ie=X.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ie[z])?G=Ie[z][Y]:G=Ie[z],W=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?G=X.get(A).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[Y]:G=Ie,ne.copy(A.viewport),de.copy(A.scissor),Ue=A.scissorTest}else ne.copy(Le).multiplyScalar(ie).floor(),de.copy(Et).multiplyScalar(ie).floor(),Ue=Ke;if(Y!==0&&(G=N),M.bindFramebuffer(U.FRAMEBUFFER,G)&&M.drawBuffers(A,G),M.viewport(ne),M.scissor(de),M.setScissorTest(Ue),W){let me=X.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,me.__webglTexture,Y)}else if(ge){let me=z;for(let Te=0;Te<A.textures.length;Te++){let Ie=X.get(A.textures[Te]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Te,Ie.__webglTexture,Y,me)}}else if(A!==null&&Y!==0){let me=X.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,Y)}ee=-1},this.readRenderTargetPixels=function(A,z,Y,G,W,ge,xe,me=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){M.bindFramebuffer(U.FRAMEBUFFER,Te);try{let Ie=A.textures[me],He=Ie.format,$e=Ie.type;if(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me),!B.textureFormatReadable(He)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable($e)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-G&&Y>=0&&Y<=A.height-W&&U.readPixels(z,Y,G,W,he.convert(He),he.convert($e),ge)}finally{let Ie=$!==null?X.get($).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(A,z,Y,G,W,ge,xe,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te)if(z>=0&&z<=A.width-G&&Y>=0&&Y<=A.height-W){M.bindFramebuffer(U.FRAMEBUFFER,Te);let Ie=A.textures[me],He=Ie.format,$e=Ie.type;if(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me),!B.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),U.readPixels(z,Y,G,W,he.convert(He),he.convert($e),0);let ht=$!==null?X.get($).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,ht);let Ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Om(U,Ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.deleteBuffer(Re),U.deleteSync(Ft),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(A.image.width*G),ge=Math.floor(A.image.height*G),xe=z!==null?z.x:0,me=z!==null?z.y:0;Z.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,xe,me,W,ge),M.unbindTexture()},this.copyTextureToTexture=function(A,z,Y=null,G=null,W=0,ge=0){let xe,me,Te,Ie,He,$e,Re,ht,Ft,Bt=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(Y!==null)xe=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,He=Y.min.y,$e=Y.isBox3?Y.min.z:0;else{let Ot=Math.pow(2,-W);xe=Math.floor(Bt.width*Ot),me=Math.floor(Bt.height*Ot),A.isDataArrayTexture?Te=Bt.depth:A.isData3DTexture?Te=Math.floor(Bt.depth*Ot):Te=1,Ie=0,He=0,$e=0}G!==null?(Re=G.x,ht=G.y,Ft=G.z):(Re=0,ht=0,Ft=0);let mt=he.convert(z.format),mn=he.convert(z.type),_e;z.isData3DTexture?(Z.setTexture3D(z,0),_e=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Z.setTexture2DArray(z,0),_e=U.TEXTURE_2D_ARRAY):(Z.setTexture2D(z,0),_e=U.TEXTURE_2D),M.activeTexture(U.TEXTURE0),M.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),M.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),M.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let kn=M.getParameter(U.UNPACK_ROW_LENGTH),tt=M.getParameter(U.UNPACK_IMAGE_HEIGHT),jn=M.getParameter(U.UNPACK_SKIP_PIXELS),bi=M.getParameter(U.UNPACK_SKIP_ROWS),as=M.getParameter(U.UNPACK_SKIP_IMAGES);M.pixelStorei(U.UNPACK_ROW_LENGTH,Bt.width),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Bt.height),M.pixelStorei(U.UNPACK_SKIP_PIXELS,Ie),M.pixelStorei(U.UNPACK_SKIP_ROWS,He),M.pixelStorei(U.UNPACK_SKIP_IMAGES,$e);let vr=A.isDataArrayTexture||A.isData3DTexture,gt=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Ot=X.get(A),ls=X.get(z),St=X.get(Ot.__renderTarget),cs=X.get(ls.__renderTarget);M.bindFramebuffer(U.READ_FRAMEBUFFER,St.__webglFramebuffer),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,cs.__webglFramebuffer);for(let br=0;br<Te;br++)vr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(A).__webglTexture,W,$e+br),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(z).__webglTexture,ge,Ft+br)),U.blitFramebuffer(Ie,He,xe,me,Re,ht,xe,me,U.DEPTH_BUFFER_BIT,U.NEAREST);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||X.has(A)){let Ot=X.get(A),ls=X.get(z);M.bindFramebuffer(U.READ_FRAMEBUFFER,k),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,P);for(let St=0;St<Te;St++)vr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,W,$e+St):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ot.__webglTexture,W),gt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ls.__webglTexture,ge,Ft+St):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ls.__webglTexture,ge),W!==0?U.blitFramebuffer(Ie,He,xe,me,Re,ht,xe,me,U.COLOR_BUFFER_BIT,U.NEAREST):gt?U.copyTexSubImage3D(_e,ge,Re,ht,Ft+St,Ie,He,xe,me):U.copyTexSubImage2D(_e,ge,Re,ht,Ie,He,xe,me);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gt?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(_e,ge,Re,ht,Ft,xe,me,Te,mt,mn,Bt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(_e,ge,Re,ht,Ft,xe,me,Te,mt,Bt.data):U.texSubImage3D(_e,ge,Re,ht,Ft,xe,me,Te,mt,mn,Bt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ge,Re,ht,xe,me,mt,mn,Bt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ge,Re,ht,Bt.width,Bt.height,mt,Bt.data):U.texSubImage2D(U.TEXTURE_2D,ge,Re,ht,xe,me,mt,mn,Bt);M.pixelStorei(U.UNPACK_ROW_LENGTH,kn),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt),M.pixelStorei(U.UNPACK_SKIP_PIXELS,jn),M.pixelStorei(U.UNPACK_SKIP_ROWS,bi),M.pixelStorei(U.UNPACK_SKIP_IMAGES,as),ge===0&&z.generateMipmaps&&U.generateMipmap(_e),M.unbindTexture()},this.initRenderTarget=function(A){X.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),M.unbindTexture()},this.resetState=function(){F=0,H=0,$=null,M.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}});function qM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function YM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $M(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vg),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ZM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dt.DOLLY;break;case Es.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}break;case Es.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Bd)}function jM(i){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function KM(i){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(i.preventDefault(),this.dispatchEvent(Bd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vg))}function JM(i){this.enabled!==!1&&this._handleKeyDown(i)}function QM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case pi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=dt.TOUCH_ROTATE;break;case pi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dt.TOUCH_DOLLY_PAN;break;case pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Bd)}function eE(i){switch(this._trackPointer(i),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dt.NONE}}function tE(i){this.enabled!==!1&&i.preventDefault()}function nE(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iE(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _g,Bd,vg,Kc,xg,XM,tn,On,dt,Ld,Jc,bg=Me(()=>{It();_g={type:"change"},Bd={type:"start"},vg={type:"end"},Kc=new ei,xg=new an,XM=Math.cos(70*Ea.DEG2RAD),tn=new C,On=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ld=1e-6,Jc=class extends da{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Es.ROTATE,MIDDLE:Es.DOLLY,RIGHT:Es.PAN},this.touches={ONE:pi.ROTATE,TWO:pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new vn,this._lastTargetPosition=new C,this._quat=new vn().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jr,this._sphericalDelta=new Jr,this._scale=1,this._panOffset=new C,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new C,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=YM.bind(this),this._onPointerDown=qM.bind(this),this._onPointerUp=$M.bind(this),this._onContextMenu=tE.bind(this),this._onMouseWheel=KM.bind(this),this._onKeyDown=JM.bind(this),this._onTouchStart=QM.bind(this),this._onTouchMove=eE.bind(this),this._onMouseDown=ZM.bind(this),this._onMouseMove=jM.bind(this),this._interceptControlDown=nE.bind(this),this._interceptControlUp=iE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_g),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=On:n>Math.PI&&(n-=On),s<-Math.PI?s+=On:s>Math.PI&&(s-=On),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Kc.origin.copy(this.object.position),Kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kc.direction))<XM?this.object.lookAt(this.target):(xg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kc.intersectPlane(xg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ld||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ld||this._lastTargetPosition.distanceToSquared(this.target)>Ld?(this.dispatchEvent(_g),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Dd(i,e){if(e===cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===io||e===Ma){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===io)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Sg=Me(()=>{It()});function Mg(i){let e=new Map,t=new Map,n=i.clone();return Eg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Eg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Eg(i.children[n],e.children[n],t)}var Tg=Me(()=>{});function sE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function aE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xn})),i.DefaultMaterial}function lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lE(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function cE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uE(i){let e,t=i.extensions&&i.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Od(t.attributes):e=i.indices+":"+Od(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Od(i.targets[n]);return e}function Od(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function fE(i,e,t){let n=e.attributes,s=new Ge;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let u=lf(ao[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=lf(ao[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Yt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ig(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=af[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return qe.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Bi(i,e),fE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?lE(i,e.targets,t):i})}var Qc,Ze,Ud,kd,zd,Vd,Hd,Gd,Wd,Xd,qd,Yd,$d,Zd,jd,Kd,Jd,Qd,eu,ef,Rg,Ca,wg,tf,nf,sf,rf,tu,rE,of,ni,ao,Ag,Cg,Nd,af,Rs,oE,Fd,dE,cf,Pg=Me(()=>{It();Sg();Tg();Qc=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new eu(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new eu(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ef(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ns.extractUrlBase(e);o=ns.resolveURL(c,this.path)}else o=ns.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Kr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rg){try{o[Ze.KHR_BINARY_GLTF]=new tf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new cf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ze.KHR_MATERIALS_UNLIT:o[h]=new kd;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[h]=new nf(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[h]=new sf;break;case Ze.KHR_MESH_QUANTIZATION:o[h]=new rf;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ud=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Se(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],An);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new fi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new la(u),c.distance=h;break;case"spot":c=new aa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},kd=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Wn}extendParams(e,t,n){let s=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],An),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],An)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Zt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(r[0],r[1],r[2],An),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},$d=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(r[0],r[1],r[2],An),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Zt)),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Jd=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Qd=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},eu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},ef=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let _=new be,m=new C,p=new vn,x=new C(1,1,1),S=new Zo(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),S.setMatrixAt(y,_.compose(m,p,x));for(let y in l)if(y==="_COLOR_0"){let b=l[y];S.instanceColor=new ys(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);wt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Rg="glTF",Ca=12,wg={JSON:1313821514,BIN:5130562},tf=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ca,r=new DataView(e,Ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===wg.JSON){let c=new Uint8Array(e,Ca+o,a);this.content=n.decode(c)}else if(l===wg.BIN){let c=Ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=af[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=af[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=ao[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(f)},a,c,An,d)})})}},sf=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rf=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},tu=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,x=1-m,S=p-d+h;for(let y=0;y!==a;y++){let b=o[_+y+a],E=o[_+y+l]*u,w=o[g+y+a],v=o[g+y]*u;r[y]=x*b+S*E+m*w+p*v}return r}},rE=new vn,of=class extends tu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return rE.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ag={9728:Ut,9729:kt,9984:sc,9985:eo,9986:rr,9987:gi},Cg={33071:Jn,33648:zr,10497:Hn},Nd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oE={CUBICSPLINE:void 0,LINEAR:tr,STEP:er},Fd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};dE=new be,cf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ia(this.options.manager):this.textureLoader=new ua(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return lr(r,a,s),Bi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ns.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Nd[s.type],a=ao[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ct(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Nd[s.type],c=ao[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(x);S||(_=new c(a,p*f,s.count*f/u),S=new Yr(_,f/u),t.cache.add(x,S)),m=new $r(S,l,d%f/u,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),m=new ct(_,l,g);if(s.sparse!==void 0){let p=Nd.SCALAR,x=ao[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new x(o[1],S,s.sparse.count*p),E=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,v=b.length;w<v;w++){let T=b[w];if(m.setX(T,E[w*l]),l>=2&&m.setY(T,E[w*l+1]),l>=3&&m.setZ(T,E[w*l+2]),l>=4&&m.setW(T,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Ag[d.magFilter]||kt,u.minFilter=Ag[d.minFilter]||gi,u.wrapS=Cg[d.wrapS]||Hn,u.wrapT=Cg[d.wrapT]||Hn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==kt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Jt(_);m.needsUpdate=!0,d(m)}),t.load(ns.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Bi(h,o),h.userData.mimeType=o.mimeType||hE(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ji,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new _s,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Dt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){let h=s[Ze.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],An),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Zt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ln);let u=r.alphaMode||Fd.OPAQUE;if(u===Fd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Fd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Wn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wn){let h=r.emissiveFactor;a.emissive=new Se().setRGB(h[0],h[1],h[2],An)}return r.emissiveTexture!==void 0&&o!==Wn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&lr(s,h,r),h})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ig(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=uE(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ig(new Tt,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?aE(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let _=u[f],m=o[f],p,x=c[f];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Yo(_,x):new _t(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ni.TRIANGLE_STRIP?p.geometry=Dd(p.geometry,Ma):m.mode===ni.TRIANGLE_FAN&&(p.geometry=Dd(p.geometry,io));else if(m.mode===ni.LINES)p=new wi(_,x);else if(m.mode===ni.LINE_STRIP)p=new Ti(_,x);else if(m.mode===ni.LINE_LOOP)p=new xs(_,x);else if(m.mode===ni.POINTS)p=new di(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&cE(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Bi(p,r),m.extensions&&lr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&lr(s,h[0],r),h[0];let d=new En;r.extensions&&lr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Ea.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $o(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let S=0,y=d.length;S<y;S++){let b=d[S],E=f[S],w=g[S],v=_[S],T=m[S];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let I=n._createAnimationTracks(b,E,w,v,T);if(I)for(let R=0;R<I.length;R++)p.push(I[R])}let x=new na(r,void 0,p);return Bi(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dE)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new C().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Zr:c.length>1?u=new En:c.length===1?u=c[0]:u=new wt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Bi(u,r),r.extensions&&lr(n,u,r),r.matrix!==void 0){let h=new be;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new En;n.name&&(r.name=s.createUniqueName(n.name)),Bi(r,n),n.extensions&&lr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Mg(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Bn||d instanceof Jt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Rs[r.path]===Rs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Rs[r.path]){case Rs.weights:u=Qi;break;case Rs.rotation:u=es;break;case Rs.translation:case Rs.scale:u=bs;break;default:n.itemSize===1?u=Qi:u=bs;break}let h=s.interpolation!==void 0?oE[s.interpolation]:tr,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let _=new u(l[f]+"."+Rs[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof es?of:tu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var lo,Ia,nu,iu=Me(()=>{lo=Math.pow(2,-24),Ia=Symbol("SKIP_GENERATION"),nu={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ia]:!1}});function xt(i,e,t){return t.min.x=e[i],t.min.y=e[i+1],t.min.z=e[i+2],t.max.x=e[i+3],t.max.y=e[i+4],t.max.z=e[i+5],t}function Ra(i){let e=-1,t=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>t&&(t=s,e=n)}return e}function uf(i,e,t){for(let n=0;n<3;n++){let s=e[i+2*n],r=e[i+2*n+1],o=s-r,a=s+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function su(i){let e=i[3]-i[0],t=i[4]-i[1],n=i[5]-i[2];return 2*(e*t+t*n+n*e)}var Ps=Me(()=>{});function Qe(i,e){return e[i+15]===65535}function ot(i,e){return e[i+6]}function ft(i,e){return e[i+14]}function it(i){return i+8}function st(i,e){let t=e[i+6];return i+t*8}function co(i,e){return e[i+7]}var Un=Me(()=>{});function ru(i,e,t,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,d=1/0,f=1/0,g=-1/0,_=-1/0,m=-1/0,p=i.offset||0;for(let x=(e-p)*6,S=(e+t-p)*6;x<S;x+=6){let y=i[x+0],b=i[x+1],E=y-b,w=y+b;E<r&&(r=E),w>l&&(l=w),y<h&&(h=y),y>g&&(g=y);let v=i[x+2],T=i[x+3],I=v-T,R=v+T;I<o&&(o=I),R>c&&(c=R),v<d&&(d=v),v>_&&(_=v);let L=i[x+4],N=i[x+5],k=L-N,P=L+N;k<a&&(a=k),P>u&&(u=P),L<f&&(f=L),L>m&&(m=L)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,s[0]=h,s[1]=d,s[2]=f,s[3]=g,s[4]=_,s[5]=m}var Lg=Me(()=>{});function gE(i,e,t,n){for(let s=0;s<3;s++){let r=e[i+2*s],o=e[i+2*s+1],a=r-o,l=r+o;a<t[n+s]&&(t[n+s]=a),l>t[n+s+3]&&(t[n+s+3]=l)}}function Ng(i,e){let t=i[e+3]-i[e],n=i[e+4]-i[e+1],s=i[e+5]-i[e+2];return 2*(t*n+n*s+s*t)}function Fg(i,e,t,n,s,r){let o=-1,a=0;if(r===0)o=Ra(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=Ra(i),o!==-1&&(a=yE(t,n,s,o));else if(r===2){let l=su(i),c=1.25*s,u=t.offset||0,h=(n-u)*6,d=(n+s-u)*6;for(let f=0;f<3;f++){let g=e[f],p=(e[f+3]-g)/Ni;if(s<df){for(let x=0;x<s;x++){let S=h+x*6,y=t[S+2*f],b=x;for(;b>0&&t[Ls[b-1]+2*f]>y;)Ls[b]=Ls[b-1],b--;Ls[b]=S}for(let x=0;x<3;x++)yi[x]=1/0,yi[x+3]=-1/0,ou[x]=1/0,ou[x+3]=-1/0;for(let x=s-1;x>=0;x--)uf(Ls[x],t,ou),Dg.set(ou,x*6);for(let x=0;x<s-1;x++){uf(Ls[x],t,yi);let S=t[Ls[x+1]+2*f];if(t[Ls[x]+2*f]===S)continue;let y=x+1,b=s-y,E=su(yi)/l,w=Ng(Dg,y*6)/l,v=1+1.25*(E*y+w*b);v<c&&(o=f,c=v,a=S)}}else{for(let y=0;y<Ni;y++){hf[y]=0;for(let b=0;b<3;b++)Di[y*6+b]=1/0,Di[y*6+b+3]=-1/0}for(let y=h;y<d;y+=6){let w=~~((t[y+2*f]-g)/p);w>=Ni&&(w=Ni-1),hf[w]++,gE(y,t,Di,w*6)}let x=(Ni-1)*6;for(let y=0;y<6;y++)uo[x+y]=Di[x+y];for(let y=Ni-2;y>=0;y--){let b=y*6,E=b+6;for(let w=0;w<3;w++)uo[b+w]=Math.min(Di[b+w],uo[E+w]),uo[b+w+3]=Math.max(Di[b+w+3],uo[E+w+3])}let S=0;for(let y=0;y<Ni-1;y++){let b=y*6,E=hf[y];if(E!==0)for(let R=0;R<3;R++)S===0?(yi[R]=Di[b+R],yi[R+3]=Di[b+R+3]):(yi[R]=Math.min(yi[R],Di[b+R]),yi[R+3]=Math.max(yi[R+3],Di[b+R+3]));S+=E;let w=0,v=0;S!==0&&(w=su(yi)/l);let T=s-S;T!==0&&(v=Ng(uo,b+6)/l);let I=1+1.25*(w*S+v*T);I<c&&(o=f,c=I,a=g+p+y*p)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function yE(i,e,t,n){let s=0,r=i.offset;for(let o=e,a=e+t;o<a;o++)s+=i[(o-r)*6+n*2];return s/t}var Ni,df,hf,Di,uo,yi,ou,Ls,Dg,Og=Me(()=>{Ps();Ni=8,df=8,hf=new Int32Array(Ni),Di=new Float32Array(Ni*6),uo=new Float32Array(Ni*6),yi=new Float32Array(6),ou=new Float32Array(6),Ls=new Int32Array(df),Dg=new Float32Array(df*6)});function Ug(i,e,t,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2,u=t.offset||0;for(;;){for(;o<=a&&t[(o-u)*6+c]<l;)o++;for(;o<=a&&t[(a-u)*6+c]>=l;)a--;if(o<a){for(let h=0;h<e;h++){let d=i[o*e+h];i[o*e+h]=i[a*e+h],i[a*e+h]=d}for(let h=0;h<6;h++){let d=o-u,f=a-u,g=t[d*6+h];t[d*6+h]=t[f*6+h],t[f*6+h]=g}o++,a--}else return o}}var kg=Me(()=>{});function xE(i,e,t,n,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:h,useSharedArrayBuffer:d=!1}=s,f=i.primitiveBuffer,g=i.primitiveBufferStride,_=d?SharedArrayBuffer:ArrayBuffer,m=new _(32*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),x=new Uint32Array(m),S=new Uint16Array(m),y=0,b=!1;return ru(e,t,n,ho,au),v(t,n,0),m.slice(0,y*32);function E(T){h&&h((T-r.offset)/r.count)}function w(T,I,R){let L=T*2;x[T+6]=I,S[L+14]=R,S[L+15]=65535,E(I+R)}function v(T,I,R){let L=y++,N=L*8;p.set(ho,N),!b&&R>=o&&(b=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let k=I>c;if(I<=l&&!k||R>=o){w(N,T,I);return}let P=Fg(ho,au,e,T,I,u),F=P.axis===-1?-1:Ug(f,g,e,T,I,P);if(P.axis===-1||F===T||F===T+I){if(!k){w(N,T,I);return}P.axis=Math.max(0,Ra(ho)),F=T+Math.max(1,Math.floor(I/2))}x[N+7]=P.axis;let H=F-T;ru(e,T,H,ho,au),v(T,H,R+1);let $=y-L;if($>_E)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");x[N+6]=$;let ee=I-H;ru(e,F,ee,ho,au),v(F,ee,R+1)}}function zg(i,e){let t=i.getRootRanges(e.range),n=t[0],s=t[t.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=t.map(a=>xE(i,o,a.offset,a.count,e,r))}var _E,ho,au,Vg=Me(()=>{Lg();Og();Ps();kg();_E=Math.pow(2,32),ho=new Float32Array(6),au=new Float32Array(6)});var Bs,lu=Me(()=>{Bs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}});var ff,je,ss=Me(()=>{ff=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},je=new ff});function Hg(i,e,t,n,s,r){Ds=cu.getPrimitive(),po=cu.getPrimitive(),fo.push(Ds,po),je.setBuffer(i._roots[e]);let o=pf(0,i.geometry,t,n,s,r);je.clearBuffer(),cu.releasePrimitive(Ds),cu.releasePrimitive(po),fo.pop(),fo.pop();let a=fo.length;return a>0&&(po=fo[a-1],Ds=fo[a-2]),o}function pf(i,e,t,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=je,u=i*2;if(Qe(u,l)){let d=ot(i,c),f=ft(u,l);return xt(i,a,Ds),n(d,f,!1,o,r+i/8,Ds)}else{let I=function(L){let{uint16Array:N,uint32Array:k}=je,P=L*2;for(;!Qe(P,N);)L=it(L),P=L*2;return ot(L,k)},R=function(L){let{uint16Array:N,uint32Array:k}=je,P=L*2;for(;!Qe(P,N);)L=st(L,k),P=L*2;return ot(L,k)+ft(P,N)},d=it(i),f=st(i,c),g=d,_=f,m,p,x,S;if(s&&(x=Ds,S=po,xt(g,a,x),xt(_,a,S),m=s(x),p=s(S),p<m)){g=f,_=d;let L=m;m=p,p=L,x=S}x||(x=Ds,xt(g,a,x));let y=Qe(g*2,l),b=t(x,y,m,o+1,r+g/8),E;if(b===2){let L=I(g),k=R(g)-L;E=n(L,k,!0,o+1,r+g/8,x)}else E=b&&pf(g,e,t,n,s,r,o+1);if(E)return!0;S=po,xt(_,a,S);let w=Qe(_*2,l),v=t(S,w,p,o+1,r+_/8),T;if(v===2){let L=I(_),k=R(_)-L;T=n(L,k,!0,o+1,r+_/8,S)}else T=v&&pf(_,e,t,n,s,r,o+1);return!!T}}var Ds,po,fo,cu,Gg=Me(()=>{It();Ps();lu();Un();ss();fo=[],cu=new Bs(()=>new Ge)});function Wg(i,e,t,n){if(_f)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");_f=!0;let s=i._roots,r=e._roots,o,a=0,l=0,c=new be().copy(t).invert();for(let u=0,h=s.length;u<h;u++){Pa.setBuffer(s[u]),l=0;let d=Ns.getPrimitive();xt(0,Pa.float32Array,d),d.applyMatrix4(c);for(let f=0,g=r.length;f<g&&(uu.setBuffer(r[f]),o=_i(0,0,t,c,n,a,l,0,0,d),uu.clearBuffer(),l+=r[f].byteLength/32,!o);f++);if(Ns.releasePrimitive(d),Pa.clearBuffer(),a+=s[u].byteLength/32,o)break}return _f=!1,o}function _i(i,e,t,n,s,r=0,o=0,a=0,l=0,c=null,u=!1){let h,d;u?(h=uu,d=Pa):(h=Pa,d=uu);let f=h.float32Array,g=h.uint32Array,_=h.uint16Array,m=d.float32Array,p=d.uint32Array,x=d.uint16Array,S=i*2,y=e*2,b=Qe(S,_),E=Qe(y,x),w=!1;if(E&&b)u?w=s(ot(e,p),ft(e*2,x),ot(i,g),ft(i*2,_),l,o+e/8,a,r+i/8):w=s(ot(i,g),ft(i*2,_),ot(e,p),ft(e*2,x),a,r+i/8,l,o+e/8);else if(E){let v=Ns.getPrimitive();xt(e,m,v),v.applyMatrix4(t);let T=it(i),I=st(i,g);xt(T,f,mo),xt(I,f,go);let R=v.intersectsBox(mo),L=v.intersectsBox(go);w=R&&_i(e,T,n,t,s,o,r,l,a+1,v,!u)||L&&_i(e,I,n,t,s,o,r,l,a+1,v,!u),Ns.releasePrimitive(v)}else{let v=it(e),T=st(e,p);xt(v,m,gf),xt(T,m,yf);let I=c.intersectsBox(gf),R=c.intersectsBox(yf);if(I&&R)w=_i(i,v,t,n,s,r,o,a,l+1,c,u)||_i(i,T,t,n,s,r,o,a,l+1,c,u);else if(I)if(b)w=_i(i,v,t,n,s,r,o,a,l+1,c,u);else{let L=Ns.getPrimitive();L.copy(gf).applyMatrix4(t);let N=it(i),k=st(i,g);xt(N,f,mo),xt(k,f,go);let P=L.intersectsBox(mo),F=L.intersectsBox(go);w=P&&_i(v,N,n,t,s,o,r,l,a+1,L,!u)||F&&_i(v,k,n,t,s,o,r,l,a+1,L,!u),Ns.releasePrimitive(L)}else if(R)if(b)w=_i(i,T,t,n,s,r,o,a,l+1,c,u);else{let L=Ns.getPrimitive();L.copy(yf).applyMatrix4(t);let N=it(i),k=st(i,g);xt(N,f,mo),xt(k,f,go);let P=L.intersectsBox(mo),F=L.intersectsBox(go);w=P&&_i(T,N,n,t,s,o,r,l,a+1,L,!u)||F&&_i(T,k,n,t,s,o,r,l,a+1,L,!u),Ns.releasePrimitive(L)}}return w}var Pa,uu,Ns,mo,go,gf,yf,_f,Xg=Me(()=>{It();ss();Un();Ps();lu();Pa=new je.constructor,uu=new je.constructor,Ns=new Bs(()=>new Ge),mo=new Ge,go=new Ge,gf=new Ge,yf=new Ge,_f=!1});var hu,qg=Me(()=>{Un();hu=new class{constructor(){let i=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=t=new Uint16Array(i),this.uint32Array=e=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!Qe(o,t);)r=it(r),o=r*2;return ot(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!Qe(o,t);)r=st(r,e),o=r*2;return ot(r,e)+ft(o,t)};let s=(r,o,a)=>{let l=o*2,c=Qe(l,t);if(!r(a,c,o)&&!c){let h=it(o),d=st(o,e);s(r,h,a+1),s(r,d,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,u=e[l+6],h=t[c+14];return r(o,a,new Float32Array(i,l*4,6),u,h)}else{let c=co(l,e);return r(o,a,new Float32Array(i,l*4,6),c)}})}}}});var Yg,yo,du,xf=Me(()=>{It();iu();Ps();Un();Vg();Gg();Xg();qg();Yg=new Ge,yo=new Float32Array(6),du=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...nu,...e},"maxLeafSize"in e&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafSize}),zg(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let h=e,d=e+t;h<d;h++){this.writePrimitiveBounds(h,yo,0);let[f,g,_,m,p,x]=yo;f<r&&(r=f),m>l&&(l=m),g<o&&(o=g),p>c&&(c=p),_<a&&(a=_),x>u&&(u=x)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=u,n}computePrimitiveBounds(e,t,n){let s=n.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,yo,0);let[a,l,c,u,h,d]=yo,f=(a+u)/2,g=(l+h)/2,_=(c+d)/2,m=(u-a)/2,p=(h-l)/2,x=(d-c)/2,S=(r-s)*6;n[S+0]=f,n[S+1]=m+(Math.abs(f)+m)*lo,n[S+2]=g,n[S+3]=p+(Math.abs(g)+p)*lo,n[S+4]=_,n[S+5]=x+(Math.abs(_)+x)*lo}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,s=t.length;n<s;n++)t[n]+=e;else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,h=2*u;Qe(h,a)&&(o[u+6]+=e)}}}}traverse(e,t=0){hu.setBVH(this,t),hu.traverse(e),hu.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let s=e[t],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,h=u*2;if(Qe(h,o)){let f=ot(u,r),g=ft(h,o);this.writePrimitiveRangeBounds(f,g,yo,0),a.set(yo,u)}else{let f=it(u),g=st(u,r);for(let _=0;_<3;_++){let m=a[f+_],p=a[f+_+3],x=a[g+_],S=a[g+_+3];a[u+_]=m<x?m:x,a[u+_+3]=p>S?p:S}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{xt(0,new Float32Array(n),Yg),e.union(Yg)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(s&&r){let h=s;s=(d,f,g,_,m)=>h(d,f,g,_,m)?!0:a(d,f,this,r,g,_,o)}else s||(r?s=(h,d,f,g)=>a(h,d,this,r,f,g,o):s=(h,d,f)=>f);let l=!1,c=0,u=this._roots;for(let h=0,d=u.length;h<d;h++){let f=u[h];if(l=Hg(this,h,n,s,t,c),l)break;c+=f.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:s}=n;return Wg(this,e,t,s)}}});function $g(){return typeof SharedArrayBuffer<"u"}var Zg=Me(()=>{});function vf(i){return i.index?i.index.count:i.attributes.position.count}function Fs(i){return vf(i)/3}function bE(i,e=ArrayBuffer){return i>65535?new Uint32Array(new e(4*i)):new Uint16Array(new e(2*i))}function jg(i,e){if(!i.index){let t=i.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=bE(t,n);i.setIndex(new ct(s,1));for(let r=0;r<t;r++)s[r]=r}}function SE(i,e,t){let n=vf(i)/t,s=e||i.drawRange,r=s.start/t,o=(s.start+s.count)/t,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function ME(i,e){return i.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function bf(i,e,t){let n=SE(i,e,t),s=ME(i,t);if(!s.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,l=vf(i)/t,c=[];for(let d of s){let{offset:f,count:g}=d,_=f,m=isFinite(g)?g:l-f,p=f+m;_<a&&p>o&&(c.push({pos:Math.max(o,_),isStart:!0}),c.push({pos:Math.min(a,p),isStart:!1}))}c.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let u=0,h=null;for(let d of c){let f=d.pos;u!==0&&f!==h&&r.push({offset:h,count:f-h}),u+=d.isStart?1:-1,h=f}return r}var _o=Me(()=>{It()});function EE(i,e){let t=i[i.length-1],n=t.offset+t.count>2**16,s=i.reduce((c,u)=>c+u.count,0),r=n?4:2,o=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<i.length;c++){let{offset:u,count:h}=i[c];for(let d=0;d<h;d++)a[l+d]=u+d;l+=h}return a}var fu,Sf=Me(()=>{It();iu();Zg();_o();xf();fu=class extends du{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!$g())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...nu,...t},t[Ia]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let s=bf(t,e.range,n),r=EE(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else jg(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ge))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:bf(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}});var Yn,Mf=Me(()=>{It();Yn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(e,t){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};Yn.prototype.setFromBox=(function(){let i=new C;return function(t,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*u+r.z*(1-u);let h=t.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})()});var TE,La,Kg,Ef=Me(()=>{It();TE=(function(){let i=new C,e=new C,t=new C;return function(s,r,o){let a=s.start,l=i,c=r.start,u=e;t.subVectors(a,c),i.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let h=t.dot(u),d=u.dot(l),f=u.dot(u),g=t.dot(l),m=l.dot(l)*f-d*d,p,x;m!==0?p=(h*d-g*f)/m:p=0,x=(h+p*d)/f,o.x=p,o.y=x}})(),La=(function(){let i=new ve,e=new C,t=new C;return function(s,r,o,a){TE(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let h;c<0?h=r.start:h=r.end;let d=e,f=t;if(s.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),d.distanceToSquared(h)<=f.distanceToSquared(u)){o.copy(d),a.copy(h);return}else{o.copy(u),a.copy(f);return}}}})(),Kg=(function(){let i=new C,e=new C,t=new an,n=new Cn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:h}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let _=o.getPlane(t);if(Math.abs(_.distanceToPoint(l))<=a){let p=_.projectPoint(l,e);if(o.containsPoint(p))return!0}return!1}})()});function ii(i){return Math.abs(i)<rs}var wE,rs,Jg,dn,xo=Me(()=>{It();Mf();Ef();wE=["x","y","z"],rs=1e-15,Jg=rs*rs;dn=class extends jt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new C),this.satBounds=new Array(4).fill().map(()=>new Yn),this.points=[this.a,this.b,this.c],this.plane=new an,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Cn,this.needsUpdate=!0}intersectsSphere(e){return Kg(e,this)}update(){let e=this.a,t=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,s);let h=r[2],d=o[2];h.subVectors(t,n),d.setFromPoints(h,s);let f=r[3],g=o[3];f.subVectors(n,e),g.setFromPoints(f,s);let _=c.length(),m=h.length(),p=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<rs?m<rs||p<rs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<rs?p<rs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<rs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};dn.prototype.closestPointToSegment=(function(){let i=new C,e=new C,t=new Cn;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,u,h=1/0,d=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(d*f<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let g=0;g<3;g++){let _=(g+1)%3;t.start.copy(c[g]),t.end.copy(c[_]),La(t,s,i,e),u=i.distanceToSquared(e),u<h&&(h=u,r&&r.copy(i),o&&o.copy(e))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),u=l.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(h)}})();dn.prototype.intersectsTriangle=(function(){let i=new dn,e=new Yn,t=new Yn,n=new C,s=new C,r=new C,o=new C,a=new Cn,l=new Cn,c=new C,u=new ve,h=new ve;function d(S,y,b,E){let w=n;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?w.copy(S.plane.normal):w.copy(y.plane.normal);let v=S.satBounds,T=S.satAxes;for(let L=1;L<4;L++){let N=v[L],k=T[L];if(e.setFromPoints(k,y.points),N.isSeparated(e)||(o.copy(w).cross(k),e.setFromPoints(o,S.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}let I=y.satBounds,R=y.satAxes;for(let L=1;L<4;L++){let N=I[L],k=R[L];if(e.setFromPoints(k,S.points),N.isSeparated(e)||(o.crossVectors(w,k),e.setFromPoints(o,S.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}return b&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function f(S,y,b,E,w,v,T,I,R,L,N){let k=T/(T-I);L.x=E+(w-E)*k,N.start.subVectors(y,S).multiplyScalar(k).add(S),k=T/(T-R),L.y=E+(v-E)*k,N.end.subVectors(b,S).multiplyScalar(k).add(S)}function g(S,y,b,E,w,v,T,I,R,L,N){if(w>0)f(S.c,S.a,S.b,E,y,b,R,T,I,L,N);else if(v>0)f(S.b,S.a,S.c,b,y,E,I,T,R,L,N);else if(I*R>0||T!=0)f(S.a,S.b,S.c,y,b,E,T,I,R,L,N);else if(I!=0)f(S.b,S.a,S.c,b,y,E,I,T,R,L,N);else if(R!=0)f(S.c,S.a,S.b,E,y,b,R,T,I,L,N);else return!0;return!1}function _(S,y,b,E){let w=y.degenerateSegment,v=S.plane.distanceToPoint(w.start),T=S.plane.distanceToPoint(w.end);return ii(v)?ii(T)?d(S,y,b,E):(b&&(b.start.copy(w.start),b.end.copy(w.start)),S.containsPoint(w.start)):ii(T)?(b&&(b.start.copy(w.end),b.end.copy(w.end)),S.containsPoint(w.end)):S.plane.intersectLine(w,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),S.containsPoint(n)):!1}function m(S,y,b){let E=y.a;return ii(S.plane.distanceToPoint(E))&&S.containsPoint(E)?(b&&(b.start.copy(E),b.end.copy(E)),!0):!1}function p(S,y,b){let E=S.degenerateSegment,w=y.a;return E.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<Jg?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function x(S,y,b,E){if(S.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let w=S.degenerateSegment,v=y.degenerateSegment,T=s,I=r;w.delta(T),v.delta(I);let R=n.subVectors(v.start,w.start),L=T.x*I.y-T.y*I.x;if(ii(L))return!1;let N=(R.x*I.y-R.y*I.x)/L,k=-(T.x*R.y-T.y*R.x)/L;if(N<0||N>1||k<0||k>1)return!1;let P=w.start.z+T.z*N,F=v.start.z+I.z*k;return ii(P-F)?(b&&(b.start.copy(w.start).addScaledVector(T,N),b.end.copy(w.start).addScaledVector(T,N)),!0):!1}else return y.isDegenerateIntoPoint?p(S,y,b):_(y,S,b,E);else{if(S.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(S.a)<Jg?(b&&(b.start.copy(S.a),b.end.copy(S.a)),!0):!1:y.isDegenerateIntoSegment?p(y,S,b):m(y,S,b);if(y.isDegenerateIntoPoint)return m(S,y,b);if(y.isDegenerateIntoSegment)return _(S,y,b,E)}}return function(y,b=null,E=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(i.copy(y),i.update(),y=i);let w=x(this,y,b,E);if(w!==void 0)return w;let v=this.plane,T=y.plane,I=T.distanceToPoint(this.a),R=T.distanceToPoint(this.b),L=T.distanceToPoint(this.c);ii(I)&&(I=0),ii(R)&&(R=0),ii(L)&&(L=0);let N=I*R,k=I*L;if(N>0&&k>0)return!1;let P=v.distanceToPoint(y.a),F=v.distanceToPoint(y.b),H=v.distanceToPoint(y.c);ii(P)&&(P=0),ii(F)&&(F=0),ii(H)&&(H=0);let $=P*F,ee=P*H;if($>0&&ee>0)return!1;s.copy(v.normal),r.copy(T.normal);let se=s.cross(r),ne=0,de=Math.abs(se.x),Ue=Math.abs(se.y);Ue>de&&(de=Ue,ne=1),Math.abs(se.z)>de&&(ne=2);let Xe=wE[ne],K=this.a[Xe],oe=this.b[Xe],ie=this.c[Xe],Be=y.a[Xe],ke=y.b[Xe],Le=y.c[Xe];if(g(this,K,oe,ie,N,k,I,R,L,u,a))return d(this,y,b,E);if(g(y,Be,ke,Le,$,ee,P,F,H,h,l))return d(this,y,b,E);if(u.y<u.x){let Et=u.y;u.y=u.x,u.x=Et,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(h.y<h.x){let Et=h.y;h.y=h.x,h.x=Et,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<h.x||h.y<u.x?!1:(b&&(h.x>u.x?b.start.copy(l.start):b.start.copy(a.start),h.y<u.y?b.end.copy(l.end):b.end.copy(a.end)),!0)}})();dn.prototype.distanceToPoint=(function(){let i=new C;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();dn.prototype.distanceToTriangle=(function(){let i=new C,e=new C,t=["a","b","c"],n=new Cn,s=new Cn;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let d,f=t[h],g=o[f];this.closestPointToPoint(g,i),d=g.distanceToSquared(i),d<u&&(u=d,a&&a.copy(i),l&&l.copy(g));let _=this[f];o.closestPointToPoint(_,i),d=_.distanceToSquared(i),d<u&&(u=d,a&&a.copy(_),l&&l.copy(i))}for(let h=0;h<3;h++){let d=t[h],f=t[(h+1)%3];n.set(this[d],this[f]);for(let g=0;g<3;g++){let _=t[g],m=t[(g+1)%3];s.set(o[_],o[m]),La(n,s,i,e);let p=i.distanceToSquared(e);p<u&&(u=p,a&&a.copy(i),l&&l.copy(e))}}return Math.sqrt(u)}})()});var Nt,cr=Me(()=>{It();Mf();xo();Ef();Nt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new C,this.max=new C,this.matrix=new be,this.invMatrix=new be,this.points=new Array(8).fill().map(()=>new C),this.satAxes=new Array(3).fill().map(()=>new C),this.satBounds=new Array(3).fill().map(()=>new Yn),this.alignedSatBounds=new Array(3).fill().map(()=>new Yn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Nt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let d=1*c|2*u|4*h,f=s[d];f.x=c?n.x:t.x,f.y=u?n.y:t.y,f.z=h?n.z:t.z,f.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let u=o[c],h=r[c],d=1<<c,f=s[d];u.subVectors(a,f),h.setFromPoints(u,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Nt.prototype.intersectsBox=(function(){let i=new Yn;return function(t){this.needsUpdate&&this.update();let n=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(i.setFromBox(c,t),u.isSeparated(i))return!1}return!0}})();Nt.prototype.intersectsTriangle=(function(){let i=new dn,e=new Array(3),t=new Yn,n=new Yn,s=new C;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let d=0;d<3;d++){let f=a[d],g=l[d];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,h=this.points;for(let d=0;d<3;d++){let f=c[d],g=u[d];if(t.setFromPoints(g,h),f.isSeparated(t))return!1}for(let d=0;d<3;d++){let f=l[d];for(let g=0;g<4;g++){let _=u[g];if(s.crossVectors(f,_),t.setFromPoints(s,e),n.setFromPoints(s,h),t.isSeparated(n))return!1}}return!0}})();Nt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Nt.prototype.distanceToPoint=(function(){let i=new C;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();Nt.prototype.distanceToBox=(function(){let i=["x","y","z"],e=new Array(12).fill().map(()=>new Cn),t=new Array(12).fill().map(()=>new Cn),n=new C,s=new C;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let u=a*a,h=o.min,d=o.max,f=this.points,g=1/0;for(let m=0;m<8;m++){let p=f[m];s.copy(p).clamp(h,d);let x=p.distanceToSquared(s);if(x<g&&(g=x,l&&l.copy(p),c&&c.copy(s),x<u))return Math.sqrt(x)}let _=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){let S=(m+1)%3,y=(m+2)%3,b=p<<S|x<<y,E=1<<m|p<<S|x<<y,w=f[b],v=f[E];e[_].set(w,v);let I=i[m],R=i[S],L=i[y],N=t[_],k=N.start,P=N.end;k[I]=h[I],k[R]=p?h[R]:d[R],k[L]=x?h[L]:d[L],P[I]=d[I],P[R]=p?h[R]:d[R],P[L]=x?h[L]:d[L],_++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){s.x=m?d.x:h.x,s.y=p?d.y:h.y,s.z=x?d.z:h.z,this.closestPointToPoint(s,n);let S=s.distanceToSquared(n);if(S<g&&(g=S,l&&l.copy(n),c&&c.copy(s),S<u))return Math.sqrt(S)}for(let m=0;m<12;m++){let p=e[m];for(let x=0;x<12;x++){let S=t[x];La(p,S,n,s);let y=n.distanceToSquared(s);if(y<g&&(g=y,l&&l.copy(n),c&&c.copy(s),y<u))return Math.sqrt(y)}}return Math.sqrt(g)}})()});var Tf,In,pu=Me(()=>{xo();lu();Tf=class extends Bs{constructor(){super(()=>new dn)}},In=new Tf});function Qg(i,e,t={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:u=>(Ba.copy(e).clamp(u.min,u.max),Ba.distanceToSquared(e)),intersectsBounds:(u,h,d)=>d<a&&d<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Ba);let d=e.distanceToSquared(Ba);return d<a&&(wf.copy(Ba),a=d,l=h),d<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(wf):t.point=wf.clone(),t.distance=c,t.faceIndex=l,t}var Ba,wf,e0=Me(()=>{It();Ba=new C,wf=new C});function CE(i,e,t,n,s,r,o,a){let l;if(r===hn?l=i.intersectTriangle(n,t,e,!0,s):l=i.intersectTriangle(e,t,n,r!==ln,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function s0(i,e,t,n,s,r,o,a,l,c,u){ur.fromBufferAttribute(e,r),hr.fromBufferAttribute(e,o),dr.fromBufferAttribute(e,a);let h=CE(i,ur,hr,dr,Da,l,c,u);if(h){if(n){gu.fromBufferAttribute(n,r),yu.fromBufferAttribute(n,o),_u.fromBufferAttribute(n,a),h.uv=new ve;let f=jt.getInterpolation(Da,ur,hr,dr,gu,yu,_u,h.uv);mu||(h.uv=f)}if(s){gu.fromBufferAttribute(s,r),yu.fromBufferAttribute(s,o),_u.fromBufferAttribute(s,a),h.uv1=new ve;let f=jt.getInterpolation(Da,ur,hr,dr,gu,yu,_u,h.uv1);mu||(h.uv1=f),AE&&(h.uv2=h.uv1)}if(t){t0.fromBufferAttribute(t,r),n0.fromBufferAttribute(t,o),i0.fromBufferAttribute(t,a),h.normal=new C;let f=jt.getInterpolation(Da,ur,hr,dr,t0,n0,i0,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),mu||(h.normal=f)}let d={a:r,b:o,c:a,normal:new C,materialIndex:0};if(jt.getNormal(ur,hr,dr,d.normal),h.face=d,h.faceIndex=r,mu){let f=new C;jt.getBarycoord(Da,ur,hr,dr,f),h.barycoord=f}}return h}function r0(i){return i&&i.isMaterial?i.side:i}function vo(i,e,t,n,s,r,o){let a=n*3,l=a+0,c=a+1,u=a+2,{index:h,groups:d}=i;i.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));let{position:f,normal:g,uv:_,uv1:m}=i.attributes;if(Array.isArray(e)){let p=n*3;for(let x=0,S=d.length;x<S;x++){let{start:y,count:b,materialIndex:E}=d[x];if(p>=y&&p<y+b){let w=r0(e[E]),v=s0(t,f,g,_,m,l,c,u,w,r,o);if(v)if(v.faceIndex=n,v.face.materialIndex=E,s)s.push(v);else return v}}}else{let p=r0(e),x=s0(t,f,g,_,m,l,c,u,p,r,o);if(x)if(x.faceIndex=n,x.face.materialIndex=0,s)s.push(x);else return x}return null}var mu,AE,ur,hr,dr,gu,yu,_u,t0,n0,i0,Da,Af=Me(()=>{It();mu=parseInt("185")>=169,AE=parseInt("185")<=161,ur=new C,hr=new C,dr=new C,gu=new ve,yu=new ve,_u=new ve,t0=new C,n0=new C,i0=new C,Da=new C});function vt(i,e,t,n){let s=i.a,r=i.b,o=i.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}var Os=Me(()=>{});function o0(i,e,t,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++)vo(l,e,t,u,r,o,a)}function a0(i,e,t,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let h=n,d=n+s;h<d;h++){let f;f=vo(a,e,t,h,null,r,o),f&&f.distance<c&&(u=f,c=f.distance)}return u}function l0(i,e,t,n,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=i,h=e+i;u<h;u++){let d;if(d=u,vt(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}var xu=Me(()=>{Af();Os()});function c0(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=i._roots;for(let d=0,f=u.length;d<f;d++)r=u[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(d,f,g=!1){let _=d*2;if(Qe(_,a)){let m=ot(d,o),p=ft(_,a),x=1/0,S=1/0,y=1/0,b=-1/0,E=-1/0,w=-1/0;for(let v=3*m,T=3*(m+p);v<T;v++){let I=n[v],R=s.getX(I),L=s.getY(I),N=s.getZ(I);R<x&&(x=R),R>b&&(b=R),L<S&&(S=L),L>E&&(E=L),N<y&&(y=N),N>w&&(w=N)}return l[d+0]!==x||l[d+1]!==S||l[d+2]!==y||l[d+3]!==b||l[d+4]!==E||l[d+5]!==w?(l[d+0]=x,l[d+1]=S,l[d+2]=y,l[d+3]=b,l[d+4]=E,l[d+5]=w,!0):!1}else{let m=it(d),p=st(d,o),x=g,S=!1,y=!1;if(e){if(!x){let I=m/8+f/32,R=p/8+f/32;S=e.has(I),y=e.has(R),x=!S&&!y}}else S=!0,y=!0;let b=x||S,E=x||y,w=!1;b&&(w=h(m,f,x));let v=!1;E&&(v=h(p,f,x));let T=w||v;if(T)for(let I=0;I<3;I++){let R=m+I,L=p+I,N=l[R],k=l[R+3],P=l[L],F=l[L+3];l[d+I]=N<P?N:P,l[d+I+3]=k>F?k:F}return T}}}var u0=Me(()=>{Un()});function Sn(i,e,t,n,s){let r,o,a,l,c,u,h=1/t.direction.x,d=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,_=t.origin.y,m=t.origin.z,p=e[i],x=e[i+3],S=e[i+1],y=e[i+3+1],b=e[i+2],E=e[i+3+2];return h>=0?(r=(p-g)*h,o=(x-g)*h):(r=(x-g)*h,o=(p-g)*h),d>=0?(a=(S-_)*d,l=(y-_)*d):(a=(y-_)*d,l=(S-_)*d),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(b-m)*f,u=(E-m)*f):(c=(E-m)*f,u=(b-m)*f),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}var Na=Me(()=>{});function h0(i,e,t,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++){let d=c?c[u]:u;vo(l,e,t,d,r,o,a)}}function d0(i,e,t,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let h=n,d=n+s;h<d;h++){let f;f=vo(a,e,t,l?l[h]:h,null,r,o),f&&f.distance<c&&(u=f,c=f.distance)}return u}function f0(i,e,t,n,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=i,h=e+i;u<h;u++){let d;if(d=t.resolveTriangleIndex(u),vt(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}var vu=Me(()=>{Af();Os()});function p0(i,e,t,n,s,r,o){je.setBuffer(i._roots[e]),Sn(0,je.float32Array,n,r,o)&&Cf(0,i,t,n,s,r,o),je.clearBuffer()}function Cf(i,e,t,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=je,u=i*2;if(Qe(u,l)){let d=ot(i,c),f=ft(u,l);o0(e,t,n,d,f,s,r,o)}else{let d=it(i);Sn(d,a,n,r,o)&&Cf(d,e,t,n,s,r,o);let f=st(i,c);Sn(f,a,n,r,o)&&Cf(f,e,t,n,s,r,o)}}var m0=Me(()=>{Na();Un();ss();xu()});function g0(i,e,t,n,s,r){je.setBuffer(i._roots[e]);let o=null;return Sn(0,je.float32Array,n,s,r)&&(o=If(0,i,t,n,s,r)),je.clearBuffer(),o}function If(i,e,t,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=je,c=i*2;if(Qe(c,a)){let h=ot(i,l),d=ft(c,a);return a0(e,t,n,h,d,s,r)}else{let h=co(i,l),d=IE[h],g=n.direction[d]>=0,_,m;g?(_=it(i),m=st(i,l)):(_=st(i,l),m=it(i));let x=Sn(_,o,n,s,r)?If(_,e,t,n,s,r):null;if(x){let b=x.point[d];if(g?b<=o[m+h]:b>=o[m+h+3])return x}let y=Sn(m,o,n,s,r)?If(m,e,t,n,s,r):null;return x&&y?x.distance<=y.distance?x:y:x||y||null}}var IE,y0=Me(()=>{Un();ss();Na();xu();IE=["x","y","z"]});function x0(i,e,t,n){je.setBuffer(i._roots[e]);let s=Rf(0,i,t,n);return je.clearBuffer(),s}function Rf(i,e,t,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=je,l=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),_0.set(t.boundingBox.min,t.boundingBox.max,n),s=_0),Qe(l,o)){let u=e.geometry,h=u.index,d=u.attributes.position,f=t.index,g=t.attributes.position,_=ot(i,a),m=ft(l,o);if(Fa.copy(n).invert(),t.boundsTree)return xt(i,r,Su),Su.matrix.copy(Fa),Su.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>Su.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let S=_*3,y=(m+_)*3;S<y;S+=3)if(vt(So,S,h,d),So.needsUpdate=!0,x.intersectsTriangle(So))return!0;return!1}});{let p=Fs(t);for(let x=_*3,S=(m+_)*3;x<S;x+=3){vt(bo,x,h,d),bo.a.applyMatrix4(Fa),bo.b.applyMatrix4(Fa),bo.c.applyMatrix4(Fa),bo.needsUpdate=!0;for(let y=0,b=p*3;y<b;y+=3)if(vt(So,y,f,g),So.needsUpdate=!0,bo.intersectsTriangle(So))return!0}}}else{let u=it(i),h=st(i,a);return xt(u,r,bu),!!(s.intersectsBox(bu)&&Rf(u,e,t,n,s)||(xt(h,r,bu),s.intersectsBox(bu)&&Rf(h,e,t,n,s)))}}var bu,bo,So,Fa,_0,Su,v0=Me(()=>{It();cr();xo();Os();Ps();Un();ss();_o();bu=new Ge,bo=new dn,So=new dn,Fa=new be,_0=new Nt,Su=new Nt});function b0(i,e,t,n={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Pf.set(e.boundingBox.min,e.boundingBox.max,t),Pf.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,d=In.getPrimitive(),f=In.getPrimitive(),g=RE,_=PE,m=null,p=null;s&&(m=LE,p=BE);let x=1/0,S=null,y=null;return Mu.copy(t).invert(),Oa.matrix.copy(Mu),i.shapecast({boundsTraverseOrder:b=>Pf.distanceToBox(b),intersectsBounds:(b,E,w)=>w<x&&w<o?(E&&(Oa.min.copy(b.min),Oa.max.copy(b.max),Oa.needsUpdate=!0),!0):!1,intersectsRange:(b,E)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:v=>Oa.distanceToBox(v),intersectsBounds:(v,T,I)=>I<x&&I<o,intersectsRange:(v,T)=>{for(let I=v,R=v+T;I<R;I++){vt(f,3*I,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let L=b,N=b+E;L<N;L++){vt(d,3*L,c,l),d.needsUpdate=!0;let k=d.distanceToTriangle(f,g,m);if(k<x&&(_.copy(g),p&&p.copy(m),x=k,S=L,y=I),k<r)return!0}}}});{let w=Fs(e);for(let v=0,T=w;v<T;v++){vt(f,3*v,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let I=b,R=b+E;I<R;I++){vt(d,3*I,c,l),d.needsUpdate=!0;let L=d.distanceToTriangle(f,g,m);if(L<x&&(_.copy(g),p&&p.copy(m),x=L,S=I,y=v),L<r)return!0}}}}}),In.releasePrimitive(d),In.releasePrimitive(f),x===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=x,n.faceIndex=S,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Mu),_.applyMatrix4(Mu),s.distance=_.sub(s.point).length(),s.faceIndex=y),n)}var Mu,Pf,Oa,RE,PE,LE,BE,S0=Me(()=>{It();cr();Os();_o();pu();Mu=new be,Pf=new Nt,Oa=new Nt,RE=new C,PE=new C,LE=new C,BE=new C});function M0(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,u=i._roots;for(let d=0,f=u.length;d<f;d++)r=u[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(d,f,g=!1){let _=d*2;if(Qe(_,a)){let m=ot(d,o),p=ft(_,a),x=1/0,S=1/0,y=1/0,b=-1/0,E=-1/0,w=-1/0;for(let v=m,T=m+p;v<T;v++){let I=3*i.resolveTriangleIndex(v);for(let R=0;R<3;R++){let L=I+R;L=n?n[L]:L;let N=s.getX(L),k=s.getY(L),P=s.getZ(L);N<x&&(x=N),N>b&&(b=N),k<S&&(S=k),k>E&&(E=k),P<y&&(y=P),P>w&&(w=P)}}return l[d+0]!==x||l[d+1]!==S||l[d+2]!==y||l[d+3]!==b||l[d+4]!==E||l[d+5]!==w?(l[d+0]=x,l[d+1]=S,l[d+2]=y,l[d+3]=b,l[d+4]=E,l[d+5]=w,!0):!1}else{let m=it(d),p=st(d,o),x=g,S=!1,y=!1;if(e){if(!x){let I=m/8+f/32,R=p/8+f/32;S=e.has(I),y=e.has(R),x=!S&&!y}}else S=!0,y=!0;let b=x||S,E=x||y,w=!1;b&&(w=h(m,f,x));let v=!1;E&&(v=h(p,f,x));let T=w||v;if(T)for(let I=0;I<3;I++){let R=m+I,L=p+I,N=l[R],k=l[R+3],P=l[L],F=l[L+3];l[d+I]=N<P?N:P,l[d+I+3]=k>F?k:F}return T}}}var E0=Me(()=>{Un()});function T0(i,e,t,n,s,r,o){je.setBuffer(i._roots[e]),Sn(0,je.float32Array,n,r,o)&&Lf(0,i,t,n,s,r,o),je.clearBuffer()}function Lf(i,e,t,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=je,u=i*2;if(Qe(u,l)){let d=ot(i,c),f=ft(u,l);h0(e,t,n,d,f,s,r,o)}else{let d=it(i);Sn(d,a,n,r,o)&&Lf(d,e,t,n,s,r,o);let f=st(i,c);Sn(f,a,n,r,o)&&Lf(f,e,t,n,s,r,o)}}var w0=Me(()=>{Na();Un();ss();vu()});function A0(i,e,t,n,s,r){je.setBuffer(i._roots[e]);let o=null;return Sn(0,je.float32Array,n,s,r)&&(o=Bf(0,i,t,n,s,r)),je.clearBuffer(),o}function Bf(i,e,t,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=je,c=i*2;if(Qe(c,a)){let h=ot(i,l),d=ft(c,a);return d0(e,t,n,h,d,s,r)}else{let h=co(i,l),d=DE[h],g=n.direction[d]>=0,_,m;g?(_=it(i),m=st(i,l)):(_=st(i,l),m=it(i));let x=Sn(_,o,n,s,r)?Bf(_,e,t,n,s,r):null;if(x){let b=x.point[d];if(g?b<=o[m+h]:b>=o[m+h+3])return x}let y=Sn(m,o,n,s,r)?Bf(m,e,t,n,s,r):null;return x&&y?x.distance<=y.distance?x:y:x||y||null}}var DE,C0=Me(()=>{Un();ss();Na();vu();DE=["x","y","z"]});function R0(i,e,t,n){je.setBuffer(i._roots[e]);let s=Df(0,i,t,n);return je.clearBuffer(),s}function Df(i,e,t,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=je,l=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),I0.set(t.boundingBox.min,t.boundingBox.max,n),s=I0),Qe(l,o)){let u=e.geometry,h=u.index,d=u.attributes.position,f=t.index,g=t.attributes.position,_=ot(i,a),m=ft(l,o);if(Ua.copy(n).invert(),t.boundsTree)return xt(i,r,Tu),Tu.matrix.copy(Ua),Tu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>Tu.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let S=_,y=m+_;S<y;S++)if(vt(Eo,3*e.resolveTriangleIndex(S),h,d),Eo.needsUpdate=!0,x.intersectsTriangle(Eo))return!0;return!1}});{let p=Fs(t);for(let x=_,S=m+_;x<S;x++){let y=e.resolveTriangleIndex(x);vt(Mo,3*y,h,d),Mo.a.applyMatrix4(Ua),Mo.b.applyMatrix4(Ua),Mo.c.applyMatrix4(Ua),Mo.needsUpdate=!0;for(let b=0,E=p*3;b<E;b+=3)if(vt(Eo,b,f,g),Eo.needsUpdate=!0,Mo.intersectsTriangle(Eo))return!0}}}else{let u=it(i),h=st(i,a);return xt(u,r,Eu),!!(s.intersectsBox(Eu)&&Df(u,e,t,n,s)||(xt(h,r,Eu),s.intersectsBox(Eu)&&Df(h,e,t,n,s)))}}var Eu,Mo,Eo,Ua,I0,Tu,P0=Me(()=>{It();cr();xo();Os();Ps();Un();ss();_o();Eu=new Ge,Mo=new dn,Eo=new dn,Ua=new be,I0=new Nt,Tu=new Nt});function L0(i,e,t,n={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Nf.set(e.boundingBox.min,e.boundingBox.max,t),Nf.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,d=In.getPrimitive(),f=In.getPrimitive(),g=NE,_=FE,m=null,p=null;s&&(m=OE,p=UE);let x=1/0,S=null,y=null;return wu.copy(t).invert(),ka.matrix.copy(wu),i.shapecast({boundsTraverseOrder:b=>Nf.distanceToBox(b),intersectsBounds:(b,E,w)=>w<x&&w<o?(E&&(ka.min.copy(b.min),ka.max.copy(b.max),ka.needsUpdate=!0),!0):!1,intersectsRange:(b,E)=>{if(e.boundsTree){let w=e.boundsTree;return w.shapecast({boundsTraverseOrder:v=>ka.distanceToBox(v),intersectsBounds:(v,T,I)=>I<x&&I<o,intersectsRange:(v,T)=>{for(let I=v,R=v+T;I<R;I++){let L=w.resolveTriangleIndex(I);vt(f,3*L,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let N=b,k=b+E;N<k;N++){let P=i.resolveTriangleIndex(N);vt(d,3*P,c,l),d.needsUpdate=!0;let F=d.distanceToTriangle(f,g,m);if(F<x&&(_.copy(g),p&&p.copy(m),x=F,S=N,y=I),F<r)return!0}}}})}else{let w=Fs(e);for(let v=0,T=w;v<T;v++){vt(f,3*v,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let I=b,R=b+E;I<R;I++){let L=i.resolveTriangleIndex(I);vt(d,3*L,c,l),d.needsUpdate=!0;let N=d.distanceToTriangle(f,g,m);if(N<x&&(_.copy(g),p&&p.copy(m),x=N,S=I,y=v),N<r)return!0}}}}}),In.releasePrimitive(d),In.releasePrimitive(f),x===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=x,n.faceIndex=S,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(wu),_.applyMatrix4(wu),s.distance=_.sub(s.point).length(),s.faceIndex=y),n)}var wu,Nf,ka,NE,FE,OE,UE,B0=Me(()=>{It();cr();Os();_o();pu();wu=new be,Nf=new Nt,ka=new Nt,NE=new C,FE=new C,OE=new C,UE=new C});function Ff(i,e,t){return i===null?null:(i.point.applyMatrix4(e.matrixWorld),i.distance=i.point.distanceTo(t.ray.origin),i.object=e,i)}var D0=Me(()=>{});var Au,Cu,N0,F0,O0,Of,Iu,Uf=Me(()=>{It();iu();cr();pu();e0();Un();xu();u0();m0();y0();v0();S0();vu();E0();w0();C0();P0();B0();Os();D0();Sf();Au=new Nt,Cu=new ei,N0=new C,F0=new be,O0=new C,Of=["getX","getY","getZ"],Iu=class i extends fu{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,s=e._roots,r=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new i(t,{...n,[Ia]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let u=new ct(e.index,1,!1);t.setIndex(u)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){let h=c[u],d=new Uint32Array(h),f=new Uint16Array(h);for(let g=0,_=h.byteLength/32;g<_;g++){let m=8*g,p=2*m;Qe(p,f)||(d[m+6]=d[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[e]:e)*3,u=c+0,h=c+1,d=c+2;a&&(u=a[u],h=a[h],d=a[d]);for(let f=0;f<3;f++){let g=o[Of[f]](u),_=o[Of[f]](h),m=o[Of[f]](d),p=g;_<p&&(p=_),m<p&&(p=m);let x=g;_>x&&(x=_),m>x&&(x=m),t[n+f]=p,t[n+f+3]=x}return t}computePrimitiveBounds(e,t,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,u=o.offset||0,h=3;o.isInterleavedBufferAttribute&&(h=o.data.stride);let d=["getX","getY","getZ"],f=n.offset;for(let g=e,_=e+t;g<_;g++){let p=(r?r[g]:g)*3,x=(g-f)*6,S=p+0,y=p+1,b=p+2;a&&(S=a[S],y=a[y],b=a[b]),l||(S=S*h+u,y=y*h+u,b=b*h+u);for(let E=0;E<3;E++){let w,v,T;l?(w=o[d[E]](S),v=o[d[E]](y),T=o[d[E]](b)):(w=c[S+E],v=c[y+E],T=c[b+E]);let I=w;v<I&&(I=v),T<I&&(I=T);let R=w;v>R&&(R=v),T>R&&(R=T);let L=(R-I)/2,N=E*2;n[x+N+0]=I+L,n[x+N+1]=L+(Math.abs(I)+L)*lo}}return n}raycastObject3D(e,t,n=[]){let{material:s}=e;if(s===void 0)return;F0.copy(e.matrixWorld).invert(),Cu.copy(t.ray).applyMatrix4(F0),O0.setFromMatrixScale(e.matrixWorld),N0.copy(Cu.direction).multiply(O0);let r=N0.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(Cu,s,o,a);l=Ff(l,e,t),l&&n.push(l)}else{let l=this.raycast(Cu,s,o,a);for(let c=0,u=l.length;c<u;c++){let h=Ff(l[c],e,t);h&&n.push(h)}}return n}refit(e=null){return(this.indirect?M0:c0)(this,e)}raycast(e,t=xn,n=0,s=1/0){let r=this._roots,o=[],a=this.indirect?T0:p0;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,n,s);return o}raycastFirst(e,t=xn,n=0,s=1/0){let r=this._roots,o=null,a=this.indirect?A0:g0;for(let l=0,c=r.length;l<c;l++){let u=a(this,l,t,e,n,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(e,t){let n=!1,s=this._roots,r=this.indirect?R0:x0;for(let o=0,a=s.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=In.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?f0:l0});return In.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=In.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let _=this.resolveTriangleIndex(g);vt(o,_*3,a,l)}:g=>{vt(o,g*3,a,l)},u=In.getPrimitive(),h=e.geometry.index,d=e.geometry.attributes.position,f=e.indirect?g=>{let _=e.resolveTriangleIndex(g);vt(u,_*3,h,d)}:g=>{vt(u,g*3,h,d)};if(r){if(!(e instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(_,m,p,x,S,y,b,E)=>{for(let w=p,v=p+x;w<v;w++){f(w),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let T=_,I=_+m;T<I;T++)if(c(T),o.needsUpdate=!0,r(o,u,T,w,S,y,b,E))return!0}return!1};if(s){let _=s;s=function(m,p,x,S,y,b,E,w){return _(m,p,x,S,y,b,E,w)?!0:g(m,p,x,S,y,b,E,w)}}else s=g}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return Au.set(e.min,e.max,t),Au.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Au.intersectsBox(n),intersectsTriangle:n=>Au.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},s={},r=0,o=1/0){return(this.indirect?L0:b0)(this,e,t,n,s,r,o)}closestPointToPoint(e,t={},n=0,s=1/0){return Qg(this,e,t,n,s)}}});var U0=Me(()=>{});var k0=Me(()=>{});var z0=Me(()=>{});var VR,HR,V0=Me(()=>{VR=parseInt("185")>=169,HR=parseInt("185")<=161});var H0=Me(()=>{});function G0(i,e){if(this.isBatchedMesh)kE.call(this,i,e);else{let{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,i,e);else{let n;if(this instanceof _t)n=To.Mesh;else if(this instanceof wi)n=To.LineSegments;else if(this instanceof xs)n=To.LineLoop;else if(this instanceof Ti)n=To.Line;else if(this instanceof di)n=To.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,e)}}}function kE(i,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;fn.material=this.material,fn.geometry=this.geometry;let o=fn.geometry.boundsTree,a=fn.geometry.drawRange;fn.geometry.boundingSphere===null&&(fn.geometry.boundingSphere=new Yt);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if(fn.geometry.boundsTree=t[u],this.getMatrixAt(l,fn.matrixWorld).premultiply(r),!fn.geometry.boundsTree){this.getBoundingBoxAt(u,fn.geometry.boundingBox),this.getBoundingSphereAt(u,fn.geometry.boundingSphere);let h=s[u];fn.geometry.setDrawRange(h.start,h.count)}fn.raycast(i,Ru);for(let h=0,d=Ru.length;h<d;h++){let f=Ru[h];f.object=this,f.batchId=l,e.push(f)}Ru.length=0}fn.geometry.boundsTree=o,fn.geometry.drawRange=a,fn.material=null,fn.geometry=null}else To.BatchedMesh.call(this,i,e)}function W0(i={}){let{type:e=Iu}=i;return this.boundsTree=new e(this,i),this.boundsTree}function X0(){this.boundsTree=null}var YR,To,fn,Ru,q0=Me(()=>{It();Uf();YR=parseInt("185")>=166,To={Mesh:_t.prototype.raycast,Line:Ti.prototype.raycast,LineSegments:wi.prototype.raycast,LineLoop:xs.prototype.raycast,Points:di.prototype.raycast,BatchedMesh:jo.prototype.raycast},fn=new _t,Ru=[]});var Y0=Me(()=>{});var $0=Me(()=>{});var Z0=Me(()=>{});var j0,K0=Me(()=>{j0=`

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
`});var J0=Me(()=>{});var Q0,ey=Me(()=>{Q0=`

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
`});var ty=Me(()=>{});var kf=Me(()=>{K0();J0();ey();ty()});var lP,iy=Me(()=>{xf();Sf();Uf();U0();k0();z0();V0();H0();q0();xo();cr();$0();Y0();Z0();kf();kf();lP=`
	${j0}
	${Q0}
`});function Lu(i){return i?i.replace(/\([^)]*(dx|sx|destr|sinistr|left|right|dexter|sinister)[^)]*\)/gi,"").replace(/\b(destro|sinistro|destra|sinistra|dexter|sinister|left|right)\b/gi,"").replace(/\.[a-z0-9]+$/i,"").replace(/_/g," ").replace(/\s+/g," ").trim():""}function zf(i,e){let t=encodeURIComponent(e);return`https://${i}.wikipedia.org/w/index.php?search=${t}`}async function Pu(i,e){let t=encodeURIComponent(e.replace(/\s+/g,"_")),n=`https://${i}.wikipedia.org/api/rest_v1/page/summary/${t}`,s=await fetch(n,{headers:{Accept:"application/json"}});if(!s.ok)return null;let r=await s.json();return!r||r.type==="disambiguation"||!r.extract?null:{found:!0,lang:i.toUpperCase(),title:r.title,extract:r.extract,url:r.content_urls?.desktop?.page||`https://${i}.wikipedia.org/wiki/${t}`,thumbnail:r.thumbnail?.source||null}}async function sy(i,e){let t=new URLSearchParams({action:"query",list:"search",srsearch:e,srlimit:"3",format:"json",origin:"*"}),n=await fetch(`https://${i}.wikipedia.org/w/api.php?${t.toString()}`);if(!n.ok)return null;let r=(await n.json())?.query?.search||[];if(r.length===0)return null;let o=i==="it"?/anatom|osso|ossa|muscol|nerv|arteri|ven|sutur|cranio|organ|articolaz|legament|cartilagin|fossa|foro|tessut|corpo umano|scheletr/i:/anatom|bone|muscle|nerve|artery|vein|suture|skull|crani|organ|joint|ligament|cartilage|fossa|foramen|human body|skelet/i,a=e.toLowerCase().split(/\s+/).filter(l=>l.length>=4);for(let l of r){let c=`${l.title} ${l.snippet||""}`,u=l.title.toLowerCase();if(a.some(d=>u.includes(d))&&o.test(c))return l.title}return a.some(l=>r[0].title.toLowerCase().includes(l))?r[0].title:null}async function zE({nameIt:i="",nameLa:e="",nameEn:t="",contextHint:n="anatomia"}){let s=Lu(i),r=Lu(e),o=Lu(t),a=`${s.toLowerCase()}|${r.toLowerCase()}|${o.toLowerCase()}`;if(fr.has(a))return fr.get(a);let l={found:!1,lang:"IT",title:s||r||o,extract:"",url:zf("it",s||r||o),fallbackEnUrl:o||r?zf("en",o||r):null};if(!s&&!r&&!o)return l;try{let c=[s,s.replace(/^Ossa\s+/i,"Osso "),r].filter(Boolean);for(let h of[...new Set(c)]){let d=await Pu("it",h);if(d)return fr.set(a,d),d}if(s){let h=await sy("it",`${s} ${n}`);if(h){let d=await Pu("it",h);if(d)return fr.set(a,d),d}}let u=o||r;if(u){let h=await Pu("en",u);if(h)return fr.set(a,h),h;let d=await sy("en",`${u} anatomy`);if(d){let f=await Pu("en",d);if(f)return fr.set(a,f),f}}}catch(c){console.warn("[Vesalio Wikipedia] Avviso lookup:",c)}return fr.set(a,l),l}function pr(i,e){if(!i)return;let t=String(Date.now())+"_"+Math.random().toString(36).slice(2,7);i.dataset.wikiReq=t;let n=Lu(e.nameIt||e.nameLa||e.nameEn||"Anatomia"),s=zf("it",n);i.style.display="block",i.innerHTML=`
    <div class="wiki-source-head">
      <div class="wiki-source-brand">
        <span class="wiki-w-badge">W</span>
        <span>Fonte Wikipedia</span>
      </div>
      <a class="wiki-ext-link" href="${s}" target="_blank" rel="noopener noreferrer">Cerca \u2197</a>
    </div>
    <div class="wiki-source-body wiki-loading">Ricerca voce ufficiale su Wikipedia...</div>
  `,zE(e).then(r=>{if(i.dataset.wikiReq===t)if(r.found){let o=r.extract.length>260?r.extract.slice(0,257).trimEnd()+"...":r.extract;i.innerHTML=`
        <div class="wiki-source-head">
          <div class="wiki-source-brand">
            <span class="wiki-w-badge">W</span>
            <span>Wikipedia \xB7 <strong>${r.lang}</strong></span>
          </div>
          <a class="wiki-ext-link" href="${r.url}" target="_blank" rel="noopener noreferrer">Apri voce \u2197</a>
        </div>
        <div class="wiki-source-title">${r.title}</div>
        <p class="wiki-source-body">${o}</p>
        <div class="wiki-source-foot">Fonte libera \xB7 Licenza CC BY-SA 4.0</div>
      `}else i.innerHTML=`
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
      `})}var fr,Vf=Me(()=>{fr=new Map});var mr,za,Va,ry,oy,ay,nn,VE,HE,GE,Bu,ly=Me(()=>{It();Vf();mr=[{id:"frontal",name_it:"Osso Frontale",name_la:"Os frontale",category:"neurocranium",count:"Impari (1)",color:"#F59E0B",meshes:["Frontal bone"],explodeDir:[0,.45,.85],role:"Forma la fronte, la parte anteriore della volta cranica, il tetto delle cavit\xE0 orbitarie e gran parte della fossa cranica anteriore.",articulatesWith:["parietal","sphenoid","ethmoid","nasal","maxilla","lacrimal","zygomatic"],keyFeatures:["Squama frontale","Glabella & arcate sopracciliari","Margine sopraorbitario","Seni frontali","Incisura etmoidale"]},{id:"parietal",name_it:"Ossa Parietali",name_la:"Os parietale (Dx / Sx)",category:"neurocranium",count:"Pari (2)",color:"#38BDF8",meshes:["Parietal bone.l","Parietal bone.r"],explodeDir:[.85,.55,-.15],role:"Costituiscono la maggior parte della volta e delle pareti laterali del neurocranio, articolandosi tra loro sulla linea mediana.",articulatesWith:["frontal","parietal","occipital","temporal","sphenoid"],keyFeatures:["Linee temporali sup. e inf.","Solchi arteria meningea media","Solco del seno sagittale superiore","Foro parietale"]},{id:"occipital",name_it:"Osso Occipitale",name_la:"Os occipitale",category:"neurocranium",count:"Impari (1)",color:"#A855F7",meshes:["Occipital bone"],explodeDir:[0,-.05,-.95],role:"Forma la parte posteriore e inferiore della scatola cranica (fossa cranica posteriore) e si articola con la 1\xAA vertebra cervicale (Atlante).",articulatesWith:["parietal","temporal","sphenoid"],keyFeatures:["Forame magno","Condili occipitali","Clivo (parte basilare)","Protuberanza occipitale esterna (Inion)","Canale dell\u2019ipoglosso"]},{id:"temporal",name_it:"Ossa Temporali",name_la:"Os temporale (Dx / Sx)",category:"neurocranium",count:"Pari (2)",color:"#10B981",meshes:["Temporal bone.l","Temporal bone.r"],explodeDir:[.95,-.15,-.1],role:"Ospitano gli organi dell\u2019udito e dell\u2019equilibrio nella rocca petrosa e formano la fossa mandibolare per l\u2019articolazione temporo-mandibolare (ATM).",articulatesWith:["parietal","occipital","sphenoid","zygomatic","mandible"],keyFeatures:["Squama & processo zigomatico","Rocca petrosa (piramide)","Processo mastoideo e stiloideo","Meato acustico est. e int.","Fossa mandibolare (ATM)"]},{id:"sphenoid",name_it:"Osso Sfenoide",name_la:"Os sphenoideum",category:"neurocranium",count:"Impari (1)",color:"#F97316",meshes:["Sphenoid bone"],explodeDir:[0,0,0],role:"Chiave di volta della base cranica: situato al centro, si articola con tutte le altre ossa del neurocranio e molte dello splancnocranio (12 ossa in totale).",articulatesWith:["frontal","parietal","occipital","temporal","ethmoid","zygomatic","palatine","vomer"],keyFeatures:["Corpo & sella turcica (ipofisi)","Piccole e grandi ali","Fessura orbitaria superiore","Fori rotondo, ovale e spinoso","Processi pterigoidei"]},{id:"ethmoid",name_it:"Osso Etmoide",name_la:"Os ethmoideum",category:"neurocranium",count:"Impari (1)",color:"#14B8A6",meshes:["Ethmoid bone"],explodeDir:[0,.1,.55],role:"Osso leggero e pneumatico posto tra le due orbite: forma il tetto e parte del setto delle cavit\xE0 nasali e la parete mediale delle orbite.",articulatesWith:["frontal","sphenoid","nasal","maxilla","lacrimal","palatine","vomer","concha"],keyFeatures:["Lamina cribrosa & crista galli","Lamina perpendicolare (setto nasale)","Labirinti etmoidali (cellule)","Cornetti nasali sup. e medio","Lamina papiracea (orbita)"]},{id:"maxilla",name_it:"Ossa Mascellari",name_la:"Maxilla (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#FB7185",meshes:["Maxilla.l","Maxilla.r"],explodeDir:[.42,-.35,.85],role:"Formano l\u2019arcata dentaria superiore, il pavimento dell\u2019orbita, la parete laterale delle cavit\xE0 nasali e i 2/3 anteriori del palato duro.",articulatesWith:["frontal","ethmoid","nasal","lacrimal","zygomatic","palatine","vomer","concha","maxilla"],keyFeatures:["Seno mascellare (antro di Highmoro)","Processo alveolare superiore","Processo palatino","Foro infraorbitario","Processo frontale e zigomatico"]},{id:"mandible",name_it:"Mandibola",name_la:"Mandibula",category:"viscerocranium",count:"Impari (1)",color:"#EAB308",meshes:["Mandible"],explodeDir:[0,-.95,.55],role:"Unico osso mobile del cranio: ospita l\u2019arcata dentaria inferiore e si articola bilateralmente con l\u2019osso temporale tramite l\u2019ATM.",articulatesWith:["temporal"],keyFeatures:["Corpo & sinfisi mentale","Ramo mandibolare & angolo (Gonion)","Condilo & processo coronoideo","Foro mandibolare (canale)","Foro mentale"]},{id:"zygomatic",name_it:"Ossa Zigomatiche",name_la:"Os zygomaticum (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#EC4899",meshes:["Zygomatic bone.l","Zygomatic bone.r"],explodeDir:[.95,-.25,.65],role:"Formano la sporgenza della guancia (pomello), la parete latero-inferiore dell\u2019orbita e si uniscono al temporale formando l\u2019arcata zigomatica.",articulatesWith:["frontal","temporal","sphenoid","maxilla"],keyFeatures:["Processo frontale","Processo temporale (arcata)","Superficie orbitaria","Foro zigomatico-facciale"]},{id:"nasal",name_it:"Ossa Nasali",name_la:"Os nasale (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#60A5FA",meshes:["Nasal bone.l","Nasal bone.r"],explodeDir:[.22,.1,1.15],role:"Piccole lamine ossee pari che formano il ponte osseo superiore del naso e delimitano superiormente l\u2019apertura piriforme.",articulatesWith:["frontal","ethmoid","maxilla","nasal"],keyFeatures:["Margine superiore (Nasion)","Sutura internasale","Margine inferiore (cartilagini nasali)"]},{id:"lacrimal",name_it:"Ossa Lacrimali",name_la:"Os lacrimale (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#34D399",meshes:["Lacrimal bone.l","Lacrimal bone.r"],explodeDir:[.4,.05,.85],role:"Le ossa pi\xF9 piccole e fragili della faccia: situate nella parte anteriore della parete mediale dell\u2019orbita, ospitano la fossa del sacco lacrimale.",articulatesWith:["frontal","ethmoid","maxilla","concha"],keyFeatures:["Fossa del sacco lacrimale","Cresta lacrimale posteriore","Uncino lacrimale"]},{id:"palatine",name_it:"Ossa Palatine",name_la:"Os palatinum (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#C084FC",meshes:["Palatine bone.l","Palatine bone.r"],explodeDir:[.35,-.45,.45],role:'Ossa a forma di "L" poste posteriormente al mascellare: formano il terzo posteriore del palato duro, parte della cavit\xE0 nasale e il pavimento orbitario.',articulatesWith:["maxilla","sphenoid","ethmoid","vomer","concha","palatine"],keyFeatures:["Lamina orizzontale (palato duro)","Lamina perpendicolare","Foro palatino maggiore","Spina nasale posteriore"]},{id:"vomer",name_it:"Vomere",name_la:"Vomer",category:"viscerocranium",count:"Impari (1)",color:"#A3E635",meshes:["Vomer"],explodeDir:[0,-.35,.5],role:"Sottile lamina impari mediana che costituisce la porzione postero-inferiore del setto nasale osseo, incastrandosi sotto lo sfenoide.",articulatesWith:["sphenoid","ethmoid","maxilla","palatine"],keyFeatures:["Ali del vomere (schindilesi)","Margine posteriore (coane)","Solco nasopalatino"]},{id:"concha",name_it:"Cornetti Nasali Inferiori",name_la:"Concha nasalis inferior (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#22D3EE",meshes:["Inferior nasal concha bone.l","Inferior nasal concha bone.r"],explodeDir:[.38,-.22,.72],role:"Ossa indipendenti ricurve sulla parete laterale delle cavit\xE0 nasali (a differenza dei cornetti superiore e medio che appartengono all\u2019etmoide).",articulatesWith:["ethmoid","maxilla","lacrimal","palatine"],keyFeatures:["Meato nasale inferiore (sbocco dotto nasolacrimale)","Processo mascellare ed etmoidale"]},{id:"hyoid",name_it:"Osso Ioide",name_la:"Os hyoideum",category:"viscerocranium",count:"Impari (1)",color:"#94A3B8",meshes:["Hyoid bone"],explodeDir:[0,-1.35,.35],role:"Osso a ferro di cavallo sospeso sotto la mandibola tramite legamenti stiloioidei e muscoli: non si articola direttamente con nessun altro osso.",articulatesWith:[],keyFeatures:["Corpo dell\u2019ioide","Grandi corna","Piccole corna (legamento stiloioideo)"]}],za=[{id:"coronal",name_it:"Sutura Coronale",name_la:"Sutura coronalis",type:"Sutura dentata",group:"volta",bonesA:["frontal"],bonesB:["parietal"],exactMeshPairs:[["Frontal bone","Parietal bone.l"],["Frontal bone","Parietal bone.r"]],cameraOffset:[.16,.16,.24],landmarks:["Bregma","Pterion"],description:"Decorre trasversalmente sulla volta cranica unendo il margine posteriore dell\u2019osso frontale ai margini anteriori delle due ossa parietali. Si estende dallo Pterion di un lato fino allo Pterion controlaterale passando per il Bregma."},{id:"sagittal",name_it:"Sutura Sagittale",name_la:"Sutura sagittalis",type:"Sutura dentata",group:"volta",bonesA:["parietal"],bonesB:["parietal"],exactMeshPairs:[["Parietal bone.l","Parietal bone.r"]],singleBoneSplit:["Parietal bone.l","Parietal bone.r"],cameraOffset:[.02,.3,.04],landmarks:["Bregma","Vertex","Lambda"],description:"Decorre lungo la linea mediana della volta cranica unendo i margini superiori (sagittali) delle due ossa parietali, dal Bregma anteriormente fino al Lambda posteriormente. Internamente corrisponde al solco per il seno sagittale superiore."},{id:"lambdoid",name_it:"Sutura Lambdoidea",name_la:"Sutura lambdoidea",type:"Sutura dentata",group:"volta",bonesA:["occipital"],bonesB:["parietal"],exactMeshPairs:[["Occipital bone","Parietal bone.l"],["Occipital bone","Parietal bone.r"]],cameraOffset:[.05,.08,-.3],landmarks:["Lambda","Asterion"],description:"Cos\xEC chiamata per la forma a lettera greca Lambda (\u039B), unisce il margine posteriore delle due ossa parietali con la squama dell\u2019osso occipitale. Frequentemente ospita ossa suturali accessorie (ossa wormiane)."},{id:"squamous",name_it:"Sutura Squamosa",name_la:"Sutura squamosa",type:"Sutura squamosa",group:"laterale",bonesA:["temporal"],bonesB:["parietal"],exactMeshPairs:[["Temporal bone.l","Parietal bone.l"],["Temporal bone.r","Parietal bone.r"]],cameraOffset:[.3,.04,.04],landmarks:["Pterion","Asterion"],description:"Arcuata sulla parete laterale del cranio, unisce il margine superiore della squama dell\u2019osso temporale al margine inferiore del parietale. I margini sono tagliati a becco di flauto (a squama) sovrapponendosi a scaglia."},{id:"sphenoparietal",name_it:"Sutura Sfeno-Parietale",name_la:"Sutura sphenoparietalis",type:"Sutura squamosa",group:"laterale",bonesA:["sphenoid"],bonesB:["parietal"],exactMeshPairs:[["Sphenoid bone","Parietal bone.l"],["Sphenoid bone","Parietal bone.r"]],cameraOffset:[.26,.04,.14],landmarks:["Pterion"],description:'Breve ma cruciale sutura che unisce l\u2019estremit\xE0 superiore della grande ala dello sfenoide all\u2019angolo sfenoidale del parietale. Costituisce il tratto orizzontale della "H" dello Pterion, sopra il decorso dell\u2019arteria meningea media.'},{id:"sphenofrontal",name_it:"Sutura Sfeno-Frontale",name_la:"Sutura sphenofrontalis",type:"Sutura piana / dentata",group:"laterale",bonesA:["sphenoid"],bonesB:["frontal"],exactMeshPairs:[["Sphenoid bone","Frontal bone"]],cameraOffset:[.24,.05,.18],landmarks:["Pterion"],description:"Unisce le piccole e grandi ali dello sfenoide con la parte orbitaria e la squama dell\u2019osso frontale. Visibile sia esternamente nella fossa temporale sia internamente tra fossa cranica anteriore e media."},{id:"sphenosquamous",name_it:"Sutura Sfeno-Squamosa",name_la:"Sutura sphenosquamosa",type:"Sutura squamosa",group:"laterale",bonesA:["sphenoid"],bonesB:["temporal"],exactMeshPairs:[["Sphenoid bone","Temporal bone.l"],["Sphenoid bone","Temporal bone.r"]],cameraOffset:[.28,0,.1],landmarks:["Pterion"],description:"Decorre verticalmente nella fossa temporale tra il margine posteriore della grande ala dello sfenoide e il margine anteriore della squama del temporale."},{id:"occipitomastoid",name_it:"Sutura Occipito-Mastoidea",name_la:"Sutura occipitomastoidea",type:"Sutura dentata",group:"laterale",bonesA:["occipital"],bonesB:["temporal"],exactMeshPairs:[["Occipital bone","Temporal bone.l"],["Occipital bone","Temporal bone.r"]],cameraOffset:[.22,-.04,-.22],landmarks:["Asterion"],description:"Prosegue inferiormente la sutura lambdoidea dall\u2019Asterion fino al foro giugulare, unendo l\u2019osso occipitale alla porzione mastoidea del temporale."},{id:"sphenooccipital",name_it:"Sincondrosi Sfeno-Occipitale",name_la:"Synchondrosis sphenooccipitalis",type:"Sincondrosi (cartilaginea)",group:"laterale",bonesA:["sphenoid"],bonesB:["occipital"],exactMeshPairs:[["Sphenoid bone","Occipital bone"]],cameraOffset:[.02,.24,-.1],suggestEndocranial:!0,landmarks:["Fossa Cranica Posteriore"],description:"Articolazione cartilaginea primaria sulla linea mediana della base cranica (Clivo) tra il dorso della sella dello sfenoide e la parte basilare dell\u2019occipitale. Rimane attiva durante la crescita e sinostosa completamente intorno ai 18\u201325 anni."},{id:"tmj",name_it:"Articolazione Temporo-Mandibolare (ATM)",name_la:"Articulatio temporomandibularis",type:"Condilartrosi doppia (Diartrosi)",group:"laterale",bonesA:["mandible"],bonesB:["temporal"],exactMeshPairs:[["Mandible","Temporal bone.l"],["Mandible","Temporal bone.r"]],cameraOffset:[.26,-.03,.12],landmarks:[],description:"Unica articolazione mobile (diartrosi) del cranio: collega il condilo mandibolare alla fossa mandibolare e al tubercolo articolare del temporale, con l\u2019interposizione di un disco fibrocartilagineo bicavo. Consente apertura, chiusura, protrusione, retrusione e lateralit\xE0 masticatoria."},{id:"frontonasal",name_it:"Sutura Fronto-Nasale",name_la:"Sutura frontonasalis",type:"Sutura piana / armonica",group:"faccia",bonesA:["frontal"],bonesB:["nasal"],exactMeshPairs:[["Frontal bone","Nasal bone.l"],["Frontal bone","Nasal bone.r"]],cameraOffset:[.02,.02,.26],landmarks:["Nasion","Glabella"],description:"Unisce il margine nasale dell\u2019osso frontale ai margini superiori delle due ossa nasali. Il suo incrocio mediano con la sutura internasale definisce il punto craniometrico Nasion."},{id:"frontozygomatic",name_it:"Sutura Fronto-Zigomatica",name_la:"Sutura frontozygomatica",type:"Sutura dentata",group:"faccia",bonesA:["frontal"],bonesB:["zygomatic"],exactMeshPairs:[["Frontal bone","Zygomatic bone.l"],["Frontal bone","Zygomatic bone.r"]],cameraOffset:[.18,.02,.22],landmarks:[],description:"Unisce il processo zigomatico dell\u2019osso frontale al processo frontale dell\u2019osso zigomatico sul margine laterale dell\u2019orbita. Facilmente palpabile ed \xE8 un punto di repere nelle fratture del complesso zigomatico-orbitario."},{id:"temporozygomatic",name_it:"Sutura Temporo-Zigomatica",name_la:"Sutura temporozygomatica",type:"Sutura obliqua dentata",group:"faccia",bonesA:["temporal"],bonesB:["zygomatic"],exactMeshPairs:[["Temporal bone.l","Zygomatic bone.l"],["Temporal bone.r","Zygomatic bone.r"]],cameraOffset:[.26,-.02,.14],landmarks:[],description:"Unisce il processo temporale dello zigomatico con il processo zigomatico del temporale, completando l\u2019arcata zigomatica (ponte osseo su cui si inserisce il muscolo massetere)."},{id:"zygomaticomaxillary",name_it:"Sutura Zigomatico-Mascellare",name_la:"Sutura zygomaticomaxillaris",type:"Sutura piana / dentata",group:"faccia",bonesA:["zygomatic"],bonesB:["maxilla"],exactMeshPairs:[["Zygomatic bone.l","Maxilla.l"],["Zygomatic bone.r","Maxilla.r"]],cameraOffset:[.14,-.04,.24],landmarks:[],description:"Decorre dal pavimento orbitario fino al pilastro zigomatico-alveolare, unendo l\u2019osso zigomatico al processo zigomatico del mascellare. Punto chiave nella trasmissione dei carichi masticatori."},{id:"intermaxillary",name_it:"Sutura Intermascellare & Palatina Mediana",name_la:"Sutura intermaxillaris / palatina mediana",type:"Sutura piana",group:"faccia",bonesA:["maxilla"],bonesB:["maxilla"],exactMeshPairs:[["Maxilla.l","Maxilla.r"]],singleBoneSplit:["Maxilla.l","Maxilla.r"],cameraOffset:[0,-.18,.22],landmarks:[],description:"Unisce sulla linea mediana i due processi palatini e alveolari delle ossa mascellari (proseguendo indietro tra le lamine orizzontali dei palatini). In ortodonzia \xE8 il sito di apertura dell\u2019espansione rapida del palato (REP)."},{id:"palatina_transversa",name_it:"Sutura Palatina Trasversa",name_la:"Sutura palatina transversa",type:"Sutura piana",group:"faccia",bonesA:["maxilla"],bonesB:["palatine"],exactMeshPairs:[["Maxilla.l","Palatine bone.l"],["Maxilla.r","Palatine bone.r"]],cameraOffset:[0,-.26,.1],landmarks:[],description:'Attraversa trasversalmente il palato duro unendo il margine posteriore dei processi palatini mascellari al margine anteriore delle lamine orizzontali delle ossa palatine. Incrocia la sutura palatina mediana formando la "sutura cruciforme".'},{id:"sphenovomerian",name_it:"Schindilesi Sfeno-Vomeriana",name_la:"Schindylesis sphenovomeriana",type:"Schindilesi (incastro)",group:"faccia",bonesA:["sphenoid"],bonesB:["vomer"],exactMeshPairs:[["Sphenoid bone","Vomer"]],cameraOffset:[.22,-.04,.08],suggestSagittal:!0,landmarks:[],description:"Unico esempio classico di schindilesi nell\u2019uomo: la cresta inferiore (rostro) del corpo dello sfenoide si incastra a cuneo dentro il solco formato dalle due ali del vomere."},{id:"frontoethmoid",name_it:"Sutura Fronto-Etmoidale",name_la:"Sutura frontoethmoidalis",type:"Sutura piana",group:"faccia",bonesA:["frontal"],bonesB:["ethmoid"],exactMeshPairs:[["Frontal bone","Ethmoid bone"]],cameraOffset:[.16,.12,.22],suggestEndocranial:!0,landmarks:["Fossa Cranica Anteriore"],description:"Unisce l\u2019incisura etmoidale dell\u2019osso frontale alla lamina cribrosa e ai labirinti dell\u2019etmoide. Lungo il versante orbitario ospita i fori etmoidali anteriore e posteriore (vasi e nervi etmoidali)."}],Va=[{id:"bregma",name_it:"Bregma",subtitle:"Incrocio Coronale + Sagittale",bones:["Frontal bone","Parietal bone.l","Parietal bone.r"],cameraOffset:[.06,.26,.14],description:"Punto di incontro tra la sutura coronale e la sutura sagittale sulla volta cranica. Nel neonato corrisponde alla fontanella anteriore (bregmatica), che si ossifica tra i 18 e i 24 mesi."},{id:"lambda",name_it:"Lambda",subtitle:"Incrocio Sagittale + Lambdoidea",bones:["Occipital bone","Parietal bone.l","Parietal bone.r"],cameraOffset:[.04,.16,-.26],description:"Punto posteriore in cui la sutura sagittale incontra la sutura lambdoidea. Nel neonato corrisponde alla fontanella posteriore (lambdoidea), che si chiude precocemente a 2\u20133 mesi."},{id:"pterion",name_it:"Pterion",subtitle:'Giunzione a "H" (4 ossa) \u2014 Rischio Meningea Media',bones:["Frontal bone","Parietal bone.l","Sphenoid bone","Temporal bone.l"],cameraOffset:[.26,.04,.14],description:'Area a forma di "H" nella fossa temporale dove convergono 4 ossa: Frontale, Parietale, Grande ala dello Sfenoide e Squama del Temporale. \xC8 il punto pi\xF9 sottile della volta: un trauma qui pu\xF2 lacerare il ramo anteriore dell\u2019arteria meningea media causando un ematoma epidurale.'},{id:"asterion",name_it:"Asterion",subtitle:"Incrocio Parietale + Occipitale + Temporale",bones:["Parietal bone.l","Occipital bone","Temporal bone.l"],cameraOffset:[.22,-.02,-.2],description:"Punto di incontro a stella tra le suture lambdoidea, parieto-mastoidea e occipito-mastoidea. Fondamentale repere neurochirurgico poich\xE9 corrisponde profondamente alla giunzione tra seno trasverso e seno sigmoideo."},{id:"nasion",name_it:"Nasion",subtitle:"Radice del Naso (Fronto-Nasale)",bones:["Frontal bone","Nasal bone.l","Nasal bone.r"],cameraOffset:[.02,.02,.24],description:"Punto mediano d\u2019incontro tra la sutura fronto-nasale e la sutura internasale, alla radice del naso. Punto cefalometrico cardine in ortodonzia e chirurgia maxillo-facciale."},{id:"fossa_ant",name_it:"Fossa Cranica Anteriore",subtitle:"Frontale + Etmoide + Piccole Ali Sfenoide",bones:["Frontal bone","Ethmoid bone","Sphenoid bone"],viewMode:"endocranial",cameraOffset:[0,.26,.08],description:"Ospita i lobi frontali dell\u2019encefalo. Pavimento formato dalle parti orbitarie del frontale, dalla lamina cribrosa dell\u2019etmoide (nervo olfattivo I) e dalle piccole ali dello sfenoide."},{id:"fossa_med",name_it:"Fossa Cranica Media",subtitle:"Sfenoide + Rocca Petrosa Temporale",bones:["Sphenoid bone","Temporal bone.l","Temporal bone.r"],viewMode:"endocranial",cameraOffset:[0,.28,.02],description:"Ospita i lobi temporali e l\u2019ipofisi nella sella turcica. Vi si aprono il canale ottico (II), la fessura orbitaria superiore (III, IV, V1, VI), il foro rotondo (V2), il foro ovale (V3) e il foro spinoso (a. meningea media)."},{id:"fossa_post",name_it:"Fossa Cranica Posteriore",subtitle:"Occipitale + Faccia Post. Temporale",bones:["Occipital bone","Temporal bone.l","Temporal bone.r"],viewMode:"endocranial",cameraOffset:[0,.26,-.06],description:"La pi\xF9 profonda: ospita cervelletto, ponte e bulbo. Contiene il forame magno, il meato acustico interno (VII, VIII), il foro giugulare (IX, X, XI e vena giugulare interna) e il canale dell\u2019ipoglosso (XII)."}],ry=/incus|malleus|stapes|cells of ethmoid|sinus of frontal|sinus of sphenoid|nasal septal cartilage|canine|incisor|premolar|molar|tooth|temporomandibular|sphenomandibular|stylomandibular|stylohyoid|pterygospinous/i,oy=/canine|incisor|premolar|molar|tooth/i,ay=/temporomandibular|sphenomandibular|stylomandibular|stylohyoid|pterygospinous/i,nn=i=>(i||"").toLowerCase().replace(/[^a-z0-9]/g,""),VE=new Set(["Frontal bone","Parietal bone.l","Parietal bone.r"].map(nn)),HE=new Set(["Parietal bone.r","Temporal bone.r","Maxilla.r","Zygomatic bone.r","Nasal bone.r","Lacrimal bone.r","Palatine bone.r","Inferior nasal concha bone.r","Anterior cells of ethmoid bone.r","Middle cells of ethmoid bone.r","Posterior cells of ethmoid bone.r","Lateral process of nasal septal cartilage.r"].map(nn)),GE=new Set(mr.flatMap(i=>i.meshes.filter(e=>e.endsWith(".r")).map(nn))),Bu=class{constructor(e){this.scene=e.scene,this.camera=e.camera,this.controls=e.controls,this.state=e.state,this.animateCameraTo=e.animateCameraTo,this.syncSceneVisibility=e.syncSceneVisibility,this.wakeRenderLoop=e.wakeRenderLoop,this.showToast=e.showToast,this.openFullAnastasi=e.openFullAnastasi,this.deselectObject=e.deselectObject,this.active=!1,this.colorCoded=!0,this.explodeAmount=0,this.showTeeth=!0,this.showTMJ=!0,this.showAllSutures=!1,this.cutMode="none",this.neighborsOnly=!1,this.activeTab="sutures",this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.boneById=new Map(mr.map(t=>[t.id,t])),this.sutureById=new Map(za.map(t=>[t.id,t])),this.pointById=new Map(Va.map(t=>[t.id,t])),this.meshNameToBoneId=new Map,mr.forEach(t=>{t.meshes.forEach(n=>this.meshNameToBoneId.set(nn(n),t.id))}),this.boneMeshes=new Map,this.meshByName=new Map,this.allSkullMeshes=new Set,this.teethMeshes=new Set,this.tmjMeshes=new Set,this.originalPositions=new Map,this.skullMaterials=new Map,this.savedBaseMaterials=new Map,this.skullCenter=new C(0,1.595,.015),this.sutureCache=new Map,this.pointCache=new Map,this.overlayGroup=new En,this.overlayGroup.name="SkullStudioOverlayHelper",this.overlayGroup.visible=!1,this.scene.add(this.overlayGroup),this.glowSpriteTexture=this._createGlowTexture(),this.activeSutureObject=null,this.allSuturesObject=null,this.activePointMarker=null,this.activePointWorldPos=null,this._uiBound=!1}_createGlowTexture(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,3,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.32,"rgba(255,230,70,1)"),n.addColorStop(.58,"rgba(245,158,11,0.92)"),n.addColorStop(.78,"rgba(17,17,20,0.55)"),n.addColorStop(1,"rgba(17,17,20,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new vs(e);return s.needsUpdate=!0,s}indexSkullMeshes(){this.boneMeshes.clear(),this.meshByName.clear(),this.allSkullMeshes.clear(),this.teethMeshes.clear(),this.tmjMeshes.clear(),mr.forEach(n=>this.boneMeshes.set(n.id,[]));let e=new Ge,t=!1;this.scene.traverse(n=>{if(!n.isMesh)return;let s=n.userData?.canonicalName||n.name||"",r=nn(s)||nn(n.name),o=n.userData?.system;if(o!=="skeletal"&&o!=="joints")return;let a=this.meshNameToBoneId.get(r)||this.meshNameToBoneId.get(nn(n.name));if(a){if(this.boneMeshes.get(a).push(n),this.meshByName.set(r,n),this.meshByName.set(nn(n.name),n),this.allSkullMeshes.add(n),this.originalPositions.has(n)||this.originalPositions.set(n,n.position.clone()),n.updateMatrixWorld(!0),n.geometry){n.geometry.boundingBox||n.geometry.computeBoundingBox();let l=n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld);t?e.union(l):(e.copy(l),t=!0)}}else(ry.test(s)||ry.test(n.name))&&(this.meshByName.set(r,n),this.meshByName.set(nn(n.name),n),this.allSkullMeshes.add(n),this.originalPositions.has(n)||this.originalPositions.set(n,n.position.clone()),(oy.test(s)||oy.test(n.name))&&this.teethMeshes.add(n),(ay.test(s)||ay.test(n.name))&&this.tmjMeshes.add(n))}),t&&e.getCenter(this.skullCenter),console.log(`[Skull Studio] Indicizzate ${this.allSkullMeshes.size} mesh craniche. Centro:`,this.skullCenter.toArray().map(n=>n.toFixed(3)))}computeSutureGeometry(e){if(this.sutureCache.has(e.id))return this.sutureCache.get(e.id);this.scene.updateMatrixWorld(!0);let t=e.exactMeshPairs||[],n=[],s=new C,r=new C,o=new be,a={point:new C,distance:0,faceIndex:0},l=e.id==="tmj"?.011:.0068;for(let[_,m]of t){let p=this.meshByName.get(nn(_)),x=this.meshByName.get(nn(m));if(!p||!x||!p.geometry||!x.geometry?.boundsTree)continue;p.updateMatrixWorld(!0),x.updateMatrixWorld(!0),o.copy(x.matrixWorld).invert();let S=p.geometry.attributes.position,y=S.count,b=y>2500?2:1;for(let E=0;E<y;E+=b){s.fromBufferAttribute(S,E).applyMatrix4(p.matrixWorld),r.copy(s).applyMatrix4(o);let w=x.geometry.boundsTree.closestPointToPoint(r,a);if(w){let v=w.point.clone().applyMatrix4(x.matrixWorld);if(v.distanceTo(s)<=l){let T=(s.x+v.x)*.5,I=(s.y+v.y)*.5,R=(s.z+v.z)*.5;n.push(T,I,R)}}}}let c=[],u=new Set,h=.0022,d=new C;for(let _=0;_<n.length;_+=3){let m=n[_],p=n[_+1],x=n[_+2],S=`${Math.round(m/h)},${Math.round(p/h)},${Math.round(x/h)}`;u.has(S)||(u.add(S),c.push(m,p,x),d.x+=m,d.y+=p,d.z+=x)}let f=c.length/3;f>0?d.divideScalar(f):d.copy(this.skullCenter);let g={positions:new Float32Array(c),midpoint:d,count:f};return this.sutureCache.set(e.id,g),g}computeCraniometricPoint(e){if(this.pointCache.has(e.id))return this.pointCache.get(e.id);this.scene.updateMatrixWorld(!0);let t=e.bones.map(f=>this.meshByName.get(nn(f))).filter(Boolean);if(t.length<2)return this.skullCenter.clone();if(e.id.startsWith("fossa_")){let f=new C,g=0;return t.forEach(_=>{_.updateMatrixWorld(!0),_.geometry.boundingBox||_.geometry.computeBoundingBox();let m=_.geometry.boundingBox.clone().applyMatrix4(_.matrixWorld),p=new C;m.getCenter(p),f.add(p),g++}),g>0&&f.divideScalar(g),e.id==="fossa_ant"&&f.set(0,1.605,.055),e.id==="fossa_med"&&f.set(0,1.585,.015),e.id==="fossa_post"&&f.set(0,1.565,-.04),this.pointCache.set(e.id,f),f}let n=t[0],s=t.slice(1).filter(f=>f.geometry?.boundsTree);n.updateMatrixWorld(!0);let r=s.map(f=>(f.updateMatrixWorld(!0),f.matrixWorld.clone().invert())),o=n.geometry.attributes.position,a=new C,l=new C,c={point:new C,distance:0,faceIndex:0},u=1/0,h=this.skullCenter.clone(),d=o.count>2e3?2:1;for(let f=0;f<o.count;f+=d){a.fromBufferAttribute(o,f).applyMatrix4(n.matrixWorld);let g=0;for(let p=0;p<s.length;p++){l.copy(a).applyMatrix4(r[p]);let x=s[p].geometry.boundsTree.closestPointToPoint(l,c);if(!x){g=1/0;break}let y=x.point.clone().applyMatrix4(s[p].matrixWorld).distanceTo(a);y>g&&(g=y)}let _=a.distanceTo(this.skullCenter),m=g-_*.015;m<u&&(u=m,h.copy(a))}return this.pointCache.set(e.id,h),h}enter(){if(this.active)return;this.allSkullMeshes.size===0&&this.indexSkullMeshes(),this.deselectObject(!0),this.active=!0,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.cutMode="none",this.explodeAmount=0,this.neighborsOnly=!1,this.allSkullMeshes.forEach(r=>{if(this.savedBaseMaterials.has(r)||this.savedBaseMaterials.set(r,r.material),!this.skullMaterials.has(r)){let o=r.material.clone();o.side=ln,this.skullMaterials.set(r,o)}r.material=this.skullMaterials.get(r)}),this.overlayGroup.visible=!0,document.body.classList.add("skull-mode");let e=document.getElementById("mode-btn-body"),t=document.getElementById("mode-btn-skull");e?.classList.remove("active"),e?.setAttribute("aria-selected","false"),t?.classList.add("active"),t?.setAttribute("aria-selected","true");let n=document.getElementById("skull-explode-slider"),s=document.getElementById("skull-explode-val");n&&(n.value="0"),s&&(s.textContent="0%"),this._syncControlButtonsUI(),this.renderPanelLists(),this.renderDetailCard(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.setSkullCamera("front-34"),this.showToast("Studio Cranio attivo \u2014 esplora suture e rapporti ossei")}exit(){if(!this.active)return;this.active=!1,this.explodeAmount=0,this.cutMode="none",this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.allSkullMeshes.forEach(n=>{let s=this.originalPositions.get(n);s&&(n.position.copy(s),n.updateMatrix(),n.updateMatrixWorld(!0));let r=this.savedBaseMaterials.get(n);r&&(n.material=r)}),this._clearSutureVisuals(),this._clearPointMarker(),this.overlayGroup.visible=!1,document.body.classList.remove("skull-mode");let e=document.getElementById("mode-btn-body"),t=document.getElementById("mode-btn-skull");e?.classList.add("active"),e?.setAttribute("aria-selected","true"),t?.classList.remove("active"),t?.setAttribute("aria-selected","false"),this.syncSceneVisibility(),this.wakeRenderLoop(30)}isMeshVisibleInSkullMode(e){if(!this.allSkullMeshes.has(e)||this.teethMeshes.has(e)&&!this.showTeeth||this.tmjMeshes.has(e)&&!this.showTMJ)return!1;let t=nn(e.userData?.canonicalName||e.name);if(this.cutMode==="endocranial"&&VE.has(t)||this.cutMode==="sagittal"&&HE.has(t))return!1;if(this.neighborsOnly&&this.selectedBoneId){let n=this.boneById.get(this.selectedBoneId),s=this.meshNameToBoneId.get(t);if(!s||s!==this.selectedBoneId&&!(n?.articulatesWith||[]).includes(s))return!1}return!0}applySkullMaterialsAndPositions(){if(!this.active)return;let e=this.selectedBoneId?this.boneById.get(this.selectedBoneId):null,t=new Set(e?e.articulatesWith:[]),n=this.selectedSutureId?this.sutureById.get(this.selectedSutureId):null,s=this.selectedPointId?this.pointById.get(this.selectedPointId):null,r=new Set(n?n.bonesA:[]),o=new Set(n?n.bonesB:[]),a=new Set(s?s.bones.map(nn):[]),l=n?.singleBoneSplit?nn(n.singleBoneSplit[0]):null,c=n?.singleBoneSplit?nn(n.singleBoneSplit[1]):null,u=new Se(15261384),h=new Se(16315886),d=new Se(8246268),f=.068;this.allSkullMeshes.forEach(g=>{let _=this.skullMaterials.get(g),m=this.originalPositions.get(g),p=nn(g.userData?.canonicalName||g.name),x=this.meshNameToBoneId.get(p),S=x?this.boneById.get(x):null;if(m){if(this.explodeAmount>.001){let v;if(S){let T=GE.has(p)?-1:1;v=new C(S.explodeDir[0]*T,S.explodeDir[1],S.explodeDir[2])}else if(this.teethMeshes.has(g)){let T=p.includes("lower"),I=p.endsWith("r")?-1:1;v=T?new C(0,-.95,.55):new C(.42*I,-.35,.85)}else if(this.tmjMeshes.has(g)){let T=p.endsWith("r")?-1:1;v=new C(.7*T,-.35,.15)}else v=m.clone().sub(this.skullCenter).normalize();g.position.copy(m).addScaledVector(v,this.explodeAmount*f)}else g.position.copy(m);g.updateMatrix(),g.updateMatrixWorld(!0)}if(!_)return;let y=u;this.teethMeshes.has(g)?y=h:this.tmjMeshes.has(g)?y=d:this.colorCoded&&S&&(y=new Se(S.color));let b=1,E=0,w=0;if(n){let v=!1,T=!1;l&&c?(v=p===l,T=p===c):(v=x&&r.has(x),T=x&&o.has(x)),v?(y=new Se("#F59E0B"),E=16096779,w=.18,b=1):T?(y=new Se("#38BDF8"),E=3718648,w=.18,b=1):n.id==="tmj"&&this.tmjMeshes.has(g)?(y=new Se("#10B981"),E=1096065,w=.25,b=.95):b=.11}else e?x===this.selectedBoneId?(y=new Se(e.color),E=y.getHex(),w=.3,b=1):x&&t.has(x)?(this.colorCoded||(y=new Se("#7DD3FC")),E=3718648,w=.08,b=.92):b=.1:s?a.has(p)?(E=16096779,w=.16,b=1):b=.22:b=1;_.color.copy(y),_.emissive&&(_.emissive.setHex(E),_.emissiveIntensity=w),_.transparent=b<.99,_.opacity=b,_.depthWrite=b>=.99,_.roughness=this.colorCoded?.5:.62,_.metalness=.04,_.needsUpdate=!0}),this.activeSutureObject&&(this.activeSutureObject.visible=this.explodeAmount<.06),this.allSuturesObject&&(this.allSuturesObject.visible=this.showAllSutures&&!this.selectedSutureId&&this.explodeAmount<.06),this.wakeRenderLoop(25)}selectSuture(e){let t=this.sutureById.get(e);if(!t)return;this.selectedSutureId=e,this.selectedBoneId=null,this.selectedPointId=null,this._clearPointMarker(),t.suggestEndocranial&&this.cutMode!=="endocranial"?this.cutMode="endocranial":t.suggestSagittal&&this.cutMode!=="sagittal"?this.cutMode="sagittal":!t.suggestEndocranial&&!t.suggestSagittal&&this.cutMode!=="none"&&(this.cutMode="none"),this.explodeAmount>.001&&this.setExplode(0,!1);let s=this.computeSutureGeometry(t);this._renderActiveSutureSeam(s),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let r=s.count>0?s.midpoint.clone():this.skullCenter.clone(),o=new C(...t.cameraOffset||[.22,.1,.22]),a=r.clone().add(o);this.animateCameraTo(r,o.length(),a),this.showToast(`${t.name_it} (${t.type})`)}selectBone(e,t=!0){let n=this.boneById.get(e);if(!n)return;if(this.selectedBoneId=e,this.selectedSutureId=null,this.selectedPointId=null,this._clearSutureVisuals(),this._clearPointMarker(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard(),t){let r=this.boneMeshes.get(e)||[];if(r.length>0){let o=new Ge;r.forEach(u=>{u.updateMatrixWorld(!0),u.geometry.boundingBox||u.geometry.computeBoundingBox(),o.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))});let a=new C;o.getCenter(a);let l=a.clone().sub(this.skullCenter);l.lengthSq()<1e-4&&l.set(.18,.08,.28),l.normalize();let c=a.clone().add(l.multiplyScalar(.32));this.animateCameraTo(a,.32,c)}}let s=n.articulatesWith.length;this.showToast(`${n.name_it} \u2014 si articola con ${s} ${s===1?"gruppo osseo":"gruppi ossei"}`)}selectCraniometricPoint(e){let t=this.pointById.get(e);if(!t)return;this.selectedPointId=e,this.selectedBoneId=null,this.selectedSutureId=null,this._clearSutureVisuals(),t.viewMode==="endocranial"?this.cutMode="endocranial":this.cutMode!=="none"&&(this.cutMode="none"),this.explodeAmount>.001&&this.setExplode(0,!1);let n=this.computeCraniometricPoint(t);this._renderPointMarker(n,t.name_it),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let s=new C(...t.cameraOffset||[.22,.12,.22]),r=n.clone().add(s);this.animateCameraTo(n,s.length(),r),this.showToast(`Punto craniometrico: ${t.name_it}`)}clearSelection(){this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.neighborsOnly=!1,this._clearSutureVisuals(),this._clearPointMarker(),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard()}handleMeshClick(e){if(!this.active||!e)return!1;let t=this.meshNameToBoneId.get(nn(e.userData?.canonicalName||e.name));return t?(this.setTab("bones"),this.selectBone(t,!1),!0):!1}_clearSutureVisuals(){this.activeSutureObject&&(this.overlayGroup.remove(this.activeSutureObject),this.activeSutureObject.geometry.dispose(),this.activeSutureObject.material.dispose(),this.activeSutureObject=null)}_renderActiveSutureSeam(e){if(this._clearSutureVisuals(),!e||e.count===0)return;let t=new Tt;t.setAttribute("position",new ct(e.positions,3));let n=new ji({size:.013,map:this.glowSpriteTexture,color:16777215,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1,sizeAttenuation:!0}),s=new di(t,n);s.name="SkullSutureSeamHelper",s.renderOrder=999,this.activeSutureObject=s,this.overlayGroup.add(s)}toggleAllSutures(e=null){if(this.showAllSutures=e!==null?e:!this.showAllSutures,this.showAllSutures){if(!this.allSuturesObject){let t=["coronal","sagittal","lambdoid","squamous","sphenoparietal","frontonasal","frontozygomatic","occipitomastoid"],n=[];t.forEach(o=>{let a=this.sutureById.get(o);if(!a)return;let l=this.computeSutureGeometry(a);for(let c=0;c<l.positions.length;c++)n.push(l.positions[c])});let s=new Tt;s.setAttribute("position",new ct(new Float32Array(n),3));let r=new ji({size:.0085,map:this.glowSpriteTexture,color:16774064,transparent:!0,opacity:.92,depthTest:!1,depthWrite:!1,sizeAttenuation:!0});this.allSuturesObject=new di(s,r),this.allSuturesObject.name="SkullAllSuturesHelper",this.allSuturesObject.renderOrder=500,this.overlayGroup.add(this.allSuturesObject)}this.allSuturesObject.visible=!this.selectedSutureId&&this.explodeAmount<.06}else this.allSuturesObject&&(this.allSuturesObject.visible=!1);this._syncControlButtonsUI(),this.wakeRenderLoop(20)}_clearPointMarker(){this.activePointMarker&&(this.overlayGroup.remove(this.activePointMarker),this.activePointMarker.geometry.dispose(),this.activePointMarker.material.dispose(),this.activePointMarker=null),this.activePointWorldPos=null;let e=document.getElementById("skull-point-tag");e&&(e.style.display="none")}_renderPointMarker(e,t){this._clearPointMarker();let n=new ea(.0042,18,18),s=new Wn({color:16766011,depthTest:!1,transparent:!0,opacity:.95}),r=new _t(n,s);r.position.copy(e),r.name="SkullPointMarkerHelper",r.renderOrder=1e3,this.activePointMarker=r,this.activePointWorldPos=e.clone(),this.overlayGroup.add(r);let o=document.getElementById("skull-point-tag");o&&(o.textContent=t,o.style.display="block"),this.updateFloatingTags()}updateFloatingTags(){if(!this.active||!this.activePointWorldPos)return;let e=document.getElementById("skull-point-tag");if(!e)return;let t=this.activePointWorldPos.clone().project(this.camera);if(t.z>1){e.style.display="none";return}let n=(t.x*.5+.5)*window.innerWidth,s=(-t.y*.5+.5)*window.innerHeight;e.style.display="block",e.style.transform=`translate3d(${Math.round(n+12)}px, ${Math.round(s-16)}px, 0)`}setExplode(e,t=!0){if(this.explodeAmount=Math.max(0,Math.min(1,e)),t){let n=document.getElementById("skull-explode-slider"),s=document.getElementById("skull-explode-val");n&&(n.value=String(Math.round(this.explodeAmount*100))),s&&(s.textContent=`${Math.round(this.explodeAmount*100)}%`)}this.applySkullMaterialsAndPositions()}setCutMode(e){this.cutMode=this.cutMode===e?"none":e,this._syncControlButtonsUI(),this.syncSceneVisibility(),this.applySkullMaterialsAndPositions(),this.cutMode==="endocranial"?(this.setSkullCamera("endocranial"),this.showToast("Calotta rimossa \u2014 vista delle Fosse Craniche interne")):this.cutMode==="sagittal"?(this.setSkullCamera("sagittal"),this.showToast("Sezione sagittale \u2014 vista setto nasale, vomere e seni")):this.showToast("Cranio completo ripristinato")}setSkullCamera(e){let t=this.skullCenter.clone();t.y-=.012;let n=.44,s;switch(e){case"front":s=t.clone().add(new C(0,.01,n));break;case"front-34":s=t.clone().add(new C(.26,.09,.34));break;case"lateral":s=t.clone().add(new C(n,.02,.02));break;case"superior":s=t.clone().add(new C(0,n,.05));break;case"posterior":s=t.clone().add(new C(0,.02,-n));break;case"inferior":s=t.clone().add(new C(0,-n,.06));break;case"endocranial":s=t.clone().add(new C(0,.34,-.06));break;case"sagittal":s=t.clone().add(new C(-.38,.01,.04));break;default:s=t.clone().add(new C(0,.01,n))}this.animateCameraTo(t,s.distanceTo(t),s)}setTab(e){this.activeTab=e,document.querySelectorAll(".skull-tab-btn").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-skull-tab")===e)}),this.renderPanelLists()}initUI(){if(this._uiBound)return;this._uiBound=!0,document.getElementById("mode-btn-body")?.addEventListener("click",()=>this.exit()),document.getElementById("mode-btn-skull")?.addEventListener("click",()=>this.enter()),document.getElementById("btn-drawer-skull-studio")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),this.enter()}),document.querySelectorAll(".skull-tab-btn").forEach(s=>{s.addEventListener("click",()=>{this.setTab(s.getAttribute("data-skull-tab"))})});let e=document.getElementById("skull-explode-slider"),t=document.getElementById("skull-explode-val");e?.addEventListener("input",s=>{let r=parseInt(s.target.value,10)||0;t&&(t.textContent=`${r}%`),this.setExplode(r/100,!1)}),document.getElementById("btn-skull-colors")?.addEventListener("click",()=>{this.colorCoded=!this.colorCoded,this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.showToast(this.colorCoded?"Colori didattici per osso attivi":"Aspetto osseo naturale attivo")}),document.getElementById("btn-skull-sutures-all")?.addEventListener("click",()=>{this.toggleAllSutures(),this.showToast(this.showAllSutures?"Evidenziazione suture principali attiva":"Linee suture nascoste")}),document.getElementById("btn-skull-calvaria")?.addEventListener("click",()=>{this.setCutMode("endocranial")}),document.getElementById("btn-skull-sagittal")?.addEventListener("click",()=>{this.setCutMode("sagittal")}),document.getElementById("btn-skull-teeth")?.addEventListener("click",()=>{this.showTeeth=!this.showTeeth,this._syncControlButtonsUI(),this.syncSceneVisibility()}),document.getElementById("btn-skull-reset")?.addEventListener("click",()=>{this.cutMode="none",this.showTeeth=!0,this.showTMJ=!0,this.setExplode(0,!0),this.clearSelection(),this.setSkullCamera("front-34"),this.showToast("Vista Cranio ripristinata")}),document.querySelectorAll(".skull-cam-btn").forEach(s=>{s.addEventListener("click",()=>{let r=s.getAttribute("data-skull-cam");r==="endocranial"?this.cutMode!=="endocranial"?this.setCutMode("endocranial"):this.setSkullCamera("endocranial"):r==="sagittal"?this.cutMode!=="sagittal"?this.setCutMode("sagittal"):this.setSkullCamera("sagittal"):(this.cutMode!=="none"&&(this.cutMode="none",this._syncControlButtonsUI(),this.syncSceneVisibility()),this.setSkullCamera(r))})}),document.getElementById("skull-filter-input")?.addEventListener("input",()=>this.renderPanelLists()),this.renderPanelLists(),this.renderDetailCard()}_syncControlButtonsUI(){document.getElementById("btn-skull-colors")?.classList.toggle("active",this.colorCoded),document.getElementById("btn-skull-sutures-all")?.classList.toggle("active",this.showAllSutures),document.getElementById("btn-skull-calvaria")?.classList.toggle("active",this.cutMode==="endocranial"),document.getElementById("btn-skull-sagittal")?.classList.toggle("active",this.cutMode==="sagittal"),document.getElementById("btn-skull-teeth")?.classList.toggle("active",this.showTeeth)}renderPanelLists(){let e=document.getElementById("skull-list-container");if(!e)return;let t=(document.getElementById("skull-filter-input")?.value||"").trim().toLowerCase();if(this.activeTab==="sutures"){let n=[{key:"volta",title:"Volta Cranica"},{key:"laterale",title:"Parete Laterale & Base"},{key:"faccia",title:"Splancnocranio & Palato"}],s="";n.forEach(r=>{let o=za.filter(a=>{if(a.group!==r.key)return!1;if(!t)return!0;let l=[...a.bonesA,...a.bonesB].map(c=>this.boneById.get(c)?.name_it||"").join(" ");return(a.name_it+" "+a.name_la+" "+a.type+" "+l).toLowerCase().includes(t)});o.length!==0&&(s+=`<div class="skull-group-label">${r.title}</div>`,o.forEach(a=>{let l=this.selectedSutureId===a.id?"active":"",c=a.singleBoneSplit?`${this.boneById.get(a.bonesA[0])?.name_it} (Sx \u2194 Dx)`:`${this.boneById.get(a.bonesA[0])?.name_it} \u2194 ${this.boneById.get(a.bonesB[0])?.name_it}`,u=a.type.replace(/^Sutura\s+/i,"").split(/[\s/(]/)[0],h=u.charAt(0).toUpperCase()+u.slice(1);s+=`
            <button class="skull-list-item ${l}" data-suture-id="${a.id}">
              <div class="skull-item-top">
                <span class="skull-item-title">${a.name_it}</span>
                <span class="skull-type-pill">${h}</span>
              </div>
              <div class="skull-item-sub">${c}</div>
            </button>
          `}))}),e.innerHTML=s||'<div class="skull-empty-msg">Nessuna sutura trovata.</div>',e.querySelectorAll("[data-suture-id]").forEach(r=>{r.addEventListener("click",()=>this.selectSuture(r.getAttribute("data-suture-id")))})}else if(this.activeTab==="bones"){let n=[{key:"neurocranium",title:"Neurocranio (8 ossa)"},{key:"viscerocranium",title:"Splancnocranio (14 ossa) + Ioide"}],s="";n.forEach(r=>{let o=mr.filter(a=>a.category!==r.key?!1:t?(a.name_it+" "+a.name_la+" "+a.role).toLowerCase().includes(t):!0);o.length!==0&&(s+=`<div class="skull-group-label">${r.title}</div>`,o.forEach(a=>{let l=this.selectedBoneId===a.id?"active":"";s+=`
            <button class="skull-list-item ${l}" data-bone-id="${a.id}">
              <div class="skull-item-top">
                <span class="skull-bone-name-wrap">
                  <span class="skull-color-swatch" style="background:${a.color};"></span>
                  <span class="skull-item-title">${a.name_it}</span>
                </span>
                <span class="skull-type-pill">${a.articulatesWith.length} rapp.</span>
              </div>
              <div class="skull-item-sub">${a.name_la} \xB7 ${a.count}</div>
            </button>
          `}))}),e.innerHTML=s||'<div class="skull-empty-msg">Nessun osso trovato.</div>',e.querySelectorAll("[data-bone-id]").forEach(r=>{r.addEventListener("click",()=>this.selectBone(r.getAttribute("data-bone-id")))})}else{let n=Va.filter(r=>t?(r.name_it+" "+r.subtitle+" "+r.description).toLowerCase().includes(t):!0),s='<div class="skull-group-label">Punti Suturali & Fosse Craniche</div>';n.forEach(r=>{let o=this.selectedPointId===r.id?"active":"";s+=`
          <button class="skull-list-item ${o}" data-point-id="${r.id}">
            <div class="skull-item-top">
              <span class="skull-item-title">${r.name_it}</span>
              <span class="skull-type-pill">${r.viewMode==="endocranial"?"Base":"Repere"}</span>
            </div>
            <div class="skull-item-sub">${r.subtitle}</div>
          </button>
        `}),e.innerHTML=s||'<div class="skull-empty-msg">Nessun punto trovato.</div>',e.querySelectorAll("[data-point-id]").forEach(r=>{r.addEventListener("click",()=>this.selectCraniometricPoint(r.getAttribute("data-point-id")))})}}renderDetailCard(){let e=document.getElementById("skull-detail-card");if(e){if(this.selectedSutureId){let t=this.sutureById.get(this.selectedSutureId),n=this.boneById.get(t.bonesA[0]),s=this.boneById.get(t.bonesB[0]),r=!!t.singleBoneSplit;e.innerHTML=`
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
          <button class="skull-pair-chip chip-b" data-jump-bone="${s.id}">
            <span class="chip-dot" style="background:#38BDF8;"></span>
            <span>${s.name_it}${r?" (Dx)":""}</span>
          </button>
        </div>

        <p class="skull-detail-desc">${t.description}</p>

        <div class="skull-detail-actions">
          <button class="skull-mini-btn" id="skull-peek-explode">
            ${this.explodeAmount>.15?"Richiudi sutura":"Apri leggermente (25%)"}
          </button>
          ${t.landmarks&&t.landmarks.length>0?t.landmarks.map(o=>{let a=Va.find(l=>l.name_it.toLowerCase()===o.toLowerCase());return a?`<button class="skull-mini-btn accent" data-jump-point="${a.id}">Punto: ${a.name_it}</button>`:""}).join(""):""}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,pr(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_la,nameEn:t.name_la,contextHint:"sutura cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelector("#skull-peek-explode")?.addEventListener("click",()=>{this.setExplode(this.explodeAmount>.15?0:.28,!0),this.renderDetailCard()}),e.querySelectorAll("[data-jump-bone]").forEach(o=>{o.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(o.getAttribute("data-jump-bone"))})}),e.querySelectorAll("[data-jump-point]").forEach(o=>{o.addEventListener("click",()=>{this.setTab("points"),this.selectCraniometricPoint(o.getAttribute("data-jump-point"))})});return}if(this.selectedBoneId){let t=this.boneById.get(this.selectedBoneId),n=za.filter(s=>s.bonesA.includes(t.id)||s.bonesB.includes(t.id));e.innerHTML=`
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
          ${t.articulatesWith.length>0?t.articulatesWith.map(s=>{let r=this.boneById.get(s);return r?`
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
            ${n.map(s=>`
              <button class="skull-suture-chip" data-jump-suture="${s.id}">${s.name_it}</button>
            `).join("")}
          </div>
        `:""}

        <div class="skull-rel-header" style="margin-top:10px;">
          <span>Reperi & Strutture Chiave</span>
        </div>
        <ul class="skull-features-list">
          ${t.keyFeatures.map(s=>`<li>${s}</li>`).join("")}
        </ul>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,pr(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_la,nameEn:t.meshes[0]||t.name_la,contextHint:"osso cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelector("#skull-toggle-neighbors")?.addEventListener("click",()=>{this.neighborsOnly=!this.neighborsOnly,this.syncSceneVisibility(),this.applySkullMaterialsAndPositions(),this.renderDetailCard()}),e.querySelectorAll("[data-jump-bone]").forEach(s=>{s.addEventListener("click",()=>this.selectBone(s.getAttribute("data-jump-bone")))}),e.querySelectorAll("[data-jump-suture]").forEach(s=>{s.addEventListener("click",()=>{this.setTab("sutures"),this.selectSuture(s.getAttribute("data-jump-suture"))})});return}if(this.selectedPointId){let t=this.pointById.get(this.selectedPointId),n=[...new Set(t.bones.map(s=>this.meshNameToBoneId.get(nn(s))).filter(Boolean))];e.innerHTML=`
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
          ${n.map(s=>{let r=this.boneById.get(s);return r?`
              <button class="skull-neighbor-chip" data-jump-bone="${r.id}">
                <span class="chip-dot" style="background:${r.color};"></span>
                <span>${r.name_it}</span>
              </button>
            `:""}).join("")}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,pr(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_it,nameEn:t.name_it,contextHint:"cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelectorAll("[data-jump-bone]").forEach(s=>{s.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(s.getAttribute("data-jump-bone"))})});return}e.innerHTML=`
      <div class="skull-welcome-box">
        <div class="skull-welcome-title">Esplora Suture e Rapporti</div>
        <p class="skull-detail-desc">
          Tocca un <strong>osso direttamente sul modello 3D</strong> oppure scegli una <strong>sutura</strong> dall'elenco per evidenziare gli incastri, vedere i rapporti articolari o usare lo slider <strong>Esplodi</strong> in basso.
        </p>
      </div>
    `}}}});var UT=Yy(()=>{It();bg();Pg();iy();ly();Vf();var ze=null,gr=new Set,Ao=new Set;Tt.prototype.computeBoundsTree=W0;Tt.prototype.disposeBoundsTree=X0;_t.prototype.raycast=G0;window.onerror=function(i,e,t,n,s){let r=document.getElementById("loading-status");r&&(r.innerHTML=`<span style="color:#ff453a; font-weight:bold;">Errore: ${i} (riga ${t})</span>`),console.error("Window error:",i,e,t,n,s)};window.addEventListener("unhandledrejection",function(i){let e=document.getElementById("loading-status");e&&(e.innerHTML=`<span style="color:#ff453a; font-weight:bold;">Errore Promise: ${i.reason}</span>`),console.error("Unhandled Promise rejection:",i.reason)});var D={structures:{},originsInsertions:{},structuresRegistry:new Map,structureLookup:new Map,meshToStructure:new Map,meshOriginalMaterials:new Map,meshSharedBaseMaterial:new Map,selectedMeshClones:new Map,activeRaycastMeshes:[],fasciaMeshes:[],originInsertionMeshes:[],lymphaticMeshes:[],hiddenMeshes:new Set,organRegistry:[],meshToOrgan:new Map,structureToOrgan:new Map,isolatedOrgan:null,isolatedOrganMeshes:null,isolatedOverlays:{cardiovascular:!1,nervous:!1,lymphatic:!1,skeletal:!1,muscular:!1},isMuscleOIMode:!1,targetMuscleStruct:null,targetMuscleMeshes:null,currentOriginObjNames:null,currentInsertionObjNames:null,hoveredMesh:null,systemStates:{skeletal:"100%",muscular:"100%",cardiovascular:"100%",nervous:"100%",visceral:"100%"},showFascia:!1,showOriginsInsertions:!1,showLymphatic:!1,isIsolated:!1,isStructureGhost:!1,selectedMesh:null,selectedStructure:null,isolatedStructure:null,currentLayer:6,toggles:{fascia:!1,originsInsertions:!1,lymphatic:!1},activeTool:"pointer",isGhostMode:!1,originInsertionViewActive:!1,currentRegion:"all",currentLanguage:localStorage.getItem("vesalio_language")||"it",historyStack:[],activeLandmarkSubpart:null,activeLandmarkCoord:null,landmarkPointer:null,systems:{skeletal:{label:"Scheletrico",color:"#dfcfb3",visible:!0,opacity:1,file:"models/skeletal.glb"},joints:{label:"Articolazioni",color:"#8fbddb",visible:!0,opacity:.95,file:"models/joints.glb"},muscular:{label:"Muscolare",color:"#a83333",visible:!0,opacity:1,file:"models/muscular.glb"},fascia:{label:"Fasce & Aponeurosi",color:"#b0c4de",visible:!1,opacity:.85,virtual:!0},insertions:{label:"Origini / Inserzioni",color:"#ff3b30",visible:!1,opacity:1,file:"models/insertions.glb"},cardiovascular:{label:"Circolatorio",color:"#dc2626",visible:!0,opacity:1,file:"models/cardiovascular.glb"},lymphatic:{label:"Linfatico",color:"#10b981",visible:!1,opacity:1,file:"models/lymphatic.glb"},nervous:{label:"Nervoso",color:"#f59e0b",visible:!0,opacity:1,file:"models/nervous.glb"},visceral:{label:"Viscerale / Organi",color:"#9333ea",visible:!0,opacity:1,file:"models/visceral.glb"}}},q=D,Ha=[{id:"organ_heart",name_it:"Cuore",name_la:"Cor",icon:"\u{1FAC0}",system:"cardiovascular",match:(i,e)=>{let t=i.toLowerCase();return e==="cardiovascular"&&(t.includes("atrium")||t.includes("ventricle")||t.includes("papillary muscle")||t.includes("coronary")||t.includes("leaflet")||t.includes("heart")||t.includes("sinus"))&&!t.includes("cerebr")&&!t.includes("third")&&!t.includes("fourth")&&!t.includes("lateral ventricle")}},{id:"organ_brain",name_it:"Encefalo / Cervello",name_la:"Encephalon",icon:"\u{1F9E0}",system:"nervous",match:(i,e)=>{let t=i.toLowerCase();return e==="nervous"&&(t.includes("cerebr")||t.includes("cerebel")||t.includes("thalamus")||t.includes("hypothalamus")||t.includes("midbrain")||t.includes("pons")||t.includes("medulla oblongata")||t.includes("hippocamp")||t.includes("corpus callosum")||t.includes("falx cerebri")||t.includes("tentorium"))&&!t.includes("artery")&&!t.includes("vein")}},{id:"organ_liver",name_it:"Fegato",name_la:"Hepar",icon:"\u{1FAB5}",system:"visceral",match:(i,e)=>{let t=i.toLowerCase();return e==="visceral"&&(t.includes("liver")||t.includes("segment of liver"))&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("nerve")}},{id:"organ_stomach",name_it:"Stomaco",name_la:"Gaster",icon:"\u{1F963}",system:"visceral",match:(i,e)=>{let t=i.toLowerCase();return e==="visceral"&&(t.includes("stomach")||t.includes("gastric"))&&!t.includes("digastric")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("nerve")}},{id:"organ_kidney_l",name_it:"Rene Sinistro",name_la:"Ren sinister",icon:"\u{1FAD8}",system:"visceral",match:(i,e)=>{let t=i.toLowerCase();return(t.includes("kidney.l")||t.includes("renal pelvis.l")||t.includes("intrarenal arteries of left")||t.includes("intrarenal veins of left"))&&!t.includes("suprarenal")}},{id:"organ_kidney_r",name_it:"Rene Destro",name_la:"Ren dexter",icon:"\u{1FAD8}",system:"visceral",match:(i,e)=>{let t=i.toLowerCase();return(t.includes("kidney.r")||t.includes("renal pelvis.r")||t.includes("intrarenal arteries of right")||t.includes("intrarenal veins of right"))&&!t.includes("suprarenal")}},{id:"organ_lung_l",name_it:"Polmone Sinistro",name_la:"Pulmo sinister",icon:"\u{1FAC1}",system:"visceral",match:(i,e)=>{let t=i.toLowerCase();return e==="visceral"&&(t.includes("left lung")||t.endsWith(".l"))&&t.includes("lung")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("lymph")&&!t.includes("node")}},{id:"organ_lung_r",name_it:"Polmone Destro",name_la:"Pulmo dexter",icon:"\u{1FAC1}",system:"visceral",match:(i,e)=>{let t=i.toLowerCase();return e==="visceral"&&(t.includes("right lung")||t.endsWith(".r"))&&t.includes("lung")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("lymph")&&!t.includes("node")}},{id:"organ_eyeball_l",name_it:"Bulbo Oculare Sinistro",name_la:"Bulbus oculi sinister",icon:"\u{1F441}\uFE0F",system:"nervous",match:(i,e)=>{let t=i.toLowerCase();return t.includes("eyeball.l")||t.includes("eyeball (left")}},{id:"organ_eyeball_r",name_it:"Bulbo Oculare Destro",name_la:"Bulbus oculi dexter",icon:"\u{1F441}\uFE0F",system:"nervous",match:(i,e)=>{let t=i.toLowerCase();return t.includes("eyeball.r")||t.includes("eyeball (right")}}];function WE(){D.organRegistry=Ha,Ha.forEach(i=>{i.meshes=[]}),Ct.traverse(i=>{if(!i.isMesh)return;let e=i.userData?.system;for(let t of Ha)if(t.match(i.name,e)){t.meshes.push(i),D.meshToOrgan.set(i,t);let n=D.meshToStructure.get(i);n&&D.structureToOrgan.set(n,t);break}}),console.log(`[Vesalio Organs] Inizializzati ${Ha.length} organi complessi.`),Ha.forEach(i=>{i.meshes.length>0&&console.log(`   - ${i.name_it}: ${i.meshes.length} mesh`)})}function cy(i){if(!i)return;q.isIsolated=!0,q.isolatedOrgan=i,q.isolatedOrganMeshes=new Set(i.meshes);let e=document.getElementById("btn-action-isolate");e&&(e.classList.add("active"),e.style.backgroundColor=Vs[i.system]||"#3B82F6",e.style.color="#FFFFFF");let t=document.getElementById("btn-isolate-whole-organ"),n=document.getElementById("btn-isolate-subpart");t&&t.classList.add("active"),n&&n.classList.remove("active");let s=document.getElementById("isolated-overlays-box");s&&(s.style.display="block");let r=new Ge;i.meshes.forEach(c=>{if(c.geometry){c.geometry.boundingBox||c.geometry.computeBoundingBox();let u=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld);r.union(u)}});let o=new C;r.getCenter(o);let a=new C;r.getSize(a);let l=Math.max(a.x,a.y,a.z,.25);Ht(),Mt(35),Hs(o,l*2.2),We(`Isolato: ${i.name_it} (Intero Organo - ${i.meshes.length} parti)`)}function uy(i){if(!i)return;q.isIsolated=!0,q.isolatedOrgan=null,q.isolatedOrganMeshes=null;let e=document.getElementById("btn-action-isolate");if(e){e.classList.add("active");let r=i.system||"skeletal";e.style.backgroundColor=Vs[r]||"#3B82F6",e.style.color="#FFFFFF"}let t=document.getElementById("btn-isolate-whole-organ"),n=document.getElementById("btn-isolate-subpart");t&&t.classList.remove("active"),n&&n.classList.add("active");let s=document.getElementById("isolated-overlays-box");s&&(s.style.display="block"),Ht(),Mt(35),xr(),We(`Isolata singola parte: ${i.meta?.name_it||i.id}`)}function XE(){let i=document.getElementById("isolated-overlays-box");i&&i.querySelectorAll(".overlay-sys-pill").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault();let n=e.getAttribute("data-overlay");D.isolatedOverlays[n]=!D.isolatedOverlays[n],e.classList.toggle("active",D.isolatedOverlays[n]),Mt(25),Ht(),We(D.isolatedOverlays[n]?`Sovrapposizione attiva: ${D.systems[n]?.label||n}`:`Sovrapposizione rimossa: ${D.systems[n]?.label||n}`)})})}var Sy={6:{name:"Tutto",desc:"Anatomia Completa"},5:{name:"Senza Fasce",desc:"Tutti i muscoli & scheletro"},4:{name:"Muscoli Interm./Prof.",desc:"Superficiali rimossi"},3:{name:"Solo Profondi",desc:"Muscoli juxta-scheletrici"},2:{name:"Apparato Locomotore",desc:"Scheletro & articolazioni"},1:{name:"Solo Ossa",desc:"Osteologia pura"}};function qE(i,e){let t=((i||"")+" "+(e||"")).toLowerCase(),n=["pectoralis major","pettorale maggiore","deltoid","deltoide","trapezius","trapezio","latissimus","gran dorsale","gluteus maximus","grande gluteo","rectus abdominis","retto dell'addome","external abdominal oblique","obliquo esterno","gastrocnemius","gastrocnemio","sternocleidomastoid","sternocleidomastoideo","platysma","platisma","biceps brachii","bicipite brachiale","sartorius","sartorio","rectus femoris","retto femorale","gracilis","gracile","tibialis anterior","tibiale anteriore","brachioradialis","brachioradiale"],s=["transversus","trasverso","intercostal","multifid","multifido","rotator","rotatori","subclavius","succlavio","gluteus minimus","piccolo gluteo","piriformis","piriforme","obturator","otturatore","gemellus","gemello","quadratus femoris","quadrato del femore","quadratus lumborum","quadrato dei lombi","vastus intermedius","vasto intermedio","iliacus","iliaco","psoas","pronator quadratus","pronatore quadrato","supinator","supinatore","tibialis posterior","tibiale posteriore","popliteus","popliteo","levator ani","elevatore dell'ano","coccygeus","coccigeo"];for(let r of n)if(t.includes(r))return"superficial";for(let r of s)if(t.includes(r))return"deep";return"intermediate"}function YE(i,e,t=null,n=""){let s=[i.name||"",e||"",i.parent&&i.parent.name||"",i.material&&i.material.name||"",t&&t.name_it||"",t&&t.name_la||"",t&&t.name_en||"",t&&t.category||"",t&&t.region||"",t&&t.system||"",n||""].join(" ").toLowerCase(),r=/(?:origin|insertion|origine|inserzione|origini|inserzioni|\.or\b|\.ol\b|\.ir\b|\.il\b|\.er\b|\.el\b)/i.test(s)||n==="insertions"||t&&t.system==="insertions",o=!1;r||s.includes("tensor_fasciae_latae")||s.includes("tensore della fascia lata")||(o=/(?:fascia|aponeurosis|aponeurosi|retinaculum|retinacolo|septum|setto|vagina|guaina)/i.test(s));let a=!1;!r&&!o&&(a=/(?:lymph|linf|linfonod|thoracic duct|dotto toracico|cisterna|spleen|milza|thymus|timo|tonsil|tonsilla)/i.test(s)||n==="lymphatic"||t&&t.system==="lymphatic");let l="visceral";return n==="skeletal"||n==="joints"?l="skeletal":n==="muscular"?l="muscular":n==="cardiovascular"?l="cardiovascular":n==="nervous"?l="nervous":n==="visceral"?l="visceral":n==="insertions"?l="skeletal":n==="lymphatic"?l="cardiovascular":s.includes("bone")||s.includes("osso")||s.includes("skelet")||s.includes("joint")?l="skeletal":s.includes("muscl")||s.includes("muscol")?l="muscular":s.includes("arter")||s.includes("vein")||s.includes("cardio")||s.includes("heart")?l="cardiovascular":(s.includes("nerv")||s.includes("brain"))&&(l="nervous"),{isOriginInsertion:r,isFascia:o,isLymphatic:a,system:l}}function $E(){let i=document.createElement("canvas");i.width=512,i.height=512;let e=i.getContext("2d");e.fillStyle="#ded0b6",e.fillRect(0,0,512,512);let t=e.getImageData(0,0,512,512),n=t.data;for(let r=0;r<n.length;r+=4){let o=(Math.random()-.5)*18;n[r]=Math.min(255,Math.max(0,n[r]+o)),n[r+1]=Math.min(255,Math.max(0,n[r+1]+o)),n[r+2]=Math.min(255,Math.max(0,n[r+2]+o*.7))}e.putImageData(t,0,0);let s=new vs(i);return s.wrapS=Hn,s.wrapT=Hn,s.repeat.set(6,6),s}function ZE(){let i=document.createElement("canvas");i.width=512,i.height=512;let e=i.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=e.getImageData(0,0,512,512),n=t.data;for(let r=0;r<n.length;r+=4){let o=128+(Math.random()-.5)*38;n[r]=o,n[r+1]=o,n[r+2]=o}e.putImageData(t,0,0);let s=new vs(i);return s.wrapS=Hn,s.wrapT=Hn,s.repeat.set(6,6),s}var jE=$E(),KE=ZE(),$n=document.getElementById("canvas3d"),Ct=new Wo;Ct.background=null;var Rt=new qt(38,window.innerWidth/window.innerHeight,.05,50);Rt.position.set(0,1.2,2.5);var cn=new $c({canvas:$n,antialias:!0,powerPreference:"high-performance",stencil:!0,preserveDrawingBuffer:!1});cn.setClearColor(1118484,1);cn.setSize(window.innerWidth,window.innerHeight);cn.shadowMap.enabled=!1;cn.toneMapping=pa;cn.toneMappingExposure=1;var sn=new Jc(Rt,cn.domElement);sn.enableDamping=!0;sn.dampingFactor=.06;sn.rotateSpeed=.8;sn.panSpeed=.8;sn.target.set(0,1.1,0);sn.touches={ONE:pi.ROTATE,TWO:pi.DOLLY_PAN};sn.minDistance=.1;sn.maxDistance=10;var wo=!1,Co=null,My=()=>Math.min(window.devicePixelRatio,1.5);cn.setPixelRatio(My());sn.addEventListener("start",()=>{wo=!0,Mt(30),Co&&(clearTimeout(Co),Co=null),cn.setPixelRatio(1)});sn.addEventListener("change",()=>{Mt(15),cn.getPixelRatio()!==1&&cn.setPixelRatio(1)});sn.addEventListener("end",()=>{wo=!1,Mt(25),Co&&clearTimeout(Co),Co=setTimeout(()=>{cn.setPixelRatio(My()),Mt(10)},120)});var JE=new ca(16777215,.45);Ct.add(JE);var Ey=new sa(14542316,2369583,.65);Ey.position.set(0,6,0);Ct.add(Ey);var np=new fi(16775148,1.25);np.position.set(2,4.5,3.2);np.castShadow=!1;Ct.add(np);var ip=new fi(8692415,.4);ip.position.set(-3,1.5,1.8);ip.castShadow=!1;Ct.add(ip);var sp=new fi(16777215,.7);sp.position.set(0,2.8,-3.5);sp.castShadow=!1;Ct.add(sp);var rp=new fi(3489096,.25);rp.position.set(0,-3,1);rp.castShadow=!1;Ct.add(rp);var Ty=new fi(16777215,.28);Ty.castShadow=!1;Rt.add(Ty);Ct.add(Rt);var Rn={};for(let i in D.systems)if(!D.systems[i].virtual){let e=new En;e.name=i,Ct.add(e),Rn[i]=e}var Zn=new ha;Zn.firstHitOnly=!0;var os=new ve,Oi={uLandmarkCenter:{value:new C(0,0,0)},uLandmarkRadius:{value:.035},uLandmarkZoneColor:{value:new Se(9133302)},uLandmarkIntensity:{value:0}};function QE(i){i.onBeforeCompile=e=>{e.uniforms.uLandmarkCenter=Oi.uLandmarkCenter,e.uniforms.uLandmarkRadius=Oi.uLandmarkRadius,e.uniforms.uLandmarkZoneColor=Oi.uLandmarkZoneColor,e.uniforms.uLandmarkIntensity=Oi.uLandmarkIntensity,e.vertexShader=`varying vec3 vWorldPosition;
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
           float factor = 1.0 - smoothstep(uLandmarkRadius * 0.35, uLandmarkRadius, dist);
           gl_FragColor.rgb = mix(gl_FragColor.rgb, uLandmarkZoneColor, factor * uLandmarkIntensity);
         }
       }`)}}function Wu(i,e=""){if(!i){Oi.uLandmarkIntensity.value=0;return}Oi.uLandmarkCenter.value.copy(i);let t=(e||"").toLowerCase();t.includes("trochanter")||t.includes("fossa")||t.includes("sulcus")||t.includes("crest")||t.includes("line")||t.includes("head")||t.includes("condyle")?Oi.uLandmarkRadius.value=.055:t.includes("foramen")||t.includes("spine")||t.includes("tubercle")||t.includes("canal")?Oi.uLandmarkRadius.value=.02:Oi.uLandmarkRadius.value=.035,Oi.uLandmarkIntensity.value=.85}var pn={skeletal:new Dt({color:14602422,roughness:.65,metalness:0,map:jE,bumpMap:KE,bumpScale:.003,transparent:!1,opacity:1,depthWrite:!0}),cartilage:new Dt({color:14870508,roughness:.32,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),suture:new Dt({color:10127210,roughness:.85,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),teeth:new Dt({color:16052970,roughness:.22,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),joints:new Dt({color:14080734,roughness:.45,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),muscular:new Dt({color:11023155,roughness:.58,metalness:.02,transparent:!1,opacity:1,depthWrite:!0}),cardiovascular_artery:new Dt({color:14427686,roughness:.42,metalness:.06,transparent:!1,opacity:1,depthWrite:!0}),cardiovascular_vein:new Dt({color:2450411,roughness:.42,metalness:.06,transparent:!1,opacity:1,depthWrite:!0}),nervous:new Dt({color:16096779,roughness:.52,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),visceral:new Dt({color:9647082,roughness:.52,metalness:.03,transparent:!1,opacity:1,depthWrite:!0}),lymphatic:new Dt({color:1096065,roughness:.52,metalness:.02,transparent:!1,opacity:1,depthWrite:!0}),fascia:new Dt({color:12898781,roughness:.55,metalness:.02,transparent:!0,opacity:.85,depthWrite:!1}),insertion_origin:new Dt({color:16726832,roughness:.35,metalness:.05,emissive:8912896,emissiveIntensity:.55,transparent:!1,opacity:1,depthWrite:!0}),insertion_ending:new Dt({color:689407,roughness:.35,metalness:.05,emissive:17578,emissiveIntensity:.55,transparent:!1,opacity:1,depthWrite:!0})};QE(pn.skeletal);function We(i,e=2500){let t=document.getElementById("toast");t&&(t.textContent=i,t.classList.add("show"),clearTimeout(t._timeout),t._timeout=setTimeout(()=>{t.classList.remove("show")},e))}var eT=new Qc;async function tT(){if(oT(),Du(5,"Caricamento database anatomico..."),window.STRUCTURES_DATA&&(D.structures=window.STRUCTURES_DATA),window.ORIGINS_INSERTIONS_DATA&&(D.originsInsertions=window.ORIGINS_INSERTIONS_DATA),Object.keys(D.structures).length===0)try{let[t,n]=await Promise.all([fetch("data/structures.json"),fetch("data/origins_insertions.json")]);D.structures=await t.json(),D.originsInsertions=await n.json()}catch(t){console.warn("Avviso fallback fetch database:",t)}for(let t in D.structures){let n=D.structures[t];si(t,t),n.name_it&&si(n.name_it,t),n.name_la&&si(n.name_la,t),n.name_en&&si(n.name_en,t);let s=t.replace(/\.[a-z]$/i,"").replace(/_/g," ").toLowerCase();si(s,t)}console.log(`Database caricato: ${Object.keys(D.structures).length} strutture.`),BT(),ze=new Bu({scene:Ct,camera:Rt,controls:sn,state:D,animateCameraTo:Hs,syncSceneVisibility:Ht,wakeRenderLoop:Mt,showToast:We,openFullAnastasi:t=>yr(t),deselectObject:zs}),ze.initUI();let i=["skeletal","joints"],e=["muscular","visceral","cardiovascular","nervous"];e.forEach(t=>{let n=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${t}"]`);if(n){n.classList.add("loading-sys");let s=n.querySelector(".dock-state-badge");s&&(s.textContent="...")}});for(let t=0;t<i.length;t++){let n=i[t],s=D.systems[n],r=12+Math.round(t/i.length*80);Du(r,`Caricamento ${s.label}...`);try{Ao.add(n),await wy(n,s.file,(o,a)=>{if(a>0){let l=o/a,c=80/i.length,u=12+Math.round(t*c+l*c);Du(Math.min(u,96),`Caricamento ${s.label} (${Math.round(l*100)}%)...`)}}),gr.add(n)}catch(o){console.warn(`Avviso caricamento sistema ${s.label}:`,o)}finally{Ao.delete(n)}}xT(),ze.indexSkullMeshes(),iT(),uT(),_T(),ki(null),Du(100,"Vesalio Studio Pronto!"),setTimeout(()=>{let t=document.getElementById("loading-overlay");t&&(t.style.opacity="0",setTimeout(()=>{t.style.display="none",FT()},400))},220),Ht(),Ku("anterior"),nT(e)}async function Xu(i){if(gr.has(i)||Ao.has(i))return;let e=D.systems[i];if(!e||!e.file)return;Ao.add(i);let t=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${i}"]`);if(t){t.classList.add("loading-sys");let n=t.querySelector(".dock-state-badge");n&&(n.textContent="...")}try{await wy(i,e.file),gr.add(i),WE(),Ht(),Yu()}catch(n){console.warn(`Errore caricamento differito ${i}:`,n)}finally{if(Ao.delete(i),t){t.classList.remove("loading-sys");let n=t.querySelector(".dock-state-badge");if(n){let s=q.systemStates[i]||"100%";n.textContent=s==="100%"?"ON":s}}}}async function nT(i){for(let e of i)await Xu(e);console.log("[Vesalio] Tutti i sistemi anatomici principali pronti.")}function si(i,e){if(!i)return;let t=i.trim().toLowerCase();t.length>0&&!D.structureLookup.has(t)&&D.structureLookup.set(t,e)}function iT(){let i=[];for(let e in D.systems){if(D.systems[e].virtual||!D.systems[e].visible||e==="insertions"&&!D.originInsertionViewActive)continue;let t=Rn[e];!t||!t.visible||t.traverse(n=>{n.isMesh&&n.visible&&(!n.material||!n.material.transparent||n.material.opacity>.05)&&(!n.name||!n.name.includes("Pointer")&&!n.name.includes("Leader")&&!n.name.includes("Helper"))&&i.push(n)})}D.activeRaycastMeshes=i}function Du(i,e){let t=document.getElementById("progress-bar-fill"),n=document.getElementById("loading-status");t&&(t.style.width=`${i}%`),n&&(n.textContent=e)}function wy(i,e,t){return new Promise(n=>{eT.load(e,s=>{let r=Rn[i];s.scene.traverse(o=>{if(o.isMesh){o.userData.system=i,o.castShadow=!1,o.receiveShadow=!1,o.geometry&&!o.geometry.boundsTree&&o.geometry.computeBoundsTree(),o.matrixAutoUpdate=!1,o.updateMatrix();let a=o.name;o.parent&&o.parent!==s.scene&&!o.parent.isMesh?o.parent.userData&&o.parent.userData.name?a=o.parent.userData.name:o.parent.name&&o.parent.name.length>0&&(a=o.parent.name):o.userData&&o.userData.name&&(a=o.userData.name);let l=a.replace(/_/g," "),c=o.name.replace(/_/g," "),u=D.structures[a]||D.structures[o.name]||D.structures[l]||D.structures[c]||{name:l,name_it:l,name_la:l,system:i,region:i==="cardiovascular"?"Apparato Circolatorio":i==="lymphatic"?"Sistema Linfatico":"Corpo"};o.userData.canonicalName=a,o.userData.meta=u,i==="muscular"&&(o.userData.muscleLayer=qE(a,u.name_it));let h=YE(o,a,u,i);if(o.userData.isOriginInsertion=h.isOriginInsertion,o.userData.isFascia=h.isFascia,o.userData.isLymphatic=h.isLymphatic,o.userData.system=h.system,h.isFascia&&D.fasciaMeshes.push(o),h.isOriginInsertion&&D.originInsertionMeshes.push(o),h.isLymphatic&&D.lymphaticMeshes.push(o),o.visible=!1,o.material){let f=(o.material.name||"").toLowerCase(),g=pn[h.system]||pn.visceral;if(h.isFascia)g=pn.fascia;else if(h.isOriginInsertion){let _=a.toLowerCase();_.includes(".or")||_.includes(".ol")||_.includes("origin")||_.includes("origine")?g=pn.insertion_origin:g=pn.insertion_ending}else if(h.isLymphatic)g=pn.lymphatic;else if(h.system==="skeletal")f.includes("cartilage")||o.name.includes("_1")?g=pn.cartilage:f.includes("suture")?g=pn.suture:f.includes("teeth")?g=pn.teeth:i==="joints"?g=pn.joints:g=pn.skeletal;else if(h.system==="muscular")g=pn.muscular;else if(h.system==="cardiovascular"){let _=a.toLowerCase();_.includes("vein")||_.includes("vena")||_.includes(".v")||_.includes("jugular")?g=pn.cardiovascular_vein:g=pn.cardiovascular_artery}else h.system==="nervous"?g=pn.nervous:h.system==="visceral"&&(g=pn.visceral);o.material=g,D.meshSharedBaseMaterial.set(o,g),D.meshOriginalMaterials.set(o,{material:g,color:g.color?g.color.clone():new Se(16777215),opacity:g.opacity!==void 0?g.opacity:1,transparent:g.transparent||!1})}D.structuresRegistry.has(a)||D.structuresRegistry.set(a,{id:a,meta:u,system:h.isFascia?"fascia":h.isOriginInsertion?"insertions":h.isLymphatic?"lymphatic":h.system,meshes:[]});let d=D.structuresRegistry.get(a);d.meshes.push(o),D.meshToStructure.set(o,d),si(a,a),si(o.name,a),si(a.replace(/_/g," "),a),si(o.name.replace(/_/g," "),a),u.name_it&&si(u.name_it,a),u.name_la&&si(u.name_la,a),u.name_en&&si(u.name_en,a)}}),r.add(s.scene),n()},s=>{t&&s.total>0&&t(s.loaded,s.total)},s=>{console.warn(`Errore caricamento ${e}:`,s),n()})})}function hy(i){D.systems.fascia.visible=i,D.fasciaMeshes.forEach(n=>{n.visible=i});let e=document.getElementById("toggle-fascia");e&&(e.textContent=i?"\u{1F441}\uFE0F":"\u{1F576}\uFE0F",e.style.opacity=i?"1":"0.4");let t=document.getElementById("btn-toggle-fascia");t&&t.classList.toggle("active",i),We(i?"Fasce corporee visibili":"Fasce corporee nascoste")}function sT(i){D.systems.fascia.opacity=i,D.fasciaMeshes.forEach(e=>{e.material&&(e.material.transparent=i<.99,e.material.opacity=i)})}function Hf(i){q.currentLayer=Math.max(1,Math.min(6,i)),D.currentLayer=q.currentLayer;let e=Sy[q.currentLayer],t=document.getElementById("layer-step-num"),n=document.getElementById("layer-step-name");if(t&&(t.textContent=`Strato ${q.currentLayer}/6`),n&&(n.textContent=e.name),document.querySelectorAll(".layer-card").forEach(s=>{let r=parseInt(s.getAttribute("data-level"),10);s.classList.toggle("active",r===q.currentLayer)}),q.currentLayer<6){q.showFascia=!1,D.toggles.fascia=!1;let s=document.getElementById("btn-quick-toggle-fascia");if(s){s.classList.remove("active");let o=s.querySelector(".toggle-state");o&&(o.textContent="OFF")}let r=document.getElementById("btn-drawer-toggle-fascia");if(r){r.classList.remove("active");let o=r.querySelector(".toggle-status");o&&(o.textContent="Nascoste (OFF)")}}Ht(),We(`Dissezione: ${e.desc} (${q.currentLayer}/6)`)}function qu(i){if(!i)return;q.isMuscleOIMode=!0,q.targetMuscleStruct=i,q.targetMuscleMeshes=new Set(i.meshes),D.originInsertionViewActive=!0;let e=i.meta||{},t=i.id.replace(/\.[a-z]$/i,""),n=D.originsInsertions[i.id]||D.originsInsertions[t];if(!n){for(let r in D.originsInsertions)if(i.id.toLowerCase().startsWith(r.toLowerCase())||r.toLowerCase().startsWith(t.toLowerCase())){n=D.originsInsertions[r];break}}q.currentOriginObjNames=new Set(n?n.origins.map(r=>r.object):[]),q.currentInsertionObjNames=new Set(n?n.insertions.map(r=>r.object):[]);let s=document.getElementById("btn-exit-muscle-insertions");s&&(s.style.display="block"),Ht(),Mt(35),rT(i,n),xr(),We(`Isolato sull'apparato locomotore: ${e.name_it||i.id}. Origini (Rosso) e Inserzioni (Blu) attive!`,4e3)}function Ay(){q.isMuscleOIMode=!1,q.targetMuscleStruct=null,q.targetMuscleMeshes=null,q.currentOriginObjNames=null,q.currentInsertionObjNames=null,D.originInsertionViewActive=!1;let i=document.getElementById("btn-exit-muscle-insertions");i&&(i.style.display="none"),_r(),Ht(),Mt(25),We("Ripristinata visualizzazione muscolare completa")}function rT(i,e){if(_r(),!e)return;let t=[],n=[],s=q.currentOriginObjNames||new Set,r=q.currentInsertionObjNames||new Set;Ct.traverse(c=>{c.isMesh&&(s.has(c.name)&&t.push(c),r.has(c.name)&&n.push(c))});let o=document.getElementById("leader-callouts-container"),a=document.getElementById("landmarks-svg-overlay");function l(c,u,h){c.updateWorldMatrix(!0,!1),c.geometry.boundingBox||c.geometry.computeBoundingBox();let d=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld),f=new C;d.getCenter(f);let g=f.clone().add(new C(h?-.18:.18,.08,.05)),_=null,m=null;a&&(_=document.createElementNS("http://www.w3.org/2000/svg","path"),_.setAttribute("class","landmark-svg-path active"),_.setAttribute("stroke",h?"#EF4444":"#3B82F6"),a.appendChild(_),m=document.createElementNS("http://www.w3.org/2000/svg","circle"),m.setAttribute("class","landmark-svg-pin active"),m.setAttribute("r","4"),m.setAttribute("fill",h?"#EF4444":"#3B82F6"),a.appendChild(m));let p=null;o&&(p=document.createElement("div"),p.className=`leader-callout-pill active ${h?"origin-pill":"insertion-pill"}`,p.style.borderColor=h?"#EF4444":"#3B82F6",p.innerHTML=`<span>${h?"\u{1F534} Origine: ":"\u{1F535} Inserzione: "}${u}</span>`,o.appendChild(p)),Ro.push({P0:f,P1:g,svgPath:_,svgPin:m,pill:p,isRight:!h})}t.slice(0,2).forEach(c=>{let u=c.name.replace(/\.o[a-z0-9]*/i,"").replace(/_/g," ");l(c,u,!0)}),n.slice(0,2).forEach(c=>{let u=c.name.replace(/\.e[a-z0-9]*/i,"").replace(/_/g," ");l(c,u,!1)}),ju=!0,By()}function Yu(){let i=document.getElementById("drawer-system-hierarchy");if(!i)return;let e=["skeletal","muscular","cardiovascular","visceral","nervous"],t="skeletal";for(let o of e)if(D.systems[o]?.visible){t=o;break}let n=D.systems[t]?.label||t,s=[];for(let[o,a]of D.structuresRegistry.entries())if(a.system===t&&!o.endsWith(".l")&&a.meshes&&a.meshes.length>0){let l=a.meta?.name_it||a.id.replace(/_/g," ");s.push({id:o,name_it:l,name_la:a.meta?.name_la||"",struct:a})}if(s.length===0){i.innerHTML=`<div class="hierarchy-placeholder">Nessuna struttura nel sistema ${n}.</div>`;return}s.sort((o,a)=>o.name_it.localeCompare(a.name_it));let r=s.slice(0,35);i.innerHTML=r.map(o=>`
    <div class="hierarchy-item" data-id="${o.id}">
      <span class="hierarchy-name">${o.name_it}</span>
      <span class="hierarchy-arrow">\u2794</span>
    </div>
  `).join(""),i.querySelectorAll(".hierarchy-item").forEach(o=>{o.addEventListener("click",()=>{let a=o.getAttribute("data-id"),l=D.structuresRegistry.get(a);l&&(yr(l),xr(),document.getElementById("sidebar-left")?.classList.remove("open"))})})}function oT(){let i=document.getElementById("sidebar-left"),e=document.getElementById("btn-toggle-sidebar"),t=document.getElementById("btn-close-sidebar");e&&i&&e.addEventListener("click",P=>{P.stopPropagation(),i.classList.toggle("open"),i.classList.contains("open")&&Yu()}),t&&i&&t.addEventListener("click",P=>{P.stopPropagation(),i.classList.remove("open")}),document.addEventListener("pointerdown",P=>{i&&i.classList.contains("open")&&!i.contains(P.target)&&!e?.contains(P.target)&&i.classList.remove("open")});let n=document.getElementById("btn-quick-toggle-fascia"),s=document.getElementById("btn-drawer-toggle-fascia");n?.addEventListener("click",P=>{P.stopPropagation(),dy()}),s?.addEventListener("click",P=>{P.stopPropagation(),dy()});let r=document.getElementById("btn-quick-toggle-oi"),o=document.getElementById("btn-drawer-toggle-oi");r?.addEventListener("click",P=>{P.stopPropagation(),fy()}),o?.addEventListener("click",P=>{P.stopPropagation(),fy()});let a=document.getElementById("btn-quick-toggle-lymphatic"),l=document.getElementById("btn-drawer-toggle-lymphatic");a?.addEventListener("click",P=>{P.stopPropagation(),py()}),l?.addEventListener("click",P=>{P.stopPropagation(),py()}),i?.querySelectorAll(".drawer-region-card").forEach(P=>{P.addEventListener("click",()=>{i.querySelectorAll(".drawer-region-card").forEach(H=>H.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-region");jf(F)})});let c=document.querySelectorAll(".tab-btn");c.forEach(P=>{P.addEventListener("click",()=>{c.forEach($=>$.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-tab");document.querySelectorAll(".tab-content").forEach($=>$.style.display="none");let H=document.getElementById(F);H&&(H.style.display="block")})});let u=document.getElementById("systems-list");if(u)for(let P in D.systems){let F=D.systems[P],H=document.createElement("div");H.className="system-row",H.innerHTML=`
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
      `,u.appendChild(H);let $=H.querySelector(`#toggle-${P}`);$.addEventListener("click",()=>{P==="fascia"?hy(!D.systems.fascia.visible):(F.visible=!F.visible,Rn[P].visible=F.visible,$.textContent=F.visible?"\u{1F441}\uFE0F":"\u{1F576}\uFE0F",$.style.opacity=F.visible?"1":"0.4")}),H.querySelector(`#slider-${P}`).addEventListener("input",se=>{let ne=parseFloat(se.target.value)/100;P==="fascia"?sT(ne):(F.opacity=ne,Dy(P,ne))})}document.querySelectorAll(".layer-card").forEach(P=>{P.addEventListener("click",()=>{let F=parseInt(P.getAttribute("data-level"),10);Hf(F)})}),document.getElementById("btn-layer-down")?.addEventListener("click",()=>{Hf(D.currentLayer-1)}),document.getElementById("btn-layer-up")?.addEventListener("click",()=>{Hf(D.currentLayer+1)});let h=document.getElementById("btn-toggle-fascia");h&&(h.classList.add("active"),h.addEventListener("click",()=>{hy(!D.systems.fascia.visible)})),document.querySelectorAll(".region-card").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".region-card").forEach(H=>H.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-region");jf(F)})});let d=document.getElementById("btn-undo");d&&d.addEventListener("click",()=>{gy()}),dT(),document.getElementById("btn-toggle-cavity")?.addEventListener("click",()=>{gT()}),document.querySelectorAll(".cam-btn").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".cam-btn").forEach(F=>F.classList.remove("active")),P.classList.add("active"),Ku(P.getAttribute("data-cam"))})});let f=document.getElementById("btn-origin-insertion-mode");f&&f.addEventListener("click",()=>{CT()});let g=document.getElementById("btn-reset-scene");g&&g.addEventListener("click",()=>{Wa()});let _=document.getElementById("btn-close-panel");_&&_.addEventListener("click",()=>{zs()}),document.getElementById("btn-action-isolate")?.addEventListener("click",()=>xy()),document.getElementById("btn-action-hide")?.addEventListener("click",()=>wT()),document.getElementById("btn-action-ghost")?.addEventListener("click",()=>AT()),document.getElementById("btn-action-focus")?.addEventListener("click",()=>xr()),document.getElementById("btn-highlight-muscle-insertions")?.addEventListener("click",()=>{D.selectedStructure&&qu(D.selectedStructure)}),document.getElementById("btn-exit-muscle-insertions")?.addEventListener("click",()=>{Ay()}),document.getElementById("btn-isolate-whole-organ")?.addEventListener("click",()=>{let P=D.structureToOrgan.get(q.selectedStructure)||q.selectedMesh&&D.meshToOrgan.get(q.selectedMesh);P&&cy(P)}),document.getElementById("btn-isolate-subpart")?.addEventListener("click",()=>{q.selectedStructure&&uy(q.selectedStructure)}),XE(),DT();let m=document.getElementById("btn-dock-extra"),p=document.getElementById("dock-extra-popover");m?.addEventListener("click",P=>{P.stopPropagation();let F=p?.classList.toggle("open");if(m.classList.toggle("open",!!F),F&&p){let H=m.getBoundingClientRect(),$=p.offsetWidth||226,ee=Math.max(12,Math.min(window.innerWidth-$-12,H.right-$));p.style.left=`${ee}px`,p.style.right="auto",p.style.bottom=`${Math.max(68,window.innerHeight-H.top+10)}px`}}),document.addEventListener("pointerdown",P=>{p?.classList.contains("open")&&!p.contains(P.target)&&!m?.contains(P.target)&&(p.classList.remove("open"),m?.classList.remove("open"))}),document.getElementById("btn-exit-skull-panel")?.addEventListener("click",()=>{ze?.exit()});let x=document.getElementById("btn-toggle-eco"),S=document.getElementById("btn-toggle-fps-hud");x&&ri&&x.classList.add("active"),x?.addEventListener("click",()=>{document.getElementById("perf-hud")?.click(),x.classList.toggle("active",ri)}),S?.addEventListener("click",()=>{let P=document.getElementById("perf-hud");if(!P)return;let F=P.style.display==="none";P.style.display=F?"block":"none",S.classList.toggle("active",F),S.textContent=F?"Nascondi FPS":"Mostra FPS"});let y=document.getElementById("credits-modal");document.getElementById("btn-open-credits")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),y&&(y.style.display="flex")}),document.getElementById("btn-close-credits")?.addEventListener("click",()=>{y&&(y.style.display="none")}),y?.addEventListener("click",P=>{P.target===y&&(y.style.display="none")}),OT(),document.addEventListener("keydown",P=>{if(P.key==="Escape"){let F=document.getElementById("onboarding-modal");if(F&&F.style.display!=="none"){Ga(!0);return}if(y&&y.style.display!=="none"){y.style.display="none";return}ze?.active?ze.clearSelection():zs(),document.getElementById("sidebar-left")?.classList.remove("open"),p?.classList.remove("open"),m?.classList.remove("open")}else(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="k"?(P.preventDefault(),document.getElementById("global-search-input")?.focus()):(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="z"&&!P.target.closest("input")&&(P.preventDefault(),gy())});let b=[{id:"tool-pointer",name:"pointer",label:"Seleziona"},{id:"tool-scalpel",name:"scalpel",label:"Bisturi (tocca per nascondere)"},{id:"tool-xray",name:"xray",label:"Trasparenza (tocca per sfumare)"}];b.forEach(P=>{let F=document.getElementById(P.id);F&&F.addEventListener("click",()=>{b.forEach(H=>document.getElementById(H.id)?.classList.remove("active")),F.classList.add("active"),D.activeTool=P.name,We(`Strumento: ${P.label}`)})}),IT();let E=0,w=0,v=!1,T=0,I=null,R=0,L=0,N=document.getElementById("hover-tooltip");function k(){I&&(I!==q.selectedMesh&&!D.selectedMeshClones.has(I)&&I.material&&I.material.emissive&&(I.material.emissive.setHex(R),I.material.emissiveIntensity=L,Mt(5)),I=null),N&&(N.classList.remove("visible"),N.style.display="none"),$n&&($n.style.cursor="default")}$n.addEventListener("pointerdown",P=>{E=P.clientX,w=P.clientY,v=!1,wo=!1,k(),Mt(30)}),$n.addEventListener("pointermove",P=>{if(Math.hypot(P.clientX-E,P.clientY-w)>5){v=!0,wo=!0,k(),Mt(15);return}if(wo)return;let H=performance.now();if(!(H-T<45)&&(T=H,D.activeRaycastMeshes&&D.activeRaycastMeshes.length>0)){let $=$n.getBoundingClientRect();os.x=(P.clientX-$.left)/$.width*2-1,os.y=-((P.clientY-$.top)/$.height)*2+1,Zn.setFromCamera(os,Rt),Zn.firstHitOnly=!1;let ee=D.activeRaycastMeshes.filter(ne=>ne.visible&&(!ne.material?.transparent||ne.material.opacity>.05)),se=Zn.intersectObjects(ee,!1);if(se.length>0){se.sort((Ue,Je)=>Ue.distance-Je.distance);let ne=se[0];if(ne.object.material&&ne.object.material.transparent&&ne.object.material.opacity<.2){let Ue=se.find(Je=>Je.object&&(!Je.object.material?.transparent||Je.object.material.opacity>=.5)&&Je.distance-ne.distance<.08);Ue&&(ne=Ue)}let de=ne.object;if($n.style.cursor="pointer",I!==de&&(k(),I=de,I!==q.selectedMesh&&!D.selectedMeshClones.has(I)&&I.material&&I.material.emissive&&(R=I.material.emissive.getHex(),L=I.material.emissiveIntensity,I.material.emissive.setHex(58879),I.material.emissiveIntensity=.35,Mt(6))),N){let Ue=D.meshToStructure.get(de),Je=D.meshToOrgan.get(de),Xe=Ue?.meta?.name_it||(Je?Je.name_it:de.name.replace(/_/g," ")),K=Ue?.system||Je?.system||de.userData?.system||"skeletal",oe=Vs[K]||"#38BDF8";N.innerHTML=`<span class="tooltip-dot" style="background:${oe};"></span><span>${Xe}</span>`,N.style.display="flex";let ie=Math.min(window.innerWidth-180,Math.max(10,P.clientX+14)),Be=Math.min(window.innerHeight-40,Math.max(10,P.clientY+14));N.style.left=`${ie}px`,N.style.top=`${Be}px`,N.classList.add("visible")}}else k()}}),$n.addEventListener("pointerleave",()=>{k()}),$n.addEventListener("pointerup",P=>{let F=Math.hypot(P.clientX-E,P.clientY-w);wo=!1,k(),Mt(35),F<5&&!v&&lT(P.clientX,P.clientY)}),$n.addEventListener("wheel",()=>{Mt(25)},{passive:!0}),$n.addEventListener("dblclick",P=>{if(ze&&ze.active){ze.selectedBoneId&&(ze.neighborsOnly=!ze.neighborsOnly,ze.syncSceneVisibility(),ze.applySkullMaterialsAndPositions(),ze.renderDetailCard(),We(ze.neighborsOnly?"Isolato osso con i suoi rapporti diretti":"Ripristinato tutto il cranio"));return}let F=$n.getBoundingClientRect();os.x=(P.clientX-F.left)/F.width*2-1,os.y=-((P.clientY-F.top)/F.height)*2+1,Zn.setFromCamera(os,Rt),Zn.firstHitOnly=!1;let H=D.activeRaycastMeshes&&D.activeRaycastMeshes.length>0?D.activeRaycastMeshes.filter(ee=>ee.visible&&(!ee.material?.transparent||ee.material.opacity>.05)):[],$=Zn.intersectObjects(H,!1);if($.length>0){$.sort((de,Ue)=>de.distance-Ue.distance);let ee=$[0].object,se=D.meshToOrgan.get(ee),ne=D.meshToStructure.get(ee);se?q.isIsolated&&q.isolatedOrgan===se?ne&&uy(ne):cy(se):ne&&xy()}}),window.addEventListener("resize",aT)}function aT(){Rt.aspect=window.innerWidth/window.innerHeight,Rt.updateProjectionMatrix(),cn.setSize(window.innerWidth,window.innerHeight),Mt(20)}function lT(i,e){Mt(35);let t=$n.getBoundingClientRect();os.x=(i-t.left)/t.width*2-1,os.y=-((e-t.top)/t.height)*2+1,Zn.setFromCamera(os,Rt),Zn.firstHitOnly=!1;let n=D.activeRaycastMeshes&&D.activeRaycastMeshes.length>0?D.activeRaycastMeshes.filter(r=>r.visible&&(!r.material?.transparent||r.material.opacity>.05)):[],s=Zn.intersectObjects(n,!1);if(s.length>0&&s.sort((r,o)=>r.distance-o.distance),s.length===0&&n.length>0){let r=[[-5,0],[5,0],[0,-5],[0,5],[-10,0],[10,0],[0,-10],[0,10]];for(let[o,a]of r){let l=new ve((i+o-t.left)/t.width*2-1,-((e+a-t.top)/t.height)*2+1);Zn.setFromCamera(l,Rt),Zn.firstHitOnly=!1;let c=Zn.intersectObjects(n,!1);if(c.length>0){c.sort((u,h)=>u.distance-h.distance),s=c;break}}}if(s.length>0){let r=s[0],o=r.object;if(o.material&&o.material.transparent&&o.material.opacity<.2){let c=s.find(u=>{let h=u.object;return h&&h!==o&&(!h.material?.transparent||h.material?.opacity>=.5)&&u.distance-r.distance<.08});c&&(r=c)}let a=r.object;if(ze&&ze.active&&ze.handleMeshClick(a))return;let l=D.meshToStructure.get(a);if(D.activeTool==="scalpel"){l?(l.meshes.forEach(c=>D.hiddenMeshes.add(c)),We(`Nascosto: ${l.meta?.name_it||l.id}`)):D.hiddenMeshes.add(a),Ht();return}else if(D.activeTool==="xray"){l?l.meshes.forEach(c=>vy(c)):vy(a);return}if(D.originInsertionViewActive&&l&&l.system==="muscular"){qu(l);return}l?yr(l):cT(a)}else ze&&ze.active?ze.clearSelection():zs()}function yr(i,e=null,t=null){zs(!0),q.selectedStructure=i,q.selectedMesh=i.meshes&&i.meshes.length>0?i.meshes[0]:null,i.meshes.forEach(n=>{n.visible=!0;let r=(D.meshSharedBaseMaterial.get(n)||n.material).clone();r.emissive.setHex(16758531),r.emissiveIntensity=.35,n.material=r,D.selectedMeshClones.set(n,r)}),Py(i,e,t),ki(i,e),Xa(i),Ht()}function cT(i){zs(!0);let e=D.meshToStructure.get(i);if(e){yr(e);return}let t=i.name,n=t.replace(/_/g," "),s=i.userData.meta||D.structures[t]||D.structures[n]||{name:n,name_it:n,name_la:n,system:i.userData.system||"cardiovascular",region:"Torace / Corpo"},r={id:t,meta:s,system:i.userData.system||s.system||"cardiovascular",meshes:[i]};q.selectedStructure=r,q.selectedMesh=i;let a=(D.meshSharedBaseMaterial.get(i)||i.material).clone();a.emissive.setHex(16758531),a.emissiveIntensity=.35,i.material=a,D.selectedMeshClones.set(i,a),Py(r),ki(r),Xa(r),Ht()}function zs(i=!1){_r(),Zu(),Wu(null),q.isMuscleOIMode&&Ay(),q.isIsolated=!1,q.isStructureGhost=!1,q.selectedMesh=null,q.selectedStructure=null,q.isolatedOrgan=null,q.isolatedOrganMeshes=null,D.isolatedStructure=null,D.isGhostMode=!1;for(let r in D.isolatedOverlays)D.isolatedOverlays[r]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(r=>r.classList.remove("active"));let e=document.getElementById("organ-isolation-box");e&&(e.style.display="none");let t=document.getElementById("isolated-overlays-box");t&&(t.style.display="none"),D.selectedMeshClones.forEach((r,o)=>{let a=D.meshSharedBaseMaterial.get(o);a&&(o.material=a),r.dispose()}),D.selectedMeshClones.clear(),document.getElementById("inspection-panel")?.classList.remove("open"),document.body.classList.remove("panel-open");let n=document.getElementById("btn-action-isolate");n&&(n.classList.remove("active"),n.style.backgroundColor="",n.style.color="");let s=document.getElementById("btn-action-ghost");s&&(s.classList.remove("active"),s.style.backgroundColor="",s.style.color=""),ki(null),Xa(null),i||Ht(),Mt(25)}var Vs={skeletal:"#FFD43B",joints:"#7DD3FC",muscular:"#FF6B35",cardiovascular:"#FF3B5C",nervous:"#3B82F6",visceral:"#10B981",lymphatic:"#34D399"};function $u(i,e,t,n){let s={inquadramento:`Struttura anatomica: ${e}. Appartiene al sistema ${D.systems[t]?.label||t} nel distretto di ${n}.`,morfologia:`Morfologia tridimensionale, dettagli di diafisi, epifisi, rilievi, faccette e conformazione caratteristica di ${e}.`,rapporti:"Rapporti topografici di contiguit\xE0 e continuit\xE0 con gli elementi anatomici e i fasci vascolo-nervosi regionali.",inserzioni:"Offre inserzione o ancoraggio a complessi muscolo-tendinei o distribuisce rami vascolari/nervosi periferici.",clinica:"Rilevanza clinica, biomeccanica articolare, siti critici di frattura, sindromi da intrappolamento canalare e reperi palpatori per la semeiotica."};if(i&&i.trim().length>0){let d=i.split(/•\s*/);for(let f of d){let g=f.trim();if(!g)continue;let _=g.indexOf(":");if(_>0){let m=g.substring(0,_).toLowerCase(),p=g.substring(_+1).trim();m.includes("inquadramento")||m.includes("sede")?s.inquadramento=p:m.includes("morfologia")||m.includes("rilievi")||m.includes("capi")?s.morfologia=p:m.includes("decorso")||m.includes("rapporti")?s.rapporti=p:m.includes("inserzioni")||m.includes("rami")?s.inserzioni=p:(m.includes("clinica")||m.includes("funzionale")||m.includes("biomeccanica"))&&(s.clinica=p)}}}function r(d){return d?d.replace(/\b(frattura|fratture|sindrome|sindromi|intrappolamento|lesione|lesioni|lussazione|lussazioni|tunnel carpale|canale di guyon|lisfranc|strangolamento|ischemia|rottura)\b/gi,'<mark class="highlighter-coral">$1</mark>').replace(/\b(arteria|arterie|vena|vene|ramo|rami|nervo|nervi|fascio|fasci|plesso|plessi|anastomosi|decorso)\b/gi,'<mark class="highlighter-cyan">$1</mark>').replace(/\b(inserzione|inserzioni|origine|origini|diafisi|epifisi|trocantere|trocanteri|tubercolo|tubercoli|faccetta|faccette|solco|solchi|fossa|fosse|spina|spine|cresta|creste)\b/gi,'<mark class="highlighter-yellow">$1</mark>'):""}let o=document.getElementById("acc-body-inquadramento");o&&(o.innerHTML=r(s.inquadramento));let a=document.getElementById("acc-body-morfologia");a&&(a.innerHTML=r(s.morfologia));let l=document.getElementById("acc-body-rapporti");l&&(l.innerHTML=r(s.rapporti));let c=document.getElementById("acc-body-inserzioni");c&&(c.innerHTML=r(s.inserzioni));let u=document.getElementById("acc-body-clinica");u&&(u.innerHTML=r(s.clinica));let h=document.getElementById("panel-hero-summary");h&&(h.textContent=s.inquadramento.split(".")[0]+".")}function uT(){let i=JSON.parse(localStorage.getItem("vesalio_accordion_states")||'{"inquadramento":true,"morfologia":true,"rapporti":false,"inserzioni":false,"clinica":true}');document.querySelectorAll(".accordion-item").forEach(e=>{let t=e.getAttribute("data-section");i[t]?e.classList.add("open"):e.classList.remove("open"),e.querySelector(".accordion-header")?.addEventListener("click",n=>{n.stopPropagation(),e.classList.toggle("open");let s={};document.querySelectorAll(".accordion-item").forEach(r=>{let o=r.getAttribute("data-section");s[o]=r.classList.contains("open")}),localStorage.setItem("vesalio_accordion_states",JSON.stringify(s))})})}function ki(i,e=null){let t=document.getElementById("anatomical-breadcrumb");if(!t)return;if(!i){t.innerHTML='<button class="breadcrumb-pill root active" data-level="root">Corpo Intero</button>',t.querySelector(".root")?.addEventListener("click",()=>Wa());return}let n=i.system||i.meta?.system||"skeletal",s=D.systems[n]?.label||n,o={skeletal:"\u{1F480}",joints:"\u{1F517}",muscular:"\u{1F4AA}",cardiovascular:"\u{1FAC0}",nervous:"\u{1F9E0}",visceral:"\u{1FAC1}",lymphatic:"\u{1F7E2}"}[n]||"\u2728",a=i.meta?.region||"Corpo Umano",l=i.meta?.name_it||i.id.replace(/_/g," "),c=`
    <button class="breadcrumb-pill root" data-level="root">Corpo Intero</button>
    <span class="breadcrumb-sep">\u203A</span>
    <button class="breadcrumb-pill system-${n}" data-level="system">${o} ${s}</button>
    <span class="breadcrumb-sep">\u203A</span>
    <button class="breadcrumb-pill" data-level="region">${a}</button>
    <span class="breadcrumb-sep">\u203A</span>
    <button class="breadcrumb-pill active" data-level="struct">${l}</button>
  `;e&&(c+=`
      <span class="breadcrumb-sep">\u203A</span>
      <button class="breadcrumb-pill landmark-active" data-level="landmark">\u{1F4CD} ${e}</button>
    `),t.innerHTML=c,t.querySelector('[data-level="root"]')?.addEventListener("click",()=>Wa()),t.querySelector('[data-level="system"]')?.addEventListener("click",()=>hT(n)),t.querySelector('[data-level="region"]')?.addEventListener("click",()=>jf(a)),t.querySelector('[data-level="struct"]')?.addEventListener("click",()=>{Zu(),_r(),xr(),ki(i,null)})}function hT(i){for(let e in D.systems){if(D.systems[e].virtual)continue;pT(e,e===i||i==="skeletal"&&e==="joints",1)}We(`Isolato sistema: ${D.systems[i]?.label||i}`)}function Ht(){Mt(25);for(let t in Rn)Rn[t]&&(Rn[t].visible=!0);let i=new Set;q.selectedMesh&&i.add(q.selectedMesh),q.selectedStructure&&Array.isArray(q.selectedStructure.meshes)&&q.selectedStructure.meshes.forEach(t=>i.add(t));let e=[];Ct.traverse(t=>{if(!t.isMesh||t.name&&(t.name.includes("Pointer")||t.name.includes("Leader")||t.name.includes("Helper")||t.name.includes("clippingOutline")))return;let n=t.userData||{};if(ze&&ze.active){let c=ze.isMeshVisibleInSkullMode(t);t.visible=c,c&&e.push(t);return}let s=!1;if(D.hiddenMeshes&&D.hiddenMeshes.has(t)){t.visible=!1;return}if(q.isMuscleOIMode)if(n.system==="skeletal"||n.system==="joints")s=!0;else if(n.system==="muscular")s=q.targetMuscleMeshes?q.targetMuscleMeshes.has(t):!1;else if(n.isOriginInsertion||n.system==="insertions"){let c=q.currentOriginObjNames&&q.currentOriginObjNames.has(t.name),u=q.currentInsertionObjNames&&q.currentInsertionObjNames.has(t.name);s=c||u,s&&t.material&&(c?(t.material.color.setHex(15680580),t.material.emissive.setHex(15680580),t.material.emissiveIntensity=.9):(t.material.color.setHex(3900150),t.material.emissive.setHex(3900150),t.material.emissiveIntensity=.9))}else s=!1;else{if(n.isOriginInsertion)s=!!q.showOriginsInsertions;else if(n.isFascia)s=!!q.showFascia;else if(n.isLymphatic)s=!!q.showLymphatic;else{let c=n.system||"visceral";(q.systemStates[c]||"100%")!=="OFF"?q.currentLayer>=6?s=!0:c==="skeletal"?s=t.name&&t.name.includes("joint")||t.parent&&t.parent.name&&t.parent.name.includes("joint")?q.currentLayer>=2:!0:c==="muscular"?q.currentLayer<=2?s=!1:q.currentLayer===3?s=n.muscleLayer==="deep":q.currentLayer===4?s=n.muscleLayer==="intermediate"||n.muscleLayer==="deep":s=!0:s=q.currentLayer>=6:s=!1}if(q.isIsolated)if(q.isolatedOrganMeshes&&q.isolatedOrganMeshes.has(t)||i.has(t))s=!0;else{let u=!1;(D.isolatedOverlays.cardiovascular&&n.system==="cardiovascular"||D.isolatedOverlays.nervous&&n.system==="nervous"||D.isolatedOverlays.lymphatic&&(n.isLymphatic||n.system==="lymphatic")||D.isolatedOverlays.skeletal&&(n.system==="skeletal"||n.system==="joints")||D.isolatedOverlays.muscular&&n.system==="muscular"&&!n.isOriginInsertion&&!n.isFascia)&&(u=!0),s=u}}if(t.visible=s,!s||(e.push(t),!t.material))return;let r=q.isolatedOrganMeshes&&q.isolatedOrganMeshes.has(t)||i.has(t),o=!1,a=1,l=!0;if(q.isMuscleOIMode)o=!1,a=1,l=!0;else if(q.isIsolated)o=!1,a=1,l=!0;else if(q.isStructureGhost)r?(o=!1,a=1,l=!0):(o=!0,a=.14,l=!1);else if(r)o=!1,a=1,l=!0;else{let c=n.system||"visceral";(q.systemStates[c]||"100%")==="Ghost"?(o=!0,a=.15,l=!1):(o=!1,a=1,l=!0)}(t.material.transparent!==o||Math.abs(t.material.opacity-a)>.01||t.material.depthWrite!==l)&&(t.material.transparent=o,t.material.opacity=a,t.material.depthWrite=l,t.material.needsUpdate=!0)}),D.activeRaycastMeshes=e}var Fi={skeletal:0,joints:0,muscular:0,cardiovascular:0,nervous:0,visceral:0,lymphatic:0};function dT(){let i=document.getElementById("quick-systems-dock");i&&i.querySelectorAll(".bento-dock-btn[data-sys]").forEach(e=>{let t=e.getAttribute("data-sys");e.addEventListener("click",n=>{n.preventDefault(),!gr.has(t)&&!Ao.has(t)&&Xu(t);let s=Fi[t]||0;s=(s+1)%3,Fi[t]=s,fT(e,t,s)})})}function fT(i,e,t){let n=i.querySelector(".dock-state-badge");i.classList.remove("state-100","state-ghost","state-hidden");let s="100%";t===0?(s="100%",i.classList.add("state-100"),n&&(n.textContent="ON"),We(`${D.systems[e]?.label||e}: Visibile`)):t===1?(s="Ghost",i.classList.add("state-ghost"),n&&(n.textContent="Ghost"),We(`${D.systems[e]?.label||e}: Trasparente`)):(s="OFF",i.classList.add("state-hidden"),n&&(n.textContent="OFF"),We(`${D.systems[e]?.label||e}: Nascosto`)),q.systemStates[e]=s,D.systems[e]&&(D.systems[e].visible=s!=="OFF",D.systems[e].opacity=s==="Ghost"?.15:1),Ht(),Yu()}function pT(i,e,t=1){e?t<.99?q.systemStates[i]="Ghost":q.systemStates[i]="100%":q.systemStates[i]="OFF",Ht()}function dy(i=null){q.showFascia=i!==null?i:!q.showFascia,D.toggles.fascia=q.showFascia;let e=q.showFascia,t=document.getElementById("btn-quick-toggle-fascia");if(t){t.classList.toggle("active",e);let s=t.querySelector(".toggle-state");s&&(s.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-fascia");if(n){n.classList.toggle("active",e);let s=n.querySelector(".toggle-status");s&&(s.textContent=e?"Attive (ON)":"Nascoste (OFF)")}Ht(),We(e?"\u{1FA79} Fasce connettivali: VISIBILI (ON)":"\u{1FA79} Fasce connettivali: NASCOSTE (OFF)")}function fy(i=null){q.showOriginsInsertions=i!==null?i:!q.showOriginsInsertions,D.toggles.originsInsertions=q.showOriginsInsertions;let e=q.showOriginsInsertions;e&&!gr.has("insertions")&&(We("Caricamento Origini & Inserzioni..."),Xu("insertions"));let t=document.getElementById("btn-quick-toggle-oi");if(t){t.classList.toggle("active",e);let r=t.querySelector(".toggle-state");r&&(r.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-oi");if(n){n.classList.toggle("active",e);let r=n.querySelector(".toggle-status");r&&(r.textContent=e?"Attive (ON)":"Nascoste (OFF)")}let s=document.getElementById("btn-origin-insertion-mode");s&&s.classList.toggle("active",e),Ht(),We(e?"\u{1F4CD} Origini & Inserzioni: VISIBILI (ON)":"\u{1F4CD} Origini & Inserzioni: NASCOSTE (OFF)")}function py(i=null){q.showLymphatic=i!==null?i:!q.showLymphatic,D.toggles.lymphatic=q.showLymphatic;let e=q.showLymphatic;e&&!gr.has("lymphatic")&&(We("Caricamento Sistema Linfatico..."),Xu("lymphatic"));let t=document.getElementById("btn-quick-toggle-lymphatic");if(t){t.classList.toggle("active",e);let s=t.querySelector(".toggle-state");s&&(s.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-lymphatic");if(n){n.classList.toggle("active",e);let s=n.querySelector(".toggle-status");s&&(s.textContent=e?"Attivo (ON)":"Nascosto (OFF)")}Ht(),We(e?"\u{1F7E2} Sistema Linfatico: VISIBILE (ON)":"\u{1F7E2} Sistema Linfatico: NASCOSTO (OFF)")}var Us=0;function mT(i){if(!i)return!1;let e=(i.id||"").toLowerCase(),t=(i.meta?.name_it||"").toLowerCase();return e.includes("heart")||e.includes("atrium")||e.includes("ventric")||t.includes("cuore")||t.includes("atrio")||t.includes("ventricolo")}function Xa(i){let e=document.getElementById("hollow-organ-controls");e&&(mT(i)?(e.style.display="block",Cy()):e.style.display="none")}function Cy(){let i=document.getElementById("cavity-state-label");i&&(Us===0?i.textContent="Chiuso (100%)":Us===1?i.textContent="Pareti Trasparenti (12%)":i.textContent="Pareti Nascoste (Esposto)")}function gT(){Us=(Us+1)%3,Cy();let i=["Right atrium","Left atrium","Right ventricle","Left ventricle"];Ct.traverse(e=>{e.isMesh&&(i.some(n=>e.name.includes(n))||e.name.includes("_wall_anterior")||e.userData?.isCutawayWall)&&(Us===0?(e.visible=!0,Gu(e,1)):Us===1?(e.visible=!0,Gu(e,.12)):e.visible=!1)}),We(Us===0?"Cavit\xE0 cardiache: Pareti chiuse (100%)":Us===1?"Cavit\xE0 cardiache: Pareti trasparenti (12% Ghost)":"Cavit\xE0 cardiache: Pareti rimosse (Interno esposto)")}var Uu=[],qf=null,At=null,Io=null;function Yf(){let i=new Ge,e=!1;return Ct.traverse(t=>{if(t.isMesh&&t.visible&&t!==At&&!t.name.includes("Helper")&&!t.name.includes("Pointer")&&t.name!=="StencilCap"&&t.geometry){t.geometry.boundingBox||t.geometry.computeBoundingBox();let n=t.geometry.boundingBox.clone().applyMatrix4(t.matrixWorld);e?i.union(n):(i.copy(n),e=!0)}}),e||(i.min.set(-.35,0,-.2),i.max.set(.35,1.8,.2)),i}function yT(i,e,t,n){At&&(Ct.remove(At),At.geometry&&At.geometry.dispose(),At.material&&At.material.dispose(),At=null);let s=new ir(t,n),r=new Qo(s);s.dispose();let o=new _s({color:9133302,transparent:!0,opacity:.8,depthTest:!0});At=new wi(r,o),At.name="ClippingOutline",At.position.copy(e),At.quaternion.setFromUnitVectors(new C(0,0,1),i),At.matrixAutoUpdate=!1,At.updateMatrix(),Ct.add(At)}function _T(){cn.localClippingEnabled=!0;let i=document.getElementById("tool-clipping"),e=document.getElementById("clipping-control-panel"),t=document.getElementById("btn-close-clipping"),n=document.getElementById("clipping-slider-container"),s=document.getElementById("clipping-slider"),r=document.getElementById("clipping-value-label");i?.addEventListener("click",()=>{let a=e.style.display!=="none";e.style.display=a?"none":"block",i.classList.toggle("active",!a),a||(Io=Yf())}),t?.addEventListener("click",()=>{e.style.display="none",i?.classList.remove("active")});let o="none";e?.querySelectorAll(".clip-preset-btn").forEach(a=>{a.addEventListener("click",()=>{e.querySelectorAll(".clip-preset-btn").forEach(c=>c.classList.remove("active")),a.classList.add("active");let l=a.getAttribute("data-plane");if(o=l,l==="none")n.style.display="none",Iy(),We("Sezione anatomica disattivata");else{n.style.display="flex",Io=Yf();let c=s?parseFloat(s.value):50;my(l,c),We(`Sezione ${a.textContent} attiva`)}})}),s?.addEventListener("input",a=>{let l=parseFloat(a.target.value);r&&(r.textContent=`${Math.round(l)}%`),o!=="none"&&my(o,l)})}function my(i,e=50){Io||(Io=Yf());let t=Io,n=new C;t.getSize(n);let s=new C;t.getCenter(s);let r=Math.max(0,Math.min(100,e))/100,o=new C(0,-1,0),a=0,l=s.clone(),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.z*1.25);if(i==="axial"){o.set(0,-1,0);let h=t.max.y-r*(t.max.y-t.min.y);a=h,l.set(s.x,h,s.z),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.z*1.25)}else if(i==="coronal"){o.set(0,0,-1);let h=t.max.z-r*(t.max.z-t.min.z);a=h,l.set(s.x,s.y,h),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.y*1.25)}else if(i==="sagittal"){o.set(-1,0,0);let h=t.max.x-r*(t.max.x-t.min.x);a=h,l.set(h,s.y,s.z),c=Math.max(.35,n.z*1.25),u=Math.max(.35,n.y*1.25)}else if(i==="cardiac"){o.set(-.4,-.6,.7).normalize();let h=n.length()*.55;a=s.dot(o)+h-r*(2*h),l=s.clone().add(o.clone().multiplyScalar((.5-r)*(2*h))),c=Math.max(.4,n.length()*.95),u=Math.max(.4,n.length()*.95)}qf=new an(o,a),Uu.length=0,Uu.push(qf),Ct.traverse(h=>{h.isMesh&&h.material&&h!==At&&!h.name.includes("Pointer")&&!h.name.includes("Leader")&&(h.material.clippingPlanes=Uu,h.material.clipShadows=!1,h.material.side=ln,h.material.needsUpdate=!0)}),yT(o,l,c,u)}function Iy(){Uu.length=0,qf=null,Io=null,Ct.traverse(i=>{i.isMesh&&i.material&&i!==At&&(i.material.clippingPlanes=null,i.material.side=xn,i.material.needsUpdate=!0)}),At&&(Ct.remove(At),At.geometry&&At.geometry.dispose(),At.material&&At.material.dispose(),At=null)}var Ry=new Map;function $f(i,e){if(!e||!e.geometry)return{contact:i.clone(),normal:new C(0,1,0)};e.updateWorldMatrix(!0,!1);let t=i.clone(),n=e.worldToLocal(t.clone()),s=t.clone(),r=new C(0,1,0);if(e.geometry.boundsTree){let o=new C,a=new C,l=e.geometry.boundsTree.closestPointToPoint(n,o,a);if(l){let c=l.point?l.point.clone():o.clone();if(s=e.localToWorld(c),a.lengthSq()>.001)r=a.clone().transformDirection(e.matrixWorld).normalize();else if(l.faceIndex!==void 0){let u=e.geometry.index,h=e.geometry.attributes.position,d=u?u.getX(l.faceIndex*3):l.faceIndex*3,f=u?u.getX(l.faceIndex*3+1):l.faceIndex*3+1,g=u?u.getX(l.faceIndex*3+2):l.faceIndex*3+2,_=new C().fromBufferAttribute(h,d),m=new C().fromBufferAttribute(h,f),p=new C().fromBufferAttribute(h,g);new jt(_,m,p).getNormal(r),r.transformDirection(e.matrixWorld).normalize()}}}return{contact:s,normal:r}}function xT(){let i=window.LANDMARKS_EXACT;if(!i)return;let e=Rn.skeletal;if(!e)return;let t=new Map;e.traverse(n=>{if(n.isMesh&&n.geometry&&n.geometry.boundsTree){let s=n.name.toLowerCase().replace(/_/g," ").replace(/\.[a-z]$/i,"").trim();t.set(s,n),t.set(n.name.toLowerCase(),n)}});for(let n in i){let s=i[n];if(!Array.isArray(s))continue;let r=t.get(n.toLowerCase())||t.get(n.toLowerCase().replace(/\.[a-z]$/i,""));if(!r){for(let[o,a]of t.entries())if(n.toLowerCase().includes(o)||o.includes(n.toLowerCase())){r=a;break}}r&&r.geometry.boundsTree&&s.forEach(o=>{if(!o.contact)return;let a=new C(o.contact[0],o.contact[1],o.contact[2]),l=$f(a,r);Ry.set(o.id,{contact:l.contact,normal:l.normal,parentMesh:r})})}}function Py(i,e=null,t=null){let n=document.getElementById("inspection-panel");if(!n)return;let s=i.meta||{},r=e||s.name_it||s.name_en||i.id.replace(/_/g," "),o=s.name_la||s.name_en||"",a=s.system||i.system||"skeletal",l=D.systems[a]?.label||a,c=s.region||"Torace / Corpo";document.getElementById("panel-title-it").textContent=r,document.getElementById("panel-title-la").textContent=o,document.getElementById("panel-badge-system").textContent=l,document.getElementById("panel-badge-region").textContent=c;let u=document.getElementById("panel-hero-card")||document.getElementById("bento-hero-card");if(u){let y=Vs[a]||"#3B82F6";u.style.backgroundColor=y;let b=a==="skeletal"||a==="joints"||a==="lymphatic";u.style.color=b?"#111114":"#FFFFFF",u.setAttribute("data-system",a)}let h=document.getElementById("muscle-attachment-card"),d=document.getElementById("muscle-attachment-details"),f=null;if(a==="muscular"){let y=i.id.replace(/\.[a-z]$/i,"");if(f=D.originsInsertions[i.id]||D.originsInsertions[y],!f){for(let b in D.originsInsertions)if(i.id.toLowerCase().startsWith(b.toLowerCase())||b.toLowerCase().startsWith(y.toLowerCase())){f=D.originsInsertions[b];break}}}if(f&&(f.origins.length>0||f.insertions.length>0)){h.style.display="block";let y="";f.origins.length>0&&(y+=`<div class="attachment-item-origin"><strong>\u25CF Origini (${f.origins.length}):</strong><br/>`,y+=f.origins.map(b=>`\u2022 ${b.object.replace(/\.o\w*/,"")} <small>(${b.actions.join(", ")})</small>`).slice(0,4).join("<br/>"),y+="</div>"),f.insertions.length>0&&(y+=`<div class="attachment-item-insertion" style="margin-top:6px;"><strong>\u25CF Inserzioni (${f.insertions.length}):</strong><br/>`,y+=f.insertions.map(b=>`\u2022 ${b.object.replace(/\.e\w*/,"")} <small>(${b.actions.join(", ")})</small>`).slice(0,4).join("<br/>"),y+="</div>"),d.innerHTML=y}else h.style.display="none";let g=t&&t.trim().length>0?t:s.description&&s.description.trim().length>0?s.description:`Struttura anatomica: ${r}. Fa parte del sistema ${l} nel distretto di ${c}.`;$u(g,r,a,c);let _=document.getElementById("panel-wiki-card");_&&pr(_,{nameIt:r,nameLa:s.name_la||"",nameEn:s.name_en||i.id,contextHint:"anatomia"});let m=document.getElementById("landmarks-card");a==="muscular"?(m&&(m.style.display="none"),h&&(h.style.display="block")):a==="skeletal"?(h&&(h.style.display="none"),ST(i)):(h&&(h.style.display="none"),m&&(m.style.display="none")),Xa(i),ki(i,e);let p=D.structureToOrgan.get(i)||q.selectedMesh&&D.meshToOrgan.get(q.selectedMesh),x=document.getElementById("organ-isolation-box");if(x)if(p){x.style.display="block";let y=document.getElementById("organ-box-title");y&&(y.textContent=`${p.icon||"\u{1FAC0}"} Organo: ${p.name_it}`);let b=document.getElementById("btn-isolate-whole-organ"),E=document.getElementById("btn-isolate-subpart");q.isIsolated?q.isolatedOrgan?(b?.classList.add("active"),E?.classList.remove("active")):(b?.classList.remove("active"),E?.classList.add("active")):(b?.classList.remove("active"),E?.classList.remove("active"))}else x.style.display="none";let S=document.getElementById("isolated-overlays-box");S&&(S.style.display=q.isIsolated?"block":"none"),n.classList.add("open"),document.body.classList.add("panel-open")}var Nu=new C,vT=new C(0,.16,0);function bT(){let i=document.getElementById("landmark-floating-tag");if(!i||!D.activeLandmarkCoord){i&&i.style.display!=="none"&&(i.style.display="none");return}if(Nu.copy(D.activeLandmarkCoord).add(vT).project(Rt),Nu.z>1){i.style.display!=="none"&&(i.style.display="none");return}let e=(Nu.x*.5+.5)*window.innerWidth,t=(-(Nu.y*.5)+.5)*window.innerHeight;i.style.transform=`translate3d(${e}px, ${t}px, 0)`,i.style.display!=="block"&&(i.style.display="block")}function Ly(i,e){let t=e.id.endsWith(".l")||e.meta?.side==="left",n=i.contact||D.structures[i.id]?.contact;if(n&&Array.isArray(n)&&n.length===3){let f=new C(n[0],n[1],n[2]);return t&&(f.x=-f.x),f}let s=window.LANDMARKS_EXACT;if(s){let f=e.id.toLowerCase(),g=f.replace(/_/g," ").replace(/\.[a-z]$/i,"").trim(),_=s[f]||s[g+".r"]||s[g+".l"]||s[g];if(_){let m=_.find(p=>p.id===i.id||p.name&&i.name&&p.name.toLowerCase()===i.name.toLowerCase()||p.name_it&&i.name_it&&p.name_it.toLowerCase()===i.name_it.toLowerCase());if(m&&m.contact){let p=new C(m.contact[0],m.contact[1],m.contact[2]);return t&&(p.x=-p.x),p}}}let r=e.meshes&&e.meshes[0];if(!r)return new C(0,1,0);r.geometry.computeBoundingBox();let o=new Ge().copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld),a=new C;o.getSize(a);let l=new C;o.getCenter(l);let c=((i.id||"")+" "+(i.name_it||"")+" "+(i.name_la||"")+" "+(i.name_en||"")).toLowerCase(),u=new C(0,0,0);c.includes("head")||c.includes("capo")||c.includes("testa")||c.includes("superior")||c.includes("superiore")||c.includes("trochanter major")||c.includes("grande trocantere")||c.includes("fovea")?u.y=a.y*.38:c.includes("neck")||c.includes("collo")||c.includes("trochanter minor")||c.includes("piccolo trocantere")||c.includes("tubercolo")||c.includes("tubercle")?u.y=a.y*.25:c.includes("condyl")||c.includes("condilo")||c.includes("inferior")||c.includes("inferiore")||c.includes("distal")||c.includes("distale")||c.includes("base")||c.includes("malleol")||c.includes("malleolo")?u.y=-a.y*.38:c.includes("epicondyl")||c.includes("epicondilo")?u.y=-a.y*.32:(c.includes("body")||c.includes("corpo")||c.includes("shaft")||c.includes("diafis"))&&(u.y=0);let d=e.id.endsWith(".r")?1:-1;return c.includes("medial")||c.includes("mediale")||c.includes("head")||c.includes("testa")||c.includes("fovea")?u.x=a.x*.32*d:(c.includes("lateral")||c.includes("laterale")||c.includes("trochanter major")||c.includes("grande trocantere"))&&(u.x=-a.x*.32*d),c.includes("anterior")||c.includes("anteriore")||c.includes("patellar")||c.includes("patellare")||c.includes("trochlea")?u.z=a.z*.35:(c.includes("posterior")||c.includes("posteriore")||c.includes("linea aspera")||c.includes("aspra")||c.includes("intercondyl")||c.includes("fossa")||c.includes("trochanter minor")||c.includes("piccolo trocantere"))&&(u.z=-a.z*.35),l.clone().add(u)}function ST(i){let e=document.getElementById("landmarks-card"),t=document.getElementById("landmarks-list"),n=document.getElementById("landmarks-count");if(!e||!t)return;if(t.innerHTML="",i.system!=="skeletal"){e.style.display="none";return}let s=i.id.replace(/\.[a-z]$/i,"").replace(/_/g," ").toLowerCase().trim(),r=[],o=new Set;for(let a in D.structures){if(a.toLowerCase()===i.id.toLowerCase()||a.toLowerCase()===s)continue;let l=D.structures[a],c=a.toLowerCase(),u=(l.name_it||"").toLowerCase(),h=(l.name_en||"").toLowerCase(),d=(l.parentBone||"").toLowerCase().replace(/_/g," ");if(l.isLandmark&&d&&(d===s||s.includes(d)||d.includes(s))||c.includes(s)||u.includes(s)||h.includes(s)||l.system===i.system&&i.meta?.name_it&&(u.includes(i.meta.name_it.toLowerCase())||c.includes(i.meta.name_it.toLowerCase()))){let g=l.name_it||l.name_en||a;o.has(g)||(o.add(g),r.push({id:a,name:l.base||l.name||a,name_it:l.name_it||a,name_la:l.name_la||l.name_en||"",name_en:l.name_en||"",description:l.description||"",contact:l.contact,anchor:l.anchor}))}}r.length>0?(e.style.display="block",n&&(n.textContent=`${r.length} parti`),r.forEach(a=>{let l=document.createElement("div");l.className="landmark-item",l.innerHTML=`
        <div class="landmark-item-left">
          <span class="landmark-item-name">${a.name_it}</span>
          <span class="landmark-item-la">${a.name_la}</span>
        </div>
        <span class="landmark-item-arrow">\u2794</span>
      `,l.addEventListener("click",c=>{c.stopPropagation(),t.querySelectorAll(".landmark-item").forEach(u=>u.classList.remove("active")),l.classList.add("active"),Zf(a,i)}),t.appendChild(l)})):e.style.display="none"}function Zf(i,e){MT(`Repere: ${i.name_it}`);let t=Ry.get(i.id),n=t?t.contact.clone():Ly(i,e),s=t?t.normal.clone():new C(0,1,0);D.activeLandmarkSubpart=i,D.activeLandmarkCoord=n,Wu(n,i.name_it);let r=document.getElementById("landmark-floating-tag");r&&(r.textContent=`\u{1F4CD} ${i.name_it}`,r.style.display="block"),document.getElementById("panel-title-it").textContent=i.name_it,document.getElementById("panel-title-la").textContent=i.name_la||"";let o=document.getElementById("bento-hero-card");o&&(o.style.backgroundColor=Vs[e.system||"skeletal"]||"#FFFFFF",o.style.color=e.system==="muscular"||e.system==="cardiovascular"||e.system==="nervous"?"#FFFFFF":"#141416");let a=i.description||D.structures[i.id]?.description||`${i.name_it} (${i.name_la}) \xE8 un elemento fondamentale di: ${e.meta?.name_it||e.id}.`;$u(a,i.name_it,e.system||"skeletal",e.meta?.region||"Corpo Umano"),ki(e,i.name_it),document.getElementById("inspection-panel")?.classList.add("open");let l=Math.max(.12,e.meta?.radius?e.meta.radius*.55:.2);Hs(n,l),We(`Indicato repere: ${i.name_it}`)}function Zu(){D.landmarkPointer&&(D.landmarkPointer.visible=!1),D.activeLandmarkCoord=null,D.activeLandmarkSubpart=null;let i=document.getElementById("landmark-floating-tag");i&&(i.style.display="none")}function MT(i){if(!Ct||!Rt||!sn)return;let e={desc:i,cameraPos:Rt.position.clone(),cameraTarget:sn.target.clone(),selectedStructId:D.selectedStructure?D.selectedStructure.id:null,activeLandmark:D.activeLandmarkSubpart?{...D.activeLandmarkSubpart}:null,activeLandmarkCoord:D.activeLandmarkCoord?D.activeLandmarkCoord.clone():null,hiddenMeshes:[]};Ct.traverse(t=>{t.isMesh&&!t.visible&&e.hiddenMeshes.push(t)}),D.historyStack.push(e),D.historyStack.length>25&&D.historyStack.shift()}function gy(){if(!D.historyStack||D.historyStack.length===0){We("Nessuna azione precedente da annullare");return}let i=D.historyStack.pop(),e=new Set(i.hiddenMeshes);if(Ct.traverse(t=>{t.isMesh&&(t.visible=!e.has(t))}),i.activeLandmark&&i.activeLandmarkCoord&&i.selectedStructId){if(D.structuresRegistry.get(i.selectedStructId)){D.activeLandmarkSubpart=i.activeLandmark,D.activeLandmarkCoord=i.activeLandmarkCoord,D.landmarkPointer&&(D.landmarkPointer.position.copy(i.activeLandmarkCoord),D.landmarkPointer.visible=!0);let n=document.getElementById("landmark-floating-tag");n&&(n.textContent=`\u{1F4CD} ${i.activeLandmark.name_it}`,n.style.display="block")}}else Zu();if(i.selectedStructId){let t=D.structuresRegistry.get(i.selectedStructId);t&&yr(t)}else ze&&ze.active?ze.clearSelection():zs();Hs(i.cameraTarget,i.cameraPos.distanceTo(i.cameraTarget),i.cameraPos),We(`Indietro: ${i.desc||"Ripristinato stato"}`)}var Ro=[];function _r(){let i=document.getElementById("leader-callouts-container");i&&(i.innerHTML="");let e=document.getElementById("landmarks-svg-overlay");e&&(e.innerHTML=""),Ro=[]}function ET(i){if(_r(),!i||!i.meshes||i.meshes.length===0||i.system==="muscular"||i.system!=="skeletal")return;let e=i.meshes[0];e.updateWorldMatrix(!0,!1),e.geometry.computeBoundingBox();let t=new Ge().copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),n=new C;t.getSize(n);let s=new C;t.getCenter(s);let r=window.LANDMARKS_EXACT||null,o=i.id.toLowerCase(),a=o.replace(/_/g," ").replace(/\.[a-z]$/i,"").trim(),l=o.endsWith(".l")||i.meta?.side==="left",c=null;if(r&&(c=r[o]||r[a+".r"]||r[a+".l"]||r[a],!c)){for(let f in r)if(o.includes(f)||f.includes(a)||a.includes("femur")&&f.includes("femur")||a.includes("rib")&&f.includes("rib")){c=r[f];break}}let u=[];if(c&&c.length>0)c.slice(0,8).forEach(f=>{let g=new C(f.contact[0],f.contact[1],f.contact[2]);if(l&&(g.x=-g.x),a.includes("rib")&&!o.includes("sixth rib")){let y=new C(l?.075:-.075,1.261,-.07);g.add(s.clone().sub(y))}let _=$f(g,e),m=_.contact,p=_.normal;p.lengthSq()<.001&&p.subVectors(m,s).normalize();let x=Math.max(.045,n.length()*.2),S=m.clone().add(p.clone().multiplyScalar(x));u.push({id:f.id,name_it:f.name_it||f.name,name_la:f.name_la||"",name_en:f.name_en||f.name,contact:m,anchor:S,normal:p})});else{let f=[],g=new Set;for(let _ in D.structures){if(_.toLowerCase()===i.id.toLowerCase()||_.toLowerCase()===a)continue;let m=D.structures[_],p=_.toLowerCase(),x=(m.name_it||"").toLowerCase();if(p.includes(a)||x.includes(a)){let y=m.name_it||_;!g.has(y)&&!p.endsWith(".l")&&!p.endsWith(".r")&&(g.add(y),f.push({id:_,name_it:m.name_it||_,name_la:m.name_la||"",description:m.description||""}))}}f.slice(0,6).forEach((_,m)=>{let p=Ly(_,i),x=$f(p,e),S=x.contact,y=x.normal;y.lengthSq()<.001&&y.subVectors(S,s).normalize();let b=(m%2===0?1:-1)*(.018*(m+1)),E=Math.max(.045,n.length()*.2),w=S.clone().add(y.clone().multiplyScalar(E)).add(new C(0,b,0));u.push({id:_.id,name_it:_.name_it,name_la:_.name_la,name_en:_.name_en,contact:S,anchor:w,normal:y})})}if(u.length===0)return;let h=document.getElementById("leader-callouts-container"),d=document.getElementById("landmarks-svg-overlay");u.forEach(f=>{let g=f.contact,_=f.anchor,m=f.normal,p=f.name_it||f.name,x=null,S=null;d&&(x=document.createElementNS("http://www.w3.org/2000/svg","polyline"),x.setAttribute("class","landmark-svg-line"),d.appendChild(x),S=document.createElementNS("http://www.w3.org/2000/svg","circle"),S.setAttribute("class","landmark-svg-pin"),S.setAttribute("r","4"),d.appendChild(S));let y=null;h&&(y=document.createElement("div"),y.className="leader-callout-pill",y.innerHTML=`<span>${p}</span>`,h.appendChild(y));let b=E=>{E.stopPropagation(),h?.querySelectorAll(".leader-callout-pill").forEach(v=>v.classList.remove("active")),d?.querySelectorAll(".landmark-svg-pin").forEach(v=>v.classList.remove("active")),y?.classList.add("active"),S?.classList.add("active"),Wu(g,p),document.getElementById("panel-title-it").textContent=f.name_it,document.getElementById("panel-title-la").textContent=f.name_la||"";let w=f.description||D.structures[f.id]?.description||`${p} (${f.name_la}) \xE8 un punto di repere fondamentale di: ${i.meta?.name_it||i.id}.`;$u(w,p,i.system||"skeletal",i.meta?.region||"Corpo Umano"),ki(i,p),document.getElementById("inspection-panel")?.classList.add("open"),Hs(g,Math.max(.12,n.length()*.45))};y?.addEventListener("click",b),S?.addEventListener("click",b),Ro.push({element:y,svgPin:S,svgLine:x,anchorPoint:_,surfacePoint:g,normal:m,subpart:f})}),ju=!0}var yy=new be,ku=!0,ju=!0,_y=new C,Fu=new C,Ou=new C,TT=new C(0,1,0);function By(){if(Ro.length===0||!ku&&!ju)return;let i=window.innerWidth*.5,e=window.innerHeight*.5,t=Rt.position;for(let n=0;n<Ro.length;n++){let s=Ro[n],r=s.surfacePoint,o=s.anchorPoint,a=s.normal||TT;if(_y.subVectors(t,r).normalize(),a.dot(_y)<.15){s.element&&s.element.style.opacity!=="0"&&(s.element.style.opacity="0",s.element.style.pointerEvents="none"),s.svgPin&&(s.svgPin.style.display="none"),s.svgLine&&(s.svgLine.style.display="none");continue}if(t.distanceTo(r)>1.35&&n>=4){s.element&&s.element.style.opacity!=="0"&&(s.element.style.opacity="0",s.element.style.pointerEvents="none"),s.svgPin&&(s.svgPin.style.display="none"),s.svgLine&&(s.svgLine.style.display="none");continue}if(Fu.copy(r).project(Rt),Ou.copy(o).project(Rt),Fu.z>1||Ou.z>1){s.element&&s.element.style.opacity!=="0"&&(s.element.style.opacity="0",s.element.style.pointerEvents="none"),s.svgPin&&(s.svgPin.style.display="none"),s.svgLine&&(s.svgLine.style.display="none");continue}let u=Fu.x*i+i,h=-(Fu.y*e)+e,d=Ou.x*i+i,f=-(Ou.y*e)+e,g=d>=u?1:-1,_=f>=h?1:-1,m=Math.min(Math.abs(d-u),Math.abs(f-h))*.65,p=u+g*m,x=h+_*m;s.svgLine&&(s.svgLine.setAttribute("points",`${u.toFixed(1)},${h.toFixed(1)} ${p.toFixed(1)},${x.toFixed(1)} ${d.toFixed(1)},${f.toFixed(1)}`),s.svgLine.style.display="block"),s.svgPin&&(s.svgPin.setAttribute("cx",u.toFixed(1)),s.svgPin.setAttribute("cy",h.toFixed(1)),s.svgPin.style.display="block"),s.element&&(s.element.style.transform=`translate3d(${d.toFixed(1)}px, ${f.toFixed(1)}px, 0) translateY(-50%)`,s.element.style.opacity!=="1"&&(s.element.style.opacity="1",s.element.style.pointerEvents="auto"))}}function xy(){if(!q.selectedStructure&&!q.selectedMesh){We("Seleziona prima una struttura per isolarla");return}let i=q.selectedStructure;if(q.isIsolated=!q.isIsolated,D.isolatedStructure=q.isIsolated?i:null,q.isIsolated){let n=document.getElementById("isolated-overlays-box");n&&(n.style.display="block")}else{q.isolatedOrgan=null,q.isolatedOrganMeshes=null;for(let s in D.isolatedOverlays)D.isolatedOverlays[s]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(s=>s.classList.remove("active"));let n=document.getElementById("isolated-overlays-box");n&&(n.style.display="none")}let e=document.getElementById("btn-action-isolate");if(e){e.classList.toggle("active",q.isIsolated);let n=i&&(i.system||i.meta?.system)||"skeletal";q.isIsolated?(e.style.backgroundColor=Vs[n]||"#3B82F6",e.style.color=n==="skeletal"||n==="joints"||n==="lymphatic"?"#111114":"#FFFFFF"):(e.style.backgroundColor="",e.style.color="")}q.isIsolated&&i?(xr(),ET(i)):_r(),Ht(),Mt(35);let t=D.currentLanguage==="en";We(q.isIsolated?t?`Isolated: ${i?.meta?.name_en||i?.id}`:`Isolato: ${i?.meta?.name_it||i?.id}`:"Isolamento disattivato")}function wT(){q.selectedStructure&&(q.selectedStructure.meshes.forEach(i=>D.hiddenMeshes.add(i)),We(`Nascosto: ${q.selectedStructure.meta?.name_it||q.selectedStructure.id}`),zs())}function AT(){if(!q.selectedStructure&&!q.selectedMesh){We("Seleziona prima una struttura per la modalit\xE0 Ghost");return}q.isStructureGhost=!q.isStructureGhost,D.isGhostMode=q.isStructureGhost;let i=document.getElementById("btn-action-ghost");if(i){i.classList.toggle("active",q.isStructureGhost);let e=q.selectedStructure,t=e&&(e.system||e.meta?.system)||"skeletal";q.isStructureGhost?(i.style.backgroundColor=Vs[t]||"#3B82F6",i.style.color=t==="skeletal"||t==="joints"||t==="lymphatic"?"#111114":"#FFFFFF"):(i.style.backgroundColor="",i.style.color="")}Ht(),We(q.isStructureGhost?"Modalit\xE0 Ghost: resto della scena trasparente (14%)":"Modalit\xE0 Ghost disattivata")}function vy(i){let e=i.material.transparent&&i.material.opacity<.5;Gu(i,e?1:.2)}function xr(){if(!D.selectedStructure||D.selectedStructure.meshes.length===0)return;let i=new Ge;D.selectedStructure.meshes.forEach(s=>i.expandByObject(s));let e=new C;i.getCenter(e);let t=i.getSize(new C),n=Math.max(t.x,t.y,t.z);Hs(e,Math.max(n*2.5,.4))}function CT(){D.originInsertionViewActive=!D.originInsertionViewActive,document.getElementById("btn-origin-insertion-mode")?.classList.toggle("active",D.originInsertionViewActive),D.originInsertionViewActive?D.selectedStructure&&D.selectedStructure.system==="muscular"?qu(D.selectedStructure):(Rn.skeletal.visible=!0,Rn.joints.visible=!0,Rn.insertions.visible=!0,Rn.insertions.traverse(e=>{e.isMesh&&(e.visible=!0)}),Dy("muscular",.25),We("Tocca un muscolo per isolarlo sullo scheletro con Origini e Inserzioni!",3500)):(Wa(),We("Visualizzazione standard"))}function Ku(i){let e=new C(0,1.1,0),t=new C;switch(i){case"anterior":t.set(0,1.1,2.3);break;case"posterior":t.set(0,1.1,-2.3);break;case"lateral-r":t.set(2.3,1.1,0);break;case"lateral-l":t.set(-2.3,1.1,0);break;case"superior":t.set(0,2.8,.4);break;default:t.set(0,1.1,2.3),Wa();break}Hs(e,t.distanceTo(e),t)}function jf(i){if(D.currentRegion=i,i==="all"){Ku("anterior");return}let t={Head:new C(0,1.62,0),Neck:new C(0,1.42,0),Thorax:new C(0,1.2,0),Abdomen:new C(0,1,0),Pelvis:new C(0,.85,0),"Upper Limb":new C(.35,1.18,0),"Lower Limb":new C(.15,.45,0)}[i]||new C(0,1.1,0),n=i==="Head"||i==="Neck"?.65:i==="Thorax"||i==="Abdomen"||i==="Pelvis"?.9:1.4,s={Head:"Testa e Collo",Neck:"Collo",Thorax:"Torace",Abdomen:"Addome e Pelvi",Pelvis:"Pelvi","Upper Limb":"Arto Superiore","Lower Limb":"Arto Inferiore"},r=t.clone().add(new C(0,.1,n));Hs(t,n,r),We(`Regione: ${s[i]||i}`)}function Hs(i,e=1,t=null){let n=Rt.position.clone(),s=sn.target.clone(),r;if(t)r=t;else{let c=Rt.position.clone().sub(sn.target).normalize();r=i.clone().add(c.multiplyScalar(e))}let o=600,a=performance.now();ep=!0,Mt(60);function l(c){let u=c-a,h=Math.min(u/o,1),d=1-Math.pow(1-h,3);Rt.position.lerpVectors(n,r,d),sn.target.lerpVectors(s,i,d),sn.update(),Mt(5),h<1?requestAnimationFrame(l):(ep=!1,Mt(15))}requestAnimationFrame(l)}function Wa(){q.systemStates.skeletal="100%",q.systemStates.muscular="100%",q.systemStates.cardiovascular="100%",q.systemStates.nervous="100%",q.systemStates.visceral="100%",Fi.skeletal=0,Fi.joints=0,Fi.muscular=0,Fi.cardiovascular=0,Fi.nervous=0,Fi.visceral=0,Fi.lymphatic=0;for(let f in D.systems)D.systems[f]&&(D.systems[f].visible=f!=="fascia"&&f!=="insertions"&&f!=="lymphatic",D.systems[f].opacity=1);document.querySelectorAll("#quick-systems-dock .bento-dock-btn").forEach(f=>{let g=f.getAttribute("data-sys");if(!g)return;f.classList.remove("state-ghost","state-hidden"),f.classList.add("state-100");let _=f.querySelector(".dock-state-badge");_&&(_.textContent=gr.has(g)?"ON":"...")}),D.hiddenMeshes.clear(),q.showFascia=!1,q.showOriginsInsertions=!1,q.showLymphatic=!1,D.toggles.fascia=!1,D.toggles.originsInsertions=!1,D.toggles.lymphatic=!1,D.originInsertionViewActive=!1;let i=document.getElementById("btn-quick-toggle-fascia");if(i){i.classList.remove("active");let f=i.querySelector(".toggle-state");f&&(f.textContent="OFF")}let e=document.getElementById("btn-quick-toggle-oi");if(e){e.classList.remove("active");let f=e.querySelector(".toggle-state");f&&(f.textContent="OFF")}let t=document.getElementById("btn-quick-toggle-lymphatic");if(t){t.classList.remove("active");let f=t.querySelector(".toggle-state");f&&(f.textContent="OFF")}let n=document.getElementById("btn-drawer-toggle-fascia");if(n){n.classList.remove("active");let f=n.querySelector(".toggle-status");f&&(f.textContent="Nascoste (OFF)")}let s=document.getElementById("btn-drawer-toggle-oi");if(s){s.classList.remove("active");let f=s.querySelector(".toggle-status");f&&(f.textContent="Nascoste (OFF)")}let r=document.getElementById("btn-drawer-toggle-lymphatic");if(r){r.classList.remove("active");let f=r.querySelector(".toggle-status");f&&(f.textContent="Nascosto (OFF)")}document.getElementById("btn-origin-insertion-mode")?.classList.remove("active"),q.isMuscleOIMode=!1,q.targetMuscleStruct=null,q.targetMuscleMeshes=null,q.currentOriginObjNames=null,q.currentInsertionObjNames=null,q.isIsolated=!1,q.isStructureGhost=!1,q.selectedMesh=null,q.selectedStructure=null,q.isolatedOrgan=null,q.isolatedOrganMeshes=null,D.isolatedStructure=null,D.isGhostMode=!1;for(let f in D.isolatedOverlays)D.isolatedOverlays[f]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(f=>f.classList.remove("active"));let o=document.getElementById("organ-isolation-box");o&&(o.style.display="none");let a=document.getElementById("isolated-overlays-box");a&&(a.style.display="none");let l=document.getElementById("btn-exit-muscle-insertions");l&&(l.style.display="none"),_r(),Zu(),Wu(null),D.selectedMeshClones.forEach((f,g)=>{let _=D.meshSharedBaseMaterial.get(g);_&&(g.material=_),f.dispose()}),D.selectedMeshClones.clear(),document.getElementById("inspection-panel")?.classList.remove("open"),document.body.classList.remove("panel-open"),ki(null),Xa(null);let c=document.getElementById("btn-action-isolate");c&&(c.classList.remove("active"),c.style.backgroundColor="",c.style.color="");let u=document.getElementById("btn-action-ghost");u&&(u.classList.remove("active"),u.style.backgroundColor="",u.style.color=""),q.currentLayer=6,D.currentLayer=6;let h=document.getElementById("layer-step-num"),d=document.getElementById("layer-step-name");h&&(h.textContent="Strato 6/6"),d&&(d.textContent=Sy[6]?.name||"Tutto"),document.querySelectorAll(".layer-card").forEach(f=>{let g=parseInt(f.getAttribute("data-level"),10);f.classList.toggle("active",g===6)}),Iy(),document.querySelectorAll(".cam-btn").forEach(f=>f.classList.remove("active")),document.querySelector('.cam-btn[data-cam="anterior"]')?.classList.add("active"),Ku("anterior"),Ht(),Yu(),Mt(35),We("Visualizzazione anatomica ripristinata (Reset 100%)")}function Dy(i,e){let t=Rn[i];t&&t.traverse(n=>{n.isMesh&&Gu(n,e)})}function Gu(i,e){i.material&&(e>=.99?(i.material.transparent=!1,i.material.opacity=1):(i.material.transparent=!0,i.material.opacity=e))}function IT(){let i=document.getElementById("global-search-input"),e=document.getElementById("search-results-dropdown"),t=document.getElementById("search-clear-btn");if(!i||!e)return;let n=null;i.addEventListener("input",()=>{clearTimeout(n);let s=i.value.trim().toLowerCase();if(t&&(t.style.display=s?"block":"none"),s.length<2){e.style.display="none";return}n=setTimeout(()=>{LT(s)},120)}),t?.addEventListener("click",()=>{i.value="",t.style.display="none",e.style.display="none"}),document.addEventListener("pointerdown",s=>{!s.target.closest(".search-container")&&!s.target.closest(".search-container-center")&&(e.style.display="none")})}var RT=["femur","tibia","fibula","patella","humerus","radius","ulna","clavicle","scapula","sternum","rib","vertebra","sacrum","coccyx","pelvis","ilium","ischium","pubis","calcaneus","talus","mandible","maxilla","frontal","parietal","temporal","occipital","sphenoid","ethmoid","zygomatic","nasal","lacrimal","hyoid","biceps","triceps","deltoid","pectoralis","rectus","trapezius","latissimus","gluteus","gastrocnemius","soleus","quadriceps","heart","aorta","caval","carotid","jugular","pulmonary","brain","cerebellum","spinal cord","optic","sciatic","vagus","liver","stomach","lung","kidney","spleen","pancreas","bladder","colon","femore","omero","costa","scapola","clavicola","mandibola","rotula","bacino"];function Gf(i){if(!i)return null;let e=i.replace(/\.[a-z]$/i,"").toLowerCase();for(let t of RT)if(e.includes(t))return t;return null}function PT(i,e,t,n,s){let r=document.getElementById("inspection-panel");if(!r)return;document.getElementById("panel-title-it").textContent=i,document.getElementById("panel-title-la").textContent=e||"",document.getElementById("panel-badge-system").textContent=D.systems[t]?.label||t,document.getElementById("panel-badge-region").textContent=n||"Corpo Umano";let o=document.getElementById("bento-hero-card");o&&(o.style.backgroundColor=Vs[t]||"#FFFFFF",o.style.color=t==="muscular"||t==="cardiovascular"||t==="nervous"?"#FFFFFF":"#141416");let a=document.getElementById("muscle-attachment-card");a&&(a.style.display="none");let l=document.getElementById("landmarks-card");l&&(l.style.display="none");let c=document.getElementById("hollow-organ-controls");c&&(c.style.display="none");let u=s||`Struttura anatomica: ${i}. Appartiene al sistema ${D.systems[t]?.label||t} nel distretto di ${n||"Corpo Umano"}.`;$u(u,i,t,n||"Corpo Umano");let h=document.getElementById("panel-wiki-card");h&&pr(h,{nameIt:i,nameLa:e||"",nameEn:e||i,contextHint:"anatomia"}),ki({id:i,system:t,meta:{name_it:i,region:n||"Corpo Umano"}}),r.classList.add("open"),document.body.classList.add("panel-open")}function Kf(i,e){if(!e)return!1;if(e.system==="insertions")return!0;let t=(i||"").toLowerCase(),n=(e.name_it||"").toLowerCase(),s=(e.name_en||"").toLowerCase(),r=(e.category||"").toLowerCase();if(r.includes("origin")||r.includes("insertion")||t.includes(".or")||t.includes(".ol")||t.includes(".ir")||t.includes(".il")||t.includes(".er")||t.includes(".el")||n.includes("origine del muscolo")||n.includes("inserzione del muscolo")||n.startsWith("origine ")||n.startsWith("inserzione ")||s.includes("origin of")||s.includes("insertion of"))return!0;let o=D.structuresRegistry.get(i);return!!(o&&o.meshes&&o.meshes.some(a=>a.userData?.isOriginInsertion))}function LT(i){let e=document.getElementById("search-results-dropdown"),t=i.trim().toLowerCase();if(t.length<1){e.style.display="none";return}let n=[];za.forEach(o=>{`${o.name_it} ${o.name_la} ${o.type}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_SUTURE:${o.id}`,name_it:o.name_it,name_la:o.name_la,system:"skull_suture",region:"Studio Cranio",sutureId:o.id,sutureType:o.type},score:o.name_it.toLowerCase().startsWith(t)?145:132,isOI:!1})}),Va.forEach(o=>{`${o.name_it} ${o.subtitle}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_POINT:${o.id}`,name_it:o.name_it,name_la:o.subtitle,system:"skull_point",region:"Studio Cranio",pointId:o.id},score:o.name_it.toLowerCase().startsWith(t)?142:128,isOI:!1})});for(let o in D.structures){let a=D.structures[o],l=(a.name_it||"").toLowerCase(),c=(a.name_la||"").toLowerCase(),u=(a.name_en||"").toLowerCase(),h=o.toLowerCase(),d=0;if(l===t?d=100:l.startsWith(t)?d=80:l.includes(" "+t)?d=70:l.includes(t)?d=50:c===t?d=45:c.startsWith(t)?d=40:c.includes(t)?d=30:h.includes(t)?d=25:u.includes(t)&&(d=20),d>0){let f=Kf(o,a);(D.structuresRegistry.has(o)||D.structuresRegistry.has(o.replace(/\.[a-z]$/i,"")))&&(d+=10),(a.isLandmark||a.contact)&&(d+=5),f?d-=55:d+=30,n.push({item:a,score:d,isOI:f})}}n.sort((o,a)=>a.score-o.score);let s=new Set,r=[];for(let o of n){let a=o.item,l=a.name_it||a.name;if(!s.has(l)&&(s.add(l),r.push(a),r.length>=45))break}if(r.length===0){e.innerHTML=`<div class="search-item" style="color:rgba(255,255,255,0.5)">Nessuna struttura trovata per "${i}"</div>`,e.style.display="block";return}e.innerHTML=r.map(o=>{let a=D.structuresRegistry.has(o.name)||D.structuresRegistry.has(o.name.replace(/\.[a-z]$/i,"")),l=o.isLandmark||!!o.contact,c=Kf(o.name,o),u="";o.system==="skull_suture"?u='<span class="badge" style="background:rgba(245,158,11,0.22); color:#FBBF24; font-size:10px; border:1px solid rgba(245,158,11,0.45); font-weight:700;">Sutura Cranio</span>':o.system==="skull_point"?u='<span class="badge" style="background:rgba(245,158,11,0.22); color:#FDE68A; font-size:10px; border:1px solid rgba(245,158,11,0.45); font-weight:700;">Punto Cranico</span>':c?u='<span class="badge badge-oi" style="background:rgba(239,68,68,0.22); color:#F87171; font-size:10px; border:1px solid rgba(239,68,68,0.45); font-weight:700;">[Origine/Inserzione]</span>':a?u='<span class="badge" style="background:rgba(0,229,255,0.18); color:#00e5ff; font-size:10px; border:1px solid rgba(0,229,255,0.35);">3D</span>':l&&(u='<span class="badge" style="background:rgba(255,215,0,0.18); color:#ffd700; font-size:10px; border:1px solid rgba(255,215,0,0.35);">Repere 3D</span>');let h=o.system==="skull_suture"?o.sutureType||"Sutura":o.system==="skull_point"?"Craniometria":c?"Origini / Inserzioni":D.systems[o.system]?.label||o.system;return`
      <div class="search-item ${c?"is-oi-result":""}" data-canonical="${o.name}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div class="search-item-it">${o.name_it||o.name}</div>
          ${u}
        </div>
        <div class="search-item-la">${o.name_la||o.name_en||""}</div>
        <div class="search-item-meta">
          <span class="badge badge-system">${h}</span>
          <span class="badge badge-region">${o.region||"Corpo Umano"}</span>
        </div>
      </div>
    `}).join(""),e.querySelectorAll(".search-item").forEach(o=>{let a=l=>{l.preventDefault(),l.stopPropagation();let c=o.getAttribute("data-canonical");e.style.display="none";let u=document.getElementById("global-search-input");u&&u.blur(),Ny(c)};o.addEventListener("pointerdown",a),o.addEventListener("click",a)}),e.style.display="block"}function Ny(i){if(!i)return;if(i.startsWith("SKULL_SUTURE:")){let o=i.slice(13);ze&&(ze.enter(),ze.setTab("sutures"),ze.selectSuture(o));return}if(i.startsWith("SKULL_POINT:")){let o=i.slice(12);ze&&(ze.enter(),ze.setTab("points"),ze.selectCraniometricPoint(o));return}if(ze&&ze.active){let o=mr.find(a=>a.meshes.includes(i));if(o){ze.setTab("bones"),ze.selectBone(o.id);return}ze.exit()}let e=i.trim().toLowerCase(),t=D.structures[i]||{};if(t.isLandmark||t.parentBone){let o=(t.parentBone||"").toLowerCase().replace(/_/g," ").trim(),a=null,l=e.includes("sinistr")||e.endsWith(".l")||t.name_it&&t.name_it.toLowerCase().includes("sinistr"),c=e.includes("destr")||e.endsWith(".r")||t.name_it&&t.name_it.toLowerCase().includes("destr");for(let[u,h]of D.structuresRegistry.entries()){let d=u.toLowerCase().replace(/_/g," "),f=(h.meta?.name_it||"").toLowerCase();if(d.includes(o)||o.includes(d.replace(/\.[lr]$/i,""))||o.includes("femur")&&d.includes("femur")||o.includes("tibia")&&d.includes("tibia")||o.includes("fibula")&&d.includes("fibula")||o.includes("humerus")&&d.includes("humerus")||o.includes("radius")&&d.includes("radius")||o.includes("ulna")&&d.includes("ulna")||o.includes("scapula")&&d.includes("scapula")||o.includes("clavicle")&&d.includes("clavicle")||o.includes("rib")&&d.includes("rib")||o.includes("hip")&&(d.includes("hip")||d.includes("pelvis")||d.includes("ilium")||d.includes("ischium")||d.includes("pubis"))||o.includes("mandible")&&d.includes("mandible")||o.includes("atlas")&&d.includes("atlas")||o.includes("occipital")&&d.includes("occipital")||o.includes("temporal")&&d.includes("temporal")||o.includes("sphenoid")&&d.includes("sphenoid")||o.includes("parietal")&&d.includes("parietal")||o.includes("frontal")&&d.includes("frontal"))if(l&&(d.endsWith(".l")||h.meta?.side==="left")){a=h;break}else if(c&&(d.endsWith(".r")||h.meta?.side==="right")){a=h;break}else a||(a=h)}if(a){D.systems.skeletal.visible=!0,Rn.skeletal&&(Rn.skeletal.visible=!0);let u=document.querySelector('#quick-systems-dock .system-pill[data-sys="skeletal"]');u&&(u.classList.remove("inactive"),u.classList.add("active")),a.meshes.forEach(h=>h.visible=!0),yr(a,t.name_it||i,t.description),Zf({id:i,name:t.base||t.name||i,name_it:t.name_it||i,name_la:t.name_la||t.name_en||"",description:t.description||"",contact:t.contact,anchor:t.anchor},a),We(`Indicato repere 3D: ${t.name_it||i}`);return}}let n=D.structuresRegistry.get(i);if(!n){let o=i.replace(/\.[a-z]$/i,"");n=D.structuresRegistry.get(o)||D.structuresRegistry.get(o+".r")||D.structuresRegistry.get(o+".l")}if(!n&&D.structureLookup.has(e)){let o=D.structureLookup.get(e);n=D.structuresRegistry.get(o)}if(!n)for(let[o,a]of D.structuresRegistry.entries()){let l=o.toLowerCase(),c=(a.meta?.name_it||"").toLowerCase(),u=(a.meta?.name_la||"").toLowerCase();if(l===e||c===e||u===e||l.includes(e)||c.includes(e)||u.includes(e)){n=a;break}}let s=null,r=null;if(!n){let o=Gf(i)||Gf(t.name_it)||Gf(t.name_la);if(o){for(let[a,l]of D.structuresRegistry.entries())if(a.toLowerCase().includes(o)){n=l,s=t.name_it||i,r=t.description||`Punto di repere / componente di: ${l.meta?.name_it||l.id}.`;break}}}if(n&&n.meshes.length>0){if(Kf(n.id,n.meta)){q.showOriginsInsertions=!0,D.toggles.originsInsertions=!0;let a=document.getElementById("btn-quick-toggle-oi");if(a){a.classList.add("active");let l=a.querySelector(".toggle-state");l&&(l.textContent="ON")}}else if(n.system==="fascia"||n.meta&&n.meta.isFascia){q.showFascia=!0,D.toggles.fascia=!0;let a=document.getElementById("btn-quick-toggle-fascia");if(a){a.classList.add("active");let l=a.querySelector(".toggle-state");l&&(l.textContent="ON")}}else if(n.system==="lymphatic"||n.meta&&n.meta.system==="lymphatic"){q.showLymphatic=!0,D.toggles.lymphatic=!0;let a=document.getElementById("btn-quick-toggle-lymphatic");if(a){a.classList.add("active");let l=a.querySelector(".toggle-state");l&&(l.textContent="ON")}}else{let a=n.system||n.meta?.system;if(a&&q.systemStates[a]==="OFF"){q.systemStates[a]="100%",Fi[a]=0;let l=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${a}"]`);if(l){l.classList.remove("state-hidden","state-ghost"),l.classList.add("state-100");let c=l.querySelector(".dock-state-badge");c&&(c.textContent="100%")}}}D.originInsertionViewActive&&n.system==="muscular"?qu(n):(yr(n,s,r),i!==n.id&&(s||t.name_it)?Zf({id:i,name_it:t.name_it||i,name_la:t.name_la||t.name_en||"",description:t.description||"",contact:t.contact,anchor:t.anchor},n):xr()),We(s?`Indicato con freccia: ${s}`:`Evidenziato: ${n.meta?.name_it||n.id}`);return}PT(t.name_it||i,t.name_la||t.name_en||"",t.system||"skeletal",t.region||"Corpo Umano",t.description),We(`Scheda teorica: ${t.name_it||i}`)}function BT(){let i=document.getElementById("catalog-list");if(!i)return;let e=Object.values(D.structures).slice(0,100);i.innerHTML=e.map(t=>`
    <div class="search-item" data-canonical="${t.name}">
      <div class="search-item-it">${t.name_it}</div>
      <div class="search-item-la">${t.name_la}</div>
    </div>
  `).join(""),i.querySelectorAll(".search-item").forEach(t=>{let n=s=>{s.preventDefault();let r=t.getAttribute("data-canonical");Ny(r)};t.addEventListener("pointerdown",n),t.addEventListener("click",n)})}var Wf=performance.now(),Xf=0,ks=null,zu=!0,Jf=12,Vu=0,Qf=!1,ep=!1,ri=localStorage.getItem("vesalio_eco_mode")==="1",tp=ri?30:60,Fy=1e3/tp,by=0;function Mt(i=20){Vu=0,Jf<i&&(Jf=i),zu=!0,Qf=!1}function DT(){let i=document.getElementById("perf-hud");i&&(ri&&i.classList.add("eco-active"),i.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),ri=!ri,tp=ri?30:60,Fy=1e3/tp,localStorage.setItem("vesalio_eco_mode",ri?"1":"0"),i.classList.toggle("eco-active",ri),Mt(30),We(ri?"\u{1F331} Risparmio Energetico Attivato (30 FPS, Minimo Consumo Batteria)":"\u26A1 Prestazioni Elevate Attivate (60 FPS, Massima Fluidit\xE0)",3e3)}))}function NT(i){if(Xf++,i-Wf>=500){if(ks||(ks=document.getElementById("perf-hud")),ks&&cn&&cn.info){let e=Math.round(Xf*1e3/(i-Wf)),t=cn.info.render.calls,n=cn.info.render.triangles,s=n>=1e6?`${(n/1e6).toFixed(1)}M`:n>=1e3?`${Math.round(n/1e3)}k`:n;ks.innerHTML=`FPS: ${e} | Calls: ${t} | Triangoli: ${s} | ${ri?"\u{1F331} Eco 30":"\u26A1 60FPS"}`}Xf=0,Wf=i}}function Oy(i){if(requestAnimationFrame(Oy),Qf&&!zu)return;let e=i||performance.now();if(e-by<Fy-1)return;by=e;let n=sn.update();ku=!Rt.matrixWorld.equals(yy),ku&&yy.copy(Rt.matrixWorld),n||ku||ep||zu?(Vu=0,zu=!1):Vu++,D.activeLandmarkCoord&&bT(),ze&&ze.active&&ze.updateFloatingTags(),By(),ju=!1,cn.render(Ct,Rt),NT(e),Vu>Jf&&(Qf=!0,ks||(ks=document.getElementById("perf-hud")),ks&&(ks.innerHTML=`<span style="color:#10B981;font-weight:700;">\u26A1 GPU a Riposo (0 FPS)</span> | ${ri?"Eco 30":"60 FPS"} | Clicca per Eco`))}var Uy="vesalio_tutorial_seen_v1",Ui=0;function Hu(){let i=document.querySelectorAll("#onboarding-modal .onboarding-slide"),e=document.querySelectorAll("#onboarding-dots .dot"),t=i.length;i.forEach((a,l)=>a.classList.toggle("active",l===Ui)),e.forEach((a,l)=>a.classList.toggle("active",l===Ui));let n=document.getElementById("btn-tutorial-prev"),s=document.getElementById("btn-tutorial-next"),r=document.getElementById("btn-tutorial-go-skull");n&&(n.style.display=Ui>0?"inline-flex":"none");let o=Ui>=t-1;s&&(s.textContent=o?"Inizia ad Esplorare":"Avanti"),r&&(r.style.display=o?"inline-flex":"none")}function ky(){let i=document.getElementById("onboarding-modal");i&&(Ui=0,Hu(),i.style.display="flex")}function Ga(i=!0){let e=document.getElementById("onboarding-modal");if(e&&(e.style.display="none"),i)try{localStorage.setItem(Uy,"1")}catch{}}function FT(){let i=!1;try{i=localStorage.getItem(Uy)==="1"}catch{}i||ky()}function OT(){let i=document.getElementById("onboarding-modal");i&&(document.getElementById("btn-open-tutorial")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),ky()}),document.getElementById("btn-tutorial-skip")?.addEventListener("click",()=>{Ga(!0)}),document.getElementById("btn-tutorial-prev")?.addEventListener("click",()=>{Ui>0&&(Ui--,Hu())}),document.getElementById("btn-tutorial-next")?.addEventListener("click",()=>{let e=document.querySelectorAll("#onboarding-modal .onboarding-slide").length;Ui<e-1?(Ui++,Hu()):Ga(!0)}),document.getElementById("btn-tutorial-go-skull")?.addEventListener("click",()=>{Ga(!0),ze?.enter()}),document.querySelectorAll("#onboarding-dots .dot").forEach(e=>{e.addEventListener("click",()=>{Ui=parseInt(e.getAttribute("data-dot"),10)||0,Hu()})}),i.addEventListener("click",e=>{e.target===i&&Ga(!0)}))}tT().then(()=>{Oy()})});UT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
