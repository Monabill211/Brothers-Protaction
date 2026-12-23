"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const TEXT = {
  ar: {
    title: "شوف فيلم الحماية وهو بيتركب",
    loading: "جاري تحميل العربية",
    error: "تعذر تحميل العربية",
    stages: ["قبل الحماية", "الضهر", "الجوانب", "الوش", "حماية كاملة"],
  },
  en: {
    title: "Watch the protection film go on",
    loading: "Loading the car",
    error: "Could not load the car",
    stages: ["Before protection", "Front", "Sides", "Rear", "Fully protected"],
  },
};

// الأجزاء اللي الفيلم مش بيتركب عليها
const SKIP = /glass|window|windshield|tire|tyre|wheel|rim|light|lamp|interior|seat|chrome|grill|brake|plate/i;

function addFilm(
  mesh: THREE.Mesh,
  carMatrix: THREE.Matrix4,
  progress: { value: number },
  axis: "x" | "z",
  min: number,
  length: number,
  reverse: boolean
) {
  const old = mesh.material;
  if (Array.isArray(old) || !(old instanceof THREE.MeshStandardMaterial) || old.transparent) return;
  if (SKIP.test(`${mesh.name} ${old.name}`)) return;

  let mat: THREE.MeshPhysicalMaterial;
  if (old instanceof THREE.MeshPhysicalMaterial) mat = old.clone();
  else {
    mat = new THREE.MeshPhysicalMaterial();
    THREE.MeshStandardMaterial.prototype.copy.call(mat, old);
    mat.defines = { STANDARD: "", PHYSICAL: "" };
  }
  mat.clearcoat = 1;
  mat.clearcoatRoughness = 0.03;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uProgress = progress;
    shader.uniforms.uCar = { value: carMatrix };

    shader.vertexShader =
      "uniform mat4 uCar;\nvarying float vAlong;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         float a = ((uCar * vec4(position, 1.0)).${axis} - (${min.toFixed(5)})) / ${length.toFixed(5)};
         vAlong = ${reverse ? "a" : "1.0 - a"};`
      );

    shader.fragmentShader =
      "uniform float uProgress;\nvarying float vAlong;\n" +
      shader.fragmentShader
        .replace(
          "#include <roughnessmap_fragment>",
          `#include <roughnessmap_fragment>
           float edge = uProgress * 1.1 - 0.05;
           float film = 1.0 - smoothstep(edge - 0.01, edge + 0.01, vAlong);
           roughnessFactor = mix(0.6, 0.12, film);`
        )
        .replace(
          "#include <lights_physical_fragment>",
          `#include <lights_physical_fragment>
           material.clearcoat *= film;`
        )
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
           float line = 1.0 - smoothstep(0.0, 0.018, abs(vAlong - edge));
           totalEmissiveRadiance += vec3(1.0, 0.0, 0.03) * line * 2.0;`
        );
  };
  mat.customProgramCacheKey = () => `film-${axis}-${min}-${length}-${reverse}`;
  mesh.material = mat;
}

export default function CarFilmScroll({
  lang = "ar",
  model = "/car.glb",
  reverse = false,
}: {
  lang?: "ar" | "en" | string;
  model?: string;
  reverse?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState("loading");
  const t = TEXT[lang === "en" ? "en" : "ar"];

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    box.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;

    const car = new THREE.Group();
    scene.add(car);

    // --- بداية تصميم المنصة (Podium) ---
    const platform = new THREE.Group();

    const baseGeo = new THREE.CylinderGeometry(2.6, 2.75, 0.14, 64);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.35,
      metalness: 0.15,
    });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -0.07;
    platform.add(base);

    const ringGeo = new THREE.TorusGeometry(2.61, 0.018, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe3000f });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.01;
    platform.add(ring);

    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext("2d");
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 20, 128, 128, 128);
      grad.addColorStop(0, "rgba(0, 0, 0, 0.42)");
      grad.addColorStop(0.6, "rgba(0, 0, 0, 0.15)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }

    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(4.6, 2.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.005;
    platform.add(shadow);

    car.add(platform);
    // --- نهاية تصميم المنصة ---

    const progress = { value: 0 };
    let target = 0;
    let frame = 0;
    let dead = false;

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = box;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      const dist = Math.max(7.5, 8 / camera.aspect);
      camera.position.set(0, dist * 0.24, dist);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(box);

    const onScroll = () => {
      const section = sectionRef.current;
      const pin = box.parentElement;
      if (!section || !pin) return;

      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      target = THREE.MathUtils.clamp(-rect.top / total, 0, 1);

      const fixed = rect.top <= 0 && rect.bottom >= window.innerHeight;
      pin.style.position = fixed ? "fixed" : "absolute";
      pin.style.top = !fixed && rect.top <= 0 ? "auto" : "0";
      pin.style.bottom = !fixed && rect.top <= 0 ? "0" : "auto";
    };
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

    loader.load(
      model,
      (gltf) => {
        if (dead) return;
        const root = gltf.scene;
        root.updateMatrixWorld(true);

        const bounds = new THREE.Box3().setFromObject(root);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        const axis: "x" | "z" = size.x > size.z ? "x" : "z";

        root.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            addFilm(o, o.matrixWorld.clone(), progress, axis, bounds.min[axis], size[axis], reverse);
          }
        });

        const scale = 4 / Math.max(size.x, size.y, size.z);
        root.scale.multiplyScalar(scale);
        root.position.sub(center.multiplyScalar(scale));
        car.add(root);

        car.updateMatrixWorld(true);
        const newBounds = new THREE.Box3().setFromObject(root);
        platform.position.y = newBounds.min.y;

        setStatus("ready");
      },
      undefined,
      () => !dead && setStatus("error")
    );

    let last = -1;
    const render = () => {
      progress.value += (target - progress.value) * 0.1;
      car.rotation.y = -0.6 - progress.value * Math.PI * 2;
      const p = Math.round(progress.value * 100);
      if (p !== last) setPercent((last = p));
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    render();

    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      shadowTex.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      baseGeo.dispose();
      baseMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [model, reverse]);

  const stage = percent === 0 ? 0 : percent >= 99 ? 4 : percent < 34 ? 1 : percent < 67 ? 2 : 3;

  return (
    <section ref={sectionRef} className="cfs" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style>{css}</style>
      <div className="cfs-sticky">
        <h2>{t.title}</h2>
        <div ref={boxRef} className="cfs-canvas" />
        {status !== "ready" && <p className="cfs-msg">{status === "error" ? t.error : `${t.loading}...`}</p>}
        <div className="cfs-info">
          <span>{t.stages[stage]}</span>
          <strong>{percent}%</strong>
        </div>
        <div className="cfs-bar"><i style={{ width: `${percent}%` }} /></div>
      </div>
    </section>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&display=swap');
.cfs { position: relative; height: 500vh; background: #fff; color: #111827; font-family: 'Cairo', sans-serif; }
.cfs-sticky { position: absolute; z-index: 5; top: 0; left: 0; width: 100%; background: #fff; height: 100vh; height: 100svh; display: flex; flex-direction: column; align-items: center; padding: 88px 16px 32px; box-sizing: border-box; overflow: hidden; }
.cfs h2 { margin: 0; font-size: clamp(22px, 4vw, 40px); font-weight: 900; text-align: center; }
.cfs-canvas { flex: 1; width: 100%; max-width: 1200px; min-height: 0; overflow: hidden; }
.cfs-canvas canvas { display: block; }
.cfs-msg { position: absolute; top: 50%; margin: 0; font-weight: 700; color: #6b7280; }
.cfs-info { display: flex; gap: 16px; align-items: center; font-weight: 700; }
.cfs-info strong { color: #e3000f; font-size: 24px; font-weight: 900; min-width: 64px; }
.cfs-bar { width: min(420px, 90%); height: 6px; margin-top: 12px; border-radius: 999px; background: #e5e7eb; overflow: hidden; }
.cfs-bar i { display: block; height: 100%; background: #e3000f; }
`;