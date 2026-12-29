(()=>{var Me=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var h_=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function f_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function p_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Km(){let s=Wr("canvas");return s.style.display="block",s}function qa(...s){let e="THREE."+s.shift();Xr?Xr("log",e,...s):console.log(e,...s)}function Jm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function we(...s){s=Jm(s);let e="THREE."+s.shift();if(Xr)Xr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Fe(...s){s=Jm(s);let e="THREE."+s.shift();if(Xr)Xr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Qs(...s){let e=s.join(" ");e in Pp||(Pp[e]=!0,we(...s))}function Qm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function hi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Ue(s,e,t){return Math.max(e,Math.min(t,s))}function Eh(s,e){return(s%e+e)%e}function m_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function g_(s,e,t){return s!==e?(t-s)/(e-s):0}function Wa(s,e,t){return(1-t)*s+t*e}function y_(s,e,t,n){return Wa(s,e,1-Math.exp(-t*n))}function __(s,e=1){return e-Math.abs(Eh(s,e*2)-e)}function x_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function v_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function b_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function S_(s,e){return s+Math.random()*(e-s)}function M_(s){return s*(.5-Math.random())}function E_(s){s!==void 0&&(Lp=s);let e=Lp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T_(s){return s*zr}function w_(s){return s*sr}function A_(s){return(s&s-1)===0&&s!==0}function I_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function C_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function R_(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*d,l*h,o*c);break;case"YZY":s.set(l*h,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*h,o*u,o*c);break;case"XZX":s.set(o*u,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*u,o*c);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function di(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function P_(){let s={enabled:!0,workingColorSpace:In,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(i.r=Vr(i.r),i.g=Vr(i.g),i.b=Vr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?Xa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[In]:{primaries:e,whitePoint:n,transfer:Xa,toXYZ:Np,fromXYZ:Dp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:Np,fromXYZ:Dp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),s}function Yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function md(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}function _d(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function wd(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$s.fromArray(s,r);let o=i.x*Math.abs($s.x)+i.y*Math.abs($s.y)+i.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),u=n.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function X_(s,e,t,n,i,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===vn,o),l===null)return null;gl.copy(o),gl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(gl);return c<t.near||c>t.far?null:{distance:c,point:gl.clone(),object:s}}function yl(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,hl),s.getVertexPosition(l,fl),s.getVertexPosition(c,pl);let u=X_(s,e,t,n,hl,fl,pl,qp);if(u){let d=new I;Qt.getBarycoord(qp,hl,fl,pl,d),i&&(u.uv=Qt.getInterpolatedAttribute(i,o,l,c,d,new be)),r&&(u.uv1=Qt.getInterpolatedAttribute(r,o,l,c,d,new be)),a&&(u.normal=Qt.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Qt.getNormal(hl,fl,pl,h.normal),u.face=h,u.barycoord=d}return u}function Fd(s,e){return s-e}function J_(s,e){return s.z-e.z}function Q_(s,e){return e.z-s.z}function sx(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Ks(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}function El(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(jl.fromBufferAttribute(o,i),Zl.fromBufferAttribute(o,r),t.distanceSqToSegment(jl,Zl,Ud,im)>n)return;Ud.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ud);if(!(c<e.near||c>e.far))return{distance:c,point:im.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}function om(s,e,t,n,i,r,a){let o=Zd.distanceSqToPoint(s);if(o<t){let l=new I;Zd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function lr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(lm(i))i.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(lm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Sn(s){let e={};for(let t=0;t<s.length;t++){let n=lr(s[t]);for(let i in n)e[i]=n[i]}return e}function lm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function rx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Th(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}function Rl(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function lx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function cm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function cx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function ux(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return Ts;case"color":return ro;case"quaternion":return ns;case"bool":case"boolean":return es;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function dx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ux(s.type);if(s.times===void 0){let t=[],n=[];cx(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function um(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function gm(s,e){return s.distance-e.distance}function nh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)nh(r[a],e,t,!0)}}function Ih(s,e,t,n){let i=Sx(n);switch(t){case vh:return s*e;case gc:return s*e/i.components*i.byteLength;case bo:return s*e/i.components*i.byteLength;case Ps:return s*e*2/i.components*i.byteLength;case yc:return s*e*2/i.components*i.byteLength;case bh:return s*e*3/i.components*i.byteLength;case An:return s*e*4/i.components*i.byteLength;case _c:return s*e*4/i.components*i.byteLength;case So:case Mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Eo:case To:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vc:case Sc:return Math.max(s,16)*Math.max(e,8)/4;case xc:case bc:return Math.max(s,8)*Math.max(e,8)/2;case Mc:case Ec:case wc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tc:case wo:case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Wc:case Xc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case qc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ao:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sx(s){switch(s){case On:case gh:return{byteLength:1,components:1};case ia:case yh:case Li:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case ii:case fc:case wn:return{byteLength:4,components:1};case _h:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Is,gi,_m,sh,xm,_o,vm,ta,vn,hn,Ht,Pi,er,rh,ah,oh,bm,vs,Sm,Mm,Em,Tm,wm,Am,Im,Cm,Dl,Fl,Rm,Pm,Lm,Bm,Nm,Dm,Fm,Om,Um,Ol,Ul,kl,tr,zl,Vl,Hl,Gl,lh,km,zm,yi,ch,uh,dh,xo,hh,fh,ph,Gd,Vm,mh,Cs,ar,uc,dc,vo,Wn,ei,Hr,zt,hc,or,Vt,na,_i,On,gh,yh,ia,fc,ii,wn,Li,pc,mc,sa,_h,xh,vh,bh,An,wi,Rs,gc,bo,Ps,yc,_c,So,Mo,Eo,To,xc,vc,bc,Sc,Mc,Ec,Tc,wc,Ac,wo,Ic,Cc,Rc,Pc,Lc,Bc,Nc,Dc,Fc,Oc,Uc,kc,zc,Vc,Hc,Gc,Wc,Xc,qc,$c,Ao,Yc,nr,ir,Nl,Wd,Xd,qd,$d,Hm,Sh,Io,ra,Gm,jc,Wm,rs,Jt,In,Xa,rt,Js,Yd,Xm,qm,$m,Zc,Ym,jm,Kc,Zm,Wl,Mh,ti,Gr,Pp,Xr,eg,fi,yn,Lp,zr,sr,Co,be,bn,I,fd,Bp,ke,pd,Np,Dp,qe,Er,Xl,L_,qr,B_,gd,tn,ut,ql,Xn,$a,$l,Se,Tr,li,N_,D_,ps,nl,Hn,Fp,Op,Zi,$r,F_,Up,wr,Hi,il,Da,O_,U_,kp,zp,Vp,Hp,k_,Ar,yd,At,Tn,z_,Yr,tg,ms,sl,_e,_n,Ya,ci,Gi,xd,Wi,Ir,Cr,Gp,vd,bd,Sd,Md,Ed,Td,Qt,He,Xi,ui,rl,Rr,Pr,Lr,gs,ys,qs,Fa,al,ol,$s,$t,ll,V_,ct,ja,Za,en,H_,Oa,Ad,jt,G_,Qn,Id,Br,Gn,Ua,ln,Tt,jr,En,Zr,W_,Nn,qi,Cd,cl,_s,Rd,ul,Pd,ni,qn,Wp,Ys,dl,Xp,hl,fl,pl,Ld,ml,qp,gl,_t,ka,$p,Yp,q_,jp,_l,Bd,Zp,Nd,Ka,Kr,ji,Kp,$_,Ja,bs,Nr,Jp,xl,Qp,Y_,za,Va,Qa,Dd,j_,Z_,cn,js,K_,vl,Ki,em,Yl,jd,Bn,ex,tx,nx,bl,Zs,Ha,tm,ix,Od,xn,Sl,eo,Ss,jl,Zl,nm,Ga,Ml,Ud,im,Ai,sm,rm,Ii,Ms,Ji,am,Zd,Tl,wl,pi,to,Es,Qi,Kl,no,Jr,Al,Il,kd,Cl,io,rr,so,ng,ax,ox,$n,Jl,Dt,Dn,Ql,ec,Ci,tc,nc,ic,sc,Fn,es,ro,ts,rc,ns,is,Ts,ao,Ti,ac,ig,Ri,$i,Kd,Qr,Dr,oc,oo,ws,lo,zd,dm,hm,co,Pl,Ll,Ei,uo,xs,fm,pm,Yt,Jd,ho,Qd,fo,As,eh,mi,po,ss,Vd,mo,Fr,Or,lc,cc,wh,hx,Ah,fx,px,mx,gx,yx,_x,xx,th,yt,lw,mm,go,ea,ih,ym,Bl,Ur,kr,Hd,vx,bx,Cn,yo,Ch=Me(()=>{Is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_m=0,sh=1,xm=2,_o=1,vm=2,ta=3,vn=0,hn=1,Ht=2,Pi=0,er=1,rh=2,ah=3,oh=4,bm=5,vs=100,Sm=101,Mm=102,Em=103,Tm=104,wm=200,Am=201,Im=202,Cm=203,Dl=204,Fl=205,Rm=206,Pm=207,Lm=208,Bm=209,Nm=210,Dm=211,Fm=212,Om=213,Um=214,Ol=0,Ul=1,kl=2,tr=3,zl=4,Vl=5,Hl=6,Gl=7,lh=0,km=1,zm=2,yi=0,ch=1,uh=2,dh=3,xo=4,hh=5,fh=6,ph=7,Gd="attached",Vm="detached",mh=300,Cs=301,ar=302,uc=303,dc=304,vo=306,Wn=1e3,ei=1001,Hr=1002,zt=1003,hc=1004,or=1005,Vt=1006,na=1007,_i=1008,On=1009,gh=1010,yh=1011,ia=1012,fc=1013,ii=1014,wn=1015,Li=1016,pc=1017,mc=1018,sa=1020,_h=35902,xh=35899,vh=1021,bh=1022,An=1023,wi=1026,Rs=1027,gc=1028,bo=1029,Ps=1030,yc=1031,_c=1033,So=33776,Mo=33777,Eo=33778,To=33779,xc=35840,vc=35841,bc=35842,Sc=35843,Mc=36196,Ec=37492,Tc=37496,wc=37488,Ac=37489,wo=37490,Ic=37491,Cc=37808,Rc=37809,Pc=37810,Lc=37811,Bc=37812,Nc=37813,Dc=37814,Fc=37815,Oc=37816,Uc=37817,kc=37818,zc=37819,Vc=37820,Hc=37821,Gc=36492,Wc=36494,Xc=36495,qc=36283,$c=36284,Ao=36285,Yc=36286,nr=2300,ir=2301,Nl=2302,Wd=2303,Xd=2400,qd=2401,$d=2402,Hm=2500,Sh=0,Io=1,ra=2,Gm=3200,jc=0,Wm=1,rs="",Jt="srgb",In="srgb-linear",Xa="linear",rt="srgb",Js=7680,Yd=519,Xm=512,qm=513,$m=514,Zc=515,Ym=516,jm=517,Kc=518,Zm=519,Wl=35044,Mh="300 es",ti=2e3,Gr=2001;Pp={},Xr=null;eg={[Ol]:Ul,[kl]:Hl,[zl]:Gl,[tr]:Vl,[Ul]:Ol,[Hl]:kl,[Gl]:zl,[Vl]:tr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lp=1234567,zr=Math.PI/180,sr=180/Math.PI;Co={DEG2RAD:zr,RAD2DEG:sr,generateUUID:hi,clamp:Ue,euclideanModulo:Eh,mapLinear:m_,inverseLerp:g_,lerp:Wa,damp:y_,pingpong:__,smoothstep:x_,smootherstep:v_,randInt:b_,randFloat:S_,randFloatSpread:M_,seededRandom:E_,degToRad:T_,radToDeg:w_,isPowerOfTwo:A_,ceilPowerOfTwo:I_,floorPowerOfTwo:C_,setQuaternionFromProperEuler:R_,normalize:lt,denormalize:di},be=class s{static{s.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ue(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),b=Math.sin(x);p=Math.sin(p*x)/b,o=Math.sin(o*x)/b,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ue(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{static{s.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this.z=Ue(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this.z=Ue(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fd.copy(this).projectOnVector(e),this.sub(fd)}reflect(e){return this.sub(fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ue(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fd=new I,Bp=new bn,ke=class s{static{s.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],b=i[4],y=i[7],S=i[2],E=i[5],w=i[8];return r[0]=a*_+o*x+l*S,r[3]=a*m+o*b+l*E,r[6]=a*p+o*y+l*w,r[1]=c*_+u*x+d*S,r[4]=c*m+u*b+d*E,r[7]=c*p+u*y+d*w,r[2]=h*_+f*x+g*S,r[5]=h*m+f*b+g*E,r[8]=h*p+f*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pd.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pd.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pd=new ke,Np=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dp=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe=P_();Xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Wr("canvas")),Er.width=e.width,Er.height=e.height;let i=Er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},L_=0,qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(md(i[a].image)):r.push(md(i[a]))}else r=md(i);n.url=r}return t||(e.images[this.uuid]=n),n}};B_=0,gd=new I,tn=class s extends fi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ei,i=ei,r=Vt,a=_i,o=An,l=On,c=s.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=hi(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){we(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){we(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=mh;tn.DEFAULT_ANISOTROPY=1;ut=class s{static{s.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,S=(p+1)/2,E=(u+h)/4,w=(d+_)/4,v=(g+m)/4;return b>y&&b>S?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=w/n):y>S?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=v/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=w/r,i=v/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this.z=Ue(this.z,e.z,t.z),this.w=Ue(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this.z=Ue(this.z,e,t),this.w=Ue(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},r=new tn(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$a=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$l=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Se=class s{static{s.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,d,h,f,g,_,m)}set(e,t,n,i,r,a,o,l,c,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N_,e,D_)}lookAt(e,t,n){let i=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ps.crossVectors(n,Hn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ps.crossVectors(n,Hn)),ps.normalize(),nl.crossVectors(Hn,ps),i[0]=ps.x,i[4]=nl.x,i[8]=Hn.x,i[1]=ps.y,i[5]=nl.y,i[9]=Hn.y,i[2]=ps.z,i[6]=nl.z,i[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],b=n[7],y=n[11],S=n[15],E=i[0],w=i[4],v=i[8],T=i[12],C=i[1],R=i[5],L=i[9],D=i[13],U=i[2],P=i[6],F=i[10],H=i[14],Y=i[3],ee=i[7],se=i[11],ne=i[15];return r[0]=a*E+o*C+l*U+c*Y,r[4]=a*w+o*R+l*P+c*ee,r[8]=a*v+o*L+l*F+c*se,r[12]=a*T+o*D+l*H+c*ne,r[1]=u*E+d*C+h*U+f*Y,r[5]=u*w+d*R+h*P+f*ee,r[9]=u*v+d*L+h*F+f*se,r[13]=u*T+d*D+h*H+f*ne,r[2]=g*E+_*C+m*U+p*Y,r[6]=g*w+_*R+m*P+p*ee,r[10]=g*v+_*L+m*F+p*se,r[14]=g*T+_*D+m*H+p*ne,r[3]=x*E+b*C+y*U+S*Y,r[7]=x*w+b*R+y*P+S*ee,r[11]=x*v+b*L+y*F+S*se,r[15]=x*T+b*D+y*H+S*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=l*f-c*h,b=o*f-c*d,y=o*h-l*d,S=a*f-c*u,E=a*h-l*u,w=a*d-o*u;return t*(_*x-m*b+p*y)-n*(g*x-m*S+p*E)+i*(g*b-_*S+p*w)-r*(g*y-_*E+m*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*o-n*a,b=t*l-i*a,y=t*c-r*a,S=n*l-i*o,E=n*c-r*o,w=i*c-r*l,v=u*_-d*g,T=u*m-h*g,C=u*p-f*g,R=d*m-h*_,L=d*p-f*_,D=h*p-f*m,U=x*D-b*L+y*R+S*C-E*T+w*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/U;return e[0]=(o*D-l*L+c*R)*P,e[1]=(i*L-n*D-r*R)*P,e[2]=(_*w-m*E+p*S)*P,e[3]=(h*E-d*w-f*S)*P,e[4]=(l*C-a*D-c*T)*P,e[5]=(t*D-i*C+r*T)*P,e[6]=(m*y-g*w-p*b)*P,e[7]=(u*w-h*y+f*b)*P,e[8]=(a*L-o*C+c*v)*P,e[9]=(n*C-t*L-r*v)*P,e[10]=(g*E-_*y+p*x)*P,e[11]=(d*y-u*E-f*x)*P,e[12]=(o*T-a*R-l*v)*P,e[13]=(t*R-n*T+i*v)*P,e[14]=(_*b-g*S-m*x)*P,e[15]=(u*S-d*b+h*x)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,x=l*c,b=l*u,y=l*d,S=n.x,E=n.y,w=n.z;return i[0]=(1-(_+p))*S,i[1]=(f+y)*S,i[2]=(g-b)*S,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(h+p))*E,i[6]=(m+x)*E,i[7]=0,i[8]=(g+b)*w,i[9]=(m-x)*w,i[10]=(1-(h+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Tr.set(i[0],i[1],i[2]).length(),o=Tr.set(i[4],i[5],i[6]).length(),l=Tr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,u=1/o,d=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ti,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Gr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ti,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===ti)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Gr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new I,li=new Se,N_=new I(0,0,0),D_=new I(1,1,1),ps=new I,nl=new I,Hn=new I,Fp=new Se,Op=new bn,Zi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Op.setFromEuler(this),this.setFromQuaternion(Op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";$r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F_=0,Up=new I,wr=new bn,Hi=new Se,il=new I,Da=new I,O_=new I,U_=new bn,kp=new I(1,0,0),zp=new I(0,1,0),Vp=new I(0,0,1),Hp={type:"added"},k_={type:"removed"},Ar={type:"childadded",child:null},yd={type:"childremoved",child:null},At=class s extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new Zi,n=new bn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new ke}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(kp,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(Vp,e)}translateOnAxis(e,t){return Up.copy(e).applyQuaternion(this.quaternion),this.position.add(Up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kp,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(Vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?il.copy(e):il.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Da,il,this.up):Hi.lookAt(il,Da,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),wr.setFromRotationMatrix(Hi),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hp),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k_),yd.child=e,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hp),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,O_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,U_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new I(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Tn=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},z_={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},sl={h:0,s:0,l:0};_e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=Eh(e,1),t=Ue(t,0,1),n=Ue(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_d(a,r,e+1/3),this.g=_d(a,r,e),this.b=_d(a,r,e-1/3)}return qe.colorSpaceToWorking(this,i),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=tg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):we("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return qe.workingToColorSpace(_n.copy(this),e),Math.round(Ue(_n.r*255,0,255))*65536+Math.round(Ue(_n.g*255,0,255))*256+Math.round(Ue(_n.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,r=_n.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Jt){qe.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,i=_n.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(sl);let n=Wa(ms.h,sl.h,t),i=Wa(ms.s,sl.s,t),r=Wa(ms.l,sl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new _e;_e.NAMES=tg;Ya=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new I,Gi=new I,xd=new I,Wi=new I,Ir=new I,Cr=new I,Gp=new I,vd=new I,bd=new I,Sd=new I,Md=new ut,Ed=new ut,Td=new ut,Qt=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ci.subVectors(e,t),i.cross(ci);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ci.subVectors(i,t),Gi.subVectors(n,t),xd.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Gi),l=ci.dot(xd),c=Gi.dot(Gi),u=Gi.dot(xd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Md.setScalar(0),Ed.setScalar(0),Td.setScalar(0),Md.fromBufferAttribute(e,t),Ed.fromBufferAttribute(e,n),Td.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Md,r.x),a.addScaledVector(Ed,r.y),a.addScaledVector(Td,r.z),a}static isFrontFacing(e,t,n,i){return ci.subVectors(n,t),Gi.subVectors(e,t),ci.cross(Gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ci.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ir.subVectors(i,n),Cr.subVectors(r,n),vd.subVectors(e,n);let l=Ir.dot(vd),c=Cr.dot(vd);if(l<=0&&c<=0)return t.copy(n);bd.subVectors(e,i);let u=Ir.dot(bd),d=Cr.dot(bd);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ir,a);Sd.subVectors(e,r);let f=Ir.dot(Sd),g=Cr.dot(Sd);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Cr,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Gp.subVectors(r,i),o=(d-u)/(d-u+(f-g)),t.copy(i).addScaledVector(Gp,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(n).addScaledVector(Ir,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},He=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rl.copy(n.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),al.subVectors(this.max,Fa),Rr.subVectors(e.a,Fa),Pr.subVectors(e.b,Fa),Lr.subVectors(e.c,Fa),gs.subVectors(Pr,Rr),ys.subVectors(Lr,Pr),qs.subVectors(Rr,Lr);let t=[0,-gs.z,gs.y,0,-ys.z,ys.y,0,-qs.z,qs.y,gs.z,0,-gs.x,ys.z,0,-ys.x,qs.z,0,-qs.x,-gs.y,gs.x,0,-ys.y,ys.x,0,-qs.y,qs.x,0];return!wd(t,Rr,Pr,Lr,al)||(t=[1,0,0,0,1,0,0,0,1],!wd(t,Rr,Pr,Lr,al))?!1:(ol.crossVectors(gs,ys),t=[ol.x,ol.y,ol.z],wd(t,Rr,Pr,Lr,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new I,new I,new I,new I,new I,new I,new I,new I],ui=new I,rl=new He,Rr=new I,Pr=new I,Lr=new I,gs=new I,ys=new I,qs=new I,Fa=new I,al=new I,ol=new I,$s=new I;$t=new I,ll=new be,V_=0,ct=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Za=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}},en=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},H_=new He,Oa=new I,Ad=new I,jt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):H_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Oa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(Ad)),this.expandByPoint(Oa.copy(e.center).sub(Ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},G_=0,Qn=new Se,Id=new At,Br=new I,Gn=new He,Ua=new He,ln=new I,Tt=class s extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(f_(e)?Za:ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Id.lookAt(e),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new He);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Gn.min,Ua.min),Gn.expandByPoint(ln),ln.addVectors(Gn.max,Ua.max),Gn.expandByPoint(ln)):(Gn.expandByPoint(Ua.min),Gn.expandByPoint(Ua.max))}Gn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(e,c),ln.add(Br)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new I,l[v]=new I;let c=new I,u=new I,d=new I,h=new be,f=new be,g=new be,_=new I,m=new I;function p(v,T,C){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),h.fromBufferAttribute(r,v),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),o[v].add(_),o[T].add(_),o[C].add(_),l[v].add(m),l[T].add(m),l[C].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let v=0,T=x.length;v<T;++v){let C=x[v],R=C.start,L=C.count;for(let D=R,U=R+L;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new I,y=new I,S=new I,E=new I;function w(v){S.fromBufferAttribute(i,v),E.copy(S);let T=o[v];b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),y.crossVectors(E,T);let R=y.dot(l[v])<0?-1:1;a.setXYZW(v,b.x,b.y,b.z,R)}for(let v=0,T=x.length;v<T;++v){let C=x[v],R=C.start,L=C.count;for(let D=R,U=R+L;D<U;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new ct(h,u,d)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wl,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new I,Zr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},W_=0,Nn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=er,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Fl,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){we(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==Fl&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qi=new I,Cd=new I,cl=new I,_s=new I,Rd=new I,ul=new I,Pd=new I,ni=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cd.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(Cd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=_s.dot(this.direction),l=-_s.dot(cl),c=_s.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Cd).addScaledVector(cl,h),f}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),i=qi.dot(qi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,i,r){Rd.subVectors(t,e),ul.subVectors(n,e),Pd.crossVectors(Rd,ul);let a=this.direction.dot(Pd),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_s.subVectors(this.origin,e);let l=o*this.direction.dot(ul.crossVectors(_s,ul));if(l<0)return null;let c=o*this.direction.dot(Rd.cross(_s));if(c<0||l+c>a)return null;let u=-o*_s.dot(Pd);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wp=new Se,Ys=new ni,dl=new jt,Xp=new I,hl=new I,fl=new I,pl=new I,Ld=new I,ml=new I,qp=new I,gl=new I,_t=class extends At{constructor(e=new Tt,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Ld.fromBufferAttribute(d,e),a?ml.addScaledVector(Ld,u):ml.addScaledVector(Ld.sub(t),u))}t.add(ml)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(dl.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(dl,Xp)===null||Ys.origin.distanceToSquared(Xp)>(e.far-e.near)**2))&&(Wp.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Wp),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=b;y<S;y+=3){let E=o.getX(y),w=o.getX(y+1),v=o.getX(y+2);i=yl(this,p,e,n,c,u,d,E,w,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);i=yl(this,a,e,n,c,u,d,x,b,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=b;y<S;y+=3){let E=y,w=y+1,v=y+2;i=yl(this,p,e,n,c,u,d,E,w,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=m,b=m+1,y=m+2;i=yl(this,a,e,n,c,u,d,x,b,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};ka=new ut,$p=new ut,Yp=new ut,q_=new ut,jp=new Se,_l=new I,Bd=new jt,Zp=new Se,Nd=new ni,Ka=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gd,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new He),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingSphere.expandByPoint(_l)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bd.copy(this.boundingSphere),Bd.applyMatrix4(i),e.ray.intersectsSphere(Bd)!==!1&&(Zp.copy(i).invert(),Nd.copy(e.ray).applyMatrix4(Zp),!(this.boundingBox!==null&&Nd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vm?this.bindMatrixInverse.copy(this.bindMatrix).invert():we("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;$p.fromBufferAttribute(i.attributes.skinIndex,e),Yp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ka.copy(t),t.set(0,0,0,0)):(ka.set(...t,1),t.set(0,0,0)),ka.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Yp.getComponent(r);if(a!==0){let o=$p.getComponent(r);jp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(q_.copy(ka).applyMatrix4(jp),a)}}return t.isVector4&&(t.w=ka.w),t.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},ji=class extends tn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=zt,u=zt,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kp=new Se,$_=new Se,Ja=class s{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){we("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Se;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:$_;Kp.multiplyMatrices(o,t[r]),Kp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ji(t,e,e,An,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(we("Skeleton: No bone found with UUID:",r),a=new Kr),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},bs=class extends ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Se,Jp=new Se,xl=[],Qp=new He,Y_=new Se,za=new _t,Va=new jt,Qa=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Y_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new He),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Qp.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Va.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),e.ray.intersectsSphere(Va)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Nr),Jp.multiplyMatrices(n,Nr),za.matrixWorld=Jp,za.raycast(e,xl);for(let a=0,o=xl.length;a<o;a++){let l=xl[a];l.instanceId=r,l.object=this,t.push(l)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(i*this.count),i,this.count,gc,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dd=new I,j_=new I,Z_=new ke,cn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Dd.subVectors(n,t).cross(j_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Dd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z_.getNormalMatrix(e),i=this.coplanarPoint(Dd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new jt,K_=new be(.5,.5),vl=new I,Ki=class{constructor(e=new cn,t=new cn,n=new cn,i=new cn,r=new cn,a=new cn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],b=r[13],y=r[14],S=r[15];if(i[0].setComponents(c-a,f-u,p-g,S-x).normalize(),i[1].setComponents(c+a,f+u,p+g,S+x).normalize(),i[2].setComponents(c+o,f+d,p+_,S+b).normalize(),i[3].setComponents(c-o,f-d,p-_,S-b).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,f-h,p-m,S-y).normalize();else if(i[4].setComponents(c-l,f-h,p-m,S-y).normalize(),t===ti)i[5].setComponents(c+l,f+h,p+m,S+y).normalize();else if(t===Gr)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=K_.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(vl.x=i.normal.x>0?e.max.x:e.min.x,vl.y=i.normal.y>0?e.max.y:e.min.y,vl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},em=new Se,Yl=class s{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];em.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ki),n[i].setFromProjectionMatrix(em,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ki),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};jd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Bn=new Se,ex=new _e(1,1,1),tx=new Ki,nx=new Yl,bl=new He,Zs=new jt,Ha=new I,tm=new I,ix=new I,Od=new jd,xn=new _t,Sl=[];eo=class extends _t{constructor(e,t,n=t*2,i){super(new Tt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new ji(t,e,e,An,wn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new ji(t,e,e,bo,ii);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new ji(t,e,e,An,wn);n.colorSpace=qe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(n*l),d=new ct(u,l,c);t.setAttribute(r,d)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new ct(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new He);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Bn),this.getBoundingBoxAt(r,bl).applyMatrix4(Bn),e.union(bl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Bn),this.getBoundingSphereAt(r,Zs).applyMatrix4(Bn),e.union(Zs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Fd),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Bn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(ex.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Fd),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let d=t.getAttribute(u),h=n.getAttribute(u);sx(d,h,l);let f=d.itemSize;for(let g=d.count,_=c;g<_;g++){let m=l+g;for(let p=0;p<f;p++)h.setComponent(m,p,0)}h.needsUpdate=!0,h.addUpdateRange(l*f,c*f)}if(i){let u=o.indexStart,d=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let h=0;h<a.count;h++)r.setX(u+h,l+a.getX(h));for(let h=a.count,f=d;h<f;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=c,f=r.index,g=f.array,_=e-d;for(let m=u;m<u+h;m++)g[m]=g[m]+_;f.array.copyWithin(t,u,u+h),f.addUpdateRange(t,h),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:d}=c,h=r.attributes;for(let f in h){let g=h[f],{array:_,itemSize:m}=g;_.copyWithin(e*m,u*m,(u+d)*m),g.addUpdateRange(e*m,d*m),g.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new He,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;a&&(u=a.getX(u)),r.expandByPoint(Ha.fromBufferAttribute(o,u))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new jt;this.getBoundingBoxAt(e,bl),bl.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let d=c;a&&(d=a.getX(d)),Ha.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(Ha))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Fd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);Ks(this._multiDrawCounts,i),Ks(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Ks(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Ks(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Ks(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Tt,this._initializeGeometry(r));let a=this.geometry;r.index&&Ks(r.index.array,a.index.array);for(let o in r.attributes)Ks(r.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;xn.material=this.material,xn.geometry.index=a.index,xn.geometry.attributes=a.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new He),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new jt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,u=i[c];xn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,xn.geometry.boundingBox),this.getBoundingSphereAt(c,xn.geometry.boundingSphere),xn.raycast(e,Sl);for(let d=0,h=Sl.length;d<h;d++){let f=Sl[d];f.object=this,f.batchId=o,t.push(f)}Sl.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;r.wireframe&&(l=2,o=i.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,d=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,g=this._indirectTexture,_=g.image.data,m=n.isArrayCamera?nx:tx;f&&(n.isArrayCamera?m.setFromArrayCamera(n):(Bn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),m.setFromProjectionMatrix(Bn,n.coordinateSystem,n.reversedDepth)));let p=0;if(this.sortObjects){Bn.copy(this.matrixWorld).invert(),Ha.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Bn),tm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Bn);for(let y=0,S=c.length;y<S;y++)if(c[y].visible&&c[y].active){let E=c[y].geometryIndex;this.getMatrixAt(y,Bn),this.getBoundingSphereAt(E,Zs).applyMatrix4(Bn);let w=!1;if(f&&(w=!m.intersectsSphere(Zs)),!w){let v=h[E],T=ix.subVectors(Zs.center,Ha).dot(tm);Od.push(v.start,v.count,T,y)}}let x=Od.list,b=this.customSort;b===null?x.sort(r.transparent?Q_:J_):b.call(this,x,n);for(let y=0,S=x.length;y<S;y++){let E=x[y];u[p]=E.start*o*l,d[p]=E.count*l,_[p]=E.index,p++}Od.reset()}else for(let x=0,b=c.length;x<b;x++)if(c[x].visible&&c[x].active){let y=c[x].geometryIndex,S=!1;if(f&&(this.getMatrixAt(x,Bn),this.getBoundingSphereAt(y,Zs).applyMatrix4(Bn),S=!m.intersectsSphere(Zs)),!S){let E=h[y];u[p]=E.start*o*l,d[p]=E.count*l,_[p]=x,p++}}g.needsUpdate=!0,this._multiDrawCount=p,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,a){this.onBeforeRender(e,null,i,r,a)}},Ss=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jl=new I,Zl=new I,nm=new Se,Ga=new ni,Ml=new jt,Ud=new I,im=new I,Ai=class extends At{constructor(e=new Tt,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jl.fromBufferAttribute(t,i-1),Zl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jl.distanceTo(Zl);e.setAttribute("lineDistance",new en(n,1))}else we("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(i),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;nm.copy(i).invert(),Ga.copy(e.ray).applyMatrix4(nm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=u.getX(_),x=u.getX(_+1),b=El(this,e,Ga,l,p,x,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(f),p=El(this,e,Ga,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=El(this,e,Ga,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=El(this,e,Ga,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};sm=new I,rm=new I,Ii=class extends Ai{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)sm.fromBufferAttribute(t,i),rm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sm.distanceTo(rm);e.setAttribute("lineDistance",new en(n,1))}else we("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ms=class extends Ai{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ji=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},am=new Se,Zd=new ni,Tl=new jt,wl=new I,pi=class extends At{constructor(e=new Tt,t=new Ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(i),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;am.copy(i).invert(),Zd.copy(e.ray).applyMatrix4(am);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=c.getX(g);wl.fromBufferAttribute(d,m),om(wl,m,l,i,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)wl.fromBufferAttribute(d,g),om(wl,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};to=class extends tn{constructor(e=[],t=Cs,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Es=class extends tn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends tn{constructor(e,t,n=ii,i,r,a,o=zt,l=zt,c,u=wi,d=1){if(u!==wi&&u!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kl=class extends Qi{constructor(e,t=ii,n=Cs,i,r,a=zt,o=zt,l,c=wi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},no=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jr=class s extends Tt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(d,2));function g(_,m,p,x,b,y,S,E,w,v,T){let C=y/w,R=S/v,L=y/2,D=S/2,U=E/2,P=w+1,F=v+1,H=0,Y=0,ee=new I;for(let se=0;se<F;se++){let ne=se*R-D;for(let he=0;he<P;he++){let ze=he*C-L;ee[_]=ze*x,ee[m]=ne*b,ee[p]=U,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[m]=0,ee[p]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),d.push(he/w),d.push(1-se/v),H+=1}}for(let se=0;se<v;se++)for(let ne=0;ne<w;ne++){let he=h+ne+P*se,ze=h+ne+P*(se+1),Je=h+(ne+1)+P*(se+1),Xe=h+(ne+1)+P*se;l.push(he,ze,Xe),l.push(ze,Je,Xe),Y+=6}o.addGroup(f,Y,T),f+=Y,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Al=new I,Il=new I,kd=new I,Cl=new Qt,io=class extends Tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(zr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:p}=Cl;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Cl.getNormal(kd),d[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){let b=(x+1)%3,y=d[x],S=d[b],E=Cl[u[x]],w=Cl[u[b]],v=`${y}_${S}`,T=`${S}_${y}`;T in h&&h[T]?(kd.dot(h[T].normal)<=r&&(f.push(E.x,E.y,E.z),f.push(w.x,w.y,w.z)),h[T]=null):v in h||(h[v]={index0:c[x],index1:c[b],normal:kd.clone()})}}for(let g in h)if(h[g]){let{index0:_,index1:m}=h[g];Al.fromBufferAttribute(o,_),Il.fromBufferAttribute(o,m),f.push(Al.x,Al.y,Al.z),f.push(Il.x,Il.y,Il.z)}this.setAttribute("position",new en(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},rr=class s extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let x=p*h-a;for(let b=0;b<c;b++){let y=b*d-r;g.push(y,-x,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let b=x+c*p,y=x+c*(p+1),S=x+1+c*(p+1),E=x+1+c*p;f.push(b,y,E),f.push(y,S,E)}this.setIndex(f),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(_,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},so=class s extends Tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new I,h=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],b=p/n,y=a+b*o,S=e*Math.cos(y),E=Math.sqrt(e*e-S*S),w=0;p===0&&a===0?w=.5/t:p===n&&l===Math.PI&&(w=-.5/t);for(let v=0;v<=t;v++){let T=v/t,C=i+T*r;d.x=-E*Math.cos(C),d.y=S,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(T+w,1-b),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let b=u[p][x+1],y=u[p][x],S=u[p+1][x],E=u[p+1][x+1];(p!==0||a>0)&&f.push(b,y,E),(p!==n-1||l<Math.PI)&&f.push(y,S,E)}this.setIndex(f),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(_,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};ng={clone:lr,merge:Sn},ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ax,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=rx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jl=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ql=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ci=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xd,endingEnd:Xd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case qd:r=e,o=2*t-n;break;case $d:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qd:a=e,l=2*n-t;break;case $d:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,x=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+x*a[c+S]+b*a[l+S]+y*a[d+S];return r}},nc=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},ic=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},sc=class extends Ci{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(i-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*h+g*2,x=d[p],b=d[p+1],y=e*h+g*2,S=u[y],E=u[y+1],w=(n-t)/(i-t),v,T,C,R,L;for(let D=0;D<8;D++){v=w*w,T=v*w,C=1-w,R=C*C,L=R*C;let P=L*t+3*R*w*x+3*C*v*S+T*i-n;if(Math.abs(P)<1e-10)break;let F=3*R*(x-t)+6*C*w*(S-x)+3*v*(i-S);if(Math.abs(F)<1e-10)break;w=w-P/F,w=Math.max(0,Math.min(1,w))}r[g]=L*_+3*R*w*b+3*C*v*E+T*m}return r}},Fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rl(t,this.TimeBufferType),this.values=Rl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rl(e.times,Array),values:Rl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case ir:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break;case Wd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return we("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return Wd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&p_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Nl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ir;es=class extends Fn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=nr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;ro=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};ro.prototype.ValueTypeName="color";ts=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};ts.prototype.ValueTypeName="number";rc=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ns=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;is=class extends Fn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=nr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;Ts=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};Ts.prototype.ValueTypeName="vector";ao=class{constructor(e="",t=-1,n=[],i=Hm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(dx(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=lx(l);l=cm(l,1,u),c=cm(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ts(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Ti={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(um(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!um(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};ac=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ig=new ac,Ri=class{constructor(e){this.manager=e!==void 0?e:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";$i={},Kd=class extends Error{constructor(e,t){super(e),this.response=t}},Qr=class extends Ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ti.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:i});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&we("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=$i[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,_=0,m=new ReadableStream({start(p){x();function x(){d.read().then(({done:b,value:y})=>{if(b)p.close();else{_+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let E=0,w=u.length;E<w;E++){let v=u[E];v.onProgress&&v.onProgress(S)}p.enqueue(y),x()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Kd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ti.add(`file:${e}`,c);let u=$i[e];delete $i[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=$i[e];if(u===void 0)throw this.manager.itemError(e),c;delete $i[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Dr=new WeakMap,oc=class extends Ri{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ti.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Dr.get(a);d===void 0&&(d=[],Dr.set(a,d)),d.push({onLoad:t,onError:i})}return a}let o=Wr("img");function l(){u(),t&&t(this);let d=Dr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function c(d){u(),i&&i(d),Ti.remove(`image:${e}`);let h=Dr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ti.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},oo=class extends Ri{constructor(e){super(e)}load(e,t,n,i){let r=new tn,a=new oc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ws=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lo=class extends ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zd=new Se,dm=new I,hm=new I,co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(dm),hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hm),t.updateMatrixWorld(),zd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Gr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pl=new I,Ll=new bn,Ei=new I,uo=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Ll,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pl,Ll,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new I,fm=new be,pm=new be,Yt=class extends uo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,fm,pm),t.subVectors(pm,fm)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jd=class extends co{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=sr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ho=class extends ws{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Jd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qd=class extends co{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},fo=class extends ws{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},As=class extends uo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends co{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},po=class extends ws{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Vd=new WeakMap,mo=class extends Ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&we("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&we("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ti.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Vd.has(a)===!0?(i&&i(Vd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){Ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e)}).catch(function(c){i&&i(c),Vd.set(l,c),Ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Fr=-90,Or=1,lc=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Yt(Fr,Or,e,t);i.layers=this.layers,this.add(i);let r=new Yt(Fr,Or,e,t);r.layers=this.layers,this.add(r);let a=new Yt(Fr,Or,e,t);a.layers=this.layers,this.add(a);let o=new Yt(Fr,Or,e,t);o.layers=this.layers,this.add(o);let l=new Yt(Fr,Or,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Fr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},wh="\\[\\]\\.:\\/",hx=new RegExp("["+wh+"]","g"),Ah="[^"+wh+"]",fx="[^"+wh.replace("\\.","")+"]",px=/((?:WC+[\/:])*)/.source.replace("WC",Ah),mx=/(WCOD+)?/.source.replace("WCOD",fx),gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),_x=new RegExp("^"+px+mx+gx+yx+"$"),xx=["material","materials","bones","map"],th=class{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hx,"")}static parseTrackName(e){let t=_x.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=th;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];lw=new Float32Array(1),mm=new Se,go=class{constructor(e,t,n=0,i=1/0){this.ray=new ni(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mm),this}intersectObject(e,t=!0,n=[]){return nh(e,this,n,t),n.sort(gm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)nh(e[i],this,n,t);return n.sort(gm),n}};ea=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ue(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ih=class s{static{s.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},ym=new I,Bl=new I,Ur=new I,kr=new I,Hd=new I,vx=new I,bx=new I,Cn=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ym.subVectors(e,this.start),Bl.subVectors(this.end,this.start);let n=Bl.dot(Bl);if(n===0)return 0;let r=Bl.dot(ym)/n;return t&&(r=Ue(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=vx,n=bx){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,u=e.end;Ur.subVectors(c,o),kr.subVectors(u,l),Hd.subVectors(o,l);let d=Ur.dot(Ur),h=kr.dot(kr),f=kr.dot(Hd);if(d<=i&&h<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(d<=i)r=0,a=f/h,a=Ue(a,0,1);else{let g=Ur.dot(Hd);if(h<=i)a=0,r=Ue(-g/d,0,1);else{let _=Ur.dot(kr),m=d*h-_*_;m!==0?r=Ue((_*f-g*h)/m,0,1):r=0,a=(_*r+f)/h,a<0?(a=0,r=Ue(-g/d,0,1)):a>1&&(a=1,r=Ue((_-g)/d,0,1))}}return t.copy(o).addScaledVector(Ur,r),n.copy(l).addScaledVector(kr,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},yo=class extends fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){we("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185")});function wg(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Mx(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}function rS(s,e,t,n,i,r){let a=new _e(0),o=i===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let y=x.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(x){let b=!1,y=f(x);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,b){let y=f(b);y&&(y.isCubeTexture||y.mapping===vo)?(c===void 0&&(c=new _t(new Jr(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:lr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sS.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ag),c.material.toneMapped=qe.getTransfer(y.colorSpace)!==rt,(u!==y||d!==y.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new _t(new rr(2,2),new $n({name:"BackgroundMaterial",uniforms:lr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qe.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(Jc,Th(s)),t.buffers.color.setClear(Jc.r,Jc.g,Jc.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:_,dispose:p}}function aS(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(R,L,D,U,P){let F=!1,H=d(R,U,D,L);r!==H&&(r=H,c(r.object)),F=f(R,U,D,P),F&&g(R,U,D,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(R,L,D,U),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function d(R,L,D,U){let P=U.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let H=R.isInstancedMesh===!0?R.id:0,Y=F[H];Y===void 0&&(Y={},F[H]=Y);let ee=Y[D.id];ee===void 0&&(ee={},Y[D.id]=ee);let se=ee[P];return se===void 0&&(se=h(l()),ee[P]=se),se}function h(R){let L=[],D=[],U=[];for(let P=0;P<t;P++)L[P]=0,D[P]=0,U[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:U,object:R,attributes:{},index:null}}function f(R,L,D,U){let P=r.attributes,F=L.attributes,H=0,Y=D.getAttributes();for(let ee in Y)if(Y[ee].location>=0){let ne=P[ee],he=F[ee];if(he===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),ne===void 0||ne.attribute!==he||he&&ne.data!==he.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(R,L,D,U){let P={},F=L.attributes,H=0,Y=D.getAttributes();for(let ee in Y)if(Y[ee].location>=0){let ne=F[ee];ne===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor));let he={};he.attribute=ne,ne&&ne.data&&(he.data=ne.data),P[ee]=he,H++}r.attributes=P,r.attributesNum=H,r.index=U}function _(){let R=r.newAttributes;for(let L=0,D=R.length;L<D;L++)R[L]=0}function m(R){p(R,0)}function p(R,L){let D=r.newAttributes,U=r.enabledAttributes,P=r.attributeDivisors;D[R]=1,U[R]===0&&(s.enableVertexAttribArray(R),U[R]=1),P[R]!==L&&(s.vertexAttribDivisor(R,L),P[R]=L)}function x(){let R=r.newAttributes,L=r.enabledAttributes;for(let D=0,U=L.length;D<U;D++)L[D]!==R[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function b(R,L,D,U,P,F,H){H===!0?s.vertexAttribIPointer(R,L,D,P,F):s.vertexAttribPointer(R,L,D,U,P,F)}function y(R,L,D,U){_();let P=U.attributes,F=D.getAttributes(),H=L.defaultAttributeValues;for(let Y in F){let ee=F[Y];if(ee.location>=0){let se=P[Y];if(se===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(se=R.instanceColor)),se!==void 0){let ne=se.normalized,he=se.itemSize,ze=e.get(se);if(ze===void 0)continue;let Je=ze.buffer,Xe=ze.type,K=ze.bytesPerElement,ae=Xe===s.INT||Xe===s.UNSIGNED_INT||se.gpuType===fc;if(se.isInterleavedBufferAttribute){let ie=se.data,Ne=ie.stride,Ve=se.offset;if(ie.isInstancedInterleavedBuffer){for(let Be=0;Be<ee.locationSize;Be++)p(ee.location+Be,ie.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Be=0;Be<ee.locationSize;Be++)m(ee.location+Be);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let Be=0;Be<ee.locationSize;Be++)b(ee.location+Be,he/ee.locationSize,Xe,ne,Ne*K,(Ve+he/ee.locationSize*Be)*K,ae)}else{if(se.isInstancedBufferAttribute){for(let ie=0;ie<ee.locationSize;ie++)p(ee.location+ie,se.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ie=0;ie<ee.locationSize;ie++)m(ee.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let ie=0;ie<ee.locationSize;ie++)b(ee.location+ie,he/ee.locationSize,Xe,ne,he*K,he/ee.locationSize*ie*K,ae)}}else if(H!==void 0){let ne=H[Y];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(ee.location,ne);break;case 3:s.vertexAttrib3fv(ee.location,ne);break;case 4:s.vertexAttrib4fv(ee.location,ne);break;default:s.vertexAttrib1fv(ee.location,ne)}}}}x()}function S(){T();for(let R in n){let L=n[R];for(let D in L){let U=L[D];for(let P in U){let F=U[P];for(let H in F)u(F[H].object),delete F[H];delete U[P]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let D in L){let U=L[D];for(let P in U){let F=U[P];for(let H in F)u(F[H].object),delete F[H];delete U[P]}}delete n[R.id]}function w(R){for(let L in n){let D=n[L];for(let U in D){let P=D[U];if(P[R.id]===void 0)continue;let F=P[R.id];for(let H in F)u(F[H].object),delete F[H];delete P[R.id]}}}function v(R){for(let L in n){let D=n[L],U=R.isInstancedMesh===!0?R.id:0,P=D[U];if(P!==void 0){for(let F in P){let H=P[F];for(let Y in H)u(H[Y].object),delete H[Y];delete P[F]}delete D[U],Object.keys(D).length===0&&delete n[L]}}}function T(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function oS(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lS(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==An&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let v=w===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==On&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==wn&&!v)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(we("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:E}}function cS(s){let e=this,t=null,n=0,i=!1,r=!1,a=new cn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,b=x*4,y=p.clippingState||null;l.value=y,y=u(g,h,b,f);for(let S=0;S!==b;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function hS(s){let e=[],t=[],n=[],i=s,r=s-Ls+1+sg.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ls?l=sg[a-s+Ls-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let w=E%3*2/3-1,v=E>2?0:-1,T=[w,v,0,w+2/3,v,0,w+2/3,v+1,0,w,v,0,w+2/3,v+1,0,w,v+1,0];x.set(T,_*g*E),b.set(h,m*g*E);let C=[E,E,E,E,E,E];y.set(C,p*g*E)}let S=new Tt;S.setAttribute("position",new ct(x,_)),S.setAttribute("uv",new ct(b,m)),S.setAttribute("faceIndex",new ct(y,p)),n.push(new _t(S,null)),i>Ls&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ag(s,e,t){let n=new Xn(s,e,t);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function fS(s,e,t){return new $n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:uS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function pS(s,e,t){let n=new Float32Array(cr),i=new I(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function og(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function lg(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function iu(){return`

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
	`}function mS(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===uc||f===dc)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new tu(g.height);return _.fromEquirectangularTexture(s,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,g=f===uc||f===dc,_=f===Cs||f===ar;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new eu(s)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new eu(s)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===uc?h.mapping=Cs:f===dc&&(h.mapping=ar),h}function l(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function gS(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Qs("WebGLRenderer: "+n+" extension not supported."),i}}}function yS(s,e,t,n){let i={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete i[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],s.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let x=f.array;_=f.version;for(let b=0,y=x.length;b<y;b+=3){let S=x[b+0],E=x[b+1],w=x[b+2];h.push(S,E,E,w,w,S)}}else{let x=g.array;_=g.version;for(let b=0,y=x.length/3-1;b<y;b+=3){let S=b+0,E=b+1,w=b+2;h.push(S,E,E,w,w,S)}}let m=new(g.count>=65535?Za:ja)(h,1);m.version=_;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function _S(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xS(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function vS(s,e,t){let n=new WeakMap,i=new ut;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let T=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*S*4*d),w=new $a(E,y,S,d);w.type=wn,w.needsUpdate=!0;let v=b*4;for(let C=0;C<d;C++){let R=m[C],L=p[C],D=x[C],U=y*S*4*C;for(let P=0;P<R.count;P++){let F=P*v;f===!0&&(i.fromBufferAttribute(R,P),E[U+F+0]=i.x,E[U+F+1]=i.y,E[U+F+2]=i.z,E[U+F+3]=0),g===!0&&(i.fromBufferAttribute(L,P),E[U+F+4]=i.x,E[U+F+5]=i.y,E[U+F+6]=i.z,E[U+F+7]=0),_===!0&&(i.fromBufferAttribute(D,P),E[U+F+8]=i.x,E[U+F+9]=i.y,E[U+F+10]=i.z,E[U+F+11]=D.itemSize===4?i.w:1)}}h={count:d,texture:w,size:new be(y,S)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function bS(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function MS(s,e,t,n,i,r){let a=new Xn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,depthTexture:i?new Qi(e,t):void 0}),o=new Xn(e,t,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new Tt;l.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new en([0,2,0,0,2,0],2));let c=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _t(l,c),d=new As(-1,1,1,-1,0,1),h=null,f=null,g=!1,_,m=null,p=[],x=!1;this.setSize=function(b,y){a.setSize(b,y),o.setSize(b,y);for(let S=0;S<p.length;S++){let E=p[S];E.setSize&&E.setSize(b,y)}},this.setEffects=function(b){p=b,x=p.length>0&&p[0].isRenderPass===!0;let y=a.width,S=a.height;for(let E=0;E<p.length;E++){let w=p[E];w.setSize&&w.setSize(y,S)}},this.begin=function(b,y){if(g||b.toneMapping===yi&&p.length===0)return!1;if(m=y,y!==null){let S=y.width,E=y.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return x===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return x},this.end=function(b,y){b.toneMapping=_,g=!0;let S=a,E=o;for(let w=0;w<p.length;w++){let v=p[w];if(v.enabled!==!1&&(v.render(b,E,S,y),v.needsSwap!==!1)){let T=S;S=E,E=T}}if(h!==b.outputColorSpace||f!==b.toneMapping){h=b.outputColorSpace,f=b.toneMapping,c.defines={},qe.getTransfer(h)===rt&&(c.defines.SRGB_TRANSFER="");let w=SS[f];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(m),b.render(u,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}function la(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=cg[i];if(r===void 0&&(r=new Float32Array(i),cg[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function su(s,e){let t=ug[e];t===void 0&&(t=new Int32Array(e),ug[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ES(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function TS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function wS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function AS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function IS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;fg.set(n),s.uniformMatrix2fv(this.addr,!1,fg),sn(t,n)}}function CS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;hg.set(n),s.uniformMatrix3fv(this.addr,!1,hg),sn(t,n)}}function RS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;dg.set(n),s.uniformMatrix4fv(this.addr,!1,dg),sn(t,n)}}function PS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function LS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function BS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function NS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function DS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function FS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function OS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function US(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function kS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fh.compareFunction=t.isReversedDepthBuffer()?Kc:Zc,r=Fh):r=Ig,t.setTexture2D(e||r,i)}function zS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rg,i)}function VS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pg,i)}function HS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cg,i)}function GS(s){switch(s){case 5126:return ES;case 35664:return TS;case 35665:return wS;case 35666:return AS;case 35674:return IS;case 35675:return CS;case 35676:return RS;case 5124:case 35670:return PS;case 35667:case 35671:return LS;case 35668:case 35672:return BS;case 35669:case 35673:return NS;case 5125:return DS;case 36294:return FS;case 36295:return OS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return kS;case 35679:case 36299:case 36307:return zS;case 35680:case 36300:case 36308:case 36293:return VS;case 36289:case 36303:case 36311:case 36292:return HS}}function WS(s,e){s.uniform1fv(this.addr,e)}function XS(s,e){let t=la(e,this.size,2);s.uniform2fv(this.addr,t)}function qS(s,e){let t=la(e,this.size,3);s.uniform3fv(this.addr,t)}function $S(s,e){let t=la(e,this.size,4);s.uniform4fv(this.addr,t)}function YS(s,e){let t=la(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jS(s,e){let t=la(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ZS(s,e){let t=la(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function KS(s,e){s.uniform1iv(this.addr,e)}function JS(s,e){s.uniform2iv(this.addr,e)}function QS(s,e){s.uniform3iv(this.addr,e)}function eM(s,e){s.uniform4iv(this.addr,e)}function tM(s,e){s.uniform1uiv(this.addr,e)}function nM(s,e){s.uniform2uiv(this.addr,e)}function iM(s,e){s.uniform3uiv(this.addr,e)}function sM(s,e){s.uniform4uiv(this.addr,e)}function rM(s,e,t){let n=this.cache,i=e.length,r=su(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Fh:a=Ig;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function aM(s,e,t){let n=this.cache,i=e.length,r=su(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Rg,r[a])}function oM(s,e,t){let n=this.cache,i=e.length,r=su(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Pg,r[a])}function lM(s,e,t){let n=this.cache,i=e.length,r=su(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Cg,r[a])}function cM(s){switch(s){case 5126:return WS;case 35664:return XS;case 35665:return qS;case 35666:return $S;case 35674:return YS;case 35675:return jS;case 35676:return ZS;case 5124:case 35670:return KS;case 35667:case 35671:return JS;case 35668:case 35672:return QS;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return lM}}function pg(s,e){s.seq.push(e),s.map[e.id]=e}function uM(s,e,t){let n=s.name,i=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),a=Nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){pg(t,c===void 0?new Oh(o,s,e):new Uh(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new kh(o),pg(t,d)),t=d}}}function mg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function fM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function pM(s){qe._getMatrix(gg,qe.workingColorSpace,s);let e=`mat3( ${gg.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(s)){case Xa:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fM(s.getShaderSource(e),o)}else return r}function mM(s,e){let t=pM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yM(s,e){let t=gM[e];return t===void 0?(we("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function _M(){qe.getLuminanceCoefficients(Qc);let s=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function vM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Lo(s){return s!==""}function _g(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function zh(s){return s.replace(SM,EM)}function EM(s,e){let t=$e[e];if(t===void 0){let n=MM.get(e);if(n!==void 0)t=$e[n],we('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return zh(t)}function vg(s){return s.replace(TM,wM)}function wM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function IM(s){return AM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function RM(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":CM[s.envMapMode]||"ENVMAP_TYPE_CUBE"}function LM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function NM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":BM[s.combine]||"ENVMAP_BLENDING_NONE"}function DM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function FM(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=IM(t),c=RM(t),u=LM(t),d=NM(t),h=DM(t),f=xM(t),g=vM(r),_=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`)):(m=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),p=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?$e.tonemapping_pars_fragment:"",t.toneMapping!==yi?yM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,mM("linearToOutputTexel",t.outputColorSpace),_M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),a=zh(a),a=_g(a,t),a=xg(a,t),o=zh(o),o=_g(o,t),o=xg(o,t),a=vg(a),o=vg(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+m+a,y=x+p+o,S=mg(i,i.VERTEX_SHADER,b),E=mg(i,i.FRAGMENT_SHADER,y);i.attachShader(_,S),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(_)||"",D=i.getShaderInfoLog(S)||"",U=i.getShaderInfoLog(E)||"",P=L.trim(),F=D.trim(),H=U.trim(),Y=!0,ee=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,E);else{let se=yg(i,S,"vertex"),ne=yg(i,E,"fragment");Fe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+se+`
`+ne)}else P!==""?we("WebGLProgram: Program Info Log:",P):(F===""||H==="")&&(ee=!1);ee&&(R.diagnostics={runnable:Y,programLog:P,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(S),i.deleteShader(E),v=new oa(i,_),T=bM(i,_)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(_,dM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}function UM(s){return s===Ps||s===wo||s===Ao}function kM(s,e,t,n,i,r){let a=new $r,o=new Vh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,C,R,L,D){let U=R.fog,P=L.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Y=e.get(v.envMap||F,H),ee=Y&&Y.mapping===vo?Y.image.height:null,se=f[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&we("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,he=ne!==void 0?ne.length:0,ze=0;P.morphAttributes.position!==void 0&&(ze=1),P.morphAttributes.normal!==void 0&&(ze=2),P.morphAttributes.color!==void 0&&(ze=3);let Je,Xe,K,ae;if(se){let Ee=Ni[se];Je=Ee.vertexShader,Xe=Ee.fragmentShader}else{Je=v.vertexShader,Xe=v.fragmentShader;let Ee=o.getVertexShaderStage(v),Bt=o.getFragmentShaderStage(v);o.update(v,Ee,Bt),K=Ee.id,ae=Bt.id}let ie=s.getRenderTarget(),Ne=s.state.buffers.depth.getReversed(),Ve=L.isInstancedMesh===!0,Be=L.isBatchedMesh===!0,Et=!!v.map,Ke=!!v.matcap,pt=!!Y,nt=!!v.aoMap,et=!!v.lightMap,Xt=!!v.bumpMap&&v.wireframe===!1,Kt=!!v.normalMap,on=!!v.displacementMap,dn=!!v.emissiveMap,Lt=!!v.metalnessMap,qt=!!v.roughnessMap,k=v.anisotropy>0,Ln=v.clearcoat>0,ot=v.dispersion>0,B=v.iridescence>0,M=v.sheen>0,V=v.transmission>0,X=k&&!!v.anisotropyMap,j=Ln&&!!v.clearcoatMap,re=Ln&&!!v.clearcoatNormalMap,le=Ln&&!!v.clearcoatRoughnessMap,Z=B&&!!v.iridescenceMap,Q=B&&!!v.iridescenceThicknessMap,ce=M&&!!v.sheenColorMap,Ie=M&&!!v.sheenRoughnessMap,fe=!!v.specularMap,ue=!!v.specularColorMap,Le=!!v.specularIntensityMap,De=V&&!!v.transmissionMap,Ge=V&&!!v.thicknessMap,O=!!v.gradientMap,oe=!!v.alphaMap,J=v.alphaTest>0,de=!!v.alphaHash,ye=!!v.extensions,te=yi;v.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(te=s.toneMapping);let Ae={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:Je,fragmentShader:Xe,defines:v.defines,customVertexShaderID:K,customFragmentShaderID:ae,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:Be,batchingColor:Be&&L._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&L.instanceColor!==null,instancingMorph:Ve&&L.morphTexture!==null,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Et,matcap:Ke,envMap:pt,envMapMode:pt&&Y.mapping,envMapCubeUVHeight:ee,aoMap:nt,lightMap:et,bumpMap:Xt,normalMap:Kt,displacementMap:on,emissiveMap:dn,normalMapObjectSpace:Kt&&v.normalMapType===Wm,normalMapTangentSpace:Kt&&v.normalMapType===jc,packedNormalMap:Kt&&v.normalMapType===jc&&UM(v.normalMap.format),metalnessMap:Lt,roughnessMap:qt,anisotropy:k,anisotropyMap:X,clearcoat:Ln,clearcoatMap:j,clearcoatNormalMap:re,clearcoatRoughnessMap:le,dispersion:ot,iridescence:B,iridescenceMap:Z,iridescenceThicknessMap:Q,sheen:M,sheenColorMap:ce,sheenRoughnessMap:Ie,specularMap:fe,specularColorMap:ue,specularIntensityMap:Le,transmission:V,transmissionMap:De,thicknessMap:Ge,gradientMap:O,opaque:v.transparent===!1&&v.blending===er&&v.alphaToCoverage===!1,alphaMap:oe,alphaTest:J,alphaHash:de,combine:v.combine,mapUv:Et&&g(v.map.channel),aoMapUv:nt&&g(v.aoMap.channel),lightMapUv:et&&g(v.lightMap.channel),bumpMapUv:Xt&&g(v.bumpMap.channel),normalMapUv:Kt&&g(v.normalMap.channel),displacementMapUv:on&&g(v.displacementMap.channel),emissiveMapUv:dn&&g(v.emissiveMap.channel),metalnessMapUv:Lt&&g(v.metalnessMap.channel),roughnessMapUv:qt&&g(v.roughnessMap.channel),anisotropyMapUv:X&&g(v.anisotropyMap.channel),clearcoatMapUv:j&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(v.sheenRoughnessMap.channel),specularMapUv:fe&&g(v.specularMap.channel),specularColorMapUv:ue&&g(v.specularColorMap.channel),specularIntensityMapUv:Le&&g(v.specularIntensityMap.channel),transmissionMapUv:De&&g(v.transmissionMap.channel),thicknessMapUv:Ge&&g(v.thicknessMap.channel),alphaMapUv:oe&&g(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Kt||k),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Et||oe),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Kt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ne,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ze,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:Et&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===rt,decodeVideoTextureEmissive:dn&&v.emissiveMap.isVideoTexture===!0&&qe.getTransfer(v.emissiveMap.colorSpace)===rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ht,flipSided:v.side===hn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function m(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)T.push(C),T.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(T,v),x(T,v),T.push(s.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function p(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let T=f[v.type],C;if(T){let R=Ni[T];C=ng.clone(R.uniforms)}else C=v.uniforms;return C}function y(v,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new FM(s,T,v,i),c.push(C),u.set(T,C)),C}function S(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:b,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:w}}function zM(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function VM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Sg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let x=s[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},s[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=m,x.group=p),e++,x}function l(h,f,g,_,m,p){let x=o(h,f,g,_,m,p);g.transmission>0?n.push(x):g.transparent===!0?i.push(x):t.push(x)}function c(h,f,g,_,m,p){let x=o(h,f,g,_,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function u(h,f,g){t.length>1&&t.sort(h||VM),n.length>1&&n.sort(f||Sg),i.length>1&&i.sort(f||Sg),g&&(t.reverse(),n.reverse(),i.reverse())}function d(){for(let h=e,f=s.length;h<f;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function HM(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Mg,s.set(n,[a])):i>=r.length?(a=new Mg,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function GM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new _e};break;case"SpotLight":t={position:new I,direction:new I,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function WM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function qM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $M(s){let e=new GM,t=WM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new Se,a=new Se;function o(c){let u=0,d=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,b=0,y=0,S=0,E=0,w=0;c.sort(qM);for(let T=0,C=c.length;T<C;T++){let R=c[T],L=R.color,D=R.intensity,U=R.distance,P=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ps?P=R.shadow.map.texture:P=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=L.r*D,d+=L.g*D,h+=L.b*D;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],D);w++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,Y=t.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=F,f++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(L).multiplyScalar(D),F.distance=U,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[_]=F;let H=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,H.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[_]=H.matrix,R.castShadow){let Y=t.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=P,y++}_++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(L).multiplyScalar(D),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let H=R.shadow,Y=t.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(D),F.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=F,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let v=n.hash;(v.directionalLength!==f||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==m||v.hemiLength!==p||v.numDirectionalShadows!==x||v.numPointShadows!==b||v.numSpotShadows!==y||v.numSpotMaps!==S||v.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,v.directionalLength=f,v.pointLength=g,v.spotLength=_,v.rectAreaLength=m,v.hemiLength=p,v.numDirectionalShadows=x,v.numPointShadows=b,v.numSpotShadows=y,v.numSpotMaps=S,v.numLightProbes=w,n.version=XM++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Eg(s){let e=new $M(s),t=[],n=[],i=[];function r(h){d.camera=h,t.length=0,n.length=0,i.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){i.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function YM(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Eg(s),e.set(i,[o])):r>=a.length?(o=new Eg(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function QM(s,e,t){let n=new Ki,i=new be,r=new be,a=new ut,o=new Ql,l=new ec,c={},u=t.maxTextureSize,d={[vn]:hn,[hn]:vn,[Ht]:Ht},h=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:jM,fragmentShader:ZM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let p=this.type;this.render=function(E,w,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===vm&&(we("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=_o);let T=s.getRenderTarget(),C=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Pi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==this.type;D&&w.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(P=>P.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,P=E.length;U<P;U++){let F=E[U],H=F.shadow;if(H===void 0){we("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let Y=H.getFrameExtents();i.multiply(Y),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Y.x),i.x=r.x*Y.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Y.y),i.y=r.y*Y.y,H.mapSize.y=r.y));let ee=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ee,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ta){if(F.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Xn(i.x,i.y,{format:Ps,type:Li,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new Qi(i.x,i.y,wn),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=wi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zt,H.map.depthTexture.magFilter=zt}else F.isPointLight?(H.map=new tu(i.x),H.map.depthTexture=new Kl(i.x,ii)):(H.map=new Xn(i.x,i.y),H.map.depthTexture=new Qi(i.x,i.y,ii)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=wi,this.type===_o?(H.map.depthTexture.compareFunction=ee?Kc:Zc,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zt,H.map.depthTexture.magFilter=zt);H.camera.updateProjectionMatrix()}let se=H.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<se;ne++){if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,ne),s.clear();else{ne===0&&(s.setRenderTarget(H.map),s.clear());let he=H.getViewport(ne);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),L.viewport(a)}if(F.isPointLight){let he=H.camera,ze=H.matrix,Je=F.distance||he.far;Je!==he.far&&(he.far=Je,he.updateProjectionMatrix()),Po.setFromMatrixPosition(F.matrixWorld),he.position.copy(Po),Dh.copy(he.position),Dh.add(KM[ne]),he.up.copy(JM[ne]),he.lookAt(Dh),he.updateMatrixWorld(),ze.makeTranslation(-Po.x,-Po.y,-Po.z),Tg.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Tg,he.coordinateSystem,he.reversedDepth)}else H.updateMatrices(F);n=H.getFrustum(),y(w,v,H.camera,F,this.type)}H.isPointLightShadow!==!0&&this.type===ta&&x(H,v),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,C,R)};function x(E,w){let v=e.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xn(i.x,i.y,{format:Ps,type:Li})),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(w,null,v,h,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(w,null,v,f,_,null)}function b(E,w,v,T){let C=null,R=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)C=R;else if(C=v.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=C.uuid,D=w.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let P=U[D];P===void 0&&(P=C.clone(),U[D]=P,w.addEventListener("dispose",S)),C=P}if(C.visible=w.visible,C.wireframe=w.wireframe,T===ta?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:d[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=s.properties.get(C);L.light=v}return C}function y(E,w,v,T,C){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===ta)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let D=e.update(E),U=E.material;if(Array.isArray(U)){let P=D.groups;for(let F=0,H=P.length;F<H;F++){let Y=P[F],ee=U[Y.materialIndex];if(ee&&ee.visible){let se=b(E,ee,T,C);E.onBeforeShadow(s,E,w,v,D,se,Y),s.renderBufferDirect(v,null,D,se,E,Y),E.onAfterShadow(s,E,w,v,D,se,Y)}}}else if(U.visible){let P=b(E,U,T,C);E.onBeforeShadow(s,E,w,v,D,P,null),s.renderBufferDirect(v,null,D,P,E,null),E.onAfterShadow(s,E,w,v,D,P,null)}}let L=E.children;for(let D=0,U=L.length;D<U;D++)y(L[D],w,v,T,C)}function S(E){E.target.removeEventListener("dispose",S);for(let v in c){let T=c[v],C=E.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function eE(s,e){function t(){let O=!1,oe=new ut,J=null,de=new ut(0,0,0,0);return{setMask:function(ye){J!==ye&&!O&&(s.colorMask(ye,ye,ye,ye),J=ye)},setLocked:function(ye){O=ye},setClear:function(ye,te,Ae,Ee,Bt){Bt===!0&&(ye*=Ee,te*=Ee,Ae*=Ee),oe.set(ye,te,Ae,Ee),de.equals(oe)===!1&&(s.clearColor(ye,te,Ae,Ee),de.copy(oe))},reset:function(){O=!1,J=null,de.set(-1,0,0,0)}}}function n(){let O=!1,oe=!1,J=null,de=null,ye=null;return{setReversed:function(te){if(oe!==te){let Ae=e.get("EXT_clip_control");te?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),oe=te;let Ee=ye;ye=null,this.setClear(Ee)}},getReversed:function(){return oe},setTest:function(te){te?ie(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(te){J!==te&&!O&&(s.depthMask(te),J=te)},setFunc:function(te){if(oe&&(te=eg[te]),de!==te){switch(te){case Ol:s.depthFunc(s.NEVER);break;case Ul:s.depthFunc(s.ALWAYS);break;case kl:s.depthFunc(s.LESS);break;case tr:s.depthFunc(s.LEQUAL);break;case zl:s.depthFunc(s.EQUAL);break;case Vl:s.depthFunc(s.GEQUAL);break;case Hl:s.depthFunc(s.GREATER);break;case Gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=te}},setLocked:function(te){O=te},setClear:function(te){ye!==te&&(ye=te,oe&&(te=1-te),s.clearDepth(te))},reset:function(){O=!1,J=null,de=null,ye=null,oe=!1}}}function i(){let O=!1,oe=null,J=null,de=null,ye=null,te=null,Ae=null,Ee=null,Bt=null;return{setTest:function(St){O||(St?ie(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(St){oe!==St&&!O&&(s.stencilMask(St),oe=St)},setFunc:function(St,bi,Si){(J!==St||de!==bi||ye!==Si)&&(s.stencilFunc(St,bi,Si),J=St,de=bi,ye=Si)},setOp:function(St,bi,Si){(te!==St||Ae!==bi||Ee!==Si)&&(s.stencilOp(St,bi,Si),te=St,Ae=bi,Ee=Si)},setLocked:function(St){O=St},setClear:function(St){Bt!==St&&(s.clearStencil(St),Bt=St)},reset:function(){O=!1,oe=null,J=null,de=null,ye=null,te=null,Ae=null,Ee=null,Bt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,b=null,y=null,S=null,E=null,w=null,v=new _e(0,0,0),T=0,C=!1,R=null,L=null,D=null,U=null,P=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(ee)[1]),H=Y>=1):ee.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),H=Y>=2);let se=null,ne={},he=s.getParameter(s.SCISSOR_BOX),ze=s.getParameter(s.VIEWPORT),Je=new ut().fromArray(he),Xe=new ut().fromArray(ze);function K(O,oe,J,de){let ye=new Uint8Array(4),te=s.createTexture();s.bindTexture(O,te),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ae=0;Ae<J;Ae++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(oe+Ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return te}let ae={};ae[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(s.DEPTH_TEST),a.setFunc(tr),Xt(!1),Kt(sh),ie(s.CULL_FACE),nt(Pi);function ie(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function Ne(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Ve(O,oe){return h[O]!==oe?(s.bindFramebuffer(O,oe),h[O]=oe,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function Be(O,oe){let J=g,de=!1;if(O){J=f.get(oe),J===void 0&&(J=[],f.set(oe,J));let ye=O.textures;if(J.length!==ye.length||J[0]!==s.COLOR_ATTACHMENT0){for(let te=0,Ae=ye.length;te<Ae;te++)J[te]=s.COLOR_ATTACHMENT0+te;J.length=ye.length,de=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,de=!0);de&&s.drawBuffers(J)}function Et(O){return _!==O?(s.useProgram(O),_=O,!0):!1}let Ke={[vs]:s.FUNC_ADD,[Sm]:s.FUNC_SUBTRACT,[Mm]:s.FUNC_REVERSE_SUBTRACT};Ke[Em]=s.MIN,Ke[Tm]=s.MAX;let pt={[wm]:s.ZERO,[Am]:s.ONE,[Im]:s.SRC_COLOR,[Dl]:s.SRC_ALPHA,[Nm]:s.SRC_ALPHA_SATURATE,[Lm]:s.DST_COLOR,[Rm]:s.DST_ALPHA,[Cm]:s.ONE_MINUS_SRC_COLOR,[Fl]:s.ONE_MINUS_SRC_ALPHA,[Bm]:s.ONE_MINUS_DST_COLOR,[Pm]:s.ONE_MINUS_DST_ALPHA,[Dm]:s.CONSTANT_COLOR,[Fm]:s.ONE_MINUS_CONSTANT_COLOR,[Om]:s.CONSTANT_ALPHA,[Um]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(O,oe,J,de,ye,te,Ae,Ee,Bt,St){if(O===Pi){m===!0&&(Ne(s.BLEND),m=!1);return}if(m===!1&&(ie(s.BLEND),m=!0),O!==bm){if(O!==p||St!==C){if((x!==vs||S!==vs)&&(s.blendEquation(s.FUNC_ADD),x=vs,S=vs),St)switch(O){case er:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rh:s.blendFunc(s.ONE,s.ONE);break;case ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Fe("WebGLState: Invalid blending: ",O);break}else switch(O){case er:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ah:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",O);break}b=null,y=null,E=null,w=null,v.set(0,0,0),T=0,p=O,C=St}return}ye=ye||oe,te=te||J,Ae=Ae||de,(oe!==x||ye!==S)&&(s.blendEquationSeparate(Ke[oe],Ke[ye]),x=oe,S=ye),(J!==b||de!==y||te!==E||Ae!==w)&&(s.blendFuncSeparate(pt[J],pt[de],pt[te],pt[Ae]),b=J,y=de,E=te,w=Ae),(Ee.equals(v)===!1||Bt!==T)&&(s.blendColor(Ee.r,Ee.g,Ee.b,Bt),v.copy(Ee),T=Bt),p=O,C=!1}function et(O,oe){O.side===Ht?Ne(s.CULL_FACE):ie(s.CULL_FACE);let J=O.side===hn;oe&&(J=!J),Xt(J),O.blending===er&&O.transparent===!1?nt(Pi):nt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let de=O.stencilWrite;o.setTest(de),de&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),dn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(O){R!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),R=O)}function Kt(O){O!==_m?(ie(s.CULL_FACE),O!==L&&(O===sh?s.cullFace(s.BACK):O===xm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),L=O}function on(O){O!==D&&(H&&s.lineWidth(O),D=O)}function dn(O,oe,J){O?(ie(s.POLYGON_OFFSET_FILL),(U!==oe||P!==J)&&(U=oe,P=J,a.getReversed()&&(oe=-oe),s.polygonOffset(oe,J))):Ne(s.POLYGON_OFFSET_FILL)}function Lt(O){O?ie(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function qt(O){O===void 0&&(O=s.TEXTURE0+F-1),se!==O&&(s.activeTexture(O),se=O)}function k(O,oe,J){J===void 0&&(se===null?J=s.TEXTURE0+F-1:J=se);let de=ne[J];de===void 0&&(de={type:void 0,texture:void 0},ne[J]=de),(de.type!==O||de.texture!==oe)&&(se!==J&&(s.activeTexture(J),se=J),s.bindTexture(O,oe||ae[O]),de.type=O,de.texture=oe)}function Ln(){let O=ne[se];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ot(){try{s.compressedTexImage2D(...arguments)}catch(O){Fe("WebGLState:",O)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(O){Fe("WebGLState:",O)}}function M(){try{s.texSubImage2D(...arguments)}catch(O){Fe("WebGLState:",O)}}function V(){try{s.texSubImage3D(...arguments)}catch(O){Fe("WebGLState:",O)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(O){Fe("WebGLState:",O)}}function j(){try{s.compressedTexSubImage3D(...arguments)}catch(O){Fe("WebGLState:",O)}}function re(){try{s.texStorage2D(...arguments)}catch(O){Fe("WebGLState:",O)}}function le(){try{s.texStorage3D(...arguments)}catch(O){Fe("WebGLState:",O)}}function Z(){try{s.texImage2D(...arguments)}catch(O){Fe("WebGLState:",O)}}function Q(){try{s.texImage3D(...arguments)}catch(O){Fe("WebGLState:",O)}}function ce(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function Ie(O,oe){d[O]!==oe&&(s.pixelStorei(O,oe),d[O]=oe)}function fe(O){Je.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Je.copy(O))}function ue(O){Xe.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Xe.copy(O))}function Le(O,oe){let J=c.get(oe);J===void 0&&(J=new WeakMap,c.set(oe,J));let de=J.get(O);de===void 0&&(de=s.getUniformBlockIndex(oe,O.name),J.set(O,de))}function De(O,oe){let de=c.get(oe).get(O);l.get(oe)!==de&&(s.uniformBlockBinding(oe,de,O.__bindingPointIndex),l.set(oe,de))}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},se=null,ne={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,b=null,y=null,S=null,E=null,w=null,v=new _e(0,0,0),T=0,C=!1,R=null,L=null,D=null,U=null,P=null,Je.set(0,0,s.canvas.width,s.canvas.height),Xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ne,bindFramebuffer:Ve,drawBuffers:Be,useProgram:Et,setBlending:nt,setMaterial:et,setFlipSided:Xt,setCullFace:Kt,setLineWidth:on,setPolygonOffset:dn,setScissorTest:Lt,activeTexture:qt,bindTexture:k,unbindTexture:Ln,compressedTexImage2D:ot,compressedTexImage3D:B,texImage2D:Z,texImage3D:Q,pixelStorei:Ie,getParameter:ce,updateUBOMapping:Le,uniformBlockBinding:De,texStorage2D:re,texStorage3D:le,texSubImage2D:M,texSubImage3D:V,compressedTexSubImage2D:X,compressedTexSubImage3D:j,scissor:fe,viewport:ue,reset:Ge}}function tE(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(B,M){return g?new OffscreenCanvas(B,M):Wr("canvas")}function m(B,M,V){let X=1,j=ot(B);if((j.width>V||j.height>V)&&(X=V/Math.max(j.width,j.height)),X<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let re=Math.floor(X*j.width),le=Math.floor(X*j.height);h===void 0&&(h=_(re,le));let Z=M?_(re,le):h;return Z.width=re,Z.height=le,Z.getContext("2d").drawImage(B,0,0,re,le),we("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+le+")."),Z}else return"data"in B&&we("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),B;return B}function p(B){return B.generateMipmaps}function x(B){s.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(B,M,V,X,j,re=!1){if(B!==null){if(s[B]!==void 0)return s[B];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let le;X&&(le=e.get("EXT_texture_norm16"),le||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===s.RED&&(V===s.FLOAT&&(Z=s.R32F),V===s.HALF_FLOAT&&(Z=s.R16F),V===s.UNSIGNED_BYTE&&(Z=s.R8),V===s.UNSIGNED_SHORT&&le&&(Z=le.R16_EXT),V===s.SHORT&&le&&(Z=le.R16_SNORM_EXT)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.R8UI),V===s.UNSIGNED_SHORT&&(Z=s.R16UI),V===s.UNSIGNED_INT&&(Z=s.R32UI),V===s.BYTE&&(Z=s.R8I),V===s.SHORT&&(Z=s.R16I),V===s.INT&&(Z=s.R32I)),M===s.RG&&(V===s.FLOAT&&(Z=s.RG32F),V===s.HALF_FLOAT&&(Z=s.RG16F),V===s.UNSIGNED_BYTE&&(Z=s.RG8),V===s.UNSIGNED_SHORT&&le&&(Z=le.RG16_EXT),V===s.SHORT&&le&&(Z=le.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RG8UI),V===s.UNSIGNED_SHORT&&(Z=s.RG16UI),V===s.UNSIGNED_INT&&(Z=s.RG32UI),V===s.BYTE&&(Z=s.RG8I),V===s.SHORT&&(Z=s.RG16I),V===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),V===s.UNSIGNED_INT&&(Z=s.RGB32UI),V===s.BYTE&&(Z=s.RGB8I),V===s.SHORT&&(Z=s.RGB16I),V===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),V===s.UNSIGNED_INT&&(Z=s.RGBA32UI),V===s.BYTE&&(Z=s.RGBA8I),V===s.SHORT&&(Z=s.RGBA16I),V===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&(V===s.UNSIGNED_SHORT&&le&&(Z=le.RGB16_EXT),V===s.SHORT&&le&&(Z=le.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),M===s.RGBA){let Q=re?Xa:qe.getTransfer(j);V===s.FLOAT&&(Z=s.RGBA32F),V===s.HALF_FLOAT&&(Z=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Z=Q===rt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&le&&(Z=le.RGBA16_EXT),V===s.SHORT&&le&&(Z=le.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function S(B,M){let V;return B?M===null||M===ii||M===sa?V=s.DEPTH24_STENCIL8:M===wn?V=s.DEPTH32F_STENCIL8:M===ia&&(V=s.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ii||M===sa?V=s.DEPTH_COMPONENT24:M===wn?V=s.DEPTH_COMPONENT32F:M===ia&&(V=s.DEPTH_COMPONENT16),V}function E(B,M){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==zt&&B.minFilter!==Vt?Math.log2(Math.max(M.width,M.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?M.mipmaps.length:1}function w(B){let M=B.target;M.removeEventListener("dispose",w),T(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&d.delete(M)}function v(B){let M=B.target;M.removeEventListener("dispose",v),R(M)}function T(B){let M=n.get(B);if(M.__webglInit===void 0)return;let V=B.source,X=f.get(V);if(X){let j=X[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(B),Object.keys(X).length===0&&f.delete(V)}n.remove(B)}function C(B){let M=n.get(B);s.deleteTexture(M.__webglTexture);let V=B.source,X=f.get(V);delete X[M.__cacheKey],a.memory.textures--}function R(B){let M=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let j=0;j<M.__webglFramebuffer[X].length;j++)s.deleteFramebuffer(M.__webglFramebuffer[X][j]);else s.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)s.deleteFramebuffer(M.__webglFramebuffer[X]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=B.textures;for(let X=0,j=V.length;X<j;X++){let re=n.get(V[X]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(V[X])}n.remove(B)}let L=0;function D(){L=0}function U(){return L}function P(B){L=B}function F(){let B=L;return B>=i.maxTextures&&we("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),L+=1,B}function H(B){let M=[];return M.push(B.wrapS),M.push(B.wrapT),M.push(B.wrapR||0),M.push(B.magFilter),M.push(B.minFilter),M.push(B.anisotropy),M.push(B.internalFormat),M.push(B.format),M.push(B.type),M.push(B.generateMipmaps),M.push(B.premultiplyAlpha),M.push(B.flipY),M.push(B.unpackAlignment),M.push(B.colorSpace),M.join()}function Y(B,M){let V=n.get(B);if(B.isVideoTexture&&k(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&V.__version!==B.version){let X=B.image;if(X===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(V,B,M);return}}else B.isExternalTexture&&(V.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function ee(B,M){let V=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&V.__version!==B.version){Ne(V,B,M);return}else B.isExternalTexture&&(V.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function se(B,M){let V=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&V.__version!==B.version){Ne(V,B,M);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function ne(B,M){let V=n.get(B);if(B.isCubeDepthTexture!==!0&&B.version>0&&V.__version!==B.version){Ve(V,B,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}let he={[Wn]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Hr]:s.MIRRORED_REPEAT},ze={[zt]:s.NEAREST,[hc]:s.NEAREST_MIPMAP_NEAREST,[or]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[na]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},Je={[Xm]:s.NEVER,[Zm]:s.ALWAYS,[qm]:s.LESS,[Zc]:s.LEQUAL,[$m]:s.EQUAL,[Kc]:s.GEQUAL,[Ym]:s.GREATER,[jm]:s.NOTEQUAL};function Xe(B,M){if(M.type===wn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vt||M.magFilter===na||M.magFilter===or||M.magFilter===_i||M.minFilter===Vt||M.minFilter===na||M.minFilter===or||M.minFilter===_i)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,he[M.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,he[M.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,he[M.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,ze[M.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,ze[M.minFilter]),M.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,Je[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===zt||M.minFilter!==or&&M.minFilter!==_i||M.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(B,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function K(B,M){let V=!1;B.__webglInit===void 0&&(B.__webglInit=!0,M.addEventListener("dispose",w));let X=M.source,j=f.get(X);j===void 0&&(j={},f.set(X,j));let re=H(M);if(re!==B.__cacheKey){j[re]===void 0&&(j[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[re].usedTimes++;let le=j[B.__cacheKey];le!==void 0&&(j[B.__cacheKey].usedTimes--,le.usedTimes===0&&C(M)),B.__cacheKey=re,B.__webglTexture=j[re].texture}return V}function ae(B,M,V){return Math.floor(Math.floor(B/V)/M)}function ie(B,M,V,X){let re=B.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,V,X,M.data);else{re.sort((Ie,fe)=>Ie.start-fe.start);let le=0;for(let Ie=1;Ie<re.length;Ie++){let fe=re[le],ue=re[Ie],Le=fe.start+fe.count,De=ae(ue.start,M.width,4),Ge=ae(fe.start,M.width,4);ue.start<=Le+1&&De===Ge&&ae(ue.start+ue.count-1,M.width,4)===De?fe.count=Math.max(fe.count,ue.start+ue.count-fe.start):(++le,re[le]=ue)}re.length=le+1;let Z=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Ie=0,fe=re.length;Ie<fe;Ie++){let ue=re[Ie],Le=Math.floor(ue.start/4),De=Math.ceil(ue.count/4),Ge=Le%M.width,O=Math.floor(Le/M.width),oe=De,J=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(s.UNPACK_SKIP_ROWS,O),t.texSubImage2D(s.TEXTURE_2D,0,Ge,O,oe,J,V,X,M.data)}B.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce)}}function Ne(B,M,V){let X=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=s.TEXTURE_3D);let j=K(B,M),re=M.source;t.bindTexture(X,B.__webglTexture,s.TEXTURE0+V);let le=n.get(re);if(re.version!==le.__version||j===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let J=qe.getPrimaries(qe.workingColorSpace),de=M.colorSpace===rs?null:qe.getPrimaries(M.colorSpace),ye=M.colorSpace===rs||J===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=m(M.image,!1,i.maxTextureSize);Q=Ln(M,Q);let ce=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),fe=y(M.internalFormat,ce,Ie,M.normalized,M.colorSpace,M.isVideoTexture);Xe(X,M);let ue,Le=M.mipmaps,De=M.isVideoTexture!==!0,Ge=le.__version===void 0||j===!0,O=re.dataReady,oe=E(M,Q);if(M.isDepthTexture)fe=S(M.format===Rs,M.type),Ge&&(De?t.texStorage2D(s.TEXTURE_2D,1,fe,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,fe,Q.width,Q.height,0,ce,Ie,null));else if(M.isDataTexture)if(Le.length>0){De&&Ge&&t.texStorage2D(s.TEXTURE_2D,oe,fe,Le[0].width,Le[0].height);for(let J=0,de=Le.length;J<de;J++)ue=Le[J],De?O&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,Ie,ue.data):t.texImage2D(s.TEXTURE_2D,J,fe,ue.width,ue.height,0,ce,Ie,ue.data);M.generateMipmaps=!1}else De?(Ge&&t.texStorage2D(s.TEXTURE_2D,oe,fe,Q.width,Q.height),O&&ie(M,Q,ce,Ie)):t.texImage2D(s.TEXTURE_2D,0,fe,Q.width,Q.height,0,ce,Ie,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){De&&Ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,fe,Le[0].width,Le[0].height,Q.depth);for(let J=0,de=Le.length;J<de;J++)if(ue=Le[J],M.format!==An)if(ce!==null)if(De){if(O)if(M.layerUpdates.size>0){let ye=Ih(ue.width,ue.height,M.format,M.type);for(let te of M.layerUpdates){let Ae=ue.data.subarray(te*ye/ue.data.BYTES_PER_ELEMENT,(te+1)*ye/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,te,ue.width,ue.height,1,ce,Ae)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,Q.depth,ce,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,fe,ue.width,ue.height,Q.depth,0,ue.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,Q.depth,ce,Ie,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,fe,ue.width,ue.height,Q.depth,0,ce,Ie,ue.data)}else{De&&Ge&&t.texStorage2D(s.TEXTURE_2D,oe,fe,Le[0].width,Le[0].height);for(let J=0,de=Le.length;J<de;J++)ue=Le[J],M.format!==An?ce!==null?De?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,J,fe,ue.width,ue.height,0,ue.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?O&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ue.width,ue.height,ce,Ie,ue.data):t.texImage2D(s.TEXTURE_2D,J,fe,ue.width,ue.height,0,ce,Ie,ue.data)}else if(M.isDataArrayTexture)if(De){if(Ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,fe,Q.width,Q.height,Q.depth),O)if(M.layerUpdates.size>0){let J=Ih(Q.width,Q.height,M.format,M.type);for(let de of M.layerUpdates){let ye=Q.data.subarray(de*J/Q.data.BYTES_PER_ELEMENT,(de+1)*J/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,Q.width,Q.height,1,ce,Ie,ye)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,Ie,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,fe,Q.width,Q.height,Q.depth,0,ce,Ie,Q.data);else if(M.isData3DTexture)De?(Ge&&t.texStorage3D(s.TEXTURE_3D,oe,fe,Q.width,Q.height,Q.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,Ie,Q.data)):t.texImage3D(s.TEXTURE_3D,0,fe,Q.width,Q.height,Q.depth,0,ce,Ie,Q.data);else if(M.isFramebufferTexture){if(Ge)if(De)t.texStorage2D(s.TEXTURE_2D,oe,fe,Q.width,Q.height);else{let J=Q.width,de=Q.height;for(let ye=0;ye<oe;ye++)t.texImage2D(s.TEXTURE_2D,ye,fe,J,de,0,ce,Ie,null),J>>=1,de>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let J=s.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),Q.parentNode!==J){J.appendChild(Q),d.add(M),J.onpaint=de=>{let ye=de.changedElements;for(let te of d)ye.includes(te.image)&&(te.needsUpdate=!0)},J.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let ye=s.RGBA,te=s.RGBA,Ae=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ye,te,Ae,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(De&&Ge){let J=ot(Le[0]);t.texStorage2D(s.TEXTURE_2D,oe,fe,J.width,J.height)}for(let J=0,de=Le.length;J<de;J++)ue=Le[J],De?O&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ce,Ie,ue):t.texImage2D(s.TEXTURE_2D,J,fe,ce,Ie,ue);M.generateMipmaps=!1}else if(De){if(Ge){let J=ot(Q);t.texStorage2D(s.TEXTURE_2D,oe,fe,J.width,J.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,Ie,Q)}else t.texImage2D(s.TEXTURE_2D,0,fe,ce,Ie,Q);p(M)&&x(X),le.__version=re.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function Ve(B,M,V){if(M.image.length!==6)return;let X=K(B,M),j=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+V);let re=n.get(j);if(j.version!==re.__version||X===!0){t.activeTexture(s.TEXTURE0+V);let le=qe.getPrimaries(qe.workingColorSpace),Z=M.colorSpace===rs?null:qe.getPrimaries(M.colorSpace),Q=M.colorSpace===rs||le===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,Ie=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let te=0;te<6;te++)!ce&&!Ie?fe[te]=m(M.image[te],!0,i.maxCubemapSize):fe[te]=Ie?M.image[te].image:M.image[te],fe[te]=Ln(M,fe[te]);let ue=fe[0],Le=r.convert(M.format,M.colorSpace),De=r.convert(M.type),Ge=y(M.internalFormat,Le,De,M.normalized,M.colorSpace),O=M.isVideoTexture!==!0,oe=re.__version===void 0||X===!0,J=j.dataReady,de=E(M,ue);Xe(s.TEXTURE_CUBE_MAP,M);let ye;if(ce){O&&oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Ge,ue.width,ue.height);for(let te=0;te<6;te++){ye=fe[te].mipmaps;for(let Ae=0;Ae<ye.length;Ae++){let Ee=ye[Ae];M.format!==An?Le!==null?O?J&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,0,0,Ee.width,Ee.height,Le,Ee.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,Ge,Ee.width,Ee.height,0,Ee.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,0,0,Ee.width,Ee.height,Le,De,Ee.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,Ge,Ee.width,Ee.height,0,Le,De,Ee.data)}}}else{if(ye=M.mipmaps,O&&oe){ye.length>0&&de++;let te=ot(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Ge,te.width,te.height)}for(let te=0;te<6;te++)if(Ie){O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,fe[te].width,fe[te].height,Le,De,fe[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,fe[te].width,fe[te].height,0,Le,De,fe[te].data);for(let Ae=0;Ae<ye.length;Ae++){let Bt=ye[Ae].image[te].image;O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,0,0,Bt.width,Bt.height,Le,De,Bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,Ge,Bt.width,Bt.height,0,Le,De,Bt.data)}}else{O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le,De,fe[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,Le,De,fe[te]);for(let Ae=0;Ae<ye.length;Ae++){let Ee=ye[Ae];O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,0,0,Le,De,Ee.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,Ge,Le,De,Ee.image[te])}}}p(M)&&x(s.TEXTURE_CUBE_MAP),re.__version=j.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function Be(B,M,V,X,j,re){let le=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),Q=y(V.internalFormat,le,Z,V.normalized,V.colorSpace),ce=n.get(M),Ie=n.get(V);if(Ie.__renderTarget=M,!ce.__hasExternalTextures){let fe=Math.max(1,M.width>>re),ue=Math.max(1,M.height>>re);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,re,Q,fe,ue,M.depth,0,le,Z,null):t.texImage2D(j,re,Q,fe,ue,0,le,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,B),qt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,j,Ie.__webglTexture,0,Lt(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,j,Ie.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(B,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,B),M.depthBuffer){let X=M.depthTexture,j=X&&X.isDepthTexture?X.type:null,re=S(M.stencilBuffer,j),le=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;qt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt(M),re,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt(M),re,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,re,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,B)}else{let X=M.textures;for(let j=0;j<X.length;j++){let re=X[j],le=r.convert(re.format,re.colorSpace),Z=r.convert(re.type),Q=y(re.internalFormat,le,Z,re.normalized,re.colorSpace);qt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt(M),Q,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt(M),Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ke(B,M,V){let X=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,B),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);if(j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X){if(j.__webglInit===void 0&&(j.__webglInit=!0,M.depthTexture.addEventListener("dispose",w)),j.__webglTexture===void 0){j.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Xe(s.TEXTURE_CUBE_MAP,M.depthTexture);let ce=r.convert(M.depthTexture.format),Ie=r.convert(M.depthTexture.type),fe;M.depthTexture.format===wi?fe=s.DEPTH_COMPONENT24:M.depthTexture.format===Rs&&(fe=s.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,fe,M.width,M.height,0,ce,Ie,null)}}else Y(M.depthTexture,0);let re=j.__webglTexture,le=Lt(M),Z=X?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,Q=M.depthTexture.format===Rs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===wi)qt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,Z,re,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Q,Z,re,0);else if(M.depthTexture.format===Rs)qt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,Z,re,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Q,Z,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(B){let M=n.get(B),V=B.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==B.depthTexture){let X=B.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=X}if(B.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let X=0;X<6;X++)Ke(M.__webglFramebuffer[X],B,X);else{let X=B.texture.mipmaps;X&&X.length>0?Ke(M.__webglFramebuffer[0],B,0):Ke(M.__webglFramebuffer,B,0)}else if(V){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=s.createRenderbuffer(),Et(M.__webglDepthbuffer[X],B,!1);else{let j=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,re)}}else{let X=B.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Et(M.__webglDepthbuffer,B,!1);else{let j=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(B,M,V){let X=n.get(B);M!==void 0&&Be(X.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&pt(B)}function et(B){let M=B.texture,V=n.get(B),X=n.get(M);B.addEventListener("dispose",v);let j=B.textures,re=B.isWebGLCubeRenderTarget===!0,le=j.length>1;if(le||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=M.version,a.memory.textures++),re){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let Q=0;Q<M.mipmaps.length;Q++)V.__webglFramebuffer[Z][Q]=s.createFramebuffer()}else V.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)V.__webglFramebuffer[Z]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(le)for(let Z=0,Q=j.length;Z<Q;Z++){let ce=n.get(j[Z]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(B.samples>0&&qt(B)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let Q=j[Z];V.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let ce=r.convert(Q.format,Q.colorSpace),Ie=r.convert(Q.type),fe=y(Q.internalFormat,ce,Ie,Q.normalized,Q.colorSpace,B.isXRRenderTarget===!0),ue=Lt(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,fe,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Et(V.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Xe(s.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps&&M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Be(V.__webglFramebuffer[Z][Q],B,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Be(V.__webglFramebuffer[Z],B,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);p(M)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let Z=0,Q=j.length;Z<Q;Z++){let ce=j[Z],Ie=n.get(ce),fe=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(fe=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,Ie.__webglTexture),Xe(fe,ce),Be(V.__webglFramebuffer,B,ce,s.COLOR_ATTACHMENT0+Z,fe,0),p(ce)&&x(fe)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Z=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,X.__webglTexture),Xe(Z,M),M.mipmaps&&M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Be(V.__webglFramebuffer[Q],B,M,s.COLOR_ATTACHMENT0,Z,Q);else Be(V.__webglFramebuffer,B,M,s.COLOR_ATTACHMENT0,Z,0);p(M)&&x(Z),t.unbindTexture()}B.depthBuffer&&pt(B)}function Xt(B){let M=B.textures;for(let V=0,X=M.length;V<X;V++){let j=M[V];if(p(j)){let re=b(B),le=n.get(j).__webglTexture;t.bindTexture(re,le),x(re),t.unbindTexture()}}}let Kt=[],on=[];function dn(B){if(B.samples>0){if(qt(B)===!1){let M=B.textures,V=B.width,X=B.height,j=s.COLOR_BUFFER_BIT,re=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=n.get(B),Z=M.length>1;if(Z)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let Q=B.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Ie=n.get(M[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ie,0)}s.blitFramebuffer(0,0,V,X,0,0,V,X,j,s.NEAREST),l===!0&&(Kt.length=0,on.length=0,Kt.push(s.COLOR_ATTACHMENT0+ce),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Kt.push(re),on.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,on)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Ie=n.get(M[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,Ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let M=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Lt(B){return Math.min(i.maxSamples,B.samples)}function qt(B){let M=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function k(B){let M=a.render.frame;u.get(B)!==M&&(u.set(B,M),B.update())}function Ln(B,M){let V=B.colorSpace,X=B.format,j=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||V!==In&&V!==rs&&(qe.getTransfer(V)===rt?(X!==An||j!==On)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",V)),M}function ot(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.getTextureUnits=U,this.setTextureUnits=P,this.setTexture2D=Y,this.setTexture2DArray=ee,this.setTexture3D=se,this.setTextureCube=ne,this.rebindTextures=nt,this.setupRenderTarget=et,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=qt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function nE(s,e){function t(n,i=rs){let r,a=qe.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===pc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return s.BYTE;if(n===yh)return s.SHORT;if(n===ia)return s.UNSIGNED_SHORT;if(n===fc)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===Li)return s.HALF_FLOAT;if(n===vh)return s.ALPHA;if(n===bh)return s.RGB;if(n===An)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===Rs)return s.DEPTH_STENCIL;if(n===gc)return s.RED;if(n===bo)return s.RED_INTEGER;if(n===Ps)return s.RG;if(n===yc)return s.RG_INTEGER;if(n===_c)return s.RGBA_INTEGER;if(n===So||n===Mo||n===Eo||n===To)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===vc||n===bc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Ec||n===Tc||n===wc||n===Ac||n===wo||n===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Ec)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wc)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Rc||n===Pc||n===Lc||n===Bc||n===Nc||n===Dc||n===Fc||n===Oc||n===Uc||n===kc||n===zc||n===Vc||n===Hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Wc||n===Xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===$c||n===Ao||n===Yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function aE(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,y=x.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(rE.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function oE(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let E=S.program;n.uniformBlockBinding(y,E)}function c(y,S){let E=i[y.id];E===void 0&&(m(y),E=u(y),i[y.id]=E,y.addEventListener("dispose",x));let w=S.program;n.updateUBOMapping(y,w);let v=e.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function u(y){let S=d();y.__bindingPointIndex=S;let E=s.createBuffer(),w=y.__size,v=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,w,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,E),E}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Fe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let S=i[y.id],E=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let v=0,T=E.length;v<T;v++){let C=E[v];if(Array.isArray(C))for(let R=0,L=C.length;R<L;R++)f(C[R],v,R,w);else f(C,v,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,S,E,w){if(_(y,S,E,w)===!0){let v=y.__offset,T=y.value;if(Array.isArray(T)){let C=0;for(let R=0;R<T.length;R++){let L=T[R],D=p(L);g(L,y.__data,C),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(C+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,y.__data)}}function g(y,S,E){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,E)}function _(y,S,E,w){let v=y.value,T=S+"_"+E;if(w[T]===void 0)return typeof v=="number"||typeof v=="boolean"?w[T]=v:ArrayBuffer.isView(v)?w[T]=v.slice():w[T]=v.clone(),!0;{let C=w[T];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return w[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(y){let S=y.uniforms,E=0,w=16;for(let T=0,C=S.length;T<C;T++){let R=Array.isArray(S[T])?S[T]:[S[T]];for(let L=0,D=R.length;L<D;L++){let U=R[L],P=Array.isArray(U.value)?U.value:[U.value];for(let F=0,H=P.length;F<H;F++){let Y=P[F],ee=p(Y),se=E%w,ne=se%ee.boundary,he=se+ne;E+=ne,he!==0&&w-he<ee.storage&&(E+=w-he),U.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=ee.storage}}}let v=E%w;return v>0&&(E+=w-v),y.__size=E,y.__cache={},this}function p(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):we("WebGLRenderer: Unsupported uniform value type.",y),S}function x(y){let S=y.target;S.removeEventListener("dispose",x);let E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function b(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:b}}function cE(){return Bi===null&&(Bi=new ji(lE,16,16,Ps,Li),Bi.name="DFG_LUT",Bi.minFilter=Vt,Bi.magFilter=Vt,Bi.wrapS=ei,Bi.wrapT=ei,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Ex,Tx,wx,Ax,Ix,Cx,Rx,Px,Lx,Bx,Nx,Dx,Fx,Ox,Ux,kx,zx,Vx,Hx,Gx,Wx,Xx,qx,$x,Yx,jx,Zx,Kx,Jx,Qx,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,uv,dv,hv,fv,pv,mv,gv,yv,_v,xv,vv,bv,Sv,Mv,Ev,Tv,wv,Av,Iv,Cv,Rv,Pv,Lv,Bv,Nv,Dv,Fv,Ov,Uv,kv,zv,Vv,Hv,Gv,Wv,Xv,qv,$v,Yv,jv,Zv,Kv,Jv,Qv,eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,ub,db,hb,fb,pb,mb,gb,yb,_b,xb,vb,bb,Sb,Mb,Eb,Tb,wb,Ab,Ib,Cb,Rb,Pb,Lb,Bb,Nb,Db,Fb,Ob,Ub,kb,zb,Vb,Hb,Gb,Wb,Xb,qb,$b,Yb,jb,Zb,Kb,Jb,Qb,eS,tS,nS,iS,$e,pe,Ni,Jc,sS,Ag,Ls,sg,cr,uS,Ro,rg,Rh,Ph,Lh,Bh,dS,eu,tu,SS,Ig,Fh,Cg,Rg,Pg,cg,ug,dg,hg,fg,Oh,Uh,kh,Nh,oa,dM,hM,gg,gM,Qc,SM,MM,TM,AM,CM,PM,BM,OM,Vh,Hh,XM,jM,ZM,KM,JM,Tg,Po,Dh,iE,sE,Gh,Wh,rE,Lg,lE,Bi,nu,It=Me(()=>{Ch();Ch();Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tx=`#ifdef USE_ALPHAHASH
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
#endif`,wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rx=`#ifdef USE_AOMAP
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
#endif`,Px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lx=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ox=`#ifdef USE_IRIDESCENCE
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
#endif`,Ux=`#ifdef USE_BUMPMAP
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$x=`#define PI 3.141592653589793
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
} // validated`,Yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jx=`vec3 transformedNormal = objectNormal;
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
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gv=`#ifdef USE_ENVMAP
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
#endif`,yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,Sv=`uniform sampler2D dfgLUT;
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
}`,Mv=`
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nv=`#if defined( USE_POINTS_UV )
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
#endif`,Dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`#ifdef USE_MORPHTARGETS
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
#endif`,Vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$v=`#ifdef USE_NORMALMAP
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
#endif`,Yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cb=`float getShadowMask() {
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
}`,ub=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,db=`#ifdef USE_SKINNING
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
#endif`,hb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fb=`#ifdef USE_SKINNING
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
#endif`,pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_b=`#ifdef USE_TRANSMISSION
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
#endif`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tb=`uniform sampler2D t2D;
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ab=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`#include <common>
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
}`,Pb=`#if DEPTH_PACKING == 3200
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
}`,Lb=`#define DISTANCE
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
}`,Bb=`#define DISTANCE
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
}`,Nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Db=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`uniform float scale;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,kb=`uniform vec3 diffuse;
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
}`,zb=`#define LAMBERT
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
}`,Vb=`#define LAMBERT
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
}`,Hb=`#define MATCAP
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
}`,Gb=`#define MATCAP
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
}`,Wb=`#define NORMAL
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
}`,Xb=`#define NORMAL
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
}`,qb=`#define PHONG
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
}`,$b=`#define PHONG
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
}`,Yb=`#define STANDARD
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
}`,jb=`#define STANDARD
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
}`,Zb=`#define TOON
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
}`,Kb=`#define TOON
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
}`,Jb=`uniform float size;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,eS=`#include <common>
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
}`,tS=`uniform vec3 color;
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
}`,nS=`uniform float rotation;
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
}`,iS=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Ex,alphahash_pars_fragment:Tx,alphamap_fragment:wx,alphamap_pars_fragment:Ax,alphatest_fragment:Ix,alphatest_pars_fragment:Cx,aomap_fragment:Rx,aomap_pars_fragment:Px,batching_pars_vertex:Lx,batching_vertex:Bx,begin_vertex:Nx,beginnormal_vertex:Dx,bsdfs:Fx,iridescence_fragment:Ox,bumpmap_pars_fragment:Ux,clipping_planes_fragment:kx,clipping_planes_pars_fragment:zx,clipping_planes_pars_vertex:Vx,clipping_planes_vertex:Hx,color_fragment:Gx,color_pars_fragment:Wx,color_pars_vertex:Xx,color_vertex:qx,common:$x,cube_uv_reflection_fragment:Yx,defaultnormal_vertex:jx,displacementmap_pars_vertex:Zx,displacementmap_vertex:Kx,emissivemap_fragment:Jx,emissivemap_pars_fragment:Qx,colorspace_fragment:ev,colorspace_pars_fragment:tv,envmap_fragment:nv,envmap_common_pars_fragment:iv,envmap_pars_fragment:sv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:gv,envmap_vertex:av,fog_vertex:ov,fog_pars_vertex:lv,fog_fragment:cv,fog_pars_fragment:uv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:hv,lights_lambert_fragment:fv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:yv,lights_toon_pars_fragment:_v,lights_phong_fragment:xv,lights_phong_pars_fragment:vv,lights_physical_fragment:bv,lights_physical_pars_fragment:Sv,lights_fragment_begin:Mv,lights_fragment_maps:Ev,lights_fragment_end:Tv,lightprobes_pars_fragment:wv,logdepthbuf_fragment:Av,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Rv,map_fragment:Pv,map_pars_fragment:Lv,map_particle_fragment:Bv,map_particle_pars_fragment:Nv,metalnessmap_fragment:Dv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Ov,morphcolor_vertex:Uv,morphnormal_vertex:kv,morphtarget_pars_vertex:zv,morphtarget_vertex:Vv,normal_fragment_begin:Hv,normal_fragment_maps:Gv,normal_pars_fragment:Wv,normal_pars_vertex:Xv,normal_vertex:qv,normalmap_pars_fragment:$v,clearcoat_normal_fragment_begin:Yv,clearcoat_normal_fragment_maps:jv,clearcoat_pars_fragment:Zv,iridescence_pars_fragment:Kv,opaque_fragment:Jv,packing:Qv,premultiplied_alpha_fragment:eb,project_vertex:tb,dithering_fragment:nb,dithering_pars_fragment:ib,roughnessmap_fragment:sb,roughnessmap_pars_fragment:rb,shadowmap_pars_fragment:ab,shadowmap_pars_vertex:ob,shadowmap_vertex:lb,shadowmask_pars_fragment:cb,skinbase_vertex:ub,skinning_pars_vertex:db,skinning_vertex:hb,skinnormal_vertex:fb,specularmap_fragment:pb,specularmap_pars_fragment:mb,tonemapping_fragment:gb,tonemapping_pars_fragment:yb,transmission_fragment:_b,transmission_pars_fragment:xb,uv_pars_fragment:vb,uv_pars_vertex:bb,uv_vertex:Sb,worldpos_vertex:Mb,background_vert:Eb,background_frag:Tb,backgroundCube_vert:wb,backgroundCube_frag:Ab,cube_vert:Ib,cube_frag:Cb,depth_vert:Rb,depth_frag:Pb,distance_vert:Lb,distance_frag:Bb,equirect_vert:Nb,equirect_frag:Db,linedashed_vert:Fb,linedashed_frag:Ob,meshbasic_vert:Ub,meshbasic_frag:kb,meshlambert_vert:zb,meshlambert_frag:Vb,meshmatcap_vert:Hb,meshmatcap_frag:Gb,meshnormal_vert:Wb,meshnormal_frag:Xb,meshphong_vert:qb,meshphong_frag:$b,meshphysical_vert:Yb,meshphysical_frag:jb,meshtoon_vert:Zb,meshtoon_frag:Kb,points_vert:Jb,points_frag:Qb,shadow_vert:eS,shadow_frag:tS,sprite_vert:nS,sprite_frag:iS},pe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Ni={basic:{uniforms:Sn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Sn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Sn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Sn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Sn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new _e(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Sn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Sn([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Sn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Sn([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Sn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Sn([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Sn([pe.common,pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Sn([pe.lights,pe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ni.physical={uniforms:Sn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};Jc={r:0,b:0,g:0},sS=new Se,Ag=new ke;Ag.set(-1,0,0,0,1,0,0,0,1);Ls=4,sg=[.125,.215,.35,.446,.526,.582],cr=20,uS=256,Ro=new As,rg=new _e,Rh=null,Ph=0,Lh=0,Bh=!1,dS=new I,eu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=dS}=r;Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rh,Ph,Lh),this._renderer.xr.enabled=Bh,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Li,format:An,colorSpace:In,depthBuffer:!1},i=ag(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ag(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=hS(r)),this._blurMaterial=pS(r,e,t),this._ggxMaterial=fS(r,e,t)}return i}_compileMaterial(e){let t=new _t(new Tt,e);this._renderer.compile(t,Ro)}_sceneToCubeUV(e,t,n,i,r){let l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(rg),d.toneMapping=yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new _t(new Jr,new qn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(rg),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let S=this._cubeSize;aa(i,y*S,b>2?S:0,S,S),d.setRenderTarget(i),p&&d.render(_,l),d.render(e,l)}d.toneMapping=f,d.autoClear=h,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Cs||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=og());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ro)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,f=d*h,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-Ls?n-g+Ls:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,aa(r,m,p,3*_,2*_),i.setRenderTarget(r),i.render(o,Ro),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,aa(e,m,p,3*_,2*_),i.setRenderTarget(e),i.render(o,Ro)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Fe("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[i];d.material=c;let h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cr-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):cr;m>cr&&we(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let p=[],x=0;for(let w=0;w<cr;++w){let v=w/_,T=Math.exp(-v*v/2);p.push(T),w===0?x+=T:w<m&&(x+=2*T)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;let y=this._sizeLods[i],S=3*y*(i>b-Ls?i-b+Ls:0),E=4*(this._cubeSize-y);aa(t,S,E,3*y,2*y),l.setRenderTarget(t),l.render(d,Ro)}};tu=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new to(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jr(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Pi});r.uniforms.tEquirect.value=t;let a=new _t(i,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=Vt),new lc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}};SS={[ch]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};Ig=new tn,Fh=new Qi(1,1),Cg=new $a,Rg=new $l,Pg=new to,cg=[],ug=[],dg=new Float32Array(16),hg=new Float32Array(9),fg=new Float32Array(4);Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=GS(t.type)}},Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);uM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};dM=37297,hM=0;gg=new ke;gM={[ch]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[xo]:"ACESFilmic",[fh]:"AgX",[ph]:"Neutral",[hh]:"Custom"};Qc=new I;SM=/^[ \t]*#include +<([\w\d./]+)>/gm;MM=new Map;TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;AM={[_o]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};CM={[Cs]:"ENVMAP_TYPE_CUBE",[ar]:"ENVMAP_TYPE_CUBE",[vo]:"ENVMAP_TYPE_CUBE_UV"};PM={[ar]:"ENVMAP_MODE_REFRACTION"};BM={[lh]:"ENVMAP_BLENDING_MULTIPLY",[km]:"ENVMAP_BLENDING_MIX",[zm]:"ENVMAP_BLENDING_ADD"};OM=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}};XM=0;jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`,KM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],JM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Tg=new Se,Po=new I,Dh=new I;iE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sE=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:iE,fragmentShader:sE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends fi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Gh,p={},x=t.getContextAttributes(),b=null,y=null,S=[],E=[],w=new be,v=null,T=new Yt;T.viewport=new ut;let C=new Yt;C.viewport=new ut;let R=[T,C],L=new cc,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=S[K];return ae===void 0&&(ae=new Yr,S[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=S[K];return ae===void 0&&(ae=new Yr,S[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=S[K];return ae===void 0&&(ae=new Yr,S[K]=ae),ae.getHandSpace()};function P(K){let ae=E.indexOf(K.inputSource);if(ae===-1)return;let ie=S[ae];ie!==void 0&&(ie.update(K.inputSource,K.frame,c||a),ie.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",H);for(let K=0;K<S.length;K++){let ae=E[K];ae!==null&&(E[K]=null,S[K].disconnect(ae))}D=null,U=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(b),f=null,h=null,d=null,i=null,y=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",F),i.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Ne=null,Ve=null;x.depth&&(Ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Rs:wi,Ne=x.stencil?sa:ii);let Be={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Be),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Xn(h.textureWidth,h.textureHeight,{format:An,type:On,depthTexture:new Qi(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Xn(f.framebufferWidth,f.framebufferHeight,{format:An,type:On,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Xe.setContext(i),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(K){for(let ae=0;ae<K.removed.length;ae++){let ie=K.removed[ae],Ne=E.indexOf(ie);Ne>=0&&(E[Ne]=null,S[Ne].disconnect(ie))}for(let ae=0;ae<K.added.length;ae++){let ie=K.added[ae],Ne=E.indexOf(ie);if(Ne===-1){for(let Be=0;Be<S.length;Be++)if(Be>=E.length){E.push(ie),Ne=Be;break}else if(E[Be]===null){E[Be]=ie,Ne=Be;break}if(Ne===-1)break}let Ve=S[Ne];Ve&&Ve.connect(ie)}}let Y=new I,ee=new I;function se(K,ae,ie){Y.setFromMatrixPosition(ae.matrixWorld),ee.setFromMatrixPosition(ie.matrixWorld);let Ne=Y.distanceTo(ee),Ve=ae.projectionMatrix.elements,Be=ie.projectionMatrix.elements,Et=Ve[14]/(Ve[10]-1),Ke=Ve[14]/(Ve[10]+1),pt=(Ve[9]+1)/Ve[5],nt=(Ve[9]-1)/Ve[5],et=(Ve[8]-1)/Ve[0],Xt=(Be[8]+1)/Be[0],Kt=Et*et,on=Et*Xt,dn=Ne/(-et+Xt),Lt=dn*-et;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Lt),K.translateZ(dn),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ve[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let qt=Et+dn,k=Ke+dn,Ln=Kt-Lt,ot=on+(Ne-Lt),B=pt*Ke/k*qt,M=nt*Ke/k*qt;K.projectionMatrix.makePerspective(Ln,ot,B,M,qt,k),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ne(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ae=K.near,ie=K.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),L.near=C.near=T.near=ae,L.far=C.far=T.far=ie,(D!==L.near||U!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,U=L.far),L.layers.mask=K.layers.mask|6,T.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Ne=K.parent,Ve=L.cameras;ne(L,Ne);for(let Be=0;Be<Ve.length;Be++)ne(Ve[Be],Ne);Ve.length===2?se(L,T,C):L.projectionMatrix.copy(T.projectionMatrix),he(K,L,Ne)};function he(K,ae,ie){ie===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(ie.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=sr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let ze=null;function Je(K,ae){if(u=ae.getViewerPose(c||a),g=ae,u!==null){let ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ne=!1;ie.length!==L.cameras.length&&(L.cameras.length=0,Ne=!0);for(let Ke=0;Ke<ie.length;Ke++){let pt=ie[Ke],nt=null;if(f!==null)nt=f.getViewport(pt);else{let Xt=d.getViewSubImage(h,pt);nt=Xt.viewport,Ke===0&&(e.setRenderTargetTextures(y,Xt.colorTexture,Xt.depthStencilTexture),e.setRenderTarget(y))}let et=R[Ke];et===void 0&&(et=new Yt,et.layers.enable(Ke),et.viewport=new ut,R[Ke]=et),et.matrix.fromArray(pt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(pt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(nt.x,nt.y,nt.width,nt.height),Ke===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ne===!0&&L.cameras.push(et)}let Ve=i.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ke=d.getDepthInformation(ie[0]);Ke&&Ke.isValid&&Ke.texture&&m.init(Ke,i.renderState)}if(Ve&&Ve.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ke=0;Ke<ie.length;Ke++){let pt=ie[Ke].camera;if(pt){let nt=p[pt];nt||(nt=new no,p[pt]=nt);let et=d.getCameraImage(pt);nt.sourceTexture=et}}}}for(let ie=0;ie<S.length;ie++){let Ne=E[ie],Ve=S[ie];Ne!==null&&Ve!==void 0&&Ve.update(Ne,ae,c||a)}ze&&ze(K,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Xe=new wg;Xe.setAnimationLoop(Je),this.setAnimationLoop=function(K){ze=K},this.dispose=function(){}}},rE=new Se,Lg=new ke;Lg.set(-1,0,0,0,1,0,0,0,1);lE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;nu=class{constructor(e={}){let{canvas:t=Km(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([_c,yc,bo]),p=new Set([On,ii,ia,sa,pc,mc]),x=new Uint32Array(4),b=new Int32Array(4),y=new I,S=null,E=null,w=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,L=null,D=null,U=null,P=null;this._outputColorSpace=Jt;let F=0,H=0,Y=null,ee=-1,se=null,ne=new ut,he=new ut,ze=null,Je=new _e(0),Xe=0,K=t.width,ae=t.height,ie=1,Ne=null,Ve=null,Be=new ut(0,0,K,ae),Et=new ut(0,0,K,ae),Ke=!1,pt=new Ki,nt=!1,et=!1,Xt=new Se,Kt=new I,on=new ut,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function qt(){return Y===null?ie:1}let k=n;function Ln(A,z){return t.getContext(A,z)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",Bt,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",bi,!1),k===null){let z="webgl2";if(k=Ln(z,A),k===null)throw Ln(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw Fe("WebGLRenderer: "+A.message),A}let ot,B,M,V,X,j,re,le,Z,Q,ce,Ie,fe,ue,Le,De,Ge,O,oe,J,de,ye,te;function Ae(){ot=new gS(k),ot.init(),de=new nE(k,ot),B=new lS(k,ot,e,de),M=new eE(k,ot),B.reversedDepthBuffer&&h&&M.buffers.depth.setReversed(!0),D=k.createFramebuffer(),U=k.createFramebuffer(),P=k.createFramebuffer(),V=new xS(k),X=new zM,j=new tE(k,ot,M,X,B,de,V),re=new mS(C),le=new Mx(k),ye=new aS(k,le),Z=new yS(k,le,V,ye),Q=new bS(k,Z,le,ye,V),O=new vS(k,B,j),Le=new cS(X),ce=new kM(C,re,ot,B,ye,Le),Ie=new aE(C,X),fe=new HM,ue=new YM(ot),Ge=new rS(C,re,M,Q,g,l),De=new QM(C,Q,B),te=new oE(k,V,B,M),oe=new oS(k,ot,V),J=new _S(k,ot,V),V.programs=ce.programs,C.capabilities=B,C.extensions=ot,C.properties=X,C.renderLists=fe,C.shadowMap=De,C.state=M,C.info=V}Ae(),_!==On&&(T=new MS(_,t.width,t.height,o,i,r));let Ee=new Wh(C,k);this.xr=Ee,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(K,ae,!1))},this.getSize=function(A){return A.set(K,ae)},this.setSize=function(A,z,$=!0){if(Ee.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,ae=z,t.width=Math.floor(A*ie),t.height=Math.floor(z*ie),$===!0&&(t.style.width=A+"px",t.style.height=z+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(K*ie,ae*ie).floor()},this.setDrawingBufferSize=function(A,z,$){K=A,ae=z,ie=$,t.width=Math.floor(A*$),t.height=Math.floor(z*$),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===On){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,z,$,G){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,z,$,G),M.viewport(ne.copy(Be).multiplyScalar(ie).round())},this.getScissor=function(A){return A.copy(Et)},this.setScissor=function(A,z,$,G){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,z,$,G),M.scissor(he.copy(Et).multiplyScalar(ie).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){M.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){Ve=A},this.getClearColor=function(A){return A.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,$=!0){let G=0;if(A){let W=!1;if(Y!==null){let ge=Y.texture.format;W=m.has(ge)}if(W){let ge=Y.texture.type,ve=p.has(ge),me=Ge.getClearColor(),Te=Ge.getClearAlpha(),Ce=me.r,We=me.g,Ye=me.b;ve?(x[0]=Ce,x[1]=We,x[2]=Ye,x[3]=Te,k.clearBufferuiv(k.COLOR,0,x)):(b[0]=Ce,b[1]=We,b[2]=Ye,b[3]=Te,k.clearBufferiv(k.COLOR,0,b))}else G|=k.COLOR_BUFFER_BIT}z&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Bt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",bi,!1),Ge.dispose(),fe.dispose(),ue.dispose(),X.dispose(),re.dispose(),Q.dispose(),ye.dispose(),te.dispose(),ce.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Mp),Ee.removeEventListener("sessionend",Ep),Xs.stop()};function Bt(A){A.preventDefault(),qa("WebGLRenderer: Context Lost."),R=!0}function St(){qa("WebGLRenderer: Context Restored."),R=!1;let A=V.autoReset,z=De.enabled,$=De.autoUpdate,G=De.needsUpdate,W=De.type;Ae(),V.autoReset=A,De.enabled=z,De.autoUpdate=$,De.needsUpdate=G,De.type=W}function bi(A){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Si(A){let z=A.target;z.removeEventListener("dispose",Si),r_(z)}function r_(A){a_(A),X.remove(A)}function a_(A){let z=X.get(A).programs;z!==void 0&&(z.forEach(function($){ce.releaseProgram($)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,$,G,W,ge){z===null&&(z=dn);let ve=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=c_(A,z,$,G,W);M.setMaterial(G,ve);let Te=$.index,Ce=1;if(G.wireframe===!0){if(Te=Z.getWireframeAttribute($),Te===void 0)return;Ce=2}let We=$.drawRange,Ye=$.attributes.position,Re=We.start*Ce,dt=(We.start+We.count)*Ce;ge!==null&&(Re=Math.max(Re,ge.start*Ce),dt=Math.min(dt,(ge.start+ge.count)*Ce)),Te!==null?(Re=Math.max(Re,0),dt=Math.min(dt,Te.count)):Ye!=null&&(Re=Math.max(Re,0),dt=Math.min(dt,Ye.count));let Ut=dt-Re;if(Ut<0||Ut===1/0)return;ye.setup(W,G,me,$,Te);let Nt,mt=oe;if(Te!==null&&(Nt=le.get(Te),mt=J,mt.setIndex(Nt)),W.isMesh)G.wireframe===!0?(M.setLineWidth(G.wireframeLinewidth*qt()),mt.setMode(k.LINES)):mt.setMode(k.TRIANGLES);else if(W.isLine){let gn=G.linewidth;gn===void 0&&(gn=1),M.setLineWidth(gn*qt()),W.isLineSegments?mt.setMode(k.LINES):W.isLineLoop?mt.setMode(k.LINE_LOOP):mt.setMode(k.LINE_STRIP)}else W.isPoints?mt.setMode(k.POINTS):W.isSprite&&mt.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let gn=W._multiDrawStarts,xe=W._multiDrawCounts,Vn=W._multiDrawCount,tt=Te?le.get(Te).bytesPerElement:1,Jn=X.get(G).currentProgram.getUniforms();for(let Mi=0;Mi<Vn;Mi++)Jn.setValue(k,"_gl_DrawID",Mi),mt.render(gn[Mi]/tt,xe[Mi])}else if(W.isInstancedMesh)mt.renderInstances(Re,Ut,W.count);else if($.isInstancedBufferGeometry){let gn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,xe=Math.min($.instanceCount,gn);mt.renderInstances(Re,Ut,xe)}else mt.render(Re,Ut)};function Sp(A,z,$){A.transparent===!0&&A.side===Ht&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,tl(A,z,$),A.side=vn,A.needsUpdate=!0,tl(A,z,$),A.side=Ht):tl(A,z,$)}this.compile=function(A,z,$=null){$===null&&($=A),E=ue.get($),E.init(z),v.push(E),$.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),A!==$&&A.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights();let G=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let ve=0;ve<ge.length;ve++){let me=ge[ve];Sp(me,$,W),G.add(me)}else Sp(ge,$,W),G.add(ge)}),E=v.pop(),G},this.compileAsync=function(A,z,$=null){let G=this.compile(A,z,$);return new Promise(W=>{function ge(){if(G.forEach(function(ve){X.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){W(A);return}setTimeout(ge,10)}ot.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let dd=null;function o_(A){dd&&dd(A)}function Mp(){Xs.stop()}function Ep(){Xs.start()}let Xs=new wg;Xs.setAnimationLoop(o_),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(A){dd=A,Ee.setAnimationLoop(A),A===null?Xs.stop():Xs.start()},Ee.addEventListener("sessionstart",Mp),Ee.addEventListener("sessionend",Ep),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(A,z);let $=Ee.enabled===!0&&Ee.isPresenting===!0,G=T!==null&&(Y===null||$)&&T.begin(C,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(z),z=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,Y),E=ue.get(A,v.length),E.init(z),E.state.textureUnits=j.getTextureUnits(),v.push(E),Xt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),pt.setFromProjectionMatrix(Xt,ti,z.reversedDepth),et=this.localClippingEnabled,nt=Le.init(this.clippingPlanes,et),S=fe.get(A,w.length),S.init(),w.push(S),Ee.enabled===!0&&Ee.isPresenting===!0){let ve=C.xr.getDepthSensingMesh();ve!==null&&hd(ve,z,-1/0,C.sortObjects)}hd(A,z,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(Ne,Ve,z.reversedDepth),Lt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Lt&&Ge.addToRenderList(S,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),nt===!0&&Le.beginShadows();let W=E.state.shadowsArray;if(De.render(W,A,z),nt===!0&&Le.endShadows(),(G&&T.hasRenderPass())===!1){let ve=S.opaque,me=S.transmissive;if(E.setupLights(),z.isArrayCamera){let Te=z.cameras;if(me.length>0)for(let Ce=0,We=Te.length;Ce<We;Ce++){let Ye=Te[Ce];wp(ve,me,A,Ye)}Lt&&Ge.render(A);for(let Ce=0,We=Te.length;Ce<We;Ce++){let Ye=Te[Ce];Tp(S,A,Ye,Ye.viewport)}}else me.length>0&&wp(ve,me,A,z),Lt&&Ge.render(A),Tp(S,A,z)}Y!==null&&H===0&&(j.updateMultisampleRenderTarget(Y),j.updateRenderTargetMipmap(Y)),G&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),ye.resetDefaultState(),ee=-1,se=null,v.pop(),v.length>0?(E=v[v.length-1],j.setTextureUnits(E.state.textureUnits),nt===!0&&Le.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?S=w[w.length-1]:S=null,L!==null&&L.renderEnd()};function hd(A,z,$,G){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLightProbeGrid)E.pushLightProbeGrid(A);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||pt.intersectsSprite(A)){G&&on.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Xt);let ve=Q.update(A),me=A.material;me.visible&&S.push(A,ve,me,$,on.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||pt.intersectsObject(A))){let ve=Q.update(A),me=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),on.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),on.copy(ve.boundingSphere.center)),on.applyMatrix4(A.matrixWorld).applyMatrix4(Xt)),Array.isArray(me)){let Te=ve.groups;for(let Ce=0,We=Te.length;Ce<We;Ce++){let Ye=Te[Ce],Re=me[Ye.materialIndex];Re&&Re.visible&&S.push(A,ve,Re,$,on.z,Ye)}}else me.visible&&S.push(A,ve,me,$,on.z,null)}}let ge=A.children;for(let ve=0,me=ge.length;ve<me;ve++)hd(ge[ve],z,$,G)}function Tp(A,z,$,G){let{opaque:W,transmissive:ge,transparent:ve}=A;E.setupLightsView($),nt===!0&&Le.setGlobalState(C.clippingPlanes,$),G&&M.viewport(ne.copy(G)),W.length>0&&el(W,z,$),ge.length>0&&el(ge,z,$),ve.length>0&&el(ve,z,$),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function wp(A,z,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Re=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Xn(1,1,{generateMipmaps:!0,type:Re?Li:On,minFilter:_i,samples:Math.max(4,B.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ge=E.state.transmissionRenderTarget[G.id],ve=G.viewport||ne;ge.setSize(ve.z*C.transmissionResolutionScale,ve.w*C.transmissionResolutionScale);let me=C.getRenderTarget(),Te=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(Je),Xe=C.getClearAlpha(),Xe<1&&C.setClearColor(16777215,.5),C.clear(),Lt&&Ge.render($);let We=C.toneMapping;C.toneMapping=yi;let Ye=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),nt===!0&&Le.setGlobalState(C.clippingPlanes,G),el(A,$,G),j.updateMultisampleRenderTarget(ge),j.updateRenderTargetMipmap(ge),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let dt=0,Ut=z.length;dt<Ut;dt++){let Nt=z[dt],{object:mt,geometry:gn,material:xe,group:Vn}=Nt;if(xe.side===Ht&&mt.layers.test(G.layers)){let tt=xe.side;xe.side=hn,xe.needsUpdate=!0,Ap(mt,$,G,gn,xe,Vn),xe.side=tt,xe.needsUpdate=!0,Re=!0}}Re===!0&&(j.updateMultisampleRenderTarget(ge),j.updateRenderTargetMipmap(ge))}C.setRenderTarget(me,Te,Ce),C.setClearColor(Je,Xe),Ye!==void 0&&(G.viewport=Ye),C.toneMapping=We}function el(A,z,$){let G=z.isScene===!0?z.overrideMaterial:null;for(let W=0,ge=A.length;W<ge;W++){let ve=A[W],{object:me,geometry:Te,group:Ce}=ve,We=ve.material;We.allowOverride===!0&&G!==null&&(We=G),me.layers.test($.layers)&&Ap(me,z,$,Te,We,Ce)}}function Ap(A,z,$,G,W,ge){A.onBeforeRender(C,z,$,G,W,ge),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(C,z,$,G,A,ge),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,C.renderBufferDirect($,z,G,W,A,ge),W.side=vn,W.needsUpdate=!0,C.renderBufferDirect($,z,G,W,A,ge),W.side=Ht):C.renderBufferDirect($,z,G,W,A,ge),A.onAfterRender(C,z,$,G,W,ge)}function tl(A,z,$){z.isScene!==!0&&(z=dn);let G=X.get(A),W=E.state.lights,ge=E.state.shadowsArray,ve=W.state.version,me=ce.getParameters(A,W.state,ge,z,$,E.state.lightProbeGridArray),Te=ce.getProgramCacheKey(me),Ce=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,G.fog=z.fog;let We=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=re.get(A.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ce===void 0&&(A.addEventListener("dispose",Si),Ce=new Map,G.programs=Ce);let Ye=Ce.get(Te);if(Ye!==void 0){if(G.currentProgram===Ye&&G.lightsStateVersion===ve)return Cp(A,me),Ye}else me.uniforms=ce.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,$,me),A.onBeforeCompile(me,C),Ye=ce.acquireProgram(me,Te),Ce.set(Te,Ye),G.uniforms=me.uniforms;let Re=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=Le.uniform),Cp(A,me),G.needsLights=d_(A),G.lightsStateVersion=ve,G.needsLights&&(Re.ambientLightColor.value=W.state.ambient,Re.lightProbe.value=W.state.probe,Re.directionalLights.value=W.state.directional,Re.directionalLightShadows.value=W.state.directionalShadow,Re.spotLights.value=W.state.spot,Re.spotLightShadows.value=W.state.spotShadow,Re.rectAreaLights.value=W.state.rectArea,Re.ltc_1.value=W.state.rectAreaLTC1,Re.ltc_2.value=W.state.rectAreaLTC2,Re.pointLights.value=W.state.point,Re.pointLightShadows.value=W.state.pointShadow,Re.hemisphereLights.value=W.state.hemi,Re.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Re.spotLightMatrix.value=W.state.spotLightMatrix,Re.spotLightMap.value=W.state.spotLightMap,Re.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=E.state.lightProbeGridArray.length>0,G.currentProgram=Ye,G.uniformsList=null,Ye}function Ip(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=oa.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Cp(A,z){let $=X.get(A);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function l_(A,z){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;y.setFromMatrixPosition(z.matrixWorld);for(let $=0,G=A.length;$<G;$++){let W=A[$];if(W.texture!==null&&W.boundingBox.containsPoint(y))return W}return null}function c_(A,z,$,G,W){z.isScene!==!0&&(z=dn),j.resetTextureUnits();let ge=z.fog,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?z.environment:null,me=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:qe.workingColorSpace,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ce=re.get(G.envMap||ve,Te),We=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!$.morphAttributes.position,dt=!!$.morphAttributes.normal,Ut=!!$.morphAttributes.color,Nt=yi;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Nt=C.toneMapping);let mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,gn=mt!==void 0?mt.length:0,xe=X.get(G),Vn=E.state.lights;if(nt===!0&&(et===!0||A!==se)){let Mt=A===se&&G.id===ee;Le.setState(G,A,Mt)}let tt=!1;G.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==Vn.state.version||xe.outputColorSpace!==me||W.isBatchedMesh&&xe.batching===!1||!W.isBatchedMesh&&xe.batching===!0||W.isBatchedMesh&&xe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&xe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&xe.instancing===!1||!W.isInstancedMesh&&xe.instancing===!0||W.isSkinnedMesh&&xe.skinning===!1||!W.isSkinnedMesh&&xe.skinning===!0||W.isInstancedMesh&&xe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&xe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&xe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&xe.instancingMorph===!1&&W.morphTexture!==null||xe.envMap!==Ce||G.fog===!0&&xe.fog!==ge||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Le.numPlanes||xe.numIntersection!==Le.numIntersection)||xe.vertexAlphas!==We||xe.vertexTangents!==Ye||xe.morphTargets!==Re||xe.morphNormals!==dt||xe.morphColors!==Ut||xe.toneMapping!==Nt||xe.morphTargetsCount!==gn||!!xe.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(tt=!0):(tt=!0,xe.__version=G.version);let Jn=xe.currentProgram;tt===!0&&(Jn=tl(G,z,W),L&&G.isNodeMaterial&&L.onUpdateProgram(G,Jn,xe));let Mi=!1,ds=!1,Sr=!1,gt=Jn.getUniforms(),kt=xe.uniforms;if(M.useProgram(Jn.program)&&(Mi=!0,ds=!0,Sr=!0),G.id!==ee&&(ee=G.id,ds=!0),xe.needsLights){let Mt=l_(E.state.lightProbeGridArray,W);xe.lightProbeGrid!==Mt&&(xe.lightProbeGrid=Mt,ds=!0)}if(Mi||se!==A){M.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(k,"projectionMatrix",A.projectionMatrix),gt.setValue(k,"viewMatrix",A.matrixWorldInverse);let fs=gt.map.cameraPosition;fs!==void 0&&fs.setValue(k,Kt.setFromMatrixPosition(A.matrixWorld)),B.logarithmicDepthBuffer&&gt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&gt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),se!==A&&(se=A,ds=!0,Sr=!0)}if(xe.needsLights&&(Vn.state.directionalShadowMap.length>0&&gt.setValue(k,"directionalShadowMap",Vn.state.directionalShadowMap,j),Vn.state.spotShadowMap.length>0&&gt.setValue(k,"spotShadowMap",Vn.state.spotShadowMap,j),Vn.state.pointShadowMap.length>0&&gt.setValue(k,"pointShadowMap",Vn.state.pointShadowMap,j)),W.isSkinnedMesh){gt.setOptional(k,W,"bindMatrix"),gt.setOptional(k,W,"bindMatrixInverse");let Mt=W.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),gt.setValue(k,"boneTexture",Mt.boneTexture,j))}W.isBatchedMesh&&(gt.setOptional(k,W,"batchingTexture"),gt.setValue(k,"batchingTexture",W._matricesTexture,j),gt.setOptional(k,W,"batchingIdTexture"),gt.setValue(k,"batchingIdTexture",W._indirectTexture,j),gt.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(k,"batchingColorTexture",W._colorsTexture,j));let hs=$.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&O.update(W,$,Jn),(ds||xe.receiveShadow!==W.receiveShadow)&&(xe.receiveShadow=W.receiveShadow,gt.setValue(k,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&z.environment!==null&&(kt.envMapIntensity.value=z.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=cE()),ds){if(gt.setValue(k,"toneMappingExposure",C.toneMappingExposure),xe.needsLights&&u_(kt,Sr),ge&&G.fog===!0&&Ie.refreshFogUniforms(kt,ge),Ie.refreshMaterialUniforms(kt,G,ie,ae,E.state.transmissionRenderTarget[A.id]),xe.needsLights&&xe.lightProbeGrid){let Mt=xe.lightProbeGrid;kt.probesSH.value=Mt.texture,kt.probesMin.value.copy(Mt.boundingBox.min),kt.probesMax.value.copy(Mt.boundingBox.max),kt.probesResolution.value.copy(Mt.resolution)}oa.upload(k,Ip(xe),kt,j)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(oa.upload(k,Ip(xe),kt,j),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&gt.setValue(k,"center",W.center),gt.setValue(k,"modelViewMatrix",W.modelViewMatrix),gt.setValue(k,"normalMatrix",W.normalMatrix),gt.setValue(k,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Mt=G.uniformsGroups;for(let fs=0,Mr=Mt.length;fs<Mr;fs++){let Rp=Mt[fs];te.update(Rp,Jn),te.bind(Rp,Jn)}}return Jn}function u_(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function d_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,z,$){let G=X.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),X.get(A.texture).__webglTexture=z,X.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let $=X.get(A);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,$=0){Y=A,F=z,H=$;let G=null,W=!1,ge=!1;if(A){let me=X.get(A);if(me.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(k.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(A.viewport),he.copy(A.scissor),ze=A.scissorTest,M.viewport(ne),M.scissor(he),M.setScissorTest(ze),ee=-1;return}else if(me.__webglFramebuffer===void 0)j.setupRenderTarget(A);else if(me.__hasExternalTextures)j.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let We=A.depthTexture;if(me.__boundDepthTexture!==We){if(We!==null&&X.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ge=!0);let Ce=X.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ce[z])?G=Ce[z][$]:G=Ce[z],W=!0):A.samples>0&&j.useMultisampledRTT(A)===!1?G=X.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?G=Ce[$]:G=Ce,ne.copy(A.viewport),he.copy(A.scissor),ze=A.scissorTest}else ne.copy(Be).multiplyScalar(ie).floor(),he.copy(Et).multiplyScalar(ie).floor(),ze=Ke;if($!==0&&(G=D),M.bindFramebuffer(k.FRAMEBUFFER,G)&&M.drawBuffers(A,G),M.viewport(ne),M.scissor(he),M.setScissorTest(ze),W){let me=X.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,me.__webglTexture,$)}else if(ge){let me=z;for(let Te=0;Te<A.textures.length;Te++){let Ce=X.get(A.textures[Te]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Te,Ce.__webglTexture,$,me)}}else if(A!==null&&$!==0){let me=X.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,me.__webglTexture,$)}ee=-1},this.readRenderTargetPixels=function(A,z,$,G,W,ge,ve,me=0){if(!(A&&A.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){M.bindFramebuffer(k.FRAMEBUFFER,Te);try{let Ce=A.textures[me],We=Ce.format,Ye=Ce.type;if(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me),!B.textureFormatReadable(We)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Ye)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-G&&$>=0&&$<=A.height-W&&k.readPixels(z,$,G,W,de.convert(We),de.convert(Ye),ge)}finally{let Ce=Y!==null?X.get(Y).__webglFramebuffer:null;M.bindFramebuffer(k.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,z,$,G,W,ge,ve,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te)if(z>=0&&z<=A.width-G&&$>=0&&$<=A.height-W){M.bindFramebuffer(k.FRAMEBUFFER,Te);let Ce=A.textures[me],We=Ce.format,Ye=Ce.type;if(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me),!B.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.bufferData(k.PIXEL_PACK_BUFFER,ge.byteLength,k.STREAM_READ),k.readPixels(z,$,G,W,de.convert(We),de.convert(Ye),0);let dt=Y!==null?X.get(Y).__webglFramebuffer:null;M.bindFramebuffer(k.FRAMEBUFFER,dt);let Ut=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Qm(k,Ut,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ge),k.deleteBuffer(Re),k.deleteSync(Ut),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,$=0){let G=Math.pow(2,-$),W=Math.floor(A.image.width*G),ge=Math.floor(A.image.height*G),ve=z!==null?z.x:0,me=z!==null?z.y:0;j.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,ve,me,W,ge),M.unbindTexture()},this.copyTextureToTexture=function(A,z,$=null,G=null,W=0,ge=0){let ve,me,Te,Ce,We,Ye,Re,dt,Ut,Nt=A.isCompressedTexture?A.mipmaps[ge]:A.image;if($!==null)ve=$.max.x-$.min.x,me=$.max.y-$.min.y,Te=$.isBox3?$.max.z-$.min.z:1,Ce=$.min.x,We=$.min.y,Ye=$.isBox3?$.min.z:0;else{let kt=Math.pow(2,-W);ve=Math.floor(Nt.width*kt),me=Math.floor(Nt.height*kt),A.isDataArrayTexture?Te=Nt.depth:A.isData3DTexture?Te=Math.floor(Nt.depth*kt):Te=1,Ce=0,We=0,Ye=0}G!==null?(Re=G.x,dt=G.y,Ut=G.z):(Re=0,dt=0,Ut=0);let mt=de.convert(z.format),gn=de.convert(z.type),xe;z.isData3DTexture?(j.setTexture3D(z,0),xe=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(j.setTexture2DArray(z,0),xe=k.TEXTURE_2D_ARRAY):(j.setTexture2D(z,0),xe=k.TEXTURE_2D),M.activeTexture(k.TEXTURE0),M.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),M.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),M.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Vn=M.getParameter(k.UNPACK_ROW_LENGTH),tt=M.getParameter(k.UNPACK_IMAGE_HEIGHT),Jn=M.getParameter(k.UNPACK_SKIP_PIXELS),Mi=M.getParameter(k.UNPACK_SKIP_ROWS),ds=M.getParameter(k.UNPACK_SKIP_IMAGES);M.pixelStorei(k.UNPACK_ROW_LENGTH,Nt.width),M.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt.height),M.pixelStorei(k.UNPACK_SKIP_PIXELS,Ce),M.pixelStorei(k.UNPACK_SKIP_ROWS,We),M.pixelStorei(k.UNPACK_SKIP_IMAGES,Ye);let Sr=A.isDataArrayTexture||A.isData3DTexture,gt=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let kt=X.get(A),hs=X.get(z),Mt=X.get(kt.__renderTarget),fs=X.get(hs.__renderTarget);M.bindFramebuffer(k.READ_FRAMEBUFFER,Mt.__webglFramebuffer),M.bindFramebuffer(k.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let Mr=0;Mr<Te;Mr++)Sr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,X.get(A).__webglTexture,W,Ye+Mr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,X.get(z).__webglTexture,ge,Ut+Mr)),k.blitFramebuffer(Ce,We,ve,me,Re,dt,ve,me,k.DEPTH_BUFFER_BIT,k.NEAREST);M.bindFramebuffer(k.READ_FRAMEBUFFER,null),M.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||X.has(A)){let kt=X.get(A),hs=X.get(z);M.bindFramebuffer(k.READ_FRAMEBUFFER,U),M.bindFramebuffer(k.DRAW_FRAMEBUFFER,P);for(let Mt=0;Mt<Te;Mt++)Sr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.__webglTexture,W,Ye+Mt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kt.__webglTexture,W),gt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,hs.__webglTexture,ge,Ut+Mt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,hs.__webglTexture,ge),W!==0?k.blitFramebuffer(Ce,We,ve,me,Re,dt,ve,me,k.COLOR_BUFFER_BIT,k.NEAREST):gt?k.copyTexSubImage3D(xe,ge,Re,dt,Ut+Mt,Ce,We,ve,me):k.copyTexSubImage2D(xe,ge,Re,dt,Ce,We,ve,me);M.bindFramebuffer(k.READ_FRAMEBUFFER,null),M.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gt?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(xe,ge,Re,dt,Ut,ve,me,Te,mt,gn,Nt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(xe,ge,Re,dt,Ut,ve,me,Te,mt,Nt.data):k.texSubImage3D(xe,ge,Re,dt,Ut,ve,me,Te,mt,gn,Nt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ge,Re,dt,ve,me,mt,gn,Nt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ge,Re,dt,Nt.width,Nt.height,mt,Nt.data):k.texSubImage2D(k.TEXTURE_2D,ge,Re,dt,ve,me,mt,gn,Nt);M.pixelStorei(k.UNPACK_ROW_LENGTH,Vn),M.pixelStorei(k.UNPACK_IMAGE_HEIGHT,tt),M.pixelStorei(k.UNPACK_SKIP_PIXELS,Jn),M.pixelStorei(k.UNPACK_SKIP_ROWS,Mi),M.pixelStorei(k.UNPACK_SKIP_IMAGES,ds),ge===0&&z.generateMipmaps&&k.generateMipmap(xe),M.unbindTexture()},this.initRenderTarget=function(A){X.get(A).__webglFramebuffer===void 0&&j.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?j.setTextureCube(A,0):A.isData3DTexture?j.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?j.setTexture2DArray(A,0):j.setTexture2D(A,0),M.unbindTexture()},this.resetState=function(){F=0,H=0,Y=null,M.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}});function dE(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function hE(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function fE(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dg),this.state=ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function pE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ht.DOLLY;break;case Is.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ht.ROTATE}break;case Is.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent($h)}function mE(s){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function gE(s){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(s.preventDefault(),this.dispatchEvent($h),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Dg))}function yE(s){this.enabled!==!1&&this._handleKeyDown(s)}function _E(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ht.TOUCH_ROTATE;break;case gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ht.TOUCH_DOLLY_PAN;break;case gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent($h)}function xE(s){switch(this._trackPointer(s),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ht.NONE}}function vE(s){this.enabled!==!1&&s.preventDefault()}function bE(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function SE(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Bg,$h,Dg,ru,Ng,uE,rn,Un,ht,qh,au,Fg=Me(()=>{It();Bg={type:"change"},$h={type:"start"},Dg={type:"end"},ru=new ni,Ng=new cn,uE=Math.cos(70*Co.DEG2RAD),rn=new I,Un=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qh=1e-6,au=class extends yo{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Is.ROTATE,MIDDLE:Is.DOLLY,RIGHT:Is.PAN},this.touches={ONE:gi.ROTATE,TWO:gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new bn,this._lastTargetPosition=new I,this._quat=new bn().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ea,this._sphericalDelta=new ea,this._scale=1,this._panOffset=new I,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new I,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hE.bind(this),this._onPointerDown=dE.bind(this),this._onPointerUp=fE.bind(this),this._onContextMenu=vE.bind(this),this._onMouseWheel=gE.bind(this),this._onKeyDown=yE.bind(this),this._onTouchStart=_E.bind(this),this._onTouchMove=xE.bind(this),this._onMouseDown=pE.bind(this),this._onMouseMove=mE.bind(this),this._interceptControlDown=bE.bind(this),this._interceptControlUp=SE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bg),this.update(),this.state=ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),i<-Math.PI?i+=Un:i>Math.PI&&(i-=Un),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=rn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ru.origin.copy(this.object.position),ru.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ru.direction))<uE?this.object.lookAt(this.target):(Ng.setFromNormalAndCoplanarPoint(this.object.up,this.target),ru.intersectPlane(Ng,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qh||this._lastTargetPosition.distanceToSquared(this.target)>qh?(this.dispatchEvent(Bg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;rn.copy(i).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Yh(s,e){if(e===Sh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ra||e===Io){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ra)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Og=Me(()=>{It()});function Ug(s){let e=new Map,t=new Map,n=s.clone();return kg(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function kg(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)kg(s.children[n],e.children[n],t)}var zg=Me(()=>{});function ME(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Gt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function wE(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),s.DefaultMaterial}function ur(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function AE(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(h)}if(i){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function IE(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function CE(s){let e,t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Kh(t.attributes):e=s.indices+":"+Kh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Kh(s.targets[n]);return e}function Kh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Sf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function RE(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function LE(s,e,t){let n=e.attributes,i=new He;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let u=Sf(ca[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let _=Sf(ca[h.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new jt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Wg(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=bf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return qe.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Di(s,e),LE(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?AE(s,e.targets,t):s})}var ou,je,Jh,Qh,ef,tf,nf,sf,rf,af,of,lf,cf,uf,df,hf,ff,pf,lu,mf,Xg,Bo,Vg,gf,yf,_f,xf,cu,EE,vf,si,ca,Hg,Gg,jh,bf,Ns,TE,Zh,PE,Mf,qg=Me(()=>{It();Og();zg();ou=class extends Ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new lu(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new mf(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);a=ss.resolveURL(c,this.path)}else a=ss.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xg){try{a[je.KHR_BINARY_GLTF]=new gf(e)}catch(d){i&&i(d);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Mf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:a[d]=new Qh;break;case je.KHR_DRACO_MESH_COMPRESSION:a[d]=new yf(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[d]=new _f;break;case je.KHR_MESH_QUANTIZATION:a[d]=new xf;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jh=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new _e(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],In);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new mi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fo(u),c.distance=d;break;case"spot":c=new ho(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Qh=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return qn}extendParams(e,t,n){let i=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],In),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Jt))}return Promise.all(i)}},ef=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},tf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(r,r)}return Promise.all(i)}},nf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},sf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},rf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Jt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},af=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},of=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(r[0],r[1],r[2],In),Promise.all(i)}},lf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},cf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Jt)),Promise.all(i)}},uf=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},df=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},hf=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ff=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},pf=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,d=i.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,i.mode,i.filter),f})})}else return null}},mf=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let g of d){let _=new Se,m=new I,p=new bn,x=new I(1,1,1),b=new Qa(g.geometry,g.material,h);for(let y=0;y<h;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),b.setMatrixAt(y,_.compose(m,p,x));for(let y in l)if(y==="_COLOR_0"){let S=l[y];b.instanceColor=new bs(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);At.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Xg="glTF",Bo=12,Vg={JSON:1313821514,BIN:5130562},gf=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Bo,r=new DataView(e,Bo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Vg.JSON){let c=new Uint8Array(e,Bo+a,o);this.content=n.decode(c)}else if(l===Vg.BIN){let c=Bo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let d=bf[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=bf[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=ca[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){i.decodeDracoFile(u,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}d(f)},o,c,In,h)})})}},_f=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xf=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},cu=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,d=(n-t)/u,h=d*d,f=h*d,g=e*c,_=g-c,m=-2*f+3*h,p=f-h,x=1-m,b=p-h+d;for(let y=0;y!==o;y++){let S=a[_+y+o],E=a[_+y+l]*u,w=a[g+y+o],v=a[g+y]*u;r[y]=x*S+b*E+m*w+p*v}return r}},EE=new bn,vf=class extends cu{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return EE.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hg={9728:zt,9729:Vt,9984:hc,9985:na,9986:or,9987:_i},Gg={33071:ei,33648:Hr,10497:Wn},jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},TE={CUBICSPLINE:void 0,LINEAR:ir,STEP:nr},Zh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};PE=new Se,Mf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ME,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new oo(this.options.manager):this.textureLoader=new mo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ur(r,o,i),Di(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ss.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=jh[i.type],o=ca[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new ct(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=jh[i.type],c=ca[i.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(f&&f!==d){let p=Math.floor(h/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(x);b||(_=new c(o,p*f,i.count*f/u),b=new jr(_,f/u),t.cache.add(x,b)),m=new Zr(b,l,h%f/u,g)}else o===null?_=new c(i.count*l):_=new c(o,h,i.count*l),m=new ct(_,l,g);if(i.sparse!==void 0){let p=jh.SCALAR,x=ca[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new x(a[1],b,i.sparse.count*p),E=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,v=S.length;w<v;w++){let T=S[w];if(m.setX(T,E[w*l]),l>=2&&m.setY(T,E[w*l+1]),l>=3&&m.setZ(T,E[w*l+2]),l>=4&&m.setW(T,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Hg[h.magFilter]||Vt,u.minFilter=Hg[h.minFilter]||_i,u.wrapS=Gg[h.wrapS]||Wn,u.wrapT=Gg[h.wrapT]||Wn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==Vt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(_){let m=new tn(_);m.needsUpdate=!0,h(m)}),t.load(ss.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Di(d,a),d.userData.mimeType=a.mimeType||RE(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ji,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ss,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Dt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){let d=i[je.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],In),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Jt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ht);let u=r.alphaMode||Zh.OPAQUE;if(u===Zh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Zh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==qn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==qn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==qn){let d=r.emissiveFactor;o.emissive=new _e().setRGB(d[0],d[1],d[2],In)}return r.emissiveTexture!==void 0&&a!==qn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Jt)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Di(d,r),t.associations.set(d,{materials:e}),r.extensions&&ur(i,d,r),d})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Wg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=CE(c),d=i[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Wg(new Tt,c,t),i[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?wE(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let _=u[f],m=a[f],p,x=c[f];if(m.mode===si.TRIANGLES||m.mode===si.TRIANGLE_STRIP||m.mode===si.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ka(_,x):new _t(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===si.TRIANGLE_STRIP?p.geometry=Yh(p.geometry,Io):m.mode===si.TRIANGLE_FAN&&(p.geometry=Yh(p.geometry,ra));else if(m.mode===si.LINES)p=new Ii(_,x);else if(m.mode===si.LINE_STRIP)p=new Ai(_,x);else if(m.mode===si.LINE_LOOP)p=new Ms(_,x);else if(m.mode===si.POINTS)p=new pi(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&IE(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Di(p,r),m.extensions&&ur(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&ur(i,d[0],r),d[0];let h=new Tn;r.extensions&&ur(i,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Co.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new As(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let d=a[c];if(d){o.push(d);let h=new Se;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ja(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=i.channels.length;d<h;d++){let f=i.channels[d],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],_=d[3],m=d[4],p=[];for(let b=0,y=h.length;b<y;b++){let S=h[b],E=f[b],w=g[b],v=_[b],T=m[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,E,w,v,T);if(C)for(let R=0;R<C.length;R++)p.push(C[R])}let x=new ao(r,void 0,p);return Di(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,PE)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Kr:c.length>1?u=new Tn:c.length===1?u=c[0]:u=new At,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Di(u,r),r.extensions&&ur(n,u,r),r.matrix!==void 0){let d=new Se;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Tn;n.name&&(r.name=i.createUniqueName(n.name)),Di(r,n),n.extensions&&ur(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++){let h=l[u];h.parent!==null?r.add(Ug(h)):r.add(h)}let c=u=>{let d=new Map;for(let[h,f]of i.associations)(h instanceof Nn||h instanceof tn)&&d.set(h,f);return u.traverse(h=>{let f=i.associations.get(h);f!=null&&d.set(h,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ns[r.path]===Ns.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Ns[r.path]){case Ns.weights:u=ts;break;case Ns.rotation:u=ns;break;case Ns.translation:case Ns.scale:u=Ts;break;default:n.itemSize===1?u=ts:u=Ts;break}let d=i.interpolation!==void 0?TE[i.interpolation]:ir,h=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let _=new u(l[f]+"."+Ns[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Sf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ns?vf:cu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var ua,No,uu,du=Me(()=>{ua=Math.pow(2,-24),No=Symbol("SKIP_GENERATION"),uu={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[No]:!1}});function xt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function Do(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function Ef(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],a=i-r,o=i+r;a<t[n]&&(t[n]=a),o>t[n+3]&&(t[n+3]=o)}}function hu(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}var Ds=Me(()=>{});function Qe(s,e){return e[s+15]===65535}function at(s,e){return e[s+6]}function ft(s,e){return e[s+14]}function it(s){return s+8}function st(s,e){let t=e[s+6];return s+t*8}function da(s,e){return e[s+7]}var kn=Me(()=>{});function fu(s,e,t,n,i){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,u=-1/0,d=1/0,h=1/0,f=1/0,g=-1/0,_=-1/0,m=-1/0,p=s.offset||0;for(let x=(e-p)*6,b=(e+t-p)*6;x<b;x+=6){let y=s[x+0],S=s[x+1],E=y-S,w=y+S;E<r&&(r=E),w>l&&(l=w),y<d&&(d=y),y>g&&(g=y);let v=s[x+2],T=s[x+3],C=v-T,R=v+T;C<a&&(a=C),R>c&&(c=R),v<h&&(h=v),v>_&&(_=v);let L=s[x+4],D=s[x+5],U=L-D,P=L+D;U<o&&(o=U),P>u&&(u=P),L<f&&(f=L),L>m&&(m=L)}n[0]=r,n[1]=a,n[2]=o,n[3]=l,n[4]=c,n[5]=u,i[0]=d,i[1]=h,i[2]=f,i[3]=g,i[4]=_,i[5]=m}var $g=Me(()=>{});function DE(s,e,t,n){for(let i=0;i<3;i++){let r=e[s+2*i],a=e[s+2*i+1],o=r-a,l=r+a;o<t[n+i]&&(t[n+i]=o),l>t[n+i+3]&&(t[n+i+3]=l)}}function Zg(s,e){let t=s[e+3]-s[e],n=s[e+4]-s[e+1],i=s[e+5]-s[e+2];return 2*(t*n+n*i+i*t)}function Kg(s,e,t,n,i,r){let a=-1,o=0;if(r===0)a=Do(e),a!==-1&&(o=(e[a]+e[a+3])/2);else if(r===1)a=Do(s),a!==-1&&(o=FE(t,n,i,a));else if(r===2){let l=hu(s),c=1.25*i,u=t.offset||0,d=(n-u)*6,h=(n+i-u)*6;for(let f=0;f<3;f++){let g=e[f],p=(e[f+3]-g)/Oi;if(i<wf){for(let x=0;x<i;x++){let b=d+x*6,y=t[b+2*f],S=x;for(;S>0&&t[Fs[S-1]+2*f]>y;)Fs[S]=Fs[S-1],S--;Fs[S]=b}for(let x=0;x<3;x++)xi[x]=1/0,xi[x+3]=-1/0,pu[x]=1/0,pu[x+3]=-1/0;for(let x=i-1;x>=0;x--)Ef(Fs[x],t,pu),jg.set(pu,x*6);for(let x=0;x<i-1;x++){Ef(Fs[x],t,xi);let b=t[Fs[x+1]+2*f];if(t[Fs[x]+2*f]===b)continue;let y=x+1,S=i-y,E=hu(xi)/l,w=Zg(jg,y*6)/l,v=1+1.25*(E*y+w*S);v<c&&(a=f,c=v,o=b)}}else{for(let y=0;y<Oi;y++){Tf[y]=0;for(let S=0;S<3;S++)Fi[y*6+S]=1/0,Fi[y*6+S+3]=-1/0}for(let y=d;y<h;y+=6){let w=~~((t[y+2*f]-g)/p);w>=Oi&&(w=Oi-1),Tf[w]++,DE(y,t,Fi,w*6)}let x=(Oi-1)*6;for(let y=0;y<6;y++)ha[x+y]=Fi[x+y];for(let y=Oi-2;y>=0;y--){let S=y*6,E=S+6;for(let w=0;w<3;w++)ha[S+w]=Math.min(Fi[S+w],ha[E+w]),ha[S+w+3]=Math.max(Fi[S+w+3],ha[E+w+3])}let b=0;for(let y=0;y<Oi-1;y++){let S=y*6,E=Tf[y];if(E!==0)for(let R=0;R<3;R++)b===0?(xi[R]=Fi[S+R],xi[R+3]=Fi[S+R+3]):(xi[R]=Math.min(xi[R],Fi[S+R]),xi[R+3]=Math.max(xi[R+3],Fi[S+R+3]));b+=E;let w=0,v=0;b!==0&&(w=hu(xi)/l);let T=i-b;T!==0&&(v=Zg(ha,S+6)/l);let C=1+1.25*(w*b+v*T);C<c&&(a=f,c=C,o=g+p+y*p)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:a,pos:o}}function FE(s,e,t,n){let i=0,r=s.offset;for(let a=e,o=e+t;a<o;a++)i+=s[(a-r)*6+n*2];return i/t}var Oi,wf,Tf,Fi,ha,xi,pu,Fs,jg,Jg=Me(()=>{Ds();Oi=8,wf=8,Tf=new Int32Array(Oi),Fi=new Float32Array(Oi*6),ha=new Float32Array(Oi*6),xi=new Float32Array(6),pu=new Float32Array(6),Fs=new Int32Array(wf),jg=new Float32Array(wf*6)});function Qg(s,e,t,n,i,r){let a=n,o=n+i-1,l=r.pos,c=r.axis*2,u=t.offset||0;for(;;){for(;a<=o&&t[(a-u)*6+c]<l;)a++;for(;a<=o&&t[(o-u)*6+c]>=l;)o--;if(a<o){for(let d=0;d<e;d++){let h=s[a*e+d];s[a*e+d]=s[o*e+d],s[o*e+d]=h}for(let d=0;d<6;d++){let h=a-u,f=o-u,g=t[h*6+d];t[h*6+d]=t[f*6+d],t[f*6+d]=g}a++,o--}else return a}}var e0=Me(()=>{});function UE(s,e,t,n,i,r){let{maxDepth:a,verbose:o,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:h=!1}=i,f=s.primitiveBuffer,g=s.primitiveBufferStride,_=h?SharedArrayBuffer:ArrayBuffer,m=new _(32*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),x=new Uint32Array(m),b=new Uint16Array(m),y=0,S=!1;return fu(e,t,n,fa,mu),v(t,n,0),m.slice(0,y*32);function E(T){d&&d((T-r.offset)/r.count)}function w(T,C,R){let L=T*2;x[T+6]=C,b[L+14]=R,b[L+15]=65535,E(C+R)}function v(T,C,R){let L=y++,D=L*8;p.set(fa,D),!S&&R>=a&&(S=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));let U=C>c;if(C<=l&&!U||R>=a){w(D,T,C);return}let P=Kg(fa,mu,e,T,C,u),F=P.axis===-1?-1:Qg(f,g,e,T,C,P);if(P.axis===-1||F===T||F===T+C){if(!U){w(D,T,C);return}P.axis=Math.max(0,Do(fa)),F=T+Math.max(1,Math.floor(C/2))}x[D+7]=P.axis;let H=F-T;fu(e,T,H,fa,mu),v(T,H,R+1);let Y=y-L;if(Y>OE)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");x[D+6]=Y;let ee=C-H;fu(e,F,ee,fa,mu),v(F,ee,R+1)}}function t0(s,e){let t=s.getRootRanges(e.range),n=t[0],i=t[t.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},a=new Float32Array(6*r.count);a.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,a),s._roots=t.map(o=>UE(s,a,o.offset,o.count,e,r))}var OE,fa,mu,n0=Me(()=>{$g();Jg();Ds();e0();OE=Math.pow(2,32),fa=new Float32Array(6),mu=new Float32Array(6)});var Os,gu=Me(()=>{Os=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}});var Af,Ze,as=Me(()=>{Af=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Ze=new Af});function i0(s,e,t,n,i,r){Us=yu.getPrimitive(),ma=yu.getPrimitive(),pa.push(Us,ma),Ze.setBuffer(s._roots[e]);let a=If(0,s.geometry,t,n,i,r);Ze.clearBuffer(),yu.releasePrimitive(Us),yu.releasePrimitive(ma),pa.pop(),pa.pop();let o=pa.length;return o>0&&(ma=pa[o-1],Us=pa[o-2]),a}function If(s,e,t,n,i=null,r=0,a=0){let{float32Array:o,uint16Array:l,uint32Array:c}=Ze,u=s*2;if(Qe(u,l)){let h=at(s,c),f=ft(u,l);return xt(s,o,Us),n(h,f,!1,a,r+s/8,Us)}else{let C=function(L){let{uint16Array:D,uint32Array:U}=Ze,P=L*2;for(;!Qe(P,D);)L=it(L),P=L*2;return at(L,U)},R=function(L){let{uint16Array:D,uint32Array:U}=Ze,P=L*2;for(;!Qe(P,D);)L=st(L,U),P=L*2;return at(L,U)+ft(P,D)},h=it(s),f=st(s,c),g=h,_=f,m,p,x,b;if(i&&(x=Us,b=ma,xt(g,o,x),xt(_,o,b),m=i(x),p=i(b),p<m)){g=f,_=h;let L=m;m=p,p=L,x=b}x||(x=Us,xt(g,o,x));let y=Qe(g*2,l),S=t(x,y,m,a+1,r+g/8),E;if(S===2){let L=C(g),U=R(g)-L;E=n(L,U,!0,a+1,r+g/8,x)}else E=S&&If(g,e,t,n,i,r,a+1);if(E)return!0;b=ma,xt(_,o,b);let w=Qe(_*2,l),v=t(b,w,p,a+1,r+_/8),T;if(v===2){let L=C(_),U=R(_)-L;T=n(L,U,!0,a+1,r+_/8,b)}else T=v&&If(_,e,t,n,i,r,a+1);return!!T}}var Us,ma,pa,yu,s0=Me(()=>{It();Ds();gu();kn();as();pa=[],yu=new Os(()=>new He)});function r0(s,e,t,n){if(Lf)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Lf=!0;let i=s._roots,r=e._roots,a,o=0,l=0,c=new Se().copy(t).invert();for(let u=0,d=i.length;u<d;u++){Fo.setBuffer(i[u]),l=0;let h=ks.getPrimitive();xt(0,Fo.float32Array,h),h.applyMatrix4(c);for(let f=0,g=r.length;f<g&&(_u.setBuffer(r[f]),a=vi(0,0,t,c,n,o,l,0,0,h),_u.clearBuffer(),l+=r[f].byteLength/32,!a);f++);if(ks.releasePrimitive(h),Fo.clearBuffer(),o+=i[u].byteLength/32,a)break}return Lf=!1,a}function vi(s,e,t,n,i,r=0,a=0,o=0,l=0,c=null,u=!1){let d,h;u?(d=_u,h=Fo):(d=Fo,h=_u);let f=d.float32Array,g=d.uint32Array,_=d.uint16Array,m=h.float32Array,p=h.uint32Array,x=h.uint16Array,b=s*2,y=e*2,S=Qe(b,_),E=Qe(y,x),w=!1;if(E&&S)u?w=i(at(e,p),ft(e*2,x),at(s,g),ft(s*2,_),l,a+e/8,o,r+s/8):w=i(at(s,g),ft(s*2,_),at(e,p),ft(e*2,x),o,r+s/8,l,a+e/8);else if(E){let v=ks.getPrimitive();xt(e,m,v),v.applyMatrix4(t);let T=it(s),C=st(s,g);xt(T,f,ga),xt(C,f,ya);let R=v.intersectsBox(ga),L=v.intersectsBox(ya);w=R&&vi(e,T,n,t,i,a,r,l,o+1,v,!u)||L&&vi(e,C,n,t,i,a,r,l,o+1,v,!u),ks.releasePrimitive(v)}else{let v=it(e),T=st(e,p);xt(v,m,Rf),xt(T,m,Pf);let C=c.intersectsBox(Rf),R=c.intersectsBox(Pf);if(C&&R)w=vi(s,v,t,n,i,r,a,o,l+1,c,u)||vi(s,T,t,n,i,r,a,o,l+1,c,u);else if(C)if(S)w=vi(s,v,t,n,i,r,a,o,l+1,c,u);else{let L=ks.getPrimitive();L.copy(Rf).applyMatrix4(t);let D=it(s),U=st(s,g);xt(D,f,ga),xt(U,f,ya);let P=L.intersectsBox(ga),F=L.intersectsBox(ya);w=P&&vi(v,D,n,t,i,a,r,l,o+1,L,!u)||F&&vi(v,U,n,t,i,a,r,l,o+1,L,!u),ks.releasePrimitive(L)}else if(R)if(S)w=vi(s,T,t,n,i,r,a,o,l+1,c,u);else{let L=ks.getPrimitive();L.copy(Pf).applyMatrix4(t);let D=it(s),U=st(s,g);xt(D,f,ga),xt(U,f,ya);let P=L.intersectsBox(ga),F=L.intersectsBox(ya);w=P&&vi(T,D,n,t,i,a,r,l,o+1,L,!u)||F&&vi(T,U,n,t,i,a,r,l,o+1,L,!u),ks.releasePrimitive(L)}}return w}var Fo,_u,ks,ga,ya,Rf,Pf,Lf,a0=Me(()=>{It();as();kn();Ds();gu();Fo=new Ze.constructor,_u=new Ze.constructor,ks=new Os(()=>new He),ga=new He,ya=new He,Rf=new He,Pf=new He,Lf=!1});var xu,o0=Me(()=>{kn();xu=new class{constructor(){let s=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=s=r._roots[a],this.uint16Array=t=new Uint16Array(s),this.uint32Array=e=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let a=r*2;for(;!Qe(a,t);)r=it(r),a=r*2;return at(r,e)},this.getRangeEnd=r=>{let a=r*2;for(;!Qe(a,t);)r=st(r,e),a=r*2;return at(r,e)+ft(a,t)};let i=(r,a,o)=>{let l=a*2,c=Qe(l,t);if(!r(o,c,a)&&!c){let d=it(a),h=st(a,e);i(r,d,o+1),i(r,h,o+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((a,o,l)=>{if(o){let c=l*2,u=e[l+6],d=t[c+14];return r(a,o,new Float32Array(s,l*4,6),u,d)}else{let c=da(l,e);return r(a,o,new Float32Array(s,l*4,6),c)}})}}}});var l0,_a,vu,Bf=Me(()=>{It();du();Ds();kn();n0();s0();a0();o0();l0=new He,_a=new Float32Array(6),vu=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...uu,...e},"maxLeafSize"in e&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafSize}),t0(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,u=-1/0;for(let d=e,h=e+t;d<h;d++){this.writePrimitiveBounds(d,_a,0);let[f,g,_,m,p,x]=_a;f<r&&(r=f),m>l&&(l=m),g<a&&(a=g),p>c&&(c=p),_<o&&(o=_),x>u&&(u=x)}return n[i+0]=r,n[i+1]=a,n[i+2]=o,n[i+3]=l,n[i+4]=c,n[i+5]=u,n}computePrimitiveBounds(e,t,n){let i=n.offset||0;for(let r=e,a=e+t;r<a;r++){this.writePrimitiveBounds(r,_a,0);let[o,l,c,u,d,h]=_a,f=(o+u)/2,g=(l+d)/2,_=(c+h)/2,m=(u-o)/2,p=(d-l)/2,x=(h-c)/2,b=(r-i)*6;n[b+0]=f,n[b+1]=m+(Math.abs(f)+m)*ua,n[b+2]=g,n[b+3]=p+(Math.abs(g)+p)*ua,n[b+4]=_,n[b+5]=x+(Math.abs(_)+x)*ua}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,i=t.length;n<i;n++)t[n]+=e;else{let n=this._roots;for(let i=0;i<n.length;i++){let r=n[i],a=new Uint32Array(r),o=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,d=2*u;Qe(d,o)&&(a[u+6]+=e)}}}}traverse(e,t=0){xu.setBVH(this,t),xu.traverse(e),xu.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let i=e[t],r=new Uint32Array(i),a=new Uint16Array(i),o=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,d=u*2;if(Qe(d,a)){let f=at(u,r),g=ft(d,a);this.writePrimitiveRangeBounds(f,g,_a,0),o.set(_a,u)}else{let f=it(u),g=st(u,r);for(let _=0;_<3;_++){let m=o[f+_],p=o[f+_+3],x=o[g+_],b=o[g+_+3];o[u+_]=m<x?m:x,o[u+_+3]=p>b?p:b}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{xt(0,new Float32Array(n),l0),e.union(l0)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:a,iterate:o}=e;if(i&&r){let d=i;i=(h,f,g,_,m)=>d(h,f,g,_,m)?!0:o(h,f,this,r,g,_,a)}else i||(r?i=(d,h,f,g)=>o(d,h,this,r,f,g,a):i=(d,h,f)=>f);let l=!1,c=0,u=this._roots;for(let d=0,h=u.length;d<h;d++){let f=u[d];if(l=i0(this,d,n,i,t,c),l)break;c+=f.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:i}=n;return r0(this,e,t,i)}}});function c0(){return typeof SharedArrayBuffer<"u"}var u0=Me(()=>{});function Nf(s){return s.index?s.index.count:s.attributes.position.count}function zs(s){return Nf(s)/3}function zE(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function d0(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=zE(t,n);s.setIndex(new ct(i,1));for(let r=0;r<t;r++)i[r]=r}}function VE(s,e,t){let n=Nf(s)/t,i=e||s.drawRange,r=i.start/t,a=(i.start+i.count)/t,o=Math.max(0,r),l=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(l)}}function HE(s,e){return s.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function Df(s,e,t){let n=VE(s,e,t),i=HE(s,t);if(!i.length)return[n];let r=[],a=n.offset,o=n.offset+n.count,l=Nf(s)/t,c=[];for(let h of i){let{offset:f,count:g}=h,_=f,m=isFinite(g)?g:l-f,p=f+m;_<o&&p>a&&(c.push({pos:Math.max(a,_),isStart:!0}),c.push({pos:Math.min(o,p),isStart:!1}))}c.sort((h,f)=>h.pos!==f.pos?h.pos-f.pos:h.type==="end"?-1:1);let u=0,d=null;for(let h of c){let f=h.pos;u!==0&&f!==d&&r.push({offset:d,count:f-d}),u+=h.isStart?1:-1,d=f}return r}var xa=Me(()=>{It()});function GE(s,e){let t=s[s.length-1],n=t.offset+t.count>2**16,i=s.reduce((c,u)=>c+u.count,0),r=n?4:2,a=e?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),o=n?new Uint32Array(a):new Uint16Array(a),l=0;for(let c=0;c<s.length;c++){let{offset:u,count:d}=s[c];for(let h=0;h<d;h++)o[l+h]=u+h;l+=d}return o}var bu,Ff=Me(()=>{It();du();u0();xa();Bf();bu=class extends vu{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!c0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...uu,...t},t[No]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let i=Df(t,e.range,n),r=GE(i,e.useSharedArrayBuffer);this._indirectBuffer=r}else d0(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new He))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Df(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}});var jn,Of=Me(()=>{It();jn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,a=e.length;r<a;r++){let l=e[r][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,a=t.length;r<a;r++){let o=t[r],l=e.dot(o);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};jn.prototype.setFromBox=(function(){let s=new I;return function(t,n){let i=n.min,r=n.max,a=1/0,o=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){s.x=i.x*l+r.x*(1-l),s.y=i.y*c+r.y*(1-c),s.z=i.z*u+r.z*(1-u);let d=t.dot(s);a=Math.min(d,a),o=Math.max(d,o)}this.min=a,this.max=o}})()});var WE,Oo,h0,Uf=Me(()=>{It();WE=(function(){let s=new I,e=new I,t=new I;return function(i,r,a){let o=i.start,l=s,c=r.start,u=e;t.subVectors(o,c),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let d=t.dot(u),h=u.dot(l),f=u.dot(u),g=t.dot(l),m=l.dot(l)*f-h*h,p,x;m!==0?p=(d*h-g*f)/m:p=0,x=(d+p*h)/f,a.x=p,a.y=x}})(),Oo=(function(){let s=new be,e=new I,t=new I;return function(i,r,a,o){WE(i,r,s);let l=s.x,c=s.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,a),r.at(c,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),i.closestPointToPoint(o,!0,a);return}else if(c>=0&&c<=1){l<0?i.at(0,a):i.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let u;l<0?u=i.start:u=i.end;let d;c<0?d=r.start:d=r.end;let h=e,f=t;if(i.closestPointToPoint(d,!0,e),r.closestPointToPoint(u,!0,t),h.distanceToSquared(d)<=f.distanceToSquared(u)){a.copy(h),o.copy(d);return}else{a.copy(u),o.copy(f);return}}}})(),h0=(function(){let s=new I,e=new I,t=new cn,n=new Cn;return function(r,a){let{radius:o,center:l}=r,{a:c,b:u,c:d}=a;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,s).distanceTo(l)<=o||(n.start=c,n.end=d,n.closestPointToPoint(l,!0,s).distanceTo(l)<=o)||(n.start=u,n.end=d,n.closestPointToPoint(l,!0,s).distanceTo(l)<=o))return!0;let _=a.getPlane(t);if(Math.abs(_.distanceToPoint(l))<=o){let p=_.projectPoint(l,e);if(a.containsPoint(p))return!0}return!1}})()});function ri(s){return Math.abs(s)<os}var XE,os,f0,fn,va=Me(()=>{It();Of();Uf();XE=["x","y","z"],os=1e-15,f0=os*os;fn=class extends Qt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new jn),this.points=[this.a,this.b,this.c],this.plane=new cn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Cn,this.needsUpdate=!0}intersectsSphere(e){return h0(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,a=this.satBounds,o=r[0],l=a[0];this.getNormal(o),l.setFromPoints(o,i);let c=r[1],u=a[1];c.subVectors(e,t),u.setFromPoints(c,i);let d=r[2],h=a[2];d.subVectors(t,n),h.setFromPoints(d,i);let f=r[3],g=a[3];f.subVectors(n,e),g.setFromPoints(f,i);let _=c.length(),m=d.length(),p=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<os?m<os||p<os?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<os?p<os?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<os&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};fn.prototype.closestPointToSegment=(function(){let s=new I,e=new I,t=new Cn;return function(i,r=null,a=null){this.needsUpdate&&this.update();let{start:o,end:l}=i,c=this.points,u,d=1/0,h=this.plane.distanceToPoint(o),f=this.plane.distanceToPoint(l);if(h*f<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),a&&a.copy(s),0;for(let g=0;g<3;g++){let _=(g+1)%3;t.start.copy(c[g]),t.end.copy(c[_]),Oo(t,i,s,e),u=s.distanceToSquared(e),u<d&&(d=u,r&&r.copy(s),a&&a.copy(e))}return this.closestPointToPoint(o,s),u=o.distanceToSquared(s),u<d&&(d=u,r&&r.copy(s),a&&a.copy(o)),this.closestPointToPoint(l,s),u=l.distanceToSquared(s),u<d&&(d=u,r&&r.copy(s),a&&a.copy(l)),Math.sqrt(d)}})();fn.prototype.intersectsTriangle=(function(){let s=new fn,e=new jn,t=new jn,n=new I,i=new I,r=new I,a=new I,o=new Cn,l=new Cn,c=new I,u=new be,d=new be;function h(b,y,S,E){let w=n;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?w.copy(b.plane.normal):w.copy(y.plane.normal);let v=b.satBounds,T=b.satAxes;for(let L=1;L<4;L++){let D=v[L],U=T[L];if(e.setFromPoints(U,y.points),D.isSeparated(e)||(a.copy(w).cross(U),e.setFromPoints(a,b.points),t.setFromPoints(a,y.points),e.isSeparated(t)))return!1}let C=y.satBounds,R=y.satAxes;for(let L=1;L<4;L++){let D=C[L],U=R[L];if(e.setFromPoints(U,b.points),D.isSeparated(e)||(a.crossVectors(w,U),e.setFromPoints(a,b.points),t.setFromPoints(a,y.points),e.isSeparated(t)))return!1}return S&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),S.start.set(0,0,0),S.end.set(0,0,0)),!0}function f(b,y,S,E,w,v,T,C,R,L,D){let U=T/(T-C);L.x=E+(w-E)*U,D.start.subVectors(y,b).multiplyScalar(U).add(b),U=T/(T-R),L.y=E+(v-E)*U,D.end.subVectors(S,b).multiplyScalar(U).add(b)}function g(b,y,S,E,w,v,T,C,R,L,D){if(w>0)f(b.c,b.a,b.b,E,y,S,R,T,C,L,D);else if(v>0)f(b.b,b.a,b.c,S,y,E,C,T,R,L,D);else if(C*R>0||T!=0)f(b.a,b.b,b.c,y,S,E,T,C,R,L,D);else if(C!=0)f(b.b,b.a,b.c,S,y,E,C,T,R,L,D);else if(R!=0)f(b.c,b.a,b.b,E,y,S,R,T,C,L,D);else return!0;return!1}function _(b,y,S,E){let w=y.degenerateSegment,v=b.plane.distanceToPoint(w.start),T=b.plane.distanceToPoint(w.end);return ri(v)?ri(T)?h(b,y,S,E):(S&&(S.start.copy(w.start),S.end.copy(w.start)),b.containsPoint(w.start)):ri(T)?(S&&(S.start.copy(w.end),S.end.copy(w.end)),b.containsPoint(w.end)):b.plane.intersectLine(w,n)!=null?(S&&(S.start.copy(n),S.end.copy(n)),b.containsPoint(n)):!1}function m(b,y,S){let E=y.a;return ri(b.plane.distanceToPoint(E))&&b.containsPoint(E)?(S&&(S.start.copy(E),S.end.copy(E)),!0):!1}function p(b,y,S){let E=b.degenerateSegment,w=y.a;return E.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<f0?(S&&(S.start.copy(w),S.end.copy(w)),!0):!1}function x(b,y,S,E){if(b.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let w=b.degenerateSegment,v=y.degenerateSegment,T=i,C=r;w.delta(T),v.delta(C);let R=n.subVectors(v.start,w.start),L=T.x*C.y-T.y*C.x;if(ri(L))return!1;let D=(R.x*C.y-R.y*C.x)/L,U=-(T.x*R.y-T.y*R.x)/L;if(D<0||D>1||U<0||U>1)return!1;let P=w.start.z+T.z*D,F=v.start.z+C.z*U;return ri(P-F)?(S&&(S.start.copy(w.start).addScaledVector(T,D),S.end.copy(w.start).addScaledVector(T,D)),!0):!1}else return y.isDegenerateIntoPoint?p(b,y,S):_(y,b,S,E);else{if(b.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(b.a)<f0?(S&&(S.start.copy(b.a),S.end.copy(b.a)),!0):!1:y.isDegenerateIntoSegment?p(y,b,S):m(y,b,S);if(y.isDegenerateIntoPoint)return m(b,y,S);if(y.isDegenerateIntoSegment)return _(b,y,S,E)}}return function(y,S=null,E=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(s.copy(y),s.update(),y=s);let w=x(this,y,S,E);if(w!==void 0)return w;let v=this.plane,T=y.plane,C=T.distanceToPoint(this.a),R=T.distanceToPoint(this.b),L=T.distanceToPoint(this.c);ri(C)&&(C=0),ri(R)&&(R=0),ri(L)&&(L=0);let D=C*R,U=C*L;if(D>0&&U>0)return!1;let P=v.distanceToPoint(y.a),F=v.distanceToPoint(y.b),H=v.distanceToPoint(y.c);ri(P)&&(P=0),ri(F)&&(F=0),ri(H)&&(H=0);let Y=P*F,ee=P*H;if(Y>0&&ee>0)return!1;i.copy(v.normal),r.copy(T.normal);let se=i.cross(r),ne=0,he=Math.abs(se.x),ze=Math.abs(se.y);ze>he&&(he=ze,ne=1),Math.abs(se.z)>he&&(ne=2);let Xe=XE[ne],K=this.a[Xe],ae=this.b[Xe],ie=this.c[Xe],Ne=y.a[Xe],Ve=y.b[Xe],Be=y.c[Xe];if(g(this,K,ae,ie,D,U,C,R,L,u,o))return h(this,y,S,E);if(g(y,Ne,Ve,Be,Y,ee,P,F,H,d,l))return h(this,y,S,E);if(u.y<u.x){let Et=u.y;u.y=u.x,u.x=Et,c.copy(o.start),o.start.copy(o.end),o.end.copy(c)}if(d.y<d.x){let Et=d.y;d.y=d.x,d.x=Et,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<d.x||d.y<u.x?!1:(S&&(d.x>u.x?S.start.copy(l.start):S.start.copy(o.start),d.y<u.y?S.end.copy(l.end):S.end.copy(o.end)),!0)}})();fn.prototype.distanceToPoint=(function(){let s=new I;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();fn.prototype.distanceToTriangle=(function(){let s=new I,e=new I,t=["a","b","c"],n=new Cn,i=new Cn;return function(a,o=null,l=null){let c=o||l?n:null;if(this.intersectsTriangle(a,c,!0))return(o||l)&&(o&&c.getCenter(o),l&&c.getCenter(l)),0;let u=1/0;for(let d=0;d<3;d++){let h,f=t[d],g=a[f];this.closestPointToPoint(g,s),h=g.distanceToSquared(s),h<u&&(u=h,o&&o.copy(s),l&&l.copy(g));let _=this[f];a.closestPointToPoint(_,s),h=_.distanceToSquared(s),h<u&&(u=h,o&&o.copy(_),l&&l.copy(s))}for(let d=0;d<3;d++){let h=t[d],f=t[(d+1)%3];n.set(this[h],this[f]);for(let g=0;g<3;g++){let _=t[g],m=t[(g+1)%3];i.set(a[_],a[m]),Oo(n,i,s,e);let p=s.distanceToSquared(e);p<u&&(u=p,o&&o.copy(s),l&&l.copy(e))}}return Math.sqrt(u)}})()});var Ft,dr=Me(()=>{It();Of();va();Uf();Ft=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new Se,this.invMatrix=new Se,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new jn),this.alignedSatBounds=new Array(3).fill().map(()=>new jn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Ft.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let d=0;d<=1;d++){let h=1*c|2*u|4*d,f=i[h];f.x=c?n.x:t.x,f.y=u?n.y:t.y,f.z=d?n.z:t.z,f.applyMatrix4(e)}let r=this.satBounds,a=this.satAxes,o=i[0];for(let c=0;c<3;c++){let u=a[c],d=r[c],h=1<<c,f=i[h];u.subVectors(o,f),d.setFromPoints(u,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ft.prototype.intersectsBox=(function(){let s=new jn;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,o[0].isSeparated(s)||(s.min=n.y,s.max=i.y,o[1].isSeparated(s))||(s.min=n.z,s.max=i.z,o[2].isSeparated(s)))return!1;for(let l=0;l<3;l++){let c=a[l],u=r[l];if(s.setFromBox(c,t),u.isSeparated(s))return!1}return!0}})();Ft.prototype.intersectsTriangle=(function(){let s=new fn,e=new Array(3),t=new jn,n=new jn,i=new I;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(s.copy(a),s.update(),a=s);let o=this.satBounds,l=this.satAxes;e[0]=a.a,e[1]=a.b,e[2]=a.c;for(let h=0;h<3;h++){let f=o[h],g=l[h];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}let c=a.satBounds,u=a.satAxes,d=this.points;for(let h=0;h<3;h++){let f=c[h],g=u[h];if(t.setFromPoints(g,d),f.isSeparated(t))return!1}for(let h=0;h<3;h++){let f=l[h];for(let g=0;g<4;g++){let _=u[g];if(i.crossVectors(f,_),t.setFromPoints(i,e),n.setFromPoints(i,d),t.isSeparated(n))return!1}}return!0}})();Ft.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Ft.prototype.distanceToPoint=(function(){let s=new I;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();Ft.prototype.distanceToBox=(function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new Cn),t=new Array(12).fill().map(()=>new Cn),n=new I,i=new I;return function(a,o=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(l||c)&&(a.getCenter(i),this.closestPointToPoint(i,n),a.closestPointToPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let u=o*o,d=a.min,h=a.max,f=this.points,g=1/0;for(let m=0;m<8;m++){let p=f[m];i.copy(p).clamp(d,h);let x=p.distanceToSquared(i);if(x<g&&(g=x,l&&l.copy(p),c&&c.copy(i),x<u))return Math.sqrt(x)}let _=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){let b=(m+1)%3,y=(m+2)%3,S=p<<b|x<<y,E=1<<m|p<<b|x<<y,w=f[S],v=f[E];e[_].set(w,v);let C=s[m],R=s[b],L=s[y],D=t[_],U=D.start,P=D.end;U[C]=d[C],U[R]=p?d[R]:h[R],U[L]=x?d[L]:h[L],P[C]=h[C],P[R]=p?d[R]:h[R],P[L]=x?d[L]:h[L],_++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){i.x=m?h.x:d.x,i.y=p?h.y:d.y,i.z=x?h.z:d.z,this.closestPointToPoint(i,n);let b=i.distanceToSquared(n);if(b<g&&(g=b,l&&l.copy(n),c&&c.copy(i),b<u))return Math.sqrt(b)}for(let m=0;m<12;m++){let p=e[m];for(let x=0;x<12;x++){let b=t[x];Oo(p,b,n,i);let y=n.distanceToSquared(i);if(y<g&&(g=y,l&&l.copy(n),c&&c.copy(i),y<u))return Math.sqrt(y)}}return Math.sqrt(g)}})()});var kf,Rn,Su=Me(()=>{va();gu();kf=class extends Os{constructor(){super(()=>new fn)}},Rn=new kf});function p0(s,e,t={},n=0,i=1/0){let r=n*n,a=i*i,o=1/0,l=null;if(s.shapecast({boundsTraverseOrder:u=>(Uo.copy(e).clamp(u.min,u.max),Uo.distanceToSquared(e)),intersectsBounds:(u,d,h)=>h<o&&h<a,intersectsTriangle:(u,d)=>{u.closestPointToPoint(e,Uo);let h=e.distanceToSquared(Uo);return h<o&&(zf.copy(Uo),o=h,l=d),h<r}}),o===1/0)return null;let c=Math.sqrt(o);return t.point?t.point.copy(zf):t.point=zf.clone(),t.distance=c,t.faceIndex=l,t}var Uo,zf,m0=Me(()=>{It();Uo=new I,zf=new I});function $E(s,e,t,n,i,r,a,o){let l;if(r===hn?l=s.intersectTriangle(n,t,e,!0,i):l=s.intersectTriangle(e,t,n,r!==Ht,i),l===null)return null;let c=s.origin.distanceTo(i);return c<a||c>o?null:{distance:c,point:i.clone()}}function x0(s,e,t,n,i,r,a,o,l,c,u){hr.fromBufferAttribute(e,r),fr.fromBufferAttribute(e,a),pr.fromBufferAttribute(e,o);let d=$E(s,hr,fr,pr,ko,l,c,u);if(d){if(n){Eu.fromBufferAttribute(n,r),Tu.fromBufferAttribute(n,a),wu.fromBufferAttribute(n,o),d.uv=new be;let f=Qt.getInterpolation(ko,hr,fr,pr,Eu,Tu,wu,d.uv);Mu||(d.uv=f)}if(i){Eu.fromBufferAttribute(i,r),Tu.fromBufferAttribute(i,a),wu.fromBufferAttribute(i,o),d.uv1=new be;let f=Qt.getInterpolation(ko,hr,fr,pr,Eu,Tu,wu,d.uv1);Mu||(d.uv1=f),qE&&(d.uv2=d.uv1)}if(t){g0.fromBufferAttribute(t,r),y0.fromBufferAttribute(t,a),_0.fromBufferAttribute(t,o),d.normal=new I;let f=Qt.getInterpolation(ko,hr,fr,pr,g0,y0,_0,d.normal);d.normal.dot(s.direction)>0&&d.normal.multiplyScalar(-1),Mu||(d.normal=f)}let h={a:r,b:a,c:o,normal:new I,materialIndex:0};if(Qt.getNormal(hr,fr,pr,h.normal),d.face=h,d.faceIndex=r,Mu){let f=new I;Qt.getBarycoord(ko,hr,fr,pr,f),d.barycoord=f}}return d}function v0(s){return s&&s.isMaterial?s.side:s}function ba(s,e,t,n,i,r,a){let o=n*3,l=o+0,c=o+1,u=o+2,{index:d,groups:h}=s;s.index&&(l=d.getX(l),c=d.getX(c),u=d.getX(u));let{position:f,normal:g,uv:_,uv1:m}=s.attributes;if(Array.isArray(e)){let p=n*3;for(let x=0,b=h.length;x<b;x++){let{start:y,count:S,materialIndex:E}=h[x];if(p>=y&&p<y+S){let w=v0(e[E]),v=x0(t,f,g,_,m,l,c,u,w,r,a);if(v)if(v.faceIndex=n,v.face.materialIndex=E,i)i.push(v);else return v}}}else{let p=v0(e),x=x0(t,f,g,_,m,l,c,u,p,r,a);if(x)if(x.faceIndex=n,x.face.materialIndex=0,i)i.push(x);else return x}return null}var Mu,qE,hr,fr,pr,Eu,Tu,wu,g0,y0,_0,ko,Vf=Me(()=>{It();Mu=parseInt("185")>=169,qE=parseInt("185")<=161,hr=new I,fr=new I,pr=new I,Eu=new be,Tu=new be,wu=new be,g0=new I,y0=new I,_0=new I,ko=new I});function vt(s,e,t,n){let i=s.a,r=s.b,a=s.c,o=e,l=e+1,c=e+2;t&&(o=t.getX(o),l=t.getX(l),c=t.getX(c)),i.x=n.getX(o),i.y=n.getY(o),i.z=n.getZ(o),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),a.x=n.getX(c),a.y=n.getY(c),a.z=n.getZ(c)}var Vs=Me(()=>{});function b0(s,e,t,n,i,r,a,o){let{geometry:l,_indirectBuffer:c}=s;for(let u=n,d=n+i;u<d;u++)ba(l,e,t,u,r,a,o)}function S0(s,e,t,n,i,r,a){let{geometry:o,_indirectBuffer:l}=s,c=1/0,u=null;for(let d=n,h=n+i;d<h;d++){let f;f=ba(o,e,t,d,null,r,a),f&&f.distance<c&&(u=f,c=f.distance)}return u}function M0(s,e,t,n,i,r,a){let{geometry:o}=t,{index:l}=o,c=o.attributes.position;for(let u=s,d=e+s;u<d;u++){let h;if(h=u,vt(a,h*3,l,c),a.needsUpdate=!0,n(a,h,i,r))return!0}return!1}var Au=Me(()=>{Vf();Vs()});function E0(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,a,o,l,c=0,u=s._roots;for(let h=0,f=u.length;h<f;h++)r=u[h],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(h,f,g=!1){let _=h*2;if(Qe(_,o)){let m=at(h,a),p=ft(_,o),x=1/0,b=1/0,y=1/0,S=-1/0,E=-1/0,w=-1/0;for(let v=3*m,T=3*(m+p);v<T;v++){let C=n[v],R=i.getX(C),L=i.getY(C),D=i.getZ(C);R<x&&(x=R),R>S&&(S=R),L<b&&(b=L),L>E&&(E=L),D<y&&(y=D),D>w&&(w=D)}return l[h+0]!==x||l[h+1]!==b||l[h+2]!==y||l[h+3]!==S||l[h+4]!==E||l[h+5]!==w?(l[h+0]=x,l[h+1]=b,l[h+2]=y,l[h+3]=S,l[h+4]=E,l[h+5]=w,!0):!1}else{let m=it(h),p=st(h,a),x=g,b=!1,y=!1;if(e){if(!x){let C=m/8+f/32,R=p/8+f/32;b=e.has(C),y=e.has(R),x=!b&&!y}}else b=!0,y=!0;let S=x||b,E=x||y,w=!1;S&&(w=d(m,f,x));let v=!1;E&&(v=d(p,f,x));let T=w||v;if(T)for(let C=0;C<3;C++){let R=m+C,L=p+C,D=l[R],U=l[R+3],P=l[L],F=l[L+3];l[h+C]=D<P?D:P,l[h+C+3]=U>F?U:F}return T}}}var T0=Me(()=>{kn()});function Mn(s,e,t,n,i){let r,a,o,l,c,u,d=1/t.direction.x,h=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,_=t.origin.y,m=t.origin.z,p=e[s],x=e[s+3],b=e[s+1],y=e[s+3+1],S=e[s+2],E=e[s+3+2];return d>=0?(r=(p-g)*d,a=(x-g)*d):(r=(x-g)*d,a=(p-g)*d),h>=0?(o=(b-_)*h,l=(y-_)*h):(o=(y-_)*h,l=(b-_)*h),r>l||o>a||((o>r||isNaN(r))&&(r=o),(l<a||isNaN(a))&&(a=l),f>=0?(c=(S-m)*f,u=(E-m)*f):(c=(E-m)*f,u=(S-m)*f),r>u||c>a)?!1:((c>r||r!==r)&&(r=c),(u<a||a!==a)&&(a=u),r<=i&&a>=n)}var zo=Me(()=>{});function w0(s,e,t,n,i,r,a,o){let{geometry:l,_indirectBuffer:c}=s;for(let u=n,d=n+i;u<d;u++){let h=c?c[u]:u;ba(l,e,t,h,r,a,o)}}function A0(s,e,t,n,i,r,a){let{geometry:o,_indirectBuffer:l}=s,c=1/0,u=null;for(let d=n,h=n+i;d<h;d++){let f;f=ba(o,e,t,l?l[d]:d,null,r,a),f&&f.distance<c&&(u=f,c=f.distance)}return u}function I0(s,e,t,n,i,r,a){let{geometry:o}=t,{index:l}=o,c=o.attributes.position;for(let u=s,d=e+s;u<d;u++){let h;if(h=t.resolveTriangleIndex(u),vt(a,h*3,l,c),a.needsUpdate=!0,n(a,h,i,r))return!0}return!1}var Iu=Me(()=>{Vf();Vs()});function C0(s,e,t,n,i,r,a){Ze.setBuffer(s._roots[e]),Mn(0,Ze.float32Array,n,r,a)&&Hf(0,s,t,n,i,r,a),Ze.clearBuffer()}function Hf(s,e,t,n,i,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=Ze,u=s*2;if(Qe(u,l)){let h=at(s,c),f=ft(u,l);b0(e,t,n,h,f,i,r,a)}else{let h=it(s);Mn(h,o,n,r,a)&&Hf(h,e,t,n,i,r,a);let f=st(s,c);Mn(f,o,n,r,a)&&Hf(f,e,t,n,i,r,a)}}var R0=Me(()=>{zo();kn();as();Au()});function P0(s,e,t,n,i,r){Ze.setBuffer(s._roots[e]);let a=null;return Mn(0,Ze.float32Array,n,i,r)&&(a=Gf(0,s,t,n,i,r)),Ze.clearBuffer(),a}function Gf(s,e,t,n,i,r){let{float32Array:a,uint16Array:o,uint32Array:l}=Ze,c=s*2;if(Qe(c,o)){let d=at(s,l),h=ft(c,o);return S0(e,t,n,d,h,i,r)}else{let d=da(s,l),h=YE[d],g=n.direction[h]>=0,_,m;g?(_=it(s),m=st(s,l)):(_=st(s,l),m=it(s));let x=Mn(_,a,n,i,r)?Gf(_,e,t,n,i,r):null;if(x){let S=x.point[h];if(g?S<=a[m+d]:S>=a[m+d+3])return x}let y=Mn(m,a,n,i,r)?Gf(m,e,t,n,i,r):null;return x&&y?x.distance<=y.distance?x:y:x||y||null}}var YE,L0=Me(()=>{kn();as();zo();Au();YE=["x","y","z"]});function N0(s,e,t,n){Ze.setBuffer(s._roots[e]);let i=Wf(0,s,t,n);return Ze.clearBuffer(),i}function Wf(s,e,t,n,i=null){let{float32Array:r,uint16Array:a,uint32Array:o}=Ze,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),B0.set(t.boundingBox.min,t.boundingBox.max,n),i=B0),Qe(l,a)){let u=e.geometry,d=u.index,h=u.attributes.position,f=t.index,g=t.attributes.position,_=at(s,o),m=ft(l,a);if(Vo.copy(n).invert(),t.boundsTree)return xt(s,r,Ru),Ru.matrix.copy(Vo),Ru.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>Ru.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let b=_*3,y=(m+_)*3;b<y;b+=3)if(vt(Ma,b,d,h),Ma.needsUpdate=!0,x.intersectsTriangle(Ma))return!0;return!1}});{let p=zs(t);for(let x=_*3,b=(m+_)*3;x<b;x+=3){vt(Sa,x,d,h),Sa.a.applyMatrix4(Vo),Sa.b.applyMatrix4(Vo),Sa.c.applyMatrix4(Vo),Sa.needsUpdate=!0;for(let y=0,S=p*3;y<S;y+=3)if(vt(Ma,y,f,g),Ma.needsUpdate=!0,Sa.intersectsTriangle(Ma))return!0}}}else{let u=it(s),d=st(s,o);return xt(u,r,Cu),!!(i.intersectsBox(Cu)&&Wf(u,e,t,n,i)||(xt(d,r,Cu),i.intersectsBox(Cu)&&Wf(d,e,t,n,i)))}}var Cu,Sa,Ma,Vo,B0,Ru,D0=Me(()=>{It();dr();va();Vs();Ds();kn();as();xa();Cu=new He,Sa=new fn,Ma=new fn,Vo=new Se,B0=new Ft,Ru=new Ft});function F0(s,e,t,n={},i={},r=0,a=1/0){e.boundingBox||e.computeBoundingBox(),Xf.set(e.boundingBox.min,e.boundingBox.max,t),Xf.needsUpdate=!0;let o=s.geometry,l=o.attributes.position,c=o.index,u=e.attributes.position,d=e.index,h=Rn.getPrimitive(),f=Rn.getPrimitive(),g=jE,_=ZE,m=null,p=null;i&&(m=KE,p=JE);let x=1/0,b=null,y=null;return Pu.copy(t).invert(),Ho.matrix.copy(Pu),s.shapecast({boundsTraverseOrder:S=>Xf.distanceToBox(S),intersectsBounds:(S,E,w)=>w<x&&w<a?(E&&(Ho.min.copy(S.min),Ho.max.copy(S.max),Ho.needsUpdate=!0),!0):!1,intersectsRange:(S,E)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:v=>Ho.distanceToBox(v),intersectsBounds:(v,T,C)=>C<x&&C<a,intersectsRange:(v,T)=>{for(let C=v,R=v+T;C<R;C++){vt(f,3*C,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let L=S,D=S+E;L<D;L++){vt(h,3*L,c,l),h.needsUpdate=!0;let U=h.distanceToTriangle(f,g,m);if(U<x&&(_.copy(g),p&&p.copy(m),x=U,b=L,y=C),U<r)return!0}}}});{let w=zs(e);for(let v=0,T=w;v<T;v++){vt(f,3*v,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let C=S,R=S+E;C<R;C++){vt(h,3*C,c,l),h.needsUpdate=!0;let L=h.distanceToTriangle(f,g,m);if(L<x&&(_.copy(g),p&&p.copy(m),x=L,b=C,y=v),L<r)return!0}}}}}),Rn.releasePrimitive(h),Rn.releasePrimitive(f),x===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=x,n.faceIndex=b,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Pu),_.applyMatrix4(Pu),i.distance=_.sub(i.point).length(),i.faceIndex=y),n)}var Pu,Xf,Ho,jE,ZE,KE,JE,O0=Me(()=>{It();dr();Vs();xa();Su();Pu=new Se,Xf=new Ft,Ho=new Ft,jE=new I,ZE=new I,KE=new I,JE=new I});function U0(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,a,o,l,c=0,u=s._roots;for(let h=0,f=u.length;h<f;h++)r=u[h],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(h,f,g=!1){let _=h*2;if(Qe(_,o)){let m=at(h,a),p=ft(_,o),x=1/0,b=1/0,y=1/0,S=-1/0,E=-1/0,w=-1/0;for(let v=m,T=m+p;v<T;v++){let C=3*s.resolveTriangleIndex(v);for(let R=0;R<3;R++){let L=C+R;L=n?n[L]:L;let D=i.getX(L),U=i.getY(L),P=i.getZ(L);D<x&&(x=D),D>S&&(S=D),U<b&&(b=U),U>E&&(E=U),P<y&&(y=P),P>w&&(w=P)}}return l[h+0]!==x||l[h+1]!==b||l[h+2]!==y||l[h+3]!==S||l[h+4]!==E||l[h+5]!==w?(l[h+0]=x,l[h+1]=b,l[h+2]=y,l[h+3]=S,l[h+4]=E,l[h+5]=w,!0):!1}else{let m=it(h),p=st(h,a),x=g,b=!1,y=!1;if(e){if(!x){let C=m/8+f/32,R=p/8+f/32;b=e.has(C),y=e.has(R),x=!b&&!y}}else b=!0,y=!0;let S=x||b,E=x||y,w=!1;S&&(w=d(m,f,x));let v=!1;E&&(v=d(p,f,x));let T=w||v;if(T)for(let C=0;C<3;C++){let R=m+C,L=p+C,D=l[R],U=l[R+3],P=l[L],F=l[L+3];l[h+C]=D<P?D:P,l[h+C+3]=U>F?U:F}return T}}}var k0=Me(()=>{kn()});function z0(s,e,t,n,i,r,a){Ze.setBuffer(s._roots[e]),Mn(0,Ze.float32Array,n,r,a)&&qf(0,s,t,n,i,r,a),Ze.clearBuffer()}function qf(s,e,t,n,i,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=Ze,u=s*2;if(Qe(u,l)){let h=at(s,c),f=ft(u,l);w0(e,t,n,h,f,i,r,a)}else{let h=it(s);Mn(h,o,n,r,a)&&qf(h,e,t,n,i,r,a);let f=st(s,c);Mn(f,o,n,r,a)&&qf(f,e,t,n,i,r,a)}}var V0=Me(()=>{zo();kn();as();Iu()});function H0(s,e,t,n,i,r){Ze.setBuffer(s._roots[e]);let a=null;return Mn(0,Ze.float32Array,n,i,r)&&(a=$f(0,s,t,n,i,r)),Ze.clearBuffer(),a}function $f(s,e,t,n,i,r){let{float32Array:a,uint16Array:o,uint32Array:l}=Ze,c=s*2;if(Qe(c,o)){let d=at(s,l),h=ft(c,o);return A0(e,t,n,d,h,i,r)}else{let d=da(s,l),h=QE[d],g=n.direction[h]>=0,_,m;g?(_=it(s),m=st(s,l)):(_=st(s,l),m=it(s));let x=Mn(_,a,n,i,r)?$f(_,e,t,n,i,r):null;if(x){let S=x.point[h];if(g?S<=a[m+d]:S>=a[m+d+3])return x}let y=Mn(m,a,n,i,r)?$f(m,e,t,n,i,r):null;return x&&y?x.distance<=y.distance?x:y:x||y||null}}var QE,G0=Me(()=>{kn();as();zo();Iu();QE=["x","y","z"]});function X0(s,e,t,n){Ze.setBuffer(s._roots[e]);let i=Yf(0,s,t,n);return Ze.clearBuffer(),i}function Yf(s,e,t,n,i=null){let{float32Array:r,uint16Array:a,uint32Array:o}=Ze,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),W0.set(t.boundingBox.min,t.boundingBox.max,n),i=W0),Qe(l,a)){let u=e.geometry,d=u.index,h=u.attributes.position,f=t.index,g=t.attributes.position,_=at(s,o),m=ft(l,a);if(Go.copy(n).invert(),t.boundsTree)return xt(s,r,Bu),Bu.matrix.copy(Go),Bu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>Bu.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let b=_,y=m+_;b<y;b++)if(vt(Ta,3*e.resolveTriangleIndex(b),d,h),Ta.needsUpdate=!0,x.intersectsTriangle(Ta))return!0;return!1}});{let p=zs(t);for(let x=_,b=m+_;x<b;x++){let y=e.resolveTriangleIndex(x);vt(Ea,3*y,d,h),Ea.a.applyMatrix4(Go),Ea.b.applyMatrix4(Go),Ea.c.applyMatrix4(Go),Ea.needsUpdate=!0;for(let S=0,E=p*3;S<E;S+=3)if(vt(Ta,S,f,g),Ta.needsUpdate=!0,Ea.intersectsTriangle(Ta))return!0}}}else{let u=it(s),d=st(s,o);return xt(u,r,Lu),!!(i.intersectsBox(Lu)&&Yf(u,e,t,n,i)||(xt(d,r,Lu),i.intersectsBox(Lu)&&Yf(d,e,t,n,i)))}}var Lu,Ea,Ta,Go,W0,Bu,q0=Me(()=>{It();dr();va();Vs();Ds();kn();as();xa();Lu=new He,Ea=new fn,Ta=new fn,Go=new Se,W0=new Ft,Bu=new Ft});function $0(s,e,t,n={},i={},r=0,a=1/0){e.boundingBox||e.computeBoundingBox(),jf.set(e.boundingBox.min,e.boundingBox.max,t),jf.needsUpdate=!0;let o=s.geometry,l=o.attributes.position,c=o.index,u=e.attributes.position,d=e.index,h=Rn.getPrimitive(),f=Rn.getPrimitive(),g=eT,_=tT,m=null,p=null;i&&(m=nT,p=iT);let x=1/0,b=null,y=null;return Nu.copy(t).invert(),Wo.matrix.copy(Nu),s.shapecast({boundsTraverseOrder:S=>jf.distanceToBox(S),intersectsBounds:(S,E,w)=>w<x&&w<a?(E&&(Wo.min.copy(S.min),Wo.max.copy(S.max),Wo.needsUpdate=!0),!0):!1,intersectsRange:(S,E)=>{if(e.boundsTree){let w=e.boundsTree;return w.shapecast({boundsTraverseOrder:v=>Wo.distanceToBox(v),intersectsBounds:(v,T,C)=>C<x&&C<a,intersectsRange:(v,T)=>{for(let C=v,R=v+T;C<R;C++){let L=w.resolveTriangleIndex(C);vt(f,3*L,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let D=S,U=S+E;D<U;D++){let P=s.resolveTriangleIndex(D);vt(h,3*P,c,l),h.needsUpdate=!0;let F=h.distanceToTriangle(f,g,m);if(F<x&&(_.copy(g),p&&p.copy(m),x=F,b=D,y=C),F<r)return!0}}}})}else{let w=zs(e);for(let v=0,T=w;v<T;v++){vt(f,3*v,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let C=S,R=S+E;C<R;C++){let L=s.resolveTriangleIndex(C);vt(h,3*L,c,l),h.needsUpdate=!0;let D=h.distanceToTriangle(f,g,m);if(D<x&&(_.copy(g),p&&p.copy(m),x=D,b=C,y=v),D<r)return!0}}}}}),Rn.releasePrimitive(h),Rn.releasePrimitive(f),x===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=x,n.faceIndex=b,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Nu),_.applyMatrix4(Nu),i.distance=_.sub(i.point).length(),i.faceIndex=y),n)}var Nu,jf,Wo,eT,tT,nT,iT,Y0=Me(()=>{It();dr();Vs();xa();Su();Nu=new Se,jf=new Ft,Wo=new Ft,eT=new I,tT=new I,nT=new I,iT=new I});function Zf(s,e,t){return s===null?null:(s.point.applyMatrix4(e.matrixWorld),s.distance=s.point.distanceTo(t.ray.origin),s.object=e,s)}var j0=Me(()=>{});var Du,Fu,Z0,K0,J0,Kf,Ou,Jf=Me(()=>{It();du();dr();Su();m0();kn();Au();T0();R0();L0();D0();O0();Iu();k0();V0();G0();q0();Y0();Vs();j0();Ff();Du=new Ft,Fu=new ni,Z0=new I,K0=new Se,J0=new I,Kf=["getX","getY","getZ"],Ou=class s extends bu{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=i.map(l=>l.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=r?r.slice():null):(o.roots=i,o.index=a?a.array:null,o.indirectBuffer=r),o}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:a}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let o=new s(t,{...n,[No]:!0});if(o._roots=r,o._indirectBuffer=a||null,n.setIndex){let c=t.getIndex();if(c===null){let u=new ct(e.index,1,!1);t.setIndex(u)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return o;function l(c){for(let u=0;u<c.length;u++){let d=c[u],h=new Uint32Array(d),f=new Uint16Array(d);for(let g=0,_=d.byteLength/32;g<_;g++){let m=8*g,p=2*m;Qe(p,f)||(h[m+6]=h[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,c=(r?r[e]:e)*3,u=c+0,d=c+1,h=c+2;o&&(u=o[u],d=o[d],h=o[h]);for(let f=0;f<3;f++){let g=a[Kf[f]](u),_=a[Kf[f]](d),m=a[Kf[f]](h),p=g;_<p&&(p=_),m<p&&(p=m);let x=g;_>x&&(x=_),m>x&&(x=m),t[n+f]=p,t[n+f+3]=x}return t}computePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,l=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=a.array,u=a.offset||0,d=3;a.isInterleavedBufferAttribute&&(d=a.data.stride);let h=["getX","getY","getZ"],f=n.offset;for(let g=e,_=e+t;g<_;g++){let p=(r?r[g]:g)*3,x=(g-f)*6,b=p+0,y=p+1,S=p+2;o&&(b=o[b],y=o[y],S=o[S]),l||(b=b*d+u,y=y*d+u,S=S*d+u);for(let E=0;E<3;E++){let w,v,T;l?(w=a[h[E]](b),v=a[h[E]](y),T=a[h[E]](S)):(w=c[b+E],v=c[y+E],T=c[S+E]);let C=w;v<C&&(C=v),T<C&&(C=T);let R=w;v>R&&(R=v),T>R&&(R=T);let L=(R-C)/2,D=E*2;n[x+D+0]=C+L,n[x+D+1]=L+(Math.abs(C)+L)*ua}}return n}raycastObject3D(e,t,n=[]){let{material:i}=e;if(i===void 0)return;K0.copy(e.matrixWorld).invert(),Fu.copy(t.ray).applyMatrix4(K0),J0.setFromMatrixScale(e.matrixWorld),Z0.copy(Fu.direction).multiply(J0);let r=Z0.length(),a=t.near/r,o=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(Fu,i,a,o);l=Zf(l,e,t),l&&n.push(l)}else{let l=this.raycast(Fu,i,a,o);for(let c=0,u=l.length;c<u;c++){let d=Zf(l[c],e,t);d&&n.push(d)}}return n}refit(e=null){return(this.indirect?U0:E0)(this,e)}raycast(e,t=vn,n=0,i=1/0){let r=this._roots,a=[],o=this.indirect?z0:C0;for(let l=0,c=r.length;l<c;l++)o(this,l,t,e,a,n,i);return a}raycastFirst(e,t=vn,n=0,i=1/0){let r=this._roots,a=null,o=this.indirect?H0:P0;for(let l=0,c=r.length;l<c;l++){let u=o(this,l,t,e,n,i);u!=null&&(a==null||u.distance<a.distance)&&(a=u)}return a}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?X0:N0;for(let a=0,o=i.length;a<o&&(n=r(this,a,e,t),!n);a++);return n}shapecast(e){let t=Rn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?I0:M0});return Rn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,a=Rn.getPrimitive(),o=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let _=this.resolveTriangleIndex(g);vt(a,_*3,o,l)}:g=>{vt(a,g*3,o,l)},u=Rn.getPrimitive(),d=e.geometry.index,h=e.geometry.attributes.position,f=e.indirect?g=>{let _=e.resolveTriangleIndex(g);vt(u,_*3,d,h)}:g=>{vt(u,g*3,d,h)};if(r){if(!(e instanceof s))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(_,m,p,x,b,y,S,E)=>{for(let w=p,v=p+x;w<v;w++){f(w),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let T=_,C=_+m;T<C;T++)if(c(T),a.needsUpdate=!0,r(a,u,T,w,b,y,S,E))return!0}return!1};if(i){let _=i;i=function(m,p,x,b,y,S,E,w){return _(m,p,x,b,y,S,E,w)?!0:g(m,p,x,b,y,S,E,w)}}else i=g}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return Du.set(e.min,e.max,t),Du.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Du.intersectsBox(n),intersectsTriangle:n=>Du.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,a=1/0){return(this.indirect?$0:F0)(this,e,t,n,i,r,a)}closestPointToPoint(e,t={},n=0,i=1/0){return p0(this,e,t,n,i)}}});var Q0=Me(()=>{});var ey=Me(()=>{});var ty=Me(()=>{});var cP,uP,ny=Me(()=>{cP=parseInt("185")>=169,uP=parseInt("185")<=161});var iy=Me(()=>{});function sy(s,e){if(this.isBatchedMesh)sT.call(this,s,e);else{let{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,s,e);else{let n;if(this instanceof _t)n=wa.Mesh;else if(this instanceof Ii)n=wa.LineSegments;else if(this instanceof Ms)n=wa.LineLoop;else if(this instanceof Ai)n=wa.Line;else if(this instanceof pi)n=wa.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,s,e)}}}function sT(s,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,r=this.matrixWorld;pn.material=this.material,pn.geometry=this.geometry;let a=pn.geometry.boundsTree,o=pn.geometry.drawRange;pn.geometry.boundingSphere===null&&(pn.geometry.boundingSphere=new jt);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if(pn.geometry.boundsTree=t[u],this.getMatrixAt(l,pn.matrixWorld).premultiply(r),!pn.geometry.boundsTree){this.getBoundingBoxAt(u,pn.geometry.boundingBox),this.getBoundingSphereAt(u,pn.geometry.boundingSphere);let d=i[u];pn.geometry.setDrawRange(d.start,d.count)}pn.raycast(s,Uu);for(let d=0,h=Uu.length;d<h;d++){let f=Uu[d];f.object=this,f.batchId=l,e.push(f)}Uu.length=0}pn.geometry.boundsTree=a,pn.geometry.drawRange=o,pn.material=null,pn.geometry=null}else wa.BatchedMesh.call(this,s,e)}function ry(s={}){let{type:e=Ou}=s;return this.boundsTree=new e(this,s),this.boundsTree}function ay(){this.boundsTree=null}var mP,wa,pn,Uu,oy=Me(()=>{It();Jf();mP=parseInt("185")>=166,wa={Mesh:_t.prototype.raycast,Line:Ai.prototype.raycast,LineSegments:Ii.prototype.raycast,LineLoop:Ms.prototype.raycast,Points:pi.prototype.raycast,BatchedMesh:eo.prototype.raycast},pn=new _t,Uu=[]});var ly=Me(()=>{});var cy=Me(()=>{});var uy=Me(()=>{});var dy,hy=Me(()=>{dy=`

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
`});var fy=Me(()=>{});var py,my=Me(()=>{py=`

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
`});var gy=Me(()=>{});var Qf=Me(()=>{hy();fy();my();gy()});var RP,_y=Me(()=>{Bf();Ff();Jf();Q0();ey();ty();ny();iy();oy();va();dr();cy();ly();uy();Qf();Qf();RP=`
	${dy}
	${py}
`});function zu(s){return s?s.replace(/\([^)]*(dx|sx|destr|sinistr|left|right|dexter|sinister)[^)]*\)/gi,"").replace(/\b(destro|sinistro|destra|sinistra|dexter|sinister|left|right)\b/gi,"").replace(/\.[a-z0-9]+$/i,"").replace(/_/g," ").replace(/\s+/g," ").trim():""}function ep(s,e){let t=encodeURIComponent(e);return`https://${s}.wikipedia.org/w/index.php?search=${t}`}async function ku(s,e){let t=encodeURIComponent(e.replace(/\s+/g,"_")),n=`https://${s}.wikipedia.org/api/rest_v1/page/summary/${t}`,i=await fetch(n,{headers:{Accept:"application/json"}});if(!i.ok)return null;let r=await i.json();return!r||r.type==="disambiguation"||!r.extract?null:{found:!0,lang:s.toUpperCase(),title:r.title,extract:r.extract,url:r.content_urls?.desktop?.page||`https://${s}.wikipedia.org/wiki/${t}`,thumbnail:r.thumbnail?.source||null}}async function xy(s,e){let t=new URLSearchParams({action:"query",list:"search",srsearch:e,srlimit:"3",format:"json",origin:"*"}),n=await fetch(`https://${s}.wikipedia.org/w/api.php?${t.toString()}`);if(!n.ok)return null;let r=(await n.json())?.query?.search||[];if(r.length===0)return null;let a=s==="it"?/anatom|osso|ossa|muscol|nerv|arteri|ven|sutur|cranio|organ|articolaz|legament|cartilagin|fossa|foro|tessut|corpo umano|scheletr/i:/anatom|bone|muscle|nerve|artery|vein|suture|skull|crani|organ|joint|ligament|cartilage|fossa|foramen|human body|skelet/i,o=new Set(["foro","osso","ossa","nervo","sutura","muscolo","arteria","vena","fossa","canale","legamento","articolazione","della","dello","delle","degli","bone","nerve","foramen","suture","muscle","artery","vein","joint","ligament"]),l=e.toLowerCase().split(/\s+/).filter(d=>d.length>=4),c=l.filter(d=>!o.has(d)),u=c.length>0?c:l;for(let d of r){let h=`${d.title} ${d.snippet||""}`,f=d.title.toLowerCase();if(u.some(_=>f.includes(_))&&a.test(h))return d.title}return u.some(d=>r[0].title.toLowerCase().includes(d))?r[0].title:null}async function rT({nameIt:s="",nameLa:e="",nameEn:t="",contextHint:n="anatomia"}){let i=zu(s),r=zu(e),a=zu(t),o=`${i.toLowerCase()}|${r.toLowerCase()}|${a.toLowerCase()}`;if(mr.has(o))return mr.get(o);let l={found:!1,lang:"IT",title:i||r||a,extract:"",url:ep("it",i||r||a),fallbackEnUrl:a||r?ep("en",a||r):null};if(!i&&!r&&!a)return l;try{let c=[i,i.replace(/^Ossa\s+/i,"Osso "),r].filter(Boolean);for(let d of[...new Set(c)]){let h=await ku("it",d);if(h)return mr.set(o,h),h}if(i){let d=await xy("it",`${i} ${n}`);if(d){let h=await ku("it",d);if(h)return mr.set(o,h),h}}let u=a||r;if(u){let d=await ku("en",u);if(d)return mr.set(o,d),d;let h=await xy("en",`${u} anatomy`);if(h){let f=await ku("en",h);if(f)return mr.set(o,f),f}}}catch(c){console.warn("[Vesalio Wikipedia] Avviso lookup:",c)}return mr.set(o,l),l}function zn(s,e){if(!s)return;let t=String(Date.now())+"_"+Math.random().toString(36).slice(2,7);s.dataset.wikiReq=t;let n=zu(e.nameIt||e.nameLa||e.nameEn||"Anatomia"),i=ep("it",n);s.style.display="block",s.innerHTML=`
    <div class="wiki-source-head">
      <div class="wiki-source-brand">
        <span class="wiki-w-badge">W</span>
        <span>Fonte Wikipedia</span>
      </div>
      <a class="wiki-ext-link" href="${i}" target="_blank" rel="noopener noreferrer">Cerca \u2197</a>
    </div>
    <div class="wiki-source-body wiki-loading">Ricerca voce ufficiale su Wikipedia...</div>
  `,rT(e).then(r=>{if(s.dataset.wikiReq===t)if(r.found){let a=r.extract.length>260?r.extract.slice(0,257).trimEnd()+"...":r.extract;s.innerHTML=`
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
      `})}var mr,Vu=Me(()=>{mr=new Map});var gr,Xo,qo,Hu,Aa,vy,by,Sy,an,aT,oT,lT,Gu,My=Me(()=>{It();Vu();gr=[{id:"frontal",name_it:"Osso Frontale",name_la:"Os frontale",category:"neurocranium",count:"Impari (1)",color:"#F59E0B",meshes:["Frontal bone"],explodeDir:[0,.45,.85],role:"Forma la fronte, la parte anteriore della volta cranica, il tetto delle cavit\xE0 orbitarie e gran parte della fossa cranica anteriore.",articulatesWith:["parietal","sphenoid","ethmoid","nasal","maxilla","lacrimal","zygomatic"],keyFeatures:["Squama frontale","Glabella & arcate sopracciliari","Margine sopraorbitario","Seni frontali","Incisura etmoidale"]},{id:"parietal",name_it:"Ossa Parietali",name_la:"Os parietale (Dx / Sx)",category:"neurocranium",count:"Pari (2)",color:"#38BDF8",meshes:["Parietal bone.l","Parietal bone.r"],explodeDir:[.85,.55,-.15],role:"Costituiscono la maggior parte della volta e delle pareti laterali del neurocranio, articolandosi tra loro sulla linea mediana.",articulatesWith:["frontal","parietal","occipital","temporal","sphenoid"],keyFeatures:["Linee temporali sup. e inf.","Solchi arteria meningea media","Solco del seno sagittale superiore","Foro parietale"]},{id:"occipital",name_it:"Osso Occipitale",name_la:"Os occipitale",category:"neurocranium",count:"Impari (1)",color:"#A855F7",meshes:["Occipital bone"],explodeDir:[0,-.05,-.95],role:"Forma la parte posteriore e inferiore della scatola cranica (fossa cranica posteriore) e si articola con la 1\xAA vertebra cervicale (Atlante).",articulatesWith:["parietal","temporal","sphenoid"],keyFeatures:["Forame magno","Condili occipitali","Clivo (parte basilare)","Protuberanza occipitale esterna (Inion)","Canale dell\u2019ipoglosso"]},{id:"temporal",name_it:"Ossa Temporali",name_la:"Os temporale (Dx / Sx)",category:"neurocranium",count:"Pari (2)",color:"#10B981",meshes:["Temporal bone.l","Temporal bone.r"],explodeDir:[.95,-.15,-.1],role:"Ospitano gli organi dell\u2019udito e dell\u2019equilibrio nella rocca petrosa e formano la fossa mandibolare per l\u2019articolazione temporo-mandibolare (ATM).",articulatesWith:["parietal","occipital","sphenoid","zygomatic","mandible"],keyFeatures:["Squama & processo zigomatico","Rocca petrosa (piramide)","Processo mastoideo e stiloideo","Meato acustico est. e int.","Fossa mandibolare (ATM)"]},{id:"sphenoid",name_it:"Osso Sfenoide",name_la:"Os sphenoideum",category:"neurocranium",count:"Impari (1)",color:"#F97316",meshes:["Sphenoid bone"],explodeDir:[0,0,0],role:"Chiave di volta della base cranica: situato al centro, si articola con tutte le altre ossa del neurocranio e molte dello splancnocranio (12 ossa in totale).",articulatesWith:["frontal","parietal","occipital","temporal","ethmoid","zygomatic","palatine","vomer"],keyFeatures:["Corpo & sella turcica (ipofisi)","Piccole e grandi ali","Fessura orbitaria superiore","Fori rotondo, ovale e spinoso","Processi pterigoidei"]},{id:"ethmoid",name_it:"Osso Etmoide",name_la:"Os ethmoideum",category:"neurocranium",count:"Impari (1)",color:"#14B8A6",meshes:["Ethmoid bone"],explodeDir:[0,.1,.55],role:"Osso leggero e pneumatico posto tra le due orbite: forma il tetto e parte del setto delle cavit\xE0 nasali e la parete mediale delle orbite.",articulatesWith:["frontal","sphenoid","nasal","maxilla","lacrimal","palatine","vomer","concha"],keyFeatures:["Lamina cribrosa & crista galli","Lamina perpendicolare (setto nasale)","Labirinti etmoidali (cellule)","Cornetti nasali sup. e medio","Lamina papiracea (orbita)"]},{id:"maxilla",name_it:"Ossa Mascellari",name_la:"Maxilla (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#FB7185",meshes:["Maxilla.l","Maxilla.r"],explodeDir:[.42,-.35,.85],role:"Formano l\u2019arcata dentaria superiore, il pavimento dell\u2019orbita, la parete laterale delle cavit\xE0 nasali e i 2/3 anteriori del palato duro.",articulatesWith:["frontal","ethmoid","nasal","lacrimal","zygomatic","palatine","vomer","concha","maxilla"],keyFeatures:["Seno mascellare (antro di Highmoro)","Processo alveolare superiore","Processo palatino","Foro infraorbitario","Processo frontale e zigomatico"]},{id:"mandible",name_it:"Mandibola",name_la:"Mandibula",category:"viscerocranium",count:"Impari (1)",color:"#EAB308",meshes:["Mandible"],explodeDir:[0,-.95,.55],role:"Unico osso mobile del cranio: ospita l\u2019arcata dentaria inferiore e si articola bilateralmente con l\u2019osso temporale tramite l\u2019ATM.",articulatesWith:["temporal"],keyFeatures:["Corpo & sinfisi mentale","Ramo mandibolare & angolo (Gonion)","Condilo & processo coronoideo","Foro mandibolare (canale)","Foro mentale"]},{id:"zygomatic",name_it:"Ossa Zigomatiche",name_la:"Os zygomaticum (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#EC4899",meshes:["Zygomatic bone.l","Zygomatic bone.r"],explodeDir:[.95,-.25,.65],role:"Formano la sporgenza della guancia (pomello), la parete latero-inferiore dell\u2019orbita e si uniscono al temporale formando l\u2019arcata zigomatica.",articulatesWith:["frontal","temporal","sphenoid","maxilla"],keyFeatures:["Processo frontale","Processo temporale (arcata)","Superficie orbitaria","Foro zigomatico-facciale"]},{id:"nasal",name_it:"Ossa Nasali",name_la:"Os nasale (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#60A5FA",meshes:["Nasal bone.l","Nasal bone.r"],explodeDir:[.22,.1,1.15],role:"Piccole lamine ossee pari che formano il ponte osseo superiore del naso e delimitano superiormente l\u2019apertura piriforme.",articulatesWith:["frontal","ethmoid","maxilla","nasal"],keyFeatures:["Margine superiore (Nasion)","Sutura internasale","Margine inferiore (cartilagini nasali)"]},{id:"lacrimal",name_it:"Ossa Lacrimali",name_la:"Os lacrimale (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#34D399",meshes:["Lacrimal bone.l","Lacrimal bone.r"],explodeDir:[.4,.05,.85],role:"Le ossa pi\xF9 piccole e fragili della faccia: situate nella parte anteriore della parete mediale dell\u2019orbita, ospitano la fossa del sacco lacrimale.",articulatesWith:["frontal","ethmoid","maxilla","concha"],keyFeatures:["Fossa del sacco lacrimale","Cresta lacrimale posteriore","Uncino lacrimale"]},{id:"palatine",name_it:"Ossa Palatine",name_la:"Os palatinum (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#C084FC",meshes:["Palatine bone.l","Palatine bone.r"],explodeDir:[.35,-.45,.45],role:'Ossa a forma di "L" poste posteriormente al mascellare: formano il terzo posteriore del palato duro, parte della cavit\xE0 nasale e il pavimento orbitario.',articulatesWith:["maxilla","sphenoid","ethmoid","vomer","concha","palatine"],keyFeatures:["Lamina orizzontale (palato duro)","Lamina perpendicolare","Foro palatino maggiore","Spina nasale posteriore"]},{id:"vomer",name_it:"Vomere",name_la:"Vomer",category:"viscerocranium",count:"Impari (1)",color:"#A3E635",meshes:["Vomer"],explodeDir:[0,-.35,.5],role:"Sottile lamina impari mediana che costituisce la porzione postero-inferiore del setto nasale osseo, incastrandosi sotto lo sfenoide.",articulatesWith:["sphenoid","ethmoid","maxilla","palatine"],keyFeatures:["Ali del vomere (schindilesi)","Margine posteriore (coane)","Solco nasopalatino"]},{id:"concha",name_it:"Cornetti Nasali Inferiori",name_la:"Concha nasalis inferior (Dx / Sx)",category:"viscerocranium",count:"Pari (2)",color:"#22D3EE",meshes:["Inferior nasal concha bone.l","Inferior nasal concha bone.r"],explodeDir:[.38,-.22,.72],role:"Ossa indipendenti ricurve sulla parete laterale delle cavit\xE0 nasali (a differenza dei cornetti superiore e medio che appartengono all\u2019etmoide).",articulatesWith:["ethmoid","maxilla","lacrimal","palatine"],keyFeatures:["Meato nasale inferiore (sbocco dotto nasolacrimale)","Processo mascellare ed etmoidale"]},{id:"hyoid",name_it:"Osso Ioide",name_la:"Os hyoideum",category:"viscerocranium",count:"Impari (1)",color:"#94A3B8",meshes:["Hyoid bone"],explodeDir:[0,-1.35,.35],role:"Osso a ferro di cavallo sospeso sotto la mandibola tramite legamenti stiloioidei e muscoli: non si articola direttamente con nessun altro osso.",articulatesWith:[],keyFeatures:["Corpo dell\u2019ioide","Grandi corna","Piccole corna (legamento stiloioideo)"]}],Xo=[{id:"coronal",name_it:"Sutura Coronale",name_la:"Sutura coronalis",type:"Sutura dentata",group:"volta",bonesA:["frontal"],bonesB:["parietal"],exactMeshPairs:[["Frontal bone","Parietal bone.l"],["Frontal bone","Parietal bone.r"]],cameraOffset:[.16,.16,.24],landmarks:["Bregma","Pterion"],description:"Decorre trasversalmente sulla volta cranica unendo il margine posteriore dell\u2019osso frontale ai margini anteriori delle due ossa parietali. Si estende dallo Pterion di un lato fino allo Pterion controlaterale passando per il Bregma."},{id:"sagittal",name_it:"Sutura Sagittale",name_la:"Sutura sagittalis",type:"Sutura dentata",group:"volta",bonesA:["parietal"],bonesB:["parietal"],exactMeshPairs:[["Parietal bone.l","Parietal bone.r"]],singleBoneSplit:["Parietal bone.l","Parietal bone.r"],cameraOffset:[.02,.3,.04],landmarks:["Bregma","Vertex","Lambda"],description:"Decorre lungo la linea mediana della volta cranica unendo i margini superiori (sagittali) delle due ossa parietali, dal Bregma anteriormente fino al Lambda posteriormente. Internamente corrisponde al solco per il seno sagittale superiore."},{id:"lambdoid",name_it:"Sutura Lambdoidea",name_la:"Sutura lambdoidea",type:"Sutura dentata",group:"volta",bonesA:["occipital"],bonesB:["parietal"],exactMeshPairs:[["Occipital bone","Parietal bone.l"],["Occipital bone","Parietal bone.r"]],cameraOffset:[.05,.08,-.3],landmarks:["Lambda","Asterion"],description:"Cos\xEC chiamata per la forma a lettera greca Lambda (\u039B), unisce il margine posteriore delle due ossa parietali con la squama dell\u2019osso occipitale. Frequentemente ospita ossa suturali accessorie (ossa wormiane)."},{id:"squamous",name_it:"Sutura Squamosa",name_la:"Sutura squamosa",type:"Sutura squamosa",group:"laterale",bonesA:["temporal"],bonesB:["parietal"],exactMeshPairs:[["Temporal bone.l","Parietal bone.l"],["Temporal bone.r","Parietal bone.r"]],cameraOffset:[.3,.04,.04],landmarks:["Pterion","Asterion"],description:"Arcuata sulla parete laterale del cranio, unisce il margine superiore della squama dell\u2019osso temporale al margine inferiore del parietale. I margini sono tagliati a becco di flauto (a squama) sovrapponendosi a scaglia."},{id:"sphenoparietal",name_it:"Sutura Sfeno-Parietale",name_la:"Sutura sphenoparietalis",type:"Sutura squamosa",group:"laterale",bonesA:["sphenoid"],bonesB:["parietal"],exactMeshPairs:[["Sphenoid bone","Parietal bone.l"],["Sphenoid bone","Parietal bone.r"]],cameraOffset:[.26,.04,.14],landmarks:["Pterion"],description:'Breve ma cruciale sutura che unisce l\u2019estremit\xE0 superiore della grande ala dello sfenoide all\u2019angolo sfenoidale del parietale. Costituisce il tratto orizzontale della "H" dello Pterion, sopra il decorso dell\u2019arteria meningea media.'},{id:"sphenofrontal",name_it:"Sutura Sfeno-Frontale",name_la:"Sutura sphenofrontalis",type:"Sutura piana / dentata",group:"laterale",bonesA:["sphenoid"],bonesB:["frontal"],exactMeshPairs:[["Sphenoid bone","Frontal bone"]],cameraOffset:[.24,.05,.18],landmarks:["Pterion"],description:"Unisce le piccole e grandi ali dello sfenoide con la parte orbitaria e la squama dell\u2019osso frontale. Visibile sia esternamente nella fossa temporale sia internamente tra fossa cranica anteriore e media."},{id:"sphenosquamous",name_it:"Sutura Sfeno-Squamosa",name_la:"Sutura sphenosquamosa",type:"Sutura squamosa",group:"laterale",bonesA:["sphenoid"],bonesB:["temporal"],exactMeshPairs:[["Sphenoid bone","Temporal bone.l"],["Sphenoid bone","Temporal bone.r"]],cameraOffset:[.28,0,.1],landmarks:["Pterion"],description:"Decorre verticalmente nella fossa temporale tra il margine posteriore della grande ala dello sfenoide e il margine anteriore della squama del temporale."},{id:"occipitomastoid",name_it:"Sutura Occipito-Mastoidea",name_la:"Sutura occipitomastoidea",type:"Sutura dentata",group:"laterale",bonesA:["occipital"],bonesB:["temporal"],exactMeshPairs:[["Occipital bone","Temporal bone.l"],["Occipital bone","Temporal bone.r"]],cameraOffset:[.22,-.04,-.22],landmarks:["Asterion"],description:"Prosegue inferiormente la sutura lambdoidea dall\u2019Asterion fino al foro giugulare, unendo l\u2019osso occipitale alla porzione mastoidea del temporale."},{id:"sphenooccipital",name_it:"Sincondrosi Sfeno-Occipitale",name_la:"Synchondrosis sphenooccipitalis",type:"Sincondrosi (cartilaginea)",group:"laterale",bonesA:["sphenoid"],bonesB:["occipital"],exactMeshPairs:[["Sphenoid bone","Occipital bone"]],cameraOffset:[.02,.24,-.1],suggestEndocranial:!0,landmarks:["Fossa Cranica Posteriore"],description:"Articolazione cartilaginea primaria sulla linea mediana della base cranica (Clivo) tra il dorso della sella dello sfenoide e la parte basilare dell\u2019occipitale. Rimane attiva durante la crescita e sinostosa completamente intorno ai 18\u201325 anni."},{id:"tmj",name_it:"Articolazione Temporo-Mandibolare (ATM)",name_la:"Articulatio temporomandibularis",type:"Condilartrosi doppia (Diartrosi)",group:"laterale",bonesA:["mandible"],bonesB:["temporal"],exactMeshPairs:[["Mandible","Temporal bone.l"],["Mandible","Temporal bone.r"]],cameraOffset:[.26,-.03,.12],landmarks:[],description:"Unica articolazione mobile (diartrosi) del cranio: collega il condilo mandibolare alla fossa mandibolare e al tubercolo articolare del temporale, con l\u2019interposizione di un disco fibrocartilagineo bicavo. Consente apertura, chiusura, protrusione, retrusione e lateralit\xE0 masticatoria."},{id:"frontonasal",name_it:"Sutura Fronto-Nasale",name_la:"Sutura frontonasalis",type:"Sutura piana / armonica",group:"faccia",bonesA:["frontal"],bonesB:["nasal"],exactMeshPairs:[["Frontal bone","Nasal bone.l"],["Frontal bone","Nasal bone.r"]],cameraOffset:[.02,.02,.26],landmarks:["Nasion","Glabella"],description:"Unisce il margine nasale dell\u2019osso frontale ai margini superiori delle due ossa nasali. Il suo incrocio mediano con la sutura internasale definisce il punto craniometrico Nasion."},{id:"frontozygomatic",name_it:"Sutura Fronto-Zigomatica",name_la:"Sutura frontozygomatica",type:"Sutura dentata",group:"faccia",bonesA:["frontal"],bonesB:["zygomatic"],exactMeshPairs:[["Frontal bone","Zygomatic bone.l"],["Frontal bone","Zygomatic bone.r"]],cameraOffset:[.18,.02,.22],landmarks:[],description:"Unisce il processo zigomatico dell\u2019osso frontale al processo frontale dell\u2019osso zigomatico sul margine laterale dell\u2019orbita. Facilmente palpabile ed \xE8 un punto di repere nelle fratture del complesso zigomatico-orbitario."},{id:"temporozygomatic",name_it:"Sutura Temporo-Zigomatica",name_la:"Sutura temporozygomatica",type:"Sutura obliqua dentata",group:"faccia",bonesA:["temporal"],bonesB:["zygomatic"],exactMeshPairs:[["Temporal bone.l","Zygomatic bone.l"],["Temporal bone.r","Zygomatic bone.r"]],cameraOffset:[.26,-.02,.14],landmarks:[],description:"Unisce il processo temporale dello zigomatico con il processo zigomatico del temporale, completando l\u2019arcata zigomatica (ponte osseo su cui si inserisce il muscolo massetere)."},{id:"zygomaticomaxillary",name_it:"Sutura Zigomatico-Mascellare",name_la:"Sutura zygomaticomaxillaris",type:"Sutura piana / dentata",group:"faccia",bonesA:["zygomatic"],bonesB:["maxilla"],exactMeshPairs:[["Zygomatic bone.l","Maxilla.l"],["Zygomatic bone.r","Maxilla.r"]],cameraOffset:[.14,-.04,.24],landmarks:[],description:"Decorre dal pavimento orbitario fino al pilastro zigomatico-alveolare, unendo l\u2019osso zigomatico al processo zigomatico del mascellare. Punto chiave nella trasmissione dei carichi masticatori."},{id:"intermaxillary",name_it:"Sutura Intermascellare & Palatina Mediana",name_la:"Sutura intermaxillaris / palatina mediana",type:"Sutura piana",group:"faccia",bonesA:["maxilla"],bonesB:["maxilla"],exactMeshPairs:[["Maxilla.l","Maxilla.r"]],singleBoneSplit:["Maxilla.l","Maxilla.r"],cameraOffset:[0,-.18,.22],landmarks:[],description:"Unisce sulla linea mediana i due processi palatini e alveolari delle ossa mascellari (proseguendo indietro tra le lamine orizzontali dei palatini). In ortodonzia \xE8 il sito di apertura dell\u2019espansione rapida del palato (REP)."},{id:"palatina_transversa",name_it:"Sutura Palatina Trasversa",name_la:"Sutura palatina transversa",type:"Sutura piana",group:"faccia",bonesA:["maxilla"],bonesB:["palatine"],exactMeshPairs:[["Maxilla.l","Palatine bone.l"],["Maxilla.r","Palatine bone.r"]],cameraOffset:[0,-.26,.1],landmarks:[],description:'Attraversa trasversalmente il palato duro unendo il margine posteriore dei processi palatini mascellari al margine anteriore delle lamine orizzontali delle ossa palatine. Incrocia la sutura palatina mediana formando la "sutura cruciforme".'},{id:"sphenovomerian",name_it:"Schindilesi Sfeno-Vomeriana",name_la:"Schindylesis sphenovomeriana",type:"Schindilesi (incastro)",group:"faccia",bonesA:["sphenoid"],bonesB:["vomer"],exactMeshPairs:[["Sphenoid bone","Vomer"]],cameraOffset:[.22,-.04,.08],suggestSagittal:!0,landmarks:[],description:"Unico esempio classico di schindilesi nell\u2019uomo: la cresta inferiore (rostro) del corpo dello sfenoide si incastra a cuneo dentro il solco formato dalle due ali del vomere."},{id:"frontoethmoid",name_it:"Sutura Fronto-Etmoidale",name_la:"Sutura frontoethmoidalis",type:"Sutura piana",group:"faccia",bonesA:["frontal"],bonesB:["ethmoid"],exactMeshPairs:[["Frontal bone","Ethmoid bone"]],cameraOffset:[.16,.12,.22],suggestEndocranial:!0,landmarks:["Fossa Cranica Anteriore"],description:"Unisce l\u2019incisura etmoidale dell\u2019osso frontale alla lamina cribrosa e ai labirinti dell\u2019etmoide. Lungo il versante orbitario ospita i fori etmoidali anteriore e posteriore (vasi e nervi etmoidali)."}],qo=[{id:"bregma",name_it:"Bregma",subtitle:"Incrocio Coronale + Sagittale",bones:["Frontal bone","Parietal bone.l","Parietal bone.r"],cameraOffset:[.06,.26,.14],description:"Punto di incontro tra la sutura coronale e la sutura sagittale sulla volta cranica. Nel neonato corrisponde alla fontanella anteriore (bregmatica), che si ossifica tra i 18 e i 24 mesi."},{id:"lambda",name_it:"Lambda",subtitle:"Incrocio Sagittale + Lambdoidea",bones:["Occipital bone","Parietal bone.l","Parietal bone.r"],cameraOffset:[.04,.16,-.26],description:"Punto posteriore in cui la sutura sagittale incontra la sutura lambdoidea. Nel neonato corrisponde alla fontanella posteriore (lambdoidea), che si chiude precocemente a 2\u20133 mesi."},{id:"pterion",name_it:"Pterion",subtitle:'Giunzione a "H" (4 ossa) \u2014 Rischio Meningea Media',bones:["Frontal bone","Parietal bone.l","Sphenoid bone","Temporal bone.l"],cameraOffset:[.26,.04,.14],description:'Area a forma di "H" nella fossa temporale dove convergono 4 ossa: Frontale, Parietale, Grande ala dello Sfenoide e Squama del Temporale. \xC8 il punto pi\xF9 sottile della volta: un trauma qui pu\xF2 lacerare il ramo anteriore dell\u2019arteria meningea media causando un ematoma epidurale.'},{id:"asterion",name_it:"Asterion",subtitle:"Incrocio Parietale + Occipitale + Temporale",bones:["Parietal bone.l","Occipital bone","Temporal bone.l"],cameraOffset:[.22,-.02,-.2],description:"Punto di incontro a stella tra le suture lambdoidea, parieto-mastoidea e occipito-mastoidea. Fondamentale repere neurochirurgico poich\xE9 corrisponde profondamente alla giunzione tra seno trasverso e seno sigmoideo."},{id:"nasion",name_it:"Nasion",subtitle:"Radice del Naso (Fronto-Nasale)",bones:["Frontal bone","Nasal bone.l","Nasal bone.r"],cameraOffset:[.02,.02,.24],description:"Punto mediano d\u2019incontro tra la sutura fronto-nasale e la sutura internasale, alla radice del naso. Punto cefalometrico cardine in ortodonzia e chirurgia maxillo-facciale."},{id:"fossa_ant",name_it:"Fossa Cranica Anteriore",subtitle:"Frontale + Etmoide + Piccole Ali Sfenoide",bones:["Frontal bone","Ethmoid bone","Sphenoid bone"],viewMode:"endocranial",cameraOffset:[0,.26,.08],description:"Ospita i lobi frontali dell\u2019encefalo. Pavimento formato dalle parti orbitarie del frontale, dalla lamina cribrosa dell\u2019etmoide (nervo olfattivo I) e dalle piccole ali dello sfenoide."},{id:"fossa_med",name_it:"Fossa Cranica Media",subtitle:"Sfenoide + Rocca Petrosa Temporale",bones:["Sphenoid bone","Temporal bone.l","Temporal bone.r"],viewMode:"endocranial",cameraOffset:[0,.28,.02],description:"Ospita i lobi temporali e l\u2019ipofisi nella sella turcica. Vi si aprono il canale ottico (II), la fessura orbitaria superiore (III, IV, V1, VI), il foro rotondo (V2), il foro ovale (V3) e il foro spinoso (a. meningea media)."},{id:"fossa_post",name_it:"Fossa Cranica Posteriore",subtitle:"Occipitale + Faccia Post. Temporale",bones:["Occipital bone","Temporal bone.l","Temporal bone.r"],viewMode:"endocranial",cameraOffset:[0,.26,-.06],description:"La pi\xF9 profonda: ospita cervelletto, ponte e bulbo. Contiene il forame magno, il meato acustico interno (VII, VIII), il foro giugulare (IX, X, XI e vena giugulare interna) e il canale dell\u2019ipoglosso (XII)."}],Hu=[{id:"lamina_cribrosa",name_it:"Lamina Cribrosa dell\u2019Etmoide",name_la:"Lamina cribrosa ossis ethmoidalis",fossa:"Fossa Cranica Anteriore",boneId:"ethmoid",nerves:["cn1"],structures:["Nervo Olfattivo (I \u2014 filetti olfattivi)","Vasi etmoidali anteriori"],cameraOffset:[.02,.28,.1],description:"Lamina orizzontale perforata ai lati della crista galli: mette in comunicazione la fossa cranica anteriore con la volta delle cavit\xE0 nasali, dando passaggio ai filuzzi del nervo olfattivo (I). Fratture qui possono causare anosmia e rinoliquorrea."},{id:"canale_ottico",name_it:"Canale Ottico",name_la:"Canalis opticus",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn2"],structures:["Nervo Ottico (II)","Arteria Oftalmica","Guaine meningee"],cameraOffset:[.04,.28,.06],description:"Scavato tra le due radici della piccola ala dello sfenoide: collega la fossa cranica media all\u2019apice della cavit\xE0 orbitaria, trasmettendo il nervo ottico (II) e l\u2019arteria oftalmica."},{id:"fessura_orbitaria_sup",name_it:"Fessura Orbitaria Superiore",name_la:"Fissura orbitalis superior",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn3","cn4","cn5","cn6"],structures:["Nervo Oculomotore (III)","Nervo Trocleare (IV)","Nervo Oftalmico (V1)","Nervo Abducente (VI)","Vena oftalmica superiore"],cameraOffset:[.06,.27,.05],description:"Ampia fessura tra piccola e grande ala dello sfenoide: principale porta neurovascolare verso l\u2019orbita. Una lesione qui provoca oftalmoplegia (III, IV, VI) e ipoestesia fronto-orbitaria (V1)."},{id:"foro_rotondo",name_it:"Foro Rotondo",name_la:"Foramen rotundum",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn5"],structures:["Nervo Mascellare (V2 \u2014 2\xAA branca del Trigemino)"],cameraOffset:[.08,.26,.04],description:"Situato alla base della grande ala dello sfenoide: conduce il nervo mascellare (V2) nella fossa pterigopalatina, da cui innerva l\u2019arcata dentaria superiore, il palato e la regione zigomatico-mascellare."},{id:"foro_ovale",name_it:"Foro Ovale",name_la:"Foramen ovale",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn5"],structures:["Nervo Mandibolare (V3 \u2014 sensitivo + motorio)","Arteria meningea accessoria","Nervo piccolo petroso"],cameraOffset:[.09,.26,.02],description:"Posto postero-lateralmente al foro rotondo nella grande ala dello sfenoide: porta il nervo mandibolare (V3) nella fossa infratemporale per i muscoli masticatori e l\u2019arcata dentaria inferiore."},{id:"foro_spinoso",name_it:"Foro Spinoso",name_la:"Foramen spinosum",fossa:"Fossa Cranica Media",boneId:"sphenoid",nerves:["cn5"],structures:["Arteria Meningea Media","Vena meningea media","Ramo meningeo di V3"],cameraOffset:[.1,.26,.01],description:"Piccolo foro postero-laterale al foro ovale: punto di ingresso nel cranio dell\u2019arteria meningea media (ramo della mascellare), che risale verso lo Pterion lasciando i caratteristici solchi sulla faccia interna del parietale."},{id:"meato_acustico_int",name_it:"Meato Acustico Interno",name_la:"Meatus acusticus internus",fossa:"Fossa Cranica Posteriore",boneId:"temporal",nerves:["cn7","cn8"],structures:["Nervo Faciale (VII)","Nervo Vestibolococleare (VIII)","Arteria labirintica"],cameraOffset:[.06,.26,-.05],description:"Si apre sulla faccia posteriore della rocca petrosa dell\u2019osso temporale. Lo schwannoma vestibolare (neurinoma dell\u2019acustico) in questa sede comprime VIII e VII provocando ipoacusia, acufeni e paresi facciale."},{id:"foro_giugulare",name_it:"Foro Giugulare (Lacero Posteriore)",name_la:"Foramen jugulare",fossa:"Fossa Cranica Posteriore",boneId:"occipital",nerves:["cn9","cn10","cn11"],structures:["Nervo Glossofaringeo (IX)","Nervo Vago (X)","Nervo Accessorio (XI)","Vena Giugulare Interna (dal seno sigmoideo)"],cameraOffset:[.06,.26,-.07],description:"Formato dall\u2019incisura giugulare dell\u2019occipitale e dalla rocca petrosa del temporale: d\xE0 passaggio ai nervi cranici IX, X e XI (porzione anteromediale) e alla vena giugulare interna (porzione posterolaterale)."},{id:"canale_ipoglosso",name_it:"Canale dell\u2019Ipoglosso",name_la:"Canalis nervi hypoglossi",fossa:"Fossa Cranica Posteriore",boneId:"occipital",nerves:["cn12"],structures:["Nervo Ipoglosso (XII)","Plesso venoso del canale dell\u2019ipoglosso"],cameraOffset:[.04,.25,-.08],description:"Attraversa la base dei condili occipitali subito antero-lateralmente al forame magno: trasmette il nervo ipoglosso (XII), motore puro dei muscoli intrinseci ed estrinseci della lingua."},{id:"forame_magno",name_it:"Forame Magno (Grande Foro Occipitale)",name_la:"Foramen magnum",fossa:"Fossa Cranica Posteriore",boneId:"occipital",nerves:["cn11"],structures:["Giunzione bulbo-midollare","Arterie vertebrali","Radici spinali del Nervo Accessorio (XI)","Meningi"],cameraOffset:[0,.28,-.08],description:"Il foro pi\xF9 ampio del cranio, nell\u2019osso occipitale: mette in continuit\xE0 la cavit\xE0 cranica con il canale vertebrale, consentendo il passaggio del tronco encefalico/midollo spinale e delle arterie vertebrali."}],Aa=[{id:"cn1",num:"I",name_it:"Nervo Olfattivo",name_la:"Nervus olfactorius",type:"Sensitivo speciale",foramenId:"lamina_cribrosa",boneId:"ethmoid",meshRe:/olfactory nerve/i,summary:"Senso dell\u2019olfatto: i filuzzi attraversano la lamina cribrosa dell\u2019etmoide fino al bulbo olfattivo."},{id:"cn2",num:"II",name_it:"Nervo Ottico",name_la:"Nervus opticus",type:"Sensitivo speciale",foramenId:"canale_ottico",boneId:"sphenoid",meshRe:/optic nerve|optic chiasm/i,summary:"Visione: emerge dalla retina, attraversa il canale ottico dello sfenoide e forma il chiasma ottico sopra la sella turcica."},{id:"cn3",num:"III",name_it:"Nervo Oculomotore",name_la:"Nervus oculomotorius",type:"Motorio + Parasimpatico",foramenId:"fessura_orbitaria_sup",boneId:"sphenoid",meshRe:/oculomotor nerve/i,summary:"Muove la maggior parte dei muscoli estrinseci dell\u2019occhio, eleva la palpebra e costringe la pupilla (miosi)."},{id:"cn4",num:"IV",name_it:"Nervo Trocleare",name_la:"Nervus trochlearis",type:"Motorio puro",foramenId:"fessura_orbitaria_sup",boneId:"sphenoid",meshRe:/trochlear nerve/i,summary:"Unico nervo che emerge dorsalmente dal tronco encefalico: innerva il muscolo obliquo superiore dell\u2019occhio."},{id:"cn5",num:"V",name_it:"Nervo Trigemino (V1, V2, V3)",name_la:"Nervus trigeminus",type:"Misto (Sensitivo + Motorio)",foramenId:"foro_ovale",boneId:"sphenoid",meshRe:/trigeminal|ophthalmic nerve|maxillary nerve|mandibular nerve|inferior alveolar|lingual nerve|mental nerve/i,summary:"Principale nervo sensitivo di volto, cavit\xE0 orale e denti (V1 fessura orb. sup., V2 foro rotondo, V3 foro ovale) e motore dei muscoli masticatori."},{id:"cn6",num:"VI",name_it:"Nervo Abducente",name_la:"Nervus abducens",type:"Motorio puro",foramenId:"fessura_orbitaria_sup",boneId:"sphenoid",meshRe:/abducens nerve/i,summary:"Innerva il muscolo retto laterale dell\u2019occhio (abduzione oculare); lungo decorso intracranico sensibile all\u2019ipertensione endocranica."},{id:"cn7",num:"VII",name_it:"Nervo Faciale",name_la:"Nervus facialis",type:"Misto + Parasimpatico",foramenId:"meato_acustico_int",boneId:"temporal",meshRe:/facial nerve/i,summary:"Motore dei muscoli mimici del volto, gusto dei 2/3 anteriori della lingua e secrezione lacrimale/salivare (sottomandibolare e sottolinguale)."},{id:"cn8",num:"VIII",name_it:"Nervo Vestibolococleare",name_la:"Nervus vestibulocochlearis",type:"Sensitivo speciale",foramenId:"meato_acustico_int",boneId:"temporal",meshRe:/vestibulocochlear nerve/i,summary:"Udito (componente cocleare) ed equilibrio (componente vestibolare) nella rocca petrosa dell\u2019osso temporale."},{id:"cn9",num:"IX",name_it:"Nervo Glossofaringeo",name_la:"Nervus glossopharyngeus",type:"Misto + Parasimpatico",foramenId:"foro_giugulare",boneId:"occipital",meshRe:/glossopharyngeal nerve/i,summary:"Sensibilit\xE0 e gusto del terzo posteriore della lingua, faringe, riflesso faringeo e secrezione della ghiandola parotide."},{id:"cn10",num:"X",name_it:"Nervo Vago",name_la:"Nervus vagus",type:"Misto + Parasimpatico",foramenId:"foro_giugulare",boneId:"occipital",meshRe:/vagus nerve/i,summary:"Esce dal foro giugulare: fonazione (laringe), deglutizione e principale controllo parasimpatico di cuore, polmoni e visceri addominali."},{id:"cn11",num:"XI",name_it:"Nervo Accessorio",name_la:"Nervus accessorius",type:"Motorio puro",foramenId:"foro_giugulare",boneId:"occipital",meshRe:/accessory nerve/i,summary:"Innerva i muscoli sternocleidomastoideo (rotazione del capo) e trapezio (elevazione della spalla)."},{id:"cn12",num:"XII",name_it:"Nervo Ipoglosso",name_la:"Nervus hypoglossus",type:"Motorio puro",foramenId:"canale_ipoglosso",boneId:"occipital",meshRe:/hypoglossal nerve/i,summary:"Esce dal canale dell\u2019ipoglosso nell\u2019occipitale: governa tutti i movimenti della lingua (parola e deglutizione)."}],vy=/incus|malleus|stapes|cells of ethmoid|sinus of frontal|sinus of sphenoid|nasal septal cartilage|canine|incisor|premolar|molar|tooth|temporomandibular|sphenomandibular|stylomandibular|stylohyoid|pterygospinous/i,by=/canine|incisor|premolar|molar|tooth/i,Sy=/temporomandibular|sphenomandibular|stylomandibular|stylohyoid|pterygospinous/i,an=s=>(s||"").toLowerCase().replace(/[^a-z0-9]/g,""),aT=new Set(["Frontal bone","Parietal bone.l","Parietal bone.r"].map(an)),oT=new Set(["Parietal bone.r","Temporal bone.r","Maxilla.r","Zygomatic bone.r","Nasal bone.r","Lacrimal bone.r","Palatine bone.r","Inferior nasal concha bone.r","Anterior cells of ethmoid bone.r","Middle cells of ethmoid bone.r","Posterior cells of ethmoid bone.r","Lateral process of nasal septal cartilage.r"].map(an)),lT=new Set(gr.flatMap(s=>s.meshes.filter(e=>e.endsWith(".r")).map(an))),Gu=class{constructor(e){this.scene=e.scene,this.camera=e.camera,this.controls=e.controls,this.state=e.state,this.animateCameraTo=e.animateCameraTo,this.syncSceneVisibility=e.syncSceneVisibility,this.wakeRenderLoop=e.wakeRenderLoop,this.showToast=e.showToast,this.openFullAnastasi=e.openFullAnastasi,this.deselectObject=e.deselectObject,this.ensureSystemLoaded=e.ensureSystemLoaded||(()=>Promise.resolve()),this.active=!1,this.colorCoded=!0,this.explodeAmount=0,this.showTeeth=!0,this.showTMJ=!0,this.showAllSutures=!1,this.showCranialNerves=!1,this.cutMode="none",this.neighborsOnly=!1,this.activeTab="sutures",this.foraminaSubMode="foramina",this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this.boneById=new Map(gr.map(t=>[t.id,t])),this.sutureById=new Map(Xo.map(t=>[t.id,t])),this.pointById=new Map(qo.map(t=>[t.id,t])),this.foramenById=new Map(Hu.map(t=>[t.id,t])),this.nerveById=new Map(Aa.map(t=>[t.id,t])),this.cranialNerveMeshes=new Map,this.allCranialNerveMeshes=new Set,this.nerveSavedMaterials=new Map,this.nerveStudioMaterials=new Map,this.meshNameToBoneId=new Map,gr.forEach(t=>{t.meshes.forEach(n=>this.meshNameToBoneId.set(an(n),t.id))}),this.boneMeshes=new Map,this.meshByName=new Map,this.allSkullMeshes=new Set,this.teethMeshes=new Set,this.tmjMeshes=new Set,this.originalPositions=new Map,this.skullMaterials=new Map,this.savedBaseMaterials=new Map,this.skullCenter=new I(0,1.595,.015),this.sutureCache=new Map,this.pointCache=new Map,this.overlayGroup=new Tn,this.overlayGroup.name="SkullStudioOverlayHelper",this.overlayGroup.visible=!1,this.scene.add(this.overlayGroup),this.glowSpriteTexture=this._createGlowTexture(),this.activeSutureObject=null,this.allSuturesObject=null,this.activePointMarker=null,this.activePointWorldPos=null,this._uiBound=!1}_createGlowTexture(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,3,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.32,"rgba(255,230,70,1)"),n.addColorStop(.58,"rgba(245,158,11,0.92)"),n.addColorStop(.78,"rgba(17,17,20,0.55)"),n.addColorStop(1,"rgba(17,17,20,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new Es(e);return i.needsUpdate=!0,i}indexSkullMeshes(){this.boneMeshes.clear(),this.meshByName.clear(),this.allSkullMeshes.clear(),this.teethMeshes.clear(),this.tmjMeshes.clear(),gr.forEach(n=>this.boneMeshes.set(n.id,[]));let e=new He,t=!1;this.scene.traverse(n=>{if(!n.isMesh)return;let i=n.userData?.canonicalName||n.name||"",r=an(i)||an(n.name),a=n.userData?.system;if(a!=="skeletal"&&a!=="joints")return;let o=this.meshNameToBoneId.get(r)||this.meshNameToBoneId.get(an(n.name));if(o){if(this.boneMeshes.get(o).push(n),this.meshByName.set(r,n),this.meshByName.set(an(n.name),n),this.allSkullMeshes.add(n),this.originalPositions.has(n)||this.originalPositions.set(n,n.position.clone()),n.updateMatrixWorld(!0),n.geometry){n.geometry.boundingBox||n.geometry.computeBoundingBox();let l=n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld);t?e.union(l):(e.copy(l),t=!0)}}else(vy.test(i)||vy.test(n.name))&&(this.meshByName.set(r,n),this.meshByName.set(an(n.name),n),this.allSkullMeshes.add(n),this.originalPositions.has(n)||this.originalPositions.set(n,n.position.clone()),(by.test(i)||by.test(n.name))&&this.teethMeshes.add(n),(Sy.test(i)||Sy.test(n.name))&&this.tmjMeshes.add(n))}),t&&e.getCenter(this.skullCenter),console.log(`[Skull Studio] Indicizzate ${this.allSkullMeshes.size} mesh craniche. Centro:`,this.skullCenter.toArray().map(n=>n.toFixed(3))),this.indexCranialNerves()}indexCranialNerves(){this.cranialNerveMeshes.clear(),this.allCranialNerveMeshes.clear(),Aa.forEach(e=>this.cranialNerveMeshes.set(e.id,[])),this.scene.traverse(e=>{if(!e.isMesh||e.userData?.system!=="nervous")return;let t=(e.userData?.canonicalName||e.name||"").replace(/_/g," ");if(!/nucleus/i.test(t)){for(let n of Aa)if(n.meshRe.test(t)){if(this.cranialNerveMeshes.get(n.id).push(e),this.allCranialNerveMeshes.add(e),this.nerveSavedMaterials.has(e)||this.nerveSavedMaterials.set(e,e.material),!this.nerveStudioMaterials.has(e)){let i=e.material.clone();i.side=Ht,this.nerveStudioMaterials.set(e,i)}break}}})}computeSutureGeometry(e){if(this.sutureCache.has(e.id))return this.sutureCache.get(e.id);this.scene.updateMatrixWorld(!0);let t=e.exactMeshPairs||[],n=[],i=new I,r=new I,a=new Se,o={point:new I,distance:0,faceIndex:0},l=e.id==="tmj"?.011:.0068;for(let[_,m]of t){let p=this.meshByName.get(an(_)),x=this.meshByName.get(an(m));if(!p||!x||!p.geometry||!x.geometry?.boundsTree)continue;p.updateMatrixWorld(!0),x.updateMatrixWorld(!0),a.copy(x.matrixWorld).invert();let b=p.geometry.attributes.position,y=b.count,S=y>2500?2:1;for(let E=0;E<y;E+=S){i.fromBufferAttribute(b,E).applyMatrix4(p.matrixWorld),r.copy(i).applyMatrix4(a);let w=x.geometry.boundsTree.closestPointToPoint(r,o);if(w){let v=w.point.clone().applyMatrix4(x.matrixWorld);if(v.distanceTo(i)<=l){let T=(i.x+v.x)*.5,C=(i.y+v.y)*.5,R=(i.z+v.z)*.5;n.push(T,C,R)}}}}let c=[],u=new Set,d=.0022,h=new I;for(let _=0;_<n.length;_+=3){let m=n[_],p=n[_+1],x=n[_+2],b=`${Math.round(m/d)},${Math.round(p/d)},${Math.round(x/d)}`;u.has(b)||(u.add(b),c.push(m,p,x),h.x+=m,h.y+=p,h.z+=x)}let f=c.length/3;f>0?h.divideScalar(f):h.copy(this.skullCenter);let g={positions:new Float32Array(c),midpoint:h,count:f};return this.sutureCache.set(e.id,g),g}computeCraniometricPoint(e){if(this.pointCache.has(e.id))return this.pointCache.get(e.id);this.scene.updateMatrixWorld(!0);let t=e.bones.map(f=>this.meshByName.get(an(f))).filter(Boolean);if(t.length<2)return this.skullCenter.clone();if(e.id.startsWith("fossa_")){let f=new I,g=0;return t.forEach(_=>{_.updateMatrixWorld(!0),_.geometry.boundingBox||_.geometry.computeBoundingBox();let m=_.geometry.boundingBox.clone().applyMatrix4(_.matrixWorld),p=new I;m.getCenter(p),f.add(p),g++}),g>0&&f.divideScalar(g),e.id==="fossa_ant"&&f.set(0,1.605,.055),e.id==="fossa_med"&&f.set(0,1.585,.015),e.id==="fossa_post"&&f.set(0,1.565,-.04),this.pointCache.set(e.id,f),f}let n=t[0],i=t.slice(1).filter(f=>f.geometry?.boundsTree);n.updateMatrixWorld(!0);let r=i.map(f=>(f.updateMatrixWorld(!0),f.matrixWorld.clone().invert())),a=n.geometry.attributes.position,o=new I,l=new I,c={point:new I,distance:0,faceIndex:0},u=1/0,d=this.skullCenter.clone(),h=a.count>2e3?2:1;for(let f=0;f<a.count;f+=h){o.fromBufferAttribute(a,f).applyMatrix4(n.matrixWorld);let g=0;for(let p=0;p<i.length;p++){l.copy(o).applyMatrix4(r[p]);let x=i[p].geometry.boundsTree.closestPointToPoint(l,c);if(!x){g=1/0;break}let y=x.point.clone().applyMatrix4(i[p].matrixWorld).distanceTo(o);y>g&&(g=y)}let _=o.distanceTo(this.skullCenter),m=g-_*.015;m<u&&(u=m,d.copy(o))}return this.pointCache.set(e.id,d),d}enter(){if(this.active)return;this.allSkullMeshes.size===0&&this.indexSkullMeshes(),this.deselectObject(!0),this.active=!0,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this.showCranialNerves=!1,this.cutMode="none",this.explodeAmount=0,this.neighborsOnly=!1,this.allSkullMeshes.forEach(r=>{if(this.savedBaseMaterials.has(r)||this.savedBaseMaterials.set(r,r.material),!this.skullMaterials.has(r)){let a=r.material.clone();a.side=Ht,this.skullMaterials.set(r,a)}r.material=this.skullMaterials.get(r)}),this.overlayGroup.visible=!0,document.body.classList.add("skull-mode");let e=document.getElementById("mode-btn-body"),t=document.getElementById("mode-btn-skull");e?.classList.remove("active"),e?.setAttribute("aria-selected","false"),t?.classList.add("active"),t?.setAttribute("aria-selected","true");let n=document.getElementById("skull-explode-slider"),i=document.getElementById("skull-explode-val");n&&(n.value="0"),i&&(i.textContent="0%"),this._syncControlButtonsUI(),this.renderPanelLists(),this.renderDetailCard(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.setSkullCamera("front-34"),this.showToast("Studio Cranio attivo \u2014 esplora suture e rapporti ossei")}exit(){if(!this.active)return;this.active=!1,this.explodeAmount=0,this.cutMode="none",this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this.showCranialNerves=!1,this.allCranialNerveMeshes.forEach(n=>{let i=this.nerveSavedMaterials.get(n);i&&(n.material=i)}),this.allSkullMeshes.forEach(n=>{let i=this.originalPositions.get(n);i&&(n.position.copy(i),n.updateMatrix(),n.updateMatrixWorld(!0));let r=this.savedBaseMaterials.get(n);r&&(n.material=r)}),this._clearSutureVisuals(),this._clearPointMarker(),this.overlayGroup.visible=!1,document.body.classList.remove("skull-mode");let e=document.getElementById("mode-btn-body"),t=document.getElementById("mode-btn-skull");e?.classList.add("active"),e?.setAttribute("aria-selected","true"),t?.classList.remove("active"),t?.setAttribute("aria-selected","false"),this.syncSceneVisibility(),this.wakeRenderLoop(30)}isMeshVisibleInSkullMode(e){if(this.allCranialNerveMeshes.has(e)){if(this.showCranialNerves)return!0;if(this.selectedNerveId)return(this.cranialNerveMeshes.get(this.selectedNerveId)||[]).includes(e);if(this.selectedForamenId){let n=this.foramenById.get(this.selectedForamenId);if(n&&n.nerves)return n.nerves.some(i=>(this.cranialNerveMeshes.get(i)||[]).includes(e))}return!1}if(!this.allSkullMeshes.has(e)||this.teethMeshes.has(e)&&!this.showTeeth||this.tmjMeshes.has(e)&&!this.showTMJ)return!1;let t=an(e.userData?.canonicalName||e.name);if(this.cutMode==="endocranial"&&aT.has(t)||this.cutMode==="sagittal"&&oT.has(t))return!1;if(this.neighborsOnly&&this.selectedBoneId){let n=this.boneById.get(this.selectedBoneId),i=this.meshNameToBoneId.get(t);if(!i||i!==this.selectedBoneId&&!(n?.articulatesWith||[]).includes(i))return!1}return!0}applySkullMaterialsAndPositions(){if(!this.active)return;let e=this.selectedBoneId?this.boneById.get(this.selectedBoneId):null,t=new Set(e?e.articulatesWith:[]),n=this.selectedSutureId?this.sutureById.get(this.selectedSutureId):null,i=this.selectedPointId?this.pointById.get(this.selectedPointId):null,r=this.selectedForamenId?this.foramenById.get(this.selectedForamenId):null,a=this.selectedNerveId?this.nerveById.get(this.selectedNerveId):null,o=r?.boneId||a?.boneId||null,l=new Set(a?[a.id]:r?r.nerves||[]:[]);this.allCranialNerveMeshes.forEach(x=>{let b=this.nerveStudioMaterials.get(x);if(!b)return;x.material=b;let y=[...l].some(S=>(this.cranialNerveMeshes.get(S)||[]).includes(x));y||l.size===0?(b.color.setHex(16436245),b.emissive&&(b.emissive.setHex(16096779),b.emissiveIntensity=y?.55:.25),b.transparent=!1,b.opacity=1,b.depthWrite=!0):(b.color.setHex(9741240),b.emissive&&(b.emissiveIntensity=0),b.transparent=!0,b.opacity=.22,b.depthWrite=!1),b.needsUpdate=!0});let c=new Set(n?n.bonesA:[]),u=new Set(n?n.bonesB:[]),d=new Set(i?i.bones.map(an):[]),h=n?.singleBoneSplit?an(n.singleBoneSplit[0]):null,f=n?.singleBoneSplit?an(n.singleBoneSplit[1]):null,g=new _e(15261384),_=new _e(16315886),m=new _e(8246268),p=.068;this.allSkullMeshes.forEach(x=>{let b=this.skullMaterials.get(x),y=this.originalPositions.get(x),S=an(x.userData?.canonicalName||x.name),E=this.meshNameToBoneId.get(S),w=E?this.boneById.get(E):null;if(y){if(this.explodeAmount>.001){let L;if(w){let D=lT.has(S)?-1:1;L=new I(w.explodeDir[0]*D,w.explodeDir[1],w.explodeDir[2])}else if(this.teethMeshes.has(x)){let D=S.includes("lower"),U=S.endsWith("r")?-1:1;L=D?new I(0,-.95,.55):new I(.42*U,-.35,.85)}else if(this.tmjMeshes.has(x)){let D=S.endsWith("r")?-1:1;L=new I(.7*D,-.35,.15)}else L=y.clone().sub(this.skullCenter).normalize();x.position.copy(y).addScaledVector(L,this.explodeAmount*p)}else x.position.copy(y);x.updateMatrix(),x.updateMatrixWorld(!0)}if(!b)return;let v=g;this.teethMeshes.has(x)?v=_:this.tmjMeshes.has(x)?v=m:this.colorCoded&&w&&(v=new _e(w.color));let T=1,C=0,R=0;if(n){let L=!1,D=!1;h&&f?(L=S===h,D=S===f):(L=E&&c.has(E),D=E&&u.has(E)),L?(v=new _e("#F59E0B"),C=16096779,R=.18,T=1):D?(v=new _e("#38BDF8"),C=3718648,R=.18,T=1):n.id==="tmj"&&this.tmjMeshes.has(x)?(v=new _e("#10B981"),C=1096065,R=.25,T=.95):T=.11}else e?E===this.selectedBoneId?(v=new _e(e.color),C=v.getHex(),R=.3,T=1):E&&t.has(E)?(this.colorCoded||(v=new _e("#7DD3FC")),C=3718648,R=.08,T=.92):T=.1:o?E===o?(C=3718648,R=.16,T=.88):T=.16:i?d.has(S)?(C=16096779,R=.16,T=1):T=.22:T=1;b.color.copy(v),b.emissive&&(b.emissive.setHex(C),b.emissiveIntensity=R),b.transparent=T<.99,b.opacity=T,b.depthWrite=T>=.99,b.roughness=this.colorCoded?.5:.62,b.metalness=.04,b.needsUpdate=!0}),this.activeSutureObject&&(this.activeSutureObject.visible=this.explodeAmount<.06),this.allSuturesObject&&(this.allSuturesObject.visible=this.showAllSutures&&!this.selectedSutureId&&this.explodeAmount<.06),this.wakeRenderLoop(25)}selectSuture(e){let t=this.sutureById.get(e);if(!t)return;this.selectedSutureId=e,this.selectedBoneId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this._clearPointMarker(),t.suggestEndocranial&&this.cutMode!=="endocranial"?this.cutMode="endocranial":t.suggestSagittal&&this.cutMode!=="sagittal"?this.cutMode="sagittal":!t.suggestEndocranial&&!t.suggestSagittal&&this.cutMode!=="none"&&(this.cutMode="none"),this.explodeAmount>.001&&this.setExplode(0,!1);let i=this.computeSutureGeometry(t);this._renderActiveSutureSeam(i),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let r=i.count>0?i.midpoint.clone():this.skullCenter.clone(),a=new I(...t.cameraOffset||[.22,.1,.22]),o=r.clone().add(a);this.animateCameraTo(r,a.length(),o),this.showToast(`${t.name_it} (${t.type})`)}selectBone(e,t=!0){let n=this.boneById.get(e);if(!n)return;if(this.selectedBoneId=e,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this._clearSutureVisuals(),this._clearPointMarker(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard(),t){let r=this.boneMeshes.get(e)||[];if(r.length>0){let a=new He;r.forEach(u=>{u.updateMatrixWorld(!0),u.geometry.boundingBox||u.geometry.computeBoundingBox(),a.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrixWorld))});let o=new I;a.getCenter(o);let l=o.clone().sub(this.skullCenter);l.lengthSq()<1e-4&&l.set(.18,.08,.28),l.normalize();let c=o.clone().add(l.multiplyScalar(.32));this.animateCameraTo(o,.32,c)}}let i=n.articulatesWith.length;this.showToast(`${n.name_it} \u2014 si articola con ${i} ${i===1?"gruppo osseo":"gruppi ossei"}`)}selectCraniometricPoint(e){let t=this.pointById.get(e);if(!t)return;this.selectedPointId=e,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedForamenId=null,this.selectedNerveId=null,this._clearSutureVisuals(),t.viewMode==="endocranial"?this.cutMode="endocranial":this.cutMode!=="none"&&(this.cutMode="none"),this.explodeAmount>.001&&this.setExplode(0,!1);let n=this.computeCraniometricPoint(t);this._renderPointMarker(n,t.name_it),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let i=new I(...t.cameraOffset||[.22,.12,.22]),r=n.clone().add(i);this.animateCameraTo(n,i.length(),r),this.showToast(`Punto craniometrico: ${t.name_it}`)}async selectForamen(e){let t=this.foramenById.get(e);if(!t)return;await this.ensureSystemLoaded("nervous"),this.indexCranialNerves(),this.selectedForamenId=e,this.selectedNerveId=null,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this._clearSutureVisuals(),this._clearPointMarker(),this.explodeAmount>.001&&this.setExplode(0,!1),this.cutMode="endocranial",this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let n=this.skullCenter.clone(),i=new I(...t.cameraOffset||[.05,.28,.02]);this.animateCameraTo(n,i.length(),n.clone().add(i)),this.showToast(`${t.name_it} (${t.fossa})`)}async selectCranialNerve(e){let t=this.nerveById.get(e);if(!t)return;await this.ensureSystemLoaded("nervous"),this.indexCranialNerves(),this.selectedNerveId=e,this.selectedForamenId=null,this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this._clearSutureVisuals(),this._clearPointMarker(),this.explodeAmount>.001&&this.setExplode(0,!1),this.cutMode="endocranial",this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard();let n=this.foramenById.get(t.foramenId),i=this.skullCenter.clone(),r=new I(...n?.cameraOffset||[.16,.24,.16]);this.animateCameraTo(i,r.length(),i.clone().add(r)),this.showToast(`${t.num} \xB7 ${t.name_it}`)}clearSelection(){this.selectedBoneId=null,this.selectedSutureId=null,this.selectedPointId=null,this.selectedForamenId=null,this.selectedNerveId=null,this.neighborsOnly=!1,this._clearSutureVisuals(),this._clearPointMarker(),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.renderDetailCard()}handleMeshClick(e){if(!this.active||!e)return!1;let t=this.meshNameToBoneId.get(an(e.userData?.canonicalName||e.name));return t?(this.setTab("bones"),this.selectBone(t,!1),!0):!1}_clearSutureVisuals(){this.activeSutureObject&&(this.overlayGroup.remove(this.activeSutureObject),this.activeSutureObject.geometry.dispose(),this.activeSutureObject.material.dispose(),this.activeSutureObject=null)}_renderActiveSutureSeam(e){if(this._clearSutureVisuals(),!e||e.count===0)return;let t=new Tt;t.setAttribute("position",new ct(e.positions,3));let n=new Ji({size:.013,map:this.glowSpriteTexture,color:16777215,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1,sizeAttenuation:!0}),i=new pi(t,n);i.name="SkullSutureSeamHelper",i.renderOrder=999,this.activeSutureObject=i,this.overlayGroup.add(i)}toggleAllSutures(e=null){if(this.showAllSutures=e!==null?e:!this.showAllSutures,this.showAllSutures){if(!this.allSuturesObject){let t=["coronal","sagittal","lambdoid","squamous","sphenoparietal","frontonasal","frontozygomatic","occipitomastoid"],n=[];t.forEach(a=>{let o=this.sutureById.get(a);if(!o)return;let l=this.computeSutureGeometry(o);for(let c=0;c<l.positions.length;c++)n.push(l.positions[c])});let i=new Tt;i.setAttribute("position",new ct(new Float32Array(n),3));let r=new Ji({size:.0085,map:this.glowSpriteTexture,color:16774064,transparent:!0,opacity:.92,depthTest:!1,depthWrite:!1,sizeAttenuation:!0});this.allSuturesObject=new pi(i,r),this.allSuturesObject.name="SkullAllSuturesHelper",this.allSuturesObject.renderOrder=500,this.overlayGroup.add(this.allSuturesObject)}this.allSuturesObject.visible=!this.selectedSutureId&&this.explodeAmount<.06}else this.allSuturesObject&&(this.allSuturesObject.visible=!1);this._syncControlButtonsUI(),this.wakeRenderLoop(20)}_clearPointMarker(){this.activePointMarker&&(this.overlayGroup.remove(this.activePointMarker),this.activePointMarker.geometry.dispose(),this.activePointMarker.material.dispose(),this.activePointMarker=null),this.activePointWorldPos=null;let e=document.getElementById("skull-point-tag");e&&(e.style.display="none")}_renderPointMarker(e,t){this._clearPointMarker();let n=new so(.0042,18,18),i=new qn({color:16766011,depthTest:!1,transparent:!0,opacity:.95}),r=new _t(n,i);r.position.copy(e),r.name="SkullPointMarkerHelper",r.renderOrder=1e3,this.activePointMarker=r,this.activePointWorldPos=e.clone(),this.overlayGroup.add(r);let a=document.getElementById("skull-point-tag");a&&(a.textContent=t,a.style.display="block"),this.updateFloatingTags()}updateFloatingTags(){if(!this.active||!this.activePointWorldPos)return;let e=document.getElementById("skull-point-tag");if(!e)return;let t=this.activePointWorldPos.clone().project(this.camera);if(t.z>1){e.style.display="none";return}let n=(t.x*.5+.5)*window.innerWidth,i=(-t.y*.5+.5)*window.innerHeight;e.style.display="block",e.style.transform=`translate3d(${Math.round(n+12)}px, ${Math.round(i-16)}px, 0)`}setExplode(e,t=!0){if(this.explodeAmount=Math.max(0,Math.min(1,e)),t){let n=document.getElementById("skull-explode-slider"),i=document.getElementById("skull-explode-val");n&&(n.value=String(Math.round(this.explodeAmount*100))),i&&(i.textContent=`${Math.round(this.explodeAmount*100)}%`)}this.applySkullMaterialsAndPositions()}setCutMode(e){this.cutMode=this.cutMode===e?"none":e,this._syncControlButtonsUI(),this.syncSceneVisibility(),this.applySkullMaterialsAndPositions(),this.cutMode==="endocranial"?(this.setSkullCamera("endocranial"),this.showToast("Calotta rimossa \u2014 vista delle Fosse Craniche interne")):this.cutMode==="sagittal"?(this.setSkullCamera("sagittal"),this.showToast("Sezione sagittale \u2014 vista setto nasale, vomere e seni")):this.showToast("Cranio completo ripristinato")}setSkullCamera(e){let t=this.skullCenter.clone();t.y-=.012;let n=.44,i;switch(e){case"front":i=t.clone().add(new I(0,.01,n));break;case"front-34":i=t.clone().add(new I(.26,.09,.34));break;case"lateral":i=t.clone().add(new I(n,.02,.02));break;case"superior":i=t.clone().add(new I(0,n,.05));break;case"posterior":i=t.clone().add(new I(0,.02,-n));break;case"inferior":i=t.clone().add(new I(0,-n,.06));break;case"endocranial":i=t.clone().add(new I(0,.34,-.06));break;case"sagittal":i=t.clone().add(new I(-.38,.01,.04));break;default:i=t.clone().add(new I(0,.01,n))}this.animateCameraTo(t,i.distanceTo(t),i)}setTab(e){this.activeTab=e,document.querySelectorAll(".skull-tab-btn").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-skull-tab")===e)}),this.renderPanelLists()}initUI(){if(this._uiBound)return;this._uiBound=!0,document.getElementById("mode-btn-body")?.addEventListener("click",()=>this.exit()),document.getElementById("mode-btn-skull")?.addEventListener("click",()=>this.enter()),document.getElementById("btn-drawer-skull-studio")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),this.enter()}),document.querySelectorAll(".skull-tab-btn").forEach(i=>{i.addEventListener("click",()=>{this.setTab(i.getAttribute("data-skull-tab"))})});let e=document.getElementById("skull-explode-slider"),t=document.getElementById("skull-explode-val");e?.addEventListener("input",i=>{let r=parseInt(i.target.value,10)||0;t&&(t.textContent=`${r}%`),this.setExplode(r/100,!1)}),document.getElementById("btn-skull-colors")?.addEventListener("click",()=>{this.colorCoded=!this.colorCoded,this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.showToast(this.colorCoded?"Colori didattici per osso attivi":"Aspetto osseo naturale attivo")}),document.getElementById("btn-skull-sutures-all")?.addEventListener("click",()=>{this.toggleAllSutures(),this.showToast(this.showAllSutures?"Evidenziazione suture principali attiva":"Linee suture nascoste")}),document.getElementById("btn-skull-calvaria")?.addEventListener("click",()=>{this.setCutMode("endocranial")}),document.getElementById("btn-skull-sagittal")?.addEventListener("click",()=>{this.setCutMode("sagittal")}),document.getElementById("btn-skull-teeth")?.addEventListener("click",()=>{this.showTeeth=!this.showTeeth,this._syncControlButtonsUI(),this.syncSceneVisibility()}),document.getElementById("btn-skull-reset")?.addEventListener("click",()=>{this.cutMode="none",this.showTeeth=!0,this.showTMJ=!0,this.setExplode(0,!0),this.clearSelection(),this.setSkullCamera("front-34"),this.showToast("Vista Cranio ripristinata")}),document.querySelectorAll(".skull-cam-btn").forEach(i=>{i.addEventListener("click",()=>{let r=i.getAttribute("data-skull-cam");r==="endocranial"?this.cutMode!=="endocranial"?this.setCutMode("endocranial"):this.setSkullCamera("endocranial"):r==="sagittal"?this.cutMode!=="sagittal"?this.setCutMode("sagittal"):this.setSkullCamera("sagittal"):(this.cutMode!=="none"&&(this.cutMode="none",this._syncControlButtonsUI(),this.syncSceneVisibility()),this.setSkullCamera(r))})}),document.getElementById("skull-filter-input")?.addEventListener("input",()=>this.renderPanelLists()),this.renderPanelLists(),this.renderDetailCard()}_syncControlButtonsUI(){document.getElementById("btn-skull-colors")?.classList.toggle("active",this.colorCoded),document.getElementById("btn-skull-sutures-all")?.classList.toggle("active",this.showAllSutures),document.getElementById("btn-skull-calvaria")?.classList.toggle("active",this.cutMode==="endocranial"),document.getElementById("btn-skull-sagittal")?.classList.toggle("active",this.cutMode==="sagittal"),document.getElementById("btn-skull-teeth")?.classList.toggle("active",this.showTeeth)}renderPanelLists(){let e=document.getElementById("skull-list-container");if(!e)return;let t=(document.getElementById("skull-filter-input")?.value||"").trim().toLowerCase();if(this.activeTab==="sutures"){let n=[{key:"volta",title:"Volta Cranica"},{key:"laterale",title:"Parete Laterale & Base"},{key:"faccia",title:"Splancnocranio & Palato"}],i="";n.forEach(r=>{let a=Xo.filter(o=>{if(o.group!==r.key)return!1;if(!t)return!0;let l=[...o.bonesA,...o.bonesB].map(c=>this.boneById.get(c)?.name_it||"").join(" ");return(o.name_it+" "+o.name_la+" "+o.type+" "+l).toLowerCase().includes(t)});a.length!==0&&(i+=`<div class="skull-group-label">${r.title}</div>`,a.forEach(o=>{let l=this.selectedSutureId===o.id?"active":"",c=o.singleBoneSplit?`${this.boneById.get(o.bonesA[0])?.name_it} (Sx \u2194 Dx)`:`${this.boneById.get(o.bonesA[0])?.name_it} \u2194 ${this.boneById.get(o.bonesB[0])?.name_it}`,u=o.type.replace(/^Sutura\s+/i,"").split(/[\s/(]/)[0],d=u.charAt(0).toUpperCase()+u.slice(1);i+=`
            <button class="skull-list-item ${l}" data-suture-id="${o.id}">
              <div class="skull-item-top">
                <span class="skull-item-title">${o.name_it}</span>
                <span class="skull-type-pill">${d}</span>
              </div>
              <div class="skull-item-sub">${c}</div>
            </button>
          `}))}),e.innerHTML=i||'<div class="skull-empty-msg">Nessuna sutura trovata.</div>',e.querySelectorAll("[data-suture-id]").forEach(r=>{r.addEventListener("click",()=>this.selectSuture(r.getAttribute("data-suture-id")))})}else if(this.activeTab==="bones"){let n=[{key:"neurocranium",title:"Neurocranio (8 ossa)"},{key:"viscerocranium",title:"Splancnocranio (14 ossa) + Ioide"}],i="";n.forEach(r=>{let a=gr.filter(o=>o.category!==r.key?!1:t?(o.name_it+" "+o.name_la+" "+o.role).toLowerCase().includes(t):!0);a.length!==0&&(i+=`<div class="skull-group-label">${r.title}</div>`,a.forEach(o=>{let l=this.selectedBoneId===o.id?"active":"";i+=`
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
      `;if(this.foraminaSubMode==="foramina")["Fossa Cranica Anteriore","Fossa Cranica Media","Fossa Cranica Posteriore"].forEach(r=>{let a=Hu.filter(o=>o.fossa!==r?!1:t?(o.name_it+" "+o.name_la+" "+o.structures.join(" ")).toLowerCase().includes(t):!0);a.length!==0&&(n+=`<div class="skull-group-label">${r}</div>`,a.forEach(o=>{let l=this.selectedForamenId===o.id?"active":"";n+=`
              <button class="skull-list-item ${l}" data-foramen-id="${o.id}">
                <div class="skull-item-top">
                  <span class="skull-item-title">${o.name_it}</span>
                  <span class="skull-type-pill">${this.boneById.get(o.boneId)?.name_it.replace(/^Oss[oa]\s+/i,"")||""}</span>
                </div>
                <div class="skull-item-sub">${o.structures.slice(0,2).join(" \xB7 ")}</div>
              </button>
            `}))});else{let i=Aa.filter(r=>t?(r.num+" "+r.name_it+" "+r.name_la+" "+r.summary).toLowerCase().includes(t):!0);n+='<div class="skull-group-label">12 Paia di Nervi Cranici (I\u2013XII)</div>',i.forEach(r=>{let a=this.selectedNerveId===r.id?"active":"";n+=`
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
          `})}e.innerHTML=n,e.querySelectorAll("[data-fmode]").forEach(i=>{i.addEventListener("click",()=>{this.foraminaSubMode=i.getAttribute("data-fmode"),this.renderPanelLists()})}),e.querySelector("#btn-toggle-all-cn")?.addEventListener("click",async()=>{await this.ensureSystemLoaded("nervous"),this.indexCranialNerves(),this.showCranialNerves=!this.showCranialNerves,this.showCranialNerves&&this.cutMode==="none"&&(this.cutMode="endocranial"),this._syncControlButtonsUI(),this.applySkullMaterialsAndPositions(),this.syncSceneVisibility(),this.renderPanelLists(),this.showToast(this.showCranialNerves?"Nervi Cranici I\u2013XII visibili sulla base":"Nervi cranici nascosti")}),e.querySelectorAll("[data-foramen-id]").forEach(i=>{i.addEventListener("click",()=>this.selectForamen(i.getAttribute("data-foramen-id")))}),e.querySelectorAll("[data-nerve-id]").forEach(i=>{i.addEventListener("click",()=>this.selectCranialNerve(i.getAttribute("data-nerve-id")))})}else{let n=qo.filter(r=>t?(r.name_it+" "+r.subtitle+" "+r.description).toLowerCase().includes(t):!0),i='<div class="skull-group-label">Punti Suturali & Fosse Craniche</div>';n.forEach(r=>{let a=this.selectedPointId===r.id?"active":"";i+=`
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
          ${t.landmarks&&t.landmarks.length>0?t.landmarks.map(a=>{let o=qo.find(l=>l.name_it.toLowerCase()===a.toLowerCase());return o?`<button class="skull-mini-btn accent" data-jump-point="${o.id}">Punto: ${o.name_it}</button>`:""}).join(""):""}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `,zn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_la,nameEn:t.name_la,contextHint:"sutura cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelector("#skull-peek-explode")?.addEventListener("click",()=>{this.setExplode(this.explodeAmount>.15?0:.28,!0),this.renderDetailCard()}),e.querySelectorAll("[data-jump-bone]").forEach(a=>{a.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(a.getAttribute("data-jump-bone"))})}),e.querySelectorAll("[data-jump-point]").forEach(a=>{a.addEventListener("click",()=>{this.setTab("points"),this.selectCraniometricPoint(a.getAttribute("data-jump-point"))})});return}if(this.selectedBoneId){let t=this.boneById.get(this.selectedBoneId),n=Xo.filter(i=>i.bonesA.includes(t.id)||i.bonesB.includes(t.id));e.innerHTML=`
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
      `,zn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_la,nameEn:t.meshes[0]||t.name_la,contextHint:"osso cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelector("#skull-toggle-neighbors")?.addEventListener("click",()=>{this.neighborsOnly=!this.neighborsOnly,this.syncSceneVisibility(),this.applySkullMaterialsAndPositions(),this.renderDetailCard()}),e.querySelectorAll("[data-jump-bone]").forEach(i=>{i.addEventListener("click",()=>this.selectBone(i.getAttribute("data-jump-bone")))}),e.querySelectorAll("[data-jump-suture]").forEach(i=>{i.addEventListener("click",()=>{this.setTab("sutures"),this.selectSuture(i.getAttribute("data-jump-suture"))})});return}if(this.selectedForamenId){let t=this.foramenById.get(this.selectedForamenId),n=this.boneById.get(t.boneId);e.innerHTML=`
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
      `,zn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_la,nameEn:t.name_la,contextHint:"cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelectorAll("[data-jump-bone]").forEach(i=>{i.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(i.getAttribute("data-jump-bone"))})}),e.querySelectorAll("[data-jump-nerve]").forEach(i=>{i.addEventListener("click",()=>{this.foraminaSubMode="nerves",this.selectCranialNerve(i.getAttribute("data-jump-nerve"))})});return}if(this.selectedNerveId){let t=this.nerveById.get(this.selectedNerveId),n=this.foramenById.get(t.foramenId),i=this.boneById.get(t.boneId);e.innerHTML=`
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
      `,zn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it.replace(/\s*\([^)]*\)/g,""),nameLa:t.name_la,nameEn:t.name_la,contextHint:"nervo cranico anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelectorAll("[data-jump-foramen]").forEach(r=>{r.addEventListener("click",()=>{this.foraminaSubMode="foramina",this.selectForamen(r.getAttribute("data-jump-foramen"))})}),e.querySelectorAll("[data-jump-bone]").forEach(r=>{r.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(r.getAttribute("data-jump-bone"))})});return}if(this.selectedPointId){let t=this.pointById.get(this.selectedPointId),n=[...new Set(t.bones.map(i=>this.meshNameToBoneId.get(an(i))).filter(Boolean))];e.innerHTML=`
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
      `,zn(e.querySelector("#skull-wiki-box"),{nameIt:t.name_it,nameLa:t.name_it,nameEn:t.name_it,contextHint:"cranio anatomia"}),e.querySelector("#skull-clear-sel")?.addEventListener("click",()=>this.clearSelection()),e.querySelectorAll("[data-jump-bone]").forEach(i=>{i.addEventListener("click",()=>{this.setTab("bones"),this.selectBone(i.getAttribute("data-jump-bone"))})});return}e.innerHTML=`
      <div class="skull-welcome-box">
        <div class="skull-welcome-title">Esplora Suture e Rapporti</div>
        <p class="skull-detail-desc">
          Tocca un <strong>osso direttamente sul modello 3D</strong> oppure scegli una <strong>sutura</strong> dall'elenco per evidenziare gli incastri, vedere i rapporti articolari o usare lo slider <strong>Esplodi</strong> in basso.
        </p>
      </div>
    `}}}});var yr,$o,Yo,Ia,Wu,Ey=Me(()=>{It();Vu();yr=s=>(s||"").toLowerCase().replace(/[^a-z0-9]/g,""),$o=[{fdi:"17",arch:"upper",quad:1,mesh:"Upper second molar tooth.r",name_it:"Secondo Molare Superiore Dx",name_la:"Dens molaris secundus superior dexter",roots:"3 radici (2 vestibolari, 1 palatina)",nerve:"Nervo alveolare superiore posteriore (V2)",clinical:"Stretto rapporto con il pavimento del seno mascellare."},{fdi:"16",arch:"upper",quad:1,mesh:"Upper first molar tooth.r",name_it:"Primo Molare Superiore Dx",name_la:"Dens molaris primus superior dexter",roots:"3 radici (spesso 4 canali: MB1, MB2, DB, P)",nerve:"Nervi alveolari sup. post. e medio (V2)",clinical:"Chiave di occlusione di Angle; radice palatina molto vicina al seno mascellare."},{fdi:"15",arch:"upper",quad:1,mesh:"Upper second premolar.r",name_it:"Secondo Premolare Superiore Dx",name_la:"Dens premolaris secundus superior dexter",roots:"1 radice (talvolta 2 canali)",nerve:"Nervo alveolare superiore medio (V2)",clinical:"Apice in prossimit\xE0 del pavimento del seno mascellare."},{fdi:"14",arch:"upper",quad:1,mesh:"Upper first premolar.r",name_it:"Primo Premolare Superiore Dx",name_la:"Dens premolaris primus superior dexter",roots:"2 radici (vestibolare e palatina)",nerve:"Nervo alveolare superiore medio (V2)",clinical:"Unico premolare tipicamente biradicolato."},{fdi:"13",arch:"upper",quad:1,mesh:"Upper canine.r",name_it:"Canino Superiore Dx",name_la:"Dens caninus superior dexter",roots:"1 radice (la pi\xF9 lunga dell\u2019arcata)",nerve:"Nervo alveolare superiore anteriore (V2)",clinical:"Pilastro canino: guida canina nei movimenti di lateralit\xE0."},{fdi:"12",arch:"upper",quad:1,mesh:"Upper lateral incisor.r",name_it:"Incisivo Laterale Superiore Dx",name_la:"Dens incisivus lateralis superior dexter",roots:"1 radice",nerve:"Nervo alveolare superiore anteriore (V2)",clinical:"Frequente sede di agenesia o variazione conoide."},{fdi:"11",arch:"upper",quad:1,mesh:"Upper medial incisor.r",name_it:"Incisivo Centrale Superiore Dx",name_la:"Dens incisivus centralis superior dexter",roots:"1 radice conica",nerve:"Nervo alveolare superiore anteriore + nasopalatino (V2)",clinical:"Fondamentale per estetica, fonazione e guida incisiva."},{fdi:"21",arch:"upper",quad:2,mesh:"Upper medial incisor.l",name_it:"Incisivo Centrale Superiore Sx",name_la:"Dens incisivus centralis superior sinister",roots:"1 radice conica",nerve:"Nervo alveolare superiore anteriore + nasopalatino (V2)",clinical:"Adiacente alla sutura intermascellare e al canale incisivo."},{fdi:"22",arch:"upper",quad:2,mesh:"Upper lateral incisor.l",name_it:"Incisivo Laterale Superiore Sx",name_la:"Dens incisivus lateralis superior sinister",roots:"1 radice",nerve:"Nervo alveolare superiore anteriore (V2)",clinical:"Radice spesso inclinata distalmente."},{fdi:"23",arch:"upper",quad:2,mesh:"Upper canine.l",name_it:"Canino Superiore Sx",name_la:"Dens caninus superior sinister",roots:"1 radice lunga",nerve:"Nervo alveolare superiore anteriore (V2)",clinical:"Forma la bozza canina sulla parete anteriore del mascellare."},{fdi:"24",arch:"upper",quad:2,mesh:"Upper first premolar.l",name_it:"Primo Premolare Superiore Sx",name_la:"Dens premolaris primus superior sinister",roots:"2 radici (vestibolare e palatina)",nerve:"Nervo alveolare superiore medio (V2)",clinical:"Solco mesiale caratteristico sulla corona/radice."},{fdi:"25",arch:"upper",quad:2,mesh:"Upper second premolar.l",name_it:"Secondo Premolare Superiore Sx",name_la:"Dens premolaris secundus superior sinister",roots:"1 radice",nerve:"Nervo alveolare superiore medio (V2)",clinical:"Stretto rapporto con il seno mascellare."},{fdi:"26",arch:"upper",quad:2,mesh:"Upper first molar tooth.l",name_it:"Primo Molare Superiore Sx",name_la:"Dens molaris primus superior sinister",roots:"3 radici (MB, DB, Palatina)",nerve:"Nervi alveolari sup. post. e medio (V2)",clinical:"Tubercolo di Carabelli spesso presente sulla cuspide mesiopalatina."},{fdi:"27",arch:"upper",quad:2,mesh:"Upper second molar tooth.l",name_it:"Secondo Molare Superiore Sx",name_la:"Dens molaris secundus superior sinister",roots:"3 radici (talvolta fuse)",nerve:"Nervo alveolare superiore posteriore (V2)",clinical:"Prossimo alla tuberosit\xE0 mascellare e al seno mascellare."},{fdi:"47",arch:"lower",quad:4,mesh:"Lower second molar tooth.r",name_it:"Secondo Molare Inferiore Dx",name_la:"Dens molaris secundus inferior dexter",roots:"2 radici (mesiale e distale)",nerve:"Nervo alveolare inferiore (V3)",clinical:"Apici molto vicini al canale mandibolare (blocco tronculare alla spina di Spix)."},{fdi:"46",arch:"lower",quad:4,mesh:"Lower first molar tooth.r",name_it:"Primo Molare Inferiore Dx",name_la:"Dens molaris primus inferior dexter",roots:"2 radici (mesiale con 2 canali, distale)",nerve:"Nervo alveolare inferiore (V3)",clinical:"Dente con 5 cuspidi, primo permanente a erompere (~6 anni)."},{fdi:"45",arch:"lower",quad:4,mesh:"Lower second premolar.r",name_it:"Secondo Premolare Inferiore Dx",name_la:"Dens premolaris secundus inferior dexter",roots:"1 radice",nerve:"Nervo alveolare inferiore / mentale (V3)",clinical:"Repere chiave: il foro mentale si trova tipicamente sotto il suo apice."},{fdi:"44",arch:"lower",quad:4,mesh:"Lower first premolar.r",name_it:"Primo Premolare Inferiore Dx",name_la:"Dens premolaris primus inferior dexter",roots:"1 radice",nerve:"Nervo alveolare inferiore / mentale (V3)",clinical:"Cuspide linguale ridotta; vicino al foro mentale."},{fdi:"43",arch:"lower",quad:4,mesh:"Lower canine.r",name_it:"Canino Inferiore Dx",name_la:"Dens caninus inferior dexter",roots:"1 radice robusta",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Corona pi\xF9 stretta e lunga rispetto al canino superiore."},{fdi:"42",arch:"lower",quad:4,mesh:"Lower lateral incisor.r",name_it:"Incisivo Laterale Inferiore Dx",name_la:"Dens incisivus lateralis inferior dexter",roots:"1 radice appiattita",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Leggermente pi\xF9 largo dell\u2019incisivo centrale inferiore."},{fdi:"41",arch:"lower",quad:4,mesh:"Lower medial incisor.r",name_it:"Incisivo Centrale Inferiore Dx",name_la:"Dens incisivus centralis inferior dexter",roots:"1 radice sottile",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Il dente pi\xF9 piccolo e simmetrico della dentatura umana."},{fdi:"31",arch:"lower",quad:3,mesh:"Lower medial incisor.l",name_it:"Incisivo Centrale Inferiore Sx",name_la:"Dens incisivus centralis inferior sinister",roots:"1 radice sottile",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Possibile innervazione crociata controlaterale vicino alla sinfisi."},{fdi:"32",arch:"lower",quad:3,mesh:"Lower lateral incisor.l",name_it:"Incisivo Laterale Inferiore Sx",name_la:"Dens incisivus lateralis inferior sinister",roots:"1 radice appiattita",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Superficie linguale con cingolo poco pronunciato."},{fdi:"33",arch:"lower",quad:3,mesh:"Lower canine.l",name_it:"Canino Inferiore Sx",name_la:"Dens caninus inferior sinister",roots:"1 radice robusta",nerve:"Ramo incisivo del nervo alveolare inferiore (V3)",clinical:"Ancoraggio fondamentale nell\u2019arcata mandibolare."},{fdi:"34",arch:"lower",quad:3,mesh:"Lower first premolar.l",name_it:"Primo Premolare Inferiore Sx",name_la:"Dens premolaris primus inferior sinister",roots:"1 radice",nerve:"Nervo alveolare inferiore / mentale (V3)",clinical:"Piano occlusale inclinato lingualmente."},{fdi:"35",arch:"lower",quad:3,mesh:"Lower second premolar.l",name_it:"Secondo Premolare Inferiore Sx",name_la:"Dens premolaris secundus inferior sinister",roots:"1 radice",nerve:"Nervo alveolare inferiore / mentale (V3)",clinical:"Apice in stretto rapporto con l\u2019emergenza del nervo mentale."},{fdi:"36",arch:"lower",quad:3,mesh:"Lower first molar tooth.l",name_it:"Primo Molare Inferiore Sx",name_la:"Dens molaris primus inferior sinister",roots:"2 radici (mesiale e distale)",nerve:"Nervo alveolare inferiore + buccale (V3)",clinical:"Elemento chiave per masticazione e dimensione verticale."},{fdi:"37",arch:"lower",quad:3,mesh:"Lower second molar tooth.l",name_it:"Secondo Molare Inferiore Sx",name_la:"Dens molaris secundus inferior sinister",roots:"2 radici (talvolta canale a C)",nerve:"Nervo alveolare inferiore (V3)",clinical:"Stretto rapporto con il nervo alveolare inferiore e il nervo linguale."}],Yo=[{id:"tmj_disc",name_it:"Disco Articolare dell\u2019ATM",name_la:"Discus articulationis temporomandibularis",matchRe:/articular disc of temporomandibular/i,role:'Fibrocartilagine biconcava che divide l\u2019ATM in compartimento superiore (traslazione) e inferiore (rotazione del condilo). La sua dislocazione anteriore causa il classico "click" articolare.'},{id:"tmj_capsule",name_it:"Capsula Articolare ATM",name_la:"Capsula articularis temporomandibularis",matchRe:/articular capsule of temporomandibular/i,role:"Avvolge il condilo mandibolare e la fossa mandibolare del temporale; lassa superiormente per consentire la traslazione in apertura."},{id:"tmj_lat_lig",name_it:"Legamento Temporomandibolare Laterale",name_la:"Ligamentum temporomandibulare laterale",matchRe:/lateral temporomandibular ligament/i,role:"Principale rinforzo laterale della capsula: limita la retrusione e la dislocazione laterale/inferiore del condilo."},{id:"tmj_spheno",name_it:"Legamento Sfenomandibolare",name_la:"Ligamentum sphenomandibulare",matchRe:/sphenomandibular ligament/i,role:"Teso dalla spina dello sfenoide alla lingula mandibolare (spina di Spix): repere anatomico chiave per l\u2019anestesia tronculare del nervo alveolare inferiore!"},{id:"tmj_stylo",name_it:"Legamento Stilomandibolare",name_la:"Ligamentum stylomandibulare",matchRe:/stylomandibular ligament/i,role:"Collega il processo stiloideo del temporale all\u2019angolo della mandibola, limitandone l\u2019eccessiva protrusione."},{id:"tmj_mandible",name_it:"Mandibola (Condilo & Canale)",name_la:"Mandibula",matchRe:/^mandible$/i,role:"Unico osso mobile del cranio: ospita il canale mandibolare (dal foro mandibolare al foro mentale) in cui decorre il nervo alveolare inferiore."},{id:"tmj_nerves",name_it:"Trigemino V2/V3 & Nervo Alveolare Inf.",name_la:"Nervus alveolaris inferior / Nervus lingualis",matchRe:/inferior alveolar|lingual nerve|mental nerve|maxillary nerve|mandibular nerve/i,isNerve:!0,role:"Il nervo alveolare inferiore (V3) entra nel foro mandibolare sotto la lingula, innerva i denti inferiori ed emerge come nervo mentale. Il nervo linguale decorre medialmente, a rischio nella chirurgia del terzo molare."}],Ia={knee:{id:"knee",name_it:"Ginocchio",name_la:"Articulatio genus",type:"Ginglimo angolare modificato (Trocleartrosi)",summary:"La pi\xF9 grande e complessa articolazione del corpo umano: combina stabilit\xE0 di carico e flesso-estensione grazie ai legamenti crociati, ai collaterali e ai due menischi fibrocartilaginei.",boneNames:["Femur.r","Tibia.r","Fibula.r","Patella.r"],capsuleRe:/articular capsule of knee joint\.?r$/i,ligamentRe:/(anterior cruciate|posterior cruciate|medial meniscus|lateral meniscus|tibial collateral|fibular collateral|meniscopatellar|transverse ligament of knee|infrapatellar fat pad|meniscotibial).*\.?r$/i,muscleRe:/(rectus femoris|vastus |long head of biceps femoris|short head of biceps femoris|semitendinosus).*\.?r$/i,cameraOffset:[-.26,.06,.3],parts:[{id:"acl",name_it:"Legamento Crociato Anteriore (LCA)",name_la:"Ligamentum cruciatum anterius",matchRe:/anterior cruciate ligament\.?r$/i,color:"#EF4444",desc:"Impedisce lo scivolamento anteriore della tibia rispetto al femore e controlla la rotazione. Test clinici: Lachman e cassetto anteriore."},{id:"pcl",name_it:"Legamento Crociato Posteriore (LCP)",name_la:"Ligamentum cruciatum posterius",matchRe:/posterior cruciate ligament\.?r$/i,color:"#F97316",desc:'Pi\xF9 robusto dell\u2019LCA: impedisce la traslazione posteriore della tibia rispetto al femore (lesione tipica "da cruscotto").'},{id:"med_men",name_it:"Menisco Mediale",name_la:"Meniscus medialis",matchRe:/medial meniscus\.?r$/i,color:"#38BDF8",desc:'A forma di "C" aperta, aderente al legamento collaterale mediale (LCM): meno mobile del laterale e quindi pi\xF9 soggetto a lesioni.'},{id:"lat_men",name_it:"Menisco Laterale",name_la:"Meniscus lateralis",matchRe:/lateral meniscus\.?r$/i,color:"#22D3EE",desc:'A forma di "O" quasi chiusa, pi\xF9 mobile e non aderente al collaterale laterale.'},{id:"mcl",name_it:"Legamento Collaterale Mediale (LCM)",name_la:"Ligamentum collaterale tibiale",matchRe:/tibial collateral ligament\.?r$/i,color:"#A855F7",desc:"Stabilizza il ginocchio contro stress in valgo; la sua parte profonda si inserisce sul menisco mediale."},{id:"lcl",name_it:"Legamento Collaterale Laterale (LCL)",name_la:"Ligamentum collaterale fibulare",matchRe:/fibular collateral ligament\.?r$/i,color:"#10B981",desc:"Cordoniforme, teso dall\u2019epicondilo laterale del femore alla testa del perone: resiste allo stress in varo."}]},shoulder:{id:"shoulder",name_it:"Spalla (Gleno-omerale)",name_la:"Articulatio humeri",type:"Enartrosi (Articolazione sferica)",summary:"L\u2019articolazione pi\xF9 mobile del corpo umano: sacrifica parte della congruenza ossea a favore della mobilit\xE0, affidando la stabilit\xE0 al cercine glenoideo, ai legamenti gleno-omerali e alla cuffia dei rotatori.",boneNames:["Scapula.r","Humerus.r","Clavicle.r"],capsuleRe:/articular capsule of (glenohumeral|acromioclavicular) joint\.?r$/i,ligamentRe:/(glenoid labrum|coracohumeral|glenohumeral ligament|acromioclavicular ligament|articular disc of acromioclavicular).*\.?r$/i,muscleRe:/(supraspinatus|infraspinatus|teres minor|subscapularis|deltoid).*\.?r$/i,cameraOffset:[-.28,.08,.3],parts:[{id:"labrum",name_it:"Cercine (Labbro) Glenoideo",name_la:"Labrum glenoidale",matchRe:/glenoid labrum\.?r$/i,color:"#38BDF8",desc:"Anello fibrocartilagineo che approfondisce la cavit\xE0 glenoidea della scapola (lesioni SLAP e Bankart nelle lussazioni)."},{id:"coracohum",name_it:"Legamento Coraco-Omerale",name_la:"Ligamentum coracohumerale",matchRe:/coracohumeral ligament\.?r$/i,color:"#F59E0B",desc:"Robusto legamento superiore che sospende la testa omerale e limita la rotazione esterna in adduzione."},{id:"ighl",name_it:"Legamenti Gleno-Omerali (Sup/Med/Inf)",name_la:"Ligamenta glenohumeralia",matchRe:/glenohumeral ligament\.?r$/i,color:"#EF4444",desc:"Rinforzano la capsula anteriormente: il fascio inferiore \xE8 il principale freno contro la lussazione anteriore in abduzione-extrarotazione."},{id:"acromioclav",name_it:"Legamento Acromio-Clavicolare",name_la:"Ligamentum acromioclaviculare",matchRe:/acromioclavicular ligament\.?r$/i,color:"#A855F7",desc:"Stabilizza orizzontalmente l\u2019articolazione tra acromion scapolare ed estremit\xE0 laterale della clavicola."}]},hip:{id:"hip",name_it:"Anca (Coxo-femorale)",name_la:"Articulatio coxae",type:"Enartrosi profonda",summary:"Articolazione sferica ad altissima congruenza e stabilit\xE0 per il carico bipodalico: la testa femorale \xE8 avvolta dall\u2019acetabolo, dal labbro acetabolare e da tre potentissimi legamenti capsulari a spirale.",boneNames:["Hip bone.r","Femur.r","Sacrum"],capsuleRe:/articular capsule of hip joint\.?r$/i,ligamentRe:/(acetabular labrum|iliofemoral|ischiofemoral|pubofemoral|transverse acetabular).*\.?r$/i,muscleRe:/(gluteus maximus|gluteus medius|psoas major|piriformis).*\.?r$/i,cameraOffset:[-.3,.08,.34],parts:[{id:"iliofem",name_it:"Legamento Ileofemorale (a Y di Bertin)",name_la:"Ligamentum iliofemorale",matchRe:/iliofemoral ligament\.?r$/i,color:"#EF4444",desc:"Il legamento pi\xF9 forte del corpo umano: limita l\u2019iperestensione dell\u2019anca permettendo la stazione eretta con minimo dispendio muscolare."},{id:"pubofem",name_it:"Legamento Pubofemorale",name_la:"Ligamentum pubofemorale",matchRe:/pubofemorale? ligament\.?r$/i,color:"#F59E0B",desc:"Decorre antero-inferiormente: limita l\u2019eccessiva abduzione e l\u2019estensione dell\u2019anca."},{id:"ischiofem",name_it:"Legamento Ischiofemorale",name_la:"Ligamentum ischiofemorale",matchRe:/ischiofemoral ligament\.?r$/i,color:"#A855F7",desc:"Rinforzo posteriore a spirale: limita l\u2019intrarotazione e l\u2019adduzione."},{id:"acetab_labrum",name_it:"Labbro Acetabolare",name_la:"Labrum acetabuli",matchRe:/acetabular labrum\.?r$/i,color:"#38BDF8",desc:"Fibrocartilagine periferica che aumenta la copertura della testa femorale creando un effetto sigillo a ventosa."}]},elbow:{id:"elbow",name_it:"Gomito",name_la:"Articulatio cubiti",type:"Complesso Omero-Ulnare, Omero-Radiale, Radio-Ulnare",summary:"Unica capsula che racchiude tre articolazioni: consente flesso-estensione dell\u2019avambraccio (troclea omero-ulnare) e prono-supinazione (capitello radiale e legamento anulare).",boneNames:["Humerus.r","Radius.r","Ulna.r"],capsuleRe:/articular capsule of elbow joint\.?r$/i,ligamentRe:/(annular ligament of radius|ulnar collateral ligament|radial collateral ligament)\.?r$/i,muscleRe:/(biceps brachii|brachialis|triceps brachii).*\.?r$/i,cameraOffset:[-.24,.05,.28],parts:[{id:"annular",name_it:"Legamento Anulare del Radio",name_la:"Ligamentum anulare radii",matchRe:/annular ligament of radius\.?r$/i,color:"#38BDF8",desc:'Abbraccia a collare la testa del radio mantenendola nell\u2019incisura radiale dell\u2019ulna durante prono-supinazione (sublussazione nel "gomito della balia").'},{id:"ucl",name_it:"Legamento Collaterale Ulnare (Mediale)",name_la:"Ligamentum collaterale ulnare",matchRe:/ulnar collateral ligament\.?r$/i,color:"#EF4444",desc:"Principale stabilizzatore in valgo del gomito (molto sollecitato negli sport di lancio)."},{id:"rcl",name_it:"Legamento Collaterale Radiale (Laterale)",name_la:"Ligamentum collaterale radiale",matchRe:/radial collateral ligament\.?r$/i,color:"#10B981",desc:"Stabilizza il compartimento laterale fondendosi con il legamento anulare del radio."}]}},Wu=class{constructor(e){this.scene=e.scene,this.camera=e.camera,this.controls=e.controls,this.state=e.state,this.animateCameraTo=e.animateCameraTo,this.syncSceneVisibility=e.syncSceneVisibility,this.wakeRenderLoop=e.wakeRenderLoop,this.showToast=e.showToast,this.deselectObject=e.deselectObject,this.ensureSystemLoaded=e.ensureSystemLoaded,this.exitSkullStudio=e.exitSkullStudio,this.mode=null,this.dentalTab="teeth",this.selectedToothFdi=null,this.selectedTmjId=null,this.showTrigeminal=!1,this.mouthOpenAmount=0,this.currentJointId="knee",this.selectedJointPartId=null,this.hideCapsule=!0,this.showJointMuscles=!1,this.toothByFdi=new Map($o.map(t=>[t.fdi,t])),this.toothNormToFdi=new Map($o.map(t=>[yr(t.mesh),t.fdi])),this.savedMaterials=new Map,this.studioMaterials=new Map,this.origPositions=new Map,this.dentalMeshes=new Set,this.dentalLowerMeshes=new Set,this.dentalNerveMeshes=new Set,this.dentalBoneGhostMeshes=new Set,this.jointBoneMeshes=new Set,this.jointCapsuleMeshes=new Set,this.jointLigamentMeshes=new Set,this.jointMuscleMeshes=new Set,this._uiBound=!1}get active(){return this.mode!==null}_getStudioMat(e){if(this.savedMaterials.has(e)||this.savedMaterials.set(e,e.material),!this.studioMaterials.has(e)){let t=e.material.clone();t.side=Ht,this.studioMaterials.set(e,t)}return this.studioMaterials.get(e)}_restoreAllMeshes(){this.origPositions.forEach((e,t)=>{t.position.copy(e),t.updateMatrix(),t.updateMatrixWorld(!0)}),this.savedMaterials.forEach((e,t)=>{t.material=e})}async enterDental(){if(this.mode==="dental")return;this.mode==="joints"&&this._restoreAllMeshes(),this.exitSkullStudio(),this.deselectObject(!0),this.mode="dental",this.dentalTab="teeth",this.selectedToothFdi=null,this.selectedTmjId=null,this.mouthOpenAmount=0,document.body.classList.remove("joints-mode"),document.body.classList.add("dental-mode"),this._syncTopModeButtons("dental"),this._indexDentalMeshes();let e=document.getElementById("dental-open-slider"),t=document.getElementById("dental-open-val");e&&(e.value="0"),t&&(t.textContent="0%"),this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel(),this._frameDental("front"),this.showToast("Studio Odontoiatria & ATM attivo \u2014 clicca un dente o l\u2019odontogramma FDI")}async enterJoints(e=null){e&&(this.currentJointId=e),this.mode==="dental"&&this._restoreAllMeshes(),this.exitSkullStudio(),this.deselectObject(!0),this.mode="joints",this.selectedJointPartId=null,document.body.classList.remove("dental-mode"),document.body.classList.add("joints-mode"),this._syncTopModeButtons("joints"),this.showJointMuscles&&await this.ensureSystemLoaded("muscular"),this._indexCurrentJointMeshes(),this._applyJointVisuals(),this.syncSceneVisibility(),this.renderJointsPanel(),this._frameCurrentJoint(),this.showToast(`Studio Articolazione: ${Ia[this.currentJointId].name_it}`)}exit(){this.mode&&(this.mode=null,this.mouthOpenAmount=0,this.selectedToothFdi=null,this.selectedTmjId=null,this.selectedJointPartId=null,this._restoreAllMeshes(),document.body.classList.remove("dental-mode","joints-mode"),this._syncTopModeButtons("body"),this.syncSceneVisibility(),this.wakeRenderLoop(25))}_syncTopModeButtons(e){Object.entries({body:"mode-btn-body",skull:"mode-btn-skull",dental:"mode-btn-dental",joints:"mode-btn-joints"}).forEach(([n,i])=>{let r=document.getElementById(i);r&&(r.classList.toggle("active",n===e),r.setAttribute("aria-selected",n===e?"true":"false"))})}isMeshVisible(e){return this.mode==="dental"?this.dentalNerveMeshes.has(e)?this.showTrigeminal||this.selectedTmjId==="tmj_nerves":this.dentalMeshes.has(e):this.mode==="joints"?this.jointBoneMeshes.has(e)||this.jointLigamentMeshes.has(e)?!0:this.jointCapsuleMeshes.has(e)?!this.hideCapsule:this.jointMuscleMeshes.has(e)?this.showJointMuscles:!1:!1}handleMeshClick(e){if(!e)return!1;let t=e.userData?.canonicalName||e.name||"",n=yr(t);if(this.mode==="dental"){let i=this.toothNormToFdi.get(n);if(i)return this.dentalTab="teeth",this.selectTooth(i,!1),!0;let r=Yo.find(a=>a.matchRe.test(t.replace(/_/g," ")));if(r)return this.dentalTab="tmj",this.selectTmjStructure(r.id,!1),!0}else if(this.mode==="joints"){let r=Ia[this.currentJointId].parts.find(a=>a.matchRe.test(t.replace(/_/g," ")));if(r)return this.selectJointPart(r.id),!0}return!1}_indexDentalMeshes(){this.dentalMeshes.clear(),this.dentalLowerMeshes.clear(),this.dentalNerveMeshes.clear(),this.dentalBoneGhostMeshes.clear();let e=new Set(["maxillal","maxillar","mandible","temporalbonel","temporalboner","palatinebonel","palatineboner","zygomaticbonel","zygomaticboner"]),t=/temporomandibular|sphenomandibular|stylomandibular/i,n=/trigeminal|maxillary nerve|mandibular nerve|inferior alveolar|lingual nerve|mental nerve/i;this.scene.traverse(i=>{if(!i.isMesh)return;let r=(i.userData?.canonicalName||i.name||"").replace(/_/g," "),a=yr(r),o=i.userData?.system;o==="skeletal"||o==="joints"?this.toothNormToFdi.has(a)?(this.dentalMeshes.add(i),a.includes("lower")&&this.dentalLowerMeshes.add(i),this.origPositions.has(i)||this.origPositions.set(i,i.position.clone())):e.has(a)?(this.dentalMeshes.add(i),this.dentalBoneGhostMeshes.add(i),a==="mandible"&&this.dentalLowerMeshes.add(i),this.origPositions.has(i)||this.origPositions.set(i,i.position.clone())):t.test(r)&&(this.dentalMeshes.add(i),this.origPositions.has(i)||this.origPositions.set(i,i.position.clone())):o==="nervous"&&n.test(r)&&!/nucleus/i.test(r)&&this.dentalNerveMeshes.add(i)})}_applyDentalVisuals(){if(this.mode!=="dental")return;let e=this.selectedToothFdi?this.toothByFdi.get(this.selectedToothFdi):null,t=e?yr(e.mesh):null,n=this.selectedTmjId?Yo.find(r=>r.id===this.selectedTmjId):null,i=this.showTrigeminal||this.selectedTmjId==="tmj_nerves";this.dentalMeshes.forEach(r=>{let a=this._getStudioMat(r);r.material=a;let o=(r.userData?.canonicalName||r.name||"").replace(/_/g," "),l=yr(o),c=this.origPositions.get(r);c&&(this.dentalLowerMeshes.has(r)&&this.mouthOpenAmount>.001?r.position.set(c.x,c.y-this.mouthOpenAmount*.032,c.z+this.mouthOpenAmount*.008):r.position.copy(c),r.updateMatrix(),r.updateMatrixWorld(!0));let u=this.toothNormToFdi.has(l),d=/temporomandibular|sphenomandibular|stylomandibular/i.test(o),h=u?16315886:d?3718648:14537406,f=0,g=0,_=1;t?l===t?(h=16096779,f=16096779,g=.45,_=1):u?_=.72:_=i?.16:.35:n?!n.isNerve&&n.matchRe.test(o)?(h=3718648,f=3718648,g=.42,_=1):n.isNerve?_=u?.45:.16:_=d?.65:.22:i&&this.dentalBoneGhostMeshes.has(r)&&(_=.18),a.color.setHex(h),a.emissive&&(a.emissive.setHex(f),a.emissiveIntensity=g),a.transparent=_<.99,a.opacity=_,a.depthWrite=_>=.99,a.needsUpdate=!0}),this.dentalNerveMeshes.forEach(r=>{let a=this._getStudioMat(r);r.material=a,a.color.setHex(16436245),a.emissive&&(a.emissive.setHex(16096779),a.emissiveIntensity=.48),a.transparent=!1,a.opacity=1,a.depthWrite=!0,a.needsUpdate=!0}),this.wakeRenderLoop(25)}selectTooth(e,t=!0){this.selectedToothFdi=e,this.selectedTmjId=null,this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel();let n=this.toothByFdi.get(e);if(t&&n){let i=n.quad===1||n.quad===4?-.14:.14,r=new I(0,1.545,.065);this.animateCameraTo(r,.24,r.clone().add(new I(i,.02,.22)))}n&&this.showToast(`Dente ${n.fdi} \xB7 ${n.name_it}`)}async selectTmjStructure(e,t=!0){let n=Yo.find(i=>i.id===e);n&&(n.isNerve&&(await this.ensureSystemLoaded("nervous"),this._indexDentalMeshes(),this.showTrigeminal=!0),this.selectedTmjId=e,this.selectedToothFdi=null,this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel(),t&&this._frameDental(n.isNerve?"lateral":"tmj"),this.showToast(n.name_it))}_frameDental(e="front"){let t=new I(0,1.55,.045),n;e==="tmj"?n=new I(.24,.03,.08):e==="lateral"?n=new I(.26,.01,.14):n=new I(.06,.02,.28),this.animateCameraTo(t,n.length(),t.clone().add(n))}renderDentalPanel(){let e=document.getElementById("dental-studio-panel");if(!e)return;e.querySelectorAll(".dental-tab-btn").forEach(i=>{i.classList.toggle("active",i.getAttribute("data-dental-tab")===this.dentalTab)}),document.getElementById("btn-dental-nerves")?.classList.toggle("active",this.showTrigeminal);let t=document.getElementById("dental-detail-card"),n=document.getElementById("dental-body-container");if(!(!t||!n)){if(this.selectedToothFdi){let i=this.toothByFdi.get(this.selectedToothFdi);t.innerHTML=`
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
      `,zn(t.querySelector("#dental-wiki-box"),{nameIt:i.name_it.replace(/\s+(Dx|Sx)$/i,""),nameLa:i.name_la,nameEn:i.mesh,contextHint:"dente odontoiatria anatomia"}),t.querySelector("#dental-clear-sel")?.addEventListener("click",()=>{this.selectedToothFdi=null,this._applyDentalVisuals(),this.renderDentalPanel()})}else if(this.selectedTmjId){let i=Yo.find(r=>r.id===this.selectedTmjId);t.innerHTML=`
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
      `,zn(t.querySelector("#dental-wiki-box"),{nameIt:i.name_it,nameLa:i.name_la,nameEn:i.name_la,contextHint:"temporomandibolare anatomia"}),t.querySelector("#dental-clear-sel")?.addEventListener("click",()=>{this.selectedTmjId=null,this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel()})}else t.innerHTML=`
        <div class="skull-welcome-title">Odontogramma FDI &amp; Trigemino</div>
        <p class="skull-detail-desc">
          Seleziona un <strong>dente sull'odontogramma FDI</strong> (o direttamente sul 3D) per vedere radici, innervazione e rapporti anatomici. Attiva <strong>Trigemino V2/V3</strong> in basso per vedere il decorso del nervo alveolare inferiore nella mandibola.
        </p>
      `;if(this.dentalTab==="teeth"){let i=$o.filter(o=>o.arch==="upper"),r=$o.filter(o=>o.arch==="lower"),a=o=>o.map(l=>`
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
          ${$o.map(o=>`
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
          ${Yo.map(i=>`
            <button class="skull-list-item ${this.selectedTmjId===i.id?"active":""}" data-tmj-id="${i.id}">
              <div class="skull-item-top">
                <span class="skull-item-title">${i.name_it}</span>
                <span class="skull-type-pill">${i.isNerve?"V2/V3":"ATM"}</span>
              </div>
              <div class="skull-item-sub">${i.name_la}</div>
            </button>
          `).join("")}
        </div>
      `,n.querySelectorAll("[data-tmj-id]").forEach(i=>{i.addEventListener("click",()=>this.selectTmjStructure(i.getAttribute("data-tmj-id")))})}}_indexCurrentJointMeshes(){this.jointBoneMeshes.clear(),this.jointCapsuleMeshes.clear(),this.jointLigamentMeshes.clear(),this.jointMuscleMeshes.clear();let e=Ia[this.currentJointId];if(!e)return;let t=new Set(e.boneNames.map(yr));this.scene.traverse(n=>{if(!n.isMesh)return;let i=(n.userData?.canonicalName||n.name||"").replace(/_/g," "),r=yr(i),a=n.userData?.system;a==="skeletal"&&t.has(r)?this.jointBoneMeshes.add(n):a==="joints"?e.capsuleRe.test(i)?this.jointCapsuleMeshes.add(n):e.ligamentRe.test(i)&&this.jointLigamentMeshes.add(n):a==="muscular"&&!n.userData?.isFascia&&!n.userData?.isOriginInsertion&&!/bursa/i.test(i)&&e.muscleRe.test(i)&&this.jointMuscleMeshes.add(n)})}_applyJointVisuals(){if(this.mode!=="joints")return;let e=Ia[this.currentJointId],t=this.selectedJointPartId?e.parts.find(n=>n.id===this.selectedJointPartId):null;this.jointBoneMeshes.forEach(n=>{let i=this._getStudioMat(n);n.material=i,i.color.setHex(14998214),i.emissive&&(i.emissiveIntensity=0);let r=t?.32:.92;i.transparent=r<.99,i.opacity=r,i.depthWrite=r>=.99,i.needsUpdate=!0}),this.jointCapsuleMeshes.forEach(n=>{let i=this._getStudioMat(n);n.material=i,i.color.setHex(9741240),i.emissive&&(i.emissiveIntensity=0),i.transparent=!0,i.opacity=.28,i.depthWrite=!1,i.needsUpdate=!0}),this.jointLigamentMeshes.forEach(n=>{let i=this._getStudioMat(n);n.material=i;let r=(n.userData?.canonicalName||n.name||"").replace(/_/g," "),a=e.parts.find(o=>o.matchRe.test(r));if(t){let o=t.matchRe.test(r);i.color.setHex(o?new _e(t.color).getHex():6583435),i.emissive&&(i.emissive.setHex(o?new _e(t.color).getHex():0),i.emissiveIntensity=o?.45:0),i.transparent=!o,i.opacity=o?1:.2,i.depthWrite=o}else{let o=a?new _e(a.color).getHex():8246268;i.color.setHex(o),i.emissive&&(i.emissive.setHex(o),i.emissiveIntensity=.14),i.transparent=!1,i.opacity=1,i.depthWrite=!0}i.needsUpdate=!0}),this.jointMuscleMeshes.forEach(n=>{let i=this._getStudioMat(n);n.material=i,i.color.setHex(14242639),i.emissive&&(i.emissiveIntensity=0),i.transparent=!0,i.opacity=.45,i.depthWrite=!1,i.needsUpdate=!0}),this.wakeRenderLoop(25)}selectJointPart(e){this.selectedJointPartId=this.selectedJointPartId===e?null:e,this._applyJointVisuals(),this.renderJointsPanel()}_frameCurrentJoint(){let e=Ia[this.currentJointId],t=new He,n=!1;(this.jointLigamentMeshes.size>0?this.jointLigamentMeshes:this.jointBoneMeshes).forEach(o=>{if(o.updateMatrixWorld(!0),o.geometry){o.geometry.boundingBox||o.geometry.computeBoundingBox();let l=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);n?t.union(l):(t.copy(l),n=!0)}});let r=new I(0,.9,0);n&&t.getCenter(r);let a=new I(...e.cameraOffset||[-.3,.08,.34]);this.animateCameraTo(r,a.length(),r.clone().add(a))}renderJointsPanel(){let e=Ia[this.currentJointId];if(!e)return;document.querySelectorAll(".joint-switch-btn").forEach(r=>{r.classList.toggle("active",r.getAttribute("data-joint-id")===this.currentJointId)}),document.getElementById("btn-joint-capsule")?.classList.toggle("active",this.hideCapsule),document.getElementById("btn-joint-muscles")?.classList.toggle("active",this.showJointMuscles);let t=document.getElementById("joints-detail-card"),n=document.getElementById("joints-list-container");if(!t||!n)return;let i=this.selectedJointPartId?e.parts.find(r=>r.id===this.selectedJointPartId):null;i?(t.innerHTML=`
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
      `,zn(t.querySelector("#joint-wiki-box"),{nameIt:i.name_it.replace(/\s*\([^)]*\)/g,""),nameLa:i.name_la,nameEn:i.name_la,contextHint:"articolazione legamento anatomia"}),t.querySelector("#joint-clear-sel")?.addEventListener("click",()=>{this.selectedJointPartId=null,this._applyJointVisuals(),this.renderJointsPanel()})):(t.innerHTML=`
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${e.type}</span>
            <h3 class="skull-detail-title">${e.name_it}</h3>
            <div class="skull-detail-latin">${e.name_la}</div>
          </div>
        </div>
        <p class="skull-detail-desc">${e.summary}</p>
        <div class="wiki-source-card compact" id="joint-wiki-box"></div>
      `,zn(t.querySelector("#joint-wiki-box"),{nameIt:e.name_it.replace(/\s*\([^)]*\)/g,""),nameLa:e.name_la,nameEn:e.name_la,contextHint:"articolazione anatomia"})),n.innerHTML=`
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
    `,n.querySelectorAll("[data-jpart]").forEach(r=>{r.addEventListener("click",()=>this.selectJointPart(r.getAttribute("data-jpart")))})}initUI(){if(this._uiBound)return;this._uiBound=!0,document.getElementById("mode-btn-dental")?.addEventListener("click",()=>this.enterDental()),document.getElementById("mode-btn-joints")?.addEventListener("click",()=>this.enterJoints()),document.getElementById("btn-exit-dental-panel")?.addEventListener("click",()=>this.exit()),document.getElementById("btn-exit-joints-panel")?.addEventListener("click",()=>this.exit()),document.getElementById("btn-drawer-dental-studio")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),this.enterDental()}),document.getElementById("btn-drawer-joints-studio")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),this.enterJoints()}),document.querySelectorAll(".dental-tab-btn").forEach(n=>{n.addEventListener("click",()=>{this.dentalTab=n.getAttribute("data-dental-tab"),this.renderDentalPanel()})}),document.getElementById("btn-dental-nerves")?.addEventListener("click",async()=>{await this.ensureSystemLoaded("nervous"),this._indexDentalMeshes(),this.showTrigeminal=!this.showTrigeminal,this._applyDentalVisuals(),this.syncSceneVisibility(),this.renderDentalPanel(),this.showToast(this.showTrigeminal?"Trigemino V2/V3 & Nervo Alveolare Inf. visibili":"Trigemino nascosto")});let e=document.getElementById("dental-open-slider"),t=document.getElementById("dental-open-val");e?.addEventListener("input",n=>{let i=parseInt(n.target.value,10)||0;t&&(t.textContent=`${i}%`),this.mouthOpenAmount=i/100,this._applyDentalVisuals()}),document.getElementById("btn-dental-view-front")?.addEventListener("click",()=>this._frameDental("front")),document.getElementById("btn-dental-view-tmj")?.addEventListener("click",()=>this._frameDental("tmj")),document.querySelectorAll(".joint-switch-btn").forEach(n=>{n.addEventListener("click",()=>{let i=n.getAttribute("data-joint-id");this.enterJoints(i)})}),document.getElementById("btn-joint-capsule")?.addEventListener("click",()=>{this.hideCapsule=!this.hideCapsule,this.syncSceneVisibility(),this.renderJointsPanel(),this.showToast(this.hideCapsule?"Capsula aperta \u2014 legamenti interni in evidenza":"Capsula articolare visibile")}),document.getElementById("btn-joint-muscles")?.addEventListener("click",async()=>{this.showJointMuscles||(await this.ensureSystemLoaded("muscular"),this._indexCurrentJointMeshes()),this.showJointMuscles=!this.showJointMuscles,this._applyJointVisuals(),this.syncSceneVisibility(),this.renderJointsPanel(),this.showToast(this.showJointMuscles?"Muscoli motori sovrapposti":"Muscoli motori nascosti")})}}});var aw=h_(()=>{It();Fg();qg();_y();My();Ey();Vu();var Pe=null,Pt=null,_r=new Set,Ra=new Set;Tt.prototype.computeBoundsTree=ry;Tt.prototype.disposeBoundsTree=ay;_t.prototype.raycast=sy;window.onerror=function(s,e,t,n,i){let r=document.getElementById("loading-status");r&&(r.innerHTML=`<span style="color:#ff453a; font-weight:bold;">Errore: ${s} (riga ${t})</span>`),console.error("Window error:",s,e,t,n,i)};window.addEventListener("unhandledrejection",function(s){let e=document.getElementById("loading-status");e&&(e.innerHTML=`<span style="color:#ff453a; font-weight:bold;">Errore Promise: ${s.reason}</span>`),console.error("Unhandled Promise rejection:",s.reason)});var N={structures:{},originsInsertions:{},structuresRegistry:new Map,structureLookup:new Map,meshToStructure:new Map,meshOriginalMaterials:new Map,meshSharedBaseMaterial:new Map,selectedMeshClones:new Map,activeRaycastMeshes:[],fasciaMeshes:[],originInsertionMeshes:[],lymphaticMeshes:[],hiddenMeshes:new Set,organRegistry:[],meshToOrgan:new Map,structureToOrgan:new Map,isolatedOrgan:null,isolatedOrganMeshes:null,isolatedOverlays:{cardiovascular:!1,nervous:!1,lymphatic:!1,skeletal:!1,muscular:!1},isMuscleOIMode:!1,targetMuscleStruct:null,targetMuscleMeshes:null,currentOriginObjNames:null,currentInsertionObjNames:null,hoveredMesh:null,systemStates:{skeletal:"100%",muscular:"100%",cardiovascular:"100%",nervous:"100%",visceral:"100%"},showFascia:!1,showOriginsInsertions:!1,showLymphatic:!1,isIsolated:!1,isStructureGhost:!1,selectedMesh:null,selectedStructure:null,isolatedStructure:null,currentLayer:6,toggles:{fascia:!1,originsInsertions:!1,lymphatic:!1},activeTool:"pointer",isGhostMode:!1,originInsertionViewActive:!1,currentRegion:"all",currentLanguage:localStorage.getItem("vesalio_language")||"it",historyStack:[],activeLandmarkSubpart:null,activeLandmarkCoord:null,landmarkPointer:null,systems:{skeletal:{label:"Scheletrico",color:"#dfcfb3",visible:!0,opacity:1,file:"models/skeletal.glb"},joints:{label:"Articolazioni",color:"#8fbddb",visible:!0,opacity:.95,file:"models/joints.glb"},muscular:{label:"Muscolare",color:"#a83333",visible:!0,opacity:1,file:"models/muscular.glb"},fascia:{label:"Fasce & Aponeurosi",color:"#b0c4de",visible:!1,opacity:.85,virtual:!0},insertions:{label:"Origini / Inserzioni",color:"#ff3b30",visible:!1,opacity:1,file:"models/insertions.glb"},cardiovascular:{label:"Circolatorio",color:"#dc2626",visible:!0,opacity:1,file:"models/cardiovascular.glb"},lymphatic:{label:"Linfatico",color:"#10b981",visible:!1,opacity:1,file:"models/lymphatic.glb"},nervous:{label:"Nervoso",color:"#f59e0b",visible:!0,opacity:1,file:"models/nervous.glb"},visceral:{label:"Viscerale / Organi",color:"#9333ea",visible:!0,opacity:1,file:"models/visceral.glb"}}},q=N,jo=[{id:"organ_heart",name_it:"Cuore",name_la:"Cor",icon:"\u{1FAC0}",system:"cardiovascular",match:(s,e)=>{let t=s.toLowerCase();return e==="cardiovascular"&&(t.includes("atrium")||t.includes("ventricle")||t.includes("papillary muscle")||t.includes("coronary")||t.includes("leaflet")||t.includes("heart")||t.includes("sinus"))&&!t.includes("cerebr")&&!t.includes("third")&&!t.includes("fourth")&&!t.includes("lateral ventricle")}},{id:"organ_brain",name_it:"Encefalo / Cervello",name_la:"Encephalon",icon:"\u{1F9E0}",system:"nervous",match:(s,e)=>{let t=s.toLowerCase();return e==="nervous"&&(t.includes("cerebr")||t.includes("cerebel")||t.includes("thalamus")||t.includes("hypothalamus")||t.includes("midbrain")||t.includes("pons")||t.includes("medulla oblongata")||t.includes("hippocamp")||t.includes("corpus callosum")||t.includes("falx cerebri")||t.includes("tentorium"))&&!t.includes("artery")&&!t.includes("vein")}},{id:"organ_liver",name_it:"Fegato",name_la:"Hepar",icon:"\u{1FAB5}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return e==="visceral"&&(t.includes("liver")||t.includes("segment of liver"))&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("nerve")}},{id:"organ_stomach",name_it:"Stomaco",name_la:"Gaster",icon:"\u{1F963}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return e==="visceral"&&(t.includes("stomach")||t.includes("gastric"))&&!t.includes("digastric")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("nerve")}},{id:"organ_kidney_l",name_it:"Rene Sinistro",name_la:"Ren sinister",icon:"\u{1FAD8}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return(t.includes("kidney.l")||t.includes("renal pelvis.l")||t.includes("intrarenal arteries of left")||t.includes("intrarenal veins of left"))&&!t.includes("suprarenal")}},{id:"organ_kidney_r",name_it:"Rene Destro",name_la:"Ren dexter",icon:"\u{1FAD8}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return(t.includes("kidney.r")||t.includes("renal pelvis.r")||t.includes("intrarenal arteries of right")||t.includes("intrarenal veins of right"))&&!t.includes("suprarenal")}},{id:"organ_lung_l",name_it:"Polmone Sinistro",name_la:"Pulmo sinister",icon:"\u{1FAC1}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return e==="visceral"&&(t.includes("left lung")||t.endsWith(".l"))&&t.includes("lung")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("lymph")&&!t.includes("node")}},{id:"organ_lung_r",name_it:"Polmone Destro",name_la:"Pulmo dexter",icon:"\u{1FAC1}",system:"visceral",match:(s,e)=>{let t=s.toLowerCase();return e==="visceral"&&(t.includes("right lung")||t.endsWith(".r"))&&t.includes("lung")&&!t.includes("artery")&&!t.includes("vein")&&!t.includes("lymph")&&!t.includes("node")}},{id:"organ_eyeball_l",name_it:"Bulbo Oculare Sinistro",name_la:"Bulbus oculi sinister",icon:"\u{1F441}\uFE0F",system:"nervous",match:(s,e)=>{let t=s.toLowerCase();return t.includes("eyeball.l")||t.includes("eyeball (left")}},{id:"organ_eyeball_r",name_it:"Bulbo Oculare Destro",name_la:"Bulbus oculi dexter",icon:"\u{1F441}\uFE0F",system:"nervous",match:(s,e)=>{let t=s.toLowerCase();return t.includes("eyeball.r")||t.includes("eyeball (right")}}];function cT(){N.organRegistry=jo,jo.forEach(s=>{s.meshes=[]}),wt.traverse(s=>{if(!s.isMesh)return;let e=s.userData?.system;for(let t of jo)if(t.match(s.name,e)){t.meshes.push(s),N.meshToOrgan.set(s,t);let n=N.meshToStructure.get(s);n&&N.structureToOrgan.set(n,t);break}}),console.log(`[Vesalio Organs] Inizializzati ${jo.length} organi complessi.`),jo.forEach(s=>{s.meshes.length>0&&console.log(`   - ${s.name_it}: ${s.meshes.length} mesh`)})}function Ty(s){if(!s)return;q.isIsolated=!0,q.isolatedOrgan=s,q.isolatedOrganMeshes=new Set(s.meshes);let e=document.getElementById("btn-action-isolate");e&&(e.classList.add("active"),e.style.backgroundColor=Ws[s.system]||"#3B82F6",e.style.color="#FFFFFF");let t=document.getElementById("btn-isolate-whole-organ"),n=document.getElementById("btn-isolate-subpart");t&&t.classList.add("active"),n&&n.classList.remove("active");let i=document.getElementById("isolated-overlays-box");i&&(i.style.display="block");let r=new He;s.meshes.forEach(c=>{if(c.geometry){c.geometry.boundingBox||c.geometry.computeBoundingBox();let u=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld);r.union(u)}});let a=new I;r.getCenter(a);let o=new I;r.getSize(o);let l=Math.max(o.x,o.y,o.z,.25);Ot(),bt(35),us(a,l*2.2),Oe(`Isolato: ${s.name_it} (Intero Organo - ${s.meshes.length} parti)`)}function wy(s){if(!s)return;q.isIsolated=!0,q.isolatedOrgan=null,q.isolatedOrganMeshes=null;let e=document.getElementById("btn-action-isolate");if(e){e.classList.add("active");let r=s.system||"skeletal";e.style.backgroundColor=Ws[r]||"#3B82F6",e.style.color="#FFFFFF"}let t=document.getElementById("btn-isolate-whole-organ"),n=document.getElementById("btn-isolate-subpart");t&&t.classList.remove("active"),n&&n.classList.add("active");let i=document.getElementById("isolated-overlays-box");i&&(i.style.display="block"),Ot(),bt(35),br(),Oe(`Isolata singola parte: ${s.meta?.name_it||s.id}`)}function uT(){let s=document.getElementById("isolated-overlays-box");s&&s.querySelectorAll(".overlay-sys-pill").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault();let n=e.getAttribute("data-overlay");N.isolatedOverlays[n]=!N.isolatedOverlays[n],e.classList.toggle("active",N.isolatedOverlays[n]),bt(25),Ot(),Oe(N.isolatedOverlays[n]?`Sovrapposizione attiva: ${N.systems[n]?.label||n}`:`Sovrapposizione rimossa: ${N.systems[n]?.label||n}`)})})}var ky={6:{name:"Tutto",desc:"Anatomia Completa"},5:{name:"Senza Fasce",desc:"Tutti i muscoli & scheletro"},4:{name:"Muscoli Interm./Prof.",desc:"Superficiali rimossi"},3:{name:"Solo Profondi",desc:"Muscoli juxta-scheletrici"},2:{name:"Apparato Locomotore",desc:"Scheletro & articolazioni"},1:{name:"Solo Ossa",desc:"Osteologia pura"}};function dT(s,e){let t=((s||"")+" "+(e||"")).toLowerCase(),n=["pectoralis major","pettorale maggiore","deltoid","deltoide","trapezius","trapezio","latissimus","gran dorsale","gluteus maximus","grande gluteo","rectus abdominis","retto dell'addome","external abdominal oblique","obliquo esterno","gastrocnemius","gastrocnemio","sternocleidomastoid","sternocleidomastoideo","platysma","platisma","biceps brachii","bicipite brachiale","sartorius","sartorio","rectus femoris","retto femorale","gracilis","gracile","tibialis anterior","tibiale anteriore","brachioradialis","brachioradiale"],i=["transversus","trasverso","intercostal","multifid","multifido","rotator","rotatori","subclavius","succlavio","gluteus minimus","piccolo gluteo","piriformis","piriforme","obturator","otturatore","gemellus","gemello","quadratus femoris","quadrato del femore","quadratus lumborum","quadrato dei lombi","vastus intermedius","vasto intermedio","iliacus","iliaco","psoas","pronator quadratus","pronatore quadrato","supinator","supinatore","tibialis posterior","tibiale posteriore","popliteus","popliteo","levator ani","elevatore dell'ano","coccygeus","coccigeo"];for(let r of n)if(t.includes(r))return"superficial";for(let r of i)if(t.includes(r))return"deep";return"intermediate"}function hT(s,e,t=null,n=""){let i=[s.name||"",e||"",s.parent&&s.parent.name||"",s.material&&s.material.name||"",t&&t.name_it||"",t&&t.name_la||"",t&&t.name_en||"",t&&t.category||"",t&&t.region||"",t&&t.system||"",n||""].join(" ").toLowerCase(),r=/(?:origin|insertion|origine|inserzione|origini|inserzioni|\.or\b|\.ol\b|\.ir\b|\.il\b|\.er\b|\.el\b)/i.test(i)||n==="insertions"||t&&t.system==="insertions",a=!1;r||i.includes("tensor_fasciae_latae")||i.includes("tensore della fascia lata")||(a=/(?:fascia|aponeurosis|aponeurosi|retinaculum|retinacolo|septum|setto|vagina|guaina)/i.test(i));let o=!1;!r&&!a&&(o=/(?:lymph|linf|linfonod|thoracic duct|dotto toracico|cisterna|spleen|milza|thymus|timo|tonsil|tonsilla)/i.test(i)||n==="lymphatic"||t&&t.system==="lymphatic");let l="visceral";return n==="skeletal"||n==="joints"?l="skeletal":n==="muscular"?l="muscular":n==="cardiovascular"?l="cardiovascular":n==="nervous"?l="nervous":n==="visceral"?l="visceral":n==="insertions"?l="skeletal":n==="lymphatic"?l="cardiovascular":i.includes("bone")||i.includes("osso")||i.includes("skelet")||i.includes("joint")?l="skeletal":i.includes("muscl")||i.includes("muscol")?l="muscular":i.includes("arter")||i.includes("vein")||i.includes("cardio")||i.includes("heart")?l="cardiovascular":(i.includes("nerv")||i.includes("brain"))&&(l="nervous"),{isOriginInsertion:r,isFascia:a,isLymphatic:o,system:l}}function fT(){let s=document.createElement("canvas");s.width=512,s.height=512;let e=s.getContext("2d");e.fillStyle="#ded0b6",e.fillRect(0,0,512,512);let t=e.getImageData(0,0,512,512),n=t.data;for(let r=0;r<n.length;r+=4){let a=(Math.random()-.5)*18;n[r]=Math.min(255,Math.max(0,n[r]+a)),n[r+1]=Math.min(255,Math.max(0,n[r+1]+a)),n[r+2]=Math.min(255,Math.max(0,n[r+2]+a*.7))}e.putImageData(t,0,0);let i=new Es(s);return i.wrapS=Wn,i.wrapT=Wn,i.repeat.set(6,6),i}function pT(){let s=document.createElement("canvas");s.width=512,s.height=512;let e=s.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=e.getImageData(0,0,512,512),n=t.data;for(let r=0;r<n.length;r+=4){let a=128+(Math.random()-.5)*38;n[r]=a,n[r+1]=a,n[r+2]=a}e.putImageData(t,0,0);let i=new Es(s);return i.wrapS=Wn,i.wrapT=Wn,i.repeat.set(6,6),i}var mT=fT(),gT=pT(),Zn=document.getElementById("canvas3d"),wt=new Ya;wt.background=null;var Rt=new Yt(38,window.innerWidth/window.innerHeight,.05,50);Rt.position.set(0,1.2,2.5);var un=new nu({canvas:Zn,antialias:!0,powerPreference:"high-performance",stencil:!0,preserveDrawingBuffer:!1});un.setClearColor(1118484,1);un.setSize(window.innerWidth,window.innerHeight);un.shadowMap.enabled=!1;un.toneMapping=xo;un.toneMappingExposure=1;var Zt=new au(Rt,un.domElement);Zt.enableDamping=!0;Zt.dampingFactor=.06;Zt.rotateSpeed=.8;Zt.panSpeed=.8;Zt.target.set(0,1.1,0);Zt.touches={ONE:gi.ROTATE,TWO:gi.DOLLY_PAN};Zt.minDistance=.1;Zt.maxDistance=10;var Ca=!1,Pa=null,zy=()=>Math.min(window.devicePixelRatio,1.5);un.setPixelRatio(zy());Zt.addEventListener("start",()=>{Ca=!0,bt(30),Pa&&(clearTimeout(Pa),Pa=null),un.setPixelRatio(1)});Zt.addEventListener("change",()=>{bt(15),un.getPixelRatio()!==1&&un.setPixelRatio(1)});Zt.addEventListener("end",()=>{Ca=!1,bt(25),Pa&&clearTimeout(Pa),Pa=setTimeout(()=>{un.setPixelRatio(zy()),bt(10)},120)});var yT=new po(16777215,.45);wt.add(yT);var Vy=new lo(14542316,2369583,.65);Vy.position.set(0,6,0);wt.add(Vy);var _p=new mi(16775148,1.25);_p.position.set(2,4.5,3.2);_p.castShadow=!1;wt.add(_p);var xp=new mi(8692415,.4);xp.position.set(-3,1.5,1.8);xp.castShadow=!1;wt.add(xp);var vp=new mi(16777215,.7);vp.position.set(0,2.8,-3.5);vp.castShadow=!1;wt.add(vp);var bp=new mi(3489096,.25);bp.position.set(0,-3,1);bp.castShadow=!1;wt.add(bp);var Hy=new mi(16777215,.28);Hy.castShadow=!1;Rt.add(Hy);wt.add(Rt);var Pn={};for(let s in N.systems)if(!N.systems[s].virtual){let e=new Tn;e.name=s,wt.add(e),Pn[s]=e}var Kn=new go;Kn.firstHitOnly=!0;var ls=new be,ki={uLandmarkCenter:{value:new I(0,0,0)},uLandmarkRadius:{value:.035},uLandmarkZoneColor:{value:new _e(9133302)},uLandmarkIntensity:{value:0}};function _T(s){s.onBeforeCompile=e=>{e.uniforms.uLandmarkCenter=ki.uLandmarkCenter,e.uniforms.uLandmarkRadius=ki.uLandmarkRadius,e.uniforms.uLandmarkZoneColor=ki.uLandmarkZoneColor,e.uniforms.uLandmarkIntensity=ki.uLandmarkIntensity,e.vertexShader=`varying vec3 vWorldPosition;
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
       }`)}}function sd(s,e=""){if(!s){ki.uLandmarkIntensity.value=0;return}ki.uLandmarkCenter.value.copy(s);let t=(e||"").toLowerCase();t.includes("trochanter")||t.includes("fossa")||t.includes("sulcus")||t.includes("crest")||t.includes("line")||t.includes("head")||t.includes("condyle")?ki.uLandmarkRadius.value=.055:t.includes("foramen")||t.includes("spine")||t.includes("tubercle")||t.includes("canal")?ki.uLandmarkRadius.value=.02:ki.uLandmarkRadius.value=.035,ki.uLandmarkIntensity.value=.85}var mn={skeletal:new Dt({color:14602422,roughness:.65,metalness:0,map:mT,bumpMap:gT,bumpScale:.003,transparent:!1,opacity:1,depthWrite:!0}),cartilage:new Dt({color:14870508,roughness:.32,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),suture:new Dt({color:10127210,roughness:.85,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),teeth:new Dt({color:16052970,roughness:.22,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),joints:new Dt({color:14080734,roughness:.45,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),muscular:new Dt({color:11023155,roughness:.58,metalness:.02,transparent:!1,opacity:1,depthWrite:!0}),cardiovascular_artery:new Dt({color:14427686,roughness:.42,metalness:.06,transparent:!1,opacity:1,depthWrite:!0}),cardiovascular_vein:new Dt({color:2450411,roughness:.42,metalness:.06,transparent:!1,opacity:1,depthWrite:!0}),nervous:new Dt({color:16096779,roughness:.52,metalness:0,transparent:!1,opacity:1,depthWrite:!0}),visceral:new Dt({color:9647082,roughness:.52,metalness:.03,transparent:!1,opacity:1,depthWrite:!0}),lymphatic:new Dt({color:1096065,roughness:.52,metalness:.02,transparent:!1,opacity:1,depthWrite:!0}),fascia:new Dt({color:12898781,roughness:.55,metalness:.02,transparent:!0,opacity:.85,depthWrite:!1}),insertion_origin:new Dt({color:16726832,roughness:.35,metalness:.05,emissive:8912896,emissiveIntensity:.55,transparent:!1,opacity:1,depthWrite:!0}),insertion_ending:new Dt({color:689407,roughness:.35,metalness:.05,emissive:17578,emissiveIntensity:.55,transparent:!1,opacity:1,depthWrite:!0})};_T(mn.skeletal);function Oe(s,e=2500){let t=document.getElementById("toast");t&&(t.textContent=s,t.classList.add("show"),clearTimeout(t._timeout),t._timeout=setTimeout(()=>{t.classList.remove("show")},e))}var xT=new ou;async function vT(){if(TT(),Xu(5,"Caricamento database anatomico..."),window.STRUCTURES_DATA&&(N.structures=window.STRUCTURES_DATA),window.ORIGINS_INSERTIONS_DATA&&(N.originsInsertions=window.ORIGINS_INSERTIONS_DATA),Object.keys(N.structures).length===0)try{let[n,i]=await Promise.all([fetch("data/structures.json"),fetch("data/origins_insertions.json")]);N.structures=await n.json(),N.originsInsertions=await i.json()}catch(n){console.warn("Avviso fallback fetch database:",n)}for(let n in N.structures){let i=N.structures[n];ai(n,n),i.name_it&&ai(i.name_it,n),i.name_la&&ai(i.name_la,n),i.name_en&&ai(i.name_en,n);let r=n.replace(/\.[a-z]$/i,"").replace(/_/g," ").toLowerCase();ai(r,n)}console.log(`Database caricato: ${Object.keys(N.structures).length} strutture.`),JT(),Pe=new Gu({scene:wt,camera:Rt,controls:Zt,state:N,animateCameraTo:us,syncSceneVisibility:Ot,wakeRenderLoop:bt,showToast:Oe,openFullAnastasi:n=>xr(n),deselectObject:cs,ensureSystemLoaded:Na}),Pe.initUI(),Pt=new Wu({scene:wt,camera:Rt,controls:Zt,state:N,animateCameraTo:us,syncSceneVisibility:Ot,wakeRenderLoop:bt,showToast:Oe,deselectObject:cs,ensureSystemLoaded:Na,exitSkullStudio:()=>Pe?.exit()}),Pt.initUI(),document.getElementById("mode-btn-body")?.addEventListener("click",()=>Pt?.exit()),document.getElementById("mode-btn-skull")?.addEventListener("click",()=>{Pt?.active&&Pt.exit()});let s=["skeletal","joints"],e=["muscular","visceral","cardiovascular","nervous"];e.forEach(n=>{let i=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${n}"]`);if(i){i.classList.add("loading-sys");let r=i.querySelector(".dock-state-badge");r&&(r.textContent="...")}});for(let n=0;n<s.length;n++){let i=s[n],r=N.systems[i],a=12+Math.round(n/s.length*80);Xu(a,`Caricamento ${r.label}...`);try{Ra.add(i),await Gy(i,r.file,(o,l)=>{if(l>0){let c=o/l,u=80/s.length,d=12+Math.round(n*u+c*u);Xu(Math.min(d,96),`Caricamento ${r.label} (${Math.round(c*100)}%)...`)}}),_r.add(i)}catch(o){console.warn(`Avviso caricamento sistema ${r.label}:`,o)}finally{Ra.delete(i)}}UT(),Pe.indexSkullMeshes(),ST(),CT(),OT(),Vi(null),Xu(100,"Vesalio Studio Pronto!"),setTimeout(()=>{let n=document.getElementById("loading-overlay");n&&(n.style.opacity="0",setTimeout(()=>{n.style.display="none",tw()},400))},220),Ot(),ud("anterior");let t=new URLSearchParams(window.location.search).get("mode");t==="skull"?Pe?.enter():t==="dental"?Pt?.enterDental():t==="joints"&&Pt?.enterJoints(),iw(),bT(e)}async function Na(s){if(_r.has(s)||Ra.has(s))return;let e=N.systems[s];if(!e||!e.file)return;Ra.add(s);let t=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${s}"]`);if(t){t.classList.add("loading-sys");let n=t.querySelector(".dock-state-badge");n&&(n.textContent="...")}try{await Gy(s,e.file),_r.add(s),cT(),Ot(),ad()}catch(n){console.warn(`Errore caricamento differito ${s}:`,n)}finally{if(Ra.delete(s),t){t.classList.remove("loading-sys");let n=t.querySelector(".dock-state-badge");if(n){let i=q.systemStates[s]||"100%";n.textContent=i==="100%"?"ON":i}}}}async function bT(s){for(let e of s)await Na(e);console.log("[Vesalio] Tutti i sistemi anatomici principali pronti.")}function ai(s,e){if(!s)return;let t=s.trim().toLowerCase();t.length>0&&!N.structureLookup.has(t)&&N.structureLookup.set(t,e)}function ST(){let s=[];for(let e in N.systems){if(N.systems[e].virtual||!N.systems[e].visible||e==="insertions"&&!N.originInsertionViewActive)continue;let t=Pn[e];!t||!t.visible||t.traverse(n=>{n.isMesh&&n.visible&&(!n.material||!n.material.transparent||n.material.opacity>.05)&&(!n.name||!n.name.includes("Pointer")&&!n.name.includes("Leader")&&!n.name.includes("Helper"))&&s.push(n)})}N.activeRaycastMeshes=s}function Xu(s,e){let t=document.getElementById("progress-bar-fill"),n=document.getElementById("loading-status");t&&(t.style.width=`${s}%`),n&&(n.textContent=e)}function Gy(s,e,t){return new Promise(n=>{xT.load(e,i=>{let r=Pn[s];i.scene.traverse(a=>{if(a.isMesh){a.userData.system=s,a.castShadow=!1,a.receiveShadow=!1,a.geometry&&!a.geometry.boundsTree&&a.geometry.computeBoundsTree(),a.matrixAutoUpdate=!1,a.updateMatrix();let o=a.name;a.parent&&a.parent!==i.scene&&!a.parent.isMesh?a.parent.userData&&a.parent.userData.name?o=a.parent.userData.name:a.parent.name&&a.parent.name.length>0&&(o=a.parent.name):a.userData&&a.userData.name&&(o=a.userData.name);let l=o.replace(/_/g," "),c=a.name.replace(/_/g," "),u=N.structures[o]||N.structures[a.name]||N.structures[l]||N.structures[c]||{name:l,name_it:l,name_la:l,system:s,region:s==="cardiovascular"?"Apparato Circolatorio":s==="lymphatic"?"Sistema Linfatico":"Corpo"};a.userData.canonicalName=o,a.userData.meta=u,s==="muscular"&&(a.userData.muscleLayer=dT(o,u.name_it));let d=hT(a,o,u,s);if(a.userData.isOriginInsertion=d.isOriginInsertion,a.userData.isFascia=d.isFascia,a.userData.isLymphatic=d.isLymphatic,a.userData.system=d.system,d.isFascia&&N.fasciaMeshes.push(a),d.isOriginInsertion&&N.originInsertionMeshes.push(a),d.isLymphatic&&N.lymphaticMeshes.push(a),a.visible=!1,a.material){let f=(a.material.name||"").toLowerCase(),g=mn[d.system]||mn.visceral;if(d.isFascia)g=mn.fascia;else if(d.isOriginInsertion){let _=o.toLowerCase();_.includes(".or")||_.includes(".ol")||_.includes("origin")||_.includes("origine")?g=mn.insertion_origin:g=mn.insertion_ending}else if(d.isLymphatic)g=mn.lymphatic;else if(d.system==="skeletal")f.includes("cartilage")||a.name.includes("_1")?g=mn.cartilage:f.includes("suture")?g=mn.suture:f.includes("teeth")?g=mn.teeth:s==="joints"?g=mn.joints:g=mn.skeletal;else if(d.system==="muscular")g=mn.muscular;else if(d.system==="cardiovascular"){let _=o.toLowerCase();_.includes("vein")||_.includes("vena")||_.includes(".v")||_.includes("jugular")?g=mn.cardiovascular_vein:g=mn.cardiovascular_artery}else d.system==="nervous"?g=mn.nervous:d.system==="visceral"&&(g=mn.visceral);a.material=g,N.meshSharedBaseMaterial.set(a,g),N.meshOriginalMaterials.set(a,{material:g,color:g.color?g.color.clone():new _e(16777215),opacity:g.opacity!==void 0?g.opacity:1,transparent:g.transparent||!1})}N.structuresRegistry.has(o)||N.structuresRegistry.set(o,{id:o,meta:u,system:d.isFascia?"fascia":d.isOriginInsertion?"insertions":d.isLymphatic?"lymphatic":d.system,meshes:[]});let h=N.structuresRegistry.get(o);h.meshes.push(a),N.meshToStructure.set(a,h),ai(o,o),ai(a.name,o),ai(o.replace(/_/g," "),o),ai(a.name.replace(/_/g," "),o),u.name_it&&ai(u.name_it,o),u.name_la&&ai(u.name_la,o),u.name_en&&ai(u.name_en,o)}}),r.add(i.scene),n()},i=>{t&&i.total>0&&t(i.loaded,i.total)},i=>{console.warn(`Errore caricamento ${e}:`,i),n()})})}function Ay(s){N.systems.fascia.visible=s,N.fasciaMeshes.forEach(n=>{n.visible=s});let e=document.getElementById("toggle-fascia");e&&(e.textContent=s?"\u{1F441}\uFE0F":"\u{1F576}\uFE0F",e.style.opacity=s?"1":"0.4");let t=document.getElementById("btn-toggle-fascia");t&&t.classList.toggle("active",s),Oe(s?"Fasce corporee visibili":"Fasce corporee nascoste")}function MT(s){N.systems.fascia.opacity=s,N.fasciaMeshes.forEach(e=>{e.material&&(e.material.transparent=s<.99,e.material.opacity=s)})}function tp(s){q.currentLayer=Math.max(1,Math.min(6,s)),N.currentLayer=q.currentLayer;let e=ky[q.currentLayer],t=document.getElementById("layer-step-num"),n=document.getElementById("layer-step-name");if(t&&(t.textContent=`Strato ${q.currentLayer}/6`),n&&(n.textContent=e.name),document.querySelectorAll(".layer-card").forEach(i=>{let r=parseInt(i.getAttribute("data-level"),10);i.classList.toggle("active",r===q.currentLayer)}),q.currentLayer<6){q.showFascia=!1,N.toggles.fascia=!1;let i=document.getElementById("btn-quick-toggle-fascia");if(i){i.classList.remove("active");let a=i.querySelector(".toggle-state");a&&(a.textContent="OFF")}let r=document.getElementById("btn-drawer-toggle-fascia");if(r){r.classList.remove("active");let a=r.querySelector(".toggle-status");a&&(a.textContent="Nascoste (OFF)")}}Ot(),Oe(`Dissezione: ${e.desc} (${q.currentLayer}/6)`)}function rd(s){if(!s)return;q.isMuscleOIMode=!0,q.targetMuscleStruct=s,q.targetMuscleMeshes=new Set(s.meshes),N.originInsertionViewActive=!0;let e=s.meta||{},t=s.id.replace(/\.[a-z]$/i,""),n=N.originsInsertions[s.id]||N.originsInsertions[t];if(!n){for(let r in N.originsInsertions)if(s.id.toLowerCase().startsWith(r.toLowerCase())||r.toLowerCase().startsWith(t.toLowerCase())){n=N.originsInsertions[r];break}}q.currentOriginObjNames=new Set(n?n.origins.map(r=>r.object):[]),q.currentInsertionObjNames=new Set(n?n.insertions.map(r=>r.object):[]);let i=document.getElementById("btn-exit-muscle-insertions");i&&(i.style.display="block"),Ot(),bt(35),ET(s,n),br(),Oe(`Isolato sull'apparato locomotore: ${e.name_it||s.id}. Origini (Rosso) e Inserzioni (Blu) attive!`,4e3)}function Wy(){q.isMuscleOIMode=!1,q.targetMuscleStruct=null,q.targetMuscleMeshes=null,q.currentOriginObjNames=null,q.currentInsertionObjNames=null,N.originInsertionViewActive=!1;let s=document.getElementById("btn-exit-muscle-insertions");s&&(s.style.display="none"),vr(),Ot(),bt(25),Oe("Ripristinata visualizzazione muscolare completa")}function ET(s,e){if(vr(),!e)return;let t=[],n=[],i=q.currentOriginObjNames||new Set,r=q.currentInsertionObjNames||new Set;wt.traverse(c=>{c.isMesh&&(i.has(c.name)&&t.push(c),r.has(c.name)&&n.push(c))});let a=document.getElementById("leader-callouts-container"),o=document.getElementById("landmarks-svg-overlay");function l(c,u,d){c.updateWorldMatrix(!0,!1),c.geometry.boundingBox||c.geometry.computeBoundingBox();let h=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld),f=new I;h.getCenter(f);let g=f.clone().add(new I(d?-.18:.18,.08,.05)),_=null,m=null;o&&(_=document.createElementNS("http://www.w3.org/2000/svg","path"),_.setAttribute("class","landmark-svg-path active"),_.setAttribute("stroke",d?"#EF4444":"#3B82F6"),o.appendChild(_),m=document.createElementNS("http://www.w3.org/2000/svg","circle"),m.setAttribute("class","landmark-svg-pin active"),m.setAttribute("r","4"),m.setAttribute("fill",d?"#EF4444":"#3B82F6"),o.appendChild(m));let p=null;a&&(p=document.createElement("div"),p.className=`leader-callout-pill active ${d?"origin-pill":"insertion-pill"}`,p.style.borderColor=d?"#EF4444":"#3B82F6",p.innerHTML=`<span>${d?"\u{1F534} Origine: ":"\u{1F535} Inserzione: "}${u}</span>`,a.appendChild(p)),Ba.push({P0:f,P1:g,svgPath:_,svgPin:m,pill:p,isRight:!d})}t.slice(0,2).forEach(c=>{let u=c.name.replace(/\.o[a-z0-9]*/i,"").replace(/_/g," ");l(c,u,!0)}),n.slice(0,2).forEach(c=>{let u=c.name.replace(/\.e[a-z0-9]*/i,"").replace(/_/g," ");l(c,u,!1)}),cd=!0,Zy()}function ad(){let s=document.getElementById("drawer-system-hierarchy");if(!s)return;let e=["skeletal","muscular","cardiovascular","visceral","nervous"],t="skeletal";for(let a of e)if(N.systems[a]?.visible){t=a;break}let n=N.systems[t]?.label||t,i=[];for(let[a,o]of N.structuresRegistry.entries())if(o.system===t&&!a.endsWith(".l")&&o.meshes&&o.meshes.length>0){let l=o.meta?.name_it||o.id.replace(/_/g," ");i.push({id:a,name_it:l,name_la:o.meta?.name_la||"",struct:o})}if(i.length===0){s.innerHTML=`<div class="hierarchy-placeholder">Nessuna struttura nel sistema ${n}.</div>`;return}i.sort((a,o)=>a.name_it.localeCompare(o.name_it));let r=i.slice(0,35);s.innerHTML=r.map(a=>`
    <div class="hierarchy-item" data-id="${a.id}">
      <span class="hierarchy-name">${a.name_it}</span>
      <span class="hierarchy-arrow">\u2794</span>
    </div>
  `).join(""),s.querySelectorAll(".hierarchy-item").forEach(a=>{a.addEventListener("click",()=>{let o=a.getAttribute("data-id"),l=N.structuresRegistry.get(o);l&&(xr(l),br(),document.getElementById("sidebar-left")?.classList.remove("open"))})})}function TT(){let s=document.getElementById("sidebar-left"),e=document.getElementById("btn-toggle-sidebar"),t=document.getElementById("btn-close-sidebar");e&&s&&e.addEventListener("click",P=>{P.stopPropagation(),s.classList.toggle("open"),s.classList.contains("open")&&ad()}),t&&s&&t.addEventListener("click",P=>{P.stopPropagation(),s.classList.remove("open")}),document.addEventListener("pointerdown",P=>{s&&s.classList.contains("open")&&!s.contains(P.target)&&!e?.contains(P.target)&&s.classList.remove("open")});let n=document.getElementById("btn-quick-toggle-fascia"),i=document.getElementById("btn-drawer-toggle-fascia");n?.addEventListener("click",P=>{P.stopPropagation(),Iy()}),i?.addEventListener("click",P=>{P.stopPropagation(),Iy()});let r=document.getElementById("btn-quick-toggle-oi"),a=document.getElementById("btn-drawer-toggle-oi");r?.addEventListener("click",P=>{P.stopPropagation(),Cy()}),a?.addEventListener("click",P=>{P.stopPropagation(),Cy()});let o=document.getElementById("btn-quick-toggle-lymphatic"),l=document.getElementById("btn-drawer-toggle-lymphatic");o?.addEventListener("click",P=>{P.stopPropagation(),Ry()}),l?.addEventListener("click",P=>{P.stopPropagation(),Ry()}),s?.querySelectorAll(".drawer-region-card").forEach(P=>{P.addEventListener("click",()=>{s.querySelectorAll(".drawer-region-card").forEach(H=>H.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-region");dp(F)})});let c=document.querySelectorAll(".tab-btn");c.forEach(P=>{P.addEventListener("click",()=>{c.forEach(Y=>Y.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-tab");document.querySelectorAll(".tab-content").forEach(Y=>Y.style.display="none");let H=document.getElementById(F);H&&(H.style.display="block")})});let u=document.getElementById("systems-list");if(u)for(let P in N.systems){let F=N.systems[P],H=document.createElement("div");H.className="system-row",H.innerHTML=`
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
      `,u.appendChild(H);let Y=H.querySelector(`#toggle-${P}`);Y.addEventListener("click",()=>{P==="fascia"?Ay(!N.systems.fascia.visible):(F.visible=!F.visible,Pn[P].visible=F.visible,Y.textContent=F.visible?"\u{1F441}\uFE0F":"\u{1F576}\uFE0F",Y.style.opacity=F.visible?"1":"0.4")}),H.querySelector(`#slider-${P}`).addEventListener("input",se=>{let ne=parseFloat(se.target.value)/100;P==="fascia"?MT(ne):(F.opacity=ne,Ky(P,ne))})}document.querySelectorAll(".layer-card").forEach(P=>{P.addEventListener("click",()=>{let F=parseInt(P.getAttribute("data-level"),10);tp(F)})}),document.getElementById("btn-layer-down")?.addEventListener("click",()=>{tp(N.currentLayer-1)}),document.getElementById("btn-layer-up")?.addEventListener("click",()=>{tp(N.currentLayer+1)});let d=document.getElementById("btn-toggle-fascia");d&&(d.classList.add("active"),d.addEventListener("click",()=>{Ay(!N.systems.fascia.visible)})),document.querySelectorAll(".region-card").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".region-card").forEach(H=>H.classList.remove("active")),P.classList.add("active");let F=P.getAttribute("data-region");dp(F)})});let h=document.getElementById("btn-undo");h&&h.addEventListener("click",()=>{Ly()}),PT(),document.getElementById("btn-toggle-cavity")?.addEventListener("click",()=>{DT()}),document.querySelectorAll(".cam-btn").forEach(P=>{P.addEventListener("click",()=>{document.querySelectorAll(".cam-btn").forEach(F=>F.classList.remove("active")),P.classList.add("active"),ud(P.getAttribute("data-cam"))})});let f=document.getElementById("btn-origin-insertion-mode");f&&f.addEventListener("click",()=>{$T()});let g=document.getElementById("btn-reset-scene");g&&g.addEventListener("click",()=>{Jo()});let _=document.getElementById("btn-close-panel");_&&_.addEventListener("click",()=>{cs()}),document.getElementById("btn-action-isolate")?.addEventListener("click",()=>Dy()),document.getElementById("btn-action-hide")?.addEventListener("click",()=>XT()),document.getElementById("btn-action-ghost")?.addEventListener("click",()=>qT()),document.getElementById("btn-action-focus")?.addEventListener("click",()=>br()),document.getElementById("btn-highlight-muscle-insertions")?.addEventListener("click",()=>{N.selectedStructure&&rd(N.selectedStructure)}),document.getElementById("btn-exit-muscle-insertions")?.addEventListener("click",()=>{Wy()}),document.getElementById("btn-isolate-whole-organ")?.addEventListener("click",()=>{let P=N.structureToOrgan.get(q.selectedStructure)||q.selectedMesh&&N.meshToOrgan.get(q.selectedMesh);P&&Ty(P)}),document.getElementById("btn-isolate-subpart")?.addEventListener("click",()=>{q.selectedStructure&&wy(q.selectedStructure)}),uT(),QT();let m=document.getElementById("btn-dock-extra"),p=document.getElementById("dock-extra-popover");m?.addEventListener("click",P=>{P.stopPropagation();let F=p?.classList.toggle("open");if(m.classList.toggle("open",!!F),F&&p){let H=m.getBoundingClientRect(),Y=p.offsetWidth||226,ee=Math.max(12,Math.min(window.innerWidth-Y-12,H.right-Y));p.style.left=`${ee}px`,p.style.right="auto",p.style.bottom=`${Math.max(68,window.innerHeight-H.top+10)}px`}}),document.addEventListener("pointerdown",P=>{p?.classList.contains("open")&&!p.contains(P.target)&&!m?.contains(P.target)&&(p.classList.remove("open"),m?.classList.remove("open"))}),document.getElementById("btn-exit-skull-panel")?.addEventListener("click",()=>{Pe?.exit()});let x=document.getElementById("btn-toggle-eco"),b=document.getElementById("btn-toggle-fps-hud");x&&oi&&x.classList.add("active"),x?.addEventListener("click",()=>{document.getElementById("perf-hud")?.click(),x.classList.toggle("active",oi)}),b?.addEventListener("click",()=>{let P=document.getElementById("perf-hud");if(!P)return;let F=P.style.display==="none";P.style.display=F?"block":"none",b.classList.toggle("active",F),b.textContent=F?"Nascondi FPS":"Mostra FPS"});let y=document.getElementById("credits-modal");document.getElementById("btn-open-credits")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),y&&(y.style.display="flex")}),document.getElementById("btn-close-credits")?.addEventListener("click",()=>{y&&(y.style.display="none")}),y?.addEventListener("click",P=>{P.target===y&&(y.style.display="none")}),nw(),rw(),document.addEventListener("keydown",P=>{if(P.key==="Escape"){let F=document.getElementById("kofi-modal");if(F&&F.style.display!=="none"){F.style.display="none";return}let H=document.getElementById("onboarding-modal");if(H&&H.style.display!=="none"){Ko(!0);return}if(y&&y.style.display!=="none"){y.style.display="none";return}Pe?.active?Pe.clearSelection():cs(),document.getElementById("sidebar-left")?.classList.remove("open"),p?.classList.remove("open"),m?.classList.remove("open")}else(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="k"?(P.preventDefault(),document.getElementById("global-search-input")?.focus()):(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="z"&&!P.target.closest("input")&&(P.preventDefault(),Ly())});let S=[{id:"tool-pointer",name:"pointer",label:"Seleziona"},{id:"tool-scalpel",name:"scalpel",label:"Bisturi (tocca per nascondere)"},{id:"tool-xray",name:"xray",label:"Trasparenza (tocca per sfumare)"}];S.forEach(P=>{let F=document.getElementById(P.id);F&&F.addEventListener("click",()=>{S.forEach(H=>document.getElementById(H.id)?.classList.remove("active")),F.classList.add("active"),N.activeTool=P.name,Oe(`Strumento: ${P.label}`)})}),YT();let E=0,w=0,v=!1,T=0,C=null,R=0,L=0,D=document.getElementById("hover-tooltip");function U(){C&&(C!==q.selectedMesh&&!N.selectedMeshClones.has(C)&&C.material&&C.material.emissive&&(C.material.emissive.setHex(R),C.material.emissiveIntensity=L,bt(5)),C=null),D&&(D.classList.remove("visible"),D.style.display="none"),Zn&&(Zn.style.cursor="default")}Zn.addEventListener("pointerdown",P=>{E=P.clientX,w=P.clientY,v=!1,Ca=!1,U(),bt(30)}),Zn.addEventListener("pointermove",P=>{if(Math.hypot(P.clientX-E,P.clientY-w)>5){v=!0,Ca=!0,U(),bt(15);return}if(Ca)return;let H=performance.now();if(!(H-T<45)&&(T=H,N.activeRaycastMeshes&&N.activeRaycastMeshes.length>0)){let Y=Zn.getBoundingClientRect();ls.x=(P.clientX-Y.left)/Y.width*2-1,ls.y=-((P.clientY-Y.top)/Y.height)*2+1,Kn.setFromCamera(ls,Rt),Kn.firstHitOnly=!1;let ee=N.activeRaycastMeshes.filter(ne=>ne.visible&&(!ne.material?.transparent||ne.material.opacity>.05)),se=Kn.intersectObjects(ee,!1);if(se.length>0){se.sort((ze,Je)=>ze.distance-Je.distance);let ne=se[0];if(ne.object.material&&ne.object.material.transparent&&ne.object.material.opacity<.2){let ze=se.find(Je=>Je.object&&(!Je.object.material?.transparent||Je.object.material.opacity>=.5)&&Je.distance-ne.distance<.08);ze&&(ne=ze)}let he=ne.object;if(Zn.style.cursor="pointer",C!==he&&(U(),C=he,C!==q.selectedMesh&&!N.selectedMeshClones.has(C)&&C.material&&C.material.emissive&&(R=C.material.emissive.getHex(),L=C.material.emissiveIntensity,C.material.emissive.setHex(58879),C.material.emissiveIntensity=.35,bt(6))),D){let ze=N.meshToStructure.get(he),Je=N.meshToOrgan.get(he),Xe=ze?.meta?.name_it||(Je?Je.name_it:he.name.replace(/_/g," ")),K=ze?.system||Je?.system||he.userData?.system||"skeletal",ae=Ws[K]||"#38BDF8";D.innerHTML=`<span class="tooltip-dot" style="background:${ae};"></span><span>${Xe}</span>`,D.style.display="flex";let ie=Math.min(window.innerWidth-180,Math.max(10,P.clientX+14)),Ne=Math.min(window.innerHeight-40,Math.max(10,P.clientY+14));D.style.left=`${ie}px`,D.style.top=`${Ne}px`,D.classList.add("visible")}}else U()}}),Zn.addEventListener("pointerleave",()=>{U()}),Zn.addEventListener("pointerup",P=>{let F=Math.hypot(P.clientX-E,P.clientY-w);Ca=!1,U(),bt(35),F<5&&!v&&AT(P.clientX,P.clientY)}),Zn.addEventListener("wheel",()=>{bt(25)},{passive:!0}),Zn.addEventListener("dblclick",P=>{if(Pe&&Pe.active){Pe.selectedBoneId&&(Pe.neighborsOnly=!Pe.neighborsOnly,Pe.syncSceneVisibility(),Pe.applySkullMaterialsAndPositions(),Pe.renderDetailCard(),Oe(Pe.neighborsOnly?"Isolato osso con i suoi rapporti diretti":"Ripristinato tutto il cranio"));return}let F=Zn.getBoundingClientRect();ls.x=(P.clientX-F.left)/F.width*2-1,ls.y=-((P.clientY-F.top)/F.height)*2+1,Kn.setFromCamera(ls,Rt),Kn.firstHitOnly=!1;let H=N.activeRaycastMeshes&&N.activeRaycastMeshes.length>0?N.activeRaycastMeshes.filter(ee=>ee.visible&&(!ee.material?.transparent||ee.material.opacity>.05)):[],Y=Kn.intersectObjects(H,!1);if(Y.length>0){Y.sort((he,ze)=>he.distance-ze.distance);let ee=Y[0].object,se=N.meshToOrgan.get(ee),ne=N.meshToStructure.get(ee);se?q.isIsolated&&q.isolatedOrgan===se?ne&&wy(ne):Ty(se):ne&&Dy()}}),window.addEventListener("resize",wT)}function wT(){Rt.aspect=window.innerWidth/window.innerHeight,Rt.updateProjectionMatrix(),un.setSize(window.innerWidth,window.innerHeight),bt(20)}function AT(s,e){bt(35);let t=Zn.getBoundingClientRect();ls.x=(s-t.left)/t.width*2-1,ls.y=-((e-t.top)/t.height)*2+1,Kn.setFromCamera(ls,Rt),Kn.firstHitOnly=!1;let n=N.activeRaycastMeshes&&N.activeRaycastMeshes.length>0?N.activeRaycastMeshes.filter(r=>r.visible&&(!r.material?.transparent||r.material.opacity>.05)):[],i=Kn.intersectObjects(n,!1);if(i.length>0&&i.sort((r,a)=>r.distance-a.distance),i.length===0&&n.length>0){let r=[[-5,0],[5,0],[0,-5],[0,5],[-10,0],[10,0],[0,-10],[0,10]];for(let[a,o]of r){let l=new be((s+a-t.left)/t.width*2-1,-((e+o-t.top)/t.height)*2+1);Kn.setFromCamera(l,Rt),Kn.firstHitOnly=!1;let c=Kn.intersectObjects(n,!1);if(c.length>0){c.sort((u,d)=>u.distance-d.distance),i=c;break}}}if(i.length>0){let r=i[0],a=r.object;if(a.material&&a.material.transparent&&a.material.opacity<.2){let c=i.find(u=>{let d=u.object;return d&&d!==a&&(!d.material?.transparent||d.material?.opacity>=.5)&&u.distance-r.distance<.08});c&&(r=c)}let o=r.object;if(Pe&&Pe.active&&Pe.handleMeshClick(o)||Pt&&Pt.active&&Pt.handleMeshClick(o))return;let l=N.meshToStructure.get(o);if(N.activeTool==="scalpel"){l?(l.meshes.forEach(c=>N.hiddenMeshes.add(c)),Oe(`Nascosto: ${l.meta?.name_it||l.id}`)):N.hiddenMeshes.add(o),Ot();return}else if(N.activeTool==="xray"){l?l.meshes.forEach(c=>Fy(c)):Fy(o);return}if(N.originInsertionViewActive&&l&&l.system==="muscular"){rd(l);return}l?xr(l):IT(o)}else Pe&&Pe.active?Pe.clearSelection():cs()}function xr(s,e=null,t=null){cs(!0),q.selectedStructure=s,q.selectedMesh=s.meshes&&s.meshes.length>0?s.meshes[0]:null,s.meshes.forEach(n=>{n.visible=!0;let r=(N.meshSharedBaseMaterial.get(n)||n.material).clone();r.emissive.setHex(16758531),r.emissiveIntensity=.35,n.material=r,N.selectedMeshClones.set(n,r)}),Yy(s,e,t),Vi(s,e),Qo(s),Ot()}function IT(s){cs(!0);let e=N.meshToStructure.get(s);if(e){xr(e);return}let t=s.name,n=t.replace(/_/g," "),i=s.userData.meta||N.structures[t]||N.structures[n]||{name:n,name_it:n,name_la:n,system:s.userData.system||"cardiovascular",region:"Torace / Corpo"},r={id:t,meta:i,system:s.userData.system||i.system||"cardiovascular",meshes:[s]};q.selectedStructure=r,q.selectedMesh=s;let o=(N.meshSharedBaseMaterial.get(s)||s.material).clone();o.emissive.setHex(16758531),o.emissiveIntensity=.35,s.material=o,N.selectedMeshClones.set(s,o),Yy(r),Vi(r),Qo(r),Ot()}function cs(s=!1){vr(),ld(),sd(null),q.isMuscleOIMode&&Wy(),q.isIsolated=!1,q.isStructureGhost=!1,q.selectedMesh=null,q.selectedStructure=null,q.isolatedOrgan=null,q.isolatedOrganMeshes=null,N.isolatedStructure=null,N.isGhostMode=!1;for(let r in N.isolatedOverlays)N.isolatedOverlays[r]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(r=>r.classList.remove("active"));let e=document.getElementById("organ-isolation-box");e&&(e.style.display="none");let t=document.getElementById("isolated-overlays-box");t&&(t.style.display="none"),N.selectedMeshClones.forEach((r,a)=>{let o=N.meshSharedBaseMaterial.get(a);o&&(a.material=o),r.dispose()}),N.selectedMeshClones.clear(),document.getElementById("inspection-panel")?.classList.remove("open"),document.body.classList.remove("panel-open");let n=document.getElementById("btn-action-isolate");n&&(n.classList.remove("active"),n.style.backgroundColor="",n.style.color="");let i=document.getElementById("btn-action-ghost");i&&(i.classList.remove("active"),i.style.backgroundColor="",i.style.color=""),Vi(null),Qo(null),s||Ot(),bt(25)}var Ws={skeletal:"#FFD43B",joints:"#7DD3FC",muscular:"#FF6B35",cardiovascular:"#FF3B5C",nervous:"#3B82F6",visceral:"#10B981",lymphatic:"#34D399"};function od(s,e,t,n){let i={inquadramento:`Struttura anatomica: ${e}. Appartiene al sistema ${N.systems[t]?.label||t} nel distretto di ${n}.`,morfologia:`Morfologia tridimensionale, dettagli di diafisi, epifisi, rilievi, faccette e conformazione caratteristica di ${e}.`,rapporti:"Rapporti topografici di contiguit\xE0 e continuit\xE0 con gli elementi anatomici e i fasci vascolo-nervosi regionali.",inserzioni:"Offre inserzione o ancoraggio a complessi muscolo-tendinei o distribuisce rami vascolari/nervosi periferici.",clinica:"Rilevanza clinica, biomeccanica articolare, siti critici di frattura, sindromi da intrappolamento canalare e reperi palpatori per la semeiotica."};if(s&&s.trim().length>0){let h=s.split(/•\s*/);for(let f of h){let g=f.trim();if(!g)continue;let _=g.indexOf(":");if(_>0){let m=g.substring(0,_).toLowerCase(),p=g.substring(_+1).trim();m.includes("inquadramento")||m.includes("sede")?i.inquadramento=p:m.includes("morfologia")||m.includes("rilievi")||m.includes("capi")?i.morfologia=p:m.includes("decorso")||m.includes("rapporti")?i.rapporti=p:m.includes("inserzioni")||m.includes("rami")?i.inserzioni=p:(m.includes("clinica")||m.includes("funzionale")||m.includes("biomeccanica"))&&(i.clinica=p)}}}function r(h){return h?h.replace(/\b(frattura|fratture|sindrome|sindromi|intrappolamento|lesione|lesioni|lussazione|lussazioni|tunnel carpale|canale di guyon|lisfranc|strangolamento|ischemia|rottura)\b/gi,'<mark class="highlighter-coral">$1</mark>').replace(/\b(arteria|arterie|vena|vene|ramo|rami|nervo|nervi|fascio|fasci|plesso|plessi|anastomosi|decorso)\b/gi,'<mark class="highlighter-cyan">$1</mark>').replace(/\b(inserzione|inserzioni|origine|origini|diafisi|epifisi|trocantere|trocanteri|tubercolo|tubercoli|faccetta|faccette|solco|solchi|fossa|fosse|spina|spine|cresta|creste)\b/gi,'<mark class="highlighter-yellow">$1</mark>'):""}let a=document.getElementById("acc-body-inquadramento");a&&(a.innerHTML=r(i.inquadramento));let o=document.getElementById("acc-body-morfologia");o&&(o.innerHTML=r(i.morfologia));let l=document.getElementById("acc-body-rapporti");l&&(l.innerHTML=r(i.rapporti));let c=document.getElementById("acc-body-inserzioni");c&&(c.innerHTML=r(i.inserzioni));let u=document.getElementById("acc-body-clinica");u&&(u.innerHTML=r(i.clinica));let d=document.getElementById("panel-hero-summary");d&&(d.textContent=i.inquadramento.split(".")[0]+".")}function CT(){let s=JSON.parse(localStorage.getItem("vesalio_accordion_states")||'{"inquadramento":true,"morfologia":true,"rapporti":false,"inserzioni":false,"clinica":true}');document.querySelectorAll(".accordion-item").forEach(e=>{let t=e.getAttribute("data-section");s[t]?e.classList.add("open"):e.classList.remove("open"),e.querySelector(".accordion-header")?.addEventListener("click",n=>{n.stopPropagation(),e.classList.toggle("open");let i={};document.querySelectorAll(".accordion-item").forEach(r=>{let a=r.getAttribute("data-section");i[a]=r.classList.contains("open")}),localStorage.setItem("vesalio_accordion_states",JSON.stringify(i))})})}function Vi(s,e=null){let t=document.getElementById("anatomical-breadcrumb");if(!t)return;if(!s){t.innerHTML='<button class="breadcrumb-pill root active" data-level="root">Corpo Intero</button>',t.querySelector(".root")?.addEventListener("click",()=>Jo());return}let n=s.system||s.meta?.system||"skeletal",i=N.systems[n]?.label||n,a={skeletal:"\u{1F480}",joints:"\u{1F517}",muscular:"\u{1F4AA}",cardiovascular:"\u{1FAC0}",nervous:"\u{1F9E0}",visceral:"\u{1FAC1}",lymphatic:"\u{1F7E2}"}[n]||"\u2728",o=s.meta?.region||"Corpo Umano",l=s.meta?.name_it||s.id.replace(/_/g," "),c=`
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
    `),t.innerHTML=c,t.querySelector('[data-level="root"]')?.addEventListener("click",()=>Jo()),t.querySelector('[data-level="system"]')?.addEventListener("click",()=>RT(n)),t.querySelector('[data-level="region"]')?.addEventListener("click",()=>dp(o)),t.querySelector('[data-level="struct"]')?.addEventListener("click",()=>{ld(),vr(),br(),Vi(s,null)})}function RT(s){for(let e in N.systems){if(N.systems[e].virtual)continue;BT(e,e===s||s==="skeletal"&&e==="joints",1)}Oe(`Isolato sistema: ${N.systems[s]?.label||s}`)}function Ot(){bt(25);for(let t in Pn)Pn[t]&&(Pn[t].visible=!0);let s=new Set;q.selectedMesh&&s.add(q.selectedMesh),q.selectedStructure&&Array.isArray(q.selectedStructure.meshes)&&q.selectedStructure.meshes.forEach(t=>s.add(t));let e=[];wt.traverse(t=>{if(!t.isMesh||t.name&&(t.name.includes("Pointer")||t.name.includes("Leader")||t.name.includes("Helper")||t.name.includes("clippingOutline")))return;let n=t.userData||{};if(Pe&&Pe.active){let c=Pe.isMeshVisibleInSkullMode(t);t.visible=c,c&&e.push(t);return}if(Pt&&Pt.active){let c=Pt.isMeshVisible(t);t.visible=c,c&&e.push(t);return}let i=!1;if(N.hiddenMeshes&&N.hiddenMeshes.has(t)){t.visible=!1;return}if(q.isMuscleOIMode)if(n.system==="skeletal"||n.system==="joints")i=!0;else if(n.system==="muscular")i=q.targetMuscleMeshes?q.targetMuscleMeshes.has(t):!1;else if(n.isOriginInsertion||n.system==="insertions"){let c=q.currentOriginObjNames&&q.currentOriginObjNames.has(t.name),u=q.currentInsertionObjNames&&q.currentInsertionObjNames.has(t.name);i=c||u,i&&t.material&&(c?(t.material.color.setHex(15680580),t.material.emissive.setHex(15680580),t.material.emissiveIntensity=.9):(t.material.color.setHex(3900150),t.material.emissive.setHex(3900150),t.material.emissiveIntensity=.9))}else i=!1;else{if(n.isOriginInsertion)i=!!q.showOriginsInsertions;else if(n.isFascia)i=!!q.showFascia;else if(n.isLymphatic)i=!!q.showLymphatic;else{let c=n.system||"visceral";(q.systemStates[c]||"100%")!=="OFF"?q.currentLayer>=6?i=!0:c==="skeletal"?i=t.name&&t.name.includes("joint")||t.parent&&t.parent.name&&t.parent.name.includes("joint")?q.currentLayer>=2:!0:c==="muscular"?q.currentLayer<=2?i=!1:q.currentLayer===3?i=n.muscleLayer==="deep":q.currentLayer===4?i=n.muscleLayer==="intermediate"||n.muscleLayer==="deep":i=!0:i=q.currentLayer>=6:i=!1}if(q.isIsolated)if(q.isolatedOrganMeshes&&q.isolatedOrganMeshes.has(t)||s.has(t))i=!0;else{let u=!1;(N.isolatedOverlays.cardiovascular&&n.system==="cardiovascular"||N.isolatedOverlays.nervous&&n.system==="nervous"||N.isolatedOverlays.lymphatic&&(n.isLymphatic||n.system==="lymphatic")||N.isolatedOverlays.skeletal&&(n.system==="skeletal"||n.system==="joints")||N.isolatedOverlays.muscular&&n.system==="muscular"&&!n.isOriginInsertion&&!n.isFascia)&&(u=!0),i=u}}if(t.visible=i,!i||(e.push(t),!t.material))return;let r=q.isolatedOrganMeshes&&q.isolatedOrganMeshes.has(t)||s.has(t),a=!1,o=1,l=!0;if(q.isMuscleOIMode)a=!1,o=1,l=!0;else if(q.isIsolated)a=!1,o=1,l=!0;else if(q.isStructureGhost)r?(a=!1,o=1,l=!0):(a=!0,o=.14,l=!1);else if(r)a=!1,o=1,l=!0;else{let c=n.system||"visceral";(q.systemStates[c]||"100%")==="Ghost"?(a=!0,o=.15,l=!1):(a=!1,o=1,l=!0)}(t.material.transparent!==a||Math.abs(t.material.opacity-o)>.01||t.material.depthWrite!==l)&&(t.material.transparent=a,t.material.opacity=o,t.material.depthWrite=l,t.material.needsUpdate=!0)}),N.activeRaycastMeshes=e}var Ui={skeletal:0,joints:0,muscular:0,cardiovascular:0,nervous:0,visceral:0,lymphatic:0};function PT(){let s=document.getElementById("quick-systems-dock");s&&s.querySelectorAll(".bento-dock-btn[data-sys]").forEach(e=>{let t=e.getAttribute("data-sys");e.addEventListener("click",n=>{n.preventDefault(),!_r.has(t)&&!Ra.has(t)&&Na(t);let i=Ui[t]||0;i=(i+1)%3,Ui[t]=i,LT(e,t,i)})})}function LT(s,e,t){let n=s.querySelector(".dock-state-badge");s.classList.remove("state-100","state-ghost","state-hidden");let i="100%";t===0?(i="100%",s.classList.add("state-100"),n&&(n.textContent="ON"),Oe(`${N.systems[e]?.label||e}: Visibile`)):t===1?(i="Ghost",s.classList.add("state-ghost"),n&&(n.textContent="Ghost"),Oe(`${N.systems[e]?.label||e}: Trasparente`)):(i="OFF",s.classList.add("state-hidden"),n&&(n.textContent="OFF"),Oe(`${N.systems[e]?.label||e}: Nascosto`)),q.systemStates[e]=i,N.systems[e]&&(N.systems[e].visible=i!=="OFF",N.systems[e].opacity=i==="Ghost"?.15:1),Ot(),ad()}function BT(s,e,t=1){e?t<.99?q.systemStates[s]="Ghost":q.systemStates[s]="100%":q.systemStates[s]="OFF",Ot()}function Iy(s=null){q.showFascia=s!==null?s:!q.showFascia,N.toggles.fascia=q.showFascia;let e=q.showFascia,t=document.getElementById("btn-quick-toggle-fascia");if(t){t.classList.toggle("active",e);let i=t.querySelector(".toggle-state");i&&(i.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-fascia");if(n){n.classList.toggle("active",e);let i=n.querySelector(".toggle-status");i&&(i.textContent=e?"Attive (ON)":"Nascoste (OFF)")}Ot(),Oe(e?"\u{1FA79} Fasce connettivali: VISIBILI (ON)":"\u{1FA79} Fasce connettivali: NASCOSTE (OFF)")}function Cy(s=null){q.showOriginsInsertions=s!==null?s:!q.showOriginsInsertions,N.toggles.originsInsertions=q.showOriginsInsertions;let e=q.showOriginsInsertions;e&&!_r.has("insertions")&&(Oe("Caricamento Origini & Inserzioni..."),Na("insertions"));let t=document.getElementById("btn-quick-toggle-oi");if(t){t.classList.toggle("active",e);let r=t.querySelector(".toggle-state");r&&(r.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-oi");if(n){n.classList.toggle("active",e);let r=n.querySelector(".toggle-status");r&&(r.textContent=e?"Attive (ON)":"Nascoste (OFF)")}let i=document.getElementById("btn-origin-insertion-mode");i&&i.classList.toggle("active",e),Ot(),Oe(e?"\u{1F4CD} Origini & Inserzioni: VISIBILI (ON)":"\u{1F4CD} Origini & Inserzioni: NASCOSTE (OFF)")}function Ry(s=null){q.showLymphatic=s!==null?s:!q.showLymphatic,N.toggles.lymphatic=q.showLymphatic;let e=q.showLymphatic;e&&!_r.has("lymphatic")&&(Oe("Caricamento Sistema Linfatico..."),Na("lymphatic"));let t=document.getElementById("btn-quick-toggle-lymphatic");if(t){t.classList.toggle("active",e);let i=t.querySelector(".toggle-state");i&&(i.textContent=e?"ON":"OFF")}let n=document.getElementById("btn-drawer-toggle-lymphatic");if(n){n.classList.toggle("active",e);let i=n.querySelector(".toggle-status");i&&(i.textContent=e?"Attivo (ON)":"Nascosto (OFF)")}Ot(),Oe(e?"\u{1F7E2} Sistema Linfatico: VISIBILE (ON)":"\u{1F7E2} Sistema Linfatico: NASCOSTO (OFF)")}var Hs=0;function NT(s){if(!s)return!1;let e=(s.id||"").toLowerCase(),t=(s.meta?.name_it||"").toLowerCase();return e.includes("heart")||e.includes("atrium")||e.includes("ventric")||t.includes("cuore")||t.includes("atrio")||t.includes("ventricolo")}function Qo(s){let e=document.getElementById("hollow-organ-controls");e&&(NT(s)?(e.style.display="block",Xy()):e.style.display="none")}function Xy(){let s=document.getElementById("cavity-state-label");s&&(Hs===0?s.textContent="Chiuso (100%)":Hs===1?s.textContent="Pareti Trasparenti (12%)":s.textContent="Pareti Nascoste (Esposto)")}function DT(){Hs=(Hs+1)%3,Xy();let s=["Right atrium","Left atrium","Right ventricle","Left ventricle"];wt.traverse(e=>{e.isMesh&&(s.some(n=>e.name.includes(n))||e.name.includes("_wall_anterior")||e.userData?.isCutawayWall)&&(Hs===0?(e.visible=!0,nd(e,1)):Hs===1?(e.visible=!0,nd(e,.12)):e.visible=!1)}),Oe(Hs===0?"Cavit\xE0 cardiache: Pareti chiuse (100%)":Hs===1?"Cavit\xE0 cardiache: Pareti trasparenti (12% Ghost)":"Cavit\xE0 cardiache: Pareti rimosse (Interno esposto)")}var ju=[],op=null,Ct=null,La=null;function lp(){let s=new He,e=!1;return wt.traverse(t=>{if(t.isMesh&&t.visible&&t!==Ct&&!t.name.includes("Helper")&&!t.name.includes("Pointer")&&t.name!=="StencilCap"&&t.geometry){t.geometry.boundingBox||t.geometry.computeBoundingBox();let n=t.geometry.boundingBox.clone().applyMatrix4(t.matrixWorld);e?s.union(n):(s.copy(n),e=!0)}}),e||(s.min.set(-.35,0,-.2),s.max.set(.35,1.8,.2)),s}function FT(s,e,t,n){Ct&&(wt.remove(Ct),Ct.geometry&&Ct.geometry.dispose(),Ct.material&&Ct.material.dispose(),Ct=null);let i=new rr(t,n),r=new io(i);i.dispose();let a=new Ss({color:9133302,transparent:!0,opacity:.8,depthTest:!0});Ct=new Ii(r,a),Ct.name="ClippingOutline",Ct.position.copy(e),Ct.quaternion.setFromUnitVectors(new I(0,0,1),s),Ct.matrixAutoUpdate=!1,Ct.updateMatrix(),wt.add(Ct)}function OT(){un.localClippingEnabled=!0;let s=document.getElementById("tool-clipping"),e=document.getElementById("clipping-control-panel"),t=document.getElementById("btn-close-clipping"),n=document.getElementById("clipping-slider-container"),i=document.getElementById("clipping-slider"),r=document.getElementById("clipping-value-label");s?.addEventListener("click",()=>{let o=e.style.display!=="none";e.style.display=o?"none":"block",s.classList.toggle("active",!o),o||(La=lp())}),t?.addEventListener("click",()=>{e.style.display="none",s?.classList.remove("active")});let a="none";e?.querySelectorAll(".clip-preset-btn").forEach(o=>{o.addEventListener("click",()=>{e.querySelectorAll(".clip-preset-btn").forEach(c=>c.classList.remove("active")),o.classList.add("active");let l=o.getAttribute("data-plane");if(a=l,l==="none")n.style.display="none",qy(),Oe("Sezione anatomica disattivata");else{n.style.display="flex",La=lp();let c=i?parseFloat(i.value):50;Py(l,c),Oe(`Sezione ${o.textContent} attiva`)}})}),i?.addEventListener("input",o=>{let l=parseFloat(o.target.value);r&&(r.textContent=`${Math.round(l)}%`),a!=="none"&&Py(a,l)})}function Py(s,e=50){La||(La=lp());let t=La,n=new I;t.getSize(n);let i=new I;t.getCenter(i);let r=Math.max(0,Math.min(100,e))/100,a=new I(0,-1,0),o=0,l=i.clone(),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.z*1.25);if(s==="axial"){a.set(0,-1,0);let d=t.max.y-r*(t.max.y-t.min.y);o=d,l.set(i.x,d,i.z),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.z*1.25)}else if(s==="coronal"){a.set(0,0,-1);let d=t.max.z-r*(t.max.z-t.min.z);o=d,l.set(i.x,i.y,d),c=Math.max(.35,n.x*1.25),u=Math.max(.35,n.y*1.25)}else if(s==="sagittal"){a.set(-1,0,0);let d=t.max.x-r*(t.max.x-t.min.x);o=d,l.set(d,i.y,i.z),c=Math.max(.35,n.z*1.25),u=Math.max(.35,n.y*1.25)}else if(s==="cardiac"){a.set(-.4,-.6,.7).normalize();let d=n.length()*.55;o=i.dot(a)+d-r*(2*d),l=i.clone().add(a.clone().multiplyScalar((.5-r)*(2*d))),c=Math.max(.4,n.length()*.95),u=Math.max(.4,n.length()*.95)}op=new cn(a,o),ju.length=0,ju.push(op),wt.traverse(d=>{d.isMesh&&d.material&&d!==Ct&&!d.name.includes("Pointer")&&!d.name.includes("Leader")&&(d.material.clippingPlanes=ju,d.material.clipShadows=!1,d.material.side=Ht,d.material.needsUpdate=!0)}),FT(a,l,c,u)}function qy(){ju.length=0,op=null,La=null,wt.traverse(s=>{s.isMesh&&s.material&&s!==Ct&&(s.material.clippingPlanes=null,s.material.side=vn,s.material.needsUpdate=!0)}),Ct&&(wt.remove(Ct),Ct.geometry&&Ct.geometry.dispose(),Ct.material&&Ct.material.dispose(),Ct=null)}var $y=new Map;function cp(s,e){if(!e||!e.geometry)return{contact:s.clone(),normal:new I(0,1,0)};e.updateWorldMatrix(!0,!1);let t=s.clone(),n=e.worldToLocal(t.clone()),i=t.clone(),r=new I(0,1,0);if(e.geometry.boundsTree){let a=new I,o=new I,l=e.geometry.boundsTree.closestPointToPoint(n,a,o);if(l){let c=l.point?l.point.clone():a.clone();if(i=e.localToWorld(c),o.lengthSq()>.001)r=o.clone().transformDirection(e.matrixWorld).normalize();else if(l.faceIndex!==void 0){let u=e.geometry.index,d=e.geometry.attributes.position,h=u?u.getX(l.faceIndex*3):l.faceIndex*3,f=u?u.getX(l.faceIndex*3+1):l.faceIndex*3+1,g=u?u.getX(l.faceIndex*3+2):l.faceIndex*3+2,_=new I().fromBufferAttribute(d,h),m=new I().fromBufferAttribute(d,f),p=new I().fromBufferAttribute(d,g);new Qt(_,m,p).getNormal(r),r.transformDirection(e.matrixWorld).normalize()}}}return{contact:i,normal:r}}function UT(){let s=window.LANDMARKS_EXACT;if(!s)return;let e=Pn.skeletal;if(!e)return;let t=new Map;e.traverse(n=>{if(n.isMesh&&n.geometry&&n.geometry.boundsTree){let i=n.name.toLowerCase().replace(/_/g," ").replace(/\.[a-z]$/i,"").trim();t.set(i,n),t.set(n.name.toLowerCase(),n)}});for(let n in s){let i=s[n];if(!Array.isArray(i))continue;let r=t.get(n.toLowerCase())||t.get(n.toLowerCase().replace(/\.[a-z]$/i,""));if(!r){for(let[a,o]of t.entries())if(n.toLowerCase().includes(a)||a.includes(n.toLowerCase())){r=o;break}}r&&r.geometry.boundsTree&&i.forEach(a=>{if(!a.contact)return;let o=new I(a.contact[0],a.contact[1],a.contact[2]),l=cp(o,r);$y.set(a.id,{contact:l.contact,normal:l.normal,parentMesh:r})})}}function Yy(s,e=null,t=null){let n=document.getElementById("inspection-panel");if(!n)return;let i=s.meta||{},r=e||i.name_it||i.name_en||s.id.replace(/_/g," "),a=i.name_la||i.name_en||"",o=i.system||s.system||"skeletal",l=N.systems[o]?.label||o,c=i.region||"Torace / Corpo";document.getElementById("panel-title-it").textContent=r,document.getElementById("panel-title-la").textContent=a,document.getElementById("panel-badge-system").textContent=l,document.getElementById("panel-badge-region").textContent=c;let u=document.getElementById("panel-hero-card")||document.getElementById("bento-hero-card");if(u){let y=Ws[o]||"#3B82F6";u.style.backgroundColor=y;let S=o==="skeletal"||o==="joints"||o==="lymphatic";u.style.color=S?"#111114":"#FFFFFF",u.setAttribute("data-system",o)}let d=document.getElementById("muscle-attachment-card"),h=document.getElementById("muscle-attachment-details"),f=null;if(o==="muscular"){let y=s.id.replace(/\.[a-z]$/i,"");if(f=N.originsInsertions[s.id]||N.originsInsertions[y],!f){for(let S in N.originsInsertions)if(s.id.toLowerCase().startsWith(S.toLowerCase())||S.toLowerCase().startsWith(y.toLowerCase())){f=N.originsInsertions[S];break}}}if(f&&(f.origins.length>0||f.insertions.length>0)){d.style.display="block";let y="";f.origins.length>0&&(y+=`<div class="attachment-item-origin"><strong>\u25CF Origini (${f.origins.length}):</strong><br/>`,y+=f.origins.map(S=>`\u2022 ${S.object.replace(/\.o\w*/,"")} <small>(${S.actions.join(", ")})</small>`).slice(0,4).join("<br/>"),y+="</div>"),f.insertions.length>0&&(y+=`<div class="attachment-item-insertion" style="margin-top:6px;"><strong>\u25CF Inserzioni (${f.insertions.length}):</strong><br/>`,y+=f.insertions.map(S=>`\u2022 ${S.object.replace(/\.e\w*/,"")} <small>(${S.actions.join(", ")})</small>`).slice(0,4).join("<br/>"),y+="</div>"),h.innerHTML=y}else d.style.display="none";let g=t&&t.trim().length>0?t:i.description&&i.description.trim().length>0?i.description:`Struttura anatomica: ${r}. Fa parte del sistema ${l} nel distretto di ${c}.`;od(g,r,o,c);let _=document.getElementById("panel-wiki-card");_&&zn(_,{nameIt:r,nameLa:i.name_la||"",nameEn:i.name_en||s.id,contextHint:"anatomia"});let m=document.getElementById("landmarks-card");o==="muscular"?(m&&(m.style.display="none"),d&&(d.style.display="block")):o==="skeletal"?(d&&(d.style.display="none"),VT(s)):(d&&(d.style.display="none"),m&&(m.style.display="none")),Qo(s),Vi(s,e);let p=N.structureToOrgan.get(s)||q.selectedMesh&&N.meshToOrgan.get(q.selectedMesh),x=document.getElementById("organ-isolation-box");if(x)if(p){x.style.display="block";let y=document.getElementById("organ-box-title");y&&(y.textContent=`${p.icon||"\u{1FAC0}"} Organo: ${p.name_it}`);let S=document.getElementById("btn-isolate-whole-organ"),E=document.getElementById("btn-isolate-subpart");q.isIsolated?q.isolatedOrgan?(S?.classList.add("active"),E?.classList.remove("active")):(S?.classList.remove("active"),E?.classList.add("active")):(S?.classList.remove("active"),E?.classList.remove("active"))}else x.style.display="none";let b=document.getElementById("isolated-overlays-box");b&&(b.style.display=q.isIsolated?"block":"none"),n.classList.add("open"),document.body.classList.add("panel-open")}var qu=new I,kT=new I(0,.16,0);function zT(){let s=document.getElementById("landmark-floating-tag");if(!s||!N.activeLandmarkCoord){s&&s.style.display!=="none"&&(s.style.display="none");return}if(qu.copy(N.activeLandmarkCoord).add(kT).project(Rt),qu.z>1){s.style.display!=="none"&&(s.style.display="none");return}let e=(qu.x*.5+.5)*window.innerWidth,t=(-(qu.y*.5)+.5)*window.innerHeight;s.style.transform=`translate3d(${e}px, ${t}px, 0)`,s.style.display!=="block"&&(s.style.display="block")}function jy(s,e){let t=e.id.endsWith(".l")||e.meta?.side==="left",n=s.contact||N.structures[s.id]?.contact;if(n&&Array.isArray(n)&&n.length===3){let f=new I(n[0],n[1],n[2]);return t&&(f.x=-f.x),f}let i=window.LANDMARKS_EXACT;if(i){let f=e.id.toLowerCase(),g=f.replace(/_/g," ").replace(/\.[a-z]$/i,"").trim(),_=i[f]||i[g+".r"]||i[g+".l"]||i[g];if(_){let m=_.find(p=>p.id===s.id||p.name&&s.name&&p.name.toLowerCase()===s.name.toLowerCase()||p.name_it&&s.name_it&&p.name_it.toLowerCase()===s.name_it.toLowerCase());if(m&&m.contact){let p=new I(m.contact[0],m.contact[1],m.contact[2]);return t&&(p.x=-p.x),p}}}let r=e.meshes&&e.meshes[0];if(!r)return new I(0,1,0);r.geometry.computeBoundingBox();let a=new He().copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld),o=new I;a.getSize(o);let l=new I;a.getCenter(l);let c=((s.id||"")+" "+(s.name_it||"")+" "+(s.name_la||"")+" "+(s.name_en||"")).toLowerCase(),u=new I(0,0,0);c.includes("head")||c.includes("capo")||c.includes("testa")||c.includes("superior")||c.includes("superiore")||c.includes("trochanter major")||c.includes("grande trocantere")||c.includes("fovea")?u.y=o.y*.38:c.includes("neck")||c.includes("collo")||c.includes("trochanter minor")||c.includes("piccolo trocantere")||c.includes("tubercolo")||c.includes("tubercle")?u.y=o.y*.25:c.includes("condyl")||c.includes("condilo")||c.includes("inferior")||c.includes("inferiore")||c.includes("distal")||c.includes("distale")||c.includes("base")||c.includes("malleol")||c.includes("malleolo")?u.y=-o.y*.38:c.includes("epicondyl")||c.includes("epicondilo")?u.y=-o.y*.32:(c.includes("body")||c.includes("corpo")||c.includes("shaft")||c.includes("diafis"))&&(u.y=0);let h=e.id.endsWith(".r")?1:-1;return c.includes("medial")||c.includes("mediale")||c.includes("head")||c.includes("testa")||c.includes("fovea")?u.x=o.x*.32*h:(c.includes("lateral")||c.includes("laterale")||c.includes("trochanter major")||c.includes("grande trocantere"))&&(u.x=-o.x*.32*h),c.includes("anterior")||c.includes("anteriore")||c.includes("patellar")||c.includes("patellare")||c.includes("trochlea")?u.z=o.z*.35:(c.includes("posterior")||c.includes("posteriore")||c.includes("linea aspera")||c.includes("aspra")||c.includes("intercondyl")||c.includes("fossa")||c.includes("trochanter minor")||c.includes("piccolo trocantere"))&&(u.z=-o.z*.35),l.clone().add(u)}function VT(s){let e=document.getElementById("landmarks-card"),t=document.getElementById("landmarks-list"),n=document.getElementById("landmarks-count");if(!e||!t)return;if(t.innerHTML="",s.system!=="skeletal"){e.style.display="none";return}let i=s.id.replace(/\.[a-z]$/i,"").replace(/_/g," ").toLowerCase().trim(),r=[],a=new Set;for(let o in N.structures){if(o.toLowerCase()===s.id.toLowerCase()||o.toLowerCase()===i)continue;let l=N.structures[o],c=o.toLowerCase(),u=(l.name_it||"").toLowerCase(),d=(l.name_en||"").toLowerCase(),h=(l.parentBone||"").toLowerCase().replace(/_/g," ");if(l.isLandmark&&h&&(h===i||i.includes(h)||h.includes(i))||c.includes(i)||u.includes(i)||d.includes(i)||l.system===s.system&&s.meta?.name_it&&(u.includes(s.meta.name_it.toLowerCase())||c.includes(s.meta.name_it.toLowerCase()))){let g=l.name_it||l.name_en||o;a.has(g)||(a.add(g),r.push({id:o,name:l.base||l.name||o,name_it:l.name_it||o,name_la:l.name_la||l.name_en||"",name_en:l.name_en||"",description:l.description||"",contact:l.contact,anchor:l.anchor}))}}r.length>0?(e.style.display="block",n&&(n.textContent=`${r.length} parti`),r.forEach(o=>{let l=document.createElement("div");l.className="landmark-item",l.innerHTML=`
        <div class="landmark-item-left">
          <span class="landmark-item-name">${o.name_it}</span>
          <span class="landmark-item-la">${o.name_la}</span>
        </div>
        <span class="landmark-item-arrow">\u2794</span>
      `,l.addEventListener("click",c=>{c.stopPropagation(),t.querySelectorAll(".landmark-item").forEach(u=>u.classList.remove("active")),l.classList.add("active"),up(o,s)}),t.appendChild(l)})):e.style.display="none"}function up(s,e){HT(`Repere: ${s.name_it}`);let t=$y.get(s.id),n=t?t.contact.clone():jy(s,e),i=t?t.normal.clone():new I(0,1,0);N.activeLandmarkSubpart=s,N.activeLandmarkCoord=n,sd(n,s.name_it);let r=document.getElementById("landmark-floating-tag");r&&(r.textContent=`\u{1F4CD} ${s.name_it}`,r.style.display="block"),document.getElementById("panel-title-it").textContent=s.name_it,document.getElementById("panel-title-la").textContent=s.name_la||"";let a=document.getElementById("bento-hero-card");a&&(a.style.backgroundColor=Ws[e.system||"skeletal"]||"#FFFFFF",a.style.color=e.system==="muscular"||e.system==="cardiovascular"||e.system==="nervous"?"#FFFFFF":"#141416");let o=s.description||N.structures[s.id]?.description||`${s.name_it} (${s.name_la}) \xE8 un elemento fondamentale di: ${e.meta?.name_it||e.id}.`;od(o,s.name_it,e.system||"skeletal",e.meta?.region||"Corpo Umano"),Vi(e,s.name_it),document.getElementById("inspection-panel")?.classList.add("open");let l=Math.max(.12,e.meta?.radius?e.meta.radius*.55:.2);us(n,l),Oe(`Indicato repere: ${s.name_it}`)}function ld(){N.landmarkPointer&&(N.landmarkPointer.visible=!1),N.activeLandmarkCoord=null,N.activeLandmarkSubpart=null;let s=document.getElementById("landmark-floating-tag");s&&(s.style.display="none")}function HT(s){if(!wt||!Rt||!Zt)return;let e={desc:s,cameraPos:Rt.position.clone(),cameraTarget:Zt.target.clone(),selectedStructId:N.selectedStructure?N.selectedStructure.id:null,activeLandmark:N.activeLandmarkSubpart?{...N.activeLandmarkSubpart}:null,activeLandmarkCoord:N.activeLandmarkCoord?N.activeLandmarkCoord.clone():null,hiddenMeshes:[]};wt.traverse(t=>{t.isMesh&&!t.visible&&e.hiddenMeshes.push(t)}),N.historyStack.push(e),N.historyStack.length>25&&N.historyStack.shift()}function Ly(){if(!N.historyStack||N.historyStack.length===0){Oe("Nessuna azione precedente da annullare");return}let s=N.historyStack.pop(),e=new Set(s.hiddenMeshes);if(wt.traverse(t=>{t.isMesh&&(t.visible=!e.has(t))}),s.activeLandmark&&s.activeLandmarkCoord&&s.selectedStructId){if(N.structuresRegistry.get(s.selectedStructId)){N.activeLandmarkSubpart=s.activeLandmark,N.activeLandmarkCoord=s.activeLandmarkCoord,N.landmarkPointer&&(N.landmarkPointer.position.copy(s.activeLandmarkCoord),N.landmarkPointer.visible=!0);let n=document.getElementById("landmark-floating-tag");n&&(n.textContent=`\u{1F4CD} ${s.activeLandmark.name_it}`,n.style.display="block")}}else ld();if(s.selectedStructId){let t=N.structuresRegistry.get(s.selectedStructId);t&&xr(t)}else Pe&&Pe.active?Pe.clearSelection():cs();us(s.cameraTarget,s.cameraPos.distanceTo(s.cameraTarget),s.cameraPos),Oe(`Indietro: ${s.desc||"Ripristinato stato"}`)}var Ba=[];function vr(){let s=document.getElementById("leader-callouts-container");s&&(s.innerHTML="");let e=document.getElementById("landmarks-svg-overlay");e&&(e.innerHTML=""),Ba=[]}function GT(s){if(vr(),!s||!s.meshes||s.meshes.length===0||s.system==="muscular"||s.system!=="skeletal")return;let e=s.meshes[0];e.updateWorldMatrix(!0,!1),e.geometry.computeBoundingBox();let t=new He().copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),n=new I;t.getSize(n);let i=new I;t.getCenter(i);let r=window.LANDMARKS_EXACT||null,a=s.id.toLowerCase(),o=a.replace(/_/g," ").replace(/\.[a-z]$/i,"").trim(),l=a.endsWith(".l")||s.meta?.side==="left",c=null;if(r&&(c=r[a]||r[o+".r"]||r[o+".l"]||r[o],!c)){for(let f in r)if(a.includes(f)||f.includes(o)||o.includes("femur")&&f.includes("femur")||o.includes("rib")&&f.includes("rib")){c=r[f];break}}let u=[];if(c&&c.length>0)c.slice(0,8).forEach(f=>{let g=new I(f.contact[0],f.contact[1],f.contact[2]);if(l&&(g.x=-g.x),o.includes("rib")&&!a.includes("sixth rib")){let y=new I(l?.075:-.075,1.261,-.07);g.add(i.clone().sub(y))}let _=cp(g,e),m=_.contact,p=_.normal;p.lengthSq()<.001&&p.subVectors(m,i).normalize();let x=Math.max(.045,n.length()*.2),b=m.clone().add(p.clone().multiplyScalar(x));u.push({id:f.id,name_it:f.name_it||f.name,name_la:f.name_la||"",name_en:f.name_en||f.name,contact:m,anchor:b,normal:p})});else{let f=[],g=new Set;for(let _ in N.structures){if(_.toLowerCase()===s.id.toLowerCase()||_.toLowerCase()===o)continue;let m=N.structures[_],p=_.toLowerCase(),x=(m.name_it||"").toLowerCase();if(p.includes(o)||x.includes(o)){let y=m.name_it||_;!g.has(y)&&!p.endsWith(".l")&&!p.endsWith(".r")&&(g.add(y),f.push({id:_,name_it:m.name_it||_,name_la:m.name_la||"",description:m.description||""}))}}f.slice(0,6).forEach((_,m)=>{let p=jy(_,s),x=cp(p,e),b=x.contact,y=x.normal;y.lengthSq()<.001&&y.subVectors(b,i).normalize();let S=(m%2===0?1:-1)*(.018*(m+1)),E=Math.max(.045,n.length()*.2),w=b.clone().add(y.clone().multiplyScalar(E)).add(new I(0,S,0));u.push({id:_.id,name_it:_.name_it,name_la:_.name_la,name_en:_.name_en,contact:b,anchor:w,normal:y})})}if(u.length===0)return;let d=document.getElementById("leader-callouts-container"),h=document.getElementById("landmarks-svg-overlay");u.forEach(f=>{let g=f.contact,_=f.anchor,m=f.normal,p=f.name_it||f.name,x=null,b=null;h&&(x=document.createElementNS("http://www.w3.org/2000/svg","polyline"),x.setAttribute("class","landmark-svg-line"),h.appendChild(x),b=document.createElementNS("http://www.w3.org/2000/svg","circle"),b.setAttribute("class","landmark-svg-pin"),b.setAttribute("r","4"),h.appendChild(b));let y=null;d&&(y=document.createElement("div"),y.className="leader-callout-pill",y.innerHTML=`<span>${p}</span>`,d.appendChild(y));let S=E=>{E.stopPropagation(),d?.querySelectorAll(".leader-callout-pill").forEach(v=>v.classList.remove("active")),h?.querySelectorAll(".landmark-svg-pin").forEach(v=>v.classList.remove("active")),y?.classList.add("active"),b?.classList.add("active"),sd(g,p),document.getElementById("panel-title-it").textContent=f.name_it,document.getElementById("panel-title-la").textContent=f.name_la||"";let w=f.description||N.structures[f.id]?.description||`${p} (${f.name_la}) \xE8 un punto di repere fondamentale di: ${s.meta?.name_it||s.id}.`;od(w,p,s.system||"skeletal",s.meta?.region||"Corpo Umano"),Vi(s,p),document.getElementById("inspection-panel")?.classList.add("open"),us(g,Math.max(.12,n.length()*.45))};y?.addEventListener("click",S),b?.addEventListener("click",S),Ba.push({element:y,svgPin:b,svgLine:x,anchorPoint:_,surfacePoint:g,normal:m,subpart:f})}),cd=!0}var By=new Se,Zu=!0,cd=!0,Ny=new I,$u=new I,Yu=new I,WT=new I(0,1,0);function Zy(){if(Ba.length===0||!Zu&&!cd)return;let s=window.innerWidth*.5,e=window.innerHeight*.5,t=Rt.position;for(let n=0;n<Ba.length;n++){let i=Ba[n],r=i.surfacePoint,a=i.anchorPoint,o=i.normal||WT;if(Ny.subVectors(t,r).normalize(),o.dot(Ny)<.15){i.element&&i.element.style.opacity!=="0"&&(i.element.style.opacity="0",i.element.style.pointerEvents="none"),i.svgPin&&(i.svgPin.style.display="none"),i.svgLine&&(i.svgLine.style.display="none");continue}if(t.distanceTo(r)>1.35&&n>=4){i.element&&i.element.style.opacity!=="0"&&(i.element.style.opacity="0",i.element.style.pointerEvents="none"),i.svgPin&&(i.svgPin.style.display="none"),i.svgLine&&(i.svgLine.style.display="none");continue}if($u.copy(r).project(Rt),Yu.copy(a).project(Rt),$u.z>1||Yu.z>1){i.element&&i.element.style.opacity!=="0"&&(i.element.style.opacity="0",i.element.style.pointerEvents="none"),i.svgPin&&(i.svgPin.style.display="none"),i.svgLine&&(i.svgLine.style.display="none");continue}let u=$u.x*s+s,d=-($u.y*e)+e,h=Yu.x*s+s,f=-(Yu.y*e)+e,g=h>=u?1:-1,_=f>=d?1:-1,m=Math.min(Math.abs(h-u),Math.abs(f-d))*.65,p=u+g*m,x=d+_*m;i.svgLine&&(i.svgLine.setAttribute("points",`${u.toFixed(1)},${d.toFixed(1)} ${p.toFixed(1)},${x.toFixed(1)} ${h.toFixed(1)},${f.toFixed(1)}`),i.svgLine.style.display="block"),i.svgPin&&(i.svgPin.setAttribute("cx",u.toFixed(1)),i.svgPin.setAttribute("cy",d.toFixed(1)),i.svgPin.style.display="block"),i.element&&(i.element.style.transform=`translate3d(${h.toFixed(1)}px, ${f.toFixed(1)}px, 0) translateY(-50%)`,i.element.style.opacity!=="1"&&(i.element.style.opacity="1",i.element.style.pointerEvents="auto"))}}function Dy(){if(!q.selectedStructure&&!q.selectedMesh){Oe("Seleziona prima una struttura per isolarla");return}let s=q.selectedStructure;if(q.isIsolated=!q.isIsolated,N.isolatedStructure=q.isIsolated?s:null,q.isIsolated){let n=document.getElementById("isolated-overlays-box");n&&(n.style.display="block")}else{q.isolatedOrgan=null,q.isolatedOrganMeshes=null;for(let i in N.isolatedOverlays)N.isolatedOverlays[i]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(i=>i.classList.remove("active"));let n=document.getElementById("isolated-overlays-box");n&&(n.style.display="none")}let e=document.getElementById("btn-action-isolate");if(e){e.classList.toggle("active",q.isIsolated);let n=s&&(s.system||s.meta?.system)||"skeletal";q.isIsolated?(e.style.backgroundColor=Ws[n]||"#3B82F6",e.style.color=n==="skeletal"||n==="joints"||n==="lymphatic"?"#111114":"#FFFFFF"):(e.style.backgroundColor="",e.style.color="")}q.isIsolated&&s?(br(),GT(s)):vr(),Ot(),bt(35);let t=N.currentLanguage==="en";Oe(q.isIsolated?t?`Isolated: ${s?.meta?.name_en||s?.id}`:`Isolato: ${s?.meta?.name_it||s?.id}`:"Isolamento disattivato")}function XT(){q.selectedStructure&&(q.selectedStructure.meshes.forEach(s=>N.hiddenMeshes.add(s)),Oe(`Nascosto: ${q.selectedStructure.meta?.name_it||q.selectedStructure.id}`),cs())}function qT(){if(!q.selectedStructure&&!q.selectedMesh){Oe("Seleziona prima una struttura per la modalit\xE0 Ghost");return}q.isStructureGhost=!q.isStructureGhost,N.isGhostMode=q.isStructureGhost;let s=document.getElementById("btn-action-ghost");if(s){s.classList.toggle("active",q.isStructureGhost);let e=q.selectedStructure,t=e&&(e.system||e.meta?.system)||"skeletal";q.isStructureGhost?(s.style.backgroundColor=Ws[t]||"#3B82F6",s.style.color=t==="skeletal"||t==="joints"||t==="lymphatic"?"#111114":"#FFFFFF"):(s.style.backgroundColor="",s.style.color="")}Ot(),Oe(q.isStructureGhost?"Modalit\xE0 Ghost: resto della scena trasparente (14%)":"Modalit\xE0 Ghost disattivata")}function Fy(s){let e=s.material.transparent&&s.material.opacity<.5;nd(s,e?1:.2)}function br(){if(!N.selectedStructure||N.selectedStructure.meshes.length===0)return;let s=new He;N.selectedStructure.meshes.forEach(i=>s.expandByObject(i));let e=new I;s.getCenter(e);let t=s.getSize(new I),n=Math.max(t.x,t.y,t.z);us(e,Math.max(n*2.5,.4))}function $T(){N.originInsertionViewActive=!N.originInsertionViewActive,document.getElementById("btn-origin-insertion-mode")?.classList.toggle("active",N.originInsertionViewActive),N.originInsertionViewActive?N.selectedStructure&&N.selectedStructure.system==="muscular"?rd(N.selectedStructure):(Pn.skeletal.visible=!0,Pn.joints.visible=!0,Pn.insertions.visible=!0,Pn.insertions.traverse(e=>{e.isMesh&&(e.visible=!0)}),Ky("muscular",.25),Oe("Tocca un muscolo per isolarlo sullo scheletro con Origini e Inserzioni!",3500)):(Jo(),Oe("Visualizzazione standard"))}function ud(s){let e=new I(0,1.1,0),t=new I;switch(s){case"anterior":t.set(0,1.1,2.3);break;case"posterior":t.set(0,1.1,-2.3);break;case"lateral-r":t.set(2.3,1.1,0);break;case"lateral-l":t.set(-2.3,1.1,0);break;case"superior":t.set(0,2.8,.4);break;default:t.set(0,1.1,2.3),Jo();break}us(e,t.distanceTo(e),t)}function dp(s){if(N.currentRegion=s,s==="all"){ud("anterior");return}let t={Head:new I(0,1.62,0),Neck:new I(0,1.42,0),Thorax:new I(0,1.2,0),Abdomen:new I(0,1,0),Pelvis:new I(0,.85,0),"Upper Limb":new I(.35,1.18,0),"Lower Limb":new I(.15,.45,0)}[s]||new I(0,1.1,0),n=s==="Head"||s==="Neck"?.65:s==="Thorax"||s==="Abdomen"||s==="Pelvis"?.9:1.4,i={Head:"Testa e Collo",Neck:"Collo",Thorax:"Torace",Abdomen:"Addome e Pelvi",Pelvis:"Pelvi","Upper Limb":"Arto Superiore","Lower Limb":"Arto Inferiore"},r=t.clone().add(new I(0,.1,n));us(t,n,r),Oe(`Regione: ${i[s]||s}`)}function us(s,e=1,t=null){let n=Rt.position.clone(),i=Zt.target.clone(),r;if(t)r=t;else{let c=Rt.position.clone().sub(Zt.target).normalize();r=s.clone().add(c.multiplyScalar(e))}let a=600,o=performance.now();mp=!0,bt(60);function l(c){let u=c-o,d=Math.min(u/a,1),h=1-Math.pow(1-d,3);Rt.position.lerpVectors(n,r,h),Zt.target.lerpVectors(i,s,h),Zt.update(),bt(5),d<1?requestAnimationFrame(l):(mp=!1,bt(15))}requestAnimationFrame(l)}function Jo(){q.systemStates.skeletal="100%",q.systemStates.muscular="100%",q.systemStates.cardiovascular="100%",q.systemStates.nervous="100%",q.systemStates.visceral="100%",Ui.skeletal=0,Ui.joints=0,Ui.muscular=0,Ui.cardiovascular=0,Ui.nervous=0,Ui.visceral=0,Ui.lymphatic=0;for(let f in N.systems)N.systems[f]&&(N.systems[f].visible=f!=="fascia"&&f!=="insertions"&&f!=="lymphatic",N.systems[f].opacity=1);document.querySelectorAll("#quick-systems-dock .bento-dock-btn").forEach(f=>{let g=f.getAttribute("data-sys");if(!g)return;f.classList.remove("state-ghost","state-hidden"),f.classList.add("state-100");let _=f.querySelector(".dock-state-badge");_&&(_.textContent=_r.has(g)?"ON":"...")}),N.hiddenMeshes.clear(),q.showFascia=!1,q.showOriginsInsertions=!1,q.showLymphatic=!1,N.toggles.fascia=!1,N.toggles.originsInsertions=!1,N.toggles.lymphatic=!1,N.originInsertionViewActive=!1;let s=document.getElementById("btn-quick-toggle-fascia");if(s){s.classList.remove("active");let f=s.querySelector(".toggle-state");f&&(f.textContent="OFF")}let e=document.getElementById("btn-quick-toggle-oi");if(e){e.classList.remove("active");let f=e.querySelector(".toggle-state");f&&(f.textContent="OFF")}let t=document.getElementById("btn-quick-toggle-lymphatic");if(t){t.classList.remove("active");let f=t.querySelector(".toggle-state");f&&(f.textContent="OFF")}let n=document.getElementById("btn-drawer-toggle-fascia");if(n){n.classList.remove("active");let f=n.querySelector(".toggle-status");f&&(f.textContent="Nascoste (OFF)")}let i=document.getElementById("btn-drawer-toggle-oi");if(i){i.classList.remove("active");let f=i.querySelector(".toggle-status");f&&(f.textContent="Nascoste (OFF)")}let r=document.getElementById("btn-drawer-toggle-lymphatic");if(r){r.classList.remove("active");let f=r.querySelector(".toggle-status");f&&(f.textContent="Nascosto (OFF)")}document.getElementById("btn-origin-insertion-mode")?.classList.remove("active"),q.isMuscleOIMode=!1,q.targetMuscleStruct=null,q.targetMuscleMeshes=null,q.currentOriginObjNames=null,q.currentInsertionObjNames=null,q.isIsolated=!1,q.isStructureGhost=!1,q.selectedMesh=null,q.selectedStructure=null,q.isolatedOrgan=null,q.isolatedOrganMeshes=null,N.isolatedStructure=null,N.isGhostMode=!1;for(let f in N.isolatedOverlays)N.isolatedOverlays[f]=!1;document.querySelectorAll(".overlay-sys-pill").forEach(f=>f.classList.remove("active"));let a=document.getElementById("organ-isolation-box");a&&(a.style.display="none");let o=document.getElementById("isolated-overlays-box");o&&(o.style.display="none");let l=document.getElementById("btn-exit-muscle-insertions");l&&(l.style.display="none"),vr(),ld(),sd(null),N.selectedMeshClones.forEach((f,g)=>{let _=N.meshSharedBaseMaterial.get(g);_&&(g.material=_),f.dispose()}),N.selectedMeshClones.clear(),document.getElementById("inspection-panel")?.classList.remove("open"),document.body.classList.remove("panel-open"),Vi(null),Qo(null);let c=document.getElementById("btn-action-isolate");c&&(c.classList.remove("active"),c.style.backgroundColor="",c.style.color="");let u=document.getElementById("btn-action-ghost");u&&(u.classList.remove("active"),u.style.backgroundColor="",u.style.color=""),q.currentLayer=6,N.currentLayer=6;let d=document.getElementById("layer-step-num"),h=document.getElementById("layer-step-name");d&&(d.textContent="Strato 6/6"),h&&(h.textContent=ky[6]?.name||"Tutto"),document.querySelectorAll(".layer-card").forEach(f=>{let g=parseInt(f.getAttribute("data-level"),10);f.classList.toggle("active",g===6)}),qy(),document.querySelectorAll(".cam-btn").forEach(f=>f.classList.remove("active")),document.querySelector('.cam-btn[data-cam="anterior"]')?.classList.add("active"),ud("anterior"),Ot(),ad(),bt(35),Oe("Visualizzazione anatomica ripristinata (Reset 100%)")}function Ky(s,e){let t=Pn[s];t&&t.traverse(n=>{n.isMesh&&nd(n,e)})}function nd(s,e){s.material&&(e>=.99?(s.material.transparent=!1,s.material.opacity=1):(s.material.transparent=!0,s.material.opacity=e))}function YT(){let s=document.getElementById("global-search-input"),e=document.getElementById("search-results-dropdown"),t=document.getElementById("search-clear-btn");if(!s||!e)return;let n=null;s.addEventListener("input",()=>{clearTimeout(n);let i=s.value.trim().toLowerCase();if(t&&(t.style.display=i?"block":"none"),i.length<2){e.style.display="none";return}n=setTimeout(()=>{KT(i)},120)}),t?.addEventListener("click",()=>{s.value="",t.style.display="none",e.style.display="none"}),document.addEventListener("pointerdown",i=>{!i.target.closest(".search-container")&&!i.target.closest(".search-container-center")&&(e.style.display="none")})}var jT=["femur","tibia","fibula","patella","humerus","radius","ulna","clavicle","scapula","sternum","rib","vertebra","sacrum","coccyx","pelvis","ilium","ischium","pubis","calcaneus","talus","mandible","maxilla","frontal","parietal","temporal","occipital","sphenoid","ethmoid","zygomatic","nasal","lacrimal","hyoid","biceps","triceps","deltoid","pectoralis","rectus","trapezius","latissimus","gluteus","gastrocnemius","soleus","quadriceps","heart","aorta","caval","carotid","jugular","pulmonary","brain","cerebellum","spinal cord","optic","sciatic","vagus","liver","stomach","lung","kidney","spleen","pancreas","bladder","colon","femore","omero","costa","scapola","clavicola","mandibola","rotula","bacino"];function np(s){if(!s)return null;let e=s.replace(/\.[a-z]$/i,"").toLowerCase();for(let t of jT)if(e.includes(t))return t;return null}function ZT(s,e,t,n,i){let r=document.getElementById("inspection-panel");if(!r)return;document.getElementById("panel-title-it").textContent=s,document.getElementById("panel-title-la").textContent=e||"",document.getElementById("panel-badge-system").textContent=N.systems[t]?.label||t,document.getElementById("panel-badge-region").textContent=n||"Corpo Umano";let a=document.getElementById("bento-hero-card");a&&(a.style.backgroundColor=Ws[t]||"#FFFFFF",a.style.color=t==="muscular"||t==="cardiovascular"||t==="nervous"?"#FFFFFF":"#141416");let o=document.getElementById("muscle-attachment-card");o&&(o.style.display="none");let l=document.getElementById("landmarks-card");l&&(l.style.display="none");let c=document.getElementById("hollow-organ-controls");c&&(c.style.display="none");let u=i||`Struttura anatomica: ${s}. Appartiene al sistema ${N.systems[t]?.label||t} nel distretto di ${n||"Corpo Umano"}.`;od(u,s,t,n||"Corpo Umano");let d=document.getElementById("panel-wiki-card");d&&zn(d,{nameIt:s,nameLa:e||"",nameEn:e||s,contextHint:"anatomia"}),Vi({id:s,system:t,meta:{name_it:s,region:n||"Corpo Umano"}}),r.classList.add("open"),document.body.classList.add("panel-open")}function hp(s,e){if(!e)return!1;if(e.system==="insertions")return!0;let t=(s||"").toLowerCase(),n=(e.name_it||"").toLowerCase(),i=(e.name_en||"").toLowerCase(),r=(e.category||"").toLowerCase();if(r.includes("origin")||r.includes("insertion")||t.includes(".or")||t.includes(".ol")||t.includes(".ir")||t.includes(".il")||t.includes(".er")||t.includes(".el")||n.includes("origine del muscolo")||n.includes("inserzione del muscolo")||n.startsWith("origine ")||n.startsWith("inserzione ")||i.includes("origin of")||i.includes("insertion of"))return!0;let a=N.structuresRegistry.get(s);return!!(a&&a.meshes&&a.meshes.some(o=>o.userData?.isOriginInsertion))}function KT(s){let e=document.getElementById("search-results-dropdown"),t=s.trim().toLowerCase();if(t.length<1){e.style.display="none";return}let n=[];Xo.forEach(a=>{`${a.name_it} ${a.name_la} ${a.type}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_SUTURE:${a.id}`,name_it:a.name_it,name_la:a.name_la,system:"skull_suture",region:"Studio Cranio",sutureId:a.id,sutureType:a.type},score:a.name_it.toLowerCase().startsWith(t)?145:132,isOI:!1})}),qo.forEach(a=>{`${a.name_it} ${a.subtitle}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_POINT:${a.id}`,name_it:a.name_it,name_la:a.subtitle,system:"skull_point",region:"Studio Cranio",pointId:a.id},score:a.name_it.toLowerCase().startsWith(t)?142:128,isOI:!1})}),Hu.forEach(a=>{`${a.name_it} ${a.name_la} ${a.structures.join(" ")}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_FORAMEN:${a.id}`,name_it:a.name_it,name_la:a.name_la,system:"skull_foramen",region:a.fossa},score:a.name_it.toLowerCase().includes(t)?144:126,isOI:!1})}),Aa.forEach(a=>{`${a.num} ${a.name_it} ${a.name_la}`.toLowerCase().includes(t)&&n.push({item:{name:`SKULL_NERVE:${a.id}`,name_it:`${a.num} \xB7 ${a.name_it}`,name_la:a.name_la,system:"skull_nerve",region:"Nervi Cranici I\u2013XII"},score:a.name_it.toLowerCase().includes(t)?143:124,isOI:!1})});for(let a in N.structures){let o=N.structures[a],l=(o.name_it||"").toLowerCase(),c=(o.name_la||"").toLowerCase(),u=(o.name_en||"").toLowerCase(),d=a.toLowerCase(),h=0;if(l===t?h=100:l.startsWith(t)?h=80:l.includes(" "+t)?h=70:l.includes(t)?h=50:c===t?h=45:c.startsWith(t)?h=40:c.includes(t)?h=30:d.includes(t)?h=25:u.includes(t)&&(h=20),h>0){let f=hp(a,o);(N.structuresRegistry.has(a)||N.structuresRegistry.has(a.replace(/\.[a-z]$/i,"")))&&(h+=10),(o.isLandmark||o.contact)&&(h+=5),f?h-=55:h+=30,n.push({item:o,score:h,isOI:f})}}n.sort((a,o)=>o.score-a.score);let i=new Set,r=[];for(let a of n){let o=a.item,l=o.name_it||o.name;if(!i.has(l)&&(i.add(l),r.push(o),r.length>=45))break}if(r.length===0){e.innerHTML=`<div class="search-item" style="color:rgba(255,255,255,0.5)">Nessuna struttura trovata per "${s}"</div>`,e.style.display="block";return}e.innerHTML=r.map(a=>{let o=N.structuresRegistry.has(a.name)||N.structuresRegistry.has(a.name.replace(/\.[a-z]$/i,"")),l=a.isLandmark||!!a.contact,c=hp(a.name,a),u="";a.system==="skull_suture"?u='<span class="badge" style="background:rgba(245,158,11,0.22); color:#FBBF24; font-size:10px; border:1px solid rgba(245,158,11,0.45); font-weight:700;">Sutura Cranio</span>':a.system==="skull_point"?u='<span class="badge" style="background:rgba(245,158,11,0.22); color:#FDE68A; font-size:10px; border:1px solid rgba(245,158,11,0.45); font-weight:700;">Punto Cranico</span>':a.system==="skull_foramen"?u='<span class="badge" style="background:rgba(56,189,248,0.22); color:#7DD3FC; font-size:10px; border:1px solid rgba(56,189,248,0.45); font-weight:700;">Foro Base</span>':a.system==="skull_nerve"?u='<span class="badge" style="background:rgba(250,204,21,0.22); color:#FDE047; font-size:10px; border:1px solid rgba(250,204,21,0.45); font-weight:700;">Nervo I\u2013XII</span>':c?u='<span class="badge badge-oi" style="background:rgba(239,68,68,0.22); color:#F87171; font-size:10px; border:1px solid rgba(239,68,68,0.45); font-weight:700;">[Origine/Inserzione]</span>':o?u='<span class="badge" style="background:rgba(0,229,255,0.18); color:#00e5ff; font-size:10px; border:1px solid rgba(0,229,255,0.35);">3D</span>':l&&(u='<span class="badge" style="background:rgba(255,215,0,0.18); color:#ffd700; font-size:10px; border:1px solid rgba(255,215,0,0.35);">Repere 3D</span>');let d=a.system==="skull_suture"?a.sutureType||"Sutura":a.system==="skull_point"?"Craniometria":c?"Origini / Inserzioni":N.systems[a.system]?.label||a.system;return`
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
    `}).join(""),e.querySelectorAll(".search-item").forEach(a=>{let o=l=>{l.preventDefault(),l.stopPropagation();let c=a.getAttribute("data-canonical");e.style.display="none";let u=document.getElementById("global-search-input");u&&u.blur(),Jy(c)};a.addEventListener("pointerdown",o),a.addEventListener("click",o)}),e.style.display="block"}function Jy(s){if(!s)return;if(s.startsWith("SKULL_SUTURE:")){let a=s.slice(13);Pt?.active&&Pt.exit(),Pe&&(Pe.enter(),Pe.setTab("sutures"),Pe.selectSuture(a));return}if(s.startsWith("SKULL_POINT:")){let a=s.slice(12);Pt?.active&&Pt.exit(),Pe&&(Pe.enter(),Pe.setTab("points"),Pe.selectCraniometricPoint(a));return}if(s.startsWith("SKULL_FORAMEN:")){let a=s.slice(14);Pt?.active&&Pt.exit(),Pe&&(Pe.enter(),Pe.foraminaSubMode="foramina",Pe.setTab("foramina"),Pe.selectForamen(a));return}if(s.startsWith("SKULL_NERVE:")){let a=s.slice(12);Pt?.active&&Pt.exit(),Pe&&(Pe.enter(),Pe.foraminaSubMode="nerves",Pe.setTab("foramina"),Pe.selectCranialNerve(a));return}if(Pt?.active&&Pt.exit(),Pe&&Pe.active){let a=gr.find(o=>o.meshes.includes(s));if(a){Pe.setTab("bones"),Pe.selectBone(a.id);return}Pe.exit()}let e=s.trim().toLowerCase(),t=N.structures[s]||{};if(t.isLandmark||t.parentBone){let a=(t.parentBone||"").toLowerCase().replace(/_/g," ").trim(),o=null,l=e.includes("sinistr")||e.endsWith(".l")||t.name_it&&t.name_it.toLowerCase().includes("sinistr"),c=e.includes("destr")||e.endsWith(".r")||t.name_it&&t.name_it.toLowerCase().includes("destr");for(let[u,d]of N.structuresRegistry.entries()){let h=u.toLowerCase().replace(/_/g," "),f=(d.meta?.name_it||"").toLowerCase();if(h.includes(a)||a.includes(h.replace(/\.[lr]$/i,""))||a.includes("femur")&&h.includes("femur")||a.includes("tibia")&&h.includes("tibia")||a.includes("fibula")&&h.includes("fibula")||a.includes("humerus")&&h.includes("humerus")||a.includes("radius")&&h.includes("radius")||a.includes("ulna")&&h.includes("ulna")||a.includes("scapula")&&h.includes("scapula")||a.includes("clavicle")&&h.includes("clavicle")||a.includes("rib")&&h.includes("rib")||a.includes("hip")&&(h.includes("hip")||h.includes("pelvis")||h.includes("ilium")||h.includes("ischium")||h.includes("pubis"))||a.includes("mandible")&&h.includes("mandible")||a.includes("atlas")&&h.includes("atlas")||a.includes("occipital")&&h.includes("occipital")||a.includes("temporal")&&h.includes("temporal")||a.includes("sphenoid")&&h.includes("sphenoid")||a.includes("parietal")&&h.includes("parietal")||a.includes("frontal")&&h.includes("frontal"))if(l&&(h.endsWith(".l")||d.meta?.side==="left")){o=d;break}else if(c&&(h.endsWith(".r")||d.meta?.side==="right")){o=d;break}else o||(o=d)}if(o){N.systems.skeletal.visible=!0,Pn.skeletal&&(Pn.skeletal.visible=!0);let u=document.querySelector('#quick-systems-dock .system-pill[data-sys="skeletal"]');u&&(u.classList.remove("inactive"),u.classList.add("active")),o.meshes.forEach(d=>d.visible=!0),xr(o,t.name_it||s,t.description),up({id:s,name:t.base||t.name||s,name_it:t.name_it||s,name_la:t.name_la||t.name_en||"",description:t.description||"",contact:t.contact,anchor:t.anchor},o),Oe(`Indicato repere 3D: ${t.name_it||s}`);return}}let n=N.structuresRegistry.get(s);if(!n){let a=s.replace(/\.[a-z]$/i,"");n=N.structuresRegistry.get(a)||N.structuresRegistry.get(a+".r")||N.structuresRegistry.get(a+".l")}if(!n&&N.structureLookup.has(e)){let a=N.structureLookup.get(e);n=N.structuresRegistry.get(a)}if(!n)for(let[a,o]of N.structuresRegistry.entries()){let l=a.toLowerCase(),c=(o.meta?.name_it||"").toLowerCase(),u=(o.meta?.name_la||"").toLowerCase();if(l===e||c===e||u===e||l.includes(e)||c.includes(e)||u.includes(e)){n=o;break}}let i=null,r=null;if(!n){let a=np(s)||np(t.name_it)||np(t.name_la);if(a){for(let[o,l]of N.structuresRegistry.entries())if(o.toLowerCase().includes(a)){n=l,i=t.name_it||s,r=t.description||`Punto di repere / componente di: ${l.meta?.name_it||l.id}.`;break}}}if(n&&n.meshes.length>0){if(hp(n.id,n.meta)){q.showOriginsInsertions=!0,N.toggles.originsInsertions=!0;let o=document.getElementById("btn-quick-toggle-oi");if(o){o.classList.add("active");let l=o.querySelector(".toggle-state");l&&(l.textContent="ON")}}else if(n.system==="fascia"||n.meta&&n.meta.isFascia){q.showFascia=!0,N.toggles.fascia=!0;let o=document.getElementById("btn-quick-toggle-fascia");if(o){o.classList.add("active");let l=o.querySelector(".toggle-state");l&&(l.textContent="ON")}}else if(n.system==="lymphatic"||n.meta&&n.meta.system==="lymphatic"){q.showLymphatic=!0,N.toggles.lymphatic=!0;let o=document.getElementById("btn-quick-toggle-lymphatic");if(o){o.classList.add("active");let l=o.querySelector(".toggle-state");l&&(l.textContent="ON")}}else{let o=n.system||n.meta?.system;if(o&&q.systemStates[o]==="OFF"){q.systemStates[o]="100%",Ui[o]=0;let l=document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${o}"]`);if(l){l.classList.remove("state-hidden","state-ghost"),l.classList.add("state-100");let c=l.querySelector(".dock-state-badge");c&&(c.textContent="100%")}}}N.originInsertionViewActive&&n.system==="muscular"?rd(n):(xr(n,i,r),s!==n.id&&(i||t.name_it)?up({id:s,name_it:t.name_it||s,name_la:t.name_la||t.name_en||"",description:t.description||"",contact:t.contact,anchor:t.anchor},n):br()),Oe(i?`Indicato con freccia: ${i}`:`Evidenziato: ${n.meta?.name_it||n.id}`);return}ZT(t.name_it||s,t.name_la||t.name_en||"",t.system||"skeletal",t.region||"Corpo Umano",t.description),Oe(`Scheda teorica: ${t.name_it||s}`)}function JT(){let s=document.getElementById("catalog-list");if(!s)return;let e=Object.values(N.structures).slice(0,100);s.innerHTML=e.map(t=>`
    <div class="search-item" data-canonical="${t.name}">
      <div class="search-item-it">${t.name_it}</div>
      <div class="search-item-la">${t.name_la}</div>
    </div>
  `).join(""),s.querySelectorAll(".search-item").forEach(t=>{let n=i=>{i.preventDefault();let r=t.getAttribute("data-canonical");Jy(r)};t.addEventListener("pointerdown",n),t.addEventListener("click",n)})}var ip=performance.now(),sp=0,Gs=null,Ku=!0,fp=12,Ju=0,pp=!1,mp=!1,oi=localStorage.getItem("vesalio_eco_mode")==="1",gp=oi?30:60,Qy=1e3/gp,Oy=0;function bt(s=20){Ju=0,fp<s&&(fp=s),Ku=!0,pp=!1}function QT(){let s=document.getElementById("perf-hud");s&&(oi&&s.classList.add("eco-active"),s.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),oi=!oi,gp=oi?30:60,Qy=1e3/gp,localStorage.setItem("vesalio_eco_mode",oi?"1":"0"),s.classList.toggle("eco-active",oi),bt(30),Oe(oi?"\u{1F331} Risparmio Energetico Attivato (30 FPS, Minimo Consumo Batteria)":"\u26A1 Prestazioni Elevate Attivate (60 FPS, Massima Fluidit\xE0)",3e3)}))}function ew(s){if(sp++,s-ip>=500){if(Gs||(Gs=document.getElementById("perf-hud")),Gs&&un&&un.info){let e=Math.round(sp*1e3/(s-ip)),t=un.info.render.calls,n=un.info.render.triangles,i=n>=1e6?`${(n/1e6).toFixed(1)}M`:n>=1e3?`${Math.round(n/1e3)}k`:n;Gs.innerHTML=`FPS: ${e} | Calls: ${t} | Triangoli: ${i} | ${oi?"\u{1F331} Eco 30":"\u26A1 60FPS"}`}sp=0,ip=s}}function e_(s){if(requestAnimationFrame(e_),pp&&!Ku)return;let e=s||performance.now();if(e-Oy<Qy-1)return;Oy=e;let n=Zt.update();Zu=!Rt.matrixWorld.equals(By),Zu&&By.copy(Rt.matrixWorld),n||Zu||mp||Ku?(Ju=0,Ku=!1):Ju++,N.activeLandmarkCoord&&zT(),Pe&&Pe.active&&Pe.updateFloatingTags(),Zy(),cd=!1,un.render(wt,Rt),ew(e),Ju>fp&&(pp=!0,Gs||(Gs=document.getElementById("perf-hud")),Gs&&(Gs.innerHTML=`<span style="color:#10B981;font-weight:700;">\u26A1 GPU a Riposo (0 FPS)</span> | ${oi?"Eco 30":"60 FPS"} | Clicca per Eco`))}var t_="vesalio_tutorial_seen_v1",zi=0;function Qu(){let s=document.querySelectorAll("#onboarding-modal .onboarding-slide"),e=document.querySelectorAll("#onboarding-dots .dot"),t=s.length;s.forEach((o,l)=>o.classList.toggle("active",l===zi)),e.forEach((o,l)=>o.classList.toggle("active",l===zi));let n=document.getElementById("btn-tutorial-prev"),i=document.getElementById("btn-tutorial-next"),r=document.getElementById("btn-tutorial-go-skull");n&&(n.style.display=zi>0?"inline-flex":"none");let a=zi>=t-1;i&&(i.textContent=a?"Inizia ad Esplorare":"Avanti"),r&&(r.style.display=a?"inline-flex":"none")}function n_(){let s=document.getElementById("onboarding-modal");s&&(zi=0,Qu(),s.style.display="flex")}function Ko(s=!0){let e=document.getElementById("onboarding-modal");if(e&&(e.style.display="none"),s)try{localStorage.setItem(t_,"1")}catch{}}function tw(){let s=!1;try{s=localStorage.getItem(t_)==="1"}catch{}s||n_()}function nw(){let s=document.getElementById("onboarding-modal");s&&(document.getElementById("btn-open-tutorial")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),n_()}),document.getElementById("btn-tutorial-skip")?.addEventListener("click",()=>{Ko(!0)}),document.getElementById("btn-tutorial-prev")?.addEventListener("click",()=>{zi>0&&(zi--,Qu())}),document.getElementById("btn-tutorial-next")?.addEventListener("click",()=>{let e=document.querySelectorAll("#onboarding-modal .onboarding-slide").length;zi<e-1?(zi++,Qu()):Ko(!0)}),document.getElementById("btn-tutorial-go-skull")?.addEventListener("click",()=>{Ko(!0),Pe?.enter()}),document.querySelectorAll("#onboarding-dots .dot").forEach(e=>{e.addEventListener("click",()=>{zi=parseInt(e.getAttribute("data-dot"),10)||0,Qu()})}),s.addEventListener("click",e=>{e.target===s&&Ko(!0)}))}var Zo=null;function iw(){let s=document.getElementById("btn-pwa-install"),e=document.getElementById("btn-pwa-offline-all"),t=document.getElementById("pwa-status-text");"serviceWorker"in navigator&&(window.location.protocol==="https:"||window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")&&(navigator.serviceWorker.register("./sw.js").then(()=>{t&&(t.textContent="Modalit\xE0 offline pronta: i modelli visitati vengono salvati in cache.")}).catch(n=>{console.warn("[Vesalio PWA] SW non registrato:",n)}),navigator.serviceWorker.addEventListener("message",n=>{if(n.data?.type==="OFFLINE_PROGRESS"){let{done:i,total:r}=n.data;t&&(t.textContent=i>=r?`Offline completo pronto (${i}/${r} modelli 3D salvati)!`:`Download offline in corso: ${i}/${r} modelli 3D...`),i>=r&&Oe("Tutti i modelli 3D sono ora disponibili anche Offline!",3500)}})),window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Zo=n,s&&(s.textContent="Installa App su questo dispositivo")}),s?.addEventListener("click",async()=>{if(Zo){Zo.prompt();let n=await Zo.userChoice;Zo=null,n?.outcome==="accepted"&&Oe("Vesalio Studio installata come App!")}else/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?Oe('Su iPad/iPhone: tocca Condividi \u238B in Safari \u2192 "Aggiungi a schermata Home"',5e3):Oe('Nel browser: clicca l\u2019icona Installa nella barra indirizzi o "Aggiungi alla schermata Home"',4500)}),e?.addEventListener("click",async()=>{if(!("serviceWorker"in navigator)){Oe("Modalit\xE0 offline non supportata da questo browser.");return}let n=await navigator.serviceWorker.ready;n.active&&(t&&(t.textContent="Avvio salvataggio completo di tutti i modelli 3D..."),n.active.postMessage({type:"PRECACHE_ALL_MODELS"}),Oe("Download di tutti gli 8 modelli 3D per uso offline avviato in background"))})}var sw="calliandrea",i_="vesalio_kofi_supported_until",yp=0,Uy=0,id=0;function ed(){try{let s=parseInt(localStorage.getItem(i_)||"0",10);return Date.now()<s}catch{return!1}}function td(){return["onboarding-modal","credits-modal","kofi-modal","loading-overlay"].some(e=>{let t=document.getElementById(e);return t&&t.style.display!=="none"&&getComputedStyle(t).display!=="none"})}function rp(s=!1){let e=document.getElementById("kofi-modal"),t=document.getElementById("kofi-floating-banner");t&&(t.style.display="none"),e&&(e.style.display="flex",id=Date.now(),yp++,s&&s_())}function s_(){let s=document.getElementById("kofi-embed-container"),e=document.getElementById("btn-kofi-embed-toggle");s&&(s.querySelector("iframe")||(s.innerHTML=`<iframe src="https://ko-fi.com/${sw}/?hidefeed=true&widget=true&embed=true&preview=true" title="Sostieni Vesalio Studio su Ko-fi" loading="lazy"></iframe>`),s.style.display="block",e&&(e.style.display="none"))}function ap(){if(ed()||td())return;let s=document.getElementById("kofi-floating-banner");s&&(s.style.display="flex",id=Date.now())}function rw(){let s=document.getElementById("kofi-modal"),e=document.getElementById("kofi-floating-banner");document.getElementById("btn-open-kofi-drawer")?.addEventListener("click",()=>{document.getElementById("sidebar-left")?.classList.remove("open"),rp(!1)}),document.getElementById("btn-kofi-banner-open")?.addEventListener("click",()=>{rp(!0)}),document.getElementById("btn-kofi-banner-close")?.addEventListener("click",()=>{e&&(e.style.display="none")}),document.getElementById("btn-close-kofi-modal")?.addEventListener("click",()=>{s&&(s.style.display="none")}),document.getElementById("btn-kofi-later")?.addEventListener("click",()=>{s&&(s.style.display="none")}),document.getElementById("btn-kofi-already")?.addEventListener("click",()=>{s&&(s.style.display="none"),e&&(e.style.display="none");try{localStorage.setItem(i_,String(Date.now()+168*3600*1e3))}catch{}Oe("Grazie di cuore per il tuo supporto a Vesalio Studio! \u2665",3500)}),document.getElementById("btn-kofi-embed-toggle")?.addEventListener("click",()=>{s_()}),s?.addEventListener("click",t=>{t.target===s&&(s.style.display="none")}),setTimeout(()=>{!ed()&&!td()&&yp===0&&ap()},7e4),setInterval(()=>{ed()||td()||Date.now()-id<15e4||(yp%2===0?rp(!1):ap())},19e4),["mode-btn-skull","mode-btn-dental","mode-btn-joints"].forEach(t=>{document.getElementById(t)?.addEventListener("click",()=>{Uy++,Uy===3&&!ed()&&Date.now()-id>6e4&&setTimeout(()=>{td()||ap()},2500)})})}vT().then(()=>{e_()})});aw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
