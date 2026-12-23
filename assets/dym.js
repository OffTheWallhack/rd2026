// Dym na titulke. Dve plátna: za Robertom (.d1) a pred ním (.d2). Počíta ho grafika telefónu v malom rozlíšení,
// hýbe sa stále sám a po ťuknutí sa len zľahka rozvlní. Keď ho nevidno, stojí. Bez WebGL sa nekreslí nič.
(function () {
  var h = document.getElementById("top"); if (!h) return;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches, L = [], on = true, raf = 0, last = 0, T = Math.random() * 40 + 20, W = 0;
  var tap = { t: 9 };
  var VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var FS = "precision highp float;varying vec2 v;uniform float t,a,f;uniform vec4 q;" +
    "float n1(vec2 p){p=fract(p*vec2(.1031,.1030)+.13);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}" +
    "float n(vec2 p){vec2 i=floor(p),g=fract(p);g=g*g*g*(g*(g*6.-15.)+10.);return mix(mix(n1(i),n1(i+vec2(1,0)),g.x),mix(n1(i+vec2(0,1)),n1(i+vec2(1,1)),g.x),g.y);}" +
    "float b(vec2 p){float s=0.,w=.5;for(int i=0;i<5;i++){s+=w*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return s;}" +
    "float den(vec2 p){vec2 w=vec2(b(p*.9+vec2(t*.05,-t*.07)),b(p*.9+vec2(5.2-t*.04,1.3-t*.06)));return b(p*1.15+1.9*(w-.5)+vec2(-t*.055,-t*.045));}" +
    "void main(){vec2 p=vec2(v.x*a,v.y)*2.1+f*11.;" +
    // ťuknutie: krúžok vzduchu, ktorý dym na chvíľu odtlačí a stočí
    "vec2 d=vec2((v.x-q.x)*a,v.y-q.y);float r=length(d)+1e-3,e=q.w*exp(-pow((r-q.z)/.17,2.));p-=d/r*e*.15;p+=vec2(-d.y,d.x)/r*e*.09;" +
    "float m=den(p),l=den(p+vec2(.10,.16));" +
    "float edge=smoothstep(0.,.24,v.x)*smoothstep(1.,.76,v.x),up=smoothstep(1.,.18,v.y)*smoothstep(0.,.16,v.y);" +
    "float k=smoothstep(mix(.60,.34,up),.86,m+.10*up);k=k*edge*up;" +
    "float lit=clamp(.46+(m-l)*3.4,0.,1.);" +
    "float red=smoothstep(.75,.0,v.y)*(.35+.65*smoothstep(.62,.36,b(p*.42+7.+t*.02)));red*=mix(1.,.55,f);" +
    "vec3 c=mix(vec3(.17,.17,.20),vec3(.80,.80,.85),lit);c=mix(c,mix(vec3(.20,.01,.02),vec3(.95,.17,.15),lit),red*.72);" +
    "float o=clamp(k*mix(1.15,.8,f),0.,.88);o+=(n1(gl_FragCoord.xy+fract(t)*61.)-.5)/160.*step(.004,o);gl_FragColor=vec4(c*o,o);}";
  function mk(cv, f) {
    var o = { cv: cv, f: f }, g;
    o.init = function () {
      g = o.g = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "low-power" }); if (!g) return false;
      var pr = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]].forEach(function (s) { var x = g.createShader(s[0]); g.shaderSource(x, s[1]); g.compileShader(x); g.attachShader(pr, x); });
      g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return false; g.useProgram(pr);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); var at = g.getAttribLocation(pr, "p"); g.enableVertexAttribArray(at); g.vertexAttribPointer(at, 2, g.FLOAT, false, 0, 0);
      o.u = {}; ["t", "a", "f", "q"].forEach(function (k) { o.u[k] = g.getUniformLocation(pr, k); }); return true;
    };
    o.size = function () { var w = cv.clientWidth, e = cv.clientHeight, s = Math.min(.62, 460 / (w || 1)); cv.width = Math.max(2, w * s | 0); cv.height = Math.max(2, e * s | 0); o.a = w / (e || 1); };
    o.draw = function () {
      if (g.isContextLost()) return; var q = [0, 0, 0, 0];
      if (tap.t < 2.6) { var b = cv.getBoundingClientRect(); q = [(tap.x - b.left) / b.width, 1 - (tap.y - scrollY - b.top) / b.height, .05 + tap.t * .30, Math.min(1, tap.t * 4) * Math.pow(1 - tap.t / 2.6, 2)]; }
      g.viewport(0, 0, cv.width, cv.height); g.uniform1f(o.u.t, T); g.uniform1f(o.u.a, o.a); g.uniform1f(o.u.f, f); g.uniform4f(o.u.q, q[0], q[1], q[2], q[3]); g.drawArrays(g.TRIANGLES, 0, 3);
    };
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); });
    cv.addEventListener("webglcontextrestored", function () { o.init(); o.draw(); });
    return o.init() ? o : null;
  }
  h.querySelectorAll("canvas.dym").forEach(function (c, i) { var o = mk(c, i); if (o) L.push(o); }); if (!L.length) return;
  function size() { if (innerWidth === W) return; W = innerWidth; L.forEach(function (o) { o.size(); o.draw(); }); }
  function step(now) { raf = requestAnimationFrame(step); var dt = now - last; if (dt < 30) return; last = now; dt = Math.min(.05, dt / 1000); T += dt; tap.t += dt; L.forEach(function (o) { o.draw(); }); }
  function run() { var go = on && !document.hidden && !calm; if (go && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } else if (!go && raf) { cancelAnimationFrame(raf); raf = 0; } }
  size(); addEventListener("resize", size); L.forEach(function (o) { o.cv.classList.add("je"); });
  h.addEventListener("click", function (e) { if (!e.target.closest("a")) tap = { t: 0, x: e.clientX, y: e.clientY + scrollY }; });
  document.addEventListener("visibilitychange", run);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; h.classList.toggle("off", !on); run(); }).observe(h);
  run();
})();
