/* Orthographic relief lighting. World +Y is up, camera looks along -Z. */
const patterns=['','blinds','window','leaves','lattice','holes','door','branches','slit','diagonal','frame','cloud','water','fan','bars','prism','caustic','flutes','facet','stained','eclipse','sigil','front'];
const styles=['','edge','sil','ink','invert','trans','cel','three','trace','wide','hairband','coolshadow','white'];
const backdrops=['','black','wall','pool','gradient','horizon','slash','split','window'];
const shapes=['point','area','disk','strip','bar','ring','sun','spot','flag'];
const vertexSource=`#version 300 es
in vec2 vertex;out vec2 uv;void main(){uv=vertex*.5+.5;gl_Position=vec4(vertex,0,1);}`;
const fragmentSource=`#version 300 es
precision highp float;in vec2 uv;out vec4 frag;
uniform sampler2D atlas;uniform int count,pattern,style,backdrop,mode,partic,lowMist;
uniform vec4 lamps[6],colors[6],aims[6],dims[6];
uniform float ambient,exposure,fog,t,travel,halo,visible,wet,unlit;
const float PI=3.14159265;
vec3 tex(vec2 q,int panel){q=clamp(q,vec2(.001),vec2(.999));return texture(atlas,vec2((float(panel)+q.x)/3.,q.y)).rgb;}
float zOf(vec3 b){return (b.r*65280.+b.g*255.)/65535.*4.-2.;}
vec2 project(vec3 p){return p.xy/vec2(3.2,2.)+.5;}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec4 v=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.545);
 return mix(mix(v.x,v.y,f.x),mix(v.z,v.w,f.x),f.y);}
float edge(float a,float b,float x){return 1.-smoothstep(a,b,abs(x));}
vec3 transmission(vec3 p,vec3 l){
 vec2 q=p.xy-(p.z-.1)*l.xy/max(.55,abs(l.z));q.x+=travel;q.y+=travel*.37;
 float v=1.;vec3 tint=vec3(1);
 if(pattern==1)v=smoothstep(-.14,.1,sin(q.y*31.+q.x*2.));
 if(pattern==2)v=smoothstep(.028,.06,abs(fract(q.x*.92+.4)-.5))*smoothstep(.035,.07,abs(fract(q.y*1.1+.43)-.5));
 if(pattern==3||pattern==12)v=smoothstep(.36,.66,noise(q*(pattern==3?7.:2.6))*.67+.33*noise(q*(pattern==3?16.:5.)));
 if(pattern==4)v=smoothstep(.11,.22,abs(sin((q.x+q.y)*10.)))*smoothstep(.12,.22,abs(sin((q.x-q.y)*10.)));
 if(pattern==5)v=edge(.12,.23,length(fract(q*5.)-.5));if(pattern==6)v=edge(.065,.105,q.x+.12);
 if(pattern==7)v=smoothstep(.02,.06,abs(q.x-.24*sin(q.y*3.)))*smoothstep(.012,.032,abs(q.y-q.x*.71-.11*sin(q.x*7.)));
 if(pattern==8)v=edge(.063,.12,p.y-.20+.11*p.x);if(pattern==9)v=smoothstep(-.12,.1,q.y+q.x*.68);
 if(pattern==10)v=1.-edge(.32,.36,q.x)*edge(.39,.43,q.y);
 if(pattern==13)v=.25+1.48*pow(1.-abs(sin(q.x*14.+2.1*sin(q.y*9.))*cos(q.y*13.+sin(q.x*8.))),6.);
 if(pattern==14)v=smoothstep(-.15,.2,sin(atan(q.y+.8,q.x+.55)*23.));
 if(pattern==15)v=smoothstep(-.05,.16,sin(q.x*19.+.5*q.y));
 if(pattern==16){tint=.47+.53*cos(6.28*(q.x*1.3+q.y*.34+vec3(0,.33,.66)));v=.4+1.2*edge(.25,.7,q.y+q.x*.15);}
 if(pattern==17)v=.15+1.7*edge(.035,.15,sin(q.x*8.+1.8*sin(q.y*7.)));
 if(pattern==18)v=.22+1.45*pow(.5+.5*cos(q.x*34.+sin(q.y*3.)),5.);
 if(pattern==19||pattern==20){vec2 h=floor(q*5.+vec2(floor(q.y*5.)*.31,0));float n=noise(h*.79);v=.18+1.35*n;if(pattern==20)tint=.46+.52*cos(n*6.28+vec3(0,2,4));}
 if(pattern==21)v=smoothstep(.18,.24,length(q-vec2(.05,.1)));
 if(pattern==22)v=.23+1.6*max(edge(.06,.13,sin(length(q)*18.)),edge(.03,.10,sin(atan(q.y,q.x)*5.)));
 if(pattern==23)v=edge(.10,.25,p.y+1.-2.*t);
 return tint*mix(.035,1.,v);
}
float blocker(vec3 p,vec3 light,vec3 normal,float radius){
 vec3 a=p+normal*.016,ray=light-a;float shade=1.;
 for(int j=1;j<=14;j++){float k=float(j)/15.;k=k*k;vec3 b=a+k*ray;vec2 u=project(b);if(any(lessThan(u,vec2(0)))||any(greaterThan(u,vec2(1))))break;
 float dz=zOf(tex(u,2))-b.z;shade=min(shade,1.-smoothstep(.013,.024+radius*k*.22,dz));}
 return mix(.11,1.,shade);
}
float cone(vec3 p,vec3 l,vec3 aim,float angle){float h=dot(normalize(p-l),normalize(aim-l));return smoothstep(cos(angle),cos(angle*.71),h);}
void main(){
 vec3 b=tex(uv,2),base=tex(uv,0),n=normalize(tex(uv,1)*2.-1.);int mat=int(round(b.b*255.));
 vec3 p=vec3((uv-.5)*vec2(3.2,2.),zOf(b)),V=vec3(0,0,1);
 bool bg=mat==0;float rim=pow(1.-max(0.,n.z),1.55);
 vec3 irradiance=vec3(ambient)*mix(.78,1.15,n.y*.5+.5),spec=vec3(0),scatter=vec3(0),emit=vec3(0);float absorb=1.;
 for(int i=0;i<6;i++){if(i>=count)break;
 vec3 l=lamps[i].xyz,col=colors[i].rgb,aim=aims[i].xyz;float power=lamps[i].w,sz=dims[i].x,angle=dims[i].y,kind=colors[i].w;
 if(kind==8.){absorb*=1.-.65*max(dot(n,normalize(l-p)),0.)*power;continue;}
 vec3 axis=normalize(aim-l),right=normalize(cross(abs(axis.y)>.98?vec3(0,0,1):vec3(0,1,0),axis)),up=cross(axis,right);
 vec3 dir=normalize(l-p);float aperture=kind==7.?cone(p,l,aim,angle):1.;
 float distanceFall=kind==6.?1.:1.8/(.48+dot(l-p,l-p));
 vec3 mask=i==0?transmission(p,dir):vec3(1);if(dims[i].z>.5&&!bg)aperture*=.025;
 vec3 powerColor=col*power*distanceFall*mask*aperture;
 float diffuse=0.,mirror=0.;float rough=mat==4?.11:mat==2?.24:mat==1?.36:mat==6&&wet>.5?.13:.56;
 int samples=kind==0.||kind==6.||kind==7.?1:6;
 for(int j=0;j<6;j++){if(j>=samples)break;
 float a=(float(j)+.5)*6.283185/6.;vec2 o=vec2(cos(a),sin(a));
 if(kind==1.)o=sign(o)*vec2(.8,.64);if(kind==3.)o=vec2(.07*o.x,o.y);if(kind==4.)o=vec2(o.x,.06*o.y);
 if(kind==2.)o*=.60;if(samples==1)o=vec2(0);
 vec3 sampleL=l+sz*(right*o.x+up*o.y),L=kind==6.?normalize(l):normalize(sampleL-p);
 float ndl=max(dot(n,L),0.);float vis=ndl>.002?blocker(p,kind==6.?p+L*3.:sampleL,n,sz):0.;
 diffuse+=ndl*vis/float(samples);
 vec3 H=normalize(L+V);mirror+=pow(max(dot(n,H),0.),2./(rough*rough))*vis/float(samples);
 }
 irradiance+=powerColor*diffuse;
 spec+=powerColor*mirror*(mat==4?2.7:mat==2?.59:mat==6&&wet>.5?2.1:.24);
 if(fog>.0){for(int j=0;j<9;j++){float z=mix(p.z,1.55,(float(j)+.5)/9.);vec3 q=vec3(p.xy,z);
 float beam=kind==7.?cone(q,l,aim,angle):exp(-3.*length(q-l));float density=lowMist==1?exp(-5.*abs(q.y+.52)):1.;
 scatter+=col*power*fog*beam*density*(1.55-p.z)*.052/(.55+dot(q-l,q-l))*(i==0?transmission(q,normalize(l-q)):vec3(1));}}
 if((visible>.0||halo>.0)&&p.z<l.z+.05){vec2 dd=p.xy-l.xy;if(kind==3.)dd.y*=.24;if(kind==4.)dd.x*=.24;
 float rad=kind==0.?max(.012,sz*.30):max(.035,sz*.45);emit+=col*power*(visible*edge(rad*.6,rad,length(dd))+(.20*visible+.55*halo)*exp(-length(dd)/(rad+.045)));}
 }
 vec3 lit=pow(base,vec3(1.65))*irradiance*absorb+spec;
 float lum=dot(irradiance,vec3(.28,.55,.17));
 if(!bg&&mat!=6){
 if(mode==1||style==6||style==7||style==11){float steps=style==7?3.:2.;float q=(floor(clamp(lum,0.,.999)*steps)+.28)/steps;lit=pow(base,vec3(1.55))*q*mix(vec3(1),irradiance/max(.15,lum),.63)+spec*.55;}
 if(mode==2){lit=mix(lit,pow(base,vec3(1.3))*vec3(.14,.12,.21),.17);lit*=.93+.07*smoothstep(-.15,.15,sin((p.x+p.y)*340.))*(1.-smoothstep(.08,.6,lum));}
 if(mode==3||style==2)lit=vec3(.005,.008,.014);
 if(style==1)lit=colors[0].rgb*rim*2.9*max(.06,lum);
 if(style==3)lit=vec3(.055,.037,.095);
 if(style==4)lit+=vec3(.12,.41,.48)*(1.-smoothstep(.08,.44,lum))*smoothstep(-.25,.1,p.y);
 if(style==5)lit+=vec3(.84,.22,.09)*rim*(.2+lum);
 if(style==8)lit=mix(lit,colors[0].rgb*.60,rim*smoothstep(.1,.8,lum));
 if(style==9)lit+=colors[0].rgb*smoothstep(.44,.68,rim)*1.1;
 if(style==10&&mat==2)lit+=vec3(.62,.51,.43)*edge(.018,.05,p.y-.47-.08*n.x*n.x);
 if(style==11)lit+=vec3(.04,.08,.20)*(1.-smoothstep(.12,.7,lum));
 if(style==12)lit=mix(lit,vec3(1.9),smoothstep(.07,.16,max(spec.r,max(spec.g,spec.b))));
 }
 if(bg){if(backdrop==1)lit*=.035;if(backdrop==2)lit+=vec3(.55,.55,.59);
 if(backdrop==3)lit+=vec3(1.2,.91,.63)*exp(-3.1*dot(p.xy,p.xy));
 if(backdrop==4)lit+=vec3(.34,.40,.52)*uv.y*uv.y;
 if(backdrop==5)lit+=vec3(.85,.39,.21)*exp(-7.*abs(p.y+.13));
 if(backdrop==6)lit+=vec3(.85,.69,.49)*edge(.14,.23,p.y-.6*p.x);
 if(backdrop==7)lit+=vec3(.34,.40,.48)*smoothstep(-.03,.03,p.x);
 if(backdrop==8)lit+=vec3(.72,.82,1.)*edge(.63,.67,p.x+.24)*edge(.42,.46,p.y-.17);}
 if(partic==1){vec2 q=p.xy*80.+vec2(t*4.,t*7.);float motes=step(.97,noise(floor(q)))*edge(.11,.34,length(fract(q)-.5));scatter+=2.*motes*scatter;}
 vec3 color=(lit+scatter+emit)*exposure;if(unlit>.5)color=pow(base,vec3(1.65))*.64;
 color=pow(1.-exp(-max(color,vec3(0))),vec3(.56));frag=vec4(color,1);
}`;
