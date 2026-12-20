import { getChapter } from "./chapter.mjs";

// One canvas follows the portrait, gallery and section anchors throughout the page.
export function startFlight(canvas, setFailed) {
  const root = document.documentElement;
  const portrait = document.querySelector(".still-image");
  const scene = document.querySelector(".scene");
  const arts = Array.from(document.querySelectorAll(".art"));
  const sections = Array.from(
    document.querySelectorAll("#home, main > section"),
  );
  const navigation = document.querySelectorAll("nav a");
  const phase = document.getElementById("phase");
  const plates = new Map();
  const clamp = (z) => Math.max(0, Math.min(1, z));
  const events = new AbortController();
  const { signal } = events;
  let time = 0,
    frame = 0,
    lost = false,
    draw,
    free,
    last = 0,
    x = 0,
    y = 0,
    u = 0,
    v = 0,
    speed = 0,
    prev = scrollY;
  let chapter = 0,
    focusX = 0.73,
    focusY = 0.5,
    span = 0.45,
    route = 0;
  let dirty = true;
  function init() {
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) {
      initSoftware();
      return;
    }
    const program = gl.createProgram();
    function shader(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(
        s,
        "#version 300 es\nprecision highp float;\nprecision highp int;\n" + src,
      );
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(program, s);
      gl.deleteShader(s);
    }
    shader(
      gl.VERTEX_SHADER,
      `
 uniform vec4 motion,view,scene,rect;
 uniform vec2 tilt;
 uniform sampler2D photo;
 uniform int plane;
 out vec3 light;
 out vec2 tex;
 float hash(float p){vec3 q=fract(vec3(p)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 const float TAU=6.2831853;
 void main(){
 float id=float(gl_VertexID),t=motion.x,z=motion.y,travel=motion.z,velocity=motion.w;
 vec2 pointer=scene.xy;
 if(plane==1){
 float cell=floor(id/6.),corner=mod(id,6.);
 vec2 offset=vec2(float(corner==1.||corner==4.||corner==5.),float(corner==2.||corner==3.||corner==5.));
 tex=(vec2(mod(cell,36.),floor(cell/36.))+offset)/36.;
 vec3 q=vec3(tex*2.-1.,0.);
 q.z=.20*cos(q.x*2.+tilt.x*3.)*tilt.x+.06*sin(4.*q.x+t)*velocity;
 q.xz=rot(tilt.x*.55+tilt.y*.12)*q.xz;
 q.yz=rot(-tilt.x*.22)*q.yz;
 float w=1.-q.z*.4;
 gl_Position=vec4(rect.xy*w+vec2(q.x,-q.y)*rect.zw,0.,w);
 light=vec3(1.+q.z*.48);gl_PointSize=1.;return;
 }
 float n=scene.z,a=hash(id+1.),b=hash(id+873.),c=hash(id+39.);
 tex=(vec2(mod(id,n),floor(id/n))+.5)/n;
 vec2 xy=(tex-.5)*vec2(2.,-2.);
 float lum=dot(textureLod(photo,tex,0.).rgb,vec3(.299,.587,.114));
 float r=length(xy),phi=TAU*a;
 vec3 acid=vec3(.61,1.,.025),ice=vec3(.93,.97,.89);
 vec3 p=vec3(xy,.2*lum+.14*(1.-r*r));
 float edge=smoothstep(.53,1.07,r+.09*sin(12.*xy.y+2.*xy.x+t*.4));
 vec2 delta=xy-pointer;
 float repel=.20*(1.-smoothstep(.0,.28,length(delta)));
 p.xy+=normalize(delta+.0001)*repel*b;
 p.x+=edge*edge*(b-.32)*.75;
 p.y+=edge*.088*sin(11.*xy.x+phi+t);
 p.xz=rot(.07*pointer.x+.026*sin(t))*p.xz;
 p.yz=rot(-.06*pointer.y)*p.yz;
 light=mix(ice,acid,smoothstep(.27,.93,xy.x+.16*sin(6.*xy.y)+edge))*(.038+1.55*pow(lum,1.18))*(1.-edge*.94);
 float size=1.44;
 if(c>.935){
 float angle=phi+t*.09;
 float rad=.84+.15*sin(5.*angle+t*.6)+b*b*.55;
 p=vec3(rad*cos(angle),rad*sin(angle),.4*sin(angle*3.+b));
 p.xy=rot(.42)*vec2(p.x*1.34,p.y*.83);
 light=acid*(.1+.9*pow(b,4.));size=.6+2.2*a*a;
 }
 float enter=smoothstep(.045+.17*b,.90+.10*c,z);
 if(z>0.){
 float ring=fract(b+travel*.24+t*.021);
 float angle=phi+ring*3.+t*.12+travel*.65;
 float radius=.21+ring*1.63;
 float pleat=sin(angle*7.+ring*8.+t*.46);
 radius*=1.+.12*pleat+.04*sin(22.*angle);
 vec3 tunnel=vec3(vec2(cos(angle),sin(angle))*radius,ring*1.2-.7);
 tunnel.xy+=vec2(cos(ring*6.+travel),sin(ring*5.+travel))*.24*ring;
 float burst=sin(enter*3.14159);
 p=mix(p,tunnel,enter);
 p.xy*=1.+burst*1.38;p.z+=burst*(c*2.2);
 p.xy=rot(burst*1.18)*p.xy;
 float bands=pow(.5+.5*cos(175.*ring+pleat*2.),8.);
 light=mix(light,mix(acid,ice,a*a)*(.05+bands*.8)*(.26+ring),enter)+burst*acid*.23;
 size=mix(size,.65+ring*1.3,enter);
 }
 if(z>1.){
 float gallery=smoothstep(1.,2.,z);
 p.xy=rot(gallery*1.35)*p.xy;
 p.x*=1.+gallery*.9;
 light*=1.-.78*gallery;
 }
 if(z>2.){
 float k=smoothstep(2.,3.,z);
 float h=(b-.5)*3.8;
 float ang=h*4.+travel*2.+t*.4+floor(5.*a)*1.25664+.12*c;
 vec3 strand=vec3((.53+.13*c)*cos(ang),h,(.53+.13*c)*sin(ang));
 strand.xy=rot(.20)*strand.xy;
 p=mix(p,strand,k);
 light=mix(light,mix(ice,acid,a)*(.15+.8*pow(c,8.))*(.64+.44*sin(ang)),k);
 }
 if(z>3.){
 float k=smoothstep(3.,4.,z);
 float f=phi,theta=TAU*b+3.*phi+t*.28;
 vec3 path=vec3(sin(f)+2.*sin(2.*f),cos(f)-2.*cos(2.*f),-1.3*sin(3.*f))*.25;
 vec3 tangent=normalize(vec3(cos(f)+4.*cos(2.*f),-sin(f)+4.*sin(2.*f),-3.9*cos(3.*f)));
 vec3 normal=normalize(cross(tangent,vec3(0,0,1)));
 vec3 surface=normal*cos(theta)+cross(tangent,normal)*sin(theta);
 vec3 core=path+surface*(.18+.04*cos(18.*theta));
 float orbit=smoothstep(4.,5.,z);
 vec3 globe=vec3(cos(f)*sin(theta),cos(theta),sin(f)*sin(theta));
 core=mix(core,globe*(.8+.06*cos(32.*theta)+.16*sin(6.*f+t)),orbit);
 core.xz=rot(travel*.75+pointer.x*.44+t*.23)*core.xz;
 core.yz=rot(pointer.y*.44+sin(travel)*.55)*core.yz;
 core.xy=rot(z*1.8)*core.xy;
 p=mix(p,core,k);
 float spec=pow(abs(dot(surface,normalize(vec3(.4,.7,.8)))),12.);
 light=mix(light,mix(acid,ice,.5+.5*sin(3.*theta))*(.082+.68*spec+.28*pow(c,16.))*(.8+.63*core.z),k);
 }
 if(z>5.){
 float fold=smoothstep(5.,6.,z);
 vec3 field=vec3(xy.x*2.,.35*sin(xy.x*5.+t+xy.y*2.)+xy.y*.39,xy.y);
 field.xy=rot(.45)*field.xy;
 p=mix(p,field,fold);
 float join=smoothstep(6.,6.88+.12*c,z);
 float part=floor(a*6.);
 vec2 af;
 if(part<2.)af=vec2(-.51+(part-.5)*.70*b+(c-.5)*.16,.56-b*1.12);
 else if(part<3.)af=vec2(-.74+.46*b,-.16+.14*(c-.5));
 else if(part<4.)af=vec2(.17+.16*(c-.5),b*1.12-.56);
 else af=vec2(.10+b*(part<5.?.75:.58),(part<5.?.49:.02)+.14*(c-.5));
 af.x+=af.y*.14;
 p=mix(p,vec3(af,(hash(id+99.)-.5)*.16),join);
 light=mix(light,acid*(.10+.58*c*c),join);
 }
 float perspective=3.7/max(.8,3.9-p.z);
 vec2 projected=p.xy*perspective*view.zw;
 gl_Position=vec4(view.xy+projected,0.,1.);
 gl_PointSize=clamp(scene.w*perspective*(size+velocity*1.2),1.,8.);
 }`,
    );
    shader(
      gl.FRAGMENT_SHADER,
      `
 uniform float pixelStep;in vec3 light;in vec2 tex;uniform sampler2D photo;uniform int plane;out vec4 frag;
 void main(){
 if(plane==1){
  vec2 grid=vec2(864.,576.)/max(1.,floor(1.+pixelStep*16.));
  vec2 uv=pixelStep>.001?(floor(tex*grid)+.5)/grid:tex;
  vec4 color=texture(photo,uv);
  frag=vec4(color.rgb*light,color.a);
 }
 else{float d=length(gl_PointCoord-.5);frag=vec4(light*(1.-smoothstep(.18,.5,d)),1.);}
 }`,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const uni = (name) => gl.getUniformLocation(program, name),
      textures = new Map();
    function bind(img) {
      if (!textures.has(img)) {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          img,
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        textures.set(img, tex);
      } else gl.bindTexture(gl.TEXTURE_2D, textures.get(img));
    }
    bind(portrait);
    const uniforms = Object.fromEntries(
      ["motion", "scene", "view", "plane", "rect", "tilt", "pixelStep"].map(
        (key) => [key, uni(key)],
      ),
    );
    gl.enable(gl.BLEND);
    gl.clearColor(0.018, 0.023, 0.018, 1);
    draw = () => {
      const w = canvas.width,
        h = canvas.height,
        size = span * h,
        n = Math.round(
          Math.min(innerWidth < 760 ? 230 : 390, Math.max(164, size * 0.62)),
        );
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      bind(portrait);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.uniform1i(uniforms.plane, 0);
      gl.uniform4f(uniforms.motion, time, chapter, route, speed);
      gl.uniform4f(uniforms.scene, x, y, n, (2 * size) / n);
      gl.uniform4f(
        uniforms.view,
        2 * focusX - 1,
        1 - 2 * focusY,
        (size * 2) / w,
        (size * 2) / h,
      );
      gl.drawArrays(gl.POINTS, 0, n * n);
      if (chapter < 1.35 || chapter > 2.98) return;
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1i(uniforms.plane, 1);
      arts.forEach((art, i) => {
        const r = art.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        if (!plates.has(art)) {
          const image = art.querySelector("img");
          if (!image.naturalWidth) return;
          plates.set(art, createPlate(image, i));
        }
        const img = plates.get(art);
        bind(img);
        const cy = (r.top + r.height / 2) / innerHeight;
        gl.uniform4f(
          uniforms.rect,
          (r.left * 2 + r.width) / innerWidth - 1,
          1 - 2 * cy,
          r.width / innerWidth,
          r.height / innerHeight,
        );
        gl.uniform1f(
          uniforms.pixelStep,
          i === 0 ? clamp((cy - 0.69) * 2.8) : 0,
        );
        gl.uniform2f(uniforms.tilt, cy * 2 - 1, x);
        gl.drawArrays(gl.TRIANGLES, 0, 36 * 36 * 6);
        if (!art.classList.contains("gpu")) art.classList.add("gpu");
      });
    };
    free = () => {
      textures.forEach((tex) => gl.deleteTexture(tex));
      gl.deleteProgram(program);
    };
  }
  function initSoftware() {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("Canvas unavailable");
    const sample = document.createElement("canvas"),
      n = 128;
    sample.width = sample.height = n;
    const source = sample.getContext("2d");
    source.drawImage(portrait, 0, 0, n, n);
    const pixels = source.getImageData(0, 0, n, n).data;
    const points = [];
    for (let i = 0; i < n * n; i++) {
      const px = (((i % n) + 0.5) * 2) / n - 1,
        py = 1 - ((Math.floor(i / n) + 0.5) * 2) / n;
      if (px * px + py * py > 1) continue;
      const a = Math.random() * Math.PI * 2,
        b = Math.random() * Math.PI * 2;
      const l =
        (pixels[i * 4] * 0.3 +
          pixels[i * 4 + 1] * 0.59 +
          pixels[i * 4 + 2] * 0.11) /
        255;
      points.push([
        px,
        py,
        l,
        Math.random(),
        0.26 * (Math.sin(a) + 2 * Math.sin(2 * a)) + 0.16 * Math.cos(b),
        0.26 * (Math.cos(a) - 2 * Math.cos(2 * a)) + 0.16 * Math.sin(b),
        -0.34 * Math.sin(3 * a) + 0.13 * Math.cos(b + a),
      ]);
    }
    draw = () => {
      const w = canvas.width,
        h = canvas.height,
        s = span * h,
        progress = clamp(chapter);
      ctx.clearRect(0, 0, w, h);
      const turn =
        progress * Math.PI * 2 +
        Math.max(0, route - 1) * 0.53 +
        0.18 * Math.sin(time * 0.5) * progress;
      const cs = Math.cos(turn),
        sn = Math.sin(turn),
        burst = Math.sin(progress * Math.PI);
      ctx.fillStyle = "#e4efda";
      for (const [px, py, l, j, kx, ky, kz] of points) {
        const m = Math.min(1, Math.max(0, progress + burst * (j - 0.5) * 0.42));
        const dx = px - x,
          dy = py - y,
          f = Math.max(0, 1 - Math.hypot(dx, dy) * 3) * j;
        const a = (px + dx * f) * (1 - m) + kx * m + burst * ky;
        const b = (py + dy * f) * (1 - m) + ky * m - burst * kx;
        const z = kz * m + burst * (j - 0.5);
        const depth = 3.6 / (3.85 + a * sn - z * cs),
          size = (s * depth * 2) / n;
        let X = (a * cs + z * sn) * depth,
          Y = b * depth;
        if (chapter >= 1 && chapter < 3) {
          const angle = px * 18 + route * 2 + py,
            rad = 0.18 + ((py + 1 + route * 0.5) % 2);
          X = Math.cos(angle) * rad;
          Y = Math.sin(angle) * rad;
        } else if (chapter >= 3 && chapter < 4) {
          X = 0.48 * Math.cos(py * 12 + route + Math.floor(j * 4) * 1.57);
          Y = py * 1.5;
        } else if (chapter > 6) {
          const part = Math.floor(j * 6);
          X =
            part < 2
              ? -0.5 + (part - 0.5) * 0.38 * (py + 1) + px * 0.09
              : part === 2
                ? -0.5 + px * 0.26
                : part === 3
                  ? 0.17 + px * 0.1
                  : 0.46 + px * 0.36;
          Y =
            part < 2
              ? -py * 0.6
              : part === 2
                ? -0.14 + py * 0.09
                : part === 3
                  ? py * 0.6
                  : (part === 4 ? 0.5 : 0) + py * 0.085;
        }
        ctx.globalAlpha = Math.min(1, l * (1 - m) + (0.4 + 0.6 * j) * m);
        ctx.fillRect(w * focusX + s * X, h * focusY - s * Y, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = "rgba(189,255,34," + progress + ")";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    };
  }
  function createPlate(img, i) {
    const card = document.createElement("canvas");
    card.width = 864;
    card.height = 576;
    const ctx = card.getContext("2d");
    ctx.fillStyle = [
      "#101210",
      "#301910",
      "#141c35",
      "#25172e",
      "#0b241b",
      "#18201c",
    ][i];
    ctx.fillRect(0, 0, 864, 576);
    ctx.strokeStyle = "#ffffff24";
    ctx.lineWidth = 1.4;
    for (let j = 0; j < 52; j++) {
      ctx.beginPath();
      ctx.ellipse(
        432,
        288,
        170 + j * 9,
        135 + j * 4,
        j * 0.044 + i,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
    const w = i === 0 ? 864 : i === 4 ? 530 : 165,
      h = (w * img.naturalHeight) / img.naturalWidth;
    ctx.drawImage(img, 432 - w / 2, 288 - h / 2, w, h);
    return card;
  }
  function pose() {
    const W = innerWidth,
      H = innerHeight,
      mobile = W < 768;
    const end = Math.max(1, root.scrollHeight - H);
    const tops = sections.map((el) => el.getBoundingClientRect().top + scrollY);
    chapter = getChapter(tops, scrollY, H, end);
    route = scrollY / H;
    const k = clamp(chapter),
      s = k * k * (3 - 2 * k);
    const anchor = scene.getBoundingClientRect();
    const cx = (anchor.left + 0.5 * anchor.width) / W,
      cy = (anchor.top + 0.5 * anchor.height) / H;
    focusX = cx * (1 - s) + (mobile ? 0.52 : 0.731) * s;
    focusY = cy * (1 - s) + (mobile ? 0.36 : 0.51) * s;
    span =
      ((anchor.width * 0.535) / H) * (1 - s) +
      Math.min(0.5, ((mobile ? 0.53 : 0.255) * W) / H) * s;
    if (chapter > 1) {
      const g = clamp(chapter - 1) * clamp(3 - chapter);
      focusX -= g * (mobile ? 0 : 0.23);
      span *= 1 + 0.52 * g;
    }
    if (chapter > 6 && mobile) focusY -= 0.11 * (chapter - 6);
    const progress = clamp(scrollY / end);
    root.style.setProperty("--travel", progress);
    root.style.setProperty("--zoom", k);
    const percent = String(Math.round(progress * 100)).padStart(3, "0") + "%";
    if (phase.textContent !== percent) phase.textContent = percent;
    navigation.forEach((el, i) =>
      el.classList.toggle("current", i + 1 === Math.round(chapter)),
    );
  }
  function animate(now) {
    frame = 0;
    if (lost || document.hidden || !draw) return;
    const dt = Math.min(50, now - last);
    last = now;
    const prevScroll = prev;
    speed += (Math.min(1, Math.abs(scrollY - prev) / 55) - speed) * 0.16;
    prev = scrollY;
    time += dt * 0.001;
    x += (u - x) * 0.09;
    y += (v - y) * 0.09;
    if (dirty || prevScroll !== scrollY) {
      pose();
      dirty = false;
    }
    try {
      draw();
    } catch (e) {
      fail(e);
      return;
    }
    wake();
  }
  function wake() {
    if (!frame && !lost && draw && !document.hidden)
      frame = requestAnimationFrame(animate);
  }
  function resize() {
    const d = Math.min(
      devicePixelRatio,
      innerWidth < 760 ? 1.4 : 1.75,
      2400 / innerWidth,
    );
    canvas.width = Math.round(innerWidth * d);
    canvas.height = Math.round(innerHeight * d);
    dirty = true;
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    root.classList.remove("live");
    root.style.removeProperty("--zoom");
    root.style.removeProperty("--travel");
    navigation.forEach((link) => link.classList.remove("current"));
    arts.forEach((art) => art.classList.remove("gpu"));
    phase.textContent = "000%";
    free?.();
    free = undefined;
    draw = undefined;
  }
  function fail(error) {
    console.error(error);
    lost = true;
    reset();
    setFailed(true);
  }
  function start() {
    try {
      init();
      lost = false;
      setFailed(false);
      resize();
      root.classList.add("live");
      wake();
    } catch (error) {
      fail(error);
    }
  }
  window.addEventListener(
    "pointermove",
    (e) => {
      u = Math.max(
        -1.3,
        Math.min(1.3, (e.clientX - innerWidth * focusX) / (innerHeight * span)),
      );
      v = Math.max(
        -1.3,
        Math.min(
          1.3,
          (innerHeight * focusY - e.clientY) / (innerHeight * span),
        ),
      );
    },
    { passive: true, signal },
  );
  window.addEventListener("resize", resize, { signal });
  document.addEventListener("visibilitychange", wake, { signal });
  canvas.addEventListener(
    "webglcontextlost",
    (e) => {
      e.preventDefault();
      fail("WebGL context lost");
    },
    { signal },
  );
  canvas.addEventListener("webglcontextrestored", start, { signal });
  const observer = new ResizeObserver(() => {
    dirty = true;
  });
  sections.forEach((section) => observer.observe(section));
  observer.observe(scene);
  if (portrait.complete && portrait.naturalWidth) start();
  else if (portrait.complete) fail(new Error("Portrait could not be loaded"));
  else {
    portrait.addEventListener("load", start, { once: true, signal });
    portrait.addEventListener("error", fail, { once: true, signal });
  }
  return () => {
    events.abort();
    observer.disconnect();
    reset();
  };
}
