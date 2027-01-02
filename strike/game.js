var tg=0,td=1,eg=2;var fp=1,Xu=2,as=3,Gi=0,Ln=1,cs=2,Vi=0,Xr=1,fs=2,ed=3,nd=4,ng=5,rr=100,ig=101,sg=102,rg=103,og=104,ag=200,lg=201,cg=202,hg=203,Sh=204,bh=205,ug=206,fg=207,dg=208,pg=209,mg=210,gg=211,vg=212,_g=213,xg=214,Eh=0,wh=1,Th=2,$r=3,Ah=4,Rh=5,Ch=6,Ih=7,dp=0,yg=1,Mg=2,Ps=0,qu=1,Yu=2,Zu=3,$u=4,Sg=5,Ju=6,ma=7;var pp=300,Jr=301,Kr=302,Ph=303,Lh=304,jl=306,Ls=1e3,lr=1001,ea=1002,ri=1003,bg=1004;var Wa=1005;var ki=1006,Hc=1007;var cr=1008;var ds=1009,mp=1010,gp=1011,na=1012,Ku=1013,hr=1014,Hi=1015,oi=1016,Qu=1017,ju=1018,Qr=1020,vp=35902,_p=1021,xp=1022,Ii=1023,yp=1024,Mp=1025,qr=1026,jr=1027,tf=1028,ef=1029,Sp=1030,nf=1031;var sf=1033,_l=33776,xl=33777,yl=33778,Ml=33779,Dh=35840,Uh=35841,Nh=35842,Fh=35843,Bh=36196,Oh=37492,zh=37496,kh=37808,Hh=37809,Vh=37810,Gh=37811,Wh=37812,Xh=37813,qh=37814,Yh=37815,Zh=37816,$h=37817,Jh=37818,Kh=37819,Qh=37820,jh=37821,Sl=36492,tu=36494,eu=36495,bp=36283,nu=36284,iu=36285,su=36286;var bl=2300,ru=2301,Vc=2302,id=2400,sd=2401,rd=2402;var Eg=3200,wg=3201;var Ep=0,Tg=1,Is="",xn="srgb",oo="srgb-linear",tc="linear",be="srgb";var Rr=7680;var od=519,Ag=512,Rg=513,Cg=514,wp=515,Ig=516,Pg=517,Lg=518,Dg=519,ad=35044;var ld="300 es",hs=2e3,El=2001,Ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gc=Math.PI/180,ou=180/Math.PI;function ao(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function mn(n,t,e){return Math.max(t,Math.min(e,n))}function Ug(n,t){return(n%t+t)%t}function Wc(n,t,e){return(1-e)*n+e*t}function Ho(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var J=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],v=s[0],g=s[3],p=s[6],x=s[1],y=s[4],_=s[7],I=s[2],T=s[5],P=s[8];return r[0]=o*v+a*x+l*I,r[3]=o*g+a*y+l*T,r[6]=o*p+a*_+l*P,r[1]=c*v+h*x+u*I,r[4]=c*g+h*y+u*T,r[7]=c*p+h*_+u*P,r[2]=f*v+d*x+m*I,r[5]=f*g+d*y+m*T,r[8]=f*p+d*_+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new se;function Tp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ng(){let n=ia("canvas");return n.style.display="block",n}var cd={};function $o(n){n in cd||(cd[n]=!0,console.warn(n))}function Fg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Bg(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Og(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var fe={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(n.r=us(n.r),n.g=us(n.g),n.b=us(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(n.r=Yr(n.r),n.g=Yr(n.g),n.b=Yr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Is?tc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hd=[.64,.33,.3,.6,.15,.06],ud=[.2126,.7152,.0722],fd=[.3127,.329],dd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe.define({[oo]:{primaries:hd,whitePoint:fd,transfer:tc,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:ud,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:hd,whitePoint:fd,transfer:be,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:ud,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}});var Cr,au=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cr===void 0&&(Cr=ia("canvas")),Cr.width=t.width,Cr.height=t.height;let i=Cr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zg=0,wl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ao(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?au.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kg=0,Hn=class n extends Ds{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=lr,s=lr,r=ki,o=cr,a=Ii,l=ds,c=n.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ao(),this.name="",this.source=new wl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case lr:t.x=t.x<0?0:1;break;case ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case lr:t.y=t.y<0?0:1;break;case ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=pp;Hn.DEFAULT_ANISOTROPY=1;var Ce=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,I=(p+1)/2,T=(h+f)/4,P=(u+v)/4,L=(m+g)/4;return y>_&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=P/i):_>I?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=L/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=P/r,s=L/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lu=class extends Ds{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Hn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new wl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends lu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Tl=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cu=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let I=Math.sqrt(y),T=Math.atan2(I,p*x);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}let _=a*x;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+v*_,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new A,md=new Je,ps=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),qa.subVectors(this.max,Vo),Ir.subVectors(t.a,Vo),Pr.subVectors(t.b,Vo),Lr.subVectors(t.c,Vo),Es.subVectors(Pr,Ir),ws.subVectors(Lr,Pr),Qs.subVectors(Ir,Lr);let e=[0,-Es.z,Es.y,0,-ws.z,ws.y,0,-Qs.z,Qs.y,Es.z,0,-Es.x,ws.z,0,-ws.x,Qs.z,0,-Qs.x,-Es.y,Es.x,0,-ws.y,ws.x,0,-Qs.y,Qs.x,0];return!Zc(e,Ir,Pr,Lr,qa)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,Ir,Pr,Lr,qa))?!1:(Ya.crossVectors(Es,ws),e=[Ya.x,Ya.y,Ya.z],Zc(e,Ir,Pr,Lr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ns=[new A,new A,new A,new A,new A,new A,new A,new A],Ai=new A,Xa=new ps,Ir=new A,Pr=new A,Lr=new A,Es=new A,ws=new A,Qs=new A,Vo=new A,qa=new A,Ya=new A,js=new A;function Zc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){js.fromArray(n,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),h=i.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Hg=new ps,Go=new A,$c=new A,Us=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add($c)),this.expandByPoint(Go.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new A,Jc=new A,Za=new A,Ts=new A,Kc=new A,$a=new A,Qc=new A,Al=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jc.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=Ts.dot(this.direction),l=-Ts.dot(Za),c=Ts.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(Za,f),d}intersectSphere(t,e){is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,r){Kc.subVectors(e,t),$a.subVectors(i,t),Qc.crossVectors(Kc,$a);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,t);let l=a*this.direction.dot($a.crossVectors(Ts,$a));if(l<0)return null;let c=a*this.direction.dot(Kc.cross(Ts));if(c<0||l+c>o)return null;let h=-a*Ts.dot(Qc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,v,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vg,t,Gg)}lookAt(t,e,i){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),As.crossVectors(i,ii),As.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),As.crossVectors(i,ii)),As.normalize(),Ja.crossVectors(ii,As),s[0]=As.x,s[4]=Ja.x,s[8]=ii.x,s[1]=As.y,s[5]=Ja.y,s[9]=ii.y,s[2]=As.z,s[6]=Ja.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],x=i[3],y=i[7],_=i[11],I=i[15],T=s[0],P=s[4],L=s[8],b=s[12],M=s[1],C=s[5],z=s[9],B=s[13],V=s[2],$=s[6],G=s[10],st=s[14],W=s[3],dt=s[7],bt=s[11],It=s[15];return r[0]=o*T+a*M+l*V+c*W,r[4]=o*P+a*C+l*$+c*dt,r[8]=o*L+a*z+l*G+c*bt,r[12]=o*b+a*B+l*st+c*It,r[1]=h*T+u*M+f*V+d*W,r[5]=h*P+u*C+f*$+d*dt,r[9]=h*L+u*z+f*G+d*bt,r[13]=h*b+u*B+f*st+d*It,r[2]=m*T+v*M+g*V+p*W,r[6]=m*P+v*C+g*$+p*dt,r[10]=m*L+v*z+g*G+p*bt,r[14]=m*b+v*B+g*st+p*It,r[3]=x*T+y*M+_*V+I*W,r[7]=x*P+y*C+_*$+I*dt,r[11]=x*L+y*z+_*G+I*bt,r[15]=x*b+y*B+_*st+I*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],x=u*g*c-v*f*c+v*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*v*c-m*u*c+m*a*d-o*v*d-h*a*p+o*u*p,I=m*u*l-h*v*l-m*a*f+o*v*f+h*a*g-o*u*g,T=e*x+i*y+s*_+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=x*P,t[1]=(v*f*r-u*g*r-v*s*d+i*g*d+u*s*p-i*f*p)*P,t[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*p+i*l*p)*P,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*P,t[4]=y*P,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*P,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*P,t[8]=_*P,t[9]=(m*u*r-h*v*r-m*i*d+e*v*d+h*i*p-e*u*p)*P,t[10]=(o*v*r-m*a*r+m*i*c-e*v*c-o*i*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*P,t[12]=I*P,t[13]=(h*v*s-m*u*s+m*i*f-e*v*f-h*i*g+e*u*g)*P,t[14]=(m*a*s-o*v*s-m*i*l+e*v*l+o*i*g-e*a*g)*P,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,x=l*c,y=l*h,_=l*u,I=i.x,T=i.y,P=i.z;return s[0]=(1-(v+p))*I,s[1]=(d+_)*I,s[2]=(m-y)*I,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+y)*P,s[9]=(g-x)*P,s[10]=(1-(f+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),a=Dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let c=1/r,h=1/o,u=1/a;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=hs){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,m;if(a===hs)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===El)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hs){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h,m,v;if(a===hs)m=(o+r)*u,v=-2*u;else if(a===El)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Dr=new A,Ri=new re,Vg=new A(0,0,0),Gg=new A(1,1,1),As=new A,Ja=new A,ii=new A,gd=new re,vd=new Je,Jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vd.setFromEuler(this),this.setFromQuaternion(vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Rl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wg=0,_d=new A,Ur=new Je,ss=new re,Ka=new A,Wo=new A,Xg=new A,qg=new Je,xd=new A(1,0,0),yd=new A(0,1,0),Md=new A(0,0,1),Sd={type:"added"},Yg={type:"removed"},Nr={type:"childadded",child:null},jc={type:"childremoved",child:null},ln=class n extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new A,e=new Jn,i=new Je,s=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new se}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(Md,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(Md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ka.copy(t):Ka.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Wo,Ka,this.up):ss.lookAt(Ka,Wo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(ss),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sd),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yg),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sd),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,Xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,qg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new A(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new A,rs=new A,th=new A,os=new A,Fr=new A,Br=new A,bd=new A,eh=new A,nh=new A,ih=new A,sh=new Ce,rh=new Ce,oh=new Ce,or=class n{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),rs.subVectors(i,e),th.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(rs),l=Ci.dot(th),c=rs.dot(rs),h=rs.dot(th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,i),oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),rs.subVectors(t,e),Ci.cross(rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ci.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,i),Br.subVectors(r,i),eh.subVectors(t,i);let l=Fr.dot(eh),c=Br.dot(eh);if(l<=0&&c<=0)return e.copy(i);nh.subVectors(t,s);let h=Fr.dot(nh),u=Br.dot(nh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Fr,o);ih.subVectors(t,r);let d=Fr.dot(ih),m=Br.dot(ih);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Br,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return bd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(bd,a);let p=1/(g+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(Fr,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function ah(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Ug(t,1),e=mn(e,0,1),i=mn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ah(o,r,t+1/3),this.g=ah(o,r,t),this.b=ah(o,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let i=Ap[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return fe.fromWorkingColorSpace(In.copy(this),t),Math.round(mn(In.r*255,0,255))*65536+Math.round(mn(In.g*255,0,255))*256+Math.round(mn(In.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(In.copy(this),e);let i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=xn){fe.fromWorkingColorSpace(In.copy(this),t);let e=In.r,i=In.g,s=In.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+e,Rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rs),t.getHSL(Qa);let i=Wc(Rs.h,Qa.h,e),s=Wc(Rs.s,Qa.s,e),r=Wc(Rs.l,Qa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ht;Ht.NAMES=Ap;var Zg=0,Ns=class extends Ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=ao(),this.name="",this.blending=Xr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=bh,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sh&&(i.blendSrc=this.blendSrc),this.blendDst!==bh&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==od&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends Ns{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var an=new A,ja=new J,Ne=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ad,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ho(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ho(e,this.array)),e}setX(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ho(e,this.array)),e}setY(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ho(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ho(e,this.array)),e}setW(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),i=$n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),i=$n(i,this.array),s=$n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),i=$n(i,this.array),s=$n(s,this.array),r=$n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ad&&(t.usage=this.usage),t}};var Cl=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Il=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},$g=0,mi=new re,lh=new ln,Or=new A,si=new ps,Xo=new ps,pn=new A,Fe=class n extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tp(t)?Il:Cl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(si.min,Xo.min),si.expandByPoint(pn),pn.addVectors(si.max,Xo.max),si.expandByPoint(pn)):(si.expandByPoint(Xo.min),si.expandByPoint(Xo.max))}si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(t,c),pn.add(Or)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new A,l[L]=new A;let c=new A,h=new A,u=new A,f=new J,d=new J,m=new J,v=new A,g=new A;function p(L,b,M){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[L].add(v),a[b].add(v),a[M].add(v),l[L].add(g),l[b].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,b=x.length;L<b;++L){let M=x[L],C=M.start,z=M.count;for(let B=C,V=C+z;B<V;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new A,_=new A,I=new A,T=new A;function P(L){I.fromBufferAttribute(s,L),T.copy(I);let b=a[L];y.copy(b),y.sub(I.multiplyScalar(I.dot(b))).normalize(),_.crossVectors(T,b);let C=_.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,b=x.length;L<b;++L){let M=x[L],C=M.start,z=M.count;for(let B=C,V=C+z;B<V;B+=3)P(t.getX(B+0)),P(t.getX(B+1)),P(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ne(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new re,tr=new Al,tl=new Us,wd=new A,el=new A,nl=new A,il=new A,ch=new A,sl=new A,Td=new A,rl=new A,Ae=class extends ln{constructor(t=new Fe,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ch.fromBufferAttribute(u,t),o?sl.addScaledVector(ch,h):sl.addScaledVector(ch.sub(e),h))}e.add(sl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(tl.containsPoint(tr.origin)===!1&&(tr.intersectSphere(tl,wd)===null||tr.origin.distanceToSquared(wd)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),tr.copy(t.ray).applyMatrix4(Ed),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,I=y;_<I;_+=3){let T=a.getX(_),P=a.getX(_+1),L=a.getX(_+2);s=ol(this,p,t,i,c,h,u,T,P,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=ol(this,o,t,i,c,h,u,x,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,I=y;_<I;_+=3){let T=_,P=_+1,L=_+2;s=ol(this,p,t,i,c,h,u,T,P,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=g,y=g+1,_=g+2;s=ol(this,o,t,i,c,h,u,x,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Jg(n,t,e,i,s,r,o,a){let l;if(t.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Gi,a),l===null)return null;rl.copy(a),rl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(rl);return c<e.near||c>e.far?null:{distance:c,point:rl.clone(),object:n}}function ol(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,el),n.getVertexPosition(l,nl),n.getVertexPosition(c,il);let h=Jg(n,t,e,i,el,nl,il,Td);if(h){let u=new A;or.getBarycoord(Td,el,nl,il,u),s&&(h.uv=or.getInterpolatedAttribute(s,a,l,c,u,new J)),r&&(h.uv1=or.getInterpolatedAttribute(r,a,l,c,u,new J)),o&&(h.normal=or.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new A,materialIndex:0};or.getNormal(el,nl,il,f.normal),h.face=f,h.barycoord=u}return h}var ur=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function m(v,g,p,x,y,_,I,T,P,L,b){let M=_/P,C=I/L,z=_/2,B=I/2,V=T/2,$=P+1,G=L+1,st=0,W=0,dt=new A;for(let bt=0;bt<G;bt++){let It=bt*C-B;for(let te=0;te<$;te++){let ye=te*M-z;dt[v]=ye*x,dt[g]=It*y,dt[p]=V,c.push(dt.x,dt.y,dt.z),dt[v]=0,dt[g]=0,dt[p]=T>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(te/P),u.push(1-bt/L),st+=1}}for(let bt=0;bt<L;bt++)for(let It=0;It<P;It++){let te=f+It+$*bt,ye=f+It+$*(bt+1),Z=f+(It+1)+$*(bt+1),ot=f+(It+1)+$*bt;l.push(te,ye,ot),l.push(ye,Z,ot),W+=6}a.addGroup(d,W,b),d+=W,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function to(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=to(n[e]);for(let s in i)t[s]=i[s]}return t}function Kg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var zs={clone:to,merge:kn},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Ns{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=to(t.uniforms),this.uniformsGroups=Kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Pl=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=hs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new A,Ad=new J,Rd=new J,Pn=class extends Pl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ou*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ou*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,Rd),e.subVectors(Rd,Ad)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zr=-90,kr=1,hu=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(zr,kr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(zr,kr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(zr,kr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(zr,kr,t,e);a.layers=this.layers,this.add(a);let l=new Pn(zr,kr,t,e);l.layers=this.layers,this.add(l);let c=new Pn(zr,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===El)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ll=class extends Hn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Jr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uu=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ll(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ki}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ur(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:to(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Vi});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===cr&&(e.minFilter=ki),new hu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},hh=new A,t0=new A,e0=new se,ls=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hh.subVectors(i,e).cross(t0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(hh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||e0.getNormalMatrix(t),s=this.coplanarPoint(hh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Us,al=new A,sa=class{constructor(t=new ls,e=new ls,i=new ls,s=new ls,r=new ls,o=new ls){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hs){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],x=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,g-d,_-p).normalize(),i[1].setComponents(l+r,f+c,g+d,_+p).normalize(),i[2].setComponents(l+o,f+h,g+m,_+x).normalize(),i[3].setComponents(l-o,f-h,g-m,_-x).normalize(),i[4].setComponents(l-a,f-u,g-v,_-y).normalize(),e===hs)i[5].setComponents(l+a,f+u,g+v,_+y).normalize();else if(e===El)i[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function n0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gi=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let x=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-x,0),v.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let y=x+c*p,_=x+c*(p+1),I=x+1+c*(p+1),T=x+1+c*p;d.push(y,_,T),d.push(_,I,T)}this.setIndex(d),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,v0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,T0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,$0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ev=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ov=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fv=`#if defined( USE_POINTS_UV )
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
#endif`,dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gv=`#if defined( USE_MORPHCOLORS )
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
#endif`,_v=`#ifdef USE_MORPHTARGETS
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
#endif`,xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wv=`#ifdef USE_NORMALMAP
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
#endif`,Tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,Hv=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,c_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,h_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,x_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,y_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,b_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,E_=`#define PHONG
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
}`,w_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,T_=`#define STANDARD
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
}`,A_=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,R_=`#define TOON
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
}`,C_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,I_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,D_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,U_=`uniform float rotation;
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
}`,N_=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:v0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:M0,color_fragment:S0,color_pars_fragment:b0,color_pars_vertex:E0,color_vertex:w0,common:T0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:I0,emissivemap_fragment:P0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:N0,envmap_common_pars_fragment:F0,envmap_pars_fragment:B0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:$0,envmap_vertex:z0,fog_vertex:k0,fog_pars_vertex:H0,fog_fragment:V0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:Z0,lights_toon_fragment:J0,lights_toon_pars_fragment:K0,lights_phong_fragment:Q0,lights_phong_pars_fragment:j0,lights_physical_fragment:tv,lights_physical_pars_fragment:ev,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:sv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:ov,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:lv,map_fragment:cv,map_pars_fragment:hv,map_particle_fragment:uv,map_particle_pars_fragment:fv,metalnessmap_fragment:dv,metalnessmap_pars_fragment:pv,morphinstance_vertex:mv,morphcolor_vertex:gv,morphnormal_vertex:vv,morphtarget_pars_vertex:_v,morphtarget_vertex:xv,normal_fragment_begin:yv,normal_fragment_maps:Mv,normal_pars_fragment:Sv,normal_pars_vertex:bv,normal_vertex:Ev,normalmap_pars_fragment:wv,clearcoat_normal_fragment_begin:Tv,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Rv,iridescence_pars_fragment:Cv,opaque_fragment:Iv,packing:Pv,premultiplied_alpha_fragment:Lv,project_vertex:Dv,dithering_fragment:Uv,dithering_pars_fragment:Nv,roughnessmap_fragment:Fv,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:Ov,shadowmap_pars_vertex:zv,shadowmap_vertex:kv,shadowmask_pars_fragment:Hv,skinbase_vertex:Vv,skinning_pars_vertex:Gv,skinning_vertex:Wv,skinnormal_vertex:Xv,specularmap_fragment:qv,specularmap_pars_fragment:Yv,tonemapping_fragment:Zv,tonemapping_pars_fragment:$v,transmission_fragment:Jv,transmission_pars_fragment:Kv,uv_pars_fragment:Qv,uv_pars_vertex:jv,uv_vertex:t_,worldpos_vertex:e_,background_vert:n_,background_frag:i_,backgroundCube_vert:s_,backgroundCube_frag:r_,cube_vert:o_,cube_frag:a_,depth_vert:l_,depth_frag:c_,distanceRGBA_vert:h_,distanceRGBA_frag:u_,equirect_vert:f_,equirect_frag:d_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:v_,meshlambert_vert:__,meshlambert_frag:x_,meshmatcap_vert:y_,meshmatcap_frag:M_,meshnormal_vert:S_,meshnormal_frag:b_,meshphong_vert:E_,meshphong_frag:w_,meshphysical_vert:T_,meshphysical_frag:A_,meshtoon_vert:R_,meshtoon_frag:C_,points_vert:I_,points_frag:P_,shadow_vert:L_,shadow_frag:D_,sprite_vert:U_,sprite_frag:N_},mt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},zi={basic:{uniforms:kn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:kn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:kn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:kn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:kn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:kn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:kn([mt.points,mt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:kn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:kn([mt.common,mt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:kn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:kn([mt.sprite,mt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:kn([mt.common,mt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:kn([mt.lights,mt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};zi.physical={uniforms:kn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var ll={r:0,b:0,g:0},nr=new Jn,F_=new re;function B_(n,t,e,i,s,r,o){let a=new Ht(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1,_=m(x);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===jl)?(h===void 0&&(h=new Ae(new ur(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:to(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(y.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(nr)),h.material.toneMapped=fe.getTransfer(_.colorSpace)!==be,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ae(new gi(2,2),new qe({name:"BackgroundMaterial",uniforms:to(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=fe.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(ll,Rp(n)),i.buffers.color.setClear(ll.r,ll.g,ll.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:g}}function O_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,C,z,B,V){let $=!1,G=u(B,z,C);r!==G&&(r=G,c(r.object)),$=d(M,B,z,V),$&&m(M,B,z,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(M,C,z,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,z){let B=z.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let $=V[C.id];$===void 0&&($={},V[C.id]=$);let G=$[B];return G===void 0&&(G=f(l()),$[B]=G),G}function f(M){let C=[],z=[],B=[];for(let V=0;V<e;V++)C[V]=0,z[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,C,z,B){let V=r.attributes,$=C.attributes,G=0,st=z.getAttributes();for(let W in st)if(st[W].location>=0){let bt=V[W],It=$[W];if(It===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(It=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(It=M.instanceColor)),bt===void 0||bt.attribute!==It||It&&bt.data!==It.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function m(M,C,z,B){let V={},$=C.attributes,G=0,st=z.getAttributes();for(let W in st)if(st[W].location>=0){let bt=$[W];bt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(bt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(bt=M.instanceColor));let It={};It.attribute=bt,bt&&bt.data&&(It.data=bt.data),V[W]=It,G++}r.attributes=V,r.attributesNum=G,r.index=B}function v(){let M=r.newAttributes;for(let C=0,z=M.length;C<z;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let z=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;z[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),V[M]!==C&&(n.vertexAttribDivisor(M,C),V[M]=C)}function x(){let M=r.newAttributes,C=r.enabledAttributes;for(let z=0,B=C.length;z<B;z++)C[z]!==M[z]&&(n.disableVertexAttribArray(z),C[z]=0)}function y(M,C,z,B,V,$,G){G===!0?n.vertexAttribIPointer(M,C,z,V,$):n.vertexAttribPointer(M,C,z,B,V,$)}function _(M,C,z,B){v();let V=B.attributes,$=z.getAttributes(),G=C.defaultAttributeValues;for(let st in $){let W=$[st];if(W.location>=0){let dt=V[st];if(dt===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){let bt=dt.normalized,It=dt.itemSize,te=t.get(dt);if(te===void 0)continue;let ye=te.buffer,Z=te.type,ot=te.bytesPerElement,Lt=Z===n.INT||Z===n.UNSIGNED_INT||dt.gpuType===Ku;if(dt.isInterleavedBufferAttribute){let ct=dt.data,kt=ct.stride,Qt=dt.offset;if(ct.isInstancedInterleavedBuffer){for(let Yt=0;Yt<W.locationSize;Yt++)p(W.location+Yt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Yt=0;Yt<W.locationSize;Yt++)g(W.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let Yt=0;Yt<W.locationSize;Yt++)y(W.location+Yt,It/W.locationSize,Z,bt,kt*ot,(Qt+It/W.locationSize*Yt)*ot,Lt)}else{if(dt.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,dt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ct=0;ct<W.locationSize;ct++)g(W.location+ct);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let ct=0;ct<W.locationSize;ct++)y(W.location+ct,It/W.locationSize,Z,bt,It*ot,It/W.locationSize*ct*ot,Lt)}}else if(G!==void 0){let bt=G[st];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(W.location,bt);break;case 3:n.vertexAttrib3fv(W.location,bt);break;case 4:n.vertexAttrib4fv(W.location,bt);break;default:n.vertexAttrib1fv(W.location,bt)}}}}x()}function I(){L();for(let M in i){let C=i[M];for(let z in C){let B=C[z];for(let V in B)h(B[V].object),delete B[V];delete C[z]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let z in C){let B=C[z];for(let V in B)h(B[V].object),delete B[V];delete C[z]}delete i[M.id]}function P(M){for(let C in i){let z=i[C];if(z[M.id]===void 0)continue;let B=z[M.id];for(let V in B)h(B[V].object),delete B[V];delete z[M.id]}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function z_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function k_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Ii&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ds&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Hi&&!L)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:I,maxSamples:T}}function H_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ls,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,y=x*4,_=p.clippingState||null;l.value=_,_=h(m,f,y,d);for(let I=0;I!==y;++I)_[I]=e[I];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function V_(n){let t=new WeakMap;function e(o,a){return a===Ph?o.mapping=Jr:a===Lh&&(o.mapping=Kr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ph||a===Lh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new uu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var eo=class extends Pl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gr=4,Cd=[.125,.215,.35,.446,.526,.582],ar=20,uh=new eo,Id=new Ht,fh=null,dh=0,ph=0,mh=!1,sr=(1+Math.sqrt(5))/2,Hr=1/sr,Pd=[new A(-sr,Hr,0),new A(sr,Hr,0),new A(-Hr,0,sr),new A(Hr,0,sr),new A(0,sr,-Hr),new A(0,sr,Hr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],no=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fh,dh,ph),this._renderer.xr.enabled=mh,t.scissorTest=!1,cl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jr||t.mapping===Kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ki,minFilter:ki,generateMipmaps:!1,type:oi,format:Ii,colorSpace:oo,depthBuffer:!1},s=Ld(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G_(r)),this._blurMaterial=W_(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,uh)}_sceneToCubeUV(t,e,i,s){let a=new Pn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Id),h.toneMapping=Ps,h.autoClear=!1;let d=new Mn({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),m=new Ae(new ur,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(Id),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;cl(s,x*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Jr||t.mapping===Kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;cl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,uh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pd[(s-r-1)%Pd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ar-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):ar;g>ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ar}`);let p=[],x=0;for(let P=0;P<ar;++P){let L=P/v,b=Math.exp(-L*L/2);p.push(b),P===0?x+=b:P<g&&(x+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;let _=this._sizeLods[s],I=3*_*(s>y-Gr?s-y+Gr:0),T=4*(this._cubeSize-_);cl(e,I,T,3*_,2*_),l.setRenderTarget(e),l.render(u,uh)}};function G_(n){let t=[],e=[],i=[],s=n,r=n-Gr+1+Cd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Gr?l=Cd[o-n+Gr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){let P=T%3*2/3-1,L=T>2?0:-1,b=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];x.set(b,v*m*T),y.set(f,g*m*T);let M=[T,T,T,T,T,T];_.set(M,p*m*T)}let I=new Fe;I.setAttribute("position",new Ne(x,v)),I.setAttribute("uv",new Ne(y,g)),I.setAttribute("faceIndex",new Ne(_,p)),t.push(I),s>Gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ld(n,t,e){let i=new yn(n,t,e);return i.texture.mapping=jl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function W_(n,t,e){let i=new Float32Array(ar),s=new A(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Dd(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Ud(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function rf(){return`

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
	`}function X_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ph||l===Lh,h=l===Jr||l===Kr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new no(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new no(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function q_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$o("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Y_(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let y=0,_=x.length;y<_;y+=3){let I=x[y+0],T=x[y+1],P=x[y+2];f.push(I,T,T,P,P,I)}}else if(m!==void 0){let x=m.array;v=m.version;for(let y=0,_=x.length/3-1;y<_;y+=3){let I=y+0,T=y+1,P=y+2;f.push(I,T,T,P,P,I)}}else return;let g=new(Tp(f)?Il:Cl)(f,1);g.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Z_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function J_(n,t,e){let i=new WeakMap,s=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*I*4*u),P=new Tl(T,_,I,u);P.type=Hi,P.needsUpdate=!0;let L=y*4;for(let M=0;M<u;M++){let C=g[M],z=p[M],B=x[M],V=_*I*4*M;for(let $=0;$<C.count;$++){let G=$*L;d===!0&&(s.fromBufferAttribute(C,$),T[V+G+0]=s.x,T[V+G+1]=s.y,T[V+G+2]=s.z,T[V+G+3]=0),m===!0&&(s.fromBufferAttribute(z,$),T[V+G+4]=s.x,T[V+G+5]=s.y,T[V+G+6]=s.z,T[V+G+7]=0),v===!0&&(s.fromBufferAttribute(B,$),T[V+G+8]=s.x,T[V+G+9]=s.y,T[V+G+10]=s.z,T[V+G+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new J(_,I)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function K_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Dl=class extends Hn{constructor(t,e,i,s,r,o,a,l,c,h=qr){if(h!==qr&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qr&&(i=hr),i===void 0&&h===jr&&(i=Qr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ip=new Hn,Nd=new Dl(1,1),Pp=new Tl,Lp=new cu,Dp=new Ll,Fd=[],Bd=[],Od=new Float32Array(16),zd=new Float32Array(9),kd=new Float32Array(4);function lo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ec(n,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function nx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;kd.set(i),n.uniformMatrix2fv(this.addr,!1,kd),fn(e,i)}}function ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;zd.set(i),n.uniformMatrix3fv(this.addr,!1,zd),fn(e,i)}}function sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Od.set(i),n.uniformMatrix4fv(this.addr,!1,Od),fn(e,i)}}function rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nd.compareFunction=wp,r=Nd):r=Ip,e.setTexture2D(t||r,s)}function px(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lp,s)}function mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Dp,s)}function gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pp,s)}function vx(n){switch(n){case 5126:return Q_;case 35664:return j_;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function _x(n,t){n.uniform1fv(this.addr,t)}function xx(n,t){let e=lo(t,this.size,2);n.uniform2fv(this.addr,e)}function yx(n,t){let e=lo(t,this.size,3);n.uniform3fv(this.addr,e)}function Mx(n,t){let e=lo(t,this.size,4);n.uniform4fv(this.addr,e)}function Sx(n,t){let e=lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bx(n,t){let e=lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ex(n,t){let e=lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wx(n,t){n.uniform1iv(this.addr,t)}function Tx(n,t){n.uniform2iv(this.addr,t)}function Ax(n,t){n.uniform3iv(this.addr,t)}function Rx(n,t){n.uniform4iv(this.addr,t)}function Cx(n,t){n.uniform1uiv(this.addr,t)}function Ix(n,t){n.uniform2uiv(this.addr,t)}function Px(n,t){n.uniform3uiv(this.addr,t)}function Lx(n,t){n.uniform4uiv(this.addr,t)}function Dx(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ip,r[o])}function Ux(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lp,r[o])}function Nx(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Dp,r[o])}function Fx(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pp,r[o])}function Bx(n){switch(n){case 5126:return _x;case 35664:return xx;case 35665:return yx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return Ex;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Ix;case 36295:return Px;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}var fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vx(e.type)}},du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bx(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Hd(n,t){n.seq.push(t),n.map[t.id]=t}function Ox(n,t,e){let i=n.name,s=i.length;for(gh.lastIndex=0;;){let r=gh.exec(i),o=gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hd(e,c===void 0?new fu(a,n,t):new du(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new pu(a),Hd(e,u)),e=u}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ox(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Vd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var zx=37297,kx=0;function Hx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Gd=new se;function Vx(n){fe._getMatrix(Gd,fe.workingColorSpace,n);let t=`mat3( ${Gd.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case tc:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hx(n.getShaderSource(t),o)}else return s}function Gx(n,t){let e=Vx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wx(n,t){let e;switch(t){case qu:e="Linear";break;case Yu:e="Reinhard";break;case Zu:e="Cineon";break;case $u:e="ACESFilmic";break;case Ju:e="AgX";break;case ma:e="Neutral";break;case Sg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hl=new A;function Xx(){fe.getLuminanceCoefficients(hl);let n=hl.x.toFixed(4),t=hl.y.toFixed(4),e=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function Yx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Jo(n){return n!==""}function Xd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(n){return n.replace($x,Kx)}var Jx=new Map;function Kx(n,t){let e=ae[t];if(e===void 0){let i=Jx.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return mu(e)}var Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(n){return n.replace(Qx,jx)}function jx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ty(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===as&&(t="SHADOWMAP_TYPE_VSM"),t}function ey(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Jr:case Kr:t="ENVMAP_TYPE_CUBE";break;case jl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ny(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Kr&&(t="ENVMAP_MODE_REFRACTION"),t}function iy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dp:t="ENVMAP_BLENDING_MULTIPLY";break;case yg:t="ENVMAP_BLENDING_MIX";break;case Mg:t="ENVMAP_BLENDING_ADD";break}return t}function sy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ry(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ty(e),c=ey(e),h=ny(e),u=iy(e),f=sy(e),d=qx(e),m=Yx(r),v=s.createProgram(),g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Jo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(g=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ps?"#define TONE_MAPPING":"",e.toneMapping!==Ps?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ps?Wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Gx("linearToOutputTexel",e.outputColorSpace),Xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jo).join(`
`)),o=mu(o),o=Xd(o,e),o=qd(o,e),a=mu(a),a=Xd(a,e),a=qd(a,e),o=Yd(o),a=Yd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+g+o,_=x+p+a,I=Vd(s,s.VERTEX_SHADER,y),T=Vd(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(C){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(I).trim(),V=s.getShaderInfoLog(T).trim(),$=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,T);else{let st=Wd(s,I,"vertex"),W=Wd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+st+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||V==="")&&(G=!1);G&&(C.diagnostics={runnable:$,programLog:z,vertexShader:{log:B,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(I),s.deleteShader(T),L=new Zr(s,v),b=Zx(s,v)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,zx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}var oy=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vu(t),e.set(t,i)),i}},vu=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ay(n,t,e,i,s,r,o){let a=new Rl,l=new gu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,C,z,B){let V=z.fog,$=B.geometry,G=b.isMeshStandardMaterial?z.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),W=st&&st.mapping===jl?st.image.height:null,dt=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,It=bt!==void 0?bt.length:0,te=0;$.morphAttributes.position!==void 0&&(te=1),$.morphAttributes.normal!==void 0&&(te=2),$.morphAttributes.color!==void 0&&(te=3);let ye,Z,ot,Lt;if(dt){let Te=zi[dt];ye=Te.vertexShader,Z=Te.fragmentShader}else ye=b.vertexShader,Z=b.fragmentShader,l.update(b),ot=l.getVertexShaderID(b),Lt=l.getFragmentShaderID(b);let ct=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),Qt=B.isInstancedMesh===!0,Yt=B.isBatchedMesh===!0,ge=!!b.map,Q=!!b.matcap,rt=!!st,R=!!b.aoMap,Ot=!!b.lightMap,tt=!!b.bumpMap,Tt=!!b.normalMap,ft=!!b.displacementMap,Xt=!!b.emissiveMap,Et=!!b.metalnessMap,w=!!b.roughnessMap,S=b.anisotropy>0,O=b.clearcoat>0,q=b.dispersion>0,j=b.iridescence>0,Y=b.sheen>0,Dt=b.transmission>0,gt=S&&!!b.anisotropyMap,wt=O&&!!b.clearcoatMap,ce=O&&!!b.clearcoatNormalMap,nt=O&&!!b.clearcoatRoughnessMap,At=j&&!!b.iridescenceMap,qt=j&&!!b.iridescenceThicknessMap,Kt=Y&&!!b.sheenColorMap,Rt=Y&&!!b.sheenRoughnessMap,pe=!!b.specularMap,oe=!!b.specularColorMap,ze=!!b.specularIntensityMap,D=Dt&&!!b.transmissionMap,vt=Dt&&!!b.thicknessMap,X=!!b.gradientMap,K=!!b.alphaMap,St=b.alphaTest>0,yt=!!b.alphaHash,ne=!!b.extensions,tn=Ps;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(tn=n.toneMapping);let Rn={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:ye,fragmentShader:Z,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:Lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Yt,batchingColor:Yt&&B._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&B.instanceColor!==null,instancingMorph:Qt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:oo,alphaToCoverage:!!b.alphaToCoverage,map:ge,matcap:Q,envMap:rt,envMapMode:rt&&st.mapping,envMapCubeUVHeight:W,aoMap:R,lightMap:Ot,bumpMap:tt,normalMap:Tt,displacementMap:f&&ft,emissiveMap:Xt,normalMapObjectSpace:Tt&&b.normalMapType===Tg,normalMapTangentSpace:Tt&&b.normalMapType===Ep,metalnessMap:Et,roughnessMap:w,anisotropy:S,anisotropyMap:gt,clearcoat:O,clearcoatMap:wt,clearcoatNormalMap:ce,clearcoatRoughnessMap:nt,dispersion:q,iridescence:j,iridescenceMap:At,iridescenceThicknessMap:qt,sheen:Y,sheenColorMap:Kt,sheenRoughnessMap:Rt,specularMap:pe,specularColorMap:oe,specularIntensityMap:ze,transmission:Dt,transmissionMap:D,thicknessMap:vt,gradientMap:X,opaque:b.transparent===!1&&b.blending===Xr&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:St,alphaHash:yt,combine:b.combine,mapUv:ge&&v(b.map.channel),aoMapUv:R&&v(b.aoMap.channel),lightMapUv:Ot&&v(b.lightMap.channel),bumpMapUv:tt&&v(b.bumpMap.channel),normalMapUv:Tt&&v(b.normalMap.channel),displacementMapUv:ft&&v(b.displacementMap.channel),emissiveMapUv:Xt&&v(b.emissiveMap.channel),metalnessMapUv:Et&&v(b.metalnessMap.channel),roughnessMapUv:w&&v(b.roughnessMap.channel),anisotropyMapUv:gt&&v(b.anisotropyMap.channel),clearcoatMapUv:wt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(b.sheenRoughnessMap.channel),specularMapUv:pe&&v(b.specularMap.channel),specularColorMapUv:oe&&v(b.specularColorMap.channel),specularIntensityMapUv:ze&&v(b.specularIntensityMap.channel),transmissionMapUv:D&&v(b.transmissionMap.channel),thicknessMapUv:vt&&v(b.thicknessMap.channel),alphaMapUv:K&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Tt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(ge||K),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:tn,decodeVideoTexture:ge&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===be,decodeVideoTextureEmissive:Xt&&b.emissiveMap.isVideoTexture===!0&&fe.getTransfer(b.emissiveMap.colorSpace)===be,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cs,flipSided:b.side===Ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rn.vertexUv1s=c.has(1),Rn.vertexUv2s=c.has(2),Rn.vertexUv3s=c.has(3),c.clear(),Rn}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=m[b.type],C;if(M){let z=zi[M];C=zs.clone(z.uniforms)}else C=b.uniforms;return C}function I(b,M){let C;for(let z=0,B=h.length;z<B;z++){let V=h[z];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new ry(n,M,b,r),h.push(C)),C}function T(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function P(b){l.remove(b)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:L}}function ly(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function cy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $d(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,m,v,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||cy),i.length>1&&i.sort(f||$d),s.length>1&&s.sort(f||$d)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function hy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Jd,n.set(i,[o])):s>=r.length?(o=new Jd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function uy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Ht};break;case"SpotLight":e={position:new A,direction:new A,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dy=0;function py(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function my(n){let t=new uy,e=fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,r=new re,o=new re;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,y=0,_=0,I=0,T=0,P=0;c.sort(py);for(let b=0,M=c.length;b<M;b++){let C=c[b],z=C.color,B=C.intensity,V=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*B,u+=z.g*B,f+=z.b*B;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],B);P++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let st=C.shadow,W=e.get(C);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=C.shadow.matrix,x++}i.directional[d]=G,d++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(z).multiplyScalar(B),G.distance=V,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[v]=G;let st=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,st.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[v]=st.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=$,_++}v++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(z).multiplyScalar(B),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=G,g++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let st=C.shadow,W=e.get(C);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,W.shadowCameraNear=st.camera.near,W.shadowCameraFar=st.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=G,m++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(B),G.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[p]=G,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==I||L.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,L.directionalLength=d,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=I,L.numLightProbes=P,i.version=dy++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function Kd(n){let t=new my(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function gy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kd(n),t.set(s,[a])):r>=o.length?(a=new Kd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var _u=class extends Ns{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xu=class extends Ns{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xy(n,t,e){let i=new sa,s=new J,r=new J,o=new Ce,a=new _u({depthPacking:wg}),l=new xu,c={},h=e.maxTextureSize,u={[Gi]:Ln,[Ln]:Gi,[cs]:cs},f=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:vy,fragmentShader:_y}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ae(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fp;let p=this.type;this.render=function(T,P,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Vi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let B=p!==as&&this.type===as,V=p===as&&this.type!==as;for(let $=0,G=T.length;$<G;$++){let st=T[$],W=st.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let dt=W.getFrameExtents();if(s.multiply(dt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,W.mapSize.y=r.y)),W.map===null||B===!0||V===!0){let It=this.type!==as?{minFilter:ri,magFilter:ri}:{};W.map!==null&&W.map.dispose(),W.map=new yn(s.x,s.y,It),W.map.texture.name=st.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let bt=W.getViewportCount();for(let It=0;It<bt;It++){let te=W.getViewport(It);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),z.viewport(o),W.updateMatrices(st,It),i=W.getFrustum(),_(P,L,W.camera,st,this.type)}W.isPointLightShadow!==!0&&this.type===as&&x(W,L),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,C)};function x(T,P){let L=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new yn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,L,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,L,d,v,null)}function y(T,P,L,b){let M=null,C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=L.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let z=M.uuid,B=P.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let $=V[B];$===void 0&&($=M.clone(),V[B]=$,P.addEventListener("dispose",I)),M=$}if(M.visible=P.visible,M.wireframe=P.wireframe,b===as?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=L}return M}function _(T,P,L,b,M){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===as)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let B=t.update(T),V=T.material;if(Array.isArray(V)){let $=B.groups;for(let G=0,st=$.length;G<st;G++){let W=$[G],dt=V[W.materialIndex];if(dt&&dt.visible){let bt=y(T,dt,b,M);T.onBeforeShadow(n,T,P,L,B,bt,W),n.renderBufferDirect(L,null,B,bt,T,W),T.onAfterShadow(n,T,P,L,B,bt,W)}}}else if(V.visible){let $=y(T,V,b,M);T.onBeforeShadow(n,T,P,L,B,$,null),n.renderBufferDirect(L,null,B,$,T,null),T.onAfterShadow(n,T,P,L,B,$,null)}}let z=T.children;for(let B=0,V=z.length;B<V;B++)_(z[B],P,L,b,M)}function I(T){T.target.removeEventListener("dispose",I);for(let L in c){let b=c[L],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var yy={[Eh]:wh,[Th]:Ch,[Ah]:Ih,[$r]:Rh,[wh]:Eh,[Ch]:Th,[Ih]:Ah,[Rh]:$r};function My(n,t){function e(){let D=!1,vt=new Ce,X=null,K=new Ce(0,0,0,0);return{setMask:function(St){X!==St&&!D&&(n.colorMask(St,St,St,St),X=St)},setLocked:function(St){D=St},setClear:function(St,yt,ne,tn,Rn){Rn===!0&&(St*=tn,yt*=tn,ne*=tn),vt.set(St,yt,ne,tn),K.equals(vt)===!1&&(n.clearColor(St,yt,ne,tn),K.copy(vt))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function i(){let D=!1,vt=!1,X=null,K=null,St=null;return{setReversed:function(yt){if(vt!==yt){let ne=t.get("EXT_clip_control");vt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let tn=St;St=null,this.setClear(tn)}vt=yt},getReversed:function(){return vt},setTest:function(yt){yt?ct(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(yt){X!==yt&&!D&&(n.depthMask(yt),X=yt)},setFunc:function(yt){if(vt&&(yt=yy[yt]),K!==yt){switch(yt){case Eh:n.depthFunc(n.NEVER);break;case wh:n.depthFunc(n.ALWAYS);break;case Th:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case Ah:n.depthFunc(n.EQUAL);break;case Rh:n.depthFunc(n.GEQUAL);break;case Ch:n.depthFunc(n.GREATER);break;case Ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=yt}},setLocked:function(yt){D=yt},setClear:function(yt){St!==yt&&(vt&&(yt=1-yt),n.clearDepth(yt),St=yt)},reset:function(){D=!1,X=null,K=null,St=null,vt=!1}}}function s(){let D=!1,vt=null,X=null,K=null,St=null,yt=null,ne=null,tn=null,Rn=null;return{setTest:function(Te){D||(Te?ct(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Te){vt!==Te&&!D&&(n.stencilMask(Te),vt=Te)},setFunc:function(Te,wi,ts){(X!==Te||K!==wi||St!==ts)&&(n.stencilFunc(Te,wi,ts),X=Te,K=wi,St=ts)},setOp:function(Te,wi,ts){(yt!==Te||ne!==wi||tn!==ts)&&(n.stencilOp(Te,wi,ts),yt=Te,ne=wi,tn=ts)},setLocked:function(Te){D=Te},setClear:function(Te){Rn!==Te&&(n.clearStencil(Te),Rn=Te)},reset:function(){D=!1,vt=null,X=null,K=null,St=null,yt=null,ne=null,tn=null,Rn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,I=null,T=null,P=new Ht(0,0,0),L=0,b=!1,M=null,C=null,z=null,B=null,V=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,st=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=st>=2);let dt=null,bt={},It=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),ye=new Ce().fromArray(It),Z=new Ce().fromArray(te);function ot(D,vt,X,K){let St=new Uint8Array(4),yt=n.createTexture();n.bindTexture(D,yt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<X;ne++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(vt+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return yt}let Lt={};Lt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(n.DEPTH_TEST),o.setFunc($r),tt(!1),Tt(td),ct(n.CULL_FACE),R(Vi);function ct(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function kt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Qt(D,vt){return u[D]!==vt?(n.bindFramebuffer(D,vt),u[D]=vt,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Yt(D,vt){let X=d,K=!1;if(D){X=f.get(vt),X===void 0&&(X=[],f.set(vt,X));let St=D.textures;if(X.length!==St.length||X[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,ne=St.length;yt<ne;yt++)X[yt]=n.COLOR_ATTACHMENT0+yt;X.length=St.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function ge(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let Q={[rr]:n.FUNC_ADD,[ig]:n.FUNC_SUBTRACT,[sg]:n.FUNC_REVERSE_SUBTRACT};Q[rg]=n.MIN,Q[og]=n.MAX;let rt={[ag]:n.ZERO,[lg]:n.ONE,[cg]:n.SRC_COLOR,[Sh]:n.SRC_ALPHA,[mg]:n.SRC_ALPHA_SATURATE,[dg]:n.DST_COLOR,[ug]:n.DST_ALPHA,[hg]:n.ONE_MINUS_SRC_COLOR,[bh]:n.ONE_MINUS_SRC_ALPHA,[pg]:n.ONE_MINUS_DST_COLOR,[fg]:n.ONE_MINUS_DST_ALPHA,[gg]:n.CONSTANT_COLOR,[vg]:n.ONE_MINUS_CONSTANT_COLOR,[_g]:n.CONSTANT_ALPHA,[xg]:n.ONE_MINUS_CONSTANT_ALPHA};function R(D,vt,X,K,St,yt,ne,tn,Rn,Te){if(D===Vi){v===!0&&(kt(n.BLEND),v=!1);return}if(v===!1&&(ct(n.BLEND),v=!0),D!==ng){if(D!==g||Te!==b){if((p!==rr||_!==rr)&&(n.blendEquation(n.FUNC_ADD),p=rr,_=rr),Te)switch(D){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.ONE,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,y=null,I=null,T=null,P.set(0,0,0),L=0,g=D,b=Te}return}St=St||vt,yt=yt||X,ne=ne||K,(vt!==p||St!==_)&&(n.blendEquationSeparate(Q[vt],Q[St]),p=vt,_=St),(X!==x||K!==y||yt!==I||ne!==T)&&(n.blendFuncSeparate(rt[X],rt[K],rt[yt],rt[ne]),x=X,y=K,I=yt,T=ne),(tn.equals(P)===!1||Rn!==L)&&(n.blendColor(tn.r,tn.g,tn.b,Rn),P.copy(tn),L=Rn),g=D,b=!1}function Ot(D,vt){D.side===cs?kt(n.CULL_FACE):ct(n.CULL_FACE);let X=D.side===Ln;vt&&(X=!X),tt(X),D.blending===Xr&&D.transparent===!1?R(Vi):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Xt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function Tt(D){D!==tg?(ct(n.CULL_FACE),D!==C&&(D===td?n.cullFace(n.BACK):D===eg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),C=D}function ft(D){D!==z&&(G&&n.lineWidth(D),z=D)}function Xt(D,vt,X){D?(ct(n.POLYGON_OFFSET_FILL),(B!==vt||V!==X)&&(n.polygonOffset(vt,X),B=vt,V=X)):kt(n.POLYGON_OFFSET_FILL)}function Et(D){D?ct(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function w(D){D===void 0&&(D=n.TEXTURE0+$-1),dt!==D&&(n.activeTexture(D),dt=D)}function S(D,vt,X){X===void 0&&(dt===null?X=n.TEXTURE0+$-1:X=dt);let K=bt[X];K===void 0&&(K={type:void 0,texture:void 0},bt[X]=K),(K.type!==D||K.texture!==vt)&&(dt!==X&&(n.activeTexture(X),dt=X),n.bindTexture(D,vt||Lt[D]),K.type=D,K.texture=vt)}function O(){let D=bt[dt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Kt(D){ye.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ye.copy(D))}function Rt(D){Z.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function pe(D,vt){let X=c.get(vt);X===void 0&&(X=new WeakMap,c.set(vt,X));let K=X.get(D);K===void 0&&(K=n.getUniformBlockIndex(vt,D.name),X.set(D,K))}function oe(D,vt){let K=c.get(vt).get(D);l.get(vt)!==K&&(n.uniformBlockBinding(vt,K,D.__bindingPointIndex),l.set(vt,K))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},dt=null,bt={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,I=null,T=null,P=new Ht(0,0,0),L=0,b=!1,M=null,C=null,z=null,B=null,V=null,ye.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:kt,bindFramebuffer:Qt,drawBuffers:Yt,useProgram:ge,setBlending:R,setMaterial:Ot,setFlipSided:tt,setCullFace:Tt,setLineWidth:ft,setPolygonOffset:Xt,setScissorTest:Et,activeTexture:w,bindTexture:S,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:j,texImage2D:At,texImage3D:qt,updateUBOMapping:pe,uniformBlockBinding:oe,texStorage2D:ce,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:Dt,compressedTexSubImage2D:gt,compressedTexSubImage3D:wt,scissor:Kt,viewport:Rt,reset:ze}}function Qd(n,t,e,i){let s=Sy(i);switch(e){case _p:return n*t;case yp:return n*t;case Mp:return n*t*2;case tf:return n*t/s.components*s.byteLength;case ef:return n*t/s.components*s.byteLength;case Sp:return n*t*2/s.components*s.byteLength;case nf:return n*t*2/s.components*s.byteLength;case xp:return n*t*3/s.components*s.byteLength;case Ii:return n*t*4/s.components*s.byteLength;case sf:return n*t*4/s.components*s.byteLength;case _l:case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uh:case Fh:return Math.max(n,16)*Math.max(t,8)/4;case Dh:case Nh:return Math.max(n,8)*Math.max(t,8)/2;case Bh:case Oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sl:case tu:case eu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bp:case nu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case iu:case su:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sy(n){switch(n){case ds:case mp:return{byteLength:1,components:1};case na:case gp:case oi:return{byteLength:2,components:1};case Qu:case ju:return{byteLength:2,components:4};case hr:case Ku:case Hi:return{byteLength:4,components:1};case vp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function by(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new J,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return d?new OffscreenCanvas(w,S):ia("canvas")}function v(w,S,O){let q=1,j=Et(w);if((j.width>O||j.height>O)&&(q=O/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor(q*j.width),Dt=Math.floor(q*j.height);u===void 0&&(u=m(Y,Dt));let gt=S?m(Y,Dt):u;return gt.width=Y,gt.height=Dt,gt.getContext("2d").drawImage(w,0,0,Y,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Dt+")."),gt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,S,O,q,j=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=S;if(S===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),S===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),S===n.RGBA){let Dt=j?tc:fe.getTransfer(q);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=Dt===be?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(w,S){let O;return w?S===null||S===hr||S===Qr?O=n.DEPTH24_STENCIL8:S===Hi?O=n.DEPTH32F_STENCIL8:S===na&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hr||S===Qr?O=n.DEPTH_COMPONENT24:S===Hi?O=n.DEPTH_COMPONENT32F:S===na&&(O=n.DEPTH_COMPONENT16),O}function I(w,S){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==ri&&w.minFilter!==ki?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),L(S),S.isVideoTexture&&h.delete(S)}function P(w){let S=w.target;S.removeEventListener("dispose",P),M(S)}function L(w){let S=i.get(w);if(S.__webglInit===void 0)return;let O=w.source,q=f.get(O);if(q){let j=q[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(w),Object.keys(q).length===0&&f.delete(O)}i.remove(w)}function b(w){let S=i.get(w);n.deleteTexture(S.__webglTexture);let O=w.source,q=f.get(O);delete q[S.__cacheKey],o.memory.textures--}function M(w){let S=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let j=0;j<S.__webglFramebuffer[q].length;j++)n.deleteFramebuffer(S.__webglFramebuffer[q][j]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=w.textures;for(let q=0,j=O.length;q<j;q++){let Y=i.get(O[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(O[q])}i.remove(w)}let C=0;function z(){C=0}function B(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function V(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function $(w,S){let O=i.get(w);if(w.isVideoTexture&&ft(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){let q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,w,S);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+S)}function G(w,S){let O=i.get(w);if(w.version>0&&O.__version!==w.version){Z(O,w,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+S)}function st(w,S){let O=i.get(w);if(w.version>0&&O.__version!==w.version){Z(O,w,S);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+S)}function W(w,S){let O=i.get(w);if(w.version>0&&O.__version!==w.version){ot(O,w,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+S)}let dt={[Ls]:n.REPEAT,[lr]:n.CLAMP_TO_EDGE,[ea]:n.MIRRORED_REPEAT},bt={[ri]:n.NEAREST,[bg]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[ki]:n.LINEAR,[Hc]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},It={[Ag]:n.NEVER,[Dg]:n.ALWAYS,[Rg]:n.LESS,[wp]:n.LEQUAL,[Cg]:n.EQUAL,[Lg]:n.GEQUAL,[Ig]:n.GREATER,[Pg]:n.NOTEQUAL};function te(w,S){if(S.type===Hi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ki||S.magFilter===Hc||S.magFilter===Wa||S.magFilter===cr||S.minFilter===ki||S.minFilter===Hc||S.minFilter===Wa||S.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,dt[S.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,dt[S.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,dt[S.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,bt[S.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,bt[S.minFilter]),S.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,It[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ri||S.minFilter!==Wa&&S.minFilter!==cr||S.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ye(w,S){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let q=S.source,j=f.get(q);j===void 0&&(j={},f.set(q,j));let Y=V(S);if(Y!==w.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[Y].usedTimes++;let Dt=j[w.__cacheKey];Dt!==void 0&&(j[w.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(S)),w.__cacheKey=Y,w.__webglTexture=j[Y].texture}return O}function Z(w,S,O){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);let j=ye(w,S),Y=S.source;e.bindTexture(q,w.__webglTexture,n.TEXTURE0+O);let Dt=i.get(Y);if(Y.version!==Dt.__version||j===!0){e.activeTexture(n.TEXTURE0+O);let gt=fe.getPrimaries(fe.workingColorSpace),wt=S.colorSpace===Is?null:fe.getPrimaries(S.colorSpace),ce=S.colorSpace===Is||gt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let nt=v(S.image,!1,s.maxTextureSize);nt=Xt(S,nt);let At=r.convert(S.format,S.colorSpace),qt=r.convert(S.type),Kt=y(S.internalFormat,At,qt,S.colorSpace,S.isVideoTexture);te(q,S);let Rt,pe=S.mipmaps,oe=S.isVideoTexture!==!0,ze=Dt.__version===void 0||j===!0,D=Y.dataReady,vt=I(S,nt);if(S.isDepthTexture)Kt=_(S.format===jr,S.type),ze&&(oe?e.texStorage2D(n.TEXTURE_2D,1,Kt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Kt,nt.width,nt.height,0,At,qt,null));else if(S.isDataTexture)if(pe.length>0){oe&&ze&&e.texStorage2D(n.TEXTURE_2D,vt,Kt,pe[0].width,pe[0].height);for(let X=0,K=pe.length;X<K;X++)Rt=pe[X],oe?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Rt.width,Rt.height,At,qt,Rt.data):e.texImage2D(n.TEXTURE_2D,X,Kt,Rt.width,Rt.height,0,At,qt,Rt.data);S.generateMipmaps=!1}else oe?(ze&&e.texStorage2D(n.TEXTURE_2D,vt,Kt,nt.width,nt.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,At,qt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Kt,nt.width,nt.height,0,At,qt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&ze&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Kt,pe[0].width,pe[0].height,nt.depth);for(let X=0,K=pe.length;X<K;X++)if(Rt=pe[X],S.format!==Ii)if(At!==null)if(oe){if(D)if(S.layerUpdates.size>0){let St=Qd(Rt.width,Rt.height,S.format,S.type);for(let yt of S.layerUpdates){let ne=Rt.data.subarray(yt*St/Rt.data.BYTES_PER_ELEMENT,(yt+1)*St/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,yt,Rt.width,Rt.height,1,At,ne)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Rt.width,Rt.height,nt.depth,At,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Kt,Rt.width,Rt.height,nt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Rt.width,Rt.height,nt.depth,At,qt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Kt,Rt.width,Rt.height,nt.depth,0,At,qt,Rt.data)}else{oe&&ze&&e.texStorage2D(n.TEXTURE_2D,vt,Kt,pe[0].width,pe[0].height);for(let X=0,K=pe.length;X<K;X++)Rt=pe[X],S.format!==Ii?At!==null?oe?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Kt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Rt.width,Rt.height,At,qt,Rt.data):e.texImage2D(n.TEXTURE_2D,X,Kt,Rt.width,Rt.height,0,At,qt,Rt.data)}else if(S.isDataArrayTexture)if(oe){if(ze&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Kt,nt.width,nt.height,nt.depth),D)if(S.layerUpdates.size>0){let X=Qd(nt.width,nt.height,S.format,S.type);for(let K of S.layerUpdates){let St=nt.data.subarray(K*X/nt.data.BYTES_PER_ELEMENT,(K+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,At,qt,St)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,At,qt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Kt,nt.width,nt.height,nt.depth,0,At,qt,nt.data);else if(S.isData3DTexture)oe?(ze&&e.texStorage3D(n.TEXTURE_3D,vt,Kt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,At,qt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Kt,nt.width,nt.height,nt.depth,0,At,qt,nt.data);else if(S.isFramebufferTexture){if(ze)if(oe)e.texStorage2D(n.TEXTURE_2D,vt,Kt,nt.width,nt.height);else{let X=nt.width,K=nt.height;for(let St=0;St<vt;St++)e.texImage2D(n.TEXTURE_2D,St,Kt,X,K,0,At,qt,null),X>>=1,K>>=1}}else if(pe.length>0){if(oe&&ze){let X=Et(pe[0]);e.texStorage2D(n.TEXTURE_2D,vt,Kt,X.width,X.height)}for(let X=0,K=pe.length;X<K;X++)Rt=pe[X],oe?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,At,qt,Rt):e.texImage2D(n.TEXTURE_2D,X,Kt,At,qt,Rt);S.generateMipmaps=!1}else if(oe){if(ze){let X=Et(nt);e.texStorage2D(n.TEXTURE_2D,vt,Kt,X.width,X.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,qt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Kt,At,qt,nt);g(S)&&p(q),Dt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ot(w,S,O){if(S.image.length!==6)return;let q=ye(w,S),j=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);let Y=i.get(j);if(j.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+O);let Dt=fe.getPrimaries(fe.workingColorSpace),gt=S.colorSpace===Is?null:fe.getPrimaries(S.colorSpace),wt=S.colorSpace===Is||Dt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ce=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,At=[];for(let K=0;K<6;K++)!ce&&!nt?At[K]=v(S.image[K],!0,s.maxCubemapSize):At[K]=nt?S.image[K].image:S.image[K],At[K]=Xt(S,At[K]);let qt=At[0],Kt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),pe=y(S.internalFormat,Kt,Rt,S.colorSpace),oe=S.isVideoTexture!==!0,ze=Y.__version===void 0||q===!0,D=j.dataReady,vt=I(S,qt);te(n.TEXTURE_CUBE_MAP,S);let X;if(ce){oe&&ze&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,pe,qt.width,qt.height);for(let K=0;K<6;K++){X=At[K].mipmaps;for(let St=0;St<X.length;St++){let yt=X[St];S.format!==Ii?Kt!==null?oe?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,0,0,yt.width,yt.height,Kt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,pe,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,0,0,yt.width,yt.height,Kt,Rt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,pe,yt.width,yt.height,0,Kt,Rt,yt.data)}}}else{if(X=S.mipmaps,oe&&ze){X.length>0&&vt++;let K=Et(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,pe,K.width,K.height)}for(let K=0;K<6;K++)if(nt){oe?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,At[K].width,At[K].height,Kt,Rt,At[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,pe,At[K].width,At[K].height,0,Kt,Rt,At[K].data);for(let St=0;St<X.length;St++){let ne=X[St].image[K].image;oe?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,0,0,ne.width,ne.height,Kt,Rt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,pe,ne.width,ne.height,0,Kt,Rt,ne.data)}}else{oe?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Kt,Rt,At[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,pe,Kt,Rt,At[K]);for(let St=0;St<X.length;St++){let yt=X[St];oe?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,0,0,Kt,Rt,yt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,pe,Kt,Rt,yt.image[K])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),Y.__version=j.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Lt(w,S,O,q,j,Y){let Dt=r.convert(O.format,O.colorSpace),gt=r.convert(O.type),wt=y(O.internalFormat,Dt,gt,O.colorSpace),ce=i.get(S),nt=i.get(O);if(nt.__renderTarget=S,!ce.__hasExternalTextures){let At=Math.max(1,S.width>>Y),qt=Math.max(1,S.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,wt,At,qt,S.depth,0,Dt,gt,null):e.texImage2D(j,Y,wt,At,qt,0,Dt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,j,nt.__webglTexture,0,tt(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,j,nt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(w,S,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),S.depthBuffer){let q=S.depthTexture,j=q&&q.isDepthTexture?q.type:null,Y=_(S.stencilBuffer,j),Dt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=tt(S);Tt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,Y,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,w)}else{let q=S.textures;for(let j=0;j<q.length;j++){let Y=q[j],Dt=r.convert(Y.format,Y.colorSpace),gt=r.convert(Y.type),wt=y(Y.internalFormat,Dt,gt,Y.colorSpace),ce=tt(S);O&&Tt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,wt,S.width,S.height):Tt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,wt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,wt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let j=q.__webglTexture,Y=tt(S);if(S.depthTexture.format===qr)Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(S.depthTexture.format===jr)Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Qt(w){let S=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=q}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");kt(S.__webglFramebuffer,w)}else if(O){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),ct(S.__webglDepthbuffer[q],w,!1);else{let j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ct(S.__webglDepthbuffer,w,!1);else{let q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(w,S,O){let q=i.get(w);S!==void 0&&Lt(q.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Qt(w)}function ge(w){let S=w.texture,O=i.get(w),q=i.get(S);w.addEventListener("dispose",P);let j=w.textures,Y=w.isWebGLCubeRenderTarget===!0,Dt=j.length>1;if(Dt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[gt]=[];for(let wt=0;wt<S.mipmaps.length;wt++)O.__webglFramebuffer[gt][wt]=n.createFramebuffer()}else O.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)O.__webglFramebuffer[gt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let gt=0,wt=j.length;gt<wt;gt++){let ce=i.get(j[gt]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Tt(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let gt=0;gt<j.length;gt++){let wt=j[gt];O.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[gt]);let ce=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),At=y(wt.internalFormat,ce,nt,wt.colorSpace,w.isXRRenderTarget===!0),qt=tt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,At,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,O.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),te(n.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)Lt(O.__webglFramebuffer[gt][wt],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else Lt(O.__webglFramebuffer[gt],w,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let gt=0,wt=j.length;gt<wt;gt++){let ce=j[gt],nt=i.get(ce);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),te(n.TEXTURE_2D,ce),Lt(O.__webglFramebuffer,w,ce,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),g(ce)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(gt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),te(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)Lt(O.__webglFramebuffer[wt],w,S,n.COLOR_ATTACHMENT0,gt,wt);else Lt(O.__webglFramebuffer,w,S,n.COLOR_ATTACHMENT0,gt,0);g(S)&&p(gt),e.unbindTexture()}w.depthBuffer&&Qt(w)}function Q(w){let S=w.textures;for(let O=0,q=S.length;O<q;O++){let j=S[O];if(g(j)){let Y=x(w),Dt=i.get(j).__webglTexture;e.bindTexture(Y,Dt),p(Y),e.unbindTexture()}}}let rt=[],R=[];function Ot(w){if(w.samples>0){if(Tt(w)===!1){let S=w.textures,O=w.width,q=w.height,j=n.COLOR_BUFFER_BIT,Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(w),gt=S.length>1;if(gt)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);let ce=i.get(S[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,O,q,0,0,O,q,j,n.NEAREST),l===!0&&(rt.length=0,R.length=0,rt.push(n.COLOR_ATTACHMENT0+wt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(rt.push(Y),R.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);let ce=i.get(S[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,ce,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function tt(w){return Math.min(s.maxSamples,w.samples)}function Tt(w){let S=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ft(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function Xt(w,S){let O=w.colorSpace,q=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==oo&&O!==Is&&(fe.getTransfer(O)===be?(q!==Ii||j!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Et(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=st,this.setTextureCube=W,this.rebindTextures=Yt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Tt}function Ey(n,t){function e(i,s=Is){let r,o=fe.getTransfer(s);if(i===ds)return n.UNSIGNED_BYTE;if(i===Qu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mp)return n.BYTE;if(i===gp)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===Ku)return n.INT;if(i===hr)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===_p)return n.ALPHA;if(i===xp)return n.RGB;if(i===Ii)return n.RGBA;if(i===yp)return n.LUMINANCE;if(i===Mp)return n.LUMINANCE_ALPHA;if(i===qr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===tf)return n.RED;if(i===ef)return n.RED_INTEGER;if(i===Sp)return n.RG;if(i===nf)return n.RG_INTEGER;if(i===sf)return n.RGBA_INTEGER;if(i===_l||i===xl||i===yl||i===Ml)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dh||i===Uh||i===Nh||i===Fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bh||i===Oh||i===zh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bh||i===Oh)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kh||i===Hh||i===Vh||i===Gh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===$h||i===Jh||i===Kh||i===Qh||i===jh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$h)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===tu||i===eu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sl)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bp||i===nu||i===iu||i===su)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var yu=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ee=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},wy={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qe({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Ds{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=new Mu,g=e.getContextAttributes(),p=null,x=null,y=[],_=[],I=new J,T=null,P=new Pn;P.viewport=new Ce;let L=new Pn;L.viewport=new Ce;let b=[P,L],M=new yu,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=y[Z];return ot===void 0&&(ot=new Ko,y[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=y[Z];return ot===void 0&&(ot=new Ko,y[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=y[Z];return ot===void 0&&(ot=new Ko,y[Z]=ot),ot.getHandSpace()};function B(Z){let ot=_.indexOf(Z.inputSource);if(ot===-1)return;let Lt=y[ot];Lt!==void 0&&(Lt.update(Z.inputSource,Z.frame,c||o),Lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<y.length;Z++){let ot=_[Z];ot!==null&&(_[Z]=null,y[Z].disconnect(ot))}C=null,z=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,ye.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new yn(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:ds,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,Lt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?jr:qr,Lt=g.stencil?Qr:hr);let kt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new yn(f.textureWidth,f.textureHeight,{format:Ii,type:ds,depthTexture:new Dl(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ye.setContext(s),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Z){for(let ot=0;ot<Z.removed.length;ot++){let Lt=Z.removed[ot],ct=_.indexOf(Lt);ct>=0&&(_[ct]=null,y[ct].disconnect(Lt))}for(let ot=0;ot<Z.added.length;ot++){let Lt=Z.added[ot],ct=_.indexOf(Lt);if(ct===-1){for(let Qt=0;Qt<y.length;Qt++)if(Qt>=_.length){_.push(Lt),ct=Qt;break}else if(_[Qt]===null){_[Qt]=Lt,ct=Qt;break}if(ct===-1)break}let kt=y[ct];kt&&kt.connect(Lt)}}let G=new A,st=new A;function W(Z,ot,Lt){G.setFromMatrixPosition(ot.matrixWorld),st.setFromMatrixPosition(Lt.matrixWorld);let ct=G.distanceTo(st),kt=ot.projectionMatrix.elements,Qt=Lt.projectionMatrix.elements,Yt=kt[14]/(kt[10]-1),ge=kt[14]/(kt[10]+1),Q=(kt[9]+1)/kt[5],rt=(kt[9]-1)/kt[5],R=(kt[8]-1)/kt[0],Ot=(Qt[8]+1)/Qt[0],tt=Yt*R,Tt=Yt*Ot,ft=ct/(-R+Ot),Xt=ft*-R;if(ot.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Xt),Z.translateZ(ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),kt[10]===-1)Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Et=Yt+ft,w=ge+ft,S=tt-Xt,O=Tt+(ct-Xt),q=Q*ge/w*Et,j=rt*ge/w*Et;Z.projectionMatrix.makePerspective(S,O,q,j,Et,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function dt(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ot=Z.near,Lt=Z.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(Lt=v.depthFar)),M.near=L.near=P.near=ot,M.far=L.far=P.far=Lt,(C!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,z=M.far),P.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,M.layers.mask=P.layers.mask|L.layers.mask;let ct=Z.parent,kt=M.cameras;dt(M,ct);for(let Qt=0;Qt<kt.length;Qt++)dt(kt[Qt],ct);kt.length===2?W(M,P,L):M.projectionMatrix.copy(P.projectionMatrix),bt(Z,M,ct)};function bt(Z,ot,Lt){Lt===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(Lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ou*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let It=null;function te(Z,ot){if(h=ot.getViewerPose(c||o),m=ot,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ct=!1;Lt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Qt=0;Qt<Lt.length;Qt++){let Yt=Lt[Qt],ge=null;if(d!==null)ge=d.getViewport(Yt);else{let rt=u.getViewSubImage(f,Yt);ge=rt.viewport,Qt===0&&(t.setRenderTargetTextures(x,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(x))}let Q=b[Qt];Q===void 0&&(Q=new Pn,Q.layers.enable(Qt),Q.viewport=new Ce,b[Qt]=Q),Q.matrix.fromArray(Yt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Yt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ge.x,ge.y,ge.width,ge.height),Qt===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(Q)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Qt=u.getDepthInformation(Lt[0]);Qt&&Qt.isValid&&Qt.texture&&v.init(t,Qt,s.renderState)}}for(let Lt=0;Lt<y.length;Lt++){let ct=_[Lt],kt=y[Lt];ct!==null&&kt!==void 0&&kt.update(ct,ot,c||o)}It&&It(Z,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),m=null}let ye=new Cp;ye.setAnimationLoop(te),this.setAnimationLoop=function(Z){It=Z},this.dispose=function(){}}},ir=new Jn,Ry=new re;function Cy(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Rp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,ir.copy(_),ir.x*=-1,ir.y*=-1,ir.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(ir)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let _=y.program;i.uniformBlockBinding(x,_)}function c(x,y){let _=s[x.id];_===void 0&&(m(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",g));let I=y.program;i.updateUBOMapping(x,I);let T=t.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function h(x){let y=u();x.__bindingPointIndex=y;let _=n.createBuffer(),I=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,I,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=s[x.id],_=x.uniforms,I=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,P=_.length;T<P;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=L.length;b<M;b++){let C=L[b];if(d(C,T,b,I)===!0){let z=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],V=0;for(let $=0;$<B.length;$++){let G=B[$],st=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,z+V,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,V),V+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,y,_,I){let T=x.value,P=y+"_"+_;if(I[P]===void 0)return typeof T=="number"||typeof T=="boolean"?I[P]=T:I[P]=T.clone(),!0;{let L=I[P];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return I[P]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(x){let y=x.uniforms,_=0,I=16;for(let P=0,L=y.length;P<L;P++){let b=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,C=b.length;M<C;M++){let z=b[M],B=Array.isArray(z.value)?z.value:[z.value];for(let V=0,$=B.length;V<$;V++){let G=B[V],st=v(G),W=_%I,dt=W%st.boundary,bt=W+dt;_+=dt,bt!==0&&I-bt<st.storage&&(_+=I-bt),z.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=st.storage}}}let T=_%I;return T>0&&(_+=I-T),x.__size=_,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ul=class{constructor(t={}){let{canvas:e=Ng(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=Ps,this.toneMappingExposure=1;let _=this,I=!1,T=0,P=0,L=null,b=-1,M=null,C=new Ce,z=new Ce,B=null,V=new Ht(0),$=0,G=e.width,st=e.height,W=1,dt=null,bt=null,It=new Ce(0,0,G,st),te=new Ce(0,0,G,st),ye=!1,Z=new sa,ot=!1,Lt=!1,ct=new re,kt=new re,Qt=new A,Yt=new Ce,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function rt(){return L===null?W:1}let R=i;function Ot(E,U){return e.getContext(E,U)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",yt,!1),R===null){let U="webgl2";if(R=Ot(U,E),R===null)throw Ot(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let tt,Tt,ft,Xt,Et,w,S,O,q,j,Y,Dt,gt,wt,ce,nt,At,qt,Kt,Rt,pe,oe,ze,D;function vt(){tt=new q_(R),tt.init(),oe=new Ey(R,tt),Tt=new k_(R,tt,t,oe),ft=new My(R,tt),Tt.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Xt=new $_(R),Et=new ly,w=new by(R,tt,ft,Et,Tt,oe,Xt),S=new V_(_),O=new X_(_),q=new n0(R),ze=new O_(R,q),j=new Y_(R,q,Xt,ze),Y=new K_(R,j,q,Xt),Kt=new J_(R,Tt,w),nt=new H_(Et),Dt=new ay(_,S,O,tt,Tt,ze,nt),gt=new Cy(_,Et),wt=new hy,ce=new gy(tt),qt=new B_(_,S,O,ft,Y,d,l),At=new xy(_,Y,Tt),D=new Iy(R,Xt,Tt,ft),Rt=new z_(R,tt,Xt),pe=new Z_(R,tt,Xt),Xt.programs=Dt.programs,_.capabilities=Tt,_.extensions=tt,_.properties=Et,_.renderLists=wt,_.shadowMap=At,_.state=ft,_.info=Xt}vt();let X=new Su(_,R);this.xr=X,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(G,st,!1))},this.getSize=function(E){return E.set(G,st)},this.setSize=function(E,U,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,st=U,e.width=Math.floor(E*W),e.height=Math.floor(U*W),k===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(G*W,st*W).floor()},this.setDrawingBufferSize=function(E,U,k){G=E,st=U,W=k,e.width=Math.floor(E*k),e.height=Math.floor(U*k),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,U,k,H){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,U,k,H),ft.viewport(C.copy(It).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,U,k,H){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,U,k,H),ft.scissor(z.copy(te).multiplyScalar(W).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(E){ft.setScissorTest(ye=E)},this.setOpaqueSort=function(E){dt=E},this.setTransparentSort=function(E){bt=E},this.getClearColor=function(E){return E.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(E=!0,U=!0,k=!0){let H=0;if(E){let N=!1;if(L!==null){let at=L.texture.format;N=at===sf||at===nf||at===ef}if(N){let at=L.texture.type,Mt=at===ds||at===hr||at===na||at===Qr||at===Qu||at===ju,Ut=qt.getClearColor(),Nt=qt.getClearAlpha(),jt=Ut.r,ie=Ut.g,Ft=Ut.b;Mt?(m[0]=jt,m[1]=ie,m[2]=Ft,m[3]=Nt,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=jt,v[1]=ie,v[2]=Ft,v[3]=Nt,R.clearBufferiv(R.COLOR,0,v))}else H|=R.COLOR_BUFFER_BIT}U&&(H|=R.DEPTH_BUFFER_BIT),k&&(H|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),wt.dispose(),ce.dispose(),Et.dispose(),S.dispose(),O.dispose(),Y.dispose(),ze.dispose(),D.dispose(),Dt.dispose(),X.dispose(),X.removeEventListener("sessionstart",qf),X.removeEventListener("sessionend",Yf),Ks.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=Xt.autoReset,U=At.enabled,k=At.autoUpdate,H=At.needsUpdate,N=At.type;vt(),Xt.autoReset=E,At.enabled=U,At.autoUpdate=k,At.needsUpdate=H,At.type=N}function yt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let U=E.target;U.removeEventListener("dispose",ne),tn(U)}function tn(E){Rn(E),Et.remove(E)}function Rn(E){let U=Et.get(E).programs;U!==void 0&&(U.forEach(function(k){Dt.releaseProgram(k)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,k,H,N,at){U===null&&(U=ge);let Mt=N.isMesh&&N.matrixWorld.determinant()<0,Ut=Km(E,U,k,H,N);ft.setMaterial(H,Mt);let Nt=k.index,jt=1;if(H.wireframe===!0){if(Nt=j.getWireframeAttribute(k),Nt===void 0)return;jt=2}let ie=k.drawRange,Ft=k.attributes.position,_e=ie.start*jt,ke=(ie.start+ie.count)*jt;at!==null&&(_e=Math.max(_e,at.start*jt),ke=Math.min(ke,(at.start+at.count)*jt)),Nt!==null?(_e=Math.max(_e,0),ke=Math.min(ke,Nt.count)):Ft!=null&&(_e=Math.max(_e,0),ke=Math.min(ke,Ft.count));let Ge=ke-_e;if(Ge<0||Ge===1/0)return;ze.setup(N,H,Ut,k,Nt);let Zn,Me=Rt;if(Nt!==null&&(Zn=q.get(Nt),Me=pe,Me.setIndex(Zn)),N.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*rt()),Me.setMode(R.LINES)):Me.setMode(R.TRIANGLES);else if(N.isLine){let zt=H.linewidth;zt===void 0&&(zt=1),ft.setLineWidth(zt*rt()),N.isLineSegments?Me.setMode(R.LINES):N.isLineLoop?Me.setMode(R.LINE_LOOP):Me.setMode(R.LINE_STRIP)}else N.isPoints?Me.setMode(R.POINTS):N.isSprite&&Me.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Me.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Me.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let zt=N._multiDrawStarts,es=N._multiDrawCounts,Se=N._multiDrawCount,Ti=Nt?q.get(Nt).bytesPerElement:1,Ar=Et.get(H).currentProgram.getUniforms();for(let ni=0;ni<Se;ni++)Ar.setValue(R,"_gl_DrawID",ni),Me.render(zt[ni]/Ti,es[ni])}else if(N.isInstancedMesh)Me.renderInstances(_e,Ge,N.count);else if(k.isInstancedBufferGeometry){let zt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,es=Math.min(k.instanceCount,zt);Me.renderInstances(_e,Ge,es)}else Me.render(_e,Ge)};function Te(E,U,k){E.transparent===!0&&E.side===cs&&E.forceSinglePass===!1?(E.side=Ln,E.needsUpdate=!0,Ga(E,U,k),E.side=Gi,E.needsUpdate=!0,Ga(E,U,k),E.side=cs):Ga(E,U,k)}this.compile=function(E,U,k=null){k===null&&(k=E),p=ce.get(k),p.init(U),y.push(p),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==k&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let H=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let at=N.material;if(at)if(Array.isArray(at))for(let Mt=0;Mt<at.length;Mt++){let Ut=at[Mt];Te(Ut,k,N),H.add(Ut)}else Te(at,k,N),H.add(at)}),y.pop(),p=null,H},this.compileAsync=function(E,U,k=null){let H=this.compile(E,U,k);return new Promise(N=>{function at(){if(H.forEach(function(Mt){Et.get(Mt).currentProgram.isReady()&&H.delete(Mt)}),H.size===0){N(E);return}setTimeout(at,10)}tt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let wi=null;function ts(E){wi&&wi(E)}function qf(){Ks.stop()}function Yf(){Ks.start()}let Ks=new Cp;Ks.setAnimationLoop(ts),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(E){wi=E,X.setAnimationLoop(E),E===null?Ks.stop():Ks.start()},X.addEventListener("sessionstart",qf),X.addEventListener("sessionend",Yf),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,U,L),p=ce.get(E,y.length),p.init(U),y.push(p),kt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(kt),Lt=this.localClippingEnabled,ot=nt.init(this.clippingPlanes,Lt),g=wt.get(E,x.length),g.init(),x.push(g),X.enabled===!0&&X.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&kc(at,U,-1/0,_.sortObjects)}kc(E,U,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(dt,bt),Q=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Q&&qt.addToRenderList(g,E),this.info.render.frame++,ot===!0&&nt.beginShadows();let k=p.state.shadowsArray;At.render(k,E,U),ot===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){let at=U.cameras;if(N.length>0)for(let Mt=0,Ut=at.length;Mt<Ut;Mt++){let Nt=at[Mt];$f(H,N,E,Nt)}Q&&qt.render(E);for(let Mt=0,Ut=at.length;Mt<Ut;Mt++){let Nt=at[Mt];Zf(g,E,Nt,Nt.viewport)}}else N.length>0&&$f(H,N,E,U),Q&&qt.render(E),Zf(g,E,U);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(_,E,U),ze.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],ot===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function kc(E,U,k,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){H&&Yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(kt);let Mt=Y.update(E),Ut=E.material;Ut.visible&&g.push(E,Mt,Ut,k,Yt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let Mt=Y.update(E),Ut=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Yt.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Yt.copy(Mt.boundingSphere.center)),Yt.applyMatrix4(E.matrixWorld).applyMatrix4(kt)),Array.isArray(Ut)){let Nt=Mt.groups;for(let jt=0,ie=Nt.length;jt<ie;jt++){let Ft=Nt[jt],_e=Ut[Ft.materialIndex];_e&&_e.visible&&g.push(E,Mt,_e,k,Yt.z,Ft)}}else Ut.visible&&g.push(E,Mt,Ut,k,Yt.z,null)}}let at=E.children;for(let Mt=0,Ut=at.length;Mt<Ut;Mt++)kc(at[Mt],U,k,H)}function Zf(E,U,k,H){let N=E.opaque,at=E.transmissive,Mt=E.transparent;p.setupLightsView(k),ot===!0&&nt.setGlobalState(_.clippingPlanes,k),H&&ft.viewport(C.copy(H)),N.length>0&&Va(N,U,k),at.length>0&&Va(at,U,k),Mt.length>0&&Va(Mt,U,k),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function $f(E,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new yn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?oi:ds,minFilter:cr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let at=p.state.transmissionRenderTarget[H.id],Mt=H.viewport||C;at.setSize(Mt.z,Mt.w);let Ut=_.getRenderTarget();_.setRenderTarget(at),_.getClearColor(V),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),Q&&qt.render(k);let Nt=_.toneMapping;_.toneMapping=Ps;let jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ot===!0&&nt.setGlobalState(_.clippingPlanes,H),Va(E,k,H),w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ft=0,_e=U.length;Ft<_e;Ft++){let ke=U[Ft],Ge=ke.object,Zn=ke.geometry,Me=ke.material,zt=ke.group;if(Me.side===cs&&Ge.layers.test(H.layers)){let es=Me.side;Me.side=Ln,Me.needsUpdate=!0,Jf(Ge,k,H,Zn,Me,zt),Me.side=es,Me.needsUpdate=!0,ie=!0}}ie===!0&&(w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at))}_.setRenderTarget(Ut),_.setClearColor(V,$),jt!==void 0&&(H.viewport=jt),_.toneMapping=Nt}function Va(E,U,k){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,at=E.length;N<at;N++){let Mt=E[N],Ut=Mt.object,Nt=Mt.geometry,jt=H===null?Mt.material:H,ie=Mt.group;Ut.layers.test(k.layers)&&Jf(Ut,U,k,Nt,jt,ie)}}function Jf(E,U,k,H,N,at){E.onBeforeRender(_,U,k,H,N,at),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,U,k,H,E,at),N.transparent===!0&&N.side===cs&&N.forceSinglePass===!1?(N.side=Ln,N.needsUpdate=!0,_.renderBufferDirect(k,U,H,N,E,at),N.side=Gi,N.needsUpdate=!0,_.renderBufferDirect(k,U,H,N,E,at),N.side=cs):_.renderBufferDirect(k,U,H,N,E,at),E.onAfterRender(_,U,k,H,N,at)}function Ga(E,U,k){U.isScene!==!0&&(U=ge);let H=Et.get(E),N=p.state.lights,at=p.state.shadowsArray,Mt=N.state.version,Ut=Dt.getParameters(E,N.state,at,U,k),Nt=Dt.getProgramCacheKey(Ut),jt=H.programs;H.environment=E.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(E.isMeshStandardMaterial?O:S).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,jt===void 0&&(E.addEventListener("dispose",ne),jt=new Map,H.programs=jt);let ie=jt.get(Nt);if(ie!==void 0){if(H.currentProgram===ie&&H.lightsStateVersion===Mt)return Qf(E,Ut),ie}else Ut.uniforms=Dt.getUniforms(E),E.onBeforeCompile(Ut,_),ie=Dt.acquireProgram(Ut,Nt),jt.set(Nt,ie),H.uniforms=Ut.uniforms;let Ft=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=nt.uniform),Qf(E,Ut),H.needsLights=jm(E),H.lightsStateVersion=Mt,H.needsLights&&(Ft.ambientLightColor.value=N.state.ambient,Ft.lightProbe.value=N.state.probe,Ft.directionalLights.value=N.state.directional,Ft.directionalLightShadows.value=N.state.directionalShadow,Ft.spotLights.value=N.state.spot,Ft.spotLightShadows.value=N.state.spotShadow,Ft.rectAreaLights.value=N.state.rectArea,Ft.ltc_1.value=N.state.rectAreaLTC1,Ft.ltc_2.value=N.state.rectAreaLTC2,Ft.pointLights.value=N.state.point,Ft.pointLightShadows.value=N.state.pointShadow,Ft.hemisphereLights.value=N.state.hemi,Ft.directionalShadowMap.value=N.state.directionalShadowMap,Ft.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ft.spotShadowMap.value=N.state.spotShadowMap,Ft.spotLightMatrix.value=N.state.spotLightMatrix,Ft.spotLightMap.value=N.state.spotLightMap,Ft.pointShadowMap.value=N.state.pointShadowMap,Ft.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=ie,H.uniformsList=null,ie}function Kf(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Zr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Qf(E,U){let k=Et.get(E);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Km(E,U,k,H,N){U.isScene!==!0&&(U=ge),w.resetTextureUnits();let at=U.fog,Mt=H.isMeshStandardMaterial?U.environment:null,Ut=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:oo,Nt=(H.isMeshStandardMaterial?O:S).get(H.envMap||Mt),jt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,ie=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ft=!!k.morphAttributes.position,_e=!!k.morphAttributes.normal,ke=!!k.morphAttributes.color,Ge=Ps;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ge=_.toneMapping);let Zn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Me=Zn!==void 0?Zn.length:0,zt=Et.get(H),es=p.state.lights;if(ot===!0&&(Lt===!0||E!==M)){let pi=E===M&&H.id===b;nt.setState(H,E,pi)}let Se=!1;H.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==es.state.version||zt.outputColorSpace!==Ut||N.isBatchedMesh&&zt.batching===!1||!N.isBatchedMesh&&zt.batching===!0||N.isBatchedMesh&&zt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&zt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&zt.instancing===!1||!N.isInstancedMesh&&zt.instancing===!0||N.isSkinnedMesh&&zt.skinning===!1||!N.isSkinnedMesh&&zt.skinning===!0||N.isInstancedMesh&&zt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&zt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&zt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&zt.instancingMorph===!1&&N.morphTexture!==null||zt.envMap!==Nt||H.fog===!0&&zt.fog!==at||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==nt.numPlanes||zt.numIntersection!==nt.numIntersection)||zt.vertexAlphas!==jt||zt.vertexTangents!==ie||zt.morphTargets!==Ft||zt.morphNormals!==_e||zt.morphColors!==ke||zt.toneMapping!==Ge||zt.morphTargetsCount!==Me)&&(Se=!0):(Se=!0,zt.__version=H.version);let Ti=zt.currentProgram;Se===!0&&(Ti=Ga(H,U,N));let Ar=!1,ni=!1,zo=!1,We=Ti.getUniforms(),Oi=zt.uniforms;if(ft.useProgram(Ti.program)&&(Ar=!0,ni=!0,zo=!0),H.id!==b&&(b=H.id,ni=!0),Ar||M!==E){ft.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),Bg(ct),Og(ct),We.setValue(R,"projectionMatrix",ct)):We.setValue(R,"projectionMatrix",E.projectionMatrix),We.setValue(R,"viewMatrix",E.matrixWorldInverse);let Ss=We.map.cameraPosition;Ss!==void 0&&Ss.setValue(R,Qt.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&We.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&We.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,ni=!0,zo=!0)}if(N.isSkinnedMesh){We.setOptional(R,N,"bindMatrix"),We.setOptional(R,N,"bindMatrixInverse");let pi=N.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),We.setValue(R,"boneTexture",pi.boneTexture,w))}N.isBatchedMesh&&(We.setOptional(R,N,"batchingTexture"),We.setValue(R,"batchingTexture",N._matricesTexture,w),We.setOptional(R,N,"batchingIdTexture"),We.setValue(R,"batchingIdTexture",N._indirectTexture,w),We.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&We.setValue(R,"batchingColorTexture",N._colorsTexture,w));let ko=k.morphAttributes;if((ko.position!==void 0||ko.normal!==void 0||ko.color!==void 0)&&Kt.update(N,k,Ti),(ni||zt.receiveShadow!==N.receiveShadow)&&(zt.receiveShadow=N.receiveShadow,We.setValue(R,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Oi.envMap.value=Nt,Oi.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Oi.envMapIntensity.value=U.environmentIntensity),ni&&(We.setValue(R,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Qm(Oi,zo),at&&H.fog===!0&&gt.refreshFogUniforms(Oi,at),gt.refreshMaterialUniforms(Oi,H,W,st,p.state.transmissionRenderTarget[E.id]),Zr.upload(R,Kf(zt),Oi,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Zr.upload(R,Kf(zt),Oi,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&We.setValue(R,"center",N.center),We.setValue(R,"modelViewMatrix",N.modelViewMatrix),We.setValue(R,"normalMatrix",N.normalMatrix),We.setValue(R,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let pi=H.uniformsGroups;for(let Ss=0,bs=pi.length;Ss<bs;Ss++){let jf=pi[Ss];D.update(jf,Ti),D.bind(jf,Ti)}}return Ti}function Qm(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function jm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,U,k){Et.get(E.texture).__webglTexture=U,Et.get(E.depthTexture).__webglTexture=k;let H=Et.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let k=Et.get(E);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,k=0){L=E,T=U,P=k;let H=!0,N=null,at=!1,Mt=!1;if(E){let Nt=Et.get(E);if(Nt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(R.FRAMEBUFFER,null),H=!1;else if(Nt.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Nt.__hasExternalTextures)w.rebindTextures(E,Et.get(E.texture).__webglTexture,Et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ft=E.depthTexture;if(Nt.__boundDepthTexture!==Ft){if(Ft!==null&&Et.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Mt=!0);let ie=Et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ie[U])?N=ie[U][k]:N=ie[U],at=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?N=Et.get(E).__webglMultisampledFramebuffer:Array.isArray(ie)?N=ie[k]:N=ie,C.copy(E.viewport),z.copy(E.scissor),B=E.scissorTest}else C.copy(It).multiplyScalar(W).floor(),z.copy(te).multiplyScalar(W).floor(),B=ye;if(ft.bindFramebuffer(R.FRAMEBUFFER,N)&&H&&ft.drawBuffers(E,N),ft.viewport(C),ft.scissor(z),ft.setScissorTest(B),at){let Nt=Et.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Nt.__webglTexture,k)}else if(Mt){let Nt=Et.get(E.texture),jt=U||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Nt.__webglTexture,k||0,jt)}b=-1},this.readRenderTargetPixels=function(E,U,k,H,N,at,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ut=Ut[Mt]),Ut){ft.bindFramebuffer(R.FRAMEBUFFER,Ut);try{let Nt=E.texture,jt=Nt.format,ie=Nt.type;if(!Tt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&k>=0&&k<=E.height-N&&R.readPixels(U,k,H,N,oe.convert(jt),oe.convert(ie),at)}finally{let Nt=L!==null?Et.get(L).__webglFramebuffer:null;ft.bindFramebuffer(R.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,U,k,H,N,at,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ut=Ut[Mt]),Ut){let Nt=E.texture,jt=Nt.format,ie=Nt.type;if(!Tt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-H&&k>=0&&k<=E.height-N){ft.bindFramebuffer(R.FRAMEBUFFER,Ut);let Ft=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ft),R.bufferData(R.PIXEL_PACK_BUFFER,at.byteLength,R.STREAM_READ),R.readPixels(U,k,H,N,oe.convert(jt),oe.convert(ie),0);let _e=L!==null?Et.get(L).__webglFramebuffer:null;ft.bindFramebuffer(R.FRAMEBUFFER,_e);let ke=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Fg(R,ke,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ft),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,at),R.deleteBuffer(Ft),R.deleteSync(ke),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,k=0){E.isTexture!==!0&&($o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let H=Math.pow(2,-k),N=Math.floor(E.image.width*H),at=Math.floor(E.image.height*H),Mt=U!==null?U.x:0,Ut=U!==null?U.y:0;w.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,k,0,0,Mt,Ut,N,at),ft.unbindTexture()},this.copyTextureToTexture=function(E,U,k=null,H=null,N=0){E.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,k=null);let at,Mt,Ut,Nt,jt,ie,Ft,_e,ke,Ge=E.isCompressedTexture?E.mipmaps[N]:E.image;k!==null?(at=k.max.x-k.min.x,Mt=k.max.y-k.min.y,Ut=k.isBox3?k.max.z-k.min.z:1,Nt=k.min.x,jt=k.min.y,ie=k.isBox3?k.min.z:0):(at=Ge.width,Mt=Ge.height,Ut=Ge.depth||1,Nt=0,jt=0,ie=0),H!==null?(Ft=H.x,_e=H.y,ke=H.z):(Ft=0,_e=0,ke=0);let Zn=oe.convert(U.format),Me=oe.convert(U.type),zt;U.isData3DTexture?(w.setTexture3D(U,0),zt=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),zt=R.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),zt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let es=R.getParameter(R.UNPACK_ROW_LENGTH),Se=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ti=R.getParameter(R.UNPACK_SKIP_PIXELS),Ar=R.getParameter(R.UNPACK_SKIP_ROWS),ni=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ge.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ge.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Nt),R.pixelStorei(R.UNPACK_SKIP_ROWS,jt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ie);let zo=E.isDataArrayTexture||E.isData3DTexture,We=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Oi=Et.get(E),ko=Et.get(U),pi=Et.get(Oi.__renderTarget),Ss=Et.get(ko.__renderTarget);ft.bindFramebuffer(R.READ_FRAMEBUFFER,pi.__webglFramebuffer),ft.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let bs=0;bs<Ut;bs++)zo&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(E).__webglTexture,N,ie+bs),E.isDepthTexture?(We&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.get(U).__webglTexture,N,ke+bs),R.blitFramebuffer(Nt,jt,at,Mt,Ft,_e,at,Mt,R.DEPTH_BUFFER_BIT,R.NEAREST)):We?R.copyTexSubImage3D(zt,N,Ft,_e,ke+bs,Nt,jt,at,Mt):R.copyTexSubImage2D(zt,N,Ft,_e,ke+bs,Nt,jt,at,Mt);ft.bindFramebuffer(R.READ_FRAMEBUFFER,null),ft.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else We?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(zt,N,Ft,_e,ke,at,Mt,Ut,Zn,Me,Ge.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(zt,N,Ft,_e,ke,at,Mt,Ut,Zn,Ge.data):R.texSubImage3D(zt,N,Ft,_e,ke,at,Mt,Ut,Zn,Me,Ge):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,N,Ft,_e,at,Mt,Zn,Me,Ge.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,N,Ft,_e,Ge.width,Ge.height,Zn,Ge.data):R.texSubImage2D(R.TEXTURE_2D,N,Ft,_e,at,Mt,Zn,Me,Ge);R.pixelStorei(R.UNPACK_ROW_LENGTH,es),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Se),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ti),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ar),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ni),N===0&&U.generateMipmaps&&R.generateMipmap(zt),ft.unbindTexture()},this.copyTextureToTexture3D=function(E,U,k=null,H=null,N=0){return E.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),$o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,k,H,N)},this.initRenderTarget=function(E){Et.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){T=0,P=0,L=null,ft.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Nl=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},io=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var bu=class extends Hn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ri,h=ri,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vr=new re,jd=new re,ul=[],tp=new ps,Py=new re,qo=new Ae,Yo=new Us,Wi=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Py)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vr),tp.copy(t.boundingBox).applyMatrix4(Vr),this.boundingBox.union(tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vr),Yo.copy(t.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),t.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),jd.multiplyMatrices(i,Vr),qo.matrixWorld=jd,qo.raycast(t,ul);for(let o=0,a=ul.length;o<a;o++){let l=ul[o];l.instanceId=r,l.object=this,e.push(l)}ul.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bu(new Float32Array(s*this.count),s,this.count,tf,Hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Eu=class extends Ns{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ep=new re,wu=new Al,fl=new Us,dl=new A,Fl=class extends ln{constructor(t=new Fe,e=new Eu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,t.ray.intersectsSphere(fl)===!1)return;ep.copy(s).invert(),wu.copy(t.ray).applyMatrix4(ep);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=c.getX(m);dl.fromBufferAttribute(u,g),np(dl,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)dl.fromBufferAttribute(u,m),np(dl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function np(n,t,e,i,s,r,o){let a=wu.distanceSqToPoint(n);if(a<e){let l=new A;wu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bl=class extends Hn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new J:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new A,s=[],r=[],o=[],a=new A,l=new re;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(mn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(mn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ra=class extends vi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new J){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tu=class extends ra{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function of(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var pl=new A,vh=new of,_h=new of,xh=new of,Bs=class extends vi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new A){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pl.subVectors(s[0],s[1]).add(s[0]),c=pl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),vh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),_h.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),xh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),_h.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),xh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(vh.calc(l),_h.calc(l),xh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ip(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Ly(n,t){let e=1-n;return e*e*t}function Dy(n,t){return 2*(1-n)*n*t}function Uy(n,t){return n*n*t}function Qo(n,t,e,i){return Ly(n,t)+Dy(n,e)+Uy(n,i)}function Ny(n,t){let e=1-n;return e*e*e*t}function Fy(n,t){let e=1-n;return 3*e*e*n*t}function By(n,t){return 3*(1-n)*n*n*t}function Oy(n,t){return n*n*n*t}function jo(n,t,e,i,s){return Ny(n,t)+Fy(n,e)+By(n,i)+Oy(n,s)}var Ol=class extends vi{constructor(t=new J,e=new J,i=new J,s=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new J){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Au=class extends vi{constructor(t=new A,e=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new A){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y),jo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends vi{constructor(t=new J,e=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new J){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ru=class extends vi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends vi{constructor(t=new J,e=new J,i=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new J){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends vi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y),Qo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new J){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(ip(a,l.x,c.x,h.x,u.x),ip(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:Tu,CatmullRomCurve3:Bs,CubicBezierCurve:Ol,CubicBezierCurve3:Au,EllipseCurve:ra,LineCurve:zl,LineCurve3:Ru,QuadraticBezierCurve:kl,QuadraticBezierCurve3:Hl,SplineCurve:Vl}),Cu=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}},oa=class extends Cu{constructor(t){super(),this.type="Path",this.currentPoint=new J,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new zl(this.currentPoint.clone(),new J(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new kl(this.currentPoint.clone(),new J(t,e),new J(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ol(this.currentPoint.clone(),new J(t,e),new J(i,s),new J(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Vl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ra(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kn=class n extends Fe{constructor(t=[new J(0,-.5),new J(.5,0),new J(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=mn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new A,f=new J,d=new A,m=new A,v=new A,g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=e;x++){let y=i+x*h*s,_=Math.sin(y),I=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*I,o.push(u.x,u.y,u.z),f.x=x/e,f.y=T/(t.length-1),a.push(f.x,f.y);let P=l[3*T+0]*_,L=l[3*T+1],b=l[3*T+0]*I;c.push(P,L,b)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let _=y+x*t.length,I=_,T=_+t.length,P=_+t.length+1,L=_+1;r.push(I,T,L),r.push(P,L,T)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},fr=class n extends Kn{constructor(t=1,e=1,i=4,s=8){let r=new oa;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},aa=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new J;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ve=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=i/2,p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function x(){let _=new A,I=new A,T=0,P=(e-t)/i;for(let L=0;L<=r;L++){let b=[],M=L/r,C=M*(e-t)+t;for(let z=0;z<=s;z++){let B=z/s,V=B*l+a,$=Math.sin(V),G=Math.cos(V);I.x=C*$,I.y=-M*i+g,I.z=C*G,u.push(I.x,I.y,I.z),_.set($,P,G).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-M),b.push(m++)}v.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let M=v[b][L],C=v[b+1][L],z=v[b+1][L+1],B=v[b][L+1];(t>0||b!==0)&&(h.push(M,C,B),T+=3),(e>0||b!==r-1)&&(h.push(C,z,B),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){let I=m,T=new J,P=new A,L=0,b=_===!0?t:e,M=_===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let z=0;z<=s;z++){let V=z/s*l+a,$=Math.cos(V),G=Math.sin(V);P.x=b*G,P.y=g*M,P.z=b*$,u.push(P.x,P.y,P.z),f.push(0,M,0),T.x=$*.5+.5,T.y=G*.5*M+.5,d.push(T.x,T.y),m++}for(let z=0;z<s;z++){let B=I+z,V=C+z;_===!0?h.push(V,V+1,B):h.push(V+1,V,B),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class n extends ve{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Iu=class n extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new A,_=new A,I=new A;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],_),d(e[T+2],I),l(y,_,I,x)}function l(x,y,_,I){let T=I+1,P=[];for(let L=0;L<=T;L++){P[L]=[];let b=x.clone().lerp(_,L/T),M=y.clone().lerp(_,L/T),C=T-L;for(let z=0;z<=C;z++)z===0&&L===T?P[L][z]=b:P[L][z]=b.clone().lerp(M,z/C)}for(let L=0;L<T;L++)for(let b=0;b<2*(T-L)-1;b++){let M=Math.floor(b/2);b%2===0?(f(P[L][M+1]),f(P[L+1][M]),f(P[L][M])):(f(P[L][M+1]),f(P[L+1][M+1]),f(P[L+1][M]))}}function c(x){let y=new A;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let x=new A;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let _=g(x)/2/Math.PI+.5,I=p(x)/Math.PI+.5;o.push(_,1-I)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let y=o[x+0],_=o[x+2],I=o[x+4],T=Math.max(y,_,I),P=Math.min(y,_,I);T>.9&&P<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),I<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){let _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let x=new A,y=new A,_=new A,I=new A,T=new J,P=new J,L=new J;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),I.copy(x).add(y).add(_).divideScalar(3);let C=g(I);v(T,M+0,x,C),v(P,M+2,y,C),v(L,M+4,_,C)}}function v(x,y,_,I){I<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=I/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var la=class extends oa{constructor(t){super(t),this.uuid=ao(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new oa().fromJSON(s))}return this}},zy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Up(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=Wy(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)u=n[m],f=n[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ca(r,o,e,a,l,d,0),o}};function Up(n,t,e,i,s){let r,o;if(s===e1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=sp(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=sp(r,n[r],n[r+1],o);return o&&nc(o,o.next)&&(ua(o),o=o.next),o}function dr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(nc(e,e.next)||$e(e.prev,e,e.next)===0)){if(ua(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ca(n,t,e,i,s,r,o){if(!n)return;!o&&r&&$y(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Hy(n,i,s,r):ky(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ua(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Vy(dr(n),t,e),ca(n,t,e,i,s,r,2)):o===2&&Gy(n,t,e,i,s,r):ca(dr(n),t,e,i,s,r,1);break}}}function ky(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Wr(s,a,r,l,o,c,m.x,m.y)&&$e(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hy(n,t,e,i){let s=n.prev,r=n,o=n.next;if($e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Pu(d,m,t,e,i),x=Pu(v,g,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Wr(a,h,l,u,c,f,y.x,y.y)&&$e(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Wr(a,h,l,u,c,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Wr(a,h,l,u,c,f,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Wr(a,h,l,u,c,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Vy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!nc(s,r)&&Np(s,i,i.next,r)&&ha(s,r)&&ha(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ua(i),ua(i.next),i=n=r),i=i.next}while(i!==n);return dr(i)}function Gy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qy(o,a)){let l=Fp(o,a);o=dr(o,o.next),l=dr(l,l.next),ca(o,t,e,i,s,r,0),ca(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Wy(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Up(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Ky(c));for(s.sort(Xy),r=0;r<s.length;r++)e=qy(s[r],e);return e}function Xy(n,t){return n.x-t.x}function qy(n,t){let e=Yy(n,t);if(!e)return t;let i=Fp(e,n);return dr(i,i.next),dr(e,e.next)}function Yy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Wr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ha(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Zy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Zy(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function $y(n,t,e,i){let s=n;do s.z===0&&(s.z=Pu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jy(s)}function Jy(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Pu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ky(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Wr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Qy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!jy(n,t)&&(ha(n,t)&&ha(t,n)&&t1(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||nc(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function nc(n,t){return n.x===t.x&&n.y===t.y}function Np(n,t,e,i){let s=gl($e(n,t,e)),r=gl($e(n,t,i)),o=gl($e(e,i,n)),a=gl($e(e,i,t));return!!(s!==r&&o!==a||s===0&&ml(n,e,t)||r===0&&ml(n,i,t)||o===0&&ml(e,n,i)||a===0&&ml(e,t,i))}function ml(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function gl(n){return n>0?1:n<0?-1:0}function jy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Np(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ha(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function t1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Fp(n,t){let e=new Lu(n.i,n.x,n.y),i=new Lu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function sp(n,t,e,i){let s=new Lu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function e1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ta=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];rp(t),op(i,t);let o=t.length;e.forEach(rp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,op(i,e[l]);let a=zy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function rp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function op(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Wl=class n extends Fe{constructor(t=new la([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:n1,y,_=!1,I,T,P,L;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,I=p.computeFrenetFrames(h,!1),T=new A,P=new A,L=new A),f||(g=0,d=0,m=0,v=0);let b=a.extractPoints(c),M=b.shape,C=b.holes;if(!ta.isClockWise(M)){M=M.reverse();for(let Q=0,rt=C.length;Q<rt;Q++){let R=C[Q];ta.isClockWise(R)&&(C[Q]=R.reverse())}}let B=ta.triangulateShape(M,C),V=M;for(let Q=0,rt=C.length;Q<rt;Q++){let R=C[Q];M=M.concat(R)}function $(Q,rt,R){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(rt,R)}let G=M.length,st=B.length;function W(Q,rt,R){let Ot,tt,Tt,ft=Q.x-rt.x,Xt=Q.y-rt.y,Et=R.x-Q.x,w=R.y-Q.y,S=ft*ft+Xt*Xt,O=ft*w-Xt*Et;if(Math.abs(O)>Number.EPSILON){let q=Math.sqrt(S),j=Math.sqrt(Et*Et+w*w),Y=rt.x-Xt/q,Dt=rt.y+ft/q,gt=R.x-w/j,wt=R.y+Et/j,ce=((gt-Y)*w-(wt-Dt)*Et)/(ft*w-Xt*Et);Ot=Y+ft*ce-Q.x,tt=Dt+Xt*ce-Q.y;let nt=Ot*Ot+tt*tt;if(nt<=2)return new J(Ot,tt);Tt=Math.sqrt(nt/2)}else{let q=!1;ft>Number.EPSILON?Et>Number.EPSILON&&(q=!0):ft<-Number.EPSILON?Et<-Number.EPSILON&&(q=!0):Math.sign(Xt)===Math.sign(w)&&(q=!0),q?(Ot=-Xt,tt=ft,Tt=Math.sqrt(S)):(Ot=ft,tt=Xt,Tt=Math.sqrt(S/2))}return new J(Ot/Tt,tt/Tt)}let dt=[];for(let Q=0,rt=V.length,R=rt-1,Ot=Q+1;Q<rt;Q++,R++,Ot++)R===rt&&(R=0),Ot===rt&&(Ot=0),dt[Q]=W(V[Q],V[R],V[Ot]);let bt=[],It,te=dt.concat();for(let Q=0,rt=C.length;Q<rt;Q++){let R=C[Q];It=[];for(let Ot=0,tt=R.length,Tt=tt-1,ft=Ot+1;Ot<tt;Ot++,Tt++,ft++)Tt===tt&&(Tt=0),ft===tt&&(ft=0),It[Ot]=W(R[Ot],R[Tt],R[ft]);bt.push(It),te=te.concat(It)}for(let Q=0;Q<g;Q++){let rt=Q/g,R=d*Math.cos(rt*Math.PI/2),Ot=m*Math.sin(rt*Math.PI/2)+v;for(let tt=0,Tt=V.length;tt<Tt;tt++){let ft=$(V[tt],dt[tt],Ot);ct(ft.x,ft.y,-R)}for(let tt=0,Tt=C.length;tt<Tt;tt++){let ft=C[tt];It=bt[tt];for(let Xt=0,Et=ft.length;Xt<Et;Xt++){let w=$(ft[Xt],It[Xt],Ot);ct(w.x,w.y,-R)}}}let ye=m+v;for(let Q=0;Q<G;Q++){let rt=f?$(M[Q],te[Q],ye):M[Q];_?(P.copy(I.normals[0]).multiplyScalar(rt.x),T.copy(I.binormals[0]).multiplyScalar(rt.y),L.copy(y[0]).add(P).add(T),ct(L.x,L.y,L.z)):ct(rt.x,rt.y,0)}for(let Q=1;Q<=h;Q++)for(let rt=0;rt<G;rt++){let R=f?$(M[rt],te[rt],ye):M[rt];_?(P.copy(I.normals[Q]).multiplyScalar(R.x),T.copy(I.binormals[Q]).multiplyScalar(R.y),L.copy(y[Q]).add(P).add(T),ct(L.x,L.y,L.z)):ct(R.x,R.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){let rt=Q/g,R=d*Math.cos(rt*Math.PI/2),Ot=m*Math.sin(rt*Math.PI/2)+v;for(let tt=0,Tt=V.length;tt<Tt;tt++){let ft=$(V[tt],dt[tt],Ot);ct(ft.x,ft.y,u+R)}for(let tt=0,Tt=C.length;tt<Tt;tt++){let ft=C[tt];It=bt[tt];for(let Xt=0,Et=ft.length;Xt<Et;Xt++){let w=$(ft[Xt],It[Xt],Ot);_?ct(w.x,w.y+y[h-1].y,y[h-1].x+R):ct(w.x,w.y,u+R)}}}Z(),ot();function Z(){let Q=s.length/3;if(f){let rt=0,R=G*rt;for(let Ot=0;Ot<st;Ot++){let tt=B[Ot];kt(tt[2]+R,tt[1]+R,tt[0]+R)}rt=h+g*2,R=G*rt;for(let Ot=0;Ot<st;Ot++){let tt=B[Ot];kt(tt[0]+R,tt[1]+R,tt[2]+R)}}else{for(let rt=0;rt<st;rt++){let R=B[rt];kt(R[2],R[1],R[0])}for(let rt=0;rt<st;rt++){let R=B[rt];kt(R[0]+G*h,R[1]+G*h,R[2]+G*h)}}i.addGroup(Q,s.length/3-Q,0)}function ot(){let Q=s.length/3,rt=0;Lt(V,rt),rt+=V.length;for(let R=0,Ot=C.length;R<Ot;R++){let tt=C[R];Lt(tt,rt),rt+=tt.length}i.addGroup(Q,s.length/3-Q,1)}function Lt(Q,rt){let R=Q.length;for(;--R>=0;){let Ot=R,tt=R-1;tt<0&&(tt=Q.length-1);for(let Tt=0,ft=h+g*2;Tt<ft;Tt++){let Xt=G*Tt,Et=G*(Tt+1),w=rt+Ot+Xt,S=rt+tt+Xt,O=rt+tt+Et,q=rt+Ot+Et;Qt(w,S,O,q)}}}function ct(Q,rt,R){l.push(Q),l.push(rt),l.push(R)}function kt(Q,rt,R){Yt(Q),Yt(rt),Yt(R);let Ot=s.length/3,tt=x.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);ge(tt[0]),ge(tt[1]),ge(tt[2])}function Qt(Q,rt,R,Ot){Yt(Q),Yt(rt),Yt(Ot),Yt(rt),Yt(R),Yt(Ot);let tt=s.length/3,Tt=x.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);ge(Tt[0]),ge(Tt[1]),ge(Tt[3]),ge(Tt[1]),ge(Tt[2]),ge(Tt[3])}function Yt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ge(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return i1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Gl[s.type]().fromJSON(s)),new n(i,t.options)}},n1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new J(r,o),new J(a,l),new J(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new J(o,1-l),new J(c,1-u),new J(f,1-m),new J(v,1-p)]:[new J(a,1-l),new J(h,1-u),new J(d,1-m),new J(g,1-p)]}};function i1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var so=class n extends Iu{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ie=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,f=new A,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let x=[],y=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(T+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let y=h[p][x+1],_=h[p][x],I=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&d.push(y,_,T),(p!==i-1||l<Math.PI)&&d.push(_,I,T)}this.setIndex(d),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class n extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new A,u=new A,f=new A;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let v=m/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,x=(s+1)*d+m;o.push(v,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pr=class n extends Fe{constructor(t=new Hl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new J,h=new A,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),x(),p()}function g(y){h=t.getPointAt(y/e,h);let _=o.normals[y],I=o.binormals[y];for(let T=0;T<=s;T++){let P=T/s*Math.PI*2,L=Math.sin(P),b=-Math.cos(P);l.x=b*_.x+L*I.x,l.y=b*_.y+L*I.y,l.z=b*_.z+L*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let I=(s+1)*(y-1)+(_-1),T=(s+1)*y+(_-1),P=(s+1)*y+_,L=(s+1)*(y-1)+_;m.push(I,T,L),m.push(T,P,L)}}function x(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Xl=class extends qe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Vn=class extends Ns{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ep,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Be=class extends Vn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function vl(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function s1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ro=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Du=class extends ro{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sd:r=t,a=2*e-i;break;case rd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:o=t,l=2*i-e;break;case rd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*v+.5*m,_=d*g-d*v;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+x*o[c+I]+y*o[l+I]+_*o[u+I];return r}},Uu=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Nu=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vl(e,this.TimeBufferType),this.values=vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vl(t.times,Array),values:vl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Du(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bl:e=this.InterpolantFactoryMethodDiscrete;break;case ru:e=this.InterpolantFactoryMethodLinear;break;case Vc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return ru;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&s1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=ru;var mr=class extends Pi{constructor(t,e,i){super(t,e,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=bl;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Pi{};Fu.prototype.ValueTypeName="color";var Bu=class extends Pi{};Bu.prototype.ValueTypeName="number";var Ou=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},ql=class extends Pi{InterpolantFactoryMethodLinear(t){return new Ou(this.times,this.values,this.getValueSize(),t)}};ql.prototype.ValueTypeName="quaternion";ql.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Pi{constructor(t,e,i){super(t,e,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=bl;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var zu=class extends Pi{};zu.prototype.ValueTypeName="vector";var ap={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ku=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},r1=new ku,fa=class{constructor(t){this.manager=t!==void 0?t:r1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hu=class extends fa{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ap.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ia("img");function l(){h(),ap.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Yl=class extends fa{constructor(t){super(t)}load(t,e,i,s){let r=new Hn,o=new Hu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},da=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zl=class extends da{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yh=new re,lp=new A,cp=new A,$l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(lp),cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cp),e.updateMatrixWorld(),yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hp=new re,Zo=new A,Mh=new A,Vu=class extends $l{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new J(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Zo),Mh.copy(i.position),Mh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Mh),i.updateMatrixWorld(),s.makeTranslation(-Zo.x,-Zo.y,-Zo.z),hp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hp)}},pa=class extends da{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Gu=class extends $l{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jl=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Kl=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ql=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=up(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=up();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function up(){return performance.now()}var af="\\[\\]\\.:\\/",o1=new RegExp("["+af+"]","g"),lf="[^"+af+"]",a1="[^"+af.replace("\\.","")+"]",l1=/((?:WC+[\/:])*)/.source.replace("WC",lf),c1=/(WCOD+)?/.source.replace("WCOD",a1),h1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),u1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),f1=new RegExp("^"+l1+c1+h1+u1+"$"),d1=["material","materials","bones","map"],Wu=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o1,"")}static parseTrackName(t){let e=f1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);d1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Wu;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ic={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},p1=new eo(-1,1,1,-1,0,1),cf=class extends Fe{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}},m1=new cf,ks=class{constructor(t){this._mesh=new Ae(m1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,p1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var sc=class extends ai{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zs.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ks(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ga=class extends ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rc=class extends ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var oc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new J);this._width=i.width,this._height=i.height,e=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sc(ic),this.copyPass.material.blending=Vi,this.clock=new Ql}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ga!==void 0&&(o instanceof ga?i=!0:o instanceof rc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new J);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ac=class extends ai{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ht}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Op={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var co=class n extends ai{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new J(t.x,t.y):new J(256,256),this.clearColor=new Ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,o,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new yn(r,o,{type:oi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new yn(r,o,{type:oi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Op;this.highPassUniforms=zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new J(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ic;this.copyUniforms=zs.clone(h.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ht,this.oldClearAlpha=1,this.basic=new Mn,this.fsQuad=new ks(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new J(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new J(.5,.5)},direction:{value:new J(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};co.BlurDirectionX=new J(1,0);co.BlurDirectionY=new J(0,1);var zp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var lc=class extends ai{constructor(){super();let t=zp;this.uniforms=zs.clone(t.uniforms),this.material=new Xl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$u?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ju?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ma&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Hs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Fe,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=kp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=kp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function kp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ne(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var va=new A;function _i(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;va.copy(t),va[i]=0,va.normalize();let c=.5*o/(o+a),h=1-va.angleTo(n)/l;return Math.sign(va[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ho=class extends ur{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new A,l=new A,c=new A(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new A,v=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=_i(m,l,"z","y",r,i),f[p+1]=1-_i(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-_i(m,l,"z","y",r,i),f[p+1]=1-_i(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-_i(m,l,"x","z",r,t),f[p+1]=_i(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),f[p+0]=1-_i(m,l,"x","z",r,t),f[p+1]=1-_i(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),f[p+0]=1-_i(m,l,"x","y",r,t),f[p+1]=1-_i(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=_i(m,l,"x","y",r,t),f[p+1]=1-_i(m,l,"y","x",r,e);break}}};var li=[{n:"Candy Park",worlds:[0,1],secs:["keys","pins|","gateBig","carousel","boss"],hp:2,diff:0,goal:{t:"boss"},tip:"Hit the giant bear 2 times!",neu:"Learn the candy arms",x:[1600,2700],curve:[.58,62,0]},{n:"Choco Hills",worlds:[1,7],secs:["slings","pins","gateBig","pins2|","garden","finish"],diff:.15,goal:{t:"bears",n:12},tip:"Knock down 12 bears",neu:"The star gate makes your ball BIG",x:[1900,2600],curve:[.66,70,8]},{n:"Ice Slide",worlds:[2,0],secs:["garden","pins2","domes","pins|","keys","gateMulti","finish"],diff:.25,slip:1,goal:{t:"strikes",n:1},tip:"Make a STRIKE: all 10 bears in one pass",neu:"Slippery ice and 3 balls at once",x:[1900,2700],curve:[.5,54,0]},{n:"Neon City",worlds:[3,2],secs:["garden","slings","sweeper","garden|","gateBig","boss"],hp:3,diff:.35,dark:1,goal:{t:"lamps",n:10},tip:"Light up 10 lamps in the dark, then beat the King Bear",neu:"It is dark. Watch the spinning arm!",x:[1500,2800],curve:[.7,66,10]},{n:"Cookie Castle",worlds:[4,1],secs:["slings","hammers","pins","sweeper|","hammers","carousel","boss"],hp:3,diff:.45,move:1,goal:{t:"boss"},tip:"The King Bear moves! Hit him 3 times",neu:"Marshmallow hammers",x:[1700,2700],curve:[.6,58,4]},{n:"Soda Falls",worlds:[5,7,2],secs:["garden","gateMulti","pins2|","bridge","pins|","domes","pinsMove","finish"],diff:.5,goal:{t:"bears",n:28},tip:"Knock down 28 bears",neu:"Windy bridge without rails",x:[2300,3300],curve:[.62,64,16]},{n:"Jelly Jungle",worlds:[6,4],secs:["letters","bridge","lettersB","sweeper|","lettersA","lettersB","lettersC","finish"],diff:.55,goal:{t:"letters",n:6},tip:"Collect 6 letters: S Q U I Z Y",neu:"Letters on the road. Nudge to reach them!",x:[700,1300],curve:[.72,60,0]},{n:"Gum Rush",worlds:[7,5,3],secs:["keys","slings","sweeper|","gateBig","hammers","pins|","bridge","garden","finish"],diff:.6,fast:1.18,time:45,goal:{t:"time"},tip:"Reach the end before the time is up",neu:"The clock is ticking",x:[1300,2200],curve:[.56,72,20]},{n:"Midnight Factory",worlds:[1,3,6],secs:["hammers","pinsMove","gateMulti","pins2|","sweeper","pins|","bridge","pinsMove","carousel","finish"],diff:.75,dark:.6,goal:{t:"strikes",n:2},tip:"Make 2 STRIKES",neu:"The bears are moving",x:[2300,3600],curve:[.68,58,6]},{n:"Grand Finale",worlds:[0,5,4,2,3],secs:["keys","sweeper","pinsMove|","bridge","gateMulti","hammers|","lettersB","pins2|","domes","garden","gateBig|","sweeper","boss"],hp:5,diff:.85,move:1.5,goal:{t:"boss"},tip:"The last King Bear: 5 hits!",neu:"Everything at once",x:[3300,4600],curve:[.64,66,12]}];var{sin:Ye,cos:hi,PI:jn,abs:_a,min:Wn,max:ui,sqrt:g1,exp:Wp,hypot:hc,floor:mo}=Math,Zt=4.7,Xi=-16,ue=[],gn=152,sn=143.6,Sn=[],Gs=[],ya=[],go=[],Li=[0],Xn=[],xi=null,qi=!0,fo=12,he=()=>{fo=fo+1831565813|0;let n=Math.imul(fo^fo>>>15,1|fo);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},lt=n=>new Ht(n),Ke=["#ff4d8d","#ffd21f","#35c8ff","#7be04a","#a65bff","#ff8a2f"].map(lt),Ta={value:0},ff={value:0},df={time:Ta,ballS:ff},uc=[.58,62,0],Ma=n=>uc[0]*Ye((n-12+uc[2])/uc[1]*2*jn)*Wn(1,ui(0,(n+4)/26)),Hp=(n,t,e)=>Wp(-(((n-t)/e)**2)),Pe=n=>{let t=-.11*n+.22*Ye(n*.55)*Hp((n+6)%24-20.5,0,3),e=Math.round((n-18.7)/24);for(let i=ui(0,e-1);i<=Wn(ue.length-1,e+1);i++)t+=(i==ue.length-1&&qi?.75:1.95)*Hp(n,ue[i]+6.7,2.5);return t},xo=n=>(Pe(n+.05)-Pe(n-.05))/.1,xa=3,Sa=new Float32Array(3),ba=new Float32Array(3),yi=Ma;function ht(n,t=0,e=0,i=new A){let s=Wn(xa-1.001,ui(0,(n-Xi)*2)),r=mo(s),o=s-r,a=Ma(n);return i.set(Sa[r]+(Sa[r+1]-Sa[r])*o+hi(a)*t,Pe(n)+e,ba[r]+(ba[r+1]-ba[r])*o+Ye(a)*t)}var vn=n=>{let t=0;for(;t<Gs.length&&n>(Gs[t][0]+Gs[t][1])/2;)t++;return t},cn=n=>Li[vn(n)],fc=(n,t)=>ya.some(e=>e[0]==t&&n>e[1]&&n<e[2]);function Xp(n,t){fo=12+t*977,uc=n.curve;let e=n.secs.length;ue=n.secs.map((r,o)=>12+24*o);let i=ue[e-1];qi=n.secs[e-1]=="boss",sn=i+11.6,gn=i+20,Li=n.worlds,Gs=[],n.secs.forEach((r,o)=>{r.endsWith("|")&&Gs.push([ue[o]+16.2,ue[o]+21.4])}),Sn=[];let s=Xi;for(let r of Gs)Sn.push([s,r[0]+.6]),s=r[1]-.4;Sn.push([s,gn]),xa=(gn+40-Xi)*2+1,Sa=new Float32Array(xa),ba=new Float32Array(xa);{let r=0,o=0;for(let a=1;a<xa;a++){let l=Ma(Xi+(a-.5)/2);r+=Ye(l)/2,o-=hi(l)/2,Sa[a]=r,ba[a]=o}}ya=ue.flatMap(r=>[[-1,r+.5,r+4.7],[1,r+.5,r+4.7]]),n.secs.forEach((r,o)=>{let a=ue[o];if(r=="bridge")for(let l of[-1,1])ya.push([l,a+10,a+17.5]);else!r.endsWith("|")&&r!="boss"&&r!="finish"&&n.diff>.1&&o%2&&ya.push([o%4==1?1:-1,a+17.4,a+20.2])}),go=Sn.map(([r,o],a)=>{let l=Wn(o-8,ui(r+20,(r+o)/2)),c=Ma(l+6)>Ma(l-6)?-1:1;return[l,c*13,7]}),Sn[0][1]-Sn[0][0]>70&&go.push([30,-go[0][1]/13*13,6.5]),xi&&(xi.parent&&xi.parent.remove(xi),xi.traverse(r=>{r.geometry&&!r.geometry.userData.keep&&r.geometry.dispose(),r.isInstancedMesh&&r.dispose()})),xi=new Ee,Xn=Sn.map(()=>{let r=new Ee;return xi.add(r),r}),Gn.s.length=Gn.side.length=Gn.pos.length=0;for(let r in vo)delete vo[r]}var bn=[{fog:"#6a2bb0",hs:"#a595ff",hg:"#d0409c",hi:.5,sun:"#ffdcc8",si:2.1,lo:"#33127f",hc:"#ff80d1",sky:.74,ct:.5,of:.34,env:.62,bulb:["#ff4d8d","#ffd21f","#35c8ff","#7be04a","#a65bff","#ff8a2f"],fl:[["#ee6abb","#ee6abb"],["#8d5cf0","#8d5cf0"]],drip:["#ff6fbd","#8f63f0"],cake:"#fff3e0",post:"#ff5fb4"},{fog:"#c0654a",hs:"#ffcaa0",hg:"#8a3a18",bo:1.15,hi:.62,sun:"#ffcf96",si:2.7,lo:"#70283a",hc:"#ffbd78",sky:1.05,ct:.12,of:.6,env:.7,bulb:["#ffb02e","#ff7a1a","#ffe08a","#ff9ad0","#ffc44d","#ff5a3c"],fl:[["#74351a","#84401f"],["#74351a","#84401f"]],drip:["#4a1d0b","#e2912f"],cake:"#8a4f33",post:"#e8962e"},{fog:"#6f9fe0",hs:"#cfe4ff",hg:"#6f93e6",bo:1.15,hi:.5,sun:"#fff0dc",si:1.75,lo:"#4f7fd6",hc:"#d9e9ff",sky:.8,ct:.25,of:.4,env:.5,bulb:["#ff7ac0","#8fe0ff","#ffffff","#b6a2ff","#7ff0d0","#ffd27a"],fl:[["#8ec4ee","#a6d3f4"],["#8ec4ee","#a6d3f4"]],drip:["#ffffff","#ff9ccb"],cake:"#ffe9cf",post:"#ffffff"},{fog:"#3b0b7c",hs:"#7f58ff",hg:"#ff2fb0",hi:.42,sun:"#d2b4ff",si:1.2,lo:"#1a0542",hc:"#8a2be0",sky:1,ct:.1,of:.42,env:.6,bulb:["#ff2fd0","#19e3ff","#b4ff2a","#ff3f7f","#7a5bff","#ffe62a"],fl:[["#1d0f58","#27136e"],["#1d0f58","#27136e"]],drip:["#19e3ff","#ff2fd0"],cake:"#54308a",post:"#19e3ff"},{fog:"#c4838c",hs:"#ffe2cc",hg:"#a05a50",bo:1.2,hi:.55,sun:"#ffdfae",si:2.3,lo:"#8a5470",hc:"#ffd7c2",sky:.95,ct:.2,of:.3,z:1,env:.6,bulb:["#c79bff","#ffd27a","#ff9ccb","#fff0cf","#a06cff","#ffb36b"],fl:[["#e0a25e","#e0a25e"],["#e0a25e","#e0a25e"]],drip:["#fff6ee","#a86bff"],cake:"#ffdca8",post:"#a06cff"},{fog:"#2b8fc4",hs:"#cdf4ff",hg:"#ff8f4a",hi:.5,sun:"#fff0d4",si:1.9,lo:"#14609c",hc:"#b4ecff",sky:.88,ct:.3,of:.4,z:1,env:.55,bulb:["#ff8a1f","#5fe6ff","#ffe14a","#ffffff","#ff5f7a","#39c0ff"],fl:[["#ff7a1c","#ff7a1c"],["#0fa3d8","#0fa3d8"]],drip:["#17b6ea","#ff8a2a"],cake:"#ffd9a0",post:"#ffe14a"},{fog:"#3a8648",hs:"#e6ffc6",hg:"#2c7238",hi:.5,sun:"#fff2b4",si:2,lo:"#195a36",hc:"#aee884",sky:.88,ct:.3,of:.42,z:1,env:.55,bulb:["#b4ff2a","#ffe14a","#ff5fb4","#5fe0a0","#ff9a2a","#ffffff"],fl:[["#2fa845","#2fa845"],["#8fc21a","#8fc21a"]],drip:["#7be04a","#ffd21f"],cake:"#e6c88a",post:"#ff5fb4"},{fog:"#e084b0",hs:"#ffe4f2",hg:"#4fbda8",hi:.52,sun:"#fff0e2",si:1.9,lo:"#4aa8a4",hc:"#ffd2e8",sky:.88,ct:.25,of:.34,z:1,env:.55,bulb:["#ff5fa8","#7ff0d8","#ffffff","#ffd27a","#ff9ccb","#5fd0ff"],fl:[["#58ccb6","#58ccb6"],["#ff86bd","#ff86bd"]],drip:["#ff8ac4","#ffffff"],cake:"#ffe6d2",post:"#ff5fa8"}];var wa=new Yl,cc=(n,t=1)=>{let e=wa.load("a/"+n);return e.colorSpace=xn,e.wrapS=e.wrapT=Ls,e.repeat.set(t,t),e.anisotropy=4,e};function Ui(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Bl(i);return s.colorSpace=xn,s.wrapS=s.wrapT=Ls,s.anisotropy=4,s}var qp={},yo=(n,t)=>qp["s"+n+t]??=Ui(256,256,(e,i,s)=>{let r=e.createImageData(i,s),o=lt(n).convertLinearToSRGB(),a=lt(t).convertLinearToSRGB();for(let l=0;l<s;l++)for(let c=0;c<i;c++){let h=((c-l)/i%1+1)%1,u=_a(h-.5)*2,f=Wn(1,ui(0,(u-.47)/.06)),d=1-.16*Wp(-(((u-.5)/.07)**2)),m=(l*i+c)*4;for(let v=0;v<3;v++)r.data[m+v]=255*d*["r","g","b"].map(g=>o[g]+(a[g]-o[g])*f)[v];r.data[m+3]=255}e.putImageData(r,0,0)}),Vs=n=>new Vn(n),uo=n=>{let t=wa.load("a/"+n);return t.wrapS=t.wrapT=Ls,t.anisotropy=4,t},v1={frost:uo("n_frost.webp"),sugar:uo("n_sugar.webp"),glaze:uo("n_glaze.webp"),sponge:uo("n_sponge.webp"),waffle:uo("n_waffle.webp"),dough:uo("n_dough.webp")};function Re(n,{n:t="glaze",amp:e=.6,sc:i=1,cav:s=.5,tri:r=0,gum:o=0,floor:a=0,flow:l=0,pal:c=null}={}){let h=n.onBeforeCompile;n.onBeforeCompile=(d,m)=>{h&&h.call(n,d,m),Object.assign(d.uniforms,{tD:{value:v1[t]},uTm:Ta,uBs:ff,uPal:{value:c||Ke}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;varying vec3 vWp,vWn;`).replace("#include <project_vertex>",`#include <project_vertex>
  vQ=uv;vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vWp=(modelMatrix*wq).xyz;vWn=mat3(modelMatrix)*wn;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
  uniform sampler2D tD;uniform float uTm,uBs;uniform vec3 uPal[6];varying vec2 vQ;varying vec3 vWp,vWn;float gCav=1.,gGrid=0.,gPearl=0.;
  mat3 frameOf(vec3 e,vec3 n,vec2 uv){vec3 q0=dFdx(e),q1=dFdy(e);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,n),b=cross(n,q0);vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y;float d=max(dot(T,T),dot(B,B));float k=d==0.?0.:inversesqrt(d);return mat3(T*k,B*k,n);}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {float fd=smoothstep(60.,18.,length(vViewPosition));
  ${r?`vec3 w=pow(abs(normalize(vWn)),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vWp*${i.toFixed(3)};vec3 a=texture2D(tD,p.zy).xyz,b=texture2D(tD,p.xz).xyz,c=texture2D(tD,p.xy).xyz;gCav=a.z*w.x+b.z*w.y+c.z*w.z;
   vec3 o=vec3(0.,a.y-.5,a.x-.5)*w.x+vec3(b.x-.5,0.,b.y-.5)*w.y+vec3(c.x-.5,c.y-.5,0.)*w.z;normal=normalize(normal+(viewMatrix*vec4(o*2.*${e.toFixed(3)}*fd,0.)).xyz);`:`vec2 q=${a?"vQ*.17":l?"vec2(vQ.y*1.3,vQ.x*.16-uTm*.32)":"vQ*"+i.toFixed(3)};vec3 a=texture2D(tD,q).xyz;${l?"a=mix(a,texture2D(tD,vec2(vQ.y*2.1+.4,vQ.x*.23-uTm*.47)).xyz,.5);":""}gCav=a.z;vec2 o=(a.xy-.5)*2.*${e.toFixed(3)}*fd;
   ${a==1?"vec2 dq=vec2(vQ.x+vQ.y,vQ.x-vQ.y)/2.35,df=fract(dq)-.5,da=abs(df)*2.;vec2 dg=sign(df)*pow(da,vec2(3.))*1.15;o+=vec2(dg.x+dg.y,dg.x-dg.y)*.62;gCav*=mix(1.,.34,smoothstep(.9,1.,max(da.x,da.y)));vec2 pc=(.5-abs(df))*2.35*.707;float pr=length(pc);gPearl=smoothstep(.125,.115,pr);if(gPearl>0.){vec2 pd=sign(df)*pc/.125;o=mix(o,-vec2(pd.x+pd.y,pd.x-pd.y)*1.1,gPearl);gCav=mix(gCav,1.,gPearl);}":a?`vec2 cs=${["","vec2(99.,2.)","vec2(1.88,2.)","vec2(99.,4.)","vec2(1.175,2.)","vec2(99.,99.)","vec2(99.,99.)"][a]};vec2 cf=fract(vec2(vQ.x+${Zt.toFixed(1)},vQ.y)/cs),ce=min(cf,1.-cf)*cs;vec2 sg=vec2(cf.x<.5?-1.:1.,cf.y<.5?-1.:1.);float bw=${[0,.13,.3,.1,.04,.1,.1][a].toFixed(2)};
    vec2 bv=smoothstep(vec2(bw),vec2(bw*.25),ce);o+=sg*bv*${[0,.7,1.1,.5,0,0,0][a].toFixed(2)};float gr=max(smoothstep(bw*.5,0.,ce.x),smoothstep(bw*.5,0.,ce.y));gCav*=mix(1.,${[1,.45,.3,.7,1,1,1][a].toFixed(2)},gr);gGrid=max(smoothstep(.07,.015,ce.x),smoothstep(.07,.015,ce.y));`:""}
   normal=normalize(frameOf(-vViewPosition,normal,vQ)*vec3(o,1.));`}
  diffuseColor.rgb*=mix(1.,smoothstep(.0,.72,gCav),${s.toFixed(3)});diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.93,.97),gPearl);}
  ${o?`{vec3 eV=normalize(vViewPosition);float nv=saturate(dot(eV,normal)),rim=pow(1.-nv,2.2);vec3 tr=vec3(.12);
   #ifdef ENVMAP_TYPE_CUBE_UV
   vec3 rw=inverseTransformDirection(refract(-eV,normal,.72),viewMatrix);tr=textureCubeUV(envMap,rw,.22).rgb*envMapIntensity;
   #endif
   vec3 deep=diffuseColor.rgb*diffuseColor.rgb;totalEmissiveRadiance+=mix(deep*.55,diffuseColor.rgb,.35+.65*rim)*(tr*${(1.5*o).toFixed(2)}+.07)+diffuseColor.rgb*rim*${(.55*o).toFixed(2)};diffuseColor.rgb*=.62;}`:""}
  ${a?`{float v=vQ.x,s=vQ.y,d=${Zt.toFixed(1)}-abs(v),r=abs(v-1.1*sin(s/15.+.6));float ao=mix(.38,1.,smoothstep(.3,1.7,d))*mix(.5,1.,smoothstep(1.45,2.05,r));diffuseColor.rgb*=ao;
   float w=fract((s*1.1-uTm*9.)/7.);int i=int(mod(floor(s/5.4),6.));vec3 bc=uPal[i];float near=exp(-pow((s-uBs)*.3,2.));
   float sp=.72+.28*cos(s/.9*6.2832);totalEmissiveRadiance+=(diffuseColor.rgb*.7+.3*bc)*bc*(.16+.75*w*w*w+1.1*near)*exp(-max(0.,d-.35)*1.25)*sp;
   totalEmissiveRadiance+=diffuseColor.rgb*exp(-max(0.,r-1.5)*2.2)*(.10+.4*near);${a==4?"float pw=.5+.5*sin(s*.5-uTm*5.);vec3 gc=mix(vec3(.05,.75,1.),vec3(1.,.1,.75),.5+.5*sin(s*.35+v*.4));totalEmissiveRadiance+=gc*gGrid*(.35+1.1*pw*pw+1.5*near);":""}${a==5?"{vec2 bq=vec2(v*.9,s*.9-uTm*.9);for(int k=0;k<2;k++){vec2 bi=floor(bq),bf=fract(bq)-.5;float bh=fract(sin(dot(bi,vec2(41.3,289.1)))*43758.5);vec2 bo=(vec2(bh,fract(bh*17.))-.5)*.5;float bd=length(bf-bo),br=.07+.13*fract(bh*7.);float ring=smoothstep(br,br-.03,bd)*(.25+.9*smoothstep(br-.07,br,bd));totalEmissiveRadiance+=vec3(1.,.97,.9)*ring*.42*step(.35,bh);bq=bq*1.9+7.;}}":""}${a==3?"vec3 gh=floor(vWp*22.);float gk=fract(sin(dot(gh.xz,vec2(12.9,78.2)))*43758.5);float gv=fract(gk*7.+dot(normalize(vViewPosition),vec3(3.,5.,2.)));totalEmissiveRadiance+=vec3(.9,.97,1.)*step(.985,gk)*smoothstep(.8,1.,gv)*smoothstep(22.,8.,length(vViewPosition))*1.6;":""}}`:""}`)};let u=[t,e,i,s,r,o,a,l].join(),f=n.customProgramCacheKey.bind(n);return n.customProgramCacheKey=()=>"cd"+u+(h?"o"+n.type+(n.userData.k||""):""),n}var ci=n=>new Be({clearcoat:1,clearcoatRoughness:.06,...n}),Vp=yo("#f5114a","#fff4f8"),Gt={gloss:Re(ci({vertexColors:!0,roughness:.28}),{n:"glaze",amp:.35,sc:.35,cav:.15,tri:1}),matte:Re(Vs({vertexColors:!0,roughness:.8}),{n:"frost",amp:.55,sc:.34,cav:.5,tri:1}),cake:Re(Vs({vertexColors:!0,map:cc("c_sponge.webp"),roughness:.92}),{n:"sponge",amp:1.1,cav:.9}),waf:Re(Vs({vertexColors:!0,map:cc("c_waffle.webp",.5),roughness:.72}),{n:"waffle",amp:.95,sc:.5,cav:.6}),dough:Re(Vs({vertexColors:!0,map:cc("c_dough.webp",2),roughness:.62}),{n:"dough",amp:.7,sc:2,cav:.5}),marsh:Re(Vs({vertexColors:!0,roughness:.9}),{n:"sugar",amp:.9,sc:.5,cav:.5,tri:1}),cane:Re(ci({vertexColors:!0,map:Vp,roughness:.3,bumpMap:Vp,bumpScale:1.2}),{n:"glaze",amp:.3,sc:1,cav:.15}),f0:Re(ci({vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.25}),{n:"sugar",amp:.5,cav:.75,floor:1}),f1:Re(ci({vertexColors:!0,roughness:.32,clearcoat:.7,clearcoatRoughness:.18}),{n:"glaze",amp:.5,cav:.3,floor:2,pal:bn[1].bulb.map(lt)}),f2:Re(Vs({vertexColors:!0,roughness:.5}),{n:"sugar",amp:1.1,cav:.6,floor:3,pal:bn[2].bulb.map(lt)}),f3:Re(ci({vertexColors:!0,roughness:.22}),{n:"glaze",amp:.25,cav:.1,floor:4,pal:bn[3].bulb.map(lt)}),f4:Re(Vs({vertexColors:!0,map:cc("c_dough.webp",.35),roughness:.8}),{n:"sponge",amp:1,cav:.8,floor:6,pal:bn[4].bulb.map(lt)}),f5:Re(ci({vertexColors:!0,roughness:.2}),{n:"glaze",amp:.9,cav:0,floor:5,pal:bn[5].bulb.map(lt)}),f6:Re(ci({vertexColors:!0,roughness:.2}),{n:"glaze",amp:.5,cav:.4,floor:2,pal:bn[6].bulb.map(lt)}),f7:Re(ci({vertexColors:!0,roughness:.36,clearcoat:.6,clearcoatRoughness:.2}),{n:"sugar",amp:.5,cav:.7,floor:1,pal:bn[7].bulb.map(lt)})};Gt.f4.userData.k="cookie";for(let[n,t,e,i]of[[1,"#54220c","#f2a44c",0],[2,"#2a8cf0","#ffffff",0],[3,"#ff1fb4","#16dcff",1],[4,"#9a4ff0","#fff6ee",0],[5,"#ff7414","#e6fbff",0],[6,"#16913a","#eaffd2",0],[7,"#10b096","#ffe6f2",0]]){let s=yo(t,e),r=ci({vertexColors:!0,map:s,bumpMap:s,bumpScale:1.2,roughness:.3});i&&(r.emissive=lt("#fff"),r.emissiveMap=s,r.emissiveIntensity=.75),Gt["cane"+n]=Re(r,{n:"glaze",amp:.3,sc:1,cav:.15})}Gt.cane0=Gt.cane;var Yp=(n,t=1.6)=>new Mn({color:lt(n).multiplyScalar(t)}),Aa=(n,t)=>qp["p"+n+t]??=Ui(256,256,(e,i)=>{e.fillStyle=n,e.fillRect(0,0,i,i),e.fillStyle=t;let s=i/2;for(let r=0;r<4;r++){e.beginPath();for(let o=0;o<=60;o++){let a=o/60*s*1.05,l=r*jn/2+a/s*3.6;e.lineTo(s+hi(l)*a,s+Ye(l)*a)}for(let o=60;o>=0;o--){let a=o/60*s*1.05,l=r*jn/2+jn/4+a/s*3.6;e.lineTo(s+hi(l)*a,s+Ye(l)*a)}e.fill()}}),vo={},Gn={s:[],side:[],pos:[]},hf=()=>new re;function Ct(n,t){let e=n.attributes.position.count,i=new Float32Array(e*3),s=t.isColor?t:lt(t);for(let r=0;r<e;r++)s.toArray(i,r*3);return n.setAttribute("color",new Ne(i,3)),n}function Qn(n,t,e,i,s){n=n.clone(),e&&Ct(n,e),i&&n.applyMatrix4(i);for(let r in n.attributes)["position","normal","uv","color"].includes(r)||n.deleteAttribute(r);(vo[t+"|"+vn(s??0)]??=[]).push(n)}var po=(n,t,e=0,i=0,s=1)=>{let r=ht(n,t,e);return new re().compose(r,new Je().setFromAxisAngle(new A(0,1,0),-yi(n)+i),new A(s,s,s))};function Ea(n,t,e,i,s){let r=[],o=[],a=[],l=[];for(let h=0;h<=n;h++)for(let u=0;u<=t;u++){let f=e(h/n,u/t);r.push(f.x,f.y,f.z),i&&o.push(...i(h/n,u/t).toArray()),a.push(...s?s(h/n,u/t):[u/t,h/n])}for(let h=0;h<n;h++)for(let u=0;u<t;u++){let f=h*(t+1)+u;l.push(f,f+1,f+t+1,f+1,f+t+2,f+t+1)}let c=new Fe;return c.setAttribute("position",new ee(r,3)),c.setAttribute("uv",new ee(a,2)),i&&c.setAttribute("color",new ee(o,3)),c.setIndex(l),c.computeVertexNormals(),c}function Di(n,t,e=.35,i=14,s=!1){let r=new Bs(n,s),o=r.getLength(),a=ui(3,Math.ceil(o*2.2)),l=new pr(r,a,t,i,s),c=l.attributes.uv;for(let h=0;h<c.count;h++)c.setX(h,c.getX(h)*o*e);return l}var pf=new fr(.05,.17,1,5),uf=n=>{for(let t in n.attributes)["position","normal","uv","color"].includes(t)||n.deleteAttribute(t);return n};function Zp(n,t=.8,e=.4){let i=new Dn(t,e,14,40),s=new Dn(t,e*1.1,16,60),r=s.attributes.position,o=l=>-.05-.13*Ye(l*7)-.08*Ye(l*11);for(let l=0;l<r.count;l++){let c=r.getX(l),h=r.getY(l),u=r.getZ(l),f=o(Math.atan2(h,c))*e*2;if(u<f){let d=Wn(1,(f-u)/(e*.35));r.setXYZ(l,c*(1-0*d),h,f-.02*d);let m=hc(c,h),v=(m+(t-m)*Wn(1,d*.5))/m;r.setX(l,c*v),r.setY(l,h*v)}}s.computeVertexNormals();{Ct(i,"#ffffff");let l=i.attributes.position,c=i.attributes.color;for(let h=0;h<l.count;h++){let u=(o(Math.atan2(l.getY(h),l.getX(h)))*e*2-l.getZ(h))/e,f=.42+.58*Wn(1,ui(0,u/.55))*(1-.45*ui(0,-l.getZ(h)/e-.5));c.setXYZ(h,f,f*.97,f*.94)}}let a=[Ct(s,n)];for(let l=0;l<34;l++){let c=he()*2*jn,h=jn/2+(he()-.5)*2,u=new A(hi(c)*hi(h),Ye(c)*hi(h),Ye(h)),f=new Je().setFromUnitVectors(new A(0,0,1),u).multiply(new Je().setFromAxisAngle(new A(0,0,1),he()*6));a.push(Ct(pf.clone(),Ke[l%6]).applyMatrix4(new re().compose(new A(hi(c)*t,Ye(c)*t,0).addScaledVector(u,e*1.13),f,new A(1,1,1))))}return{dough:uf(i).rotateX(-jn/2),glaze:Hs(a.map(uf)).rotateX(-jn/2)}}var dc=(n,t)=>{let e=[[0,0],[n*.8,0],[n*.97,t*.12],[n,t*.3],[n,t*.7],[n*.97,t*.88],[n*.8,t],[0,t]].map(i=>new J(...i));return new Kn(e,24)},mf=["#ff1238","#ff6a00","#ffc400","#12c437","#0c8cff","#8a22ff"].map(lt),_o=n=>1.1*Ye(n/15+.6);function $p(n){let t=lt("#fff");Sn.forEach(([o,a],l)=>{let c=Li[l],h=bn[c],u=h.fl.map(m=>m.map(lt)),f=lt(h.cake),d=(m,v)=>{let g=Math.ceil((a-o)/m);for(let p=0;p<g;p++)v(o+(a-o)*p/g,o+(a-o)*(p+1)/g,p)};d(2,(m,v)=>{let g=u[_a(mo((m+12)/24))%2][_a(mo(m/2))%2];Qn(Ea(4,14,(p,x)=>ht(m+(v-m)*p,-Zt+2*Zt*x),()=>g,(p,x)=>[-Zt+2*Zt*x,m+(v-m)*p]),"f"+c,null,null,o+1)}),d(4,(m,v,g)=>{for(let p of[-1,1]){let x=[[Zt,.02],[Zt+.2,-.3],[Zt+.1,-1.7],[Zt-1.4,-3]];Qn(Ea(4,3,(_,I)=>{let T=x[Math.round(I*3)];return ht(m+(v-m)*_,p*T[0],T[1])},(_,I)=>t.copy(f).multiplyScalar([.5,.8,1,.45][Math.round(I*3)]),(_,I)=>[(m+(v-m)*_)*.3,I*.9]),"cake",null,null,o+1);let y=h.drip[c==0?_a(mo((m+12)/24))%2:0];Qn(Di([0,.33,.66,1].map(_=>ht(m+(v-m)*_,p*(Zt+.16),-1.05)),.13),"matte",h.drip[1],null,o+1),Qn(Di([0,.33,.66,1].map(_=>ht(m+(v-m)*_,p*(Zt+.03),-.02)),.25),"gloss",y,null,o+1);for(let _=0;_<9;_++){let I=.25+he()*.75,T=ht(m+_*(v-m)/9,p*(Zt+.2),-.1);Qn(new fr(.17,I,2,7),"gloss",y,new re().makeTranslation(T.x,T.y-I/2,T.z),o+1)}}});for(let m of[o,a])Qn(Di([-1,-.5,0,.5,1].map(v=>ht(m,v*Zt,-.05)),.34),"gloss",h.drip[0],null,o+1)});let e=.13,i=(o,a)=>{let l=[];for(let c=0;c<6;c++)l.push(Ea(Math.ceil((a-o)*2.2),6,(h,u)=>{let f=o+(a-o)*h,d=u*2-1;return ht(f,_o(f)+(c-2.5+d*.5)*.5,.03+e*g1(ui(0,1-d*d*.97)))},()=>mf[c],(h,u)=>[o+(a-o)*h,(c+u)/6]));return Hs(l)},s=ci({vertexColors:!0,roughness:.22});s.onBeforeCompile=o=>{Object.assign(o.uniforms,{uT:Ta,uB:ff}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=uv;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uB;varying vec2 vR;`).replace("#include <emissivemap_fragment>",`float w=fract(vR.x*.085-uT*.75+sin(vR.y*9.)*.05);float p=smoothstep(.0,.5,w)*smoothstep(1.,.86,w);float gl=pow(.5+.5*sin(vR.x*3.1-uT*9.+vR.y*14.),14.);
   totalEmissiveRadiance+=diffuseColor.rgb*(.02+p*.34+.4*exp(-pow((vR.x-uB)*.38,2.)))+vec3(1.)*gl*.2*p;`)},Re(s,{n:"glaze",amp:1.5,cav:0,flow:1}),s.userData.k="river",Sn.forEach(([o,a],l)=>{let c=new Ae(i(o,l==Sn.length-1?sn-3:a),s);c.receiveShadow=!0,c.frustumCulled=!1,Xn[l].add(c)}),Sn.forEach(([o,a],l)=>{let c=Li[l];for(let h of[-1,1]){let u=ya.filter(m=>m[0]==h&&m[1]>o&&m[2]<a).sort((m,v)=>m[1]-v[1]),f=o,d=[];for(let m of u)d.push([f,m[1]]),f=m[2];d.push([f,a]);for(let[m,v]of d){let g=ui(2,Math.ceil((v-m)/1.5)),p=[];for(let x=0;x<=g;x++)p.push(ht(m+(v-m)*x/g,h*Zt,.42));Qn(Di(p,.34,.35,16),"cane"+c,"#ffffff",null,o+1);for(let x of[m,v])Qn(new Ie(.52,18,14),"gloss",bn[c].post,po(x,h*Zt,.48),o+1);for(let x=m+.5;x<v-.3;x+=.9)Gn.s.push(x),Gn.side.push(h),Gn.pos.push(ht(x,h*Zt,.86))}for(let m of u)for(let v=m[1]+.5;v<m[2]-.2;v+=.62)Gn.s.push(v),Gn.side.push(h*2),Gn.pos.push(ht(v,h*(Zt-.1),.1))}});let r=[];for(let o=0;o<(gn-Xi)*3.3;o++){let a=Xi+2+he()*(gn-Xi-6),l=(he()*2-1)*(Zt-.5);if(!(_a(l-_o(a))<1.75||!Sn.some(c=>a>c[0]+.3&&a<c[1]-.3)||cn(a)==3||cn(a)==5)){if(cn(a)==4){Qn(new Ie(.2+he()*.12,8,6).scale(1,.5,1),"gloss","#4a1f0c",po(a,l,.02),a);continue}Qn(pf,"gloss",Ke[o%6],po(a,l,.03).multiply(new re().makeRotationFromEuler(new Jn(jn/2,0,he()*6))),a)}}{let o=po(gn-3,0,-.25);Qn(new ve(8.2,7.6,1.5,48),"cake",bn[Li[Li.length-1]].cake,o.clone().multiply(hf().makeTranslation(0,-.7,0)),gn),Qn(new ve(7.9,8.1,.34,48),"gloss","#"+lt(bn[Li[Li.length-1]].fl[0][0]).multiplyScalar(.9).getHexString(),o.clone().multiply(hf().makeTranslation(0,.14,0)),gn)}return _1(n)}function _1(n){for(let t in vo){let e=new Ae(Hs(vo[t]),Gt[t.split("|")[0]]);e.receiveShadow=!0,e.castShadow=t.startsWith("cane"),Xn[+t.split("|")[1]].add(e),delete vo[t]}}var x1=null,y1=()=>x1??=[["#ffb3dc","#fff2fa","I","C",0],["#a98af5","#ffd3f0","I","C",0],["#f2b272","#ffb0d8","B","C",0],["#6e351b","#4b1c0a","B","G",1],["#7c4021","#ffe6cf","B","C",1],["#d98f4e","#5a240d","B","G",1],["#f9bcd6","#ffffff","I","C",2],["#a9d4fb","#ffffff","I","C",2],["#fbe7c6","#7a2a52","I","G",2],["#3a1680","#16dcff","G","N",3],["#2a0f66","#ff2fd0","G","N",3],["#e2a861","#fff4ea","B","C",4],["#c98a48","#b98af5","B","G",4],["#ffe0b0","#fff4ea","B","C",4],["#1793cf","#dff8ff","G","C",5],["#ff8a2a","#fff3d8","G","C",5],["#2f9e3c","#a8f04a","G","G",6],["#6cc43a","#ffe14a","G","G",6],["#1f7a44","#ff7ac0","G","G",6],["#ff8fc4","#7ff0d8","G","C",7],["#7fe0cc","#fff0f7","I","C",7]].map(([n,t,e,i,s],r)=>{let o=lt(n),a=lt(t),l=r*1.7,c=(g,p)=>1+.08*Ye(g*3+l)+.05*Ye(g*5+p*4)+.03*Ye(g*9-p*7),h=g=>.5+.07*Ye(g*6+l)+.05*Ye(g*11)+.035*Ye(g*17),u=(g,p,x)=>{let y=(1-g**1.9)**.75*c(p,g)+x*Wn(1,(1-g)*9);return new A(hi(p)*y,g*2+x*.6,-Ye(p)*y)},f=g=>(g=Wn(1,ui(0,g)),g*g*(3-2*g)),d=Ea(30,64,(g,p)=>u(g*.8,p*2*jn,0),(g,p)=>o.clone().multiplyScalar((.3+.7*f((h(p*2*jn)-g*.8)/.17))*(.5+.5*f(g*.8/.22)))),m=Ea(18,84,(g,p)=>{let x=p*2*jn,y=h(x),_=g*1.06-.06,I=_<0?y-_*0:y+(1-y)*_;return u(I,x,_<0?0:.11*Math.sqrt(Wn(1,_*9))+.012*Ye(I*46+Ye(x*2)*2)*Wn(1,_*5))},(g,p)=>a.clone().multiplyScalar(.72+.28*f(g*6))),v=[];for(let g=0;g<40;g++){let p=he()*2*jn,x=.62+he()*.33,y=u(x,p,.125),_=new A(hi(p),.8,-Ye(p)).normalize(),I=Ct(pf.clone().scale(.58,.58,.58),Ke[g%6]);v.push(uf(I).applyMatrix4(new re().compose(y,new Je().setFromUnitVectors(new A(0,0,1),_).multiply(new Je().setFromAxisAngle(new A(0,0,1),he()*6)),new A(1,1,1))))}return{body:d,top:m,sp:Hs(v),bm:e,cm:i,rg:s}}).map(n=>{for(let t of["body","top","sp"])n[t].userData.keep=1;return n}),Gp=null;function Jp(n){let t=[],e=y1();Gp??=(()=>{let o=Re(ci({vertexColors:!0,roughness:.2}),{n:"glaze",amp:.7,sc:.12,cav:.2,tri:1}),a=new Vn({vertexColors:!0,roughness:.3,emissive:"#ffffff",emissiveIntensity:0});a.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.75;")};let l=Re(Vs({vertexColors:!0,roughness:.9}),{n:"sponge",amp:1.3,sc:.2,cav:.85,tri:1}),c=Re(ci({vertexColors:!0,roughness:.45,clearcoat:.35,clearcoatRoughness:.3}),{n:"frost",amp:.8,sc:.1,cav:.6,tri:1}),h=Re(ci({vertexColors:!0,roughness:.5,clearcoat:.4,clearcoatRoughness:.28}),{n:"frost",amp:.75,sc:.13,cav:.55,tri:1});return{B:l,I:c,C:h,G:o,N:a}})();let i=[];for(let o=Xi;o<gn+30;o+=2)i.push(ht(o));let s=new Mn({color:lt("#fff3a8").multiplyScalar(2.2)}),r=new so(.5);for(let o=6;o<gn+34;o+=4.6)for(let a of[-1,1])for(let l=0;l<12;l++){let c=3.4+he()*3,h=Zt+c+1.2+he()*7+(l>6?4:0),u=Wn(o,gn+26),f=ht(u,a*h);if(f.y=Pe(u)-5,i.some(_=>hc(_.x-f.x,_.z-f.z)<c*1.12+Zt+1.1)||go.some(_=>{let I=ht(_[0],_[1]);return hc(I.x-f.x,I.z-f.z)<c+_[2]})||t.some(_=>hc(_.position.x-f.x,_.position.z-f.z)<(_.R+c)*.78))continue;let d=vn(u),m=Li[d],v=e.filter(_=>_.rg==m),g=v[mo(he()*v.length)],p=new Ee,x=Gp;p.add(new Ae(g.body,x[g.bm]),new Ae(g.top,x[g.cm])),m!=3&&p.add(new Ae(g.sp,Gt.gloss));for(let _ of p.children)_.receiveShadow=!0;p.position.copy(f),p.R=c,p.sy=c*(.95+he()*.5),p.scale.set(c,p.sy,c),p.rotation.y=he()*6,p.w=0,p.s=u,Xn[d].add(p),t.push(p);let y=new Ae(r,s);y.scale.setScalar(.9/c),y.scale.y=.9/p.sy,y.position.y=2.12,y.scale.multiplyScalar(1),p.add(y),p.star=y;break}return t}function Kp(n){let t=[],e=o=>t[o]??=(()=>{let a="sky"+(o||""),l=wa.load("a/"+a+".jpg");return l.colorSpace=xn,l.wrapS=ea,l})();e(0);let i=wa.load("a/t_lava.webp");i.wrapS=i.wrapT=Ls;let s=new qe({depthWrite:!1,depthTest:!1,uniforms:{t:{value:t[0]},t2:{value:t[0]},mx:{value:0},hz:{value:new A(.5,.2,.74)},lo:{value:new A(.2,.07,.44)},hc:{value:new A(.66,.28,.7)},sk:{value:new A(.74,.5,.34)},n:{value:i},uT:Ta,iv:{value:hf()},cp:{value:new A},fl:{value:0},zm:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform sampler2D t,t2,n;uniform float uT,fl,mx;uniform vec3 hz,lo,hc;uniform vec3 sk;uniform float zm;uniform mat4 iv;uniform vec3 cp;varying vec2 p;
  void main(){vec4 a=iv*vec4(p,1.,1.);vec3 d=normalize(a.xyz/a.w-cp);float az=atan(d.x,-d.z),el=asin(d.y);vec2 su=vec2(az*mix(1.55,2.5,zm)+.5,clamp(sk.z+(el+.2*zm)*mix(1.3,2.3,zm),.004,3.));if(su.y>.84)su.y=.84+.15*(1.-exp((.84-su.y)/.3));vec3 c=mix(texture2D(t,su).rgb,texture2D(t2,su).rgb,mx);
  
  // kayan y\u0131ld\u0131z par\u0131lt\u0131s\u0131
  vec2 g=vec2(az*26.,el*30.);vec2 id=floor(g);float r=fract(sin(dot(id,vec2(41.3,289.1)))*43758.5);float s=smoothstep(.16,0.,length(fract(g)-.5))*step(.86,r)*(.5+.5*sin(uT*3.+r*90.));c+=vec3(1.,.9,1.)*s*smoothstep(.2,.45,el)*1.6;
  float y=-d.y;if(y>-.06){float k=(cp.y+14.)/max(y,.03);vec2 w=cp.xz+d.xz*k;vec2 u=w*.0016;float q=texture2D(n,u).r*.7+texture2D(n,u*2.3+.3).g*.3;vec3 cl=mix(lo,hc,smoothstep(.3,.75,q)*.7);cl=mix(hz,cl,smoothstep(.03,.3,y));c=mix(c,cl,smoothstep(mix(-.06,.15,zm),mix(.02,.24,zm),y));}
  c+=fl*vec3(.35,.25,.5);c=mix(c,c*c*1.15,sk.y);gl_FragColor=vec4(c*sk.x,1.);}`}),r=new Ae(new gi(2,2),s);return r.frustumCulled=!1,r.renderOrder=-10,n.add(r),s.userData.ts=e,s}function Qp(n,t=0){let e=new io;e.background=lt(bn[t].fog).lerp(lt("#43269c"),.25);let i=(a,l,c,h,u,f,d)=>{let m=new Ae(new gi(f,d),new Mn({color:lt(a).multiplyScalar(l),side:2}));m.position.set(c,h,u),m.lookAt(0,0,0),e.add(m)};i("#ffffff",9,-6,9,4,5,3),i("#ffd0f0",5,8,5,-5,3,6),i("#a8e6ff",5,-9,3,-6,2,6),i("#ffb0e0",2,0,-8,0,20,20),i("#fff0c0",7,3,9,-7,2,2);let s=new Ie(1,10,8);for(let a=0;a<90;a++){let l=a%3,c=a*.37+l,h=[.12,.34,.62][l],u=new Ae(s,new Mn({color:lt(bn[l].bulb[a%6]).lerp(lt("#fff"),.35).multiplyScalar(7)}));u.position.set(hi(c)*hi(h)*9,Ye(h)*9,Ye(c)*hi(h)*9),u.scale.setScalar(.2),e.add(u)}i("#"+lt(bn[t].lo).multiplyScalar(.5).getHexString(),1,0,-9,0,40,40);let r=new no(n),o=r.fromScene(e,.03).texture;return r.dispose(),o}function jp(n){let t=Math.round((gn+50)*.72),e=[];for(let c=0;c<t;c++){let h=Xi-4+c*(gn+46-Xi)/t+he()*3,u=he()<.5?-1:1,f=u*(Zt+3+he()**1.4*34),d=ht(Wn(h,gn+30),f);d.z-=ui(0,h-gn-30),d.y=Pe(Wn(h,gn+10))-7-he()*3.5,e.push([d,11+he()*11,mo(he()*4),h])}e.sort((c,h)=>h[3]-c[3]);let i=new Kl;i.index=new gi(1,1).index,i.setAttribute("position",new gi(1,1).attributes.position),i.instanceCount=t;let s=new Float32Array(t*4),r=new Float32Array(t*2);e.forEach(([c,h,u],f)=>{s.set([c.x,c.y,c.z,h],f*4),r.set([u,he()],f*2)}),i.setAttribute("a",new Fs(s,4)),i.setAttribute("b",new Fs(r,2));let o=wa.load("a/clouds.webp");o.colorSpace=xn;let a=new qe({transparent:!0,depthWrite:!1,uniforms:{t:{value:o},uT:Ta,lo:{value:new A(.2,.07,.5)},hc:{value:new A(1,.5,.82)},hz:{value:new A(.24,.1,.5)}},vertexShader:"attribute vec4 a;attribute vec2 b;uniform float uT;varying vec2 u;varying float y,d;void main(){vec3 c=a.xyz+vec3(sin(uT*.12+b.y*20.)*1.4,sin(uT*.3+b.y*9.)*.3,0.);vec4 q=viewMatrix*vec4(c,1.);q.xy+=position.xy*a.w*vec2(b.y>.5?1.:-1.,.62);d=-q.z;y=position.y+.5;vec2 k=vec2(mod(b.x,2.),floor(b.x/2.));u=(k+vec2(position.x+.5,1.-y))*vec2(.5,.5);u.y=1.-u.y;gl_Position=projectionMatrix*q;}",fragmentShader:"uniform sampler2D t;uniform vec3 lo,hc,hz;varying vec2 u;varying float y,d;void main(){vec4 c=texture2D(t,u);float l=dot(c.rgb,vec3(.33));vec3 k=mix(lo,hc,smoothstep(.25,.95,l*(.55+.5*y)));k=mix(k,hz,smoothstep(40.,125.,d)*.8);gl_FragColor=vec4(k,c.a*.93*smoothstep(3.,11.,d));}"}),l=new Ae(i,a);return l.frustumCulled=!1,l.renderOrder=-5,xi.add(l),a}function tm(n,t){let e=Ui(64,64,(r,o)=>{let a=r.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(20,0,40,.9)"),a.addColorStop(.45,"rgba(20,0,40,.6)"),a.addColorStop(1,"rgba(20,0,40,0)"),r.fillStyle=a,r.fillRect(0,0,o,o)}),i=new Wi(new gi(2,2).rotateX(-jn/2),new Mn({map:e,transparent:!0,depthWrite:!1,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),t);i.frustumCulled=!1,i.renderOrder=1;let s=new ln;xi.add(i),i.set=(r,o,a,l,c=1)=>{ht(o,a,.13,s.position),s.rotation.set(Math.atan(xo(o)),-yi(o),0,"YXZ"),s.scale.setScalar(ui(.001,l*c)),s.updateMatrix(),i.setMatrixAt(r,s.matrix)};for(let r=0;r<t;r++)i.set(r,0,0,0);return i}var{sin:it,cos:$t,PI:ut,abs:Vt,min:Jt,max:Pt,hypot:Fn,floor:En,exp:_n,random:Wt,atan2:ji,sign:Rc}=Math,_t=n=>document.getElementById(n),xt=(n=0,t=0,e=0)=>new A(n,t,e),Ue=(n,t,e)=>Jt(e,Pt(t,n)),qn=(n,t,e)=>n+(t-n)*e,di=new Ul({canvas:_t("gl"),powerPreference:"high-performance"});di.toneMapping=ma;di.toneMappingExposure=1.12;di.shadowMap.enabled=!0;di.shadowMap.type=Xu;var Oe=new io,Bn=new Pn(62,1,.3,260),M1=[],gm=n=>M1[n]??=Qp(di,n);Oe.environment=gm(0);Oe.environmentIntensity=.62;Oe.fog=new Nl("#6a2bb0",38,120);var Ca=new Zl("#a595ff","#d0409c",.5);Oe.add(Ca);var ei=new Jl("#ffdcc8",2.1);ei.castShadow=!0;ei.shadow.mapSize.set(2048,2048);Object.assign(ei.shadow.camera,{left:-14,right:14,top:19,bottom:-13,near:1,far:60});ei.shadow.radius=5;ei.shadow.bias=-5e-4;ei.shadow.normalBias=.05;Oe.add(ei,ei.target);var gc=new pa("#ffe9b0",5,8,1.6),vr=[0,1].map(()=>{let n=new pa("#fff",0,13,1.5);return Oe.add(n),n});Oe.add(gc);var fi=Kp(Oe),Mc,Un=0,Mr=-1,La={},gf=n=>{let t=lt(n);return new A(t.r,t.g,t.b)};function Do(n,t){let e=Li[n],i=bn[e],s=fi.userData.ts;fi.uniforms.t.value=s(t?e:Un),fi.uniforms.t2.value=s(e),fi.uniforms.mx.value=t?1:0,fi.uniforms.zm.value=i.z??1,Un=e,Mr=n,Oe.environment=gm(e),La.k=i,La.now=t,Xn.forEach((r,o)=>r.visible=o==n),SFX.world(e)}var pc=new Ht;function S1(n){let t=La.k;if(!t)return;let e=La.now?1:1-_n(-n*5),i=Bt.dark||0;La.now=0,fi.uniforms.mx.value=Jt(1,fi.uniforms.mx.value+n*2.2),Oe.fog.color.lerp(pc.set(t.fog),e),Ca.color.lerp(pc.set(t.hs),e),Ca.groundColor.lerp(pc.set(t.hg),e),Ca.intensity=qn(Ca.intensity,t.hi*(t.bo??1.45)*(1-.5*i),e),ei.color.lerp(pc.set(t.sun),e),ei.intensity=qn(ei.intensity,t.si*1.12*(1-.5*i),e),Oe.environmentIntensity=qn(Oe.environmentIntensity,t.env*1.15*(1-.38*i),e);let s=fi.uniforms,r=gf(t.fog),o=gf(t.lo),a=gf(t.hc);if(s.hz.value.lerp(r,e),s.lo.value.lerp(o,e),s.hc.value.lerp(a,e),s.sk.value.lerp(new A(t.sky*(1-.3*i),t.ct,t.of),e),Mc){let l=Mc.uniforms;l.hz.value.lerp(r,e),l.lo.value.lerp(o,e),l.hc.value.lerp(a,e)}}var De=.7,pt=0,Le="home",Qe=0,Bi=3,$i=0,Sc=0,Fa=0,Ki=1,rn=0,bc=0,Mi=3,Sr=0,wf=0,Ys=[],b1=0,ys=1,bi=0,wo=[],Cc=0,qs=0,nn=[],vm=[],le={ev:0,letters:0,lamps:0,strikes:0,grp:0},F={s:-4,v:0,y:0,vy:0,vs:0,vv:0,m:"wait",t:0},E1=xt(),Ze=[],wn=[],br=[],_s=[],On=[],Tf=[],Uf=[],Bo=900,_m=new Float32Array(Bo*3),vc=new Float32Array(Bo*3),Ia=new Float32Array(Bo*3),Ic=Array.from({length:Bo},()=>({l:0})),Ec=0,xr=new Fe;xr.setAttribute("position",new Ne(_m,3));xr.setAttribute("color",new Ne(vc,3));xr.setAttribute("a",new Ne(Ia,3));var xm=new qe({transparent:!0,depthWrite:!1,blending:fs,uniforms:{h:{value:800}},vertexShader:"attribute vec3 a,color;uniform float h;varying vec3 c;varying vec2 k;void main(){c=color;k=a.yz;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=a.x*h/max(.1,-q.z);}",fragmentShader:"varying vec3 c;varying vec2 k;void main(){vec2 p=gl_PointCoord*2.-1.;float s=sin(k.y),o=cos(k.y);p=mat2(o,-s,s,o)*p;float d=length(p),r;if(k.x<.5)r=exp(-d*d*5.)+.5*smoothstep(.3,.0,d);else if(k.x<1.5){float st=max(0.,1.-abs(p.x)*7.-abs(p.y)*.9)+max(0.,1.-abs(p.y)*7.-abs(p.x)*.9);r=st+exp(-d*d*9.);}else{r=step(abs(p.x),.62)*step(abs(p.y),.34);}if(d>1.||r<.01)discard;gl_FragColor=vec4(c*r,1.);}"}),Nf=new Fl(xr,xm);Nf.frustumCulled=!1;Nf.renderOrder=5;Oe.add(Nf);function Er(n,t,e={}){let i=Ec=(Ec+1)%Bo,s=Ic[i],r=e.sp??5;s.l=s.L=(e.l??.7)*(.6+Wt()*.7),s.g=e.g??9,s.sz=(e.sz??.42)*(.6+Wt()*.8),s.k=e.k??(Wt()<.35?1:0),s.r=Wt()*6,s.w=(Wt()-.5)*8;let o=Wt()*2*ut,a=Wt()*2-1,l=Math.sqrt(1-a*a);s.v=xt($t(o)*l*r,Vt(a)*r*(e.up??1)+(e.vy??0),it(o)*l*r).multiplyScalar(.4+Wt()*.8),s.p=n.clone(),s.c=t}var Ve=(n,t,e,i)=>{for(let s=0;s<e;s++)Er(n,Array.isArray(t)?t[En(Wt()*t.length)]:t,i)};function w1(n){for(let t=0;t<Bo;t++){let e=Ic[t];if(e.l>0){e.l-=n,e.v.y-=e.g*n,e.v.multiplyScalar(1-1.2*n),e.p.addScaledVector(e.v,n),e.r+=e.w*n;let i=Ue(e.l/e.L,0,1),s=(e.k==2?1.1:1.7)*Jt(1,i*2.2);e.p.toArray(_m,t*3),vc[t*3]=e.c.r*s,vc[t*3+1]=e.c.g*s,vc[t*3+2]=e.c.b*s,Ia[t*3]=e.sz*(.5+.5*i),Ia[t*3+1]=e.k,Ia[t*3+2]=e.r}else Ia[t*3]=0}xr.attributes.position.needsUpdate=xr.attributes.color.needsUpdate=xr.attributes.a.needsUpdate=!0}var Ei=(n,t,e=60)=>{let i=vr[0].intensity<vr[1].intensity?vr[0]:vr[1];i.position.copy(n).y+=1.4,i.color.copy(t),i.intensity=e*.15},zn=(n,t,e=1,i=26)=>{_s.push({s:n,c:t,k:e,sp:i,t:0}),_s.length>9&&_s.shift()},Ff=[];for(let n=0;n<10;n++){let t=document.createElement("b");t.className="pop",_t("pops").append(t),Ff.push({e:t,t:0})}var em=0,Mo=xt(),nm=0;function T1(n,t,e){if(pt-nm<(e?.12:.26))return;nm=pt;let i=Ff[em=(em+1)%10];Mo.copy(n).project(Bn),!(Mo.z>1)&&(i.e.textContent=t,i.e.style.cssText=`left:${Ue(Mo.x*.5+.5,.16,.84)*100}%;top:${Ue(.5-Mo.y*.5,.14,.8)*100}%;font-size:${e?34:22}px`,i.e.classList.remove("go"),i.e.offsetWidth,i.e.classList.add("go"),Object.assign(i,{at:pt,tx:t,u:Ue(Mo.x*.5+.5,.16,.84),v:Ue(.5-Mo.y*.5,.14,.8),z:e?34:22}))}function A1(n,t,e){$i=Sc>0?$i+1:1,Sc=1.9;let i=Jt(3,1+En($i/8));return Qe+=n*i,b1++,t&&T1(t,"+"+Ms(n*i),e),$i}var Co=null,Io=null;function dn(n,t){Co={t:n,at:pt,sm:t=="sm"};let e=_t("big");e.innerHTML=[...n].map((i,s)=>`<i style="--c:${["#ff4fa0","#ff9a1f","#ffc81f","#3cc44a","#2f9df5","#9a4df0","#ff3f7f"][s%7]};--r:${s%2?5:-5}deg;--d:${s*.035}s">${i==" "?"&nbsp;":i}</i>`).join(""),e.className="",e.offsetWidth,e.className="go "+(t||"")}var R1=async n=>{let t=Uint8Array.from(atob((await(await fetch(n)).json()).b),h=>h.charCodeAt(0)).buffer,[e,i]=new Uint32Array(t,0,2),s=new Int16Array(t,8,e*3),r=8+e*6,o=new Int8Array(t,r,e*3);r+=e*3,r+=(4-e*9%4)%4;let a=new Float32Array(t.slice(r,r+e*4)),l=new Uint16Array(t.slice(r+e*4,r+e*4+i*2)),c=new Fe;return c.setAttribute("position",new Ne(Float32Array.from(s,h=>h/16e3),3)),c.setAttribute("normal",new Ne(Float32Array.from(o,h=>h/127),3)),c.setAttribute("color",new Ne(Float32Array.from({length:e*3},(h,u)=>a[En(u/3)]),3)),c.setIndex(new Ne(l,1)),c},[Af,ym]=await Promise.all(["a/bear.json","a/bearlo.json"].map(R1)),Oo=()=>Re(new Be({vertexColors:!0,roughness:.22,clearcoat:1,clearcoatRoughness:.05}),{n:"glaze",amp:.35,sc:.22,cav:0,tri:1,gum:1}),Mm=180,gs=new Wi(ym,Oo(),Mm);gs.castShadow=!0;gs.frustumCulled=!1;Oe.add(gs);var Bf=["#ff1f45","#25d63c","#ffb800","#9430ff","#ff6a10","#18b4ff"].map(lt),xe=new ln,C1=lt("#ffc400").multiplyScalar(1.5);function wr(n,t,e={}){let i={i:On.length,s:n,v:t,h:e.h??0,y:e.y??ut,sc:e.sc??1.25,st:e.ride?"ride":"up",vs:0,vv:0,vh:0,q:new Je,w:xt(),t:0,g:e.g,ph:Wt()*6,m:null};return i.c=e.gold?C1:Bf[e.c??i.i%6],i.gold=e.gold,i.mv=e.mv,On.push(i),i}function im(n,t,e,i=1){if(n.st!="up")return;n.st="fly",n.t=0,n.vs=t*(.55+Wt()*.5)+2,n.vv=e+(Wt()-.5)*7,n.vh=(6+Wt()*6)*i,n.w.set(Wt()-.5,Wt()-.5,Wt()-.5).multiplyScalar(16),n.q.setFromEuler(new Jn(0,n.y-yi(n.s),0));let s=ht(n.s,n.v,n.h+1),r=n.c;if(Ve(s,[r,lt("#fff3b0")],12,{sp:6,l:.8}),n.gold){le.gold=1,Ua(15e4,"GOLDEN BEAR");return}Fa++;let o=n.g!=null?Ys[n.g]:0;if(SFX.bear(o),we(5e3+o*1e3,s),n.g!=null){let a=n.g;++Ys[a]==On.filter(l=>l.g==a).length&&setTimeout(()=>{if(Le!="play")return;let l=ht(n.s,0,3);Ys[a]==10?(le.strikes++,SFX.strike(),Ua(1e5,"STRIKE"),km()):(dn("SWEET!"),SFX.gate(),we(25e3,l,1)),Ve(l,Ke,60,{sp:13,l:1.6,k:2,g:10,sz:.5})},130)}}function I1(n){let t=0;for(let e of On)if(!(!e.fin&&vn(e.s0??e.s)!=Mr||e.st=="off"||t>=Mm)){if(e.mv&&e.st=="up"&&(e.v=e.o[1]+it(pt*e.mv[1]+e.s0)*e.mv[0]),e.st=="up"){let i=Vt(it(pt*3.4+e.ph*.4));xe.position.copy(ht(e.s,e.v,e.h+i*.12)),xe.rotation.set(0,e.y-yi(e.s)+it(pt*1.7+e.ph)*.18,0),xe.scale.set(e.sc*(1.04-i*.07),e.sc*(.93+i*.1),e.sc*(1.04-i*.07)),xe.updateMatrix()}else if(e.st=="fly"){e.t+=n,e.vh-=20*n,e.s+=e.vs*n,e.v+=e.vv*n,e.h+=e.vh*n;let i=e.w.length();e.q.premultiply(new Je().setFromAxisAngle(xt().copy(e.w).normalize(),i*n)),e.h<.25&&e.vh<0&&Vt(e.v)<Zt&&(e.vh*=-.5,e.h=.25,e.vs*=.7,e.vv*=.7,e.w.multiplyScalar(.7));let s=Ue((2.4-e.t)*2.5,0,1);!s&&e.st=="fly"&&(e.st="off",Ve(ht(e.s,e.v,e.h+.5),e.c,6,{sp:3})),xe.position.copy(ht(e.s,e.v,e.h+.7)),xe.quaternion.copy(e.q),xe.scale.setScalar(e.sc*s),xe.updateMatrix(),xe.matrix.multiply(new re().makeTranslation(0,-.7,0))}else if(e.st=="ride"&&e.m)xe.matrix.copy(e.m);else continue;gs.setMatrixAt(t,xe.matrix),gs.setColorAt(t++,e.c)}gs.count=t,gs.instanceMatrix.needsUpdate=!0,gs.instanceColor&&(gs.instanceColor.needsUpdate=!0)}var Ba=n=>{for(let t of Uf)Vt(t.s-F.s)<50&&(t.w=Pt(t.w,n))};function Pc(n){SFX.firework();let t=Ke[En(Wt()*6)];setTimeout(()=>{Ve(n,[t,lt("#ffffff"),t],70,{sp:15,l:1.5,g:5,sz:.75,up:1});for(let e=0;e<36;e++){let i=e/36*2*ut;Er(n,t,{sp:0,l:1.2,g:4,sz:.7}),Ic[Ec].v.set($t(i)*11,it(i)*11,0)}Ei(n,t,120)},350)}var Qi=(n,t=1,e={})=>new Mn({color:lt(n).multiplyScalar(t),...e}),Da=(n,t={})=>Re(new Be({vertexColors:!0,roughness:.25,clearcoat:1,clearcoatRoughness:.06,emissive:n,emissiveIntensity:.15,...t}),{n:"glaze",amp:.5,sc:.3,cav:.1,tri:1}),Lc=(n,t,e,i,s)=>{let r=Zp(n,t,e),o=new Ee;return s&&(r.dough.rotateX(ut/2),r.glaze.rotateX(ut/2)),o.add(et(r.dough,Gt.dough),et(r.glaze,i)),o},Of=[],on=(n,t,e=0,i=0)=>{let s=new Ee;return Vt(t)<9&&Of.push([s,n]),s.position.copy(ht(n,t,e)),s.rotation.y=-yi(n)+i,Xn[vn(n)].add(s),s},et=(n,t,e=!0)=>{let i=new Ae(n,t);return i.castShadow=e,i.receiveShadow=!0,i};function Tn(n,t,e=.13){let i=new Wi(new Ie(e,10,8),new Mn,n);i.frustumCulled=!1;for(let s=0;s<n;s++)xe.position.copy(t(s/n,s)),xe.rotation.set(0,0,0),xe.scale.setScalar(1),xe.updateMatrix(),i.setMatrixAt(s,xe.matrix),i.setColorAt(s,Ke[s%6]);return i.userData.n=n,i}var Rf=new Ht;function An(n,t,e=1,i=6){let s=n.userData.n;for(let r=0;r<s;r++){let o=((r-pt*t)%i+i)%i/i;Rf.copy(Ke[En(r/2)%6]).multiplyScalar((.25+2.3*o*o)*e),n.setColorAt(r,Rf)}n.instanceColor.needsUpdate=!0}var Sm=(...n)=>n.forEach(t=>t.userData.keep=1),bm=new Dn(1,.07,6,40).rotateX(ut/2);Sm(bm,Af,ym);function Tr(n,t,e){let i=n.s-t.s,s=n.v-t.v,r=Fn(i,s)||1;i/=r,s/=r;let o=n.vs*i+n.vv*s;o<0&&(n.vs-=1.7*o*i,n.vv-=1.7*o*s);let a=n.vs*i+n.vv*s;return a<e&&(n.vs+=(e-a)*i,n.vv+=(e-a)*s),n.s=t.s+i*(t.r+De+.02),n.v=t.v+s*(t.r+De+.02),n.vs<-5&&(n.vs=-5),Vt(n.vv)>11&&(n.vv=11*Rc(n.vv)),[i,s]}var vf=(n,t)=>{let e=new ve(n,n,t,96,1),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=ji(i.getZ(s),i.getX(s)),o=Fn(i.getX(s),i.getZ(s))>n*.9?1+.035*(s%2?1:-1):1;i.setX(s,i.getX(s)*o),i.setZ(s,i.getZ(s)*o)}return e.computeVertexNormals(),e},_f=Re(new Vn({vertexColors:!0,roughness:.7}),{n:"sponge",amp:.7,sc:.5,cav:.7,tri:1}),Em=n=>Re(new Be({vertexColors:!0,roughness:.55,clearcoat:.3,clearcoatRoughness:.3,emissive:n,emissiveIntensity:.1}),{n:"frost",amp:1.5,sc:.55,cav:.75,tri:1}),P1=new Be({color:"#1a0c4a",roughness:.25,clearcoat:1});function L1(n,t,e,i){if(n==0)return Lc(t,.78*e,.38*e,i);let s=new Ee;if(n==5){let r=et(Ct(vf(1.18*e,.42),"#e8ecf4"),new Be({color:t,metalness:.75,roughness:.28,clearcoat:1})),o=et(Ct(new ve(1*e,1.08*e,.2,40).translate(0,.3,0),t),i),a=et(Ct(new Dn(.66*e,.08,8,36).rotateX(ut/2).translate(0,.42,0),"#ffffff"),i);return s.add(r,o,a),s}if(n==6){let r=new Ie(1.1*e,44,22),o=r.attributes.position;for(let l=0;l<o.count;l++){let c=ji(o.getZ(l),o.getX(l)),h=1+.13*Vt($t(c*3));o.setXYZ(l,o.getX(l)*h,Pt(-.3,o.getY(l))*.72,o.getZ(l)*h)}r.computeVertexNormals();let a=Oo();return s.add(et(Ct(r,t),a)),i.userData.jm=a,a.emissive=lt(t),s}if(n==7)return s.add(et(Ct(new Ie(1.08*e,36,26),t),i),et(Ct(new Dn(1.02*e,.16,10,40).rotateX(ut/2).translate(0,-.35,0),"#fff"),Gt.gloss)),s;if(n==1||n==4){let r=n==1?["#4a2413","#56290f"]:["#c98a48","#dfa25a"],o=et(Ct(vf(1.12*e,.24),r[0]),_f),a=et(Ct(vf(1.12*e,.24),r[1]),_f),l=et(Ct(new ve(1*e,1*e,.26,40),"#fff3e2"),Gt.marsh);o.position.y=-.2,a.position.y=.26,l.position.y=.03;let c=et(Ct(new Dn(.72*e,.07,8,40).rotateX(ut/2).translate(0,.39,0),t),i);s.add(o,a,l,c);for(let h=0;h<10;h++){let u=h*ut/5,f=et(Ct(new Ie(.09,10,8),r[1]),_f,!1);f.position.set($t(u)*.93*e,.38,it(u)*.93*e),s.add(f)}}if(n==2){let r=new Ie(1.02*e,40,26),o=r.attributes.position;for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getY(c),f=o.getZ(c),d=ji(f,h),m=1+.03*it(d*5+u*6)+.025*it(d*9-u*9)+(u<-.1?.12*(1+.5*it(d*8)):0);o.setXYZ(c,h*m,Pt(u,-.32)*.95,f*m)}r.computeVertexNormals();let a=et(Ct(r,t),Em(lt(t)));a.position.y=.02,i.userData.sc=a.material;let l=[];for(let c=0;c<26;c++){let h=Wt()*6.3,u=.35+Wt()*1.1,f=xt($t(h)*$t(u),it(u),it(h)*$t(u));l.push(Ct(new fr(.045,.15,1,5),Ke[c%6]).applyMatrix4(new re().compose(f.clone().multiplyScalar(1.03*e),new Je().setFromUnitVectors(xt(1,0,0),f.clone().cross(xt(0,1,0)).normalize()),xt(1,1,1))))}s.add(a,et(Hs(l),Gt.gloss,!1))}if(n==3){let r=et(new ve(.95*e,1.1*e,.7,40),P1);r.position.y=-.1,s.add(r);for(let[o,a]of[[-.38,1.12],[-.1,1.06],[.18,.98]])s.add(et(Ct(new Dn(a*e,.085,8,44).rotateX(ut/2).translate(0,o,0),t),i,!1));s.add(et(Ct(new Dn(.6*e,.06,8,36).rotateX(ut/2).translate(0,.26,0),"#fff"),i,!1))}return s}function D1(n,t,e,i=1){let s=lt(e),r=on(n,t),o=Da(s),a=cn(n)==2?et(Ct(new ve(1*i,.72*i,.85,28),"#fff"),Gt.waf):et(Ct(dc(.72*i,.55),cn(n)==3?"#4a2aa0":"#fff2f8"),Gt.marsh),l=cn(n),c=L1(l,e,i,o),h=et(new Ie(.34*i,16,12),Qi(e,1),!1),u=[0,1].map(()=>{let m=et(bm,Qi(e,2,{transparent:!0,opacity:0,depthWrite:!1,blending:fs}),!1);return m.position.y=.1,r.add(m),m}),f=et(new aa(1.75*i,36).rotateX(-ut/2),Qi(e,.5,{transparent:!0,opacity:.25,depthWrite:!1,blending:fs}),!1);f.position.y=.07,f.receiveShadow=!1,c.position.y=.82,h.position.y=cn(n)==2?1.98:cn(n)==7?1.95:cn(n)==6?1.66:1.06,h.visible=cn(n)!=7,cn(n)==2&&(a.position.y=.42,c.position.y=1,h.scale.setScalar(.8)),r.add(a,c,h,f);let d={s:n,v:t,r:1.12*i,h:1.5,l:0,on:0,t:9,lamp:1,hit(m){let[v,g]=m?[0,0]:Tr(F,d,10.5);d.l=1,d.t=0;let p=ht(n+v,t+g,1);d.on||(d.on=1,le.lamps++,we(2500,p)),SFX.bumper(we(le.ev>40?3e3:1e3,p)-1),Ve(p,[s,lt("#fff6c8")],22,{sp:9}),Ei(p,s,70),zn(n,s,1.6),rn=Pt(rn,.18),Ba(.25)},up(m){d.t+=m,d.l=Pt(0,d.l-m*2.4);let v=d.on?.5:.12,g=.5+.5*it(pt*5+n);o.emissiveIntensity=(v+.18*g+d.l*2.2)*(cn(n)==3?2.2:1),o.userData.jm&&(o.userData.jm.emissiveIntensity=.05+d.on*.2+d.l*1.4),o.userData.sc&&(o.userData.sc.emissiveIntensity=.08+d.on*.12+d.l*1.3),h.material.color.copy(s).multiplyScalar(.9+g*.8+d.on+d.l*4);let p=1+.35*_n(-d.t*5)*it(d.t*34);c.scale.set(p,2-p,p),h.scale.setScalar(1+d.l*.5),f.material.opacity=.14+.16*d.on*(.6+.4*g)+d.l*.7,u.forEach((x,y)=>{let _=d.t*1.9-y*.28;x.visible=_>0&&_<1,x.visible&&(x.scale.setScalar((1.1+_*2.6)*i),x.material.opacity=1-_)})}};return wn.push(d),Ze.push(d),d}function Ra(n,t,e){let i=lt(e),s=on(n,t),r=Oo(),o=[[0,0],[1,0],[1.05,.1],[.97,.34],[.86,.66],[.72,.84],[.48,.9],[0,.9]].map(u=>new J(...u)),a=new Kn(o,70),l=a.attributes.position;for(let u=0;u<l.count;u++){let f=ji(l.getZ(u),l.getX(u)),d=1+.07*Vt($t(f*7));l.setX(u,l.getX(u)*d),l.setZ(u,l.getZ(u)*d)}a.computeVertexNormals();let c=et(Ct(a,e),r);s.add(c);let h={s:n,v:t,r:.95,h:.8,t:9,hit(){h.t=0,F.vy=Pt(F.vy,0)+12,F.jmp=1,F.y+=.1,F.vs=Pt(F.vs,9);let u=ht(n,t,1);SFX.jelly(),we(1500,u),Ve(u,[i,lt("#ffffff")],20,{sp:7,vy:3}),Ei(u,i,60),zn(n,i,1)},up(u){h.t+=u;let f=.45*_n(-h.t*3)*$t(h.t*22)*(h.t<8?1:0),d=.03*it(pt*4+n);c.scale.set(1.15+f*.6+d,1.15-f-d,1.15+f*.6+d)}};wn.push(h),Ze.push(h)}function So(n,t){let e=on(n,t*(Zt-.45)),i=t<0?"#25d63c":"#ff6a10",s=lt(i),r=[xt(0,.45,-1.8),xt(0,.45,1.8),xt(-t*1.25,.45,0)],o=Oo(),a=et(Ct(Di([...r],.24,.3,10,!0),i),o),l=et(Ct(new ve(1.1,1.1,.4,3).scale(.62,1,1.35),"#ffffff"),Gt.waf);l.position.set(-t*.42,.25,0),l.rotation.y=t<0?0:ut,e.add(a,l);let c=[n-1.8,t*(Zt-.45)],h=[n,t*(Zt-1.7)],u=[n+1.8,t*(Zt-.45)],f={s:n,v:t*(Zt-1),r:.26,h:1.3,l:0,seg:[[c,h],[h,u]],sh:[n,t*(Zt-.9),1.3],hit(){Tr(F,f,10),F.vs=Pt(F.vs,2.5),f.l=1;let d=ht(n,t*(Zt-1.4),.8);SFX.kicker(we(1170,d)-1),Ve(d,s,18,{sp:8}),Ei(d,s,60),zn(n,s,1.4)},up(d){f.l=Pt(0,f.l-d*3),e.scale.setScalar(1+f.l*.25),o.emissive.copy(s),o.emissiveIntensity=f.l*1.6+.1+.1*it(pt*6+n)}};wn.push(f),Ze.push(f)}function U1(n,t){for(let e=0;e<t;e++){let i=n+e*1.02,s=mf[e%6],r=on(i,_o(i)*.6,.1),o=Da(s),a=et(Ct(new ho(5.4,.34,.93,3,.12),s),o,!1);r.add(a);let l=0;br.push({s:i,v:_o(i)*.6,w:3,h:.5,f(){l=1,SFX.key(e);let c=ht(i,F.v,.5);we(250,e%3==1?c:null),Ve(c,s,7,{sp:4,vy:2}),Ei(c,s,35),zn(i,s,.7)}}),Ze.push({up(c){l=Pt(0,l-c*1.5),a.position.y=.05-.06*l,o.emissiveIntensity=.22+.12*it(pt*6-e*.8)+l*2.4}})}}function sm(n,t,e){let i,s=Ct(new ho(1.15,1.75,.32,2,.05).translate(0,.87,0),"#ffffff"),r=[];for(let l=0;l<e;l++){let c=on(n+l*.95,t+.25*it(l*.7));c.add(et(s,Gt.waf)),r.push(c)}let o=r.map(()=>1e9),a=0;r.forEach((l,c)=>{let h={s:n+c*.95,v:t+.25*it(c*.7),r:.42,h:1.6,nolamp:1,hit(){if(o[c]<1e9){a>o[c]+.1&&(h.cd=pt+9);return}for(let u=c;u<e&&o[u]>1e8;u++)o[u]=a+(u-c)*.075;Tr(F,h,2),SFX.clack()}};wn.push(h)}),Ze.push({up(l){a+=l,r.forEach((c,h)=>{if(o[h]>1e8||o[h]<0&&c.dn)return;a>=o[h]&&!c.dn&&(c.dn=1,SFX.domino(h),Ve(ht(n+h*.95,t,1.2),Ke[h%6],5,{sp:3}),Qe+=750,le.ev++);let u=Ue((a-o[h])*4.2,0,1);c.children[0].rotation.x=-1.22*u*u})},re(){r.forEach((l,c)=>{o[c]=1e9,l.dn=0,l.children[0].rotation.x=0})}})}function rm(n,t,e,i){let s=on(n,t,1.75),r=Da(lt(e)),o=Lc(e,1.75,.36,r,1),a=new la;for(let m=0;m<10;m++){let v=m%2?.55:1.2,g=m*ut/5+ut/2;a[m?"lineTo":"moveTo"]($t(g)*v,it(g)*v)}let l=et(Ct(new Wl(a,{depth:.14,bevelSize:.06,bevelThickness:.05,bevelSegments:2}).translate(0,0,-.07),"#ffd21f"),Da(lt("#ffc21f")));s.add(o,l);let c=Tn(20,m=>xt($t(m*2*ut)*2.22,it(m*2*ut)*2.22,0),.12);s.add(c);for(let m of[-1,1]){let v=et(Ct(dc(.5,.6),"#ffd0ea"),Gt.marsh);v.position.set(m*1.7,-1.85,0),s.add(v)}for(let m of[-1,1]){let v={s:n,v:t+m*2.05,r:.42,h:1.5,nolamp:1,hit(){Tr(F,v,3),SFX.rail(.7),we(110)}};wn.push(v)}let h=.6,u=0,f=0,d=0;br.push({s:n,v:t,w:1.6,h:3.3,f(){h=34,f=1,F.vs=Pt(F.vs,12);let m=ht(n,t,1.8);SFX.gate(),SFX.vox("y",{p:.6}),we(1e4,m,1),Ve(m,Ke,50,{sp:11,l:1}),Ei(m,lt("#ffe27a"),110),zn(n,lt("#ffe27a"),2.6,34),Ba(.6),i&&i()}}),Ze.push({up(m){h=Pt(.6,h*_n(-m*.85)),u+=h*m,l.rotation.x=u,h>2&&En(u/ut)!=d&&(d=En(u/ut),SFX.tick(Jt(1,h/16)),Qe+=500),f=Pt(0,f-m*.5),r.emissiveIntensity=.25+f*1.8,l.material.emissiveIntensity=.3+Jt(1.6,h*.07),An(c,6+h,.7+f)}})}function om([n,t,e],i=["#ff6cc0","#ffe27a","#b79bff"]){let s=on(n,t,0),r=e-2.5;s.position.y=Pe(n)+r;let o=new Ee;s.add(o);for(let g of[-.7,.7])o.add(et(Ct(new Dn(e,.17,10,64).translate(0,0,g),i[0]),Gt.gloss));let a=[];for(let g=0;g<8;g++)for(let p of[-.7,.7])a.push(Ct(new ve(.09,.09,e,6).translate(0,e/2,0).rotateZ(g*ut/4).translate(0,0,p),g%2?i[1]:i[2]));o.add(et(Hs(a),Gt.gloss));let l=et(new ve(1,1,1.9,32).rotateX(ut/2),new Vn({map:Aa("#ff3fa0","#ffffff"),roughness:.2}));o.add(l);let c=Tn(48,g=>xt($t(g*2*ut)*e,it(g*2*ut)*e,.95),.16),h=Tn(40,(g,p)=>{let x=p%5,y=En(p/5)*ut/4;return xt(-it(y)*e*(x+1)/6,$t(y)*e*(x+1)/6,.9)},.11);o.add(c,h);for(let g of[-1,1])s.add(et(Ct(Di([xt(g*e*.55,-r-4,-1.2),xt(0,0,-1.2)],.28,.5),"#fff"),Gt.cane));let u=[];for(let g=0;g<8;g++){let p=new Ee;p.add(et(Ct(new ve(.85,.6,.7,18,1,!1),Bf[g%6]),Gt.gloss),et(Ct(new Os(1,.55,18).translate(0,1.9,0),g%2?"#fff":"#ffd21f"),Gt.gloss)),s.add(p),u.push([p,wr(n,t,{ride:1,sc:.85})])}let f=.18,d=0,m=0,v={go(){f=2.6,m=1,SFX.ride(),we(3e3,ht(n,t*.5,4),1),Pc(ht(n+2,t,e*2))},up(g){f=Pt(.18,f*_n(-g*.33)),d-=f*g,m=Pt(0,m-g*.22),o.rotation.z=d;let p=Vt(n-F.s)<45;s.visible=p,u.forEach(([x,y],_)=>{let I=d+_*ut/4+ut/8;if(x.position.set($t(I)*e,it(I)*e-.9,0),x.rotation.z=it(pt*2+_)*.08+f*.1,!p){y.m=null;return}x.updateWorldMatrix(!0,!1),y.m=x.matrixWorld.clone().multiply(new re().compose(xt(0,.05,.1),new Je,xt(.85,.85,.85)))}),p&&(An(c,8+f*16,.8+m*1.2,8),An(h,-6-f*10,.7+m))}};return Ze.push(v),v}function am([n,t,e],i=["#ff4fa8","#ffffff"],s=0){let r=on(n,t,0);r.position.y=Pe(n)-4;let o=et(Ct(Di([xt(0,0,0),xt(0,5,0),xt(0,11,0)],.75,.3,20),"#fff"),Gt["cane"+s]);r.add(o);let a=new Ee;a.position.y=11,r.add(a),a.add(et(new Os(3.6,1.9,32).translate(0,.9,0),Re(new Be({map:Ui(256,8,(v,g,p)=>{for(let x=0;x<16;x++)v.fillStyle=i[x%2],v.fillRect(x*16,0,16,p)}),roughness:.5,clearcoat:.4}),{n:"frost",amp:.5,sc:.3,cav:.4,tri:1})));let l=Tn(32,v=>xt($t(v*2*ut)*3.6,-.05,it(v*2*ut)*3.6),.17);a.add(l);let c=et(new so(.8),Qi("#ffe27a",2),!1);c.position.y=2.6,a.add(c);let h=[];for(let v=0;v<7;v++){let g=new Ee;g.rotation.y=v/7*2*ut;let p=new Ee;p.position.x=3.4,g.add(p),p.add(et(Ct(new ve(.04,.04,4,5).translate(0,-2,0),"#fff"),Gt.gloss));let x=Lc(["#ff5fb0","#4fe6bd","#ffd633","#a06cff"][v%4],.62,.27,Gt.gloss);x.position.y=-4.1,p.add(x),a.add(g),h.push([p,wr(n,t,{ride:1,sc:.8})])}let u=.35,f=0,d=0,m={go(){u=4.2,f=1,SFX.ride(),we(3e3,ht(n,t*.5,4),1)},up(v){u=Pt(.35,u*_n(-v*.3)),d+=u*v,f=Pt(0,f-v*.22);let g=Vt(n-F.s)<45;r.visible=g,a.rotation.y=d,c.rotation.y=-d*2;let p=Jt(1.15,u*.27);h.forEach(([x,y])=>{if(x.rotation.z=qn(x.rotation.z,p,v*3),!g){y.m=null;return}x.updateWorldMatrix(!0,!1),y.m=x.matrixWorld.clone().multiply(new re().compose(xt(0,-3.95,0),new Je().setFromAxisAngle(xt(0,1,0),ut),xt(.8,.8,.8)))}),g&&An(l,8+u*10,.8+f*1.2,8)}};return Ze.push(m),m}function N1(n){let t=on(n,0,.02),e=new Ee;t.add(e),e.add(et(new ve(3,3.1,.16,48),[new Vn({color:"#ff6cc0",roughness:.2}),new Vn({map:Ui(512,512,(m,v)=>{for(let g=0;g<12;g++)m.fillStyle=["#ffd0ec","#b79bff","#fff2a8"][g%3],m.beginPath(),m.moveTo(256,256),m.arc(256,256,256,g*ut/6,(g+1)*ut/6),m.fill()}),roughness:.25,emissive:"#ffffff",emissiveIntensity:.05}),Gt.matte]));let i=Tn(30,m=>xt($t(m*2*ut)*3.02,.12,it(m*2*ut)*3.02),.14);e.add(i);let s=et(Ct(Di([xt(0,0,0),xt(0,1.5,0),xt(0,3.4,0)],.62,.4,20),"#fff"),Gt.cane);e.add(s);let r=et(new Os(1.9,1,28).translate(0,3.7,0),new Vn({map:Ui(256,8,(m,v,g)=>{for(let p=0;p<16;p++)m.fillStyle=p%2?"#ffffff":"#2aa4ff",m.fillRect(p*16,0,16,g)}),roughness:.3}));e.add(r);let o=Tn(18,m=>xt($t(m*2*ut)*1.9,3.2,it(m*2*ut)*1.9),.12);e.add(o);let a=le.grp++;Ys.push(0);let l=[];for(let m=0;m<5;m++){let v=wr(n,0,{h:.12,g:a,sc:1.15});v.k=m,l.push(v)}let c=.7,h=0,u=0,f=0,d={s:n,v:0,r:.7,h:3,hit(){Tr(F,d,8);let m=ht(n,0,1.4);SFX.bumper(we(1e3,m)-1),Ve(m,Ke,18,{sp:8}),Ei(m,lt("#ffd0ec"),60),u=1}};wn.push(d),Ze.push({up(m){f-=m;let v=F.s-n;Fn(v,F.v)<3.1&&F.y-Pe(F.s)<.9&&F.m=="roll"&&(c<5&&f<0&&(f=2,SFX.swirl(),zn(n,lt("#b79bff"),2),u=1,we(5e3,ht(n,F.v,1),1)),c=Jt(7,c+m*20),F.vs+=F.v*c*1.5*m,F.vv+=-v*c*1.5*m),c=Pt(.7,c*_n(-m*.5)),u=Pt(0,u-m*.4),h+=c*m,e.rotation.y=h;for(let p of l)if(p.st=="up"){let x=h+p.k/5*2*ut;p.s=n+it(x)*2.1,p.v=$t(x)*2.1,p.y=ut}An(i,c*5,.8+u,5),An(o,-c*6,.8+u,6)}})}var F1=(n,t,e)=>Ui(256,256,(i,s,r)=>{i.clearRect(0,0,s,r);for(let o=-1;o<3;o++)i.fillStyle=o%2?n:t,i.globalAlpha=o%2?.5:e,i.beginPath(),i.moveTo(o*128,0),i.lineTo(o*128+128,0),i.lineTo(o*128+384,256),i.lineTo(o*128+256,256),i.fill();i.globalAlpha=1}),B1=[{c:["#ff3f9f","#7ad8ff"],rc:"#ffe27a",f(n){let t=Ue((n-.24)/.52,0,1)*2*ut;return[Ue(n/.24,0,1)*.42+Ue((n-.76)/.24,0,1)*.58+it(t)*.62,it(t*.5)*2.6*(t>0&&t<6.28?1:0)*.8,(1-$t(t))*4.4]}},{c:["#7a3212","#ffc15a"],rc:"#ffb04a",f(n){let t=n*2*ut*2.5,e=it(n*ut)**.7;return[n,it(t)*4*e,(1-$t(t))*1.5*e+e*5]}},{c:["#16c8ff","#ffffff"],rc:"#ff7ac0",f(n){let t=it(n*ut);return[n,-11*t*(1-n*.5),8*t+1.2*it(n*ut*5)*t]}}],O1=()=>{let n=Gs.map(([t,e],i)=>{let s=B1[(i+He)%3],r=ht(t,0,.9),o=ht(e,0,.9),a=xt().subVectors(o,r),l=xt(-a.z,0,a.x).normalize(),c=60,h=[ht(t-.9,0,.85)];for(let b=0;b<=c;b++){let[M,C,z]=s.f(b/c);h.push(r.clone().addScaledVector(a,M).addScaledVector(l,C).add(xt(0,z,0)))}h.push(ht(e+.9,0,.85));let u=new Bs(h,!1,"centripetal"),f=u.getLength(),d=new Ee;xi.add(d);let m=F1(s.c[0],s.c[1],.1),v=new pr(u,220,1.12,26),g=v.attributes.uv;for(let b=0;b<g.count;b++)g.setX(b,g.getX(b)*f*.24);let p=b=>new Be({map:m,transparent:!0,roughness:.08,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,emissive:"#fff",emissiveMap:m,emissiveIntensity:.16,envMapIntensity:1.6,...b}),x=p({side:Ln}),y=p({side:Gi}),_=et(v,x,!1),I=et(v,y);_.renderOrder=2,I.renderOrder=6,d.add(_,I);let T=[];for(let b=0;b<=12;b++){let M=b/12,C=et(new Dn(1.17,b%12?.085:.2,12,44),new Be({color:"#ffd77a",metalness:.55,roughness:.22,clearcoat:1,emissive:Ke[b%6],emissiveIntensity:.3}),!1);C.position.copy(u.getPointAt(M)),C.lookAt(C.position.clone().add(u.getTangentAt(M))),d.add(C),T.push({m:C,t:M,l:0,c:Ke[b%6]})}let P=new Kn([[1.1,0],[1.2,.45],[1.62,1.05],[2.4,1.75],[3.3,2.3],[3.95,2.6],[4.15,2.56],[4.12,2.38],[3.3,2]].map(b=>new J(...b)),48),L=yo(s.c[0],"#fff6fb").clone();L.repeat.set(8,1);for(let[b,M,C]of[[0,-1,.84],[1,1,.55]]){let z=et(P,Re(new Be({map:L,roughness:.3,clearcoat:1,side:2}),{n:"glaze",amp:.3,sc:1,cav:.1})),B=new Ee,V=u.getPointAt(b);z.rotation.x=ut/2,B.add(z);let $=Tn(26,G=>xt($t(G*2*ut)*4.05,it(G*2*ut)*4.05,2.66),.17);B.add($),B.position.copy(V),B.lookAt(V.clone().addScaledVector(u.getTangentAt(b),M)),B.scale.setScalar(C),d.add(B),(d.userData.bl??=[]).push($),(d.userData.fn??=[]).push(B)}for(let b of[-1,1]){let M=[[t-3,3.42],[t-3.5,3.95],[t-4.1,4.5]].map(([C,z])=>ht(C,b*z,.55));d.add(et(Ct(Di(M,.3,.5,16),"#fff"),Gt.cane));for(let C of[M[0],M[2]]){let z=et(Ct(new Ie(.42,20,14),s.c[0]),Gt.gloss);z.position.copy(C),d.add(z)}}return{k:i,a:t,b:e,c:u,g:d,rs:T,tx:m,L:f,go:0,wl:[[t-.5,.98],[t-.9,.98],[t-1.28,1.02],[t-1.78,1.36],[t-2.37,2.02],[t-2.83,2.77],[t-3.08,3.3],[t-4.1,4.4]]}});return Ze.push({up(t){for(let e of No){let i=F.m=="tube"&&F.q==e;e.g.visible=Le=="home"?e.k==0:i||Mr==e.k&&F.s>e.a-40&&F.s<e.b,e.g.visible&&(e.g.userData.fn[0].visible=!i||F.t<.3,e.tx.offset.x-=t*(i?1.5:.25),e.g.userData.bl.forEach(s=>An(s,i?30:12,1.1,7)),e.rs.forEach((s,r)=>{s.l=Pt(0,s.l-t*1.5),s.m.material.emissiveIntensity=.25+.2*it(pt*8-r*.8)+s.l*4}))}}}),n};function z1(n){F.m="tube",F.t=0,F.ri=0,F.q=n,F.sw=0,F.from=ht(F.s,F.v,F.y-Pe(F.s)+De),SFX.tubeIn(),SFX.muffle(),SFX.vox("j",{p:1,gp:0}),we(25e3,ht(F.s,F.v,1),1),zn(F.s,lt("#ffffff"),2),rn=.3}var k1=new Ie(.34,14,10),Zs={};for(let[n,t]of[[-1,"#ff1480"],[1,"#0a84f5"]]){let e=yo(t,"#fff8fc"),i=Aa(t,"#ffffff");Zs[n]={t:e,a:t,sp:i,hm:new Vn({map:i,roughness:.2,emissive:"#fff",emissiveMap:i,emissiveIntensity:.15})}}Gt.cream??=new Vn({color:"#fff",roughness:.3});var _c=9,H1=[-1,1].map(n=>{let t=new Wi(new aa(.24,18).rotateX(-ut/2),Qi(Zs[n].a,2.2,{transparent:!0,opacity:.95,depthWrite:!1}),_c);return t.frustumCulled=!1,t.renderOrder=4,Oe.add(t),t});function V1([n,t,e]){let i=on(n,t,0);i.position.y=Pe(n)-5;let s=Re(new Be({vertexColors:!0,roughness:.14,clearcoat:1}),{n:"glaze",amp:2.2,cav:.1,flow:1});s.userData.k="fn";let r="#5a230c",o=[[5.2,1.5],[3.6,5],[2.1,8]];i.add(et(Ct(new ve(.5,.8,11,20).translate(0,5.5,0),"#e9a24a"),Gt.gloss));let a=new Ee;i.add(a);for(let[f,d]of o){i.add(et(Ct(new Kn([[.4,-.9],[f*.7,-.5],[f,.1],[f+.16,.25],[f,.36],[f*.85,.1],[.3,.05]].map(_=>new J(..._)),48),"#f0b25c"),Gt.gloss));let m=et(Ct(new ve(f*.9,f*.9,.1,48).translate(0,.2,0),r),s);m.position.y=d,i.children[i.children.length-2].position.y=d;let v=d<2?3:d-o[o.findIndex(_=>_[1]==d)-1][1],g=et(Ct(new ve(f*1.02,f*1.12,v,72,6,!0).translate(0,-v/2+.28,0),r),s),p=g.geometry.attributes.position;for(let _=0;_<p.count;_++){let I=ji(p.getZ(_),p.getX(_)),T=1+.035*it(I*17)+.03*it(I*7);p.setX(_,p.getX(_)*T),p.setZ(_,p.getZ(_)*T)}g.geometry.computeVertexNormals();let x=g.geometry.attributes.uv;for(let _=0;_<x.count;_++)x.setXY(_,-x.getY(_)*12,x.getX(_)*9);g.position.y=d,a.add(g),i.add(m);let y=Tn(36,_=>xt($t(_*2*ut)*(f+.25),d+.3,it(_*2*ut)*(f+.25)),.14);i.add(y),(i.userData.b??=[]).push(y)}let l=et(Ct(new Ie(.9,24,16).translate(0,11.2,0),r),s);i.add(l);let c=0,h=xt(),u={go(){c=1,SFX.ride(),SFX.play("splash",.9),we(3e3,ht(n,t*.5,4),1)},up(f){c=Pt(0,c-f*.22),Xn[vn(n)]?.visible&&(a.scale.set(1+c*.08*it(pt*19),1,1+c*.08*it(pt*19)),i.userData.b.forEach((d,m)=>An(d,10+c*26,1+c,8)),Wt()<f*(8+c*120)&&(h.copy(i.position).y+=11.6,Er(h,lt(Wt()<.3?"#ffb35c":"#b0521e"),{sp:4+c*7,l:1.5,g:13,sz:.6,vy:5+c*9,k:0})))}};return Ze.push(u),u}var Oa=([n,t])=>{let e=Aa(n,t);return new Be({map:e,bumpMap:e,bumpScale:2.2,roughness:.28,clearcoat:1,clearcoatRoughness:.05,emissive:"#fff",emissiveMap:e,emissiveIntensity:.1})},yr=[[["#ff4fa3","#ffe0ef"],["#8a4bf0","#e4d4ff"],["#2fb6ff","#dff5ff"],["#ffb61f","#fff4cc"],["#35d07a","#e2ffec"]],[["#5a2812","#ffd9a8"],["#f0942e","#fff0d2"],["#5a2812","#ff9ac4"]]].map(n=>n.map(Oa)),wm=(()=>{let n=new Ie(1,40,24).rotateX(ut/2),t=n.attributes.position,e=n.attributes.uv;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),o=t.getZ(i);e.setXY(i,s*.49+.5,r*.49+.5),t.setZ(i,Math.sign(o)*Vt(o)**.55*.24)}return n.computeVertexNormals(),n})(),Tm=(()=>{let n=new ho(1.25,2.1,.55,5,.27),t=n.attributes.position,e=[];for(let i=0;i<t.count;i++){let s=t.getY(i);e.push(...lt(s>.35?"#ff5f9e":s>-.35?"#fff1d6":"#4fb4ff").toArray())}return n.setAttribute("color",new ee(e,3)),n})(),Am=Ct(new Os(.75,1.7,28,1,!0).rotateX(ut).translate(0,-.75,0),"#fff"),Rm=["#ff9ccb","#bdf3e0","#fff0cf"].map(n=>{let t=new Ie(.9,30,20),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getY(i),r=ji(e.getZ(i),e.getX(i)),o=1+.03*it(r*5+s*6)+(s<-.1?.12+.06*it(r*8):0);e.setXYZ(i,e.getX(i)*o,Pt(s,-.3),e.getZ(i)*o)}return t.computeVertexNormals(),Ct(t.translate(0,.25,0),n)}),G1=Em(lt("#000")),zf=(n,t=60)=>new pr(new Bs(Array.from({length:t},(e,i)=>{let[s,r]=n(i/t*2*ut);return xt(s,r,0)}),!0),120,.1,8,!0),Cm=zf(n=>{let t=.78+.3*$t(n*5);return[it(n)*t,$t(n)*t]}),Im=zf(n=>[16*it(n)**3/15,(13*$t(n)-5*$t(2*n)-2*$t(3*n)-$t(4*n))/15]),Pm=zf(n=>[$t(n),it(n)]),W1=["#19e3ff","#ff2fd0","#ffe62a","#b4ff2a"].map(n=>Yp(n,2));Sm(wm,Tm,Am,...Rm,Cm,Im,Pm);yr[4]=[["#a05cf0","#fff0dc"],["#d98a3a","#fff3dc"],["#ff7ac0","#fff0f6"]].map(Oa);yr[5]=[["#ff7a14","#e8fbff"],["#0fa3d8","#fff6d8"],["#ffd21f","#ffffff"]].map(Oa);yr[6]=[["#1f9a3a","#e8ffd0"],["#ff5fb4","#fff0f8"],["#ffd21f","#fffbe0"]].map(Oa);yr[7]=[["#ff5fa8","#ffe6f2"],["#14b89a","#e6fff8"],["#ffb0d8","#ffffff"]].map(Oa);var xf=Ui(512,256,(n,t,e)=>{n.fillStyle="#ffe4f2",n.fillRect(0,0,t,e);for(let i=0;i<4;i++){n.fillStyle=i%2?"#ff1484":"#ff2f98",n.beginPath();for(let s=0;s<=40;s++)n.lineTo(i*t/4+s*t/40*.55-t*.1,s*e/40);for(let s=40;s>=0;s--)n.lineTo(i*t/4+s*t/40*.55-t*.1+t/8,s*e/40);n.fill()}n.fillStyle="#4a0d48";for(let[i,s]of[[.5,.36],[.56,.44],[.47,.47]])n.beginPath(),n.ellipse(i*t,s*e,11,13,0,0,7),n.fill()}),hn=et(new Ie(De,40,28),new Be({map:xf,bumpMap:xf,bumpScale:1.5,roughness:.24,clearcoat:1,clearcoatRoughness:.03,emissive:"#fff",emissiveMap:xf,emissiveIntensity:.06,envMapIntensity:1.5}));Oe.add(hn);var xs=30,To=Array.from({length:xs},()=>xt()),xc=new Float32Array(xs*6),Lm=new Float32Array(xs*6),Uo=new Fe;Uo.setAttribute("position",new Ne(xc,3));Uo.setAttribute("color",new Ne(Lm,3));{let n=[];for(let t=0;t<xs-1;t++)n.push(t*2,t*2+1,t*2+2,t*2+1,t*2+3,t*2+2);Uo.setIndex(n)}var kf=new Ae(Uo,new Mn({vertexColors:!0,transparent:!0,blending:fs,depthWrite:!1,side:2}));kf.frustumCulled=!1;kf.renderOrder=4;Oe.add(kf);function X1(n){To.pop(),To.unshift(hn.position.clone());let t=Ue((n-3)/10,0,1);for(let e=0;e<xs;e++){let i=To[e],s=To[Jt(xs-1,e+1)],r=To[Pt(0,e-1)],o=xt().subVectors(r,s),a=xt(-o.z,0,o.x).normalize().multiplyScalar(De*.85*(1-e/xs)),l=Rf.setHSL((e/xs*1.1+pt*.5)%1,1,.55).multiplyScalar(.75*t*(1-e/xs)**1.5);for(let[c,h]of[[0,1],[1,-1]])xc[(e*2+c)*3]=i.x+a.x*h,xc[(e*2+c)*3+1]=i.y,xc[(e*2+c)*3+2]=i.z+a.z*h,l.toArray(Lm,(e*2+c)*3)}Uo.attributes.position.needsUpdate=Uo.attributes.color.needsUpdate=!0}var za=[];function q1(n,t=1){let e=on(n,0,.55),i=new Ee;e.add(i);let s=et(Ct(Di([xt(-3.5,0,0),xt(0,0,0),xt(3.5,0,0)],.3,.4,18),"#fff"),Gt.cane),r=et(new ve(.85,1,.9,30),[Gt.cream,new Be({map:Aa("#ff1480","#ffffff"),roughness:.25,clearcoat:1}),Gt.cream]);i.add(s,r);let o=[-1,1].map(f=>{let d=et(new Ie(.46,18,14),Qi("#ff3030",1.6));return d.position.x=f*3.5,i.add(d),d}),a=Tn(28,f=>xt($t(f*2*ut)*3.9,-.45,it(f*2*ut)*3.9),.11);e.add(a);let l=t*(1.25+1.1*Yn),c=he()*6,h=0,u=0;za.push((f,d,m)=>{h-=d;let v=f.s-n,g=f.v;if(Vt(v)>5||m>1.3||h>0)return;let p=$t(c),x=it(c),y=g*p+v*x,_=-g*x+v*p;if(Fn(v,g)<.95+De||Vt(y)<3.7&&Vt(_)<.32+De){let I=Rc(_)||1,T=6.5+Vt(l*y)*1.6;f.vv+=-x*I*T,f.vs=Ue(f.vs+p*I*T,-6,13),f.v+=-x*I*.3,f.s+=p*I*.3,h=.28,u=1,SFX.sweep(),we(1500,ht(f.s,f.v,1)),Ve(ht(f.s,f.v,.8),[lt("#ff5a5a"),Js],22,{sp:9}),rn=Pt(rn,.35),f.stuck=(f.stuck??0)+1,f.stuck>3&&(f.vs=12,f.vy=8,f.jmp=1,f.y+=.3,h=.9,f.stuck=0)}}),Ze.push({up(f){c+=l*f,i.rotation.y=-c,u=Pt(0,u-f*2),o.forEach(d=>d.material.color.set("#ff3030").multiplyScalar(1.3+u*3+it(pt*9)*.6)),An(a,t*12,1+u,7)}})}function bo(n,t,e=0){let i=on(n,t),s=2.5-.7*Yn,r=new Ee;i.add(r);let o=et(Ct(dc(1.12,1.25),t==0?"#ffb3d6":"#fff3f8"),Gt.marsh),a=et(Ct(new ve(.22,.22,5,14).translate(0,3.6,0),"#fff"),Gt.cane);r.add(o,a);let l=et(new Dn(1.3,.09,8,40).rotateX(ut/2).translate(0,.14,0),Qi("#ff3030",1.5,{transparent:!0}),!1);i.add(l);let c=3,h=0,u=0,f=()=>{let m=(pt/s+e)%1;return m<.5?3.2:m<.58?3.2*(1-((m-.5)/.08)**2):m<.8?0:3.2*((m-.8)/.2)},d={s:n,v:t,r:1.1,h:1.2,nolamp:1,hit(){c>.9||(Tr(F,d,7),SFX.jelly(),we(750,ht(n,t,1)))}};wn.push(d),za.push((m,v,g)=>{h>c+.01&&c<1.5&&c>.05&&Fn(m.s-n,m.v-t)<1.1+De*.6&&g<1&&u<pt&&(u=pt+.9,m.vs=-4,m.vv=(m.v>=t?1:-1)*6.5,SFX.hammer(),dn("SPLAT!","sm"),rn=.6,Ve(ht(n,t,.5),[Js,lt("#ffb3d6")],40,{sp:10}))}),Ze.push({up(m){h=c,c=f(),r.position.y=c,h>.15&&c<=.15&&Vt(n-F.s)<22&&Le=="play"&&(SFX.hammer(Ue(1-Vt(n-F.s)/22,0,1)*.5),Ve(ht(n,t,.2),Js,8,{sp:5}));let v=Ue((F.s-n-.6)/2.2,0,1);i.visible=v<1,r.position.y=c+v*9;let g=c<.1?1+.16*_n(-((pt/s+e)%1-.58)*40):1;o.scale.set(g,2-g,g);let p=c>1&&(pt/s+e)%1>.3&&(pt/s+e)%1<.58;l.material.color.set(p?"#ff2020":"#ffd24a").multiplyScalar(p?2.6+it(pt*30):1)}})}function Y1(n){let t=n+9.5,e=n+18,i=8+9*Yn,s=[];for(let o of[-1,1]){let a=on(n+13.7,o*(Zt+2.6),1.4),l=new Ee;a.add(l);for(let c=0;c<5;c++){let h=et(Ct(new Ie(1,16,10).scale(.12,1.15,.5).translate(0,1.15,0),Bf[c]),Gt.gloss);h.rotation.x=c/5*2*ut,l.add(h)}a.add(et(new Ie(.45,16,12),Qi("#ffe27a",1.5)),et(Ct(new ve(.12,.16,7,10).translate(0,-3.5,0),"#fff"),Gt.cane)),s.push(l)}let r=()=>it(pt*1.45+n);za.push((o,a,l)=>{o.s>t&&o.s<e&&(o.vv+=r()*i*a)});for(let o=t;o<e;o+=1.05)for(let a of[-1,1]){let l=et(new Ie(.13,10,8),Qi("#ff4040",2),!1);l.position.copy(ht(o,a*(Zt-.12),.12)),Xn[vn(o)].add(l)}Ze.push({up(o){let a=r();if(s.forEach((l,c)=>l.rotation.x+=o*(3+12*Pt(0,c?-a:a))),Vt(F.s-n-13.7)<20&&Wt()<o*45*Vt(a)){let l=ht(t+Wt()*(e-t),-Rc(a)*(Zt+1),.4+Wt()*1.6);Er(l,Js,{sp:.2,l:.8,g:0,sz:.3,k:0});let c=yi(F.s);Ic[Ec].v.set($t(c)*a*15,0,it(c)*a*15)}}})}var Cf="SQUIZY",Pa=n=>Pa[n]??=Ui(128,128,(t,e)=>{t.fillStyle="#ffd23f",t.fillRect(0,0,e,e),t.strokeStyle="#fff6c8",t.lineWidth=9,t.beginPath(),t.arc(64,64,52,0,7),t.stroke(),t.fillStyle="#6a1fb8",t.font="800 84px B,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(n<6?Cf[n]:"\u2605",64,70)});function Ws(n,t){let e=on(n,t,1.05),i=new Be({map:Pa(0),metalness:.35,roughness:.25,clearcoat:1,emissive:"#fff",emissiveMap:Pa(0),emissiveIntensity:.45}),s=new Be({color:"#ffc21f",metalness:.6,roughness:.25}),r=et(new ve(.92,.92,.2,36).rotateX(ut/2),[s,i,i]);r.geometry.rotateZ(ut/2),e.add(r);let o={s:n-.8,v:t,w:1.95,h:2.6,f(){r.visible=!1;let a=Jt(le.letters,6);le.letters++,SFX.letter(a);let l=ht(n,t,1.2);we(1e4,l,1),Ve(l,[lt("#ffe27a"),Js],44,{sp:11,l:1}),Ei(l,lt("#ffe27a"),110),zn(n,lt("#ffe27a"),2),a<6&&(je.msg(Cf.slice(0,a+1).padEnd(6,"-"),"#ffe14a"),dn(Cf[a]+"!","sm")),le.letters==6&&Ua(25e4,"SQUIZY JACKPOT")}};br.push(o),Ze.push({up(a){let l=Jt(le.letters,6);i.map!=Pa(l)&&(i.map=i.emissiveMap=Pa(l)),r.rotation.y=it(pt*2+n)*.5,r.position.y=.18*it(pt*3+n)},re(){r.visible=!0}})}function Z1(){let n=on(sn,0,0),t=Da(lt("#ffd633")),e=Lc("#ffd633",4.3,.5,t,1);e.position.y=3.3,n.add(e);let i=Tn(44,o=>xt($t(o*2*ut)*4.95,3.3+it(o*2*ut)*4.95,0),.18);n.add(i);let s=Ui(512,256,(o,a,l)=>{let c=["#ff3f7f","#ff9a1f","#ffd21f","#35d04a","#2aa4ff"];for(let h=0;h<5;h++)o.fillStyle=c[h],o.fillRect(h*a/10,0,a-h*a/5,l);o.fillStyle="#fff",o.font="800 40px B,sans-serif",o.textAlign="center",["50K","100K","200K"].forEach((h,u)=>{for(let f of[-1,1])o.fillText(h,256+f*(2-u)*102,140)})}),r=et(new gi(2*Zt-.5,2.6).rotateX(-ut/2),new Be({map:s,roughness:.3,clearcoat:1,emissive:"#fff",emissiveMap:s,emissiveIntensity:.35}),!1);r.position.copy(ht(sn-2.6,0,.2)),r.rotation.set(Math.atan(xo(sn-2.6)),-yi(sn-2.6),0,"YXZ"),Xn[vn(sn)].add(r),Ze.push({up(o){An(i,16,1.2,6),t.emissiveIntensity=.3+.3*it(pt*6)}})}function $1(n,t){return wr(n,t,{sc:1.35,gold:1})}function J1([n,t,e]){let i=on(n,t,0);i.position.y=Pe(n)-6;let s="#d99a55",r=(d,m,v,g,p)=>{let x=et(Ct(new ve(v,v*1.08,g,36).translate(0,g/2,0),s),Gt.waf),y=et(Ct(new Os(v*1.35,v*2.3,36).translate(0,g+v*1.1,0),p),Gt.gloss),_=et(Ct(new Dn(v*1.12,.2,10,36).rotateX(ut/2).translate(0,g,0),"#fff6ee"),Gt.matte),I=new Ee;return I.add(x,y,_),I.position.set(d,0,m),i.add(I),I},o=[r(0,0,2.3,9.5,"#a06cff"),r(-3.6,1,1.4,7,"#ff7ac0"),r(3.6,1,1.4,7,"#ff7ac0"),r(-1.9,2.4,.9,5.4,"#ffd633"),r(1.9,2.4,.9,5.4,"#ffd633")],a=Tn(40,(d,m)=>xt($t(d*2*ut)*2.55,9.2,it(d*2*ut)*2.55),.15),l=Tn(30,d=>xt(-4.6+9.2*d,5.1,2.9-0*d),.15);i.add(a,l);let c=[-2.8,0,2.8].map(d=>{let m=wr(n,t,{ride:1,sc:1.3});return m.x=d,m}),h=0,u=.3,f={go(){h=1,u=7,SFX.ride(),we(3e3,ht(n,t*.5,4),1),Pc(ht(n+2,t,15))},up(d){h=Pt(0,h-d*.2),u=Pt(.3,u*_n(-d*.5)),o.forEach((m,v)=>{m.children[1].rotation.y+=d*u*(v%2?-1:1),m.position.y=h*1.1*Vt(it(pt*7+v*1.3))}),An(a,8+h*22,.8+h,8),An(l,-8-h*22,.8+h,8),i.updateWorldMatrix(!0,!1),c.forEach((m,v)=>{m.m=i.matrixWorld.clone().multiply(new re().compose(xt(m.x,5.6+0+Vt(it(pt*(3.4+h*5)+v))*(.3+h*2.4),3),new Je,xt(1.3,1.3,1.3)))})}};return Ze.push(f),f}function K1([n,t,e]){let i=on(n,t,0);i.position.y=Pe(n)-6;let s=[[0,0],[2.9,0],[3.1,.4],[3.1,6.5],[2.7,8],[1.4,10],[1.05,11.5],[1.05,13],[1.25,13.1],[1.25,13.5],[.95,13.6]].map(d=>new J(...d)),r=et(new Kn(s,48),new Be({color:"#d8fbff",transparent:!0,opacity:.13,roughness:.04,clearcoat:1,depthWrite:!1,side:2}),!1);r.renderOrder=3;let o=et(Ct(new Kn(s.slice(0,6).map(d=>new J(d.x*.93,d.y*.97+.1)).concat([new J(0,9.8)]),40),"#ff5a00"),new Be({vertexColors:!0,roughness:.3,clearcoat:1,emissive:"#ff5a00",emissiveIntensity:.35})),a=et(new ve(3.16,3.16,2.6,48,1,!0).translate(0,3.9,0),new Vn({map:yo("#0fa3d8","#fff6e8"),roughness:.5}),!1);i.add(o,r,a);let l=Tn(36,d=>xt($t(d*2*ut)*3.35,5.5,it(d*2*ut)*3.35),.15),c=Tn(36,d=>xt($t(d*2*ut)*3.35,2.4,it(d*2*ut)*3.35),.15);i.add(l,c);let h=0,u=xt(),f={go(){h=1,SFX.ride(),SFX.play("splash",1),SFX.play("pop",.8),we(3e3,ht(n,t*.5,4),1)},up(d){if(h=Pt(0,h-d*.24),i.rotation.z=h*.07*it(pt*23),u.copy(i.position).y+=14,h>.15)for(let m=0;m<4;m++)Er(u,lt(Wt()<.5?"#ffb35c":"#fff3d8"),{sp:3,l:1.7,g:12,sz:.9,vy:13*h+4,k:0});else Wt()<d*5&&Er(u,Js,{sp:1,l:1,g:-2,sz:.35,k:0});An(l,8+h*22,.8+h,8),An(c,-8-h*22,.8+h,8)}};return Ze.push(f),f}function Q1([n,t,e]){let i=on(n,t,0);i.position.y=Pe(n)-5.5;let s=[["#ff2fa0",3.6,0],["#ffd21f",2.7,3.1],["#35c8ff",1.9,5.4],["#7be04a",1.2,7]].map(([c,h,u],f)=>{let d=new Kn([[0,0],[1,0],[1.05,.1],[.97,.34],[.86,.66],[.72,.84],[.48,.9],[0,.9]].map(g=>new J(...g)),70),m=d.attributes.position;for(let g=0;g<m.count;g++){let p=ji(m.getZ(g),m.getX(g)),x=1+.07*Vt($t(p*7));m.setX(g,m.getX(g)*x),m.setZ(g,m.getZ(g)*x)}d.computeVertexNormals();let v=et(Ct(d,c),Oo());return v.R=h,v.y0=u,i.add(v),v}),r=Tn(40,c=>xt($t(c*2*ut)*4.1,.2,it(c*2*ut)*4.1),.16);i.add(r);let o=wr(n,t,{ride:1,sc:1.5}),a=0,l={go(){a=1,SFX.ride(),SFX.jelly(),we(3e3,ht(n,t*.5,4),1)},up(c){a=Pt(0,a-c*.2);let h=0;s.forEach((u,f)=>{let d=(.05+a*.34)*it(pt*(6+a*7)-f*1.1);u.position.y=h,u.scale.set(u.R*(1-d*.5),u.R*(1+d),u.R*(1-d*.5)),h+=u.R*.86*(1+d)}),i.updateWorldMatrix(!0,!1),o.m=i.matrixWorld.clone().multiply(new re().compose(xt(0,h+a*3*Vt(it(pt*5)),0),new Je().setFromAxisAngle(xt(0,1,0),pt*(1+a*6)),xt(1.5,1.5,1.5))),An(r,8+a*22,.8+a,8)}};return Ze.push(l),l}function j1([n,t,e]){let i=on(n,t,0);i.position.y=Pe(n)-6,i.add(et(Ct(new ve(2.3,2.9,4.6,44).translate(0,2.3,0),"#ff3f8f"),Gt.gloss),et(Ct(new ve(1.7,2.4,.9,44).translate(0,5,0),"#fff3f8"),Gt.gloss),et(Ct(new ve(1.1,1.9,.9,40).translate(0,13.2,0),"#ff3f8f"),Gt.gloss),et(Ct(new Ie(.6,20,14).translate(0,13.9,0),"#ffd633"),Gt.gloss));let s=et(new Ie(4,44,30).translate(0,9.1,0),new Be({color:"#eafcff",transparent:!0,opacity:.2,roughness:.03,clearcoat:1,depthWrite:!1}),!1);s.renderOrder=3,i.add(s);let r=70,o=new Wi(new Ie(.62,16,12),new Be({roughness:.2,clearcoat:1}),r),a=[];for(let u=0;u<r;u++){let f=he()*6.3,d=Math.sqrt(he())*2.9,m=-2.6+he()*3.4,v=Jt(1,Math.sqrt(Pt(.05,9.6-m*m))/2.95);a.push([$t(f)*d*v,m,it(f)*d*v,he()*6]),o.setColorAt(u,Ke[u%6])}i.add(o);let l=Tn(40,u=>xt($t(u*2*ut)*2.5,5.3,it(u*2*ut)*2.5),.15);i.add(l);let c=0,h={go(){c=1,SFX.ride(),SFX.play("gum",1),we(3e3,ht(n,t*.5,4),1)},up(u){c=Pt(0,c-u*.2);let f=$t(pt*c*0+c*6),d=it(c*6);for(let m=0;m<r;m++){let[v,g,p,x]=a[m],y=c*(1.2+it(x*9))*1.3*Vt(it(pt*9+x));xe.position.set((v*f-p*d)*(1-.1*c),9.1+Jt(2.6,g+y),(v*d+p*f)*(1-.1*c)),xe.rotation.set(0,0,0),xe.scale.setScalar(1),xe.updateMatrix(),o.setMatrixAt(m,xe.matrix)}o.instanceMatrix.needsUpdate=!0,An(l,8+c*22,.8+c,8)}};return Ze.push(h),h}var tM=(n,t,e)=>n==0?e%2?om(t):am(t):n==1?V1(t):n==2?am(t,["#3fa4ff","#ffffff"],2):n==3?om(t,["#19e3ff","#ff2fd0","#7a5bff"]):n==4?J1(t):n==5?K1(t):n==6?Q1(t):j1(t),If=[["#a06cff","#4fe6bd","#ff5fb0","#ffd633"],["#ffb02e","#ff8ab8","#ffd98a","#ff7a1a"],["#ff9ccb","#8ff0d0","#fff0cf","#a9c8ff"],["#19e3ff","#ff2fd0","#b4ff2a","#ffe62a"],["#a06cff","#ff7ac0","#ffd27a","#fff6ee"],["#ff7a1c","#19b8ee","#ffe14a","#ff5f7a"],["#ff5fb4","#ffe14a","#b4ff2a","#35c8ff"],["#ff5fa8","#3fe0c0","#ffd27a","#8fb8ff"]],Dm=0,de=(n,t)=>D1(n,t,If[cn(n)][Dm++%4]),mc=(n,t,e={})=>{let i=le.grp++;Ys.push(0);for(let s=0;s<4;s++)for(let r=0;r<=s;r++)wr(n+s*1.1,(r-s/2)*t,{g:i,sc:1.2,...e})},eM={keys(n,t){U1(n+9.4,t?4:8),t||(de(n+18.2,-2.6),de(n+18.6,2.5))},pins(n){mc(n+9.2,1.3)},pins2(n){sm(n+5.6,-3.35,9),sm(n+5.6,3.35,9),mc(n+9.3,1.25)},pinsMove(n,t){mc(n+9.2,1.25,{mv:[1.1+Yn,1.7+Yn*.8]}),t||(de(n+17,-2.7),de(n+17,2.7))},slings(n){So(n+10.4,-1),So(n+10.4,1),de(n+12.6,-1.8),de(n+14.8,1.8),So(n+17.4,-1),So(n+17.4,1)},garden(n,t){de(n+9.4,0),de(n+11.7,-2.7),de(n+11.9,2.7),t||(de(n+14.6,-.9),de(n+17,2.2),de(n+17.6,-2.6))},gateBig(n,t){rm(n+9.8,0,If[cn(n+9)][0],()=>lm("big")),t?(de(n+11.6,-3),de(n+11.6,3)):(So(n+13,-1),So(n+13,1),de(n+14.8,-1.9),de(n+16.8,1.8))},gateMulti(n,t){rm(n+9.8,0,If[cn(n+9)][1],()=>lm("multi")),t?de(n+12,0):mc(n+13.2,1.3)},carousel(n,t){N1(n+(t?10.6:11.4)),t||(Ra(n+17.6,-2.4,"#ff2fa0"),Ra(n+17.6,2.4,"#5fe01f"))},domes(n,t){Ra(n+9.8,0,"#ff2fa0"),Ra(n+(t?11.6:12.4),-2.6,"#ffc21f"),Ra(n+(t?11.6:12.4),2.6,"#35b8ff"),t||(de(n+17.4,-1.6),de(n+17.6,1.9))},sweeper(n,t){q1(n+(t?9.9:12.2),he()<.5?1:-1),t||(de(n+18,-2.6),de(n+18,2.6))},hammers(n,t){bo(n+9.8,-2.2,0),bo(n+9.8,2.2,.5),bo(n+(t?12:12.6),0,.25),t||(bo(n+15.6,-2.3,.6),bo(n+15.6,2.3,.1),de(n+18.6,0))},bridge(n){Y1(n),de(n+20.2,-2.6),de(n+20.2,2.6)},letters(n){Ws(n+10.2,-2.5),Ws(n+15.4,2.5),de(n+12.8,0),de(n+18,-2.4)},lettersA(n){Ws(n+10.2,2.7),Ws(n+15.8,2.7),de(n+13,1.4),de(n+17.8,-2)},lettersB(n,t){Ws(n+9.6,2.7),Ws(n+12.8,-2.7),de(n+11.2,0),t||de(n+17,1.8)},lettersC(n){Ws(n+10,0),Ws(n+17,-2.8),bo(n+13,1.8,.2),de(n+13.6,-2.2)},boss(n){de(n+7.9,-3.2),de(n+7.9,3.2)},finish(n){de(n+8.2,-3),de(n+8.2,3),Z1()}},Bt=li[0],He=0,Yn=0,Ji=[],No=[],Ao,wc=0,$s=0,Nn,Ni,ti,Lo=3.2,Um=-.12,Nm=.8,Tc=Zt-.3,nM=()=>ue.map((n,t)=>{let e=on(n-.1,0,0),i=et(Ct(new Kn([[0,.95],[.3,.92],[.5,.72],[.56,.4],[.58,0]].map(s=>new J(...s)),30),"#ff4fa3"),Gt.gloss);return i.scale.y=1.45,e.add(i),Object.assign([-1,1].map(s=>{let r=Zs[s],o=on(n,s*Tc,.6),a=new Ee;o.add(a);let l=new Be({map:r.t,bumpMap:r.t,bumpScale:1.2,clearcoat:1,clearcoatRoughness:.05,roughness:.3,emissive:"#ffffff",emissiveMap:r.t,emissiveIntensity:.15}),c=new ve(.33,.47,Lo,18,1).rotateZ(s*ut/2).translate(-s*Lo/2,0,0),h=c.attributes.uv;for(let d=0;d<h.count;d++)h.setXY(d,h.getY(d)*1.3,h.getX(d));let u=et(k1.clone(),Qi(r.a,1.2));u.position.x=-s*Lo;let f=et(new ve(.8,.8,.5,28),[Gt.cream,r.hm,Gt.cream]);return f.position.y=.1,a.add(et(c,l),u,f),{side:s,k:t,p:a,m:l,tip:u,hub:f,t:9,o:0,w:0,c:lt(r.a)}}),{ps:i,pu:0})});function iM(n){for(let t=0;t<Ji.length;t++){let e=ue[t];if(Vt(e-F.s)>60)continue;let i=t==me&&!nn[t]&&F.m=="roll",s=!F.up&&F.m=="roll"&&!nn[t]&&F.s>e-3.6&&F.s<e+1.4;for(let o of Ji[t]){o.t+=n;let a=o.t<.17&&bi<=0?1:s?.66:0,l=o.o;o.o+=Ue(a-o.o,-6.5*n,(s?5:14)*n),o.w=(o.o-l)/Pt(n,1e-4)}let r=i&&F.up?1:0;Ji[t].pu+=Ue(r-Ji[t].pu,-7*n,7*n)}}var Hf=n=>qn(Um,Nm,n.o);function sM(n){for(let t=0;t<Ji.length;t++){if(Vt(ue[t]-F.s)>60)continue;let e=Ji[t];e.ps.position.y=-1.5+1.5*e.pu,e.ps.visible=e.pu>.02;for(let i of e){i.p.rotation.y=-i.side*Hf(i);let s=Le=="play"&&me==i.k&&Nc(i.side),r=i.t<.3?i.o:0;i.m.emissiveIntensity=(.1+(s?.16+.14*it(pt*16):0)+r*.4)*(bi>0?.1:1),i.tip.material.color.copy(i.c).multiplyScalar(s?1.35+it(pt*16)*.5:1+r*1.2),i.hub.rotation.y=i.p.rotation.y*2,i.hub.scale.setScalar(s?1.08+.07*it(pt*16):1)}}}function rM(n,t){let e=99;for(let[[i,s],[r,o]]of n.seg){let a=r-i,l=o-s,c=Ue(((t.s-i)*a+(t.v-s)*l)/(a*a+l*l),0,1),h=i+a*c,u=s+l*c,f=Fn(t.s-h,t.v-u);f<e&&(e=f,n.s=h,n.v=u)}return!0}function yc(n,t,e,i,s){let r=Fn(t,e);if(r>=i||r<1e-5)return 0;let o=t/r,a=e/r,l=n.vs*o+n.vv*a;return n.s+=o*(i-r),n.v+=a*(i-r),l<0&&(n.vs-=(1+s)*l*o,n.vv-=(1+s)*l*a),-l||.001}function oM(n,t){let e=Ji[me];if(!e||n.y-Pe(n.s)>1.15||nn[me]&&n.vs>0)return;let i=ue[me];e.pu>.4&&yc(n,n.s-i+.1,n.v,De+.56,.1);for(let s of e){let r=Hf(s),o=$t(r),a=it(r),l=s.side,c=n.s-i,h=Tc-l*n.v,u=Ue(h*o+c*a,0,Lo),f=qn(.47,.34,u/Lo),d=c-u*a,m=h-u*o,v=-m*a+d*o;if(s.w>3&&s.t<.17&&!nn[me]&&n.up&&v>-.35&&Fn(d,m)<De+f+.06){mM(l);return}let g=yc(n,d,-l*m,De+f,.22);g&&n.up&&(n.ct==null&&(n.ct=0,g>1.5&&SFX.rail(Jt(.7,g/8))),n.back=0),yc(n,c,n.v-l*Tc,De+.8,.1)}n.ct!=null&&(n.ct+=t)}function aM(n,t){for(let e=1;e<t.wl.length;e++){let[i,s]=t.wl[e-1],[r,o]=t.wl[e];for(let a of[-1,1]){let l=r-i,c=a*(o-s),h=Ue(((n.s-i)*l+(n.v-a*s)*c)/(l*l+c*c),0,1),u=yc(n,n.s-i-l*h,n.v-a*s-c*h,De+(e==t.wl.length-1?.3:.06),.3);if(u>2.2&&!(t.cd>pt)){t.cd=pt+.12,SFX.rail(Jt(1,u/7));let f=ht(n.s,n.v,.6);Ve(f,Ke,8,{sp:5}),zn(n.s,Ke[En(Wt()*6)],.8),we(500,f)}}}n.s>t.a-1.2&&Vt(n.v)<1&&(n.v+=(0-n.v)*.06)}function lM(){if(Nn=null,Ni=null,!qi)return;let n=Xn.length-1;Nn=et(Af,Oo()),Af.userData.keep=1,Nn.material.color=lt("#ff1f45"),Xn[n].add(Nn),ti={t:9,l:0};let t=Tn(44,i=>xt($t(i*2*ut)*3.1,.1,it(i*2*ut)*3.1),.17);Xn[n].add(t);let e=et(Ct(new Kn([[.5,0],[.52,.3],[.5,.32],[.46,.05]].map(i=>new J(...i)),30).scale(.82,.8,.82),"#ffc62a"),new Be({color:"#ffc62a",metalness:.35,roughness:.25,clearcoat:1,side:2,emissive:"#ff9a00",emissiveIntensity:.35}));{let i=e.geometry.attributes.position;for(let s=0;s<i.count;s++)i.getY(s)>.2&&i.setY(s,i.getY(s)+.18*Vt(it(ji(i.getZ(s),i.getX(s))*2.5)))}e.position.y=1.4,Nn.add(e),Ni={s:sn,v:0,r:2.2,h:9,nolamp:1,hit(){if(Mi<=0||Sr||F.back)return;Mi--,ti.t=0,ti.l=1,Tr(F,Ni,8),F.vs=-9,F.vv*=.3,F.back=1,nn[$s]=!1;let i=ht(sn-2.3,F.v,2.4);SFX.giant(3-Jt(3,Mi)),Cc++,we(75e3,i,1),Ve(i,[lt("#ff4a6a"),lt("#ffe9a0"),lt("#fff")],60,{sp:13,l:1.1}),Ei(i,lt("#ff6a8a"),60),zn(sn,lt("#ff4a6a"),3,34),Ba(1),rn=.7,Mi>0?(dn(Mi+" MORE!","sm"),je.msg("KING BEAR "+Mi+" LEFT","#ff5f7a"),SFX.vox("y")):Gm()}},wn.push(Ni),Ze.push({up(i){ti.t+=i,ti.l=Pt(0,ti.l-i*1.6),Ni.v=Bt.move?it(pt*(.9+.35*Bt.move))*Jt(2.3,1.5*Bt.move+.3)*(ti.t<.5?0+ti.t*2:1):0,Nn.position.copy(ht(sn,Ni.v,.1)),t.position.copy(Nn.position),Nn.rotation.y=-yi(sn);let s=.3*_n(-ti.t*2.6)*$t(ti.t*17),r=Vt(it(pt*3.4))*.03;Mi>0&&Nn.scale.set(3.9*(1+s*.6-r),3.9*(1-s+r),3.9*(1+s*.6-r)),Nn.material.emissive.set("#ff2040"),Nn.material.emissiveIntensity=ti.l*.35+(Bt.hp-Mi)*.06,Nn.rotation.z=it(ti.t*22)*.12*_n(-ti.t*3)-(Bt.move?$t(pt*(.9+.35*Bt.move))*.08:0),An(t,9,1+ti.l,6)}})}function Dc(n){He=n,Bt=li[n],Yn=Bt.diff;for(let i of[Ze,wn,br,_s,On,Tf,za,Of])i.length=0;Ys=[],le.grp=0,Dm=n,Xp(Bt,n),Oe.add(xi),$s=ue.length-1,nn=ue.map(()=>!1),vm=ue.map((i,s)=>s?(he()<.5?-1:1)*(.9+he()*.6+.8*Yn):-1),go.forEach((i,s)=>{let r=tM(cn(i[0]),i,s+(s>=Sn.length?1:0)),o=ue.find(a=>a+8.5>i[0]-9&&vn(a+8.5)==vn(i[0]))??i[0]-9;br.push({s:o+8.5,w:9,h:99,f(){r.go()}})});let t=0;Bt.secs.forEach((i,s)=>{let r=i.endsWith("|"),o=ue[s];if(eM[i.replace("|","")](o,r),!t&&s&&!r&&s>=Bt.secs.length/2-1&&!["boss","finish","bridge"].includes(i)){t=1;let a=fc(o+18.8,1)?1:fc(o+18.8,-1)||he()<.5?-1:1;$1(o+20,a*3.5)}}),lM(),No=O1(),Ji=nM();let e=0;for(let i=3;i<gn-4;i+=6)for(let s of[-1,1]){let r=i+(s>0?3:0),o=vn(r),a=cn(r),l=s*(Zt+1.5+he()*.5);if(!Sn.some(f=>r>f[0]+1&&r<f[1]-3)||Bt.secs.some((f,d)=>f=="bridge"&&Vt(r-ue[d]-13.7)<2.4))continue;let c=2.3+he()*1.1,h=.85+he()*.35;(a!=2||e%2)&&Qn(new ve(.09,.09,c+5,8).translate(0,(c-5)/2,0),"gloss",a==3?"#4a2aa0":"#fff",po(r,l),r);let u;if(yr[a])u=et(wm,yr[a][e%yr[a].length]);else if(a==2)u=new Ee,e%2?u.add(et(Tm,Gt.gloss)):u.add(et(Am,Gt.waf),et(Rm[e%3],G1));else{u=new Ee;let f=W1[e%4];u.add(et([Cm,Im,Pm][e%3],f,!1))}e++,u.position.copy(ht(r,l,c+h*.8)),u.rotation.y=-yi(r),u.scale.setScalar(h),Xn[o].add(u),Tf.push({m:u,s:r,w:.4*s,d:s,y:a==2||a==3})}Uf=Jp(Oe),$p(Oe),Mc=jp(Oe),wc=wn.length,Ao=tm(Oe,wc+On.length+3);for(let i of On)i.s0=i.s,i.o=[i.s,i.v,i.h],i.ride=i.st=="ride";Fm=Sn.map((i,s)=>Gn.s.map((r,o)=>o).filter(r=>vn(Gn.s[r])==s)),le.pins=On.filter(i=>!i.ride&&!i.gold).length,le.lampsAll=wn.filter(i=>i.lamp).length,SFX.need(Bt.worlds),Bt.worlds.forEach(i=>fi.userData.ts(i)),Do(0,1);for(let i of Xn)i.visible=!0;for(let i of No)i.g.visible=!0;Si&&Si.render(),Do(0,1)}var Fm=[],Bm=420,Xs=new Wi(new Ie(.15,12,9),new Mn,Bm);Xs.frustumCulled=!1;Oe.add(Xs);var Om=bn.map(n=>n.bulb.map(lt)),Js=lt("#fff6e0"),cM=lt("#ff3b3b"),Eo=new Ht;function hM(n){for(let e of _s)e.t+=n;for(;_s.length&&_s[0].t>1.5;)_s.shift();let t=0;xe.rotation.set(0,0,0);for(let e of Fm[Mr]??[]){let i=Gn.s[e],s=i-F.s;if(s<-16||s>62||t>=Bm)continue;let r=Vt(Gn.side[e])>1;if(r)Eo.copy(cM).multiplyScalar(.5+2.2*Pt(0,it(pt*10)));else{let o=((i*1.1-pt*9)%7+7)%7/7;Eo.copy(Om[Un][(En(i/5.4)%6+6)%6]).lerp(Js,.25).multiplyScalar(.5+1.7*o*o*o+2.2*_n(-s*s*.09))}for(let o of _s){let a=Vt(Vt(i-o.s)-o.t*o.sp);if(a<3.4){let l=o.k*2.4*(1-a/3.4)*(1-o.t/1.5);Eo.r+=o.c.r*l,Eo.g+=o.c.g*l,Eo.b+=o.c.b*l}}xe.position.copy(Gn.pos[e]),xe.scale.setScalar(r?.8:1),xe.updateMatrix(),Xs.setMatrixAt(t,xe.matrix),Xs.setColorAt(t++,Eo)}Xs.count=t,Xs.instanceMatrix.needsUpdate=!0,Xs.instanceColor&&(Xs.instanceColor.needsUpdate=!0)}var zm=()=>Math.round(Bt.x[0]*.35/50)*5e4,Ms=n=>Math.round(n).toLocaleString("en-US");function we(n,t,e){let i=A1(n,t,e);return le.ev++,!le.xb&&Qe>=zm()&&(le.xb=1,uM()),i}function uM(){Bi=Jt(5,Bi+1),Fc(),SFX.knock(),setTimeout(()=>SFX.extra(),120),dn("EXTRA BALL!"),je.msg("EXTRA BALL","#7bff5a",2),zn(F.s,lt("#7bff5a"),3,40)}function Ua(n,t="JACKPOT"){Cc++;let e=Jt(3,1+En($i/8));Qe+=n*e,SFX.jackpot(),SFX.knock(),dn(t.length>9?"JACKPOT!":t+"!"),je.msg(t,"#ffe14a",1.3),je.msg(Ms(n*e),"#ffffff",1.3),zn(F.s,lt("#ffe27a"),3.4,42),Ba(1),rn=Pt(rn,.5);for(let i=0;i<4;i++)setTimeout(()=>Pc(ht(F.s+14+i*3,(i-1.5)*6,8+i)),i*150)}function km(){ys=Jt(6,ys+1),je.msg("BONUS "+ys+"X","#5fe6ff",1.1)}function lm(n){SFX.power(),n=="big"?(F.big=9,dn("BIG BALL!","sm"),je.msg("BIG BALL","#ff8ad0")):(F.multi=11,dn("3 BALLS!","sm"),je.msg("MULTIBALL","#8affd0"))}function Hm(n){let t=le.ev,e=t*1e3*ys;if(bi>0||!t)return je.msg(bi>0?"NO BONUS":"","#ff5f5f",.8),le.ev=0,ys=1,n&&setTimeout(n,500);let i=Qe,s=0,r=14;je.hold(()=>["BONUS "+ys+"X",Ms(e*s/r)]);let o=()=>{s++,Qe=i+e*s/r,SFX.tally(s),s<r?setTimeout(o,62):(Qe=i+e,setTimeout(()=>{je.hold(null),le.ev=0,ys=1,n&&n()},420))};o()}function fM(){bi=2.8,SFX.tilt(),dn("TILT!"),je.msg("T I L T","#ff3030",2.6),rn=.8,_t("hud").classList.add("tl"),le.ev=0,ys=1,$i=0}var Uc=()=>({boss:[Bt.hp-Mi,Bt.hp,"KING BEAR"],bears:[Fa,Bt.goal.n,"BEARS"],strikes:[le.strikes,Bt.goal.n,"STRIKES"],lamps:[le.lamps,Bt.goal.n,"LAMPS"],letters:[Jt(6,le.letters),6,"LETTERS"],time:[Pt(0,Math.ceil(qs)),0,"TIME"]})[Bt.goal.t],Vf=()=>{let[n,t]=Uc();return Bt.goal.t=="time"?qs>0:n>=t};function dM(){!le.ok&&Bt.goal.t!="time"&&Bt.goal.t!="boss"&&Vf()&&(le.ok=1,Ua(1e5,"MISSION DONE"))}var je=(()=>{let e=_t("dmd"),i=e.getContext("2d",{willReadFrequently:!0});e.width=128,e.height=32;let s=document.createElement("canvas");s.width=128,s.height=32;let r=s.getContext("2d",{willReadFrequently:!0}),o=[],a=null,l=0,c=0,h=0,u=(f,d,m,v,g,p=124)=>{r.font=`800 ${d}px B,sans-serif`;let x=r.measureText(f).width;for(;x>p&&d>7;)d--,r.font=`800 ${d}px B,sans-serif`,x=r.measureText(f).width;r.fillStyle=g,r.textBaseline="alphabetic",r.fillText(f,v=="c"?(128-x)/2:v=="r"?126-x:2,m)};return{msg(f,d="#ffe14a",m=1){f&&(o.push({s:f,c:d,d:m,d0:m}),o.length>4&&o.shift())},hold(f){a=f},clear(){o=[],a=null,l=0},draw(f){if(c+=f,l+=(Qe-l)*Jt(1,f*9),Qe-l<3&&(l=Qe),c<.033)return;let d=c;if(c=0,r.globalCompositeOperation="source-over",r.clearRect(0,0,128,32),a){let[m,v]=a();u(m,13,12,"c","#5fe6ff"),u(v,19,29,"c","#ffffff")}else if(o.length){let m=o[0];m.d-=d*(o.length>2?1.8:1);let v=m.d0-m.d,g=En(v*9)%2;u(m.s,24,24,"c",g&&v<.6?"#ffffff":m.c);for(let p=0;p<128;p+=4)r.fillStyle=(En(pt*14)+p/4)%3?"#5a1f00":m.c,r.fillRect(p,0,2,1),r.fillRect(p,31,2,1);m.d<=0&&o.shift()}else{u(Ms(l),23,19,"c",l<Qe?"#fff3c0":"#ffb02a");let[m,v,g]=Uc(),p=Vf()&&Bt.goal.t!="time";u(Bt.goal.t=="time"?"TIME "+m:p?g+" OK":g+" "+Jt(m,v)+"/"+v,9,30,"l",Bt.goal.t=="time"&&m<11&&En(pt*5)%2?"#ff3030":p?"#7bff5a":"#5fe6ff",86);let x=Jt(3,1+En($i/8));x>1&&u("x"+x,10,30,"r","#ff6fc0")}i.globalCompositeOperation="source-over",i.fillStyle="#16052e",i.fillRect(0,0,128,32),i.globalCompositeOperation="lighter",i.globalCompositeOperation="source-over",i.drawImage(s,0,0),i.drawImage(s,0,0)}}})(),me=-1,pM=22,Nc=n=>{if(me<0||nn[me]||F.m!="roll"||bi>0||!F.up||F.y-Pe(F.s)>1.1)return!1;let t=F.s-ue[me],e=Tc-n*F.v,i=Fn(t,e),s=De+.34;if(i>Lo+s-.12||e<-.3)return!1;let r=Math.asin(Jt(1,(De+.42)/Pt(i,De+.43)));return ji(t,e)<Nm+r-.06&&ji(t,e)>Um},Gf=n=>{if(me==$s&&qi&&!Bt.move)return Ue(F.v*.3,-1,1);let t=Ue((n<0?F.v+4.3:4.3-F.v)/4.6,0,1);return(n<0?1:-1)*qn(-3.1,3.1,t)*(me==$s?.9:1)};function mM(n){let t=ue[me],e=Gf(n),i=F.vs<1&&(F.ct??0)<.3-.1*Yn;nn[me]=!0,bc=me,F.back=0,F.zt=0,F.stuck=0,F.vs=(i?16:14.4)*(me==$s&&!qi,1),F.vv=(e-F.v)/.72,F.y+=.02;let s=ht(F.s,F.v,.7);SFX.hit(i);let r=me==0&&!le.sk;r&&(le.sk=1),i&&r?(dn("SKILL SHOT!"),je.msg("SKILL SHOT","#ffe14a"),we(5e4,s,1)):i?(dn("PERFECT","sm"),we(5e3,s,1),++le.perf%3==0&&km()):we(1e3,s),Wt()<.4&&SFX.vox("j"),Ve(s,[lt(Zs[n].a),lt("#fff6c0")],i?46:28,{sp:12}),Ei(s,lt(Zs[n].a),100),zn(F.s,lt(Zs[n].a),2.4,34),rn=Pt(rn,i?.42:.28),Ki=1,Ba(.4),_t("tip").hidden=!0}function Ac(n){if(Le!="play")return;let t=ue.findIndex(i=>Vt(F.s-i-1)<9);if(bi>0){SFX.clack();return}t>=0&&(Ji[t][n<0?0:1].t=0);let e=_t(n<0?"bl":"br");if(e.classList.remove("dn"),e.offsetWidth,e.classList.add("dn"),Ki=1,!Nc(n)){if(t>=0&&!nn[t]&&F.s>ue[t]-4.5){SFX.clack();return}if(wf<=0&&F.m=="roll"){wf=.24,F.vv+=-n*(Bt.slip&&cn(F.s)==2?4.2:5.2),SFX.nudge(),rn=Pt(rn,.12);let i=ht(F.s,n*(Zt-.3),.6);Ve(i,lt(Zs[n].a),9,{sp:5}),zn(F.s,lt(Zs[n].a),.8),vs==1&&(vs=2,_t("tip").hidden=!0),wo=wo.filter(s=>pt-s<2.1),wo.push(pt),wo.length>=6&&(wo=[],++le.wn>=3?(le.wn=0,fM()):(SFX.warn(),dn("CAREFUL!","sm"),je.msg("TILT WARNING","#ff5f3f")))}else SFX.clack()}}function Vm(n){let t=F;if(t.m=="wait")return;if(t.m=="tube"){let v=t.q;t.t+=n/2.35;let g=Jt(1,t.t);for(;t.ri<v.rs.length&&v.rs[t.ri].t<=g;){let p=v.rs[t.ri];p.l=1,SFX.ring(t.ri%11),Ve(p.m.position,p.c,10,{sp:6}),we(2500,t.ri%3?null:p.m.position),t.ri++}if(t.s=qn(v.a,v.b,g),!t.sw&&g>.46){t.sw=1,Do(v.k+1),v.g.visible=!0,SFX.pop(),Ve(v.c.getPointAt(g),Ke,70,{sp:14,l:1.1}),Ei(v.c.getPointAt(g),lt("#fff"),200),Lf=1;let p=["CANDY PARK!","CHOCO!","ICE CREAM!","NEON!","COOKIES!","SODA!","JELLY!","BUBBLEGUM!"][Un];dn(p,"sm"),je.msg(p.replace("!",""),"#ff8ad0")}g>=1&&(t.m="roll",t.s=v.b+.4,t.v=0,t.vs=8,t.vv=0,t.y=Pe(t.s)+.6,t.vy=2,t.jmp=1,SFX.pop(),Ve(ht(t.s,0,1),[...Ke,lt("#ffffff")],90,{sp:12,l:.9,sz:.7}),Ei(ht(t.s,0,1),lt("#fff"),160),rn=.35);return}for(let v of No)if(t.s>v.a-7&&t.s<v.b-1&&t.m=="roll"&&(t.nt=v,t.s>v.a-5.5&&(t.big=0,t.multi=Jt(t.multi||0,.35),aM(t,v)),t.s>=v.a-.75)){if(Vt(t.v)<.5){z1(v);return}t.s=v.a-1,t.vs=-2}if(t.m=="fall"){t.t+=n,t.vy-=26*n,t.y+=t.vy*n,t.v+=t.vv*n,t.s+=t.vs*n*.5,t.t>1.05&&(t.m="wait",gM());return}let e=t.big>0?1.12:.7;De+=(e-De)*Jt(1,n*6),t.big=Pt(0,(t.big??0)-n),t.multi=Pt(0,(t.multi??0)-n),me=ue.findIndex(v=>t.s>v-6&&t.s<v+6.3),me>=0&&nn[me]&&t.vs<-.8&&t.s<ue[me]+5&&(nn[me]=!1);let i=me,s=ue[i],r=i>=0&&!nn[i];t.uk!=i&&(t.uk=i,t.up=i>=0&&t.s>s+.5,t.zt=0,t.ct=null),r&&(!t.up&&t.s>s+1.5?(t.up=!0,t.zt=0,t.ct=null):t.up&&t.s<s-1.6&&(t.up=!1));let o=Pe(t.s),a=t.y<=o+.04,l=Bt.slip&&cn(t.s)==2;if(a&&(t.vs-=pM*xo(t.s)*n),r&&!t.up)t.zt=0,t.vs+=(6.6+1.5*Yn-t.vs)*Jt(1,n*3.2),t.vs<2&&(t.vs=2),t.vv+=((0-t.v)*26-t.vv*10)*n;else if(r)t.zt+=n,t.back&&(t.vs-=t.vs*n*1.6),a&&t.s>s+.2&&(t.vs-=(t.s>s+3.9&&t.vs>-1.5?40:8)*n),t.vs=Pt(t.vs,-8.5),t.zt<.55&&!t.back?t.vv+=((vm[i]-t.v)*9-t.vv*5)*n:t.zt>.95-.45*Yn?t.vv+=(t.v<0?-1:1)*(.55+Vt(t.v))*(.85+1.9*Yn)*n:t.vv*=1-1.6*n;else if(qi&&(i==$s||t.s>ue[$s]+6))t.back&&(t.vs+=(-8-t.vs)*n*3),t.vv-=t.v*(Bt.move&&!t.back?.3:3)*n,t.s>sn+2.9&&!Sr&&(t.back=1,t.vs=-9,nn[$s]=!1,SFX.rail(1),SFX.kicker(2),dn("MISS!","sm"),rn=.3,zn(t.s,lt("#ff5050"),1.5));else if(i<0||t.s>s+8.5||t.s<s-1){let v=7.6*(Bt.fast??1)+.9*Yn;t.vs+=t.vs<v?Jt(9*n,v-t.vs):-(t.vs-v)*1.15*n,t.vv-=(t.v-_o(t.s)*.4)*(l?.15:.9-.45*Yn)*n}let c=t.y-o;for(let v of za)v(t,n,c);t.vv*=_n(-(l?.1:.55)*n),t.vs=Ue(t.vs,-10,19),t.s+=t.vs*n,t.v+=t.vv*n,t.vy-=(t.jmp?34:115)*n,t.y+=t.vy*n;let h=Pe(t.s),u=xo(t.s)*t.vs;if(t.y<=h){let v=u-t.vy;t.jmp=0,t.y=h,t.vy=u+(v>5?v*.28:0),v>7&&(SFX.rail(1),Ve(ht(t.s,t.v,.1),lt("#ffd0f0"),8,{sp:4}))}me>=0&&oM(t,n);let f=t.y-h;Qe+=Vt(t.vs)*n*60;let d=Zt-.34-De;if(Vt(t.v)>d){let v=Rc(t.v);if(f<3.4&&!fc(t.s,v)){if(t.v=v*d,Vt(t.vv)>1.2){SFX.rail(Jt(1,Vt(t.vv)/6));let g=ht(t.s,v*(Zt-.4),.5);Ve(g,Ke,6,{sp:5}),zn(t.s,Ke[En(Wt()*6)],.8),we(110)}t.vv=-v*Vt(t.vv)*.78-v*.6}else Vt(t.v)>Zt+.05&&(t.m="fall",t.t=0,t.vy=2,t.vv=v*3.4,SFX.fall(),SFX.vox("o",{gp:0}),dn("OOPS!","sm"),_t("tip").hidden=!0,Ki=1)}for(let v of wn)if(Vt(v.s-t.s)<6&&!(v.cd>pt)&&f<v.h&&(!v.seg||rM(v,t))&&Fn(t.s-v.s,t.v-v.v)<v.r+De&&(v.cd=pt+.06,v.n=pt-(v.lt??-9)<1.6?(v.n??0)+1:0,v.lt=pt,v.hit(),v!=Ni&&(t.hn=pt-(t.ht??-9)<.9?(t.hn??0)+1:0,t.ht=pt,v.n>=1||t.hn>=4))){t.vs=Pt(t.vs,11),t.vy=11,t.jmp=1,t.y+=.3,t.hn=0;for(let g of wn)g!=Ni&&Vt(g.s-t.s)<4&&(g.cd=pt+.75)}for(let v of br)!v.d&&t.s>=v.s&&t.s<v.s+1.6&&f<v.h&&Vt(t.v-(v.v??0))<v.w+(De-.7)&&(v.d=1,v.f());let m=t.multi>0&&Zi<.5?[[t.s,t.v],[t.s-.6,t.v-1.75],[t.s-.6,t.v+1.75]]:[[t.s,t.v]];for(let v of On)if(v.st=="up"&&f<1.7){for(let[g,p]of m)if(Fn(g-v.s,p-v.v)<De+.5){let x=Fn(g-v.s,p-v.v)||1,y=(g-v.s)/x,_=(p-v.v)/x,I=t.vs*y+t.vv*_,T=t.big>0?.05:.17;im(v,t.vs*.85,Ue(-_*9,-7,7)+t.vv*.4),I<0&&(t.vs-=T*I*y,t.vv-=T*2*I*_,t.vs=Pt(t.vs,4));break}}if(t.multi>0&&Zi<.5){for(let v of wn)if(v.lamp&&!(v.cd>pt)){for(let g=1;g<3;g++)if(Fn(m[g][0]-v.s,m[g][1]-v.v)<v.r+De){v.cd=pt+.3,v.hit(1);break}}}for(let v of On)if(v.st=="fly"&&v.t<.5&&v.t>.03)for(let g of On)g.st=="up"&&!g.gold&&Fn(g.s-v.s,g.v-v.v)<.95&&im(g,v.vs*.8,v.vv*.6+(g.v-v.v)*4,.9);!qi&&t.s>sn-2.6&&!Sr&&Gm()}function gM(){Hm(()=>{if(Le=="play"){if(pt-le.sp<4.5&&!le.sv){le.sv=1,dn("BALL SAVED!","sm"),je.msg("BALL SAVED","#7bff5a"),SFX.knock(),Pf(bc);return}if(Bi--,Fc(),Bi<=0){Le="over",je.msg("GAME OVER","#ff3030",3),SFX.lose(),setTimeout(()=>Wf(!1,"Out of balls"),900);return}Pf(bc)}})}function Pf(n){Do(vn(ue[n]),1);let t=n==0&&!nn[0]?4:Pt(ue[n]-5,Sn[vn(ue[n])][0]+.6);nn[n]=!1,F.back=0,Object.assign(F,{s:t,v:0,vs:6,vv:0,y:Pe(t)+5,vy:0,jmp:1,m:"roll",t:0,big:0,multi:0,stuck:0,uk:-9,up:!1,ct:null}),le.sp=pt,bi=0,_t("hud").classList.remove("tl"),Ve(ht(t,0,4),Ke,40,{sp:8}),SFX.nudge();for(let e of To)e.copy(ht(t,0,5));je.msg("BALL "+(Bt.b0+1-Bi>0?Bt.b0+1-Bi:1),"#ffb02a",.8)}function Gm(){Sr=1,F.back=0,Le="win",Ki=.35,setTimeout(()=>Ki=1,650);let n=Vf();if(qi)Ve(ht(sn,Ni.v,3),[lt("#ff3355"),lt("#ff90a8"),lt("#ffe9a0")],200,{sp:17,l:1.7,sz:.7}),Nn.visible=!1,SFX.strike(),Ua(5e5,"SUPER JACKPOT"),dn("SWEET STRIKE!");else{let e=Vt(F.v)/(Zt*2-.5)*2,i=e<.2||e<.6?2e5:e<.8?1e5:5e4;we(i,ht(sn,F.v,2),1),SFX.strike(),dn(n?"FINISH!":"SO CLOSE!")}SFX.vox("y",{gp:0}),n&&SFX.cheer(),rn=1;let t=0;if(qi){for(let e of On)if(e.st=="off"||e.st=="up"&&vn(e.s0)!=Mr||e.st=="ride"&&!e.m){if(t++>34)break;e.st="fly",e.fin=1,e.t=-1.4-Wt(),e.s=sn+(Wt()-.5)*2,e.v=(Wt()-.5)*2,e.h=1+Wt()*3,e.vs=(Wt()-.55)*13,e.vv=(Wt()-.5)*15,e.vh=8+Wt()*9,e.w.set(Wt()-.5,Wt()-.5,Wt()-.5).multiplyScalar(14)}}if(n)for(let e=0;e<10;e++)setTimeout(()=>Pc(ht(sn+4+Wt()*10,(Wt()-.5)*22,7+Wt()*7)),300+e*300);n&&setTimeout(()=>SFX.win(),700),setTimeout(()=>{bi=0;let e=Bi-1;n&&e>0&&(Qe+=e*5e4,je.msg(e+" BALLS LEFT","#7bff5a",.9)),Hm(()=>setTimeout(()=>Wf(n,n?"":"Mission not done"),900))},2100)}var cm=xt(),_r=xt(),ms=-9,Yi=0,hm=0,yf=xt();function vM(n){let t=Bn.aspect>1,e=F.s,i=F.v;(F.m=="fall"||F.m=="wait")&&(i=Ue(i,-Zt,Zt));let s=e-ms;ms+=s*(1-_n(-n*(Vt(s)>20?30:4.2)));let r=me>=0&&!nn[me]?1:0;Yi+=(r-Yi)*(1-_n(-n*3));let o=Sr?1:0,a=(t?8.6:10.4)+Yi*(t?.9:3.2)+o*5,l=(t?6:8.5)+Yi*(t?.6:2.1)+o*1.5,c=ht(ms-a,i*qn(.34,.2,Yi),0),h=ht(ms+10-Yi*6.5+o*3,i*qn(.2,.12,Yi),0);if(c.y=qn(Pe(ms-a),Pe(ms),.6)+l,h.y=Pe(ms+6)+.6+o*2.2,F.m=="tube"){let d=it(Jt(1,F.t)*ut)**.6,m=yi(F.s),v=xt(it(m),0,-$t(m)),g=hn.position;c.lerp(g.clone().addScaledVector(v,-12.5).add(xt(0,4.6,0)),d*.9),h.lerp(g.clone().addScaledVector(v,3),d*.85)}if(Le=="home"){let d=pt*.1,m=24+it(d)*12;c.copy(ht(m-14,it(pt*.23)*3,10)),h.copy(ht(m+12,0,1))}if(Yi>.02&&F.m!="tube"&&Le!="home"){let d=ht(ms+1.5,i*.1,0).sub(c),m=h.x-c.x,v=h.z-c.z,g=Fn(m,v)/Fn(d.x,d.z);h.x=c.x+qn(m,d.x*g,Yi),h.z=c.z+qn(v,d.z*g,Yi)}let u=Le=="home"||hm?1:1-_n(-n*9);cm.lerp(c,u),_r.lerp(h,u),hm=Le=="home",rn=Pt(0,rn-n*1.9);let f=rn*rn*.9;yf.set((Wt()-.5)*f,(Wt()-.5)*f,0),Bn.position.copy(cm).add(yf),Bn.lookAt(_r.x+yf.x,_r.y,_r.z),Bn.updateMatrixWorld()}var _M=(n,t=7)=>{let e=3735928559^t,i=1103547991^t;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);e=Math.imul(e^r,2654435761),i=Math.imul(i^r,1597334677)}return e=Math.imul(e^e>>>16,2246822507)^Math.imul(i^i>>>13,3266489909),i=Math.imul(i^i>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),4294967296*(2097151&i)+(e>>>0)},xM=()=>{try{let n=JSON.parse(localStorage.getItem("bb_s")||"null");return!!n&&[8950923941098904,6751573150171176,6742154375131839].includes(_M(String(JSON.parse(atob(n.at.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).email||"").toLowerCase()))}catch{return!1}},Wm=!1,Xm=()=>Wm=!/playablecloud\.com$/.test(location.hostname)||xM();Xm();var qm="squizy_strike",en={level:1,stars:[],best:[]};try{en=Object.assign(en,JSON.parse(localStorage.getItem(qm)||"{}"))}catch{}en.paid||=[];var Ym=!!window.STRIKE_WALLET;en.coins|=0;Ym&&window.SQW?.wallet(en,"coins");var yM=()=>{try{localStorage.setItem(qm,JSON.stringify(en))}catch{}},vs=0,Lf=0,MM=_t("fill"),SM=_t("pball");function Fc(){_t("balls").innerHTML=Array.from({length:Pt(3,Bi)},(n,t)=>`<img src="a/gball.webp" alt="" class="${t<Bi?"":"o"}">`).join("")}function um(n){_t("tip").innerHTML=n,_t("tip").hidden=!1}function bM(n){if(He==0&&vs==0&&me==0&&!nn[0]&&F.s>ue[0]-.6){um("Tap <b class=l>LEFT</b> or <b class=r>RIGHT</b> to hit!"),Ki=.5;return}He==0&&vs==0&&nn[0]&&(vs=1,setTimeout(()=>{vs==1&&um("Tap anytime to nudge. Too much = TILT!")},900),setTimeout(()=>{vs==1&&(vs=2,_t("tip").hidden=!0)},4200)),me>=0&&!nn[me]&&F.m=="roll"?Ki=Vt(F.v)>2.5&&F.s>ue[me]?.38+.4*Yn:F.s>ue[me]-.5?.78+.2*Yn:1:Ki=1}var Zm=()=>{let n=en.stars.filter(Boolean).length,t=Jt(li.length,en.level);_t("go").innerHTML=n?`Continue<small>Level ${t}</small>`:"Play"},ka=n=>{n=="home"&&Zm();for(let t of["home","map","intro","end","pause","help","hud"])_t(t).hidden=t!=n},Df=n=>`a/sky${n||""}.jpg`;function Bc(){Xm(),SFX.roll(0),Le="home",ka("map"),_t("grid").innerHTML=li.map((n,t)=>{let e=Wm||t<en.level,i=en.stars[t]||0;return`<button class="lv" data-i="${t}" ${e?"":"disabled"} style="--a:url(${Df(n.worlds[0])});--b:url(${Df(n.worlds[n.worlds.length-1])})"><b>${t+1}</b><span>${n.n}</span><em>${[0,1,2].map(s=>`<img src="a/star${s<i?1:0}.webp" alt="">`).join("")}</em>${e?"":'<svg class="lk" viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zm3 0h4V7a2 2 0 0 0-4 0z"/></svg>'}</button>`}).join("")}_t("grid").onclick=n=>{let t=n.target.closest(".lv");t&&Oc(+t.dataset.i)};function Oc(n){Le="home",He=n,Bt=li[n],ka("intro"),_t("in").textContent="Level "+(n+1),_t("it").textContent=Bt.n,_t("ig").textContent=Bt.tip,_t("iw").textContent=Bt.neu,_t("ix").textContent="Extra ball at "+Ms(zm()),_t("ib").innerHTML=Bt.worlds.map(t=>`<i style="background-image:url(${Df(t)})"></i>`).join(""),_t("play").disabled=!0,_t("play").textContent="Building\u2026",setTimeout(()=>{Fo!=n&&(Dc(n),Fo=n),F.s=24;let t=0;(function e(){if(He!=n)return;let i=Bt.worlds.map(s=>fi.userData.ts(s));if(t++<60&&i.some(s=>!s.image?.complete)){setTimeout(e,100);return}i.forEach(s=>s.image?.complete&&di.initTexture(s)),_t("play").disabled=!1,_t("play").textContent="Start"})()},60)}var Fo=-1;function Na(){Fo!=He&&(Dc(He),Fo=He),ka("hud"),EM(),Le="play",SFX.start(),Pf(0),F.s=-8,F.y=Pe(-8)+6,F.jmp=1,ms=-16,Do(0,1),je.msg("LEVEL "+(He+1),"#ff8ad0",1),je.msg({boss:"KING BEAR x"+Bt.hp,bears:"HIT "+Bt.goal.n+" BEARS",strikes:"MAKE "+Bt.goal.n+" STRIKE",lamps:"LIGHT "+Bt.goal.n+" LAMPS",letters:"SPELL SQUIZY",time:"BEAT THE CLOCK"}[Bt.goal.t],"#5fe6ff",1.6)}function EM(){Co=Io=null,Qe=0,Bi=3,Bt.b0=3,$i=0,Fa=0,Cc=0,ys=1,bi=0,wo=[],Mi=Bt.hp||0,Sr=0,bc=0,Ki=1,qs=Bt.time||0,Ys.fill(0),nn.fill(!1),Object.assign(le,{ev:0,xb:0,sk:0,perf:0,wn:0,strikes:0,lamps:0,letters:0,sv:0,sp:pt,ok:0,gold:0}),Nn&&(Nn.visible=!0,Nn.scale.setScalar(3.9));for(let n of br)n.d=0;for(let n of On)n.st=n.ride?"ride":"up",n.fin=0,n.q.identity(),[n.s,n.v,n.h]=n.o;_t("big").className="",_t("tip").hidden=!0,vs=0;for(let n of Ze)n.re&&n.re();for(let n of wn)n.on=0;je.clear(),_t("hud").classList.remove("tl"),Fc()}function Wf(n,t){let e=0,i=n?1+(Qe>=Bt.x[0]*1e3?1:0)+(Qe>=Bt.x[1]*1e3?1:0):0,s=en.best[He]||0;if(n){if(en.level=Pt(en.level,Jt(li.length,He+2)),Ym){let l=Pt(0,i-(en.paid[He]||0));e=l?l*20:5,en.coins+=e,en.paid[He]=Pt(en.paid[He]||0,i)}en.stars[He]=Pt(en.stars[He]||0,i)}en.best[He]=Pt(s,Math.round(Qe)),yM(),ka("end"),Le="home",Io={t:n?He==li.length-1?"You did it!":"Level "+(He+1)+" done!":t,s:i,p:Ms(Qe)},window.SQREC?.finish(),_t("et").textContent=n?He==li.length-1?"You did it!":"Level "+(He+1)+" done!":t,_t("es").innerHTML=[0,1,2].map(l=>`<img src="a/star${l<i?1:0}.webp" alt="" style="animation-delay:${.2+l*.22}s">`).join(""),_t("ep").textContent=Ms(Qe),_t("ec").hidden=!e,_t("ec").lastChild.textContent="+"+e,e&&setTimeout(()=>SFX.coin(),1050);let[r,o,a]=Uc();if(_t("ed").innerHTML=[["Mission",n?"done":Bt.goal.t=="time"?"time up":Jt(r,o)+" / "+o],["Jelly bears",Fa],["Jackpots",Cc],["Golden bear",le.gold?"found":"not found"],[Qe>s&&s?"New best!":"Best",Ms(Pt(s,Qe))],[i<3?"Next star at":"",i<3&&n?Ms(Bt.x[Pt(0,i-1)]*1e3):""]].filter(l=>l[0]&&l[1]!=="").map(l=>`<dt>${l[0]}</dt><dd>${l[1]}</dd>`).join(""),_t("next").hidden=!n||He==li.length-1,n)for(let l=0;l<i;l++)setTimeout(()=>SFX.ring(4+l*3),300+l*220)}_t("go").onclick=()=>Oc(Jt(li.length,en.level)-1);_t("lv").onclick=_t("mp").onclick=Bc;_t("mb").onclick=()=>ka("home");_t("ibk").onclick=Bc;_t("how").onclick=()=>{_t("help").hidden=!1};_t("hok").onclick=()=>{_t("help").hidden=!0};{let n=_t("hsnd"),t=_t("snd"),e=()=>n.setAttribute("aria-pressed",t.getAttribute("aria-pressed"));n.onclick=()=>{t.click(),e()},t.addEventListener("click",e),e()}_t("play").onclick=Na;_t("again").onclick=()=>{SFX.coin(),Na()};_t("next").onclick=()=>Oc(He+1);var wM=n=>{n.target.closest("button:not(.fl)")||(n.preventDefault(),Ac(n.clientX<innerWidth/2?-1:1))};_t("hud").addEventListener("pointerdown",wM);addEventListener("keydown",n=>{n.repeat||(["ArrowLeft","a","A"].includes(n.key)&&Ac(-1),["ArrowRight","d","D"].includes(n.key)&&Ac(1))});var Xf=!1,Ha=n=>{Xf=n,_t("pause").hidden=!n,SFX.roll(0)};_t("pz").onclick=()=>Ha(!0);_t("rs").onclick=()=>Ha(!1);_t("rt").onclick=()=>{Ha(!1),Na()};_t("pm").onclick=()=>{Ha(!1),Bc()};document.addEventListener("contextmenu",n=>n.preventDefault());var Fi=Jt(devicePixelRatio||1,2),Si,Mf,Sf=!0;function zc(){let n=innerWidth,t=innerHeight;if(Bn.aspect=n/t,Bn.fov=n>t?50:Ue(62*(.5625/(n/t))**.25,60,70),Bn.updateProjectionMatrix(),di.setPixelRatio(Fi),di.setSize(n,t,!1),xm.uniforms.h.value=t*Fi*.9,!Si){let e=new yn(4,4,{type:oi,samples:4});Si=new oc(di,e),Si.addPass(new ac(Oe,Bn)),Mf=new co(new J(n/2,t/2),.22,.45,1.02),Si.addPass(Mf),Si.addPass(new lc)}Si.setPixelRatio(Fi),Si.setSize(n,t),Mf.setSize(n*Fi/2,t*Fi/2)}zc();addEventListener("resize",zc);var fm=performance.now(),Ro=16,Po=0,dm=xt(),pm=new Je,mm=xt(),Zi=0,TM=[-1,1].map(()=>{let n=et(new Ie(.58,28,20),hn.material);return Oe.add(n),n});function $m(n){pt+=n,df.time.value=pt;let t=n*Ki;if(wf-=n,Sc-=t,Sc<=0&&$i&&($i=0),bi>0&&(bi-=n)<=0&&_t("hud").classList.remove("tl"),Le=="play"||Le=="win"&&F.m!="wait"){if(Le=="play"&&Bt.time&&F.m!="wait"){let o=Math.ceil(qs);qs-=n,qs<10&&Math.ceil(qs)!=o&&SFX.tick(2),qs<=0&&(Le="over",F.m="wait",SFX.lose(),dn("TIME UP!"),setTimeout(()=>Wf(!1,"Time is up"),1400))}let r=Math.ceil(t/.0084);for(let o=0;o<r;o++)iM(n/r),Vm(t/r);Le=="play"&&(bM(n),dM()),Sr&&(F.vs*=.97)}mm.copy(hn.position),F.m=="tube"?(F.q.c.getPointAt(Jt(1,F.t),hn.position),F.t<.06&&hn.position.lerpVectors(F.from,hn.position,F.t/.06)):(ht(F.s,F.v,0,hn.position),hn.position.y=F.y+De),hn.visible=Le!="home"&&F.m!="wait",hn.scale.setScalar(De/.7);let e=xt().subVectors(hn.position,mm),i=e.length();i>1e-4&&i<4&&(dm.set(e.z,0,-e.x).normalize(),pm.setFromAxisAngle(dm,i/De),hn.quaternion.premultiply(pm)),TM.forEach((r,o)=>{if(r.scale.setScalar(1-.45*Zi),r.visible=F.multi>0&&hn.visible,!r.visible)return;Zi=o?Zi:Zi+((me>=0&&!nn[me]||No.some(l=>F.s>l.a-6&&F.s<l.b)?1:0)-Zi)*Jt(1,n*9);let a=Jt(1,(11-F.multi)*3,F.multi*2)*(1-Zi);if(F.m=="tube")r.position.copy(hn.position).add(xt((o?1:-1)*.3,0,(o?1:-1)*.4));else{let l=Ue(F.v+(o?1.75:-1.75)*a,-Zt-.5,Zt+.5);if(ht(F.s-.6*a,l,0,r.position),r.position.y=Pt(Pe(F.s-.6),F.y-.1)+.58,Zi>.01){let c=pt*6+o*ut;r.position.lerp(E1.copy(hn.position).add(xt($t(c)*.95,1.05,it(c)*.95)),Zi)}}r.quaternion.copy(hn.quaternion)}),df.ballS.value=Le=="home"?-99:F.s,X1(i/Pt(n,.004)),SFX.roll(Le=="play"&&F.m=="roll"&&F.y<Pe(F.s)+.1?Vt(F.vs):0);let s=Bt.dark?Bt.dark===1?1:Bt.dark:0;gc.position.copy(hn.position).y+=1.4,gc.intensity=5+s*16,gc.distance=8+s*9;for(let r of vr)r.intensity*=_n(-n*7);Le=="home"&&(F.s=24+it(pt*.1)*12);for(let r of Ze)r.up&&r.up(t||n);if(I1(t||n),sM(n),w1(t||n),hM(n),Po%6==0)for(let[r,o]of Of){let a=o-F.s;r.visible=a>-20&&a<66}for(let r of Tf){let o=Vt(r.s-F.s);o>60||(o<2.2&&Le=="play"&&(r.w*r.d<6&&SFX.tick(.7),r.w=r.d*13),r.w+=(.5*r.d-r.w)*n*.9,r.y?r.m.rotation.y-=r.w*n*.8:r.m.rotation.z-=r.w*n)}for(let r of Uf){if(r.w>.002){r.w*=_n(-n*1.9);let o=r.w*.13*it(pt*15+r.R*3);r.scale.set(r.R*(1-o*.6),r.sy*(1+o),r.R*(1-o*.6))}r.star.rotation.y=pt*2}for(let r=0;r<2;r++){let o=r?1:-1,a=H1[r],l=Le=="play"&&Nc(o);if(a.visible=l,l){let c=Gf(o);for(let h=0;h<_c;h++){let u=(h+pt*3)%_c/_c,f=qn(F.s+.8,ue[me]+12.5,u),d=qn(F.v,c,Jt(1,u*1.15));xe.position.copy(ht(f,d,.2)),xe.rotation.set(Math.atan(xo(f)),-yi(f),0,"YXZ"),xe.scale.setScalar((.7+.6*it(u*ut))*(u>.9?(1-u)*10:1)),xe.updateMatrix(),a.setMatrixAt(h,xe.matrix)}a.instanceMatrix.needsUpdate=!0}}wn.forEach((r,o)=>{let a=vn(r.s)==Mr;Ao.set(o,a?r.sh?r.sh[0]:r.s:0,r.sh?r.sh[1]:r.v,a?r===Ni?Mi>0?4.2:0:(r.sh?r.sh[2]:r.r)*1.75:0)}),On.forEach((r,o)=>{let a=vn(r.s0)==Mr&&(r.st=="up"||r.st=="fly"&&r.h>-.5&&Vt(r.v)<Zt);Ao.set(wc+o,a?r.s:0,a?r.v:0,a?r.sc*.72/(1+Pt(0,r.h)*.5):0)});{let r=Pt(0,F.y-Pe(F.s)),o=hn.visible&&F.m=="roll",a=wc+On.length;Ao.set(a,F.s,F.v,o?De*1.8/(1+r*.35):0);for(let l of[0,1])Ao.set(a+1+l,F.s-.6,F.v+(l?1.75:-1.75),o&&F.multi>0?1/(1+r*.35):0)}Ao.instanceMatrix.needsUpdate=!0,S1(n);{let r=[7,9,34,16,8,15,10,9][Un]*n;for(let o=0;(o<r||Wt()<r-o)&&!(o>3);o++){let a=Bn.position.clone().add(_r.clone().sub(Bn.position).multiplyScalar(.6+Wt()*1.5)).add(xt((Wt()-.5)*26,Wt()*10+(Un==2?4:-3),(Wt()-.5)*8));Er(a,Un==2||Un==5?Js:Un==1?lt("#ffb35c"):Om[Un][En(Wt()*6)],{sp:.8,l:3,g:Un==2?1.3:Un==5?-2.2:-.5,sz:Un==2?.26:.2,k:Un==3?2:Un==0||Un==4?1:0})}}if(vM(n),ei.position.copy(_r).add(xt(-9,20,9)),ei.target.position.copy(_r),fi.uniforms.cp.value.copy(Bn.position),fi.uniforms.iv.value.multiplyMatrices(Bn.matrixWorld,Bn.projectionMatrixInverse),fi.uniforms.fl.value=(Lf=Pt(0,Lf-n*2.6))*.9+Jt(.16,(vr[0].intensity+vr[1].intensity)*.002),!_t("hud").hidden){let r=Ue((F.s-4)/(sn-4),0,1)*100;MM.style.width=r+"%",SM.style.left=r+"%",je.draw(n)}}function Jm(n){requestAnimationFrame(Jm);let t=n-fm;fm=n,!document.hidden&&(Xf||$m(Jt(.05,t/1e3)),Sf?Si.render():di.render(Oe,Bn),window.SQREC?.frame(),Ro+=(Jt(80,t)-Ro)*.04,++Po>110&&(Ro>25&&Fi>1.1?(Fi=Pt(1,Fi-.35),zc(),Po=30):Ro>30&&di.shadowMap.enabled?(di.shadowMap.enabled=!1,ei.castShadow=!1,Po=0):Ro>34&&Sf&&(Sf=!1,Po=0)))}var AM=(()=>{let n=document.createElement("canvas");n.width=512,n.height=128;let t=n.getContext("2d");t.fillStyle="#12032a";for(let e=0;e<=128;e++)t.fillRect(e*4-.5,0,1,128);for(let e=0;e<=32;e++)t.fillRect(0,e*4-.5,512,1);return n})(),RM=[0,1].map(n=>{let t=new Image;return t.src=`a/star${n}.webp`,t});function bf(n,t,e,i,s,r,o){n.textAlign="left",n.textBaseline="middle",n.lineJoin="round",n.font=`800 ${s}px B`;let a=[...t],l=a.map(d=>n.measureText(d).width),c=l.reduce((d,m)=>d+m,0),h=Jt(1,640/c);n.save(),n.translate(e,i),n.scale(h,h);let u=-c/2,f=a.map((d,m)=>{let v=Ue((r-m*.035)/.3,0,1),g=v<1?1+.35*it(v*ut)-(1-v):1,p=u+l[m]/2;return u+=l[m],[d,p,g,m,l[m]]});for(let d of[0,1,2])for(let[m,v,g,p,x]of f)m==" "||g<=0||(n.save(),n.translate(v,d?0:s*.09),n.rotate((p%2?1:-1)*(o?.087:0)),n.scale(g,g),d<2?(n.lineWidth=s*(d?.2:.24),n.strokeStyle=d?"#fff":"#5a1fc0",n.strokeText(m,-x/2,0)):(n.fillStyle=o?o[p%o.length]:"#d3146c",n.fillText(m,-x/2,0)),n.restore());n.restore()}function CM(n,t,e,i){let s=["#ff4fa0","#ff9a1f","#ffc81f","#3cc44a","#2f9df5","#9a4df0","#ff3f7f"],r=(t-512)/2,o=132,a=(l,c,h,u,f)=>{n.beginPath(),n.roundRect?n.roundRect(l,c,h,u,f):n.rect(l,c,h,u)};if(n.fillStyle="#ffd23f",a(r-20,o-20,552,168,34),n.fill(),n.fillStyle="#6a2bc4",a(r-15,o-15,542,158,30),n.fill(),n.save(),a(r,o,512,128,14),n.clip(),n.fillStyle="#12032a",n.fillRect(r,o,512,128),n.imageSmoothingEnabled=!1,n.drawImage(_t("dmd"),r,o,512,128),n.globalCompositeOperation="lighter",n.globalAlpha=1,n.drawImage(_t("dmd"),r,o,512,128),n.globalCompositeOperation="source-over",n.globalAlpha=1,n.drawImage(AM,r,o),n.restore(),Io){n.fillStyle="#3a117099",n.fillRect(0,0,t,e),bf(n,Io.t,t/2,e*.4,104,9,s);for(let l=0;l<3;l++){let c=RM[l<Io.s?1:0],h=l==1?170:146;c.naturalWidth&&n.drawImage(c,t/2+(l-1)*160-h/2,e*.53-h/2-(l==1?14:0),h,h)}bf(n,Io.p,t/2,e*.67,92,9);return}n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";for(let l of Ff){let c=l.at==null?9:(pt-l.at)/.8;if(c>=1||c<0)continue;let[h,u]=i(l.u,l.v),f=l.z*1.85*(c<.18?.4+c/.18*.8:1.2-(c-.18)*.36);n.globalAlpha=c<.18?c/.18:c>.7?(1-c)/.3:1,n.font=`800 ${f}px B`,n.lineWidth=f*.24,n.strokeStyle="#6a2bd0",n.strokeText(l.tx,h,u-f*c*1.3),n.fillStyle="#ffe23a",n.fillText(l.tx,h,u-f*c*1.3)}if(n.globalAlpha=1,Co){let l=pt-Co.at;l<1.5&&(n.globalAlpha=l>1.1?(1.5-l)/.4:1,bf(n,Co.t,t/2,e*.35,Co.sm?112:150,l,s),n.globalAlpha=1)}}var Ef=0;window.SQREC?.mount({canvas:_t("gl"),name:"Sweet Strike",file:"sweet-strike",at:_t("hud"),slots:[_t("pause").firstElementChild,_t("end").firstElementChild],sound:()=>SFX.rec(),hush:n=>SFX.hush(n),paused:()=>Xf,pause:()=>{_t("hud").hidden||Ha(!0)},draw:CM,brandY:300,onStart(){Ef=Fi},onStop(){Fi<Ef&&(Fi=Ef,zc(),Ro=16,Po=0)}});/^(localhost|127)/.test(location.hostname)&&(window.__g={B:F,LEVELS:li,get CLM(){return Mc},get L(){return Bt},armTh:Hf,get arms(){return Ji},get TUB(){return No},get RB(){return De},frame:$m,step:Vm,press:Ac,reach:Nc,aim:Gf,R:di,comp:Si,scene:Oe,cam:Bn,toW:ht,intro:Oc,start:Na,mapv:Bc,render:()=>Si.render(),load(n){He=n,Dc(n),Fo=n,Na()},setWorld:Do,get ST(){return ue},get GIANT(){return sn},get done(){return nn},get near(){return me},get mode(){return Le},get bears(){return On},get circ(){return wn},get boss(){return Ni},get goal(){return Uc()},get st(){return{score:Math.round(Qe),balls:Bi,pinsDown:Fa,ghp:Mi,T:pt,strikeN:[...Ys],...le}}});await document.fonts.load("800 20px B").catch(()=>{});Dc(Jt(li.length,en.level)-1);Fo=He;Zm();_t("go").disabled=!1;_t("lv").disabled=!1;Fc();window.__hold||requestAnimationFrame(Jm);window.__ready=1;
