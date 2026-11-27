import {fadeIn} from './animations/FadeIn';
import {easeOut} from './animations/types';
import {useLayoutEffect, useState, useSyncExternalStore, type RefObject} from 'react';

const mobileQuery = '(max-width:800px)';
const reducedQuery = '(prefers-reduced-motion: reduce)';
const subscribeMobile = (notify:()=>void) => {
  const query = matchMedia(mobileQuery);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
};
export const useMobileHomepage = () => useSyncExternalStore(subscribeMobile, ()=>matchMedia(mobileQuery).matches, ()=>false);

// Same-tab links/back navigation must not repeat a decorative loading screen.
function shouldIntroduce() {
  if (matchMedia(reducedQuery).matches) return false;
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (navigation?.type === 'back_forward') return false;
  if (navigation?.type !== 'reload' && document.referrer) {
    try { if (new URL(document.referrer).origin === location.origin) return false; } catch { /* no referrer */ }
  }
  return true;
}

export function CinematicText({text, className = ''}:{text:string;className?:string}) {
  return <span className={className}><span className="cinematic-accessible">{text}</span><span aria-hidden="true">{text.split(' ').map((word, index)=><span key={index}>
    {index > 0 ? ' ' : null}<span className="cinematic-word">{Array.from(word).map((letter, i)=><span className="cinematic-letter" key={i}>{letter}</span>)}</span>
  </span>)}</span></span>;
}

export function useMobileIntroduction(root:RefObject<HTMLElement|null>) {
  const [carouselReady,setCarouselReady] = useState(()=>!shouldIntroduce());

  useLayoutEffect(()=>{
    const page = root.current;
    if (!page) return;
    const mobile = matchMedia(mobileQuery), reduced = matchMedia(reducedQuery);
    page.dataset.motion='fade';
    let disposed = false;
    let animations:Animation[] = [];
    let fallback:ReturnType<typeof setTimeout> | undefined;
    const scene = page.querySelector<HTMLElement>('.mobile-operation-scene');
    const stage = page.querySelector<HTMLElement>('.product-stage');

    // Only the right-hand scene owns a camera. Front-facing text remains in 2D.
    const align = () => {
      if (!mobile.matches || !stage || !scene) return;
      const previous = parseFloat(stage.style.getPropertyValue('--mobile-stage-snap')) || 0;
      const top = stage.getBoundingClientRect().top + scrollY;
      stage.style.setProperty('--mobile-stage-snap', `${previous + Math.round(top) - top}px`);
      const a = stage.getBoundingClientRect(), b = scene.getBoundingClientRect();
      scene.style.setProperty('--camera-x', `${a.width / 2 - (b.left - a.left)}px`);
      scene.style.setProperty('--camera-y', `${a.height * .35 - (b.top - a.top)}px`);
    };
    align();
    const observer = new ResizeObserver(align);
    if (stage) observer.observe(stage);
    const copy = page.querySelector('.hero-copy');
    if (copy) observer.observe(copy);
    document.fonts.ready.then(()=>{if (!disposed) align();});

    const finish = () => {
      clearTimeout(fallback);
      animations.forEach(animation=>animation.cancel());
      animations = [];
      page.dataset.intro = 'complete';
      if (!disposed) setCarouselReady(true);
    };
    const onPreference = () => {align(); finish();};
    const onInteraction = () => {if (page.dataset.intro !== 'complete') finish();};
    const onScroll = () => {if (mobile.matches && page.dataset.intro === 'running' && scrollY > 60) onInteraction();};
    const onWheel = () => {if (!mobile.matches) onInteraction();};
    mobile.addEventListener('change', onPreference);
    reduced.addEventListener('change', onPreference);
    page.addEventListener('pointerdown', onInteraction, {capture:true});
    window.addEventListener('keydown', onInteraction, {capture:true});
    window.addEventListener('scroll', onScroll, {passive:true});
    window.addEventListener('wheel', onWheel, {passive:true});

    if (shouldIntroduce() && typeof page.animate === 'function') {
      try {
        page.dataset.intro = 'running';
        window.scrollTo({top:0,behavior:'instant'});
        const start = document.timeline.currentTime as number;
        const animate = (element:Element|null, frames:Keyframe[], at:number, duration:number, id:string, easing=easeOut) => {
          if (!element) return;
          const animation = element.animate(frames, {delay:at, duration, easing, fill:'both'});
          animation.id = `prisma-${id}`;
          animation.startTime = start;
          animations.push(animation);
          // Cancel, rather than retain identity transforms/filter:blur(0), at rest.
          animation.finished.then(()=>animation.cancel()).catch(()=>{});
          return animation;
        };
        fadeIn({page,animate,finish,
          onDeadline:delay=>{fallback=setTimeout(finish,delay);}
        });
      } catch { finish(); }
    } else finish();

    return ()=>{
      disposed = true;
      finish();
      observer.disconnect();
      stage?.style.removeProperty('--mobile-stage-snap');
      scene?.style.removeProperty('--camera-x');
      scene?.style.removeProperty('--camera-y');
      mobile.removeEventListener('change', onPreference);
      reduced.removeEventListener('change', onPreference);
      page.removeEventListener('pointerdown', onInteraction, true);
      window.removeEventListener('keydown', onInteraction, true);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
    };
  }, [root]);

  return {carouselReady};
}
