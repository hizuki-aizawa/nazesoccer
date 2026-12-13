const barca = 'https://www.fcbarcelona.com/en/guardiolas-barcelona';
const appointment = 'https://www.fcbarcelona.com/en/news/3326425/15-years-since-pep-guardiola-announced-as-fc-barcelona-coach';
const history = 'https://www.fcbarcelona.com/en/news/643923/2008-16-the-best-years-in-our-history';
const rome = 'https://www.uefa.com/newsfiles/UCL/2009/302813_FR.pdf#page=1';
const wembley = 'https://www.uefa.com/uefachampionsleague/news/025d-0f7f9500b15e-f0e6e7aec729-1000--classics-barcelona-vs-united-2011-final/';
const falseNine = 'https://www.uefa.com/uefachampionsleague/news/026d-135a261f0c56-3487bcf3a37c-1000--the-no9s-guardiola-s-double-false-nine-messi-the-origina/';
const bernabeu = 'https://www.fcbarcelona.com/en/football/first-team/noticies/1205417/dese-aniversari-del-2-6-al-bernabeu';
const messiRole = 'https://www.uefa.com/news-media/news/0220-0e9b167587c2-9a1afcb18f2f-1000--in-focus-messi-s-changing-role/';
export const types = { person:'選手・監督', club:'クラブ・育成', match:'試合・大会', tactic:'戦術' };
// x/y are positions in the schematic timeline, not exact time intervals.
export const nodes = [
 {id:'barcelona',type:'club',title:'FCバルセロナ',year:'1992',x:95,y:179,aliases:'ばるせろな バルサ Barça Barcelona',intro:'1992年、欧州の頂点へ。',text:'バルセロナはウェンブリーでクラブ初の欧州チャンピオンズカップ優勝。のちに監督になるグアルディオラも、当時は中盤の選手だった。',sources:[[barca,'FCバルセロナ：グアルディオラ時代'],[wembley,'UEFA：ウェンブリーでの決勝']]},
 {id:'la-masia',type:'club',title:'ラ・マシア',year:'育成年代',x:225,y:93,aliases:'らましあ La Masia 育成 下部組織',intro:'若い才能が育った場所。',text:'メッシ、シャビ、イニエスタはバルセロナの育成組織で成長した。2010年のFIFAバロンドールでは、この3人が最終候補に並んだ。',sources:[[history,'FCバルセロナ：クラブの歴史']]},
 {id:'messi',type:'person',title:'リオネル・メッシ',year:'2008–12',x:386,y:109,aliases:'めっし リオネルメッシ Lionel Messi',intro:'右だけでなく、中央から試合を動かす。',text:'グアルディオラのチームでメッシは前線の中央も担った。ゴール前に居続けるのではなく、ボールを受けるために中盤側へ動く。その動きは周りの選手にもスペースをつくった。',sources:[[falseNine,'UEFA：偽9番の動き']]},
 {id:'guardiola',type:'person',title:'ペップ・グアルディオラ',year:'2008',x:309,y:235,aliases:'ぺっぷ ぐあるでぃおら Josep Pep Guardiola',intro:'中盤の元選手が、今度は監督に。',text:'2008年、バルセロナのトップチーム監督に就任。就任1季目にリーグ、国内カップ、UEFAチャンピオンズリーグの3大会を制した。',sources:[[appointment,'FCバルセロナ：監督就任の回顧']]},
 {id:'midfield',type:'person',title:'シャビとイニエスタ',year:'2008–12',x:510,y:221,aliases:'しゃび いにえすた Xavi Iniesta 中盤',intro:'メッシの後ろで、パスの道をつくる。',text:'中盤のシャビとイニエスタは、メッシと同じ育成組織の出身。2011年の欧州決勝にも3人が先発した。ボールを持つ選手だけでなく、次に受けられる位置へ動く選手にも注目したい。',sources:[[history,'FCバルセロナ：育成出身の3人'],[wembley,'UEFA：2011年決勝']]},
 {id:'false-nine',type:'tactic',title:'偽9番',year:'2009ごろ',x:565,y:85,aliases:'にせきゅうばん にせ9ばん フォルスナイン false nine 0トップ ゼロトップ 戦術',intro:'センターフォワードが、あえてゴールから離れる。',text:'中央のFWが中盤へ下がってパスを受ける。相手のセンターバックが付いていけば、その背後を味方が狙える。付いてこなければ、FWが中盤で前を向きやすくなる。メッシはグアルディオラの下でこの役割を担った。',analysisTitle:'なぜレアル・マドリード相手に効いた？',
  analysis:[
   ['守る側は、メッシについていくか迷う','中央の守備選手がついていくと、最終ラインの背後が空きます。残れば、別の選手が受け渡さない限り、メッシが中盤で前を向けます。'],
   ['アンリが背後を狙える位置にいた','2009年のクラシコで、同点ゴールはメッシが守備の頭上を越すパスを出し、アンリが決めました。メッシが下がるだけでなく、空いた先に走る味方がいたことが大事です。'],
   ['守備が役割を受け渡すなら効きにくい','相手の最終ラインが位置を保ったまま中盤の選手がメッシを受け持つと、背後は空きにくくなります。バルセロナ側も誰も背後へ走らなければ、相手はゴール前を守りやすくなります。'],
  ],sources:[[falseNine,'UEFA：偽9番と本職の9番を比較'],['https://www.uefa.com/news-media/news/01d9-0f85ba57f4ee-b7ad2a390e68-1000--brilliant-barca-stun-madrid-at-the-bernabeu/','UEFA：2009年クラシコの得点経過']]},
 {id:'bernabeu-2009',type:'match',title:'ベルナベウの2–6',year:'2009',x:710,y:105,aliases:'クラシコ レアル・マドリード Bernabéu 2-6 6-2 2009-05-02',intro:'敵地のクラシコで、メッシが前線の中央へ。',text:'2009年5月2日、バルセロナはレアル・マドリードに敵地で6対2で勝利した。グアルディオラがメッシに任せたのは、最前線の中央に張りつかず、中盤側へ下がってボールを受ける役割。この試合は「偽9番」の動きを知る一例だ。',sources:[[bernabeu,'FCバルセロナ：試合の回顧'],[messiRole,'UEFA：メッシの役割の変化']]},
 {id:'rome-2009',type:'match',title:'ローマのCL決勝',year:'2009',x:690,y:201,aliases:'ローマ UEFA チャンピオンズリーグ UCL Manchester United 2009 マンチェスター',intro:'バルセロナ 2–0 マンチェスター・ユナイテッド。',text:'エトーが先制し、メッシが70分に追加点。グアルディオラはトップチーム監督としての最初のシーズンに、欧州のタイトルを獲得した。',sources:[[rome,'UEFA公式試合記録（PDF）']]},
 {id:'six-trophies',type:'match',title:'1年で6つのタイトル',year:'2009',x:717,y:320,aliases:'6冠 六冠 三冠 クラブワールドカップ',intro:'ひとつの年に、国内と世界のタイトルを積み上げた。',text:'リーグ、国王杯、欧州CLに加えて、スペインと欧州のスーパーカップ、クラブワールドカップを制覇。季節をまたぐ大会でも勝ち、2009年の暦年で6冠となった。',sources:[[barca,'FCバルセロナ：2009年の6冠']]},
 {id:'wembley-2011',type:'match',title:'ウェンブリーのCL決勝',year:'2011',x:882,y:123,aliases:'ウェンブリー UEFA チャンピオンズリーグ UCL Manchester United 2011 マンチェスター',intro:'再戦はバルセロナが3–1で勝利。',text:'2009年と同じ相手との決勝。ペドロ、メッシ、ビジャが得点した。先発にはメッシだけでなく、シャビとイニエスタも名を連ねた。',sources:[[wembley,'UEFA：2011年決勝の回顧']]},
 {id:'pep-era',type:'club',title:'ペップ時代の4年間',year:'2008–12',x:888,y:282,aliases:'黄金期 黄金時代 総まとめ 2012 4年',intro:'2008年の就任から2012年まで、ひとつの時代をたどる。',text:'グアルディオラが指揮した4シーズンの中に、就任初年度の3冠、2009年の6冠、2011年の欧州制覇がある。別々の点をつないで、変化を見てみよう。',sources:[[barca,'FCバルセロナ：グアルディオラ時代の年表']]}
];
export const edges = [
 ['barcelona','la-masia','クラブの育成'],['barcelona','guardiola','元所属選手'],['la-masia','messi','育成出身'],['la-masia','midfield','育成出身'],['guardiola','messi','監督と選手'],['guardiola','false-nine','戦術で起用'],['messi','false-nine','担った役割'],['messi','rome-2009','決勝で得点'],['midfield','wembley-2011','決勝に先発'],['false-nine','bernabeu-2009','この試合で起用'],['rome-2009','six-trophies','6冠の一つ'],['rome-2009','wembley-2011','同じ相手と再戦'],['six-trophies','pep-era','4年間の節目'],['wembley-2011','pep-era','4年間の節目']
];
