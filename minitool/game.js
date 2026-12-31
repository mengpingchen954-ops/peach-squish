'use strict';
function startGame(){
const cv=document.querySelector('#fruit'),statusEl=document.querySelector('output');
const {sqrt,sin,cos,abs,max,min,exp,floor,pow,PI}=Math;
function shape(u,v,part){
 let a=sin(u)*sin(v),b=cos(v),c=cos(u)*sin(v),x,y,z;
 const h=(1+b)/2
 if(!part){
  if(hue===0){
   // A curved suture divides the two cheeks and deepens at the stem.
   const seam=a+.144*c+.112*b+.053*sin(3.4*b+.35)*c
   const crease=exp(-seam*seam*48)*(.087+.061*b*b)
   const pit=exp(-13*(a*a+(c-.07)**2))*max(b,0)
   const f=1+.099*b+.012*sin(3*u+.5)*sin(v)**2+.014*a-.015*sin(6*u)*sin(v)**3-crease
   x=1.01*a*f+.04*b+.043*max(0,-b)**5
   z=c*f*.964
   y=.974*b-.231*pit+.013*a-.10*crease*max(0,b)+.016*sin(4*u)*sin(v)**3+.061*max(0,-b)**4-.109*max(0,-b)**26
  }else if(hue===1){
   let f=1-.094*b+.021*sin(3*u+.72)*sin(v)**2
   x=.815*a*f+.136*b;y=1.044*b-.033*a-.054*max(0,b)**16;z=.856*c*f
  }else if(hue===3){
   const f=(.842+.329*b-.053*b*b)*(1+.025*sin(5*u+.9)*sin(v)**3+.016*cos(3*u)*sin(v)**2)
   x=a*f+.059*b;y=1.044*b-.168*max(0,b)**7+.032*a;z=.92*c*f
  }else if(hue===4){
   const f=1.011+.011*cos(10*u+.3)*sin(v)**2+.012*sin(3*u)*sin(v)**2
   x=a*f;y=.877*b-.124*b**13+.017*a;z=c*f
  }else if(hue===5){
   const f=.817+.084*b*b+.023*sin(3*u)*sin(v)**2
   x=a*f-.173*b;y=1.062*b+.104*a-.062*b**15;z=.813*c
  }else{
   let pole=-.215*a+.767*b+.604*c
   let f=1+.019*sin(5*u+.5)*sin(v)**2-.124*exp(-29*(1-pole))+.019*a*b
   x=1.012*a*f;y=.942*b*f;z=c*f
  }
 }else if((hue===3||hue===4)&&part===1){
  const berry=hue===3,angle=(berry?7:5)*u+.27*sin(3*u)+.52
  const tip=(.5+.5*cos(angle))**(berry?1.65:.72)
  const r=h*(berry? .213+.516*tip*(1+.151*sin(u*4)):.124+.103*tip)
  x=(berry? .057:0)+sin(u)*r
  y=berry? .955+.082*sin(PI*h)-.135*r+.145*r*sin(4*u+.3):.833-.029*h+.015*cos(angle)
  z=cos(u)*r
  a=sin(u);c=cos(u)
 }else if(hue===3||hue===4){
  const berry=hue===3,r=(berry? .043:.036)*min(1,sin(v)*6)*(1+.48*(1-h))
  x=(berry? .057:0)+r*sin(u)-(berry? .103:.029)*h
  y=(berry? .882:.753)+h*(berry? .282:.15)+.009*cos(u)*h
  z=r*cos(u)+.027*h
  a=sin(u);c=cos(u)
 }else if(hue===2){
  // A flared five-lobed calyx around the recessed blossom end.
  let k=.5+.5*cos(5*u+.45+.21*sin(3*u))
  let r=.066+.105*h+.092*k*k*h**3+.013*sin(3*u+.8)*h
  let d=.883+.093*sin(h*2.6)+.022*h+.049*k**3*h**4+.009*cos(8*u)
  let X=r*cos(u),Y=r*sin(u)
  x=1.012*(-.215*d+.942*X+.257*Y)
  y=.942*(.767*d+.642*Y)
  z=.604*d+.335*X-.723*Y
  a=cos(u);c=sin(u)
 }else if(part===1){
  let radius=hue===0? .168:.144
  let w=radius*(1-.42*h)*(.97+.027*sin(h*78))
  let side=w*a,mid=sin(h*PI)
  x=.016+.985*h-.09*side
  y=.83+.132*h+.238*mid+side*(.88-.25*h)
  z=.059+.184*h+.14*mid-.54*side-.067*abs(a)*mid+.013*c
 }else{
  // Short pedicel with a thicker collar and a flat cut end.
  let r=(hue===1? .032:.039)*(1+.67*exp(-h*14)+.19*h)*min(1,sin(v)*6)
  x=(hue===1? .119:.031)+r*sin(u)+.056*sin(PI*h)-h*(hue===1? .16:.087)
  y=(hue===1? .946:.675)+h*(hue===1? .29:.286)+.012*sin(u)*h
  z=.044+r*cos(u)+.098*h
  a=sin(u);c=cos(u)
 }
 return [x,y*.935-z*.355,z*.935+y*.355,a,b,c]
}
function surface(U,V,part){
 let pts=[],indices=[];
 for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){
  let a=i*(V+1)+j;pts.push([2*PI*i/U,PI*j/V]);
  if(i<U&&j<V)indices.push(a,a+1,a+V+1,a+1,a+V+2,a+V+1)
 }
 return {pts,indices,part,U,V}
}
function bake(m,p,tx,ty){
 const {U,V,part,pts,buffers}=m,[pos,uvw,nrm]=buffers
 if(!m.base){
  m.base=pts.map(([u,v])=>shape(u,v,part))
  for(let i=0;i<pts.length;i++){
   let a=m.base[i],b=.935*.935+.355*.355
   for(let k=0;k<3;k++)uvw[i*3+k]=a[k+3]
   m.base[i]=[a[0],(a[1]*.935+a[2]*.355)/b,(a[2]*.935-a[1]*.355)/b,a[1],Math.max(0,(part&&hue===2? .604:a[5])+.125)]
  }
 }
 let breath=1-.111*p,bounce=1+p*.095
 for(let i=0;i<m.base.length;i++){
  let a=m.base[i],x=a[0],y=a[1],z=a[2]
  if(!part||hue===2){
   let d=p*exp(-7.9*((x-tx)**2+(a[3]-ty)**2))*a[4]
   x+=(x-tx)*d*.34;y+=(y-ty)*d*.3;z-=d*.46
  }
  x=x*bounce+p*.11*tx*(y+.83);z*=bounce;y=(y+.834)*breath-.834
  if(part){
   let fold=gel.fold
   if(hue===2){
    x+=(-.218-x)*fold
    y+=(.716-y)*fold
    z+=(.602-z)*fold
   }else{
    let w=uvw[i*3+1]*.5+.5
    x+=w*w*(rate*.006+p*.039)*(part===1?1:-1)
    y-=w*(p*.03+rate*.008)
    x*=1-fold;y+=(.67-y)*fold;z*=1-fold
   }
  }
  pos[i*3]=x;pos[i*3+1]=y*.935-z*.355;pos[i*3+2]=z*.935+y*.355
 }

 for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){
  let q=i*(V+1),k=(q+j)*3,r=min(V-1,max(1,j))
  let u=(q+r+1)*3,v=u-6,s=(((i+1)%U)*(V+1)+r)*3,h=(((i+U-1)%U)*(V+1)+r)*3
  let x=pos[u]-pos[v],y=pos[u+1]-pos[v+1],z=pos[u+2]-pos[v+2]
  let a=pos[s]-pos[h],b=pos[s+1]-pos[h+1],c=pos[s+2]-pos[h+2]
  let X=y*c-z*b,Y=z*a-x*c,Z=x*b-y*a,l=sqrt(X*X+Y*Y+Z*Z)||1
  nrm[k]=X/l;nrm[k+1]=Y/l;nrm[k+2]=Z/l
 }
}

const vs=`precision highp float;
attribute vec3 position;
attribute vec3 original;
attribute vec3 normal;
uniform vec2 zoom;
uniform float centerY;
uniform float layer;
varying vec3 pt;
varying vec3 local;
varying vec3 norm;
void main(){
 pt=position;local=original;norm=normal;
 if(layer<-.5){gl_Position=vec4(position.xy,.99,1.);pt.xy=(position.xy+vec2(0.,centerY))/zoom;}
 else gl_Position=vec4(pt.xy*zoom-vec2(0.,centerY),-pt.z*.45,1.);
}`,fs=`precision highp float;
varying vec3 pt,local,norm;

uniform sampler2D pulp,noiseMap;
uniform vec3 pulpTransform;
uniform float openness;
uniform float layer,press,hue;
float sat(float x){return min(1.,max(0.,x));}
float sm(float a,float b,float x){float u=sat((x-a)/(b-a));return u*u*(3.-2.*u);}
float sq(float x){return x*x;}
float g(float x){return exp(-x*x);}
vec3 backdrop(float x,float y,float p){
 float light=sm(2.9,-2.8,x*.43-y*.7);
 float fleck=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
 vec3 paper=mix(vec3(.936,.927,.903),vec3(.998,.989,.961),light)+fleck*.014;
 vec2 radii=hue<.5?vec2(1.01,.92):hue<1.5?vec2(.82,1.01):vec2(1.,.94);
 if(hue>2.5)radii=hue<3.5?vec2(.847+.224*y,.986):hue<4.5?vec2(1.,.851):vec2(.824,1.03);
 vec2 q=vec2(x-.102,y+.156)-vec2(hue>.5&&hue<1.5? .13*y:.02*y,0.);
 if(hue>4.5)q.x+=.139*y;
 float d=length(q/max(radii,vec2(.24))/vec2(1.+p*.08,1.-p*.066));
 float ao=.25*sm(1.39,.64,d)+.177*sm(1.07,.88,d)+.163*g((d-.836)*6.8);
 float castShadow=sm(1.68,.67,length((q+vec2(-.16,.11))/radii));
 return paper*(1.-(1.-openness)*(vec3(.71,.76,.79)*ao+vec3(.08,.096,.113)*castShadow));
}
vec4 tile(vec2 uv){return texture2D(noiseMap,(uv+.5)/512.);}
float noiseAt(vec2 p){
 vec2 t=fract(p);
 return tile(floor(p)+t*t*(3.-2.*t)).r;
}
float cloud(vec2 p){
 return .49*noiseAt(p)+.24*noiseAt(p*2.17)+.16*noiseAt(p*5.42)+.11*noiseAt(p*12.65);
}
float pores(vec2 p,float radius){
 vec4 seed=tile(floor(p));
 float r=length(fract(p)-.21-.58*seed.xy);
 return sm(radius,radius*.32,r)*sm(.45,.97,seed.z);
}
vec3 shade(vec3 N,vec3 l){
 if(N.z<0.)N=-N;
 vec3 L=normalize(vec3(-.56,.738,.665));
 vec3 H=normalize(L+vec3(0.,0.,1.));
 float nl=dot(N,L),lit=max(0.,nl),spec=max(0.,dot(H,N));
 float rim=sq(1.-N.z);
 float u=l.x,v=l.y,w=l.z;
 vec2 uv=vec2(u,.935*v-.355*w)/sqrt(max(.25,.51+.49*(.355*v+.935*w)));
 vec3 detail=tile(uv*341.).rgb-.5;
 float fleck=tile(uv*172.).a-.5;
 float clouds=cloud(uv*5.8)-.5,grain=cloud(uv*41.)-.5;
 float diffuse=.712+.351*nl+.066*N.z;
 if(layer<2.5){
  float h=v*.5+.5;
  if(hue>2.5){
   float a=atan(u,w);
   float phase=(hue<3.5?7.:5.)*a+.27*sin(3.*a)+.52;
   float vein=g(sin(.5*phase)*11.);
   vec3 green=mix(vec3(.091,.219,.016),vec3(.458,.619,.079),.34+.39*h+.19*cos(phase)+.38*clouds);
   if(layer>1.5)green=mix(vec3(.23,.322,.035),vec3(.709,.627,.24),sm(.89,.97,h)+.11*sin(a*12.));
   else green+=.16*vein+.044*sin(41.*h+.9*abs(sin(.5*phase))*6.);
   return green*(.5+.76*lit)+.059*detail+.08*pow(spec,18.);
  }
  if(hue>1.5){
   float a=atan(w,u);
   float rays=sin(27.*a+h*3.)*.04+sin(13.*a)*.04;
   vec3 c=mix(vec3(.055,.026,.034),vec3(.241,.27,.421),sm(.13,.8,h));
   c=mix(c,vec3(.134,.079,.109),.76*sm(.8,.98,h));
   return c*(.52+lit*.7)+.053*detail+.34*rays+.14*pow(spec,14.)+.062*rim;
  }
  if(layer>1.5){
   vec2 st=vec2(atan(w,u)*6.,v*3.);
   float grooves=cloud(st)+.37*noiseAt(st*vec2(2.,.27));
   vec3 c=hue<.5?vec3(.355,.195,.078):vec3(.455,.456,.137);
   c=mix(c,vec3(.77,.595,.318),sm(.963,.987,h));
   return (c*(.6+grooves*.58)+.069*grain+.044*detail)*(.59+.57*lit)*sm(.015,.34,h);
  }
  float blade=abs(u),branch=fract(h*12.-.67*blade+.175*sq(u)+.063*grain);
  float vein=g((branch-.5)*16.)*(1.-blade);
  vec3 c=mix(vec3(.062,.21,.044),vec3(.376,.52,.098),.47+.33*u+.253*h+clouds);
  c+=vec3(.128,.12,.049)*vein+.18*grain+.038*detail;
  c=mix(c,vec3(.648,.708,.242),.76*g(u*38.));
  return c*(.49+.59*lit)*sm(.025,.21,h)+.149*pow(spec,17.);
 }
 if(hue<.5){
  float seam=u+.144*w+.112*v+.053*sin(3.4*v+.35)*w;
  float crease=g(seam*26.)+.49*g(seam*9.);
  float pit=g(u*4.1)*g((w-.07)*4.)*sm(.57,.95,v);
  float streak=cloud(vec2(uv.x*46.+2.7*sin(v*4.+u*6.),v*6.))-.5;
  float blush=.387+.34*u+.345*v+.14*sin(4.*u-2.*v)+.14*sin(u*6.+v*3.)+.464*clouds+.27*grain+.176*streak-.076*crease;
  vec3 skin=mix(vec3(1.,.876,.642),vec3(1.,.585,.39),sm(.03,.51,blush));
  skin=mix(skin,vec3(.964,.225,.192),sm(.35,.767,blush));
  skin=mix(skin,vec3(.742,.084,.099),sm(.7,1.17,blush));
  float spots=pores(uv*52.,.223)+.43*pores(uv*96.,.282);
  skin=mix(skin,vec3(1.,.854,.587),spots*.48);
  skin*=vec3(diffuse+.061,diffuse,diffuse-.042);
  skin*=1.-.176*crease-.36*pit;
  skin*=1.-.116*g((seam+.059)*13.)*sm(-.92,.52,v);
  skin+=vec3(.12,.081,.066)*g((seam-.125)*9.)*sm(-.78,.12,v);
  skin*=1.-.26*g((u-.447)*3.5)*g((v-.862+.09*u)*9.);
  skin+=grain*.088+fleck*.071+detail.r*.056;
  float fuzz=(.324+.15*fleck)*rim+.078*pow(spec,8.)+.068+.143*detail.b;
  skin=mix(skin,vec3(1.,.891,.78),sat(fuzz));
  return skin+.13*rim*lit+.069*g((seam-.05)*24.);
 }
 if(hue<1.5){
  float bloom=clouds+.4*grain;
  float transmission=g((u-.568)*2.63)*g((v+.533)*2.97);
  float stem=g((u-.01)*4.9)*g((w-.029)*4.7)*sm(.59,1.,v);
  float chlorophyll=sat(.62+.46*v-.27*u+.49*bloom+.08*fleck);
  vec3 skin=mix(vec3(.871,.84,.248),vec3(.408,.61,.106),chlorophyll);
  skin*=.781+.279*nl+.099*N.z;
  skin+=vec3(.18,.154,.037)*g((N.z-.42)*3.1)*(.48-.4*nl);
  skin+=vec3(.056,.082,.049)*g((v-.05)*1.49)*g((u-.32)*1.98);
  skin+=vec3(.21,.165,.06)*transmission;
  skin*=1.-.29*stem-.13*rim;
  float veins=g((cloud(uv*8.+.25*bloom)-.53)*53.);
  skin+=vec3(.092,.079,.035)*veins*(.4-bloom);
  skin+=.052*grain+.037*fleck+.021*detail.x;
  skin-=vec3(.198,.181,.067)*pores(uv*24.,.148);
  skin+=.147*pores(uv*47.,.192);
  float shine=pow(spec,19.)*.251+.784*pow(spec,240.)+.112*rim;
  vec3 R=reflect(vec3(0.,0.,-1.),N);
  shine+=.24*g((R.x+.75+.03*grain)*24.)*g((R.y-.3)*5.)*sm(.05,.42,R.z);
  shine+=.22*g((R.x-.76)*13.)*g((R.y-.27)*4.)*sm(.0,.37,R.z);
  vec2 p=uv*5.1;
  vec4 seed=tile(floor(p)+11.);
  vec2 q=(fract(p)-.25-.5*seed.xy)/(.042+.181*seed.z*seed.z);
  float r=length(q);
  if(r<1.15&&seed.w>.726&&N.z>.32){
   float z=sqrt(max(0.,1.-r*r));
   vec3 drop=skin*(.83+.14*z-.25*dot(q,vec2(-.63,.728)))+.077;
   drop+=.724*g(length(q-vec2(-.36,.51))*5.)+.24*g((r-.85)*12.)*sm(-.1,.63,q.x-q.y);
   skin=mix(skin,drop,sm(1.04,.83,r));
   skin*=1.-.267*g((r-.964)*10.);
  }
  return mix(skin,vec3(1.,.998,.942),shine)+vec3(.06,.078,.105)*sm(.22,.91,lit);
 }
 if(hue>2.5&&hue<3.5){
  // Stagger seed rows and taper their spacing around the tip.
  float lat=acos(clamp(v,-1.,1.))*5.18;
  float row=floor(lat);
  float b=cos((row+.5)/5.18);
  float count=max(4.,floor(34.*sqrt(max(0.,1.-b*b))*(.87+.28*b)));
  vec2 st=vec2(atan(u,w)*count/6.283185+.48*row,lat);
  vec4 seed=tile(floor(st)+vec2(81.,93.));
  vec2 q=fract(st)-.5+.246*(seed.xy-.5);
  q.x+=q.y*.232*(seed.z-.5);
  float r=length(q*vec2(1.06,.896));
  float pit=g(4.76*r);
  float blush=sm(-.4,1.,v+.62*clouds+.33*grain);
  vec3 col=mix(vec3(.797,.023,.042),vec3(.995,.185,.072),blush);
  col=mix(col,vec3(.979,.778,.283),sm(.73,.988,v+.081*clouds));
  col*=.766+.364*nl+.083*N.z+.154*clouds+.086*grain;
  col*=1.-.36*pit-.49*sm(.85,1.,v);
  col+=.026*detail.r+.14*g((r-.206)*14.)*sat(q.x*3.-q.y*3.);
  float pip=length(q*vec2(13.9+2.*q.y,7.05));
  vec3 gold=mix(vec3(.841,.355,.041),vec3(1.,.873,.337),seed.w);
  col=mix(col,gold*(.67+.29*lit+.32*q.y),sm(1.17,.78,pip));
  col+=.284*g(length(q-vec2(-.025,.055))*34.);
  float glint=pow(spec,42.)*.26+pow(spec,185.)*.58;
  return col+glint*(1.-.92*pit)+.113*rim+.07*g((N.y-.59)*13.)*lit;
 }
 if(hue>3.5&&hue<4.5){
  float longitude=atan(u,w);
  float ribs=pow(.5+.5*cos(longitude*10.+.36*sin(4.*longitude)+.91*clouds+.3),6.);
  float pit=sm(.72,1.,v);
  vec2 st=uv*43.;
  vec4 cell=tile(floor(st));
  vec2 q=fract(st)-.5+.49*(cell.xy-.5);
  float oil=length(q)/(.116+.154*cell.z);
  float textureVal=.103*grain+.065*fleck+.069*clouds-.211*g(oil*1.28)+.063*g((oil-1.)*3.)*sat(3.*(q.x-q.y));
  vec3 orange=mix(vec3(1.,.409,.011),vec3(1.,.715,.033),sat(.39+.42*v+.58*clouds));
  orange*=vec3(.927,.823,.716)+.293*nl+.106*N.z+textureVal;
  orange*=1.-.32*pit-(.028+.124*pit)*ribs;
  orange+=.109*pow(spec,14.)+.191*pow(spec,91.)*(.71+3.3*textureVal);
  return orange+.078*rim+.036*detail.g;
 }
 if(hue>4.5){
  float a=atan(u,w-.18);
  float scar=length(vec2(u,w-.18))+.018*sin(9.*a)+.019*grain;
  float fiber=tile(vec2(uv.x*279.+uv.y*74.+3.*noiseAt(uv*6.),uv.y*40.)).r;
  float fur=.138*fleck+.156*detail.r+.133*grain+.203*(fiber-.5);
  vec3 skin=mix(vec3(.375,.206,.076),vec3(.766,.608,.293),.463+.85*clouds+.112*lit);
  skin*=.722+.373*nl+.094*N.z;
  skin+=vec3(.97,.853,.56)*fur;
  skin+=vec3(.97,.783,.532)*(.232*rim+.084*pow(spec,7.));
  if(v>.73){
   vec3 end=vec3(.281,.153,.048)*(.927+.161*sin(17.*a)+.23*noiseAt(uv*131.));
   end+=.097*g((scar-.105)*60.)+.248*g((scar-.046)*68.)+.114*detail.r;
   skin=mix(skin,end,sm(.168,.124,scar));
  }
  return skin;
 }

 float pole=dot(l,vec3(-.215,.767,.604));
 float r=sqrt(max(.0,2.-2.*pole));
 float rubbed=cloud(uv*2.2+vec2(13.,3.))-.5;
 float bloom=sm(.09,.88,.618+.39*clouds+.31*grain+.077*fleck+.139*sin(4.8*u+v*3.)+rubbed*.54);
 bloom*=1.-.71*g((u+.424+.22*v)*4.)*g((v+.26+.26*clouds)*5.);
 bloom*=1.-.54*g((u-.58+.36*v)*9.)*g((v-.16+.19*clouds)*4.);
 vec3 skin=mix(vec3(.081,.078,.143),vec3(.332,.402,.54),bloom);
 skin*=.764+.428*nl+.052*N.z;
 skin+=vec3(.138,.162,.202)*pow(spec,12.)+.125*rim+.035*pow(spec,73.);
 skin+=.069*grain+.041*fleck+.044*detail.r+.087*pores(uv*68.,.17);
 skin*=1.-.64*sm(.31,.147,r+.039*grain);
 skin=mix(skin,vec3(.108,.054,.039)+.085*detail+.114*g((r-.028)*91.),sm(.137,.095,r));
 return skin;
}

float fillAt(vec2 v){return texture2D(pulp,v).r;}
vec2 pulpUV(vec2 p){
 return ((p+vec2(0.,pulpTransform.z))*pulpTransform.xy)/4.2+.5;
}
vec3 inside(vec2 p){
 vec2 uv=pulpUV(p);
 vec3 desk=backdrop(p.x,p.y,press);
 if(openness<.00001||max(abs(p.x),abs(p.y))>2.06)return desk;
 vec4 m=texture2D(pulp,uv);
 float h=m.r;
 float ao=fillAt(uv+vec2(-.013,.019))*.45+fillAt(uv+vec2(-.021,.027))*.19+fillAt(uv+vec2(-.006,.009))*.36;
 desk*=1.-vec3(.41,.56,.62)*smoothstep(.0,.55,ao);
 if(h<.069)return desk;
 vec2 e=vec2(2.05/320.,0.);
 vec4 left=texture2D(pulp,uv-e.xy),right=texture2D(pulp,uv+e.xy);
 vec4 top=texture2D(pulp,uv+e.yx),bottom=texture2D(pulp,uv-e.yx);
 vec2 slope=vec2(left.r-right.r,bottom.r-top.r);
 vec2 grain=vec2(left.g-right.g,bottom.g-top.g);
 vec2 normal=slope*5.6+grain*.77+vec2(p.x*.24,p.y*.28);
 vec3 N=normalize(vec3(normal,1.));
 vec3 L=normalize(vec3(-.62,.79,.86));
 vec3 reflection=reflect(vec3(0.,0.,-1.),N);
 float lit=dot(N,L);
 float edge=1.-smoothstep(.121,.397,h);
 float thickness=smoothstep(.16,.81,h);
 float bands=m.g+.021*sin(41.*m.g+13.*h)+.01*sin(97.*m.g+28.*h);
 float w=smoothstep(.29,.78,bands);
 vec3 gold=vec3(1.,.762,.443);
 vec3 peach=vec3(.974,.36,.241);
 vec3 cream=vec3(1.,.95,.83);
 if(hue>.5){peach=vec3(.529,.642,.192);gold=vec3(.862,.919,.492);cream=vec3(.98,1.,.76);}
 if(hue>1.5){peach=vec3(.224,.048,.234);gold=vec3(.586,.218,.334);cream=vec3(.936,.769,.665);}
 if(hue>2.5){peach=vec3(.795,.038,.099);gold=vec3(1.,.327,.298);cream=vec3(1.,.866,.735);}
 if(hue>3.5){peach=vec3(.955,.307,.028);gold=vec3(1.,.684,.074);cream=vec3(1.,.928,.621);}
 if(hue>4.5){peach=vec3(.273,.522,.064);gold=vec3(.715,.837,.149);cream=vec3(1.,.983,.717);}
 vec3 c=mix(peach,gold,w);
 float fold=smoothstep(.47,.91,bands+.075*sin(22.*bands+h*7.));
 c=mix(c,cream,fold*.66+.15*(1.-thickness));
 c*=.75+.28*lit+.13*h;
 c+=cream*(.145*max(0.,-lit)+.064*edge);
 c=mix(c,backdrop(p.x-.18*N.x,p.y-.18*N.y,press),.44*edge+.162);
 float fres=sq(1.-N.z);
 float line=exp(-sq((h-.153)*28.))*.5;
 float glint=smoothstep(.855,1.,dot(N,normalize(vec3(-.32,.55,1.))));
 float gloss=.13*glint+.71*pow(glint,21.)+.52*fres+line*(.31+.45*lit);
 gloss+=.48*g((reflection.y-.68+.09*reflection.x)*24.)*g((reflection.x+.22)*2.9)*sm(.12,.48,reflection.z);
 gloss+=.32*g((reflection.x+.76)*32.)*g((reflection.y-.27)*6.);
 gloss+=.29*exp(-sq((reflection.y+.58)*12.))*smoothstep(.17,.92,reflection.x);
 float streak=exp(-sq((bands-.667)*74.))*.14+.056*exp(-sq((bands-.415)*96.));
 c=mix(c,cream,streak);
 if(m.b>.015){
  vec3 B=normalize(vec3((left.b-right.b)*1.67,(bottom.b-top.b)*1.67,max(.12,m.b)));
  float b=dot(B,L);
  vec3 seed=vec3(.063,.047,.029)+.3*pow(max(0.,b),9.);
  c=mix(c,seed,smoothstep(0.,.38,m.b)*.91);
 }
 c=mix(c,vec3(1.,.996,.98),sat(gloss));
 return mix(desk,c,sm(.075,.116,h));
}

void main(){
 if(layer<-.5){gl_FragColor=vec4(inside(pt.xy),1.);return;}
 if(layer>3.5){gl_FragColor=vec4(.15,.036,.017,local.z*sm(1.,.0,length(local.xy)));return;}
 if(layer<.5)discard;

 if(layer>2.5&&pt.z<-.02&&(openness>.001||local.z> -1.5))discard;
 if(layer>2.5&&local.z< -2.5&&openness<.0001)discard;
 vec3 rgb;
 if(layer>2.5&&local.z< -1.5){
  vec3 n=normalize(norm+vec3(.0001));
  float lit=abs(dot(n,vec3(-.46,.78,.43)));
  vec3 skin=hue<.5?vec3(.94,.29,.187):hue<1.5?vec3(.63,.785,.16):vec3(.175,.216,.365);
  vec3 flesh=hue<.5?vec3(1.,.842,.597):hue<1.5?vec3(.952,.966,.645):vec3(.65,.563,.706);
  if(hue>2.5){skin=vec3(.891,.056,.068);flesh=vec3(.996,.565,.474);}
  if(hue>3.5){skin=vec3(1.,.446,.024);flesh=vec3(1.,.844,.553);}
  if(hue>4.5){skin=vec3(.476,.307,.139);flesh=vec3(.717,.826,.255);}
  rgb=mix(skin,flesh,local.z< -2.5||local.y>.5? .87:.3*local.x)*(.49+.58*lit);
  rgb+=.19*pow(abs(dot(n,normalize(vec3(-.36,.31,.88)))),25.);
  if(local.z> -2.){
   vec4 gel=texture2D(pulp,pulpUV(pt.xy));
   float depth=(local.z+2.)*2.+.34*gel.b+.12*n.y;
   rgb=mix(rgb,inside(pt.xy),sm(.08,.39,gel.r)*min(.92,depth));
  }
 }else{
  rgb=shade(normalize(norm+vec3(.00001)),local);
 }
 gl_FragColor=vec4(rgb,1.);
}`;
let p=0,targetX=0,targetY=0,touchX=0,touchY=0,rate=0,hue=0,unit=1;
const centerRatio=.493,zoom=new Float32Array(2),reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
const meshes=[{part:-1,indices:[0,1,2,2,1,3],pts:[[-1,-1,0],[1,-1,0],[-1,1,0],[1,1,0]]},surface(144,96,0),surface(80,40,1),surface(32,28,2)]
for(let m of meshes){
 m.buffers=Array.from({length:3},()=>new Float32Array(m.pts.length*3))
 if(m.part<0)m.buffers[0].set([].concat(...m.pts))
}

// Closed spherical cells. Shared borders are sampled identically by adjacent panels.
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 plus=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],
 norm=a=>{let s=1/(sqrt(dot(a,a))||1);return [a[0]*s,a[1]*s,a[2]*s]}
let seed=973
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
let shell={part:3,indices:[],pts:[]},panels=[]
const core=meshes[1],total=266
function surfaceRef(n){
 let x=(Math.atan2(n[0],n[2])/(PI*2)+1)%1*core.U,y=Math.acos(min(1,max(-1,n[1])))/PI*core.V
 let i=floor(x),j=min(core.V-1,floor(y)),k=(i*(core.V+1)+j)*3,a=x-i,b=y-j;
 return {k,A:(1-a)*(1-b),B:a*(1-b),C:(1-a)*b,D:a*b}
}
function sample(src,v,k){
 let i=v.k+k,j=i+3*(core.V+1)
 return v.A*src[i]+v.B*src[j]+v.C*src[i+3]+v.D*src[j+3]
}
for(let i=0;i<total;i++){
 let y=1-2*(i+.5)/total,a=i*2.399963,r=sqrt(1-y*y)
 let n=norm([r*cos(a)+.143*(rnd()-.5),y+.156*(rnd()-.5),r*sin(a)+.143*(rnd()-.5)])
 panels.push({n,ref:surfaceRef(n),salt:rnd(),state:0,age:0})
}
for(let c of panels){
 let n=c.n,u=norm(cross(n,[0,1,0])),v=cross(n,u)
 let poly=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>plus(plus(n,u,x),v,y))
 for(let b of panels){
  if(b===c||dot(n,b.n)<.75)continue
  let h=plus(n,b.n,-1),cut=[]
  for(let i=0;i<poly.length;i++){
   let a=poly[i],d=poly[(i+1)%poly.length],f=dot(a,h),g=dot(d,h)
   if(f>=0)cut.push(a)
   if((f>=0)!=(g>=0))cut.push(plus(a,plus(d,a,-1),f/(f-g)))
  }
  poly=cut
 }
 let rim=[]
 poly=poly.map(norm)
 for(let i=0;i<poly.length;i++){
  let a=poly[i],b=poly[(i+1)%poly.length],mid=norm(plus(a,b))
  let warp=.13*sin(28*mid[0]+61*mid[1]+37*mid[2])
  let side=norm(cross(a,b))
  if(dot(side,[1,2,3])<0)side=side.map(x=>-x)
  rim.push(a,norm(plus(mid,side,warp*sqrt(max(0,2-2*dot(a,b))))))
 }
 c.first=shell.indices.length;c.start=shell.pts.length;c.len=rim.length
 function put(q,d,kind){shell.pts.push({q,d,kind,ref:surfaceRef(q)})}
 put(n,.026,0);put(n,-.012,2)
 for(let a of rim){
  put(norm(plus(n,a)),.026,0)
  put(a,.026,0);put(a,-.012,2);put(a,.026,1);put(a,-.012,1)
 }
 for(let i=0;i<c.len;i++){
  let j=c.start,k=j+2+5*i,l=j+2+5*((i+1)%c.len)
  shell.indices.push(j,k,l,k,k+1,l,k+1,l+1,l,j+1,l+2,k+2,k+3,k+4,l+3,l+3,k+4,l+4)
 }
 c.end=shell.pts.length
}
shell.buffers=[0,1,2].map(()=>new Float32Array(3*shell.pts.length))
meshes.push(shell)
let shadeMesh={part:4,indices:[],pts:[],buffers:[0,1,2].map(()=>new Float32Array(12*total))}
meshes.push(shadeMesh)
for(let i=0;i<total;i++){
 let k=i*4;shadeMesh.indices.push(k,k+1,k+2,k+1,k+3,k+2)
}
let remaining=total,clockTime=0,hitSound=0,lastSnap=-1,impact=0
function clearShell(){
 remaining=total;impact=0;lastSnap=-1;hitSound=0
 for(let c of panels){c.state=0;c.age=0;c.lift=0;c.delay=0;c.stuck=false;c.cling=false;c.tap=false}
 for(let b of shadeMesh.buffers)b.fill(0)
}
clearShell()
function center(c){
 let src=core.buffers[0],v=c.ref
 return [sample(src,v,0),sample(src,v,1),sample(src,v,2)]
}
function excite(c,x,y,dist){
 c.state=1;c.age=0;c.delay=.046+c.salt*.126+dist*.055
 c.ax=x;c.ay=y;c.lift=0
 c.stuck=c.salt<.22
}

// Two relaxation times: the surface follows the finger, the pulp creeps behind.

// Screen-space pulp. Each parcel carries its own pigment and can acquire a new resting place.
let viscosity=.64
const R=320, span=4.2, field=new Float32Array(R*R), pigment=new Float32Array(R*R)
const liquid={image:{data:new Uint8Array(R*R*4)}}
const pulpTransform={x:1,y:1,z:0}
const gel={naked:false,free:0,fold:0,grab:false,energy:0,nextSound:0}
const particles=[],bonds=[],fingers=new Map(),heads=new Int16Array(64*64),links=new Int16Array(25*23)
const clamp01=x=>max(0,min(1,x))
function initGel(){
 fingers.clear();particles.length=0;bonds.length=0
 Object.assign(gel,{naked:false,free:0,fold:0,grab:false,energy:0,nextSound:0})
 let s=3919
 const rand=()=>{s=s*16807%2147483647;return s/2147483647}
 for(let j=-11;j<=11;j++)for(let i=-12;i<=12;i++){
  let y=j*.078-.041+(rand()-.5)*.023,x=(i+.5*(j&1))*.09+(rand()-.5)*.026
  let rad=hue===0?(x/(.885+.072*y))**2+((y+.024)/.799)**2:
      hue===1?((x-.13*y)/.707)**2+(y/.887)**2:(x/.91)**2+(y/.826)**2
  if(hue===3)rad=((x-.06*y)/(.723+.27*y))**2+(y/.854)**2
  if(hue===4)rad=(x/.924)**2+(y/.735)**2
  if(hue===5)rad=((x+.16*y)/.724)**2+(y/.89)**2
  if(rad>1)continue
  x*=1.105;y*=1.105
  let ink=.45+.21*sin(7*y+5.8*x+2.2*sin(4*x-3.9*y))+.135*sin(x*17-22*y)+.21*rand()
  // Preserve the seeded fruit pattern and kiwi seed placement.
  if(rand()<.46)rand()
  rand()
  const q={x,y,ox:x,oy:y,rx:x,ry:y,vx:0,vy:0,ink,seedRadius:0,weight:1.16+.32*(1-rad),dye:0}
  // Pigment and seeds move with the same parcels as the pulp.
  if(hue===3){
   q.ink=.19+.67*exp(-13*(x-.06*y)**2)*(.97+.29*y)+.17*rand()
  }else if(hue===4){
   const segment=Math.cos(Math.atan2(y,x)*10+.27)
   q.ink=.39+.47*segment**7+.16*rand()+.12*sqrt(rad)
  }else if(hue===5){
   q.ink=.22+.77*exp(-rad*11)+.18*rand()+.106*cos(28*Math.atan2(y,x))
   if(rad>.109&&rad<.326&&rand()>.27)q.seedRadius=.03+rand()*.012
  }
  for(const b of particles){
   let d=Math.hypot(b.x-x,b.y-y)
   if(d<.142)bonds.push({a:q,b,rest:d,len:d})
  }
  particles.push(q)
 }
 const crown=hue===2?[-.215,.767,.604]:[0,1,0]
 gel.stem=panels.reduce((a,b)=>dot(a.n,crown)>dot(b.n,crown)?a:b)
 for(let c of panels){
  let [x,y]=shape(...core.pts[c.ref.k/3],0)
  c.anchor=nearestPulp(x,y)
 }
}
function nearestPulp(x,y){
 return particles.reduce((a,b)=>(a.x-x)**2+(a.y-y)**2<(b.x-x)**2+(b.y-y)**2?a:b)
}
function finishShell(){
 remaining=0
 statusEl.textContent='揉捏软芯，双指拉开'
}
function bareCore(color=hue){
 reset(color)
 for(let cell of panels)cell.state=3
 shell.buffers[0].fill(0)
 gel.free=1;gel.naked=true;
 soft.setAttribute('aria-pressed',true)
 finishShell()
}
function nearby(x,y,r){
 return particles.some(a=>(a.x-x)**2+(a.y-y)**2<r*r)
}
function startKnead(id,x,y,pressure){
 const heldMass=[]
 for(let q of particles){
  let dx=q.x-x,dy=q.y-y,d=dx*dx+dy*dy
  if(d<.25)heldMass.push({q,dx,dy,k:exp(-d*(hue===2?38:hue===1?86:59))})
 }
 fingers.set(id,{x,y,u:x,v:y,ax:x,ay:y,mass:heldMass,age:0,travel:0,speed:0,pressure,force:0,load:0})
}
const elasticity=[1,1.45,.72,.81,1.24,1.08]
function stepPulp(dt){
 let open=clamp01((total-remaining)/132)
 gel.free+=(open-gel.free)*(1-exp(-6*dt))
 if(gel.stem.state>=2||gel.free>.48)gel.fold=min(1,gel.fold+dt*4.7)

 if(!open&&!gel.naked)return
 const free=gel.free
 const drag=exp(-dt*(6+viscosity*6.7))
 const elastic=(17+52*(1-viscosity))*elasticity[hue]
 for(const a of particles){
  a.px=a.x;a.py=a.y
  a.vx*=drag;a.vy*=drag
  a.vx+=((a.rx-a.x)*elastic+(a.ox-a.x)*22*(1-free))*dt
  a.vy+=((a.ry-a.y)*elastic+(a.oy-a.y)*22*(1-free))*dt
  a.x+=a.vx*dt;a.y+=a.vy*dt
  a.dye*=exp(-dt*3.35)
 }
 for(const f of fingers.values()){
  const {sx,sy}=f
  const strength=clamp01((total-remaining)/5),pull=clamp01(f.travel*7)
  const stretch=clamp01((Math.hypot(f.u-f.ax,f.v-f.ay)-.47)*.94)
  if(strength>.22&&!gel.grab&&(!remaining||f.cracked)){gel.grab=true;pulpSound()}
  const grab=(1-exp(-dt*132))*strength*pull
  for(const {q,dx,dy,k} of f.mass){
   let g=k*grab*(1-stretch*(1-k)*.92)
   q.x+=(f.u+dx*.67-q.x)*g;q.y+=(f.v+dy*.67-q.y)*g
  }
  for(const q of particles){
   let dx=q.x-f.u,dy=q.y-f.v,d=dx*dx+dy*dy
   if(d>.27)continue
   let e=exp(-d*15.5)*strength
   let push=e*dt*(4+13*exp(-f.age*8))*(1-.93*pull)*f.force
   q.x+=dx*push+sx*e*.21;q.y+=dy*push+sy*e*.21
   q.dye=max(q.dye,e*(1-.67*pull))
  }
  if(gel.grab&&f.speed>.82&&strength>.6&&clockTime>gel.nextSound+.16)pulpSound(true)
 }
 // Stretch, yield and fold. Old neighbours supply filaments even between two fingers.
 for(let it=0;it<2;it++){
  for(let l of bonds){
   let a=l.a,b=l.b,dx=b.x-a.x,dy=b.y-a.y
   let d=sqrt(dx*dx+dy*dy)+1e-6
   let f=(d-l.len)/d*(d>l.len? .017:.05)
   if(d>.52)f+=.079*(d-.52)/d
   a.x+=f*dx;a.y+=f*dy;b.x-=f*dx;b.y-=f*dy
   if(!it)l.len+=(min(l.rest*1.66,max(l.rest*.75,d))-l.len)*dt*viscosity*1.49
  }
  // A cell spans the exclusion radius. Visit each nearby pair once.
  heads.fill(-1)
  for(let i=0;i<particles.length;i++){
   let a=particles[i],cell=32+floor(a.x*12)+(32+floor(a.y*12))*64
   for(let k=cell-64;k<=cell+64;k+=64)for(let h=k-1;h<=k+1;h++){
    for(let j=heads[h];j>=0;j=links[j]){
     let b=particles[j],dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy
     if(d2>.005929)continue
     let f=.266*(.077/(sqrt(d2)+.00001)-1)
     a.x-=dx*f;a.y-=dy*f;b.x+=dx*f;b.y+=dy*f
    }
   }
   links[i]=heads[cell];heads[cell]=i
  }
 }
 let energy=0
 const w=min(1.81,1/zoom[0]-.107),h=min(1.76,.73/zoom[1])
 for(let q of particles){
  q.x=min(w,max(-w,q.x));q.y=min(h,max(-h,q.y))
  let flow=(fingers.size?1.42:.18)*dt*viscosity*free
  let slip=Math.hypot(q.x-q.rx,q.y-q.ry)
  if(fingers.size&&slip>.045){
   let anchor=dt*(.87+1.52*(1-free))
   q.x+=(q.rx-q.x)*anchor;q.y+=(q.ry-q.y)*anchor
  }
  q.rx+=(q.x-q.rx)*flow;q.ry+=(q.y-q.ry)*flow
  q.vx=min(4.3,max(-4.3,(q.x-q.px)/dt));q.vy=min(4.3,max(-4.3,(q.y-q.py)/dt))
  energy=max(energy,abs(q.vx)+abs(q.vy),q.dye)
 }
 gel.energy=energy
}
// Splat a tapered bridge wherever the yielding material has thinned between neighbours.
function thread(ax,ay,bx,by,ink,width,amp){
 const dx=bx-ax,dy=by-ay,n=Math.ceil(Math.hypot(dx,dy)*R/span)
 for(let i=1;i<n;i++){
  let t=i/n,x=(.5+(ax+t*dx)/span)*R-.5,y=(.5+(ay+t*dy)/span)*R-.5
  let r=width*(1+1.58*(2*t-1)**2),w=amp/r
  for(let j=Math.ceil(y-r);j<=y+r;j++)for(let k=Math.ceil(x-r);k<=x+r;k++){
   let d=1-((k-x)**2+(j-y)**2)/(r*r)
   if(d<=0)continue
   let l=k+j*R,s=d*d*w
   field[l]+=s;pigment[l]+=ink*s
  }
 }
}
function splat(map,cx,cy,size,amp,ink,seedRadius){
  const pixels=map.image.data,D=R/span
  let x=R*.5+cx*D-.5,y=R*.5+cy*D-.5
  let radius=size*D,q=1/(radius*radius)
  for(let j=max(0,Math.ceil(y-radius));j<=min(R-1,y+radius);j++){
   let e=1-(j-y)*(j-y)*q
   for(let i=max(0,Math.ceil(x-radius));i<=min(R-1,x+radius);i++){
    let u=e-(i-x)*(i-x)*q
    if(u<=0)continue
    let s=u*u*u*amp,r=j*R+i
    field[r]+=s; pigment[r]+=s*ink
   }
  }
  let rad=seedRadius*D
  if(rad>0)for(let j=max(0,Math.ceil(y-rad));j<=min(R-1,y+rad);j++)for(let i=max(0,Math.ceil(x-rad));i<=min(R-1,x+rad);i++){
   let u=1-((j-y)**2+(i-x)**2)/(rad*rad)
   if(u<=0)continue
   let idx=(j*R+i)*4+2,value=255*sqrt(u)
   if(pixels[idx]<value)pixels[idx]=value
  }
}
function drawPulp(){
 field.fill(0);pigment.fill(0);liquid.image.data.fill(0)
 for(const a of particles)splat(liquid,a.x,a.y,.201,a.weight*(1-.77*a.dye),a.ink,a.seedRadius)
 for(let {a,b} of bonds){
  let d=(a.x-b.x)**2+(a.y-b.y)**2
  if(d>.047)thread(a.x,a.y,b.x,b.y,.5*(a.ink+b.ink),max(1.8,1.15/sqrt(d)),.97)
 }
 pack(liquid)
}
function pack(map){
 const pixels=map.image.data
 for(let r=0;r<field.length;r++){
  let v=field[r];if(v<.001)continue
  pixels[r*4]=min(255,Math.round(281*v/(v+2.85)))
  pixels[r*4+1]=clamp01(pigment[r]/v)*255
 }
 map.needsUpdate=true
}

initGel()
function pulpSound(lift=false){
 if(!master||!noise||muted||clockTime<gel.nextSound)return
 gel.nextSound=clockTime+.125
 let now=ac.currentTime
 for(let k=0;k<3;k++){
  let source=ac.createBufferSource(),filter=ac.createBiquadFilter(),amp=ac.createGain()
  let start=now+k*.045,duration=.117+k*.021,base=(lift?470:265)*(1+k*.5)*(1+Math.random()*.15)
  source.buffer=noise;source.loop=true;filter.type='bandpass';filter.Q.value=5+k*2
  filter.frequency.setValueAtTime(base,start);filter.frequency.exponentialRampToValueAtTime(base*(lift?1.83:.52),start+duration)
  amp.gain.setValueAtTime(.0001,start);amp.gain.exponentialRampToValueAtTime(.245/(1+k*.3),start+.021);amp.gain.exponentialRampToValueAtTime(.0001,start+duration)
  source.connect(filter).connect(amp).connect(master)
  source.start(start,Math.random()*.08);source.stop(start+duration+.01)
 }
}

function drive(dt){
 for(const f of fingers.values()){
  f.age+=dt
  f.force=f.pressure!=null?f.pressure:min(1,.18+f.age*1.6)
  f.load=f.force>=.64?f.load+dt:0
  const k=1-exp(-dt*54)
  f.sx=(f.x-f.u)*k;f.sy=(f.y-f.v)*k
  f.u+=f.sx;f.v+=f.sy
  const move=Math.hypot(f.sx,f.sy)
  f.travel+=move
  f.speed+=(move/dt-f.speed)*min(1,dt*16)
 }
 let target=((fingers.get(held)||{}).force||0)*(hue===2?1.13:hue===1? .89:1)
 rate+=((target-p)*(hue===1?412:324)-rate*(hue===2?21:hue===1?14.5:17.4))*dt;p+=rate*dt
 touchX+=(targetX-touchX)*min(1,dt*35);touchY+=(targetY-touchY)*min(1,dt*35)
 clockTime+=dt
}
function launch(c,o){
 let [x,y,z]=o
 let outward=Math.atan2(y-c.ay,x-c.ax)+.78*(rnd()-.5)
 let speed=reduceMotion.matches? .08:.15+1.04*rnd()**2
 c.mix=0
 c.x=x;c.y=y;c.z=z
 c.vx=speed*(cos(outward)+.85*x)
 c.vy=speed*(sin(outward)+.85*y)
 c.vz=.46+.59*rnd()
 c.size=z<-.04?0:.22+.49*rnd()**2
 c.height=0;c.yaw=0;c.spin=(rnd()-.5)*14;c.angle=0;c.flip=(rnd()-.5)*17
 c.bounces=0;c.age=0;c.state=2
 c.detached=new Float32Array((c.end-c.start)*3)
 let normal=norm([0,1,2].map(k=>sample(core.buffers[2],c.ref,k)))
 let tangent=norm(cross(abs(normal[1])>.94?[1,0,0]:[0,1,0],normal)),up=cross(normal,tangent)
 c.basis=[tangent,up,normal]
 for(let i=c.start;i<c.end;i++){
  let j=i*3,k=(i-c.start)*3,pos=shell.buffers[0],q=[pos[j]-x,pos[j+1]-y,pos[j+2]-z]
  for(let a=0;a<3;a++)c.detached[k+a]=dot(c.basis[a],q)
 }
 c.startPitch=Math.asin(max(-1,min(1,normal[1])))
 c.startYaw=Math.atan2(normal[0],normal[2])
 c.finalYaw=PI*2*rnd()
 remaining--;hitSound++;impact=min(1,impact+.19)
 if(remaining===total-5)statusEl.textContent='沿裂口拉开，松手回弹'
}
function flight(c,dt){
 c.age+=dt
 const {x:sx,y:sy,z:offset}=pulpTransform
 // Sticky flakes catch at the break. The others can be picked up even after landing.
 if(c.size&&!c.cling&&(c.bounces||c.salt<.37)){
  const x=c.x*sx,y=(c.y+offset)*sy,q=nearestPulp(x,y)
  if(Math.hypot(q.x-x,q.y-y)<.106+.08*c.size){
   c.anchor=q;c.cling=true;c.height=0;c.flip=c.spin=0
  }
 }
 if(c.cling){
  const q=c.anchor,k=1-exp(-dt*25)
  const dx=(q.x/sx-c.x)*k,dy=(q.y/sy-offset-c.y)*k
  c.x+=dx;c.y+=dy;c.z+=(.18-c.z)*k
  c.finalYaw+=3*(dx*sin(c.salt*2*PI)-dy*cos(c.salt*2*PI))
  if(fingers.size)c.mix=min(1,c.mix+dt*q.dye*(.65+3*Math.hypot(q.vx,q.vy)))
 }else if(c.bounces<3){
  c.x+=dt*c.vx;c.y+=dt*c.vy
  if(abs(c.x)>min(1.55,1/zoom[0]-.13)&&c.x*c.vx>0)c.vx*=-.52
  if(abs(c.y)>.69/zoom[1]-.12&&c.y*c.vy>0)c.vy*=-.52
  c.vx*=exp(-3.6*dt);c.vy*=exp(-3.6*dt)
  c.vz-=6.6*dt;c.height+=dt*c.vz
  if(c.height<0){
   c.height=0;c.vz*=-.29;c.spin*=.3;c.flip*=.3
   if(++c.bounces>=3)c.flip=c.spin=0
  }
  c.z+=(.08+c.height-c.z)*(1-exp(-dt*13))
 }
 c.angle+=dt*c.flip;c.yaw+=dt*c.spin
 if(!c.size&&c.age>=.34)c.state=3
}
function place(c,id){
 let [P,A,M]=shell.buffers
 let flat=min(1,c.age/.34),ang=c.angle,phi=c.yaw
 flat=flat*flat*(3-2*flat)
 let size=(c.size+(1-c.size)*(1-flat))*(1-.2*c.mix)
 let depth=c.cling? .09+.08*c.salt+.15*c.mix:0
 let rx=c.startPitch+ang,ry=c.startYaw+phi
 let u=cos(rx),v=sin(rx),a=cos(ry),b=sin(ry)
 let q=c.finalYaw,cs=cos(q),sn=sin(q)
 for(let i=c.start;i<c.end;i++){
  let j=3*i,k=3*(i-c.start),X=size*c.detached[k],Y=size*c.detached[k+1],Z=size*c.detached[k+2]
  let y=Y*u+Z*v,z=-Y*v+Z*u
  let xf=X*cs-Y*sn,yf=X*sn+Y*cs
  P[j]=c.x+(X*a+z*b)*(1-flat)+flat*xf
  P[j+1]=c.y+y*(1-flat)+flat*(.79*yf+.61*Z)
  P[j+2]=min(1.97,c.z)+(-X*b+z*a)*(1-flat)+flat*(-.61*yf+.79*Z)
  A[j]=c.salt;A[j+1]=shell.pts[i].kind;A[j+2]=-2+depth
  M[j]=b*u*(1-flat)+3.2*X+.7*flat*(c.salt-.46)
  M[j+1]=v*(1-flat)+(.47+.32*sn)*flat+2.7*Y
  M[j+2]=a*u*(1-flat)+.83*flat+.05
 }
 let h=c.height,s=(.154+.09*h)*size
 for(let i=0;i<4;i++){
  let j=12*id+i*3,x=(i%2)*2-1,y=i<2?-1:1
  let [pos,orig]=shadeMesh.buffers
  pos[j]=c.x+s*x+.135*h;pos[j+1]=c.y+s*.76*y-.014;pos[j+2]=-1.7
  orig[j]=x;orig[j+1]=y;orig[j+2]=.33*(1-2.4*depth)/(1+7*h)
 }
}

// The original shader coordinates project orthographically along -Z.
function shellAt(x,y){
 if(!remaining)return
 const v=shell.buffers[0],idx=shell.indices
 let nearest=-.02,cell
 for(const c of panels){
  if(c.state>=2)continue
  for(let i=c.first;i<c.first+18*c.len;i+=3){
   const a=3*idx[i],b=3*idx[i+1],d=3*idx[i+2]
   const dx=x-v[a],dy=y-v[a+1],u=v[b]-v[a],w=v[b+1]-v[a+1],s=v[d]-v[a],t=v[d+1]-v[a+1]
   const det=u*t-w*s
   if(!det)continue
   const l=(dx*t-dy*s)/det,r=(dy*u-dx*w)/det
   if(l<0||r<0||l+r>1)continue
   const z=v[a+2]+l*(v[b+2]-v[a+2])+r*(v[d+2]-v[a+2])
   if(z>=nearest&&z<=2){nearest=z;cell=c}
  }
 }
 return cell
}
function buildGL(){
 const gl=cv.getContext('webgl',{alpha:false,antialias:true})
 if(!gl)throw Error('WebGL')
 const program=gl.createProgram()
 for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const sh=gl.createShader(type)
  gl.shaderSource(sh,source);gl.compileShader(sh);gl.attachShader(program,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
 const u={}
 for(const k of ['zoom','centerY','layer','pulp','noiseMap','pulpTransform','openness','press','hue'])u[k]=gl.getUniformLocation(program,k)
 gl.uniform1f(u.centerY,centerRatio*2-1)
 const attr=['position','original','normal'].map(k=>gl.getAttribLocation(program,k))
 for(const loc of attr)gl.enableVertexAttribArray(loc)
 const grain=new Uint8Array(512*512*4)
 let seed=4567
 for(let i=0;i<grain.length;i++){seed=seed*16807%2147483647;grain[i]=seed>>>23}
 function texture(slot,name,data,size,wrap){
  gl.activeTexture(gl.TEXTURE0+slot)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,data)
  gl.uniform1i(u[name],slot)
 }
 texture(1,'noiseMap',grain,512,gl.REPEAT)
 texture(0,'pulp',liquid.image.data,R,gl.CLAMP_TO_EDGE)
 const layers=meshes.filter(m=>m.part!==0)
 for(const m of layers){
  m.index=gl.createBuffer()
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.index)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(m.indices),gl.STATIC_DRAW)
  m.vbo=m.buffers.map(data=>{
   const b=gl.createBuffer()
   gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW)
   return b
  })
 }
 return {render(){
  if(liquid.needsUpdate){
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,R,R,gl.RGBA,gl.UNSIGNED_BYTE,liquid.image.data)
   liquid.needsUpdate=false
  }
  gl.viewport(0,0,cv.width,cv.height)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform2fv(u.zoom,zoom)
  gl.uniform1f(u.press,p);gl.uniform1f(u.hue,hue);gl.uniform1f(u.openness,gel.free)
  gl.uniform3f(u.pulpTransform,pulpTransform.x,pulpTransform.y,pulpTransform.z)
  for(const m of layers){
   const part=m.part
   if(part>0&&gel.naked)continue
   if((part===1||part===2)&&(gel.fold>=1||hue===5||hue===1&&part===1||hue===2&&part===2))continue
   if(part===4&&(low||remaining===total))continue
   gl.uniform1f(u.layer,part)
   for(let i=0;i<3;i++){
    gl.bindBuffer(gl.ARRAY_BUFFER,m.vbo[i])
    if(part>0)gl.bufferSubData(gl.ARRAY_BUFFER,0,m.buffers[i])
    gl.vertexAttribPointer(attr[i],3,gl.FLOAT,false,0,0)
   }
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.index)
   if(part===4){gl.enable(gl.BLEND);gl.depthMask(false)}
   gl.drawElements(gl.TRIANGLES,m.indices.length,gl.UNSIGNED_SHORT,0)
   if(part===4){gl.disable(gl.BLEND);gl.depthMask(true)}
  }
 }}
}
const main=document.querySelector('main'),loading=document.querySelector('#loading')
let engine,low=false,simple=false,lost=false,losses=0,view=cv
function resize(){
 if(document.hidden)return
 const w=main.clientWidth||innerWidth,h=main.clientHeight||innerHeight
 const d=min(window.devicePixelRatio||1,low?1:1.5,sqrt((low?1000000:2000000)/(w*h)))
 const landscape=h<=540&&w/h>=1.4
 main.classList.toggle('short',h<=700||w/h>=.75)
 main.classList.toggle('small',h<=540)
 main.classList.toggle('tiny',h<=470)
 main.classList.toggle('wide',landscape)
 const size=max(44,min(h<=700?52:62,w*.14,landscape?(h-62)/3:62))
 for(const b of fruits)b.style.width=b.style.height=size+'px'
 if(!main.classList.contains('short'))document.querySelector('h2').style.fontSize=min(48,max(28,h*.041))+'px'
 else document.querySelector('h2').style.fontSize=''
 unit=min(.369*w,h*(landscape? .29:w/h<.75? .205:.233))
 zoom.set([2*unit/w,2*unit/h])
 if(view.width!==floor(w*d))view.width=floor(w*d)
 if(view.height!==floor(h*d))view.height=floor(h*d)
 wake()
}
// Software mode keeps the same touch, fracture, and particle simulation.
function useCanvas(){
 simple=low=true;lost=false
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)throw Error('Canvas unavailable')
 canvas.setAttribute('aria-hidden','true');canvas.style.pointerEvents='none'
 cv.style.opacity='0';main.insertBefore(canvas,cv);view=canvas
 const skin=['#f27155','#94ba32','#464875','#d53239','#f79a20','#906942']
 const flesh=['#ffcb97','#deec8e','#afa2d3','#ff907c','#ffcc66','#a7d64a']
 engine={render(){
  const w=view.width,h=view.height,s=w*zoom[0]/2
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h)
  ctx.setTransform(s,0,0,-s,w/2,h*centerRatio)
  const light=ctx.createRadialGradient(-.36,.44,.04,0,0,1.2)
  light.addColorStop(0,'#fffada');light.addColorStop(.63,flesh[hue]);light.addColorStop(1,skin[hue])
  if(remaining<total){
   ctx.fillStyle=light;ctx.beginPath()
   for(const q of particles){
    const x=q.x/pulpTransform.x,y=q.y/pulpTransform.y-pulpTransform.z
    ctx.moveTo(x+.105,y);ctx.arc(x,y,.105,0,PI*2)
   }
   ctx.fill()
  }
  const v=shell.buffers[0]
  ctx.lineWidth=.01;ctx.strokeStyle=skin[hue]
  for(const c of panels){
   if(c.state===3||v[3*c.start+2]<-.02)continue
   ctx.beginPath()
   for(let i=0;i<c.len;i++){
    const k=(c.start+3+5*i)*3
    ctx.lineTo(v[k],v[k+1])
   }
   ctx.closePath();ctx.fillStyle=c.state===2?flesh[hue]:skin[hue]
   ctx.fill();ctx.stroke()
   ctx.globalAlpha=.15+.55*clamp01(.5+v[3*c.start+1]*.5-v[3*c.start]*.35)
   ctx.fillStyle=light;ctx.fill();ctx.globalAlpha=1
  }
 }}
 resize()
}

let ac,master,muted=false,noise,held=null
function unlock(){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  if(!ac)ac=new Audio()
  if(ac.state==='suspended')ac.resume().catch(()=>{})
  if(!master){master=ac.createGain();master.gain.value=muted?0:.83;master.connect(ac.destination)}
  if(!noise){noise=ac.createBuffer(1,Math.ceil(ac.sampleRate*.14),ac.sampleRate)
   let data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1}
 }catch(error){}
}
function crack(n){
 if(!master||!noise||muted)return
 for(let i=0;i<Math.min(n+1,4);i++){
  let s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter(),t=ac.currentTime+i*.012
  s.buffer=noise;f.type='bandpass';f.frequency.value=i?1500+Math.random()*5500:470
  g.gain.setValueAtTime(i ? .23 : .52,t);g.gain.exponentialRampToValueAtTime(.0001,t+(i ? .026 : .09))
  s.connect(f).connect(g).connect(master);s.start(t,Math.random()*.022);s.stop(t+.13)
 }
}

const fruits=document.querySelectorAll('.controls button')
const hint=statusEl.textContent
const sound=document.querySelector('#sound')
sound.addEventListener('click',()=>{
 muted=!muted
 if(master)master.gain.setTargetAtTime(muted?0:.83,ac.currentTime,.005)
 sound.setAttribute('aria-pressed',muted)
 sound.title=muted?'打开声音':'静音'
 if(!muted){unlock();crack(0)}
})
function reset(color){
 if(hue!==color)for(let m of meshes)m.base=null
 hue=color;held=null;clearShell();initGel();p=.055;rate=-1.8

 soft.setAttribute('aria-pressed',false)
 statusEl.textContent=hint
 document.querySelector('h2 span').textContent=fruits[hue].getAttribute('aria-label')
 document.querySelector('h2 small').textContent=fruits[hue].dataset.en
 fruits.forEach((b,i)=>b.setAttribute('aria-pressed',i===hue));wake()
}
const soft=document.querySelector('#soft')
soft.addEventListener('click',()=>gel.naked?reset(hue):bareCore())
document.querySelector('#reset').addEventListener('click',()=>gel.naked?bareCore():reset(hue))
fruits.forEach((b,i)=>b.addEventListener('click',()=>{if(gel.naked)bareCore(i);else reset(i)}))
function pointAt(e){
 const r=cv.getBoundingClientRect()
 let x=(e.clientX-r.left-r.width*.5)/unit,y=(r.height*centerRatio+r.top-e.clientY)/unit
 return [max(-1.8,min(1.8,x)),max(-1.73,min(1.73,y))]
}
function begin(id,x=0,y=0,pressure){
 const cell=shellAt(x,y)
 if(!cell&&!nearby(x,y,.27))return false
 unlock()
 if(held===null){
  targetX=touchX=x;targetY=touchY=y;held=id
  rate+=3.5
 }
 startKnead(id,x,y,pressure)
 wake()
 if(cell&&!cell.tap){
  excite(cell,x,y,0)
  cell.stuck=false;cell.delay=.045
  cell.tap=true
  fingers.get(id).cracked=true
 }
 return true
}
function stop(id){
 if(!fingers.has(id))return
 fingers.delete(id)
 if(held===id){
  held=fingers.size?fingers.keys().next().value:null
  if(held!==null){let q=fingers.get(held);targetX=touchX=q.x;targetY=touchY=q.y}
 }
 if(!fingers.size&&gel.grab){pulpSound(true);gel.grab=false}
}
function pressureOf(e,previous){
 // Non-pressure pointers report 0.5, and some touchscreens always report 1.
 if(e.pointerType==='mouse'||!e.pressure)return
 if(previous==null&&(e.pressure===.5||e.pointerType==='touch'&&e.pressure===1))return
 return e.pressure
}
cv.addEventListener('pointerdown',e=>{
 if(fingers.size>=2||e.button!==0)return
 let [x,y]=pointAt(e)
 if(begin(e.pointerId,x,y,pressureOf(e))){if(cv.setPointerCapture)cv.setPointerCapture(e.pointerId)}
})
cv.addEventListener('pointermove',e=>{
 let f=fingers.get(e.pointerId);if(!f)return
 let [x,y]=pointAt(e);f.x=x;f.y=y;f.pressure=pressureOf(e,f.pressure)
 if(held===e.pointerId){targetX=x;targetY=y}
})
for(const type of ['pointerup','lostpointercapture','pointercancel'])cv.addEventListener(type,e=>stop(e.pointerId))
cv.addEventListener('keydown',e=>{
 if(e.code==='Space'){e.preventDefault();if(!e.repeat&&held===null)begin('key')}
 if(held==='key'&&e.key.startsWith('Arrow')){
  e.preventDefault()
  let f=fingers.get('key')
  targetX=f.x=max(-1.4,min(1.4,f.x+(e.key==='ArrowRight'? .12:e.key==='ArrowLeft'?-.12:0)))
  targetY=f.y=max(-1.5,min(1.5,f.y+(e.key==='ArrowUp'? .12:e.key==='ArrowDown'?-.12:0)))
 }
})
cv.addEventListener('keyup',e=>{if(e.code==='Space')stop('key')})
cv.addEventListener('blur',()=>stop('key'))
addEventListener('blur',()=>{for(let id of fingers.keys())stop(id)})

function updateShell(dt){
 let [P,A,M]=shell.buffers,[src,uvw,ns]=core.buffers
 const hadShell=remaining>0
 let nextTime=0,visible=0
 for(let id=0;id<total;id++){
  let c=panels[id]
  if(c.state>=2){
   if(c.state===2){flight(c,dt);place(c,id)}
   continue
  }
  let o=center(c)
  for(const f of fingers.values()){
   if(f.load<.035)continue
   const reach=.244+.315*f.load+.13*f.load*f.load+min(.17,f.travel*.19)
   const dist=Math.hypot(o[0]-f.u,o[1]-f.v,min(0,o[2])*1.2)
   if(!c.state&&(dist<reach*(.81+.37*c.salt)||reach>=2.22))excite(c,f.u,f.v,dist)
   if(c.stuck&&(reach>=2.22||dist<reach*.81||f.travel>.35))c.stuck=false
  }
  if(c.state===1){
   c.age+=dt
   if(remaining<65)c.stuck=false
   if(c.age===dt)nextTime++
   c.lift=1-exp(-c.age*24)
  }
  let f=c.lift,k=.051*f*((c.salt-.5)*2),jiggle=1-.116*f
  let anchor=c.anchor,drag=gel.free*.13+f*.31
  for(let i=c.start;i<c.end;i++){
   let {ref,q,d,kind}=shell.pts[i],j=i*3
   for(let a=0;a<3;a++){
    let N=sample(ns,ref,a),z=sample(src,ref,a)
    P[j+a]=o[a]+(z-o[a])*jiggle+N*(d+k+.018*f)
     if(a===0)P[j]+=drag*(anchor.x-anchor.ox)
     if(a===1)P[j+1]+=drag*(anchor.y-anchor.oy)
    M[j+a]=N
    A[j+a]=kind===0?q[a]:(a===2?-3:0)
   }
  }
  if(c.state===1&&!c.stuck&&c.age>c.delay)launch(c,[P[c.start*3],P[c.start*3+1],P[c.start*3+2]])
  else{
   for(let i=c.start;i<c.end;i++)if(P[3*i+2]>=-.02){visible++;break}
  }
 }

 if(hadShell&&!visible){
  for(const c of panels)if(c.state<2)c.state=3
  finishShell()
 }
 if((hitSound>=1||nextTime>0)&&clockTime-lastSnap>.049){
  crack(hitSound>1?3:1);lastSnap=clockTime;hitSound=0
 }else if(hitSound>.38&&clockTime-lastSnap>.08){crack(0);lastSnap=clockTime;hitSound=0}
 impact*=exp(-dt*17)
}
function paint(dt){
 // Use the same pulp coordinates for fragment contact and rendering inside the shell.
 const t=clamp01((gel.free-.01)/.5),contained=1-t*t*(3-2*t)
 pulpTransform.x=1+.16*contained;pulpTransform.y=1+.25*contained;pulpTransform.z=(.022+p*.112)*contained
 if(!gel.naked&&remaining)for(let m of meshes)if(m.part===0||m.part>0&&m.part<3&&gel.fold<1)bake(m,p*(1-.7*gel.free)+impact*.046,touchX,touchY)
 if(!gel.naked)updateShell(dt)
 if(!simple&&remaining<total){
  if(!gel.free)gel.free=.0011
  drawPulp()
 }
 engine.render()
}
const visc=document.querySelector('#visc'),settings=document.querySelector('dialog')
visc.addEventListener('input',()=>{viscosity=Number(visc.value)/100;document.querySelector('#level').textContent=visc.value})
function closeSettings(){
 if(settings.close)settings.close()
 else settings.removeAttribute('open')
}
document.querySelector('#settings').addEventListener('click',()=>{
 if(settings.showModal)settings.showModal()
 else settings.setAttribute('open','')
})
document.querySelector('#close').addEventListener('click',closeSettings)
settings.addEventListener('click',e=>{
 if(e.target!==settings)return
 const r=settings.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeSettings()
})
const movie=document.querySelector('#movie'),speeds=document.querySelectorAll('[data-speed]')
const compare=document.querySelector('#compare'),message=document.querySelector('#message')
let api,version=0,windowRequest=0
async function updateInsets(){
 if(!api||version<9490||typeof api.getWindowInfo!=='function')return
 const request=++windowRequest
 try{
  const info=await api.getWindowInfo()
  if(request!==windowRequest||!info)return
  const buttons=info.menuButtons||{},safe=info.safeArea||{}
  let top=safe.top||info.statusBarHeight||0
  for(const key of ['back','me','share','capsule']){
   if(buttons[key])top=max(top,buttons[key].bottom||0)
  }
  const style=document.documentElement.style
  if(top>0&&top<innerHeight*.5){
   style.setProperty('--head',top+'px')
   style.setProperty('--menu-top',(top+8)+'px')
  }else style.removeProperty('--head')
  if(safe.bottom)style.setProperty('--foot',max(0,info.windowHeight-safe.bottom)+'px')
  if(safe.left!=null)style.setProperty('--left',max(0,safe.left)+'px')
  if(safe.right)style.setProperty('--right',max(0,info.windowWidth-safe.right)+'px')
  resize()
 }catch(error){}
}
async function platform(){
 const xhs=window.xhs
 if(!xhs||!xhs.miniTool)return
 api=xhs.miniTool
 try{
  let o=xhs.launchOptions
  if(!(o&&o.miniToolEnv&&o.miniToolEnv.buildVersion)&&typeof api.getLaunchOptions==='function')o=await api.getLaunchOptions()
  version=floor(Number(o&&o.miniToolEnv&&o.miniToolEnv.buildVersion||0)/1000)
  compare.hidden=!(version>=9590&&typeof api.chooseMedia==='function')
  updateInsets()
 }catch(error){}
}
function selectSpeed(s){
 movie.playbackRate=s
 speeds.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.speed)===s))
}
speeds.forEach(b=>b.addEventListener('click',()=>selectSpeed(Number(b.dataset.speed))))
function endVideo(){
 movie.pause();movie.removeAttribute('src');movie.load()
 document.body.classList.remove('paired');resize()
}
compare.addEventListener('click',async()=>{
 if(compare.disabled||compare.hidden)return
 compare.disabled=true;message.textContent=''
 try{
  const result=await api.chooseMedia({mediaTypes:['video'],minSelectCount:1,maxSelectCount:1})
  const file=result.tempFiles&&result.tempFiles[0]
  if(!file||!file.tempFilePath)return
  closeSettings()
  document.body.classList.add('paired')
  movie.src=file.tempFilePath
  movie.load()
  if(!document.hidden)movie.play().catch(()=>{})
  resize()
 }catch(error){
  const code=Number(error&&error.errCode)
  if(code===20001||code===20002)message.textContent='请检查相册访问权限后重试。'
  else if(code!==10102&&!/cancel/i.test(String(error&&error.errMsg)))message.textContent='视频选择失败，请重试。'
 }finally{compare.disabled=false}
})
movie.addEventListener('loadedmetadata',()=>{
 selectSpeed(.5)
})
movie.addEventListener('error',()=>{
 if(!movie.hasAttribute('src'))return
 endVideo();message.textContent='无法播放，请换一段视频。'
 if(!settings.open)document.querySelector('#settings').click()
})
for(const id of ['prev','next'])document.querySelector('#'+id).addEventListener('click',()=>{
 movie.pause();movie.currentTime=max(0,min(movie.duration||0,movie.currentTime+(id==='prev'?-1:1)/30))
})
document.querySelector('#end').addEventListener('click',endVideo)

let last=0,carry=0,raf=0,slow=0,restoreTimer=0
function wake(){
 if(!raf&&!lost&&!document.hidden)raf=requestAnimationFrame(frame)
}
function pause(){
 cancelAnimationFrame(raf);raf=last=carry=slow=0
 for(const id of fingers.keys())stop(id)
 movie.pause()
 if(ac&&ac.state==='running'&&ac.suspend)ac.suspend().catch(()=>{})
 clearTimeout(restoreTimer)
}
function waitForRestore(){
 clearTimeout(restoreTimer)
 if(!document.hidden)restoreTimer=setTimeout(()=>{if(lost)useCanvas()},2500)
}
function resume(){
 if(document.hidden)return
 if(lost){waitForRestore();return}
 resize();updateInsets()
}
document.addEventListener('visibilitychange',()=>document.hidden?pause():resume())
addEventListener('pagehide',pause);addEventListener('pageshow',resume)
addEventListener('resize',resume)
cv.addEventListener('webglcontextlost',e=>{
 if(simple)return
 e.preventDefault();pause();lost=true
 loading.hidden=false;loading.textContent='正在恢复画面…'
 main.setAttribute('aria-busy','true')
 if(++losses>1)useCanvas()
 else waitForRestore()
})
cv.addEventListener('webglcontextrestored',()=>{
 if(!lost||simple)return
 clearTimeout(restoreTimer);low=true;lost=false
 try{engine=buildGL();resize()}catch(error){useCanvas()}
})
function frame(ms){
 raf=0
 if(document.hidden||lost)return
 const elapsed=last?ms-last:0
 if(elapsed&&elapsed<31){wake();return}
 const dt=last?min(.066,elapsed/1000):1/60
 last=ms
 try{
  if(!simple){
   slow=elapsed>(low?100:49)?slow+1:max(0,slow-1)
   if(slow>=18){
    slow=0
    if(low)useCanvas()
    else{low=true;resize()}
   }
  }
  carry+=dt
  while(carry>=1/120){drive(1/120);stepPulp(1/120);carry-=1/120}
  paint(dt)
  if(!loading.hidden){
   loading.hidden=true
   main.setAttribute('aria-busy','false')
  }
  const active=(gel.fold>0&&gel.fold<1)||held!==null||gel.energy>.014||abs(rate)+abs(p)>.0001||panels.some(c=>c.state===2&&c.age<.85||c.state===1&&(!c.stuck||c.age<.2))
  if(active)wake()
  else last=carry=slow=0
 }catch(error){
  if(!simple){useCanvas();return}
  pause();loading.hidden=false;loading.textContent='画面加载失败，请退出后重新打开。'
 }
}
platform()
try{engine=buildGL()}catch(error){useCanvas()}
resize()


}
requestAnimationFrame(()=>setTimeout(()=>{
 try{startGame()}catch(error){document.querySelector('#loading').textContent='准备失败，请退出后重新打开。'}
},0))
