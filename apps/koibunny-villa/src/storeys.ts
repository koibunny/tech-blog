export const DESIGN_HEIGHTS=[.04,3.9,7.64] as const;
export const STOREY_FACTOR=1.5;
export const raiseY=(y:number)=>DESIGN_HEIGHTS[0]+(y-DESIGN_HEIGHTS[0])*STOREY_FACTOR;
export const HEIGHTS=DESIGN_HEIGHTS.map(raiseY) as [number,number,number];
export const levelOffset=(y:number,level:number)=>y+HEIGHTS[level]-DESIGN_HEIGHTS[level];
export const furnitureY=(y:number)=>levelOffset(y,y>=7.64?2:y>=3.89?1:0);
