import {easeOut,type FadeContext} from './types';

/** One opacity fade for the entire composition, identical on both viewports. */
export function fadeIn(context:FadeContext) {
  const fade=context.animate(context.page,
    [{opacity:0},{opacity:1}],0,450,'static-fade',easeOut);
  fade?.finished.then(context.finish).catch(()=>{});
  context.onDeadline(2450);
}
