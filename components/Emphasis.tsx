import { animate } from 'animejs';
import { createElement, useEffect, useRef } from 'react';
import { Platform, Text, type TextStyle } from 'react-native';
import { theme } from '../theme';

const STYLE_ID = 'home-emphasis-style';

function ensureStyle() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    .home-emphasis {
      font-weight: 700;
      background-image: linear-gradient(105deg, #e8ebf1 0%, #d5e6fb 28%, #5aa2f7 50%, #d5e6fb 72%, #e8ebf1 100%);
      background-size: 220% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    @media (prefers-reduced-motion: reduce) {
      .home-emphasis {
        background: none;
        color: ${theme.colors.text};
      }
    }
  `;
  document.head.appendChild(style);
}

/** Emphasized phrase with a slow color sweep. Falls back to bold text off the web. */
export function Emphasis({ text, style }: { text: string; style?: TextStyle }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    ensureStyle();
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sweep = { position: 100 };
    const animation = animate(sweep, {
      position: 0,
      duration: 5200,
      ease: 'inOutSine',
      loop: true,
      alternate: true,
      onUpdate: () => {
        node.style.backgroundPosition = `${sweep.position}% 50%`;
      },
    });

    return () => {
      animation.revert();
    };
  }, []);

  if (Platform.OS !== 'web') {
    return <Text style={style}>{text}</Text>;
  }

  return createElement('span', { ref, className: 'home-emphasis' }, text);
}
