"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { DecalGeometry } from "three/examples/jsm/geometries/DecalGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { MeshoptDecoder } from "meshoptimizer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { getLenis } from "@/components/layout/SmoothScroll";
import HeroOverlay from "@/components/home/HeroOverlay";
import Icon from "@/components/ui/Icon";

gsap.registerPlugin(ScrollTrigger);

const ROTOR_POS: [number, number, number][] = [
  [-1.844, 1.252, 1.137],
  [1.809, 1.253, 1.137],
  [-1.617, 1.604, -1.292],
  [1.604, 1.604, -1.291],
];
const ROTOR_UP: [number, number, number][] = [
  [-0.006, 0.992, -0.128],
  [0.006, 0.992, -0.128],
  [-0.006, 0.992, -0.128],
  [0.006, 0.992, -0.128],
];
const ROTOR_DIR = [1, -1, -1, 1];
const ROTOR_NAMES = ["Object_162", "Object_163", "Object_164", "Object_165"];
const REMOVE_BADGE_NAMES = ["Object_156", "Object_158"];
const ARM_BADGES: [number, number, number, number][] = [
  [-0.338, 0.63, -0.667, 0.235],
  [0.338, 0.63, -0.667, 0.235],
  [-0.362, 1.427, 1.08, 0.19],
  [0.426, 1.427, 1.08, 0.19],
];

const DUST_VERT = `
  attribute float aTile;
  attribute float aOpacity;
  attribute float aRot;
  attribute float aSpeed;
  uniform float uTime;
  uniform float uSpan;
  varying vec2 vUv;
  varying float vOpacity;
  varying float vFade;
  void main() {
    vec3 c = (instanceMatrix * vec4(0., 0., 0., 1.)).xyz;
    float s = length(instanceMatrix[0].xyz);
    c.x = mod(c.x + uTime * aSpeed + uSpan, 2. * uSpan) - uSpan;
    vec4 mv = modelViewMatrix * vec4(c, 1.);
    float cr = cos(aRot), sr = sin(aRot);
    vec2 p = mat2(cr, -sr, sr, cr) * position.xy;
    mv.xy += p * s * vec2(1.6, 1.);
    gl_Position = projectionMatrix * mv;
    vec2 tile = vec2(mod(aTile, 2.), floor(aTile / 2.));
    vUv = (uv + tile) * .5;
    vOpacity = aOpacity;
    vFade = smoothstep(1.5, 4., -mv.z) * (1. - smoothstep(.85, 1., abs(c.x) / uSpan));
  }
`;

const CLOUD_FRAG = `
  uniform float uTime;
  uniform float uSeed;
  uniform float uDensity;
  uniform float uLift;
  uniform float uSpeed;
  varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)) + uSeed) * 43758.5453); }
  float n(vec2 p){
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3. - 2. * f);
    return mix(mix(h(i), h(i + vec2(1., 0.)), u.x), mix(h(i + vec2(0., 1.)), h(i + vec2(1., 1.)), u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0., a = .5;
    mat2 r = mat2(.8, -.6, .6, .8);
    for (int i = 0; i < 4; i++) {
      v += a * n(p);
      p = r * p * 2.02;
      a *= .5;
    }
    return v;
  }
  void main(){
    vec2 p = vUv * vec2(5.5, 2.2) + vec2(uTime * uSpeed, 0.);
    float deck = smoothstep(.05, .55, vUv.y + (fbm(p * .7) - .5) * .5);
    if (deck < .01) discard;
    vec2 w = vec2(fbm(p + vec2(1.7, 9.2) + uTime * .02), fbm(p + vec2(8.3, 2.8) - uTime * .015));
    vec2 q = p + 1.6 * w;
    float lo = .42 - uDensity * .12;
    float d = smoothstep(lo, .78, fbm(q)) * deck;
    if (d < .003) discard;
    float lit = smoothstep(lo, .78, fbm(q + vec2(-.07, .07))) * deck;
    float shade = clamp(.55 + (d - lit) * 2.6, 0., 1.);
    vec3 col = mix(vec3(.95, .93, 1.), vec3(.27, .21, .58), shade);
    col += vec3(.02, .55, .78) * smoothstep(.25, .0, d) * .35;
    float edge = smoothstep(0., .14, vUv.x) * smoothstep(1., .86, vUv.x) * smoothstep(0., .3, vUv.y) * smoothstep(1., .9, vUv.y);
    gl_FragColor = vec4(col, d * .92 * edge * (1. - uLift * .4));
  }
`;

async function createMarkTexture(): Promise<THREE.CanvasTexture> {
  const svgText = await (await fetch("/media/brand/mark.svg")).text();
  const img = new Image();
  const blobUrl = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml" }));
  img.src = blobUrl;
  await img.decode();
  URL.revokeObjectURL(blobUrl);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const s = 460 / 452;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 256 - 179 * s, 256 - 226 * s, 358 * s, 452 * s);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

async function attachArmBadges(root: THREE.Object3D): Promise<THREE.Object3D[]> {
  const toRemove: THREE.Object3D[] = [];
  root.traverse((obj) => {
    if (REMOVE_BADGE_NAMES.includes(obj.name)) toRemove.push(obj);
  });
  toRemove.forEach((o) => o.parent?.remove(o));

  const svgText = await (await fetch("/media/brand/mark.svg")).text();
  const parsed = new SVGLoader().parse(svgText);
  const proto = new THREE.Group();
  parsed.paths.forEach((p) => {
    const geo = new THREE.ExtrudeGeometry(SVGLoader.createShapes(p), {
      depth: 18,
      bevelEnabled: true,
      bevelThickness: 5,
      bevelSize: 3,
      bevelSegments: 3,
      curveSegments: 10,
    });
    geo.translate(-419, -476, 0);
    geo.scale(1, -1, 1);
    const col = p.color.clone();
    const mat = new THREE.MeshPhysicalMaterial({
      color: col,
      metalness: 0.35,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      emissive: col,
      emissiveIntensity: 0.55,
      side: THREE.DoubleSide,
    });
    proto.add(new THREE.Mesh(geo, mat));
  });

  const badges: THREE.Object3D[] = [];
  for (const [x, y, z, size] of ARM_BADGES) {
    const clone = proto.clone();
    clone.scale.setScalar(size / 452);
    clone.position.set(x, y, z);
    clone.rotation.y = Math.sign(x) * (Math.PI / 2);
    root.add(clone);
    badges.push(clone);
  }
  return badges;
}

async function attachTopDecal(root: THREE.Object3D): Promise<THREE.Mesh | null> {
  const tex = await createMarkTexture();
  let bodyMesh: THREE.Mesh | null = null;
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh && obj.name === "Object_150") {
      bodyMesh = obj as THREE.Mesh;
    }
  });
  if (!bodyMesh) return null;
  const target = bodyMesh as THREE.Mesh;
  root.updateMatrixWorld(true);
  const hit = new THREE.Raycaster(new THREE.Vector3(0, 6, 0.15), new THREE.Vector3(0, -1, 0)).intersectObject(
    target,
    false
  )[0];
  if (!hit?.face) return null;

  const normal = hit.face.normal.clone().transformDirection(target.matrixWorld);
  const dummy = new THREE.Object3D();
  dummy.position.copy(hit.point);
  dummy.up.set(0, 0, -1);
  dummy.lookAt(hit.point.clone().add(normal));

  const geo = new DecalGeometry(target, hit.point, dummy.rotation, new THREE.Vector3(0.78, 0.78, 0.6));
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    roughness: 0.35,
    metalness: 0.1,
    emissive: 0x6a5cff,
    emissiveMap: tex,
    emissiveIntensity: 0.35,
  });
  const decal = new THREE.Mesh(geo, mat);
  decal.renderOrder = 2;
  decal.applyMatrix4(new THREE.Matrix4().copy(root.matrixWorld).invert());
  root.add(decal);
  return decal;
}

function mergeStaticMeshes(root: THREE.Object3D, excludeRoots: THREE.Object3D[]) {
  root.updateMatrixWorld(true);
  const excluded = new Set<THREE.Object3D>();
  excludeRoots.forEach((r) => r.traverse((o) => excluded.add(o)));
  const buckets = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[]; src: THREE.Mesh[] }>();
  const invRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || excluded.has(mesh) || Array.isArray(mesh.material)) return;
    const attrs = ["position", "normal", "uv"].filter((k) => Boolean(mesh.geometry.attributes[k]));
    const key = `${mesh.material.uuid}|${attrs.join(",")}`;
    const geo = mesh.geometry.clone();
    for (const k of Object.keys(geo.attributes)) {
      if (!attrs.includes(k)) geo.deleteAttribute(k);
    }
    for (const k of attrs) {
      const attr = geo.getAttribute(k);
      if (!(attr.array instanceof Float32Array) || attr.normalized) {
        const arr = new Float32Array(attr.count * attr.itemSize);
        for (let i = 0; i < attr.count; i++) {
          for (let j = 0; j < attr.itemSize; j++) {
            arr[i * attr.itemSize + j] = attr.getComponent(i, j);
          }
        }
        geo.setAttribute(k, new THREE.BufferAttribute(arr, attr.itemSize));
      }
    }
    geo.morphAttributes = {} as THREE.BufferGeometry["morphAttributes"];
    if (!geo.index) {
      geo.setIndex([...Array(geo.attributes.position.count).keys()]);
    }
    geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(invRoot, mesh.matrixWorld));
    const bucket = buckets.get(key) ?? { mat: mesh.material, geos: [], src: [] };
    bucket.geos.push(geo);
    bucket.src.push(mesh);
    buckets.set(key, bucket);
  });

  for (const { mat, geos, src } of buckets.values()) {
    const merged = geos.length > 1 ? mergeGeometries(geos, false) : geos[0];
    if (merged) {
      src.forEach((m) => m.parent?.remove(m));
      root.add(new THREE.Mesh(merged, mat));
    }
  }
}

class CloudDeck {
  layers: THREE.Mesh[] = [];
  mat = { uniforms: { uLift: { value: 0 } } };
  constructor(scene: THREE.Scene) {
    const configs: [number, number, number, number, number, number, number][] = [
      [-11, 46, 9, 0.86, 1, 0.01, 1.3],
      [-2.2, 20, 3.2, 0.92, 0.45, 0.024, 3.1],
      [-1.4, 22, 3, 0.5, 0.58, 0.03, 5.7],
    ];
    for (const [z, w, h, yFrac, density, speed, seed] of configs) {
      const span = (2.15 * (7.5 - z)) / 7.5;
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uSeed: { value: seed },
          uDensity: { value: density },
          uLift: this.mat.uniforms.uLift,
          uSpeed: { value: speed },
        },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: CLOUD_FRAG,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      mesh.position.set(0, span * yFrac, z);
      mesh.renderOrder = -2;
      scene.add(mesh);
      this.layers.push(mesh);
    }
  }
  update(t: number) {
    this.layers.forEach((l) => {
      (l.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
    });
  }
}

interface DustParticle {
  x: number;
  z: number;
  vx: number;
  vz: number;
  vy: number;
  y: number;
  age: number;
  life: number;
  s: number;
  grow: number;
  a: number;
  on: boolean;
}

class DownwashDust {
  groundY: number;
  count: number;
  mesh: THREE.InstancedMesh;
  mat: THREE.ShaderMaterial;
  p: DustParticle[];
  acc = 0;
  cursor = 0;
  m = new THREE.Matrix4();
  op: Float32Array;

  constructor(parent: THREE.Object3D, tex: THREE.Texture, groundY: number, count = 360) {
    this.groundY = groundY;
    this.count = count;
    this.mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: tex },
        uTime: { value: 0 },
        uSpan: { value: 1e4 },
      },
      vertexShader: DUST_VERT,
      fragmentShader: `
        uniform sampler2D uMap;
        varying vec2 vUv;
        varying float vOpacity;
        varying float vFade;
        void main() {
          vec4 t = texture2D(uMap, vUv);
          float y = fract(vUv.y * 2.);
          vec3 col = mix(vec3(.42, .38, .62), vec3(.88, .86, .97), smoothstep(.2, .9, y) * t.a);
          gl_FragColor = vec4(col, t.a * vOpacity);
        }
      `,
    });
    const geo = new THREE.PlaneGeometry(1, 1);
    this.op = new Float32Array(count);
    const tile = new Float32Array(count);
    const rot = new Float32Array(count);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      tile[i] = (Math.random() * 4) | 0;
      rot[i] = Math.random() * 6.28;
    }
    geo.setAttribute("aTile", new THREE.InstancedBufferAttribute(tile, 1));
    geo.setAttribute("aOpacity", new THREE.InstancedBufferAttribute(this.op, 1));
    geo.setAttribute("aRot", new THREE.InstancedBufferAttribute(rot, 1));
    geo.setAttribute("aSpeed", new THREE.InstancedBufferAttribute(speed, 1));
    this.mesh = new THREE.InstancedMesh(geo, this.mat, count);
    this.mesh.frustumCulled = false;
    this.p = Array.from({ length: count }, () => ({
      x: 0, z: 0, vx: 0, vz: 0, vy: 0, y: 0, age: 0, life: 1, s: 0, grow: 0, a: 0, on: false,
    }));
    for (let i = 0; i < count; i++) {
      this.m.makeScale(0, 0, 0);
      this.mesh.setMatrixAt(i, this.m);
    }
    parent.add(this.mesh);
  }

  update(dt: number, cx: number, cz: number, intensity: number) {
    this.acc += dt * intensity * 190;
    while (this.acc > 1) {
      this.acc -= 1;
      let slot: DustParticle | null = null;
      for (let i = 0; i < this.count; i++) {
        const cand = this.p[(this.cursor + i) % this.count];
        if (!cand.on) {
          slot = cand;
          this.cursor = (this.cursor + i + 1) % this.count;
          break;
        }
      }
      if (!slot) break;
      const ang = Math.random() * Math.PI * 2;
      const spark = Math.random() < 0.35;
      const spd = spark ? 3.5 + 3.5 * Math.random() : 1.6 + 2.6 * Math.random();
      const rad = 0.25 + 0.35 * Math.random();
      Object.assign(slot, {
        x: cx + Math.cos(ang) * rad,
        z: cz + Math.sin(ang) * rad,
        vx: Math.cos(ang) * spd,
        vz: Math.sin(ang) * spd,
        vy: spark ? 0.05 + 0.15 * Math.random() : 0.15 + 0.35 * Math.random(),
        y: 0,
        age: 0,
        life: spark ? 0.6 + 0.6 * Math.random() : 1.4 + 1.4 * Math.random(),
        s: spark ? 0.05 + 0.07 * Math.random() : 0.3 + 0.35 * Math.random(),
        grow: spark ? 0.15 : 1.8 + 1.2 * Math.random(),
        a: spark ? 0.9 : 0.55 + 0.3 * Math.random(),
        on: true,
      });
    }
    let dirty = false;
    this.p.forEach((pt, idx) => {
      if (!pt.on) return;
      dirty = true;
      pt.age += dt;
      const u = pt.age / pt.life;
      if (u >= 1) {
        pt.on = false;
        this.op[idx] = 0;
        this.m.makeScale(0, 0, 0);
        this.mesh.setMatrixAt(idx, this.m);
        return;
      }
      const drag = Math.exp(-2.2 * dt);
      pt.vx *= drag;
      pt.vz *= drag;
      pt.vy *= Math.exp(-1.2 * dt);
      pt.x += pt.vx * dt;
      pt.z += pt.vz * dt;
      pt.y += pt.vy * dt;
      const sz = pt.s + u * pt.grow;
      const depthFade = THREE.MathUtils.clamp(1 + 0.12 * pt.z, 0.35, 1.15);
      this.op[idx] = Math.sin(Math.PI * Math.min(1, 1.1 * u)) * pt.a * depthFade;
      this.m.makeScale(sz, sz, sz).setPosition(pt.x, this.groundY + 0.24 * sz + pt.y, pt.z);
      this.mesh.setMatrixAt(idx, this.m);
    });
    if (dirty) {
      this.mesh.instanceMatrix.needsUpdate = true;
      this.mesh.geometry.getAttribute("aOpacity").needsUpdate = true;
    }
  }
}

class TrailRibbon {
  width: number;
  mesh: THREE.Mesh;
  pos = new Float32Array(540);
  life = new Float32Array(180);
  ring = Array.from({ length: 90 }, () => ({ p: new THREE.Vector3(), age: 0 }));
  head = 0;
  n = 0;
  idle = false;
  side = new THREE.Vector3();
  dir = new THREE.Vector3();
  view = new THREE.Vector3();

  constructor(color: THREE.Color, width: number) {
    this.width = width;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute("aLife", new THREE.BufferAttribute(this.life, 1).setUsage(THREE.DynamicDrawUsage));
    const idx: number[] = [];
    for (let i = 0; i < 89; i++) {
      const k = 2 * i;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    geo.setIndex(idx);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uColor: { value: color }, uOpacity: { value: 1 } },
      vertexShader: `attribute float aLife; varying float vL; void main(){ vL = aLife; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform vec3 uColor; uniform float uOpacity; varying float vL; void main(){ float a = pow(vL, 1.6); gl_FragColor = vec4(mix(uColor, vec3(1.), a * .45) * a, a * uOpacity); }`,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
  }

  update(dt: number, worldPos: THREE.Vector3, cam: THREE.Camera, speed: number) {
    for (let i = 0; i < this.n; i++) this.ring[(this.head + i) % 90].age += dt;
    while (this.n && this.ring[(this.head + this.n - 1) % 90].age > 1.4) this.n--;
    if (speed > 0.05 && (!this.n || this.ring[this.head].p.distanceToSquared(worldPos) > 9e-4)) {
      this.head = (this.head - 1 + 90) % 90;
      this.ring[this.head].p.copy(worldPos);
      this.ring[this.head].age = 0;
      if (this.n < 90) this.n++;
    }
    if (this.n) {
      this.idle = false;
    } else {
      if (this.idle) return;
      this.idle = true;
    }
    const count = this.n;
    for (let i = 0; i < 90; i++) {
      const o = 6 * i;
      if (count < 2 || i >= count) {
        this.life[2 * i] = this.life[2 * i + 1] = 0;
        if (count >= 1) {
          const tail = this.ring[(this.head + count - 1) % 90].p;
          this.pos[o] = this.pos[o + 3] = tail.x;
          this.pos[o + 1] = this.pos[o + 4] = tail.y;
          this.pos[o + 2] = this.pos[o + 5] = tail.z;
        }
        continue;
      }
      const cur = this.ring[(this.head + i) % 90].p;
      const next = this.ring[(this.head + Math.min(i + 1, count - 1)) % 90].p;
      const prev = this.ring[(this.head + Math.max(i - 1, 0)) % 90].p;
      this.dir.subVectors(prev, next).normalize();
      this.view.subVectors(cam.position, cur).normalize();
      this.side.crossVectors(this.dir, this.view).normalize();
      const l = Math.max(0, 1 - this.ring[(this.head + i) % 90].age / 1.4);
      const w = this.width * (0.25 + 0.75 * l);
      this.pos[o] = cur.x + this.side.x * w;
      this.pos[o + 1] = cur.y + this.side.y * w;
      this.pos[o + 2] = cur.z + this.side.z * w;
      this.pos[o + 3] = cur.x - this.side.x * w;
      this.pos[o + 4] = cur.y - this.side.y * w;
      this.pos[o + 5] = cur.z - this.side.z * w;
      this.life[2 * i] = this.life[2 * i + 1] = l;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;
    this.mesh.geometry.attributes.aLife.needsUpdate = true;
  }
}

class WingtipTrails {
  group = new THREE.Group();
  ribbons: TrailRibbon[];
  enabled = true;
  constructor(scene: THREE.Scene) {
    this.ribbons = [
      new TrailRibbon(new THREE.Color("#04c2fd"), 0.035),
      new TrailRibbon(new THREE.Color("#0cdcf6"), 0.035),
      new TrailRibbon(new THREE.Color("#a54eff"), 0.045),
      new TrailRibbon(new THREE.Color("#e146f5"), 0.045),
    ];
    this.ribbons.forEach((r) => this.group.add(r.mesh));
    scene.add(this.group);
  }
  update(dt: number, heads: THREE.Vector3[], cam: THREE.Camera, speed: number) {
    this.group.visible = this.enabled;
    if (this.enabled) {
      this.ribbons.forEach((r, i) => r.update(dt, heads[i], cam, speed));
    }
  }
}

interface RotorRig {
  spinner: THREE.Group;
  disc: THREE.Mesh;
  parts: THREE.Mesh[];
}

class DroneEngine {
  static GROUND = -2.05;
  canvas: HTMLCanvasElement;
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  rig = new THREE.Group();
  flight = new THREE.Group();
  hover = new THREE.Group();
  trick = new THREE.Group();
  holder = new THREE.Group();
  spin = { rps: 0 };
  steer = { v: 1 };
  pointer: { x: number; y: number } | null = null;
  rolling = false;
  loaded = false;
  rotors: RotorRig[] = [];
  clouds: CloudDeck;
  dust: DownwashDust;
  shadow: THREE.Mesh;
  leds: THREE.Sprite[] = [];
  trails: WingtipTrails;
  heads = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  vel = new THREE.Vector3();
  tgt = new THREE.Vector3();
  tmp = new THREE.Vector3();
  halfW = 3;
  halfH = 2;
  clock = new THREE.Clock();
  dpr: number;
  frameAvg = 1 / 60;
  settle = 0;
  cw = 1;
  ch = 1;
  cloudScene = new THREE.Scene();
  cloudRT: THREE.WebGLRenderTarget[];
  quadScene = new THREE.Scene();
  quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  cloudTurn = 0;
  cloudDirty = true;
  dbs = new THREE.Vector2();

  static band() {
    const dpr = window.devicePixelRatio || 1;
    return window.innerWidth < 900
      ? { lo: Math.min(dpr, 1.25), hi: Math.min(dpr, 2) }
      : { lo: Math.min(dpr, 0.6), hi: Math.min(dpr, 1) };
  }

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.dpr = DroneEngine.band().hi;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(this.dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.autoClear = false;
    this.renderer = renderer;
    this.cam.position.set(0, 0.2, 7.5);

    const pmrem = new THREE.PMREMGenerator(renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const dirLight = new THREE.DirectionalLight(0xb9a6ff, 2.4);
    dirLight.position.set(-3, 4, 3);
    const cyanLight = new THREE.PointLight(0x04c2fd, 30, 12);
    cyanLight.position.set(2.5, -1.2, -1.5);
    const pinkLight = new THREE.PointLight(0xe146f5, 18, 10);
    pinkLight.position.set(-2.8, -0.6, 1.2);
    this.scene.add(dirLight, cyanLight, pinkLight, new THREE.AmbientLight(0x6455a4, 0.5));

    this.scene.add(this.rig);
    this.rig.add(this.flight);
    this.flight.add(this.hover);
    this.hover.add(this.trick);
    this.trick.add(this.holder);
    this.hover.rotation.set(0.32, -0.5, 0);

    // Procedural puff atlas for rotor downwash
    const dustCanvas = document.createElement("canvas");
    dustCanvas.width = dustCanvas.height = 512;
    const ctx = dustCanvas.getContext("2d")!;
    let seed = 7;
    const rand = () => (seed = (16807 * seed) % 0x7fffffff) / 0x7fffffff;
    for (let q = 0; q < 4; q++) {
      const ox = (q % 2) * 256;
      const oy = (q >> 1) * 256;
      ctx.save();
      ctx.beginPath();
      ctx.rect(ox, oy, 256, 256);
      ctx.clip();
      const puffs = [
        ...Array.from({ length: 7 }, () => ({ r: 40 + 34 * rand(), a: 0.5 })),
        ...Array.from({ length: 22 }, () => ({ r: 16 + 20 * rand(), a: 0.35 })),
        ...Array.from({ length: 60 }, () => ({ r: 4 + 9 * rand(), a: 0.25 })),
      ];
      for (const pf of puffs) {
        const a = rand() * Math.PI;
        const d = 70 * rand();
        const px = ox + 128 + Math.cos(a) * d * 1.25;
        const py = oy + 143.36 - Math.sin(a) * d * 0.75;
        const g = ctx.createRadialGradient(px, py, 0, px, py, pf.r);
        g.addColorStop(0, `rgba(255,255,255,${pf.a})`);
        g.addColorStop(0.55, `rgba(255,255,255,${0.55 * pf.a})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, pf.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "destination-out";
      const fade = ctx.createLinearGradient(0, oy + 158.72, 0, oy + 204.8);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = fade;
      ctx.fillRect(ox, oy, 256, 256);
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
    }
    const dustTex = new THREE.CanvasTexture(dustCanvas);
    dustTex.colorSpace = THREE.SRGBColorSpace;

    this.clouds = new CloudDeck(this.cloudScene);
    this.cloudRT = [0, 1].map(
      () =>
        new THREE.WebGLRenderTarget(1, 1, {
          depthBuffer: false,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
          generateMipmaps: false,
        })
    );
    for (const rt of this.cloudRT) {
      const quad = new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
          uniforms: { uMap: { value: rt.texture } },
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
          fragmentShader: `uniform sampler2D uMap; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uMap, vUv); }`,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          blending: THREE.CustomBlending,
          blendEquation: THREE.AddEquation,
          blendSrc: THREE.OneFactor,
          blendDst: THREE.OneMinusSrcAlphaFactor,
          blendSrcAlpha: THREE.OneFactor,
          blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
        })
      );
      quad.frustumCulled = false;
      this.quadScene.add(quad);
    }

    this.dust = new DownwashDust(this.rig, dustTex, DroneEngine.GROUND);
    this.trails = new WingtipTrails(this.scene);

    const shCanvas = document.createElement("canvas");
    shCanvas.width = shCanvas.height = 256;
    const sctx = shCanvas.getContext("2d")!;
    const sg = sctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    sg.addColorStop(0, "rgba(6,4,22,1)");
    sg.addColorStop(0.45, "rgba(6,4,22,.55)");
    sg.addColorStop(1, "rgba(6,4,22,0)");
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 256, 256);
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(shCanvas),
        transparent: true,
        depthWrite: false,
        opacity: 0,
      })
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = DroneEngine.GROUND + 0.01;
    this.rig.add(this.shadow);
    this.resize();
  }

  async load() {
    await MeshoptDecoder.ready;
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.loadAsync("/models/neor-drone.glb");
    const model = gltf.scene;

    // Extract & rig 4 spinning rotors + blur discs
    const discCanvas = document.createElement("canvas");
    discCanvas.width = discCanvas.height = 512;
    const dctx = discCanvas.getContext("2d")!;
    for (let b = 0; b < 3; b++) {
      const cg = dctx.createConicGradient((2 * Math.PI * b) / 3, 256, 256);
      cg.addColorStop(0, "rgba(220,226,255,.55)");
      cg.addColorStop(0.2, "rgba(220,226,255,.12)");
      cg.addColorStop(0.333, "rgba(220,226,255,0)");
      cg.addColorStop(1, "rgba(220,226,255,0)");
      dctx.fillStyle = cg;
      dctx.beginPath();
      dctx.arc(256, 256, 252, 0, Math.PI * 2);
      dctx.fill();
    }
    dctx.globalCompositeOperation = "destination-in";
    const rg = dctx.createRadialGradient(256, 256, 20, 256, 256, 256);
    rg.addColorStop(0, "rgba(0,0,0,.2)");
    rg.addColorStop(0.6, "rgba(0,0,0,1)");
    rg.addColorStop(0.97, "rgba(0,0,0,.8)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    dctx.fillStyle = rg;
    dctx.fillRect(0, 0, 512, 512);
    const discTex = new THREE.CanvasTexture(discCanvas);
    discTex.colorSpace = THREE.SRGBColorSpace;

    model.updateMatrixWorld(true);
    const rotors: RotorRig[] = [];
    ROTOR_POS.forEach((pos, idx) => {
      const mount = new THREE.Group();
      mount.position.set(...pos);
      mount.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(...ROTOR_UP[idx]).normalize()
      );
      const spinner = new THREE.Group();
      mount.add(spinner);
      model.add(mount);

      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(0.95, 64),
        new THREE.MeshBasicMaterial({
          map: discTex,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      disc.rotation.x = -Math.PI / 2;
      mount.add(disc);
      rotors.push({ spinner, disc, parts: [] });
    });

    model.updateMatrixWorld(true);
    const bladeMeshes: THREE.Mesh[] = [];
    model.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh && ROTOR_NAMES.includes(obj.name)) {
        bladeMeshes.push(obj as THREE.Mesh);
      }
    });

    const vA = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vC = new THREE.Vector3();
    const inv = new THREE.Matrix4();
    for (const bm of bladeMeshes) {
      const geo = bm.geometry;
      const posAttr = geo.attributes.position;
      const indexArr = geo.index ? geo.index.array : null;
      const mw = bm.matrixWorld;
      const tris = indexArr ? indexArr.length / 3 : posAttr.count / 3;
      const groups: number[][] = ROTOR_POS.map(() => []);
      for (let t = 0; t < tris; t++) {
        const i0 = indexArr ? indexArr[3 * t] : 3 * t;
        const i1 = indexArr ? indexArr[3 * t + 1] : 3 * t + 1;
        const i2 = indexArr ? indexArr[3 * t + 2] : 3 * t + 2;
        vA.fromBufferAttribute(posAttr, i0)
          .add(vB.fromBufferAttribute(posAttr, i1))
          .add(vC.fromBufferAttribute(posAttr, i2))
          .divideScalar(3)
          .applyMatrix4(mw);
        let best = 0;
        let minD = Infinity;
        ROTOR_POS.forEach((rp, rIdx) => {
          const d = (vA.x - rp[0]) ** 2 + (vA.z - rp[2]) ** 2;
          if (d < minD) {
            minD = d;
            best = rIdx;
          }
        });
        groups[best].push(i0, i1, i2);
      }
      groups.forEach((indices, rIdx) => {
        if (!indices.length) return;
        const subGeo = new THREE.BufferGeometry();
        for (const k in geo.attributes) subGeo.setAttribute(k, geo.attributes[k]);
        subGeo.setIndex(indices);
        const mat = (bm.material as THREE.Material).clone();
        mat.transparent = true;
        const subMesh = new THREE.Mesh(subGeo, mat);
        inv.copy(rotors[rIdx].spinner.matrixWorld).invert();
        subMesh.applyMatrix4(inv.clone().multiply(mw));
        rotors[rIdx].spinner.add(subMesh);
        rotors[rIdx].parts.push(subMesh);
      });
      bm.parent?.remove(bm);
    }
    this.rotors = rotors;

    const decal = await attachTopDecal(model);
    const badges = await attachArmBadges(model);
    mergeStaticMeshes(model, [
      ...rotors.map((r) => r.spinner.parent!),
      ...(decal ? [decal] : []),
      ...badges,
    ]);

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    // Glow LEDs on each rotor arm
    const ledCanvas = document.createElement("canvas");
    ledCanvas.width = ledCanvas.height = 128;
    const lctx = ledCanvas.getContext("2d")!;
    const lg = lctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    lg.addColorStop(0, "rgba(255,255,255,1)");
    lg.addColorStop(0.18, "rgba(255,255,255,.75)");
    lg.addColorStop(0.45, "rgba(255,255,255,.18)");
    lg.addColorStop(1, "rgba(255,255,255,0)");
    lctx.fillStyle = lg;
    lctx.fillRect(0, 0, 128, 128);
    const ledTex = new THREE.CanvasTexture(ledCanvas);

    ROTOR_POS.forEach((pos, idx) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: ledTex,
          color: idx < 2 ? 0x04c2fd : 0xa54eff,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sp.position.set(0.92 * pos[0], pos[1] - 0.42, 0.92 * pos[2]);
      sp.scale.setScalar(0.9);
      model.add(sp);
      this.leds.push(sp);
    });

    model.position.sub(center);
    this.holder.add(model);
    this.holder.scale.setScalar(2.95 / Math.max(size.x, size.z));
    model.traverse((obj) => {
      const m = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if ((obj as THREE.Mesh).isMesh && m && "envMapIntensity" in m) {
        m.envMapIntensity = 1.4;
        m.roughness = Math.min(m.roughness ?? 1, 0.55);
      }
    });
    this.loaded = true;
  }

  resize() {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.cw = w;
    this.ch = h;
    this.renderer.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
    this.rig.scale.setScalar(w < 900 ? 0.62 : 1);
    this.halfH = this.cam.position.z * Math.tan(THREE.MathUtils.degToRad(this.cam.fov / 2));
    this.halfW = this.halfH * this.cam.aspect;
    this.renderer.getDrawingBufferSize(this.dbs);
    this.cloudRT.forEach((rt) => rt.setSize(this.dbs.x, this.dbs.y));
    this.cloudDirty = true;
  }

  draw() {
    const layers = this.clouds.layers;
    const slots = this.cloudDirty ? [0, 1] : [this.cloudTurn];
    this.cloudTurn ^= 1;
    this.cloudDirty = false;
    for (const s of slots) {
      layers.forEach((l, i) => {
        l.visible = (i === 0) === (s === 0);
      });
      this.renderer.setRenderTarget(this.cloudRT[s]);
      this.renderer.clear();
      this.renderer.render(this.cloudScene, this.cam);
    }
    this.renderer.setRenderTarget(null);
    this.renderer.clear();
    this.renderer.render(this.quadScene, this.quadCam);
    this.renderer.render(this.scene, this.cam);
  }

  adapt(dt: number) {
    if (dt <= 0 || dt > 0.25) return;
    this.frameAvg += (dt - this.frameAvg) * 0.05;
    if ((this.settle -= dt) > 0) return;
    const { lo, hi } = DroneEngine.band();
    const target =
      this.frameAvg > 1 / 48
        ? Math.max(lo, this.dpr - 0.15)
        : this.frameAvg < 1 / 58
          ? Math.min(hi, this.dpr + 0.1)
          : this.dpr;
    if (Math.abs(target - this.dpr) > 0.01) {
      this.dpr = target;
      this.renderer.setPixelRatio(target);
      this.resize();
      this.settle = 1.2;
    }
  }

  setCloudLift(v: number) {
    this.clouds.mat.uniforms.uLift.value = v;
  }

  frame() {
    const rawDt = this.clock.getDelta();
    const dt = Math.min(rawDt, 1 / 30);
    const t = this.clock.elapsedTime;
    this.adapt(rawDt);

    const { flight, hover, vel, tgt, tmp, steer, spin } = this;
    if (this.pointer && steer.v > 0.01) {
      const maxX = (this.halfW - 1.5) / this.rig.scale.x;
      const maxY = (this.halfH - 0.9) / this.rig.scale.x;
      tgt
        .set(
          THREE.MathUtils.clamp(2 * this.pointer.x * this.halfW, -maxX, maxX),
          THREE.MathUtils.clamp(-2 * this.pointer.y * this.halfH, -0.95, maxY),
          0
        )
        .multiplyScalar(steer.v);
    } else {
      tgt.set(0, 0, 0);
    }

    tmp.copy(tgt).sub(flight.position).multiplyScalar(2.6 * dt);
    vel.add(tmp).multiplyScalar(Math.exp(-2.5 * dt));
    if (vel.length() > 2.4) vel.setLength(2.4);
    flight.position.addScaledVector(vel, dt);

    const spd = vel.length();
    const k1 = 1 - Math.exp(-3 * dt);
    const k2 = 1 - Math.exp(-1.8 * dt);
    const k3 = 1 - Math.exp(-2.4 * dt);

    hover.position.y = 0.06 * Math.sin(1.3 * t);
    hover.rotation.z += (-0.26 * vel.x - hover.rotation.z) * k1;
    hover.rotation.x += (0.32 - 0.12 * vel.y + 0.04 * Math.abs(vel.x) - hover.rotation.x) * k1;
    hover.rotation.y += (-0.5 + THREE.MathUtils.clamp(0.22 * vel.x, -0.7, 0.7) + 0.06 * Math.sin(0.4 * t) - hover.rotation.y) * k2;

    if (!this.rolling && steer.v > 0.5 && this.loaded) {
      spin.rps += (4 + 1.6 * Math.min(spd, 3) - spin.rps) * k3;
    }

    const rpsVis = Math.min(spin.rps, 2.2);
    const bladeAlpha = THREE.MathUtils.clamp(1 - (spin.rps - 1.6) / 2.4, 0.16, 1);
    const discAlpha = THREE.MathUtils.clamp((spin.rps - 1.2) / 3, 0, 0.75);
    this.rotors.forEach((r, i) => {
      r.spinner.rotation.y += ROTOR_DIR[i] * rpsVis * Math.PI * 2 * dt;
      r.parts.forEach((p) => {
        (p.material as THREE.Material).opacity = bladeAlpha;
      });
      (r.disc.material as THREE.MeshBasicMaterial).opacity = discAlpha;
      r.disc.rotation.z += 0.9 * ROTOR_DIR[i] * Math.PI * 2 * dt;
    });

    this.clouds.update(t);
    const altH = flight.position.y + hover.position.y - 0.6 - DroneEngine.GROUND;
    const prox = THREE.MathUtils.clamp((1.25 - altH) / 1, 0, 1);
    this.dust.update(
      dt,
      flight.position.x,
      flight.position.z,
      this.loaded ? prox * THREE.MathUtils.clamp((spin.rps - 1) / 5, 0, 1.3) * Math.max(0.2, steer.v) : 0
    );
    this.shadow.position.x = flight.position.x;
    this.shadow.position.z = flight.position.z;
    this.shadow.scale.setScalar(3.2 - 1.5 * prox);
    (this.shadow.material as THREE.MeshBasicMaterial).opacity = this.loaded
      ? (0.1 + 0.55 * prox) * Math.max(0.25, steer.v)
      : 0;

    const pulse = 0.85 + 0.15 * Math.sin(3.2 * t);
    const ledScale = THREE.MathUtils.clamp(spin.rps / 6, 0.6, 1.6);
    this.leds.forEach((l, i) => {
      l.material.opacity = pulse * (i < 2 ? 1 : 0.9);
      l.scale.setScalar(0.75 * ledScale);
    });
    if (this.leds.length === 4) {
      this.leds.forEach((l, i) => l.getWorldPosition(this.heads[i]));
      this.trails.update(dt, this.heads, this.cam, spd);
    }

    this.draw();
    hover.getWorldPosition(tmp).project(this.cam);
    return {
      dt,
      speed: spd,
      x: (0.5 * tmp.x + 0.5) * this.cw,
      y: (-0.5 * tmp.y + 0.5) * this.ch,
    };
  }

  resume() {
    this.clock.getDelta();
  }

  dispose() {
    this.renderer.dispose();
    const r = this.renderer;
    const c = this.canvas;
    queueMicrotask(() => {
      if (!c.isConnected) r.forceContextLoss();
    });
    this.cloudRT.forEach((rt) => rt.dispose());
    [this.scene, this.cloudScene, this.quadScene].forEach((sc) =>
      sc.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.isMesh) {
          m.geometry.dispose();
          (Array.isArray(m.material) ? m.material : [m.material]).forEach((mt) => mt.dispose());
        }
      })
    );
  }
}

export default function DroneHero({ lang }: { lang: Lang }) {
  const rootRef = useRef<HTMLElement>(null);
  const isAr = lang === "ar";
  const hero = SITE_CONTENT.site.home.hero;

  // Align .dh-lead inside Arabic kashida span
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const wordEl = root.querySelector<HTMLElement>("[data-word]");
    const leadEl = wordEl?.querySelector<HTMLElement>(".dh-lead");
    const innerEl = leadEl?.firstElementChild as HTMLElement | null;
    if (!wordEl || !leadEl || !innerEl) return;

    const align = () => {
      const node = wordEl.firstChild;
      if (!node || node.nodeType !== Node.TEXT_NODE) return;
      const text = node.textContent ?? "";
      const start = text.indexOf("ـ");
      const end = text.lastIndexOf("ـ");
      if (start < 0) return;
      const range = document.createRange();
      range.setStart(node, start);
      range.setEnd(node, end + 1);
      const rRect = range.getBoundingClientRect();
      const wRect = wordEl.getBoundingClientRect();
      const scale = wRect.width / wordEl.offsetWidth || 1;
      leadEl.style.left = `${(rRect.left + rRect.width / 2 - wRect.left) / scale}px`;
      innerEl.style.fontSize = "";
      const ratio = (0.9 * rRect.width) / Math.max(1, innerEl.getBoundingClientRect().width);
      if (ratio < 1) {
        innerEl.style.fontSize = `${(0.12 * ratio).toFixed(4)}em`;
      }
    };

    document.fonts.ready.then(align);
    window.addEventListener("resize", align);
    return () => window.removeEventListener("resize", align);
  }, [lang]);

  // Smooth snap scroll to #about on intentional hero downward scroll
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nextEl = root.nextElementSibling as HTMLElement | null;
    let snapped = false;
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom top",
      onUpdate(self) {
        if (self.progress < 0.04) snapped = false;
        if (snapped || !nextEl || self.direction !== 1 || self.progress < 0.1 || self.progress > 0.6) return;
        snapped = true;
        const lenis = getLenis();
        if (lenis) {
          lenis.scrollTo(nextEl, {
            duration: 1.4,
            easing: (t) => 1 - Math.pow(1 - t, 3),
            lock: true,
          });
        } else {
          nextEl.scrollIntoView({ behavior: "smooth" });
        }
      },
    });
    return () => trigger.kill();
  }, []);

  // Three.js Drone Engine + Pointer HUD + Scroll Departure Timeline
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stick = root.querySelector<HTMLElement>("[data-stick]")!;
    const canvas = root.querySelector<HTMLCanvasElement>("[data-gl]")!;
    const pad = root.querySelector<HTMLElement>("[data-pad]")!;
    const tether = root.querySelector<SVGLineElement>("[data-teth]")!;
    const tGrad = root.querySelector<SVGLinearGradientElement>("[data-tg]")!;
    const frameEl = root.querySelector<HTMLElement>("[data-frame]")!;
    const distEl = root.querySelector<HTMLElement>("[data-dist]")!;
    const hud = { s: 80, r: 45 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let engine: DroneEngine;
    canvas.style.display = "";
    try {
      engine = new DroneEngine(canvas);
    } catch {
      canvas.style.display = "none";
      return;
    }

    let alive = true;
    let ctxLost = false;
    const gsapCtx = gsap.context(() => {}, root);

    let inView = true;
    let pastHero = false;
    let ticking = false;

    const ptr = { sx: 0, sy: 0, on: false };
    const rect = { left: 0, top: 0, width: 1, height: 1 };
    let rectDirty = false;
    const measure = () => {
      rectDirty = false;
      const r = stick.getBoundingClientRect();
      rect.left = r.left;
      rect.top = r.top;
      rect.width = r.width;
      rect.height = r.height;
    };
    const markDirty = () => {
      rectDirty = true;
    };
    measure();

    const tick = () => {
      const f = engine.frame();
      if (engine.steer.v < 0.5 && pad.dataset.on) pad.dataset.on = "";
      if (ptr.on) {
        const d = Math.hypot(ptr.sx - f.x, ptr.sy - f.y);
        const targetS = gsap.utils.clamp(30, 92, 30 + 0.16 * d);
        const ease = 1 - Math.exp(-9 * f.dt);
        hud.s += (targetS - hud.s) * ease;
        hud.r += (gsap.utils.clamp(0, 45, (d - 60) * 0.12) - hud.r) * ease;
        frameEl.style.setProperty("--s", `${hud.s.toFixed(1)}px`);
        frameEl.style.setProperty("--rot", `${hud.r.toFixed(2)}deg`);
        frameEl.dataset.lock = d < 70 ? "1" : "";
        distEl.textContent = `${(d / 38).toFixed(1)} m`;
      }
      if (ptr.on && engine.steer.v > 0.5) {
        const d = Math.hypot(ptr.sx - f.x, ptr.sy - f.y);
        for (const [k, v] of [
          ["x1", f.x],
          ["y1", f.y],
          ["x2", ptr.sx],
          ["y2", ptr.sy],
        ] as [string, number][]) {
          tether.setAttribute(k, String(v));
          tGrad.setAttribute(k, String(v));
        }
        tether.setAttribute("stroke-opacity", String(gsap.utils.clamp(0, 1, (d - 80) / 300)));
      } else {
        tether.setAttribute("stroke-opacity", "0");
      }
    };

    const setRunning = (run: boolean) => {
      if (ctxLost) run = false;
      if (run !== ticking) {
        ticking = run;
        if (run) {
          engine.resume();
          gsap.ticker.add(tick);
        } else {
          gsap.ticker.remove(tick);
        }
      }
    };
    const syncRun = () => setRunning(inView && !pastHero && !document.hidden);

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      canvas.style.opacity = "0";
      ctxLost = true;
      setRunning(false);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    engine
      .load()
      .then(() => {
        if (!alive) return;
        gsapCtx.add(() => {
          gsap.from(engine.holder.position, { y: -2.2, duration: 2.4, ease: "expo.out" });
          gsap.from(engine.holder.rotation, { y: -1.4, x: 0.5, duration: 2.6, ease: "expo.out" });
          gsap.to(engine.spin, { rps: 4, duration: 2.2, ease: "power2.inOut" });
          gsap.to(canvas, { opacity: 1, duration: 0.6 });
        });
      })
      .catch(() => {
        canvas.style.opacity = "0";
      });

    const onMove = (ev: PointerEvent) => {
      if (rectDirty) measure();
      const target = ev.target as Element | null;
      ptr.on = !target?.closest?.("[data-hero-inst] a, [data-hero-inst] .nv-liquid, header, nav");
      ptr.sx = ev.clientX - rect.left;
      ptr.sy = ev.clientY - rect.top;
      engine.pointer = ptr.on ? { x: ptr.sx / rect.width - 0.5, y: ptr.sy / rect.height - 0.5 } : null;
      frameEl.style.transform = `translate3d(${ptr.sx}px, ${ptr.sy}px, 0)`;
      pad.dataset.on = ptr.on ? "1" : "";
    };
    const onLeave = () => {
      ptr.on = false;
      engine.pointer = null;
      pad.dataset.on = "";
    };
    const onClick = (ev: MouseEvent) => {
      const target = ev.target as Element | null;
      if (engine.rolling || !engine.loaded || target?.closest("a, button, [data-hero-inst] .nv-liquid")) return;
      engine.rolling = true;
      frameEl.animate([{ "--snap": 1 }, { "--snap": 0.45 }, { "--snap": 1 }] as Keyframe[], {
        duration: 420,
        easing: "cubic-bezier(.2,.8,.2,1)",
      });
      frameEl
        .querySelector("[data-flash]")
        ?.animate(
          [
            { opacity: 0.9, transform: "scale(.6)" },
            { opacity: 0, transform: "scale(1.6)" },
          ],
          { duration: 520, easing: "ease-out" }
        );
      const dir = engine.flight.position.x >= 0 ? -1 : 1;
      gsap
        .timeline({
          onComplete: () => {
            engine.trick.rotation.z = 0;
            engine.rolling = false;
          },
        })
        .to(engine.spin, { rps: 11, duration: 0.18 }, 0)
        .to(engine.trick.position, { y: 0.55, duration: 0.32, ease: "power2.out" }, 0)
        .to(engine.trick.rotation, { z: dir * Math.PI * 2, duration: 0.72, ease: "power2.inOut" }, 0.06)
        .to(engine.trick.position, { y: 0, duration: 0.6, ease: "power2.inOut" }, 0.4)
        .to(engine.spin, { rps: 4, duration: 0.8, ease: "power2.out" }, 0.7);
    };

    if (!reduced) {
      stick.addEventListener("pointermove", onMove);
      stick.addEventListener("pointerleave", onLeave);
      stick.addEventListener("click", onClick);
    }

    const onResize = () => {
      engine.resize();
      measure();
    };
    window.addEventListener("scroll", markDirty, { passive: true });
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncRun();
    });
    io.observe(stick);

    const endTrigger = ScrollTrigger.create({
      trigger: root,
      start: "bottom 8%",
      onEnter: () => {
        pastHero = true;
        syncRun();
      },
      onLeaveBack: () => {
        pastHero = false;
        syncRun();
      },
    });
    document.addEventListener("visibilitychange", syncRun);

    gsapCtx.add(() => {
      if (reduced) return;
      gsap.from("[data-word-wrap]", { yPercent: 35, opacity: 0, duration: 1.8, ease: "expo.out", delay: 0.35 });
      gsap.from("[data-fade] > *", { opacity: 0, y: 14, duration: 1.2, stagger: 0.1, delay: 0.8, ease: "expo.out" });
      gsap.from("[data-hero-inst] > *", { y: 30, opacity: 0, duration: 1.2, stagger: 0.08, delay: 0.9, ease: "expo.out" });

      const noInit = { immediateRender: false };
      gsap
        .timeline({
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.8 },
        })
        .fromTo(engine.steer, { v: 1 }, { v: 0, duration: 0.12, ...noInit }, 0)
        .to("[data-hero-inst]", { opacity: 0, y: 40, duration: 0.15 }, 0)
        .fromTo(engine.rig.position, { y: 0, x: 0, z: 0 }, { y: 7, x: -1.2, z: 0, duration: 0.8, ease: "power2.in", ...noInit }, 0)
        .fromTo(engine.spin, { rps: 4 }, { rps: 10, duration: 0.5, ...noInit }, 0)
        .fromTo(engine.hover.rotation, { x: 0.32 }, { x: -0.25, duration: 0.5, ...noInit }, 0)
        .to("[data-word]", { opacity: 0, yPercent: -20, duration: 0.45 }, 0)
        .to("[data-fade]", { opacity: 0, duration: 0.2 }, 0)
        .to(
          { v: 0 },
          {
            v: 1,
            duration: 0.5,
            onUpdate() {
              engine.setCloudLift(this.targets()[0].v);
            },
          },
          0.5
        );
    });

    return () => {
      alive = false;
      setRunning(false);
      endTrigger.kill();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("scroll", markDirty);
      window.removeEventListener("resize", onResize);
      io.disconnect();
      document.removeEventListener("visibilitychange", syncRun);
      stick.removeEventListener("pointermove", onMove);
      stick.removeEventListener("pointerleave", onLeave);
      stick.removeEventListener("click", onClick);
      gsapCtx.revert();
      engine.dispose();
    };
  }, []);

  return (
    <section ref={rootRef} className="drone-hero relative h-[150vh]">
      <h1 className="sr-only">
        {SITE_CONTENT.brand.name[lang]} — {SITE_CONTENT.brand.tagline[lang]}
      </h1>
      <div data-stick="true" className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          data-bg="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 65% at 50% 46%, #3a3194 0%, #2a237a 30%, #1a1456 62%, #0d0a30 100%)",
          }}
        />
        <div className="dh-beam absolute" />
        <div className="dh-horizon-city absolute inset-x-0" aria-hidden="true" />
        <div className="dh-grid absolute" />

        <div
          data-word-wrap="true"
          className="absolute inset-x-0 top-[8%] flex flex-col items-center max-md:top-[14%]"
        >
          <div
            data-word="true"
            className="nv-serif dh-word relative select-none whitespace-nowrap"
            style={{
              fontSize: isAr ? "clamp(3.4rem, 20.5vw, 22rem)" : "clamp(3rem, 14vw, 15rem)",
            }}
          >
            {hero.word[lang]}
            <span className="dh-lead" aria-hidden="true">
              <span>{hero.lead[lang]}</span>
            </span>
          </div>
          {isAr && <p className="dh-lead-m md:hidden">{SITE_CONTENT.brand.tagline[lang]}</p>}
        </div>

        <canvas data-gl="true" className="absolute inset-0 z-10 h-full w-full opacity-0" />

        <svg className="pointer-events-none absolute inset-0 z-[13] h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="dh-tg" data-tg="true" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#04c2fd" stopOpacity="0" />
              <stop offset=".5" stopColor="#ffffff" stopOpacity=".55" />
              <stop offset="1" stopColor="#a54eff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line data-teth="true" x1="0" y1="0" x2="0" y2="0" stroke="url(#dh-tg)" strokeOpacity="0" strokeWidth="1" />
        </svg>

        <div data-pad="true" className="dh-cursor" aria-hidden="true">
          <div data-frame="true" className="dh-frame">
            <div className="dh-gimbal">
              <i className="tl" />
              <i className="tr" />
              <i className="bl" />
              <i className="br" />
              <u className="dh-tick n" />
              <u className="dh-tick e" />
              <u className="dh-tick s" />
              <u className="dh-tick w" />
            </div>
            <b className="dh-pt" />
            <em data-flash="true" className="dh-flash" />
            <span data-dist="true" className="dh-dist">
              0.0 m
            </span>
          </div>
        </div>

        <div
          data-fade="true"
          className="dh-hint pointer-events-none absolute bottom-[34px] left-1/2 z-[31] hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        >
          <span className="dh-hint-icon grid h-9 w-9 place-items-center rounded-full text-cyan">
            <Icon name={hero.hintIcon} size={18} />
          </span>
          <span className="text-[14px] text-white/80">{hero.hint[lang]}</span>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[36%]"
          style={{
            background: "linear-gradient(180deg, rgba(13,10,48,0) 0%, rgba(13,10,48,0.88) 78%)",
          }}
        />

        <HeroOverlay lang={lang} phoneLine="name" />
      </div>
    </section>
  );
}
