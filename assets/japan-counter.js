const stepCopy = [
  ['中央を閉じる', '日本は後ろに5人、その前に4人。中央に入るパスの道を狭め、前の1人もコースをふさぎます。'],
  ['寄せて奪う', '中央にパスが出たところで、近くの選手が一斉に寄せます。味方は次のパスコースも閉じ、ボールを奪います。'],
  ['空いた前へ', '奪った瞬間、前の選手が空いている場所へ走ります。守備に戻られる前に、そこへパスを出します。'],
];

const japan = [
  [[124,38],[124,76],[124,114],[124,152],[124,190],[178,54],[178,94],[178,134],[178,174],[225,114]],
  [[124,38],[127,74],[137,108],[131,149],[124,190],[181,60],[210,95],[202,128],[177,170],[234,119]],
  [[129,37],[134,75],[146,109],[138,151],[128,189],[232,52],[274,99],[250,147],[207,179],[327,70]],
];
const spain = [
  [[257,37],[261,86],[263,131],[265,179],[317,51],[306,107],[323,165],[361,76],[361,152],[390,114]],
  [[254,39],[250,91],[240,123],[263,175],[314,51],[297,106],[319,163],[363,76],[359,151],[386,112]],
  [[244,41],[248,92],[241,119],[259,171],[294,51],[283,114],[309,160],[354,99],[360,151],[389,113]],
];
const ballAt = [[306,95],[224,121],[327,83]];
const routes = [
  'M306 95 Q278 102 245 111',
  'M177 134 Q194 130 215 123 M225 113 L234 117',
  'M224 121 Q274 88 319 84 M266 87 Q291 74 320 69',
];

const NS='http://www.w3.org/2000/svg';
function svg(tag,attrs={}) {
 const el=document.createElementNS(NS,tag);
 for(const [name,value] of Object.entries(attrs))el.setAttribute(name,value);
 return el;
}
function elem(tag,text,cls) {
 const el=document.createElement(tag);
 if(text)el.textContent=text;
 if(cls)el.className=cls;
 return el;
}

export function makeJapanCounter() { return makeTacticBoard(); }

export function makeTacticBoard({id='japan-counter',name='中央を閉じて速攻',teams='● 日本　▲ スペイン',steps=stepCopy,attack=japan,defence=spain,positions=ballAt,paths=routes,zoneBox=[117,70,126,91],direction='攻める方向 →',keeperIndex=-1,captionText='FIFAの戦術分析をもとにした概念図です。実際の選手位置や特定の得点場面を再現したものではありません。'}={}) {
 const section=elem('section',null,'japan-counter');
 section.setAttribute('aria-label',name+'の動く図');
 const heading=elem('h3','ピッチで見る：'+name);
 const legend=elem('p',teams+'　⚪ ボール　'+direction,'counter-legend');
 const pitch=svg('svg',{viewBox:'0 0 420 232',role:'img','aria-label':name+'の概念図'});
 const title=svg('title');title.textContent=name+'の'+steps.length+'段階';
 const defs=svg('defs'), marker=svg('marker',{id:id+'-arrow',viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto'});
 marker.append(svg('path',{d:'M0 0L10 5L0 10Z',fill:'#f9ec72'}));defs.append(marker);
 const field=svg('g',{fill:'none',stroke:'#8ab39c','stroke-width':1.25});
 field.append(svg('rect',{x:13,y:14,width:394,height:204,rx:8}),svg('path',{d:'M210 14V218M13 68H61V164H13M407 68H359V164H407'}),svg('circle',{cx:210,cy:116,r:28}));
 const zone=svg('rect',{x:zoneBox[0],y:zoneBox[1],width:zoneBox[2],height:zoneBox[3],rx:8,fill:'#a0e9cc','fill-opacity':'.16',stroke:'#a0e9cc','stroke-dasharray':'4 4'});
 const arrows=svg('g',{fill:'none',stroke:'#f9ec72','stroke-width':3,'stroke-linecap':'round','stroke-dasharray':'6 5','marker-end':'url(#'+id+'-arrow)'});
 pitch.append(title,defs,field,zone,arrows);
 const own=attack[0].map((_,i)=>i===keeperIndex
  ? svg('polygon',{points:'0,-9 9,0 0,9 -9,0',fill:'#f9ec72',stroke:'#523807','stroke-width':2,class:'counter-piece'})
  : svg('circle',{r:7,fill:'#4ce2ff',stroke:'#082c3d','stroke-width':2,class:'counter-piece'}));
 const other=defence[0].map(()=>svg('polygon',{points:'0,-8 8,6 -8,6',fill:'#ff947a',stroke:'#542f22','stroke-width':2,class:'counter-piece'}));
 const ball=svg('circle',{r:4.2,fill:'#fff',stroke:'#202426','stroke-width':1.4,class:'counter-piece counter-ball'});
 pitch.append(...other,...own,ball);
 const explanation=elem('p',null,'counter-explanation');explanation.setAttribute('role','status');explanation.setAttribute('aria-live','polite');
 const actions=elem('div',null,'counter-actions');
 const stages=elem('div',null,'counter-actions counter-stages');
 stages.setAttribute('role','group');stages.setAttribute('aria-label','場面を選ぶ');
 const play=elem('button','再生'), reset=elem('button','最初に戻る');play.type=reset.type='button';
 actions.append(play,reset);
 let step=0, timer=null;
 const stepButtons=steps.map(([label],i)=>{
  const b=elem('button',(i+1)+'. '+label);b.type='button';
  b.addEventListener('click',()=>{stop();draw(i)});return b;
 });
 stages.append(...stepButtons);
 const caption=elem('p',captionText,'counter-caption');
 section.append(heading,legend,pitch,explanation,actions,stages,caption);
 function position(mark,[x,y]){mark.style.transform='translate('+x+'px,'+y+'px)'}
 function draw(next){
  step=next;section.dataset.step=String(next+1);
  own.forEach((p,i)=>position(p,attack[next][i]));
  other.forEach((p,i)=>position(p,defence[next][i]));
  position(ball,positions[next]);
  zone.setAttribute('opacity',next===0?'1':next===1?'.55':'0');
  arrows.replaceChildren(...paths[next].split(' M').map((path,i)=>svg('path',{d:i?'M'+path:path})));
  explanation.textContent=(next+1)+' / '+steps.length+'　'+steps[next][1];
  stepButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
 }
 function stop(){if(timer!==null)window.clearTimeout(timer);timer=null;play.textContent='再生'}
 function schedule(){
  timer=window.setTimeout(()=>{
   if(!section.isConnected){stop();return}
   if(step>=steps.length-1){stop();return}
   draw(step+1);
   if(step===steps.length-1)stop();else schedule();
  },2100);
 }
 play.addEventListener('click',()=>{
  if(timer!==null){stop();return}
  if(step===steps.length-1)draw(0);
  play.textContent='一時停止';schedule();
 });
 reset.addEventListener('click',()=>{stop();draw(0)});
 section.stopCounter=stop;
 draw(0);
 return section;
}
