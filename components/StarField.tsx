import { animate } from 'animejs';
import { createElement, useEffect, useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

interface Star {
  x: number;
  y: number;
  radius: number;
  base: number;
  phase: number;
  speed: number;
  drift: number;
}

const STAR_COUNT = 220;

function draw(canvas: HTMLCanvasElement, stars: Star[], time: number) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.width / ratio;
  const height = canvas.height / ratio;
  context.clearRect(0, 0, width, height);
  for (const star of stars) {
    const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase));
    const opacity = star.base * twinkle;
    const y = ((star.y + time * star.drift) % 1) * height;
    context.beginPath();
    context.fillStyle = `rgba(226, 234, 246, ${opacity})`;
    context.arc(star.x * width, y, star.radius, 0, Math.PI * 2);
    context.fill();
  }
}

function makeStars(count: number): Star[] {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    radius: Math.random() < 0.1 ? 1.6 : Math.random() < 0.4 ? 1.05 : 0.7,
    base: 0.35 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    speed: 0.6 + Math.random() * 1.1,
    drift: 0.004 + Math.random() * 0.008,
  }));
}

/** Quiet star field behind the home page. Animation runs only in the browser. */
export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const stars = makeStars(STAR_COUNT);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const context = canvas.getContext('2d');
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(canvas, stars, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(parent);

    if (reduceMotion) {
      return () => observer.disconnect();
    }

    const clock = { time: 0 };
    const animation = animate(clock, {
      time: 120,
      duration: 120000,
      ease: 'linear',
      loop: true,
      onUpdate: () => draw(canvas, stars, clock.time),
    });

    return () => {
      animation.revert();
      observer.disconnect();
    };
  }, []);

  if (Platform.OS !== 'web') return null;

  return (
    <View style={styles.layer}>
      {createElement('canvas', {
        ref: canvasRef,
        style: { display: 'block', width: '100%', height: '100%' },
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    pointerEvents: 'none',
  },
});
