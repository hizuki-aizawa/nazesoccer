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
  sources:[[tactics,'FIFA：女子ワールドカップの戦術分析']]}
];
export const edges = [
 ['miyazawa','japan-spain-2023','この試合で2得点'],
 ['japan-spain-2023','japan-mid-block','試合で見られた守り方'],
];
