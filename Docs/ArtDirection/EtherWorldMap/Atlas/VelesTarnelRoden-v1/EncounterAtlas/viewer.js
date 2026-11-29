"use strict";
place("T","T-MARKET","높은 시장단",cities.T.market,"civic","6","시의회·시장 상인","주거·거래 구역","공동 나루에서 검수품을 넘긴 뒤 높은 시장단으로 오른다. 폐목 회수조는 외곽 적재장에서 활동한다.");
place("R","R-MARKET","안쪽 식료 시장",cities.R.market,"civic","8","시의회·시장 상인","주거·거래 구역","부두에서 창고를 거쳐 식료 시장으로 간다. 버린 자루는 밖으로 회수하고 시장 안에는 야생 개체를 배치하지 않는다.");
const $ = id => document.getElementById(id);
const byId = new Map(placements.map(row=>[row.id,row]));
const ink={civic:"#256a58",clan:"#a3462e",fauna:"#734e89",device:"#82621e"};
const mapNames={GB01:"고블린 주둔지",GB02:"고블린 채집조",GB03:"고블린 약탈조",GB04:"폐자재 수거조",GB05:"고블린 운반조",TW1:"모래턱 여울턱",TW2:"검은등 여울턱",TS1:"호박등 수지거미",TC1:"붉은마디 거대지네",TL1:"맑은점액",RK1:"황비늘 채집조",RK2:"석회비늘 경비",RU1:"외곽 유리턱충",RU2:"내측 유리턱충",RS1:"수지거미",RL1:"배수로 슬라임",RO1:"잿배 오우거",VT1:"상류 어군",VT2:"버들여울 도선",VT3:"폐목 회수 흔적",VT4:"유목턱 슬라임",TR1:"하류 물결",TR2:"갈대굽이 도선",TR3:"빈 회수 썰매",TR4:"모래굽이 여울턱","C-BEAR":"바르툴","C-GUARD":"실내 파수꾼"};
const glyph={civic:"M0 -6L6 0 0 6 -6 0Z",clan:"M0 -6.5L6 5 -6 5Z",fauna:"M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",device:"M-5 -5H5V5H-5Z"};
const cityPins=[["V","벨레스","1–6",[0,0]],["T","타르넬","6–8",[-13000,-20000]],["R","로덴","8–10",[-40000,-50000]]];
const number=n=>Math.round(n).toLocaleString("ko-KR");
const coord=p=>p.map(number).join(" / ");
const left=77,plotTop=30,pw=835,ph=530;
let area="all", selected=null, close=false;
function node(tag,attrs={},content=""){
 const e=document.createElementNS("http://www.w3.org/2000/svg",tag);
 for(const [key,val] of Object.entries(attrs))e.setAttribute(key,val);
 if(content)e.textContent=content;
 return e;
}
function button(text,action){
 const b=document.createElement("button"); b.textContent=text;b.type="button";b.onclick=action;return b;
}
function showArea(code){
 area=code;selected=null;close=false;$("filter").value=code;
 render();
}
function pick(row,changeArea=false){
 selected=row;
 if(changeArea||area==="all"||area!==row.area){area=row.area;close=false;$("filter").value=area;}
 if(["VT","TR","X"].includes(row.area))close=true;
 render();
}
function bounds(){
 if(close&&selected){
   const [x,y]=selected.id==="RU2"&&$("phase").value!=="entry"?selected.route.at(-1):selected.point, half=Math.max(170,(selected.radius||0)*2.2);
   return [x-half*1.4,y-half,x+half*1.4,y+half];
 }
 return sectors[area][3];
}
function passageTile([x,y]){
 const i=Math.floor((x-atlas.origin[0])/atlas.size[0]), j=Math.floor((y-atlas.origin[1])/atlas.size[1]);
 return [i,j].join("_");
}
function renderMap(){
 const svg=$("map");svg.replaceChildren();
 const world=bounds();const [xmin,ymin,xmax,ymax]=world;
 const s=Math.min(pw/(xmax-xmin),ph/(ymax-ymin));
 const cx=(xmin+xmax)/2,cy=(ymin+ymax)/2;
 const screen=([x,y])=>[left+pw/2+(x-cx)*s,plotTop+ph/2-(y-cy)*s];
 const inPlot=([x,y])=>x>=left&&x<=left+pw&&y>=plotTop&&y<=plotTop+ph;
 const defs=node("defs"),clip=node("clipPath",{id:"plotclip"});
 clip.append(node("rect",{x:left,y:plotTop,width:pw,height:ph}));defs.append(clip);svg.append(defs);
 const g=node("g",{"clip-path":"url(#plotclip)"});svg.append(g);
 g.append(node("rect",{x:left,y:plotTop,width:pw,height:ph,fill:"#e8eadf"}));
 const line=(points,color,width,optional={})=>{
   if(!points||points.length<2)return;
   const p=points.map(screen);
   if(p.every(q=>q[0]<left)||p.every(q=>q[0]>left+pw)||p.every(q=>q[1]<plotTop)||p.every(q=>q[1]>plotTop+ph))return;
   const str=p.map(q=>q.map(n=>n.toFixed(1)).join(",")).join(" ");
   const polygon=Boolean(optional.fill&&optional.fill!=="none");
   g.append(node(polygon?"polygon":"polyline",{points:str,fill:"none",stroke:color,"stroke-width":width,"stroke-linejoin":"round",...optional}));
 };
 const worldLeft=cx-pw/(2*s),worldRight=cx+pw/(2*s),worldBottom=cy-ph/(2*s),worldTop=cy+ph/(2*s);
 const large=s<.04;
 if(large){
   const [l,b,r,t]=geo.limits,[x,y]=screen([l,t]);
   g.append(node("image",{x,y,width:(r-l)*s,height:(t-b)*s,href:"../TernBasin377/relief.webp",preserveAspectRatio:"none",opacity:.53}));
 }
 if(close){
   // 원본 타일의 제목과 눈금을 잘라 내고 지형 도곽만 세계 격자에 맞춘다.
   const size=atlas.size, origin=atlas.origin;
   for(let i=Math.floor((worldLeft-origin[0])/size[0]);i<=Math.floor((worldRight-origin[0])/size[0]);i++){
     for(let j=Math.floor((worldBottom-origin[1])/size[1]);j<=Math.floor((worldTop-origin[1])/size[1]);j++){
       const tile=atlas.tiles[i+"_"+j];
       if(!tile||!["VT","TR"].includes(tile.region))continue;
       const [x,y]=screen([origin[0]+i*size[0],origin[1]+(j+1)*size[1]]);
       const frame=node("svg",{x,y,width:size[0]*s,height:size[1]*s,viewBox:"48 86 1084 1160",overflow:"hidden",preserveAspectRatio:"none","data-passage-tile":i+"_"+j});
       frame.append(node("image",{href:"../TernPassage/"+tile.url,width:1180,height:1344}));
       g.append(frame);
     }
   }
 }
 const step=[10,20,50,100,200,500,1000,2000,5000,10000,20000,50000].find(n=>n*s>=67)||50000;
 const axisValue=v=>large?String(v/1000):number(v);
 for(let x=Math.ceil(worldLeft/step)*step;x<=worldRight;x+=step){
   const px=screen([x,0])[0];
   g.append(node("line",{x1:px,x2:px,y1:plotTop,y2:plotTop+ph,stroke:"#879885",opacity:.36}));
   svg.append(node("text",{x:px,y:plotTop+ph+21,class:"axis","text-anchor":"middle"},axisValue(x)));
 }
 for(let y=Math.ceil(worldBottom/step)*step;y<=worldTop;y+=step){
   const py=screen([0,y])[1];g.append(node("line",{x1:left,x2:left+pw,y1:py,y2:py,stroke:"#879885",opacity:.36}));
   svg.append(node("text",{x:left-7,y:py+4,class:"axis","text-anchor":"end"},axisValue(y)));
 }
 svg.append(node("text",{x:left,y:19,class:"axis"},"↑ 북 Y ("+(large?"km":"m")+")"),node("text",{x:left+pw,y:604,class:"axis","text-anchor":"end"},"동 X → ("+(large?"km":"m")+")"));
 const slice=geo.water.filter(r=>r[0]>=worldBottom-400&&r[0]<=worldTop+400);
 if(slice.length>1)line(slice.map(([y,l])=>[l,y]).concat(slice.slice().reverse().map(([y,,r])=>[r,y])),"#699d98",.8,{fill:"#accbc3"});
 for(const c of Object.values(cities))line(c.outline,ink.civic,1.1,{fill:ink.civic,"fill-opacity":.14});
 for(const way of geo.lines){
   const stride=large?8:1;
   const p=way.points.filter((_,i)=>i%stride===0||i===way.points.length-1);
   line(p,way.kind==="stream"?"#85aaa1":"#a99068",large?1.3:2.4);
 }
 if(!large){
   for(const d of geo.details){
     if(["wood","ecozone","building","facility"].includes(d.kind))line(d.p,"#a5b19a",.5,{fill:d.kind==="wood"||d.kind==="ecozone"?"#91ab82":"#ab9e82","fill-opacity":.2});
     if(d.frame==="R"){
       const state=$("phase").value;
       if(d.id==="stairs"&&state!=="entry")continue;
       if(["doorpath","embark","r-stretcher","r-clear","r-pier-link"].includes(d.id)&&state!=="rescue")continue;
     }
     if(["walk","back","detour","haul","road","retreat"].includes(d.kind))line(d.p,d.kind==="back"?"#4e795e":"#846c54",1.7,{"stroke-dasharray":d.kind==="detour"?"3 4":"none"});
   }
 }
 if(close){
   for(const plan of localPlans){
     const [, ,x,y]=plan.site;
     if(x<worldLeft-220||x>worldRight+220||y<worldBottom-220||y>worldTop+220)continue;
     for(const lane of plan.lanes)line(lane,"#947f5a",3.5);
     for(const [wx,wy,w,h,angle] of [...plan.fields,...plan.homes]){
       const [px,py]=screen([wx,wy]);
       g.append(node("rect",{x:-w*s/2,y:-h*s/2,width:w*s,height:h*s,transform:"translate("+px+" "+py+") rotate("+(-angle*180/Math.PI)+")",fill:w>32?"#cebf83":"#a69279",stroke:"#776b5d","stroke-width":.8}));
     }
     for(const [name,wx,wy,r] of plan.land){
       const [px,py]=screen([wx,wy]);
       g.append(node("circle",{cx:px,cy:py,r:Math.max(2,r*s),fill:"#abb39a","fill-opacity":.65,stroke:"#697763"}));
       g.append(node("text",{x:px+4,y:py-4,"font-size":11,fill:"#27372d",stroke:"#fbfaf0","stroke-width":2.8,"paint-order":"stroke","data-landmark":name},name));
     }
   }
 }
 svg.onclick=e=>{
   if(e.target.closest(".marker"))return;
   const local=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
   if(!inPlot([local.x,local.y]))return;
   const point=[cx+(local.x-left-pw/2)/s,cy-(local.y-plotTop-ph/2)/s];
   if(stageAt(...point)>377)return;
   selected={id:"",point,area,name:"선택 좌표",unassigned:true};close=true;render();
 };
 for(const points of atlas.paths.boat)line(points,"#137783",large?3:2.3);
 for(const points of atlas.paths.road)line(points,"#77543a",large?1.6:2.2,{"stroke-dasharray":"5 4"});
 for(const row of placements){
   const color=ink[row.type];
   if(row.approach)line(row.approach,'#785b42',2,{'stroke-dasharray':'3 3'});
   if(row.polygon)line(row.polygon,color,1,{fill:color,"fill-opacity":.18});
   if(row.radius||row.ellipse){
     const activePoint=row.id==="RU2"&&$("phase").value!=="entry"?row.route.at(-1):row.point;
     const [x,y]=screen(activePoint),[a,b]=row.ellipse||[row.radius,row.radius];
     if(inPlot([x,y])||a*s>1)g.append(node("ellipse",{cx:x,cy:y,rx:a*s,ry:b*s,fill:color,"fill-opacity":.16,stroke:color,"stroke-width":.8}));
   }
   if(row.route?.length>1){
     if(row.halfWidth)line(row.route,color,Math.max(1,row.halfWidth*2*s),{"stroke-opacity":.13});
     line(row.route,color,1.3,{"stroke-dasharray":"4 3"});
   }
 }
 const pins=[];
 if(large&&!close){
   for(const [key,name,lv,p] of cityPins)pins.push({point:p,title:name+" "+lv,type:"civic",fn:()=>showArea(key),city:true});
 }
 for(const row of placements){
   if(!close&&row.area!==area&&!(area==="all"&&["VT","TR","X"].includes(row.area)))continue;
   if(close&&row!==selected&&!inPlot(screen(row.point)))continue;
   const title=mapNames[row.id]||row.name;
   const activePoint=row.id==="RU2"&&$("phase").value!=="entry"?row.route.at(-1):row.point;
   pins.push({point:activePoint,title:title+" "+row.level,type:row.type,fn:()=>pick(row),chosen:row===selected,full:row.name});
 }
 // 표식은 원좌표에 고정하고 겹치는 글자만 인출선으로 옮긴다.
 if(selected?.unassigned)pins.push({point:selected.point,title:"선택 좌표",type:"civic",chosen:true,fn:()=>{}});
 const labels=[];
 pins.sort((a,b)=>Number(Boolean(b.chosen))-Number(Boolean(a.chosen)));
 for(const p of pins){
   const [x,y]=screen(p.point);if(!inPlot([x,y]))continue;
   const width=Array.from(p.title).reduce((sum,c)=>sum+(c.charCodeAt(0)>255?12:7),2);
   let label=null;
   for(const dy of [0,-17,17,-34,34,-51,51,-68,68]){
     for(const side of [1,-1]){
       const lx=side===1?x+9:x-9-width,ly=y+dy+4,rect=[lx-2,ly-12,lx+width+2,ly+3];
       if(rect[0]<left||rect[2]>left+pw||rect[1]<plotTop||rect[3]>plotTop+ph)continue;
       if(labels.some(b=>b[0]<rect[2]&&b[2]>rect[0]&&b[1]<rect[3]&&b[3]>rect[1]))continue;
       label=[lx,ly,rect,side];break;
     }
     if(label)break;
   }
   const group=node("g",{class:"marker",tabindex:0,role:"button","aria-label":(p.full||p.title)+" · "+p.title});
   group.append(node("title",{},p.full||p.title));
   if(label){const [lx,ly,rect,side]=label;labels.push(rect);
     if(Math.abs(ly-y)>12)group.append(node("line",{x1:x,y1:y,x2:side===1?lx:lx+width,y2:ly-4,stroke:ink[p.type],opacity:.7}));
     group.append(node("text",{x:lx,y:ly,fill:"#25392d"},p.title));
   }
   group.append(node("circle",{cx:x,cy:y,r:p.chosen?10:8,fill:p.chosen?"#ffe494":"transparent"}),node("path",{d:glyph[p.type],transform:"translate("+x+" "+y+")",fill:ink[p.type],stroke:"white","stroke-width":1.2,class:"pin"}));
   group.onclick=p.fn;group.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();p.fn();}};
   g.append(group);
 }
}
function render(){
 $("scope").textContent=sectors[area][1];$("viewTitle").textContent=sectors[area][0];$("viewNote").textContent=sectors[area][2];
 for(const b of $("views").children)b.setAttribute("aria-pressed",String(b.dataset.area===area));
 renderMap();
 $("phaseLabel").hidden=area!=="R";
 const card=$("card");card.replaceChildren();
 if(selected){
   const r=selected;
   const detailLink=document.createElement("a"),tile=passageTile(r.point),sourceTile=atlas.tiles[tile];
   if(sourceTile&&["VT","TR"].includes(sourceTile.region)){
     detailLink.href="../TernPassage/index.html?tile="+tile+"&mode="+(["VT1","TR1"].includes(r.id)?"boat":"road");
     detailLink.textContent="이 타일과 이웃 도면 보기";
   }else{
     const site=sites.find(s=>s[0]===r.id);
     detailLink.href="../TernBasin377/index.html?"+(site?"id="+site[0]:"x="+r.point[0]+"&y="+r.point[1]);
     detailLink.textContent="유역 상세 원도에서 보기";
   }
   const meta=document.createElement("p");meta.className="meta";meta.textContent=(r.id?r.id+" · ":"")+"동/북 "+coord(r.point)+" m";
   if(r.id==="RU2"&&$("phase").value!=="entry")meta.textContent+=" · 차단 뒤 "+coord(r.route.at(-1))+" m";
   const title=document.createElement("h3");title.textContent=r.unassigned?r.name:r.name+" · Lv."+r.level;
   const info=document.createElement("p");info.textContent=r.unassigned?"이 좌표의 개별 몬스터·세력·레벨 배치는 미지정이다. 주변의 표식을 누르면 해당 무리의 배치를 확인할 수 있다.":r.owner+" · "+r.members;
   const note=document.createElement("p");note.textContent=r.encounter||"";
   const scale=button(close?"권역으로 돌아가기":"선택 좌표 확대",()=>{if(r.unassigned){showArea(area);return;}close=!close;render();});scale.className="action";
   const target=document.createElement("a");target.href="#row-"+r.id;target.textContent="배치표에서 보기";
   card.append(meta,title,info,note,scale);if(!r.unassigned)card.append(" ",target);card.append(document.createElement("br"),detailLink);
 }else{
   const h=document.createElement("h3");h.textContent="이 지도에서 찾기";
   const p=document.createElement("p");p.textContent=area==="all"?"숲문에서 수원 공동, 어살에서 높은 운반길, 배수굴에서 제방까지 권역별로 살펴볼 수 있다.":"표식 옆 숫자는 길의 권장 레벨이다. 표식이나 아래 장소를 골라 개체와 접근 조건을 확인한다.";
   card.append(h,p);
   const choices=area==="all"?[["V","벨레스 숲"],["T","타르넬 여울"],["R","로덴 제방"]]:placements.filter(r=>r.area===area).slice(0,3).map(r=>[r.id,r.name]);
   for(const [id,title] of choices){const b=button(title,()=>sectors[id]?showArea(id):pick(byId.get(id)));b.className="action";card.append(b);}
 }
 const tbody=$("rows");tbody.replaceChildren();
 const filtered=placements.filter(r=>area==="all"||r.area===area);
 $("count").textContent=filtered.length+"개 배치 항목";
 for(const r of filtered){
   const tr=tbody.insertRow();tr.id="row-"+r.id;if(r===selected)tr.className="active";
   const first=tr.insertCell();first.append(button(r.name,()=>{pick(r,true);$("views").scrollIntoView({block:"start"});}));
   const tag=document.createElement("small");tag.textContent=r.id+" · "+sectors[r.area][0];first.append(tag);
   tr.insertCell().textContent=coord(r.point);tr.insertCell().textContent=r.level;
   const pop=tr.insertCell();pop.textContent=r.owner;const sub=document.createElement("small");
   sub.textContent=r.members+(r.radius?" · 거점 "+r.radius+"m":"");pop.append(sub);tr.insertCell().textContent=r.encounter;
 }
}
for(const [id,sector] of Object.entries(sectors)){
 const b=button(sector[0],()=>showArea(id));b.dataset.area=id;$("views").append(b);
 $("filter").add(new Option(sector[0],id));
}
$("filter").onchange=e=>showArea(e.target.value);
$("phase").onchange=render;
showArea("all");
