import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { RecordWallCategory, RecordWallItem } from '../../data/types';
import { prefersReducedMotion } from '../../lib/motion';

interface SheetMeta {
  item: RecordWallItem;
  basePos: [number, number, number];
  settleDelay: number;
}

function SheetMesh({
  meta,
  selected,
  settled,
  pointerRef,
  onHover,
  onSelect,
}: {
  meta: SheetMeta;
  selected: boolean;
  settled: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onHover: (item: RecordWallItem | null) => void;
  onSelect: (item: RecordWallItem) => void;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const timer = useMemo(() => new THREE.Timer(), []);
  const age = useRef(0);

  useEffect(() => {
    timer.connect(document);
    return () => timer.dispose();
  }, [timer]);

  useFrame(() => {
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.05);
    const m = ref.current;
    if (!m) return;

    if (settled) age.current += dt;
    const progress = prefersReducedMotion
      ? 1
      : settled
        ? Math.min(1, Math.max(0, (age.current - meta.settleDelay) / 0.55))
        : 0;
    const eased = 1 - Math.pow(1 - progress, 3);

    const tx = meta.basePos[0];
    const ty = meta.basePos[1] - (1 - eased) * 0.45;
    const tz = meta.basePos[2] + (selected ? 0.35 : 0);

    m.position.x = THREE.MathUtils.damp(m.position.x, tx, 8, dt);
    m.position.y = THREE.MathUtils.damp(m.position.y, ty, 8, dt);
    m.position.z = THREE.MathUtils.damp(m.position.z, tz, 9, dt);

    const rotY = pointerRef.current.x * 0.22 + (selected ? -0.18 : 0);
    const rotX = -pointerRef.current.y * 0.16;
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, rotY, 6, dt);
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, rotX, 6, dt);
    m.scale.setScalar(0.8 + eased * 0.2 + (selected ? 0.08 : 0));
  });

  return (
    <mesh
      ref={ref}
      position={meta.basePos}
      castShadow
      receiveShadow
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(meta.item);
      }}
      onPointerOut={() => {
        document.body.style.cursor = '';
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(meta.item);
      }}
    >
      <boxGeometry args={[0.38, 0.5, 0.032]} />
      <meshStandardMaterial
        color={selected ? '#FF923A' : '#D9A45B'}
        roughness={selected ? 0.28 : 0.46}
        metalness={selected ? 0.35 : 0.22}
      />
    </mesh>
  );
}

function WallRig({
  categories,
  selectedId,
  settled,
  onHover,
  onSelect,
}: {
  categories: RecordWallCategory[];
  selectedId: string | null;
  settled: boolean;
  onHover: (item: RecordWallItem | null) => void;
  onSelect: (item: RecordWallItem) => void;
}) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const sheets = useMemo<SheetMeta[]>(() => {
    const out: SheetMeta[] = [];
    const colOffsets = [-4.1, -0.7, 2.1, 4.5];
    const perRow = [7, 5, 4, 2];

    categories.forEach((cat, cIdx) => {
      const cols = perRow[cIdx] ?? 4;
      const dx = 0.48;
      const dy = 0.62;
      const rows = Math.ceil(cat.records.length / cols);
      cat.records.forEach((rec, rIdx) => {
        const col = rIdx % cols;
        const row = Math.floor(rIdx / cols);
        const startX = colOffsets[cIdx] - ((Math.min(cols, cat.records.length) - 1) * dx) / 2;
        const x = startX + col * dx;
        const y = ((rows - 1) * dy) / 2 - row * dy;
        out.push({
          item: rec,
          basePos: [x, y, 0],
          settleDelay: cIdx * 0.08 + rIdx * 0.02,
        });
      });
    });
    return out;
  }, [categories]);

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[-4, 5, 7]} intensity={2.1} color="#fff5e0" />
      <directionalLight position={[5, -2, 4]} intensity={0.7} color="#93a7d4" />
      {sheets.map((meta) => (
        <SheetMesh
          key={meta.item.id}
          meta={meta}
          selected={selectedId === meta.item.id}
          settled={settled}
          pointerRef={pointerRef}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

export default function RecordWall3D({
  categories,
  live,
  settled,
  selectedId,
  onHover,
  onSelect,
}: {
  categories: RecordWallCategory[];
  live: boolean;
  settled: boolean;
  selectedId: string | null;
  onHover: (item: RecordWallItem | null) => void;
  onSelect: (item: RecordWallItem) => void;
}) {
  return (
    <div className="rw-3d-canvas" aria-hidden="true">
      <Canvas
        frameloop={live ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <WallRig
          categories={categories}
          selectedId={selectedId}
          settled={settled}
          onHover={onHover}
          onSelect={onSelect}
        />
      </Canvas>
    </div>
  );
}
