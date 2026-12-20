// Časticové efekty: prach v slnku, dym spod kolies pri šmyku, sprej z fontán.
// Jeden systém = THREE.Points s vlastným shaderom (veľkosť, priehľadnosť a farba pre každú časticu).
import * as THREE from 'three';

const VS = `attribute float aSize; attribute float aAlpha; attribute vec3 aCol;
varying float vA; varying vec3 vC;
uniform float uScale;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = min(aSize * uScale / max(-mv.z, 0.5), 260.0);
  gl_Position = projectionMatrix * mv; vA = aAlpha; vC = aCol;
}`;
const FS = `varying float vA; varying vec3 vC;
void main(){
  vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0;
  float a = vA * (1.0 - smoothstep(0.25, 1.0, r));
  if (a < 0.004) discard;
  gl_FragColor = vec4(vC, a);
}`;

class Pool {
  constructor(scene, max, additive) {
    this.max = max; this.n = 0;
    this.p = new Float32Array(max * 3); this.v = new Float32Array(max * 3);
    this.life = new Float32Array(max); this.ttl = new Float32Array(max);
    this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.a0 = new Float32Array(max);
    this.grav = new Float32Array(max); this.drag = new Float32Array(max);
    this.size = new Float32Array(max); this.alpha = new Float32Array(max); this.col = new Float32Array(max * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aCol', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    g.setDrawRange(0, 0);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS, uniforms: { uScale: { value: 400 } },
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.pts = new THREE.Points(g, this.mat);
    this.pts.frustumCulled = false; this.pts.renderOrder = 5;
    scene.add(this.pts);
    this.g = g;
  }
  emit(x, y, z, vx, vy, vz, ttl, s0, s1, a0, r, gg, b, grav = 0, drag = 0) {
    if (this.n >= this.max) return;
    const i = this.n++;
    this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.col.set([r, gg, b], i * 3);
    this.life[i] = 0; this.ttl[i] = ttl; this.s0[i] = s0; this.s1[i] = s1; this.a0[i] = a0; this.grav[i] = grav; this.drag[i] = drag;
  }
  update(dt) {
    let n = this.n;
    for (let i = 0; i < n; i++) {
      this.life[i] += dt;
      if (this.life[i] >= this.ttl[i]) {
        n--;
        if (i !== n) { // presuň poslednú na miesto mŕtvej
          for (const a of [this.p, this.v, this.col]) for (let k = 0; k < 3; k++) a[i * 3 + k] = a[n * 3 + k];
          for (const a of [this.life, this.ttl, this.s0, this.s1, this.a0, this.grav, this.drag]) a[i] = a[n];
          i--;
        }
        continue;
      }
      const t = this.life[i] / this.ttl[i], k = Math.exp(-this.drag[i] * dt);
      this.v[i * 3] *= k; this.v[i * 3 + 2] *= k; this.v[i * 3 + 1] = this.v[i * 3 + 1] * k - this.grav[i] * dt;
      for (let c = 0; c < 3; c++) this.p[i * 3 + c] += this.v[i * 3 + c] * dt;
      this.size[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * t;
      this.alpha[i] = this.a0[i] * Math.min(1, t * 6) * (1 - t);
    }
    this.n = n;
    this.g.setDrawRange(0, n);
    for (const a of ['position', 'aSize', 'aAlpha', 'aCol']) this.g.attributes[a].needsUpdate = true;
  }
}

export class FX {
  constructor(scene) {
    this.smoke = new Pool(scene, 260, false);
    this.glow = new Pool(scene, 700, true);
    this.dust = [];
    this.on = true;
    this.t = 0;
  }
  setScale(px) { this.smoke.mat.uniforms.uScale.value = px; this.glow.mat.uniforms.uScale.value = px; }
  // dym spod zadných kolies pri šmyku alebo ručnej brzde
  tyres(c, dt) {
    if (!this.on || !c || c.speed < 4) return;
    const slip = Math.max(c.slip || 0, c.hb ? c.speed * 0.6 : 0);
    if (slip < 3.5) return;
    const rate = Math.min(60, (slip - 3) * 9) * dt;
    const sh = Math.sin(c.h), ch = Math.cos(c.h);
    for (const sd of [-1, 1]) {
      if (Math.random() > rate) continue;
      const lx = sd * 0.8, lz = -1.4;
      const x = c.x + lx * ch + lz * sh, z = c.z - lx * sh + lz * ch;
      const g = 0.7 + Math.random() * 0.15;
      this.smoke.emit(x, c.y + 0.25, z, (Math.random() - 0.5) * 1.2, 0.6 + Math.random() * 0.7, (Math.random() - 0.5) * 1.2, 1.4 + Math.random(), 0.7, 4.2, 0.2, g, g, g * 1.02, -0.15, 1.2);
    }
  }
  // fontány: kvapky striekajú hore a padajú späť
  fountains(list, cx, cz, dt) {
    if (!this.on) return;
    for (const f of list) {
      if (Math.abs(f.x - cx) > 140 || Math.abs(f.z - cz) > 140) continue;
      const k = Math.min(10, f.area / 8) * dt * 6;
      for (let i = 0; i < k; i++) {
        const a = Math.random() * 6.283, sp = 0.4 + Math.random() * 0.9;
        this.glow.emit(f.x + Math.cos(a) * 0.3, f.y + 0.3, f.z + Math.sin(a) * 0.3, Math.cos(a) * sp, 4.2 + Math.random() * 1.6, Math.sin(a) * sp, 1.3, 0.16, 0.22, 0.55, 0.75, 0.85, 0.95, 9.8, 0.2);
      }
    }
  }
  // prach a peľ, ktorý sa vznáša v slnku okolo kamery (v noci drobné svetielka – svetlušky v zeleni)
  air(cam, sunUp, night, dt) {
    if (!this.on) return;
    this.t += dt;
    const want = 3 * dt * 60;
    for (let i = 0; i < want; i++) {
      if (Math.random() > 0.35) continue;
      const x = cam.x + (Math.random() - 0.5) * 50, z = cam.z + (Math.random() - 0.5) * 50, y = cam.y + (Math.random() - 0.6) * 12;
      if (night > 0.5) {
        if (Math.random() > 0.3) continue;
        this.glow.emit(x, y - 2, z, (Math.random() - 0.5) * 0.6, (Math.random() - 0.3) * 0.3, (Math.random() - 0.5) * 0.6, 3 + Math.random() * 3, 0.12, 0.1, 0.9, 1.0, 0.95, 0.45, 0, 0.3);
      } else if (sunUp > 0.05) {
        const b = 0.45 * sunUp;
        this.glow.emit(x, y, z, (Math.random() - 0.5) * 0.4, (Math.random() - 0.4) * 0.15, (Math.random() - 0.5) * 0.4, 5 + Math.random() * 4, 0.07, 0.07, b, 1.0, 0.92, 0.75, 0, 0.1);
      }
    }
  }
  update(dt) { this.smoke.update(dt); this.glow.update(dt); }
}
