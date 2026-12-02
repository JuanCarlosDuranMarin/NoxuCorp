import { useLayoutEffect, useRef, useState } from 'react';

interface CornerSpec {
  sx: number;
  sy: number;
  startAngle: number;
}

const SEGMENTS_PER_CORNER = 14;
const SEGMENT_STEP = 90 / SEGMENTS_PER_CORNER;

const CORNERS: CornerSpec[] = [
  { sx: 1, sy: -1, startAngle: 0 }, // Superior derecha
  { sx: 1, sy: 1, startAngle: 90 }, // Inferior derecha
  { sx: -1, sy: 1, startAngle: 180 }, // Inferior izquierda
  { sx: -1, sy: -1, startAngle: 270 }, // Superior izquierda
];

const LOGO_SRC = '/assets/aistudio/1000376855_328efc41.jpg';

export function NoxuCube3D() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(264);
  const [imgError, setImgError] = useState(false);

  useLayoutEffect(() => {
    const el = cubeRef.current;
    if (!el) return;

    const updateSize = () => {
      const next = el.offsetWidth;
      if (next > 0) setSize(next);
    };

    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateSize);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const depth = 34;
  const halfDepth = depth / 2;
  const radius = size * 0.18;
  const halfSize = size / 2;
  const cornerCenterOffset = halfSize - radius;
  const straightLength = size - radius * 2 + 2;
  const arcStep = (Math.PI * 0.5 * radius) / SEGMENTS_PER_CORNER;
  const segmentWidth = arcStep + 1.6;

  const straightWalls = [
    {
      key: 'top',
      transform: `translate3d(0px, ${-halfSize}px, 0px) rotateX(90deg)`,
      shade: '#e9a318',
    },
    {
      key: 'right',
      transform: `translate3d(${halfSize}px, 0px, 0px) rotateZ(90deg) rotateX(90deg)`,
      shade: '#d89310',
    },
    {
      key: 'bottom',
      transform: `translate3d(0px, ${halfSize}px, 0px) rotateZ(180deg) rotateX(90deg)`,
      shade: '#cb880c',
    },
    {
      key: 'left',
      transform: `translate3d(${-halfSize}px, 0px, 0px) rotateZ(270deg) rotateX(90deg)`,
      shade: '#e09a14',
    },
  ];

  const cornerSegments = CORNERS.flatMap((corner, cIdx) =>
    Array.from({ length: SEGMENTS_PER_CORNER }, (_, sIdx) => {
      const angle = corner.startAngle + (sIdx + 0.5) * SEGMENT_STEP;
      const rad = (angle * Math.PI) / 180;
      const lightFactor = Math.round(45 + 4 * Math.sin(rad + 0.6));
      const cx = corner.sx * cornerCenterOffset;
      const cy = corner.sy * cornerCenterOffset;
      return {
        key: `corner-${cIdx}-${sIdx}`,
        transform: `translate3d(${cx}px, ${cy}px, 0px) rotateZ(${angle}deg) translateY(${-radius}px) rotateX(90deg)`,
        backgroundColor: `hsl(40, 92%, ${lightFactor}%)`,
      };
    })
  );

  const FaceGraphic = () =>
    !imgError ? (
      <img
        src={LOGO_SRC}
        alt="Logo oficial de NOXUCORP"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full select-none object-cover"
        draggable={false}
      />
    ) : (
      <div className="text-center text-[#171714]">
        <b className="block font-display text-[clamp(2.3rem,7vw,5.1rem)] font-black leading-[0.9] tracking-[-0.09em]">
          NOXU
        </b>
        <small className="mt-2.5 block font-display text-[clamp(0.45rem,1.1vw,0.7rem)] font-extrabold tracking-[0.35em]">
          CORP
        </small>
      </div>
    );

  return (
    <div
      className="relative grid aspect-square w-[min(72vw,350px)] place-items-center md:w-[min(41vw,440px)]"
      style={{ perspective: '1000px' }}
      role="img"
      aria-label="Logo oficial 3D flotante de NOXUCORP"
    >
      {/* Sombra flotante debajo del bloque */}
      <div
        className="noxu-shadow-anim pointer-events-none absolute right-[9%] bottom-[11%] left-[9%] h-[10%] rounded-full bg-[#4a3100]/28 blur-[22px]"
        aria-hidden="true"
      />

      {/* Cubo 3D con bordes redondeados sellados en todas las esquinas */}
      <div
        ref={cubeRef}
        className="noxu-cube-anim relative aspect-square w-[66%]"
      >
        {/* Cara frontal con el logo oficial */}
        <div
          className="absolute inset-0 z-[2] grid place-items-center overflow-hidden rounded-[18%] border-2 border-[#fab327] bg-[#fab327]"
          style={{
            transform: `translateZ(${halfDepth}px)`,
            backfaceVisibility: 'hidden',
            boxShadow: 'inset 0 0 22px rgba(112, 70, 0, 0.16)',
          }}
        >
          <FaceGraphic />
        </div>

        {/* Cara trasera con el logo oficial */}
        <div
          className="absolute inset-0 z-[2] grid place-items-center overflow-hidden rounded-[18%] border-2 border-[#fab327] bg-[#fab327]"
          style={{
            transform: `rotateY(180deg) translateZ(${halfDepth}px)`,
            backfaceVisibility: 'hidden',
            boxShadow: 'inset 0 0 22px rgba(112, 70, 0, 0.16)',
          }}
          aria-hidden="true"
        >
          <FaceGraphic />
        </div>

        {/* 4 Paredes rectas */}
        {straightWalls.map((wall) => (
          <div
            key={wall.key}
            aria-hidden="true"
            className="absolute top-1/2 left-1/2"
            style={{
              width: `${straightLength}px`,
              height: `${depth}px`,
              marginLeft: `${-straightLength / 2}px`,
              marginTop: `${-halfDepth}px`,
              backgroundColor: wall.shade,
              boxShadow: 'inset 0 2px 0 #fab327, inset 0 -2px 0 #fab327',
              transform: wall.transform,
            }}
          />
        ))}

        {/* 56 Segmentos curvos (14 por esquina) uniendo perfectamente el borde redondeado */}
        {cornerSegments.map((seg) => (
          <div
            key={seg.key}
            aria-hidden="true"
            className="absolute top-1/2 left-1/2"
            style={{
              width: `${segmentWidth}px`,
              height: `${depth}px`,
              marginLeft: `${-segmentWidth / 2}px`,
              marginTop: `${-halfDepth}px`,
              backgroundColor: seg.backgroundColor,
              boxShadow: 'inset 0 2px 0 #fab327, inset 0 -2px 0 #fab327',
              transform: seg.transform,
            }}
          />
        ))}
      </div>
    </div>
  );
}
