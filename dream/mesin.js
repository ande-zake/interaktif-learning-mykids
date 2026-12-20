/*
 * MESIN 3D BALOK (Dream Builders)
 * WebGL2 tanpa pustaka luar: ribuan balok, bayangan, air, pantulan cahaya air, sinar lampu, partikel, dan cahaya berpendar.
 */
(function () {
  'use strict';
  var TX = 7, TZ = 2.7, TY = 1, TOP = 7.6;   // ukuran akuarium

  /* ---------- matriks ---------- */
  function mul(a, b) { var o = new Float32Array(16), c, r; for (c = 0; c < 4; c++) for (r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; }
  function persp(f, as, n, fa) { var t = 1 / Math.tan(f / 2), o = new Float32Array(16); o[0] = t / as; o[5] = t; o[10] = (fa + n) / (n - fa); o[11] = -1; o[14] = 2 * fa * n / (n - fa); return o; }
  function ortho(s, n, f) { var o = new Float32Array(16); o[0] = 1 / s; o[5] = 1 / s; o[10] = -2 / (f - n); o[14] = -(f + n) / (f - n); o[15] = 1; return o; }
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function look(e, t, roll) {
    var z = norm([e[0] - t[0], e[1] - t[1], e[2] - t[2]]), x = norm(cross([Math.sin(roll || 0), Math.cos(roll || 0), 0], z)), y = cross(z, x);
    return { m: new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -(x[0] * e[0] + x[1] * e[1] + x[2] * e[2]), -(y[0] * e[0] + y[1] * e[1] + y[2] * e[2]), -(z[0] * e[0] + z[1] * e[1] + z[2] * e[2]), 1]), x: x, y: y, z: z };
  }
  function G(P, x, y, z, ry, rx, rz, s) {   // kelompok: putar Y lalu X lalu Z
    var cy = Math.cos(ry || 0), sy = Math.sin(ry || 0), cx = Math.cos(rx || 0), sx = Math.sin(rx || 0), cz = Math.cos(rz || 0), sz = Math.sin(rz || 0); s = s == null ? 1 : s;
    var m = new Float32Array([(cy * cz + sy * sx * sz) * s, cx * sz * s, (-sy * cz + cy * sx * sz) * s, 0, (-cy * sz + sy * sx * cz) * s, cx * cz * s, (sy * sz + cy * sx * cz) * s, 0, sy * cx * s, -sx * s, cy * cx * s, 0, x, y, z, 1]);
    return P ? mul(P, m) : m;
  }
  var CC = {};
  function col(h) { return CC[h] || (CC[h] = [1, 3, 5].map(function (i) { return Math.pow(parseInt(h.substr(i, 2), 16) / 255, 2.2); })); }

  /* ---------- daftar balok ---------- */
  function List(n) { this.a = new Float32Array(n * 20); this.n = 0; this.max = n; this.root = null; this.over = 0; }
  List.prototype.box = function (P, x, y, z, w, h, d, c, e, ry, rx, rz) {
    if (this.n >= this.max) { this.over++; return; } if (!(w > 0 && h > 0 && d > 0)) return;
    var m = (ry || rx || rz) ? G(P, x, y, z, ry, rx, rz) : null, o = this.n++ * 20, a = this.a, k = col(c);
    if (this.root) { m = m || new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); m = mul(this.root, P && !(ry || rx || rz) ? mul(P, m) : m); }
    if (!m) { if (P) { m = mul(P, new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1])); } else { a[o] = w; a[o + 1] = a[o + 2] = a[o + 3] = a[o + 4] = 0; a[o + 5] = h; a[o + 6] = a[o + 7] = a[o + 8] = a[o + 9] = 0; a[o + 10] = d; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1; } }
    if (m) { for (var i = 0; i < 4; i++) { a[o + i] = m[i] * w; a[o + 4 + i] = m[4 + i] * h; a[o + 8 + i] = m[8 + i] * d; a[o + 12 + i] = m[12 + i]; } }
    a[o + 16] = k[0]; a[o + 17] = k[1]; a[o + 18] = k[2]; a[o + 19] = e || 0;
  };

  /* ---------- shader ---------- */
  var H = '#version 300 es\nprecision highp float;precision highp sampler2DShadow;\n';
  var BVS = H + 'layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in mat4 m;layout(location=6) in vec4 c;uniform mat4 uVP,uSM;out vec3 wp,vn,lp,sc,ln;out vec4 vc,sp;' +
    'void main(){vec4 w=m*vec4(p,1.);wp=w.xyz;vn=mat3(m)*n;ln=n;lp=p;sc=vec3(length(m[0].xyz),length(m[1].xyz),length(m[2].xyz));vc=c;sp=uSM*w;gl_Position=uVP*w;}';
  var CAU = 'float cau(vec2 p,float t){p+=sin(p.yx*1.3+t*.9)*.7;p+=sin(p.yx*2.1-t*1.1)*.4;p+=sin(p.yx*3.3+t*.7)*.22;float v=abs(sin(p.x*1.6)+cos(p.y*1.6))*.5;return pow(1.-v,7.);}';
  var BFS = H + 'in vec3 wp,vn,lp,sc,ln;in vec4 vc,sp;out vec4 o;uniform vec3 uEye,uSun,uSunC,uSkyA,uGndA,uFog,uWat,uPL,uPC;uniform float uT,uLv,uLamp,uEdge,uFogD,uGlass,uShad;uniform sampler2DShadow uS;' + CAU +
    'void main(){vec3 n=normalize(vn),v=normalize(uEye-wp);vec3 q=sp.xyz*.5+.5;float s=1.,nl=max(dot(n,uSun),0.);' +
    'if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){s=0.;float b=q.z-.0012-.002*(1.-nl);if(nl>0.){for(int i=0;i<4;i++)s+=texture(uS,vec3(q.xy+(vec2(float(i&1),float(i>>1))*2.-1.)*uShad*.8,b));s*=.25;}}' +
    'vec3 d=(.5-abs(lp))*sc+abs(ln)*9.;float ms=min(sc.x,min(sc.y,sc.z)),e=1.-smoothstep(0.,min(.07,ms*.16),min(d.x,min(d.y,d.z)));' +
    'if(uGlass>.5){float f=pow(max(1.-abs(dot(n,v)),0.),3.);float st=smoothstep(.86,1.,sin((wp.x+wp.y*.8+uT*.0)*.9+1.2))*.12;vec3 g=vc.rgb*(.5+e*1.6)+uSunC*.12*st*4.;float a=clamp(.05+f*.35+e*.5+st*.6,0.,.9)*vc.a;o=vec4(g*a,a);return;}' +
    'vec3 amb=mix(uGndA,uSkyA,n.y*.5+.5);amb*=mix(.62,1.,smoothstep(0.,.9,wp.y+step(.5,n.y)));vec3 l=amb+uSunC*nl*s;' +
    'vec3 pd=uPL-wp;float pl=dot(pd,pd);l+=uPC*(max(dot(n,normalize(pd)),0.)*.8+.2)/(1.+pl*.12);' +
    'vec3 base=vc.rgb;float dp=0.;bool w=abs(wp.x)<7.02&&abs(wp.z)<2.72&&wp.y>1.&&wp.y<uLv;' +
    'if(abs(wp.x)<7.&&abs(wp.z)<2.7&&wp.y>1.){l+=vec3(1.,.97,.86)*uLamp*(.3+max(n.y,0.)*.4+max(n.z,0.)*.25);}' +
    'if(w){dp=uLv-wp.y;float k=cau(wp.xz*.9+vec2(wp.y*.5,wp.y*.2),uT);l=l*vec3(.62,.9,1.02)+vec3(.75,1.,1.)*k*(.3+uLamp*1.)*(.3+max(n.y,0.));}' +
    'vec3 c=base*l*(1.+e*uEdge)+base*vc.a*2.6;c+=pow(1.-max(dot(n,v),0.),4.)*uSkyA*.18*(w?0.:1.);' +
    'if(w){float f=clamp((2.7-wp.z)*.035+dp*.012,0.,.34);c=mix(c,uWat*(.22+.5*uLamp+.12*length(uSunC)),f*(1.-min(vc.a,.8)));}' +
    'float fd=length(uEye-wp);c=mix(c,uFog,(1.-exp(-pow(fd*uFogD,2.)))*(1.-min(vc.a,1.)*.5));o=vec4(c,1.);}';
  var SVS = H + 'layout(location=0) in vec3 p;layout(location=2) in mat4 m;uniform mat4 uVP;void main(){gl_Position=uVP*m*vec4(p,1.);}', SFS = H + 'void main(){}';
  var KVS = H + 'out vec2 u;void main(){vec2 p=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*4.-1.;u=p;gl_Position=vec4(p,1.,1.);}';
  var KFS = H + 'in vec2 u;out vec4 o;uniform vec3 uX,uY,uZ,uTop,uHor,uLow,uSun,uSunC;uniform vec2 uF,uO;uniform float uStar,uT;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}' +
    'void main(){vec3 d=normalize(uX*(u.x-uO.x)*uF.x+uY*(u.y-uO.y)*uF.y-uZ);vec3 c=d.y>0.?mix(uHor,uTop,pow(min(d.y*1.5,1.),.7)):mix(uHor,uLow,min(-d.y*5.,1.));float s=max(dot(d,uSun),0.);c+=uSunC*(pow(s,700.)*3.+pow(s,24.)*.16)*(1.-uStar*.7);' +
    'if(uStar>0.&&d.y>0.){vec2 g=vec2(atan(d.x,-d.z)*40.,d.y*46.),i=floor(g);float r=h(i);if(r>.93){vec2 f=fract(g)-.5;c+=uStar*vec3(.8,.9,1.)*smoothstep(.22,0.,length(f))*(.5+.5*sin(uT*2.+r*900.))*1.6;}}o=vec4(c,1.);}';
  var WVS = H + 'layout(location=0) in vec3 p;layout(location=1) in float k;uniform mat4 uVP;uniform float uT,uLv,uW;out vec3 wp;out float vk;' +
    'float wv(vec2 q){return sin(q.x*1.3+uT*1.9)*.07+sin(q.x*.7-q.y*1.9+uT*1.4)*.06+sin(q.y*2.7+q.x*2.1+uT*2.6)*.03;}void main(){vec3 q=p;q.y=mix(1.02,uLv+wv(p.xz)*uW,p.y);wp=q;vk=k;gl_Position=uVP*vec4(q,1.);}';
  var WFS = H + 'in vec3 wp;in float vk;out vec4 o;uniform vec3 uEye,uWat,uSkyA,uSunC,uSun;uniform float uT,uLv,uW,uLamp;' + CAU +
    'void main(){if(vk<.5){vec2 q=wp.xz;float a=.1*uW;vec3 n=normalize(vec3(-(cos(q.x*1.3+uT*1.9)*1.3*.07+cos(q.x*.7-q.y*1.9+uT*1.4)*.04)*2.5*a*10.,1.,-(cos(q.y*2.7+q.x*2.1+uT*2.6)*.08+cos(q.x*.7-q.y*1.9+uT*1.4)*-.11)*2.5*a*10.));vec3 v=normalize(uEye-wp);float f=pow(max(1.-abs(dot(n,v)),0.),2.5);vec3 c=mix(uWat*(.5+uLamp),uSkyA*1.5+.1,f*.8);c+=vec3(1.)*pow(max(dot(reflect(-v,n),uSun),0.),60.)*2.+cau(q*1.1,uT)*(.15+.5*uLamp);float al=mix(.45,.85,f);o=vec4(c*al,al);}' +
    'else{float d=uLv-wp.y;float b=smoothstep(.16,.02,abs(d-.05));float al=.11+d*.014+b*.5;vec3 c=uWat*(.35+.5*uLamp)+b*vec3(.6,.9,1.)*(.4+uLamp*.5);o=vec4(c*al,al);}}';
  var PVS = H + 'layout(location=0) in vec4 p;layout(location=1) in vec4 c;layout(location=2) in float k;uniform mat4 uVP;uniform float uPx;out vec4 vc;out float vk;void main(){gl_Position=uVP*vec4(p.xyz,1.);gl_PointSize=min(p.w*uPx/gl_Position.w,220.);vc=c;vk=k;}';
  var PFS = H + 'in vec4 vc;in float vk;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(vk<.5){float g=pow(max(1.-r,0.),2.2)+smoothstep(.3,.0,r)*.8;o=vec4(vc.rgb*g*vc.a,0.);}' +
    'else if(vk<1.5){float g=smoothstep(1.,.2,r)*vc.a;o=vec4(vc.rgb*g,g);}else if(vk<2.5){float g=smoothstep(1.,.86,r)*(smoothstep(.45,.95,r)*.8+.12)+smoothstep(.3,.1,length(q-vec2(-.35,-.4)))*.9;o=vec4(vc.rgb*g*vc.a,g*vc.a*.5);}' +
    'else{vec2 a=abs(q);float g=max(0.,1.-r)*(.06/(a.x+.05)+.06/(a.y+.05));o=vec4(vc.rgb*g*vc.a,0.);}}';
  var QVS = H + 'layout(location=0) in vec3 p;layout(location=1) in vec3 u;layout(location=2) in vec4 c;uniform mat4 uVP;out vec3 vu;out vec4 vc;void main(){vu=u;vc=c;gl_Position=uVP*vec4(p,1.);}';
  var QFS = H + 'in vec3 vu;in vec4 vc;out vec4 o;void main(){float g;if(vu.z<.5){float x=abs(vu.x);g=pow(max(1.-x,0.),1.6)*pow(clamp(1.-vu.y,0.,1.),1.1);}else{float r=length(vu.xy);g=smoothstep(1.,.93,r)*smoothstep(.55,.95,r);}o=vec4(vc.rgb*g*vc.a,0.);}';
  var FFS = H + 'in vec2 u;out vec4 o;uniform sampler2D a;uniform vec2 d;uniform int md;void main(){vec2 q=u*.5+.5;if(md==0){vec3 c=texture(a,q).rgb;float l=max(c.r,max(c.g,c.b));o=vec4(min(c*smoothstep(.75,1.5,l),vec3(6.)),1.);}else if(md==2){o=vec4(min(texture(a,q).rgb,vec3(3.)),1.);}else{vec3 s=texture(a,q).rgb*.227;' +
    's+=(texture(a,q+d*1.385).rgb+texture(a,q-d*1.385).rgb)*.316;s+=(texture(a,q+d*3.231).rgb+texture(a,q-d*3.231).rgb)*.0703;o=vec4(s,1.);}}';
  var CFS = H + 'in vec2 u;out vec4 o;uniform sampler2D a,b,g;uniform float uBl,uFl,uFd,uTilt,uSat,uT,uCh;void main(){vec2 q=u*.5+.5;vec3 c=texture(a,q).rgb;if(uCh>.001){vec2 k=u*uCh*.012;c.r=texture(a,q+k).r;c.b=texture(a,q-k).b;}if(uTilt>0.){float t=smoothstep(.5,1.05,abs(u.y))*uTilt;c=mix(c,texture(g,q).rgb,t);}c+=texture(b,q).rgb*uBl;' +
    'c*=1.-.28*dot(u*.75,u*.75);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,uSat);c=pow(clamp(c,0.,1.),vec3(1./2.2));c=mix(c,vec3(1.),uFl);c*=1.-uFd;c+=(fract(sin(dot(q*991.,vec2(12.9,78.2))+uT)*43758.5)-.5)*.012;o=vec4(c,1.);}';

  function Engine(cv) {
    var gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl) return null;
    var HF = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear');
    function prog(v, f) {
      var p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
      var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); } return { p: p, u: u };
    }
    var P = { box: prog(BVS, BFS), sh: prog(SVS, SFS), sky: prog(KVS, KFS), wat: prog(WVS, WFS), pt: prog(PVS, PFS), qd: prog(QVS, QFS), fx: prog(KVS, FFS), cmp: prog(KVS, CFS) };
    var cube = []; [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(function (ax) { [1, -1].forEach(function (s) { [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(function (q) { var p = [0, 0, 0], n = [0, 0, 0]; p[ax[0]] = s / 2; n[ax[0]] = s; p[ax[1]] = q[0] * s / 2; p[ax[2]] = q[1] / 2; cube = cube.concat(p, n); }); }); });
    var cb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, cb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cube), gl.STATIC_DRAW);
    function boxVao(size) {
      var v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, cb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, size * 80, gl.DYNAMIC_DRAW); for (var i = 0; i < 5; i++) { gl.enableVertexAttribArray(2 + i); gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, 80, i * 16); gl.vertexAttribDivisor(2 + i, 1); } return { v: v, b: b };
    }
    var st = new List(9000), dy = new List(5200), gs = new List(240), Vs = boxVao(9000), Vd = boxVao(5200), Vg = boxVao(240);
    function dynVao(stride, at, n) { var v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, n * stride * 4, gl.DYNAMIC_DRAW); at.forEach(function (x, i) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, x[0], gl.FLOAT, false, stride * 4, x[1] * 4); }); return { v: v, b: b }; }
    var PN = 2600, pa = new Float32Array(PN * 9), Vp = dynVao(9, [[4, 0], [4, 4], [1, 8]], PN), QN = 600, qa = new Float32Array(QN * 10), qn = 0, Vq = dynVao(10, [[3, 0], [3, 3], [4, 6]], QN);
    var wd = [], NX = 56, NZ = 20, i, j;   // air: permukaan + sisi depan, kiri, kanan
    for (i = 0; i < NX; i++) for (j = 0; j < NZ; j++) [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]].forEach(function (q) { wd.push(-TX + (i + q[0]) / NX * 2 * TX, 1, -TZ + (j + q[1]) / NZ * 2 * TZ, 0); });
    function side(f, n) { for (var i = 0; i < n; i++) [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]].forEach(function (q) { var p = f((i + q[0]) / n); wd.push(p[0], q[1], p[1], 1); }); }
    side(function (t) { return [-TX + t * 2 * TX, TZ]; }, NX); side(function (t) { return [TX, -TZ + t * 2 * TZ]; }, NZ); side(function (t) { return [-TX, -TZ + t * 2 * TZ]; }, NZ);
    var Vw = dynVao(4, [[3, 0], [1, 3]], wd.length / 4); gl.bindBuffer(gl.ARRAY_BUFFER, Vw.b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(wd), gl.STATIC_DRAW);
    var V0 = gl.createVertexArray();

    var SZ = 2048, sT = gl.createTexture(), sF = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, sT); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SZ, SZ);
    [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
    gl.bindFramebuffer(gl.FRAMEBUFFER, sF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, sT, 0); gl.drawBuffers([gl.NONE]);

    var W = 0, Hh = 0, ms, rt, b1, b2, g1, g2, q = 1, FMT = HF ? gl.RGBA16F : gl.RGBA8, TYP = HF ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
    function target(w, h) { var t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, FMT, w, h, 0, gl.RGBA, TYP, null); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); }); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t: t, f: f, w: w, h: h }; }
    function free(x) { if (x) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); } }
    function resize() {
      var d = Math.min(window.devicePixelRatio || 1, 1.6) * q, w = Math.max(2, Math.round(cv.clientWidth * d)), h = Math.max(2, Math.round(cv.clientHeight * d)); if (w === W && h === Hh) return; W = cv.width = w; Hh = cv.height = h;
      [rt, b1, b2, g1, g2].forEach(free); if (ms) { gl.deleteFramebuffer(ms.f); gl.deleteRenderbuffer(ms.c); gl.deleteRenderbuffer(ms.d); }
      rt = target(w, h); var a = Math.max(2, w >> 2), b = Math.max(2, h >> 2); b1 = target(a, b); b2 = target(a, b); g1 = target(a, b); g2 = target(a, b);
      var n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)); ms = { f: gl.createFramebuffer(), c: gl.createRenderbuffer(), d: gl.createRenderbuffer() };
      gl.bindFramebuffer(gl.FRAMEBUFFER, ms.f); gl.bindRenderbuffer(gl.RENDERBUFFER, ms.c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, FMT, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, ms.c);
      gl.bindRenderbuffer(gl.RENDERBUFFER, ms.d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, ms.d);
    }
    function set(p, o) { gl.useProgram(p.p); for (var k in o) { var l = p.u[k], v = o[k]; if (!l) continue; if (typeof v === 'number') gl.uniform1f(l, v); else if (v.length === 16) gl.uniformMatrix4fv(l, false, v); else if (v.length === 3) gl.uniform3fv(l, v); else gl.uniform2fv(l, v); } }
    function up(V, L) { gl.bindBuffer(gl.ARRAY_BUFFER, V.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, L.a.subarray(0, L.n * 20)); }
    function draw(V, L) { if (!L.n) return; gl.bindVertexArray(V.v); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, L.n); }
    function tex(p, n, t, u) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u[n], u); }
    function pass(to, src, mode, dx, dy) { gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, to.w, to.h); gl.useProgram(P.fx.p); tex(P.fx, 'a', src.t, 0); gl.uniform1i(P.fx.u.md, mode); gl.uniform2f(P.fx.u.d, dx / to.w, dy / to.h); gl.drawArrays(gl.TRIANGLES, 0, 3); }

    var stDirty = true;
    return {
      st: st, dy: dy, gs: gs, gl: gl, TX: TX, TZ: TZ, TY: TY, TOP: TOP,
      touch: function () { stDirty = true; }, quality: function (v) { if (v) q = v; return q; }, aspect: function () { return cv.clientWidth / Math.max(1, cv.clientHeight); },
      quad: function (a, b, c, d, u, cl, al) { if (qn + 6 > QN) return; [a, b, c, a, c, d].forEach(function (p, i) { var o = qn++ * 10, w = u[[0, 1, 2, 0, 2, 3][i]]; qa[o] = p[0]; qa[o + 1] = p[1]; qa[o + 2] = p[2]; qa[o + 3] = w[0]; qa[o + 4] = w[1]; qa[o + 5] = w[2]; qa[o + 6] = cl[0]; qa[o + 7] = cl[1]; qa[o + 8] = cl[2]; qa[o + 9] = al; }); },
      render: function (E, cam, ps) {   // E: suasana, cam: {e, t, f, r}, ps: partikel
        resize(); var as = W / Hh, f = cam.f * Math.PI / 180, V = look(cam.e, cam.t, cam.r), pj = persp(f, as, .1, 320), ox = cam.ox || 0, oy = cam.oy || 0, VP, sun = norm(E.sun), L = look([sun[0] * 40, sun[1] * 40 + 2, sun[2] * 40], [0, 2, 0]), SM = mul(ortho(E.shR || 19, 1, 90), L.m); pj[8] = -ox; pj[9] = -oy; VP = mul(pj, V.m);
        if (stDirty) { up(Vs, st); stDirty = false; } up(Vd, dy); up(Vg, gs);
        gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE);
        gl.bindFramebuffer(gl.FRAMEBUFFER, sF); gl.viewport(0, 0, SZ, SZ); gl.clear(gl.DEPTH_BUFFER_BIT); set(P.sh, { uVP: SM }); draw(Vs, st); draw(Vd, dy);
        gl.bindFramebuffer(gl.FRAMEBUFFER, ms.f); gl.viewport(0, 0, W, Hh); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.CULL_FACE);
        function sky() { gl.disable(gl.CULL_FACE); gl.depthFunc(gl.LEQUAL); gl.bindVertexArray(V0); set(P.sky, { uX: V.x, uY: V.y, uZ: V.z, uF: [Math.tan(f / 2) * as, Math.tan(f / 2)], uO: [ox, oy], uTop: E.top, uHor: E.hor, uLow: E.low, uSun: sun, uSunC: E.sunC, uStar: E.star, uT: E.t }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS); }
        gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
        set(P.box, { uVP: VP, uSM: SM, uEye: cam.e, uSun: sun, uSunC: E.sunC, uSkyA: E.skyA, uGndA: E.gndA, uFog: E.hor, uWat: E.wat, uPL: E.pl, uPC: E.pc, uT: E.t, uLv: E.lv, uLamp: E.lamp, uEdge: E.edge, uFogD: E.fogD, uGlass: 0, uShad: (E.soft || 1) / SZ }); tex(P.box, 'uS', sT, 0);
        draw(Vd, dy); draw(Vs, st); sky();
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE);
        if (E.lv > 1.05) { set(P.wat, { uVP: VP, uEye: cam.e, uWat: E.wat, uSkyA: E.skyA, uSunC: E.sunC, uSun: sun, uT: E.t, uLv: E.lv, uW: E.wave, uLamp: E.lamp }); gl.bindVertexArray(Vw.v); gl.drawArrays(gl.TRIANGLES, 0, wd.length / 4); }
        set(P.box, { uGlass: 1 }); draw(Vg, gs);
        if (qn) { gl.bindBuffer(gl.ARRAY_BUFFER, Vq.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, qa.subarray(0, qn * 10)); set(P.qd, { uVP: VP }); gl.bindVertexArray(Vq.v); gl.drawArrays(gl.TRIANGLES, 0, qn); qn = 0; }
        var n = Math.min(ps.length, PN); if (n) { for (var i = 0; i < n; i++) { var a = ps[i], o = i * 9, k = a.a * Math.min(1, a.l / (a.fo || .5)); pa[o] = a.x; pa[o + 1] = a.y; pa[o + 2] = a.z; pa[o + 3] = a.s; pa[o + 4] = a.c[0]; pa[o + 5] = a.c[1]; pa[o + 6] = a.c[2]; pa[o + 7] = k; pa[o + 8] = a.k; } gl.bindBuffer(gl.ARRAY_BUFFER, Vp.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pa.subarray(0, n * 9)); set(P.pt, { uVP: VP, uPx: Hh / Math.tan(f / 2) }); gl.bindVertexArray(Vp.v); gl.drawArrays(gl.POINTS, 0, n); }
        gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.depthMask(true);
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, rt.f); gl.blitFramebuffer(0, 0, W, Hh, 0, 0, W, Hh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
        gl.bindVertexArray(V0); pass(b1, rt, 0, 0, 0); for (var r = 1; r <= 3; r++) { pass(b2, b1, 1, r, 0); pass(b1, b2, 1, 0, r); }
        if (E.tilt) { pass(g1, rt, 2, 0, 0); pass(g2, g1, 1, 1, 0); pass(g1, g2, 1, 0, 1); }
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, Hh); set(P.cmp, { uBl: E.bloom, uFl: E.flash, uFd: E.fade, uTilt: E.tilt, uSat: E.sat, uT: E.t % 10, uCh: E.ch }); tex(P.cmp, 'a', rt.t, 0); tex(P.cmp, 'b', b1.t, 1); tex(P.cmp, 'g', E.tilt ? g1.t : rt.t, 2); gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }
  window.DB3D = { Engine: Engine, G: G, col: col, mul: mul };
})();
