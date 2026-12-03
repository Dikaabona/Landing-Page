import React, { useEffect, useRef } from 'react';
import { annotate } from 'rough-notation';

type AnnotateConfig = Parameters<typeof annotate>[1];
type RoughAnnotationType = AnnotateConfig['type'];
type BracketType = 'left' | 'right' | 'top' | 'bottom';
type RoughAnnotationInstance = ReturnType<typeof annotate>;

interface RoughHighlightProps {
  children: React.ReactNode;
  type?: RoughAnnotationType;
  color?: string;
  strokeWidth?: number;
  padding?: number | [number, number] | [number, number, number, number];
  iterations?: number;
  animationDuration?: number;
  delay?: number;
  multiline?: boolean;
  brackets?: BracketType | BracketType[];
  className?: string;
  display?: 'inline' | 'inline-block' | 'block';
  behindText?: boolean;
  triggerKey?: string | number;
}

const RoughHighlight = ({
  children,
  type = 'underline',
  color = '#eab308',
  strokeWidth = 2.5,
  padding = 4,
  iterations = 2,
  animationDuration = 850,
  delay = 150,
  multiline = true,
  brackets,
  className = '',
  display = 'inline',
  behindText = true,
  triggerKey,
}: RoughHighlightProps) => {
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const effectiveStrokeWidth =
      isMobile && type !== 'highlight' ? Math.min(strokeWidth, 2) : strokeWidth;

    let annotation: RoughAnnotationInstance | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    let rafId: number | null = null;
    let observer: IntersectionObserver | null = null;
    let isCancelled = false;

    const setup = () => {
      if (isCancelled || !el) return;

      annotation = annotate(el, {
        type,
        color,
        strokeWidth: effectiveStrokeWidth,
        padding,
        iterations,
        animate: !prefersReducedMotion,
        animationDuration,
        multiline,
        brackets,
      });

      // Keep Rough Notation SVG behind text inside an isolated parent stacking context
      // so highlight/underline strokes never paint over characters on mobile wrapping.
      if (behindText) {
        const siblingSvg =
          type === 'highlight'
            ? el.previousElementSibling
            : el.nextElementSibling;
        if (
          siblingSvg instanceof SVGSVGElement &&
          siblingSvg.classList.contains('rough-annotation')
        ) {
          siblingSvg.style.zIndex = '-1';
        }
      }

      const showAnnotation = () => {
        if (isCancelled || !annotation) return;
        if (prefersReducedMotion || delay <= 0) {
          annotation.show();
        } else {
          timerId = setTimeout(() => {
            if (!isCancelled && annotation) {
              annotation.show();
            }
          }, delay);
        }
      };

      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                showAnnotation();
                observer?.disconnect();
              }
            });
          },
          { threshold: 0.2 }
        );
        observer.observe(el);
      } else {
        showAnnotation();
      }
    };

    const initAfterLayout = () => {
      rafId = window.requestAnimationFrame(() => {
        if (!isCancelled) setup();
      });
    };

    // Wait for fonts & layout to settle so bounding boxes align precisely on mobile
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isCancelled) initAfterLayout();
      });
    } else {
      initAfterLayout();
    }

    return () => {
      isCancelled = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (timerId) clearTimeout(timerId);
      if (observer) observer.disconnect();
      if (annotation) annotation.remove();
    };
  }, [
    type,
    color,
    strokeWidth,
    JSON.stringify(padding),
    iterations,
    animationDuration,
    delay,
    multiline,
    JSON.stringify(brackets),
    behindText,
    triggerKey,
  ]);

  return (
    <span ref={elRef} className={`${display} ${className}`}>
      {children}
    </span>
  );
};

export default RoughHighlight;
