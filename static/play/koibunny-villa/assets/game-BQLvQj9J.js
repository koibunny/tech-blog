import{$ as e,$n as t,A as n,An as r,B as i,Bn as a,C as o,Cn as s,D as c,Dn as l,E as u,En as d,Et as f,F as p,G as m,Gn as h,H as g,Hn as _,I as v,In as y,J as b,Jn as x,K as S,Kn as C,L as w,Ln as T,M as E,Mn as D,N as O,O as k,On as A,P as ee,Pn as j,Q as M,Qn as N,Rn as te,S as P,T as F,Tn as I,Tt as L,U as ne,Un as R,V as re,Vn as z,Wn as B,X as V,Xn as H,Y as ie,Yn as ae,Z as U,Zn as oe,_ as W,_n as se,_t as ce,an as le,at as ue,b as de,bn as fe,c as pe,cn as me,ct as he,dn as ge,dt as _e,er as G,et as K,f as ve,ft as ye,g as q,gn as be,gt as xe,h as Se,ht as Ce,i as we,in as Te,it as Ee,j as De,jn as Oe,k as ke,kn as Ae,l as J,ln as je,lt as Me,m as Ne,mt as Y,n as Pe,nn as X,nr as Fe,nt as Z,o as Ie,on as Le,ot as Re,p as ze,pt as Be,q as Ve,qn as He,r as Ue,rn as We,rr as Ge,rt as Ke,s as qe,st as Je,tr as Ye,tt as Xe,u as Ze,un as Qe,ut as $e,v as et,vn as tt,vt as nt,w as rt,wn as it,x as at,xn as ot,xt as st,y as ct,yn as lt,yt as ut,z as dt,zn as ft}from"./avatar-C6tBAycY.js";import{a as pt,c as mt,d as ht,f as gt,g as _t,h as vt,i as yt,l as bt,m as xt,n as St,o as Ct,p as wt,r as Tt,t as Et,u as Dt}from"./lab-panel-D4zCuXGY.js";function Ot(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function kt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},$={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new a(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new a(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},At={basic:{uniforms:G([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:G([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:G([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:G([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:G([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Se(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:G([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:G([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:G([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:G([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:G([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:G([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:G([$.common,$.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:G([$.lights,$.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};At.physical={uniforms:G([At.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new a(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new a},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new a},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var jt={r:0,b:0,g:0},Mt=new Xe,Nt=new K;Nt.set(-1,0,0,0,1,0,0,0,1);function Pt(e,t,n,r,i,a){let o=new Se(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new pe(1,1,1),new lt({name:`BackgroundCubeMaterial`,uniforms:C(At.backgroundCube.uniforms),vertexShader:At.backgroundCube.vertexShader,fragmentShader:At.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nt),l.material.toneMapped=q.getTransfer(i.colorSpace)!==se,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new ce(2,2),new lt({name:`BackgroundMaterial`,uniforms:C(At.background.uniforms),vertexShader:At.background.vertexShader,fragmentShader:At.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==se,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(jt,N(e)),n.buffers.color.setClear(jt.r,jt.g,jt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ft(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function It(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Lt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Fe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Fe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Fe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Rt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xe,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var zt=class extends B{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new de(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pe(5,5,5),i=new lt({name:`CubemapFromEquirect`,uniforms:C(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=b),new et(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Bt=256,Vt=3,Ht=20,Ut=256,Wt=16,Gt=3,Kt=new z,qt=new Se,Jt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new et(1,10,null),this._boxMesh=new Z(new pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Kt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(qt));let h=new et(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=en(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bt,H(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Bt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yt(e,!1,!1),n=Math.log2(e)-Vt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=en()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zt(),this._integrationMaterial=Qt());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Wt);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Gt)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ut*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$t());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Yt(e,t,n){return new zt(e,{minFilter:ie,generateMipmaps:t,type:i,colorSpace:U,depthBuffer:n})}function Xt(e,t,n){return new lt({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Zt(){return Xt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ut}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qt(){return Xt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wt}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $t(){return Xt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ht}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function en(){return Xt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tn(){return Xt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new zt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Jt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Jt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function rn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ge(`WebGLRenderer: `+e+` extension not supported.`),t}}}function an(e,t,n,i){let a={},o=new WeakMap,s=new FinalizationRegistry(e=>delete a[e]);function c(e){l(e.target)}function l(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,c),delete a[e.id],s.unregister(e);let r=o.get(e);r&&(t.remove(r),o.delete(e)),i.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function u(e,t){return a[t.id]===void 0&&(t.addEventListener(`dispose`,c),a[t.id]=new WeakRef(t),s.register(t,t.id,t),n.memory.geometries++),t}function d(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function f(e){let n=e.index,i=e.attributes.position,a=0;if(i===void 0)return;let s=n===null?i.array.length/3-1:n.array.length,c=new(i.count>=65535?r:Ae)(Math.ceil(s/3)*6,1),l=c.array;if(n!==null){let e=n.array;a=n.version;for(let t=0,n=0;t<s;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{a=i.version;for(let e=0,t=0;e<s;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=a;let u=o.get(e);u&&t.remove(u),o.set(e,c)}function p(e){let t=o.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&f(e)}else f(e);return o.get(e)}function m(){for(let e in a){let t=a[e].deref();t!==void 0&&l(t)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function on(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function sn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ae(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function cn(e,t,n){let r=new WeakMap,i=new _;function s(s,c,l){let u=s.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=d===void 0?0:d.length,p=r.get(c);if(p===void 0||p.count!==f){p!==void 0&&p.texture.dispose();let e=c.morphAttributes.position!==void 0,n=c.morphAttributes.normal!==void 0,s=c.morphAttributes.color!==void 0,l=c.morphAttributes.position||[],u=c.morphAttributes.normal||[],d=c.morphAttributes.color||[],m=0;e===!0&&(m=1),n===!0&&(m=2),s===!0&&(m=3);let h=c.attributes.position.count*m,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*f),v=new o(_,h,g,f);v.type=ee,v.needsUpdate=!0;let y=m*4;for(let t=0;t<f;t++){let r=l[t],a=u[t],o=d[t],c=h*g*4*t;for(let t=0;t<r.count;t++){let l=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[c+l+0]=i.x,_[c+l+1]=i.y,_[c+l+2]=i.z,_[c+l+3]=0),n===!0&&(i.fromBufferAttribute(a,t),_[c+l+4]=i.x,_[c+l+5]=i.y,_[c+l+6]=i.z,_[c+l+7]=0),s===!0&&(i.fromBufferAttribute(o,t),_[c+l+8]=i.x,_[c+l+9]=i.y,_[c+l+10]=i.z,_[c+l+11]=o.itemSize===4?i.w:1)}}p={count:f,texture:v,size:new a(h,g)},r.set(c,p);function b(){v.dispose(),r.delete(c),c.removeEventListener(`dispose`,b)}c.addEventListener(`dispose`,b)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,`morphTexture`,s.morphTexture,n);else{let t=0;for(let e=0;e<u.length;e++)t+=u[e];let n=c.morphTargetsRelative?1:1-t;l.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),l.getUniforms().setValue(e,`morphTargetInfluences`,u)}l.getUniforms().setValue(e,`morphTargetsTexture`,p.texture,n),l.getUniforms().setValue(e,`morphTargetsTextureSize`,p.size)}return{update:s}}function ln(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var un={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dn(e,t,n,r,a,o){let s=new B(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,d=null,f=null,p=new Ze;p.setAttribute(`position`,new O([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute(`uv`,new O([0,2,0,0,2,0],2));let m=new Te({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Z(p,m),g=new Be(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){s.setSize(e,t),l!==null&&l.setSize(e,t),d!==null&&d.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=s.width,n=s.height;S.length>0&&l===null&&(l=new B(t,n,{type:i,depthBuffer:!1,stencilBuffer:!1}),d=new B(t,n,{type:i,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&f===null&&(f=new c(t,n),o===!0&&(f.format=u,f.type=j)),s.dispose(),s.depthTexture=r?f:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(f)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(s),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,y=!0;let n=s,r=l;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===l?d:l))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,m.defines={},q.getTransfer(_)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=un[v];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(h,g),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),p.dispose(),m.dispose()}}var fn=new I,pn=new c(1,1),mn=new ct(1),hn=new o,gn=new P,_n=new de,vn=[],yn=[],bn=new Float32Array(16),xn=new Float32Array(9),Sn=new Float32Array(4);function Cn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vn[i];if(a===void 0&&(a=new Float32Array(i),vn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Tn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function En(e,t){let n=yn[t];n===void 0&&(n=new Int32Array(t),yn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Dn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function On(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wn(n,t))return;e.uniform2fv(this.addr,t),Tn(n,t)}}function kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wn(n,t))return;e.uniform3fv(this.addr,t),Tn(n,t)}}function An(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wn(n,t))return;e.uniform4fv(this.addr,t),Tn(n,t)}}function jn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Tn(n,t)}else{if(wn(n,r))return;Sn.set(r),e.uniformMatrix2fv(this.addr,!1,Sn),Tn(n,r)}}function Mn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Tn(n,t)}else{if(wn(n,r))return;xn.set(r),e.uniformMatrix3fv(this.addr,!1,xn),Tn(n,r)}}function Nn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Tn(n,t)}else{if(wn(n,r))return;bn.set(r),e.uniformMatrix4fv(this.addr,!1,bn),Tn(n,r)}}function Pn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wn(n,t))return;e.uniform2iv(this.addr,t),Tn(n,t)}}function In(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wn(n,t))return;e.uniform3iv(this.addr,t),Tn(n,t)}}function Ln(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wn(n,t))return;e.uniform4iv(this.addr,t),Tn(n,t)}}function Rn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wn(n,t))return;e.uniform2uiv(this.addr,t),Tn(n,t)}}function Bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wn(n,t))return;e.uniform3uiv(this.addr,t),Tn(n,t)}}function Vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wn(n,t))return;e.uniform4uiv(this.addr,t),Tn(n,t)}}function Hn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Un(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Hn(pn):fn,n.setTexture2D(t||a,i)}function Wn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gn,i)}function Gn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Hn(mn):_n,n.setTextureCube(t||a,i)}function Kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hn,i)}function qn(e){switch(e){case 5126:return Dn;case 35664:return On;case 35665:return kn;case 35666:return An;case 35674:return jn;case 35675:return Mn;case 35676:return Nn;case 5124:case 35670:return Pn;case 35667:case 35671:return Fn;case 35668:case 35672:return In;case 35669:case 35673:return Ln;case 5125:return Rn;case 36294:return zn;case 36295:return Bn;case 36296:return Vn;case 35678:case 36198:case 36298:case 36306:case 35682:return Un;case 35679:case 36299:case 36307:return Wn;case 35680:case 36300:case 36308:case 36293:return Gn;case 36289:case 36303:case 36311:case 36292:return Kn}}function Jn(e,t){e.uniform1fv(this.addr,t)}function Yn(e,t){let n=Cn(t,this.size,2);e.uniform2fv(this.addr,n)}function Xn(e,t){let n=Cn(t,this.size,3);e.uniform3fv(this.addr,n)}function Zn(e,t){let n=Cn(t,this.size,4);e.uniform4fv(this.addr,n)}function Qn(e,t){let n=Cn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $n(e,t){let n=Cn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function er(e,t){let n=Cn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tr(e,t){e.uniform1iv(this.addr,t)}function nr(e,t){e.uniform2iv(this.addr,t)}function rr(e,t){e.uniform3iv(this.addr,t)}function ir(e,t){e.uniform4iv(this.addr,t)}function ar(e,t){e.uniform1uiv(this.addr,t)}function or(e,t){e.uniform2uiv(this.addr,t)}function sr(e,t){e.uniform3uiv(this.addr,t)}function cr(e,t){e.uniform4uiv(this.addr,t)}function lr(e,t,n){let r=this.cache,i=t.length,a=En(n,i);wn(r,a)||(e.uniform1iv(this.addr,a),Tn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Hn(pn):fn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ur(e,t,n){let r=this.cache,i=t.length,a=En(n,i);wn(r,a)||(e.uniform1iv(this.addr,a),Tn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gn,a[e])}function dr(e,t,n){let r=this.cache,i=t.length,a=En(n,i);wn(r,a)||(e.uniform1iv(this.addr,a),Tn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Hn(mn):_n;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fr(e,t,n){let r=this.cache,i=t.length,a=En(n,i);wn(r,a)||(e.uniform1iv(this.addr,a),Tn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hn,a[e])}function pr(e){switch(e){case 5126:return Jn;case 35664:return Yn;case 35665:return Xn;case 35666:return Zn;case 35674:return Qn;case 35675:return $n;case 35676:return er;case 5124:case 35670:return tr;case 35667:case 35671:return nr;case 35668:case 35672:return rr;case 35669:case 35673:return ir;case 5125:return ar;case 36294:return or;case 36295:return sr;case 36296:return cr;case 35678:case 36198:case 36298:case 36306:case 35682:return lr;case 35679:case 36299:case 36307:return ur;case 35680:case 36300:case 36308:case 36293:return dr;case 36289:case 36303:case 36311:case 36292:return fr}}var mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qn(t.type)}},hr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pr(t.type)}},gr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_r=/(\w+)(\])?(\[|\.)?/g;function vr(e,t){e.seq.push(t),e.map[t.id]=t}function yr(e,t,n){let r=e.name,i=r.length;for(_r.lastIndex=0;;){let a=_r.exec(r),o=_r.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vr(n,l===void 0?new mr(s,e,t):new hr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gr(s),vr(n,e)),n=e}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sr=37297,Cr=0;function wr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tr=new K;function Er(e){q._getMatrix(Tr,q.workingColorSpace,e);let t=`mat3( ${Tr.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case M:return[t,`LinearTransferOETF`];case se:return[t,`sRGBTransferOETF`];default:return Fe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Dr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wr(e.getShaderSource(t),r)}return i}function Or(e,t){let n=Er(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var kr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ar(e,t){let n=kr[t];return n===void 0?(Fe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var jr=new z;function Mr(){return q.getLuminanceCoefficients(jr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${jr.x.toFixed(4)}, ${jr.y.toFixed(4)}, ${jr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Nr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ir).join(`
`)}function Pr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Fr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ir(e){return e!==``}function Lr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Br(e){return e.replace(zr,Vr)}function Vr(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Br(n)}var Hr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ur(e){return e.replace(Hr,Wr)}function Wr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Gr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Kr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function qr(e){return Kr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Jr={302:`ENVMAP_MODE_REFRACTION`};function Yr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Jr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Xr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Zr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Xr[e.combine]||`ENVMAP_BLENDING_NONE`}function Qr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=qr(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Yr(n),d=Zr(n),f=Nr(n),p=Pr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ir).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ir).join(`
`),g.length>0&&(g+=`
`)):(h=[Gr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ir).join(`
`),g=[Gr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:Ar(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,Or(`linearToOutputTexel`,n.outputColorSpace),Mr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ir).join(`
`)),o=Br(o),o=Lr(o,n),o=Rr(o,n),s=Br(s),s=Lr(s,n),s=Rr(s,n),o=Ur(o),s=Ur(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xr(i,i.VERTEX_SHADER,v),x=xr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Dr(i,b,`vertex`),n=Dr(i,x,`fragment`);ae(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Fe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new br(i,m),w=Fr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var $r=0,ei=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ti(e),t.set(e,n)),n}},ti=class{constructor(e){this.id=$r++,this.code=e,this.usedTimes=0}};function ni(e){return e===1030||e===37490||e===36285}function ri(e,t,n,r,i,a){let o=new m,s=new ei,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Fe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=At[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,I=!!i.aoMap,L=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,re=!!i.displacementMap,z=!!i.emissiveMap,B=!!i.metalnessMap,V=!!i.roughnessMap,H=i.anisotropy>0,ie=i.clearcoat>0,ae=i.diffuseRoughness>0,U=i.dispersion>0,oe=i.retroreflectivity>0,W=i.iridescence>0,se=i.sheen>0,ce=i.transmission>0,le=H&&!!i.anisotropyMap,ue=ie&&!!i.clearcoatMap,de=ie&&!!i.clearcoatNormalMap,fe=ie&&!!i.clearcoatRoughnessMap,pe=ae&&!!i.diffuseRoughnessMap,me=W&&!!i.iridescenceMap,he=W&&!!i.iridescenceThicknessMap,ge=se&&!!i.sheenColorMap,_e=se&&!!i.sheenRoughnessMap,G=!!i.specularMap,K=!!i.specularColorMap,ve=!!i.specularIntensityMap,ye=ce&&!!i.transmissionMap,be=ce&&!!i.thicknessMap,xe=!!i.gradientMap,Se=!!i.alphaMap,Ce=i.alphaTest>0,we=!!i.alphaHash,Te=!!i.extensions,Ee=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=e.toneMapping);let De=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Oe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?De.length-1:null,envMapSize:F?De[0].width:null,aoMap:I,lightMap:L,bumpMap:ne,normalMap:R,displacementMap:re,emissiveMap:z,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&ni(i.normalMap.format),metalnessMap:B,roughnessMap:V,anisotropy:H,anisotropyMap:le,clearcoat:ie,clearcoatMap:ue,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,diffuseRoughness:ae,diffuseRoughnessMap:pe,dispersion:U,retroreflection:oe,iridescence:W,iridescenceMap:me,iridescenceThicknessMap:he,sheen:se,sheenColorMap:ge,sheenRoughnessMap:_e,specularMap:G,specularColorMap:K,specularIntensityMap:ve,transmission:ce,transmissionMap:ye,thicknessMap:be,gradientMap:xe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:B&&p(i.metalnessMap.channel),roughnessMapUv:V&&p(i.roughnessMap.channel),anisotropyMapUv:le&&p(i.anisotropyMap.channel),clearcoatMapUv:ue&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:de&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:_e&&p(i.sheenRoughnessMap.channel),specularMapUv:G&&p(i.specularMap.channel),specularColorMapUv:K&&p(i.specularColorMap.channel),specularIntensityMapUv:ve&&p(i.specularIntensityMap.channel),transmissionMapUv:ye&&p(i.transmissionMap.channel),thicknessMapUv:be&&p(i.thicknessMap.channel),alphaMapUv:Se&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(R||H),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Se),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Te&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Te&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=f[e.type],n;if(t){let e=At[t];n=Oe.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Qr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function ii(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ai(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function si(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ai),r.length>1&&r.sort(t||oi),i.length>1&&i.sort(t||oi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ci(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new si,e.set(t,[i])):n>=r.length?(i=new si,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function li(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new Se};break;case`SpotLight`:n={position:new z,direction:new z,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new Se,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new Se,groundColor:new Se};break;case`RectAreaLight`:n={color:new Se,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function ui(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var di=0;function fi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pi(e){let t=new li,n=ui(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new Xe,o=new Xe;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(fi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=di++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function mi(e){let t=new pi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function hi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mi(e),t.set(n,[a])):r>=i.length?(a=new mi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var gi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_i=`uniform sampler2D shadow_pass;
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
}`,vi=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],yi=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],bi=new Xe,xi=new z,Si=new z;function Ci(e,t,n){let r=new v,o=new a,s=new a,l=new _,u=new Ee,d=new ue,f={},p=n.maxTextureSize,m={0:1,1:0,2:2},h=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new a},radius:{value:4}},vertexShader:gi,fragmentShader:_i}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ze;x.setAttribute(`position`,new J(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Z(x,h),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,a){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(Fe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=w!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],f=d.shadow;if(f===void 0){Fe(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;o.copy(f.mapSize);let g=f.getFrameExtents();o.multiply(g),s.copy(f.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(s.x=Math.floor(p/g.x),o.x=s.x*g.x,f.mapSize.x=s.x),o.y>p&&(s.y=Math.floor(p/g.y),o.y=s.y*g.y,f.mapSize.y=s.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(d.isPointLight){Fe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new B(o.x,o.y,{format:X,type:i,minFilter:b,magFilter:b,generateMipmaps:!1}),f.map.texture.name=d.name+`.shadowMap`,f.map.depthTexture=new c(o.x,o.y,ee),f.map.depthTexture.name=d.name+`.shadowMapDepth`,f.map.depthTexture.format=F,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Me,f.map.depthTexture.magFilter=Me}else d.isPointLight?(f.map=new zt(o.x),f.map.depthTexture=new ct(o.x,y)):(f.map=new B(o.x,o.y),f.map.depthTexture=new c(o.x,o.y,y)),f.map.depthTexture.name=d.name+`.shadowMap`,f.map.depthTexture.format=F,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=b,f.map.depthTexture.magFilter=b):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Me,f.map.depthTexture.magFilter=Me);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==o.x||f.map.height!==o.y)&&f.map.setSize(o.x,o.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();d.isPointLight!==!0&&f.updateMatrices(d,a);let x=f.camera.layers.mask&4294967294?f.camera.layers:a.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(d.isPointLight){let e=f.camera,n=f.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),xi.setFromMatrixPosition(d.matrixWorld),e.position.copy(xi),Si.copy(e.position),Si.add(vi[t]),e.up.copy(yi[t]),e.lookAt(Si),e.updateMatrixWorld(),n.makeTranslation(-xi.x,-xi.y,-xi.z),bi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(bi,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);l.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(l)}r=f.getFrustum(t),D(n,a,i,d,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&T(f,a),f.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(u,d,f)};function T(n,r){let a=t.update(S);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new B(o.x,o.y,{format:X,type:i}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,h,S,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,g,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],i,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wi(e,t){function n(){let t=!1,n=new _,r=null,i=new _(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new Se(0,0,0),E=0,D=!1,O=null,k=null,A=null,ee=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,te=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=te>=1);let F=null,I={},L=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),R=new _().fromArray(L),re=new _().fromArray(ne);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),V(e.DEPTH_TEST),o.setFunc(3),ue(!1),de(1),V(e.CULL_FACE),ce(0);function V(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function H(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ie(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function U(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function oe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let W={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};W[103]=e.MIN,W[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(H(e.BLEND),g=!1);else if(g===!1&&(V(e.BLEND),g=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ae(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ae(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ae(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ae(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(W[n],W[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function le(t,n){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ue(r),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)}function ue(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function de(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function fe(t){t!==A&&(N&&e.lineWidth(t),A=t)}function pe(t,n,r){t?(V(e.POLYGON_OFFSET_FILL),(ee!==n||j!==r)&&(ee=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):H(e.POLYGON_OFFSET_FILL)}function me(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)}function he(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function ge(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)}function _e(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function G(){try{e.compressedTexImage2D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function K(){try{e.compressedTexImage3D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function ve(){try{e.texSubImage2D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function ye(){try{e.texSubImage3D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function be(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function xe(){try{e.texStorage2D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function Te(){try{e.texImage3D(...arguments)}catch(e){ae(`WebGLState:`,e)}}function Ee(t){return d[t]===void 0?e.getParameter(t):d[t]}function De(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Oe(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function ke(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function J(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new Se(0,0,0),E=0,D=!1,O=null,k=null,A=null,ee=null,j=null,R.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:V,disable:H,bindFramebuffer:ie,drawBuffers:U,useProgram:oe,setBlending:ce,setMaterial:le,setFlipSided:ue,setCullFace:de,setLineWidth:fe,setPolygonOffset:pe,setScissorTest:me,activeTexture:he,bindTexture:ge,unbindTexture:_e,compressedTexImage2D:G,compressedTexImage3D:K,texImage2D:we,texImage3D:Te,pixelStorei:De,getParameter:Ee,updateUBOMapping:Ae,uniformBlockBinding:J,texStorage2D:xe,texStorage3D:Ce,texSubImage2D:ve,texSubImage3D:ye,compressedTexSubImage2D:q,compressedTexSubImage3D:be,scissor:Oe,viewport:ke,reset:je}}function Ti(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new a,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):x(`canvas`)}function S(e,t,n){let r=1,i=J(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Fe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Fe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Fe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Fe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?M:q.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Fe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function ee(e){N(e.target)}function j(e){te(e.target)}function N(e){e.removeEventListener(`dispose`,ee),A(e),F(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function te(e){e.removeEventListener(`dispose`,j),A(e),L(e)}function P(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):N(t))}g.clear(),p.clear()}function F(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],s.memory.textures--}function L(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&N(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let ne=0;function R(){ne=0}function re(){return ne}function z(e){ne=e}function B(){let e=ne;return e>=i.maxTextures&&Fe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e}function H(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function U(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Fe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Fe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{G(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function W(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?G(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function se(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?G(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?K(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[je]:e.REPEAT,[Ne]:e.CLAMP_TO_EDGE,[he]:e.MIRRORED_REPEAT},ue={[Me]:e.NEAREST,[_e]:e.NEAREST_MIPMAP_NEAREST,[$e]:e.NEAREST_MIPMAP_LINEAR,[b]:e.LINEAR,[V]:e.LINEAR_MIPMAP_NEAREST,[ie]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Fe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),k(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=H(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function G(t,a,s){let c=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,a),d=a.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(d);if(d.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=q.getPrimaries(q.workingColorSpace),r=a.colorSpace===``?null:q.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let t=S(a.image,!1,i.maxTextureSize);t=Ae(a,t);let r=o.convert(a.format,a.colorSpace),m=o.convert(a.type),h=E(a.internalFormat,r,m,a.normalized,a.colorSpace,a.isVideoTexture);fe(c,a);let g,_=a.mipmaps,v=a.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=d.dataReady,x=O(a,t);if(a.isDepthTexture)h=D(a.format===u,a.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(a.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);a.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height),b&&ge(a,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,t.depth);for(let i=0,o=_.length;i<o;i++)if(g=_[i],a.format!==1023){if(r!==null){if(v){if(b){if(a.layerUpdates.size>0){let t=oe(g.width,g.height,a.format,a.type);for(let o of a.layerUpdates){let a=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,o,g.width,g.height,1,r,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else Fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],a.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?Fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(a.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,t.width,t.height,t.depth),b){if(a.layerUpdates.size>0){let i=oe(t.width,t.height,a.format,a.type);for(let o of a.layerUpdates){let a=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,m,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(a.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(a.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(a.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(a),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=J(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);a.generateMipmaps=!1}else if(v){if(y){let r=J(t);n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);C(a)&&a.mipmapsAutoUpdate===!0&&w(c),f.__version=d.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function K(t,a,s){if(a.image.length!==6)return;let c=pe(t,a),l=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(l);if(l.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=q.getPrimaries(q.workingColorSpace),r=a.colorSpace===``?null:q.getPrimaries(a.colorSpace),f=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=S(a.image[e],!0,i.maxCubemapSize):h[e]=m?a.image[e].image:a.image[e],h[e]=Ae(a,h[e]);let g=h[0],_=o.convert(a.format,a.colorSpace),v=o.convert(a.type),y=E(a.internalFormat,_,v,a.normalized,a.colorSpace),b=a.isVideoTexture!==!0,x=d.__version===void 0||c===!0,T=l.dataReady,k=O(a,g);fe(e.TEXTURE_CUBE_MAP,a);let A;if(a.isDepthTexture){if(y=D(a.format===u,a.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];a.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?Fe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=a.mipmaps,b&&x){A.length>0&&k++;let t=J(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}C(a)&&a.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),d.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function ve(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Oe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,De(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=E(a.internalFormat,s,l,a.normalized,a.colorSpace);Oe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):U(i.depthTexture,0);let u=s.__webglTexture,d=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Oe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Oe(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)}function Ce(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Oe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),fe(c,o),ve(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),C(o)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)}function we(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}}let Te=[];function Ee(t){if(t.samples>0){if(Oe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function De(e){return Math.min(i.maxSamples,e.samples)}function Oe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Fe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ae(`WebGLTextures: Unsupported texture color space:`,n)),t}function J(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=B,this.resetTextureUnits=R,this.getTextureUnits=re,this.setTextureUnits=z,this.setTexture2D=U,this.setTexture2DArray=W,this.setTexture3D=se,this.setTextureCube=ce,this.rebindTextures=Se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Oe,this.dispose=P}function Ei(e,t){function n(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Di=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oi=`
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

}`,ki=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new E(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:Di,fragmentShader:Oi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ai=class extends De{constructor(e,t){super();let n=this,r=null,i=1,o=null,s=`local-floor`,l=1,d=null,f=null,p=null,m=null,g=null,v=null,b=typeof XRWebGLBinding<`u`,x=new ki,S={},C=t.getContextAttributes(),w=null,T=null,O=[],k=[],A=new a,ee=null,M=null,N=new Ce;N.viewport=new _;let te=new Ce;te.viewport=new _;let P=[N,te],I=new Ie,ne=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=O[e];return t===void 0&&(t=new h,O[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=O[e];return t===void 0&&(t=new h,O[e]=t),t.getGripSpace()},this.getHand=function(e){let t=O[e];return t===void 0&&(t=new h,O[e]=t),t.getHandSpace()};function re(e){let t=k.indexOf(e.inputSource);if(t===-1)return;let n=O[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function z(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,z),r.removeEventListener(`inputsourceschange`,V);for(let e=0;e<O.length;e++){let t=k[e];t!==null&&(k[e]=null,O[e].disconnect(t))}ne=null,R=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),g=null,m=null,p=null,r=null,T=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(A.width,A.height,!1),M!==null){let e=M.camera;e.fov=M.fov,e.zoom=M.zoom,e.updateProjectionMatrix(),M=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Fe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&Fe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?g:m},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(a){if(r=a,r!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,z),r.addEventListener(`inputsourceschange`,V),C.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(A),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?u:F,a=C.stencil?j:y);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};p=this.getBinding(),m=p.createProjectionLayer(s),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),T=new B(m.textureWidth,m.textureHeight,{format:L,type:D,depthTexture:new c(m.textureWidth,m.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};g=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new B(g.framebufferWidth,g.framebufferHeight,{format:L,type:D,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),d=null,o=await r.requestReferenceSpace(s),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=k.indexOf(n);r>=0&&(k[r]=null,O[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=k.indexOf(n);if(r===-1){for(let e=0;e<O.length;e++)if(e>=k.length){k.push(n),r=e;break}else if(k[e]===null){k[e]=n,r=e;break}if(r===-1)break}let i=O[r];i&&i.connect(n)}}function H(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),I.near=te.near=N.near=t,I.far=te.far=N.far=n,(ne!==I.near||R!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),ne=I.near,R=I.far),I.layers.mask=e.layers.mask|6,N.layers.mask=I.layers.mask&-5,te.layers.mask=I.layers.mask&-3;let i=e.parent,a=I.cameras;H(I,i);for(let e=0;e<a.length;e++)H(a[e],i);I.projectionMatrix.copy(N.projectionMatrix),I.projectionMatrixInverse.copy(N.projectionMatrixInverse),M===null&&e.isPerspectiveCamera&&(M={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,I,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(m!==null||g!==null)return l},this.setFoveation=function(e){l=e,m!==null&&(m.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(e){return S[e]};let ae=null;function U(t,i){if(f=i.getViewerPose(d||o),v=i,f!==null){let t=f.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==I.cameras.length&&(I.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(g!==null)a=g.getViewport(r);else{let t=p.getViewSubImage(m,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=P[n];o===void 0&&(o=new Ce,o.layers.enable(n),o.viewport=new _,P[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(I.matrix.copy(o.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),i===!0&&I.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new E,S[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<O.length;e++){let t=k[e],n=O[e];t!==null&&n!==void 0&&n.update(t,i,d||o)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}let oe=new Ot;oe.setAnimationLoop(U),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},ji=new Xe,Mi=new K;Mi.set(-1,0,0,0,1,0,0,0,1);function Ni(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,N(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ji.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Mi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Pi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Fe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Fe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Fi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function Li(){return Ii===null&&(Ii=new rt(Fi,16,16,X,i),Ii.name=`DFG_LUT`,Ii.minFilter=b,Ii.magFilter=b,Ii.wrapS=Ne,Ii.wrapT=Ne,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Ri=class{constructor(e={}){let{canvas:n=He(),context:r=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=D}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=r.getContextAttributes().alpha}else g=s;let b=h,x=new Set([f,We,me]),S=new Set([D,y,ft,j,T,te]),C=new Uint32Array(4),E=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},k=null,A=null,ee=[],M=[],N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,L=null,ne=null,re=null;this._outputColorSpace=be;let V=0,H=0,U=null,oe=-1,W=null,se=new _,ce=new _,le=null,ue=new Se(0),de=0,fe=n.width,pe=n.height,he=1,ge=null,_e=null,G=new _(0,0,fe,pe),K=new _(0,0,fe,pe),ve=!1,ye=new v,xe=new w,Ce=!1,we=!1,Te=new Xe,Ee=new z,De=new _,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return U===null?he:1}let J=r;function je(e,t){return n.getContext(e,t)}let Me,Ne,Y,Pe,X,Z,Ie,Le,Re,ze,Be,Ve,Ue,Ge,Ke,qe,Je,Ze,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,at,!1),n.addEventListener(`webglcontextrestored`,ot,!1),n.addEventListener(`webglcontextcreationerror`,st,!1),J===null){let t=`webgl2`;if(J=je(t,e),J===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw n.removeEventListener(`webglcontextlost`,at,!1),n.removeEventListener(`webglcontextrestored`,ot,!1),n.removeEventListener(`webglcontextcreationerror`,st,!1),ae(`WebGLRenderer: `+e.message),e}function rt(){Me=new rn(J),Me.init(),et=new Ei(J,Me),Ne=new Lt(J,Me,e,et),Y=new wi(J,Me),Ne.reversedDepthBuffer&&m&&Y.buffers.depth.setReversed(!0),L=J.createFramebuffer(),ne=J.createFramebuffer(),re=J.createFramebuffer(),Pe=new sn(J),X=new ii,Z=new Ti(J,Me,Y,X,Ne,et,Pe),Ie=new nn(P),Le=new kt(J),tt=new Ft(J,Le),Re=new an(J,Le,Pe,tt),ze=new ln(J,Re,Le,tt,Pe),Ze=new cn(J,Ne,Z),Ke=new Rt(X),Be=new ri(P,Ie,Me,Ne,tt,Ke),Ve=new Ni(P,X),Ue=new ci,Ge=new hi(Me),Je=new Pt(P,Ie,Y,ze,g,l),qe=new Ci(P,ze,Ne),nt=new Pi(J,Pe,Ne,Y),Qe=new It(J,Me,Pe),$e=new on(J,Me,Pe),Pe.programs=Be.programs,P.capabilities=Ne,P.extensions=Me,P.properties=X,P.renderLists=Ue,P.shadowMap=qe,P.state=Y,P.info=Pe}b!==1009&&(N=new dn(b,n.width,n.height,c,a,o));let it=new Ai(P,J);this.xr=it,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,t,r=!0){it.isPresenting?Fe(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=t,n.width=Math.floor(e*he),n.height=Math.floor(t*he),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(fe*he,pe*he).floor()},this.setDrawingBufferSize=function(e,t,r){fe=e,pe=t,he=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(b===1009)ae(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Fe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(G)},this.setViewport=function(e,t,n,r){e.isVector4?G.set(e.x,e.y,e.z,e.w):G.set(e,t,n,r),Y.viewport(se.copy(G).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(K)},this.setScissor=function(e,t,n,r){e.isVector4?K.set(e.x,e.y,e.z,e.w):K.set(e,t,n,r),Y.scissor(ce.copy(K).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){Y.setScissorTest(ve=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(U!==null){let t=U.texture.format;e=x.has(t)}if(e){let e=U.texture.type,t=S.has(e),n=Je.getClearColor(),r=Je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,J.clearBufferuiv(J.COLOR,0,C)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,J.clearBufferiv(J.COLOR,0,E))}else r|=J.COLOR_BUFFER_BIT}t&&(r|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&J.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,at,!1),n.removeEventListener(`webglcontextrestored`,ot,!1),n.removeEventListener(`webglcontextcreationerror`,st,!1),Je.dispose(),Ue.dispose(),Ge.dispose(),Z.dispose(),X.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),tt.dispose(),nt.dispose(),Be.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,ht),it.removeEventListener(`sessionend`,gt),_t.stop()};function at(e){e.preventDefault(),t(`WebGLRenderer: Context Lost.`),F=!0}function ot(){t(`WebGLRenderer: Context Restored.`),F=!1;let e=Pe.autoReset,n=qe.enabled,r=qe.autoUpdate,i=qe.needsUpdate,a=qe.type;rt(),Pe.autoReset=e,qe.enabled=n,qe.autoUpdate=r,qe.needsUpdate=i,qe.type=a}function st(e){ae(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),X.remove(e)}function ut(e){let t=X.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Q(e,t,n,r,i);Y.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Le.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(Y.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(J.LINES)):g.setMode(J.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),Y.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(J.LINES):i.isLineLoop?g.setMode(J.LINE_LOOP):g.setMode(J.LINE_STRIP)}else i.isPoints?g.setMode(J.POINTS):i.isSprite&&g.setMode(J.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=X.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(J,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Ce===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),A=Ge.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),Ce===!0&&Ke.setGlobalState(this.clippingPlanes,t),I!==null&&qe.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),A=M.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=X.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Ot;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,it.setAnimationLoop(e),e===null?_t.stop():_t.start()},it.addEventListener(`sessionstart`,ht),it.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ae(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;I!==null&&I.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=N!==null&&(U===null||n)&&N.begin(P,U);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,U),A=Ge.get(e,M.length),A.init(t),A.state.textureUnits=Z.getTextureUnits(),M.push(A),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):ye.setFromProjectionMatrix(Te,R,t.reversedDepth),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),k=Ue.get(e,ee.length),k.init(),ee.push(k),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,P.sortObjects)}vt(e,t,0,P.sortObjects),k.finish(),I!==null&&I.updateLights(A.state.lightsArray),P.sortObjects===!0&&k.sort(ge,_e),ke=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ke&&Je.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Ke.beginShadows();let i=A.state.shadowsArray;if(qe.render(i,e,t),Ce===!0&&Ke.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}ke&&Je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(k,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),ke&&Je.render(e),yt(k,e,t)}U!==null&&H===0&&(Z.updateMultisampleRenderTarget(U),Z.updateRenderTargetMipmap(U)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),tt.resetDefaultState(),oe=-1,W=null,M.pop(),M.length>0?(A=M[M.length-1],Z.setTextureUnits(A.state.textureUnits),Ce===!0&&Ke.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,ee.pop(),k=ee.length>0?ee[ee.length-1]:null,I!==null&&I.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=ze.update(e),a=e.material;a.visible&&k.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,De.z,s,t)}}else a.visible&&k.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ce===!0&&Ke.setGlobalState(P.clippingPlanes,n),r&&Y.viewport(se.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new B(1,1,{generateMipmaps:!0,type:e?i:D,minFilter:ie,samples:Math.max(4,Ne.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],s=r.viewport||se;a.setSize(s.z*P.transmissionResolutionScale,s.w*P.transmissionResolutionScale);let c=P.getRenderTarget(),l=P.getActiveCubeFace(),u=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ue),de=P.getClearAlpha(),de<1&&P.setClearColor(16777215,.5),P.clear(),ke&&Je.render(n);let d=P.toneMapping;P.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Ce===!0&&Ke.setGlobalState(P.clippingPlanes,r),xt(e,n,r),Z.updateMultisampleRenderTarget(a),Z.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Z.updateMultisampleRenderTarget(a),Z.updateRenderTargetMipmap(a))}P.setRenderTarget(c,l,u),P.setClearColor(ue,de),f!==void 0&&(r.viewport=f),P.toneMapping=d}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Oe);let r=X.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=Be.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Dt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=X.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=br.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=X.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Q(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=U===null?P.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:q.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=X.get(r),y=A.state.lights;if(Ce===!0&&(we===!0||e!==W)){let t=e===W&&r.id===oe;Ke.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(Y.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==oe&&(oe=r.id,w=!0),C||W!==e){Y.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(J,`projectionMatrix`,e.projectionMatrix),E.setValue(J,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(J,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&E.setValue(J,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(J,`isOrthographic`,e.isOrthographicCamera===!0),W!==e&&(W=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(J,`sunShadowMap`,y.state.sunShadowMap,Z),y.state.directionalShadowMap.length>0&&E.setValue(J,`directionalShadowMap`,y.state.directionalShadowMap,Z),y.state.spotShadowMap.length>0&&E.setValue(J,`spotShadowMap`,y.state.spotShadowMap,Z),y.state.pointShadowMap.length>0&&E.setValue(J,`pointShadowMap`,y.state.pointShadowMap,Z)),i.isSkinnedMesh){E.setOptional(J,i,`bindMatrix`),E.setOptional(J,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(J,`boneTexture`,e.boneTexture,Z))}i.isBatchedMesh&&(E.setOptional(J,i,`batchingTexture`),E.setValue(J,`batchingTexture`,i._matricesTexture,Z),E.setOptional(J,i,`batchingIdTexture`),E.setValue(J,`batchingIdTexture`,i._indirectTexture,Z),E.setOptional(J,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(J,`batchingColorTexture`,i._colorsTexture,Z));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(J,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Li()),w){if(E.setValue(J,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&$(D,T),a&&r.fog===!0&&Ve.refreshFogUniforms(D,a),Ve.refreshMaterialUniforms(D,r,he,pe,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=O,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}br.upload(J,Et(v),D,Z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(br.upload(J,Et(v),D,Z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(J,`center`,i.center),E.setValue(J,`modelViewMatrix`,i.modelViewMatrix),E.setValue(J,`normalMatrix`,i.normalMatrix),E.setValue(J,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function $(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(e,t,n){let r=X.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),X.get(e.texture).__webglTexture=t,X.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=X.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){U=e,V=t,H=n;let r=null,i=!1,a=!1;if(e){let o=X.get(e);if(o.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(J.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,Y.viewport(se),Y.scissor(ce),Y.setScissorTest(le),oe=-1;return}if(o.__webglFramebuffer===void 0)Z.setupRenderTarget(e);else if(o.__hasExternalTextures)Z.rebindTextures(e,X.get(e.texture).__webglTexture,X.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&X.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=X.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Z.useMultisampledRTT(e)===!1?X.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(G).multiplyScalar(he).floor(),ce.copy(K).multiplyScalar(he).floor(),le=ve;if(n!==0&&(r=L),Y.bindFramebuffer(J.FRAMEBUFFER,r)&&Y.drawBuffers(e,r),Y.viewport(se),Y.scissor(ce),Y.setScissorTest(le),i){let r=X.get(e.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=X.get(e.textures[t]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=X.get(e.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function jt(e){let t=X.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ae(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=X.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){Y.bindFramebuffer(J.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){ae(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ae(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&J.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=U===null?null:X.get(U).__webglFramebuffer;Y.bindFramebuffer(J.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=X.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){Y.bindFramebuffer(J.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,f),J.bufferData(J.PIXEL_PACK_BUFFER,a.byteLength,J.STREAM_READ),J.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let p=U===null?null:X.get(U).__webglFramebuffer;Y.bindFramebuffer(J.FRAMEBUFFER,p);let m=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Ye(J,m,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,f),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,a),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(f),J.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Z.setTexture2D(e,0),J.copyTexSubImage2D(J.TEXTURE_2D,n,0,0,o,s,i,a),Y.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Z.setTexture3D(t,0),v=J.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Z.setTexture2DArray(t,0),v=J.TEXTURE_2D_ARRAY):(Z.setTexture2D(t,0),v=J.TEXTURE_2D),Y.activeTexture(J.TEXTURE0),Y.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,t.flipY),Y.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),Y.pixelStorei(J.UNPACK_ALIGNMENT,t.unpackAlignment);let y=Y.getParameter(J.UNPACK_ROW_LENGTH),b=Y.getParameter(J.UNPACK_IMAGE_HEIGHT),x=Y.getParameter(J.UNPACK_SKIP_PIXELS),S=Y.getParameter(J.UNPACK_SKIP_ROWS),C=Y.getParameter(J.UNPACK_SKIP_IMAGES);Y.pixelStorei(J.UNPACK_ROW_LENGTH,h.width),Y.pixelStorei(J.UNPACK_IMAGE_HEIGHT,h.height),Y.pixelStorei(J.UNPACK_SKIP_PIXELS,l),Y.pixelStorei(J.UNPACK_SKIP_ROWS,u),Y.pixelStorei(J.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=X.get(e),r=X.get(t),h=X.get(n.__renderTarget),g=X.get(r.__renderTarget);Y.bindFramebuffer(J.READ_FRAMEBUFFER,h.__webglFramebuffer),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,X.get(e).__webglTexture,i,d+n),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,X.get(t).__webglTexture,a,m+n)),J.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,J.DEPTH_BUFFER_BIT,J.NEAREST);Y.bindFramebuffer(J.READ_FRAMEBUFFER,null),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||X.has(e)){let n=X.get(e),r=X.get(t);Y.bindFramebuffer(J.READ_FRAMEBUFFER,ne),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,n.__webglTexture,i),T?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,r.__webglTexture,a),i===0?T?J.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):J.copyTexSubImage2D(v,a,f,p,l,u,o,s):J.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,J.COLOR_BUFFER_BIT,J.NEAREST);Y.bindFramebuffer(J.READ_FRAMEBUFFER,null),Y.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?J.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?J.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):J.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):J.texSubImage2D(J.TEXTURE_2D,a,f,p,o,s,g,_,h);Y.pixelStorei(J.UNPACK_ROW_LENGTH,y),Y.pixelStorei(J.UNPACK_IMAGE_HEIGHT,b),Y.pixelStorei(J.UNPACK_SKIP_PIXELS,x),Y.pixelStorei(J.UNPACK_SKIP_ROWS,S),Y.pixelStorei(J.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&J.generateMipmap(v),Y.unbindTexture()},this.initRenderTarget=function(e){X.get(e).__webglFramebuffer===void 0&&Z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Z.setTextureCube(e,0):e.isData3DTexture?Z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Z.setTexture2DArray(e,0):Z.setTexture2D(e,0),Y.unbindTexture()},this.resetState=function(){V=0,H=0,U=null,Y.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return R}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}},zi=[`kitchen`,`study`,`swing`,`veranda`,`bridge`,`garden`],Bi=e=>Math.round(e);function Vi(e){let t=e.slice().sort((e,t)=>e-t),n=t.reduce((e,t)=>e+t,0);return{frames:e.length,ms:Bi(n),fps:n?Math.round(1e4*e.length/n)/10:0,p95:Bi(t[Math.ceil(.95*t.length)-1]||0),max:Bi(t.at(-1)||0),over100:e.filter(e=>e>100).length}}function Hi(e,t,n,r){let i=document.createElement(`aside`);i.setAttribute(`aria-label`,`本机漫游测速`),i.style.cssText=`position:fixed;z-index:12;top:20%;left:50%;transform:translateX(-50%);max-width:94vw;width:max-content;padding:12px 16px;border-radius:14px;background:#102f2bed;color:white;line-height:1.65;font:14px/1.7 system-ui;box-sizing:border-box`;let a=document.createElement(`div`),o=document.createElement(`button`);a.textContent=`正在测量客厅加载时间…`,o.textContent=`停止测速`,o.style.cssText=`background:#f8f3dc;border:none;color:#1d433c;border-radius:9px;padding:5px 12px;margin-top:6px`,i.append(a,o),document.body.append(i);let s=[],c=[],l=[],u=-1,d=0,f=0,p=0,m=!1,h=!1,g=0,_=Bi(performance.now()),v=()=>{document.hidden&&b(`切换到了后台，本次测速已中断`)},y=()=>{document.removeEventListener(`visibilitychange`,v),i.remove()};document.addEventListener(`visibilitychange`,v),o.onclick=()=>{h||r(),h=!0,y()};function b(n=``){if(h)return;h=!0,document.removeEventListener(`visibilitychange`,v);let r=Vi(c),l=performance.getEntriesByType(`navigation`)[0],u={viewport:[innerWidth,innerHeight],buffer:[e.width,e.height],quality:t,first:_,ready:p,ttfb:Bi(l.responseStart),steps:s,summary:r,error:n,missing:document.body.dataset.failed||``,loaded:Number(document.body.dataset.furnished)};a.style.whiteSpace=`pre-line`,a.textContent=(n||`全屋测速完成`)+` · `+innerWidth+` × `+innerHeight+`
角色首帧 `+(_/1e3).toFixed(2)+` 秒 · 新客厅 `+(p/1e3).toFixed(2)+` 秒
行走平均 `+r.fps+` FPS · 帧间隔 P95 `+r.p95+` ms
超过 100 ms 的帧间隔 `+r.over100+` 次 / `+r.frames+` 帧
家具加载 `+u.loaded+` / 12`+(u.missing?`
加载异常 `+u.missing:``);for(let e of s)a.textContent+=`
`+{kitchen:`餐厨`,study:`书房`,swing:`屋顶`,veranda:`廊台`,bridge:`小桥`,garden:`花园`}[e.id]+`   `+e.fps+` FPS`;o.textContent=`结束并自由漫游`,i.dataset.result=JSON.stringify(u)}return{dispose:y,frame(e,t,i,o){if(!h){if(!p)m?(p=Bi(performance.now()),g=e+500):o&&document.body.dataset.lakeReady&&document.body.dataset.artReady&&(m=!0),e>9e4&&!p&&b(`客厅加载超时`);else if(g){if(e<g)return;if(++u>=zi.length){b();return}g=0,d=0,f=e,l=[],a.textContent=`新客厅 `+(p/1e3).toFixed(2)+` 秒 · 漫游测速 `+(u+1)+` / `+zi.length+`，请保持前台`,n(zi[u])}else if(e-f>9e4)b(`路线超时`),r();else if(d&&e>d&&(l.push(e-d),c.push(e-d)),d=t?e:0,!t){if(i!==zi[u]){b(`路线已中断`);return}s.push({id:i,...Vi(l)}),g=e+650}}}}}var Ui=[{id:`salon`,name:`临湖客厅`,level:0,p:[-4.55,-5.35],aim:[-7.3,1.05,-5.68],yaw:.47,pitch:.29,dist:6.65,actions:[`sofa`,`album`,`tv`,`lamp`],story:`坐进蓝沙发，翻翻茶几上的相册。`},{id:`dining`,name:`湖景餐厅`,level:0,p:[3,-9.6],aim:[4.45,.99,-11.25],yaw:-.33,pitch:.34,dist:6.05,actions:[`dining`,`atlas:kitchen`],story:`早餐已摆好，窗外就是湖。`},{id:`kitchen`,name:`薄荷厨房`,level:0,p:[8.07,-12.55],aim:[10,1.15,-13.1],yaw:-.36,pitch:.34,dist:6.25,actions:[`recipe`,`atlas:patio`],story:`看看今日食谱，绕过岛台去露台。`},{id:`patio`,name:`东岸茶座`,level:0,p:[16.35,-11.45],aim:[18,.92,-12.3],yaw:-.72,pitch:.32,dist:5.2,actions:[`patio-seat`,`atlas:counter`],story:`沿着厨房侧边的小门，去户外喝茶。`,door:`kitchen-door`},{id:`counter`,name:`窗边咖啡`,level:0,p:[8.7,9.08],aim:[9.5,1.15,10.47],yaw:3.73,pitch:.35,dist:5.5,actions:[`counter-2`,`counter-4`],story:`选个喜欢的位置，看院子里的花。`},{id:`foyer`,name:`迎宾玄关`,level:0,p:[2.62,3.38],aim:[1.8,1.14,2.98],yaw:-.32,pitch:.33,dist:3.95,actions:[`guide`,`atlas:study`],story:`看木雕和鲜花，往东是上楼的木阶。`},{id:`study`,name:`湖畔书房`,level:1,p:[4.6,-10.1],aim:[5.74,1.19,-12.02],yaw:-.43,pitch:.33,dist:5.95,actions:[`books`,`computer`],story:`去书架挑本书，或在电脑上浏览项目。`},{id:`balcony`,name:`绣球阳台`,level:1,p:[-7.68,5.49],aim:[-8.85,1.07,5.63],yaw:1.42,pitch:.28,dist:4.65,actions:[`bloom`,`atlas:bedroom`],story:`沿花箱散步，向南看庭院和锦鲤池。`,door:`balcony-door`},{id:`bedroom`,name:`暖阳卧室`,level:1,p:[5.35,8.6],aim:[3.36,1.02,8.15],yaw:.4,pitch:.42,dist:5.8,actions:[`bed`,`evening`],story:`躺下来休息，看看夜晚的小窝。`},{id:`atelier`,name:`画室与瑜伽`,level:1,p:[7.1,7.5],aim:[8.16,1.07,8.66],yaw:3.32,pitch:.34,dist:5.25,actions:[`mat`,`painting`],story:`在软垫上伸展，近看画架上的新作。`},{id:`arbor`,name:`葡萄花架`,level:2,p:[2.96,-10.02],aim:[4.7,1.12,-10.95],yaw:3.52,pitch:.26,dist:4.55,actions:[`roof-seat`,`evening`],story:`花架下喝杯茶，眺望远山。`},{id:`swing`,name:`屋顶秋千`,level:2,p:[5.5,10.6],aim:[5.41,1.18,8.98],yaw:.48,pitch:.25,dist:5.32,actions:[`swing`,`evening`],story:`坐上秋千，吹一会儿湖风。`},{id:`veranda`,name:`湖边廊台`,level:0,p:[-17.17,2.37],aim:[-18.2,.97,3.33],yaw:2.75,pitch:.32,dist:5.4,actions:[`bench`,`atlas:bridge`],story:`走过落地玻璃门，在廊台小憩。`,door:`garden-door`},{id:`bridge`,name:`锦鲤小桥`,level:0,p:[-18.35,18.48],aim:[-18.5,.32,20.53],yaw:3.46,pitch:.87,dist:7.3,actions:[`feed`,`evening`],story:`在桥头撒一把鱼食，等锦鲤聚过来。`},{id:`garden`,name:`花园与别墅`,level:0,p:[2.4,21.2],aim:[-1.6,5.3,5.8],yaw:-.35,pitch:.39,dist:32,actions:[`atlas:salon`,`lab`],story:`回望整栋木屋，沿东南小径还能去实验室。`}],Wi=e=>Ui.find(t=>t.id===e),Gi={sofa:`坐沙发`,album:`翻相册`,tv:`电视`,lamp:`开灯`,dining:`吃早餐`,recipe:`今日食谱`,"patio-seat":`坐下喝茶`,"counter-2":`坐左边`,"counter-4":`坐右边`,guide:`小窝导览`,books:`读文章`,computer:`看项目`,bed:`躺下休息`,mat:`做伸展`,painting:`赏画`,bloom:`花间拾色`,"roof-seat":`坐下看湖`,swing:`荡秋千`,bench:`坐长椅`,feed:`喂锦鲤`,evening:`看晚霞`,lab:`实验室`},Ki=new Ue;async function qi(e,t){let n=`./models/`+e+`.glb`;for(let r=0;;r++){if(t())throw Error(`Scene disposed`);let i=new AbortController,a=window.setTimeout(()=>i.abort(),2e4);try{let a=await fetch(n,{signal:i.signal,cache:r?`reload`:`default`});if(!a.ok)throw Error(e+` HTTP `+a.status);let o=await a.arrayBuffer();if(t())throw Error(`Scene disposed`);return await Ki.parseAsync(o,`./models/`)}catch(e){if(r>=2||t())throw e}finally{clearTimeout(a)}await new Promise(e=>window.setTimeout(e,r?1700:550))}}var Ji=[.04,3.9,7.64],Yi=1.5,Xi=e=>Ji[0]+(e-Ji[0])*Yi,Zi=Ji.map(Xi),Qi=(e,t)=>e+Zi[t]-Ji[t],$i=e=>Qi(e,e>=7.64?2:+(e>=3.89)),ea=new z;function ta(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ea.copy(t),ea[r]=0,ea.normalize();let l=.5*o/(o+s),u=1-ea.angleTo(e)/c;return Math.sign(ea[n])===1?u*l:s/(o+s)+l+l*(1-u)}var na=class e extends pe{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ta(m,c,`z`,`y`,i,n),f[a+1]=1-ta(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ta(m,c,`z`,`y`,i,n),f[a+1]=1-ta(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ta(m,c,`x`,`z`,i,e),f[a+1]=ta(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ta(m,c,`x`,`z`,i,e),f[a+1]=1-ta(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ta(m,c,`x`,`y`,i,e),f[a+1]=1-ta(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ta(m,c,`x`,`y`,i,e),f[a+1]=1-ta(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function ra(e,t=e=>e){let r=new g(.5,2),i=r.getAttribute(`position`);for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e),a=1+.14*Math.sin(t*27+r*19)+.08*Math.sin(n*31-t*17);i.setXYZ(e,t*a,n*a,r*a)}r.computeVertexNormals();let a={soft:new na(1,1,1,2,.12),leaf:new g(.5,1),canopy:r,round:new at(.5,.5,1,12),pot:new at(.5,.36,1,12),stone:new at(.5,.54,1,7)},o=new Map,s=null;function c(e,r,i,c,l,u,d,f,p=0,m=0){let h=a[e];o.has(h)||o.set(h,new Map);let g=o.get(h);g.has(r)||g.set(r,[]);let _=t(new Xe().compose(new z(u,d,f),new ut().setFromEuler(new n(0,m,p)),new z(i,c,l)));g.get(r).push(_),s&&(h.boundingBox||h.computeBoundingBox(),s.union(h.boundingBox.clone().applyMatrix4(_)))}function l(e){let t=s,n=new qe;s=n;try{e()}finally{s=t}return n}function u(){for(let[t,n]of o)for(let[r,i]of n){let n=new ne(t,r,i.length);i.forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=!0,n.receiveShadow=!0,n.computeBoundingSphere(),e.add(n)}}return{shape:c,finish:u,measure:l}}var ia={kitchen:[[9.75,-14.88,0,4.55,2.68,1.06]],table:[[4.2,-11.2,0,3,1.34,1.8]],bed:[[3.3,8.5,1,2.84,1.445,3.85]],desk:[[6.3,-11.2,1,2.83,1.5,1.32]],books:[[3.6,-14.8,1,2.37,3.28,.77],[6.25,-14.8,1,2.34,3.02,.77],[8.91,-14.8,1,2.37,3.28,.77]],easel:[[9.74,10.82,1,1.26,2.23,1.03,Math.PI]],flowers:[[-7.83,6.74,1,2.35,1.31,.53,Math.PI],[-11.6,6.74,1,2.34,1.39,.53,Math.PI],[2.2,9.9,2,2.6,1.62,.96,1.57],[8.89,-12.48,2,2.45,1.45,.82,-1.57],[-20.91,-2.98,0,2.27,1.57,.92,1.57],[9.4,12.84,0,3,1.8,1.06]],bench:[[4.9,-9.6,2,2.88,1.01,.99,Math.PI],[-18,3.7,0,2.65,1.04,1,Math.PI]],foyer:[[1.12,2.8,0,1.9,1.49,.78]],island:[[10,-10.9,0,2.84,1.51,1.48]],bedside:[[1.1,7,1,.81,1.4,.74],[5.5,7,1,.81,1.4,.74]],tea:[[4.9,-11.2,2,2.7,1.35,1.48],[18,-12,0,2.04,1.49,1.24],[-18,-5.8,0,2.32,1.49,1.29]]};function aa(e,t){let n=new Map;for(let r of Object.keys(ia)){let i=new dt,a=new dt;i.name=`原版 `+r,a.name=`Tripo `+r,e.add(i,a),n.set(r,{before:i,after:a,detail:ra(i,t),batch:new Map})}let r=``,i=!0,a=!1,o=new Set,s=new Set,c=new Set,l=()=>{};function u(e){for(let{detail:t,batch:r,before:i}of n.values()){t.finish();for(let[t,n]of r){let r=new ne(e,t,n.length);n.forEach((e,t)=>r.setMatrixAt(t,e)),r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),i.add(r)}}}function d(e){i=e;for(let[e,{before:t,after:r}]of n)r.visible=i&&o.has(e),t.visible=!r.visible}function f(e){e.traverse(e=>{if(e instanceof Z){e.geometry.dispose();for(let t of[e.material].flat()){for(let e of Object.values(t))e instanceof I&&(e.dispose(),e.image?.close?.());t.dispose()}}})}async function p(e){s.add(e);try{let t=(await qi(e,()=>a)).scene;if(a){f(t);return}let r=n.get(e);t.traverse(e=>{e instanceof Z&&(e.castShadow=e.receiveShadow=!0,e.material.map&&(e.material.map.anisotropy=4,e.material.emissiveMap=e.material.map,e.material.emissive.setScalar(.21),e.material.roughness=.84,e.material.metalness=0))});for(let[n,i,a,o,s,c,l=0]of ia[e]){let u=new dt,d=t.clone();u.add(d);let f=new qe().setFromObject(d,!0),p=f.getSize(new z),m=f.getCenter(new z);if(!isFinite(p.x)||Math.min(p.x,p.y,p.z)<1e-4)throw Error(e);d.position.sub(new z(m.x,f.min.y,m.z)),u.scale.set(o/p.x,s/p.y,c/p.z),u.rotation.y=l,u.position.set(n,Zi[a]+.006,i),u.name=e+`_`+a,r.after.add(u)}o.add(e),d(i),l()}catch(t){if(a)return;c.add(e),console.warn(`保留当前家具`,e,t)}finally{s.delete(e)}}let m=``,h=[-4,-5],g=0;function _(e,t,r=``){if(h=e,g=t,m=r,!i||a||s.size>=2||o.size+c.size===n.size)return;let l=e=>Math.min(...ia[e].map(([e,t,n])=>Math.hypot(e-h[0],t-h[1])+Math.abs(g-n)*24)),u=Object.keys(ia).filter(e=>!o.has(e)&&!s.has(e)&&!c.has(e)&&(l(e)<13||m===`all`||m===e));u.sort((e,t)=>l(e)-l(t));for(let e of u.slice(0,2-s.size))p(e)}return{select:(e=``)=>{r=e},get part(){return n.get(r)},finalize:u,choose:d,tick:_,start:e=>{l=e},active:e=>!!n.get(e)?.after.visible&&o.has(e),stats:()=>({loaded:[...o],waiting:[...s],failed:[...c]}),dispose(){a=!0;for(let t of n.values())t.after.children.length&&f(t.after.children[0]),e.remove(t.after)}}}function oa(e,t,n,r){let i=n.find(e=>e.id===`sofa`),a,o,s=!1,c=!1,l=!1,u=!1,d=document.querySelector(`#compare`),f=document.querySelector(`#variant`),p=new URLSearchParams(location.search),m=new dt;m.name=`Soft contacts`,e.add(m);let h=document.createElement(`canvas`);h.width=h.height=128;let g=h.getContext(`2d`),_=g.createRadialGradient(64,64,2,64,64,64);_.addColorStop(0,`#58250572`),_.addColorStop(.53,`#5e311851`),_.addColorStop(1,`#67462000`),g.fillStyle=_,g.fillRect(0,0,128,128);let v=new ve(h);v.colorSpace=be;let y=new Ke({map:v,transparent:!0,depthWrite:!1}),b=new ce(1,1),x=[[-3.2,-7.8,.95,.78,.042],[-13.2,-6.3,1.15,4.9,.041],[-7.7,-7.15,5.4,2.18,.069],[-9.3,-5.75,1.97,3.7,.069],[-6.5,-3.7,3.32,1.92,.069],[-6.49,-3.64,.96,.67,.716],[-5.66,-3.98,.51,.45,.716],[-7.22,-3.48,.48,.44,.716]],S=new Z(b,y);S.rotation.x=-Math.PI/2,S.scale.set(1.15,.78,1),m.add(S);function C(e,t,n){S.visible=t&&n<.15;let r=Math.abs(e.x+7)<3.25&&Math.abs(e.z+4.6)<2.75;S.position.set(e.x,r?.072:.044,e.z)}let w=new ne(b,y,x.length);x.forEach(([e,t,n,r,i],a)=>w.setMatrixAt(a,new Xe().makeRotationX(-Math.PI/2).scale(new z(n,r,1)).setPosition(e,i,t))),w.computeBoundingSphere(),m.add(w),m.visible=!1;let T=.86;function E(e){l=e,r.intensity=e?u?7:4:0,o&&(o.emissive.set(`#ffbd59`),o.emissiveIntensity=l?1.75:0)}function D(e){u=e&&s,t.visible=!u,m.visible=u,a&&(a.visible=u),i.activity.anchor=u?[-7.1,T,-6.69]:[-7.1,.87,-6.75],f.textContent=u?`临湖全屋  /  新版`:`临湖全屋  /  原版`,d.textContent=u?`看原版`:`看新版`,d.setAttribute(`aria-pressed`,String(u)),E(l)}d.disabled=!0,d.textContent=`布置中…`,f.textContent=`临湖客厅`;function O(e){let t=new Set;e.traverse(e=>{if(e instanceof Z){e.geometry.dispose();for(let n of Array.isArray(e.material)?e.material:[e.material]){for(let e of Object.values(n))e instanceof I&&t.add(e);n.dispose()}}}),t.forEach(e=>{e.dispose(),e.image?.close?.()})}async function k(t){try{let n=await qi(`salon`,()=>c);if(c){O(n.scene);return}a=n.scene,a.name=`Lakeside salon`,a.updateMatrixWorld(!0);let r=!1;if(a.traverse(e=>{if(e instanceof Z&&(e.castShadow=!0,e.receiveShadow=!0,e.material.name===`Lantern`&&(o=e.material),e.name.includes(`sofa`))){let t=new Le(new z(-7.1,2,-6.69),new z(0,-1,0)).intersectObject(e)[0];if(!t||t.point.y<.65||t.point.y>1.04)throw Error(`请核对座高`);T=t.point.y,r=!0,e.material.map.anisotropy=4,e.material.emissiveMap=e.material.map,e.material.emissive.setRGB(.095,.19,.22),e.material.color.setRGB(1.04,1.25,1.15)}}),!r||!o)throw Error(`家具模块不完整`);e.add(a),s=!0,d.disabled=!1,D(p.get(`room`)!==`old`),t(),d.onclick=()=>{D(!u),t()}}catch(e){if(c)return;console.warn(`客厅升级包暂不可用`,e),D(!1),d.textContent=`重载家具`,d.disabled=!1,d.onclick=()=>{d.disabled=!0,k(t)}}}return{load:k,light:E,contact:C,dispose(){c=!0,d.onclick=null,a&&(e.remove(a),O(a)),w.dispose()},get modern(){return u},get ready(){return s},get seatY(){return T}}}var sa=73051;function ca(){sa=73051}function la(){return sa=Math.imul(sa,1664525)+1013904223>>>0,sa/4294967296}function ua(e,t){let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);r.imageSmoothingEnabled=!1,t(r);let i=new ve(n);return i.colorSpace=be,i.magFilter=Me,i.minFilter=_e,i.wrapS=i.wrapT=je,i}function da(){let e={wood:[`#c29b70`,`#dfbb8d`,`#e9caa0`,`#c5a077`,`#edd4ae`],floor:[`#d5ad7d`,`#e2bf92`,`#d9b486`,`#ebcea5`,`#c69d70`],grass:[`#6fab54`,`#78b65a`,`#83be63`,`#6ca34c`,`#8cc16a`],stone:[`#c8c2b2`,`#d8d3c4`,`#e7dfcd`,`#bcb9ab`,`#a6a89e`],plaster:[`#f1e8d6`,`#f7efdf`,`#e7dfcf`,`#eee5d3`,`#fbf6eb`],roof:[`#536681`,`#687d94`,`#798da3`,`#475971`,`#8a9bad`],leaf:[`#d7e4c2`,`#ebf1de`,`#f5f8eb`,`#c1d3a9`,`#fffdf1`],water:[`#069dd8`,`#08b2ed`,`#05bee9`,`#58d9f2`,`#e3fbff`],bark:[`#b08d69`,`#b28c66`,`#ba9773`,`#a67d58`,`#c3a27b`],rug:[`#e6e1c5`,`#faf1da`,`#a3bfc2`,`#6b9cae`,`#c5a66f`],fabric:[`#ecebdc`,`#faf7e6`,`#e8e6d6`,`#dedfce`,`#fffdee`]},t={};for(let n of Object.keys(e))t[n]=ua(64,t=>{let r=e[n];if(t.fillStyle=r[1],t.fillRect(0,0,64,64),n===`floor`){let e=[`#dfbb8b`,`#e7c69a`,`#dbb786`,`#e4c193`];for(let n=0;n<64;n+=16){t.fillStyle=e[n/16],t.fillRect(0,n,64,16),t.fillStyle=`#c49f74`,t.fillRect(0,n+15,64,1),t.fillRect(n%32==0?19:45,n,1,16),t.fillStyle=`#f0d7af`,t.fillRect(1,n+1,62,1);for(let e=0;e<5;e++)t.fillStyle=e%2?`#d7b182`:`#e7c699`,t.fillRect(Math.floor(la()*48),n+4+Math.floor(la()*7),10+Math.floor(la()*10),1)}}else if(n===`wood`||n===`bark`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=0;e<16;e++)t.fillStyle=e%3?r[2]:r[0],t.fillRect(Math.floor(la()*44),Math.floor(la()*64),12+Math.floor(la()*18),1);t.fillStyle=r[3],t.fillRect(0,63,64,1)}else if(n===`rug`){t.fillStyle=r[1],t.fillRect(0,0,64,64),t.strokeStyle=r[3],t.lineWidth=3,t.strokeRect(3.5,3.5,57,57),t.strokeStyle=r[4],t.lineWidth=1,t.strokeRect(7.5,7.5,49,49);for(let e=12;e<60;e+=10)for(let n=12;n<60;n+=10)t.fillStyle=(n+e)%20?r[2]:r[4],t.fillRect(n-1,e-2,3,5),t.fillRect(n-2,e-1,5,3);t.fillStyle=r[3],t.fillRect(25,30,14,4),t.fillRect(30,25,4,14)}else if(n===`fabric`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=3;e<64;e+=4)t.fillStyle=r[e%3],t.fillRect(0,e,64,1)}else if(n===`grass`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=0;e<38;e++){let n=Math.floor(la()*62),i=Math.floor(la()*60);t.fillStyle=r[e%4],t.fillRect(n,i,1,2),e%3==0&&t.fillRect(n+1,i-1,1,2)}}else if(n===`leaf`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=0;e<24;e++)t.fillStyle=r[e%5],t.fillRect(Math.floor(la()*29)*2,Math.floor(la()*30)*2,4,2)}else if(n===`water`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=0;e<18;e++)t.fillStyle=e%4==0?`#daf7f6`:r[3],t.fillRect(Math.floor(la()*26)*2,Math.floor(la()*32)*2,4+Math.floor(la()*5)*2,1)}else if(n===`plaster`){t.fillStyle=`#f4e8ce`,t.fillRect(0,0,64,64);for(let e=0;e<100;e++)t.fillStyle=e%2?`#eee0c3`:`#f8eed9`,t.fillRect(Math.floor(la()*64),Math.floor(la()*64),2,1)}else{for(let e=0;e<450;e++){let e=Math.floor(la()*32)*2,n=Math.floor(la()*32)*2;t.fillStyle=r[Math.floor(la()*r.length)],t.fillRect(e,n,2+Math.floor(la()*3)*2,2+Math.floor(la()*2)*2)}if(n===`roof`)for(let e=0;e<64;e+=16){t.fillStyle=r[3],t.fillRect(0,e+14,64,2);for(let n=e%32==0?0:-8;n<64;n+=16)t.fillStyle=r[4],t.fillRect(n+1,e+2,12,2),t.fillStyle=r[3],t.fillRect(n+14,e,2,14)}if(n===`stone`){t.fillStyle=r[4];for(let e=0;e<64;e+=32)t.fillRect(0,e,64,2),t.fillRect(e===0?20:45,e,2,32)}}});return t}var fa=[{x:-18.5,z:22.3,rx:4.6,rz:4},{x:-18.3,z:17,rx:2.4,rz:3.3}],pa={x0:-21.4,x1:-15.2,z:18.5,width:2.5,rise:.7},ma=[[-8,20.8],[-7,18.4],[-4,16.7],[.5,16.3],[5,16.2],[9,17.1],[13,18.7],[15,21.2],[14.8,24.1],[12,26.6],[7,27.5],[1,27.7],[-4,26.9],[-7,24.5]],ha=[[-6.1,20.3],[-5.2,19.2],[-3.5,18.2],[-1.3,17.8],[1,17.9],[3.7,17.1],[5.5,17.4],[6,19.3],[7.4,20.2],[8.9,19.9],[10,18.9],[10.7,18.8],[11.3,19.7],[12.5,19.9],[13.5,21.2],[12.8,22.1],[11.6,22.8],[11.9,23.8],[11.3,24.7],[9.2,25.9],[7.4,25.7],[5.7,26.4],[3.7,26.2],[2.8,25.6],[1.3,25],[.1,25.2],[-1,25.9],[-3,25.8],[-4,24.7],[-5.6,24.3],[-5.1,23.3],[-4.8,22.4],[-5.8,21.6]],ga=[{id:`north-fern-rock`,x:7.9,z:19.2,rx:2.1,rz:1.2},{id:`west-meadow`,x:-5.6,z:22.4,rx:.8,rz:1.55},{id:`east-shrub`,x:12.5,z:23.2,rx:.9,rz:1.35},{id:`south-daisy`,x:1.2,z:26.05,rx:2.1,rz:.82}],_a=[{x:-4.9,z:18.8},{x:10.8,z:19.4},{x:11.1,z:25},{x:-3.8,z:24.3}];function va(e,t,n=0){return fa.some(r=>((e-r.x)/(r.rx+n))**2+((t-r.z)/(r.rz+n))**2<1)}function ya(e,t){let n=pa;return e>=n.x0&&e<=n.x1&&Math.abs(t-n.z)<n.width/2?.04+Math.sin((e-n.x0)/(n.x1-n.x0)*Math.PI)*n.rise:.04}function ba(e,t){let n=!1;for(let r=0,i=ma.length-1;r<ma.length;i=r++){let a=ma[r],o=ma[i];a[1]>t!=o[1]>t&&e<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}function xa(e,t){let n=!1;for(let r=0,i=ha.length-1;r<ha.length;i=r++){let a=ha[r],o=ha[i];a[1]>t!=o[1]>t&&e<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}var Sa=.29,Ca=.35;function wa(e,t){return ya(e,t)}function Ta(e,t={}){let n=t.bounds??{x0:-27.1,x1:27,z0:-16.6,z1:29.4},r=n.x0,i=n.z0,a=Math.ceil((n.x1-r)/Ca)+1,o=Math.ceil((n.z1-i)/Ca)+1,s=(e,t)=>{let n=e[0]-t.x,r=e[1]-t.z,i=Math.cos(t.yaw??0),a=Math.sin(t.yaw??0);return[i*n-a*r,a*n+i*r]},c=e.map(e=>{let t=Math.abs(Math.cos(e.yaw??0)),n=Math.abs(Math.sin(e.yaw??0)),r=(e.w*.5+Sa)*t+(e.d*.5+Sa)*n,i=(e.w*.5+Sa)*n+(e.d*.5+Sa)*t;return{b:e,x0:e.x-r,x1:e.x+r,z0:e.z-i,z1:e.z+i}});function l(e){let[r,i]=e;if(r<n.x0||r>n.x1||i<n.z0||i>n.z1||t.allowed&&!t.allowed(e))return!1;let a=pa,o=r>=a.x0&&r<=a.x1&&Math.abs(i-a.z)<a.width/2-.29;if(t.water!==!1&&!o&&va(r,i,.18))return!1;for(let t of c){if(r<t.x0||r>t.x1||i<t.z0||i>t.z1)continue;let n=t.b,[a,o]=s(e,n);if(Math.abs(a)<n.w/2+.29&&Math.abs(o)<n.d/2+.29)return!1}return!0}function u(e,t,n,r,i,a){let o=0,s=1;for(let[c,l,u]of[[0,n,r],[1,i,a]]){let n=t[c]-e[c];if(Math.abs(n)<1e-10){if(e[c]<l||e[c]>u)return null;continue}let r=(l-e[c])/n,i=(u-e[c])/n;if(r>i&&([r,i]=[i,r]),o=Math.max(o,r),s=Math.min(s,i),o>s)return null}return[o,s]}function d(e,n){if(!l(e)||!l(n))return!1;if(t.allowed){let r=Math.ceil(Math.hypot(e[0]-n[0],e[1]-n[1])/.08);for(let i=1;i<r;i++)if(!t.allowed([e[0]+(n[0]-e[0])*i/r,e[1]+(n[1]-e[1])*i/r]))return!1}let r=Math.min(e[0],n[0]),i=Math.max(e[0],n[0]),a=Math.min(e[1],n[1]),o=Math.max(e[1],n[1]);for(let t of c){if(r>t.x1||i<t.x0||a>t.z1||o<t.z0)continue;let c=t.b;if(u(s(e,c),s(n,c),-c.w/2-.29,c.w/2+.29,-c.d/2-.29,c.d/2+.29))return!1}if(t.water===!1)return!0;let d=pa,f=u(e,n,d.x0,d.x1,d.z-d.width/2+Sa,d.z+d.width/2-Sa);for(let t of fa){let r=t.rx+.18,i=t.rz+.18,a=(e[0]-t.x)/r,o=(e[1]-t.z)/i,s=(n[0]-e[0])/r,c=(n[1]-e[1])/i,l=s*s+c*c,u=2*(a*s+o*c),d=a*a+o*o-1;if(l<1e-16)continue;let p=u*u-4*l*d;if(p<0)continue;let m=Math.max(0,(-u-Math.sqrt(p))/(2*l)),h=Math.min(1,(-u+Math.sqrt(p))/(2*l));if(!(m>h)&&(!f||m<f[0]-1e-9||h>f[1]+1e-9))return!1}return!0}let f=[],p=new Uint8Array(a*o);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=[r+t*Ca,i+e*Ca];f.push(n),p[e*a+t]=+!!l(n)}function m(e){let t=Math.round((e[0]-r)/Ca),n=Math.round((e[1]-i)/Ca),s=-1,c=1/0;for(let r=-3;r<=3;r++)for(let i=-3;i<=3;i++){let l=t+i,u=n+r;if(l<0||l>=a||u<0||u>=o)continue;let m=u*a+l;if(!p[m])continue;let h=Math.hypot(e[0]-f[m][0],e[1]-f[m][1]);h<c&&d(e,f[m])&&(s=m,c=h)}return s}let h=new Int8Array(f.length*9);function g(e,t,n){let r=e*9+n;return h[r]||(h[t*9+8-n]=h[r]=d(f[e],f[t])?1:-1),h[r]>0}function _(e,t){if(!l(e)||!l(t))return null;if(d(e,t))return[[...e],[...t]];let n=m(e),r=m(t);if(n<0||r<0)return null;let i=new Float64Array(f.length).fill(1/0),s=new Int32Array(f.length).fill(-1),c=new Uint8Array(f.length);i[n]=0;let u=[],h=(e,t)=>{u.push([e,t]);let n=u.length-1;for(;n>0;){let e=n-1>>1;if(u[e][1]<=t)break;u[n]=u[e],n=e}u[n]=[e,t]},_=()=>{let e=u[0][0],t=u.pop();if(u.length){let e=0;for(;e*2+1<u.length;){let n=e*2+1;if(n+1<u.length&&u[n+1][1]<u[n][1]&&n++,u[n][1]>=t[1])break;u[e]=u[n],e=n}u[e]=t}return e};for(h(n,0);u.length;){let n=_();if(c[n])continue;if(n===r){let n=[[...t]],i=r;for(;i!==-1;)n.push(f[i]),i=s[i];n.push([...e]),n.reverse();let a=[n[0]],o=0;for(;o<n.length-1;){let e=n.length-1;for(;e>o+1&&!d(n[o],n[e]);)e--;a.push(n[e]),o=e}return a}c[n]=1;let l=n%a,u=Math.floor(n/a);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){if(!t&&!e)continue;let d=l+t,m=u+e;if(d<0||d>=a||m<0||m>=o)continue;let _=m*a+d;if(!p[_]||c[_]||!g(n,_,4+t+3*e))continue;let v=i[n]+Math.hypot(t,e)*Ca;v<i[_]&&(i[_]=v,s[_]=n,h(_,v+Math.hypot(f[_][0]-f[r][0],f[_][1]-f[r][1])))}}return null}return{free:l,line:d,path:_,cellCount:p.reduce((e,t)=>e+t,0)}}var Ea=(e,t=0,n=null)=>({point:[...e],level:t,stair:n});function Da(e){if(e.stair!==null){let t=Math.max(0,Math.min(1,(8-e.point[1])/8));return Zi[e.stair]+t*(Zi[e.stair+1]-Zi[e.stair])}return e.level>=3?Dt(ht(e.level)):e.level===0?wa(...e.point):Zi[e.level]}function Oa(e){let t=(e,t)=>{let[n,r]=t;return e>=3?gt(t):e===0?(n>=-27.1&&n<=27&&r>=-16.6&&r<=29.4||bt(t))&&!(n>10.05&&n<13.35&&r>-.05&&r<8.35):(n>=.45&&n<=13.55&&r>=-15.55&&r<=11.55||e===1&&n>=-1.35&&n<=.45&&r>=-11.55&&r<=6.75||e===1&&n>=-13.55&&n<=.45&&r>=4.35&&r<=6.75)&&!(n>10.05&&n<13.35&&r>-.05&&r<8.35)},n=[0,1,2,...mt.slice(1).map((e,t)=>wt(t+1))].map(n=>{let r=n>=3?Dt(ht(n)):Zi[n];return Ta(e.filter(e=>(e.bottom??0)<r+1.85&&(e.top??3)>r+.08),{allowed:e=>t(n,e),water:n===0,bounds:n===0||n>=3?{x0:-27.1,x1:43,z0:-16.6,z1:43}:void 0})}),r=(e,t)=>Ea([11.7,t?-.8:8.8],e+ +!!t),i=(e,t)=>Ea([11.7,t?0:8],e,e);function a(e,t){return n[e.level]?.path(e.point,t.point)?.map(t=>Ea(t,e.level))??null}function o(e,t){if(e.level!==t.level&&(e.level>=3||t.level>=3))return null;let n=e,o=[e];for(;n.level!==t.level;){let e=n.level<t.level,s=e?n.level:n.level-1,c=r(s,!e),l=r(s,e),u=a(n,c);if(!u)return null;o.push(...u.slice(1),i(s,!e),i(s,e),l),n=l}let s=a(n,t);return s?o.concat(s.slice(1)):null}function s(e){return e.stair===null?[{at:e,trail:[e]}]:[!1,!0].map(t=>({at:r(e.stair,t),trail:[e,i(e.stair,t),r(e.stair,t)]}))}let c=e=>e.slice(1).reduce((t,n,r)=>t+Math.hypot(n.point[0]-e[r].point[0],n.point[1]-e[r].point[1],Da(n)-Da(e[r])),0);function l(e){return e.stair===null?n[e.level]?.free(e.point)??!1:e.level===e.stair&&e.point[0]>=10.85&&e.point[0]<=12.55&&e.point[1]>=-.8&&e.point[1]<=8.8}function u(e,t){if(!l(e)||!l(t))return null;if(e.stair!==null&&e.stair===t.stair)return[e,t];let n=null,r=1/0;for(let i of s(e))for(let e of s(t)){let t=o(i.at,e.at);if(!t)continue;let a=[...i.trail,...t.slice(1),...e.trail.slice(0,-1).reverse()],s=c(a);s<r&&(n=a,r=s)}return n}return{path:u,free:l,layers:n,height:Da,cellCount:n.reduce((e,t)=>e+t.cellCount,0),endpoint:r}}function ka(){let e=`ground`,t=new WeakSet,n=t=>e===`structure`?Xi(t):e===`furniture`?$i(t):t,r=t=>(e===`structure`?t.premultiply(new Xe().makeScale(1,1.5,1)).premultiply(new Xe().makeTranslation(0,-.02,0)):e===`furniture`&&(t.elements[13]=$i(t.elements[13])),t);class i extends Array{push(...r){for(let i of r)if(!t.has(i)){let r=((i.bottom??0)+(i.top??0))/2,a=e===`furniture`?n(r)-r:0;i.bottom!==void 0&&(i.bottom=e===`structure`?Xi(i.bottom):i.bottom+a),i.top!==void 0&&(i.top=e===`structure`?Xi(i.top):i.top+a),t.add(i)}return super.push(...r)}}class a extends Array{push(...t){for(let n of t)if(e===`structure`)n.min.y=Xi(n.min.y),n.max.y=Xi(n.max.y);else if(e===`furniture`){let e=(n.min.y+n.max.y)/2,t=$i(e)-e;n.min.y+=t,n.max.y+=t}return super.push(...t)}}return{getMode:()=>e,setMode:t=>e=t,y:n,transform:r,blocks:new i,occluders:new a}}function Aa(e,t){let n=Zi[2],r=new dt;r.name=`roof-swing`,e.add(r);let i=new Re({color:`#bf874f`}),a=new Re({color:`#ddc59a`}),o=new Re({color:`#8dbcb6`}),s=new z(5.5,n+2.9,8.8);function c(e,t,n,r,i){let a=n.clone().sub(t),o=new Z(new at(r,r,a.length(),8),i);o.position.copy(t).add(n).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new z(0,1,0),a.normalize()),o.castShadow=!0,e.add(o)}for(let e of[4.1,6.9]){for(let a of[7.8,9.8])c(r,new z(e,n+.06,a),new z(e,n+2.9,8.8),.075,i),t.push({x:e,z:a,w:.25,d:.25,bottom:n,top:n+2.9});c(r,new z(e,n+.85,8.08),new z(e,n+.85,9.52),.055,i)}c(r,new z(3.8,s.y,8.8),new z(7.2,s.y,8.8),.105,i);let l=new dt;l.position.copy(s),r.add(l);let u=2.1;for(let e of[-.76,.76])for(let t of[-.25,.25])c(l,new z(e,0,t),new z(e,-2.1,t),.018,a);function d(e,t,n,r,i,a,o){let s=new Z(new pe(e,t,n),o);s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,l.add(s)}d(1.9,.12,.72,0,-2.1,0,i),d(1.76,.1,.64,0,-2,0,o),d(1.9,.64,.09,0,-2.1+.36,-.33,i);for(let e of[-.91,.91])d(.1,.3,.72,e,-2.1+.16,0,i);t.push({x:5.5,z:8.8,w:2.05,d:.85,bottom:n,top:n+1.5});let f=0,p=0;return{update:(e,t,n)=>{p=t,f=Math.sin(e*1.6)*.1*t*(n?.25:1),l.rotation.x=f},snapshot:()=>({angle:f,blend:p,deltaY:(1-Math.cos(f))*u,deltaZ:-Math.sin(f)*u,floor:n,centre:s.toArray(),seatHeight:n+.8,legs:4,insideRailing:!0})}}function ja(t,r,i,o){let c=new dt;c.name=`reference-garden-art`,t.add(c);let u=50219,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296),f={leaf:[`#237944`,`#368b3d`,`#559c35`,`#78b135`,`#9fc744`],blue:[`#276ee0`,`#438bea`,`#75a8fa`,`#b3d1ff`],pink:[`#df73af`,`#f19acb`,`#ffbcde`,`#ffe0ed`],violet:[`#8c72cf`,`#aa92ec`,`#c4b0f5`,`#e0d0ff`],white:[`#e9edcf`,`#ffffe3`,`#fffdf5`,`#f5fff3`]},p=ua(64,e=>{e.fillStyle=`#fffdf0`,e.fillRect(0,0,64,64);for(let t=0;t<170;t++)e.fillStyle=t%3?`#f4eddb`:`#dedcc6`,e.fillRect(Math.floor(d()*64),Math.floor(d()*64),t%4?1:3,1)}),m=ua(256,e=>{e.fillStyle=`#7eae35`,e.fillRect(0,0,256,256);for(let t=0;t<9500;t++){let n=Math.floor(d()*256),r=Math.floor(d()*256);e.fillStyle=(Math.sin(n*.043)*Math.cos(r*.037)+Math.sin((n+r)*.023)*.35>.3?[`#91bb3c`,`#a8ca4a`,`#b2d052`]:[`#78a52e`,`#6b9c2b`,`#88b436`])[t%3],e.fillRect(n,r,1+Math.floor(d()*4),1)}});m.repeat.set(1,1);let h=ua(32,e=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,32,32),e.fillStyle=`#d9e7aa`,e.fillRect(15,0,2,32);for(let t=4;t<30;t+=6)e.fillStyle=`#e8f0c9`,e.fillRect(5,t,10,1),e.fillRect(17,t+3,10,1)});function _(e){let t=e===`leaf`?[[0,-.55],[-.24,-.3],[-.34,.02],[-.24,.32],[0,.55],[.24,.32],[.34,.02],[.24,-.3]]:Array.from({length:10},(e,t)=>[Math.sin(t/10*Math.PI*2)*.5,Math.cos(t/10*Math.PI*2)*.5]),n=[0,e===`leaf`?.045:-.004,0],r=[.5,.5],i=[];t.forEach(([t,i])=>{n.push(t,e===`leaf`?.005:.006+i*.004,i),r.push(t+.5,i+.5)});for(let e=0;e<t.length;e++)i.push(0,e+1,(e+1)%t.length+1);let a=new Ze;return a.setAttribute(`position`,new O(n,3)),a.setAttribute(`uv`,new O(r,2)),a.setIndex(i),a.computeVertexNormals(),a}let v={box:new pe(1,1,1),stone:new at(.48,.5,1,7),petal:_(`petal`),seed:new ye(.5),round:new g(.5,1),rock:new ke(.5,0),stem:new at(.5,.5,1,5),cone:new W(.5,1,4),leaf:_(`leaf`)},y=v.stone.getAttribute(`position`);for(let e=0;e<y.count;e++){let t=y.getX(e),n=y.getZ(e),r=Math.atan2(n,t),i=1+.14*Math.sin(r*3+.4)+.08*Math.cos(r*5);y.setXYZ(e,t*i,y.getY(e),n*i)}v.stone.computeVertexNormals();let b=new Map,x=new Map,S=(e,t,n=!1)=>{let r=e+t+n,i=b.get(r);if(!i){let a=t===`paver`?p:t===`leaf`?h:t?o[t]:null;i=n?new Ke({color:e,map:a,toneMapped:!1}):new Re({color:e,map:a,side:2}),b.set(r,i)}return i},C=0,w=0,T=0,E=0,D=0,k=0,ee=0;function j(e,t,r,i,a,o,s,c,l=0,u=0,d,f=!1,p=0){let m=v[e],h=S(t,d,f);x.has(m)||x.set(m,new Map);let g=x.get(m);g.has(h)||g.set(h,[]),g.get(h).push(new Xe().compose(new z(o,s,c),new ut().setFromEuler(new n(p,l,u)),new z(r,i,a))),C++}function M(e,t,n,i,a){r.push({x:e,z:t,w:n,d:i,bottom:0,top:a})}let N=[{name:`自由曲线草坪环路`,width:1.85,closed:!0,points:ma},{name:`入口石径`,width:2.1,points:[[3.7,12.7],[3.7,14.3],[3.4,16.2]]},{name:`入口到桥东`,width:1.85,points:[[3.7,14.7],[-1,14.8],[-6.4,15.8],[-11.9,16.3],[-15.2,18.5]]},{name:`木桥到草坪`,width:1.85,points:[[-15.2,18.5],[-12.2,20.2],[-8,20.8]]},{name:`廊台到桥西`,width:1.85,points:[[-16.1,6.7],[-17.3,9.2],[-22.3,10.4],[-24,13.8],[-24.1,17],[-22.8,18.4],[-21.4,18.5]]},{name:`厨房花径`,width:1.8,points:[[13.7,19.6],[18.2,16.6],[23.4,14.7],[25,10.3],[25,3],[24,-5.8],[22,-9.7],[20,-12]]},{name:`菜圃横向步道`,width:.85,points:[[15.3,7.5],[19.5,7.5],[25,7.5]]},{name:`菜圃纵向步道`,width:.85,points:[[19.5,3.6],[19.5,7.5],[19.5,11.4]]}];mt.length&&N.push(yt);let te=[];function P(e,t,n,r,i,a=180){let o=[],s=[],l=[];for(let r=0;r<=a;r++){let i=r/a,c=e.getPointAt(i),u=e.getTangentAt(i);if(o.push(c.x+u.z*t/2,n,c.z-u.x*t/2,c.x-u.z*t/2,n,c.z+u.x*t/2),l.push(0,i*12,1,i*12),r<a){let e=r*2;s.push(e,e+1,e+2,e+2,e+1,e+3)}}let u=new Ze;u.setAttribute(`position`,new O(o,3)),u.setAttribute(`uv`,new O(l,2)),u.setIndex(s),u.computeVertexNormals();let d=new Z(u,r);return d.name=i,d.receiveShadow=!0,c.add(d),d}for(let e of N){let t=u;e===yt&&(u=90117);let n=new ze(e.points.map(e=>new z(e[0],0,e[1])),!!e.closed,`catmullrom`,.2),r=n.getLength(),i=Math.ceil(r/.76);P(n,e.width+.13,-.003,S(`#b9ac84`),`flagstone-sand-bed`);for(let t=0;t<=i;t++){let r=t/i,a=n.getPointAt(r),o=n.getTangentAt(r),s=Math.atan2(o.x,o.z);te.push({x:a.x,z:a.z,width:e.width});for(let n of e.width<1.2?[0]:[-1,0,1]){let e=n*.58+(d()-.5)*.04,r=a.x+Math.cos(s)*e,i=a.z-Math.sin(s)*e,o=.58+d()*.16,c=.7+d()*.16,l=s+(d()-.5)*1.4;j(`stone`,`#a5a58d`,o+.035,.028,c+.035,r,.006,i,l,0,`paver`),j(`stone`,[`#e9e1c7`,`#dfdfca`,`#fff1d5`,`#cdd3c3`][t%4],o,.03,c,r,.026,i,l,0,`paver`),D++}}e===yt&&(u=t)}let F=(e,t)=>Math.min(...te.map(n=>Math.hypot(e-n.x,t-n.z)-n.width/2)),I={count:0,minPathClearance:1/0,violations:0,labCount:0};function L(e,t,n){let r=F(e,t)-n;I.count++,I.minPathClearance=Math.min(I.minPathClearance,r),r<0&&I.violations++,e>13&&t>23&&I.labCount++}let R=(e,t)=>e>=-22.4&&e<=14.5&&t>=-16.5&&t<=12.5&&(e>=-.5||t<7.7),re=(e,t)=>e>15.7&&e<23.3&&t>3.7&&t<11.1;function B(e,t,n){return!vt([e,t],n)&&!R(e,t)&&!re(e,t)&&!ba(e,t)&&F(e,t)>n+.18&&!va(e,t,n+.4)&&!(Math.abs(t-pa.z)<1.6&&e>pa.x0-1&&e<pa.x1+1)&&!(e>13.9&&e<22&&t<-7.6)}let V=(e,t,n)=>!R(e,t)&&F(e,t)>n+.22&&!va(e,t,n+.4)&&(ga.some(n=>((e-n.x)/n.rx)**2+((t-n.z)/n.rz)**2<.92)||ba(e,t)&&!xa(e,t)),H=new ze(ha.map(e=>new z(e[0],0,e[1])),!0,`catmullrom`,.2),ie=new fe;for(let e=0;e<=210;e++){let t=H.getPointAt(e/210);e===0?ie.moveTo(t.x,-t.z):ie.lineTo(t.x,-t.z)}let ae=new ot(ie);ae.rotateX(-Math.PI/2);let U=ae.getAttribute(`uv`),oe=ae.getAttribute(`position`);for(let e=0;e<U.count;e++)U.setXY(e,(oe.getX(e)+8)/23,(oe.getZ(e)-16)/12);let se=new Z(ae,new Re({map:m}));se.name=`mottled-open-lawn`,se.position.y=.019,se.receiveShadow=!0,c.add(se);let ce=new fe,le=new ze(ma.map(e=>new z(e[0],0,e[1])),!0,`catmullrom`,.2);for(let e=0;e<=180;e++){let t=le.getPointAt(e/180),n=3.6+(t.x-3.6)*.935,r=22+(t.z-22)*.86;e?ce.lineTo(n,-r):ce.moveTo(n,-r)}let ue=new Y(ie.getPoints(210));ce.holes.push(ue);let de=new ot(ce);de.rotateX(-Math.PI/2);let me=new Z(de,new Re({map:m,transparent:!0,opacity:.55,depthWrite:!1}));me.name=`connected-irregular-lawn-verge`,me.position.y=.021,me.receiveShadow=!0,c.add(me);let he=[],ge=new a(-18.3,19.2);for(let e=0;e<192;e++){let t=e/192*Math.PI*2,n=Math.cos(t),r=Math.sin(t),i=0;for(let e of fa){let t=ge.x-e.x,a=ge.y-e.z,o=(n/e.rx)**2+(r/e.rz)**2,s=2*(t*n/e.rx**2+a*r/e.rz**2),c=(t/e.rx)**2+(a/e.rz)**2-1;i=Math.max(i,(-s+Math.sqrt(s*s-4*o*c))/(2*o))}let a=1+.009*Math.sin(t*7);he.push(new z(ge.x+n*i*a,0,ge.y+r*i*a))}let _e=new fe;he.forEach((e,t)=>t?_e.lineTo(e.x,-e.z):_e.moveTo(e.x,-e.z)),_e.closePath();let G=new ot(_e);G.rotateX(-Math.PI/2);let K=G.getAttribute(`uv`),ve=G.getAttribute(`position`);for(let e=0;e<K.count;e++)K.setXY(e,(ve.getX(e)+24)/8,(ve.getZ(e)-13)/10);let q=new Z(G,new Ke({color:`#079fb9`,toneMapped:!1}));q.name=`deep-turquoise-koi-pool`,c.add(q);let be=o.water.clone();be.repeat.set(5,5);let xe=new Ke({map:be,color:`#d3ffff`,transparent:!0,opacity:.31,depthWrite:!1,toneMapped:!1}),Se=new Z(G,xe);Se.name=`koi-pool-water`,Se.position.y=.17,Se.renderOrder=2,c.add(Se),he.forEach((e,t)=>{if(t%3||Math.abs(e.z-pa.z)<1.7)return;let n=e.x-ge.x,r=e.z-ge.y,i=Math.hypot(n,r),a=e.x+n/i*.25,o=e.z+r/i*.25;j(`rock`,[`#9baba0`,`#bec5aa`,`#dfd8b2`,`#a4af96`][t%4],.68+d()*.4,.36+d()*.45,.6+d()*.3,a,.16,o,d()*6,.08),M(a,o,.58,.55,.7),t%9==0&&j(`rock`,`#779858`,.48,.14,.39,a+.07,.47,o-.03,1)});let Ce=S(`#c48d46`,`wood`),Te=new Map;function Ee(e,t,n,r=22){Te.has(n)||Te.set(n,[]),Te.get(n).push(new A(new ze(e),r,t,6,!1))}let De=pa.x1-pa.x0;for(let e=0;e<32;e++){let t=pa.x0+(e+.5)*De/32,n=wa(t,pa.z),r=Math.atan(Math.cos((t-pa.x0)/De*Math.PI)*Math.PI*pa.rise/De);if(j(`box`,e%3?`#dfa758`:`#f0c77b`,De/32+.01,.14,pa.width,t,n-.075,pa.z,0,r,`wood`),e%5==0)for(let e of[-1,1])j(`box`,`#bc7b32`,.15,1.12,.15,t,n+.56,pa.z+e*1.2,0,0,`wood`),j(`round`,`#ecc078`,.23,.17,.23,t,n+1.16,pa.z+e*1.2)}for(let e of[-1,1])for(let t of[.43,1.06])Ee(Array.from({length:33},(n,r)=>{let i=pa.x0+r*De/32;return new z(i,wa(i,pa.z)+t,pa.z+e*1.2)}),t>.5?.085:.05,Ce);let Oe=[],Ae=[];for(let e=-1;e<=65;e++){let t=e<0?pa.x0-.035:e>64?pa.x1+.035:pa.x0+e*De/64,n=wa(t,pa.z);if(Oe.push(t,n,pa.z-1.1,t,n,pa.z+1.1),e<65){let t=(e+1)*2;Ae.push(t,t+1,t+2,t+2,t+1,t+3)}}let J=new Ze;J.setAttribute(`position`,new O(Oe,3)),J.setIndex(Ae),J.computeVertexNormals();let je=new Z(J,new Ke({visible:!1}));je.userData.level=0,je.name=`short-arched-bridge-walk-surface`,c.add(je),i.push(je);for(let e=0;e<24;e++){let t=e*2.4,n=.3+d()*1.25;j(`rock`,[`#9baa97`,`#bac5ae`,`#d5d7ba`][e%3],.7+d()*.65,.5+d()*.65,.6+d()*.6,-19.4+Math.cos(t)*n,.23+e%4*.33,14.7+Math.sin(t)*n,t,.15)}M(-19.4,14.5,2.7,2.5,1.9);let Me=ua(64,e=>{e.fillStyle=`#39c7e5`,e.fillRect(0,0,64,64);for(let t=0;t<110;t++)e.fillStyle=t%3?`#e9ffff`:`#a6f5fb`,e.fillRect(6+Math.floor(d()*51),Math.floor(d()*64),1+Math.floor(d()*3),4+Math.floor(d()*16))});Me.repeat.set(1,2);let Ne=new Ke({map:Me,color:`#bcffff`,side:2,toneMapped:!1}),Pe=[],X=[],Fe=[];for(let e=0;e<=20;e++){let t=e/20,n=1.7*(1-t)+.18,r=14.6+t**.7*1.1,i=.64+t*.35;if(Pe.push(-19.2-i/2,n,r,-19.2+i/2,n,r+.02),X.push(0,t*2,1,t*2),e<20){let t=e*2;Fe.push(t,t+2,t+1,t+2,t+3,t+1)}}let Ie=new Ze;Ie.setAttribute(`position`,new O(Pe,3)),Ie.setAttribute(`uv`,new O(X,2)),Ie.setIndex(Fe),Ie.computeVertexNormals(),c.add(new Z(Ie,Ne));let Le=[],Be=new Ke({color:`#e7ffed`,transparent:!0,opacity:.7,toneMapped:!1});for(let e=0;e<12;e++){let t=new Z(new l(.18+e*.023,.012,3,20),Be);t.rotation.x=-Math.PI/2,t.position.set(-19.2+(e%3-.8)*.27,.182,15.7+Math.floor(e/3)*.14),c.add(t),Le.push(t)}let Ve=[];for(let e=0;e<9;e++){let t=new dt,n=new Z(new s(1,12,8),S(`#fff4d2`,void 0,!0));n.scale.set(.39,.061,.142),t.add(n);for(let n=0;n<3;n++){let r=new Z(new s(1,8,5),S(e%3?`#ff5216`:`#ffaf19`,void 0,!0));r.scale.set(.075+n*.01,.008,.11),r.position.set(.15-n*.13,.048,0),t.add(r)}let r=new Z(new W(.11,.18,3),S(`#ff9c4f`,void 0,!0));r.rotation.z=Math.PI/2,r.scale.set(.4,1,.7),r.position.x=-.4,t.add(r);for(let e of[-1,1]){let n=new Z(new s(.017,6,4),S(`#2c352e`));n.position.set(.27,.031,e*.079),t.add(n)}t.name=`garden-koi-`+e,c.add(t),Ve.push(t)}let He=[],Ue=new Ke({color:`#dcffff`,transparent:!0,opacity:.46,depthWrite:!1,toneMapped:!1});for(let e=0;e<9;e++){let e=new Z(new l(.42,.009,3,22),Ue);e.rotation.x=-Math.PI/2,e.scale.set(1,.5,1),e.renderOrder=3,c.add(e),He.push(e)}for(let e=0;e<15;e++){let t=e*2.399,n=-18.5+Math.cos(t)*(2.9+e%3*.26),r=22.3+Math.sin(t)*(2.5+e%2*.35);if(j(`petal`,e%2?`#74a631`:`#9ac83f`,.64,.16,.56,n,.18,r,t),e%3==0){for(let e=0;e<9;e++){let t=e/9*Math.PI*2;j(`petal`,e%2?`#ffb4d1`:`#fff2db`,.15,.65,.32,n+Math.cos(t)*.08,.23,r+Math.sin(t)*.08,-t)}j(`round`,`#f6d45f`,.13,.07,.13,n,.31,r)}}function We(e,t,n,r,i=9){for(let a=0;a<i;a++){let i=a*2.399,o=r*(.15+d()*.32);j(`leaf`,f.leaf[a%5],r*.38,1,r*.62,e+Math.cos(i)*o,t+r*.15+a%3*r*.12,n+Math.sin(i)*o,i,(d()-.5)*.8,`leaf`,!1,(d()-.5)*.6)}}function Ge(e,t,n,r,i,a,o){let s=new ut().setFromUnitVectors(new z(0,1,0),o);for(let o=0;o<4;o++){let c=o*Math.PI/2,l=new z(Math.cos(c)*r*.34,0,Math.sin(c)*r*.34).applyQuaternion(s),u=S(i[a%7==0?2:a%3?0:1]);x.has(v.petal)||x.set(v.petal,new Map);let d=x.get(v.petal);d.has(u)||d.set(u,[]),d.get(u).push(new Xe().compose(new z(e+l.x,t+l.y,n+l.z),s.clone().multiply(new ut().setFromAxisAngle(new z(0,1,0),Math.PI/2-c)),new z(r*.5,1,r*.7))),C++}j(`seed`,`#fff7a4`,r*.13,r*.06,r*.13,e+o.x*.012,t+o.y*.012,n+o.z*.012),w++}function qe(e,t,n,r,i=!1,a=0,o=!1){let s=n*.82;if(!(o?F(e,t)>s+.18:i?V(e,t,s):B(e,t,s)))return;L(e,t,s),E++,M(e,t,n*.65,n*.65,a+n*.92),We(e,a+.05,t,n,14);let c=[f.blue,f.pink,f.violet,f.white][r%4];for(let r=0;r<4;r++){let i=r*2.399,o=n*.29,s=e+Math.cos(i)*o,l=t+Math.sin(i)*o,u=a+n*(.64+r%2*.16);j(`stem`,`#3e8643`,.026,u,.026,s,u/2,l);for(let e=0;e<32;e++){let t=e*2.399,r=-.2+1.18*(e+.5)/32,i=Math.sqrt(1-r*r)*n*.23;Ge(s+Math.cos(t)*i,u+r*n*.23,l+Math.sin(t)*i,n*.12,c,e,new z(Math.cos(t)*Math.sqrt(1-r*r),r,Math.sin(t)*Math.sqrt(1-r*r)))}}}function Je(e,t,n,r,i=!1){if(!(i?V(e,t,.34):B(e,t,.34)))return;L(e,t,.34),T++;let a=.36+r*.65,o=[`#fffbea`,`#f692ce`,`#fff4d1`,`#e274b5`,`#edc2ed`][n%5];j(`stem`,`#4e8d31`,.014,a,.014,e,a/2,t);for(let r of[-1,1])j(`leaf`,f.leaf[(n+2)%5],.14,1,.35,e+r*.07,a*.43,t,r*.7,r*.5,`leaf`,!1,.3);for(let n=0;n<8;n++){let r=n*Math.PI/4;j(`petal`,o,.125,1,.28,e+Math.cos(r)*.11,a,t+Math.sin(r)*.11,-r)}j(`round`,`#f3c73d`,.115,.05,.115,e,a+.025,t)}function Ye(e,t,n,r=!1){let i=n*.66;if(r?V(e,t,i):B(e,t,i)){L(e,t,i);for(let r=0;r<5;r++){let i=r*2.399;j(`leaf`,f.leaf[(r+2)%5],n*.15,1,n*.95,e+Math.cos(i)*n*.08,.08+d()*.07,t+Math.sin(i)*n*.08,i,.65,`leaf`,!1,.9)}k++}}for(let[e,t,n,r,i]of[[-9,9.9,9,2.4,19],[-3,12.1,5,2.8,9],[10.5,13.6,6.2,2.8,12],[-25,23,3,8,15],[-11.7,24.4,4,4.2,19],[-4.5,30.6,7,3.4,17],[4.5,31,8,4.5,20],[13.8,29.6,6,4,17],[20.3,24.2,5,6,18],[23,18.8,4.4,4.5,14],[26.3,10,2,10,9]])for(let a=0;a<i;a++)qe(e+(d()-.5)*n,t+(d()-.5)*r,1.15+d()*.62,a+Math.floor(t));let Qe=[[-10.7,11.8,10,3,220],[-24.4,22.8,4.8,12,210],[-11,26.4,5.5,6,220],[-4,30.1,11,4.5,360],[9,30.3,13,5,450],[21.4,25.2,6.2,9,360],[22,17.2,6.5,4,170],[26.5,6,3,12,180],[-25,-4,4,19,120],[22,-4,2,9,80]];for(let[e,t,n,r,i]of Qe)for(let a=0;a<i;a++){let i=e+(d()-.5)*n,o=t+(d()-.5)*r;Je(i,o,a,.25+d()*.75),a%4==0&&Ye(i+.2,o+.15,.65+d()*.45)}for(let e=0;e<330;e++){let t=Qe[e%Qe.length],n=t[0]+(d()-.5)*t[2],r=t[1]+(d()-.5)*t[3];if(B(n,r,.42)){L(n,r,.42),We(n,.03,r,.5,6);for(let e=0;e<3;e++){let t=n+(e-1)*.15,i=.75+d()*.45;j(`stem`,`#56853d`,.014,i,.014,t,i/2,r);for(let e=0;e<6;e++)j(`petal`,f.violet[e%4],.1,1,.13,t+Math.sin(e*2.4)*.04,i-.2+e*.06,r+Math.cos(e*2.4)*.04,e)}}}for(let[e,t]of[[-21,13.3],[-17,13.1],[-22.5,23.7],[-13.4,24.8]])for(let n=0;n<9;n++){let r=e+(d()-.5)*.6,i=t+(d()-.5)*.6,a=1.2+d()*.7;B(r,i,.12)&&(j(`stem`,`#82a74a`,.022,a,.022,r,a/2,i),j(`leaf`,`#b4cc5b`,.18,1,.9,r+.1,a*.5,i,n,.7,`leaf`,!1,.4),j(`round`,`#ead799`,.13,.56,.13,r,a,i))}let $e=[];for(let[e,[t,n]]of[[17.5,5.5],[21.5,5.5],[17.5,9.5],[21.5,9.5]].entries()){let r=2.8,i=2.4;M(t,n,r,i,1.4),$e.push({x:t,z:n,w:r,d:i,crop:[`lettuce`,`tomato`,`herbs`,`carrot`][e]}),j(`box`,`#765033`,r,.29,i,t,.16,n),j(`box`,`#51422c`,2.6199999999999997,.08,2.2199999999999998,t,.33,n);for(let e of[-1,1])j(`box`,`#c28a46`,2.88,.44,.11,t,.24,n+e*i/2,0,0,`wood`),j(`box`,`#d7a65b`,.11,.44,i,t+e*r/2,.24,n,0,0,`wood`);for(let e of[-1,1])for(let a of[-1,1])j(`box`,`#e4bb78`,.16,.55,.16,t+e*r/2,.29,n+a*i/2,0,0,`wood`);for(let r=0;r<3;r++)for(let i=0;i<4;i++){let a=t-.99+i*.66,o=n-.72+r*.71;if(e===1){j(`stem`,`#b6a563`,.035,1.15,.035,a,.9,o),We(a,.52,o,.44,12);for(let e=0;e<4;e++)j(`round`,e%2?`#e98832`:`#dd5731`,.17,.19,.17,a+Math.sin(e*2)*.15,.69+e*.13,o+Math.cos(e*2)*.15)}else if(We(a,.38,o,e===0?.54:.4,10),e===3&&j(`cone`,`#e79734`,.1,.2,.1,a,.4,o),e===2)for(let e=0;e<3;e++)j(`stem`,`#648b47`,.012,.28,.012,a+(e-1)*.07,.58,o),j(`round`,`#ac99d9`,.055,.13,.055,a+(e-1)*.07,.75,o)}}let et=[];for(let[e,t]of[..._a.map(e=>[e.x,e.z]),[1.5,12.9],[6,14.3],[-12.1,22.9],[-24.6,18.5],[-10.9,27.8],[-1.5,29.5],[14.7,28.3],[17.5,22.5],[23,12.6],[23.3,1.5]])if(!(F(e,t)<.3||va(e,t,.4))){et.push({x:e,z:t}),M(e,t,.44,.44,1.1),j(`stone`,`#b8a789`,.6,.1,.6,e,.05,t,0,0,`paver`),j(`box`,`#a96c27`,.43,.19,.43,e,.19,t,0,0,`wood`),j(`box`,`#ffca58`,.32,.47,.32,e,.53,t,0,0,void 0,!0);for(let n of[-1,1])for(let r of[-1,1])j(`box`,`#9d6325`,.045,.51,.045,e+n*.18,.54,t+r*.18,0,0,`wood`);j(`box`,`#cc9544`,.56,.06,.56,e,.81,t,0,0,`wood`),j(`cone`,`#b77c31`,.81,.21,.81,e,.94,t,Math.PI/4,0,`wood`),j(`round`,`#efd08a`,.13,.13,.13,e,1.09,t)}function tt(e,t,n,r=!1){M(e,t,.75*n,.75*n,5*n);let i=S(`#916436`,`bark`);Ee([new z(e,0,t),new z(e-.25*n,1.1*n,t+.12*n),new z(e+.12*n,2.6*n,t),new z(e+.28*n,3.6*n,t)],.23*n,i,12);for(let a=0;a<9;a++){let o=a*2.399,s=Math.cos(o),c=Math.sin(o),l=new z(e+s*(a%3==0?.95:1.85)*n,3.8*n+a%3*.33*n,t+c*(a%3==0?.9:1.65)*n);Ee([new z(e,1.5*n+a%3*.25*n,t),new z(e+s*.8*n,2.9*n,t+c*.7*n),l],.075*n,i,12);for(let e=0;e<3;e++){let t=o+(e-1)*.5,s=l.x+Math.cos(t)*n*.5,c=l.z+Math.sin(t)*n*.5,u=l.y+Math.sin(e*2)*n*.35;Ee([l,new z(s,u,c)],.028*n,i,5);for(let e=0;e<66;e++){let t=e*2.399,i=Math.sqrt(d())*n*1,o=s+Math.cos(t)*i,l=c+Math.sin(t)*i,p=u+Math.sqrt(Math.max(0,1-i*i/(n*n)))*n*.65+(d()-.5)*n*.45;if(r){e%4==0&&j(`leaf`,`#54943c`,.22*n,1,.32*n,o,p-.1,l,t,0,`leaf`);for(let t=0;t<5;t++){let r=t/5*Math.PI*2;j(`petal`,f.pink[(e+t)%4],.18*n,1,.24*n,o+Math.cos(r)*.07*n,p,l+Math.sin(r)*.07*n,r,.1,void 0,!1,(d()-.5)*.8)}}else j(`leaf`,f.leaf[(e+a)%5],(.28+d()*.12)*n,1,(.4+d()*.2)*n,o,p,l,t,(d()-.5)*1.6,`leaf`,!1,(d()-.5)*1.4),ee++,e%13==0&&j(`round`,`#e5c442`,.13*n,.18*n,.13*n,o,p-.25*n,l)}}}}tt(-27.4,23,1.25,!0),tt(43,26,1.78),tt(27,14.5,1.1,!0),tt(-25.7,5.3,1.18),tt(26,-2.5,1);for(let[e,t,n]of[[-29,-8,1.1],[-29,14,.95],[29,-12,1.2],[31,7,1]])tt(e,t,n);for(let[e,t]of Te){let n=we(t,!1);t.forEach(e=>e.dispose());let r=new Z(n,e);r.castShadow=!0,r.receiveShadow=!0,r.name=`merged-garden-branches-or-rails`,c.add(r)}let nt={shrubs:E,flowers:T,grasses:k},rt=[],it=[];function st(e,t,n){if(V(e,t,n*.85)){L(e,t,n*.85);for(let r=0;r<6;r++){let i=r*2.399;for(let a=1;a<=6;a++){let o=a/6,s=e+Math.cos(i)*o*n*.65,c=t+Math.sin(i)*o*n*.65,l=.08+Math.sin(o*Math.PI*.9)*n*.45;for(let e of[-1,1])j(`leaf`,f.leaf[(r+a)%5],(.2-o*.1)*n,1,.25*n,s+Math.sin(i)*e*.07,l,c-Math.cos(i)*e*.07,i+e*.85,.15,`leaf`,!1,.35)}}}}function ct(e,t,n){if(V(e,t,n*.3)){rt.push([e,t]),M(e,t,n*.5,n*.5,n*.85);for(let r=0;r<3;r++){let i=r*2.399;We(e+Math.cos(i)*n*.16,.18+r*.12,t+Math.sin(i)*n*.16,n*.92,18),j(`stem`,`#80603a`,.03,n*.7,.03,e,n*.35,t)}}}ga.forEach((e,t)=>{let n=new fe;for(let r=0;r<=48;r++){let i=r/48*Math.PI*2,a=1+.12*Math.sin(i*3+t)+.045*Math.cos(i*7),o=e.x+Math.cos(i)*e.rx*a,s=e.z+Math.sin(i)*e.rz*a;r?n.lineTo(o,-s):n.moveTo(o,-s)}let r=new ot(n);r.rotateX(-Math.PI/2);let i=new Z(r,S(t===3?`#839944`:`#6d873b`));i.name=`lawn-planted-bay-`+e.id,i.position.y=.023,i.receiveShadow=!0,c.add(i);for(let n=0;n<(t===3?95:65);n++){let r=n*2.399,i=Math.sqrt(d())*.94,a=e.x+Math.cos(r)*e.rx*i,o=e.z+Math.sin(r)*e.rz*i;t===0&&Math.hypot(a-8.1,o-19.1)<.78||(Je(a,o,t===0?n%4==0?4:0:t===3?+(n%3==0):n+t,t===0?.05+d()*.15:.12+d()*.39,!0),n%5==0&&Ye(a,o,.45+d()*.35,!0))}});for(let[e,t,n]of[[6.6,19.1,.95],[8.8,18.7,1.05],[12.8,23.1,.9],[-5.65,22.8,.85],[.8,26.2,.65]])ct(e,t,n);for(let[e,t,n]of[[7.35,19.55,1.15],[8.6,19.8,.8],[12.1,23.5,.85],[-5.8,21.8,.75],[1.9,26.1,.7]])st(e,t,n);for(let[e,t,n,r]of[[-5.6,23.4,.85,0],[12.45,22.65,.85,2],[.1,26.1,.85,1],[2.7,26,.75,0]])qe(e,t,n,r,!0);for(let[e,t,n,r,i]of[[8.1,19.1,1.15,1,.82],[8.9,19.3,.65,.48,.5],[12.8,23.8,.64,.4,.57],[2.25,26.15,.7,.36,.52]])V(e,t,n*.15)&&(j(`rock`,`#bdc3a6`,n,r,i,e,r*.46,t,.45),j(`rock`,`#93a06a`,n*.55,.11,i*.6,e-.1,r*.81,t+.03,.3),M(e,t,n*.73,i*.72,r),it.push([e,t]));for(let e=0;e<260;e++){let t=e/260;if(Math.sin(t*19+.3)<-.48)continue;let n=H.getPointAt(t),r=H.getTangentAt(t),i=.17+d()*.43,a=n.x+r.z*i,o=n.z-r.x*i;xa(a,o)||(Je(a,o,+(e%5==0),.03+d()*.16,!0),e%4==0&&Ye(a,o,.3+d()*.25,!0))}for(let e=0;e<1100;e++){let t=-7+d()*21,n=17+d()*10;ba(t,n)&&!xa(t,n)&&V(t,n,.08)&&(We(t,-.025,n,.42+d()*.23,6),k++,e%5==0&&Je(t,n,e%2?0:1,.02+d()*.1,!0))}let lt={shrubs:E-nt.shrubs,flowers:T-nt.flowers,grassTufts:k-nt.grasses,leafShrubs:rt,rocks:it};if(mt.length){let e=new ze(yt.points.map(e=>new z(e[0],0,e[1])),!1,`catmullrom`,.2),t=Math.floor(e.getLength()/1.65);for(let n=1;n<t;n++){let r=n/t,i=e.getPointAt(r),a=e.getTangentAt(r);for(let e of[-1,1]){let t=2.15+n%3*.14;qe(i.x+a.z*e*t,i.z-a.x*e*t,.92+n%3*.07,n+ +(e>0));for(let t=0;t<3;t++){let r=1.48+t*.16;Je(i.x+a.z*e*r+a.x*(t-1)*.3,i.z-a.x*e*r+a.z*(t-1)*.3,n+t,.15+t%2*.12)}}}for(let e of[-1,1])for(let t=0;t<6;t++){let n=_t(e<0?-7.45:8.55,-3.9+t*1.55);qe(n[0],n[1],1.05,t+ +(e<0));for(let n=0;n<3;n++){let r=_t(e<0?-7-n*.16:8.12+n*.16,-3.9+t*1.55+.32);Je(r[0],r[1],n+t,.16)}}for(let e=0;e<7;e++){let t=_t(-5.2+e*1.65,6.7);qe(t[0],t[1],1.05,e)}for(let e of[-1,1])for(let t=0;t<3;t++){let n=_t(e*4.35+(t-1)*.76,-5.95);qe(n[0],n[1],.82,t+ +(e>0),!1,.47,!0)}}let ft=0;for(let[e,t]of x){let n=new Map,r=[...t.values()].reduce((e,t)=>e+t.length,0)*(e.index?.count??e.attributes.position.count)>32e3;for(let[e,i]of t){let t=e;for(let e of i){let i=r?Math.floor((e.elements[12]+1)/12)+`,`+Math.floor((e.elements[14]-3)/11):`all`,a=[t.type,t.side,t.map?.uuid,t.toneMapped,i].join(`/`);if(!n.has(a)){let e=t.clone();e.color.set(16777215),n.set(a,{m:e,items:[]})}n.get(a).items.push({a:e,c:t.color})}}for(let{m:t,items:r}of n.values()){let n=new ne(e,t,r.length);r.forEach(({a:e,c:t},r)=>{n.setMatrixAt(r,e),n.setColorAt(r,t)}),n.castShadow=e!==v.petal&&e!==v.stem&&e!==v.stone&&e!==v.leaf,n.receiveShadow=!0,n.computeBoundingSphere(),n.name=`garden-art-cell`,c.add(n),ft++}}let pt=0,ht=-20;function gt(t){pt+=t;let n=pt-ht,r=e.smoothstep(n,0,2.3)*(1-e.smoothstep(n,6,10));Me.offset.y=-pt*.55,Ve.forEach((t,n)=>{let i=pt*(.15+n*.008)+n*2.399;if(t.position.set(-18.5+Math.cos(i)*(2.6+n%3*.35),.095,22.3+Math.sin(i)*(1.9+n%2*.7)),t.rotation.y=Math.atan2(-Math.cos(i)*(1.9+n%2*.7),-Math.sin(i)*(2.6+n%3*.35)),r>0){let i=n*Math.PI*2/9+pt*.45,a=1.06+.21*Math.sin(3*pt+n);t.position.x=e.lerp(t.position.x,-18.5+Math.cos(i)*a,r),t.position.z=e.lerp(t.position.z,22.35+Math.sin(i)*a*.78,r),t.rotation.y=e.lerp(t.rotation.y,Math.PI-i,r)}t.children[4].rotation.y=Math.sin(pt*7+n)*.22;let a=He[n],o=.7+(Math.sin(pt*1.6+n)+1)*.2;a.position.set(t.position.x,.18,t.position.z),a.scale.set(o,o*.55,o),a.rotation.z=t.rotation.y}),Le.forEach((e,t)=>{e.scale.setScalar(.6+(pt*.8+t*.13)%1*.8)})}return gt(0),{animate:gt,feed:()=>{ht=pt},snapshot:()=>({time:pt,fishPositions:Ve.map(e=>e.position.toArray()),cascadeOffset:Me.offset.y}),stats:{reference:`参考素材/室外花园效果图_20261109.png`,layout:`short-bridge-over-inlet_open-front-pool_continuous-mixed-flower-borders`,lawn:{outline:ha,pathOutline:ma,pockets:ga,lights:_a,added:lt},plantingAudit:I,paths:N,pathStones:D,shrubs:E,florets:w,flowers:T,grasses:k,treeLeaves:ee,lanterns:et,beds:$e,pond:{lobes:fa,waterY:.17,fish:9,lilies:15,cascade:!0},bridge:{ends:[[pa.x0,pa.z],[pa.x1,pa.z]],width:pa.width,arch:pa.rise,rails:`continuous-curved`},instances:C,drawCalls:ft,ornamentalTrees:5,treeStyle:`branching-pointed-leaf-meshes-no-sphere-canopies`}}}function Ma(){let e=Array.from({length:6},(e,t)=>{let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,64);return i.addColorStop(0,`#75c8ef`),i.addColorStop(1,`#d4edf4`),r.fillStyle=i,r.fillRect(0,0,64,64),t!==3&&(r.fillStyle=`#e7f7f9`,r.fillRect(7+t%3*5,12,24,4),r.fillRect(15+t%3*5,8,12,4),r.fillRect(40,22,14,3)),n}),t=new de(e);t.colorSpace=be,t.magFilter=Me,t.minFilter=b,t.generateMipmaps=!1,t.needsUpdate=!0;let n=new Je({color:`#a0dbea`,specular:`#e9fbff`,shininess:110,transparent:!0,opacity:.17,depthWrite:!1,side:2,envMap:t,combine:1,reflectivity:.38});n.name=`window-glass`;let r=new Ke({color:`#d9f7ff`,transparent:!0,opacity:.29,depthWrite:!1,toneMapped:!1});return r.name=`window-pixel-highlights`,{pane:n,sheen:r,reflection:t}}function Na(t,n,r){let i=[],a=new Re({color:`#b77d4e`}),o=new Re({color:`#e8bc61`}),s=0;function c(e,t,n,i,a,o,s,c){let l=new Z(new pe(t,n,i),c);l.position.set(a,o,s),l.castShadow=c!==r,e.add(l)}function l(e){let s=new dt;s.position.set(e.x,Xi(e.y),e.z),s.rotation.y=e.turn?Math.PI/2:0,t.add(s);let l=new dt;s.add(l);let u=e.width,d=e.height*1.5;for(let e of[-u/2+.045,u/2-.045])c(l,.09,d,.09,e,d/2,0,a);for(let e of[.05,d-.05])c(l,u,.1,.09,0,e,0,a);c(l,u,.07,.075,0,.36,0,a);let f=new Z(new ce(u-.18,d-.22),r);f.position.y=d/2,l.add(f),c(l,.055,.32,.07,u/2-.22,1.15,.075,o),c(s,u*2+.2,.12,.16,-u*.5,d+.07,0,a);let p={x:e.x,z:e.z,w:e.turn?.12:u,d:e.turn?u:.12,bottom:e.y,top:e.y+e.height};n.push(p),i.push({spec:e,leaf:l,block:p,open:!1,progress:0,blocked:!0})}function u(e,t){let{x:n,z:r,turn:a}=i.find(t=>t.spec.id===e).spec;return a?[n+(t[0]<n?-1.15:1.15),r]:[n,r+(t[1]<r?-1.15:1.15)]}function d(e,t){let r=i.find(t=>t.spec.id===e);return r?r.open&&Math.abs(t[0]-r.block.x)<r.block.w/2+.5&&Math.abs(t[1]-r.block.z)<r.block.d/2+.5?`occupied`:(r.open=!r.open,!r.open&&!r.blocked&&(n.push(r.block),r.blocked=!0,s++),r.open?`opening`:`closing`):`missing`}function f(t,r=!1){for(let a of i){let i=+!!a.open;if(a.progress=e.clamp(a.progress+Math.sign(i-a.progress)*t*(r?20:2),0,1),a.leaf.position.x=-a.progress*(a.spec.width+.12),a.progress===1&&a.blocked&&a.open){let e=n.indexOf(a.block);e>=0&&n.splice(e,1),a.blocked=!1,s++}}}function p(e){let t=i.find(t=>t.spec.id===e);return(t.open?`关闭`:`打开`)+t.spec.name}return{add:l,approach:u,toggle:d,animate:f,label:p,get revision(){return s},snapshot:()=>i.map(e=>({id:e.spec.id,open:e.open,progress:e.progress,blocked:e.blocked,level:e.spec.level,at:[e.spec.x,e.spec.z]}))}}function Pa(e){let t=new dt;t.name=`room-lighting`,e.add(t);let n=[],r=[],i=new Re({color:`#8c684b`}),a=new Re({color:`#fff0cf`,emissive:`#ffd493`,emissiveIntensity:.48}),o=new Ke({color:`#ffecc0`,toneMapped:!1});function s(e,n,r,i,a){let o=new Z(e,n);return o.position.set(r,i,a),t.add(o),o}let c=(e,t,n,r,i,a)=>s(new at(e,e,t,12),a,n,r,i);function l(e,t,r,l,u,d,f,p=!1){if(u=Xi(u),d=t===`挑高客厅`?Xi(d):Qi(d,f[0])+.55,c(.13,.065,r,u-.035,l,i),c(.014,u-d-.23,r,(u+d+.2)/2-.04,l,i),p){s(new pe(.48,.38,.48),a,r,d,l);for(let e of[-.25,.25])s(new pe(.035,.43,.51),i,r+e,d,l);for(let e of[-.22,.22])s(new pe(.57,.045,.57),i,r,d+e,l)}else s(new at(.16,.34,.3,12,1,!0),a,r,d,l),c(.3,.035,r,d-.155,l,o);n.push({id:e,zone:t,kind:`pendant`,levels:f,position:new z(r,d-.22,l),target:new z(r,Qi(f[0]===0?.8:4.7,f[0]),l),intensity:p?12:9,distance:p?9:5.5,color:`#ffd59b`})}function u(e,t,r,s,l,u){l=Xi(l),c(.3,.07,r,l,s,i),c(.26,.12,r,l-.08,s,a),c(.23,.025,r,l-.15,s,o),n.push({id:e,zone:t,kind:`ceiling`,levels:[u],position:new z(r,l-.21,s),target:new z(r,Qi(u?4.6:.8,u),s),intensity:12,distance:7,color:`#ffe4b5`})}function d(e,t,r,a,s,l,u){s=Xi(s),l.y=t===`楼梯`?Xi(l.y):Qi(l.y,u),c(.1,.08,r,s+.07,a,i);let d=c(.075,.16,r,s-.03,a,i),f=l.clone().sub(new z(r,s,a)).normalize();d.quaternion.setFromUnitVectors(new z(0,-1,0),f),c(.055,.014,r+f.x*.12,s+f.y*.12,a+f.z*.12,o).quaternion.copy(d.quaternion),n.push({id:e,zone:t,kind:`spot`,levels:[u],position:new z(r,s-.12,a),target:l,intensity:24,distance:6,color:`#ffe5bd`})}function f(e,t,r,l,u,d){u=Qi(u,d),!e.startsWith(`bedside`)&&e!==`study-desk`&&(c(.14,.045,r,u,l,i),c(.018,.33,r,u+.18,l,i),s(new at(.12,.23,.23,12,1,!0),a,r,u+.43,l),c(.2,.015,r,u+.305,l,o)),n.push({id:e,zone:t,kind:`desk`,levels:[d],position:new z(r,u+.28,l),target:new z(r,u,l),intensity:2.8,distance:2.8,color:`#ffcd89`})}l(`living-a`,`挑高客厅`,-7,-5.2,9.8,6.3,[0,1],!0),l(`living-b`,`挑高客厅`,-7,-1.8,9.8,6.75,[0,1],!0),l(`living-c`,`挑高客厅`,-9,-3.5,9.22,5.9,[0,1],!0),l(`dining`,`餐桌`,4.2,-11.2,3.65,2.85,[0]),u(`entry`,`玄关`,3.6,8.6,3.57,0);for(let e of[8,10,12])l(`counter-`+e,`窗边长桌`,e,11.3,3.65,2.75,[0]);for(let e of[9.2,10.8])d(`island-`+e,`厨房岛台`,e,-10.9,3.52,new z(e,1.02,-10.9),0);for(let e of[8.5,11])d(`kitchen-`+e,`厨房操作台`,e,-14.05,3.52,new z(e,1,-14.9),0);for(let e of[0,1])d(`stairs-`+e,`楼梯`,13.5,4,3.45+e*3.74,new z(11.7,2+e*3.74,4),e);u(`study`,`书房`,5.8,-10.8,7.31,1),f(`study-desk`,`书桌`,7.15,-11.65,4.77,1),u(`bed`,`休息区`,3.3,8.6,7.31,1);for(let e of[1.1,5.5])f(`bedside-`+e,`床头`,e,7,4.6,1);u(`commons`,`共享平台`,5,.4,7.31,1);for(let e of[7.4,9.2])d(`activity-`+e,`活动区`,e,6.2,7.24,new z(e,4,6.2),1);let p=Array.from({length:4},()=>{let e=new nt(`#ffdbab`,0,6,2);return e.castShadow=!1,t.add(e),e}),m=Array.from({length:2},()=>{let e=new it(`#ffe5bd`,0,6,.62,.65,2);return e.castShadow=!1,t.add(e,e.target),e}),h=1,g=-1,_=``;function v(e,t,i,a){if(h+=a,h<.22&&g===t&&_===i)return;h=0,g=t,_=i;let o=n.filter(e=>e.levels.includes(t)).sort((t,n)=>t.position.distanceToSquared(new z(...e))-n.position.distanceToSquared(new z(...e)));r.length=0;let s=(e,t)=>{t?(e.position.copy(t.position),e.color.set(t.color),e.intensity=t.intensity,e.distance=t.distance,e instanceof it&&e.target.position.copy(t.target),r.push(t.id)):e.intensity=0},c=o.filter(e=>e.kind!==`spot`),l=o.filter(e=>e.kind===`spot`);p.forEach((e,t)=>{e.visible=t<(i===`light`?2:4),s(e,e.visible?c[t]:void 0)}),m.forEach((e,t)=>{e.visible=i!==`light`,s(e,e.visible?l[t]:void 0)})}return v([3.6,.04,10],0,`balanced`,1),{update:v,dispose:()=>m.forEach(e=>e.shadow.dispose()),snapshot:()=>({fixtures:n.map(e=>({id:e.id,zone:e.zone,kind:e.kind,levels:e.levels,position:e.position.toArray()})),active:[...r],slots:6,renderedSlots:[...p,...m].filter(e=>e.visible).length,activeLights:[...p,...m].filter(e=>e.intensity>0&&e.visible).length})}}function Fa({box:e,soft:t,foliage:n},r=!0,i=()=>{},a=()=>{}){let o=0,s=0,c=0,l=0,u=[`#367e53`,`#57995a`,`#79af62`];function d(e,t,r,i,a){for(let o=0;o<7;o++){let s=o*2.399,c=o?i*.27:0;for(let l=0;l<4;l++){let u=l*Math.PI/2;n(i*.19,i*.095,i*.19,e+Math.cos(s)*c+Math.cos(u)*i*.075,t+o%3*i*.08,r+Math.sin(s)*c+Math.sin(u)*i*.075,a)}n(i*.06,i*.07,i*.06,e+Math.cos(s)*c,t+.04+o%3*i*.08,r+Math.sin(s)*c,`#fff2bd`)}s++}function f(e,t,r,i=0){o++;for(let a=0;a<11;a++){let o=a*2.399,s=Math.sqrt(a/11)*r*.52;n(r*.52,r*.32,r*.45,e+Math.cos(o)*s,i+r*.32+a%3*.07,t+Math.sin(o)*s,u[a%3])}for(let n=0;n<6;n++){let a=n*2.399,o=Math.sqrt(n/6)*r*.37;d(e+Math.cos(a)*o,i+r*(.52+n%2*.12),t+Math.sin(a)*o,r*.58,[`#a0c8ed`,`#edbadb`,`#eee9ee`][n%3])}}if(r)for(let[e,t,n]of[[-12,6.5,1.25],[-10.8,7.4,1.15],[-8.1,8,1.25],[-5,6.3,1.2],[-3,7,1.1],[8.4,13.7,1.1],[11.7,13.8,1.25],[18,10,1.5],[20,11.3,1.4],[-24,23,1.4],[-22.7,24,1.3],[-24,-6,1.2],[19,-15,1.35],[-2,27,1.5]])f(e,t,n);function p(t,r,i,a,o=!1){c++;let s=.42;e(o?s:a,.35,o?a:s,t,r+.175,i,`#b57849`,`wood`),e(o?.48:a+.06,.07,o?a+.06:.48,t,r+.36,i,`#efd1a4`,`wood`),e(o?.31:a-.14,.025,o?a-.14:.31,t,r+.405,i,`#594c34`);for(let e=0;e<8;e++){let s=(e/7-.5)*(a-.22),c=t+(o?0:s),l=i+(o?s:0);n(.35,.28,.33,c,r+.49,l,u[e%3]),d(c,r+.64,l,.31,[`#e8a8c9`,`#d6e2fc`,`#fff0d2`][e%3])}}for(let e of[-8,-3,2])p(-21.35,0,e,2,!0);a(`flowers`);for(let e of[-11.7,-7.9])p(e,3.9,6.88,1.8);if(a(),p(-3.8,3.9,6.88,1.8),r)for(let t=0;t<24;t++){let r=t/24*Math.PI*2,i=18+Math.sin(r)*4.8;if(Math.abs(i-18)<1.5)continue;let a=-15+Math.cos(r)*5.5;n(.52,.12,.38,a,.14,i,`#7c9b57`);for(let t=0;t<3;t++){let r=a+(t-1)*.13,o=.55+la()*.5;e(.025,o,.025,r,o/2,i,`#79965b`),n(.045,.24,.045,r,o+.07,i,`#a48248`),l++}}if(r)for(let[t,n]of[[-10,9],[-4,9],[12,14.4],[19,13],[-23,25],[-25,11],[17,-16]])for(let r=0;r<11;r++){let i=r*2.4;e(.025,.28+la()*.16,.035,t+Math.cos(i)*.25,.17,n+Math.sin(i)*.25,`#6b9750`,void 0,Math.sin(i)*.5)}i(!0);for(let t=0;t<36;t++)for(let n of[-7.43,-1.77])e(.035,.012,.16,-10+t*.17,.064,n,`#f4e6c5`);for(let t=0;t<14;t++){let n=-9.7+t*.41;for(let t of[-6.7,-2.5])e(.09,.012,.09,n,.071,t,`#bd9860`,void 0,0,Math.PI/4),e(.045,.012,.045,n,.073,t,`#f1dcad`)}for(let t of[-8.6,-7.65,-6.7])e(.7,.018,.018,t,.881,-7.6,`#d7edf0`);for(let t=0;t<10;t++)e(.055,.012,.74,-6.55+t*.085,.878,-7.1,t%2?`#dfb36b`:`#f9e3a4`,`fabric`);t(.54,.46,.22,-7.4,1,-7.59,`#d7b5c1`,`fabric`),e(.4,.025,.015,-7.4,1,-7.47,`#f4dce4`),t(.2,.26,.2,-5.64,.86,-3.94,`#7eaeb7`);for(let t=0;t<4;t++){let n=t*2.4;e(.014,.24,.014,-5.64+Math.cos(n)*.05,1.05,-3.94+Math.sin(n)*.05,`#668b50`),d(-5.64+Math.cos(n)*.1,1.17,-3.94+Math.sin(n)*.1,.17,[`#efb7c8`,`#f9e7ae`][t%2])}for(let t=0;t<3;t++)e(.42,.045,.31,-7.25,.75+t*.05,-3.9,[`#6b9fac`,`#d7af6b`,`#ecd9af`][t]);i(!1);for(let[t,n,r]of[[-11.7,-11.45,0]])for(let i=0;i<4;i++)for(let a=0;a<10;a++){let o=t-.89+a*.19,s=r+.3+i*.55;e(.085,.017,.008,o,s+.08,n+.191,`#f6e8c7`),e(.055,.045,.008,o,s-.025,n+.191,a%2?`#f4e6c6`:`#d8c9a6`)}a(`kitchen`);for(let t=0;t<5;t++)for(let n=0;n<16;n++)e(.26,.2,.018,7.65+n*.28,1.28+t*.22,-15.32,(n+t)%4?`#d9e6db`:`#95c4ba`);for(let n of[9.45,10.05,10.65])e(.035,.25,.025,n,1.92,-15.24,`#7e8b78`),t(.14,.18,.035,n,1.75,-15.22,`#ad9271`);a(`bench`);for(let e of[4.1,5.6])t(.65,.45,.18,e,8.46,-9.32,e<5?`#f1cf7d`:`#95c4bd`,`fabric`);a(`tea`);for(let n of[4.35,5.25])t(.16,.18,.16,n,8.48,-11.2,`#faf1d7`),e(.1,.01,.1,n,8.578,-11.2,`#946b45`);return a(),{hydrangeas:o,flowerHeads:s,planters:c,reeds:l,layout:`open-plan-preserved`}}function Ia(e){let t=new d().load(`./art/lakeside-panorama-v1.webp`,()=>{document.body.dataset.lakeReady=`true`});t.colorSpace=be,t.magFilter=Me,t.minFilter=ie,t.wrapS=je,t.repeat.x=3;let n=new at(112,112,86,128,1,!0),r=new Ke({map:t,side:1,fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1});r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
diffuseColor.a*=smoothstep(0.,.035,vMapUv.y)*(1.-smoothstep(.91,1.,vMapUv.y));`)},r.customProgramCacheKey=()=>`pixel-distant-lakeside-v1`;let i=new Z(n,r);return i.name=`painted-distant-lake-mountain-forest`,i.position.y=21,i.rotation.y=.25,i.renderOrder=-2,e.add(i),{stats:{kind:`painted-360-panorama-with-3D-near-trees`,asset:`art/lakeside-panorama-v1.webp`,radius:112,repeat:3,oldBallMountains:0},dispose:()=>{n.dispose(),r.dispose(),t.dispose()}}}function La(t,n,r=0){let i=new ce(2.6,2.4,32,30);i.rotateX(-Math.PI/2);let a=Float32Array.from(i.getAttribute(`position`).array),o=new Re({color:`#edc669`,map:n,side:2}),s=new Z(i,o);s.name=`bed-draped-duvet`,s.position.set(3.3,4.79+r,9.1),s.castShadow=s.receiveShadow=!0,t.add(s);let c=new S({color:`#fff0bf`}),l=new Ze,u=new Ve(l,c);u.position.copy(s.position),t.add(u);let d=-1,f=(e,t,n)=>.58*n*Math.exp(-((e/.64)**2))*Math.exp(-(((t+.44)/1.05)**6));function p(t){let n=e.clamp(t,0,1);if(Math.abs(n-d)<.001)return;d=n;let r=i.getAttribute(`position`);for(let e=0;e<r.count;e++)r.setY(e,a[e*3+1]+f(a[e*3],a[e*3+2],n));r.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere(),i.computeBoundingBox();let o=[];for(let e of[-1.16,-.8,-.4,0,.4,.8,1.16])for(let t=0;t<30;t++){let r=-1.16+t*2.32/30,i=-1.16+(t+1)*2.32/30;o.push(e,f(e,r,n)+.008,r,e,f(e,i,n)+.008,i)}for(let e of[-1.12,-.68,-.24,.2,.64,1.08])for(let t=0;t<32;t++){let r=-1.24+t*2.48/32,i=-1.24+(t+1)*2.48/32;o.push(r,f(r,e,n)+.008,e,i,f(i,e,n)+.008,e)}l.setAttribute(`position`,new O(o,3)),l.computeBoundingSphere()}return p(0),{update:p,visible:e=>{s.visible=u.visible=e},snapshot:()=>({blend:d,bounds:{min:i.boundingBox.min.clone().add(s.position).toArray(),max:i.boundingBox.max.clone().add(s.position).toArray()},centreHeight:4.79+r+f(0,-.44,d),neckEdgeZ:7.9})}}function Ra(e,t,n,r,i,a=()=>{}){let o=`#cf985c`,s=.315,c=0,l=0,u=0;for(let e of[-1,1])for(let n=0;n<16;n++)for(let r=0;r<41;r++){let i=.27+n*.52,a=-12.6+r*.435+(n%2?.17:0);if(a>4.95)continue;let o=-7+e*i*Math.cos(s),l=10.06-i*Math.sin(s)+.125,u=[`#637da1`,`#7187a8`,`#5b7296`,`#7a91b0`][(n*7+r*3)%4];t(.575,.06,.462,o,l,a,u,void 0,-e*s),c++,t(.028,.014,.425,o+e*.255*Math.cos(s),l-.255*Math.sin(s)+.037,a,`#a3b5cd`,void 0,-e*s)}for(let e=0;e<42;e++)t(.34,.21,.45,-7,10.22,-12.85+e*.435,e%3?`#dda35d`:`#e8b975`,`wood`);for(let e of[-1,1])n([-7+e*8.1,7.45,-13],[-7+e*8.1,7.45,5.1],.2,o);for(let e of[-13,5.1])for(let t of[-1,1])n([-7,10.14,e],[-7+t*8.1,7.48,e],.22,o);for(let t of[-12.86,4.96]){let r=new Ze;r.setAttribute(`position`,new O([-15.1,Xi(7.38),t,-7,Xi(10.05),t,1.1,Xi(7.38),t],3)),r.setIndex([0,1,2]),r.computeVertexNormals();let a=new Z(r,i);a.name=`roof-glazed-gable`,e.add(a),n([-15.1,7.42,t],[1.1,7.42,t],.16,o);for(let e of[-13,-10,-7,-4,-1]){let r=10.05-Math.abs(e+7)*Math.tan(s)-.06;n([e,7.42,t],[e,r,t],.13,o)}n([-12.4,8.24,t],[-1.6,8.24,t],.11,o)}a();let d=[];for(let e of[1.8,8.2])for(let n of[-14.3,-8.5])d.push([e,n]),t(.26,2.85,.26,e,9.065,n,o,`wood`),t(.42,.16,.42,e,7.73,n,`#b59773`,`stone`),t(.33,.16,.33,e,10.53,n,`#e0b278`,`wood`);for(let e of[1.8,8.2])t(.23,.28,6.8,e,10.36,-11.4,o,`wood`);for(let e of[-14.3,-8.5])t(7.35,.28,.23,5,10.36,e,o,`wood`);for(let e=0;e<9;e++)t(7.35,.19,.13,5,10.6,-14.55+e*.79,`#e1b67c`,`wood`);for(let[e,t]of d){let r=e<5?1:-1,i=t<-11?1:-1;n([e,9.6,t],[e+r*.7,10.32,t],.13,o),n([e,9.6,t],[e,10.32,t+i*.7],.13,o)}let f=new Re({color:`#695a30`}),p=0;function m(t,n=.024){let r=new A(new ze(t.map(e=>new z(e.x,Qi(e.y,2),e.z))),32,n,5,!1),i=new Z(r,f);i.castShadow=!0,e.add(i),p++}for(let[e,t]of d)m(Array.from({length:14},(n,r)=>{let i=r/13;return new z(e+Math.cos(i*15)*.15,7.8+i*2.9,t+Math.sin(i*15)*.15)}));for(let e=0;e<5;e++){let t=-14.1+e*1.28;m(Array.from({length:20},(e,n)=>new z(1.8+n*6.4/19,10.72+Math.sin(n*.6)*.06,t+Math.sin(n*.9)*.15)),.02);for(let i=0;i<15;i++){let a=1.85+i*.455,o=t+Math.sin(i*1.9)*.22;for(let e=0;e<3;e++){let t=e*2.1+i;r(.31,.07,.32,a+Math.cos(t)*.14,10.76+e*.015,o+Math.sin(t)*.18,[`#5a983c`,`#79b545`,`#98c957`][(i+e)%3]),l++}if(i%4==e%4){let e=10.45;n([a,10.7,o],[a,e,o],.016,`#718347`);for(let t=0;t<4;t++)for(let n=0;n<4-t;n++){let i=n*2.4+t;r(.09,.095,.09,a+Math.cos(i)*(.11-t*.022),e-t*.09,o+Math.sin(i)*(.11-t*.022),[`#805397`,`#9b6eb3`,`#6a448b`][(n+t)%3]),u++}}}}return{roof:{tiles:c,finish:`staggered-blue-grey-slate`,timberLining:!0,ridgeCaps:42,glazedGables:2},pergola:{posts:d.length,mainBeams:4,rafters:9,braces:8,vineTubes:p,leaves:l,grapes:u,top:Qi(10.79,2)}}}function za(e,t,r,i){let a=new dt;a.name=`entry-and-flower-veranda`,e.add(a);let o=ra(a),s=new Map,c=new Map,l=new pe(1,1,1),u=new at(.5,.5,1,8),d=new fe;d.moveTo(0,-.52),d.lineTo(-.3,-.26),d.lineTo(-.5,.1),d.lineTo(-.33,.4),d.lineTo(0,.3),d.lineTo(.33,.4),d.lineTo(.5,.1),d.lineTo(.3,-.26),d.closePath();let f=new ot(d),p=document.createElement(`canvas`);p.width=p.height=64;let m=p.getContext(`2d`);m.fillStyle=`#d9e9ba`,m.fillRect(0,0,64,64),m.strokeStyle=`#8ba76f`,m.lineWidth=2,m.beginPath(),m.moveTo(32,4),m.lineTo(32,61);for(let e of[16,27,39,50])m.moveTo(32,e),m.lineTo(7,e-11),m.moveTo(32,e),m.lineTo(57,e-11);m.stroke(),m.fillStyle=`#edfacd`;for(let e=0;e<18;e++)m.fillRect(e*19%61,e*29%61,2,2);let h=new ve(p);h.colorSpace=be,h.magFilter=Me;let g=[`#458f3e`,`#5fa443`,`#7ab34d`,`#99c765`].map(e=>new Re({color:e,map:h,side:2})),_=(e,t,n=!1)=>{let i=e+t+n,a=s.get(i);return a||(a=new Re({color:e,map:t?r[t]:null,side:2,emissive:n?`#ffd18a`:`#000000`,emissiveIntensity:n?.48:0}),s.set(i,a)),a};function v(e,t,n,r,i){c.has(e)||c.set(e,new Map);let a=c.get(e);a.has(t)||a.set(t,[]),a.get(t).push(new Xe().compose(n,r,i))}function y(e,t,r,i,a,o,s,c,u=0,d=0){v(l,_(s,c),new z(i,a,o),new ut().setFromEuler(new n(0,d,u)),new z(e,t,r))}function b(e,t,n,r){let i=new z(...e),a=new z(...t),o=a.clone().sub(i);v(u,_(r),i.add(a).multiplyScalar(.5),new ut().setFromUnitVectors(new z(0,1,0),o.clone().normalize()),new z(n,o.length(),n))}let x=`#bc8148`,S=`#e1b273`,C=`#855433`,w=`#c99d50`,T=[`#468849`,`#5b9a47`,`#79ad4e`,`#96bf63`],E=0,D=0,O=0,k=0,A=0,ee=0,j=0;function M(e,t,r,i,a,o,s,c=!0){let l=Math.abs(Math.floor(Math.sin(s*47.13)*917))%4;v(f,g[l],new z(e,t,r),new ut().setFromEuler(c?new n(-Math.PI/2+.16*Math.sin(s*2.13),.16*Math.sin(s*1.7),o):new n(.12,o,.22*Math.sin(s))),new z(i,a,1)),c?E++:D++}function N(e,t,n,r,i){O++;for(let a=0;a<5;a++){let s=a*Math.PI*2/5;o.shape(`leaf`,_(i),r*.51,r*.23,r*.51,e+Math.cos(s)*r*.23,t,n+Math.sin(s)*r*.23)}o.shape(`leaf`,_(`#f2ce67`),r*.22,r*.21,r*.22,e,t+.035,n)}function te(e,t=.028){for(let n=1;n<e.length;n++)b(e[n-1],e[n],t,`#71814a`),k++}function P(e,n,r=.65,i=`#e5cf9f`,a=0){A++,a<.1&&t.push({x:e,z:n,w:r*.95,d:r*.95,bottom:a,top:a+r*2.15}),o.shape(`pot`,_(i,`stone`),r*.85,r,r*.85,e,a+r/2,n),o.shape(`round`,_(`#fff0d1`),r*.96,.075,r*.96,e,a+r,n),o.shape(`round`,_(`#655338`),r*.79,.03,r*.79,e,a+r+.025,n);for(let t=0;t<12;t++){let i=t*2.399,s=r*(.12+t%3*.18),c=e+Math.cos(i)*s,l=n+Math.sin(i)*s;b([e,a+r,n],[c,a+r*(1.4+t%3*.13),l],.018,`#61944a`),o.shape(`leaf`,_(T[t%4],`leaf`),r*.37,r*.9,r*.2,c,a+r*1.45,l,Math.cos(i)*.66,i),t%4==0&&N(c,a+r*1.94,l,r*.47,[`#e8aed2`,`#faf0d4`,`#c3b7e7`][t%3])}}let F=4.65,I=4.69;for(let e of[2.2,5.2])y(.25,5.17,.34,e,2.625,12,x,`wood`),y(.34,.12,.37,e,.1,12,`#bba889`,`stone`),y(.32,.16,.36,e,4.78,12,S,`wood`),y(.28,.11,.33,e,5.18,12,S,`wood`);y(3.28,.18,.36,3.7,5.28,12,x,`wood`),y(2.93,.12,.25,3.7,4.745,12,S,`wood`),v(new ce(2.72,.49),i,new z(3.7,4.995,12),new ut,new z(1,1,1));for(let e of[2.8,3.7,4.6])y(.055,.49,.075,e,4.995,12,S,`wood`);for(let e of[-1,1]){let n=3.7+e*1.34,r=12.7,a=1.34;t.push({x:n,z:r,w:.19,d:1.4200000000000002,bottom:.04,top:I});for(let e of[r-a/2,13.37])y(.17,F,.12,n,2.365,e,x,`wood`);for(let[e,t]of[[.13,.18],[.87,.11],[3.22,.08],[4.62,.15]])y(.17,t,a,n,e,r,S,`wood`);y(.15,.62,1.21,n,.49,r,C,`wood`),y(.175,.46,1.04,n,.49,r,S,`wood`);for(let[e,t]of[[2.04,2.28],[3.92,1.29]])v(new ce(1.2000000000000002,t),i,new z(n,e,r),new ut().setFromAxisAngle(new z(0,1,0),Math.PI/2),new z(1,1,1));y(.19,4.45,.05,n,2.36,r,S,`wood`);for(let e of[-1,1]){let t=n+e*.145,r=13.129999999999999;y(.035,.79,.12,t,1.96,r,`#735a38`),b([t+e*.065,1.61,r],[t+e*.065,2.31,r],.052,w);for(let n of[1.63,2.29])y(.1,.045,.065,t+e*.04,n,r,w)}for(let e of[.52,2.35,4.18])b([n,e-.085,12.04],[n,e+.085,12.04],.075,w)}let L=document.createElement(`canvas`);L.width=640,L.height=120;let R=L.getContext(`2d`);R.fillStyle=`#754e2e`,R.fillRect(0,0,640,120),R.fillStyle=`#e1b777`,R.fillRect(6,6,628,108),R.fillStyle=`#fff1d1`,R.fillRect(12,12,616,96),R.fillStyle=`#67452b`,R.font=`bold 55px "Microsoft YaHei",sans-serif`,R.textAlign=`center`,R.textBaseline=`middle`,R.fillText(`锦鲤兔的小窝`,320,61);let re=new ve(L);re.colorSpace=be,re.magFilter=Me;let B=new Z(new ce(1.74,.327),new Re({map:re}));B.position.set(3.7,5.04,12.205),a.add(B),P(-20.65,-9.2,.78,`#e7c59b`),P(-15.2,-9.7,.64,`#88b9ad`),P(-20.65,-1.1,.67,`#cfaa80`),P(-15.15,-3.9,.57,`#e3ce9f`),P(-15.3,5.6,.62,`#8ab7b0`),t.push({x:-18.15,z:-9.48,w:2.15,d:.52,bottom:0,top:.92}),y(2.15,.1,.52,-18.15,.88,-9.48,S,`wood`);for(let e of[-19.03,-17.27])for(let t of[-9.63,-9.33])y(.09,.83,.09,e,.42,t,x,`wood`);for(let e=0;e<3;e++)y(.43,.052,.3,-18.45,.97+e*.055,-9.46,[`#96b8ac`,`#d9b577`,`#eee2c2`][e]);P(-17.65,-9.48,.25,`#f3e4c3`,.95),o.shape(`soft`,_(`#8bb6bb`),.24,.39,.24,-18.94,1.12,-9.46);for(let e of[-18.75,-17.3])o.shape(`soft`,_(e<-18?`#e7bba0`:`#a3c5bb`,`fabric`),.6,.42,.22,e,.93,3.94,0,0);y(.72,.035,.65,-18.1,.6,3.7,`#c9b5d3`,`fabric`);for(let e=0;e<8;e++)y(.028,.014,.62,-18.55+e*.084,.625,3.7,`#eee5cf`);y(.9,.035,.57,-18.55,.89,-5.82,C,`wood`),y(.81,.015,.49,-18.55,.915,-5.82,`#cba36e`,`wood`),o.shape(`soft`,_(`#e4ede0`),.28,.25,.28,-18.68,1.06,-5.82),o.shape(`round`,_(`#afbe9a`),.21,.035,.21,-18.68,1.2,-5.82),b([-18.6,1.08,-5.82],[-18.39,1.15,-5.82],.08,`#e4ede0`);for(let e of[-5.98,-5.65])o.shape(`round`,_(`#fff2d8`),.14,.15,.14,-18.27,.995,e),o.shape(`round`,_(`#a57445`),.105,.013,.105,-18.27,1.077,e);t.push({x:-20.8,z:6.05,w:.65,d:.65,bottom:0,top:.7}),y(.65,.075,.65,-20.8,.66,6.05,S,`wood`);for(let e of[-.23,.23])for(let t of[-.23,.23])y(.055,.64,.055,-20.8+e,.32,6.05+t,x,`wood`);o.shape(`soft`,_(`#e6dabd`),.21,.31,.21,-20.8,.86,6.05);for(let e=0;e<3;e++)b([-20.8,.97,6.05],[-20.97+e*.16,1.36+e*.04,6.05],.015,`#759549`),N(-20.97+e*.16,1.36+e*.04,6.05,.22,[`#fff1cc`,`#eab2cf`,`#c7b6df`][e]);let V=Xi(3.4),H={cols:19,rows:43,x0:-21.94,x1:-14.06,z0:-11.03,z1:7.02};for(let e=0;e<H.rows;e++)for(let t=0;t<H.cols;t++){let n=e*H.cols+t,r=H.x0+t*(H.x1-H.x0)/(H.cols-1)+.09*Math.sin(n*11.31),i=H.z0+e*(H.z1-H.z0)/(H.rows-1)+.09*Math.sin(n*5.73),a=.86+.1*Math.sin(n*7.37);M(r,V+.11+.075*Math.sin(n*1.7),i,a,a*1.06,n*2.399,n),(e+t)%3==0&&M(r+.12,V+.22,i-.08,.67,.72,n*1.81,n+1),(e*3+t)%19==0&&N(r,V+.2,i,.27,[`#f5d5e5`,`#eee2f3`,`#fff0d6`][n%3])}for(let e of[-21.8,-19.5,-17.1,-14.4])te(Array.from({length:27},(t,n)=>[e+Math.sin(n*.9)*.14,V+.025,-10.8+n*.67]),.045);for(let e of[-9.8,-5.2,.1,5.8]){te(Array.from({length:25},(t,n)=>{let r=n/24;return[-21.6+Math.cos(r*20)*.19,.35+r*(V-.2),e+Math.sin(r*20)*.19]}),.036);for(let t=0;t<18;t++){let n=t/17;M(-21.85+Math.sin(t)*.1,.65+n*(V-.65),e+.18*Math.cos(t),.36,.44,-Math.PI/2,t,!1)}}for(let e=0;e<34;e++){let t=e<23,n=t?-22.02:-21.75+(e-23)*.71,r=t?-10.6+e*.78:7.13,i=.38+e%5*.12;te(Array.from({length:7},(t,a)=>[n+.075*Math.sin(a*1.5+e),V-a*i/6,r+.065*Math.sin(a+e)]),.018);for(let a=0;a<5;a++)M(n+.09*Math.sin(a+e),V-.13-a*i/5,r,.29,.32,t?-Math.PI/2:0,e+a,!1),e%3==0&&a>1&&N(n,V-.16-a*i/5,r,.19,e%2?`#d4b4e5`:`#fff0d4`)}for(let[e,t]of[[-20.6,-8.6],[-15,-8.6],[-20.6,4.8]]){ee++;let n=V-.88;for(let r of[-.19,.19])b([e,V-.1,t],[e+r,n+.24,t],.015,C);o.shape(`pot`,_(`#d3ad7d`),.43,.34,.43,e,n,t);for(let r=0;r<8;r++){let i=r*2.4;o.shape(`leaf`,_(T[r%4]),.26,.34,.16,e+Math.cos(i)*.2,n+.17,t+Math.sin(i)*.2,0,i),M(e+Math.cos(i)*.25,n-.19,t+Math.sin(i)*.25,.23,.3,i,r,!1)}}for(let e of[-8.6,-2,4.8]){j++;let t=V-.62;b([-18,V-.16,e],[-18,t+.24,e],.025,C),o.shape(`soft`,_(`#ffe2a6`,void 0,!0),.37,.42,.37,-18,t,e);for(let n of[-.25,.25])y(.49,.055,.49,-18,t+n,e,x,`wood`);for(let n of[-.2,.2])for(let r of[-.2,.2])y(.035,.49,.035,-18+n,t,e+r,C)}o.finish();let ie=0;for(let[e,t]of c)for(let[n,r]of t){let t=new ne(e,n,r.length);r.forEach((e,n)=>t.setMatrixAt(n,e)),t.castShadow=!0,t.receiveShadow=!0,t.computeBoundingSphere(),a.add(t),ie+=r.length}return{entrance:{doorHeight:F,doorTop:I,facadeBeam:Xi(3.6),clearWidth:2.49,openLeaves:2,transom:!0,brassHandles:4,plaque:!0,leafColliders:[{x:2.36,z:12.7},{x:5.04,z:12.7}]},pavilion:{roofY:V,roofBounds:{x0:-22.05,x1:-13.95,z0:-11.25,z1:7.25},grid:H,roofLeaves:E,edgeLeaves:D,vineSegments:k,flowerHeads:O,planters:A,hangingPots:ee,lanterns:j,teaSet:!0,benchCushions:2,instances:ie},groupName:a.name}}function Ba(e,t,n,r,i,a,o){let s=new dt;s.name=`ai-lab`,s.position.set(St.x,0,St.z),s.rotation.y=St.rotation*Math.PI/180,e.add(s);let c=new pe(1,1,1),l=new ce(1,1),u=new Ke({visible:!1}),d=[],f=new dt,p=new Map,m=new Map;s.add(f);let h=`#f0d0a2`,g=`#ffe0ab`,_=`#c4925e`,v=`#fff7e5`,y=(e,t)=>{let n=e+t;return p.has(n)||p.set(n,new Re({color:e,map:t?a[t]:null})),p.get(n)};function b(e,t,n,r,i,a,o,s,c,l=0){let u=m.get(e);u||(u=new Map,m.set(e,u));let d=y(s,c),f=u.get(d)??[];u.set(d,f),f.push(new Xe().compose(new z(i,a,o),new ut().setFromAxisAngle(new z(0,0,1),l),new z(t,n,r)))}function x(e,n,r,i,a,o){let c=_t(e,n);t.push({x:c[0],z:c[1],w:r,d:i,bottom:a,top:o,yaw:s.rotation.y})}function S(e,t,n,r,i,a,o,s=Math.PI){let c=document.createElement(`canvas`);c.width=768,c.height=Math.round(768*o/a);let l=c.getContext(`2d`);l.imageSmoothingEnabled=!1,t(l,c.width,c.height);let u=new ve(c);u.colorSpace=be,u.magFilter=Me;let d=new Ke({map:u,toneMapped:!1}),f=new Z(new ce(a,o),d);return f.position.set(n,r,i),f.rotation.y=s,e.add(f),f}function C(e,t,n,r,i,a,o,s=`#fff0d0`,c=`#67482e`,l=Math.PI){return S(e,(e,n,r)=>{e.fillStyle=`#a47b4b`,e.fillRect(0,0,n,r),e.fillStyle=s,e.fillRect(5,5,n-10,r-10),e.fillStyle=c,e.font=`bold ${Math.min(r*.6,96)}px "Microsoft YaHei",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n/2,r/2,n-30)},n,r,i,a,o,l)}function w(e,t,n,r,i,a,s=0){let c=new Z(l,o);return c.position.set(t,n,r),c.rotation.y=s,c.scale.set(i,a,1),e.add(c),c}function T(e,t,r,i,o,s,c){let l=a.floor.clone();l.repeat.set(i/2,o/2),l.needsUpdate=!0;let u=new Z(new ce(i,o),new Re({map:l,color:`#fff9ec`}));u.position.set(t,s,r),u.rotation.x=-Math.PI/2,u.receiveShadow=!0,u.userData.level=wt(c),e.add(u),n.push(u)}function E(e,t,n,a,o,c,l,d){let f=_t(a,c),p=_t(...d),m=wt(l);i.push({id:e,label:t,kind:n,at:new z(f[0],o,f[1]),approach:p,level:m,labFloorId:mt[l].id});let h=new Z(new pe(n===`lift`?1.9:2,1.9,.8),u);h.position.set(a,o,c),h.userData.hotspot=e,h.userData.level=m,s.add(h),r.push(h)}function D(e,t,n,r,i=.65){e.shape(`pot`,y(`#fff0d5`),i*.82,i,i*.82,t,n+i/2,r),e.shape(`round`,y(`#ead7b5`),i*.94,.07,i*.94,t,n+i,r),e.shape(`round`,y(`#6d5738`),i*.76,.035,i*.76,t,n+i+.03,r);for(let a=0;a<12;a++){let o=a*2.399,s=i*(.1+a%3*.075),c=i*(.65+a%4*.13);e.shape(`leaf`,y([`#669d50`,`#88b260`,`#a3c478`][a%3]),i*.32,c,i*.14,t+Math.cos(o)*s,n+i+c*.35,r+Math.sin(o)*s,Math.cos(o)*.52,o)}}function k(e,t,n,r,i){e.shape(`round`,y(i),.14,.17,.14,t,n+.085,r),e.shape(`round`,y(`#8e6942`),.11,.01,.11,t,n+.173,r)}function A(e,t,n){e.fillStyle=`#a9dbe6`,e.fillRect(0,0,t,n),e.fillStyle=`#e7f2e7`,e.fillRect(t*.12,n*.13,t*.22,n*.07),e.fillRect(t*.18,n*.09,t*.11,n*.11);for(let[r,i]of[[.62,`#92bd9c`],[.82,`#7da990`]])e.fillStyle=i,e.beginPath(),e.moveTo(0,n),e.lineTo(t*.27,n*(1-r)),e.lineTo(t*.57,n*.67),e.lineTo(t*.73,n*.3),e.lineTo(t,n*.72),e.lineTo(t,n),e.fill();e.fillStyle=`#8fbbce`,e.fillRect(0,n*.76,t,n*.24),e.fillStyle=`#d7e7c1`,e.fillRect(0,n*.72,t,n*.06)}function ee(e,t,n,r){if(t.fillStyle=`#f8f5e9`,t.fillRect(0,0,n,r),e===`web`){t.fillStyle=`#91b5be`,t.fillRect(0,0,n,r*.12);for(let e=0;e<3;e++)t.fillStyle=[`#e9bc9e`,`#e9d592`,`#dce5be`][e],t.beginPath(),t.arc(24+e*26,r*.06,8,0,7),t.fill();t.save(),t.translate(n*.06,r*.2),A(t,n*.51,r*.58),t.restore(),t.fillStyle=`#d0d3c8`;for(let e=0;e<4;e++)t.fillRect(n*.64,r*(.22+e*.13),n*(e===0?.28:.24),r*.055);t.fillStyle=`#9ebc92`,t.fillRect(n*.64,r*.8,n*.22,r*.08)}if((e===`video`||e===`image`)&&(A(t,n,r),e===`video`&&(t.fillStyle=`#ffffffda`,t.beginPath(),t.arc(n*.5,r*.5,r*.19,0,7),t.fill(),t.fillStyle=`#607b7d`,t.beginPath(),t.moveTo(n*.475,r*.39),t.lineTo(n*.475,r*.61),t.lineTo(n*.57,r*.5),t.fill())),e===`article`){t.fillStyle=`#adc6c7`,t.fillRect(n*.1,r*.13,n*.62,r*.09);for(let e=0;e<5;e++)t.fillStyle=e%2?`#d3d9d0`:`#c6d0c9`,t.fillRect(n*.1,r*(.32+e*.11),n*(e===4?.52:.78),r*.045);t.fillStyle=`#aec2a3`,t.fillRect(n*.65,r*.78,n*.22,r*.09)}if(e===`game`){t.fillStyle=`#9fd5e0`,t.fillRect(0,0,n,r),t.fillStyle=`#c2d9a2`,t.fillRect(0,r*.82,n,r*.18);for(let[e,i,a]of[[.04,.65,.3],[.48,.48,.25],[.79,.3,.18]])t.fillStyle=`#97b86b`,t.fillRect(n*e,r*i,n*a,r*.06),t.fillStyle=`#c8a070`,t.fillRect(n*e,r*(i+.06),n*a,r*.05);t.fillStyle=`#edc08a`,t.fillRect(n*.27,r*.42,n*.085,r*.15),t.fillStyle=`#6c6656`,t.fillRect(n*.285,r*.45,6,7),t.fillRect(n*.32,r*.45,6,7)}if(e===`repo`){t.strokeStyle=`#77938b`,t.lineWidth=r*.04,t.beginPath(),t.moveTo(n*.28,r*.75),t.lineTo(n*.28,r*.3),t.lineTo(n*.66,r*.3),t.stroke();for(let[e,i]of[[.28,.75],[.28,.3],[.66,.3]])t.fillStyle=`#f8f1dc`,t.beginPath(),t.arc(n*e,r*i,r*.095,0,7),t.fill(),t.stroke();t.fillStyle=`#c3cbbb`;for(let e=0;e<3;e++)t.fillRect(n*.52,r*(.59+e*.1),n*.27,r*.035)}}function j(e,t,n,r,i){b(e,3.5,1.35,.1,n,r,i,`#e3bf88`,`wood`),S(e,(e,n,r)=>{if(e.fillStyle=`#f8ecd5`,e.fillRect(0,0,n,r),t%3==0){let t=[[.2,.53],[.47,.3],[.72,.49],[.49,.73]];e.strokeStyle=`#a1ab83`,e.lineWidth=5,e.beginPath(),t.forEach(([t,i],a)=>a?e.lineTo(t*n,i*r):e.moveTo(t*n,i*r)),e.closePath(),e.stroke(),t.forEach(([t,i],a)=>{e.fillStyle=[`#9bb48a`,`#b2c8bf`,`#d8bd7c`,`#b4ae8b`][a],e.beginPath(),e.arc(t*n,i*r,r*.12,0,7),e.fill()})}else if(t%3==1){e.fillStyle=`#9aa6a3`,e.beginPath(),e.roundRect(n*.27,r*.28,n*.46,r*.48,20),e.fill(),e.fillStyle=`#f7f2dd`,e.fillRect(n*.36,r*.41,n*.1,r*.05),e.fillRect(n*.39,r*.36,n*.035,r*.16);for(let[t,i]of[[.6,.44],[.64,.54]])e.beginPath(),e.arc(n*t,r*i,11,0,7),e.fill()}else for(let t=0;t<3;t++)e.strokeStyle=`#c0a279`,e.lineWidth=8,e.strokeRect(n*(.06+t*.31),r*.18,n*.26,r*.63),e.save(),e.translate(n*(.07+t*.31),r*.2),A(e,n*.24,r*.59),e.restore()},n,r,i-.06,3.3,1.18)}let M=[];if(!mt.length)return C(s,`AI实验室 · 暂停开放`,0,1.3,-5.2,4,.7),{group:s,update:()=>{},clampCamera:()=>{},snapshot:()=>({enabled:!1,floors:0,position:[St.x,St.z],rotation:St.rotation})};b(s,12.4,.16,10.3,0,-.07,0,`#e5d6b7`,`stone`),mt.forEach((e,t)=>{let n=new dt,r=Dt(t),i=ra(n);n.name=`lab-storey-`+e.id,s.add(n),d.push(n),M.push(i),b(n,12.35,.2,10.35,0,r-.11,0,`#e8c99a`,`wood`),T(n,0,0,12,10,r+.013,t),b(n,12.15,.12,10.15,0,r+3.48,0,`#f2e4ca`);for(let e of[-5.05,5.05])b(n,12.5,.27,.3,0,r+3.36,e,h,`wood`),b(n,12.5,.075,.34,0,r+3.53,e,g,`wood`),b(n,12.5,.09,.3,0,r+.1,e,`#e9c694`,`wood`);for(let e of[-6.03,6.03])b(n,.3,.27,10.4,e,r+3.36,0,h,`wood`),b(n,.34,.07,10.4,e,r+3.53,0,g,`wood`);for(let e of[-6,-3.65,-2,2,6])for(let i of[-5,5])i===-5&&Math.abs(e)===2&&t>0||(b(n,.3,3.4,.3,e,r+1.78,i,h,`wood`),b(n,.4,.12,.4,e,r+.16,i,g,`wood`),b(n,.43,.12,.43,e,r+3.17,i,`#efca93`,`wood`),x(e,i,.3,.3,r,r+3.6));if(t>0)for(let e of[-.43,2.78])b(n,.2,3.3,.2,e,r+1.75,-5,h,`wood`),x(e,-5,.2,.2,r,r+3.6);for(let e of[-6,-3.65])b(n,.16,3.3,.15,e,r+1.73,-5.17,g,`wood`);b(n,2.3,.15,.16,-4.83,r+3.02,-5.17,g,`wood`),b(n,2.05,2.95,.1,-4.83,r+1.66,-5.08,`#b4a58a`);let a=S(n,(e,t,n)=>{e.fillStyle=`#a99b80`,e.fillRect(0,0,t,n),e.strokeStyle=`#d5c2a0`,e.lineWidth=8,e.strokeRect(7,7,t-14,n-14),e.strokeStyle=`#82775f`,e.lineWidth=4,e.beginPath(),e.moveTo(t*.5,0),e.lineTo(t*.5,n),e.stroke(),e.strokeStyle=`#fffbe8`,e.lineWidth=9,e.strokeRect(t*.29,n*.39,t*.42,n*.27),e.fillStyle=`#fffbe8`;for(let r of[.43,.57])e.beginPath(),e.arc(t*r,n*.46,11,0,7),e.fill(),e.fillRect(t*(r-.019),n*.5,t*.038,n*.11);e.beginPath(),e.moveTo(t*.4,n*.27),e.lineTo(t*.4,n*.35),e.moveTo(t*.36,n*.3),e.lineTo(t*.4,n*.27),e.lineTo(t*.44,n*.3),e.moveTo(t*.6,n*.35),e.lineTo(t*.6,n*.27),e.moveTo(t*.56,n*.32),e.lineTo(t*.6,n*.35),e.lineTo(t*.64,n*.32),e.stroke()},-4.83,r+1.6,-5.14,2.02,2.84);a.name=`lab-lift-exterior`,x(-4.83,-5,2.05,.13,r,r+3.6);let o=t===0?[[-2.53,1.94],[3.77,4.18]]:[[-2.06,3],[1.17,3],[4.42,3]];for(let[e,t]of o)w(n,e,r+1.72,-5,t,3),x(e,-5,t,.13,r,r+3.6),b(n,t,.1,.12,e,r+.26,-5.08,g,`wood`);if(t===0){for(let e of[-1.5,1.5])b(n,.2,3.08,.22,e,r+1.54,-5,h,`wood`),x(e,-5,.2,.22,r,r+3.1);b(n,3.3,.2,.32,0,r+3,-5,h,`wood`),b(n,2.95,.1,.18,0,r+2.85,-5.08,g,`wood`),w(n,0,r+3.2,-5,2.8,.38);for(let e of[-1.35,1.35]){for(let t of[-6.17,-4.94])b(n,.14,2.8,.12,e,r+1.43,t,h,`wood`);for(let t of[.16,.78,2.2,2.77])b(n,.15,.105,1.24,e,r+t,-5.55,g,`wood`);b(n,.14,.48,1.12,e,r+.43,-5.55,`#d7ac72`,`wood`),w(n,e,r+1.49,-5.55,1.1,1.35,Math.PI/2),w(n,e,r+2.47,-5.55,1.1,.43,Math.PI/2);for(let t of[-1,1])b(n,.05,.62,.05,e+t*.15,r+1.28,-5.96,`#b78f4f`);x(e,-5.55,.14,1.25,r,r+2.85)}}for(let e of[-6,6]){for(let t of e>0?[-2.5,-1.3,1.3,2.5]:[-2.5,0,2.5])b(n,.16,3.3,.15,e,r+1.7,t,h,`wood`);if(e>0)for(let t of[-3.15,3.15])w(n,e,r+1.74,t,3.7,3,Math.PI/2);else w(n,e,r+1.74,0,9.8,3,Math.PI/2);e<0?x(e,0,.14,10,r,r+3.6):(x(e,-3.15,.14,3.7,r,r+3.6),x(e,3.15,.14,3.7,r,r+3.6));for(let t of[-3.7,3.7])b(n,.12,.11,2.5,e,r+.3,t,g,`wood`)}b(n,12,2.85,.13,0,r+1.55,5,v,`plaster`),x(0,5,12,.15,r,r+3.6),b(n,12,.12,.14,0,r+.35,4.88,g,`wood`),j(n,t,.4,r+2.65,4.9),b(n,1.3,.16,9,6.6,r-.09,0,h,`wood`),T(n,6.6,0,1.25,9,r+.013,t),b(n,.14,.14,9,7.2,r+1.08,0,g,`wood`),b(n,.12,.1,9,7.2,r+.22,0,h,`wood`),x(7.2,0,.14,9,r,r+1.2);for(let e=0;e<13;e++)b(n,.075,1.04,.075,7.2,r+.55,-4.4+e*.73,h,`wood`);for(let e of[-4.4,4.4])b(n,1.4,.13,.13,6.6,r+1.08,e,g,`wood`),x(6.6,e,1.4,.13,r,r+1.2);D(i,6.65,r,3.45,.48),D(i,6.65,r,-3.45,.48),D(i,5.35,r,-3.8,.65),x(5.35,-3.8,.6,.6,r,r+1.3),C(n,`${t+1}F  ${e.name}`,2.1,r+3.04,-5.24,4.7,.58,e.color,`#fffdf0`);let c=pt[0];x(c,3.65,2.15,2.15,r,r+3.1),b(n,2.24,3.17,.14,c,r+1.62,4.81,v,`plaster`);for(let e of[c-1.12,c+1.12])b(n,.18,3.2,2.25,e,r+1.62,3.68,h,`wood`),b(n,.13,3.05,.15,e,r+1.55,2.52,g,`wood`);b(n,2.38,.18,2.5,c,r+3.15,3.65,h,`wood`),w(n,c,r+1.45,2.61,1.98,2.66),b(n,1.98,2.65,.08,c,r+1.4,2.7,`#b0b7aa`),b(n,.025,2.65,.1,c,r+1.4,2.63,`#d9d9c3`),S(n,(e,t,n)=>{e.fillStyle=`#b0b7aa`,e.fillRect(0,0,t,n),e.strokeStyle=`#fff9e8`,e.fillStyle=`#fff9e8`,e.lineWidth=16,e.strokeRect(t*.28,n*.23,t*.44,n*.58);for(let r of[.43,.57])e.beginPath(),e.arc(t*r,n*.42,18,0,7),e.fill(),e.fillRect(t*(r-.022),n*.48,t*.044,n*.22);for(let[r,i]of[[.4,!0],[.6,!1]])e.beginPath(),e.moveTo(t*r,n*.1),e.lineTo(t*r,n*.21),e.stroke(),e.beginPath(),e.moveTo(t*(r-.035),n*(i?.15:.17)),e.lineTo(t*r,n*(i?.1:.21)),e.lineTo(t*(r+.035),n*(i?.15:.17)),e.stroke()},c,r+1.5,2.64,1.12,1.4),C(n,`楼层导览 ▸`,c,r+2.9,2.47,1.95,.36),E(`lab-lift-`+e.id,`选择实验楼层`,`lift`,c,r+1.4,2.52,t,pt);for(let[i,a]of Tt.map((e,t)=>[e,t])){let o=new dt;o.position.z=1.45,n.add(o);let s=ra(o);M.push(s),s.shape(`soft`,y(`#f2cf94`,`wood`),2.55,.13,1.25,i,r+.83,1.25);for(let e of[-1.05,1.05])for(let t of[-.42,.42])b(o,.13,.79,.13,i+e,r+.4,1.25+t,_,`wood`);b(o,2.3,.12,.09,i,r+.64,1.76,h,`wood`),x(i,2.7,2.55,1.25,r,r+.95),b(o,.62,.07,.38,i,r+.95,1.55,`#827c68`),b(o,.12,.3,.1,i,r+1.08,1.57,`#847f6d`),s.shape(`soft`,y(`#66685d`),1.78,1.05,.11,i,r+1.7,1.55);let c=t%3==1?[`game`,`video`,`repo`][a]:t%3==2?[`web`,`image`,`video`][a]:[`web`,`video`,`article`][a];S(o,(e,t,n)=>ee(c,e,t,n),i,r+1.7,1.485,1.61,.9);for(let e of[-.8,.8])b(o,.06,.5,.065,i+e,r+2.18,1.65,h,`wood`);C(o,e.exhibits[a],i,r+2.44,1.62,2.1,.36);for(let e=0;e<3;e++)b(o,.35,.052,.26,i+.95,r+.95+e*.054,1.11,[`#b4c9be`,`#e7ce9c`,`#efe8d3`][e]);k(s,i-.98,r+.9,1.06,`#f5e7cb`),E(`lab-exhibit-`+e.id+`-`+a,`查看`+e.exhibits[a],`lab`,i,r+1.5,2.85,t,[i,1.33])}let l=S(n,(t,n,r)=>{t.fillStyle=`#f8edcf`,t.fillRect(0,0,n,r),t.strokeStyle=e.color,t.lineWidth=14,t.strokeRect(12,12,n-24,r-24),t.lineWidth=4,t.strokeRect(35,35,n-70,r-70),t.fillStyle=e.color;for(let e=0;e<3;e++)for(let n=0;n<5;n++){let r=86+n*140,i=78+e*96;t.fillRect(r-8,i-20,16,40),t.fillRect(r-22,i-7,44,14)}},.35,r+.024,-2.5,4.8,3.3,0);l.name=`lab-rug`,l.rotation.x=-Math.PI/2;for(let e of[-2.5,.5,3.5])b(n,1.25,.07,.8,e,r+3.26,-.8,`#d6bd93`),b(n,1.1,.025,.64,e,r+3.215,-.8,`#fff3d0`)});let N=Dt(mt.length),te=.16,P=1.2;for(let e of[-1,1]){b(f,5.65,.15,10.9,P+e*2.65,N+.4,0,`#bd996d`,`wood`,-e*te);for(let t=0;t<10;t++)for(let n=0;n<24;n++){let r=.22+t*.56,i=-5.48+n*.47+(t%2?.235:0);if(i>5.5)continue;let a=P+e*r*Math.cos(te),o=N+.99-r*Math.sin(te);b(f,.61,.055,.5,a,o,i,[`#71888f`,`#7a9298`,`#647e89`,`#84989b`][(t+n*3)%4],void 0,-e*te),b(f,.028,.014,.46,a+e*.26*Math.cos(te),o-.26*Math.sin(te)+.037,i,`#aab9b7`,void 0,-e*te)}}for(let e=0;e<24;e++)b(f,.28,.16,.5,P,N+1.09,-5.5+e*.48,`#c69962`,`wood`);let F=new Ze;F.setAttribute(`position`,new O([-4.4,N+.07,-5.48,P,N+1.02,-5.48,6.8,N+.07,-5.48],3)),F.setIndex([0,1,2]),F.computeVertexNormals(),f.add(new Z(F,y(`#fff1d3`)));for(let e of[-1,1])b(f,5.72,.15,.18,P+e*2.75,N+.55,-5.55,g,`wood`,-e*te);for(let e=0;e<24;e++)b(f,2.45,.07,.48,-4.85,N+.3,-5.48+e*.47,[`#71878e`,`#84969a`][e%2]);b(f,2.7,.16,.25,-4.85,N+.2,-5.62,h,`wood`),S(f,(e,t,n)=>{e.fillStyle=`#9d7749`,e.fillRect(0,0,t,n),e.fillStyle=`#fff1d4`,e.fillRect(5,5,t-10,n-10),e.strokeStyle=`#967149`,e.lineWidth=5,e.beginPath(),e.moveTo(t*.13,n*.22),e.lineTo(t*.19,n*.22),e.lineTo(t*.19,n*.43),e.lineTo(t*.25,n*.78),e.lineTo(t*.07,n*.78),e.lineTo(t*.13,n*.43),e.closePath(),e.stroke(),e.fillStyle=`#e0a24e`,e.beginPath(),e.moveTo(t*.115,n*.56),e.lineTo(t*.205,n*.56),e.lineTo(t*.24,n*.76),e.lineTo(t*.08,n*.76),e.fill(),e.fillStyle=`#65452a`,e.font=`bold ${n*.55}px "Microsoft YaHei",sans-serif`,e.textBaseline=`middle`,e.fillText(`AI实验室`,t*.3,n*.52,t*.66)},1.2,N+1.15,-5.68,4.45,.84);let I=ra(f);M.push(I);for(let e of[-2.5,4.8]){b(f,1.25,.28,.62,e,N+.75,-4.7,`#e8cc9d`,`wood`),b(f,1.32,.06,.68,e,N+.91,-4.7,`#f8e7c3`,`wood`);for(let t=0;t<12;t++){let n=t*2.399;I.shape(`leaf`,y([`#70a35b`,`#96b86d`][t%2]),.22,.28,.1,e+Math.cos(n)*.4,N+1.02,-4.7+Math.sin(n)*.14,Math.cos(n)*.6,n)}for(let t=0;t<3;t++)for(let n=0;n<18;n++){let r=n*2.399,i=-.5+(n+.5)/18,a=Math.sqrt(1-i*i)*.15,o=e+(t-1)*.35+Math.cos(r)*a,s=N+1.13+i*.17,c=-4.7+Math.sin(r)*a;for(let e=0;e<4;e++){let r=e*Math.PI/2;I.shape(`leaf`,y([`#e9bfd8`,`#cfb9e5`,`#fff0e1`][(t+n%3)%3]),.08,.025,.095,o+Math.cos(r)*.025,s,c+Math.sin(r)*.025,0,r)}}}let L=ra(s);M.push(L);for(let e of[-2.2,2.2]){b(s,.24,.65,.24,e,.34,-6.05,_,`wood`),b(s,.43,.4,.43,e,.81,-6.05,`#fff0c5`),b(s,.58,.075,.58,e,1.05,-6.05,h,`wood`),b(s,.54,.07,.54,e,.59,-6.05,h,`wood`);for(let t of[-.2,.2])for(let n of[-.2,.2])b(s,.045,.44,.045,e+t,.82,-6.05+n,_,`wood`);L.shape(`round`,y(`#c49a58`),.11,.11,.11,e,1.15,-6.05)}for(let e of[-4.35,4.35])b(s,2.6,.4,.88,e,.23,-5.95,`#e4caa1`,`wood`),b(s,2.7,.08,.96,e,.45,-5.95,`#f6e3bd`,`wood`),b(s,2.45,.025,.75,e,.47,-5.95,`#685b3c`);for(let[e,t]of m)for(let[n,r]of t){let t=new ne(c,n,r.length);r.forEach((e,n)=>t.setMatrixAt(n,e)),t.castShadow=!0,t.receiveShadow=!0,t.computeBoundingSphere(),e.add(t)}M.forEach(e=>e.finish());let R=!1,re=-1;function B(e,t){R=Ct(t,e),re=R?ht(e):-1,d.forEach((e,t)=>e.visible=!R||t<=re),f.visible=!R}function V(e,t,n){if(!Ct(n,t))return;let r=xt([e.x,e.z]),i=_t(Math.max(-6.3,Math.min(7.3,r[0])),Math.max(-9,Math.min(4.6,r[1])));e.x=i[0],e.z=i[1],e.y=Math.min(e.y,Dt(ht(t))+3.1)}return{group:s,update:B,clampCamera:V,snapshot:()=>({enabled:!0,floors:mt.length,ids:mt.map(e=>e.id),position:[St.x,St.z],rotation:St.rotation,front:_t(0,-5),entrance:_t(0,-6.6),lift:_t(...pt),exhibitX:[...Tt],axis:`NE-SW`,doorFacing:`NW toward existing villa`,inside:R,currentIndex:re,design:{facadeBays:3,liftBay:`viewer-right`,balcony:`viewer-left`,roof:`overlapping-slate-courses`,door:`timber-framed-glass`,exhibits:`framed-preview-desks`,rug:!0}})}}function Va(e){ca();let t=ka(),r=t.blocks,i=t.occluders,a=new dt;e.add(a);let o=da(),c=new Map,l=new Map,u=[],f=[],m=[],h=[],g=(e,t)=>{let n=e+t,r=c.get(n);return r||(r=new Re({color:e,map:t?o[t]:null}),c.set(n,r)),r},_=aa(a,t.transform),v=new dt;a.add(v),v.name=`Classic salon`;let y=!1,b=new Map,x=ra(v,t.transform),S=ra(a,t.transform),C=new qe,w=new qe,T=new qe,E=(e,t,n,r,i,a,o,s)=>(y?x:_.part?.detail??S).shape(`soft`,g(o,s),e,t,n,r,i,a),D=(e,t,n,r,i,a,o)=>(y?x:_.part?.detail??S).shape(`leaf`,g(o,`leaf`),e,t,n,r,i,a),A=new Xe,ee=new ut,j=new z,M=new z,N=[],te=[],P=[];function F(e,r,i,a,o,s,c,u,d=0,f=0){let p=g(c,u);ee.setFromEuler(new n(0,f,d)),t.transform(A.compose(j.set(a,o,s),ee,M.set(e,r,i)));let m=y?b:_.part?.batch??l;m.has(p)||m.set(p,[]),m.get(p).push(A.clone())}function L(e,t,n,a,o,s,c,l){F(e,t,n,a,o,s,c,l),r.push({x:a,z:s,w:e,d:n,bottom:o-t/2,top:o+t/2}),i.push(new qe(new z(a-e/2,o-t/2,s-n/2),new z(a+e/2,o+t/2,s+n/2)))}function R(e,n,r,i,a=`wood`){let o=new z(e[0],t.y(e[1]),e[2]),s=new z(n[0],t.y(n[1]),n[2]),c=s.clone().sub(o),u=g(i,a),d=new Xe().compose(o.add(s).multiplyScalar(.5),new ut().setFromUnitVectors(new z(0,1,0),c.clone().normalize()),new z(r,c.length()+.015,r));l.has(u)||l.set(u,[]),l.get(u).push(d)}function B(e,t,n,r,i,s=.025,c=`#ffffff`,l=0){let d=o[i].clone();d.repeat.set(i===`rug`?1:e/2,i===`rug`?1:t/2),d.needsUpdate=!0;let f=i===`water`?new Ke({color:c,map:d,toneMapped:!1}):new Re({color:c,map:d}),p=new Z(new ce(e,t),f);return p.rotation.x=-Math.PI/2,p.position.set(n,Qi(s,l),r),p.userData.level=l,p.receiveShadow=!0,(y?v:a).add(p),u.push(p),h.push(p),p}let V=new Ke({visible:!1});function H(e,t,n,r,i,o,s=0){let c=new z(r[0],Qi(r[1],s),r[2]),l={id:e,label:t,kind:n,at:c,approach:i,level:s};m.push(l);let u=new Z(new pe(...o),V);u.position.copy(c),u.userData.hotspot=e,u.userData.level=s,a.add(u),f.push(u),h.push(u)}let ie=new Z(new s(150,24,16),new lt({side:1,depthWrite:!1,toneMapped:!1,uniforms:{top:{value:new Se(`#039cfb`)},bottom:{value:new Se(`#039cfb`)}},vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 top;uniform vec3 bottom;varying vec3 p;void main(){float t=clamp(normalize(p).y*1.3,0.,1.);gl_FragColor=vec4(mix(bottom,top,t),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));a.add(ie),h.push(ie),e.fog=new p(`#b9dce1`,64,165);let ae=new re(`#e3f3ff`,`#b9af91`,1.6);e.add(ae);let U=new k(`#fff0d1`,2.25);U.position.set(-24,42,22),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),Object.assign(U.shadow.camera,{left:-38,right:38,top:35,bottom:-30,near:1,far:100}),U.shadow.bias=-5e-4,U.shadow.normalBias=.04,e.add(U,U.target),B(61,49,0,6,`grass`,-.02),B(180,105,0,82.5,`grass`,-.03),B(100,49,-80.5,6,`grass`,-.03),B(100,49,80.5,6,`grass`,-.03),B(170,110,0,-72,`water`,-.14,`#ffffff`);let oe=Ia(a);t.setMode(`structure`),B(14,16,-7,-4,`floor`),B(14,28,7,-2,`floor`),B(8,18,-18,-2,`floor`),F(14,.45,16,-7,-.22,-4,`#ffffff`,`stone`),F(14,.45,28,7,-.22,-2,`#ffffff`,`stone`),F(8,.35,18,-18,-.18,-2,`#ffffff`,`stone`);let W=`#e6ba8d`;function se(e,t,n=7.4){L(.3,n,.3,e,n/2,t,W,`wood`),F(.48,.16,.48,e,.08,t,`#b3a58e`,`stone`),F(.42,.13,.42,e,n-.12,t,`#ffffff`,`wood`)}let{pane:le,sheen:ue,reflection:de}=Ma(),fe=Na(a,r,le),me=[];function he(e,n,i,a,o,s=!1){let c=a-n/2,u=a+n/2;Math.abs(c-.04)<.28?c=-.025:Math.abs(c-3.9)<.25&&(c=3.83),Math.abs(u-3.6)<.29?u=3.7:Math.abs(u-7.4)<.29&&(u=7.49),n=u-c,a=(u+c)/2;let d={x:i,z:o,w:s?.1:e,d:s?e:.1,bottom:a-n/2,top:a+n/2};r.push(d),me.push(d),A.compose(j.set(i,a,o),ee.setFromAxisAngle(new z(0,1,0),s?Math.PI/2:0),M.set(e,n,1)),l.has(le)||l.set(le,[]),l.get(le).push(t.transform(A).clone());let f=(e,n,r,c)=>{A.compose(j.set(i+(s?0:e),a+n,o+(s?e:0)),new ut,M.set(s?.014:r,c,s?r:.014)),l.has(ue)||l.set(ue,[]),l.get(ue).push(t.transform(A).clone())};for(let t of[-1,1])f(t*(e/2-.025),0,.025,n-.04);f(0,-n/2+.025,e-.04,.025),f(0,n/2-.025,e-.04,.025);let p=Math.min(e*.037,n*.035,.13);for(let t=0;t<7;t++)f(-e*.28+t*p,n*.29-t*p,p*1.12,p*.45),t<4&&f(-e*.28+(t+2)*p,n*.29-(t+3)*p,p*.8,p*.32)}for(let e of[-12,-8,-4,0,4])se(-14,e);for(let e of[-10,-6,-2,0])se(e,-12),se(e,4);for(let e of[-10,-6,-2])he(3.7,7,-14,3.65,e,!0),r.push({x:-14,z:e,w:.12,d:3.7});he(3.7,4.2,-14,5.35,2,!0);for(let e of[-12,-8,-4,-1]){let t=e===-1?1.7:3.7;he(t,7,e,3.65,-12),he(t,7,e,3.65,4),r.push({x:e,z:-12,w:t,d:.12},{x:e,z:4,w:t,d:.12})}for(let e of[-12,4])for(let t of[3.6,7.2])F(14.4,.18,.2,-7,t,e,W,`wood`);for(let e of[3.6,7.2])F(.2,.18,16.3,-14,e,-4,W,`wood`);F(.24,.3,4,0,3.5,2,W,`wood`);for(let e of[4,8,12])se(0,e,3.6);for(let e of[6,10])he(3.7,3.35,0,1.85,e,!0),r.push({x:0,z:e,w:.12,d:3.7});for(let e of[-16,-9,-2,5,12])se(14,e,7.5);for(let e of[0,3.5,7,10.5])se(e,-16,7.5),e>6&&se(e,12,7.5);for(let e=0;e<4;e++){let t=-12.5+e*7;if(e===0){he(6.72,1.22,14,3.01,t,!0);for(let e of[-2.75,2.75])he(1.1,2.5,14,1.3,t+e,!0),r.push({x:14,z:t+e,w:.15,d:1.1})}else he(6.72,3.35,14,1.9,t,!0),r.push({x:14,z:t,w:.15,d:6.72});he(6.72,3.3,14,5.7,t,!0),r.push({x:14,z:t,w:.15,d:6.72,bottom:3.9,top:7.5})}for(let e=0;e<4;e++)he(3.2,3.4,1.75+e*3.5,1.9,-16),r.push({x:1.75+e*3.5,z:-16,w:3.2,d:.12}),he(3.2,3.35,1.75+e*3.5,5.7,-16);L(2.2,.65,.25,1.1,.325,12,W,`wood`),he(2.2,2.75,1.1,2.025,12),r.push({x:1.1,z:12,w:2.2,d:.15,bottom:0,top:3.6}),L(5.6,.65,.25,8,.325,12,W,`wood`),he(5.6,2.75,8,2.025,12),he(3.2,3.35,12.4,1.85,12);for(let e of[2.2,5.2])se(e,12,3.6);for(let e of[3.6,7.4])F(14.4,.2,.28,7,e,-16,W,`wood`),F(.28,.2,28.4,14,e,-2,W,`wood`),F(14.4,.2,.28,7,e,12,W,`wood`);function ge(e,t,n,r,a){let o=Ji[a];B(e,t,n,r,`floor`,o,`#ffffff`,a),F(e,.22,t,n,o-.12,r,`#ffffff`,`wood`),i.push(new qe(new z(n-e/2,o-.24,r-t/2),new z(n+e/2,o-.015,r+t/2)))}for(let e of[1,2])ge(10.35,28,5.175,-2,e),ge(.85,28,13.575,-2,e),ge(2.8,16,11.75,-8,e),ge(2.8,4,11.75,10,e);ge(1.8,16,-.9,-4,1);for(let e of[1.75,5.25,8.75,12.25])he(3.4,3.5,e,5.65,12),r.push({x:e,z:12,w:3.4,d:.1,bottom:3.9,top:7.5});for(let e of[0,3.5,7,10.5,14])F(.12,3.58,.16,e,5.65,12,W,`wood`);he(4.66,3.5,0,5.65,9.6,!0),r.push({x:0,z:9.6,w:.1,d:4.66,bottom:3.9,top:7.5});for(let e of[7.2,12])L(.18,3.6,.18,0,5.7,e,W,`wood`);for(let e of[-1,1])for(let t=0;t<40;t++)F(8.45,.2,.44,-7+e*4,8.7,-12.775+t*.45,t%3?`#f4e2c5`:`#ead5b5`,`wood`,-e*.315);F(.32,.33,18.3,-7,10.06,-4,W,`wood`);for(let e of[-12.6,4.6])for(let t of[-1,1])F(8.5,.19,.2,-7+t*4,8.58,e,W,`wood`,-t*.315);for(let e of[-10,-5,0,6])se(-21.6,e,3.15);for(let e of[-21.6,-18,-14.3])F(.22,.28,18.5,e,3.05,-2,W,`wood`);for(let e=-10;e<7;e+=1.4)F(8,.18,.16,-18,3.2,e,W,`wood`);for(let e=0;e<40;e++)F(8.1,.12,.45,-18,3.32,-11.02+e*.463,e%3?`#f4e2c5`:`#ead5b5`,`wood`);function _e(e,n,i,a=!1,o=0){let s=t.getMode();t.setMode(`furniture`);let c=Math.ceil(i/.85);for(let t=0;t<=c;t++){let r=-i/2+t*i/c;F(.1,1,.1,e+(a?0:r),o+.5,n+(a?r:0),W,`wood`)}F(a?.13:i,.13,a?i:.13,e,o+1,n,W,`wood`),F(a?.1:i,.1,a?i:.1,e,o+.22,n,W,`wood`),r.push({x:e,z:n,w:a?.13:i,d:a?i:.13,bottom:o,top:o+1.1}),t.setMode(s)}_e(-21.6,-4,11,!0),_e(-18,-10,7.5),_e(-19.8,6.5,3.7),ge(14,3.2,-7,5.6,1),_e(-7,7.2,14,!1,3.9),_e(-14,5.6,3.2,!0,3.9);for(let e of[-13.6,-7,-.4])se(e,7,3.7);he(.6,3.25,0,5.575,4.1,!0),he(.4,3.25,0,5.575,7,!0),he(2.4,.35,0,7.275,5.6,!0);for(let e of[{id:`balcony-door`,name:`阳台门`,x:0,z:5.6,y:3.9,width:2.4,height:3.2,turn:!0,level:1},{id:`garden-door`,name:`花园门`,x:-14,z:2,y:.04,width:3.2,height:3.25,turn:!0,level:0},{id:`kitchen-door`,name:`露台门`,x:14,z:-12.5,y:.04,width:4.25,height:2.42,turn:!0,level:0}]){fe.add(e),H(e.id,`打开`+e.name,`door`,[e.x,e.y+1.2,e.z],[e.x+(e.x<0?1.15:e.x>0?-1.15:1.15),e.z],[.35,2.3,e.width],e.level);let t=f[f.length-1];t.userData.doorWidth=e.width,t.userData.doorZ=e.z}_e(-1.8,-4,16,!0,3.9),_e(-.9,-12,1.8,!1,3.9);for(let e of[-16,12])_e(7,e,14,!1,7.64);for(let e of[0,14])_e(e,-2,28,!0,7.64);for(let e of[0,1]){let t=Ji[e],n=Ji[e+1]-t;for(let e=0;e<36;e++){let r=8-(e+.5)*8/36,i=t+(e+1)/36*n;F(2.4,.12,8/36,11.7,i-.06,r,W,`wood`);for(let a of[10.4,13]){let o=t+(e+.5)/36*n+.6533333333-i;F(.07,o,.07,a,i+o/2,r,W,`wood`),F(.13,.05,.13,a,i+.025,r,`#b98b57`,`wood`)}}for(let r of[10.4,13]){let i=[[r,t+.6533333333,8.8],[r,t+.6533333333,8],[r,t+n+.6533333333,0],[r,t+n+.6533333333,-.8]],a=[];for(let e=0;e<i.length-1;e++)R(i[e],i[e+1],.13,W),a.push([i[e],i[e+1]]);N.push({flight:e,side:r,segments:a}),R([r,t+.32,8],[r,t+n+.32,0],.065,`#c99b65`);for(let e of[8.8,-.8])F(.12,.6533333333,.12,r,(e>0?t:t+n)+.3266666667,e,W,`wood`);let o=r<12?10.3:13.1;R([r,t+n+.6533333333,-.8],[o,t+n+.6666666667,-.8],.13,W),R([o,t+n+.6666666667,-.8],[o,t+n+.6666666667,0],.13,W),e===1&&(R([r,t+.6533333333,8.8],[o,t+.6666666667,8.8],.13,W),R([o,t+.6666666667,8.8],[o,t+.6666666667,8.2],.13,W))}let r=[10.5,t,8.8,12.9,t,8.8,10.5,t,8,12.9,t,8,10.5,t+n,0,12.9,t+n,0,10.5,t+n,-.8,12.9,t+n,-.8],i=new Ze;i.setAttribute(`position`,new O(r.map((e,t)=>t%3==1?Xi(e):e),3)),i.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,6,5,7]),i.computeVertexNormals();let o=new Z(i,V);o.userData.stair=e,o.userData.level=e,a.add(o),u.push(o),h.push(o)}for(let e of[1,2])_e(10.3,4.1,8.2,!0,Ji[e]),_e(13.1,4.1,8.2,!0,Ji[e]);_e(11.7,8.2,2.8,!1,7.64),t.setMode(`furniture`);function G(e,t,n=2.4,r=1.3,i=.8,a=0){L(n,.12,r,e,a+i,t,`#ead0a5`,`wood`);for(let o of[-1,1])for(let s of[-1,1])F(.12,i,.12,e+o*(n/2-.15),a+i/2,t+s*(r/2-.15),`#996135`,`wood`)}function K(e,t,n=0){let i=(r,i,a,o,s,c,l)=>F(r,i,a,e+Math.cos(n)*o+Math.sin(n)*c,s,t-Math.sin(n)*o+Math.cos(n)*c,l,`wood`,0,n);i(.6,.12,.6,0,.48,0,`#caa36a`);for(let e of[-1,1])for(let t of[-1,1])i(.07,.45,.07,e*.22,.22,t*.22,`#e5c08c`);i(.6,.65,.08,0,.87,-.27,`#f0d5a4`),r.push({x:e,z:t,w:.65,d:.65}),te.push({x:e,z:t,yaw:n,front:[Math.sin(n),Math.cos(n)]})}function ve(e,t,n=0,i=.6,a=`#c49b6b`){i>.4&&r.push({x:e,z:t,w:i,d:i,bottom:n,top:n+i*2.2}),S.shape(`pot`,g(a),i*.9,i,i*.9,e,n+i/2,t),(_.part?.detail??S).shape(`round`,g(`#f8eddb`),i,.08,i,e,n+i,t),(_.part?.detail??S).shape(`round`,g(`#66503d`),i*.78,.05,i*.78,e,n+i+.045,t);for(let r=0;r<8;r++){let a=r*2.4,o=i*(.2+la()*.4);if(S.shape(`leaf`,g([`#69a34f`,`#8cbb65`,`#51945b`][r%3],`leaf`),i*.34,i*.98,i*.19,e+Math.cos(a)*o,n+i*1.5,t+Math.sin(a)*o,Math.cos(a)*.8,a),i>.4&&r%2==0){let s=e+Math.cos(a)*o,c=t+Math.sin(a)*o;for(let e=0;e<5;e++){let t=e*1.256;D(.16,.1,.16,s+Math.cos(t)*.085,n+i*1.92,c+Math.sin(t)*.085,[`#f2aeca`,`#f3d887`,`#fff2dc`][r%3])}D(.07,.09,.07,s,n+i*1.99,c,`#edbe5b`)}}}function ye(e,t,n,r){L(n,.28,r,e,.3,t,`#dab98b`,`wood`),E(n-.2,.3,r-.1,e,.59,t,`#69b4d4`,`fabric`),E(n,.65,.26,e,.91,t-r/2+.1,`#4f99ba`,`fabric`);for(let i of[-1,1])E(.25,.58,r,e+i*(n/2-.1),.7,t,`#5ca4c6`,`fabric`);for(let i=0;i<Math.floor(n);i++)E(.75,.16,r-.3,e-n/2+.55+i*.95,.79,t,`#88c9de`,`fabric`)}y=!0,ye(-7.7,-7.2,4.6,1.65),ye(-9.45,-5.2,1.1,2.5),r.push({x:-8.77,z:-5.5,w:.36,d:1.8,bottom:.08,top:.85}),E(.7,.65,.24,-6.2,1.03,-7.6,`#f5cc69`,`fabric`),E(.65,.6,.24,-8.6,1.03,-7.6,`#eef2de`,`fabric`),F(1,.08,1.45,-6.1,.83,-7.1,`#e9bd69`,`fabric`),B(6.5,5.5,-7,-4.6,`rug`,.055,`#ffffff`);for(let e of[-7.1,-2.1])F(6.2,.025,.14,-7,.07,e,`#f3e8c3`);for(let e of[-10,-4])F(.14,.025,5,e,.07,-4.6,`#f3e8c3`);G(-6.5,-3.7,2.5,1.45,.65),F(.64,.1,.48,-6.5,.78,-3.7,`#b84939`),F(.53,.05,.41,-6.5,.85,-3.7,`#fbe7be`),F(.54,.025,.42,-6.5,.89,-3.7,`#d76748`),F(.2,.012,.12,-6.5,.91,-3.7,`#f9d88e`),H(`album`,`翻看相册`,`album`,[-6.5,.95,-3.7],[-6.5,-2.1],[.8,.4,.7]),L(.45,.6,4,-13.2,.3,-6.3,`#e9c891`,`wood`),y=!1,F(.16,1.9,3.2,-13.3,1.85,-6.3,`#253d40`),y=!1;let q=new I;q.colorSpace=be,q.magFilter=Me;let xe=new d().load(`./art/home-reference.webp`,e=>{q.image=e.image,q.needsUpdate=!0,document.body.dataset.artReady=`true`});xe.colorSpace=be,xe.repeat.set(.57,.7),xe.offset.set(.16,.2);let Ce=new Ke({color:`#fbedd6`,toneMapped:!1,map:xe}),we=new Z(new ce(2.95,1.65),Ce);we.rotation.y=Math.PI/2,we.position.set(-13.2,1.85,-6.3),a.add(we),h.push(we);for(let e=0;e<10;e++)la();H(`tv`,`看看电视`,`tv`,[-13.1,1.8,-6.3],[-11.6,-6.3],[.8,2.5,3.5]);let Te=new Re({map:q});F(3.8,1.7,.1,-7,2.2,-11.84,`#965b2e`,`wood`);let Ee=new Z(new ce(3.55,1.39),Te);Ee.position.set(-7,2.2,-11.77),a.add(Ee),h.push(Ee);function De(e,t,n=0){r.push({x:e,z:t,w:2.2,d:.45,bottom:n,top:n+2.5}),i.push(new qe(new z(e-1.1,n,t-.225),new z(e+1.1,n+2.5,t+.225)));for(let r of[-1.05,1.05])F(.12,2.5,.45,e+r,n+1.25,t,`#e4bf86`,`wood`);F(2.2,2.5,.06,e,n+1.25,t-.22,`#91603a`,`wood`);for(let r=0;r<5;r++){F(2.1,.09,.44,e,n+.1+r*.55,t,`#edcc98`,`wood`);for(let i=0;i<10;i++)F(.11,.3+la()*.14,.29,e-.89+i*.19,n+.3+r*.55,t+.04,[`#ac5e43`,`#529aad`,`#d5ac4f`,`#8e9c63`,`#e7d4a9`][i%5])}}De(-11.7,-11.45),H(`skills-books`,`查看SKILL技能库`,`skills`,[-11.7,1.35,-11.24],[-11.7,-10.2],[2.3,2.4,.65]),_.select(`kitchen`),L(4.5,.9,.7,9.75,.46,-14.9,`#eee1bc`,`wood`),F(4.5,.12,.85,9.75,.96,-14.9,`#eadbb5`,`stone`),_.select(),_.select(`island`),L(2.7,.95,1.35,10,.48,-10.9,`#dfc08e`,`wood`),F(2.85,.1,1.48,10,.99,-10.9,`#faf0d2`,`stone`),_.select(),_.select(`table`),G(4.2,-11.2,3,1.8,.8),_.select(),K(4.2,-9.7,Math.PI),K(2.2,-11.2,Math.PI/2),K(6.2,-11.2,-Math.PI/2),L(1.1,2.2,.85,12.75,1.1,-15,`#d9ded5`),E(1.02,.66,.07,12.75,1.8,-14.55,`#f8f2de`),E(1.02,1.29,.07,12.75,.79,-14.55,`#f2ead5`),F(.98,.035,.025,12.75,1.44,-14.5,`#95a6a0`);for(let e of[1.79,1.1])E(.055,.32,.07,13.05,e,-14.48,`#8d9e9d`),F(.045,.035,.1,13.05,e-.14,-14.51,`#677978`),F(.045,.035,.1,13.05,e+.14,-14.51,`#677978`);F(.24,.1,.012,12.49,2.02,-14.505,`#b8d8d0`),F(.13,.025,.015,12.49,2.02,-14.495,`#effff4`),F(.95,.055,.02,12.75,.075,-14.55,`#8f9e94`),_.select(`kitchen`);for(let e of[8.1,9.1,10.1,11.1])F(.9,.65,.035,e,.46,-14.53,`#f5e8ce`,`wood`),F(.25,.035,.035,e,.69,-14.48,`#a57d4c`);_.select(),_.select(`kitchen`),F(1.1,.035,.53,8.5,1.035,-14.9,`#bed4d0`),(_.part?.detail??S).shape(`round`,g(`#8ab7bc`),.7,.025,.4,8.5,1.06,-14.9),F(.055,.35,.055,8.5,1.23,-15.14,`#b4aaa0`),F(.055,.055,.24,8.5,1.4,-15.04,`#b4aaa0`),_.select(),_.select(`kitchen`),F(1.1,.035,.56,10.7,1.04,-14.9,`#435c63`);for(let e of[10.4,11])for(let t of[-15.04,-14.76])(_.part?.detail??S).shape(`round`,g(`#7d9797`),.22,.02,.22,e,1.065,t);_.select(),_.select(`kitchen`),F(4.5,1.3,.07,9.75,1.67,-15.37,`#efe6cf`),F(4.5,.09,.35,9.75,2.4,-15.3,`#ebce9d`,`wood`);for(let e=0;e<5;e++){let t=8.2+e*.65;(_.part?.detail??S).shape(`round`,g([`#ebba7d`,`#b1cfc7`,`#e8e2cd`][e%3]),.22,.33,.22,t,2.61,-15.3)}_.select(),B(3.2,6,3.6,8.5,`rug`,.055,`#ffffff`),L(.55,.15,1.8,1,.48,7.5,`#d7b885`,`wood`),ve(1.3,4.9,0,.6),_.select(`foyer`),G(1.1,2.8,1.5,.6,.8),ve(.7,2.8,.86,.3),_.select(),H(`guide`,`小窝导览`,`guide`,[1.1,.95,2.8],[2.5,2.8],[1.7,1.2,.8]),G(10,11.3,5.9,.72,1.15),F(5.95,.05,.75,10,1.23,11.3,`#f8eedc`,`wood`),w=new qe(new z(-.5,-.5,-.5),new z(.5,.5,.5)).applyMatrix4(A);for(let e=0;e<5;e++){let t=7.5+e*1.2;(_.part?.detail??S).shape(`round`,g(`#c08b59`),.55,.1,.55,t,.86,10.05),E(.48,.08,.48,t,.93,10.05,`#74afba`,`fabric`);for(let e of[-.18,.18])for(let n of[-.18,.18])F(.055,.82,.055,t+e,.43,10.05+n,`#79583f`);F(.42,.045,.045,t,.35,9.87,`#c6a374`),E(.5,.24,.07,t,1.08,9.82,`#74afba`,`fabric`),r.push({x:t,z:10.05,w:.58,d:.58,bottom:0,top:1.22}),Pe(`counter-`+(e+1),`坐在窗边`,[t,1.1,10.05],[t,9.05],[.65,.6,.65],0,{kind:`sit`,anchor:[t,.97,10.05],yaw:0,duration:0})}for(let e of[8.05,10.2,12.25])(_.part?.detail??S).shape(`round`,g(`#fff3df`),.18,.23,.18,e,1.37,11.15),(_.part?.detail??S).shape(`round`,g(`#8c6242`),.13,.012,.13,e,1.49,11.15),F(.055,.08,.07,e+.1,1.38,11.15,`#fff3df`);ve(7.35,11.3,1.26,.22,`#e8d7b9`),ve(11.5,11.3,1.26,.22,`#e8d7b9`);let Oe=3.9;B(6,7,5,.2,`rug`,3.912,`#fff7e6`,1),_.select(`books`),De(3.6,-14.8,Oe),De(6.3,-14.8,Oe),De(8.8,-14.8,Oe),_.select(),H(`books`,`翻翻书架`,`articles`,[3.6,5.2,-14.58],[3.6,-13.3],[2.3,2.4,.6],1),_.select(`desk`),G(6.3,-11.2,2.5,1.2,.78,Oe),F(.32,.035,.25,6.3,4.78,-11.3,`#765039`,`wood`),F(.065,.28,.07,6.3,4.92,-11.4,`#564430`),F(.78,.46,.065,6.3,5.18,-11.4,`#3e514e`),F(.69,.37,.012,6.3,5.18,-11.36,`#7dc6cb`),F(.58,.035,.18,6.3,4.78,-10.9,`#e9dcb8`),_.select(),_.select(`desk`);for(let e=0;e<3;e++)E(.43,.045,.3,5.45,4.75+e*.05,-11.15,[`#b8c9b2`,`#e5b66b`,`#faf0db`][e]);F(.3,.018,.42,7.05,4.76,-11.05,`#fcf5e5`),F(.26,.025,.04,7.05,4.79,-11.05,`#5596b0`),_.select(),_.select(`desk`);for(let e=0;e<3;e++)F(.35-e*.07,.024,.008,6.23,5.26-e*.08,-11.35,`#e8f3da`);_.select(),H(`computer`,`看看项目`,`projects`,[6.3,5.18,-11.35],[6.3,-9.7],[.86,.65,.4],1),B(6.6,6,5.5,-10.9,`rug`,3.915,`#eff4e9`,1),ve(12.9,-14.4,Oe,.5),ve(.9,-10,Oe,.6),B(5.4,5.4,3.3,8.7,`rug`,3.917,`#fff0d2`,1),_.select(`bed`),L(2.8,.42,3.8,3.3,4.15,8.5,`#d6b488`,`wood`),E(2.6,.28,3.55,3.3,4.48,8.5,`#fff7e9`,`fabric`),E(2.8,1.05,.16,3.3,4.6,6.6,`#e9d1ad`,`fabric`);for(let e of[2.65,3.9])E(.88,.22,.65,e,4.72,7.3,`#fff3d7`,`fabric`);_.select();let ke=La(a,o.fabric,Zi[1]-Ji[1]);_.select(`bedside`),L(.65,.65,.65,1.1,4.25,7,`#e7bf83`,`wood`),L(.65,.65,.65,5.5,4.25,7,`#e7bf83`,`wood`),_.select(),L(.7,1.05,1.7,.9,4.425,10,`#d9b47d`,`wood`),L(1.05,.8,.55,6.1,4.3,10.6,`#eee1be`,`wood`),F(.7,.06,.4,6.1,4.75,10.6,`#9bc4c7`),B(2.6,3.8,8.1,6.2,`fabric`,3.92,`#a9a0cb`,1);for(let e of[4.5,7.9])F(2.3,.015,.08,8.1,3.935,e,`#e5dff4`);for(let e of[9.1,9.8])L(.65,.14,.22,9.1,4.16,e,`#485859`),F(.1,.25,.32,8.8,4.16,e,`#718f92`),F(.1,.25,.32,9.4,4.16,e,`#718f92`);G(8.1,10.8,1.7,.7,.65,Oe),F(1.35,.035,.5,8.1,4.64,10.8,`#719b65`);for(let e=0;e<6;e++)F(.1,.08,.1,7.65+e%3*.3,4.71,10.65+Math.floor(e/3)*.25,e%2?`#f1ce7e`:`#714e38`);ve(12.9,11,Oe,.48),E(1.05,.45,1.05,6.95,4.16,9.2,`#e9c66b`,`fabric`),E(.8,.28,.32,6.95,4.47,9.5,`#fff0c9`,`fabric`),r.push({x:6.95,z:9.2,w:1.05,d:1.05,bottom:3.9,top:4.65}),_.select(`easel`);for(let e of[9.4,10])F(.055,1.6,.055,e,4.75,10.7,`#bd8e5b`,`wood`);F(.85,.65,.065,9.7,5.3,10.7,`#e4bc84`,`wood`),F(.7,.5,.015,9.7,5.3,10.74,`#f8edce`),D(.22,.24,.02,9.55,5.32,10.76,`#e5b1cb`),D(.22,.24,.02,9.82,5.3,10.76,`#9bb78b`),_.select();for(let[e,t]of[[-13.1,6.62],[-10.1,6.62],[-9.4,6.62],[-6.25,6.62],[-5.5,6.62],[-2.1,6.62],[-1.15,6.62],[-13.25,4.7],[-13.25,5.5],[-13.25,6.15],[-1.15,4.65],[-2.3,4.65]]){let n=.46;ve(e,t,Oe,n,[`#e9d9b4`,`#ca9966`,`#8ab7b4`][P.length%3]),P.push({x:e,z:t,size:n})}_.select(`tea`),G(4.9,-11.2,2.8,1.4,.72,7.64),_.select(),_.select(`bench`),L(2.8,.2,.85,4.9,8.05,-9.6,`#b8ca92`),F(2.8,.55,.13,4.9,8.38,-9.2,`#6b9d69`),_.select(),ve(1.1,-9.2,7.64,.65),ve(8.5,-14.5,7.64,.65);let Ae=new nt(`#ffcc79`,0,8,2);Ae.position.set(-3.2,1.8,-7.8),e.add(Ae),y=!0,L(.38,.12,.38,-3.2,.06,-7.8,`#6d5138`),F(.065,1.65,.065,-3.2,.87,-7.8,`#997242`);let J=new Re({color:`#ffe1a3`,emissive:`#ffc76d`,emissiveIntensity:0}),je=new Z(new at(.28,.43,.5,8),J);je.position.copy(Ae.position),v.add(je),y=!1,h.push(je),H(`lamp`,`点亮落地灯`,`lamp`,[-3.2,1.45,-7.8],[-2.4,-6.8],[.9,2,.9]);for(let e of[[-13.4,-11.05],[-2,2],[-16,-8],[-20,5],[1,11],[6,11]])e[0]===-13.4?T=S.measure(()=>ve(e[0],e[1],0,.56,`#d9c18c`)):e[0]===6?C=S.measure(()=>ve(e[0],e[1],0,.7,`#d3a773`)):ve(e[0],e[1],0,.7,e[0]<0?`#d9c18c`:`#d3a773`);_.select(`tea`),G(-18,-5.8,2.4,1.3,.8),_.select(),K(-18,-7),K(-19.6,-5.8,Math.PI/2),K(-16.4,-5.8,-Math.PI/2),_.select(`bench`),L(2.6,.12,.8,-18,.52,3.7,`#dfb276`,`wood`);for(let e of[-19,-17])F(.15,.5,.6,e,.28,3.7,`#bd8f56`,`wood`);F(2.6,.65,.13,-18,.92,4.05,`#e6bd80`,`wood`),_.select(),H(`bench`,`坐下来看看湖`,`bench`,[-18,.8,3.7],[-18,2.5],[2.8,.8,1.1]);for(let e of[-15,-10,-5,0,5,10])ve(13.5,e,7.64,.5);t.setMode(`structure`);let Ne=Ra(a,F,R,D,le,()=>t.setMode(`furniture`));t.setMode(`furniture`),r.push({x:.5,z:-4,w:1.1,d:18,bottom:7.64,top:10.2});for(let e of[1.8,8.2])for(let t of[-14.3,-8.5])r.push({x:e,z:t,w:.3,d:.3,bottom:7.64,top:10.6});t.setMode(`ground`);let Y=ja(a,r,u,o);t.setMode(`furniture`),B(3.7,1,3.7,12.6,`stone`,.04),B(7,8,17.5,-12,`stone`,.02),_.select(`tea`),G(18,-12,2,1.2,.8),_.select(),K(18,-14),K(18,-10,Math.PI),ve(20,-15,0,.65);function Pe(e,t,n,r,i,a,o){H(e,t,`life`,n,r,i,a),m[m.length-1].activity={...o,anchor:[o.anchor[0],Qi(o.anchor[1],a),o.anchor[2]]}}m.find(e=>e.id===`bench`).activity={kind:`sit`,anchor:[-18,.58,3.7],yaw:Math.PI,duration:0},Pe(`sofa`,`在沙发坐一会儿`,[-7.58,1.03,-7.12],[-7.1,-5.8],[3.94,1.04,1.35],0,{kind:`sit`,anchor:[-7.1,.87,-6.75],yaw:0,duration:0}),Pe(`dining`,`坐下来吃饭`,[4.2,.92,-10.8],[4.2,-8.65],[1.2,.55,1.1],0,{kind:`eat`,anchor:[4.2,.54,-9.7],yaw:Math.PI,duration:6}),Pe(`bed`,`躺下休息`,[3.3,4.9,8.5],[5.35,8.6],[1.8,.55,2.3],1,{kind:`sleep`,anchor:[3.3,4.63,8.65],yaw:0,duration:0}),Pe(`mat`,`伸个懒腰`,[8.1,4.03,6.2],[8.1,8.2],[2.2,.16,3.2],1,{kind:`stretch`,anchor:[8.1,3.94,6.2],yaw:Math.PI,duration:6}),Pe(`roof-seat`,`在花架下坐一会儿`,[4.9,8.35,-9.6],[4.9,-8.35],[2.5,.6,.8],2,{kind:`sit`,anchor:[4.9,8.15,-9.6],yaw:Math.PI,duration:0}),_.select(`table`),F(.65,.07,.5,4.2,.91,-10.9,`#fff3d5`),F(.4,.08,.3,4.2,.98,-10.9,`#f0be60`);for(let e of[3.7,4.7])F(.15,.24,.15,e,.99,-10.8,`#e3eee1`);_.select(),t.setMode(`ground`);let X=Aa(a,r);t.setMode(`furniture`),Pe(`swing`,`坐上秋千`,[5.5,8.55,8.8],[5.5,10.6],[2.2,1.4,1.2],2,{kind:`swing`,anchor:[5.5,8.59,8.8],yaw:0,duration:0}),t.setMode(`ground`);let Fe=za(a,r,o,le);t.setMode(`furniture`);let Ie=Pa(a);t.setMode(`ground`);let Le=Ba(a,r,u,f,m,o,le);t.setMode(`furniture`);let ze=Fa({box:F,soft:E,foliage:D},!1,e=>y=e,e=>_.select(e));for(let[e,t,n]of[[1,2.7,2.1],[3.3,6.48,5.7]]){F(1.15,.9,.08,e,n,t,`#b78c60`,`wood`),F(.99,.74,.02,e,n,t+.05,`#ece5cb`);for(let r=0;r<4;r++)D(.18,.22,.018,e-.32+r*.21,n-.12+Math.sin(r)*.16,t+.07,[`#a0b96b`,`#ecc37b`,`#b6ccd0`,`#e0a4b5`][r])}function Be(e,t,n,r=1){ke.visible(!_.active(`bed`)),ke.update(e===`sleep`?r:0),X.update(t,e===`swing`?r:0,n)}function Ve(e,t){U.castShadow=t,t&&U.shadow.mapSize.x===e||(U.shadow.dispose(),U.shadow.map=null,U.shadow.mapPass=null,U.shadow.mapSize.set(e,e))}let He=new pe(1,1,1),Ue=new ce(1,1),We=[];for(let[e,t]of l){let n=new ne(e===le?Ue:He,e,t.length);t.forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=!e.transparent,n.receiveShadow=!0,n.computeBoundingSphere(),a.add(n),We.push(n)}S.finish(),x.finish(),_.finalize(He);for(let[e,t]of b){let n=new ne(He,e,t.length);t.forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=n.receiveShadow=!0,n.computeBoundingSphere(),v.add(n)}t.setMode(`ground`);for(let[e,t,n,i,a]of[[9.74,10.82,1.21,1.02,1],[2.2,9.9,.95,2.6,2],[8.89,-12.48,.82,2.44,2],[-20.91,-2.98,.92,2.24,0],[9.4,12.84,2.98,1.06,0],[-7.83,6.74,2.34,.54,1],[-11.6,6.74,2.34,.54,1]])r.push({x:e,z:t,w:n,d:i,bottom:Zi[a],top:Zi[a]+1.5});Pe(`patio-seat`,`在茶座歇会儿`,[18,.86,-10],[16.97,-10],[.75,1.15,.75],0,{kind:`sit`,anchor:[18,.54,-10],yaw:Math.PI,duration:0}),H(`feed`,`喂锦鲤`,`guide`,[-18.37,1.03,19.55],[-18.35,18.48],[1.75,1.45,1.24]),H(`recipe`,`翻看今日食谱`,`guide`,[10,1.22,-10.84],[8.1,-10.88],[2.84,1.45,1.48]),H(`painting`,`看看画架上的画`,`guide`,[9.74,5.26,10.68],[9.89,9.83],[1.15,1.85,1.04],1),H(`bloom`,`看看绣球花`,`guide`,[-7.83,4.69,6.68],[-7.68,5.49],[2.22,1.4,.55],1);let Ge=!1;function Je(){return Ge=!Ge,U.position.set(...Ge?[-38,16,-15]:[-24,42,22]),U.color.set(Ge?`#ffad75`:`#fff0d1`),U.intensity=Ge?1.35:2.25,ae.color.set(Ge?`#b7b5ed`:`#e3f3ff`),ae.intensity=Ge?1.13:1.6,ie.material.uniforms.top.value.set(Ge?`#454686`:`#039cfb`),ie.material.uniforms.bottom.value.set(Ge?`#ffad76`:`#039cfb`),a.getObjectByName(`painted-distant-lake-mountain-forest`).material.color.set(Ge?`#d8899b`:`#ffffff`),e.fog&&e.fog.color.set(Ge?`#f6c0a6`:`#b9dce1`),$e!==Ge&&tt(),Ge}let Ye=oa(a,v,m,Ae),Qe=0,$e=!1;function et(e){Qe+=e;for(let e of fe.snapshot()){let t=f.find(t=>t.userData.hotspot===e.id);t&&(t.position.z=t.userData.doorZ+e.progress*(t.userData.doorWidth+.12))}Y.animate(e),o.water.offset.x=Qe*.004%1}function tt(){return $e=!$e,Ye.light($e),J.emissiveIntensity=$e?.8:0,$e}function rt(){_.dispose(),Ye.dispose();let t=new Set,n=new Set,r=new Set;a.traverse(e=>{if(e instanceof Z){t.add(e.geometry);for(let t of Array.isArray(e.material)?e.material:[e.material])n.add(t),(t instanceof Re||t instanceof Ke)&&t.map&&r.add(t.map)}}),t.forEach(e=>e.dispose()),n.forEach(e=>e.dispose()),Object.values(o).forEach(e=>r.add(e)),r.forEach(e=>e.dispose()),Ie.dispose(),de.dispose(),U.shadow.dispose(),e.remove(a,U,U.target,Ae,ae)}return{salon:Ye,fits:_,toggleDusk:Je,get dusk(){return Ge},feed:()=>Y.feed(),lab:Le,garden:()=>Y.snapshot(),swing:()=>X.snapshot(),bed:()=>ke.snapshot(),root:a,blocks:r,occluders:i,pickFloors:u,pickObjects:f,hotspots:m,animate:et,toggleLamp:tt,activityEffect:Be,configureShadows:Ve,dispose:rt,doors:fe,windows:me,lighting:Ie,get lampOn(){return $e},stats:{storeys:{factor:Yi,design:[...Ji],floors:[...Zi]},entrancePavilion:Fe,roofGarden:Ne,garden:Y.stats,landscape:oe.stats,stairRails:N.map(e=>({...e,segments:e.segments.map(e=>e.map(e=>[e[0],Xi(e[1]),e[2]]))})),chairPlacements:te,balcony:{seating:0,pots:P},kitchen:{counterMaxX:12,fridgeMinX:12.2,gap:.2},refinements:ze,staticInstances:[...l.values()].reduce((e,t)=>e+t.length,0),staticBatches:We.length,furniture:{skillShelf:{x:-11.7,z:-11.45,w:2.2,d:.45,plant:{min:T.min.toArray(),max:T.max.toArray()}},counterTop:{min:w.min.toArray(),max:w.max.toArray()},counterPlant:{min:C.min.toArray(),max:C.max.toArray()}},floorSurfaces:u.map(e=>({level:e.userData.level,stair:e.userData.stair??null}))}}}var Ha={articles:`锦鲤兔的书架`,projects:`锦鲤兔的工作桌`,albums:`锦鲤兔的相册`,videos:`湖边放映室`,skills:`锦鲤兔的SKILL书架`},Ua=e=>typeof e==`string`?e:``,Wa=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{};function Ga(e){let t=Wa(e);if(t.schemaVersion!==1)throw Error(`内容清单版本不兼容`);for(let e of[`articles`,`projects`,`albums`,`videos`])if(!Array.isArray(t[e]))throw Error(`内容清单不完整`);let n=e=>{let t=Wa(e);if(!Ua(t.id)||!Ua(t.title)||!Ua(t.url))throw Error(`内容条目缺少标题或链接`);return{id:Ua(t.id),title:Ua(t.title),summary:Ua(t.summary),date:Ua(t.date),url:Ua(t.url),html:Ua(t.html),tags:Array.isArray(t.tags)?t.tags.filter(e=>typeof e==`string`):[]}};return{schemaVersion:1,siteBase:Ua(t.siteBase),skills:(Array.isArray(t.skills)?t.skills:[]).map(e=>{let t=Wa(e);return{...n(e),availability:Ua(t.availability),repo:Ua(t.repo),download:Ua(t.download)}}),articles:t.articles.map(n),projects:t.projects.map(n),albums:t.albums.map(e=>{let t=Wa(e);return{...n(e),cover:Ua(t.cover),images:(Array.isArray(t.images)?t.images:[]).map(e=>{let t=Wa(e);return{src:Ua(t.src),thumb:Ua(t.thumb),alt:Ua(t.alt),caption:Ua(t.caption)}})}}),videos:t.videos.map(e=>{let t=Wa(e);return{...n(e),poster:Ua(t.poster),media:Ua(t.media),external:Ua(t.external),duration:Ua(t.duration)}})}}var Ka=new URL(`./`,document.baseURI),qa=new URL(document.querySelector(`meta[name="koibunny-site-base"]`)?.content||`../../`,document.baseURI);function Ja(e,t){if(!e)return null;try{let n=new URL(e,t);return n.protocol===`http:`||n.protocol===`https:`?n.href:null}catch{return null}}var Ya=(e,t)=>e?Ja(e,e.startsWith(`library/`)?Ka:t):null;function Xa(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}function Za(e,t,n=`library-button`){let r=Xa(`button`,n,e);return r.type=`button`,r.addEventListener(`click`,t),r}function Qa(e,t){let n=Xa(`a`,`library-link`,e);return t?(n.href=t,n.target=`_blank`,n.rel=`noopener noreferrer`):(n.removeAttribute(`href`),n.setAttribute(`aria-disabled`,`true`)),n}function $a(e,t){let n=document.createElement(`template`);n.innerHTML=e;let r=document.createDocumentFragment(),i=new Set(`P.DIV.SPAN.H1.H2.H3.H4.H5.H6.A.IMG.FIGURE.FIGCAPTION.UL.OL.LI.BLOCKQUOTE.PRE.CODE.STRONG.EM.B.I.S.DEL.HR.BR.TABLE.THEAD.TBODY.TFOOT.TR.TH.TD.SUP.SUB.DETAILS.SUMMARY`.split(`.`)),a=new Set([`SCRIPT`,`STYLE`,`IFRAME`,`OBJECT`,`EMBED`,`SVG`,`MATH`,`FORM`,`INPUT`,`BUTTON`,`LINK`,`META`,`BASE`,`TEMPLATE`,`VIDEO`,`AUDIO`]);function o(e,n){if(e.nodeType===Node.TEXT_NODE){n.appendChild(document.createTextNode(e.textContent||``));return}if(!(e instanceof HTMLElement)||a.has(e.tagName))return;if(!i.has(e.tagName)){for(let t of[...e.childNodes])o(t,n);return}let r=document.createElement(e.tagName.toLowerCase()),s=e.getAttribute(`id`);if(s&&(r.id=`reader-`+s),e.tagName===`A`){let n=e.getAttribute(`href`)||``;if(n.startsWith(`#`))r.setAttribute(`href`,`#reader-`+n.slice(1)),r.addEventListener(`click`,e=>{e.preventDefault();let t=n.slice(1);try{t=decodeURIComponent(t)}catch{}document.getElementById(`reader-`+t)?.scrollIntoView({block:`start`})});else{let e=Ja(n,t);e&&(r.setAttribute(`href`,e),r.setAttribute(`target`,`_blank`),r.setAttribute(`rel`,`noopener noreferrer`))}}if(e.tagName===`IMG`){let n=Ya(e.getAttribute(`src`)||``,t);if(!n)return;r.setAttribute(`src`,n),r.setAttribute(`alt`,e.getAttribute(`alt`)||`文章配图`),r.setAttribute(`loading`,`lazy`)}if(e.tagName===`CODE`||e.tagName===`SPAN`||e.tagName===`PRE`){let t=e.getAttribute(`class`)||``;/^[\w\- ]{1,160}$/.test(t)&&(r.className=t)}e.tagName===`TH`&&r.setAttribute(`scope`,`col`);for(let t of[...e.childNodes])o(t,r);n.appendChild(r)}for(let e of[...n.content.childNodes])o(e,r);return r}function eo(e,t,n){let r=null,i=null,a=0,o=!1,s=null,c=`closed`,l=!1,u=null,d=null,f=``,p=()=>r?.siteBase||qa.href,m=e=>Ja(e.url,p());function h(){if(u){let e=u;u=null,e.pause(),e.removeAttribute(`src`),e.load()}d=null}function g(){a++,i?.abort(),i=null,h(),s=null,c=`closed`,l=!1,f=``,e.classList.remove(`is-library`),n.replaceChildren()}function _(e,t){h(),n.replaceChildren();let r=Xa(`div`,`library-browser`);return t&&r.append(Za(`← `+e,t,`library-back`)),n.append(r),r}function v(e){let t=Xa(`p`,`library-message`,e);return t.setAttribute(`role`,`status`),t}function y(e,t){let n={articles:`文章内容待设置。`,projects:`项目内容待设置。`,albums:`相册内容待设置。`,videos:`视频内容待设置。`,skills:`SKILL 内容待设置。`}[e],r=Xa(`div`,`empty`);r.append(Xa(`div`,`icon`,e===`videos`?`▷`:e===`albums`?`▧`:`▤`),Xa(`p`,``,n)),t.append(r)}function b(e,t,n=``){let r=Za(``,t,`library-card`);if(n){let t=Ya(n,p());if(t){let n=Xa(`img`);n.src=t,n.alt=e.title,n.loading=`lazy`,r.append(n)}}let i=Xa(`div`,`library-card-copy`);return i.append(Xa(`small`,``,e.date),Xa(`strong`,``,e.title),Xa(`p`,``,e.summary)),e.tags.length&&i.append(Xa(`span`,`library-tags`,e.tags.join(` · `))),r.append(i),r}function x(){if(!r||!s)return;let e=s;c=`list`,t.textContent=Ha[e];let n=_(``);if(!r[e].length)y(e,n);else if(e===`articles`||e===`projects`||e===`skills`){let t=Xa(`input`,`library-search`);t.type=`search`,t.placeholder=e===`skills`?`搜索SKILL名称、用途或标签`:`找找想读的内容`,t.setAttribute(`aria-label`,`搜索标题、摘要和标签`),t.value=f;let i=Xa(`p`,`muted`),a=Xa(`div`,`library-list`),o=()=>{f=t.value;let n=t.value.trim().toLocaleLowerCase(),o=r[e].filter(e=>(e.title+` `+e.summary+` `+e.tags.join(` `)).toLocaleLowerCase().includes(n));i.textContent=e===`skills`?`${o.length} 个SKILL`:`${o.length} 篇${e===`articles`?`文章`:`项目记录`}`,a.replaceChildren();for(let t of o)a.append(b(t,()=>e===`skills`?C(t):S(t)));o.length||a.append(v(`没有找到相关内容，试试别的关键词。`))};t.addEventListener(`input`,o),n.append(t,i,a),o()}else if(e===`albums`){let e=Xa(`div`,`library-grid`);for(let t of r.albums)e.append(b(t,()=>w(t),t.cover||t.images[0]?.thumb));n.append(e)}else{let e=Xa(`div`,`library-grid`);for(let t of r.videos){let n=b(t,()=>E(t),t.poster);t.duration&&n.append(Xa(`small`,`library-duration`,t.duration)),e.append(n)}n.append(e)}}function S(e){c=`article`,t.textContent=e.title;let n=_(`回到书架`,x);n.append(Xa(`p`,`muted`,e.date+` · `+e.tags.join(` / `)));let r=Xa(`article`,`library-reader`);r.append($a(e.html,m(e)||p())),n.append(r,Qa(`在网站打开原文 ↗`,m(e)))}function C(e){c=`skill`,t.textContent=e.title;let n=_(`全部SKILL`,x);n.append(Xa(`p`,`muted`,e.availability));let r=Xa(`article`,`library-reader`);r.append($a(e.html,m(e)||p())),n.append(r),e.repo&&n.append(Qa(`查看技能源码 ↗`,Ja(e.repo,p()))),e.download&&n.append(Qa(`下载技能包 ↗`,Ja(e.download,p()))),n.append(Qa(`在网站打开技能详情 ↗`,m(e)))}function w(e){c=`album`,t.textContent=e.title;let n=_(`全部相册`,x);if(n.append(Xa(`p`,`library-summary`,e.summary)),!e.images.length){n.append(v(`这本相册暂时还没有图片。`));return}let r=Xa(`div`,`library-grid picture-grid`);e.images.forEach((t,n)=>{let i=Za(``,()=>T(e,n),`library-picture`),a=Ya(t.thumb||t.src,p());if(a){let n=Xa(`img`);n.src=a,n.alt=t.alt||e.title,n.loading=`lazy`,i.append(n)}i.append(Xa(`span`,``,t.caption||`第 ${n+1} 张`)),r.append(i)}),n.append(r,Qa(`在网站打开图集 ↗`,m(e)))}function T(e,n){c=`picture`,t.textContent=e.title;let r=_(`回到这本相册`,()=>w(e));d={album:e,index:n,zoom:!1};let i=Xa(`div`,`library-picture-stage`),a=Xa(`img`);a.alt=e.images[n].alt||e.title;let o=Ya(e.images[n].src,p());o&&(a.src=o);let s=Za(``,()=>{d&&(d.zoom=!d.zoom,i.classList.toggle(`zoomed`,d.zoom),s.setAttribute(`aria-pressed`,String(d.zoom)))},`library-zoom`);s.setAttribute(`aria-label`,`切换图片放大`),s.setAttribute(`aria-pressed`,`false`),s.append(a),i.append(s),a.addEventListener(`error`,()=>{c===`picture`&&i.replaceChildren(v(`这张图片暂时没能打开，可以返回相册或查看原图。`))});let l=Xa(`div`,`library-pagination`),u=Za(`← 上一张`,()=>T(e,n-1)),f=Za(`下一张 →`,()=>T(e,n+1));u.disabled=n===0,f.disabled=n===e.images.length-1,l.append(u,Xa(`span`,``,`${n+1} / ${e.images.length}`),f),r.append(i,l,Xa(`p`,`library-caption`,e.images[n].caption),Qa(`打开原图 ↗`,o)),s.focus({preventScroll:!0})}function E(e){c=`film`,t.textContent=e.title;let n=_(`全部视频`,x);n.append(Xa(`p`,`library-summary`,e.summary)),e.duration&&n.append(Xa(`p`,`muted`,`片长 `+e.duration));let r=Ya(e.media,p()),i=Ja(e.external,p());if(r){let t=Xa(`video`,`library-player`);t.controls=!0,t.preload=`none`,t.playsInline=!0;let i=Ya(e.poster,p());i&&(t.poster=i),u=t;let a=v(`准备好了，点击播放再开始。`),o=Za(`▷ 播放视频`,()=>{u===t&&(t.src=r,o.disabled=!0,a.textContent=`正在打开视频…`,t.play().then(()=>{u===t&&(a.textContent=``)}).catch(()=>{u===t&&(a.textContent=`请使用播放器的播放键继续。`,o.disabled=!1)}))},`library-play`);t.addEventListener(`error`,()=>{u===t&&(a.textContent=`视频暂时没能播放，可以重试或打开原页面。`,o.disabled=!1)}),n.append(t,o,a)}else i?n.append(v(`这段视频由外部平台提供。`),Qa(`打开播放页面 ↗`,i)):n.append(v(`视频文件还没有准备好。`));if(e.html){let t=Xa(`div`,`library-reader`);t.append($a(e.html,m(e)||p())),n.append(t)}n.append(Qa(`在网站打开原页面 ↗`,m(e)))}async function D(u){g(),s=u,c=`loading`,l=!0,e.classList.add(`is-library`),t.textContent=Ha[u],n.append(v(`正在从书架里找内容…`));let d=a;i=new AbortController;try{if(!r){let e=await fetch(new URL(`cottage-content.json`,Ka),{signal:i.signal});if(!e.ok)throw Error(`内容暂时不可用（${e.status}）`);let t=Ga(await e.json());if(t.siteBase=new URL(t.siteBase||qa.href,qa).href,o||d!==a)return;r=t}if(o||d!==a)return;l=!1,i=null,x()}catch(e){if(o||d!==a)return;l=!1,c=`error`,n.replaceChildren(v(e instanceof Error?e.message:`内容暂时没能打开`),Za(`再试一次`,()=>void D(u)))}}let O=t=>{if(!e.open||!d||![`ArrowLeft`,`ArrowRight`].includes(t.key)||t.target instanceof HTMLInputElement)return;let n=d.index+(t.key===`ArrowLeft`?-1:1);n<0||n>=d.album.images.length||(t.preventDefault(),T(d.album,n))},k=()=>{e.open||g()},A=()=>{document.hidden&&u?.pause()};return e.addEventListener(`close`,k),e.addEventListener(`keydown`,O),document.addEventListener(`visibilitychange`,A),{open:D,reset:g,dispose(){o=!0,g(),e.removeEventListener(`close`,k),e.removeEventListener(`keydown`,O),document.removeEventListener(`visibilitychange`,A)},snapshot:()=>({kind:s,view:c,loading:l,counts:r?{skills:r.skills.length,articles:r.articles.length,projects:r.projects.length,albums:r.albums.length,videos:r.videos.length}:null,picture:d?{index:d.index,count:d.album.images.length,zoom:d.zoom}:null,video:u?{paused:u.paused,time:u.currentTime,src:u.currentSrc||u.getAttribute(`src`)||``,readyState:u.readyState}:null})}}function to(){let e={kind:null,blend:0,time:0,phase:`idle`,spec:null,id:null},t=0,n=0,r=()=>{e={kind:null,blend:0,time:0,phase:`idle`,spec:null,id:null},n=0},i=()=>{e.phase!==`idle`&&e.phase!==`exit`&&(t=e.blend,n=0,e.phase=`exit`)};return{start(t,r){return e.phase===`idle`&&(e={kind:r.kind,spec:r,id:t,blend:0,time:0,phase:`enter`},n=0,!0)},stop:i,reset:r,update(a){let o=Math.max(0,Math.min(.12,a));if(e.phase!==`idle`){if(n+=o,e.phase===`enter`){let t=Math.min(1,n/.85);e.blend=t*t*(3-2*t),t===1&&(e.phase=`perform`,n=0)}else if(e.phase===`perform`)e.time+=o,e.spec.duration>0&&e.time>=e.spec.duration&&i();else{let i=Math.min(1,n/.65);e.blend=t*(1-i*i*(3-2*i)),i===1&&r()}}},get active(){return e.phase!==`idle`},snapshot:()=>({...e,spec:e.spec?{...e.spec,anchor:[...e.spec.anchor]}:null})}}var no=`koibunny-villa-preferences-v1`,ro={clear:{scale:1,fps:45,idle:18,shadows:!0,shadowSize:1024},balanced:{scale:.8,fps:30,idle:15,shadows:!0,shadowSize:512},light:{scale:.6,fps:30,idle:12,shadows:!1,shadowSize:512}};function io(){let e={quality:`balanced`,reducedMotion:matchMedia(`(prefers-reduced-motion: reduce)`).matches},t={...e},n=!0;try{let e=localStorage.getItem(no);if(e){let n=JSON.parse(e);if(n&&typeof n==`object`){let e=n;(e.quality===`clear`||e.quality===`balanced`||e.quality===`light`)&&(t.quality=e.quality),typeof e.reducedMotion==`boolean`&&(t.reducedMotion=e.reducedMotion)}}}catch{n=!1}return{get value(){return{...t}},get profile(){return ro[t.quality]},get saved(){return n},set(e){t={...e};try{localStorage.setItem(no,JSON.stringify(t)),n=!0}catch{n=!1}},reset(){this.set(e)}}}var ao=(e,t)=>Math.max(0,Math.min(e.right,t.right)-Math.max(e.left,t.left))*Math.max(0,Math.min(e.bottom,t.bottom)-Math.max(e.top,t.top));function oo(e,t,n,r,i,a,o){let s={left:16,top:164,right:i.width-16,bottom:i.height-16},c=t?[{x:t.right+22+n/2,y:(t.top+t.bottom)/2},{x:t.left-22-n/2,y:(t.top+t.bottom)/2},{x:e.x,y:Math.min(e.y,t.top-22-r/2)},{x:e.x,y:t.bottom+22+r/2}]:[e],l=[...a,...t?[t]:[]],u=c.map(e=>{let t=Math.max(s.left+n/2,Math.min(s.right-n/2,e.x)),i=Math.max(s.top+r/2,Math.min(s.bottom-r/2,e.y));return{left:t-n/2,top:i-r/2,right:t+n/2,bottom:i+r/2}}).filter(e=>e.left>=s.left&&e.right<=s.right&&e.top>=s.top&&e.bottom<=s.bottom&&l.every(t=>ao(e,t)===0));return o&&o.left>=s.left&&o.right<=s.right&&o.top>=s.top&&o.bottom<=s.bottom&&l.every(e=>ao(o,e)===0)&&u.some(e=>Math.abs(e.left-o.left)<40&&Math.abs(e.top-o.top)<40)?o:(u.sort((t,n)=>Math.hypot((t.left+t.right)/2-e.x,(t.top+t.bottom)/2-e.y)-Math.hypot((n.left+n.right)/2-e.x,(n.top+n.bottom)/2-e.y)),u[0]??null)}function so(t,n){let r=new Ri({canvas:t,antialias:!1,powerPreference:`high-performance`});r.setPixelRatio(Math.min(devicePixelRatio,1)),r.outputColorSpace=be,r.toneMapping=4,r.toneMappingExposure=1.05,r.shadowMap.enabled=!0,r.shadowMap.type=0,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let i=new tt,o=new Ce(58,1,.08,220);i.add(o);let s=Va(i),c=Pe(),l=Oa(s.blocks),u=s.doors.revision;i.add(c.root),o.add(c.fp);let d={cam:document.querySelector(`#camera`),hint:document.querySelector(`#hint`),hintText:document.querySelector(`#hint-label`),act:document.querySelector(`#interact`),location:document.querySelector(`#location`),panel:document.querySelector(`#panel`),title:document.querySelector(`#panel-title`),body:document.querySelector(`#panel-body`),toast:document.querySelector(`#toast`)},f=eo(d.panel,d.title,d.body),p=to(),m=io(),h=document.querySelector(`#action-status`),g=new URLSearchParams(location.search).has(`entry`),_=Ui[0],v=!g,y=+!!v,b=()=>innerWidth<innerHeight?[-4.96,-4.91]:[-4.55,-5.35],x=Ea(g?[3.6,10]:b()),S=x.point,C=null,w=1,T=null,E=`third`,D=g?.37:.47,O=g?.24:.29,k=g?3.2:5.5,A=!1,ee=0,j=0,M=0,N=0,te=null,P=null,F=0,I=0,L=0,ne=0,R=0,re=0,B=0,V=0,H=Et(d.body,d.title,void 0,e=>J(e)),ie=document.createElement(`button`);ie.className=`lab-button lab-route`,ie.type=`button`,ie.textContent=`⚗ AI实验室 →`,ie.setAttribute(`aria-label`,`沿花园步道前往AI实验室`),ie.hidden=!mt.length,document.body.append(ie);let ae=document.createElement(`div`);ae.className=`lab-fade`,ae.setAttribute(`aria-hidden`,`true`),document.body.append(ae);let U=0,oe=Math.PI,W=0,se=``,ce=``,ue=new z,de=new z,fe=new z,pe=new z,me=new le,he=new z,_e=!1,G=new Z(new ge(.23,.32,12),new Ke({color:`#ffe3a1`,side:2,transparent:!0,opacity:.95,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.visible=!1,i.add(G);let K=0,ve=new Le,ye=new a,q=new Map,xe=!1,Se=0,we=e=>{d.toast.textContent=e,d.toast.hidden=!1,clearTimeout(F),F=window.setTimeout(()=>d.toast.hidden=!0,3e3)},Te={distance:0,trot:!1},Ee=0,De=!1;function Oe(e,t=null){if(d.panel.open)return!1;if(p.active)return p.stop(),P=e,T=t,!0;let n=l.path(x,e);if(!n)return we(`这边暂时走不过去，点一下空地或楼梯试试`),!1;v=!1,C=n,w=1,T=t,Ee=0;for(let e=1;e<n.length;e++){let t=n[e-1],r=n[e];Ee+=Math.hypot(r.point[0]-t.point[0],r.point[1]-t.point[1],Da(r)-Da(t))}return De=Ee>4.5,G.position.set(e.point[0],Da(e)+.035,e.point[1]),G.visible=!0,K=2,document.querySelector(`#welcome`).hidden=!0,!0}function ke(e,t){Mt(),f.reset(),H.reset(),d.panel.classList.remove(`is-lab`),C=null,T=null,P=null,G.visible=!1,h.hidden=!0,Je(),d.title.textContent=e,d.body.innerHTML=t,d.hint.hidden=!0,d.panel.open||d.panel.showModal(),document.querySelector(`#close-panel`).focus()}function Ae(e){ke(`AI实验室`,``),d.panel.classList.add(`is-lab`),H.open(e)}function J(e){let t=mt.findIndex(t=>t.id===e);t<0||(H.reset(),d.panel.close(),ae.classList.add(`active`),clearTimeout(U),U=window.setTimeout(()=>{p.reset(),C=null,T=null,P=null,G.visible=!1,x=Ea(_t(...pt),wt(t)),S=x.point,c.root.rotation.y=Math.PI/4,oe=Math.PI/4,_e=!1,D=Math.PI/4+Math.PI,O=.22,s.lab.update(x.level,S),He(0),r.shadowMap.needsUpdate=!0,B=performance.now(),ae.classList.remove(`active`),we(`已到达 ${t+1}F ${mt[t].name}`)},m.value.reducedMotion?0:170))}function je(){ke(`实验楼层导览`,``),d.panel.classList.add(`is-lab`);let e=document.createElement(`div`);e.className=`lab-lift-list`,mt.forEach((t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.className=`lab-button`,r.textContent=`${n+1}F ${t.name}`,r.addEventListener(`click`,()=>J(t.id)),e.append(r)}),d.body.append(e)}function Me(e){if(e.kind===`lab`)Ae(e.labFloorId);else if(e.kind===`lift`)je();else if(e.kind===`door`){C=null,T=null,G.visible=!1;let t=s.doors.toggle(e.id,S);s.doors.revision!==u&&(l=Oa(s.blocks),u=s.doors.revision),we(t===`occupied`?`先离开门槛，再关门。`:t===`opening`?`门正在打开，稍等一下再通过。`:`门正在关上。`),r.shadowMap.needsUpdate=!0}else if(e.activity)C=null,T=null,P=null,G.visible=!1,L=c.root.rotation.y,oe=L,p.start(e.id,e.activity),E===`first`&&e.id===`sofa`&&(D=Math.PI+.19,O=.41),r.shadowMap.needsUpdate=!0;else if(e.kind===`album`&&(ke(`锦鲤兔的相册`,``),f.open(`albums`)),e.kind===`tv`&&(ke(`湖边放映室`,``),f.open(`videos`)),e.kind===`articles`&&(ke(`锦鲤兔的书架`,``),f.open(`articles`)),e.kind===`skills`&&(ke(`锦鲤兔的SKILL书架`,``),f.open(`skills`)),e.kind===`projects`&&(ke(`锦鲤兔的工作桌`,``),f.open(`projects`)),e.kind===`lamp`&&we(s.toggleLamp()?`暖灯亮了，坐一会儿吧。`:`暖灯关好了。`),e.id===`guide`)Rt();else if(e.id===`feed`)s.feed(),Pt(Wi(`bridge`)),we(`看，锦鲤都朝小桥游过来了。`);else if(e.id===`recipe`)ke(`湖边早餐`,`<h2>香橙吐司与煎蛋</h2><p>把橙子切成薄片，留两瓣挤进酸奶。吐司烤到边缘金黄，抹上黄油，配一枚煎蛋。最后撒几片薄荷。</p><button id="breakfast" class="to-lab">去餐桌吃早餐 →</button>`),document.querySelector(`#breakfast`).onclick=()=>{d.panel.close(),D=-2.48,Y(s.hotspots.find(e=>e.id===`dining`))};else if(e.id===`painting`||e.id===`bloom`){let t=e.id===`painting`;ke(t?`画室 · 湖上来信`:`阳台 · 绣球花开`,`<p>`+(t?`蓝和绿铺成了湖，留一抹橘红给跃出水面的锦鲤。`:`蓝紫的绣球、橙黄的小花，从栏杆一直长到了屋顶。`)+`</p>`);let n=document.createElement(`img`);n.src=`./`+(`library/stop-`+(t?`atelier`:`balcony`)+`.webp`),n.style.cssText=`width:100%;border-radius:15px`,d.body.append(n)}else e.kind===`guide`&&ke(`在小窝走走`,`<p>一层玄关、客厅和餐厨彼此敞开，可直接走到东侧木楼梯。</p><ul><li>一层门口：靠窗长桌与高椅，可坐下看花园。</li><li>一层客厅：茶几相册、电视、暖灯，穿过花园门到临湖廊台。</li><li>二层：沿木阶到公共通道，北侧临湖书房可读文章、看项目；南侧休息区和活动区并排布置，中间没有房间隔墙。</li><li>中央共享平台可到书房和南侧生活区，打开阳台门，到客厅前侧的景观阳台向西看花园。</li><li>二层楼梯南端继续上行可到屋顶花架露台。按原路下楼。</li><li>厨房东侧门接餐饮露台，外部花径与庭院相连。</li></ul><p class="muted">点击可见地面或木阶行走；按住右键环顾。楼层随实际行走变化，无需换层按钮。</p>`)}let Ne=e=>e.kind===`door`?s.doors.approach(e.id,S):e.approach;function Y(e){let t=Ne(e);if(p.active){p.snapshot().id===e.id?(p.stop(),P=null,T=null):Oe(Ea(t,e.level),e);return}let n=Math.hypot(S[0]-t[0],S[1]-t[1]);x.stair!==null||x.level!==e.level||n>.55?Oe(Ea(t,e.level),e):Me(e)}function X(e){if(Te.distance=0,!C)return;Te.trot=E===`first`||De&&Ee>.85;let t=(E===`first`?3.4:Te.trot?$?3.35:2.7:.72)*Math.min(e,.12);for(;C&&w<C.length&&t>1e-6;){let e=C[w],n=e.point[0]-S[0],r=e.point[1]-S[1],i=Math.hypot(n,r,Da(e)-Da(x)),a=Math.min(t,i),o=i<1e-6?1:a/i,s=[S[0]+n*o,S[1]+r*o];if(x.stair===null&&e.stair===null&&x.level===e.level&&!l.layers[x.level].line(S,s)){C=null,T=null,G.visible=!1,we(`门已关闭，请先开门再通过。`);return}if(x=i<=a+1e-4?Ea(e.point,e.level,e.stair):Ea(s,x.stair===null?e.level:x.level,x.stair??e.stair),S=x.point,i>1e-4&&(oe=Math.atan2(n,r)),t-=a,Te.distance+=a,Ee-=a,i<=a+1e-4&&w++,w>=C.length){C=null,K=.5;let e=T;T=null,e&&Me(e)}}}function Fe(e){let t=Ne(e);if(x.stair!==null||x.level!==e.level||Math.hypot(S[0]-t[0],S[1]-t[1])>2.5||!l.layers[e.level].line(S,t)||Ie(o.position,e.at,.12))return!1;let n=e.at.clone().project(o);return n.z>-1&&n.z<1&&Math.abs(n.x)<.85&&Math.abs(n.y)<.75}function Ie(e,t,n=.08){let r=t.clone().sub(e),i=r.length(),a=new le(e,r.normalize());return s.occluders.some(t=>{if(t.containsPoint(e))return!1;let r=a.intersectBox(t,new z);return!!r&&r.distanceTo(e)<i-n})}let Re=null,ze=null,Be=``;function Ve(e){let t=p.snapshot();if(I+=e,I<.1)return;if(I=0,te=d.panel.open?null:p.active?s.hotspots.find(e=>e.id===t.id)??null:s.hotspots.filter(Fe).sort((e,t)=>e.at.distanceToSquared(fe)-t.at.distanceToSquared(fe))[0]??null,!te||$||kt||v&&te.id===`feed`||d.panel.open||t.phase===`exit`){d.hint.hidden=!0,ze=null;return}let n=te.at.clone().add(new z(0,.6,0)).project(o),r=p.active?`结束动作`:te.kind===`lamp`?s.lampOn?`关掉暖灯`:`点亮落地灯`:te.kind===`door`?s.doors.label(te.id):te.label;r!==ce&&(ce=r,d.hintText.textContent=r);let i=te.id+`:`+p.active;if(Be!==i&&(Be=i,ze=null),d.hint.classList.toggle(`is-active`,p.active),d.hint.hidden=!1,d.hint.style.visibility=`hidden`,Re=null,E===`third`&&c.root.visible){let e=c.bounds(),t=[];for(let n of[e.min.x,e.max.x])for(let r of[e.min.y,e.max.y])for(let i of[e.min.z,e.max.z])t.push(new z(n,r,i).project(o));t.every(e=>e.z<1&&e.z>-1)&&(Re={left:Math.min(...t.map(e=>(e.x*.5+.5)*innerWidth))-12,right:Math.max(...t.map(e=>(e.x*.5+.5)*innerWidth))+12,top:Math.min(...t.map(e=>(-e.y*.5+.5)*innerHeight))-12,bottom:Math.max(...t.map(e=>(-e.y*.5+.5)*innerHeight))+12})}let a=d.hint.getBoundingClientRect(),l=[...document.querySelectorAll(`.hud,#action-status,#toast`)].filter(e=>!e.hidden).map(e=>e.getBoundingClientRect()),u=oo({x:(n.x*.5+.5)*innerWidth,y:(-n.y*.5+.5)*innerHeight},Re,a.width,a.height,{width:innerWidth,height:innerHeight},l,ze);ze=u,d.hint.hidden=!u,u&&(d.hint.style.left=`${Math.round((u.left+u.right)/2)}px`,d.hint.style.top=`${Math.round(u.bottom)}px`),d.hint.style.visibility=``}function He(t){fe.set(S[0],Da(x),S[1]);let n=p.snapshot();if(n.spec){fe.lerp(new z(...n.spec.anchor),n.blend);let e=Math.atan2(Math.sin(n.spec.yaw-L),Math.cos(n.spec.yaw-L));c.root.rotation.y=L+e*n.blend}if(n.kind===`swing`){let e=s.swing();fe.y+=e.deltaY,fe.z+=e.deltaZ}if(c.root.position.copy(fe),s.salon.contact(fe,E===`third`&&x.level===0&&x.stair===null&&S[0]<0&&S[0]>-14&&S[1]<4&&S[1]>-12,n.blend),ue.copy(fe).add(new z(0,1.14,0)),n.kind===`sleep`&&ue.lerp(fe.clone().add(new z(0,.24,-1.04)),n.blend),E===`third`){y=m.value.reducedMotion?Number(v):e.damp(y,Number(v),5,t);let n=o.aspect<1;ue.lerp(_.id===`salon`&&n?new z(-6.61,1.05,-5.62):new z(_.aim[0],_.aim[1]+Da(Ea(_.p,_.level))-.04,_.aim[2]),y);let r=e.lerp(k,_.dist*(n?Math.min(1.48,.92/o.aspect):Math.max(1,1.35/o.aspect)),y),i=r*Math.cos(O);de.set(ue.x+Math.sin(D)*i,ue.y+Math.sin(O)*r,ue.z+Math.cos(D)*i);let a=de.clone().sub(ue),c=a.length();me.set(ue,a.normalize());let l=c;if(!(v&&y>.95))for(let e of s.occluders){let t=me.intersectBox(e.clone().expandByScalar(.12),he);if(t){let e=t.distanceTo(ue);e>.01&&e<l&&(l=Math.max(.18,e-.16))}}l<c&&de.copy(ue).addScaledVector(me.direction,l),de.y=Math.max(Da(x)+.22,de.y),!_e||l<c||m.value.reducedMotion?o.position.copy(de):o.position.lerp(de,1-Math.exp(-t*14)),Ie(ue,o.position,.02)&&o.position.copy(de),o.lookAt(ue)}else o.position.copy(ue),pe.set(-Math.sin(D)*Math.cos(O),-Math.sin(O),-Math.cos(D)*Math.cos(O)),o.lookAt(ue.clone().add(pe));s.lab.clampCamera(o.position,x.level,S),o.lookAt(E===`third`?ue:o.position.clone().add(pe)),_e=!0;let r=E===`first`?1:e.smoothstep(o.position.distanceTo(ue),.7,2.5);c.setOpacity(r),c.root.visible=E===`third`&&r>.015,c.fp.visible=E===`first`&&!(n.kind===`sleep`&&n.blend>.7),o.updateMatrixWorld(),c.faceCamera(o)}function Ue(){if(v&&!C){se=_.name,d.location.textContent=se;return}if(Ct(S,x.level)){let e=ht(x.level),t=mt[e],n=t?`AI实验室 · ${e+1}F ${t.name}`:`AI实验室`;se!==n&&(se=n,d.location.textContent=n);return}let e=x.stair===null?x.level===2?`屋顶花架 · 吹一阵湖风`:x.level===1?S[0]<0&&S[1]>4?`景观阳台 · 沿客厅前侧看花园`:S[0]<.45?`挑空栏廊 · 客厅的光透上来`:S[1]<-6?`开放书房 · 读一点喜欢的文字`:S[1]>6&&S[0]<6?`休息区 · 与活动区并排相连`:S[1]>4.3&&S[0]>=6&&S[0]<10?`活动区 · 留一块自由玩耍的地方`:`共享平台 · 书房、休息区与阳台彼此敞开`:S[0]<-14?S[1]>10?`花园 · 小桥边有锦鲤在游`:`临湖廊台 · 慢一点，也很好`:S[0]<0?S[1]>4?`庭院 · 客厅窗外的花园`:`客厅 · 与玄关和餐厨连通`:S[0]>14&&S[1]<-8?`餐饮露台 · 从厨房走到花园`:S[1]<-7?`开放餐厨 · 阳光落在餐桌上`:S[1]>12||S[0]>14?`庭院 · 顺着花径走走`:S[0]>5.8&&S[1]>8.6?`窗边长桌 · 坐下来看看花园`:`玄关 · 直接走向客厅、餐厨和楼梯`:`楼梯 · 顺着木阶慢慢走`;e!==se&&(se=e,d.location.textContent=e)}function We(e){if(A||document.hidden)return;if(ee=requestAnimationFrame(We),d.panel.open){j=0,M=0;return}let t=m.profile,n=!!C||p.active||q.size>0||e-B<250,a=1e3/(n?t.fps:t.idle);if(W=n?t.fps:t.idle,e-M<a-.25)return;V=j?e-j:0,M=e-(e-M)%a;let f=j?Math.min((e-j)/1e3,.12):0;j=e,N+=f,s.lighting.update([S[0],Da(x),S[1]],x.level,m.value.quality,f),s.doors.animate(f,m.value.reducedMotion),s.doors.revision!==u&&(l=Oa(s.blocks),u=s.doors.revision);let g=p.active;if(p.update(f),g&&!p.active&&(r.shadowMap.needsUpdate=!0),!p.active&&P){let e=P,t=T;P=null,Oe(e,t)}if(X(f),It(f,e),!p.active){let e=Math.atan2(Math.sin(oe-c.root.rotation.y),Math.cos(oe-c.root.rotation.y));c.root.rotation.y+=e*(1-Math.exp(-f*14))}let v=p.snapshot(),y=m.value.reducedMotion;c.animate(f,!!C,v,y,Te),s.animate(f*(y?.25:1)),s.activityEffect(v.kind,v.time,y,v.blend),K>0&&(K-=f,K<=0&&(G.visible=!1));let b=v.kind?{sit:`坐着歇一会儿`,eat:`慢慢吃一顿饭`,wash:`洗洗手`,sleep:`躺下来休息`,stretch:`伸个懒腰`,fold:`把衣服叠好`,swing:`坐在秋千上轻轻荡`}[v.kind]+` · 点击地面或按 Esc 结束`:``;h.hidden=!p.active,h.textContent!==b&&(h.textContent=b),s.lab.update(x.level,S),He(f),Ve(f),Ue(),Lt(),ne+=f,t.shadows&&(C||p.active)&&ne>=(m.value.quality===`clear`?.15:.3)&&(ne=0,r.shadowMap.needsUpdate=!0),r.shadowMap.needsUpdate&&t.shadows&&R++,r.render(i,o),re++,Ht?.frame(e,!!$,_.id,s.salon.modern)}let Ge=null,qe=(e,t)=>{if(d.panel.open)return;Mt(),ye.set(e/innerWidth*2-1,-t/innerHeight*2+1),ve.setFromCamera(ye,o);let n=ve.intersectObjects([...s.pickObjects,...s.pickFloors],!1).filter(e=>{let t=e.object.userData;return t.stair===void 0?x.stair===null?t.level===x.level:t.level===x.stair||t.level===x.stair+1:x.stair===t.stair||x.level===t.stair||x.level===t.stair+1}).find(e=>!Ie(o.position,e.point,.15));n?(Ge={x:e,y:t,hit:n.point.toArray(),hotspot:n.object.userData.hotspot??null,level:n.object.userData.level,stair:n.object.userData.stair??null,camera:o.position.toArray(),yaw:D,pitch:O},n.object.userData.hotspot?Y(s.hotspots.find(e=>e.id===n.object.userData.hotspot)):Oe(Ea([n.point.x,n.point.z],n.object.userData.level,n.object.userData.stair??null))):p.active&&(p.stop(),P=null,T=null,we(`先停一下，再点空地继续。`))};function Je(){for(let e of q.keys())t.hasPointerCapture(e)&&t.releasePointerCapture(e);q.clear(),xe=!1,Se=0}let Ye=e=>{if((kt||$)&&zt(),!d.panel.open&&(B=performance.now(),t.setPointerCapture(e.pointerId),q.set(e.pointerId,{x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,max:0,type:e.pointerType,button:e.button}),q.size>1)){xe=!0;let e=[...q.values()];Se=Math.hypot(e[0].px-e[1].px,e[0].py-e[1].py)}},Xe=t=>{let n=q.get(t.pointerId);if(!n)return;B=performance.now();let r=t.clientX-n.px,i=t.clientY-n.py;if(n.px=t.clientX,n.py=t.clientY,n.max=Math.max(n.max,Math.hypot(t.clientX-n.x,t.clientY-n.y)),q.size>1){let t=[...q.values()],n=Math.hypot(t[0].px-t[1].px,t[0].py-t[1].py);v=!1,Se>0&&(k=e.clamp(k-(n-Se)*.02,2.2,10)),Se=n}else(n.button===2||n.max>8)&&(v=!1,D-=r*.005,O=e.clamp(O+i*.004,E===`first`?-.8:.05,E===`first`?.9:1))},Ze=e=>{let t=q.get(e.pointerId);q.delete(e.pointerId);let n=xe;q.size||(xe=!1,Se=0),t&&t.max<7&&!n&&t.button===0&&qe(e.clientX,e.clientY)},Qe=e=>{q.delete(e.pointerId),q.size||(xe=!1)},$e=t=>{v=!1,t.preventDefault(),B=performance.now(),E===`third`&&!d.panel.open&&(k=e.clamp(k+t.deltaY*.007,2.2,10))},et=e=>e.preventDefault(),nt=e=>{e.preventDefault(),Gt(),n()},rt=()=>{let e=m.value.quality===`balanced`&&innerWidth*innerHeight<65e4?1:m.profile.scale;v&&!C&&_.id===`salon`&&(x=Ea(b()),S=x.point,_e=!1),r.setSize(Math.round(innerWidth*e),Math.round(innerHeight*e),!1),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix()},it=()=>{cancelAnimationFrame(ee),Je(),j=0,M=0,!document.hidden&&!A&&(ee=requestAnimationFrame(We))},at=()=>{v=!1,y=0,E=E===`third`?`first`:`third`,p.snapshot().id===`sofa`&&(D=E===`first`?Math.PI+.19:.32,O=E===`first`?.41:.31),O=e.clamp(O,E===`third`?.05:-.8,E===`third`?1:.9),_e=!1,B=performance.now(),r.shadowMap.needsUpdate=!0,d.cam.querySelector(`span`).textContent=E===`third`?`第一人称`:`第三人称`,d.cam.setAttribute(`aria-label`,`切换到${E===`third`?`第一人称`:`第三人称`}`),document.body.classList.toggle(`first`,E===`first`)},ot=()=>ke(`在湖边的小窝走走`,`<p>门关闭时不能穿过；靠近并点击物件旁的提示开门，门完全打开后再通过。玻璃窗不可穿行。鼠标左键点击可见地面或木阶行走；按住右键环顾，滚轮调整第三人称距离。近处家具可能挡住远处落点，可先走到通道再继续。</p><p>花园东南侧的石径连接AI实验楼；入口朝向住宅。进入展厅后点击展台看实验，靠近电梯可选择楼层。东侧楼梯连接一层、二层和屋顶，角色会沿木阶移动。书架和电脑已搬到二层北侧书房，茶几相册和电视在一层客厅。</p><p>二层中央共享平台可到开放书房、并排的休息区与活动区，以及客厅前侧的景观阳台。右上角切换视角会保留位置与楼层；关闭内容浮层也会回到原地。</p>`),st=()=>{d.panel.classList.remove(`atlas`),H.reset(),d.panel.classList.remove(`is-lab`)};d.panel.addEventListener(`close`,st);let ct=()=>{Mt(),d.panel.open&&d.panel.close(),x.level>=3?Ae(mt[ht(x.level)]?.id):(D=Math.PI*1.25,O=.36,k=7,_e=!1,Oe(Ea(_t(0,-6.6),0)),we(`沿花园石径走向实验楼，进入后靠近展台或电梯。`))};ie.addEventListener(`click`,ct);let lt=()=>d.panel.close(),ut=()=>{Mt(),te&&Y(te)},dt=()=>document.querySelector(`#welcome`).hidden=!0;function ft(){let e=m.profile;r.shadowMap.enabled=e.shadows,s.configureShadows(e.shadowSize,e.shadows),i.traverse(e=>{if(e instanceof Z)for(let t of Array.isArray(e.material)?e.material:[e.material])t.needsUpdate=!0}),rt(),r.shadowMap.needsUpdate=!0,M=0,_e&&(r.render(i,o),re++)}let gt=()=>{Mt(),p.active?we(`先结束当前动作，再打招呼吧。`):(C=null,T=null,P=null,G.visible=!1,c.wave(),r.shadowMap.needsUpdate=!0)};document.querySelector(`#wave`).addEventListener(`click`,gt);let vt=()=>{ke(`小窝设置`,`<div class="settings-form"><label for="quality">画面</label><select id="quality"><option value="clear">清晰 · 更细的像素与完整阴影</option><option value="balanced">均衡 · 日常探索</option><option value="light">流畅 · 减少阴影与画面负担</option></select><label class="settings-check"><input id="reduced-motion" type="checkbox">减少环境晃动和角色起伏</label><p>设置仅保存在这台设备的浏览器中。</p><p id="settings-note" role="status"></p><button id="reset-settings" type="button">恢复默认</button></div>`);let e=d.body.querySelector(`#quality`),t=d.body.querySelector(`#reduced-motion`),n=d.body.querySelector(`#settings-note`),r=()=>{e.value=m.value.quality,t.checked=m.value.reducedMotion,n.textContent=m.saved?`设置已应用。`:`选择已应用；当前浏览器未能保存设置。`};r();let i=()=>{m.set({quality:e.value,reducedMotion:t.checked}),ft(),r()};e.addEventListener(`change`,i),t.addEventListener(`change`,i),d.body.querySelector(`#reset-settings`).addEventListener(`click`,()=>{m.reset(),ft(),r()})},yt=e=>{e.key===`Escape`&&!d.panel.open&&p.active&&(e.preventDefault(),P=null,T=null,p.stop(),we(`先歇到这里，继续走走吧。`))};d.cam.addEventListener(`click`,at),document.querySelector(`#help`).addEventListener(`click`,ot),document.querySelector(`#settings`).addEventListener(`click`,vt),document.querySelector(`#close-panel`).addEventListener(`click`,lt),document.querySelector(`#dismiss-welcome`).addEventListener(`click`,dt),d.act.addEventListener(`click`,ut),document.addEventListener(`keydown`,yt),t.addEventListener(`pointerdown`,Ye),t.addEventListener(`pointermove`,Xe),t.addEventListener(`pointerup`,Ze),t.addEventListener(`pointercancel`,Qe),t.addEventListener(`wheel`,$e,{passive:!1}),t.addEventListener(`contextmenu`,et),t.addEventListener(`webglcontextlost`,nt),window.addEventListener(`resize`,rt),document.addEventListener(`visibilitychange`,it);let bt=new URLSearchParams(location.search).get(`labFloor`),xt=mt.findIndex(e=>e.id===bt);xt>=0&&(v=!1,y=0,x=Ea(_t(0,-2.9),wt(xt)),S=x.point,D=Math.PI/4+Math.PI,O=.23),s.lab.update(x.level,S),c.root.rotation.y=xt>=0?Math.PI/4:v?-.36:Math.PI,oe=c.root.rotation.y,document.body.classList.remove(`first`),d.cam.querySelector(`span`).textContent=`第一人称`,d.cam.setAttribute(`aria-label`,`切换到第一人称`),h.hidden=!0,ft(),He(0),s.animate(0),r.render(i,o),ee=requestAnimationFrame(We);let St=document.querySelector(`#tour`),Tt=document.querySelector(`#dock`),Dt=document.querySelector(`#route-progress`),Ot=``,kt=!1,Q=0,$=null,At=``,jt=0;function Mt(){kt=!1,Q=0,$=null,At=``,Dt.hidden=!0}function Nt(){return Ui.filter(e=>e.level===x.level).sort((e,t)=>Math.hypot(e.p[0]-S[0],e.p[1]-S[1])-Math.hypot(t.p[0]-S[0],t.p[1]-S[1]))[0]||_}function Pt(e){_=e,v=!0,y=1,D=e.yaw,O=e.pitch,k=5.15,_e=!1,oe=c.root.rotation.y=e.id===`bridge`?0:e.id===`arbor`?3.2:e.id===`balcony`?1.14:e.yaw-.34,r.shadowMap.needsUpdate=!0,B=performance.now(),Ot=``,G.visible=!1,te=null,d.hint.hidden=!0}function Ft(e,t=!1){if(d.panel.open&&d.panel.close(),t||Mt(),E===`first`&&at(),Je(),$=e,x.level>=3){J(mt[0].id);return}if(p.active){p.stop(),P=null,T=null;return}C=null,T=null,P=null,v=!1,Q=0;let n=x.stair===null?x.level===1&&S[0]<-.05&&S[1]>4.17?`balcony-door`:x.level===0&&S[0]<-14&&S[1]<6.4?`garden-door`:x.level===0&&S[0]>14&&S[1]<-8?`kitchen-door`:``:``,r=s.doors.snapshot().find(t=>t.blocked&&(t.id===n&&n!==e.door||t.id===e.door&&n!==e.door));if(r){let e=r.id===n?S:r.id===`garden-door`?[0,0]:r.id===`balcony-door`?[4,0]:[9,0];if(Oe(Ea(s.doors.approach(r.id,e),r.level))){At=r.id;return}}Oe(Ea(e.id===`salon`?b():e.p,e.level))?(O=.36,k=5.2):Mt()}function It(e,t){if(jt-=e,jt<=0){jt=.22,s.fits.choose(s.salon.modern),s.salon.modern&&s.fits.tick(S,x.level);let e=s.fits.stats();document.body.dataset.furnished=String(e.loaded.length),document.body.dataset.failed=e.failed.join(`,`)}if($&&!C&&!p.active&&x.level<3){if(At){let e=s.doors.snapshot().find(e=>e.id===At);e.open||s.doors.toggle(e.id,S),e.blocked||(At=``,Ft($,!0))}else{let e=$;if(x.level!==e.level||x.stair!==null||Math.hypot(S[0]-e.p[0],S[1]-e.p[1])>1.12){Ft(e,!0);return}$=null,Pt(e),kt&&(Q=t+4100,Ui.indexOf(e)===Ui.length-1&&(kt=!1,we(`逛完小窝了，去喜欢的地方坐坐吧。`)))}}if(kt&&Q&&t>Q&&!C&&Ft(Ui[(Ui.indexOf(_)+1)%Ui.length],!0),$&&C&&C[w]){let t=C[w].point,n=Math.atan2(S[0]-t[0],S[1]-t[1]);m.value.reducedMotion||(D+=Math.atan2(Math.sin(n-D),Math.cos(n-D))*(1-Math.exp(-e*3.6))),O=x.stair===null?.34:.24,k=4.55}let n=$||_;if(Dt.hidden=!($||kt),!Dt.hidden){let e=($?`正在前往  `:`停留在  `)+n.name+(kt?`  ·  `+(Ui.indexOf(n)+1)+` / `+Ui.length:``);Dt.children[0].textContent!==e&&(Dt.children[0].textContent=e)}}function Lt(){let e=v||kt||$?_:Nt(),t=p.snapshot(),n=[e.id,t.id,!!$,kt,s.lampOn,s.dusk,x.level>=3].join(`/`);if(n===Ot)return;Ot=n;let r=p.active?[`end`]:$?[`stop`]:x.level>=3?[`lift`,`lab`]:e.actions;Tt.innerHTML=r.map(e=>`<button data-go="`+e+`">`+(e===`lamp`&&s.lampOn?`关灯`:e===`evening`&&s.dusk?`回到白天`:e===`end`?`结束动作`:e===`stop`?`停下`:e===`lift`?`电梯`:e.startsWith(`atlas:`)?Wi(e.slice(6)).name:Gi[e])+`</button>`).join(``);let i=St.querySelector(`#next-room`);i.textContent=kt?`结束导览`:`下一站`,i.title=kt?`结束导览`:Ui[(Ui.indexOf(e)+1)%Ui.length].name}function Rt(){let e=Nt();Mt(),C=null,T=null,P=null,ke(`想去哪里？`,``),d.panel.classList.add(`atlas`),d.panel.scrollTop=0,d.body.innerHTML=`<div class="atlas-lead"><span>沿木阶和花径逛一圈</span><button data-route="all">自动逛全屋 →</button></div>`+[`一层 · 日常`,`二层 · 创作与休息`,`屋顶 · 花园露台`,`室外 · 湖畔花园`].map((t,n)=>`<section><h2>`+t+`</h2><div class="rooms">`+Ui.filter((e,t)=>t<6?n===0:t<10?n===1:t<12?n===2:n===3).map(t=>`<button class="card-room" data-route="`+t.id+`"><span style="background-image:url(`+(`./library/stop-`+t.id+`.webp`)+`)"></span><b>`+t.name+`</b><small>`+(t.id===e.id?`当前区域`:t.story)+`</small></button>`).join(``)+`</div></section>`).join(``)+`<button class="to-lab" data-route="lab">沿花园步道走到 AI 实验室 ↗</button>`,d.body.querySelectorAll(`[data-route]`).forEach(e=>e.onclick=()=>{let t=e.dataset.route;d.panel.close(),t===`all`?(kt=!0,Ft(Ui[0],!0)):t===`lab`?x.level>=3?Ae(mt[ht(x.level)]?.id):ct():Ft(Wi(t))})}function zt(){Mt(),C=null,T=null,P=null,G.visible=!1}Dt.querySelector(`button`).onclick=zt;function Bt(){let e=s.toggleDusk();r.shadowMap.needsUpdate=!0,document.querySelector(`#sun-time`).textContent=e?`☀ 白天`:`☾ 黄昏`,we(e?`灯亮了，湖面染上了晚霞。`:`湖边又是晴朗的一天。`)}let Vt=document.querySelector(`#sun-time`);Vt.onclick=Bt,St.onclick=e=>{let t=e.target.closest(`button`);if(!t||d.panel.open)return;if(t.id===`all-rooms`){Rt();return}if(t.id===`next-room`){if(kt){zt();return}let e=$??(v?_:Nt());Ft(Ui[(Ui.indexOf(e)+1)%Ui.length]);return}let n=t.dataset.go;if(n===`stop`){zt();return}if(n===`evening`){Bt();return}if(n===`end`){zt(),p.stop();return}if(n===`lift`){je();return}if(n===`lab`){zt(),ct();return}if(n.startsWith(`atlas:`)){Ft(Wi(n.slice(6)));return}let r=s.hotspots.find(e=>e.id===n);r&&(Mt(),E===`first`&&at(),n===`feed`&&Math.hypot(S[0]+18.35,S[1]-18.48)<1.15?Me(r):(v=!1,B=performance.now(),O=n===`bed`?.61:.34,k=n===`bed`?4.2:4.45,D={sofa:.32,album:.74,tv:1.43,lamp:.5,bed:.33,mat:3.46,bench:2.85,dining:-2.48,swing:.47,"roof-seat":2.62,"patio-seat":3.45}[n]??_.yaw,Y(r)))},s.fits.start(()=>{r.shadowMap.needsUpdate=!0,B=performance.now()});let Ht=new URLSearchParams(location.search).get(`perf`)===`1`?Hi(t,m.value.quality,e=>Ft(Wi(e)),zt):null,Ut=performance.now(),Wt=!1;s.salon.load(()=>{r.shadowMap.needsUpdate=!0,B=performance.now(),document.body.dataset.loaded=s.salon.modern?`new`:`old`,Wt||=(document.body.dataset.ms=String(Math.round(performance.now()-Ut)),!0)});function Gt(){A||(Ht?.dispose(),St.onclick=null,clearTimeout(U),ie.removeEventListener(`click`,ct),ie.remove(),ae.remove(),d.panel.removeEventListener(`close`,st),H.dispose(),A=!0,cancelAnimationFrame(ee),clearTimeout(F),Je(),p.reset(),h.hidden=!0,d.toast.hidden=!0,t.removeEventListener(`pointerdown`,Ye),t.removeEventListener(`pointermove`,Xe),t.removeEventListener(`pointerup`,Ze),t.removeEventListener(`pointercancel`,Qe),t.removeEventListener(`wheel`,$e),t.removeEventListener(`contextmenu`,et),t.removeEventListener(`webglcontextlost`,nt),window.removeEventListener(`resize`,rt),document.removeEventListener(`visibilitychange`,it),d.cam.removeEventListener(`click`,at),document.querySelector(`#wave`).removeEventListener(`click`,gt),document.querySelector(`#settings`).removeEventListener(`click`,vt),document.removeEventListener(`keydown`,yt),document.querySelector(`#help`).removeEventListener(`click`,ot),document.querySelector(`#close-panel`).removeEventListener(`click`,lt),document.querySelector(`#dismiss-welcome`).removeEventListener(`click`,dt),d.act.removeEventListener(`click`,ut),d.hint.hidden=!0,f.dispose(),d.panel.open&&d.panel.close(),s.dispose(),c.dispose(),G.geometry.dispose(),G.material.dispose(),r.dispose(),r.forceContextLoss())}return{dispose:Gt,snapshot:()=>({salon:{ready:s.salon.ready,modern:s.salon.modern,seat:s.salon.seatY,triangles:r.info.render.triangles},lab:s.lab.snapshot(),labContent:H.snapshot(),presentation:{avatarScreen:Re,duvet:s.bed(),swing:s.swing(),garden:s.garden()},lastClick:Ge,position:[...S],level:x.level,stair:x.stair,height:Da(x),visualPosition:c.root.position.toArray(),mode:E,yaw:D,pitch:O,moving:!!C,path:C?.map(e=>({...e,point:[...e.point],height:Da(e)}))??[],rest:p.snapshot().kind===`sit`&&p.active,restBlend:p.snapshot().kind===`sit`?p.snapshot().blend:0,action:p.snapshot(),inputPointers:q.size,rendering:{targetFps:W,...m.value,...m.profile,width:t.width,height:t.height,frames:re,shadowUpdates:R,lastFrameMs:V},modalOpen:d.panel.open,content:f.snapshot(),nearestInteraction:te?.id??null,lampOn:s.lampOn,elapsed:N,resources:{geometries:r.info.memory.geometries,textures:r.info.memory.textures,calls:r.info.render.calls},lighting:s.lighting.snapshot(),doors:s.doors.snapshot(),windows:s.windows.map(e=>({...e})),world:s.stats,colliders:s.blocks.map(e=>({...e})),occluders:s.occluders.map(e=>({min:e.min.toArray(),max:e.max.toArray()})),navCells:l.cellCount,joints:c.joints(),camera:o.position.toArray(),targets:s.hotspots.map(e=>({id:e.id,at:e.at.toArray(),approach:e.approach,level:e.level,activity:e.activity})),viewport:{width:innerWidth,height:innerHeight},projection:e=>new z(...e).project(o).toArray()})}}export{so as startGame};