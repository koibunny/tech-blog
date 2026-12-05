import{$ as e,$n as t,A as n,An as r,B as i,Bn as a,C as o,Cn as s,D as c,Dn as l,E as u,En as d,F as f,Fn as p,G as m,Gn as h,H as g,Hn as _,I as v,In as y,J as b,Jn as x,K as S,Kn as C,Ln as w,M as T,N as E,Nn as D,O as ee,On as O,P as k,Q as A,Qn as j,R as M,Rn as N,S as te,Sn as ne,T as P,Tn as F,Tt as re,Un as I,V as L,Vn as R,W as z,Wn as ie,X as B,Xn as V,Y as ae,Yn as oe,Z as H,Zn as se,_ as ce,_n as U,_t as le,a as ue,an as de,at as W,b as G,bn as fe,bt as pe,c as K,cn as me,ct as he,d as ge,dt as _e,er as ve,et as ye,f as be,ft as xe,g as Se,gn as Ce,gt as we,h as Te,hn as Ee,ht as De,in as Oe,it as ke,j as Ae,jn as je,k as Me,kn as q,l as Ne,ln as Pe,lt as Fe,m as Ie,mt as J,n as Le,nn as Re,nr as Y,nt as X,o as ze,ot as Be,p as Ve,pt as He,q as Ue,qn as We,r as Ge,rn as Ke,rt as qe,s as Je,sn as Ye,st as Xe,tn as Ze,tr as Qe,tt as Z,un as $e,ut as et,v as tt,vn as nt,vt as rt,w as it,wn as at,wt as ot,x as st,y as ct,yn as lt,z as ut,zn as dt}from"./avatar-CwMSzSzG.js";import{a as ft,c as pt,d as mt,f as ht,g as gt,h as _t,i as vt,l as yt,m as bt,n as xt,o as St,p as Ct,r as wt,t as Tt,u as Et}from"./lab-panel-D4zCuXGY.js";function Dt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ot(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},$={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new e},alphaMap:{value:null},alphaMapTransform:{value:new e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new e}},envmap:{envMap:{value:null},envMapRotation:{value:new e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new e},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new e},alphaTest:{value:0},uvTransform:{value:new e}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new e},alphaMap:{value:null},alphaMapTransform:{value:new e},alphaTest:{value:0}}},kt={basic:{uniforms:t([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:t([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:t([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:t([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:t([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:t([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:t([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:t([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:t([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:t([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:t([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new e}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:t([$.common,$.displacementmap,{referencePosition:{value:new a},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:t([$.lights,$.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};kt.physical={uniforms:t([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new e},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new e},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new e},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new e},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new e},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new e}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var At={r:0,b:0,g:0},jt=new ye,Mt=new e;Mt.set(-1,0,0,0,1,0,0,0,1);function Nt(e,t,n,r,i,a){let o=new Ie(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new Je(1,1,1),new nt({name:`BackgroundCubeMaterial`,uniforms:h(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mt),l.material.toneMapped=Te.getTransfer(i.colorSpace)!==Ce,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new we(2,2),new nt({name:`BackgroundMaterial`,uniforms:h(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Te.getTransfer(i.colorSpace)!==Ce,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(At,se(e)),n.buffers.color.setClear(At.r,At.g,At.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:m,addToRenderList:g,dispose:v}}function Pt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ft(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function It(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Qe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Qe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Qe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Lt(t){let n=this,r=null,i=0,a=!1,o=!1,s=new De,c=new e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||i!==0||a;return a=t,i=e.length,n},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(e,t){r=d(e,t,0)},this.setState=function(e,n,s){let c=e.clippingPlanes,f=e.clipIntersection,p=e.clipShadows,m=t.get(e);if(!a||c===null||c.length===0||o&&!p)o?d(null):u();else{let e=o?0:i,t=e*4,a=m.clippingState||null;l.value=a,a=d(c,n,t,s);for(let e=0;e!==t;++e)a[e]=r[e];m.clippingState=a,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function d(e,t,r,i){let a=e===null?0:e.length,o=null;if(a!==0){if(o=l.value,i!==!0||o===null){let n=r+a*4,i=t.matrixWorldInverse;c.getNormalMatrix(i),(o===null||o.length<n)&&(o=new Float32Array(n));for(let t=0,n=r;t!==a;++t,n+=4)s.copy(e[t]).applyMatrix4(i,c),s.normal.toArray(o,n),o[n+3]=s.constant}l.value=o,l.needsUpdate=!0}return n.numPlanes=a,n.numIntersection=0,o}}var Rt=class extends I{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ct(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Je(5,5,5),i=new nt({name:`CubemapFromEquirect`,uniforms:h(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ue),new ce(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},zt=256,Bt=3,Vt=20,Ht=256,Ut=16,Wt=3,Gt=new a,Kt=new Ie,qt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ce(1,10,null),this._boxMesh=new Z(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Gt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Kt));let h=new ce(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=en(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$t(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zt,oe(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?zt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jt(e,!1,!1),n=Math.log2(e)-Bt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=en()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$t()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xt(),this._integrationMaterial=Zt());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ut);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Wt)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ht*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Jt(e,t,n){return new Rt(e,{minFilter:b,generateMipmaps:t,type:ut,colorSpace:B,depthBuffer:n})}function Yt(e,t,n){return new nt({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Xt(){return Yt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ht}u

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
	`)}function Zt(){return Yt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ut}},`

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
	`)}function Qt(){return Yt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vt}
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
	`)}function $t(){return Yt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function en(){return Yt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Rt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new qt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new qt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function nn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Y(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?q:O)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function an(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function on(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:x(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function sn(e,t,n){let r=new WeakMap,i=new R;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new te(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new dt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function cn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ln={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function un(e,t,n,r,i,a){let o=new I(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,d=new Ne;d.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new T([0,2,0,0,2,0],2));let f=new Ke({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Z(d,f),m=new xe(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new I(t,n,{type:ut,depthBuffer:!1,stencilBuffer:!1}),c=new I(t,n,{type:ut,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new u(t,n),a===!0&&(l.format=P,l.type=D)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},Te.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=ln[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var dn=new at,fn=new u(1,1),pn=new tt(1),mn=new te,hn=new st,gn=new ct,_n=[],vn=[],yn=new Float32Array(16),bn=new Float32Array(9),xn=new Float32Array(4);function Sn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_n[i];if(a===void 0&&(a=new Float32Array(i),_n[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tn(e,t){let n=vn[t];n===void 0&&(n=new Int32Array(t),vn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function En(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2fv(this.addr,t),wn(n,t)}}function On(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cn(n,t))return;e.uniform3fv(this.addr,t),wn(n,t)}}function kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4fv(this.addr,t),wn(n,t)}}function An(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wn(n,t)}else{if(Cn(n,r))return;xn.set(r),e.uniformMatrix2fv(this.addr,!1,xn),wn(n,r)}}function jn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wn(n,t)}else{if(Cn(n,r))return;bn.set(r),e.uniformMatrix3fv(this.addr,!1,bn),wn(n,r)}}function Mn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wn(n,t)}else{if(Cn(n,r))return;yn.set(r),e.uniformMatrix4fv(this.addr,!1,yn),wn(n,r)}}function Nn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Pn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2iv(this.addr,t),wn(n,t)}}function Fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cn(n,t))return;e.uniform3iv(this.addr,t),wn(n,t)}}function In(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4iv(this.addr,t),wn(n,t)}}function Ln(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Rn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2uiv(this.addr,t),wn(n,t)}}function zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cn(n,t))return;e.uniform3uiv(this.addr,t),wn(n,t)}}function Bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4uiv(this.addr,t),wn(n,t)}}function Vn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Hn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Vn(fn):dn,n.setTexture2D(t||a,i)}function Un(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hn,i)}function Wn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Vn(pn):gn,n.setTextureCube(t||a,i)}function Gn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mn,i)}function Kn(e){switch(e){case 5126:return En;case 35664:return Dn;case 35665:return On;case 35666:return kn;case 35674:return An;case 35675:return jn;case 35676:return Mn;case 5124:case 35670:return Nn;case 35667:case 35671:return Pn;case 35668:case 35672:return Fn;case 35669:case 35673:return In;case 5125:return Ln;case 36294:return Rn;case 36295:return zn;case 36296:return Bn;case 35678:case 36198:case 36298:case 36306:case 35682:return Hn;case 35679:case 36299:case 36307:return Un;case 35680:case 36300:case 36308:case 36293:return Wn;case 36289:case 36303:case 36311:case 36292:return Gn}}function qn(e,t){e.uniform1fv(this.addr,t)}function Jn(e,t){let n=Sn(t,this.size,2);e.uniform2fv(this.addr,n)}function Yn(e,t){let n=Sn(t,this.size,3);e.uniform3fv(this.addr,n)}function Xn(e,t){let n=Sn(t,this.size,4);e.uniform4fv(this.addr,n)}function Zn(e,t){let n=Sn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Qn(e,t){let n=Sn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function $n(e,t){let n=Sn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function er(e,t){e.uniform1iv(this.addr,t)}function tr(e,t){e.uniform2iv(this.addr,t)}function nr(e,t){e.uniform3iv(this.addr,t)}function rr(e,t){e.uniform4iv(this.addr,t)}function ir(e,t){e.uniform1uiv(this.addr,t)}function ar(e,t){e.uniform2uiv(this.addr,t)}function or(e,t){e.uniform3uiv(this.addr,t)}function sr(e,t){e.uniform4uiv(this.addr,t)}function cr(e,t,n){let r=this.cache,i=t.length,a=Tn(n,i);Cn(r,a)||(e.uniform1iv(this.addr,a),wn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Vn(fn):dn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function lr(e,t,n){let r=this.cache,i=t.length,a=Tn(n,i);Cn(r,a)||(e.uniform1iv(this.addr,a),wn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hn,a[e])}function ur(e,t,n){let r=this.cache,i=t.length,a=Tn(n,i);Cn(r,a)||(e.uniform1iv(this.addr,a),wn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Vn(pn):gn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dr(e,t,n){let r=this.cache,i=t.length,a=Tn(n,i);Cn(r,a)||(e.uniform1iv(this.addr,a),wn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mn,a[e])}function fr(e){switch(e){case 5126:return qn;case 35664:return Jn;case 35665:return Yn;case 35666:return Xn;case 35674:return Zn;case 35675:return Qn;case 35676:return $n;case 5124:case 35670:return er;case 35667:case 35671:return tr;case 35668:case 35672:return nr;case 35669:case 35673:return rr;case 5125:return ir;case 36294:return ar;case 36295:return or;case 36296:return sr;case 35678:case 36198:case 36298:case 36306:case 35682:return cr;case 35679:case 36299:case 36307:return lr;case 35680:case 36300:case 36308:case 36293:return ur;case 36289:case 36303:case 36311:case 36292:return dr}}var pr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kn(t.type)}},mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fr(t.type)}},hr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gr=/(\w+)(\])?(\[|\.)?/g;function _r(e,t){e.seq.push(t),e.map[t.id]=t}function vr(e,t,n){let r=e.name,i=r.length;for(gr.lastIndex=0;;){let a=gr.exec(r),o=gr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_r(n,l===void 0?new pr(s,e,t):new mr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hr(s),_r(n,e)),n=e}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function br(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xr=37297,Sr=0;function Cr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wr=new e;function Tr(e){Te._getMatrix(wr,Te.workingColorSpace,e);let t=`mat3( ${wr.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(e)){case H:return[t,`LinearTransferOETF`];case Ce:return[t,`sRGBTransferOETF`];default:return Qe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Er(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cr(e.getShaderSource(t),r)}return i}function Dr(e,t){let n=Tr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Or={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function kr(e,t){let n=Or[t];return n===void 0?(Qe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ar=new a;function jr(){return Te.getLuminanceCoefficients(Ar),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ar.x.toFixed(4)}, ${Ar.y.toFixed(4)}, ${Ar.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Mr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Fr).join(`
`)}function Nr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Pr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fr(e){return e!==``}function Ir(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rr=/^[ \t]*#include +<([\w\d./]+)>/gm;function zr(e){return e.replace(Rr,Br)}function Br(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return zr(n)}var Vr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hr(e){return e.replace(Vr,Ur)}function Ur(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Wr(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Gr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Kr(e){return Gr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var qr={302:`ENVMAP_MODE_REFRACTION`};function Jr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:qr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Yr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Xr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Yr[e.combine]||`ENVMAP_BLENDING_NONE`}function Zr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Kr(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Jr(n),d=Xr(n),f=Mr(n),p=Nr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fr).join(`
`),g.length>0&&(g+=`
`)):(h=[Wr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Fr).join(`
`),g=[Wr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:kr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,Dr(`linearToOutputTexel`,n.outputColorSpace),jr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Fr).join(`
`)),o=zr(o),o=Ir(o,n),o=Lr(o,n),s=zr(s),s=Ir(s,n),s=Lr(s,n),o=Hr(o),s=Hr(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=br(i,i.VERTEX_SHADER,v),S=br(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,S);else{let e=Er(i,b,`vertex`),n=Er(i,S,`fragment`);x(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Qe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(S),w=new yr(i,m),T=Pr(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,xr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var Qr=0,$r=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ei(e),t.set(e,n)),n}},ei=class{constructor(e){this.id=Qr++,this.code=e,this.usedTimes=0}};function ti(e){return e===1030||e===37490||e===36285}function ni(e,t,n,i,a,o){let s=new z,c=new $r,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(r,a,s,u,d,h){let g=u.fog,_=d.geometry,v=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?u.environment:null,y=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,b=t.get(r.envMap||v,y),x=p[r.type],S=i.precision;r.precision!==null&&(S=i.getMaxPrecision(r.precision),S!==r.precision&&Qe(`WebGLProgram.getParameters:`,r.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=kt[x];E=e.vertexShader,D=e.fragmentShader}else{E=r.vertexShader,D=r.fragmentShader;let e=c.getVertexShaderStage(r),t=c.getFragmentShaderStage(r);c.update(r,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=d.isInstancedMesh===!0,M=d.isBatchedMesh===!0,N=!!r.map,te=!!r.matcap,ne=!!b,P=ne&&b.isPMREMTexture===!0,F=!!r.aoMap,re=!!r.lightMap,I=!!r.bumpMap&&r.wireframe===!1,L=!!r.normalMap,R=!!r.displacementMap,z=!!r.emissiveMap,ie=!!r.metalnessMap,B=!!r.roughnessMap,V=r.anisotropy>0,ae=r.clearcoat>0,oe=r.diffuseRoughness>0,H=r.dispersion>0,se=r.retroreflectivity>0,ce=r.iridescence>0,U=r.sheen>0,le=r.transmission>0,ue=V&&!!r.anisotropyMap,de=ae&&!!r.clearcoatMap,W=ae&&!!r.clearcoatNormalMap,G=ae&&!!r.clearcoatRoughnessMap,fe=oe&&!!r.diffuseRoughnessMap,pe=ce&&!!r.iridescenceMap,K=ce&&!!r.iridescenceThicknessMap,me=U&&!!r.sheenColorMap,he=U&&!!r.sheenRoughnessMap,ge=!!r.specularMap,_e=!!r.specularColorMap,ve=!!r.specularIntensityMap,ye=le&&!!r.transmissionMap,be=le&&!!r.thicknessMap,xe=!!r.gradientMap,Se=!!r.alphaMap,Ce=r.alphaTest>0,we=!!r.alphaHash,Ee=!!r.extensions,De=0;r.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(De=e.toneMapping);let Oe=P?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ke={shaderID:x,shaderType:r.type,shaderName:r.name,vertexShader:E,fragmentShader:D,defines:r.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:r.isRawShaderMaterial===!0,glslVersion:r.glslVersion,precision:S,batching:M,batchingColor:M&&d._colorsTexture!==null,instancing:j,instancingColor:j&&d.instanceColor!==null,instancingMorph:j&&d.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!r.alphaToCoverage,map:N,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:P,envMapMaxLod:P?Oe.length-1:null,envMapSize:P?Oe[0].width:null,aoMap:F,lightMap:re,bumpMap:I,normalMap:L,displacementMap:R,emissiveMap:z,normalMapObjectSpace:L&&r.normalMapType===1,normalMapTangentSpace:L&&r.normalMapType===0,packedNormalMap:L&&r.normalMapType===0&&ti(r.normalMap.format),metalnessMap:ie,roughnessMap:B,anisotropy:V,anisotropyMap:ue,clearcoat:ae,clearcoatMap:de,clearcoatNormalMap:W,clearcoatRoughnessMap:G,diffuseRoughness:oe,diffuseRoughnessMap:fe,dispersion:H,retroreflection:se,iridescence:ce,iridescenceMap:pe,iridescenceThicknessMap:K,sheen:U,sheenColorMap:me,sheenRoughnessMap:he,specularMap:ge,specularColorMap:_e,specularIntensityMap:ve,transmission:le,transmissionMap:ye,thicknessMap:be,gradientMap:xe,opaque:r.transparent===!1&&r.blending===1&&r.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:r.combine,mapUv:N&&m(r.map.channel),aoMapUv:F&&m(r.aoMap.channel),lightMapUv:re&&m(r.lightMap.channel),bumpMapUv:I&&m(r.bumpMap.channel),normalMapUv:L&&m(r.normalMap.channel),displacementMapUv:R&&m(r.displacementMap.channel),emissiveMapUv:z&&m(r.emissiveMap.channel),metalnessMapUv:ie&&m(r.metalnessMap.channel),roughnessMapUv:B&&m(r.roughnessMap.channel),anisotropyMapUv:ue&&m(r.anisotropyMap.channel),clearcoatMapUv:de&&m(r.clearcoatMap.channel),clearcoatNormalMapUv:W&&m(r.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(r.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&m(r.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&m(r.iridescenceMap.channel),iridescenceThicknessMapUv:K&&m(r.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(r.sheenColorMap.channel),sheenRoughnessMapUv:he&&m(r.sheenRoughnessMap.channel),specularMapUv:ge&&m(r.specularMap.channel),specularColorMapUv:_e&&m(r.specularColorMap.channel),specularIntensityMapUv:ve&&m(r.specularIntensityMap.channel),transmissionMapUv:ye&&m(r.transmissionMap.channel),thicknessMapUv:be&&m(r.thicknessMap.channel),alphaMapUv:Se&&m(r.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(L||V),vertexNormals:!!_.attributes.normal,vertexColors:r.vertexColors,vertexAlphas:r.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!_.attributes.uv&&(N||Se),fog:!!g,useFog:r.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:r.wireframe===!1&&(r.flatShading===!0||_.attributes.normal===void 0&&L===!1&&(r.isMeshLambertMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isMeshPhysicalMaterial)),sizeAttenuation:r.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:A,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:r.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,decodeVideoTexture:N&&r.map.isVideoTexture===!0&&Te.getTransfer(r.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&r.emissiveMap.isVideoTexture===!0&&Te.getTransfer(r.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:r.premultipliedAlpha,doubleSided:r.side===2,flipSided:r.side===1,useDepthPacking:r.depthPacking>=0,depthPacking:r.depthPacking||0,index0AttributeName:r.index0AttributeName,extensionClipCullDistance:Ee&&r.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ee&&r.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:r.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=kt[t];n=r.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new Zr(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function ri(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ii(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ai(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ii),r.length>1&&r.sort(t||ai),i.length>1&&i.sort(t||ai)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function si(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new oi,e.set(t,[i])):n>=r.length?(i=new oi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ci(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new a,color:new Ie};break;case`SpotLight`:n={position:new a,direction:new a,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new a,color:new Ie,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new a,skyColor:new Ie,groundColor:new Ie};break;case`RectAreaLight`:n={color:new Ie,position:new a,halfWidth:new a,halfHeight:new a}}return e[t.id]=n,n}}}function li(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ui=0;function di(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fi(e){let t=new ci,n=li(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new a);let i=new a,o=new ye,s=new ye;function c(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(di);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ui++)}function l(e,t){let n=0,a=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[a];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),a++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),s.identity(),o.copy(p.matrixWorld),o.premultiply(f),s.extractRotation(o),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:c,setupView:l,state:r}}function pi(e){let t=new fi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function mi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pi(e),t.set(n,[a])):r>=i.length?(a=new pi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var hi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gi=`uniform sampler2D shadow_pass;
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
}`,_i=[new a(1,0,0),new a(-1,0,0),new a(0,1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1)],vi=[new a(0,-1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1),new a(0,-1,0),new a(0,-1,0)],yi=new ye,bi=new a,xi=new a;function Si(e,t,n){let r=new f,i=new dt,a=new dt,o=new R,s=new qe,c=new ke,l={},d=n.maxTextureSize,m={0:1,1:0,2:2},h=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:hi,fragmentShader:gi}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new Ne;_.setAttribute(`position`,new K(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Z(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(Qe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){Qe(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){Qe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new I(i.x,i.y,{format:Ze,type:ut,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new u(i.x,i.y,E),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=it,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=he,f.map.depthTexture.magFilter=he}else l.isPointLight?(f.map=new Rt(i.x),f.map.depthTexture=new tt(i.x,p)):(f.map=new I(i.x,i.y),f.map.depthTexture=new u(i.x,i.y,p)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=it,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=Ue,f.map.depthTexture.magFilter=Ue):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=he,f.map.depthTexture.magFilter=he);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&4294967294?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bi.setFromMatrixPosition(l.matrixWorld),e.position.copy(bi),xi.copy(e.position),xi.add(_i[t]),e.up.copy(vi[t]),e.lookAt(xi),e.updateMatrixWorld(),n.makeTranslation(-bi.x,-bi.y,-bi.z),yi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(yi,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=f.getFrustum(t),C(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&x(f,s),f.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(c,l,f)};function x(n,r){let a=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new I(i.x,i.y,{format:Ze,type:ut}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ci(e,t){function n(){let t=!1,n=new R,r=null,i=new R(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Pe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,S=null,C=null,w=null,T=new Ie(0,0,0),E=0,D=!1,ee=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),N=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),N=te>=1);let P=null,F={},re=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new R().fromArray(re),z=new R().fromArray(I);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),V(e.DEPTH_TEST),o.setFunc(3),de(!1),W(1),V(e.CULL_FACE),le(0);function V(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ae(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function H(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let U={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ae(e.BLEND),g=!1);else if(g===!1&&(V(e.BLEND),g=!0),t!==5){if(t!==_||u!==D){if((v!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:x(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:x(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:x(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:x(`WebGLState: Invalid blending: `,t)}y=null,b=null,C=null,w=null,T.set(0,0,0),E=0,_=t,D=u}}else a||=n,o||=r,s||=i,(n!==v||a!==S)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,S=a),(r!==y||i!==b||o!==C||s!==w)&&(e.blendFuncSeparate(U[r],U[i],U[o],U[s]),y=r,b=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),_=t,D=!1}function ue(t,n){t.side===2?ae(e.CULL_FACE):V(e.CULL_FACE);let r=t.side===1;n&&(r=!r),de(r),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function de(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function W(t){t===0?ae(e.CULL_FACE):(V(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function G(t){t!==k&&(N&&e.lineWidth(t),k=t)}function fe(t,n,r){t?(V(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ae(e.POLYGON_OFFSET_FILL)}function pe(t){t?V(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function K(t){t===void 0&&(t=e.TEXTURE0+M-1),P!==t&&(e.activeTexture(t),P=t)}function me(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+M-1:P);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)}function he(){let t=F[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ge(){try{e.compressedTexImage2D(...arguments)}catch(e){x(`WebGLState:`,e)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(e){x(`WebGLState:`,e)}}function ve(){try{e.texSubImage2D(...arguments)}catch(e){x(`WebGLState:`,e)}}function ye(){try{e.texSubImage3D(...arguments)}catch(e){x(`WebGLState:`,e)}}function be(){try{e.compressedTexSubImage2D(...arguments)}catch(e){x(`WebGLState:`,e)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){x(`WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){x(`WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){x(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){x(`WebGLState:`,e)}}function Te(){try{e.texImage3D(...arguments)}catch(e){x(`WebGLState:`,e)}}function Ee(t){return d[t]===void 0?e.getParameter(t):d[t]}function De(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Oe(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))}function ke(t){z.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),z.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function je(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,F={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,S=null,C=null,w=null,T=new Ie(0,0,0),E=0,D=!1,ee=null,O=null,k=null,A=null,j=null,L.set(0,0,e.canvas.width,e.canvas.height),z.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:V,disable:ae,bindFramebuffer:oe,drawBuffers:H,useProgram:se,setBlending:le,setMaterial:ue,setFlipSided:de,setCullFace:W,setLineWidth:G,setPolygonOffset:fe,setScissorTest:pe,activeTexture:K,bindTexture:me,unbindTexture:he,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:we,texImage3D:Te,pixelStorei:De,getParameter:Ee,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:ve,texSubImage3D:ye,compressedTexSubImage2D:be,compressedTexSubImage3D:xe,scissor:Oe,viewport:ke,reset:Me}}function wi(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):We(`canvas`)}function v(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Qe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Qe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Qe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Qe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?H:Te.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Qe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function O(e){A(e.target)}function k(e){j(e.target)}function A(e){e.removeEventListener(`dispose`,O),ee(e),N(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function j(e){e.removeEventListener(`dispose`,k),ee(e),ne(e)}function M(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):A(t))}m.clear(),d.clear()}function N(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&A(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function re(){F=0}function I(){return F}function L(e){F=e}function R(){let e=F;return e>=i.maxTextures&&Qe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e}function z(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Qe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Qe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function B(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function oe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[me]:e.REPEAT,[Ve]:e.CLAMP_TO_EDGE,[Xe]:e.MIRRORED_REPEAT},U={[he]:e.NEAREST,[et]:e.NEAREST_MIPMAP_NEAREST,[Fe]:e.NEAREST_MIPMAP_LINEAR,[Ue]:e.LINEAR,[ae]:e.LINEAR_MIPMAP_NEAREST,[b]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Qe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,U[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,U[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),D(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=z(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function W(e,t,n){return Math.floor(Math.floor(e/n)/t)}function G(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=W(n.start,r.width,4),c=W(t.start,r.width,4);n.start<=i+1&&a===c&&W(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Te.getPrimaries(Te.workingColorSpace),r=o.colorSpace===``?null:Te.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Oe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=w(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,b=f.__version===void 0||l===!0,x=u.dataReady,C=E(o,t);if(o.isDepthTexture)m=T(o.format===P,o.type),b&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&b&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(b&&n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height),x&&G(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(x){if(o.layerUpdates.size>0){let t=V(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&b&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,t.width,t.height,t.depth),x){if(o.layerUpdates.size>0){let i=V(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(b&&n.texStorage3D(e.TEXTURE_3D,C,m,t.width,t.height,t.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(b){if(_)n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<C;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&b){let t=ke(g[0]);n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(b){let r=ke(t);n.texStorage2D(e.TEXTURE_2D,C,m,r.width,r.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&S(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Te.getPrimaries(Te.workingColorSpace),r=o.colorSpace===``?null:Te.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Oe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),b=w(o.internalFormat,g,_,o.normalized,o.colorSpace),x=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,D=l.dataReady,ee=E(o,h);ue(e.TEXTURE_CUBE_MAP,o);let O;if(o.isDepthTexture){if(b=T(o.format===P,o.type),C){if(x)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,b,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,h.width,h.height,0,g,_,null)}}else if(f){x&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ee,b,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?x?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,g,_,i.data):g===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,x&&C){O.length>0&&ee++;let t=ke(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ee,b,t.width,t.height)}for(let t=0;t<6;t++)if(p){x?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;x?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,i.width,i.height,0,g,_,i.data)}}else{x?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];x?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function K(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=w(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,i){let a=r.get(t);n!==void 0&&K(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)}function be(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,k),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=w(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)K(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else K(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),K(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)K(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else K(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)}function xe(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let Se=[];function Ce(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function we(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Te.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Qe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):x(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=re,this.getTextureUnits=I,this.setTextureUnits=L,this.setTexture2D=ie,this.setTexture2DArray=B,this.setTexture3D=oe,this.setTextureCube=se,this.rebindTextures=ye,this.setupRenderTarget=be,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Ee,this.dispose=M}function Ti(e,t){function n(n,r=``){let i,a=Te.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ei=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Di=`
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

}`,Oi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ae(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:Ei,fragmentShader:Di,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ki=class extends n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Oi,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new dt,T=null,E=null,ee=new J;ee.viewport=new R;let O=new J;O.viewport=new R;let k=[ee,O],A=new ue,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new ie,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new ie,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new ie,S[e]=t),t.getHandSpace()};function N(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}j=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),m=null,f=null,d=null,r=null,x=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?m:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?P:it,a=y.stencil?D:p);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new I(f.textureWidth,f.textureHeight,{format:ot,type:je,depthTexture:new u(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new I(m.framebufferWidth,m.framebufferHeight,{format:ot,type:je,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=O.near=ee.near=t,A.far=O.far=ee.far=n,(j!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,ee.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;F(A,i);for(let e=0;e<a.length;e++)F(a[e],i);A.projectionMatrix.copy(ee.projectionMatrix),A.projectionMatrixInverse.copy(ee.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),re(e,A,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||m!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let L=null;function z(t,i){if(l=i.getViewerPose(c||a),h=i,l!==null){let t=l.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=k[n];o===void 0&&(o=new J,o.layers.enable(n),o.viewport=new R,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ae,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let B=new Dt;B.setAnimationLoop(z),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},Ai=new ye,ji=new e;ji.set(-1,0,0,0,1,0,0,0,1);function Mi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,se(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ai.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ji),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ni(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Qe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Qe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Pi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Ii(){return Fi===null&&(Fi=new o(Pi,16,16,Ze,ut),Fi.name=`DFG_LUT`,Fi.minFilter=Ue,Fi.magFilter=Ue,Fi.wrapS=Ve,Fi.wrapT=Ve,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Li=class{constructor(e={}){let{canvas:t=C(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:h=je}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=o;let S=h,T=new Set([re,Re,Ye]),E=new Set([je,p,N,D,y,w]),ee=new Uint32Array(4),O=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},A=null,M=null,te=[],ne=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,L=!1,z=null,ie=null,B=null,V=null;this._outputColorSpace=Ee;let ae=0,oe=0,H=null,se=-1,ce=null,U=new R,le=new R,ue=null,de=new Ie(0),W=0,G=t.width,fe=t.height,pe=1,K=null,me=null,he=new R(0,0,G,fe),ge=new R(0,0,G,fe),_e=!1,be=new f,xe=new v,Se=!1,Ce=!1,we=new ye,De=new a,Oe=new R,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Me(){return H===null?pe:1}let q=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,J,Le,Y,X,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Xe,Ze,Z,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),q===null){let t=`webgl2`;if(q=Ne(t,e),q===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),x(`WebGLRenderer: `+e.message),e}function rt(){Pe=new nn(q),Pe.init(),et=new Ti(q,Pe),Fe=new It(q,Pe,e,et),J=new Ci(q,Pe),Fe.reversedDepthBuffer&&m&&J.buffers.depth.setReversed(!0),ie=q.createFramebuffer(),B=q.createFramebuffer(),V=q.createFramebuffer(),Le=new on(q),Y=new ri,X=new wi(q,Pe,J,Y,Fe,et,Le),ze=new tn(F),Be=new Ot(q),tt=new Pt(q,Be),Ve=new rn(q,Be,Le,tt),He=new cn(q,Ve,Be,tt,Le),Ze=new sn(q,Fe,X),qe=new Lt(Y),Ue=new ni(F,ze,Pe,Fe,tt,qe),We=new Mi(F,Y),Ge=new si,Ke=new mi(Pe),Xe=new Nt(F,ze,J,He,g,c),Je=new Si(F,He,Fe),nt=new Ni(q,Le,Fe,J),Z=new Ft(q,Pe,Le),$e=new an(q,Pe,Le),Le.programs=Ue.programs,F.capabilities=Fe,F.extensions=Pe,F.properties=Y,F.renderLists=Ge,F.shadowMap=Je,F.state=J,F.info=Le}S!==1009&&(P=new un(S,t.width,t.height,s,r,i));let it=new ki(F,q);this.xr=it,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(G,fe,!1))},this.getSize=function(e){return e.set(G,fe)},this.setSize=function(e,n,r=!0){it.isPresenting?Qe(`WebGLRenderer: Can't change size while VR device is presenting.`):(G=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(G*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){G=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)x(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Qe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(U)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),J.viewport(U.copy(he).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),J.scissor(le.copy(ge).multiplyScalar(Me()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){J.setScissorTest(_e=e)},this.setOpaqueSort=function(e){K=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(H!==null){let t=H.texture.format;e=T.has(t)}if(e){let e=H.texture.type,t=E.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,q.clearBufferuiv(q.COLOR,0,ee)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,q.clearBufferiv(q.COLOR,0,O))}else r|=q.COLOR_BUFFER_BIT}t&&(r|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&q.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),z=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Xe.dispose(),Ge.dispose(),Ke.dispose(),X.dispose(),Y.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),tt.dispose(),nt.dispose(),Ue.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,ht),it.removeEventListener(`sessionend`,gt),_t.stop()};function at(e){e.preventDefault(),j(`WebGLRenderer: Context Lost.`),L=!0}function ot(){j(`WebGLRenderer: Context Restored.`),L=!1;let e=Le.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;rt(),Le.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function st(e){x(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){dt(e),Y.remove(e)}function dt(e){let t=Y.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=$(e,t,n,r,i);J.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Z;if(c!==null&&(h=Be.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(J.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(q.LINES)):g.setMode(q.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),J.setLineWidth(e*Me()),i.isLineSegments?g.setMode(q.LINES):i.isLineLoop?g.setMode(q.LINE_LOOP):g.setMode(q.LINE_STRIP)}else i.isPoints?g.setMode(q.POINTS):i.isSprite&&g.setMode(q.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=Y.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(q,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){z!==null&&e.isNodeMaterial&&z.setObject(r,e),Se===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),z!==null&&z.renderStart(e,t,n),M=Ke.get(n),M.init(t),ne.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Ce=this.localClippingEnabled,Se=qe.init(this.clippingPlanes,Ce),Se===!0&&qe.setGlobalState(this.clippingPlanes,t),z!==null&&Je.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),M=ne.pop(),z!==null&&z.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Y.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Dt;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,it.setAnimationLoop(e),e===null?_t.stop():_t.start()},it.addEventListener(`sessionstart`,ht),it.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){x(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;z!==null&&z.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=P!==null&&(H===null||n)&&P.begin(F,H);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,H),M=Ke.get(e,ne.length),M.init(t),M.state.textureUnits=X.getTextureUnits(),ne.push(M),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,_,t.reversedDepth),Ce=this.localClippingEnabled,Se=qe.init(this.clippingPlanes,Ce),A=Ge.get(e,te.length),A.init(),te.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,F.sortObjects)}vt(e,t,0,F.sortObjects),A.finish(),z!==null&&z.updateLights(M.state.lightsArray),F.sortObjects===!0&&A.sort(K,me),Ae=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ae&&Xe.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&qe.beginShadows();let i=M.state.shadowsArray;if(Je.render(i,e,t),Se===!0&&qe.endShadows(),(r&&P.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}Ae&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(A,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ae&&Xe.render(e),yt(A,e,t)}H!==null&&oe===0&&(X.updateMultisampleRenderTarget(H),X.updateRenderTargetMipmap(H)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),tt.resetDefaultState(),se=-1,ce=null,ne.pop(),ne.length>0?(M=ne[ne.length-1],X.setTextureUnits(M.state.textureUnits),Se===!0&&qe.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,te.pop(),A=te.length>0?te[te.length-1]:null,z!==null&&z.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=He.update(e),a=e.material;a.visible&&A.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&A.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Se===!0&&qe.setGlobalState(F.clippingPlanes,n),r&&J.viewport(U.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new I(1,1,{generateMipmaps:!0,type:e?ut:je,minFilter:b,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||U;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(de),W=F.getClearAlpha(),W<1&&F.setClearColor(16777215,.5),F.clear(),Ae&&Xe.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Se===!0&&qe.setGlobalState(F.clippingPlanes,r),xt(e,n,r),X.updateMultisampleRenderTarget(a),X.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(X.updateMultisampleRenderTarget(a),X.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(de,W),d!==void 0&&(r.viewport=d),F.toneMapping=u}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){z!==null&&i.isNodeMaterial&&z.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=ke);let r=Y.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Q(e,s),d}else s.uniforms=Ue.getUniforms(e),z!==null&&e.isNodeMaterial&&z.build(e,n,s),e.onBeforeCompile(s,F),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Q(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=Y.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Q(e,t){let n=Y.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function $(e,t,n,r,i){t.isScene!==!0&&(t=ke),X.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=H===null?F.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Te.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Y.get(r),y=M.state.lights;if(Se===!0&&(Ce===!0||e!==ce)){let t=e===ce&&r.id===se;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),z&&r.isNodeMaterial&&z.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(J.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){J.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(q,`projectionMatrix`,e.projectionMatrix),E.setValue(q,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(q,De.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&E.setValue(q,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(q,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(q,`sunShadowMap`,y.state.sunShadowMap,X),y.state.directionalShadowMap.length>0&&E.setValue(q,`directionalShadowMap`,y.state.directionalShadowMap,X),y.state.spotShadowMap.length>0&&E.setValue(q,`spotShadowMap`,y.state.spotShadowMap,X),y.state.pointShadowMap.length>0&&E.setValue(q,`pointShadowMap`,y.state.pointShadowMap,X)),i.isSkinnedMesh){E.setOptional(q,i,`bindMatrix`),E.setOptional(q,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(q,`boneTexture`,e.boneTexture,X))}i.isBatchedMesh&&(E.setOptional(q,i,`batchingTexture`),E.setValue(q,`batchingTexture`,i._matricesTexture,X),E.setOptional(q,i,`batchingIdTexture`),E.setValue(q,`batchingIdTexture`,i._indirectTexture,X),E.setOptional(q,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(q,`batchingColorTexture`,i._colorsTexture,X));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(q,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Ii()),w){if(E.setValue(q,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&kt(D,T),a&&r.fog===!0&&We.refreshFogUniforms(D,a),We.refreshMaterialUniforms(D,r,pe,fe,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=k,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}yr.upload(q,Et(v),D,X)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yr.upload(q,Et(v),D,X),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(q,`center`,i.center),E.setValue(q,`modelViewMatrix`,i.modelViewMatrix),E.setValue(q,`normalMatrix`,i.normalMatrix),E.setValue(q,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(e,t,n){let r=Y.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Y.get(e.texture).__webglTexture=t,Y.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Y.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){H=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=Y.get(e);if(o.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(q.FRAMEBUFFER,o.__webglFramebuffer),U.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,J.viewport(U),J.scissor(le),J.setScissorTest(ue),se=-1;return}if(o.__webglFramebuffer===void 0)X.setupRenderTarget(e);else if(o.__hasExternalTextures)X.rebindTextures(e,Y.get(e.texture).__webglTexture,Y.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Y.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);X.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Y.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&X.useMultisampledRTT(e)===!1?Y.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,U.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else U.copy(he).multiplyScalar(pe).floor(),le.copy(ge).multiplyScalar(pe).floor(),ue=_e;if(n!==0&&(r=ie),J.bindFramebuffer(q.FRAMEBUFFER,r)&&J.drawBuffers(e,r),J.viewport(U),J.scissor(le),J.setScissorTest(ue),i){let r=Y.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Y.get(e.textures[t]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Y.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,t.__webglTexture,n)}se=-1};function jt(e){let t=Y.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){x(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){J.bindFramebuffer(q.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){x(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){x(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&q.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=H===null?null:Y.get(H).__webglFramebuffer;J.bindFramebuffer(q.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){J.bindFramebuffer(q.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.bufferData(q.PIXEL_PACK_BUFFER,a.byteLength,q.STREAM_READ),q.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let p=H===null?null:Y.get(H).__webglFramebuffer;J.bindFramebuffer(q.FRAMEBUFFER,p);let m=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await ve(q,m,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,a),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(f),q.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;X.setTexture2D(e,0),q.copyTexSubImage2D(q.TEXTURE_2D,n,0,0,o,s,i,a),J.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(X.setTexture3D(t,0),v=q.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(X.setTexture2DArray(t,0),v=q.TEXTURE_2D_ARRAY):(X.setTexture2D(t,0),v=q.TEXTURE_2D),J.activeTexture(q.TEXTURE0),J.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,t.flipY),J.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),J.pixelStorei(q.UNPACK_ALIGNMENT,t.unpackAlignment);let y=J.getParameter(q.UNPACK_ROW_LENGTH),b=J.getParameter(q.UNPACK_IMAGE_HEIGHT),x=J.getParameter(q.UNPACK_SKIP_PIXELS),S=J.getParameter(q.UNPACK_SKIP_ROWS),C=J.getParameter(q.UNPACK_SKIP_IMAGES);J.pixelStorei(q.UNPACK_ROW_LENGTH,h.width),J.pixelStorei(q.UNPACK_IMAGE_HEIGHT,h.height),J.pixelStorei(q.UNPACK_SKIP_PIXELS,l),J.pixelStorei(q.UNPACK_SKIP_ROWS,u),J.pixelStorei(q.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Y.get(e),r=Y.get(t),h=Y.get(n.__renderTarget),g=Y.get(r.__renderTarget);J.bindFramebuffer(q.READ_FRAMEBUFFER,h.__webglFramebuffer),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Y.get(e).__webglTexture,i,d+n),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Y.get(t).__webglTexture,a,m+n)),q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.DEPTH_BUFFER_BIT,q.NEAREST);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Y.has(e)){let n=Y.get(e),r=Y.get(t);J.bindFramebuffer(q.READ_FRAMEBUFFER,B),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,V);for(let e=0;e<c;e++)w?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,n.__webglTexture,i),T?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,r.__webglTexture,a),i===0?T?q.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):q.copyTexSubImage2D(v,a,f,p,l,u,o,s):q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.COLOR_BUFFER_BIT,q.NEAREST);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?q.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h);J.pixelStorei(q.UNPACK_ROW_LENGTH,y),J.pixelStorei(q.UNPACK_IMAGE_HEIGHT,b),J.pixelStorei(q.UNPACK_SKIP_PIXELS,x),J.pixelStorei(q.UNPACK_SKIP_ROWS,S),J.pixelStorei(q.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&q.generateMipmap(v),J.unbindTexture()},this.initRenderTarget=function(e){Y.get(e).__webglFramebuffer===void 0&&X.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?X.setTextureCube(e,0):e.isData3DTexture?X.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?X.setTexture2DArray(e,0):X.setTexture2D(e,0),J.unbindTexture()},this.resetState=function(){ae=0,oe=0,H=null,J.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(e),t.unpackColorSpace=Te._getUnpackColorSpace()}},Ri=73051;function zi(){Ri=73051}function Bi(){return Ri=Math.imul(Ri,1664525)+1013904223>>>0,Ri/4294967296}function Vi(e,t){let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);r.imageSmoothingEnabled=!1,t(r);let i=new ge(n);return i.colorSpace=Ee,i.magFilter=he,i.minFilter=et,i.wrapS=i.wrapT=me,i}function Hi(){let e={wood:[`#c29b70`,`#dfbb8d`,`#e9caa0`,`#c5a077`,`#edd4ae`],floor:[`#d5ad7d`,`#e2bf92`,`#d9b486`,`#ebcea5`,`#c69d70`],grass:[`#6fab54`,`#78b65a`,`#83be63`,`#6ca34c`,`#8cc16a`],stone:[`#c8c2b2`,`#d8d3c4`,`#e7dfcd`,`#bcb9ab`,`#a6a89e`],plaster:[`#f1e8d6`,`#f7efdf`,`#e7dfcf`,`#eee5d3`,`#fbf6eb`],roof:[`#536681`,`#687d94`,`#798da3`,`#475971`,`#8a9bad`],leaf:[`#d7e4c2`,`#ebf1de`,`#f5f8eb`,`#c1d3a9`,`#fffdf1`],water:[`#069dd8`,`#08b2ed`,`#05bee9`,`#58d9f2`,`#e3fbff`],bark:[`#b08d69`,`#b28c66`,`#ba9773`,`#a67d58`,`#c3a27b`],rug:[`#e6e1c5`,`#faf1da`,`#a3bfc2`,`#6b9cae`,`#c5a66f`],fabric:[`#ecebdc`,`#faf7e6`,`#e8e6d6`,`#dedfce`,`#fffdee`]},t={};for(let n of Object.keys(e))t[n]=Vi(64,t=>{let r=e[n];if(t.fillStyle=r[1],t.fillRect(0,0,64,64),n===`floor`){let e=[`#dfbb8b`,`#e7c69a`,`#dbb786`,`#e4c193`];for(let n=0;n<64;n+=16){t.fillStyle=e[n/16],t.fillRect(0,n,64,16),t.fillStyle=`#c49f74`,t.fillRect(0,n+15,64,1),t.fillRect(n%32==0?19:45,n,1,16),t.fillStyle=`#f0d7af`,t.fillRect(1,n+1,62,1);for(let e=0;e<5;e++)t.fillStyle=e%2?`#d7b182`:`#e7c699`,t.fillRect(Math.floor(Bi()*48),n+4+Math.floor(Bi()*7),10+Math.floor(Bi()*10),1)}}else if(n===`wood`||n===`bark`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=0;e<16;e++)t.fillStyle=e%3?r[2]:r[0],t.fillRect(Math.floor(Bi()*44),Math.floor(Bi()*64),12+Math.floor(Bi()*18),1);t.fillStyle=r[3],t.fillRect(0,63,64,1)}else if(n===`rug`){t.fillStyle=r[1],t.fillRect(0,0,64,64),t.strokeStyle=r[3],t.lineWidth=3,t.strokeRect(3.5,3.5,57,57),t.strokeStyle=r[4],t.lineWidth=1,t.strokeRect(7.5,7.5,49,49);for(let e=12;e<60;e+=10)for(let n=12;n<60;n+=10)t.fillStyle=(n+e)%20?r[2]:r[4],t.fillRect(n-1,e-2,3,5),t.fillRect(n-2,e-1,5,3);t.fillStyle=r[3],t.fillRect(25,30,14,4),t.fillRect(30,25,4,14)}else if(n===`fabric`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=3;e<64;e+=4)t.fillStyle=r[e%3],t.fillRect(0,e,64,1)}else if(n===`grass`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=0;e<38;e++){let n=Math.floor(Bi()*62),i=Math.floor(Bi()*60);t.fillStyle=r[e%4],t.fillRect(n,i,1,2),e%3==0&&t.fillRect(n+1,i-1,1,2)}}else if(n===`leaf`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=0;e<24;e++)t.fillStyle=r[e%5],t.fillRect(Math.floor(Bi()*29)*2,Math.floor(Bi()*30)*2,4,2)}else if(n===`water`){t.fillStyle=r[1],t.fillRect(0,0,64,64);for(let e=0;e<18;e++)t.fillStyle=e%4==0?`#daf7f6`:r[3],t.fillRect(Math.floor(Bi()*26)*2,Math.floor(Bi()*32)*2,4+Math.floor(Bi()*5)*2,1)}else if(n===`plaster`){t.fillStyle=`#f4e8ce`,t.fillRect(0,0,64,64);for(let e=0;e<100;e++)t.fillStyle=e%2?`#eee0c3`:`#f8eed9`,t.fillRect(Math.floor(Bi()*64),Math.floor(Bi()*64),2,1)}else{for(let e=0;e<450;e++){let e=Math.floor(Bi()*32)*2,n=Math.floor(Bi()*32)*2;t.fillStyle=r[Math.floor(Bi()*r.length)],t.fillRect(e,n,2+Math.floor(Bi()*3)*2,2+Math.floor(Bi()*2)*2)}if(n===`roof`)for(let e=0;e<64;e+=16){t.fillStyle=r[3],t.fillRect(0,e+14,64,2);for(let n=e%32==0?0:-8;n<64;n+=16)t.fillStyle=r[4],t.fillRect(n+1,e+2,12,2),t.fillStyle=r[3],t.fillRect(n+14,e,2,14)}if(n===`stone`){t.fillStyle=r[4];for(let e=0;e<64;e+=32)t.fillRect(0,e,64,2),t.fillRect(e===0?20:45,e,2,32)}}});return t}var Ui=[{x:-18.5,z:22.3,rx:4.6,rz:4},{x:-18.3,z:17,rx:2.4,rz:3.3}],Wi={x0:-21.4,x1:-15.2,z:18.5,width:2.5,rise:.7},Gi=[[-8,20.8],[-7,18.4],[-4,16.7],[.5,16.3],[5,16.2],[9,17.1],[13,18.7],[15,21.2],[14.8,24.1],[12,26.6],[7,27.5],[1,27.7],[-4,26.9],[-7,24.5]],Ki=[[-6.1,20.3],[-5.2,19.2],[-3.5,18.2],[-1.3,17.8],[1,17.9],[3.7,17.1],[5.5,17.4],[6,19.3],[7.4,20.2],[8.9,19.9],[10,18.9],[10.7,18.8],[11.3,19.7],[12.5,19.9],[13.5,21.2],[12.8,22.1],[11.6,22.8],[11.9,23.8],[11.3,24.7],[9.2,25.9],[7.4,25.7],[5.7,26.4],[3.7,26.2],[2.8,25.6],[1.3,25],[.1,25.2],[-1,25.9],[-3,25.8],[-4,24.7],[-5.6,24.3],[-5.1,23.3],[-4.8,22.4],[-5.8,21.6]],qi=[{id:`north-fern-rock`,x:7.9,z:19.2,rx:2.1,rz:1.2},{id:`west-meadow`,x:-5.6,z:22.4,rx:.8,rz:1.55},{id:`east-shrub`,x:12.5,z:23.2,rx:.9,rz:1.35},{id:`south-daisy`,x:1.2,z:26.05,rx:2.1,rz:.82}],Ji=[{x:-4.9,z:18.8},{x:10.8,z:19.4},{x:11.1,z:25},{x:-3.8,z:24.3}];function Yi(e,t,n=0){return Ui.some(r=>((e-r.x)/(r.rx+n))**2+((t-r.z)/(r.rz+n))**2<1)}function Xi(e,t){let n=Wi;return e>=n.x0&&e<=n.x1&&Math.abs(t-n.z)<n.width/2?.04+Math.sin((e-n.x0)/(n.x1-n.x0)*Math.PI)*n.rise:.04}function Zi(e,t){let n=!1;for(let r=0,i=Gi.length-1;r<Gi.length;i=r++){let a=Gi[r],o=Gi[i];a[1]>t!=o[1]>t&&e<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}function Qi(e,t){let n=!1;for(let r=0,i=Ki.length-1;r<Ki.length;i=r++){let a=Ki[r],o=Ki[i];a[1]>t!=o[1]>t&&e<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}var $i=.29,ea=.35;function ta(e,t){return Xi(e,t)}function na(e,t={}){let n=t.bounds??{x0:-27.1,x1:27,z0:-16.6,z1:29.4},r=n.x0,i=n.z0,a=Math.ceil((n.x1-r)/ea)+1,o=Math.ceil((n.z1-i)/ea)+1,s=(e,t)=>{let n=e[0]-t.x,r=e[1]-t.z,i=Math.cos(t.yaw??0),a=Math.sin(t.yaw??0);return[i*n-a*r,a*n+i*r]};function c(r){let[i,a]=r;if(i<n.x0||i>n.x1||a<n.z0||a>n.z1||t.allowed&&!t.allowed(r))return!1;let o=Wi,c=i>=o.x0&&i<=o.x1&&Math.abs(a-o.z)<o.width/2-.29;if(t.water!==!1&&!c&&Yi(i,a,.18))return!1;for(let t of e){let[e,n]=s(r,t);if(Math.abs(e)<t.w/2+.29&&Math.abs(n)<t.d/2+.29)return!1}return!0}function l(e,t,n,r,i,a){let o=0,s=1;for(let[c,l,u]of[[0,n,r],[1,i,a]]){let n=t[c]-e[c];if(Math.abs(n)<1e-10){if(e[c]<l||e[c]>u)return null;continue}let r=(l-e[c])/n,i=(u-e[c])/n;if(r>i&&([r,i]=[i,r]),o=Math.max(o,r),s=Math.min(s,i),o>s)return null}return[o,s]}function u(n,r){if(!c(n)||!c(r))return!1;if(t.allowed){let e=Math.ceil(Math.hypot(n[0]-r[0],n[1]-r[1])/.08);for(let i=1;i<e;i++)if(!t.allowed([n[0]+(r[0]-n[0])*i/e,n[1]+(r[1]-n[1])*i/e]))return!1}for(let t of e)if(l(s(n,t),s(r,t),-t.w/2-.29,t.w/2+.29,-t.d/2-.29,t.d/2+.29))return!1;if(t.water===!1)return!0;let i=Wi,a=l(n,r,i.x0,i.x1,i.z-i.width/2+$i,i.z+i.width/2-$i);for(let e of Ui){let t=e.rx+.18,i=e.rz+.18,o=(n[0]-e.x)/t,s=(n[1]-e.z)/i,c=(r[0]-n[0])/t,l=(r[1]-n[1])/i,u=c*c+l*l,d=2*(o*c+s*l),f=o*o+s*s-1;if(u<1e-16)continue;let p=d*d-4*u*f;if(p<0)continue;let m=Math.max(0,(-d-Math.sqrt(p))/(2*u)),h=Math.min(1,(-d+Math.sqrt(p))/(2*u));if(!(m>h)&&(!a||m<a[0]-1e-9||h>a[1]+1e-9))return!1}return!0}let d=[],f=new Uint8Array(a*o);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=[r+t*ea,i+e*ea];d.push(n),f[e*a+t]=+!!c(n)}function p(e){let t=Math.round((e[0]-r)/ea),n=Math.round((e[1]-i)/ea),s=-1,c=1/0;for(let r=-3;r<=3;r++)for(let i=-3;i<=3;i++){let l=t+i,p=n+r;if(l<0||l>=a||p<0||p>=o)continue;let m=p*a+l;if(!f[m])continue;let h=Math.hypot(e[0]-d[m][0],e[1]-d[m][1]);h<c&&u(e,d[m])&&(s=m,c=h)}return s}function m(e,t){if(!c(e)||!c(t))return null;if(u(e,t))return[[...e],[...t]];let n=p(e),r=p(t);if(n<0||r<0)return null;let i=new Float64Array(d.length).fill(1/0),s=new Int32Array(d.length).fill(-1),l=new Uint8Array(d.length);i[n]=0;let m=[],h=(e,t)=>{m.push([e,t]);let n=m.length-1;for(;n>0;){let e=n-1>>1;if(m[e][1]<=t)break;m[n]=m[e],n=e}m[n]=[e,t]},g=()=>{let e=m[0][0],t=m.pop();if(m.length){let e=0;for(;e*2+1<m.length;){let n=e*2+1;if(n+1<m.length&&m[n+1][1]<m[n][1]&&n++,m[n][1]>=t[1])break;m[e]=m[n],e=n}m[e]=t}return e};for(h(n,0);m.length;){let n=g();if(l[n])continue;if(n===r){let n=[[...t]],i=r;for(;i!==-1;)n.push(d[i]),i=s[i];n.push([...e]),n.reverse();let a=[n[0]],o=0;for(;o<n.length-1;){let e=n.length-1;for(;e>o+1&&!u(n[o],n[e]);)e--;a.push(n[e]),o=e}return a}l[n]=1;let c=n%a,p=Math.floor(n/a);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){if(!t&&!e)continue;let m=c+t,g=p+e;if(m<0||m>=a||g<0||g>=o)continue;let _=g*a+m;if(!f[_]||l[_]||!u(d[n],d[_]))continue;let v=i[n]+Math.hypot(t,e)*ea;v<i[_]&&(i[_]=v,s[_]=n,h(_,v+Math.hypot(d[_][0]-d[r][0],d[_][1]-d[r][1])))}}return null}return{free:c,line:u,path:m,cellCount:f.reduce((e,t)=>e+t,0)}}var ra=[.04,3.9,7.64],ia=1.5,aa=e=>ra[0]+(e-ra[0])*ia,oa=ra.map(aa),sa=(e,t)=>e+oa[t]-ra[t],ca=e=>sa(e,e>=7.64?2:+(e>=3.89)),la=(e,t=0,n=null)=>({point:[...e],level:t,stair:n});function ua(e){if(e.stair!==null){let t=Math.max(0,Math.min(1,(8-e.point[1])/8));return oa[e.stair]+t*(oa[e.stair+1]-oa[e.stair])}return e.level>=3?Et(mt(e.level)):e.level===0?ta(...e.point):oa[e.level]}function da(e){let t=(e,t)=>{let[n,r]=t;return e>=3?ht(t):e===0?(n>=-27.1&&n<=27&&r>=-16.6&&r<=29.4||yt(t))&&!(n>10.05&&n<13.35&&r>-.05&&r<8.35):(n>=.45&&n<=13.55&&r>=-15.55&&r<=11.55||e===1&&n>=-1.35&&n<=.45&&r>=-11.55&&r<=6.75||e===1&&n>=-13.55&&n<=.45&&r>=4.35&&r<=6.75)&&!(n>10.05&&n<13.35&&r>-.05&&r<8.35)},n=[0,1,2,...pt.slice(1).map((e,t)=>Ct(t+1))].map(n=>{let r=n>=3?Et(mt(n)):oa[n];return na(e.filter(e=>(e.bottom??0)<r+1.85&&(e.top??3)>r+.08),{allowed:e=>t(n,e),water:n===0,bounds:n===0||n>=3?{x0:-27.1,x1:43,z0:-16.6,z1:43}:void 0})}),r=(e,t)=>la([11.7,t?-.8:8.8],e+ +!!t),i=(e,t)=>la([11.7,t?0:8],e,e);function a(e,t){return n[e.level]?.path(e.point,t.point)?.map(t=>la(t,e.level))??null}function o(e,t){if(e.level!==t.level&&(e.level>=3||t.level>=3))return null;let n=e,o=[e];for(;n.level!==t.level;){let e=n.level<t.level,s=e?n.level:n.level-1,c=r(s,!e),l=r(s,e),u=a(n,c);if(!u)return null;o.push(...u.slice(1),i(s,!e),i(s,e),l),n=l}let s=a(n,t);return s?o.concat(s.slice(1)):null}function s(e){return e.stair===null?[{at:e,trail:[e]}]:[!1,!0].map(t=>({at:r(e.stair,t),trail:[e,i(e.stair,t),r(e.stair,t)]}))}let c=e=>e.slice(1).reduce((t,n,r)=>t+Math.hypot(n.point[0]-e[r].point[0],n.point[1]-e[r].point[1],ua(n)-ua(e[r])),0);function l(e){return e.stair===null?n[e.level]?.free(e.point)??!1:e.level===e.stair&&e.point[0]>=10.85&&e.point[0]<=12.55&&e.point[1]>=-.8&&e.point[1]<=8.8}function u(e,t){if(!l(e)||!l(t))return null;if(e.stair!==null&&e.stair===t.stair)return[e,t];let n=null,r=1/0;for(let i of s(e))for(let e of s(t)){let t=o(i.at,e.at);if(!t)continue;let a=[...i.trail,...t.slice(1),...e.trail.slice(0,-1).reverse()],s=c(a);s<r&&(n=a,r=s)}return n}return{path:u,free:l,layers:n,height:ua,cellCount:n.reduce((e,t)=>e+t.cellCount,0),endpoint:r}}function fa(){let e=`ground`,t=new WeakSet,n=t=>e===`structure`?aa(t):e===`furniture`?ca(t):t,r=t=>(e===`structure`?t.premultiply(new ye().makeScale(1,1.5,1)).premultiply(new ye().makeTranslation(0,-.02,0)):e===`furniture`&&(t.elements[13]=ca(t.elements[13])),t);class i extends Array{push(...r){for(let i of r)if(!t.has(i)){let r=((i.bottom??0)+(i.top??0))/2,a=e===`furniture`?n(r)-r:0;i.bottom!==void 0&&(i.bottom=e===`structure`?aa(i.bottom):i.bottom+a),i.top!==void 0&&(i.top=e===`structure`?aa(i.top):i.top+a),t.add(i)}return super.push(...r)}}class a extends Array{push(...t){for(let n of t)if(e===`structure`)n.min.y=aa(n.min.y),n.max.y=aa(n.max.y);else if(e===`furniture`){let e=(n.min.y+n.max.y)/2,t=ca(e)-e;n.min.y+=t,n.max.y+=t}return super.push(...t)}}return{getMode:()=>e,setMode:t=>e=t,y:n,transform:r,blocks:new i,occluders:new a}}function pa(e,t){let n=oa[2],r=new M;r.name=`roof-swing`,e.add(r);let i=new W({color:`#bf874f`}),o=new W({color:`#ddc59a`}),s=new W({color:`#8dbcb6`}),c=new a(5.5,n+2.9,8.8);function l(e,t,n,r,i){let o=n.clone().sub(t),s=new Z(new G(r,r,o.length(),8),i);s.position.copy(t).add(n).multiplyScalar(.5),s.quaternion.setFromUnitVectors(new a(0,1,0),o.normalize()),s.castShadow=!0,e.add(s)}for(let e of[4.1,6.9]){for(let o of[7.8,9.8])l(r,new a(e,n+.06,o),new a(e,n+2.9,8.8),.075,i),t.push({x:e,z:o,w:.25,d:.25,bottom:n,top:n+2.9});l(r,new a(e,n+.85,8.08),new a(e,n+.85,9.52),.055,i)}l(r,new a(3.8,c.y,8.8),new a(7.2,c.y,8.8),.105,i);let u=new M;u.position.copy(c),r.add(u);let d=2.1;for(let e of[-.76,.76])for(let t of[-.25,.25])l(u,new a(e,0,t),new a(e,-2.1,t),.018,o);function f(e,t,n,r,i,a,o){let s=new Z(new Je(e,t,n),o);s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,u.add(s)}f(1.9,.12,.72,0,-2.1,0,i),f(1.76,.1,.64,0,-2,0,s),f(1.9,.64,.09,0,-2.1+.36,-.33,i);for(let e of[-.91,.91])f(.1,.3,.72,e,-2.1+.16,0,i);t.push({x:5.5,z:8.8,w:2.05,d:.85,bottom:n,top:n+1.5});let p=0,m=0;return{update:(e,t,n)=>{m=t,p=Math.sin(e*1.6)*.1*t*(n?.25:1),u.rotation.x=p},snapshot:()=>({angle:p,blend:m,deltaY:(1-Math.cos(p))*d,deltaZ:-Math.sin(p)*d,floor:n,centre:c.toArray(),seatHeight:n+.8,legs:4,insideRailing:!0})}}function ma(e,t,n,r){let i=new M;i.name=`reference-garden-art`,e.add(i);let o=50219,s=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),c={leaf:[`#237944`,`#368b3d`,`#559c35`,`#78b135`,`#9fc744`],blue:[`#276ee0`,`#438bea`,`#75a8fa`,`#b3d1ff`],pink:[`#df73af`,`#f19acb`,`#ffbcde`,`#ffe0ed`],violet:[`#8c72cf`,`#aa92ec`,`#c4b0f5`,`#e0d0ff`],white:[`#e9edcf`,`#ffffe3`,`#fffdf5`,`#f5fff3`]},u=Vi(64,e=>{e.fillStyle=`#fffdf0`,e.fillRect(0,0,64,64);for(let t=0;t<170;t++)e.fillStyle=t%3?`#f4eddb`:`#dedcc6`,e.fillRect(Math.floor(s()*64),Math.floor(s()*64),t%4?1:3,1)}),f=Vi(256,e=>{e.fillStyle=`#7eae35`,e.fillRect(0,0,256,256);for(let t=0;t<9500;t++){let n=Math.floor(s()*256),r=Math.floor(s()*256);e.fillStyle=(Math.sin(n*.043)*Math.cos(r*.037)+Math.sin((n+r)*.023)*.35>.3?[`#91bb3c`,`#a8ca4a`,`#b2d052`]:[`#78a52e`,`#6b9c2b`,`#88b436`])[t%3],e.fillRect(n,r,1+Math.floor(s()*4),1)}});f.repeat.set(1,1);let p=Vi(32,e=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,32,32),e.fillStyle=`#d9e7aa`,e.fillRect(15,0,2,32);for(let t=4;t<30;t+=6)e.fillStyle=`#e8f0c9`,e.fillRect(5,t,10,1),e.fillRect(17,t+3,10,1)});function m(e){let t=e===`leaf`?[[0,-.55],[-.24,-.3],[-.34,.02],[-.24,.32],[0,.55],[.24,.32],[.34,.02],[.24,-.3]]:Array.from({length:10},(e,t)=>[Math.sin(t/10*Math.PI*2)*.5,Math.cos(t/10*Math.PI*2)*.5]),n=[0,e===`leaf`?.045:-.004,0],r=[.5,.5],i=[];t.forEach(([t,i])=>{n.push(t,e===`leaf`?.005:.006+i*.004,i),r.push(t+.5,i+.5)});for(let e=0;e<t.length;e++)i.push(0,e+1,(e+1)%t.length+1);let a=new Ne;return a.setAttribute(`position`,new T(n,3)),a.setAttribute(`uv`,new T(r,2)),a.setIndex(i),a.computeVertexNormals(),a}let h={box:new Je(1,1,1),stone:new G(.48,.5,1,7),petal:m(`petal`),seed:new _e(.5),round:new L(.5,1),rock:new ee(.5,0),stem:new G(.5,.5,1,5),cone:new Se(.5,1,4),leaf:m(`leaf`)},_=h.stone.getAttribute(`position`);for(let e=0;e<_.count;e++){let t=_.getX(e),n=_.getZ(e),r=Math.atan2(n,t),i=1+.14*Math.sin(r*3+.4)+.08*Math.cos(r*5);_.setXYZ(e,t*i,_.getY(e),n*i)}h.stone.computeVertexNormals();let v=new Map,y=new Map,b=(e,t,n=!1)=>{let i=e+t+n,a=v.get(i);if(!a){let o=t===`paver`?u:t===`leaf`?p:t?r[t]:null;a=n?new X({color:e,map:o,toneMapped:!1}):new W({color:e,map:o,side:2}),v.set(i,a)}return a},x=0,S=0,C=0,w=0,E=0,D=0,O=0;function k(e,t,n,r,i,o,s,c,l=0,u=0,d,f=!1,p=0){let m=h[e],g=b(t,d,f);y.has(m)||y.set(m,new Map);let _=y.get(m);_.has(g)||_.set(g,[]),_.get(g).push(new ye().compose(new a(o,s,c),new rt().setFromEuler(new Me(p,l,u)),new a(n,r,i))),x++}function A(e,n,r,i,a){t.push({x:e,z:n,w:r,d:i,bottom:0,top:a})}let j=[{name:`自由曲线草坪环路`,width:1.85,closed:!0,points:Gi},{name:`入口石径`,width:2.1,points:[[3.7,12.7],[3.7,14.3],[3.4,16.2]]},{name:`入口到桥东`,width:1.85,points:[[3.7,14.7],[-1,14.8],[-6.4,15.8],[-11.9,16.3],[-15.2,18.5]]},{name:`木桥到草坪`,width:1.85,points:[[-15.2,18.5],[-12.2,20.2],[-8,20.8]]},{name:`廊台到桥西`,width:1.85,points:[[-16.1,6.7],[-17.3,9.2],[-22.3,10.4],[-24,13.8],[-24.1,17],[-22.8,18.4],[-21.4,18.5]]},{name:`厨房花径`,width:1.8,points:[[13.7,19.6],[18.2,16.6],[23.4,14.7],[25,10.3],[25,3],[24,-5.8],[22,-9.7],[20,-12]]},{name:`菜圃横向步道`,width:.85,points:[[15.3,7.5],[19.5,7.5],[25,7.5]]},{name:`菜圃纵向步道`,width:.85,points:[[19.5,3.6],[19.5,7.5],[19.5,11.4]]}];pt.length&&j.push(vt);let N=[];function te(e,t,n,r,a,o=180){let s=[],c=[],l=[];for(let r=0;r<=o;r++){let i=r/o,a=e.getPointAt(i),u=e.getTangentAt(i);if(s.push(a.x+u.z*t/2,n,a.z-u.x*t/2,a.x-u.z*t/2,n,a.z+u.x*t/2),l.push(0,i*12,1,i*12),r<o){let e=r*2;c.push(e,e+1,e+2,e+2,e+1,e+3)}}let u=new Ne;u.setAttribute(`position`,new T(s,3)),u.setAttribute(`uv`,new T(l,2)),u.setIndex(c),u.computeVertexNormals();let d=new Z(u,r);return d.name=a,d.receiveShadow=!0,i.add(d),d}for(let e of j){let t=o;e===vt&&(o=90117);let n=new be(e.points.map(e=>new a(e[0],0,e[1])),!!e.closed,`catmullrom`,.2),r=n.getLength(),i=Math.ceil(r/.76);te(n,e.width+.13,-.003,b(`#b9ac84`),`flagstone-sand-bed`);for(let t=0;t<=i;t++){let r=t/i,a=n.getPointAt(r),o=n.getTangentAt(r),c=Math.atan2(o.x,o.z);N.push({x:a.x,z:a.z,width:e.width});for(let n of e.width<1.2?[0]:[-1,0,1]){let e=n*.58+(s()-.5)*.04,r=a.x+Math.cos(c)*e,i=a.z-Math.sin(c)*e,o=.58+s()*.16,l=.7+s()*.16,u=c+(s()-.5)*1.4;k(`stone`,`#a5a58d`,o+.035,.028,l+.035,r,.006,i,u,0,`paver`),k(`stone`,[`#e9e1c7`,`#dfdfca`,`#fff1d5`,`#cdd3c3`][t%4],o,.03,l,r,.026,i,u,0,`paver`),E++}}e===vt&&(o=t)}let P=(e,t)=>Math.min(...N.map(n=>Math.hypot(e-n.x,t-n.z)-n.width/2)),F={count:0,minPathClearance:1/0,violations:0,labCount:0};function re(e,t,n){let r=P(e,t)-n;F.count++,F.minPathClearance=Math.min(F.minPathClearance,r),r<0&&F.violations++,e>13&&t>23&&F.labCount++}let I=(e,t)=>e>=-22.4&&e<=14.5&&t>=-16.5&&t<=12.5&&(e>=-.5||t<7.7),R=(e,t)=>e>15.7&&e<23.3&&t>3.7&&t<11.1;function z(e,t,n){return!_t([e,t],n)&&!I(e,t)&&!R(e,t)&&!Zi(e,t)&&P(e,t)>n+.18&&!Yi(e,t,n+.4)&&!(Math.abs(t-Wi.z)<1.6&&e>Wi.x0-1&&e<Wi.x1+1)&&!(e>13.9&&e<22&&t<-7.6)}let ie=(e,t,n)=>!I(e,t)&&P(e,t)>n+.22&&!Yi(e,t,n+.4)&&(qi.some(n=>((e-n.x)/n.rx)**2+((t-n.z)/n.rz)**2<.92)||Zi(e,t)&&!Qi(e,t)),B=new be(Ki.map(e=>new a(e[0],0,e[1])),!0,`catmullrom`,.2),V=new lt;for(let e=0;e<=210;e++){let t=B.getPointAt(e/210);e===0?V.moveTo(t.x,-t.z):V.lineTo(t.x,-t.z)}let ae=new fe(V);ae.rotateX(-Math.PI/2);let oe=ae.getAttribute(`uv`),H=ae.getAttribute(`position`);for(let e=0;e<oe.count;e++)oe.setXY(e,(H.getX(e)+8)/23,(H.getZ(e)-16)/12);let se=new Z(ae,new W({map:f}));se.name=`mottled-open-lawn`,se.position.y=.019,se.receiveShadow=!0,i.add(se);let ce=new lt,U=new be(Gi.map(e=>new a(e[0],0,e[1])),!0,`catmullrom`,.2);for(let e=0;e<=180;e++){let t=U.getPointAt(e/180),n=3.6+(t.x-3.6)*.935,r=22+(t.z-22)*.86;e?ce.lineTo(n,-r):ce.moveTo(n,-r)}let le=new He(V.getPoints(210));ce.holes.push(le);let ue=new fe(ce);ue.rotateX(-Math.PI/2);let de=new Z(ue,new W({map:f,transparent:!0,opacity:.55,depthWrite:!1}));de.name=`connected-irregular-lawn-verge`,de.position.y=.021,de.receiveShadow=!0,i.add(de);let pe=[],K=new dt(-18.3,19.2);for(let e=0;e<192;e++){let t=e/192*Math.PI*2,n=Math.cos(t),r=Math.sin(t),i=0;for(let e of Ui){let t=K.x-e.x,a=K.y-e.z,o=(n/e.rx)**2+(r/e.rz)**2,s=2*(t*n/e.rx**2+a*r/e.rz**2),c=(t/e.rx)**2+(a/e.rz)**2-1;i=Math.max(i,(-s+Math.sqrt(s*s-4*o*c))/(2*o))}let o=1+.009*Math.sin(t*7);pe.push(new a(K.x+n*i*o,0,K.y+r*i*o))}let me=new lt;pe.forEach((e,t)=>t?me.lineTo(e.x,-e.z):me.moveTo(e.x,-e.z)),me.closePath();let he=new fe(me);he.rotateX(-Math.PI/2);let ge=he.getAttribute(`uv`),ve=he.getAttribute(`position`);for(let e=0;e<ge.count;e++)ge.setXY(e,(ve.getX(e)+24)/8,(ve.getZ(e)-13)/10);let xe=new Z(he,new X({color:`#079fb9`,toneMapped:!1}));xe.name=`deep-turquoise-koi-pool`,i.add(xe);let Ce=r.water.clone();Ce.repeat.set(5,5);let we=new X({map:Ce,color:`#d3ffff`,transparent:!0,opacity:.48,depthWrite:!1,toneMapped:!1}),Te=new Z(he,we);Te.name=`koi-pool-water`,Te.position.y=.17,Te.renderOrder=2,i.add(Te),pe.forEach((e,t)=>{if(t%3||Math.abs(e.z-Wi.z)<1.7)return;let n=e.x-K.x,r=e.z-K.y,i=Math.hypot(n,r),a=e.x+n/i*.25,o=e.z+r/i*.25;k(`rock`,[`#9baba0`,`#bec5aa`,`#dfd8b2`,`#a4af96`][t%4],.68+s()*.4,.36+s()*.45,.6+s()*.3,a,.16,o,s()*6,.08),A(a,o,.58,.55,.7),t%9==0&&k(`rock`,`#779858`,.48,.14,.39,a+.07,.47,o-.03,1)});let Ee=b(`#c48d46`,`wood`),De=new Map;function Oe(e,t,n,r=22){De.has(n)||De.set(n,[]),De.get(n).push(new l(new be(e),r,t,6,!1))}let ke=Wi.x1-Wi.x0;for(let e=0;e<32;e++){let t=Wi.x0+(e+.5)*ke/32,n=ta(t,Wi.z),r=Math.atan(Math.cos((t-Wi.x0)/ke*Math.PI)*Math.PI*Wi.rise/ke);if(k(`box`,e%3?`#dfa758`:`#f0c77b`,ke/32+.01,.14,Wi.width,t,n-.075,Wi.z,0,r,`wood`),e%5==0)for(let e of[-1,1])k(`box`,`#bc7b32`,.15,1.12,.15,t,n+.56,Wi.z+e*1.2,0,0,`wood`),k(`round`,`#ecc078`,.23,.17,.23,t,n+1.16,Wi.z+e*1.2)}for(let e of[-1,1])for(let t of[.43,1.06])Oe(Array.from({length:33},(n,r)=>{let i=Wi.x0+r*ke/32;return new a(i,ta(i,Wi.z)+t,Wi.z+e*1.2)}),t>.5?.085:.05,Ee);let Ae=[],je=[];for(let e=-1;e<=65;e++){let t=e<0?Wi.x0-.035:e>64?Wi.x1+.035:Wi.x0+e*ke/64,n=ta(t,Wi.z);if(Ae.push(t,n,Wi.z-1.1,t,n,Wi.z+1.1),e<65){let t=(e+1)*2;je.push(t,t+1,t+2,t+2,t+1,t+3)}}let q=new Ne;q.setAttribute(`position`,new T(Ae,3)),q.setIndex(je),q.computeVertexNormals();let Pe=new Z(q,new X({visible:!1}));Pe.userData.level=0,Pe.name=`short-arched-bridge-walk-surface`,i.add(Pe),n.push(Pe);for(let e=0;e<24;e++){let t=e*2.4,n=.3+s()*1.25;k(`rock`,[`#9baa97`,`#bac5ae`,`#d5d7ba`][e%3],.7+s()*.65,.5+s()*.65,.6+s()*.6,-19.4+Math.cos(t)*n,.23+e%4*.33,14.7+Math.sin(t)*n,t,.15)}A(-19.4,14.5,2.7,2.5,1.9);let Fe=Vi(64,e=>{e.fillStyle=`#39c7e5`,e.fillRect(0,0,64,64);for(let t=0;t<110;t++)e.fillStyle=t%3?`#e9ffff`:`#a6f5fb`,e.fillRect(6+Math.floor(s()*51),Math.floor(s()*64),1+Math.floor(s()*3),4+Math.floor(s()*16))});Fe.repeat.set(1,2);let Ie=new X({map:Fe,color:`#bcffff`,side:2,toneMapped:!1}),J=[],Le=[],Re=[];for(let e=0;e<=20;e++){let t=e/20,n=1.7*(1-t)+.18,r=14.6+t**.7*1.1,i=.64+t*.35;if(J.push(-19.2-i/2,n,r,-19.2+i/2,n,r+.02),Le.push(0,t*2,1,t*2),e<20){let t=e*2;Re.push(t,t+2,t+1,t+2,t+3,t+1)}}let Y=new Ne;Y.setAttribute(`position`,new T(J,3)),Y.setAttribute(`uv`,new T(Le,2)),Y.setIndex(Re),Y.computeVertexNormals(),i.add(new Z(Y,Ie));let ze=[],Be=new X({color:`#e7ffed`,transparent:!0,opacity:.7,toneMapped:!1});for(let e=0;e<12;e++){let t=new Z(new d(.18+e*.023,.012,3,20),Be);t.rotation.x=-Math.PI/2,t.position.set(-19.2+(e%3-.8)*.27,.182,15.7+Math.floor(e/3)*.14),i.add(t),ze.push(t)}let Ve=[];for(let e=0;e<9;e++){let t=new M,n=new Z(new ne(1,12,8),b(`#fff4d2`));n.scale.set(.36,.052,.13),t.add(n);for(let n=0;n<3;n++){let r=new Z(new ne(1,8,5),b(e%3?`#ec6f2e`:`#eaa133`));r.scale.set(.075+n*.01,.008,.11),r.position.set(.15-n*.13,.048,0),t.add(r)}let r=new Z(new Se(.11,.18,3),b(`#ffc580`));r.rotation.z=Math.PI/2,r.scale.set(.4,1,.7),r.position.x=-.4,t.add(r);for(let e of[-1,1]){let n=new Z(new ne(.017,6,4),b(`#2c352e`));n.position.set(.27,.031,e*.079),t.add(n)}t.name=`garden-koi-`+e,i.add(t),Ve.push(t)}let Ue=[],We=new X({color:`#dcffff`,transparent:!0,opacity:.46,depthWrite:!1,toneMapped:!1});for(let e=0;e<9;e++){let e=new Z(new d(.42,.009,3,22),We);e.rotation.x=-Math.PI/2,e.scale.set(1,.5,1),e.renderOrder=3,i.add(e),Ue.push(e)}for(let e=0;e<15;e++){let t=e*2.399,n=-18.5+Math.cos(t)*(2.9+e%3*.26),r=22.3+Math.sin(t)*(2.5+e%2*.35);if(k(`petal`,e%2?`#74a631`:`#9ac83f`,.64,.16,.56,n,.18,r,t),e%3==0){for(let e=0;e<9;e++){let t=e/9*Math.PI*2;k(`petal`,e%2?`#ffb4d1`:`#fff2db`,.15,.65,.32,n+Math.cos(t)*.08,.23,r+Math.sin(t)*.08,-t)}k(`round`,`#f6d45f`,.13,.07,.13,n,.31,r)}}function Ke(e,t,n,r,i=9){for(let a=0;a<i;a++){let i=a*2.399,o=r*(.15+s()*.32);k(`leaf`,c.leaf[a%5],r*.38,1,r*.62,e+Math.cos(i)*o,t+r*.15+a%3*r*.12,n+Math.sin(i)*o,i,(s()-.5)*.8,`leaf`,!1,(s()-.5)*.6)}}function qe(e,t,n,r,i,o,s){let c=new rt().setFromUnitVectors(new a(0,1,0),s);for(let s=0;s<4;s++){let l=s*Math.PI/2,u=new a(Math.cos(l)*r*.34,0,Math.sin(l)*r*.34).applyQuaternion(c),d=b(i[o%7==0?2:o%3?0:1]);y.has(h.petal)||y.set(h.petal,new Map);let f=y.get(h.petal);f.has(d)||f.set(d,[]),f.get(d).push(new ye().compose(new a(e+u.x,t+u.y,n+u.z),c.clone().multiply(new rt().setFromAxisAngle(new a(0,1,0),Math.PI/2-l)),new a(r*.5,1,r*.7))),x++}k(`seed`,`#fff7a4`,r*.13,r*.06,r*.13,e+s.x*.012,t+s.y*.012,n+s.z*.012),S++}function Ye(e,t,n,r,i=!1,o=0,s=!1){let l=n*.82;if(!(s?P(e,t)>l+.18:i?ie(e,t,l):z(e,t,l)))return;re(e,t,l),w++,A(e,t,n*.65,n*.65,o+n*.92),Ke(e,o+.05,t,n,14);let u=[c.blue,c.pink,c.violet,c.white][r%4];for(let r=0;r<4;r++){let i=r*2.399,s=n*.29,c=e+Math.cos(i)*s,l=t+Math.sin(i)*s,d=o+n*(.64+r%2*.16);k(`stem`,`#3e8643`,.026,d,.026,c,d/2,l);for(let e=0;e<32;e++){let t=e*2.399,r=-.2+1.18*(e+.5)/32,i=Math.sqrt(1-r*r)*n*.23;qe(c+Math.cos(t)*i,d+r*n*.23,l+Math.sin(t)*i,n*.12,u,e,new a(Math.cos(t)*Math.sqrt(1-r*r),r,Math.sin(t)*Math.sqrt(1-r*r)))}}}function Xe(e,t,n,r,i=!1){if(!(i?ie(e,t,.34):z(e,t,.34)))return;re(e,t,.34),C++;let a=.36+r*.65,o=[`#fffbea`,`#f692ce`,`#fff4d1`,`#e274b5`,`#edc2ed`][n%5];k(`stem`,`#4e8d31`,.014,a,.014,e,a/2,t);for(let r of[-1,1])k(`leaf`,c.leaf[(n+2)%5],.14,1,.35,e+r*.07,a*.43,t,r*.7,r*.5,`leaf`,!1,.3);for(let n=0;n<8;n++){let r=n*Math.PI/4;k(`petal`,o,.125,1,.28,e+Math.cos(r)*.11,a,t+Math.sin(r)*.11,-r)}k(`round`,`#f3c73d`,.115,.05,.115,e,a+.025,t)}function Ze(e,t,n,r=!1){let i=n*.66;if(r?ie(e,t,i):z(e,t,i)){re(e,t,i);for(let r=0;r<5;r++){let i=r*2.399;k(`leaf`,c.leaf[(r+2)%5],n*.15,1,n*.95,e+Math.cos(i)*n*.08,.08+s()*.07,t+Math.sin(i)*n*.08,i,.65,`leaf`,!1,.9)}D++}}for(let[e,t,n,r,i]of[[-9,9.9,9,2.4,19],[-3,12.1,5,2.8,9],[10.5,13.6,6.2,2.8,12],[-25,23,3,8,15],[-11.7,24.4,4,4.2,19],[-4.5,30.6,7,3.4,17],[4.5,31,8,4.5,20],[13.8,29.6,6,4,17],[20.3,24.2,5,6,18],[23,18.8,4.4,4.5,14],[26.3,10,2,10,9]])for(let a=0;a<i;a++)Ye(e+(s()-.5)*n,t+(s()-.5)*r,1.15+s()*.62,a+Math.floor(t));let Qe=[[-10.7,11.8,10,3,220],[-24.4,22.8,4.8,12,210],[-11,26.4,5.5,6,220],[-4,30.1,11,4.5,360],[9,30.3,13,5,450],[21.4,25.2,6.2,9,360],[22,17.2,6.5,4,170],[26.5,6,3,12,180],[-25,-4,4,19,120],[22,-4,2,9,80]];for(let[e,t,n,r,i]of Qe)for(let a=0;a<i;a++){let i=e+(s()-.5)*n,o=t+(s()-.5)*r;Xe(i,o,a,.25+s()*.75),a%4==0&&Ze(i+.2,o+.15,.65+s()*.45)}for(let e=0;e<330;e++){let t=Qe[e%Qe.length],n=t[0]+(s()-.5)*t[2],r=t[1]+(s()-.5)*t[3];if(z(n,r,.42)){re(n,r,.42),Ke(n,.03,r,.5,6);for(let e=0;e<3;e++){let t=n+(e-1)*.15,i=.75+s()*.45;k(`stem`,`#56853d`,.014,i,.014,t,i/2,r);for(let e=0;e<6;e++)k(`petal`,c.violet[e%4],.1,1,.13,t+Math.sin(e*2.4)*.04,i-.2+e*.06,r+Math.cos(e*2.4)*.04,e)}}}for(let[e,t]of[[-21,13.3],[-17,13.1],[-22.5,23.7],[-13.4,24.8]])for(let n=0;n<9;n++){let r=e+(s()-.5)*.6,i=t+(s()-.5)*.6,a=1.2+s()*.7;z(r,i,.12)&&(k(`stem`,`#82a74a`,.022,a,.022,r,a/2,i),k(`leaf`,`#b4cc5b`,.18,1,.9,r+.1,a*.5,i,n,.7,`leaf`,!1,.4),k(`round`,`#ead799`,.13,.56,.13,r,a,i))}let $e=[];for(let[e,[t,n]]of[[17.5,5.5],[21.5,5.5],[17.5,9.5],[21.5,9.5]].entries()){let r=2.8,i=2.4;A(t,n,r,i,1.4),$e.push({x:t,z:n,w:r,d:i,crop:[`lettuce`,`tomato`,`herbs`,`carrot`][e]}),k(`box`,`#765033`,r,.29,i,t,.16,n),k(`box`,`#51422c`,2.6199999999999997,.08,2.2199999999999998,t,.33,n);for(let e of[-1,1])k(`box`,`#c28a46`,2.88,.44,.11,t,.24,n+e*i/2,0,0,`wood`),k(`box`,`#d7a65b`,.11,.44,i,t+e*r/2,.24,n,0,0,`wood`);for(let e of[-1,1])for(let a of[-1,1])k(`box`,`#e4bb78`,.16,.55,.16,t+e*r/2,.29,n+a*i/2,0,0,`wood`);for(let r=0;r<3;r++)for(let i=0;i<4;i++){let a=t-.99+i*.66,o=n-.72+r*.71;if(e===1){k(`stem`,`#b6a563`,.035,1.15,.035,a,.9,o),Ke(a,.52,o,.44,12);for(let e=0;e<4;e++)k(`round`,e%2?`#e98832`:`#dd5731`,.17,.19,.17,a+Math.sin(e*2)*.15,.69+e*.13,o+Math.cos(e*2)*.15)}else if(Ke(a,.38,o,e===0?.54:.4,10),e===3&&k(`cone`,`#e79734`,.1,.2,.1,a,.4,o),e===2)for(let e=0;e<3;e++)k(`stem`,`#648b47`,.012,.28,.012,a+(e-1)*.07,.58,o),k(`round`,`#ac99d9`,.055,.13,.055,a+(e-1)*.07,.75,o)}}let et=[];for(let[e,t]of[...Ji.map(e=>[e.x,e.z]),[1.5,12.9],[6,14.3],[-12.1,22.9],[-24.6,18.5],[-10.9,27.8],[-1.5,29.5],[14.7,28.3],[17.5,22.5],[23,12.6],[23.3,1.5]])if(!(P(e,t)<.3||Yi(e,t,.4))){et.push({x:e,z:t}),A(e,t,.44,.44,1.1),k(`stone`,`#b8a789`,.6,.1,.6,e,.05,t,0,0,`paver`),k(`box`,`#a96c27`,.43,.19,.43,e,.19,t,0,0,`wood`),k(`box`,`#ffca58`,.32,.47,.32,e,.53,t,0,0,void 0,!0);for(let n of[-1,1])for(let r of[-1,1])k(`box`,`#9d6325`,.045,.51,.045,e+n*.18,.54,t+r*.18,0,0,`wood`);k(`box`,`#cc9544`,.56,.06,.56,e,.81,t,0,0,`wood`),k(`cone`,`#b77c31`,.81,.21,.81,e,.94,t,Math.PI/4,0,`wood`),k(`round`,`#efd08a`,.13,.13,.13,e,1.09,t)}function tt(e,t,n,r=!1){A(e,t,.75*n,.75*n,5*n);let i=b(`#916436`,`bark`);Oe([new a(e,0,t),new a(e-.25*n,1.1*n,t+.12*n),new a(e+.12*n,2.6*n,t),new a(e+.28*n,3.6*n,t)],.23*n,i,12);for(let o=0;o<9;o++){let l=o*2.399,u=Math.cos(l),d=Math.sin(l),f=new a(e+u*(o%3==0?.95:1.85)*n,3.8*n+o%3*.33*n,t+d*(o%3==0?.9:1.65)*n);Oe([new a(e,1.5*n+o%3*.25*n,t),new a(e+u*.8*n,2.9*n,t+d*.7*n),f],.075*n,i,12);for(let e=0;e<3;e++){let t=l+(e-1)*.5,u=f.x+Math.cos(t)*n*.5,d=f.z+Math.sin(t)*n*.5,p=f.y+Math.sin(e*2)*n*.35;Oe([f,new a(u,p,d)],.028*n,i,5);for(let e=0;e<66;e++){let t=e*2.399,i=Math.sqrt(s())*n*1,a=u+Math.cos(t)*i,l=d+Math.sin(t)*i,f=p+Math.sqrt(Math.max(0,1-i*i/(n*n)))*n*.65+(s()-.5)*n*.45;if(r){e%4==0&&k(`leaf`,`#54943c`,.22*n,1,.32*n,a,f-.1,l,t,0,`leaf`);for(let t=0;t<5;t++){let r=t/5*Math.PI*2;k(`petal`,c.pink[(e+t)%4],.18*n,1,.24*n,a+Math.cos(r)*.07*n,f,l+Math.sin(r)*.07*n,r,.1,void 0,!1,(s()-.5)*.8)}}else k(`leaf`,c.leaf[(e+o)%5],(.28+s()*.12)*n,1,(.4+s()*.2)*n,a,f,l,t,(s()-.5)*1.6,`leaf`,!1,(s()-.5)*1.4),O++,e%13==0&&k(`round`,`#e5c442`,.13*n,.18*n,.13*n,a,f-.25*n,l)}}}}tt(-27.4,23,1.25,!0),tt(43,26,1.78),tt(27,14.5,1.1,!0),tt(-25.7,5.3,1.18),tt(26,-2.5,1);for(let[e,t,n]of[[-29,-8,1.1],[-29,14,.95],[29,-12,1.2],[31,7,1]])tt(e,t,n);for(let[e,t]of De){let n=Ge(t,!1);t.forEach(e=>e.dispose());let r=new Z(n,e);r.castShadow=!0,r.receiveShadow=!0,r.name=`merged-garden-branches-or-rails`,i.add(r)}let nt={shrubs:w,flowers:C,grasses:D},it=[],at=[];function ot(e,t,n){if(ie(e,t,n*.85)){re(e,t,n*.85);for(let r=0;r<6;r++){let i=r*2.399;for(let a=1;a<=6;a++){let o=a/6,s=e+Math.cos(i)*o*n*.65,l=t+Math.sin(i)*o*n*.65,u=.08+Math.sin(o*Math.PI*.9)*n*.45;for(let e of[-1,1])k(`leaf`,c.leaf[(r+a)%5],(.2-o*.1)*n,1,.25*n,s+Math.sin(i)*e*.07,u,l-Math.cos(i)*e*.07,i+e*.85,.15,`leaf`,!1,.35)}}}}function st(e,t,n){if(ie(e,t,n*.3)){it.push([e,t]),A(e,t,n*.5,n*.5,n*.85);for(let r=0;r<3;r++){let i=r*2.399;Ke(e+Math.cos(i)*n*.16,.18+r*.12,t+Math.sin(i)*n*.16,n*.92,18),k(`stem`,`#80603a`,.03,n*.7,.03,e,n*.35,t)}}}qi.forEach((e,t)=>{let n=new lt;for(let r=0;r<=48;r++){let i=r/48*Math.PI*2,a=1+.12*Math.sin(i*3+t)+.045*Math.cos(i*7),o=e.x+Math.cos(i)*e.rx*a,s=e.z+Math.sin(i)*e.rz*a;r?n.lineTo(o,-s):n.moveTo(o,-s)}let r=new fe(n);r.rotateX(-Math.PI/2);let a=new Z(r,b(t===3?`#839944`:`#6d873b`));a.name=`lawn-planted-bay-`+e.id,a.position.y=.023,a.receiveShadow=!0,i.add(a);for(let n=0;n<(t===3?95:65);n++){let r=n*2.399,i=Math.sqrt(s())*.94,a=e.x+Math.cos(r)*e.rx*i,o=e.z+Math.sin(r)*e.rz*i;t===0&&Math.hypot(a-8.1,o-19.1)<.78||(Xe(a,o,t===0?n%4==0?4:0:t===3?+(n%3==0):n+t,t===0?.05+s()*.15:.12+s()*.39,!0),n%5==0&&Ze(a,o,.45+s()*.35,!0))}});for(let[e,t,n]of[[6.6,19.1,.95],[8.8,18.7,1.05],[12.8,23.1,.9],[-5.65,22.8,.85],[.8,26.2,.65]])st(e,t,n);for(let[e,t,n]of[[7.35,19.55,1.15],[8.6,19.8,.8],[12.1,23.5,.85],[-5.8,21.8,.75],[1.9,26.1,.7]])ot(e,t,n);for(let[e,t,n,r]of[[-5.6,23.4,.85,0],[12.45,22.65,.85,2],[.1,26.1,.85,1],[2.7,26,.75,0]])Ye(e,t,n,r,!0);for(let[e,t,n,r,i]of[[8.1,19.1,1.15,1,.82],[8.9,19.3,.65,.48,.5],[12.8,23.8,.64,.4,.57],[2.25,26.15,.7,.36,.52]])ie(e,t,n*.15)&&(k(`rock`,`#bdc3a6`,n,r,i,e,r*.46,t,.45),k(`rock`,`#93a06a`,n*.55,.11,i*.6,e-.1,r*.81,t+.03,.3),A(e,t,n*.73,i*.72,r),at.push([e,t]));for(let e=0;e<260;e++){let t=e/260;if(Math.sin(t*19+.3)<-.48)continue;let n=B.getPointAt(t),r=B.getTangentAt(t),i=.17+s()*.43,a=n.x+r.z*i,o=n.z-r.x*i;Qi(a,o)||(Xe(a,o,+(e%5==0),.03+s()*.16,!0),e%4==0&&Ze(a,o,.3+s()*.25,!0))}for(let e=0;e<1100;e++){let t=-7+s()*21,n=17+s()*10;Zi(t,n)&&!Qi(t,n)&&ie(t,n,.08)&&(Ke(t,-.025,n,.42+s()*.23,6),D++,e%5==0&&Xe(t,n,e%2?0:1,.02+s()*.1,!0))}let ct={shrubs:w-nt.shrubs,flowers:C-nt.flowers,grassTufts:D-nt.grasses,leafShrubs:it,rocks:at};if(pt.length){let e=new be(vt.points.map(e=>new a(e[0],0,e[1])),!1,`catmullrom`,.2),t=Math.floor(e.getLength()/1.65);for(let n=1;n<t;n++){let r=n/t,i=e.getPointAt(r),a=e.getTangentAt(r);for(let e of[-1,1]){let t=2.15+n%3*.14;Ye(i.x+a.z*e*t,i.z-a.x*e*t,.92+n%3*.07,n+ +(e>0));for(let t=0;t<3;t++){let r=1.48+t*.16;Xe(i.x+a.z*e*r+a.x*(t-1)*.3,i.z-a.x*e*r+a.z*(t-1)*.3,n+t,.15+t%2*.12)}}}for(let e of[-1,1])for(let t=0;t<6;t++){let n=gt(e<0?-7.45:8.55,-3.9+t*1.55);Ye(n[0],n[1],1.05,t+ +(e<0));for(let n=0;n<3;n++){let r=gt(e<0?-7-n*.16:8.12+n*.16,-3.9+t*1.55+.32);Xe(r[0],r[1],n+t,.16)}}for(let e=0;e<7;e++){let t=gt(-5.2+e*1.65,6.7);Ye(t[0],t[1],1.05,e)}for(let e of[-1,1])for(let t=0;t<3;t++){let n=gt(e*4.35+(t-1)*.76,-5.95);Ye(n[0],n[1],.82,t+ +(e>0),!1,.47,!0)}}let ut=0;for(let[e,t]of y)for(let[n,r]of t){let t=new g(e,n,r.length);r.forEach((e,n)=>t.setMatrixAt(n,e)),t.castShadow=e!==h.petal&&e!==h.stem&&e!==h.stone,t.receiveShadow=!0,t.computeBoundingSphere(),t.name=`garden-art-shared-batch`,i.add(t),ut++}let ft=0;function mt(e){ft+=e,Fe.offset.y=-ft*.55,Ve.forEach((e,t)=>{let n=ft*(.15+t*.008)+t*2.399;e.position.set(-18.5+Math.cos(n)*(2.6+t%3*.35),.095,22.3+Math.sin(n)*(1.9+t%2*.7)),e.rotation.y=Math.atan2(-Math.cos(n)*(1.9+t%2*.7),-Math.sin(n)*(2.6+t%3*.35)),e.children[4].rotation.y=Math.sin(ft*7+t)*.22;let r=Ue[t],i=.7+(Math.sin(ft*1.6+t)+1)*.2;r.position.set(e.position.x,.18,e.position.z),r.scale.set(i,i*.55,i),r.rotation.z=e.rotation.y}),ze.forEach((e,t)=>{e.scale.setScalar(.6+(ft*.8+t*.13)%1*.8)})}return mt(0),{animate:mt,snapshot:()=>({time:ft,fishPositions:Ve.map(e=>e.position.toArray()),cascadeOffset:Fe.offset.y}),stats:{reference:`参考素材/室外花园效果图_20261109.png`,layout:`short-bridge-over-inlet_open-front-pool_continuous-mixed-flower-borders`,lawn:{outline:Ki,pathOutline:Gi,pockets:qi,lights:Ji,added:ct},plantingAudit:F,paths:j,pathStones:E,shrubs:w,florets:S,flowers:C,grasses:D,treeLeaves:O,lanterns:et,beds:$e,pond:{lobes:Ui,waterY:.17,fish:9,lilies:15,cascade:!0},bridge:{ends:[[Wi.x0,Wi.z],[Wi.x1,Wi.z]],width:Wi.width,arch:Wi.rise,rails:`continuous-curved`},instances:x,drawCalls:ut,ornamentalTrees:5,treeStyle:`branching-pointed-leaf-meshes-no-sphere-canopies`}}}function ha(){let e=Array.from({length:6},(e,t)=>{let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,64);return i.addColorStop(0,`#75c8ef`),i.addColorStop(1,`#d4edf4`),r.fillStyle=i,r.fillRect(0,0,64,64),t!==3&&(r.fillStyle=`#e7f7f9`,r.fillRect(7+t%3*5,12,24,4),r.fillRect(15+t%3*5,8,12,4),r.fillRect(40,22,14,3)),n}),t=new ct(e);t.colorSpace=Ee,t.magFilter=he,t.minFilter=Ue,t.generateMipmaps=!1,t.needsUpdate=!0;let n=new Be({color:`#a0dbea`,specular:`#e9fbff`,shininess:110,transparent:!0,opacity:.17,depthWrite:!1,side:2,envMap:t,combine:1,reflectivity:.38});n.name=`window-glass`;let r=new X({color:`#d9f7ff`,transparent:!0,opacity:.29,depthWrite:!1,toneMapped:!1});return r.name=`window-pixel-highlights`,{pane:n,sheen:r,reflection:t}}var ga=new a;function _a(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ga.copy(t),ga[r]=0,ga.normalize();let l=.5*o/(o+s),u=1-ga.angleTo(e)/c;return Math.sign(ga[n])===1?u*l:s/(o+s)+l+l*(1-u)}var va=class e extends Je{constructor(e=1,t=1,n=1,r=2,i=.1){let o=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,o,o,o),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},o===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let c=new a,l=new a,u=new a(e,t,n).divideScalar(2).subScalar(i),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new a,g=.5/o;for(let r=0,a=0;r<d.length;r+=3,a+=2)switch(c.fromArray(d,r),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[r+0]=u.x*Math.sign(c.x)+l.x*i,d[r+1]=u.y*Math.sign(c.y)+l.y*i,d[r+2]=u.z*Math.sign(c.z)+l.z*i,f[r+0]=l.x,f[r+1]=l.y,f[r+2]=l.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=_a(h,l,`z`,`y`,i,n),p[a+1]=1-_a(h,l,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-_a(h,l,`z`,`y`,i,n),p[a+1]=1-_a(h,l,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-_a(h,l,`x`,`z`,i,e),p[a+1]=_a(h,l,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-_a(h,l,`x`,`z`,i,e),p[a+1]=1-_a(h,l,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-_a(h,l,`x`,`y`,i,e),p[a+1]=1-_a(h,l,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=_a(h,l,`x`,`y`,i,e),p[a+1]=1-_a(h,l,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function ya(e,t=e=>e){let n=new L(.5,2),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e),a=1+.14*Math.sin(t*27+i*19)+.08*Math.sin(n*31-t*17);r.setXYZ(e,t*a,n*a,i*a)}n.computeVertexNormals();let i={soft:new va(1,1,1,2,.12),leaf:new L(.5,1),canopy:n,round:new G(.5,.5,1,12),pot:new G(.5,.36,1,12),stone:new G(.5,.54,1,7)},o=new Map,s=null;function c(e,n,r,c,l,u,d,f,p=0,m=0){let h=i[e];o.has(h)||o.set(h,new Map);let g=o.get(h);g.has(n)||g.set(n,[]);let _=t(new ye().compose(new a(u,d,f),new rt().setFromEuler(new Me(0,m,p)),new a(r,c,l)));g.get(n).push(_),s&&(h.boundingBox||h.computeBoundingBox(),s.union(h.boundingBox.clone().applyMatrix4(_)))}function l(e){let t=s,n=new ze;s=n;try{e()}finally{s=t}return n}function u(){for(let[t,n]of o)for(let[r,i]of n){let n=new g(t,r,i.length);i.forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=!0,n.receiveShadow=!0,n.computeBoundingSphere(),e.add(n)}}return{shape:c,finish:u,measure:l}}function ba(e,t,n){let r=[],i=new W({color:`#b77d4e`}),a=new W({color:`#e8bc61`}),o=0;function s(e,t,r,i,a,o,s,c){let l=new Z(new Je(t,r,i),c);l.position.set(a,o,s),l.castShadow=c!==n,e.add(l)}function c(o){let c=new M;c.position.set(o.x,aa(o.y),o.z),c.rotation.y=o.turn?Math.PI/2:0,e.add(c);let l=new M;c.add(l);let u=o.width,d=o.height*1.5;for(let e of[-u/2+.045,u/2-.045])s(l,.09,d,.09,e,d/2,0,i);for(let e of[.05,d-.05])s(l,u,.1,.09,0,e,0,i);s(l,u,.07,.075,0,.36,0,i);let f=new Z(new we(u-.18,d-.22),n);f.position.y=d/2,l.add(f),s(l,.055,.32,.07,u/2-.22,1.15,.075,a),s(c,u*2+.2,.12,.16,-u*.5,d+.07,0,i);let p={x:o.x,z:o.z,w:o.turn?.12:u,d:o.turn?u:.12,bottom:o.y,top:o.y+o.height};t.push(p),r.push({spec:o,leaf:l,block:p,open:!1,progress:0,blocked:!0})}function l(e,t){let{x:n,z:i,turn:a}=r.find(t=>t.spec.id===e).spec;return a?[n+(t[0]<n?-1.15:1.15),i]:[n,i+(t[1]<i?-1.15:1.15)]}function u(e,n){let i=r.find(t=>t.spec.id===e);return i?i.open&&Math.abs(n[0]-i.block.x)<i.block.w/2+.5&&Math.abs(n[1]-i.block.z)<i.block.d/2+.5?`occupied`:(i.open=!i.open,!i.open&&!i.blocked&&(t.push(i.block),i.blocked=!0,o++),i.open?`opening`:`closing`):`missing`}function d(e,n=!1){for(let i of r){let r=+!!i.open;if(i.progress=A.clamp(i.progress+Math.sign(r-i.progress)*e*(n?20:2),0,1),i.leaf.position.x=-i.progress*(i.spec.width+.12),i.progress===1&&i.blocked&&i.open){let e=t.indexOf(i.block);e>=0&&t.splice(e,1),i.blocked=!1,o++}}}function f(e){let t=r.find(t=>t.spec.id===e);return(t.open?`关闭`:`打开`)+t.spec.name}return{add:c,approach:l,toggle:u,animate:d,label:f,get revision(){return o},snapshot:()=>r.map(e=>({id:e.spec.id,open:e.open,progress:e.progress,blocked:e.blocked,level:e.spec.level,at:[e.spec.x,e.spec.z]}))}}function xa(e){let t=new M;t.name=`room-lighting`,e.add(t);let n=[],r=[],i=new W({color:`#8c684b`}),o=new W({color:`#fff0cf`,emissive:`#ffd493`,emissiveIntensity:.48}),c=new X({color:`#ffecc0`,toneMapped:!1});function l(e,n,r,i,a){let o=new Z(e,n);return o.position.set(r,i,a),t.add(o),o}let u=(e,t,n,r,i,a)=>l(new G(e,e,t,12),a,n,r,i);function d(e,t,r,s,d,f,p,m=!1){if(d=aa(d),f=t===`挑高客厅`?aa(f):sa(f,p[0])+.55,u(.13,.065,r,d-.035,s,i),u(.014,d-f-.23,r,(d+f+.2)/2-.04,s,i),m){l(new Je(.48,.38,.48),o,r,f,s);for(let e of[-.25,.25])l(new Je(.035,.43,.51),i,r+e,f,s);for(let e of[-.22,.22])l(new Je(.57,.045,.57),i,r,f+e,s)}else l(new G(.16,.34,.3,12,1,!0),o,r,f,s),u(.3,.035,r,f-.155,s,c);n.push({id:e,zone:t,kind:`pendant`,levels:p,position:new a(r,f-.22,s),target:new a(r,sa(p[0]===0?.8:4.7,p[0]),s),intensity:m?12:9,distance:m?9:5.5,color:`#ffd59b`})}function f(e,t,r,s,l,d){l=aa(l),u(.3,.07,r,l,s,i),u(.26,.12,r,l-.08,s,o),u(.23,.025,r,l-.15,s,c),n.push({id:e,zone:t,kind:`ceiling`,levels:[d],position:new a(r,l-.21,s),target:new a(r,sa(d?4.6:.8,d),s),intensity:12,distance:7,color:`#ffe4b5`})}function p(e,t,r,o,s,l,d){s=aa(s),l.y=t===`楼梯`?aa(l.y):sa(l.y,d),u(.1,.08,r,s+.07,o,i);let f=u(.075,.16,r,s-.03,o,i),p=l.clone().sub(new a(r,s,o)).normalize();f.quaternion.setFromUnitVectors(new a(0,-1,0),p),u(.055,.014,r+p.x*.12,s+p.y*.12,o+p.z*.12,c).quaternion.copy(f.quaternion),n.push({id:e,zone:t,kind:`spot`,levels:[d],position:new a(r,s-.12,o),target:l,intensity:24,distance:6,color:`#ffe5bd`})}function m(e,t,r,s,d,f){d=sa(d,f),u(.14,.045,r,d,s,i),u(.018,.33,r,d+.18,s,i),l(new G(.12,.23,.23,12,1,!0),o,r,d+.43,s),u(.2,.015,r,d+.305,s,c),n.push({id:e,zone:t,kind:`desk`,levels:[f],position:new a(r,d+.28,s),target:new a(r,d,s),intensity:2.8,distance:2.8,color:`#ffcd89`})}d(`living-a`,`挑高客厅`,-7,-5.2,9.8,6.3,[0,1],!0),d(`living-b`,`挑高客厅`,-7,-1.8,9.8,6.75,[0,1],!0),d(`living-c`,`挑高客厅`,-9,-3.5,9.22,5.9,[0,1],!0),d(`dining`,`餐桌`,4.2,-11.2,3.65,2.85,[0]),f(`entry`,`玄关`,3.6,8.6,3.57,0);for(let e of[8,10,12])d(`counter-`+e,`窗边长桌`,e,11.3,3.65,2.75,[0]);for(let e of[9.2,10.8])p(`island-`+e,`厨房岛台`,e,-10.9,3.52,new a(e,1.02,-10.9),0);for(let e of[8.5,11])p(`kitchen-`+e,`厨房操作台`,e,-14.05,3.52,new a(e,1,-14.9),0);for(let e of[0,1])p(`stairs-`+e,`楼梯`,13.5,4,3.45+e*3.74,new a(11.7,2+e*3.74,4),e);f(`study`,`书房`,5.8,-10.8,7.31,1),m(`study-desk`,`书桌`,7.15,-11.65,4.77,1),f(`bed`,`休息区`,3.3,8.6,7.31,1);for(let e of[1.1,5.5])m(`bedside-`+e,`床头`,e,7,4.6,1);f(`commons`,`共享平台`,5,.4,7.31,1);for(let e of[7.4,9.2])p(`activity-`+e,`活动区`,e,6.2,7.24,new a(e,4,6.2),1);let h=Array.from({length:4},()=>{let e=new le(`#ffdbab`,0,6,2);return e.castShadow=!1,t.add(e),e}),g=Array.from({length:2},()=>{let e=new s(`#ffe5bd`,0,6,.62,.65,2);return e.castShadow=!1,t.add(e,e.target),e}),_=1,v=-1,y=``;function b(e,t,i,o){if(_+=o,_<.22&&v===t&&y===i)return;_=0,v=t,y=i;let c=n.filter(e=>e.levels.includes(t)).sort((t,n)=>t.position.distanceToSquared(new a(...e))-n.position.distanceToSquared(new a(...e)));r.length=0;let l=(e,t)=>{t?(e.position.copy(t.position),e.color.set(t.color),e.intensity=t.intensity,e.distance=t.distance,e instanceof s&&e.target.position.copy(t.target),r.push(t.id)):e.intensity=0},u=c.filter(e=>e.kind!==`spot`),d=c.filter(e=>e.kind===`spot`);h.forEach((e,t)=>{e.visible=t<(i===`light`?2:4),l(e,e.visible?u[t]:void 0)}),g.forEach((e,t)=>{e.visible=i!==`light`,l(e,e.visible?d[t]:void 0)})}return b([3.6,.04,10],0,`balanced`,1),{update:b,dispose:()=>g.forEach(e=>e.shadow.dispose()),snapshot:()=>({fixtures:n.map(e=>({id:e.id,zone:e.zone,kind:e.kind,levels:e.levels,position:e.position.toArray()})),active:[...r],slots:6,renderedSlots:[...h,...g].filter(e=>e.visible).length,activeLights:[...h,...g].filter(e=>e.intensity>0&&e.visible).length})}}function Sa({box:e,soft:t,foliage:n},r=!0){let i=0,a=0,o=0,s=0,c=[`#367e53`,`#57995a`,`#79af62`];function l(e,t,r,i,o){for(let a=0;a<7;a++){let s=a*2.399,c=a?i*.27:0;for(let l=0;l<4;l++){let u=l*Math.PI/2;n(i*.19,i*.095,i*.19,e+Math.cos(s)*c+Math.cos(u)*i*.075,t+a%3*i*.08,r+Math.sin(s)*c+Math.sin(u)*i*.075,o)}n(i*.06,i*.07,i*.06,e+Math.cos(s)*c,t+.04+a%3*i*.08,r+Math.sin(s)*c,`#fff2bd`)}a++}function u(e,t,r,a=0){i++;for(let i=0;i<11;i++){let o=i*2.399,s=Math.sqrt(i/11)*r*.52;n(r*.52,r*.32,r*.45,e+Math.cos(o)*s,a+r*.32+i%3*.07,t+Math.sin(o)*s,c[i%3])}for(let n=0;n<6;n++){let i=n*2.399,o=Math.sqrt(n/6)*r*.37;l(e+Math.cos(i)*o,a+r*(.52+n%2*.12),t+Math.sin(i)*o,r*.58,[`#a0c8ed`,`#edbadb`,`#eee9ee`][n%3])}}if(r)for(let[e,t,n]of[[-12,6.5,1.25],[-10.8,7.4,1.15],[-8.1,8,1.25],[-5,6.3,1.2],[-3,7,1.1],[8.4,13.7,1.1],[11.7,13.8,1.25],[18,10,1.5],[20,11.3,1.4],[-24,23,1.4],[-22.7,24,1.3],[-24,-6,1.2],[19,-15,1.35],[-2,27,1.5]])u(e,t,n);function d(t,r,i,a,s=!1){o++;let u=.42;e(s?u:a,.35,s?a:u,t,r+.175,i,`#b57849`,`wood`),e(s?.48:a+.06,.07,s?a+.06:.48,t,r+.36,i,`#efd1a4`,`wood`),e(s?.31:a-.14,.025,s?a-.14:.31,t,r+.405,i,`#594c34`);for(let e=0;e<8;e++){let o=(e/7-.5)*(a-.22),u=t+(s?0:o),d=i+(s?o:0);n(.35,.28,.33,u,r+.49,d,c[e%3]),l(u,r+.64,d,.31,[`#e8a8c9`,`#d6e2fc`,`#fff0d2`][e%3])}}for(let e of[-8,-3,2])d(-21.35,0,e,2,!0);for(let e of[-11.7,-7.9,-3.8])d(e,3.9,6.88,1.8);if(r)for(let t=0;t<24;t++){let r=t/24*Math.PI*2,i=18+Math.sin(r)*4.8;if(Math.abs(i-18)<1.5)continue;let a=-15+Math.cos(r)*5.5;n(.52,.12,.38,a,.14,i,`#7c9b57`);for(let t=0;t<3;t++){let r=a+(t-1)*.13,o=.55+Bi()*.5;e(.025,o,.025,r,o/2,i,`#79965b`),n(.045,.24,.045,r,o+.07,i,`#a48248`),s++}}if(r)for(let[t,n]of[[-10,9],[-4,9],[12,14.4],[19,13],[-23,25],[-25,11],[17,-16]])for(let r=0;r<11;r++){let i=r*2.4;e(.025,.28+Bi()*.16,.035,t+Math.cos(i)*.25,.17,n+Math.sin(i)*.25,`#6b9750`,void 0,Math.sin(i)*.5)}for(let t=0;t<36;t++)for(let n of[-7.43,-1.77])e(.035,.012,.16,-10+t*.17,.064,n,`#f4e6c5`);for(let t=0;t<14;t++){let n=-9.7+t*.41;for(let t of[-6.7,-2.5])e(.09,.012,.09,n,.071,t,`#bd9860`,void 0,0,Math.PI/4),e(.045,.012,.045,n,.073,t,`#f1dcad`)}for(let t of[-8.6,-7.65,-6.7])e(.7,.018,.018,t,.881,-7.6,`#d7edf0`);for(let t=0;t<10;t++)e(.055,.012,.74,-6.55+t*.085,.878,-7.1,t%2?`#dfb36b`:`#f9e3a4`,`fabric`);t(.54,.46,.22,-7.4,1,-7.59,`#d7b5c1`,`fabric`),e(.4,.025,.015,-7.4,1,-7.47,`#f4dce4`),t(.2,.26,.2,-5.64,.86,-3.94,`#7eaeb7`);for(let t=0;t<4;t++){let n=t*2.4;e(.014,.24,.014,-5.64+Math.cos(n)*.05,1.05,-3.94+Math.sin(n)*.05,`#668b50`),l(-5.64+Math.cos(n)*.1,1.17,-3.94+Math.sin(n)*.1,.17,[`#efb7c8`,`#f9e7ae`][t%2])}for(let t=0;t<3;t++)e(.42,.045,.31,-7.25,.75+t*.05,-3.9,[`#6b9fac`,`#d7af6b`,`#ecd9af`][t]);for(let[t,n,r]of[[-11.7,-11.45,0],[3.6,-14.8,3.9],[6.3,-14.8,3.9],[8.8,-14.8,3.9]])for(let i=0;i<4;i++)for(let a=0;a<10;a++){let o=t-.89+a*.19,s=r+.3+i*.55;e(.085,.017,.008,o,s+.08,n+.191,`#f6e8c7`),e(.055,.045,.008,o,s-.025,n+.191,a%2?`#f4e6c6`:`#d8c9a6`)}for(let t=0;t<5;t++)for(let n=0;n<16;n++)e(.26,.2,.018,7.65+n*.28,1.28+t*.22,-15.32,(n+t)%4?`#d9e6db`:`#95c4ba`);for(let n of[9.45,10.05,10.65])e(.035,.25,.025,n,1.92,-15.24,`#7e8b78`),t(.14,.18,.035,n,1.75,-15.22,`#ad9271`);for(let e of[4.1,5.6])t(.65,.45,.18,e,8.46,-9.32,e<5?`#f1cf7d`:`#95c4bd`,`fabric`);for(let n of[4.35,5.25])t(.16,.18,.16,n,8.48,-11.2,`#faf1d7`),e(.1,.01,.1,n,8.578,-11.2,`#946b45`);return{hydrangeas:i,flowerHeads:a,planters:o,reeds:s,layout:`open-plan-preserved`}}function Ca(e){let t=new F().load(`./art/lakeside-panorama-v1.png`);t.colorSpace=Ee,t.magFilter=he,t.minFilter=b,t.wrapS=me,t.repeat.x=3;let n=new G(112,112,86,128,1,!0),r=new X({map:t,side:1,fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1});r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
diffuseColor.a*=smoothstep(0.,.035,vMapUv.y)*(1.-smoothstep(.91,1.,vMapUv.y));`)},r.customProgramCacheKey=()=>`pixel-distant-lakeside-v1`;let i=new Z(n,r);return i.name=`painted-distant-lake-mountain-forest`,i.position.y=21,i.rotation.y=.25,i.renderOrder=-2,e.add(i),{stats:{kind:`painted-360-panorama-with-3D-near-trees`,asset:`art/lakeside-panorama-v1.png`,radius:112,repeat:3,oldBallMountains:0},dispose:()=>{n.dispose(),r.dispose(),t.dispose()}}}function wa(e,t,n=0){let r=new we(2.6,2.4,32,30);r.rotateX(-Math.PI/2);let i=Float32Array.from(r.getAttribute(`position`).array),a=new W({color:`#edc669`,map:t,side:2}),o=new Z(r,a);o.name=`bed-draped-duvet`,o.position.set(3.3,4.79+n,9.1),o.castShadow=o.receiveShadow=!0,e.add(o);let s=new m({color:`#fff0bf`}),c=new Ne,l=new S(c,s);l.position.copy(o.position),e.add(l);let u=-1,d=(e,t,n)=>.58*n*Math.exp(-((e/.64)**2))*Math.exp(-(((t+.44)/1.05)**6));function f(e){let t=A.clamp(e,0,1);if(Math.abs(t-u)<.001)return;u=t;let n=r.getAttribute(`position`);for(let e=0;e<n.count;e++)n.setY(e,i[e*3+1]+d(i[e*3],i[e*3+2],t));n.needsUpdate=!0,r.computeVertexNormals(),r.computeBoundingSphere(),r.computeBoundingBox();let a=[];for(let e of[-1.16,-.8,-.4,0,.4,.8,1.16])for(let n=0;n<30;n++){let r=-1.16+n*2.32/30,i=-1.16+(n+1)*2.32/30;a.push(e,d(e,r,t)+.008,r,e,d(e,i,t)+.008,i)}for(let e of[-1.12,-.68,-.24,.2,.64,1.08])for(let n=0;n<32;n++){let r=-1.24+n*2.48/32,i=-1.24+(n+1)*2.48/32;a.push(r,d(r,e,t)+.008,e,i,d(i,e,t)+.008,e)}c.setAttribute(`position`,new T(a,3)),c.computeBoundingSphere()}return f(0),{update:f,snapshot:()=>({blend:u,bounds:{min:r.boundingBox.min.clone().add(o.position).toArray(),max:r.boundingBox.max.clone().add(o.position).toArray()},centreHeight:4.79+n+d(0,-.44,u),neckEdgeZ:7.9})}}function Ta(e,t,n,r,i,o=()=>{}){let s=`#cf985c`,c=.315,u=0,d=0,f=0;for(let e of[-1,1])for(let n=0;n<16;n++)for(let r=0;r<41;r++){let i=.27+n*.52,a=-12.6+r*.435+(n%2?.17:0);if(a>4.95)continue;let o=-7+e*i*Math.cos(c),s=10.06-i*Math.sin(c)+.125,l=[`#637da1`,`#7187a8`,`#5b7296`,`#7a91b0`][(n*7+r*3)%4];t(.575,.06,.462,o,s,a,l,void 0,-e*c),u++,t(.028,.014,.425,o+e*.255*Math.cos(c),s-.255*Math.sin(c)+.037,a,`#a3b5cd`,void 0,-e*c)}for(let e=0;e<42;e++)t(.34,.21,.45,-7,10.22,-12.85+e*.435,e%3?`#dda35d`:`#e8b975`,`wood`);for(let e of[-1,1])n([-7+e*8.1,7.45,-13],[-7+e*8.1,7.45,5.1],.2,s);for(let e of[-13,5.1])for(let t of[-1,1])n([-7,10.14,e],[-7+t*8.1,7.48,e],.22,s);for(let t of[-12.86,4.96]){let r=new Ne;r.setAttribute(`position`,new T([-15.1,aa(7.38),t,-7,aa(10.05),t,1.1,aa(7.38),t],3)),r.setIndex([0,1,2]),r.computeVertexNormals();let a=new Z(r,i);a.name=`roof-glazed-gable`,e.add(a),n([-15.1,7.42,t],[1.1,7.42,t],.16,s);for(let e of[-13,-10,-7,-4,-1]){let r=10.05-Math.abs(e+7)*Math.tan(c)-.06;n([e,7.42,t],[e,r,t],.13,s)}n([-12.4,8.24,t],[-1.6,8.24,t],.11,s)}o();let p=[];for(let e of[1.8,8.2])for(let n of[-14.3,-8.5])p.push([e,n]),t(.26,2.85,.26,e,9.065,n,s,`wood`),t(.42,.16,.42,e,7.73,n,`#b59773`,`stone`),t(.33,.16,.33,e,10.53,n,`#e0b278`,`wood`);for(let e of[1.8,8.2])t(.23,.28,6.8,e,10.36,-11.4,s,`wood`);for(let e of[-14.3,-8.5])t(7.35,.28,.23,5,10.36,e,s,`wood`);for(let e=0;e<9;e++)t(7.35,.19,.13,5,10.6,-14.55+e*.79,`#e1b67c`,`wood`);for(let[e,t]of p){let r=e<5?1:-1,i=t<-11?1:-1;n([e,9.6,t],[e+r*.7,10.32,t],.13,s),n([e,9.6,t],[e,10.32,t+i*.7],.13,s)}let m=new W({color:`#695a30`}),h=0;function g(t,n=.024){let r=new l(new be(t.map(e=>new a(e.x,sa(e.y,2),e.z))),32,n,5,!1),i=new Z(r,m);i.castShadow=!0,e.add(i),h++}for(let[e,t]of p)g(Array.from({length:14},(n,r)=>{let i=r/13;return new a(e+Math.cos(i*15)*.15,7.8+i*2.9,t+Math.sin(i*15)*.15)}));for(let e=0;e<5;e++){let t=-14.1+e*1.28;g(Array.from({length:20},(e,n)=>new a(1.8+n*6.4/19,10.72+Math.sin(n*.6)*.06,t+Math.sin(n*.9)*.15)),.02);for(let i=0;i<15;i++){let a=1.85+i*.455,o=t+Math.sin(i*1.9)*.22;for(let e=0;e<3;e++){let t=e*2.1+i;r(.31,.07,.32,a+Math.cos(t)*.14,10.76+e*.015,o+Math.sin(t)*.18,[`#5a983c`,`#79b545`,`#98c957`][(i+e)%3]),d++}if(i%4==e%4){let e=10.45;n([a,10.7,o],[a,e,o],.016,`#718347`);for(let t=0;t<4;t++)for(let n=0;n<4-t;n++){let i=n*2.4+t;r(.09,.095,.09,a+Math.cos(i)*(.11-t*.022),e-t*.09,o+Math.sin(i)*(.11-t*.022),[`#805397`,`#9b6eb3`,`#6a448b`][(n+t)%3]),f++}}}}return{roof:{tiles:u,finish:`staggered-blue-grey-slate`,timberLining:!0,ridgeCaps:42,glazedGables:2},pergola:{posts:p.length,mainBeams:4,rafters:9,braces:8,vineTubes:h,leaves:d,grapes:f,top:sa(10.79,2)}}}function Ea(e,t,n,r){let i=new M;i.name=`entry-and-flower-veranda`,e.add(i);let o=ya(i),s=new Map,c=new Map,l=new Je(1,1,1),u=new G(.5,.5,1,8),d=new lt;d.moveTo(0,-.52),d.lineTo(-.3,-.26),d.lineTo(-.5,.1),d.lineTo(-.33,.4),d.lineTo(0,.3),d.lineTo(.33,.4),d.lineTo(.5,.1),d.lineTo(.3,-.26),d.closePath();let f=new fe(d),p=document.createElement(`canvas`);p.width=p.height=64;let m=p.getContext(`2d`);m.fillStyle=`#d9e9ba`,m.fillRect(0,0,64,64),m.strokeStyle=`#8ba76f`,m.lineWidth=2,m.beginPath(),m.moveTo(32,4),m.lineTo(32,61);for(let e of[16,27,39,50])m.moveTo(32,e),m.lineTo(7,e-11),m.moveTo(32,e),m.lineTo(57,e-11);m.stroke(),m.fillStyle=`#edfacd`;for(let e=0;e<18;e++)m.fillRect(e*19%61,e*29%61,2,2);let h=new ge(p);h.colorSpace=Ee,h.magFilter=he;let _=[`#458f3e`,`#5fa443`,`#7ab34d`,`#99c765`].map(e=>new W({color:e,map:h,side:2})),v=(e,t,r=!1)=>{let i=e+t+r,a=s.get(i);return a||(a=new W({color:e,map:t?n[t]:null,side:2,emissive:r?`#ffd18a`:`#000000`,emissiveIntensity:r?.48:0}),s.set(i,a)),a};function y(e,t,n,r,i){c.has(e)||c.set(e,new Map);let a=c.get(e);a.has(t)||a.set(t,[]),a.get(t).push(new ye().compose(n,r,i))}function b(e,t,n,r,i,o,s,c,u=0,d=0){y(l,v(s,c),new a(r,i,o),new rt().setFromEuler(new Me(0,d,u)),new a(e,t,n))}function x(e,t,n,r){let i=new a(...e),o=new a(...t),s=o.clone().sub(i);y(u,v(r),i.add(o).multiplyScalar(.5),new rt().setFromUnitVectors(new a(0,1,0),s.clone().normalize()),new a(n,s.length(),n))}let S=`#bc8148`,C=`#e1b273`,w=`#855433`,T=`#c99d50`,E=[`#468849`,`#5b9a47`,`#79ad4e`,`#96bf63`],D=0,ee=0,O=0,k=0,A=0,j=0,N=0;function te(e,t,n,r,i,o,s,c=!0){let l=Math.abs(Math.floor(Math.sin(s*47.13)*917))%4;y(f,_[l],new a(e,t,n),new rt().setFromEuler(c?new Me(-Math.PI/2+.16*Math.sin(s*2.13),.16*Math.sin(s*1.7),o):new Me(.12,o,.22*Math.sin(s))),new a(r,i,1)),c?D++:ee++}function ne(e,t,n,r,i){O++;for(let a=0;a<5;a++){let s=a*Math.PI*2/5;o.shape(`leaf`,v(i),r*.51,r*.23,r*.51,e+Math.cos(s)*r*.23,t,n+Math.sin(s)*r*.23)}o.shape(`leaf`,v(`#f2ce67`),r*.22,r*.21,r*.22,e,t+.035,n)}function P(e,t=.028){for(let n=1;n<e.length;n++)x(e[n-1],e[n],t,`#71814a`),k++}function F(e,n,r=.65,i=`#e5cf9f`,a=0){A++,a<.1&&t.push({x:e,z:n,w:r*.95,d:r*.95,bottom:a,top:a+r*2.15}),o.shape(`pot`,v(i,`stone`),r*.85,r,r*.85,e,a+r/2,n),o.shape(`round`,v(`#fff0d1`),r*.96,.075,r*.96,e,a+r,n),o.shape(`round`,v(`#655338`),r*.79,.03,r*.79,e,a+r+.025,n);for(let t=0;t<12;t++){let i=t*2.399,s=r*(.12+t%3*.18),c=e+Math.cos(i)*s,l=n+Math.sin(i)*s;x([e,a+r,n],[c,a+r*(1.4+t%3*.13),l],.018,`#61944a`),o.shape(`leaf`,v(E[t%4],`leaf`),r*.37,r*.9,r*.2,c,a+r*1.45,l,Math.cos(i)*.66,i),t%4==0&&ne(c,a+r*1.94,l,r*.47,[`#e8aed2`,`#faf0d4`,`#c3b7e7`][t%3])}}let re=4.65,I=4.69;for(let e of[2.2,5.2])b(.25,5.17,.34,e,2.625,12,S,`wood`),b(.34,.12,.37,e,.1,12,`#bba889`,`stone`),b(.32,.16,.36,e,4.78,12,C,`wood`),b(.28,.11,.33,e,5.18,12,C,`wood`);b(3.28,.18,.36,3.7,5.28,12,S,`wood`),b(2.93,.12,.25,3.7,4.745,12,C,`wood`),y(new we(2.72,.49),r,new a(3.7,4.995,12),new rt,new a(1,1,1));for(let e of[2.8,3.7,4.6])b(.055,.49,.075,e,4.995,12,C,`wood`);for(let e of[-1,1]){let n=3.7+e*1.34,i=12.7,o=1.34;t.push({x:n,z:i,w:.19,d:1.4200000000000002,bottom:.04,top:I});for(let e of[i-o/2,13.37])b(.17,re,.12,n,2.365,e,S,`wood`);for(let[e,t]of[[.13,.18],[.87,.11],[3.22,.08],[4.62,.15]])b(.17,t,o,n,e,i,C,`wood`);b(.15,.62,1.21,n,.49,i,w,`wood`),b(.175,.46,1.04,n,.49,i,C,`wood`);for(let[e,t]of[[2.04,2.28],[3.92,1.29]])y(new we(1.2000000000000002,t),r,new a(n,e,i),new rt().setFromAxisAngle(new a(0,1,0),Math.PI/2),new a(1,1,1));b(.19,4.45,.05,n,2.36,i,C,`wood`);for(let e of[-1,1]){let t=n+e*.145,r=13.129999999999999;b(.035,.79,.12,t,1.96,r,`#735a38`),x([t+e*.065,1.61,r],[t+e*.065,2.31,r],.052,T);for(let n of[1.63,2.29])b(.1,.045,.065,t+e*.04,n,r,T)}for(let e of[.52,2.35,4.18])x([n,e-.085,12.04],[n,e+.085,12.04],.075,T)}let L=document.createElement(`canvas`);L.width=640,L.height=120;let R=L.getContext(`2d`);R.fillStyle=`#754e2e`,R.fillRect(0,0,640,120),R.fillStyle=`#e1b777`,R.fillRect(6,6,628,108),R.fillStyle=`#fff1d1`,R.fillRect(12,12,616,96),R.fillStyle=`#67452b`,R.font=`bold 55px "Microsoft YaHei",sans-serif`,R.textAlign=`center`,R.textBaseline=`middle`,R.fillText(`锦鲤兔的小窝`,320,61);let z=new ge(L);z.colorSpace=Ee,z.magFilter=he;let ie=new Z(new we(1.74,.327),new W({map:z}));ie.position.set(3.7,5.04,12.205),i.add(ie),F(-20.65,-9.2,.78,`#e7c59b`),F(-15.2,-9.7,.64,`#88b9ad`),F(-20.65,-1.1,.67,`#cfaa80`),F(-15.15,-3.9,.57,`#e3ce9f`),F(-15.3,5.6,.62,`#8ab7b0`),t.push({x:-18.15,z:-9.48,w:2.15,d:.52,bottom:0,top:.92}),b(2.15,.1,.52,-18.15,.88,-9.48,C,`wood`);for(let e of[-19.03,-17.27])for(let t of[-9.63,-9.33])b(.09,.83,.09,e,.42,t,S,`wood`);for(let e=0;e<3;e++)b(.43,.052,.3,-18.45,.97+e*.055,-9.46,[`#96b8ac`,`#d9b577`,`#eee2c2`][e]);F(-17.65,-9.48,.25,`#f3e4c3`,.95),o.shape(`soft`,v(`#8bb6bb`),.24,.39,.24,-18.94,1.12,-9.46);for(let e of[-18.75,-17.3])o.shape(`soft`,v(e<-18?`#e7bba0`:`#a3c5bb`,`fabric`),.6,.42,.22,e,.93,3.94,0,0);b(.72,.035,.65,-18.1,.6,3.7,`#c9b5d3`,`fabric`);for(let e=0;e<8;e++)b(.028,.014,.62,-18.55+e*.084,.625,3.7,`#eee5cf`);b(.9,.035,.57,-18.55,.89,-5.82,w,`wood`),b(.81,.015,.49,-18.55,.915,-5.82,`#cba36e`,`wood`),o.shape(`soft`,v(`#e4ede0`),.28,.25,.28,-18.68,1.06,-5.82),o.shape(`round`,v(`#afbe9a`),.21,.035,.21,-18.68,1.2,-5.82),x([-18.6,1.08,-5.82],[-18.39,1.15,-5.82],.08,`#e4ede0`);for(let e of[-5.98,-5.65])o.shape(`round`,v(`#fff2d8`),.14,.15,.14,-18.27,.995,e),o.shape(`round`,v(`#a57445`),.105,.013,.105,-18.27,1.077,e);t.push({x:-20.8,z:6.05,w:.65,d:.65,bottom:0,top:.7}),b(.65,.075,.65,-20.8,.66,6.05,C,`wood`);for(let e of[-.23,.23])for(let t of[-.23,.23])b(.055,.64,.055,-20.8+e,.32,6.05+t,S,`wood`);o.shape(`soft`,v(`#e6dabd`),.21,.31,.21,-20.8,.86,6.05);for(let e=0;e<3;e++)x([-20.8,.97,6.05],[-20.97+e*.16,1.36+e*.04,6.05],.015,`#759549`),ne(-20.97+e*.16,1.36+e*.04,6.05,.22,[`#fff1cc`,`#eab2cf`,`#c7b6df`][e]);let B=aa(3.4),V={cols:19,rows:43,x0:-21.94,x1:-14.06,z0:-11.03,z1:7.02};for(let e=0;e<V.rows;e++)for(let t=0;t<V.cols;t++){let n=e*V.cols+t,r=V.x0+t*(V.x1-V.x0)/(V.cols-1)+.09*Math.sin(n*11.31),i=V.z0+e*(V.z1-V.z0)/(V.rows-1)+.09*Math.sin(n*5.73),a=.86+.1*Math.sin(n*7.37);te(r,B+.11+.075*Math.sin(n*1.7),i,a,a*1.06,n*2.399,n),(e+t)%3==0&&te(r+.12,B+.22,i-.08,.67,.72,n*1.81,n+1),(e*3+t)%19==0&&ne(r,B+.2,i,.27,[`#f5d5e5`,`#eee2f3`,`#fff0d6`][n%3])}for(let e of[-21.8,-19.5,-17.1,-14.4])P(Array.from({length:27},(t,n)=>[e+Math.sin(n*.9)*.14,B+.025,-10.8+n*.67]),.045);for(let e of[-9.8,-5.2,.1,5.8]){P(Array.from({length:25},(t,n)=>{let r=n/24;return[-21.6+Math.cos(r*20)*.19,.35+r*(B-.2),e+Math.sin(r*20)*.19]}),.036);for(let t=0;t<18;t++){let n=t/17;te(-21.85+Math.sin(t)*.1,.65+n*(B-.65),e+.18*Math.cos(t),.36,.44,-Math.PI/2,t,!1)}}for(let e=0;e<34;e++){let t=e<23,n=t?-22.02:-21.75+(e-23)*.71,r=t?-10.6+e*.78:7.13,i=.38+e%5*.12;P(Array.from({length:7},(t,a)=>[n+.075*Math.sin(a*1.5+e),B-a*i/6,r+.065*Math.sin(a+e)]),.018);for(let a=0;a<5;a++)te(n+.09*Math.sin(a+e),B-.13-a*i/5,r,.29,.32,t?-Math.PI/2:0,e+a,!1),e%3==0&&a>1&&ne(n,B-.16-a*i/5,r,.19,e%2?`#d4b4e5`:`#fff0d4`)}for(let[e,t]of[[-20.6,-8.6],[-15,-8.6],[-20.6,4.8]]){j++;let n=B-.88;for(let r of[-.19,.19])x([e,B-.1,t],[e+r,n+.24,t],.015,w);o.shape(`pot`,v(`#d3ad7d`),.43,.34,.43,e,n,t);for(let r=0;r<8;r++){let i=r*2.4;o.shape(`leaf`,v(E[r%4]),.26,.34,.16,e+Math.cos(i)*.2,n+.17,t+Math.sin(i)*.2,0,i),te(e+Math.cos(i)*.25,n-.19,t+Math.sin(i)*.25,.23,.3,i,r,!1)}}for(let e of[-8.6,-2,4.8]){N++;let t=B-.62;x([-18,B-.16,e],[-18,t+.24,e],.025,w),o.shape(`soft`,v(`#ffe2a6`,void 0,!0),.37,.42,.37,-18,t,e);for(let n of[-.25,.25])b(.49,.055,.49,-18,t+n,e,S,`wood`);for(let n of[-.2,.2])for(let r of[-.2,.2])b(.035,.49,.035,-18+n,t,e+r,w)}o.finish();let ae=0;for(let[e,t]of c)for(let[n,r]of t){let t=new g(e,n,r.length);r.forEach((e,n)=>t.setMatrixAt(n,e)),t.castShadow=!0,t.receiveShadow=!0,t.computeBoundingSphere(),i.add(t),ae+=r.length}return{entrance:{doorHeight:re,doorTop:I,facadeBeam:aa(3.6),clearWidth:2.49,openLeaves:2,transom:!0,brassHandles:4,plaque:!0,leafColliders:[{x:2.36,z:12.7},{x:5.04,z:12.7}]},pavilion:{roofY:B,roofBounds:{x0:-22.05,x1:-13.95,z0:-11.25,z1:7.25},grid:V,roofLeaves:D,edgeLeaves:ee,vineSegments:k,flowerHeads:O,planters:A,hangingPots:j,lanterns:N,teaSet:!0,benchCushions:2,instances:ae},groupName:i.name}}function Da(e,t,n,r,i,o,s){let c=new M;c.name=`ai-lab`,c.position.set(xt.x,0,xt.z),c.rotation.y=xt.rotation*Math.PI/180,e.add(c);let l=new Je(1,1,1),u=new we(1,1),d=new X({visible:!1}),f=[],p=new M,m=new Map,h=new Map;c.add(p);let _=`#f0d0a2`,v=`#ffe0ab`,y=`#c4925e`,b=`#fff7e5`,x=(e,t)=>{let n=e+t;return m.has(n)||m.set(n,new W({color:e,map:t?o[t]:null})),m.get(n)};function S(e,t,n,r,i,o,s,c,l,u=0){let d=h.get(e);d||(d=new Map,h.set(e,d));let f=x(c,l),p=d.get(f)??[];d.set(f,p),p.push(new ye().compose(new a(i,o,s),new rt().setFromAxisAngle(new a(0,0,1),u),new a(t,n,r)))}function C(e,n,r,i,a,o){let s=gt(e,n);t.push({x:s[0],z:s[1],w:r,d:i,bottom:a,top:o,yaw:c.rotation.y})}function w(e,t,n,r,i,a,o,s=Math.PI){let c=document.createElement(`canvas`);c.width=768,c.height=Math.round(768*o/a);let l=c.getContext(`2d`);l.imageSmoothingEnabled=!1,t(l,c.width,c.height);let u=new ge(c);u.colorSpace=Ee,u.magFilter=he;let d=new X({map:u,toneMapped:!1}),f=new Z(new we(a,o),d);return f.position.set(n,r,i),f.rotation.y=s,e.add(f),f}function E(e,t,n,r,i,a,o,s=`#fff0d0`,c=`#67482e`,l=Math.PI){return w(e,(e,n,r)=>{e.fillStyle=`#a47b4b`,e.fillRect(0,0,n,r),e.fillStyle=s,e.fillRect(5,5,n-10,r-10),e.fillStyle=c,e.font=`bold ${Math.min(r*.6,96)}px "Microsoft YaHei",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n/2,r/2,n-30)},n,r,i,a,o,l)}function D(e,t,n,r,i,a,o=0){let c=new Z(u,s);return c.position.set(t,n,r),c.rotation.y=o,c.scale.set(i,a,1),e.add(c),c}function ee(e,t,r,i,a,s,c){let l=o.floor.clone();l.repeat.set(i/2,a/2),l.needsUpdate=!0;let u=new Z(new we(i,a),new W({map:l,color:`#fff9ec`}));u.position.set(t,s,r),u.rotation.x=-Math.PI/2,u.receiveShadow=!0,u.userData.level=Ct(c),e.add(u),n.push(u)}function O(e,t,n,o,s,l,u,f){let p=gt(o,l),m=gt(...f),h=Ct(u);i.push({id:e,label:t,kind:n,at:new a(p[0],s,p[1]),approach:m,level:h,labFloorId:pt[u].id});let g=new Z(new Je(n===`lift`?1.9:2,1.9,.8),d);g.position.set(o,s,l),g.userData.hotspot=e,g.userData.level=h,c.add(g),r.push(g)}function k(e,t,n,r,i=.65){e.shape(`pot`,x(`#fff0d5`),i*.82,i,i*.82,t,n+i/2,r),e.shape(`round`,x(`#ead7b5`),i*.94,.07,i*.94,t,n+i,r),e.shape(`round`,x(`#6d5738`),i*.76,.035,i*.76,t,n+i+.03,r);for(let a=0;a<12;a++){let o=a*2.399,s=i*(.1+a%3*.075),c=i*(.65+a%4*.13);e.shape(`leaf`,x([`#669d50`,`#88b260`,`#a3c478`][a%3]),i*.32,c,i*.14,t+Math.cos(o)*s,n+i+c*.35,r+Math.sin(o)*s,Math.cos(o)*.52,o)}}function A(e,t,n,r,i){e.shape(`round`,x(i),.14,.17,.14,t,n+.085,r),e.shape(`round`,x(`#8e6942`),.11,.01,.11,t,n+.173,r)}function j(e,t,n){e.fillStyle=`#a9dbe6`,e.fillRect(0,0,t,n),e.fillStyle=`#e7f2e7`,e.fillRect(t*.12,n*.13,t*.22,n*.07),e.fillRect(t*.18,n*.09,t*.11,n*.11);for(let[r,i]of[[.62,`#92bd9c`],[.82,`#7da990`]])e.fillStyle=i,e.beginPath(),e.moveTo(0,n),e.lineTo(t*.27,n*(1-r)),e.lineTo(t*.57,n*.67),e.lineTo(t*.73,n*.3),e.lineTo(t,n*.72),e.lineTo(t,n),e.fill();e.fillStyle=`#8fbbce`,e.fillRect(0,n*.76,t,n*.24),e.fillStyle=`#d7e7c1`,e.fillRect(0,n*.72,t,n*.06)}function N(e,t,n,r){if(t.fillStyle=`#f8f5e9`,t.fillRect(0,0,n,r),e===`web`){t.fillStyle=`#91b5be`,t.fillRect(0,0,n,r*.12);for(let e=0;e<3;e++)t.fillStyle=[`#e9bc9e`,`#e9d592`,`#dce5be`][e],t.beginPath(),t.arc(24+e*26,r*.06,8,0,7),t.fill();t.save(),t.translate(n*.06,r*.2),j(t,n*.51,r*.58),t.restore(),t.fillStyle=`#d0d3c8`;for(let e=0;e<4;e++)t.fillRect(n*.64,r*(.22+e*.13),n*(e===0?.28:.24),r*.055);t.fillStyle=`#9ebc92`,t.fillRect(n*.64,r*.8,n*.22,r*.08)}if((e===`video`||e===`image`)&&(j(t,n,r),e===`video`&&(t.fillStyle=`#ffffffda`,t.beginPath(),t.arc(n*.5,r*.5,r*.19,0,7),t.fill(),t.fillStyle=`#607b7d`,t.beginPath(),t.moveTo(n*.475,r*.39),t.lineTo(n*.475,r*.61),t.lineTo(n*.57,r*.5),t.fill())),e===`article`){t.fillStyle=`#adc6c7`,t.fillRect(n*.1,r*.13,n*.62,r*.09);for(let e=0;e<5;e++)t.fillStyle=e%2?`#d3d9d0`:`#c6d0c9`,t.fillRect(n*.1,r*(.32+e*.11),n*(e===4?.52:.78),r*.045);t.fillStyle=`#aec2a3`,t.fillRect(n*.65,r*.78,n*.22,r*.09)}if(e===`game`){t.fillStyle=`#9fd5e0`,t.fillRect(0,0,n,r),t.fillStyle=`#c2d9a2`,t.fillRect(0,r*.82,n,r*.18);for(let[e,i,a]of[[.04,.65,.3],[.48,.48,.25],[.79,.3,.18]])t.fillStyle=`#97b86b`,t.fillRect(n*e,r*i,n*a,r*.06),t.fillStyle=`#c8a070`,t.fillRect(n*e,r*(i+.06),n*a,r*.05);t.fillStyle=`#edc08a`,t.fillRect(n*.27,r*.42,n*.085,r*.15),t.fillStyle=`#6c6656`,t.fillRect(n*.285,r*.45,6,7),t.fillRect(n*.32,r*.45,6,7)}if(e===`repo`){t.strokeStyle=`#77938b`,t.lineWidth=r*.04,t.beginPath(),t.moveTo(n*.28,r*.75),t.lineTo(n*.28,r*.3),t.lineTo(n*.66,r*.3),t.stroke();for(let[e,i]of[[.28,.75],[.28,.3],[.66,.3]])t.fillStyle=`#f8f1dc`,t.beginPath(),t.arc(n*e,r*i,r*.095,0,7),t.fill(),t.stroke();t.fillStyle=`#c3cbbb`;for(let e=0;e<3;e++)t.fillRect(n*.52,r*(.59+e*.1),n*.27,r*.035)}}function te(e,t,n,r,i){S(e,3.5,1.35,.1,n,r,i,`#e3bf88`,`wood`),w(e,(e,n,r)=>{if(e.fillStyle=`#f8ecd5`,e.fillRect(0,0,n,r),t%3==0){let t=[[.2,.53],[.47,.3],[.72,.49],[.49,.73]];e.strokeStyle=`#a1ab83`,e.lineWidth=5,e.beginPath(),t.forEach(([t,i],a)=>a?e.lineTo(t*n,i*r):e.moveTo(t*n,i*r)),e.closePath(),e.stroke(),t.forEach(([t,i],a)=>{e.fillStyle=[`#9bb48a`,`#b2c8bf`,`#d8bd7c`,`#b4ae8b`][a],e.beginPath(),e.arc(t*n,i*r,r*.12,0,7),e.fill()})}else if(t%3==1){e.fillStyle=`#9aa6a3`,e.beginPath(),e.roundRect(n*.27,r*.28,n*.46,r*.48,20),e.fill(),e.fillStyle=`#f7f2dd`,e.fillRect(n*.36,r*.41,n*.1,r*.05),e.fillRect(n*.39,r*.36,n*.035,r*.16);for(let[t,i]of[[.6,.44],[.64,.54]])e.beginPath(),e.arc(n*t,r*i,11,0,7),e.fill()}else for(let t=0;t<3;t++)e.strokeStyle=`#c0a279`,e.lineWidth=8,e.strokeRect(n*(.06+t*.31),r*.18,n*.26,r*.63),e.save(),e.translate(n*(.07+t*.31),r*.2),j(e,n*.24,r*.59),e.restore()},n,r,i-.06,3.3,1.18)}let ne=[];if(!pt.length)return E(c,`AI实验室 · 暂停开放`,0,1.3,-5.2,4,.7),{group:c,update:()=>{},clampCamera:()=>{},snapshot:()=>({enabled:!1,floors:0,position:[xt.x,xt.z],rotation:xt.rotation})};S(c,12.4,.16,10.3,0,-.07,0,`#e5d6b7`,`stone`),pt.forEach((e,t)=>{let n=new M,r=Et(t),i=ya(n);n.name=`lab-storey-`+e.id,c.add(n),f.push(n),ne.push(i),S(n,12.35,.2,10.35,0,r-.11,0,`#e8c99a`,`wood`),ee(n,0,0,12,10,r+.013,t),S(n,12.15,.12,10.15,0,r+3.48,0,`#f2e4ca`);for(let e of[-5.05,5.05])S(n,12.5,.27,.3,0,r+3.36,e,_,`wood`),S(n,12.5,.075,.34,0,r+3.53,e,v,`wood`),S(n,12.5,.09,.3,0,r+.1,e,`#e9c694`,`wood`);for(let e of[-6.03,6.03])S(n,.3,.27,10.4,e,r+3.36,0,_,`wood`),S(n,.34,.07,10.4,e,r+3.53,0,v,`wood`);for(let e of[-6,-3.65,-2,2,6])for(let i of[-5,5])i===-5&&Math.abs(e)===2&&t>0||(S(n,.3,3.4,.3,e,r+1.78,i,_,`wood`),S(n,.4,.12,.4,e,r+.16,i,v,`wood`),S(n,.43,.12,.43,e,r+3.17,i,`#efca93`,`wood`),C(e,i,.3,.3,r,r+3.6));if(t>0)for(let e of[-.43,2.78])S(n,.2,3.3,.2,e,r+1.75,-5,_,`wood`),C(e,-5,.2,.2,r,r+3.6);for(let e of[-6,-3.65])S(n,.16,3.3,.15,e,r+1.73,-5.17,v,`wood`);S(n,2.3,.15,.16,-4.83,r+3.02,-5.17,v,`wood`),S(n,2.05,2.95,.1,-4.83,r+1.66,-5.08,`#b4a58a`);let a=w(n,(e,t,n)=>{e.fillStyle=`#a99b80`,e.fillRect(0,0,t,n),e.strokeStyle=`#d5c2a0`,e.lineWidth=8,e.strokeRect(7,7,t-14,n-14),e.strokeStyle=`#82775f`,e.lineWidth=4,e.beginPath(),e.moveTo(t*.5,0),e.lineTo(t*.5,n),e.stroke(),e.strokeStyle=`#fffbe8`,e.lineWidth=9,e.strokeRect(t*.29,n*.39,t*.42,n*.27),e.fillStyle=`#fffbe8`;for(let r of[.43,.57])e.beginPath(),e.arc(t*r,n*.46,11,0,7),e.fill(),e.fillRect(t*(r-.019),n*.5,t*.038,n*.11);e.beginPath(),e.moveTo(t*.4,n*.27),e.lineTo(t*.4,n*.35),e.moveTo(t*.36,n*.3),e.lineTo(t*.4,n*.27),e.lineTo(t*.44,n*.3),e.moveTo(t*.6,n*.35),e.lineTo(t*.6,n*.27),e.moveTo(t*.56,n*.32),e.lineTo(t*.6,n*.35),e.lineTo(t*.64,n*.32),e.stroke()},-4.83,r+1.6,-5.14,2.02,2.84);a.name=`lab-lift-exterior`,C(-4.83,-5,2.05,.13,r,r+3.6);let o=t===0?[[-2.53,1.94],[3.77,4.18]]:[[-2.06,3],[1.17,3],[4.42,3]];for(let[e,t]of o)D(n,e,r+1.72,-5,t,3),C(e,-5,t,.13,r,r+3.6),S(n,t,.1,.12,e,r+.26,-5.08,v,`wood`);if(t===0){for(let e of[-1.5,1.5])S(n,.2,3.08,.22,e,r+1.54,-5,_,`wood`),C(e,-5,.2,.22,r,r+3.1);S(n,3.3,.2,.32,0,r+3,-5,_,`wood`),S(n,2.95,.1,.18,0,r+2.85,-5.08,v,`wood`),D(n,0,r+3.2,-5,2.8,.38);for(let e of[-1.35,1.35]){for(let t of[-6.17,-4.94])S(n,.14,2.8,.12,e,r+1.43,t,_,`wood`);for(let t of[.16,.78,2.2,2.77])S(n,.15,.105,1.24,e,r+t,-5.55,v,`wood`);S(n,.14,.48,1.12,e,r+.43,-5.55,`#d7ac72`,`wood`),D(n,e,r+1.49,-5.55,1.1,1.35,Math.PI/2),D(n,e,r+2.47,-5.55,1.1,.43,Math.PI/2);for(let t of[-1,1])S(n,.05,.62,.05,e+t*.15,r+1.28,-5.96,`#b78f4f`);C(e,-5.55,.14,1.25,r,r+2.85)}}for(let e of[-6,6]){for(let t of e>0?[-2.5,-1.3,1.3,2.5]:[-2.5,0,2.5])S(n,.16,3.3,.15,e,r+1.7,t,_,`wood`);if(e>0)for(let t of[-3.15,3.15])D(n,e,r+1.74,t,3.7,3,Math.PI/2);else D(n,e,r+1.74,0,9.8,3,Math.PI/2);e<0?C(e,0,.14,10,r,r+3.6):(C(e,-3.15,.14,3.7,r,r+3.6),C(e,3.15,.14,3.7,r,r+3.6));for(let t of[-3.7,3.7])S(n,.12,.11,2.5,e,r+.3,t,v,`wood`)}S(n,12,2.85,.13,0,r+1.55,5,b,`plaster`),C(0,5,12,.15,r,r+3.6),S(n,12,.12,.14,0,r+.35,4.88,v,`wood`),te(n,t,.4,r+2.65,4.9),S(n,1.3,.16,9,6.6,r-.09,0,_,`wood`),ee(n,6.6,0,1.25,9,r+.013,t),S(n,.14,.14,9,7.2,r+1.08,0,v,`wood`),S(n,.12,.1,9,7.2,r+.22,0,_,`wood`),C(7.2,0,.14,9,r,r+1.2);for(let e=0;e<13;e++)S(n,.075,1.04,.075,7.2,r+.55,-4.4+e*.73,_,`wood`);for(let e of[-4.4,4.4])S(n,1.4,.13,.13,6.6,r+1.08,e,v,`wood`),C(6.6,e,1.4,.13,r,r+1.2);k(i,6.65,r,3.45,.48),k(i,6.65,r,-3.45,.48),k(i,5.35,r,-3.8,.65),C(5.35,-3.8,.6,.6,r,r+1.3),E(n,`${t+1}F  ${e.name}`,2.1,r+3.04,-5.24,4.7,.58,e.color,`#fffdf0`);let s=ft[0];C(s,3.65,2.15,2.15,r,r+3.1),S(n,2.24,3.17,.14,s,r+1.62,4.81,b,`plaster`);for(let e of[s-1.12,s+1.12])S(n,.18,3.2,2.25,e,r+1.62,3.68,_,`wood`),S(n,.13,3.05,.15,e,r+1.55,2.52,v,`wood`);S(n,2.38,.18,2.5,s,r+3.15,3.65,_,`wood`),D(n,s,r+1.45,2.61,1.98,2.66),S(n,1.98,2.65,.08,s,r+1.4,2.7,`#b0b7aa`),S(n,.025,2.65,.1,s,r+1.4,2.63,`#d9d9c3`),w(n,(e,t,n)=>{e.fillStyle=`#b0b7aa`,e.fillRect(0,0,t,n),e.strokeStyle=`#fff9e8`,e.fillStyle=`#fff9e8`,e.lineWidth=16,e.strokeRect(t*.28,n*.23,t*.44,n*.58);for(let r of[.43,.57])e.beginPath(),e.arc(t*r,n*.42,18,0,7),e.fill(),e.fillRect(t*(r-.022),n*.48,t*.044,n*.22);for(let[r,i]of[[.4,!0],[.6,!1]])e.beginPath(),e.moveTo(t*r,n*.1),e.lineTo(t*r,n*.21),e.stroke(),e.beginPath(),e.moveTo(t*(r-.035),n*(i?.15:.17)),e.lineTo(t*r,n*(i?.1:.21)),e.lineTo(t*(r+.035),n*(i?.15:.17)),e.stroke()},s,r+1.5,2.64,1.12,1.4),E(n,`楼层导览 ▸`,s,r+2.9,2.47,1.95,.36),O(`lab-lift-`+e.id,`选择实验楼层`,`lift`,s,r+1.4,2.52,t,ft);for(let[i,a]of wt.map((e,t)=>[e,t])){let o=new M;o.position.z=1.45,n.add(o);let s=ya(o);ne.push(s),s.shape(`soft`,x(`#f2cf94`,`wood`),2.55,.13,1.25,i,r+.83,1.25);for(let e of[-1.05,1.05])for(let t of[-.42,.42])S(o,.13,.79,.13,i+e,r+.4,1.25+t,y,`wood`);S(o,2.3,.12,.09,i,r+.64,1.76,_,`wood`),C(i,2.7,2.55,1.25,r,r+.95),S(o,.62,.07,.38,i,r+.95,1.55,`#827c68`),S(o,.12,.3,.1,i,r+1.08,1.57,`#847f6d`),s.shape(`soft`,x(`#66685d`),1.78,1.05,.11,i,r+1.7,1.55);let c=t%3==1?[`game`,`video`,`repo`][a]:t%3==2?[`web`,`image`,`video`][a]:[`web`,`video`,`article`][a];w(o,(e,t,n)=>N(c,e,t,n),i,r+1.7,1.485,1.61,.9);for(let e of[-.8,.8])S(o,.06,.5,.065,i+e,r+2.18,1.65,_,`wood`);E(o,e.exhibits[a],i,r+2.44,1.62,2.1,.36);for(let e=0;e<3;e++)S(o,.35,.052,.26,i+.95,r+.95+e*.054,1.11,[`#b4c9be`,`#e7ce9c`,`#efe8d3`][e]);A(s,i-.98,r+.9,1.06,`#f5e7cb`),O(`lab-exhibit-`+e.id+`-`+a,`查看`+e.exhibits[a],`lab`,i,r+1.5,2.85,t,[i,1.33])}let l=w(n,(t,n,r)=>{t.fillStyle=`#f8edcf`,t.fillRect(0,0,n,r),t.strokeStyle=e.color,t.lineWidth=14,t.strokeRect(12,12,n-24,r-24),t.lineWidth=4,t.strokeRect(35,35,n-70,r-70),t.fillStyle=e.color;for(let e=0;e<3;e++)for(let n=0;n<5;n++){let r=86+n*140,i=78+e*96;t.fillRect(r-8,i-20,16,40),t.fillRect(r-22,i-7,44,14)}},.35,r+.024,-2.5,4.8,3.3,0);l.name=`lab-rug`,l.rotation.x=-Math.PI/2;for(let e of[-2.5,.5,3.5])S(n,1.25,.07,.8,e,r+3.26,-.8,`#d6bd93`),S(n,1.1,.025,.64,e,r+3.215,-.8,`#fff3d0`)});let P=Et(pt.length),F=.16,re=1.2;for(let e of[-1,1]){S(p,5.65,.15,10.9,re+e*2.65,P+.4,0,`#bd996d`,`wood`,-e*F);for(let t=0;t<10;t++)for(let n=0;n<24;n++){let r=.22+t*.56,i=-5.48+n*.47+(t%2?.235:0);if(i>5.5)continue;let a=re+e*r*Math.cos(F),o=P+.99-r*Math.sin(F);S(p,.61,.055,.5,a,o,i,[`#71888f`,`#7a9298`,`#647e89`,`#84989b`][(t+n*3)%4],void 0,-e*F),S(p,.028,.014,.46,a+e*.26*Math.cos(F),o-.26*Math.sin(F)+.037,i,`#aab9b7`,void 0,-e*F)}}for(let e=0;e<24;e++)S(p,.28,.16,.5,re,P+1.09,-5.5+e*.48,`#c69962`,`wood`);let I=new Ne;I.setAttribute(`position`,new T([-4.4,P+.07,-5.48,re,P+1.02,-5.48,6.8,P+.07,-5.48],3)),I.setIndex([0,1,2]),I.computeVertexNormals(),p.add(new Z(I,x(`#fff1d3`)));for(let e of[-1,1])S(p,5.72,.15,.18,re+e*2.75,P+.55,-5.55,v,`wood`,-e*F);for(let e=0;e<24;e++)S(p,2.45,.07,.48,-4.85,P+.3,-5.48+e*.47,[`#71878e`,`#84969a`][e%2]);S(p,2.7,.16,.25,-4.85,P+.2,-5.62,_,`wood`),w(p,(e,t,n)=>{e.fillStyle=`#9d7749`,e.fillRect(0,0,t,n),e.fillStyle=`#fff1d4`,e.fillRect(5,5,t-10,n-10),e.strokeStyle=`#967149`,e.lineWidth=5,e.beginPath(),e.moveTo(t*.13,n*.22),e.lineTo(t*.19,n*.22),e.lineTo(t*.19,n*.43),e.lineTo(t*.25,n*.78),e.lineTo(t*.07,n*.78),e.lineTo(t*.13,n*.43),e.closePath(),e.stroke(),e.fillStyle=`#e0a24e`,e.beginPath(),e.moveTo(t*.115,n*.56),e.lineTo(t*.205,n*.56),e.lineTo(t*.24,n*.76),e.lineTo(t*.08,n*.76),e.fill(),e.fillStyle=`#65452a`,e.font=`bold ${n*.55}px "Microsoft YaHei",sans-serif`,e.textBaseline=`middle`,e.fillText(`AI实验室`,t*.3,n*.52,t*.66)},1.2,P+1.15,-5.68,4.45,.84);let L=ya(p);ne.push(L);for(let e of[-2.5,4.8]){S(p,1.25,.28,.62,e,P+.75,-4.7,`#e8cc9d`,`wood`),S(p,1.32,.06,.68,e,P+.91,-4.7,`#f8e7c3`,`wood`);for(let t=0;t<12;t++){let n=t*2.399;L.shape(`leaf`,x([`#70a35b`,`#96b86d`][t%2]),.22,.28,.1,e+Math.cos(n)*.4,P+1.02,-4.7+Math.sin(n)*.14,Math.cos(n)*.6,n)}for(let t=0;t<3;t++)for(let n=0;n<18;n++){let r=n*2.399,i=-.5+(n+.5)/18,a=Math.sqrt(1-i*i)*.15,o=e+(t-1)*.35+Math.cos(r)*a,s=P+1.13+i*.17,c=-4.7+Math.sin(r)*a;for(let e=0;e<4;e++){let r=e*Math.PI/2;L.shape(`leaf`,x([`#e9bfd8`,`#cfb9e5`,`#fff0e1`][(t+n%3)%3]),.08,.025,.095,o+Math.cos(r)*.025,s,c+Math.sin(r)*.025,0,r)}}}let R=ya(c);ne.push(R);for(let e of[-2.2,2.2]){S(c,.24,.65,.24,e,.34,-6.05,y,`wood`),S(c,.43,.4,.43,e,.81,-6.05,`#fff0c5`),S(c,.58,.075,.58,e,1.05,-6.05,_,`wood`),S(c,.54,.07,.54,e,.59,-6.05,_,`wood`);for(let t of[-.2,.2])for(let n of[-.2,.2])S(c,.045,.44,.045,e+t,.82,-6.05+n,y,`wood`);R.shape(`round`,x(`#c49a58`),.11,.11,.11,e,1.15,-6.05)}for(let e of[-4.35,4.35])S(c,2.6,.4,.88,e,.23,-5.95,`#e4caa1`,`wood`),S(c,2.7,.08,.96,e,.45,-5.95,`#f6e3bd`,`wood`),S(c,2.45,.025,.75,e,.47,-5.95,`#685b3c`);for(let[e,t]of h)for(let[n,r]of t){let t=new g(l,n,r.length);r.forEach((e,n)=>t.setMatrixAt(n,e)),t.castShadow=!0,t.receiveShadow=!0,t.computeBoundingSphere(),e.add(t)}ne.forEach(e=>e.finish());let z=!1,ie=-1;function B(e,t){z=St(t,e),ie=z?mt(e):-1,f.forEach((e,t)=>e.visible=!z||t<=ie),p.visible=!z}function V(e,t,n){if(!St(n,t))return;let r=bt([e.x,e.z]),i=gt(Math.max(-6.3,Math.min(7.3,r[0])),Math.max(-9,Math.min(4.6,r[1])));e.x=i[0],e.z=i[1],e.y=Math.min(e.y,Et(mt(t))+3.1)}return{group:c,update:B,clampCamera:V,snapshot:()=>({enabled:!0,floors:pt.length,ids:pt.map(e=>e.id),position:[xt.x,xt.z],rotation:xt.rotation,front:gt(0,-5),entrance:gt(0,-6.6),lift:gt(...ft),exhibitX:[...wt],axis:`NE-SW`,doorFacing:`NW toward existing villa`,inside:z,currentIndex:ie,design:{facadeBays:3,liftBay:`viewer-right`,balcony:`viewer-left`,roof:`overlapping-slate-courses`,door:`timber-framed-glass`,exhibits:`framed-preview-desks`,rug:!0}})}}function Oa(e){zi();let t=fa(),n=t.blocks,r=t.occluders,o=new M;e.add(o);let s=Hi(),l=new Map,u=new Map,d=[],f=[],p=[],m=[],h=(e,t)=>{let n=e+t,r=l.get(n);return r||(r=new W({color:e,map:t?s[t]:null}),l.set(n,r)),r},_=ya(o,t.transform),v=new ze,y=new ze,b=new ze,x=(e,t,n,r,i,a,o,s)=>_.shape(`soft`,h(o,s),e,t,n,r,i,a),S=(e,t,n,r,i,a,o)=>_.shape(`leaf`,h(o,`leaf`),e,t,n,r,i,a),C=new ye,w=new rt,E=new a,D=new a,ee=[],O=[],A=[];function j(e,n,r,i,a,o,s,c,l=0,d=0){let f=h(s,c);w.setFromEuler(new Me(0,d,l)),t.transform(C.compose(E.set(i,a,o),w,D.set(e,n,r))),u.has(f)||u.set(f,[]),u.get(f).push(C.clone())}function N(e,t,i,o,s,c,l,u){j(e,t,i,o,s,c,l,u),n.push({x:o,z:c,w:e,d:i,bottom:s-t/2,top:s+t/2}),r.push(new ze(new a(o-e/2,s-t/2,c-i/2),new a(o+e/2,s+t/2,c+i/2)))}function te(e,n,r,i,o=`wood`){let s=new a(e[0],t.y(e[1]),e[2]),c=new a(n[0],t.y(n[1]),n[2]),l=c.clone().sub(s),d=h(i,o),f=new ye().compose(s.add(c).multiplyScalar(.5),new rt().setFromUnitVectors(new a(0,1,0),l.clone().normalize()),new a(r,l.length()+.015,r));u.has(d)||u.set(d,[]),u.get(d).push(f)}function P(e,t,n,r,i,a=.025,c=`#ffffff`,l=0){let u=s[i].clone();u.repeat.set(i===`rug`?1:e/2,i===`rug`?1:t/2),u.needsUpdate=!0;let f=i===`water`?new X({color:c,map:u,toneMapped:!1}):new W({color:c,map:u}),p=new Z(new we(e,t),f);return p.rotation.x=-Math.PI/2,p.position.set(n,sa(a,l),r),p.userData.level=l,p.receiveShadow=!0,o.add(p),d.push(p),m.push(p),p}let re=new X({visible:!1});function I(e,t,n,r,i,s,c=0){let l=new a(r[0],sa(r[1],c),r[2]),u={id:e,label:t,kind:n,at:l,approach:i,level:c};p.push(u);let d=new Z(new Je(...s),re);d.position.copy(l),d.userData.hotspot=e,d.userData.level=c,o.add(d),f.push(d),m.push(d)}let L=new Z(new ne(150,24,16),new nt({side:1,depthWrite:!1,toneMapped:!1,uniforms:{top:{value:new Ie(`#039cfb`)},bottom:{value:new Ie(`#039cfb`)}},vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 top;uniform vec3 bottom;varying vec3 p;void main(){float t=clamp(normalize(p).y*1.3,0.,1.);gl_FragColor=vec4(mix(bottom,top,t),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));o.add(L),m.push(L),e.fog=new k(`#b9dce1`,64,165);let R=new i(`#e3f3ff`,`#b9af91`,1.6);e.add(R);let z=new c(`#fff0d1`,2.25);z.position.set(-24,42,22),z.castShadow=!0,z.shadow.mapSize.set(1024,1024),Object.assign(z.shadow.camera,{left:-38,right:38,top:35,bottom:-30,near:1,far:100}),z.shadow.bias=-5e-4,z.shadow.normalBias=.04,e.add(z,z.target),P(61,49,0,6,`grass`,-.02),P(180,105,0,82.5,`grass`,-.03),P(100,49,-80.5,6,`grass`,-.03),P(100,49,80.5,6,`grass`,-.03),P(170,110,0,-72,`water`,-.14,`#ffffff`);let ie=Ca(o);t.setMode(`structure`),P(14,16,-7,-4,`floor`),P(14,28,7,-2,`floor`),P(8,18,-18,-2,`floor`),j(14,.45,16,-7,-.22,-4,`#ffffff`,`stone`),j(14,.45,28,7,-.22,-2,`#ffffff`,`stone`),j(8,.35,18,-18,-.18,-2,`#ffffff`,`stone`);let B=`#e6ba8d`;function V(e,t,n=7.4){N(.3,n,.3,e,n/2,t,B,`wood`),j(.48,.16,.48,e,.08,t,`#b3a58e`,`stone`),j(.42,.13,.42,e,n-.12,t,`#ffffff`,`wood`)}let{pane:ae,sheen:oe,reflection:H}=ha(),se=ba(o,n,ae),ce=[];function U(e,r,i,o,s,c=!1){let l=o-r/2,d=o+r/2;Math.abs(l-.04)<.28?l=-.025:Math.abs(l-3.9)<.25&&(l=3.83),Math.abs(d-3.6)<.29?d=3.7:Math.abs(d-7.4)<.29&&(d=7.49),r=d-l,o=(d+l)/2;let f={x:i,z:s,w:c?.1:e,d:c?e:.1,bottom:o-r/2,top:o+r/2};n.push(f),ce.push(f),C.compose(E.set(i,o,s),w.setFromAxisAngle(new a(0,1,0),c?Math.PI/2:0),D.set(e,r,1)),u.has(ae)||u.set(ae,[]),u.get(ae).push(t.transform(C).clone());let p=(e,n,r,a)=>{C.compose(E.set(i+(c?0:e),o+n,s+(c?e:0)),new rt,D.set(c?.014:r,a,c?r:.014)),u.has(oe)||u.set(oe,[]),u.get(oe).push(t.transform(C).clone())};for(let t of[-1,1])p(t*(e/2-.025),0,.025,r-.04);p(0,-r/2+.025,e-.04,.025),p(0,r/2-.025,e-.04,.025);let m=Math.min(e*.037,r*.035,.13);for(let t=0;t<7;t++)p(-e*.28+t*m,r*.29-t*m,m*1.12,m*.45),t<4&&p(-e*.28+(t+2)*m,r*.29-(t+3)*m,m*.8,m*.32)}for(let e of[-12,-8,-4,0,4])V(-14,e);for(let e of[-10,-6,-2,0])V(e,-12),V(e,4);for(let e of[-10,-6,-2])U(3.7,7,-14,3.65,e,!0),n.push({x:-14,z:e,w:.12,d:3.7});U(3.7,4.2,-14,5.35,2,!0);for(let e of[-12,-8,-4,-1]){let t=e===-1?1.7:3.7;U(t,7,e,3.65,-12),U(t,7,e,3.65,4),n.push({x:e,z:-12,w:t,d:.12},{x:e,z:4,w:t,d:.12})}for(let e of[-12,4])for(let t of[3.6,7.2])j(14.4,.18,.2,-7,t,e,B,`wood`);for(let e of[3.6,7.2])j(.2,.18,16.3,-14,e,-4,B,`wood`);j(.24,.3,4,0,3.5,2,B,`wood`);for(let e of[4,8,12])V(0,e,3.6);for(let e of[6,10])U(3.7,3.35,0,1.85,e,!0),n.push({x:0,z:e,w:.12,d:3.7});for(let e of[-16,-9,-2,5,12])V(14,e,7.5);for(let e of[0,3.5,7,10.5])V(e,-16,7.5),e>6&&V(e,12,7.5);for(let e=0;e<4;e++){let t=-12.5+e*7;if(e===0){U(6.72,1.22,14,3.01,t,!0);for(let e of[-2.75,2.75])U(1.1,2.5,14,1.3,t+e,!0),n.push({x:14,z:t+e,w:.15,d:1.1})}else U(6.72,3.35,14,1.9,t,!0),n.push({x:14,z:t,w:.15,d:6.72});U(6.72,3.3,14,5.7,t,!0),n.push({x:14,z:t,w:.15,d:6.72,bottom:3.9,top:7.5})}for(let e=0;e<4;e++)U(3.2,3.4,1.75+e*3.5,1.9,-16),n.push({x:1.75+e*3.5,z:-16,w:3.2,d:.12}),U(3.2,3.35,1.75+e*3.5,5.7,-16);N(2.2,.65,.25,1.1,.325,12,B,`wood`),U(2.2,2.75,1.1,2.025,12),n.push({x:1.1,z:12,w:2.2,d:.15,bottom:0,top:3.6}),N(5.6,.65,.25,8,.325,12,B,`wood`),U(5.6,2.75,8,2.025,12),U(3.2,3.35,12.4,1.85,12);for(let e of[2.2,5.2])V(e,12,3.6);for(let e of[3.6,7.4])j(14.4,.2,.28,7,e,-16,B,`wood`),j(.28,.2,28.4,14,e,-2,B,`wood`),j(14.4,.2,.28,7,e,12,B,`wood`);function ue(e,t,n,i,o){let s=ra[o];P(e,t,n,i,`floor`,s,`#ffffff`,o),j(e,.22,t,n,s-.12,i,`#ffffff`,`wood`),r.push(new ze(new a(n-e/2,s-.24,i-t/2),new a(n+e/2,s-.015,i+t/2)))}for(let e of[1,2])ue(10.35,28,5.175,-2,e),ue(.85,28,13.575,-2,e),ue(2.8,16,11.75,-8,e),ue(2.8,4,11.75,10,e);ue(1.8,16,-.9,-4,1);for(let e of[1.75,5.25,8.75,12.25])U(3.4,3.5,e,5.65,12),n.push({x:e,z:12,w:3.4,d:.1,bottom:3.9,top:7.5});for(let e of[0,3.5,7,10.5,14])j(.12,3.58,.16,e,5.65,12,B,`wood`);U(4.66,3.5,0,5.65,9.6,!0),n.push({x:0,z:9.6,w:.1,d:4.66,bottom:3.9,top:7.5});for(let e of[7.2,12])N(.18,3.6,.18,0,5.7,e,B,`wood`);for(let e of[-1,1])for(let t=0;t<40;t++)j(8.45,.2,.44,-7+e*4,8.7,-12.775+t*.45,t%3?`#f4e2c5`:`#ead5b5`,`wood`,-e*.315);j(.32,.33,18.3,-7,10.06,-4,B,`wood`);for(let e of[-12.6,4.6])for(let t of[-1,1])j(8.5,.19,.2,-7+t*4,8.58,e,B,`wood`,-t*.315);for(let e of[-10,-5,0,6])V(-21.6,e,3.15);for(let e of[-21.6,-18,-14.3])j(.22,.28,18.5,e,3.05,-2,B,`wood`);for(let e=-10;e<7;e+=1.4)j(8,.18,.16,-18,3.2,e,B,`wood`);for(let e=0;e<40;e++)j(8.1,.12,.45,-18,3.32,-11.02+e*.463,e%3?`#f4e2c5`:`#ead5b5`,`wood`);function de(e,r,i,a=!1,o=0){let s=t.getMode();t.setMode(`furniture`);let c=Math.ceil(i/.85);for(let t=0;t<=c;t++){let n=-i/2+t*i/c;j(.1,1,.1,e+(a?0:n),o+.5,r+(a?n:0),B,`wood`)}j(a?.13:i,.13,a?i:.13,e,o+1,r,B,`wood`),j(a?.1:i,.1,a?i:.1,e,o+.22,r,B,`wood`),n.push({x:e,z:r,w:a?.13:i,d:a?i:.13,bottom:o,top:o+1.1}),t.setMode(s)}de(-21.6,-4,11,!0),de(-18,-10,7.5),de(-19.8,6.5,3.7),ue(14,3.2,-7,5.6,1),de(-7,7.2,14,!1,3.9),de(-14,5.6,3.2,!0,3.9);for(let e of[-13.6,-7,-.4])V(e,7,3.7);U(.6,3.25,0,5.575,4.1,!0),U(.4,3.25,0,5.575,7,!0),U(2.4,.35,0,7.275,5.6,!0);for(let e of[{id:`balcony-door`,name:`阳台门`,x:0,z:5.6,y:3.9,width:2.4,height:3.2,turn:!0,level:1},{id:`garden-door`,name:`花园门`,x:-14,z:2,y:.04,width:3.2,height:3.25,turn:!0,level:0},{id:`kitchen-door`,name:`露台门`,x:14,z:-12.5,y:.04,width:4.25,height:2.42,turn:!0,level:0}]){se.add(e),I(e.id,`打开`+e.name,`door`,[e.x,e.y+1.2,e.z],[e.x+(e.x<0?1.15:e.x>0?-1.15:1.15),e.z],[.35,2.3,e.width],e.level);let t=f[f.length-1];t.userData.doorWidth=e.width,t.userData.doorZ=e.z}de(-1.8,-4,16,!0,3.9),de(-.9,-12,1.8,!1,3.9);for(let e of[-16,12])de(7,e,14,!1,7.64);for(let e of[0,14])de(e,-2,28,!0,7.64);for(let e of[0,1]){let t=ra[e],n=ra[e+1]-t;for(let e=0;e<36;e++){let r=8-(e+.5)*8/36,i=t+(e+1)/36*n;j(2.4,.12,8/36,11.7,i-.06,r,B,`wood`);for(let a of[10.4,13]){let o=t+(e+.5)/36*n+.6533333333-i;j(.07,o,.07,a,i+o/2,r,B,`wood`),j(.13,.05,.13,a,i+.025,r,`#b98b57`,`wood`)}}for(let r of[10.4,13]){let i=[[r,t+.6533333333,8.8],[r,t+.6533333333,8],[r,t+n+.6533333333,0],[r,t+n+.6533333333,-.8]],a=[];for(let e=0;e<i.length-1;e++)te(i[e],i[e+1],.13,B),a.push([i[e],i[e+1]]);ee.push({flight:e,side:r,segments:a}),te([r,t+.32,8],[r,t+n+.32,0],.065,`#c99b65`);for(let e of[8.8,-.8])j(.12,.6533333333,.12,r,(e>0?t:t+n)+.3266666667,e,B,`wood`);let o=r<12?10.3:13.1;te([r,t+n+.6533333333,-.8],[o,t+n+.6666666667,-.8],.13,B),te([o,t+n+.6666666667,-.8],[o,t+n+.6666666667,0],.13,B),e===1&&(te([r,t+.6533333333,8.8],[o,t+.6666666667,8.8],.13,B),te([o,t+.6666666667,8.8],[o,t+.6666666667,8.2],.13,B))}let r=[10.5,t,8.8,12.9,t,8.8,10.5,t,8,12.9,t,8,10.5,t+n,0,12.9,t+n,0,10.5,t+n,-.8,12.9,t+n,-.8],i=new Ne;i.setAttribute(`position`,new T(r.map((e,t)=>t%3==1?aa(e):e),3)),i.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,6,5,7]),i.computeVertexNormals();let a=new Z(i,re);a.userData.stair=e,a.userData.level=e,o.add(a),d.push(a),m.push(a)}for(let e of[1,2])de(10.3,4.1,8.2,!0,ra[e]),de(13.1,4.1,8.2,!0,ra[e]);de(11.7,8.2,2.8,!1,7.64),t.setMode(`furniture`);function fe(e,t,n=2.4,r=1.3,i=.8,a=0){N(n,.12,r,e,a+i,t,`#ead0a5`,`wood`);for(let o of[-1,1])for(let s of[-1,1])j(.12,i,.12,e+o*(n/2-.15),a+i/2,t+s*(r/2-.15),`#996135`,`wood`)}function pe(e,t,r=0){let i=(n,i,a,o,s,c,l)=>j(n,i,a,e+Math.cos(r)*o+Math.sin(r)*c,s,t-Math.sin(r)*o+Math.cos(r)*c,l,`wood`,0,r);i(.6,.12,.6,0,.48,0,`#caa36a`);for(let e of[-1,1])for(let t of[-1,1])i(.07,.45,.07,e*.22,.22,t*.22,`#e5c08c`);i(.6,.65,.08,0,.87,-.27,`#f0d5a4`),n.push({x:e,z:t,w:.65,d:.65}),O.push({x:e,z:t,yaw:r,front:[Math.sin(r),Math.cos(r)]})}function K(e,t,r=0,i=.6,a=`#c49b6b`){i>.4&&n.push({x:e,z:t,w:i,d:i,bottom:r,top:r+i*2.2}),_.shape(`pot`,h(a),i*.9,i,i*.9,e,r+i/2,t),_.shape(`round`,h(`#f8eddb`),i,.08,i,e,r+i,t),_.shape(`round`,h(`#66503d`),i*.78,.05,i*.78,e,r+i+.045,t);for(let n=0;n<8;n++){let a=n*2.4,o=i*(.2+Bi()*.4);if(_.shape(`leaf`,h([`#69a34f`,`#8cbb65`,`#51945b`][n%3],`leaf`),i*.34,i*.98,i*.19,e+Math.cos(a)*o,r+i*1.5,t+Math.sin(a)*o,Math.cos(a)*.8,a),i>.4&&n%2==0){let s=e+Math.cos(a)*o,c=t+Math.sin(a)*o;for(let e=0;e<5;e++){let t=e*1.256;S(.16,.1,.16,s+Math.cos(t)*.085,r+i*1.92,c+Math.sin(t)*.085,[`#f2aeca`,`#f3d887`,`#fff2dc`][n%3])}S(.07,.09,.07,s,r+i*1.99,c,`#edbe5b`)}}}function me(e,t,n,r){N(n,.28,r,e,.3,t,`#dab98b`,`wood`),x(n-.2,.3,r-.1,e,.59,t,`#69b4d4`,`fabric`),x(n,.65,.26,e,.91,t-r/2+.1,`#4f99ba`,`fabric`);for(let i of[-1,1])x(.25,.58,r,e+i*(n/2-.1),.7,t,`#5ca4c6`,`fabric`);for(let i=0;i<Math.floor(n);i++)x(.75,.16,r-.3,e-n/2+.55+i*.95,.79,t,`#88c9de`,`fabric`)}me(-7.7,-7.2,4.6,1.65),me(-9.45,-5.2,1.1,2.5),x(.7,.65,.24,-6.2,1.03,-7.6,`#f5cc69`,`fabric`),x(.65,.6,.24,-8.6,1.03,-7.6,`#eef2de`,`fabric`),j(1,.08,1.45,-6.1,.83,-7.1,`#e9bd69`,`fabric`),P(6.5,5.5,-7,-4.6,`rug`,.055,`#ffffff`);for(let e of[-7.1,-2.1])j(6.2,.025,.14,-7,.07,e,`#f3e8c3`);for(let e of[-10,-4])j(.14,.025,5,e,.07,-4.6,`#f3e8c3`);fe(-6.5,-3.7,2.5,1.45,.65),j(.64,.1,.48,-6.5,.78,-3.7,`#b84939`),j(.53,.05,.41,-6.5,.85,-3.7,`#fbe7be`),j(.54,.025,.42,-6.5,.89,-3.7,`#d76748`),j(.2,.012,.12,-6.5,.91,-3.7,`#f9d88e`),I(`album`,`翻看相册`,`album`,[-6.5,.95,-3.7],[-6.5,-2.1],[.8,.4,.7]),N(.45,.6,4,-13.2,.3,-6.3,`#e9c891`,`wood`),j(.16,1.9,3.2,-13.3,1.85,-6.3,`#253d40`);let ge=new W({color:`#193a46`,emissive:`#173846`,emissiveIntensity:.4}),_e=new Z(new we(2.95,1.65),ge);_e.rotation.y=Math.PI/2,_e.position.set(-13.2,1.85,-6.3),o.add(_e),m.push(_e);for(let e=0;e<5;e++)j(.025,.06,.18+Bi()*.4,-13.18,1.6+e*.13,-6.3+(Bi()-.5)*1.6,[`#70b3bb`,`#bed4ac`,`#65897c`][e%3]);I(`tv`,`看看电视`,`tv`,[-13.1,1.8,-6.3],[-11.6,-6.3],[.8,2.5,3.5]);let ve=new W({map:new F().load(`./art/home-reference.webp`,e=>{e.colorSpace=Ee,e.magFilter=he})});j(3.8,1.7,.1,-7,2.2,-11.84,`#965b2e`,`wood`);let be=new Z(new we(3.55,1.39),ve);be.position.set(-7,2.2,-11.77),o.add(be),m.push(be);function xe(e,t,i=0){n.push({x:e,z:t,w:2.2,d:.45,bottom:i,top:i+2.5}),r.push(new ze(new a(e-1.1,i,t-.225),new a(e+1.1,i+2.5,t+.225)));for(let n of[-1.05,1.05])j(.12,2.5,.45,e+n,i+1.25,t,`#e4bf86`,`wood`);j(2.2,2.5,.06,e,i+1.25,t-.22,`#91603a`,`wood`);for(let n=0;n<5;n++){j(2.1,.09,.44,e,i+.1+n*.55,t,`#edcc98`,`wood`);for(let r=0;r<10;r++)j(.11,.3+Bi()*.14,.29,e-.89+r*.19,i+.3+n*.55,t+.04,[`#ac5e43`,`#529aad`,`#d5ac4f`,`#8e9c63`,`#e7d4a9`][r%5])}}xe(-11.7,-11.45),I(`skills-books`,`查看SKILL技能库`,`skills`,[-11.7,1.35,-11.24],[-11.7,-10.2],[2.3,2.4,.65]),N(4.5,.9,.7,9.75,.46,-14.9,`#eee1bc`,`wood`),j(4.5,.12,.85,9.75,.96,-14.9,`#eadbb5`,`stone`),N(2.7,.95,1.35,10,.48,-10.9,`#dfc08e`,`wood`),j(2.85,.1,1.48,10,.99,-10.9,`#faf0d2`,`stone`),fe(4.2,-11.2,3,1.8,.8),pe(4.2,-9.7,Math.PI),pe(2.2,-11.2,Math.PI/2),pe(6.2,-11.2,-Math.PI/2);for(let e of[-14.9,-10.9])K(10,e,1.03,.23,`#cc9b6a`);N(1.1,2.2,.85,12.75,1.1,-15,`#d9ded5`),x(1.02,.66,.07,12.75,1.8,-14.55,`#f8f2de`),x(1.02,1.29,.07,12.75,.79,-14.55,`#f2ead5`),j(.98,.035,.025,12.75,1.44,-14.5,`#95a6a0`);for(let e of[1.79,1.1])x(.055,.32,.07,13.05,e,-14.48,`#8d9e9d`),j(.045,.035,.1,13.05,e-.14,-14.51,`#677978`),j(.045,.035,.1,13.05,e+.14,-14.51,`#677978`);j(.24,.1,.012,12.49,2.02,-14.505,`#b8d8d0`),j(.13,.025,.015,12.49,2.02,-14.495,`#effff4`),j(.95,.055,.02,12.75,.075,-14.55,`#8f9e94`);for(let e of[8.1,9.1,10.1,11.1])j(.9,.65,.035,e,.46,-14.53,`#f5e8ce`,`wood`),j(.25,.035,.035,e,.69,-14.48,`#a57d4c`);j(1.1,.035,.53,8.5,1.035,-14.9,`#bed4d0`),_.shape(`round`,h(`#8ab7bc`),.7,.025,.4,8.5,1.06,-14.9),j(.055,.35,.055,8.5,1.23,-15.14,`#b4aaa0`),j(.055,.055,.24,8.5,1.4,-15.04,`#b4aaa0`),j(1.1,.035,.56,10.7,1.04,-14.9,`#435c63`);for(let e of[10.4,11])for(let t of[-15.04,-14.76])_.shape(`round`,h(`#7d9797`),.22,.02,.22,e,1.065,t);j(4.5,1.3,.07,9.75,1.67,-15.37,`#efe6cf`),j(4.5,.09,.35,9.75,2.4,-15.3,`#ebce9d`,`wood`);for(let e=0;e<5;e++){let t=8.2+e*.65;_.shape(`round`,h([`#ebba7d`,`#b1cfc7`,`#e8e2cd`][e%3]),.22,.33,.22,t,2.61,-15.3)}P(3.2,6,3.6,8.5,`rug`,.055,`#ffffff`),N(.55,.15,1.8,1,.48,7.5,`#d7b885`,`wood`),K(1.3,4.9,0,.6),fe(1.1,2.8,1.5,.6,.8),K(.7,2.8,.86,.3),I(`guide`,`小窝导览`,`guide`,[1.1,.95,2.8],[2.5,2.8],[1.7,1.2,.8]),fe(10,11.3,5.9,.72,1.15),j(5.95,.05,.75,10,1.23,11.3,`#f8eedc`,`wood`),y=new ze(new a(-.5,-.5,-.5),new a(.5,.5,.5)).applyMatrix4(C);for(let e=0;e<5;e++){let t=7.5+e*1.2;_.shape(`round`,h(`#c08b59`),.55,.1,.55,t,.86,10.05),x(.48,.08,.48,t,.93,10.05,`#74afba`,`fabric`);for(let e of[-.18,.18])for(let n of[-.18,.18])j(.055,.82,.055,t+e,.43,10.05+n,`#79583f`);j(.42,.045,.045,t,.35,9.87,`#c6a374`),x(.5,.24,.07,t,1.08,9.82,`#74afba`,`fabric`),n.push({x:t,z:10.05,w:.58,d:.58,bottom:0,top:1.22}),je(`counter-`+(e+1),`坐在窗边`,[t,1.1,10.05],[t,9.05],[.65,.6,.65],0,{kind:`sit`,anchor:[t,.97,10.05],yaw:0,duration:0})}for(let e of[8.05,10.2,12.25])_.shape(`round`,h(`#fff3df`),.18,.23,.18,e,1.37,11.15),_.shape(`round`,h(`#8c6242`),.13,.012,.13,e,1.49,11.15),j(.055,.08,.07,e+.1,1.38,11.15,`#fff3df`);K(7.35,11.3,1.26,.22,`#e8d7b9`),K(11.5,11.3,1.26,.22,`#e8d7b9`);let Se=3.9;P(6,7,5,.2,`rug`,3.912,`#fff7e6`,1),xe(3.6,-14.8,Se),xe(6.3,-14.8,Se),xe(8.8,-14.8,Se),I(`books`,`翻翻书架`,`articles`,[3.6,5.2,-14.58],[3.6,-13.3],[2.3,2.4,.6],1),fe(6.3,-11.2,2.5,1.2,.78,Se),j(.32,.035,.25,6.3,4.78,-11.3,`#765039`,`wood`),j(.065,.28,.07,6.3,4.92,-11.4,`#564430`),j(.78,.46,.065,6.3,5.18,-11.4,`#3e514e`),j(.69,.37,.012,6.3,5.18,-11.36,`#7dc6cb`),j(.58,.035,.18,6.3,4.78,-10.9,`#e9dcb8`);for(let e=0;e<3;e++)x(.43,.045,.3,5.45,4.75+e*.05,-11.15,[`#b8c9b2`,`#e5b66b`,`#faf0db`][e]);j(.3,.018,.42,7.05,4.76,-11.05,`#fcf5e5`),j(.26,.025,.04,7.05,4.79,-11.05,`#5596b0`);for(let e=0;e<3;e++)j(.35-e*.07,.024,.008,6.23,5.26-e*.08,-11.35,`#e8f3da`);I(`computer`,`看看项目`,`projects`,[6.3,5.18,-11.35],[6.3,-9.7],[.86,.65,.4],1),P(6.6,6,5.5,-10.9,`rug`,3.915,`#eff4e9`,1),K(12.9,-14.4,Se,.5),K(.9,-10,Se,.6),P(5.4,5.4,3.3,8.7,`rug`,3.917,`#fff0d2`,1),N(2.8,.42,3.8,3.3,4.15,8.5,`#d6b488`,`wood`),x(2.6,.28,3.55,3.3,4.48,8.5,`#fff7e9`,`fabric`),x(2.8,1.05,.16,3.3,4.6,6.6,`#e9d1ad`,`fabric`);for(let e of[2.65,3.9])x(.88,.22,.65,e,4.72,7.3,`#fff3d7`,`fabric`);let Ce=wa(o,s.fabric,oa[1]-ra[1]);N(.65,.65,.65,1.1,4.25,7,`#e7bf83`,`wood`),N(.65,.65,.65,5.5,4.25,7,`#e7bf83`,`wood`),N(.7,1.05,1.7,.9,4.425,10,`#d9b47d`,`wood`),N(1.05,.8,.55,6.1,4.3,10.6,`#eee1be`,`wood`),j(.7,.06,.4,6.1,4.75,10.6,`#9bc4c7`),P(2.6,3.8,8.1,6.2,`fabric`,3.92,`#a9a0cb`,1);for(let e of[4.5,7.9])j(2.3,.015,.08,8.1,3.935,e,`#e5dff4`);for(let e of[9.1,9.8])N(.65,.14,.22,9.1,4.16,e,`#485859`),j(.1,.25,.32,8.8,4.16,e,`#718f92`),j(.1,.25,.32,9.4,4.16,e,`#718f92`);fe(8.1,10.8,1.7,.7,.65,Se),j(1.35,.035,.5,8.1,4.64,10.8,`#719b65`);for(let e=0;e<6;e++)j(.1,.08,.1,7.65+e%3*.3,4.71,10.65+Math.floor(e/3)*.25,e%2?`#f1ce7e`:`#714e38`);K(12.9,11,Se,.48),x(1.05,.45,1.05,6.95,4.16,9.2,`#e9c66b`,`fabric`),x(.8,.28,.32,6.95,4.47,9.5,`#fff0c9`,`fabric`),n.push({x:6.95,z:9.2,w:1.05,d:1.05,bottom:3.9,top:4.65});for(let e of[9.4,10])j(.055,1.6,.055,e,4.75,10.7,`#bd8e5b`,`wood`);j(.85,.65,.065,9.7,5.3,10.7,`#e4bc84`,`wood`),j(.7,.5,.015,9.7,5.3,10.74,`#f8edce`),S(.22,.24,.02,9.55,5.32,10.76,`#e5b1cb`),S(.22,.24,.02,9.82,5.3,10.76,`#9bb78b`);for(let[e,t]of[[-13.1,6.62],[-10.1,6.62],[-9.4,6.62],[-6.25,6.62],[-5.5,6.62],[-2.1,6.62],[-1.15,6.62],[-13.25,4.7],[-13.25,5.5],[-13.25,6.15],[-1.15,4.65],[-2.3,4.65]]){let n=.46;K(e,t,Se,n,[`#e9d9b4`,`#ca9966`,`#8ab7b4`][A.length%3]),A.push({x:e,z:t,size:n})}fe(4.9,-11.2,2.8,1.4,.72,7.64),N(2.8,.2,.85,4.9,8.05,-9.6,`#b8ca92`),j(2.8,.55,.13,4.9,8.38,-9.2,`#6b9d69`),K(1.1,-9.2,7.64,.65),K(8.5,-14.5,7.64,.65);let Te=new le(`#ffcc79`,0,8,2);Te.position.set(-3.2,1.8,-7.8),e.add(Te),N(.38,.12,.38,-3.2,.06,-7.8,`#6d5138`),j(.065,1.65,.065,-3.2,.87,-7.8,`#997242`);let De=new W({color:`#ffe1a3`,emissive:`#ffc76d`,emissiveIntensity:0}),Oe=new Z(new G(.28,.43,.5,8),De);Oe.position.copy(Te.position),o.add(Oe),m.push(Oe),I(`lamp`,`点亮落地灯`,`lamp`,[-3.2,1.45,-7.8],[-2.4,-6.8],[.9,2,.9]);for(let e of[[-13.4,-11.05],[-2,2],[-16,-8],[-20,5],[1,11],[6,11]])e[0]===-13.4?b=_.measure(()=>K(e[0],e[1],0,.56,`#d9c18c`)):e[0]===6?v=_.measure(()=>K(e[0],e[1],0,.7,`#d3a773`)):K(e[0],e[1],0,.7,e[0]<0?`#d9c18c`:`#d3a773`);fe(-18,-5.8,2.4,1.3,.8),pe(-18,-7),pe(-19.6,-5.8,Math.PI/2),pe(-16.4,-5.8,-Math.PI/2),K(-18,-5.8,.86,.2),N(2.6,.12,.8,-18,.52,3.7,`#dfb276`,`wood`);for(let e of[-19,-17])j(.15,.5,.6,e,.28,3.7,`#bd8f56`,`wood`);j(2.6,.65,.13,-18,.92,4.05,`#e6bd80`,`wood`),I(`bench`,`坐下来看看湖`,`bench`,[-18,.8,3.7],[-18,2.5],[2.8,.8,1.1]);for(let e of[-15,-10,-5,0,5,10])K(13.5,e,7.64,.5);t.setMode(`structure`);let ke=Ta(o,j,te,S,ae,()=>t.setMode(`furniture`));t.setMode(`furniture`),n.push({x:.5,z:-4,w:1.1,d:18,bottom:7.64,top:10.2});for(let e of[1.8,8.2])for(let t of[-14.3,-8.5])n.push({x:e,z:t,w:.3,d:.3,bottom:7.64,top:10.6});t.setMode(`ground`);let Ae=ma(o,n,d,s);t.setMode(`furniture`),P(3.7,1,3.7,12.6,`stone`,.04),P(7,8,17.5,-12,`stone`,.02),fe(18,-12,2,1.2,.8),pe(18,-14),pe(18,-10,Math.PI),K(20,-15,0,.65);function je(e,t,n,r,i,a,o){I(e,t,`life`,n,r,i,a),p[p.length-1].activity={...o,anchor:[o.anchor[0],sa(o.anchor[1],a),o.anchor[2]]}}p.find(e=>e.id===`bench`).activity={kind:`sit`,anchor:[-18,.58,3.7],yaw:Math.PI,duration:0},je(`sofa`,`在沙发坐一会儿`,[-7.1,.9,-7.1],[-7.1,-5.8],[1.5,.6,1],0,{kind:`sit`,anchor:[-7.1,.87,-6.75],yaw:0,duration:0}),je(`dining`,`坐下来吃饭`,[4.2,.92,-10.8],[4.2,-8.65],[1.2,.55,1.1],0,{kind:`eat`,anchor:[4.2,.54,-9.7],yaw:Math.PI,duration:6}),je(`bed`,`躺下休息`,[3.3,4.9,8.5],[5.35,8.6],[1.8,.55,2.3],1,{kind:`sleep`,anchor:[3.3,4.63,8.65],yaw:0,duration:0}),je(`mat`,`伸个懒腰`,[8.1,4.03,6.2],[8.1,8.2],[2.2,.16,3.2],1,{kind:`stretch`,anchor:[8.1,3.94,6.2],yaw:Math.PI,duration:6}),je(`roof-seat`,`在花架下坐一会儿`,[4.9,8.35,-9.6],[4.9,-8.35],[2.5,.6,.8],2,{kind:`sit`,anchor:[4.9,8.15,-9.6],yaw:Math.PI,duration:0}),j(.65,.07,.5,4.2,.91,-10.9,`#fff3d5`),j(.4,.08,.3,4.2,.98,-10.9,`#f0be60`);for(let e of[3.7,4.7])j(.15,.24,.15,e,.99,-10.8,`#e3eee1`);t.setMode(`ground`);let q=pa(o,n);t.setMode(`furniture`),je(`swing`,`坐上秋千`,[5.5,8.55,8.8],[5.5,10.6],[2.2,1.4,1.2],2,{kind:`swing`,anchor:[5.5,8.59,8.8],yaw:0,duration:0}),t.setMode(`ground`);let Pe=Ea(o,n,s,ae);t.setMode(`furniture`);let Fe=xa(o);t.setMode(`ground`);let J=Da(o,n,d,f,p,s,ae);t.setMode(`furniture`);let Le=Sa({box:j,soft:x,foliage:S},!1);for(let[e,t,n]of[[1,2.7,2.1],[3.3,6.48,5.7]]){j(1.15,.9,.08,e,n,t,`#b78c60`,`wood`),j(.99,.74,.02,e,n,t+.05,`#ece5cb`);for(let r=0;r<4;r++)S(.18,.22,.018,e-.32+r*.21,n-.12+Math.sin(r)*.16,t+.07,[`#a0b96b`,`#ecc37b`,`#b6ccd0`,`#e0a4b5`][r])}function Re(e,t,n,r=1){Ce.update(e===`sleep`?r:0),q.update(t,e===`swing`?r:0,n)}function Y(e,t){z.castShadow=t,t&&z.shadow.mapSize.x===e||(z.shadow.dispose(),z.shadow.map=null,z.shadow.mapPass=null,z.shadow.mapSize.set(e,e))}let Be=new Je(1,1,1),Ve=new we(1,1),He=[];for(let[e,t]of u){let n=new g(e===ae?Ve:Be,e,t.length);t.forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=!e.transparent,n.receiveShadow=!0,n.computeBoundingSphere(),o.add(n),He.push(n)}_.finish();let Ue=0,We=!1;function Ge(e){Ue+=e;for(let e of se.snapshot()){let t=f.find(t=>t.userData.hotspot===e.id);t&&(t.position.z=t.userData.doorZ+e.progress*(t.userData.doorWidth+.12))}Ae.animate(e),s.water.offset.x=Ue*.004%1}function Ke(){return We=!We,Te.intensity=We?4:0,De.emissiveIntensity=We?.8:0,We}function qe(){let t=new Set,n=new Set,r=new Set;o.traverse(e=>{if(e instanceof Z){t.add(e.geometry);for(let t of Array.isArray(e.material)?e.material:[e.material])n.add(t),(t instanceof W||t instanceof X)&&t.map&&r.add(t.map)}}),t.forEach(e=>e.dispose()),n.forEach(e=>e.dispose()),Object.values(s).forEach(e=>r.add(e)),r.forEach(e=>e.dispose()),Fe.dispose(),H.dispose(),z.shadow.dispose(),e.remove(o,z,z.target,Te,R)}return{lab:J,garden:()=>Ae.snapshot(),swing:()=>q.snapshot(),bed:()=>Ce.snapshot(),root:o,blocks:n,occluders:r,pickFloors:d,pickObjects:f,hotspots:p,animate:Ge,toggleLamp:Ke,activityEffect:Re,configureShadows:Y,dispose:qe,doors:se,windows:ce,lighting:Fe,get lampOn(){return We},stats:{storeys:{factor:ia,design:[...ra],floors:[...oa]},entrancePavilion:Pe,roofGarden:ke,garden:Ae.stats,landscape:ie.stats,stairRails:ee.map(e=>({...e,segments:e.segments.map(e=>e.map(e=>[e[0],aa(e[1]),e[2]]))})),chairPlacements:O,balcony:{seating:0,pots:A},kitchen:{counterMaxX:12,fridgeMinX:12.2,gap:.2},refinements:Le,staticInstances:[...u.values()].reduce((e,t)=>e+t.length,0),staticBatches:He.length,furniture:{skillShelf:{x:-11.7,z:-11.45,w:2.2,d:.45,plant:{min:b.min.toArray(),max:b.max.toArray()}},counterTop:{min:y.min.toArray(),max:y.max.toArray()},counterPlant:{min:v.min.toArray(),max:v.max.toArray()}},floorSurfaces:d.map(e=>({level:e.userData.level,stair:e.userData.stair??null}))}}}var ka={articles:`锦鲤兔的书架`,projects:`锦鲤兔的工作桌`,albums:`锦鲤兔的相册`,videos:`湖边放映室`,skills:`锦鲤兔的SKILL书架`},Aa=e=>typeof e==`string`?e:``,ja=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{};function Ma(e){let t=ja(e);if(t.schemaVersion!==1)throw Error(`内容清单版本不兼容`);for(let e of[`articles`,`projects`,`albums`,`videos`])if(!Array.isArray(t[e]))throw Error(`内容清单不完整`);let n=e=>{let t=ja(e);if(!Aa(t.id)||!Aa(t.title)||!Aa(t.url))throw Error(`内容条目缺少标题或链接`);return{id:Aa(t.id),title:Aa(t.title),summary:Aa(t.summary),date:Aa(t.date),url:Aa(t.url),html:Aa(t.html),tags:Array.isArray(t.tags)?t.tags.filter(e=>typeof e==`string`):[]}};return{schemaVersion:1,siteBase:Aa(t.siteBase),skills:(Array.isArray(t.skills)?t.skills:[]).map(e=>{let t=ja(e);return{...n(e),availability:Aa(t.availability),repo:Aa(t.repo),download:Aa(t.download)}}),articles:t.articles.map(n),projects:t.projects.map(n),albums:t.albums.map(e=>{let t=ja(e);return{...n(e),cover:Aa(t.cover),images:(Array.isArray(t.images)?t.images:[]).map(e=>{let t=ja(e);return{src:Aa(t.src),thumb:Aa(t.thumb),alt:Aa(t.alt),caption:Aa(t.caption)}})}}),videos:t.videos.map(e=>{let t=ja(e);return{...n(e),poster:Aa(t.poster),media:Aa(t.media),external:Aa(t.external),duration:Aa(t.duration)}})}}var Na=new URL(`./`,document.baseURI),Pa=new URL(document.querySelector(`meta[name="koibunny-site-base"]`)?.content||`../../`,document.baseURI);function Fa(e,t){if(!e)return null;try{let n=new URL(e,t);return n.protocol===`http:`||n.protocol===`https:`?n.href:null}catch{return null}}var Ia=(e,t)=>e?Fa(e,e.startsWith(`library/`)?Na:t):null;function La(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}function Ra(e,t,n=`library-button`){let r=La(`button`,n,e);return r.type=`button`,r.addEventListener(`click`,t),r}function za(e,t){let n=La(`a`,`library-link`,e);return t?(n.href=t,n.target=`_blank`,n.rel=`noopener noreferrer`):(n.removeAttribute(`href`),n.setAttribute(`aria-disabled`,`true`)),n}function Ba(e,t){let n=document.createElement(`template`);n.innerHTML=e;let r=document.createDocumentFragment(),i=new Set(`P.DIV.SPAN.H1.H2.H3.H4.H5.H6.A.IMG.FIGURE.FIGCAPTION.UL.OL.LI.BLOCKQUOTE.PRE.CODE.STRONG.EM.B.I.S.DEL.HR.BR.TABLE.THEAD.TBODY.TFOOT.TR.TH.TD.SUP.SUB.DETAILS.SUMMARY`.split(`.`)),a=new Set([`SCRIPT`,`STYLE`,`IFRAME`,`OBJECT`,`EMBED`,`SVG`,`MATH`,`FORM`,`INPUT`,`BUTTON`,`LINK`,`META`,`BASE`,`TEMPLATE`,`VIDEO`,`AUDIO`]);function o(e,n){if(e.nodeType===Node.TEXT_NODE){n.appendChild(document.createTextNode(e.textContent||``));return}if(!(e instanceof HTMLElement)||a.has(e.tagName))return;if(!i.has(e.tagName)){for(let t of[...e.childNodes])o(t,n);return}let r=document.createElement(e.tagName.toLowerCase()),s=e.getAttribute(`id`);if(s&&(r.id=`reader-`+s),e.tagName===`A`){let n=e.getAttribute(`href`)||``;if(n.startsWith(`#`))r.setAttribute(`href`,`#reader-`+n.slice(1)),r.addEventListener(`click`,e=>{e.preventDefault();let t=n.slice(1);try{t=decodeURIComponent(t)}catch{}document.getElementById(`reader-`+t)?.scrollIntoView({block:`start`})});else{let e=Fa(n,t);e&&(r.setAttribute(`href`,e),r.setAttribute(`target`,`_blank`),r.setAttribute(`rel`,`noopener noreferrer`))}}if(e.tagName===`IMG`){let n=Ia(e.getAttribute(`src`)||``,t);if(!n)return;r.setAttribute(`src`,n),r.setAttribute(`alt`,e.getAttribute(`alt`)||`文章配图`),r.setAttribute(`loading`,`lazy`)}if(e.tagName===`CODE`||e.tagName===`SPAN`||e.tagName===`PRE`){let t=e.getAttribute(`class`)||``;/^[\w\- ]{1,160}$/.test(t)&&(r.className=t)}e.tagName===`TH`&&r.setAttribute(`scope`,`col`);for(let t of[...e.childNodes])o(t,r);n.appendChild(r)}for(let e of[...n.content.childNodes])o(e,r);return r}function Va(e,t,n){let r=null,i=null,a=0,o=!1,s=null,c=`closed`,l=!1,u=null,d=null,f=``,p=()=>r?.siteBase||Pa.href,m=e=>Fa(e.url,p());function h(){if(u){let e=u;u=null,e.pause(),e.removeAttribute(`src`),e.load()}d=null}function g(){a++,i?.abort(),i=null,h(),s=null,c=`closed`,l=!1,f=``,e.classList.remove(`is-library`),n.replaceChildren()}function _(e,t){h(),n.replaceChildren();let r=La(`div`,`library-browser`);return t&&r.append(Ra(`← `+e,t,`library-back`)),n.append(r),r}function v(e){let t=La(`p`,`library-message`,e);return t.setAttribute(`role`,`status`),t}function y(e,t){let n={articles:`文章内容待设置。`,projects:`项目内容待设置。`,albums:`相册内容待设置。`,videos:`视频内容待设置。`,skills:`SKILL 内容待设置。`}[e],r=La(`div`,`empty`);r.append(La(`div`,`icon`,e===`videos`?`▷`:e===`albums`?`▧`:`▤`),La(`p`,``,n)),t.append(r)}function b(e,t,n=``){let r=Ra(``,t,`library-card`);if(n){let t=Ia(n,p());if(t){let n=La(`img`);n.src=t,n.alt=e.title,n.loading=`lazy`,r.append(n)}}let i=La(`div`,`library-card-copy`);return i.append(La(`small`,``,e.date),La(`strong`,``,e.title),La(`p`,``,e.summary)),e.tags.length&&i.append(La(`span`,`library-tags`,e.tags.join(` · `))),r.append(i),r}function x(){if(!r||!s)return;let e=s;c=`list`,t.textContent=ka[e];let n=_(``);if(!r[e].length)y(e,n);else if(e===`articles`||e===`projects`||e===`skills`){let t=La(`input`,`library-search`);t.type=`search`,t.placeholder=e===`skills`?`搜索SKILL名称、用途或标签`:`找找想读的内容`,t.setAttribute(`aria-label`,`搜索标题、摘要和标签`),t.value=f;let i=La(`p`,`muted`),a=La(`div`,`library-list`),o=()=>{f=t.value;let n=t.value.trim().toLocaleLowerCase(),o=r[e].filter(e=>(e.title+` `+e.summary+` `+e.tags.join(` `)).toLocaleLowerCase().includes(n));i.textContent=e===`skills`?`${o.length} 个SKILL`:`${o.length} 篇${e===`articles`?`文章`:`项目记录`}`,a.replaceChildren();for(let t of o)a.append(b(t,()=>e===`skills`?C(t):S(t)));o.length||a.append(v(`没有找到相关内容，试试别的关键词。`))};t.addEventListener(`input`,o),n.append(t,i,a),o()}else if(e===`albums`){let e=La(`div`,`library-grid`);for(let t of r.albums)e.append(b(t,()=>w(t),t.cover||t.images[0]?.thumb));n.append(e)}else{let e=La(`div`,`library-grid`);for(let t of r.videos){let n=b(t,()=>E(t),t.poster);t.duration&&n.append(La(`small`,`library-duration`,t.duration)),e.append(n)}n.append(e)}}function S(e){c=`article`,t.textContent=e.title;let n=_(`回到书架`,x);n.append(La(`p`,`muted`,e.date+` · `+e.tags.join(` / `)));let r=La(`article`,`library-reader`);r.append(Ba(e.html,m(e)||p())),n.append(r,za(`在网站打开原文 ↗`,m(e)))}function C(e){c=`skill`,t.textContent=e.title;let n=_(`全部SKILL`,x);n.append(La(`p`,`muted`,e.availability));let r=La(`article`,`library-reader`);r.append(Ba(e.html,m(e)||p())),n.append(r),e.repo&&n.append(za(`查看技能源码 ↗`,Fa(e.repo,p()))),e.download&&n.append(za(`下载技能包 ↗`,Fa(e.download,p()))),n.append(za(`在网站打开技能详情 ↗`,m(e)))}function w(e){c=`album`,t.textContent=e.title;let n=_(`全部相册`,x);if(n.append(La(`p`,`library-summary`,e.summary)),!e.images.length){n.append(v(`这本相册暂时还没有图片。`));return}let r=La(`div`,`library-grid picture-grid`);e.images.forEach((t,n)=>{let i=Ra(``,()=>T(e,n),`library-picture`),a=Ia(t.thumb||t.src,p());if(a){let n=La(`img`);n.src=a,n.alt=t.alt||e.title,n.loading=`lazy`,i.append(n)}i.append(La(`span`,``,t.caption||`第 ${n+1} 张`)),r.append(i)}),n.append(r,za(`在网站打开图集 ↗`,m(e)))}function T(e,n){c=`picture`,t.textContent=e.title;let r=_(`回到这本相册`,()=>w(e));d={album:e,index:n,zoom:!1};let i=La(`div`,`library-picture-stage`),a=La(`img`);a.alt=e.images[n].alt||e.title;let o=Ia(e.images[n].src,p());o&&(a.src=o);let s=Ra(``,()=>{d&&(d.zoom=!d.zoom,i.classList.toggle(`zoomed`,d.zoom),s.setAttribute(`aria-pressed`,String(d.zoom)))},`library-zoom`);s.setAttribute(`aria-label`,`切换图片放大`),s.setAttribute(`aria-pressed`,`false`),s.append(a),i.append(s),a.addEventListener(`error`,()=>{c===`picture`&&i.replaceChildren(v(`这张图片暂时没能打开，可以返回相册或查看原图。`))});let l=La(`div`,`library-pagination`),u=Ra(`← 上一张`,()=>T(e,n-1)),f=Ra(`下一张 →`,()=>T(e,n+1));u.disabled=n===0,f.disabled=n===e.images.length-1,l.append(u,La(`span`,``,`${n+1} / ${e.images.length}`),f),r.append(i,l,La(`p`,`library-caption`,e.images[n].caption),za(`打开原图 ↗`,o)),s.focus({preventScroll:!0})}function E(e){c=`film`,t.textContent=e.title;let n=_(`全部视频`,x);n.append(La(`p`,`library-summary`,e.summary)),e.duration&&n.append(La(`p`,`muted`,`片长 `+e.duration));let r=Ia(e.media,p()),i=Fa(e.external,p());if(r){let t=La(`video`,`library-player`);t.controls=!0,t.preload=`none`,t.playsInline=!0;let i=Ia(e.poster,p());i&&(t.poster=i),u=t;let a=v(`准备好了，点击播放再开始。`),o=Ra(`▷ 播放视频`,()=>{u===t&&(t.src=r,o.disabled=!0,a.textContent=`正在打开视频…`,t.play().then(()=>{u===t&&(a.textContent=``)}).catch(()=>{u===t&&(a.textContent=`请使用播放器的播放键继续。`,o.disabled=!1)}))},`library-play`);t.addEventListener(`error`,()=>{u===t&&(a.textContent=`视频暂时没能播放，可以重试或打开原页面。`,o.disabled=!1)}),n.append(t,o,a)}else i?n.append(v(`这段视频由外部平台提供。`),za(`打开播放页面 ↗`,i)):n.append(v(`视频文件还没有准备好。`));if(e.html){let t=La(`div`,`library-reader`);t.append(Ba(e.html,m(e)||p())),n.append(t)}n.append(za(`在网站打开原页面 ↗`,m(e)))}async function D(u){g(),s=u,c=`loading`,l=!0,e.classList.add(`is-library`),t.textContent=ka[u],n.append(v(`正在从书架里找内容…`));let d=a;i=new AbortController;try{if(!r){let e=await fetch(new URL(`cottage-content.json`,Na),{signal:i.signal});if(!e.ok)throw Error(`内容暂时不可用（${e.status}）`);let t=Ma(await e.json());if(t.siteBase=new URL(t.siteBase||Pa.href,Pa).href,o||d!==a)return;r=t}if(o||d!==a)return;l=!1,i=null,x()}catch(e){if(o||d!==a)return;l=!1,c=`error`,n.replaceChildren(v(e instanceof Error?e.message:`内容暂时没能打开`),Ra(`再试一次`,()=>void D(u)))}}let ee=t=>{if(!e.open||!d||![`ArrowLeft`,`ArrowRight`].includes(t.key)||t.target instanceof HTMLInputElement)return;let n=d.index+(t.key===`ArrowLeft`?-1:1);n<0||n>=d.album.images.length||(t.preventDefault(),T(d.album,n))},O=()=>{e.open||g()},k=()=>{document.hidden&&u?.pause()};return e.addEventListener(`close`,O),e.addEventListener(`keydown`,ee),document.addEventListener(`visibilitychange`,k),{open:D,reset:g,dispose(){o=!0,g(),e.removeEventListener(`close`,O),e.removeEventListener(`keydown`,ee),document.removeEventListener(`visibilitychange`,k)},snapshot:()=>({kind:s,view:c,loading:l,counts:r?{skills:r.skills.length,articles:r.articles.length,projects:r.projects.length,albums:r.albums.length,videos:r.videos.length}:null,picture:d?{index:d.index,count:d.album.images.length,zoom:d.zoom}:null,video:u?{paused:u.paused,time:u.currentTime,src:u.currentSrc||u.getAttribute(`src`)||``,readyState:u.readyState}:null})}}function Ha(){let e={kind:null,blend:0,time:0,phase:`idle`,spec:null,id:null},t=0,n=0,r=()=>{e={kind:null,blend:0,time:0,phase:`idle`,spec:null,id:null},n=0},i=()=>{e.phase!==`idle`&&e.phase!==`exit`&&(t=e.blend,n=0,e.phase=`exit`)};return{start(t,r){return e.phase===`idle`&&(e={kind:r.kind,spec:r,id:t,blend:0,time:0,phase:`enter`},n=0,!0)},stop:i,reset:r,update(a){let o=Math.max(0,Math.min(.12,a));if(e.phase!==`idle`){if(n+=o,e.phase===`enter`){let t=Math.min(1,n/.85);e.blend=t*t*(3-2*t),t===1&&(e.phase=`perform`,n=0)}else if(e.phase===`perform`)e.time+=o,e.spec.duration>0&&e.time>=e.spec.duration&&i();else{let i=Math.min(1,n/.65);e.blend=t*(1-i*i*(3-2*i)),i===1&&r()}}},get active(){return e.phase!==`idle`},snapshot:()=>({...e,spec:e.spec?{...e.spec,anchor:[...e.spec.anchor]}:null})}}var Ua=`koibunny-villa-preferences-v1`,Wa={clear:{scale:1,fps:45,idle:18,shadows:!0,shadowSize:1024},balanced:{scale:.8,fps:30,idle:15,shadows:!0,shadowSize:512},light:{scale:.6,fps:30,idle:12,shadows:!1,shadowSize:512}};function Ga(){let e={quality:`balanced`,reducedMotion:matchMedia(`(prefers-reduced-motion: reduce)`).matches},t={...e},n=!0;try{let e=localStorage.getItem(Ua);if(e){let n=JSON.parse(e);if(n&&typeof n==`object`){let e=n;(e.quality===`clear`||e.quality===`balanced`||e.quality===`light`)&&(t.quality=e.quality),typeof e.reducedMotion==`boolean`&&(t.reducedMotion=e.reducedMotion)}}}catch{n=!1}return{get value(){return{...t}},get profile(){return Wa[t.quality]},get saved(){return n},set(e){t={...e};try{localStorage.setItem(Ua,JSON.stringify(t)),n=!0}catch{n=!1}},reset(){this.set(e)}}}var Ka=(e,t)=>Math.max(0,Math.min(e.right,t.right)-Math.max(e.left,t.left))*Math.max(0,Math.min(e.bottom,t.bottom)-Math.max(e.top,t.top));function qa(e,t,n,r,i,a,o){let s={left:16,top:164,right:i.width-16,bottom:i.height-16},c=t?[{x:t.right+22+n/2,y:(t.top+t.bottom)/2},{x:t.left-22-n/2,y:(t.top+t.bottom)/2},{x:e.x,y:Math.min(e.y,t.top-22-r/2)},{x:e.x,y:t.bottom+22+r/2}]:[e],l=[...a,...t?[t]:[]],u=c.map(e=>{let t=Math.max(s.left+n/2,Math.min(s.right-n/2,e.x)),i=Math.max(s.top+r/2,Math.min(s.bottom-r/2,e.y));return{left:t-n/2,top:i-r/2,right:t+n/2,bottom:i+r/2}}).filter(e=>e.left>=s.left&&e.right<=s.right&&e.top>=s.top&&e.bottom<=s.bottom&&l.every(t=>Ka(e,t)===0));return o&&o.left>=s.left&&o.right<=s.right&&o.top>=s.top&&o.bottom<=s.bottom&&l.every(e=>Ka(o,e)===0)&&u.some(e=>Math.abs(e.left-o.left)<40&&Math.abs(e.top-o.top)<40)?o:(u.sort((t,n)=>Math.hypot((t.left+t.right)/2-e.x,(t.top+t.bottom)/2-e.y)-Math.hypot((n.left+n.right)/2-e.x,(n.top+n.bottom)/2-e.y)),u[0]??null)}function Ja(e,t){let n=new Li({canvas:e,antialias:!1,powerPreference:`high-performance`});n.setPixelRatio(Math.min(devicePixelRatio,1)),n.outputColorSpace=Ee,n.toneMapping=4,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=0,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let r=new U,i=new J(58,1,.08,220);r.add(i);let o=Oa(r),s=Le(),c=da(o.blocks),l=o.doors.revision;r.add(s.root),i.add(s.fp);let u={cam:document.querySelector(`#camera`),hint:document.querySelector(`#hint`),hintText:document.querySelector(`#hint-label`),act:document.querySelector(`#interact`),location:document.querySelector(`#location`),panel:document.querySelector(`#panel`),title:document.querySelector(`#panel-title`),body:document.querySelector(`#panel-body`),toast:document.querySelector(`#toast`)},d=Va(u.panel,u.title,u.body),f=Ha(),p=Ga(),m=document.querySelector(`#action-status`),h=la([3.6,10]),g=h.point,_=null,v=1,y=null,b=`third`,x=.37,S=.24,C=3.2,w=!1,T=0,E=0,D=0,ee=0,O=null,k=null,j=0,M=0,N=0,te=0,ne=0,P=0,F=0,re=0,I=Tt(u.body,u.title,void 0,e=>xe(e)),L=document.createElement(`button`);L.className=`lab-button lab-route`,L.type=`button`,L.textContent=`⚗ AI实验室 →`,L.setAttribute(`aria-label`,`沿花园步道前往AI实验室`),L.hidden=!pt.length,document.body.append(L);let R=document.createElement(`div`);R.className=`lab-fade`,R.setAttribute(`aria-hidden`,`true`),document.body.append(R);let z=0,ie=Math.PI,B=0,V=``,ae=``,oe=new a,H=new a,se=new a,ce=new a,le=new Oe,ue=new a,W=!1,G=new Z(new $e(.23,.32,12),new X({color:`#ffe3a1`,side:2,transparent:!0,opacity:.95,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.visible=!1,r.add(G);let fe=0,pe=new de,K=new dt,me=new Map,he=!1,ge=0,_e=e=>{u.toast.textContent=e,u.toast.hidden=!1,clearTimeout(j),j=window.setTimeout(()=>u.toast.hidden=!0,3e3)};function ve(e,t=null){if(u.panel.open)return!1;if(f.active)return f.stop(),k=e,y=t,!0;let n=c.path(h,e);return n?(_=n,v=1,y=t,G.position.set(e.point[0],ua(e)+.035,e.point[1]),G.visible=!0,fe=2,document.querySelector(`#welcome`).hidden=!0,!0):(_e(`这边暂时走不过去，点一下空地或楼梯试试`),!1)}function ye(e,t){d.reset(),I.reset(),u.panel.classList.remove(`is-lab`),_=null,y=null,k=null,G.visible=!1,m.hidden=!0,ze(),u.title.textContent=e,u.body.innerHTML=t,u.hint.hidden=!0,u.panel.open||u.panel.showModal(),document.querySelector(`#close-panel`).focus()}function be(e){ye(`AI实验室`,``),u.panel.classList.add(`is-lab`),I.open(e)}function xe(e){let t=pt.findIndex(t=>t.id===e);t<0||(I.reset(),u.panel.close(),R.classList.add(`active`),clearTimeout(z),z=window.setTimeout(()=>{f.reset(),_=null,y=null,k=null,G.visible=!1,h=la(gt(...ft),Ct(t)),g=h.point,s.root.rotation.y=Math.PI/4,ie=Math.PI/4,W=!1,x=Math.PI/4+Math.PI,S=.22,o.lab.update(h.level,g),Pe(0),n.shadowMap.needsUpdate=!0,F=performance.now(),R.classList.remove(`active`),_e(`已到达 ${t+1}F ${pt[t].name}`)},p.value.reducedMotion?0:170))}function Se(){ye(`实验楼层导览`,``),u.panel.classList.add(`is-lab`);let e=document.createElement(`div`);e.className=`lab-lift-list`,pt.forEach((t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.className=`lab-button`,r.textContent=`${n+1}F ${t.name}`,r.addEventListener(`click`,()=>xe(t.id)),e.append(r)}),u.body.append(e)}function Ce(e){if(e.kind===`lab`)be(e.labFloorId);else if(e.kind===`lift`)Se();else if(e.kind===`door`){_=null,y=null,G.visible=!1;let t=o.doors.toggle(e.id,g);o.doors.revision!==l&&(c=da(o.blocks),l=o.doors.revision),_e(t===`occupied`?`先离开门槛，再关门。`:t===`opening`?`门正在打开，稍等一下再通过。`:`门正在关上。`),n.shadowMap.needsUpdate=!0}else e.activity?(_=null,y=null,k=null,G.visible=!1,N=s.root.rotation.y,ie=N,f.start(e.id,e.activity),n.shadowMap.needsUpdate=!0):(e.kind===`album`&&(ye(`锦鲤兔的相册`,``),d.open(`albums`)),e.kind===`tv`&&(ye(`湖边放映室`,``),d.open(`videos`)),e.kind===`articles`&&(ye(`锦鲤兔的书架`,``),d.open(`articles`)),e.kind===`skills`&&(ye(`锦鲤兔的SKILL书架`,``),d.open(`skills`)),e.kind===`projects`&&(ye(`锦鲤兔的工作桌`,``),d.open(`projects`)),e.kind===`lamp`&&_e(o.toggleLamp()?`暖灯亮了，坐一会儿吧。`:`暖灯关好了。`),e.kind===`guide`&&ye(`在小窝走走`,`<p>一层玄关、客厅和餐厨彼此敞开，可直接走到东侧木楼梯。</p><ul><li>一层门口：靠窗长桌与高椅，可坐下看花园。</li><li>一层客厅：茶几相册、电视、暖灯，穿过花园门到临湖廊台。</li><li>二层：沿木阶到公共通道，北侧临湖书房可读文章、看项目；南侧休息区和活动区并排布置，中间没有房间隔墙。</li><li>中央共享平台可到书房和南侧生活区，打开阳台门，到客厅前侧的景观阳台向西看花园。</li><li>二层楼梯南端继续上行可到屋顶花架露台。按原路下楼。</li><li>厨房东侧门接餐饮露台，外部花径与庭院相连。</li></ul><p class="muted">点击可见地面或木阶行走；按住右键环顾。楼层随实际行走变化，无需换层按钮。</p>`))}let we=e=>e.kind===`door`?o.doors.approach(e.id,g):e.approach;function Te(e){let t=we(e);if(f.active){f.snapshot().id===e.id?(f.stop(),k=null,y=null):ve(la(t,e.level),e);return}let n=Math.hypot(g[0]-t[0],g[1]-t[1]);h.stair!==null||h.level!==e.level||n>.55?ve(la(t,e.level),e):Ce(e)}function De(e){if(!_)return;let t=3.4*Math.min(e,.1);for(;_&&v<_.length&&t>1e-6;){let e=_[v],n=e.point[0]-g[0],r=e.point[1]-g[1],i=Math.hypot(n,r,ua(e)-ua(h)),a=Math.min(t,i),o=i<1e-6?1:a/i,s=[g[0]+n*o,g[1]+r*o];if(h.stair===null&&e.stair===null&&h.level===e.level&&!c.layers[h.level].line(g,s)){_=null,y=null,G.visible=!1,_e(`门已关闭，请先开门再通过。`);return}if(h=i<=a+1e-4?la(e.point,e.level,e.stair):la(s,h.stair===null?e.level:h.level,h.stair??e.stair),g=h.point,i>1e-4&&(ie=Math.atan2(n,r)),t-=a,i<=a+1e-4&&v++,v>=_.length){_=null,fe=.5;let e=y;y=null,e&&Ce(e)}}}function ke(e){let t=we(e);if(h.stair!==null||h.level!==e.level||Math.hypot(g[0]-t[0],g[1]-t[1])>2.5||!c.layers[e.level].line(g,t)||Ae(i.position,e.at,.12))return!1;let n=e.at.clone().project(i);return n.z>-1&&n.z<1&&Math.abs(n.x)<.85&&Math.abs(n.y)<.75}function Ae(e,t,n=.08){let r=t.clone().sub(e),i=r.length(),s=new Oe(e,r.normalize());return o.occluders.some(t=>{if(t.containsPoint(e))return!1;let r=s.intersectBox(t,new a);return!!r&&r.distanceTo(e)<i-n})}let je=null,Me=null,q=``;function Ne(e){let t=f.snapshot();if(M+=e,M<.1)return;if(M=0,O=u.panel.open?null:f.active?o.hotspots.find(e=>e.id===t.id)??null:o.hotspots.filter(ke).sort((e,t)=>e.at.distanceToSquared(se)-t.at.distanceToSquared(se))[0]??null,!O||u.panel.open||t.phase===`exit`){u.hint.hidden=!0,Me=null;return}let n=O.at.clone().add(new a(0,.6,0)).project(i),r=f.active?`结束动作`:O.kind===`lamp`?o.lampOn?`关掉暖灯`:`点亮落地灯`:O.kind===`door`?o.doors.label(O.id):O.label;r!==ae&&(ae=r,u.hintText.textContent=r);let c=O.id+`:`+f.active;if(q!==c&&(q=c,Me=null),u.hint.classList.toggle(`is-active`,f.active),u.hint.hidden=!1,u.hint.style.visibility=`hidden`,je=null,b===`third`&&s.root.visible){let e=s.bounds(),t=[];for(let n of[e.min.x,e.max.x])for(let r of[e.min.y,e.max.y])for(let o of[e.min.z,e.max.z])t.push(new a(n,r,o).project(i));t.every(e=>e.z<1&&e.z>-1)&&(je={left:Math.min(...t.map(e=>(e.x*.5+.5)*innerWidth))-12,right:Math.max(...t.map(e=>(e.x*.5+.5)*innerWidth))+12,top:Math.min(...t.map(e=>(-e.y*.5+.5)*innerHeight))-12,bottom:Math.max(...t.map(e=>(-e.y*.5+.5)*innerHeight))+12})}let l=u.hint.getBoundingClientRect(),d=[...document.querySelectorAll(`.hud,#action-status,#toast`)].filter(e=>!e.hidden).map(e=>e.getBoundingClientRect()),p=qa({x:(n.x*.5+.5)*innerWidth,y:(-n.y*.5+.5)*innerHeight},je,l.width,l.height,{width:innerWidth,height:innerHeight},d,Me);Me=p,u.hint.hidden=!p,p&&(u.hint.style.left=`${Math.round((p.left+p.right)/2)}px`,u.hint.style.top=`${Math.round(p.bottom)}px`),u.hint.style.visibility=``}function Pe(e){se.set(g[0],ua(h),g[1]);let t=f.snapshot();if(t.spec){se.lerp(new a(...t.spec.anchor),t.blend);let e=Math.atan2(Math.sin(t.spec.yaw-N),Math.cos(t.spec.yaw-N));s.root.rotation.y=N+e*t.blend}if(t.kind===`swing`){let e=o.swing();se.y+=e.deltaY,se.z+=e.deltaZ}if(s.root.position.copy(se),oe.copy(se).add(new a(0,1.14,0)),t.kind===`sleep`&&oe.lerp(se.clone().add(new a(0,.24,-1.04)),t.blend),b===`third`){let t=C*Math.cos(S);H.set(oe.x+Math.sin(x)*t,oe.y+Math.sin(S)*C,oe.z+Math.cos(x)*t);let n=H.clone().sub(oe),r=n.length();le.set(oe,n.normalize());let a=r;for(let e of o.occluders){let t=le.intersectBox(e.clone().expandByScalar(.12),ue);if(t){let e=t.distanceTo(oe);e>.01&&e<a&&(a=Math.max(.18,e-.16))}}a<r&&H.copy(oe).addScaledVector(le.direction,a),H.y=Math.max(ua(h)+.22,H.y),!W||a<r||p.value.reducedMotion?i.position.copy(H):i.position.lerp(H,1-Math.exp(-e*14)),Ae(oe,i.position,.02)&&i.position.copy(H),i.lookAt(oe)}else i.position.copy(oe),ce.set(-Math.sin(x)*Math.cos(S),-Math.sin(S),-Math.cos(x)*Math.cos(S)),i.lookAt(oe.clone().add(ce));o.lab.clampCamera(i.position,h.level,g),i.lookAt(b===`third`?oe:i.position.clone().add(ce)),W=!0;let n=b===`first`?1:A.smoothstep(i.position.distanceTo(oe),.7,2.5);s.setOpacity(n),s.root.visible=b===`third`&&n>.015,s.fp.visible=b===`first`&&!(t.kind===`sleep`&&t.blend>.7),i.updateMatrixWorld(),s.faceCamera(i)}function Fe(){if(St(g,h.level)){let e=mt(h.level),t=pt[e],n=t?`AI实验室 · ${e+1}F ${t.name}`:`AI实验室`;V!==n&&(V=n,u.location.textContent=n);return}let e=h.stair===null?h.level===2?`屋顶花架 · 吹一阵湖风`:h.level===1?g[0]<0&&g[1]>4?`景观阳台 · 沿客厅前侧看花园`:g[0]<.45?`挑空栏廊 · 客厅的光透上来`:g[1]<-6?`开放书房 · 读一点喜欢的文字`:g[1]>6&&g[0]<6?`休息区 · 与活动区并排相连`:g[1]>4.3&&g[0]>=6&&g[0]<10?`活动区 · 留一块自由玩耍的地方`:`共享平台 · 书房、休息区与阳台彼此敞开`:g[0]<-14?g[1]>10?`花园 · 小桥边有锦鲤在游`:`临湖廊台 · 慢一点，也很好`:g[0]<0?g[1]>4?`庭院 · 客厅窗外的花园`:`客厅 · 与玄关和餐厨连通`:g[0]>14&&g[1]<-8?`餐饮露台 · 从厨房走到花园`:g[1]<-7?`开放餐厨 · 阳光落在餐桌上`:g[1]>12||g[0]>14?`庭院 · 顺着花径走走`:g[0]>5.8&&g[1]>8.6?`窗边长桌 · 坐下来看看花园`:`玄关 · 直接走向客厅、餐厨和楼梯`:`楼梯 · 顺着木阶慢慢走`;e!==V&&(V=e,u.location.textContent=e)}function Ie(e){if(w||document.hidden)return;if(T=requestAnimationFrame(Ie),u.panel.open){E=0,D=0;return}let t=p.profile,a=!!_||f.active||me.size>0||e-F<250,d=1e3/(a?t.fps:t.idle);if(B=a?t.fps:t.idle,e-D<d-.25)return;re=E?e-E:0,D=e-(e-D)%d;let v=E?Math.min((e-E)/1e3,.12):0;E=e,ee+=v,o.lighting.update([g[0],ua(h),g[1]],h.level,p.value.quality,v),o.doors.animate(v,p.value.reducedMotion),o.doors.revision!==l&&(c=da(o.blocks),l=o.doors.revision);let b=f.active;if(f.update(v),b&&!f.active&&(n.shadowMap.needsUpdate=!0),!f.active&&k){let e=k,t=y;k=null,ve(e,t)}if(De(v),!f.active){let e=Math.atan2(Math.sin(ie-s.root.rotation.y),Math.cos(ie-s.root.rotation.y));s.root.rotation.y+=e*(1-Math.exp(-v*14))}let x=f.snapshot(),S=p.value.reducedMotion;s.animate(v,!!_,x,S),o.animate(v*(S?.25:1)),o.activityEffect(x.kind,x.time,S,x.blend),fe>0&&(fe-=v,fe<=0&&(G.visible=!1));let C=x.kind?{sit:`坐着歇一会儿`,eat:`慢慢吃一顿饭`,wash:`洗洗手`,sleep:`躺下来休息`,stretch:`伸个懒腰`,fold:`把衣服叠好`,swing:`坐在秋千上轻轻荡`}[x.kind]+` · 点击地面或按 Esc 结束`:``;m.hidden=!f.active,m.textContent!==C&&(m.textContent=C),o.lab.update(h.level,g),Pe(v),Ne(v),Fe(),te+=v,t.shadows&&(_||f.active)&&te>=(p.value.quality===`clear`?.15:.3)&&(te=0,n.shadowMap.needsUpdate=!0),n.shadowMap.needsUpdate&&t.shadows&&ne++,n.render(r,i),P++}let Re=null,Y=(e,t)=>{if(u.panel.open)return;K.set(e/innerWidth*2-1,-t/innerHeight*2+1),pe.setFromCamera(K,i);let n=pe.intersectObjects([...o.pickObjects,...o.pickFloors],!1).filter(e=>{let t=e.object.userData;return t.stair===void 0?h.stair===null?t.level===h.level:t.level===h.stair||t.level===h.stair+1:h.stair===t.stair||h.level===t.stair||h.level===t.stair+1}).find(e=>!Ae(i.position,e.point,.15));n?(Re={x:e,y:t,hit:n.point.toArray(),hotspot:n.object.userData.hotspot??null,level:n.object.userData.level,stair:n.object.userData.stair??null,camera:i.position.toArray(),yaw:x,pitch:S},n.object.userData.hotspot?Te(o.hotspots.find(e=>e.id===n.object.userData.hotspot)):ve(la([n.point.x,n.point.z],n.object.userData.level,n.object.userData.stair??null))):f.active&&(f.stop(),k=null,y=null,_e(`先停一下，再点空地继续。`))};function ze(){for(let t of me.keys())e.hasPointerCapture(t)&&e.releasePointerCapture(t);me.clear(),he=!1,ge=0}let Be=t=>{if(!u.panel.open&&(F=performance.now(),e.setPointerCapture(t.pointerId),me.set(t.pointerId,{x:t.clientX,y:t.clientY,px:t.clientX,py:t.clientY,max:0,type:t.pointerType,button:t.button}),me.size>1)){he=!0;let e=[...me.values()];ge=Math.hypot(e[0].px-e[1].px,e[0].py-e[1].py)}},Ve=e=>{let t=me.get(e.pointerId);if(!t)return;F=performance.now();let n=e.clientX-t.px,r=e.clientY-t.py;if(t.px=e.clientX,t.py=e.clientY,t.max=Math.max(t.max,Math.hypot(e.clientX-t.x,e.clientY-t.y)),me.size>1){let e=[...me.values()],t=Math.hypot(e[0].px-e[1].px,e[0].py-e[1].py);ge>0&&(C=A.clamp(C-(t-ge)*.02,2.2,10)),ge=t}else(t.button===2||t.type===`touch`&&t.max>8)&&(x-=n*.005,S=A.clamp(S+r*.004,b===`first`?-.8:.05,b===`first`?.9:1))},He=e=>{let t=me.get(e.pointerId);me.delete(e.pointerId);let n=he;me.size||(he=!1,ge=0),t&&t.max<7&&!n&&t.button===0&&Y(e.clientX,e.clientY)},Ue=e=>{me.delete(e.pointerId),me.size||(he=!1)},We=e=>{e.preventDefault(),F=performance.now(),b===`third`&&!u.panel.open&&(C=A.clamp(C+e.deltaY*.007,2.2,10))},Ge=e=>e.preventDefault(),Ke=e=>{e.preventDefault(),lt(),t()},qe=()=>{n.setSize(Math.round(innerWidth*p.profile.scale),Math.round(innerHeight*p.profile.scale),!1),i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix()},Je=()=>{cancelAnimationFrame(T),ze(),E=0,D=0,!document.hidden&&!w&&(T=requestAnimationFrame(Ie))},Ye=()=>{b=b===`third`?`first`:`third`,S=A.clamp(S,b===`third`?.05:-.8,b===`third`?1:.9),W=!1,F=performance.now(),n.shadowMap.needsUpdate=!0,u.cam.querySelector(`span`).textContent=b===`third`?`第一人称`:`第三人称`,u.cam.setAttribute(`aria-label`,`切换到${b===`third`?`第一人称`:`第三人称`}`),document.body.classList.toggle(`first`,b===`first`)},Xe=()=>ye(`在湖边的小窝走走`,`<p>门关闭时不能穿过；靠近并点击物件旁的提示开门，门完全打开后再通过。玻璃窗不可穿行。鼠标左键点击可见地面或木阶行走；按住右键环顾，滚轮调整第三人称距离。近处家具可能挡住远处落点，可先走到通道再继续。</p><p>花园东南侧的石径连接AI实验楼；入口朝向住宅。进入展厅后点击展台看实验，靠近电梯可选择楼层。东侧楼梯连接一层、二层和屋顶，角色会沿木阶移动。书架和电脑已搬到二层北侧书房，茶几相册和电视在一层客厅。</p><p>二层中央共享平台可到开放书房、并排的休息区与活动区，以及客厅前侧的景观阳台。右上角切换视角会保留位置与楼层；关闭内容浮层也会回到原地。</p>`),Ze=()=>{I.reset(),u.panel.classList.remove(`is-lab`)};u.panel.addEventListener(`close`,Ze);let Qe=()=>{u.panel.open&&u.panel.close(),h.level>=3?be(pt[mt(h.level)]?.id):(x=Math.PI*1.25,S=.36,C=7,W=!1,ve(la(gt(0,-6.6),0)),_e(`沿花园石径走向实验楼；进入后靠近展台或电梯。`))};L.addEventListener(`click`,Qe);let et=()=>u.panel.close(),tt=()=>{O&&Te(O)},nt=()=>document.querySelector(`#welcome`).hidden=!0;function rt(){let e=p.profile;n.shadowMap.enabled=e.shadows,o.configureShadows(e.shadowSize,e.shadows),r.traverse(e=>{if(e instanceof Z)for(let t of Array.isArray(e.material)?e.material:[e.material])t.needsUpdate=!0}),qe(),n.shadowMap.needsUpdate=!0,D=0,W&&(n.render(r,i),P++)}let it=()=>{f.active?_e(`先结束当前动作，再打招呼吧。`):(_=null,y=null,k=null,G.visible=!1,s.wave(),n.shadowMap.needsUpdate=!0)};document.querySelector(`#wave`).addEventListener(`click`,it);let at=()=>{ye(`小窝设置`,`<div class="settings-form"><label for="quality">画面</label><select id="quality"><option value="clear">清晰 · 更细的像素与完整阴影</option><option value="balanced">均衡 · 日常探索</option><option value="light">流畅 · 减少阴影与画面负担</option></select><label class="settings-check"><input id="reduced-motion" type="checkbox">减少环境晃动和角色起伏</label><p>设置仅保存在这台设备的浏览器中。</p><p id="settings-note" role="status"></p><button id="reset-settings" type="button">恢复默认</button></div>`);let e=u.body.querySelector(`#quality`),t=u.body.querySelector(`#reduced-motion`),n=u.body.querySelector(`#settings-note`),r=()=>{e.value=p.value.quality,t.checked=p.value.reducedMotion,n.textContent=p.saved?`设置已应用。`:`选择已应用；当前浏览器未能保存设置。`};r();let i=()=>{p.set({quality:e.value,reducedMotion:t.checked}),rt(),r()};e.addEventListener(`change`,i),t.addEventListener(`change`,i),u.body.querySelector(`#reset-settings`).addEventListener(`click`,()=>{p.reset(),rt(),r()})},ot=e=>{e.key===`Escape`&&!u.panel.open&&f.active&&(e.preventDefault(),k=null,y=null,f.stop(),_e(`先歇到这里，继续走走吧。`))};u.cam.addEventListener(`click`,Ye),document.querySelector(`#help`).addEventListener(`click`,Xe),document.querySelector(`#settings`).addEventListener(`click`,at),document.querySelector(`#close-panel`).addEventListener(`click`,et),document.querySelector(`#dismiss-welcome`).addEventListener(`click`,nt),u.act.addEventListener(`click`,tt),document.addEventListener(`keydown`,ot),e.addEventListener(`pointerdown`,Be),e.addEventListener(`pointermove`,Ve),e.addEventListener(`pointerup`,He),e.addEventListener(`pointercancel`,Ue),e.addEventListener(`wheel`,We,{passive:!1}),e.addEventListener(`contextmenu`,Ge),e.addEventListener(`webglcontextlost`,Ke),window.addEventListener(`resize`,qe),document.addEventListener(`visibilitychange`,Je);let st=new URLSearchParams(location.search).get(`labFloor`),ct=pt.findIndex(e=>e.id===st);ct>=0&&(h=la(gt(0,-2.9),Ct(ct)),g=h.point,x=Math.PI/4+Math.PI,S=.23),o.lab.update(h.level,g),s.root.rotation.y=ct>=0?Math.PI/4:Math.PI,ie=s.root.rotation.y,document.body.classList.remove(`first`),u.cam.querySelector(`span`).textContent=`第一人称`,u.cam.setAttribute(`aria-label`,`切换到第一人称`),m.hidden=!0,rt(),Pe(0),o.animate(0),n.render(r,i),T=requestAnimationFrame(Ie);function lt(){w||(clearTimeout(z),L.removeEventListener(`click`,Qe),L.remove(),R.remove(),u.panel.removeEventListener(`close`,Ze),I.dispose(),w=!0,cancelAnimationFrame(T),clearTimeout(j),ze(),f.reset(),m.hidden=!0,u.toast.hidden=!0,e.removeEventListener(`pointerdown`,Be),e.removeEventListener(`pointermove`,Ve),e.removeEventListener(`pointerup`,He),e.removeEventListener(`pointercancel`,Ue),e.removeEventListener(`wheel`,We),e.removeEventListener(`contextmenu`,Ge),e.removeEventListener(`webglcontextlost`,Ke),window.removeEventListener(`resize`,qe),document.removeEventListener(`visibilitychange`,Je),u.cam.removeEventListener(`click`,Ye),document.querySelector(`#wave`).removeEventListener(`click`,it),document.querySelector(`#settings`).removeEventListener(`click`,at),document.removeEventListener(`keydown`,ot),document.querySelector(`#help`).removeEventListener(`click`,Xe),document.querySelector(`#close-panel`).removeEventListener(`click`,et),document.querySelector(`#dismiss-welcome`).removeEventListener(`click`,nt),u.act.removeEventListener(`click`,tt),u.hint.hidden=!0,d.dispose(),u.panel.open&&u.panel.close(),o.dispose(),s.dispose(),G.geometry.dispose(),G.material.dispose(),n.dispose(),n.forceContextLoss())}return{dispose:lt,snapshot:()=>({lab:o.lab.snapshot(),labContent:I.snapshot(),presentation:{avatarScreen:je,duvet:o.bed(),swing:o.swing(),garden:o.garden()},lastClick:Re,position:[...g],level:h.level,stair:h.stair,height:ua(h),visualPosition:s.root.position.toArray(),mode:b,yaw:x,pitch:S,moving:!!_,path:_?.map(e=>({...e,point:[...e.point],height:ua(e)}))??[],rest:f.snapshot().kind===`sit`&&f.active,restBlend:f.snapshot().kind===`sit`?f.snapshot().blend:0,action:f.snapshot(),inputPointers:me.size,rendering:{targetFps:B,...p.value,...p.profile,width:e.width,height:e.height,frames:P,shadowUpdates:ne,lastFrameMs:re},modalOpen:u.panel.open,content:d.snapshot(),nearestInteraction:O?.id??null,lampOn:o.lampOn,elapsed:ee,resources:{geometries:n.info.memory.geometries,textures:n.info.memory.textures,calls:n.info.render.calls},lighting:o.lighting.snapshot(),doors:o.doors.snapshot(),windows:o.windows.map(e=>({...e})),world:o.stats,colliders:o.blocks.map(e=>({...e})),occluders:o.occluders.map(e=>({min:e.min.toArray(),max:e.max.toArray()})),navCells:c.cellCount,joints:s.joints(),camera:i.position.toArray(),targets:o.hotspots.map(e=>({id:e.id,at:e.at.toArray(),approach:e.approach,level:e.level,activity:e.activity})),viewport:{width:innerWidth,height:innerHeight},projection:e=>new a(...e).project(i).toArray()})}}export{Ja as startGame};