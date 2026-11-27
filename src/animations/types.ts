export const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)';
export interface FadeContext {
  page:HTMLElement;
  animate:(element:Element|null,frames:Keyframe[],at:number,duration:number,id:string,easing?:string)=>Animation|undefined;
  finish:()=>void;
  onDeadline:(delay:number)=>void;
}
