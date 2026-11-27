import type {ReactNode,ComponentType,CSSProperties} from 'react';
type Props={children?:ReactNode;className?:string;itemDistance?:number;itemStackDistance?:number;stackPosition?:number|string;itemScale?:number;baseScale?:number;dimAmount?:number;blurAmount?:number;tiltAmount?:number;rotationAmount?:number;holdDistance?:number;smoothScroll?:boolean;snap?:boolean;useWindowScroll?:boolean;fitViewport?:boolean;onStackComplete?:()=>void};
export const ScrollStackItem:ComponentType<{children?:ReactNode;itemClassName?:string;style?:CSSProperties;flatTransform?:boolean}>;
declare const ScrollStack:ComponentType<Props>;
export default ScrollStack;
