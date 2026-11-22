const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./background.vertex-CX5h_gQT.js","./shaderStore-D-XQlhUT.js","./bonesVertex-D9u7574l.js","./bakedVertexAnimation-C-a6t_tB.js","./clipPlaneVertex-DKhVm1NW.js","./instancesDeclaration-DsiFqYXH.js","./helperFunctions-BH8P-eyq.js","./sceneUboDeclaration-B96Tfx7b.js","./backgroundUboDeclaration-ClJLip40.js","./logDepthDeclaration-DYYUVTrx.js","./logDepthVertex-DaIBRo0c.js","./shadowsVertex-BWHRiOQY.js","./background.fragment-DHyskF3V.js","./clipPlaneFragment-Ct2VqHzk.js","./reflectionFunction-BvFXGAfy.js","./imageProcessingFunctions-DS1LMf3p.js","./shadowsFragmentFunctions-ytDjjpUn.js","./lightsFragmentFunctions-BM7MW5PY.js","./fogFragment-Dqlv8okl.js","./lightFragment-CHI52C6q.js"])))=>i.map(i=>d[i]);
import{i as e,o as t,s as n}from"./math.vector.pure-C0qb8_DJ.js";import{t as r}from"./observable.pure-BmPG9gPP.js";import{t as i}from"./shaderStore-D-XQlhUT.js";import{t as a}from"./sceneUboDeclaration-B5VhSG0v.js";import{t as o}from"./logger-CuBYPcDK.js";import{n as s}from"./domManagement-BqltO0ki.js";import{t as c}from"./timingTools-DJ40Zbjg.js";import{b as l,h as u,i as d,n as f,o as ee,p as te,v as p,x as m,y as h}from"./decorators-C_ra_8EP.js";import{t as ne}from"./smartArray-BRfcgNbX.js";import{s as g}from"./fileTools.pure-C6eimILT.js";import{t as re}from"./decorators.serialization-CUCV1J9o.js";import{t as _}from"./math.color.pure-CkEBM6c0.js";import{t as ie}from"./imageProcessingConfiguration.pure-BtlLTNWx.js";import{r as v}from"./buffer.pure-B9PujaVE.js";import{C as ae,D as oe,M as se,N as ce,O as le,S as ue,a as de,b as fe,c as pe,d as me,f as he,h as ge,i as _e,j as y,k as ve,m as ye,n as be,o as xe,r as Se,s as Ce,v as we,w as Te,x as Ee,y as De}from"./material.pure-Cl2hqDTB.js";import{t as b}from"./preload-helper-HclGiUj8.js";import{t as x}from"./baseTexture.pure-Bvy1p5-v.js";import{n as S}from"./texture.pure-DEIEHbsx.js";import{o as C,t as w}from"./mesh.pure-BMkN6MDT.js";import{t as T}from"./math.axis-CggXj7tf.js";import{At as E,Bt as D,Ct as O,Ft as k,Ht as A,It as j,Ot as M,Pt as N,Qt as P,R as F,Rt as Oe,Sn as I,St as ke,Tn as Ae,Ut as je,Vt as Me,Xt as Ne,Zt as Pe,_t as Fe,an as Ie,bn as Le,cn as L,dn as Re,fn as ze,gt as Be,in as Ve,kt as He,mn as Ue,pn as We,qt as Ge,rn as Ke,st as qe,vt as Je,wt as Ye,xn as Xe,yn as Ze,yt as Qe,zt as $e}from"../webverse-boot.js";import{t as R}from"./backgroundUboDeclaration-i4MsxPq1.js";import{t as et}from"./baseTexture.polynomial.pure-T__YV4xa.js";var z=`backgroundVertexDeclaration`,B=`uniform mat4 view;uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
uniform float shadowLevel;
#ifdef DIFFUSE
uniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;
#endif
#ifdef REFLECTION
uniform vec2 vReflectionInfos;uniform mat4 reflectionMatrix;uniform vec3 vReflectionMicrosurfaceInfos;uniform float fFovMultiplier;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
`;i.IncludesShadersStore[z]||(i.IncludesShadersStore[z]=B);var V={name:z,shader:B},H=`backgroundVertexShader`,U=`precision highp float;
#include<__decl__backgroundVertex>
#include<helperFunctions>
attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef MAINUV1
varying vec2 vMainUV1;
#endif
#ifdef MAINUV2
varying vec2 vMainUV2;
#endif
#if defined(DIFFUSE) && DIFFUSEDIRECTUV==0
varying vec2 vDiffuseUV;
#endif
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#ifdef REFLECTIONMAP_SKYBOX
varying vec3 vPositionUVW;
#endif
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
varying vec3 vDirectionW;
#endif
#include<logDepthDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef REFLECTIONMAP_SKYBOX
vPositionUVW=position;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*finalWorld*vec4(position,1.0);} else {gl_Position=viewProjectionR*finalWorld*vec4(position,1.0);}
#else
gl_Position=viewProjection*finalWorld*vec4(position,1.0);
#endif
vec4 worldPos=finalWorld*vec4(position,1.0);vPositionW=vec3(worldPos);
#ifdef NORMAL
mat3 normalWorld=mat3(finalWorld);
#ifdef NONUNIFORMSCALING
normalWorld=transposeMat3(inverseMat3(normalWorld));
#endif
vNormalW=normalize(normalWorld*normal);
#endif
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
vDirectionW=normalize(vec3(finalWorld*vec4(position,0.0)));
#ifdef EQUIRECTANGULAR_RELFECTION_FOV
mat3 screenToWorld=inverseMat3(mat3(finalWorld*viewProjection));vec3 segment=mix(vDirectionW,screenToWorld*vec3(0.0,0.0,1.0),abs(fFovMultiplier-1.0));if (fFovMultiplier<=1.0) {vDirectionW=normalize(segment);} else {vDirectionW=normalize(vDirectionW+(vDirectionW-segment));}
#endif
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef MAINUV1
vMainUV1=uv;
#endif
#ifdef MAINUV2
vMainUV2=uv2;
#endif
#if defined(DIFFUSE) && DIFFUSEDIRECTUV==0
if (vDiffuseInfos.x==0.)
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv,1.0,0.0));}
else
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#ifdef VERTEXCOLOR
vColor=colorUpdated;
#endif
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;i.ShadersStore[H]||(i.ShadersStore[H]=U);var tt=[V,a,R,I,Xe,Le,Ze,Ue,We,ze,Re,L,Ie,Ve,Ke,P,Pe,Ne,Ge];for(let e of tt)i.IncludesShadersStore[e.name]||(i.IncludesShadersStore[e.name]=e.shader);var nt={name:H,shader:U},W=`backgroundFragmentDeclaration`,G=`uniform vec4 vEyePosition;uniform vec4 vPrimaryColor;
#ifdef USEHIGHLIGHTANDSHADOWCOLORS
uniform vec4 vPrimaryColorShadow;
#endif
uniform float shadowLevel;uniform float alpha;
#ifdef DIFFUSE
uniform vec2 vDiffuseInfos;
#endif
#ifdef REFLECTION
uniform vec2 vReflectionInfos;uniform mat4 reflectionMatrix;uniform vec3 vReflectionMicrosurfaceInfos;
#endif
#if defined(REFLECTIONFRESNEL) || defined(OPACITYFRESNEL)
uniform vec3 vBackgroundCenter;
#endif
#ifdef REFLECTIONFRESNEL
uniform vec4 vReflectionControl;
#endif
#if defined(REFLECTIONMAP_SPHERICAL) || defined(REFLECTIONMAP_PROJECTION) || defined(REFRACTION)
uniform mat4 view;
#endif
#ifdef PROJECTED_GROUND
uniform vec2 projectedGroundInfos;
#endif
`;i.IncludesShadersStore[W]||(i.IncludesShadersStore[W]=G);var rt={name:W,shader:G},K=`intersectionFunctions`,q=`float diskIntersectWithBackFaceCulling(vec3 ro,vec3 rd,vec3 c,float r) {float d=rd.y;if(d>0.0) { return 1e6; }
vec3 o=ro-c;float t=-o.y/d;vec3 q=o+rd*t;return (dot(q,q)<r*r) ? t : 1e6;}
vec2 sphereIntersect(vec3 ro,vec3 rd,vec3 ce,float ra) {vec3 oc=ro-ce;float b=dot(oc,rd);float c=dot(oc,oc)-ra*ra;float h=b*b-c;if(h<0.0) { return vec2(-1.0,-1.0); }
h=sqrt(h);return vec2(-b+h,-b-h);}
vec2 sphereIntersectFromOrigin(vec3 ro,vec3 rd,float ra) {float b=dot(ro,rd);float c=dot(ro,ro)-ra*ra;float h=b*b-c;if(h<0.0) { return vec2(-1.0,-1.0); }
h=sqrt(h);return vec2(-b+h,-b-h);}`;i.IncludesShadersStore[K]||(i.IncludesShadersStore[K]=q);var it={name:K,shader:q},J=`backgroundPixelShader`,Y=`#ifdef TEXTURELODSUPPORT
#extension GL_EXT_shader_texture_lod : enable
#endif
precision highp float;
#include<__decl__backgroundFragment>
#include<helperFunctions>
varying vec3 vPositionW;
#ifdef MAINUV1
varying vec2 vMainUV1;
#endif 
#ifdef MAINUV2 
varying vec2 vMainUV2; 
#endif 
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef DIFFUSE
#if DIFFUSEDIRECTUV==1
#define vDiffuseUV vMainUV1
#elif DIFFUSEDIRECTUV==2
#define vDiffuseUV vMainUV2
#else
varying vec2 vDiffuseUV;
#endif
uniform sampler2D diffuseSampler;
#endif
#ifdef REFLECTION
#ifdef REFLECTIONMAP_3D
#define sampleReflection(s,c) textureCube(s,c)
uniform samplerCube reflectionSampler;
#ifdef TEXTURELODSUPPORT
#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)
#else
uniform samplerCube reflectionSamplerLow;uniform samplerCube reflectionSamplerHigh;
#endif
#else
#define sampleReflection(s,c) texture2D(s,c)
uniform sampler2D reflectionSampler;
#ifdef TEXTURELODSUPPORT
#define sampleReflectionLod(s,c,l) texture2DLodEXT(s,c,l)
#else
uniform samplerCube reflectionSamplerLow;uniform samplerCube reflectionSamplerHigh;
#endif
#endif
#ifdef REFLECTIONMAP_SKYBOX
varying vec3 vPositionUVW;
#else
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
varying vec3 vDirectionW;
#endif
#endif
#include<reflectionFunction>
#endif
#ifndef FROMLINEARSPACE
#define FROMLINEARSPACE;
#endif
#ifndef SHADOWONLY
#define SHADOWONLY;
#endif
#include<imageProcessingDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<imageProcessingFunctions>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<clipPlaneFragmentDeclaration>
#include<fogFragmentDeclaration>
#ifdef REFLECTIONFRESNEL
#define FRESNEL_MAXIMUM_ON_ROUGH 0.25
vec3 fresnelSchlickEnvironmentGGX(float VdotN,vec3 reflectance0,vec3 reflectance90,float smoothness)
{float weight=mix(FRESNEL_MAXIMUM_ON_ROUGH,1.0,smoothness);return reflectance0+weight*(reflectance90-reflectance0)*pow5(saturate(1.0-VdotN));}
#endif
#ifdef PROJECTED_GROUND
#include<intersectionFunctions>
vec3 project(vec3 viewDirectionW,vec3 eyePosition) {float radius=projectedGroundInfos.x;float height=projectedGroundInfos.y;vec3 camDir=-viewDirectionW;float skySphereDistance=sphereIntersectFromOrigin(eyePosition,camDir,radius).x;vec3 skySpherePositionW=eyePosition+camDir*skySphereDistance;vec3 p=normalize(skySpherePositionW);eyePosition.y-=height;float sIntersection=sphereIntersectFromOrigin(eyePosition,p,radius).x;vec3 h=vec3(0.0,-height,0.0);float dIntersection=diskIntersectWithBackFaceCulling(eyePosition,p,h,radius);p=(eyePosition+min(sIntersection,dIntersection)*p);return p;}
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(0.0,1.0,0.0);
#endif
float shadow=1.;float globalShadow=0.;float shadowLightCount=0.;float aggShadow=0.;float numLights=0.;
#include<lightFragment>[0..maxSimultaneousLights]
#ifdef SHADOWINUSE
globalShadow/=shadowLightCount;
#else
globalShadow=1.0;
#endif
#ifndef BACKMAT_SHADOWONLY
vec4 reflectionColor=vec4(1.,1.,1.,1.);
#ifdef REFLECTION
#ifdef PROJECTED_GROUND
vec3 reflectionVector=project(viewDirectionW,vEyePosition.xyz);reflectionVector=vec3(reflectionMatrix*vec4(reflectionVector,1.));
#else
vec3 reflectionVector=computeReflectionCoords(vec4(vPositionW,1.0),normalW);
#endif
#ifdef REFLECTIONMAP_OPPOSITEZ
reflectionVector.z*=-1.0;
#endif
#ifdef REFLECTIONMAP_3D
vec3 reflectionCoords=reflectionVector;
#else
vec2 reflectionCoords=reflectionVector.xy;
#ifdef REFLECTIONMAP_PROJECTION
reflectionCoords/=reflectionVector.z;
#endif
reflectionCoords.y=1.0-reflectionCoords.y;
#endif
#ifdef REFLECTIONBLUR
float reflectionLOD=vReflectionInfos.y;
#ifdef TEXTURELODSUPPORT
reflectionLOD=reflectionLOD*log2(vReflectionMicrosurfaceInfos.x)*vReflectionMicrosurfaceInfos.y+vReflectionMicrosurfaceInfos.z;reflectionColor=sampleReflectionLod(reflectionSampler,reflectionCoords,reflectionLOD);
#else
float lodReflectionNormalized=saturate(reflectionLOD);float lodReflectionNormalizedDoubled=lodReflectionNormalized*2.0;vec4 reflectionSpecularMid=sampleReflection(reflectionSampler,reflectionCoords);if(lodReflectionNormalizedDoubled<1.0){reflectionColor=mix(
sampleReflection(reflectionSamplerHigh,reflectionCoords),
reflectionSpecularMid,
lodReflectionNormalizedDoubled
);} else {reflectionColor=mix(
reflectionSpecularMid,
sampleReflection(reflectionSamplerLow,reflectionCoords),
lodReflectionNormalizedDoubled-1.0
);}
#endif
#else
vec4 reflectionSample=sampleReflection(reflectionSampler,reflectionCoords);reflectionColor=reflectionSample;
#endif
#ifdef RGBDREFLECTION
reflectionColor.rgb=fromRGBD(reflectionColor);
#endif
#ifdef GAMMAREFLECTION
reflectionColor.rgb=toLinearSpace(reflectionColor.rgb);
#endif
#ifdef REFLECTIONBGR
reflectionColor.rgb=reflectionColor.bgr;
#endif
reflectionColor.rgb*=vReflectionInfos.x;
#endif
vec3 diffuseColor=vec3(1.,1.,1.);float finalAlpha=alpha;
#ifdef DIFFUSE
vec4 diffuseMap=texture2D(diffuseSampler,vDiffuseUV);
#ifdef GAMMADIFFUSE
diffuseMap.rgb=toLinearSpace(diffuseMap.rgb);
#endif
diffuseMap.rgb*=vDiffuseInfos.y;
#ifdef DIFFUSEHASALPHA
finalAlpha*=diffuseMap.a;
#endif
diffuseColor=diffuseMap.rgb;
#endif
#ifdef REFLECTIONFRESNEL
vec3 colorBase=diffuseColor;
#else
vec3 colorBase=reflectionColor.rgb*diffuseColor;
#endif
colorBase=max(colorBase,0.0);
#ifdef USERGBCOLOR
vec3 finalColor=colorBase;
#else
#ifdef USEHIGHLIGHTANDSHADOWCOLORS
vec3 mainColor=mix(vPrimaryColorShadow.rgb,vPrimaryColor.rgb,colorBase);
#else
vec3 mainColor=vPrimaryColor.rgb;
#endif
vec3 finalColor=colorBase*mainColor;
#endif
#ifdef REFLECTIONFRESNEL
vec3 reflectionAmount=vReflectionControl.xxx;vec3 reflectionReflectance0=vReflectionControl.yyy;vec3 reflectionReflectance90=vReflectionControl.zzz;float VdotN=dot(normalize(vEyePosition.xyz),normalW);vec3 planarReflectionFresnel=fresnelSchlickEnvironmentGGX(saturate(VdotN),reflectionReflectance0,reflectionReflectance90,1.0);reflectionAmount*=planarReflectionFresnel;
#ifdef REFLECTIONFALLOFF
float reflectionDistanceFalloff=1.0-saturate(length(vPositionW.xyz-vBackgroundCenter)*vReflectionControl.w);reflectionDistanceFalloff*=reflectionDistanceFalloff;reflectionAmount*=reflectionDistanceFalloff;
#endif
finalColor=mix(finalColor,reflectionColor.rgb,saturate(reflectionAmount));
#endif
#ifdef OPACITYFRESNEL
float viewAngleToFloor=dot(normalW,normalize(vEyePosition.xyz-vBackgroundCenter));const float startAngle=0.1;float fadeFactor=saturate(viewAngleToFloor/startAngle);finalAlpha*=fadeFactor*fadeFactor;
#endif
#ifdef SHADOWINUSE
finalColor=mix(finalColor*shadowLevel,finalColor,globalShadow);
#endif
vec4 color=vec4(finalColor,finalAlpha);
#else
vec4 color=vec4(vPrimaryColor.rgb,(1.0-clamp(globalShadow,0.,1.))*alpha);
#endif
#include<logDepthFragment>
#include<fogFragment>
#ifdef IMAGEPROCESSINGPOSTPROCESS
#if !defined(SKIPFINALCOLORCLAMP)
color.rgb=clamp(color.rgb,0.,30.0);
#endif
#else
color=applyImageProcessing(color);
#endif
#ifdef PREMULTIPLYALPHA
color.rgb*=color.a;
#endif
#ifdef NOISE
color.rgb+=dither(vPositionW.xy,0.5);color=max(color,0.0);
#endif
gl_FragColor=color;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;i.ShadersStore[J]||(i.ShadersStore[J]=Y);var at=[rt,a,R,I,j,k,je,A,Me,D,$e,Oe,N,L,E,He,it,M,Ye,O,ke];for(let e of at)i.IncludesShadersStore[e.name]||(i.IncludesShadersStore[e.name]=e.shader);var ot={name:J,shader:Y},st=class extends Qe{},ct=class extends Je(st){constructor(){super(),this.DIFFUSE=!1,this.DIFFUSEDIRECTUV=0,this.GAMMADIFFUSE=!1,this.DIFFUSEHASALPHA=!1,this.OPACITYFRESNEL=!1,this.REFLECTIONBLUR=!1,this.REFLECTIONFRESNEL=!1,this.REFLECTIONFALLOFF=!1,this.TEXTURELODSUPPORT=!1,this.PREMULTIPLYALPHA=!1,this.USERGBCOLOR=!1,this.USEHIGHLIGHTANDSHADOWCOLORS=!1,this.BACKMAT_SHADOWONLY=!1,this.NOISE=!1,this.REFLECTIONBGR=!1,this.PROJECTED_GROUND=!1,this.REFLECTION=!1,this.REFLECTIONMAP_3D=!1,this.REFLECTIONMAP_SPHERICAL=!1,this.REFLECTIONMAP_PLANAR=!1,this.REFLECTIONMAP_CUBIC=!1,this.REFLECTIONMAP_PROJECTION=!1,this.REFLECTIONMAP_SKYBOX=!1,this.REFLECTIONMAP_EXPLICIT=!1,this.REFLECTIONMAP_EQUIRECTANGULAR=!1,this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED=!1,this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED=!1,this.INVERTCUBICMAP=!1,this.REFLECTIONMAP_OPPOSITEZ=!1,this.LODINREFLECTIONALPHA=!1,this.GAMMAREFLECTION=!1,this.RGBDREFLECTION=!1,this.EQUIRECTANGULAR_RELFECTION_FOV=!1,this.MAINUV1=!1,this.MAINUV2=!1,this.UV1=!1,this.UV2=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.SHADOWFLOAT=!1,this.LOGARITHMICDEPTH=!1,this.NONUNIFORMSCALING=!1,this.ALPHATEST=!1,this.rebuild()}},lt=class extends qe(Fe){},ut=(()=>{var r,i,a,s,c,g,x,S,C,w,T,E,D,O,k,A,j,M,N;let P=lt,F,Oe=[],I=[],ke,Ae=[],je=[],Me,Ne=[],Pe=[],Fe,Ie=[],Le=[],L,Re=[],ze=[],Ve,He=[],Ue=[],We,Ge=[],Ke=[],qe,Je=[],Ye=[],Xe,Ze=[],Qe=[],$e,R=[],et=[],z,B=[],V=[],H,U=[],tt=[],nt,W=[],G=[],rt,K=[],q=[],it,J=[],Y=[],at,ot=[],st=[],ut,X=[],Z=[],Q,$=[],dt=[],ft,pt=[],mt=[],ht,gt=[],_t=[],vt,yt=[],bt=[],xt,St=[],Ct=[],wt,Tt=[],Et=[],Dt,Ot=[],kt=[],At,jt=[],Mt=[],Nt,Pt=[],Ft=[],It,Lt=[],Rt=[],zt,Bt=[],Vt=[],Ht,Ut=[],Wt=[],Gt,Kt=[],qt=[],Jt,Yt=[],Xt=[],Zt,Qt=[],$t=[],en,tn=[],nn=[],rn,an=[],on=[],sn,cn=[],ln=[],un,dn=[],fn=[],pn,mn=[],hn=[],gn,_n=[],vn=[],yn,bn=[],xn=[];return r=class extends P{get primaryColor(){return p(this,i,`f`)}set primaryColor(e){h(this,i,e,`f`)}get _perceptualColor(){return this.__perceptualColor}set _perceptualColor(e){this.__perceptualColor=e,this._computePrimaryColorFromPerceptualColor(),this._markAllSubMeshesAsLightsDirty()}get primaryColorShadowLevel(){return this._primaryColorShadowLevel}set primaryColorShadowLevel(e){this._primaryColorShadowLevel=e,this._computePrimaryColors(),this._markAllSubMeshesAsLightsDirty()}get primaryColorHighlightLevel(){return this._primaryColorHighlightLevel}set primaryColorHighlightLevel(e){this._primaryColorHighlightLevel=e,this._computePrimaryColors(),this._markAllSubMeshesAsLightsDirty()}get reflectionTexture(){return p(this,a,`f`)}set reflectionTexture(e){h(this,a,e,`f`)}get reflectionBlur(){return p(this,s,`f`)}set reflectionBlur(e){h(this,s,e,`f`)}get diffuseTexture(){return p(this,c,`f`)}set diffuseTexture(e){h(this,c,e,`f`)}get shadowLights(){return p(this,g,`f`)}set shadowLights(e){h(this,g,e,`f`)}get shadowLevel(){return p(this,x,`f`)}set shadowLevel(e){h(this,x,e,`f`)}get sceneCenter(){return p(this,S,`f`)}set sceneCenter(e){h(this,S,e,`f`)}get opacityFresnel(){return p(this,C,`f`)}set opacityFresnel(e){h(this,C,e,`f`)}get reflectionFresnel(){return p(this,w,`f`)}set reflectionFresnel(e){h(this,w,e,`f`)}get reflectionFalloffDistance(){return p(this,T,`f`)}set reflectionFalloffDistance(e){h(this,T,e,`f`)}get reflectionAmount(){return p(this,E,`f`)}set reflectionAmount(e){h(this,E,e,`f`)}get reflectionReflectance0(){return p(this,D,`f`)}set reflectionReflectance0(e){h(this,D,e,`f`)}get reflectionReflectance90(){return p(this,O,`f`)}set reflectionReflectance90(e){h(this,O,e,`f`)}set reflectionStandardFresnelWeight(e){let t=e;t<.5?(t*=2,this.reflectionReflectance0=r.StandardReflectance0*t,this.reflectionReflectance90=r.StandardReflectance90*t):(t=t*2-1,this.reflectionReflectance0=r.StandardReflectance0+(1-r.StandardReflectance0)*t,this.reflectionReflectance90=r.StandardReflectance90+(1-r.StandardReflectance90)*t)}get useRGBColor(){return p(this,k,`f`)}set useRGBColor(e){h(this,k,e,`f`)}get enableNoise(){return p(this,A,`f`)}set enableNoise(e){h(this,A,e,`f`)}get fovMultiplier(){return this._fovMultiplier}set fovMultiplier(e){isNaN(e)&&(e=1),this._fovMultiplier=Math.max(0,Math.min(2,e))}get maxSimultaneousLights(){return p(this,j,`f`)}set maxSimultaneousLights(e){h(this,j,e,`f`)}get shadowOnly(){return p(this,M,`f`)}set shadowOnly(e){h(this,M,e,`f`)}get enableGroundProjection(){return p(this,N,`f`)}set enableGroundProjection(e){h(this,N,e,`f`)}constructor(e,r,o=!1){super(e,r,void 0,o),this._primaryColor=m(this,Oe,void 0),i.set(this,(m(this,I),m(this,Ae,_.White()))),this.__perceptualColor=(m(this,je),m(this,Ne,void 0)),this._primaryColorShadowLevel=(m(this,Pe),m(this,Ie,0)),this._primaryColorHighlightLevel=(m(this,Le),m(this,Re,0)),this._reflectionTexture=(m(this,ze),m(this,He,void 0)),a.set(this,(m(this,Ue),m(this,Ge,null))),this._reflectionBlur=(m(this,Ke),m(this,Je,void 0)),s.set(this,(m(this,Ye),m(this,Ze,0))),this._diffuseTexture=(m(this,Qe),m(this,R,void 0)),c.set(this,(m(this,et),m(this,B,null))),this._shadowLights=(m(this,V),null),g.set(this,m(this,U,null)),this._shadowLevel=(m(this,tt),m(this,W,void 0)),x.set(this,(m(this,G),m(this,K,0))),this._sceneCenter=(m(this,q),m(this,J,void 0)),S.set(this,(m(this,Y),m(this,ot,t.Zero()))),this._opacityFresnel=(m(this,st),m(this,X,void 0)),C.set(this,(m(this,Z),m(this,$,!0))),this._reflectionFresnel=(m(this,dt),m(this,pt,void 0)),w.set(this,(m(this,mt),m(this,gt,!1))),this._reflectionFalloffDistance=(m(this,_t),m(this,yt,void 0)),T.set(this,(m(this,bt),m(this,St,0))),this._reflectionAmount=(m(this,Ct),m(this,Tt,void 0)),E.set(this,(m(this,Et),m(this,Ot,1))),this._reflectionReflectance0=(m(this,kt),m(this,jt,void 0)),D.set(this,(m(this,Mt),m(this,Pt,.05))),this._reflectionReflectance90=(m(this,Ft),m(this,Lt,void 0)),O.set(this,(m(this,Rt),m(this,Bt,.5))),this._useRGBColor=(m(this,Vt),m(this,Ut,void 0)),k.set(this,(m(this,Wt),m(this,Kt,!0))),this._enableNoise=(m(this,qt),m(this,Yt,void 0)),A.set(this,(m(this,Xt),m(this,Qt,!1))),this._fovMultiplier=(m(this,$t),1),this.useEquirectangularFOV=!1,this._maxSimultaneousLights=m(this,tn,4),j.set(this,(m(this,nn),m(this,an,4))),this._shadowOnly=(m(this,on),m(this,cn,!1)),M.set(this,(m(this,ln),m(this,dn,!1))),this.switchToBGR=(m(this,fn),!1),this._enableGroundProjection=!1,N.set(this,m(this,mn,!1)),this.projectedGroundRadius=(m(this,hn),m(this,_n,1e3)),this.projectedGroundHeight=(m(this,vn),m(this,bn,10)),this._renderTargets=(m(this,xn),new ne(16)),this._reflectionControls=n.Zero(),this._white=_.White(),this._primaryShadowColor=_.Black(),this._primaryHighlightColor=_.Black(),this._shadersLoaded=!1,this._attachImageProcessingConfiguration(null),this.getRenderTargetTextures=()=>(this._renderTargets.reset(),this._diffuseTexture&&this._diffuseTexture.isRenderTarget&&this._renderTargets.push(this._diffuseTexture),this._reflectionTexture&&this._reflectionTexture.isRenderTarget&&this._renderTargets.push(this._reflectionTexture),this._renderTargets)}get hasRenderTargetTextures(){return!!(this._diffuseTexture&&this._diffuseTexture.isRenderTarget||this._reflectionTexture&&this._reflectionTexture.isRenderTarget)}needAlphaTesting(){return!0}needAlphaBlending(){return this.alpha<1||this._diffuseTexture!=null&&this._diffuseTexture.hasAlpha||this._shadowOnly}isReadyForSubMesh(e,t,n=!1){let r=t._drawWrapper;if(r.effect&&this.isFrozen&&r._wasPreviouslyReady&&r._wasPreviouslyUsingInstances===n)return!0;t.materialDefines||=new ct;let i=this.getScene(),a=t.materialDefines;if(this._isReadyForSubMesh(t))return!0;let s=i.getEngine();if(Ee(i,e,a,!1,this._maxSimultaneousLights),a._needNormals=!0,!be(i,e,this._maxSimultaneousLights))return!1;if(Te(i,a),a._areTexturesDirty){if(a._needUVs=!1,i.texturesEnabled){if(i.getEngine().getCaps().textureLOD&&(a.TEXTURELODSUPPORT=!0),this._diffuseTexture&&y.DiffuseTextureEnabled){if(!this._diffuseTexture.isReadyOrNotBlocking())return!1;ue(this._diffuseTexture,a,`DIFFUSE`),a.DIFFUSEHASALPHA=this._diffuseTexture.hasAlpha,a.GAMMADIFFUSE=this._diffuseTexture.gammaSpace,a.OPACITYFRESNEL=this._opacityFresnel}else a.DIFFUSE=!1,a.DIFFUSEDIRECTUV=0,a.DIFFUSEHASALPHA=!1,a.GAMMADIFFUSE=!1,a.OPACITYFRESNEL=!1;let e=this._reflectionTexture;if(fe(i,e,a),e&&y.ReflectionTextureEnabled){if(!e.isReadyOrNotBlocking())return!1;a.EQUIRECTANGULAR_RELFECTION_FOV=this.useEquirectangularFOV,a.REFLECTIONBGR=this.switchToBGR,a.REFLECTIONBLUR=this._reflectionBlur>0,this.reflectionFresnel?(a.REFLECTIONFRESNEL=!0,a.REFLECTIONFALLOFF=this.reflectionFalloffDistance>0,this._reflectionControls.x=this.reflectionAmount,this._reflectionControls.y=this.reflectionReflectance0,this._reflectionControls.z=this.reflectionReflectance90,this._reflectionControls.w=1/this.reflectionFalloffDistance):(a.REFLECTIONFRESNEL=!1,a.REFLECTIONFALLOFF=!1)}else a.REFLECTIONFRESNEL=!1,a.REFLECTIONFALLOFF=!1,a.REFLECTIONBLUR=!1}a.PREMULTIPLYALPHA=this.alphaMode===7||this.alphaMode===8,a.USERGBCOLOR=this._useRGBColor,a.NOISE=this._enableNoise}if(a._areLightsDirty&&(a.USEHIGHLIGHTANDSHADOWCOLORS=!this._useRGBColor&&(this._primaryColorShadowLevel!==0||this._primaryColorHighlightLevel!==0),a.BACKMAT_SHADOWONLY=this._shadowOnly),a._areImageProcessingDirty&&this._imageProcessingConfiguration){if(!this._imageProcessingConfiguration.isReady())return!1;this._imageProcessingConfiguration.prepareDefines(a)}if(a._areMiscDirty&&(a.REFLECTIONMAP_3D&&this._enableGroundProjection?(a.PROJECTED_GROUND=!0,a.REFLECTIONMAP_SKYBOX=!0):a.PROJECTED_GROUND=!1),ae(e,i,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(e),a,void 0,void 0,void 0,this._isVertexOutputInvariant),De(i,s,this,a,n,null,t.getRenderingMesh().hasThinInstances),we(e,a,!1,!0,!1)&&e&&!i.getEngine().getCaps().standardDerivatives&&!e.isVerticesDataPresent(v.NormalKind)&&(e.createNormals(!0),o.Warn(`BackgroundMaterial: Normals have been created for the mesh: `+e.name)),a.isDirty){a.markAsProcessed(),i.resetCachedMaterial();let n=new Be;a.FOG&&n.addFallback(0,`FOG`),a.POINTSIZE&&n.addFallback(1,`POINTSIZE`),a.MULTIVIEW&&n.addFallback(0,`MULTIVIEW`),he(a,n,this._maxSimultaneousLights);let r=[v.PositionKind];a.NORMAL&&r.push(v.NormalKind),a.UV1&&r.push(v.UVKind),a.UV2&&r.push(v.UV2Kind),ye(r,e,a,n),ge(r,a);let o=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vFogInfos`,`vFogColor`,`pointSize`,`mBones`,`vPrimaryColor`,`vPrimaryColorShadow`,`fFovMultiplier`,`shadowLevel`,`alpha`,`vBackgroundCenter`,`vReflectionControl`,`vDiffuseInfos`,`diffuseMatrix`,`projectedGroundInfos`,`logarithmicDepthConstant`];se(o);let c=[`diffuseSampler`];le(o,c,!1);let l=[`Material`,`Scene`];ie&&(ie.PrepareUniforms(o,a),ie.PrepareSamplers(c,a)),ve({uniformsNames:o,uniformBuffersNames:l,samplers:c,defines:a,maxSimultaneousLights:this._maxSimultaneousLights,shaderLanguage:this._shaderLanguage});let u=a.toString(),d=i.getEngine().createEffect(`background`,{attributes:r,uniformsNames:o,uniformBuffersNames:l,samplers:c,defines:u,fallbacks:n,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this._maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:this._shadersLoaded?void 0:async()=>{this.shaderLanguage===1?await Promise.all([b(()=>import(`./background.vertex-CX5h_gQT.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url),b(()=>import(`./background.fragment-DHyskF3V.js`),__vite__mapDeps([12,1,13,6,7,8,14,15,16,17,9,18,19]),import.meta.url)]):await Promise.all([b(()=>import(`./background.vertex-DUThoZl5.js`),[],import.meta.url),b(()=>import(`./background.fragment-yLqsCjTX.js`),[],import.meta.url)]),this._shadersLoaded=!0}},s);t.setEffect(d,a,this._materialContext),this.buildUniformLayout()}return!t.effect||!t.effect.isReady()?!1:(a._renderId=i.getRenderId(),r._wasPreviouslyReady=!0,r._wasPreviouslyUsingInstances=n,this._checkScenePerformancePriority(),!0)}_computePrimaryColorFromPerceptualColor(){this.__perceptualColor&&(this._primaryColor.copyFrom(this.__perceptualColor),this._primaryColor.toLinearSpaceToRef(this._primaryColor,this.getScene().getEngine().useExactSrgbConversions),this._imageProcessingConfiguration&&this._primaryColor.scaleToRef(1/this._imageProcessingConfiguration.exposure,this._primaryColor),this._computePrimaryColors())}_computePrimaryColors(){(this._primaryColorShadowLevel!==0||this._primaryColorHighlightLevel!==0)&&(this._primaryColor.scaleToRef(this._primaryColorShadowLevel,this._primaryShadowColor),this._primaryColor.subtractToRef(this._primaryShadowColor,this._primaryShadowColor),this._white.subtractToRef(this._primaryColor,this._primaryHighlightColor),this._primaryHighlightColor.scaleToRef(this._primaryColorHighlightLevel,this._primaryHighlightColor),this._primaryColor.addToRef(this._primaryHighlightColor,this._primaryHighlightColor))}buildUniformLayout(){this._uniformBuffer.addUniform(`vPrimaryColor`,4),this._uniformBuffer.addUniform(`vPrimaryColorShadow`,4),this._uniformBuffer.addUniform(`vDiffuseInfos`,2),this._uniformBuffer.addUniform(`diffuseMatrix`,16),this._uniformBuffer.addUniform(`fFovMultiplier`,1),this._uniformBuffer.addUniform(`pointSize`,1),this._uniformBuffer.addUniform(`shadowLevel`,1),this._uniformBuffer.addUniform(`alpha`,1),this._uniformBuffer.addUniform(`vBackgroundCenter`,3),this._uniformBuffer.addUniform(`vReflectionControl`,4),this._uniformBuffer.addUniform(`projectedGroundInfos`,2),oe(this._uniformBuffer,!0,!1,!1),this._uniformBuffer.create()}unbind(){this._diffuseTexture&&this._diffuseTexture.isRenderTarget&&this._uniformBuffer.setTexture(`diffuseSampler`,null),this._reflectionTexture&&this._reflectionTexture.isRenderTarget&&this._uniformBuffer.setTexture(`reflectionSampler`,null),super.unbind()}bindOnlyWorldMatrix(e){this._activeEffect.setMatrix(`world`,e)}bindForSubMesh(t,n,r){let i=this.getScene(),a=r.materialDefines;if(!a)return;let o=r.effect;if(!o)return;this._activeEffect=o,this.bindOnlyWorldMatrix(t),Se(n,this._activeEffect);let s=this._mustRebind(i,o,r,n.visibility),c=i.getEngine()._features.needToAlwaysBindUniformBuffers;if(s){this._uniformBuffer.bindToEffect(o,`Material`),this.bindViewProjection(o);let t=this._reflectionTexture;if((!this._uniformBuffer.useUbo||!this.isFrozen||!this._uniformBuffer.isSync||r._drawWrapper._forceRebindOnNextCall)&&(i.texturesEnabled&&(this._diffuseTexture&&y.DiffuseTextureEnabled&&(this._uniformBuffer.updateFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),me(this._diffuseTexture,this._uniformBuffer,`diffuse`)),de(i,a,this._uniformBuffer,_.White(),t,!1,!0,!1,!1,!1,!1,this._reflectionBlur)),this.shadowLevel>0&&this._uniformBuffer.updateFloat(`shadowLevel`,this.shadowLevel),this._uniformBuffer.updateFloat(`alpha`,this.alpha),this.pointsCloud&&this._uniformBuffer.updateFloat(`pointSize`,this.pointSize),a.USEHIGHLIGHTANDSHADOWCOLORS?(this._uniformBuffer.updateColor4(`vPrimaryColor`,this._primaryHighlightColor,1),this._uniformBuffer.updateColor4(`vPrimaryColorShadow`,this._primaryShadowColor,1)):this._uniformBuffer.updateColor4(`vPrimaryColor`,this._primaryColor,1)),this._uniformBuffer.updateFloat(`fFovMultiplier`,this._fovMultiplier),a.REFLECTIONFRESNEL&&this._uniformBuffer.updateFloat4(`vReflectionControl`,this._reflectionControls.x,this._reflectionControls.y,this._reflectionControls.z,this._reflectionControls.w),a.REFLECTIONFRESNEL&&a.REFLECTIONFALLOFF||a.OPACITYFRESNEL){let t=e.Vector3[0].copyFrom(this.sceneCenter).subtractInPlace(i.floatingOriginOffset);this._uniformBuffer.updateFloat3(`vBackgroundCenter`,t.x,t.y,t.z)}i.texturesEnabled&&(this._diffuseTexture&&y.DiffuseTextureEnabled&&this._uniformBuffer.setTexture(`diffuseSampler`,this._diffuseTexture),t&&y.ReflectionTextureEnabled&&xe(i,a,this._uniformBuffer,t),a.PROJECTED_GROUND&&this._uniformBuffer.updateFloat2(`projectedGroundInfos`,this.projectedGroundRadius,this.projectedGroundHeight)),ce(this._activeEffect,this,i),i.bindEyePosition(o)}else c&&(this._uniformBuffer.bindToEffect(o,`Material`),this._needToBindSceneUbo=!0);(s||!this.isFrozen||c)&&i.lightsEnabled&&Ce(i,n,this._activeEffect,a,this._maxSimultaneousLights),(s||!this.isFrozen)&&(this.bindView(o),_e(i,n,this._activeEffect,!0),this._useLogarithmicDepth&&pe(a,o,i),this._imageProcessingConfiguration&&this._imageProcessingConfiguration.bind(this._activeEffect)),this._afterBind(n,this._activeEffect,r),this._uniformBuffer.update()}hasTexture(e){return!!(super.hasTexture(e)||this._reflectionTexture===e||this._diffuseTexture===e)}dispose(e=!1,t=!1){t&&(this.diffuseTexture&&this.diffuseTexture.dispose(),this.reflectionTexture&&this.reflectionTexture.dispose()),this._renderTargets.dispose(),this._imageProcessingConfiguration&&this._imageProcessingObserver&&this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver),super.dispose(e)}clone(e){return re.Clone(()=>new r(e,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.BackgroundMaterial`,e}getClassName(){return`BackgroundMaterial`}static Parse(e,t,n){return re.Parse(()=>new r(e.name,t),e,t,n)}},i=new WeakMap,a=new WeakMap,s=new WeakMap,c=new WeakMap,g=new WeakMap,x=new WeakMap,S=new WeakMap,C=new WeakMap,w=new WeakMap,T=new WeakMap,E=new WeakMap,D=new WeakMap,O=new WeakMap,k=new WeakMap,A=new WeakMap,j=new WeakMap,M=new WeakMap,N=new WeakMap,(()=>{let e=typeof Symbol==`function`&&Symbol.metadata?Object.create(P[Symbol.metadata]??null):void 0;F=[ee()],ke=[f(`_markAllSubMeshesAsLightsDirty`)],Me=[ee()],Fe=[d()],L=[d()],Ve=[te()],We=[f(`_markAllSubMeshesAsTexturesDirty`)],qe=[d()],Xe=[f(`_markAllSubMeshesAsTexturesDirty`)],$e=[te()],z=[f(`_markAllSubMeshesAsTexturesDirty`)],H=[f(`_markAllSubMeshesAsTexturesDirty`)],nt=[d()],rt=[f(`_markAllSubMeshesAsTexturesDirty`)],it=[u()],at=[f(`_markAllSubMeshesAsTexturesDirty`)],ut=[d()],Q=[f(`_markAllSubMeshesAsTexturesDirty`)],ft=[d()],ht=[f(`_markAllSubMeshesAsTexturesDirty`)],vt=[d()],xt=[f(`_markAllSubMeshesAsTexturesDirty`)],wt=[d()],Dt=[f(`_markAllSubMeshesAsTexturesDirty`)],At=[d()],Nt=[f(`_markAllSubMeshesAsTexturesDirty`)],It=[d()],zt=[f(`_markAllSubMeshesAsTexturesDirty`)],Ht=[d()],Gt=[f(`_markAllSubMeshesAsTexturesDirty`)],Jt=[d()],Zt=[f(`_markAllSubMeshesAsTexturesDirty`)],en=[d()],rn=[f(`_markAllSubMeshesAsTexturesDirty`)],sn=[d()],un=[f(`_markAllSubMeshesAsLightsDirty`)],pn=[d(),f(`_markAllSubMeshesAsMiscDirty`)],gn=[d()],yn=[d()],l(r,null,ke,{kind:`accessor`,name:`primaryColor`,static:!1,private:!1,access:{has:e=>`primaryColor`in e,get:e=>e.primaryColor,set:(e,t)=>{e.primaryColor=t}},metadata:e},Ae,je),l(r,null,We,{kind:`accessor`,name:`reflectionTexture`,static:!1,private:!1,access:{has:e=>`reflectionTexture`in e,get:e=>e.reflectionTexture,set:(e,t)=>{e.reflectionTexture=t}},metadata:e},Ge,Ke),l(r,null,Xe,{kind:`accessor`,name:`reflectionBlur`,static:!1,private:!1,access:{has:e=>`reflectionBlur`in e,get:e=>e.reflectionBlur,set:(e,t)=>{e.reflectionBlur=t}},metadata:e},Ze,Qe),l(r,null,z,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:e},B,V),l(r,null,H,{kind:`accessor`,name:`shadowLights`,static:!1,private:!1,access:{has:e=>`shadowLights`in e,get:e=>e.shadowLights,set:(e,t)=>{e.shadowLights=t}},metadata:e},U,tt),l(r,null,rt,{kind:`accessor`,name:`shadowLevel`,static:!1,private:!1,access:{has:e=>`shadowLevel`in e,get:e=>e.shadowLevel,set:(e,t)=>{e.shadowLevel=t}},metadata:e},K,q),l(r,null,at,{kind:`accessor`,name:`sceneCenter`,static:!1,private:!1,access:{has:e=>`sceneCenter`in e,get:e=>e.sceneCenter,set:(e,t)=>{e.sceneCenter=t}},metadata:e},ot,st),l(r,null,Q,{kind:`accessor`,name:`opacityFresnel`,static:!1,private:!1,access:{has:e=>`opacityFresnel`in e,get:e=>e.opacityFresnel,set:(e,t)=>{e.opacityFresnel=t}},metadata:e},$,dt),l(r,null,ht,{kind:`accessor`,name:`reflectionFresnel`,static:!1,private:!1,access:{has:e=>`reflectionFresnel`in e,get:e=>e.reflectionFresnel,set:(e,t)=>{e.reflectionFresnel=t}},metadata:e},gt,_t),l(r,null,xt,{kind:`accessor`,name:`reflectionFalloffDistance`,static:!1,private:!1,access:{has:e=>`reflectionFalloffDistance`in e,get:e=>e.reflectionFalloffDistance,set:(e,t)=>{e.reflectionFalloffDistance=t}},metadata:e},St,Ct),l(r,null,Dt,{kind:`accessor`,name:`reflectionAmount`,static:!1,private:!1,access:{has:e=>`reflectionAmount`in e,get:e=>e.reflectionAmount,set:(e,t)=>{e.reflectionAmount=t}},metadata:e},Ot,kt),l(r,null,Nt,{kind:`accessor`,name:`reflectionReflectance0`,static:!1,private:!1,access:{has:e=>`reflectionReflectance0`in e,get:e=>e.reflectionReflectance0,set:(e,t)=>{e.reflectionReflectance0=t}},metadata:e},Pt,Ft),l(r,null,zt,{kind:`accessor`,name:`reflectionReflectance90`,static:!1,private:!1,access:{has:e=>`reflectionReflectance90`in e,get:e=>e.reflectionReflectance90,set:(e,t)=>{e.reflectionReflectance90=t}},metadata:e},Bt,Vt),l(r,null,Gt,{kind:`accessor`,name:`useRGBColor`,static:!1,private:!1,access:{has:e=>`useRGBColor`in e,get:e=>e.useRGBColor,set:(e,t)=>{e.useRGBColor=t}},metadata:e},Kt,qt),l(r,null,Zt,{kind:`accessor`,name:`enableNoise`,static:!1,private:!1,access:{has:e=>`enableNoise`in e,get:e=>e.enableNoise,set:(e,t)=>{e.enableNoise=t}},metadata:e},Qt,$t),l(r,null,rn,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:e},an,on),l(r,null,un,{kind:`accessor`,name:`shadowOnly`,static:!1,private:!1,access:{has:e=>`shadowOnly`in e,get:e=>e.shadowOnly,set:(e,t)=>{e.shadowOnly=t}},metadata:e},dn,fn),l(r,null,pn,{kind:`accessor`,name:`enableGroundProjection`,static:!1,private:!1,access:{has:e=>`enableGroundProjection`in e,get:e=>e.enableGroundProjection,set:(e,t)=>{e.enableGroundProjection=t}},metadata:e},mn,hn),l(null,null,F,{kind:`field`,name:`_primaryColor`,static:!1,private:!1,access:{has:e=>`_primaryColor`in e,get:e=>e._primaryColor,set:(e,t)=>{e._primaryColor=t}},metadata:e},Oe,I),l(null,null,Me,{kind:`field`,name:`__perceptualColor`,static:!1,private:!1,access:{has:e=>`__perceptualColor`in e,get:e=>e.__perceptualColor,set:(e,t)=>{e.__perceptualColor=t}},metadata:e},Ne,Pe),l(null,null,Fe,{kind:`field`,name:`_primaryColorShadowLevel`,static:!1,private:!1,access:{has:e=>`_primaryColorShadowLevel`in e,get:e=>e._primaryColorShadowLevel,set:(e,t)=>{e._primaryColorShadowLevel=t}},metadata:e},Ie,Le),l(null,null,L,{kind:`field`,name:`_primaryColorHighlightLevel`,static:!1,private:!1,access:{has:e=>`_primaryColorHighlightLevel`in e,get:e=>e._primaryColorHighlightLevel,set:(e,t)=>{e._primaryColorHighlightLevel=t}},metadata:e},Re,ze),l(null,null,Ve,{kind:`field`,name:`_reflectionTexture`,static:!1,private:!1,access:{has:e=>`_reflectionTexture`in e,get:e=>e._reflectionTexture,set:(e,t)=>{e._reflectionTexture=t}},metadata:e},He,Ue),l(null,null,qe,{kind:`field`,name:`_reflectionBlur`,static:!1,private:!1,access:{has:e=>`_reflectionBlur`in e,get:e=>e._reflectionBlur,set:(e,t)=>{e._reflectionBlur=t}},metadata:e},Je,Ye),l(null,null,$e,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:e},R,et),l(null,null,nt,{kind:`field`,name:`_shadowLevel`,static:!1,private:!1,access:{has:e=>`_shadowLevel`in e,get:e=>e._shadowLevel,set:(e,t)=>{e._shadowLevel=t}},metadata:e},W,G),l(null,null,it,{kind:`field`,name:`_sceneCenter`,static:!1,private:!1,access:{has:e=>`_sceneCenter`in e,get:e=>e._sceneCenter,set:(e,t)=>{e._sceneCenter=t}},metadata:e},J,Y),l(null,null,ut,{kind:`field`,name:`_opacityFresnel`,static:!1,private:!1,access:{has:e=>`_opacityFresnel`in e,get:e=>e._opacityFresnel,set:(e,t)=>{e._opacityFresnel=t}},metadata:e},X,Z),l(null,null,ft,{kind:`field`,name:`_reflectionFresnel`,static:!1,private:!1,access:{has:e=>`_reflectionFresnel`in e,get:e=>e._reflectionFresnel,set:(e,t)=>{e._reflectionFresnel=t}},metadata:e},pt,mt),l(null,null,vt,{kind:`field`,name:`_reflectionFalloffDistance`,static:!1,private:!1,access:{has:e=>`_reflectionFalloffDistance`in e,get:e=>e._reflectionFalloffDistance,set:(e,t)=>{e._reflectionFalloffDistance=t}},metadata:e},yt,bt),l(null,null,wt,{kind:`field`,name:`_reflectionAmount`,static:!1,private:!1,access:{has:e=>`_reflectionAmount`in e,get:e=>e._reflectionAmount,set:(e,t)=>{e._reflectionAmount=t}},metadata:e},Tt,Et),l(null,null,At,{kind:`field`,name:`_reflectionReflectance0`,static:!1,private:!1,access:{has:e=>`_reflectionReflectance0`in e,get:e=>e._reflectionReflectance0,set:(e,t)=>{e._reflectionReflectance0=t}},metadata:e},jt,Mt),l(null,null,It,{kind:`field`,name:`_reflectionReflectance90`,static:!1,private:!1,access:{has:e=>`_reflectionReflectance90`in e,get:e=>e._reflectionReflectance90,set:(e,t)=>{e._reflectionReflectance90=t}},metadata:e},Lt,Rt),l(null,null,Ht,{kind:`field`,name:`_useRGBColor`,static:!1,private:!1,access:{has:e=>`_useRGBColor`in e,get:e=>e._useRGBColor,set:(e,t)=>{e._useRGBColor=t}},metadata:e},Ut,Wt),l(null,null,Jt,{kind:`field`,name:`_enableNoise`,static:!1,private:!1,access:{has:e=>`_enableNoise`in e,get:e=>e._enableNoise,set:(e,t)=>{e._enableNoise=t}},metadata:e},Yt,Xt),l(null,null,en,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:e},tn,nn),l(null,null,sn,{kind:`field`,name:`_shadowOnly`,static:!1,private:!1,access:{has:e=>`_shadowOnly`in e,get:e=>e._shadowOnly,set:(e,t)=>{e._shadowOnly=t}},metadata:e},cn,ln),l(null,null,gn,{kind:`field`,name:`projectedGroundRadius`,static:!1,private:!1,access:{has:e=>`projectedGroundRadius`in e,get:e=>e.projectedGroundRadius,set:(e,t)=>{e.projectedGroundRadius=t}},metadata:e},_n,vn),l(null,null,yn,{kind:`field`,name:`projectedGroundHeight`,static:!1,private:!1,access:{has:e=>`projectedGroundHeight`in e,get:e=>e.projectedGroundHeight,set:(e,t)=>{e.projectedGroundHeight=t}},metadata:e},bn,xn),e&&Object.defineProperty(r,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:e})})(),r.StandardReflectance0=.05,r.StandardReflectance90=.5,r})(),X=class e extends C{get texture(){return this._texture}set texture(e){this._texture!==e&&(this._texture=e,this._useDirectMapping?(this._texture.wrapU=S.CLAMP_ADDRESSMODE,this._texture.wrapV=S.CLAMP_ADDRESSMODE,this._material.diffuseTexture=this._texture):(this._texture.coordinatesMode=S.FIXED_EQUIRECTANGULAR_MIRRORED_MODE,this._texture.wrapV=S.CLAMP_ADDRESSMODE,this._material.reflectionTexture=this._texture),this._changeTextureMode(this._textureMode))}get mesh(){return this._mesh}get fovMultiplier(){return this._material.fovMultiplier}set fovMultiplier(e){this._material.fovMultiplier=e}get textureMode(){return this._textureMode}set textureMode(e){this._textureMode!==e&&this._changeTextureMode(e)}get halfDome(){return this._halfDome}set halfDome(e){this._halfDome=e,this._halfDomeMask.setEnabled(e),this._changeTextureMode(this._textureMode)}set crossEye(e){this._crossEye=e,this._changeTextureMode(this._textureMode)}get crossEye(){return this._crossEye}get material(){return this._material}constructor(n,i,a,o,s=null){super(n,o),this.onError=s,this._halfDome=!1,this._crossEye=!1,this._useDirectMapping=!1,this._textureMode=e.MODE_MONOSCOPIC,this._onBeforeCameraRenderObserver=null,this.onLoadErrorObservable=new r,this.onLoadObservable=new r,o=this.getScene(),n||=`textureDome`,a.resolution=Math.abs(a.resolution)|0||32,a.clickToPlay=!!a.clickToPlay,a.autoPlay=a.autoPlay===void 0||!!a.autoPlay,a.loop=a.loop===void 0||!!a.loop,a.size=Math.abs(a.size)||(o.activeCamera?o.activeCamera.maxZ*.48:1e3),this._useDirectMapping=a.useDirectMapping===void 0||a.useDirectMapping,a.faceForward===void 0&&(a.faceForward=!0),this._setReady(!1),this._mesh=a.mesh?a.mesh:F(n+`_mesh`,{segments:a.resolution,diameter:a.size,updatable:!1,sideOrientation:w.BACKSIDE},o);let c=this._material=new ut(n+`_material`,o);c.useEquirectangularFOV=!0,c.fovMultiplier=1,c.opacityFresnel=!1;let l=this._initTexture(i,o,a);if(this.texture=l,this._mesh.material=c,this._mesh.parent=this,this._halfDomeMask=F(``,{slice:.5,diameter:a.size*.98,segments:a.resolution*2,sideOrientation:w.BACKSIDE},o),this._halfDomeMask.rotate(T.X,-Math.PI/2),this._halfDomeMask.parent=this._mesh,this._halfDome=!!a.halfDomeMode,this._halfDomeMask.setEnabled(this._halfDome),this._crossEye=!!a.crossEyeMode,this._texture.anisotropicFilteringLevel=1,this._texture.onLoadObservable.addOnce(()=>{this._setReady(!0)}),a.faceForward&&o.activeCamera){let e=o.activeCamera,n=t.Forward(),r=t.TransformNormal(n,e.getViewMatrix());r.normalize(),this.rotation.y=Math.acos(t.Dot(n,r))}this._changeTextureMode(this._textureMode)}_changeTextureMode(t){switch(this._scene.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver),this._textureMode=t,this._texture.uScale=1,this._texture.vScale=1,this._texture.uOffset=0,this._texture.vOffset=0,this._texture.vAng=0,t){case e.MODE_MONOSCOPIC:this._halfDome&&(this._texture.uScale=2,this._texture.uOffset=-1);break;case e.MODE_SIDEBYSIDE:{this._texture.uScale=this._halfDome?.99999:.5;let e=this._halfDome?0:.5,t=this._halfDome?-.5:0;this._onBeforeCameraRenderObserver=this._scene.onBeforeCameraRenderObservable.add(n=>{let r=n.isRightCamera;this._crossEye&&(r=!r),r?this._texture.uOffset=e:this._texture.uOffset=t});break}case e.MODE_TOPBOTTOM:this._texture.vScale=this._halfDome?.99999:.5,this._onBeforeCameraRenderObserver=this._scene.onBeforeCameraRenderObservable.add(e=>{let t=e.isRightCamera;this._crossEye&&(t=!t),this._texture.vOffset=t?.5:0})}}dispose(e,t=!1){this._texture.dispose(),this._mesh.dispose(),this._material.dispose(),this._scene.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver),this.onLoadErrorObservable.clear(),this.onLoadObservable.clear(),super.dispose(e,t)}};X.MODE_MONOSCOPIC=0,X.MODE_TOPBOTTOM=1,X.MODE_SIDEBYSIDE=2;var Z=class extends X{get photoTexture(){return this.texture}set photoTexture(e){this.texture=e}get imageMode(){return this.textureMode}set imageMode(e){this.textureMode=e}_initTexture(e,t,n){return new S(e,t,!n.generateMipMaps,!this._useDirectMapping,void 0,()=>{this.onLoadObservable.notifyObservers()},(e,t)=>{this.onLoadErrorObservable.notifyObservers(e||`Unknown error occured`),this.onError&&this.onError(e,t)})}};Z.MODE_MONOSCOPIC=X.MODE_MONOSCOPIC,Z.MODE_TOPBOTTOM=X.MODE_TOPBOTTOM,Z.MODE_SIDEBYSIDE=X.MODE_SIDEBYSIDE;var Q=class{static ConvertPanoramaToCubemap(e,t,n,r,i=!1,a=!0){if(!e)throw`ConvertPanoramaToCubemap: input cannot be null`;let o;if(e.length!=t*n*3){if(e.length!=t*n*4)throw`ConvertPanoramaToCubemap: input size is wrong`;o=4}else o=3;return{front:this.CreateCubemapTexture(r,this.FACE_FRONT,e,t,n,i,a,o),back:this.CreateCubemapTexture(r,this.FACE_BACK,e,t,n,i,a,o),left:this.CreateCubemapTexture(r,this.FACE_LEFT,e,t,n,i,a,o),right:this.CreateCubemapTexture(r,this.FACE_RIGHT,e,t,n,i,a,o),up:this.CreateCubemapTexture(r,this.FACE_UP,e,t,n,i,a,o),down:this.CreateCubemapTexture(r,this.FACE_DOWN,e,t,n,i,a,o),size:r,type:1,format:4,gammaSpace:!1}}static CreateCubemapTexture(e,t,n,r,i,a,o,s){let c=new ArrayBuffer(e*e*4*3),l=new Float32Array(c),u=a?Math.max(1,Math.round(r/4/e)):1,d=1/u,f=d*d,ee=t[1].subtract(t[0]).scale(d/e),te=t[3].subtract(t[2]).scale(d/e),p=1/e,m=0;for(let a=0;a<e;a++)for(let c=0;c<u;c++){let c=t[0],h=t[2];for(let t=0;t<e;t++)for(let d=0;d<u;d++){let u=h.subtract(c).scale(m).add(c);u.normalize();let d=this.CalcProjectionSpherical(u,n,r,i,s,o);l[a*e*3+t*3+0]+=d.r*f,l[a*e*3+t*3+1]+=d.g*f,l[a*e*3+t*3+2]+=d.b*f,c=c.add(ee),h=h.add(te)}m+=p*d}return l}static CalcProjectionSpherical(e,t,n,r,i,a){let o=Math.atan2(e.z,e.x),s=Math.acos(e.y);for(;o<-Math.PI;)o+=2*Math.PI;for(;o>Math.PI;)o-=2*Math.PI;let c=o/Math.PI,l=s/Math.PI;c=c*.5+.5;let u=Math.round(c*n);u<0?u=0:u>=n&&(u=n-1);let d=Math.round(l*r);d<0?d=0:d>=r&&(d=r-1);let f=a?r-d-1:d;return{r:t[f*n*i+u*i+0],g:t[f*n*i+u*i+1],b:t[f*n*i+u*i+2]}}};Q.FACE_LEFT=[new t(-1,-1,-1),new t(1,-1,-1),new t(-1,1,-1),new t(1,1,-1)],Q.FACE_RIGHT=[new t(1,-1,1),new t(-1,-1,1),new t(1,1,1),new t(-1,1,1)],Q.FACE_FRONT=[new t(1,-1,-1),new t(1,-1,1),new t(1,1,-1),new t(1,1,1)],Q.FACE_BACK=[new t(-1,-1,1),new t(-1,-1,-1),new t(-1,1,1),new t(-1,1,-1)],Q.FACE_DOWN=[new t(1,1,-1),new t(1,1,1),new t(-1,1,-1),new t(-1,1,1)],Q.FACE_UP=[new t(-1,-1,-1),new t(-1,-1,1),new t(1,-1,-1),new t(1,-1,1)];var $=class e extends x{constructor(e,t,n,r=!1,i=!0,a=null,o=null,s=!1,l=0){if(super(t),this._onLoad=null,this._onError=null,!e)throw Error(`Image url is not set`);this._coordinatesMode=S.CUBIC_MODE,this.name=e,this.url=e,this._size=n,this._supersample=s,this._noMipmap=r,this.gammaSpace=i,this._onLoad=a,this._onError=o,this._sphericalPolynomialTargetSize=l,this.hasAlpha=!1,this.isCube=!0,this._texture=this._getFromCache(e,this._noMipmap,void 0,void 0,void 0,this.isCube),this._texture?a&&(this._texture.isReady?c.SetImmediate(()=>a()):this._texture.onLoadedObservable.add(a)):t.useDelayedTextureLoading?this.delayLoadState=4:this._loadImage(()=>this._loadTexture(),this._onError)}_loadImage(e,t){let n=this.getScene();if(!n)return;let r=n.getEngine().createRawCubeTexture(null,this._size,4,n.getEngine().getCaps().textureFloat?1:7,!this._noMipmap,!1,3);r.generateMipMaps=!this._noMipmap,n.addPendingData(r),r.url=this.url,r.isReady=!1,n.getEngine()._internalTexturesCache.push(r),this._texture=r,g(this.url,t=>{this._width=t.width,this._height=t.height;let n;s()?(n=document.createElement(`canvas`),n.width=this._width,n.height=this._height):n=new OffscreenCanvas(this._width,this._height);let r=n.getContext(`2d`);r.drawImage(t,0,0);let i=r.getImageData(0,0,t.width,t.height);this._buffer=i.data.buffer,n.remove&&n.remove(),e()},(e,i)=>{n.removePendingData(r),t&&t(`${this.getClassName()} could not be loaded`,i)},n?n.offlineProvider:null)}_loadTexture(){let t=this.getScene(),n=()=>{let t=this._getFloat32ArrayFromArrayBuffer(this._buffer),n=Q.ConvertPanoramaToCubemap(t,this._width,this._height,this._size,this._supersample),r=[];for(let t=0;t<6;t++){let i=n[e._FacesMapping[t]];r.push(i)}return r};if(!t)return;let r=n(),i=this._texture;t.getEngine().updateRawCubeTexture(i,r,i.format,i.type,i.invertY),i.isReady=!0,t.removePendingData(i),i.onLoadedObservable.notifyObservers(i),i.onLoadedObservable.clear(),this._onLoad&&this._onLoad()}_getFloat32ArrayFromArrayBuffer(e){let t=new DataView(e),n=new Float32Array(e.byteLength*3/4),r=0;for(let i=0;i<e.byteLength;i++)(i+1)%4!=0&&(n[r++]=t.getUint8(i)/255);return n}getClassName(){return`EquiRectangularCubeTexture`}clone(){let t=this.getScene();if(!t)return this;let n=new e(this.url,t,this._size,this._noMipmap,this.gammaSpace);return n.level=this.level,n.wrapU=this.wrapU,n.wrapV=this.wrapV,n.coordinatesIndex=this.coordinatesIndex,n.coordinatesMode=this.coordinatesMode,n}delayLoad(){this.delayLoadState===4&&(this._texture=this._getFromCache(this.url,this._noMipmap,void 0,void 0,void 0,this.isCube),this.delayLoadState=1,this._texture||this._loadImage(()=>{this._loadTexture()},this._onError))}};$._FacesMapping=[`right`,`left`,`up`,`down`,`front`,`back`],et();async function dt(){await Promise.all([b(()=>import(`./background.vertex-CX5h_gQT.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url),b(()=>import(`./background.fragment-DHyskF3V.js`),__vite__mapDeps([12,1,13,6,7,8,14,15,16,17,9,18,19]),import.meta.url)])}var ft=128,pt=.9,mt=9e3;async function ht(e,t,n){n===`webgpu`&&await dt();let r=new Z(`panoramaDome`,e,{size:t.activeCamera?t.activeCamera.maxZ*pt:mt,useDirectMapping:!0},t);r.mesh.infiniteDistance=!0;let i=t.getEngine().getCaps(),a=null;return i.textureFloatLinearFiltering?(a=new $(e,t,ft),t.environmentTexture=a):Ae.warn(`[webverse] panorama IBL skipped: this device cannot linearly filter float textures, and the equirect env cube would render black. The sky dome is unaffected; PBR reflections fall back to the neutral environment.`),{iblApplied:a!==null,setPickableFalse(){let e=[r.mesh,...r.mesh.getChildMeshes(!1)];for(let t of e)t.isPickable=!1},dispose(){a!==null&&t.environmentTexture===a&&(t.environmentTexture=null),a?.dispose(),r.dispose(!1,!0)}}}export{ht as createPanoramaDome,nt as n,ot as t};
//# sourceMappingURL=photoDomeChunk-DAyKDxFF.js.map