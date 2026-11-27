import {Children,isValidElement,useSyncExternalStore,type ReactNode} from 'react';
import ScrollStack,{ScrollStackItem} from './components/ScrollStack';

const query='(prefers-reduced-motion: no-preference)';
function subscribe(change:()=>void){const media=matchMedia(query);media.addEventListener('change',change);return ()=>media.removeEventListener('change',change)}

/** The homepage's native-scroll engine, with its tall-card accessibility behavior. */
export default function EditorialStack({children}:{children:ReactNode}){
  const motion=useSyncExternalStore(subscribe,()=>matchMedia(query).matches,()=>false);
  const cards=Children.toArray(children).map((child,index)=>{
    const tone=isValidElement<{className?:string}>(child)&&child.props.className?.includes('benefit-ocean')?'stack-ocean':index%2?'stack-ice':'stack-white';
    const flatTransform=isValidElement<{'aria-labelledby'?:string}>(child)&&child.props['aria-labelledby']==='principle-2';
    return {child,key:isValidElement(child)?child.key??index:index,className:`editorial-stack-card ${tone}`,flatTransform};
  });
  if(!motion)return <div className="editorial-stack editorial-stack-static">{cards.map(({child,key,className})=><div className={className} key={key}>{child}</div>)}</div>;
  return <ScrollStack className="editorial-stack" useWindowScroll smoothScroll={false} snap={false} fitViewport
    itemDistance={88} itemStackDistance={16} stackPosition={76} itemScale={.018} baseScale={.946}
    dimAmount={.025} blurAmount={0} tiltAmount={0} rotationAmount={0} holdDistance={24}>
    {cards.map(({child,key,className,flatTransform})=><ScrollStackItem key={key} itemClassName={className} flatTransform={flatTransform}>{child}</ScrollStackItem>)}
  </ScrollStack>;
}
