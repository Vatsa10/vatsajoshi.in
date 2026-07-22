"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * "Agent Constellation" — a designed multi-agent system, not a particle blob.
 * Core orchestrator ring -> 4 agent rings -> leaf tool nodes, connected by
 * curved edges with message-pulses traveling along them. Scroll activates one
 * cluster per section, dims the system behind content-heavy sections, and
 * streams every pulse into the core at the CTA. Rings billboard to the camera
 * so the graph always reads crisp.
 */
export default function Scene3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x17150f, 1);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 15;

    const CREAM = 0xf3f0e9;
    const TAUPE = 0xa39d8e;
    const group = new THREE.Group();
    scene.add(group);

    // ---- node layout: core -> agents -> leaves --------------------------
    type Node = { pos: THREE.Vector3; r: number; cluster: number; ring: THREE.Mesh; dot: THREE.Mesh };
    const nodes: Node[] = [];
    const mkNode = (pos: THREE.Vector3, r: number, cluster: number) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r * 0.88, r, 64),
        new THREE.MeshBasicMaterial({ color: CREAM, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
      );
      const dot = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.16, 24),
        new THREE.MeshBasicMaterial({ color: CREAM, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
      );
      ring.position.copy(pos);
      dot.position.copy(pos);
      group.add(ring);
      group.add(dot);
      nodes.push({ pos, r, cluster, ring, dot });
    };

    mkNode(new THREE.Vector3(0, 0, 0), 1.15, 0); // core orchestrator
    const AGENTS = 4;
    for (let a = 0; a < AGENTS; a++) {
      const ang = (a / AGENTS) * Math.PI * 2 + 0.6;
      mkNode(new THREE.Vector3(Math.cos(ang) * 3.6, Math.sin(ang) * 2.6, Math.sin(ang * 2) * 1.6), 0.62, a + 1);
      for (let l = 0; l < 2; l++) {
        const la = ang + (l ? 0.55 : -0.55);
        mkNode(
          new THREE.Vector3(Math.cos(la) * 6.1, Math.sin(la) * 4.4, Math.cos(la * 3) * 2.2),
          0.3,
          a + 1
        );
      }
    }

    // ---- curved edges + traveling pulses --------------------------------
    type Edge = { curve: THREE.QuadraticBezierCurve3; line: THREE.Line; cluster: number };
    const edges: Edge[] = [];
    const mkEdge = (a: THREE.Vector3, b: THREE.Vector3, cluster: number) => {
      const mid = a.clone().add(b).multiplyScalar(0.5);
      mid.z += 1.4;
      mid.y += 0.6;
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({ color: TAUPE, transparent: true, opacity: 0.3 })
      );
      group.add(line);
      edges.push({ curve, line, cluster });
    };
    // core -> agents; agent -> its leaves (nodes array order: 0 core, then per agent [agent, leaf, leaf])
    for (let a = 0; a < AGENTS; a++) {
      const agent = nodes[1 + a * 3];
      mkEdge(nodes[0].pos, agent.pos, agent.cluster);
      mkEdge(agent.pos, nodes[2 + a * 3].pos, agent.cluster);
      mkEdge(agent.pos, nodes[3 + a * 3].pos, agent.cluster);
    }

    type Pulse = { edge: Edge; offset: number; speed: number; mesh: THREE.Mesh };
    const pulses: Pulse[] = [];
    const pulseGeo = new THREE.SphereGeometry(0.075, 10, 10);
    edges.forEach((edge, i) => {
      const n = i % 3 === 0 ? 2 : 1; // busier trunk edges
      for (let k = 0; k < n; k++) {
        const mesh = new THREE.Mesh(
          pulseGeo,
          new THREE.MeshBasicMaterial({ color: CREAM, transparent: true, opacity: 0.95 })
        );
        group.add(mesh);
        pulses.push({ edge, offset: Math.random(), speed: 0.12 + Math.random() * 0.18, mesh });
      }
    });

    // sparse depth dust (background only, few + faint)
    const DUST = 420;
    const dustPos = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i++) {
      dustPos[i * 3] = (Math.random() * 2 - 1) * 16;
      dustPos[i * 3 + 1] = (Math.random() * 2 - 1) * 10;
      dustPos[i * 3 + 2] = (Math.random() * 2 - 1) * 8 - 4;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({ color: CREAM, size: 0.03, transparent: true, opacity: 0.28, depthWrite: false });
    group.add(new THREE.Points(dustGeo, dustMat));

    // ---- placement + interaction ----------------------------------------
    const place = () => {
      const mobile = window.innerWidth < 768;
      group.position.x = mobile ? 0 : 5.6;
      group.scale.setScalar(mobile ? 0.62 : 1);
    };
    place();

    let mx = 0, my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouse);

    const fit = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      place();
    };
    fit();
    window.addEventListener("resize", fit);

    let dim = 1; // smoothed global visibility
    const v = new THREE.Vector3();

    let raf = 0;
    const tick = (now: number) => {
      const t = now / 1000;
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      const sp = Math.min(1, Math.max(0, (window.pageYOffset || doc.scrollTop) / total));

      // which cluster is "active" for this stretch of the page
      const active = Math.min(4, Math.floor(sp * 5.2));
      // dim the whole system behind content-heavy stretches, return for the CTA
      const dimTarget = sp > 0.4 && sp < 0.92 ? 0.22 : 1;
      dim += (dimTarget - dim) * 0.05;
      const finale = sp > 0.93;

      for (const n of nodes) {
        const on = n.cluster === active || n.cluster === 0 || finale;
        const target = (on ? 1 : 0.35) * dim;
        const rm = n.ring.material as THREE.MeshBasicMaterial;
        const dm = n.dot.material as THREE.MeshBasicMaterial;
        rm.opacity += (target * 0.75 - rm.opacity) * 0.06;
        dm.opacity += (target * 0.95 - dm.opacity) * 0.06;
        const s = 1 + (on ? Math.sin(t * 2 + n.pos.x) * 0.04 : 0) + (n.cluster === active ? 0.18 : 0);
        n.ring.scale.setScalar(s);
        // billboard: rings always face the camera -> crisp circles
        n.ring.quaternion.copy(camera.quaternion);
        n.dot.quaternion.copy(camera.quaternion);
      }
      for (const e of edges) {
        const on = e.cluster === active || finale;
        const lm = e.line.material as THREE.LineBasicMaterial;
        lm.opacity += ((on ? 0.5 : 0.16) * dim - lm.opacity) * 0.06;
      }
      for (const p of pulses) {
        const speed = finale ? p.speed * 2.4 : p.speed;
        const u = (t * speed + p.offset) % 1;
        // in the finale pulses run toward the core (reverse trunk direction)
        p.edge.curve.getPoint(finale ? 1 - u : u, v);
        p.mesh.position.copy(v);
        const pm = p.mesh.material as THREE.MeshBasicMaterial;
        const on = p.edge.cluster === active || finale;
        pm.opacity = (on ? 0.95 : 0.25) * dim * (0.4 + 0.6 * Math.sin(u * Math.PI));
      }
      dustMat.opacity = 0.28 * dim;

      group.rotation.y = t * 0.08 + sp * Math.PI * 0.9;
      group.rotation.x = Math.sin(t * 0.15) * 0.05 + sp * 0.25;
      camera.position.z = 15 - sp * 3.5;
      camera.position.x += (mx * 1.1 - camera.position.x) * 0.04;
      camera.position.y += (-my * 0.9 - camera.position.y) * 0.04;
      camera.lookAt(window.innerWidth < 768 ? 0 : 2.6, 0, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", fit);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", background: "#17150F" }}
    />
  );
}
