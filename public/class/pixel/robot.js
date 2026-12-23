// Procedural game sprite. Each layer adds a piece of equipment at a chapter boundary.
window.dotSprite = function (stage, small=false) {
  const ink="#100e38", snow="#fff9ec", peach="#ffddea", lilac="#b095f6";
  const light=["#66ffe1","#72e9ff","#ffcf54","#ff95bb","#50ffd1","#ffe76c"][stage];
  const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const path=(d,c)=>`<path fill="${c}" d="${d}"/>`;
  // Leave the eyes visible on paper and in standalone SVG. The live class animates the lids.
  const group=(c,svg)=>`<g class="${c}"${c==="blink"?' opacity="0"':""}>${svg}</g>`;
  // A stepped outline stays sharp on a small projector.
  const bevel=(x,y,w,h,c,cut=2)=>path(`M${x+cut} ${y}h${w-2*cut}v1h${cut-1}v${cut-1}h1v${h-2*cut}h-1v${cut-1}h-${cut-1}v1h-${w-2*cut}v-1h-${cut-1}v-${cut-1}h-1v-${h-2*cut}h1v-${cut-1}h${cut-1}Z`,c);
  const pod=x=>bevel(x,17,7,11,ink)+bevel(x+1,18,5,9,"#6981d6")+box(x+2,19,3,6,light)+box(x+2,19,1,3,snow);
  const hand=x=>bevel(x,30,8,7,ink)+bevel(x+1,31,6,5,lilac)+bevel(x+1,31,5,4,snow);
  let art=group("jets",path("M17 36h10v4h-2v2h-2v3h-2v-2h-2v-3h-2Z",light)+box(20,37,4,4,snow));
  if(stage>=3) art+=path("M15 25H9v3H5v2H2v6h6v4h7V38h6V25Z",ink)+path("M16 28H9v2H6v2H4v2h6v4h5v-2h2Z","#e44e69")+box(8,31,7,2,"#ff9a7c");
  art+=bevel(13,26,18,12,ink,3)+bevel(15,28,14,9,lilac)+box(16,29,11,6,snow)+box(19,31,6,3,ink)+box(20,31,4,2,light);
  if(stage>=2) art+=box(15,34,14,2,"#ffb83c")+box(20,33,4,3,"#ffea73");
  art+=group("arms",hand(7)+hand(29));
  art+=box(26,6,2,7,ink)+box(27,6,1,6,lilac)+bevel(24,2,6,6,ink)+bevel(25,3,4,4,light)+box(26,3,2,2,snow);
  art+=pod(4)+bevel(7,10,30,21,ink,4)+bevel(9,12,26,17,lilac,3)+bevel(9,12,24,16,peach,3)+bevel(9,12,21,15,snow,3);
  art+=bevel(11,15,20,12,ink,3)+box(14,16,13,1,"#30265e")+box(12,18,1,4,"#372b64")+bevel(15,18,3,6,light,1)+bevel(23,18,3,6,light,1);
  art+=group("blink",box(15,18,3,5,ink)+box(23,18,3,5,ink));
  art+=pod(32);
  if(stage>=1) art+=box(9,12,24,2,"#415293")+box(11,12,20,1,light)+bevel(18,10,7,5,ink)+box(19,11,5,3,light)+box(20,11,2,2,snow);
  if(stage>=2 && stage<4) art+=path("M32 34h2v-3h2v-3h-1v-5h2v3h3v-3h2v5h-2v2h-2v3h-2v3h-4Z","#ffb533")+box(36,26,4,2,"#fff09a");
  if(stage>=4) art+=bevel(29,23,13,13,ink,4)+bevel(30,24,11,11,"#ffbc38",3)+bevel(32,26,7,7,"#498cba")+box(33,27,4,4,"#a2fff3")+box(33,27,2,2,snow)+box(30,34,4,3,ink)+box(28,36,4,3,"#ef9656");
  if(stage>=5) art+=path("M4 6h6V4h6V2h12v2h6v2h6v4h-6v2h-6v2H16v-2h-6v-2H4Z",ink)+path("M8 7h5V5h6V4h8v2h6v1h4v1h-6v2h-6v2h-7v-2h-6V9H8Z","#6052b4")+box(19,6,4,2,light)+box(22,7,15,1,light)+box(36,8,1,6,light)+box(35,13,3,4,light);
  return `<svg aria-hidden="true" class="bot${small?' mini':''}" viewBox="0 0 46 46" shape-rendering="crispEdges">${art}</svg>`;
};
