"use client";

import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ViewState = {
  scale: number;
  tx: number;
  ty: number;
};

type Metrics = {
  cw: number;
  ch: number;
  fitW: number;
  fitH: number;
  maxZoom: number;
};

type Point = {
  x: number;
  y: number;
};

type Gesture =
  | { type: "pan"; lastX: number; lastY: number }
  | {
      type: "pinch";
      startDistance: number;
      startScale: number;
      startView: ViewState;
      startMid: Point;
    };

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const DOUBLE_CLICK_SCALE = 2.25;
const BUTTON_ZOOM_FACTOR = 1.5;
const ZOOM_ANIMATION_MS = 220;
const ZOOM_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const INITIAL_METRICS: Metrics = { cw: 0, ch: 0, fitW: 0, fitH: 0, maxZoom: 3 };

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clampView(view: ViewState, metrics: Metrics): ViewState {
  const maxTx = Math.max(0, (metrics.fitW * view.scale - metrics.cw) / 2);
  const maxTy = Math.max(0, (metrics.fitH * view.scale - metrics.ch) / 2);

  return {
    scale: view.scale,
    tx: clamp(view.tx, -maxTx, maxTx),
    ty: clamp(view.ty, -maxTy, maxTy),
  };
}

type ZoomableImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  quality?: 75 | 90;
  unoptimized?: boolean;
  /**
   * Let a single finger scroll the surrounding dialog at 1x. Used by the Figma
   * album on small screens, where the whole dialog scrolls vertically. Pinch
   * zoom and panning take over once the image is zoomed.
   */
  allowTouchScroll?: boolean;
  maximized?: boolean;
  onToggleMaximize?: () => void;
  className?: string;
};

const TOOLBAR_BUTTON_CLASS =
  "grid size-11 place-items-center rounded-full text-fg-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

/**
 * Fit-to-frame image stage with touchpad, touch, mouse, and keyboard zoom.
 *
 * The image starts contained at 100%. Pinch or Ctrl/Cmd + scroll zooms around
 * the pointer, double-click or double-tap toggles a closer view, and drag pans
 * once zoomed. Zoom is capped by the loaded image's own resolution so visitors
 * never magnify a soft upscale. The parent remounts this component with a key
 * when the active image changes, which resets the view.
 */
export function ZoomableImage({
  src,
  alt,
  width,
  height,
  sizes = "(min-width: 1024px) 1920px, 100vw",
  quality = 90,
  unoptimized = false,
  allowTouchScroll = false,
  maximized = false,
  onToggleMaximize,
  className,
}: ZoomableImageProps) {
  const t = useTranslations("ImageZoom");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);
  const viewRef = useRef<ViewState>({ scale: 1, tx: 0, ty: 0 });
  const metricsRef = useRef<Metrics>(INITIAL_METRICS);
  const pointersRef = useRef(new Map<number, Point>());
  const gestureRef = useRef<Gesture | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const lastPointerTypeRef = useRef("mouse");
  const downPosRef = useRef<Point | null>(null);
  const movedRef = useRef(false);
  const tapRef = useRef<{ time: number; x: number; y: number } | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [dragging, setDragging] = useState(false);

  const applyView = useCallback((animate: boolean) => {
    const frame = frameRef.current;

    if (!frame) {
      return;
    }

    const view = viewRef.current;
    const shouldAnimate = animate && !prefersReducedMotion();

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }

    frame.style.transition = shouldAnimate
      ? `transform ${ZOOM_ANIMATION_MS}ms ${ZOOM_EASING}`
      : "none";
    frame.style.transform = `translate3d(${view.tx.toFixed(2)}px, ${view.ty.toFixed(2)}px, 0) scale(${view.scale.toFixed(4)})`;

    if (percentRef.current) {
      percentRef.current.textContent = `${Math.round(view.scale * 100)}%`;
    }

    if (shouldAnimate) {
      transitionTimerRef.current = window.setTimeout(() => {
        transitionTimerRef.current = null;

        if (frameRef.current) {
          frameRef.current.style.transition = "none";
        }
      }, ZOOM_ANIMATION_MS + 20);
    }
  }, []);

  const updateView = useCallback(
    (next: ViewState, animate: boolean) => {
      const clamped = clampView(next, metricsRef.current);
      viewRef.current = clamped;
      applyView(animate);
      setZoomed(clamped.scale > 1.01);
    },
    [applyView],
  );

  const measure = useCallback(() => {
    const container = containerRef.current;
    const frame = frameRef.current;

    if (!container || !frame) {
      return;
    }

    const img = frame.querySelector("img");
    const naturalW = img?.naturalWidth || width || 1;
    const naturalH = img?.naturalHeight || height || 1;
    const cw = container.clientWidth;
    const ch = container.clientHeight;

    if (cw === 0 || ch === 0) {
      return;
    }

    const aspect = naturalW / naturalH;
    let fitW = cw;
    let fitH = cw / aspect;

    if (fitH > ch) {
      fitH = ch;
      fitW = ch * aspect;
    }

    const maxZoom = clamp(Math.min(naturalW / fitW, naturalH / fitH), MIN_SCALE, MAX_SCALE);
    metricsRef.current = { cw, ch, fitW, fitH, maxZoom };

    const current = viewRef.current;
    const clamped = clampView(
      { ...current, scale: clamp(current.scale, MIN_SCALE, maxZoom) },
      metricsRef.current,
    );

    if (clamped.scale !== current.scale || clamped.tx !== current.tx || clamped.ty !== current.ty) {
      viewRef.current = clamped;
      applyView(false);
      setZoomed(clamped.scale > 1.01);
    }
  }, [applyView, height, width]);

  const zoomTo = useCallback(
    (nextScale: number, point: Point, animate: boolean) => {
      const metrics = metricsRef.current;
      const current = viewRef.current;
      const scale = clamp(nextScale, MIN_SCALE, metrics.maxZoom);
      const ratio = scale / current.scale;

      updateView(
        {
          scale,
          tx: point.x - (point.x - current.tx) * ratio,
          ty: point.y - (point.y - current.ty) * ratio,
        },
        animate,
      );
    },
    [updateView],
  );

  const resetZoom = useCallback(
    (animate: boolean) => {
      updateView({ scale: MIN_SCALE, tx: 0, ty: 0 }, animate);
    },
    [updateView],
  );

  const pointFromClient = useCallback((clientX: number, clientY: number): Point => {
    const container = containerRef.current;

    if (!container) {
      return { x: 0, y: 0 };
    }

    const rect = container.getBoundingClientRect();

    return {
      x: clientX - rect.left - rect.width / 2,
      y: clientY - rect.top - rect.height / 2,
    };
  }, []);

  // Measure once mounted, when the image loads, and whenever the frame resizes.
  useEffect(() => {
    measure();

    const container = containerRef.current;

    if (!container || typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(() => measure());
    observer.observe(container);

    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // React attaches wheel listeners passively, so preventDefault for pinch and
  // Ctrl/Cmd + scroll needs a native non-passive listener.
  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const handleWheel = (event: WheelEvent) => {
      if (!(event.ctrlKey || event.metaKey)) {
        return;
      }

      event.preventDefault();
      const delta = clamp(event.deltaY, -120, 120);
      const factor = Math.exp(-delta * 0.0025);
      const point = pointFromClient(event.clientX, event.clientY);
      zoomTo(viewRef.current.scale * factor, point, false);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });

    return () => container.removeEventListener("wheel", handleWheel);
  }, [pointFromClient, zoomTo]);

  function handleDoubleClick(event: ReactMouseEvent<HTMLDivElement>) {
    if (lastPointerTypeRef.current === "touch") {
      return;
    }

    if ((event.target as Element | null)?.closest("button")) {
      return;
    }

    event.preventDefault();
    const point = pointFromClient(event.clientX, event.clientY);

    if (viewRef.current.scale > 1.05) {
      resetZoom(true);
    } else {
      zoomTo(Math.min(DOUBLE_CLICK_SCALE, metricsRef.current.maxZoom), point, true);
    }
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      zoomTo(viewRef.current.scale * BUTTON_ZOOM_FACTOR, { x: 0, y: 0 }, true);
    } else if (event.key === "-" || event.key === "_") {
      event.preventDefault();
      zoomTo(viewRef.current.scale / BUTTON_ZOOM_FACTOR, { x: 0, y: 0 }, true);
    } else if (event.key === "0") {
      event.preventDefault();
      resetZoom(true);
    }
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    if ((event.target as Element | null)?.closest("button")) {
      return;
    }

    const container = containerRef.current;

    if (!container) {
      return;
    }

    lastPointerTypeRef.current = event.pointerType;
    container.focus({ preventScroll: true });

    try {
      container.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is a best-effort enhancement.
    }

    const pointers = pointersRef.current;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 1) {
      downPosRef.current = { x: event.clientX, y: event.clientY };
      movedRef.current = false;

      if (viewRef.current.scale > 1.01) {
        gestureRef.current = { type: "pan", lastX: event.clientX, lastY: event.clientY };
        setDragging(true);
      } else {
        gestureRef.current = null;
      }

      return;
    }

    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const rect = container.getBoundingClientRect();

      gestureRef.current = {
        type: "pinch",
        startDistance: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        startScale: viewRef.current.scale,
        startView: { ...viewRef.current },
        startMid: {
          x: (a.x + b.x) / 2 - rect.left - rect.width / 2,
          y: (a.y + b.y) / 2 - rect.top - rect.height / 2,
        },
      };
      movedRef.current = true;
      setDragging(true);
    }
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const pointers = pointersRef.current;

    if (!pointers.has(event.pointerId)) {
      return;
    }

    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (
      downPosRef.current &&
      Math.hypot(event.clientX - downPosRef.current.x, event.clientY - downPosRef.current.y) > 6
    ) {
      movedRef.current = true;
    }

    const gesture = gestureRef.current;
    const container = containerRef.current;

    if (!gesture || !container) {
      return;
    }

    if (gesture.type === "pan" && pointers.size === 1) {
      const dx = event.clientX - gesture.lastX;
      const dy = event.clientY - gesture.lastY;

      if (dx === 0 && dy === 0) {
        return;
      }

      gesture.lastX = event.clientX;
      gesture.lastY = event.clientY;

      if (
        downPosRef.current &&
        Math.hypot(event.clientX - downPosRef.current.x, event.clientY - downPosRef.current.y) > 6
      ) {
        movedRef.current = true;
      }

      const current = viewRef.current;
      updateView({ scale: current.scale, tx: current.tx + dx, ty: current.ty + dy }, false);
      return;
    }

    if (gesture.type === "pinch" && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const rect = container.getBoundingClientRect();
      const distance = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const mid = {
        x: (a.x + b.x) / 2 - rect.left - rect.width / 2,
        y: (a.y + b.y) / 2 - rect.top - rect.height / 2,
      };
      const scale = clamp(
        gesture.startScale * (distance / gesture.startDistance),
        MIN_SCALE,
        metricsRef.current.maxZoom,
      );
      const ratio = scale / gesture.startScale;

      updateView(
        {
          scale,
          tx: mid.x - (gesture.startMid.x - gesture.startView.tx) * ratio,
          ty: mid.y - (gesture.startMid.y - gesture.startView.ty) * ratio,
        },
        false,
      );
    }
  }

  function finishPointer(event: ReactPointerEvent<HTMLDivElement>, allowTap: boolean) {
    const pointers = pointersRef.current;

    if (!pointers.has(event.pointerId)) {
      return;
    }

    pointers.delete(event.pointerId);

    const container = containerRef.current;

    if (container?.hasPointerCapture(event.pointerId)) {
      try {
        container.releasePointerCapture(event.pointerId);
      } catch {
        // The pointer may already be released by the browser.
      }
    }

    if (pointers.size === 0) {
      gestureRef.current = null;
      setDragging(false);

      if (allowTap && event.pointerType === "touch" && !movedRef.current && downPosRef.current) {
        const now = performance.now();
        const lastTap = tapRef.current;
        const isDoubleTap =
          lastTap !== null &&
          now - lastTap.time < 320 &&
          Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 32;

        if (isDoubleTap) {
          tapRef.current = null;
          const point = pointFromClient(event.clientX, event.clientY);

          if (viewRef.current.scale > 1.05) {
            resetZoom(true);
          } else {
            zoomTo(Math.min(DOUBLE_CLICK_SCALE, metricsRef.current.maxZoom), point, true);
          }
        } else {
          tapRef.current = { time: now, x: event.clientX, y: event.clientY };
        }
      }

      return;
    }

    if (pointers.size === 1) {
      const [remaining] = [...pointers.values()];

      if (viewRef.current.scale > 1.01) {
        gestureRef.current = { type: "pan", lastX: remaining.x, lastY: remaining.y };
      } else {
        gestureRef.current = null;
      }

      setDragging(false);
    }
  }

  // Clean up when the browser takes pointer capture away (for example when a
  // finger leaves the surface or the stage is interrupted) so a stale gesture
  // can never leave the image stuck in a dragging state.
  function handleLostPointerCapture(event: ReactPointerEvent<HTMLDivElement>) {
    const pointers = pointersRef.current;

    if (!pointers.delete(event.pointerId)) {
      return;
    }

    if (pointers.size === 0) {
      gestureRef.current = null;
      downPosRef.current = null;
      setDragging(false);
      return;
    }

    const [remaining] = [...pointers.values()];
    gestureRef.current =
      viewRef.current.scale > 1.01 ? { type: "pan", lastX: remaining.x, lastY: remaining.y } : null;
    setDragging(false);
  }

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={t("stageLabel")}
      tabIndex={0}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => finishPointer(event, true)}
      onPointerCancel={(event) => finishPointer(event, false)}
      onLostPointerCapture={handleLostPointerCapture}
      onDragStart={(event) => event.preventDefault()}
      style={{ touchAction: zoomed || !allowTouchScroll ? "none" : "pan-y" }}
      className={cn(
        "relative h-full w-full overflow-hidden rounded-xl border border-border bg-bg outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus",
        dragging ? "cursor-grabbing" : zoomed ? "cursor-grab" : "cursor-zoom-in",
        className,
      )}
    >
      <div
        ref={frameRef}
        className="absolute inset-0 flex origin-center items-center justify-center will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          unoptimized={unoptimized}
          draggable={false}
          onLoad={measure}
          className="pointer-events-none object-contain"
        />
      </div>

      {onToggleMaximize ? (
        <button
          type="button"
          aria-label={maximized ? t("restoreViewer") : t("maximizeViewer")}
          title={maximized ? t("restoreViewer") : t("maximizeViewer")}
          onClick={onToggleMaximize}
          className={cn(
            TOOLBAR_BUTTON_CLASS,
            "absolute top-3 right-3 z-20 size-11 border border-border bg-bg/90 shadow-lg backdrop-blur",
          )}
        >
          {maximized ? (
            <Minimize2 aria-hidden="true" className="size-4" strokeWidth={1.9} />
          ) : (
            <Maximize2 aria-hidden="true" className="size-4" strokeWidth={1.9} />
          )}
        </button>
      ) : null}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-3">
        <span className="hidden items-center rounded-full border border-border bg-bg/85 px-2.5 py-1 text-[0.625rem] font-medium text-fg-muted backdrop-blur sm:inline-flex">
          {t("hint")}
        </span>

        <div
          role="group"
          aria-label={t("controlsLabel")}
          className="pointer-events-auto ml-auto inline-flex items-center gap-0.5 rounded-full border border-border bg-bg/90 p-1 shadow-lg backdrop-blur"
        >
          <button
            type="button"
            aria-label={t("zoomOut")}
            title={t("zoomOut")}
            onClick={() => zoomTo(viewRef.current.scale / BUTTON_ZOOM_FACTOR, { x: 0, y: 0 }, true)}
            className={TOOLBAR_BUTTON_CLASS}
          >
            <ZoomOut aria-hidden="true" className="size-4" strokeWidth={1.9} />
          </button>
          <span
            ref={percentRef}
            aria-hidden="true"
            className="min-w-10 text-center font-mono text-[0.6875rem] text-fg-muted tabular-nums"
          >
            100%
          </span>
          <button
            type="button"
            aria-label={t("zoomIn")}
            title={t("zoomIn")}
            onClick={() => zoomTo(viewRef.current.scale * BUTTON_ZOOM_FACTOR, { x: 0, y: 0 }, true)}
            className={TOOLBAR_BUTTON_CLASS}
          >
            <ZoomIn aria-hidden="true" className="size-4" strokeWidth={1.9} />
          </button>
          <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-border" />
          <button
            type="button"
            aria-label={t("reset")}
            title={t("reset")}
            onClick={() => resetZoom(true)}
            className={TOOLBAR_BUTTON_CLASS}
          >
            <RotateCcw aria-hidden="true" className="size-4" strokeWidth={1.9} />
          </button>
        </div>
      </div>
    </div>
  );
}
