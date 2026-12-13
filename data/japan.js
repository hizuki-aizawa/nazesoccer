const report='https://www.jfa.jp/nadeshikojapan/news/00032558/';
const tactics='https://www.fifatrainingcentre.com/en/game/tournaments/fifa-womens-world-cup/2023/emerging-trends/emerging-trends.php';
export const nodes = [
 {id:'miyazawa',region:'japan',type:'person',title:'宮澤ひなた',year:'2023',x:185,y:458,aliases:'宮沢ひなた みやざわひなた Hinata Miyazawa なでしこ',
  intro:'スペイン戦で2ゴールを決めた日本の選手。',text:'2023年の女子ワールドカップのスペイン戦。宮澤は最初のゴールと3点目を決めた。3点目は、植木理子のパスを受けて相手ゴールへ向かった速攻から生まれた。',
  sources:[[report,'JFA：スペイン戦の試合報告']]},
 {id:'japan-spain-2023',region:'japan',type:'match',title:'なでしこ 4–0 スペイン',year:'2023',x:485,y:458,aliases:'なでしこジャパン 日本女子代表 日本 スペイン 女子ワールドカップ 4-0 July 31 Japan Spain',
  intro:'2023年7月31日、日本はスペインに4対0で勝った。',text:'女子ワールドカップのグループ最終戦。日本は守備からすばやく攻めに転じ、宮澤ひなたの2得点などで勝利。グループ1位で決勝トーナメントへ進んだ。',
  sources:[[report,'JFA：スペイン戦の試合報告']]},
 {id:'japan-mid-block',region:'japan',type:'tactic',title:'中央を閉じて速攻',year:'2023',x:785,y:458,aliases:'日本 なでしこ カウンター 守備 5-4-1 ミドルブロック mid-block',
  intro:'なぜ、守っていたチームが一気にゴールへ進めた？',text:'FIFAの技術分析が取り上げた場面では、日本は5人と4人の列で中央のパスコースを狭め、狙ったタイミングで寄せた。ボールを奪うと守備からすぐ攻撃に切り替えた。試合中ずっと同じ形だったという意味ではない。',
  analysisTitle:'なぜスペイン相手に効いた？',
  analysis:[
   ['スペインが使いたかった中央を閉じた','この試合のスペインは、細かいパスで日本の守備の列の間にボールを入れようとしました。日本は中央の間隔を狭く保ち、パスが入るところを見て複数の選手で寄せました。受ける選手と、その先のパスコースをまとめて狭められるのが、この守り方の強みです。'],
   ['守りが戻る前に、前へ出た','奪ったあと、スペインが守りの形を整える前に前へ運ぶことで、速攻につながりました。JFAの試合報告では、3点目は植木理子のパスから宮澤ひなたが前へ走って決めています。一方、4点目の起点はスローインで、4点すべてが同じ形だったわけではありません。'],
   ['どの相手にも効くわけではない','中央を狭くすると、外側には空間ができやすくなります。相手が逆サイドに素早く展開したり、外からクロスを上げたりするなら、中央だけを閉じても守りきれません。相手が後ろに人数を残す場合も、奪ったあとに走り込める空間は少なくなります。'],
  ],
  sources:[[tactics,'FIFA：日本対スペインの守備と速攻の分析'],[report,'JFA：試合報告と得点経過']]}
];
export const edges = [
 ['miyazawa','japan-spain-2023','この試合で2得点'],
 ['japan-spain-2023','japan-mid-block','試合で見られた守り方'],
];
