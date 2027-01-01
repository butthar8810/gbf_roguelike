// 画面間で共有する定数、セーブキーとゲーム状態

/*****************************************************************************/
/* ステージ情報
/*****************************************************************************/
const stageLevel = {boss: 3, special: 2, normal: 1, test: 0};
const rewardType = {potion: 'potion', money: 'money', card: 'card', artifact: 'artifact', boss: 'bossArtifact'};
const stages = {
	boss: {name: 'ボス戦闘', weight: 0, image: 'images/map/boss.png'},
	gift: {name: '宝箱', weight: 0, image: 'images/map/gift.png'},
	shop: {name: 'ショップ', weight: 5, image: 'images/map/shop.png'},
	rest: {name: '休憩', weight: 12, image: 'images/map/rest.png'},
	event: {name: 'イベント', weight: 22, image: 'images/map/event.png'},
	special: {name: '強敵戦闘', weight: 8, image: 'images/map/special.png'},
	normal: {name: '通常戦闘', weight: 53, image: 'images/map/normal.png'},
	test: {name: 'TEST戦闘', weight: 0, image: 'images/map/test.png'},
};
const battleArea = {
	stage1: 'images/stage1.jpg',
	stage2: 'images/stage2.jpg',
	stage3: 'images/stage3.jpg',
	stage4: 'images/stage4.jpg',
};

/*****************************************************************************/
/* ステータス情報
/*****************************************************************************/
const statusType = {buff: 'バフ', debuff: 'デバフ', dead: '討伐'};
// IDは「種別（0：バフ、1：デバフ）＋期間（0：永続、1：ターン制、2：1ターン限定）＋区分内の連番」。
// 永続には回数消費や条件達成で消える効果、1ターン限定には次ターン開始時に解決する効果も含む。
// 他の状態名を含む説明は、buffStatus の初期化後に参照できるよう get effect() で取得する。
const buffStatus = {
	// バフ：永続（00xx）
	attackUp: {id: '0001', type: statusType.buff, name: '攻撃力アップ', amount: '', effect: '攻撃ダメージが+{X}。', image: 'images/status/status_1001.png'},
	dexterity: {id: '0002', type: statusType.buff, name: '回避率アップ', amount: '', effect: 'カードから得られるブロックが+{X}。', image: 'images/status/status_1566.png'},
	counter: {id: '0003', type: statusType.buff, name: 'カウンター', amount: '', effect: '攻撃を受けるたび、攻撃を行った敵に{X}ダメージを与える。', image: 'images/status/status_1541.png'},
	bahamut: {id: '0004', type: statusType.buff, name: '創世の翼', amount: '', effect: 'ブロックを得るたび、ランダムな敵に{X}ダメージを与える。', image: 'images/status/status_7467.png'},
	compensation: {id: '0005', type: statusType.buff, name: '血の代償', amount: '', get effect(){ return `カードのプレイによってHPが失われるたび、${buffStatus.attackUp.name}{X}を得る。`; }, image: 'images/status/status_6568.png'},
	barrage: {id: '0006', type: statusType.buff, name: '弾幕', amount: '', effect: '状態異常を引くたび、敵全体に{X}ダメージを与える。', image: 'images/status/status_14311.png'},
	adversity: {id: '0007', type: statusType.buff, name: '逆境', amount: '', effect: '状態異常を引くたび、カードを{X}枚引く。', image: 'images/status/status_1181.png'},
	painless: {id: '0008', type: statusType.buff, name: '無痛', amount: '', effect: 'カードを廃棄するたび、{X}ブロックを得る。', image: 'images/status/status_6083.png'},
	eye: {id: '0009', type: statusType.buff, name: '慧眼', amount: '', effect: 'カードを廃棄するたび、カードを{X}枚引く。', image: 'images/status/status_7122.png'},
	energized: {id: '0010', type: statusType.buff, name: '活性化', amount: '', effect: 'ターン開始時、{X}エナジーを得る。', image: 'images/status/status_1638.png'},
	hero: {id: '0011', type: statusType.buff, name: '英雄の盾', amount: '', effect: 'ターン開始時にブロック値を失わない。', image: 'images/status/status_7343.png'},
	end: {id: '0012', type: statusType.buff, name: '果ての力', amount: '', get effect(){ return `ターン開始時に、${buffStatus.attackUp.name}{X}を得る。`; }, image: 'images/status/status_7980_1.png'},
	hrunting: {id: '0013', type: statusType.buff, name: 'フルンティング', amount: '', effect: 'ターン開始時に、HPを1失いカードを{X}枚引く。', image: 'images/status/status_3170.png'},
	grudge: {id: '0014', type: statusType.buff, name: '怨念', amount: '', get effect(){ return `ターン開始時に、敵全体に${buffStatus.poison.name}{X}を与える。`; }, image: 'images/status/status_1527.png'},
	barrier: {id: '0015', type: statusType.buff, name: 'バリア', amount: '', effect: 'ターン終了時、{X}ブロックを得る。', image: 'images/status/status_1314.png'},
	rage: {id: '0016', type: statusType.buff, name: '激怒', amount: '', get effect(){ return `ターン終了時、${buffStatus.attackUp.name}{X}を得る。`; }, image: 'images/status/status_9999_2.png'},
	madness: {id: '0017', type: statusType.buff, name: '狂化', amount: '', effect: 'ターン終了時にHPを1失い、すべての敵に{X}ダメージを与える。', image: 'images/status/status_3191.png'},
	sacred: {id: '0018', type: statusType.buff, name: '禁聖', amount: '', effect: '「スキル」がエナジーを消費しない。プレイした「スキル」は廃棄する。', image: 'images/status/status_7758.png'},
	hitRate: {id: '0019', type: statusType.buff, name: '命中率アップ', amount: '', effect: 'ナイフが{X}の追加ダメージを与える。', image: 'images/status/status_1057.png'},
	infinite: {id: '0020', type: statusType.buff, name: '無限の飛刃', amount: '', effect: 'ターン開始時に、ナイフを{X}枚手札に加える。', image: 'images/status/status_7769_1.png'},
	repair: {id: '0021', type: statusType.buff, name: '再利用', amount: '', effect: 'ターン終了時に、カードを{X}枚保留する。', image: 'images/status/status_1609.png'},
	caitSea: {id: '0022', type: statusType.buff, name: 'ケット・シー', amount: '', effect: 'ターン開始時に、カードを{X}枚引き、{X}枚捨てる。', image: 'images/status/status_3030.png'},
	Parazonium: {id: '0023', type: statusType.buff, name: 'パラゾニウム', amount: '', effect: 'カードを1枚プレイするたび、敵全体に{X}ダメージを与える。', image: 'images/status/status_6993.png'},
	lamentation: {id: '0024', type: statusType.buff, name: '調停の翼', amount: '', effect: 'カードを1枚プレイするたび、{X}ブロックを得る。', image: 'images/status/status_1534_6.png'},
	lich: {id: '0025', type: statusType.buff, name: '不死王の刃', amount: '', get effect(){ return `「アタック」でダメージを与えるたび、${buffStatus.poison.name}{X}を与える。`; }, image: 'images/status/status_3126.png'},
	mount: {id: '0026', type: statusType.buff, name: '弱体無効', amount: '', effect: 'デバフを{X}回無効化。', image: 'images/status/status_1003.png'},
	extinction: {id: '0027', type: statusType.buff, name: '滅尽', amount: '', effect: '敵にデバフを与えると、{X}ダメージを与える。', image: 'images/status/status_6826_1.png'},
	cosmic: {id: '0028', type: statusType.buff, name: '均衡の秩序', amount: '', effect: 'このターンにカードを5枚プレイするたび、敵全体に{X}ダメージを与える。', image: 'images/status/status_3295.png'},
	moon: {id: '0029', type: statusType.buff, name: '月の雫', amount: '', effect: 'ターン開始時、{X}枚のランダムな無色のカードを手札に加える。', image: 'images/status/status_6427.png'},
	deathcannon: {id: '0030', type: statusType.buff, name: '砲撃', amount: '', effect: 'ターン開始時、山札の上から{X}枚のカードをプレイする。', image: 'images/status/status_6622.png'},
	firstAttackUp: {id: '0031', type: statusType.buff, name: '追撃', amount: '', effect: '次にプレイするアタックが{X}の追加ダメージを与える。', image: 'images/status/status_1383.png'},
	armor: {id: '0032', type: statusType.buff, name: 'アーマー', amount: '', get effect(){ return `ターン終了時、{X}ブロックを得る。攻撃によってHPを失うたび、${buffStatus.armor.name}が1減少。`; }, image: 'images/status/status_6549.png'},
	illusion: {id: '0033', type: statusType.buff, name: '幻影', amount: '', effect: '次のHPの喪失を{X}回防ぐ。', image: 'images/status/status_1313.png'},
	// エネミー専用
	pollen: {id: '0034', type: statusType.buff, name: '花粉', amount: '', get effect(){ return `死亡時、プレイヤーに${buffStatus.defenseDown.name}{X}を与える。`; }, image: 'images/status/status_7176.png'},
	strategy: {id: '0035', type: statusType.buff, name: '戦略', amount: '', get effect(){ return `「スキル」を1枚プレイするたび、${buffStatus.attackUp.name}{X}を得る`; }, image: 'images/status/status_6022_1.png'},
	tears: {id: '0036', type: statusType.buff, name: '涙の護り', amount: '', effect: 'ターン開始時にブロック値を失わない。', image: 'images/status/status_7343.png'},
	modeShift: {id: '0037', type: statusType.buff, name: '態勢変化', amount: '', effect: 'あと{X}ダメージで行動を変更し、20ブロックを得る。', image: 'images/status/status_6271.png'},
	sharpArmor: {id: '0038', type: statusType.buff, name: '反撃装甲', amount: '', effect: 'アタックを1枚使うたびに{X}ダメージを返す。ブロック可能。', image: 'images/status/status_7485_1.png'},
	slimeSplit: {id: '0039', type: statusType.buff, name: '分裂', amount: '', effect: 'HPが{X}以下になると、次の行動で残りHPを引き継いだ2体に分裂する。', image: 'images/status/status_1073.png'},
	flight: {id: '0040', type: statusType.buff, name: '飛行', amount: '', get effect(){ return `アタックのダメージを半減する。このターン中にあと{X}回アタックでHPを失うと${buffStatus.fainting.name}する。`; }, image: 'images/status/status_6480.png'},
	training: {id: '0041', type: statusType.buff, name: '反応硬化', amount: '', effect: 'アタックでHPを失うたびに{X}ブロックを得て、獲得量が1増える。毎ターン3に戻る。', image: 'images/status/status_3164.png'},
	// 実装待ち
	anger: {id: '0043', type: statusType.buff, name: '怒り', amount: '', get effect(){ return `アタックでHPを失うたび、${buffStatus.attackUp.name}{X}を得る。`; }, image: 'images/status/status_1463.png'},
	minion: {id: '0044', type: statusType.buff, name: 'ミニオン', amount: '', effect: '召喚した敵が倒されると逃走する。', image: 'images/status/status_31.png'},
	painfulStab: {id: '0045', type: statusType.buff, name: '苦痛の一撃', amount: '', effect: '攻撃で相手のHPを減らすたび、相手の捨て札に負傷を1枚加える。', image: 'images/status/status_3360.png'},
	stasis: {id: '0046', type: statusType.buff, name: '吸収', amount: '', effect: '撃破時に奪ったカードを返す。', image: 'images/status/status_1188_1.png'},
	lifeLink: {id: '0047', type: statusType.buff, name: 'ライフリンク', amount: '', effect: '仲間が生存している場合、倒されても2ターン後に最大HPの半分で復活する。', image: 'images/status/status_1273.png'},
	explosive: {id: '0048', type: statusType.buff, name: '爆発', amount: '', effect: 'あと{X}ターンで自爆し、30ダメージを与える。', image: 'images/status/status_7392.png'},
	shifting: {id: '0049', type: statusType.buff, name: '変化', amount: '', get effect(){ return `HPを失うたび、このターン中だけ失った値と同じ量の${buffStatus.attackDown.name}を得る。`; }, image: 'images/status/status_9999.png'},
	reactive: {id: '0050', type: statusType.buff, name: '反応性', amount: '', effect: 'アタックでHPを失うたび、次の行動を変更する。', image: 'images/status/status_5027.png'},
	sleepingBoss: {id: '0051', type: statusType.buff, name: '眠り', amount: '', effect: 'HPが0になると一度だけ全回復して復活する。', image: 'images/status/status_1263.png'},
	curiosity: {id: '0052', type: statusType.buff, name: '好奇心', amount: '', get effect(){ return `パワーをプレイするたび、${buffStatus.attackUp.name}{X}を得る。`; }, image: 'images/status/status_9999_2.png'},
	bossRegen: {id: '0053', type: statusType.buff, name: '再生', amount: '', effect: '毎ターン終了時にHPを{X}回復する。', image: 'images/status/status_2.png'},
	backAttack: {id: '0055', type: statusType.buff, name: 'バックアタック', amount: '', effect: '背後からの攻撃ダメージが1.5倍になる。', image: 'images/status/status_1001.png'},
	beatOfDeath: {id: '0056', type: statusType.buff, name: '死の鼓動', amount: '', effect: 'カードをプレイするたび、プレイヤーに{X}ダメージを与える。ブロック可能。', image: 'images/status/status_83.png'},
	timeWarp: {id: '0054', type: statusType.buff, name: 'タイムワープ', amount: '', get effect(){ return `累計12枚プレイするたび、${buffStatus.attackUp.name}2を得てプレイヤーのターンを終了する。`; }, image: 'images/status/status_5017.png'},

	// バフ：ターン制（01xx）
	defenseUp: {id: '0101', type: statusType.buff, name: '防御力アップ', amount: '', effect: 'アタックで受けるダメージが50%減少。{X}ターン有効。', image: 'images/status/status_1019.png'},
	Ereshkigal: {id: '0102', type: statusType.buff, name: 'エレシュキガル', amount: '', get effect(){ return `ターン開始時、${buffStatus.doubleDamage.name}を得る。{X}ターン有効。`; }, image: 'images/status/status_1413_8.png'},
	// ポーションの再生は毎ターン回復量が1減る。
	regen: {id: '0103', type: statusType.buff, name: '再生', effect: 'ターン終了時にHPを{X}回復し、効果量が1減る。', image: 'images/status/status_2.png'},
	damageCut: {id: '0104', type: statusType.buff, name: 'ダメージカット', amount: '', effect: 'すべてのダメージとHPを失う効果を1に軽減する。{X}ターン有効。', image: 'images/status/status_1019_0_1000.png'},
	// 爆弾は固定3ターン。
	bomb40: {id: '0105', type: statusType.buff, name: '爆弾', amount: '', effect: '{X}ターン経過後、40ダメージを与える。', image: 'images/status/status_8210.png'},
	bomb50: {id: '0106', type: statusType.buff, name: '爆弾', amount: '', effect: '{X}ターン経過後、50ダメージを与える。', image: 'images/status/status_8210.png'},

	// バフ：1ターン限定（02xx）
	reflection: {id: '0201', type: statusType.buff, name: '反射', amount: '', effect: '攻撃を受けるたび、攻撃した敵に{X}ダメージを与える。1ターン有効。', image: 'images/status/status_1062_3.png'},
	wind: {id: '0202', type: statusType.buff, name: '風の障壁', amount: '', effect: '「アタック」をプレイするたび{X}ブロックを得る。1ターン有効。', image: 'images/status/status_6132_4.png'},
	attackCombo: {id: '0203', type: statusType.buff, name: '連撃アップ(アタック)', amount: '', effect: '次の{X}枚の「アタック」を2回プレイする。1ターン有効。', image: 'images/status/status_1004.png'},
	skillCombo: {id: '0204', type: statusType.buff, name: '連撃アップ(スキル)', amount: '', effect: '次の{X}枚の「スキル」を2回プレイする。1ターン有効。', image: 'images/status/status_7980_3.png'},
	activity: {id: '0205', type: statusType.buff, name: '活性', amount: '', effect: '次のターン開始時、{X}エナジーを得る。1ターン有効', image: 'images/status/status_1638.png'},
	lightWall: {id: '0206', type: statusType.buff, name: '光の盾', amount: '', effect: 'ターン開始時にブロック値を失わない。1ターン有効', image: 'images/status/status_7343.png'},
	nextTurnBlock: {id: '0207', type: statusType.buff, name: '次ターンブロック', amount: '', effect: '次ターン開始時、ブロック{X}を得る。1ターン有効', image: 'images/status/status_1075.png'},
	nextTurnDraw: {id: '0208', type: statusType.buff, name: 'ヘイスト', amount: '', effect: 'ターン開始時、{X}枚のカードを引く。1ターン有効。', image: 'images/status/status_1058.png'},
	reproduction: {id: '0209', type: statusType.buff, name: '複製', amount: '', effect: '次のターン開始時、選択したカードを{X}枚手札に加える。1ターン有効', image: 'images/status/status_6393.png'},
	doubleDamage: {id: '0210', type: statusType.buff, name: 'ダブルアタック', amount: '', effect: 'アタックのダメージが2倍になる。1ターン有効', image: 'images/status/status_7608.png'},
	// ポーションで付与する効果。
	duplicate: {id: '0211', type: statusType.buff, name: '二重詠唱', effect: 'このターン、次の{X}枚を2回プレイする。', image: 'images/status/status_1004.png'},
	// ターン終了時に1回だけ回復する再生。
	regeneration: {id: '0212', type: statusType.buff, name: '再生', amount: '', effect: 'ターン終了時、HPを{X}回復する。', image: 'images/status/status_2.png'},
	// 実装待ち：説明文に基づき1ターン限定に分類
	invincible: {id: '0213', type: statusType.buff, name: '無敵', amount: '', effect: 'このターン中に減らせるHPは、残り{X}。', image: 'images/status/status_62.png'},

	// デバフ：永続（10xx）
	attackDown: {id: '1001', type: statusType.debuff, name: '攻撃力ダウン', amount: '', effect: '攻撃ダメージが-{X}。', image: 'images/status/status_1010.png'},
	dexterityDown: {id: '1002', type: statusType.debuff, name: '回避率ダウン', amount: '', effect: 'カードから得られるブロックが-{X}。', image: 'images/status/status_1566_2.png'},
	autophagy: {id: '1003', type: statusType.debuff, name: '自壊因子', amount: '', effect: 'この敵が死亡した時、その最大HPの{X}倍に等しいダメージを敵全体に与える。', image: 'images/status/status_3096.png'},
	slowing: {id: '1004', type: statusType.debuff, name: '鈍化', amount: '', get effect(){ return `ターン終了時に${buffStatus.dexterityDown.name}1を得る。`; }, image: 'images/status/status_3270.png'},
	confusion: {id: '1005', type: statusType.debuff, name: '混乱', amount: '', effect: 'ドロー時にコストを0～3に変更する。Xと使用不可カードは対象外。解除後も変更済みのコストは残る。', image: 'images/status/status_1408.png'},
	hex: {id: '1006', type: statusType.debuff, name: '呪詛', amount: '', effect: 'アタック以外のカードをプレイするたびに、山札にめまいを1枚混ぜる。', image: 'images/status/status_12.png'},
	// 未実装
	heat: {id: '1007', type: statusType.debuff, name: '灼熱', amount: '', effect: 'カードをプレイするたび、あなたは{X}ダメージを受ける。', image: 'images/status/status_83.png'},
	// 未実装：期間未設定のため永続に仮分類
	petrification: {id: '1008', type: statusType.debuff, name: '石化', amount: '', effect: '', image: 'images/status/status_1241.png'},
	constricted: {id: '1009', type: statusType.debuff, name: '締め付け', amount: '', effect: 'ターン終了時に{X}ダメージを受ける。', image: 'images/status/status_1103.png'},
	surrounded: {id: '1011', type: statusType.debuff, name: '包囲', amount: '', effect: '対象を指定してカードやポーションを使うと相手の方を向く。片方を倒すまで白煙弾を使用できない。', image: 'images/status/status_12.png'},
	slow: {id: '1010', type: statusType.debuff, name: 'スロー', amount: '', effect: 'このターンにプレイされたカード1枚につき、次のアタックで受けるダメージが10%ずつ増加する。', image: 'images/status/status_3270.png'},

	// デバフ：ターン制（11xx）
	defenseDown: {id: '1101', type: statusType.debuff, name: '防御力ダウン', amount: '', effect: 'アタックで受けるダメージが50%増加。{X}ターン有効。', image: 'images/status/status_1020.png'},
	frail: {id: '1102', type: statusType.debuff, name: '脆弱化', amount: '', effect: 'カードから得られるブロックが25%減少。{X}ターン有効。', image: 'images/status/status_1011.png'},
	weak: {id: '1103', type: statusType.debuff, name: '攻撃力減少', amount: '', effect: 'アタックで与えるダメージが25%減少。{X}ターン有効。', image: 'images/status/status_1428.png'},
	poison: {id: '1104', type: statusType.debuff, name: '毒', amount: '', get effect(){ return `ターン開始時、HPを{X}失い、${buffStatus.poison.name}が1減少。`; }, image: 'images/status/status_8.png'},
	attackSealed: {id: '1105', type: statusType.debuff, name: 'アタック封印', amount: '', effect: '{X}ターンの間「アタック」をプレイできない。', image: 'images/status/status_111.png'},
	sleep: {id: '1106', type: statusType.debuff, name: '眠り', amount: '', effect: 'この敵はまだ目覚めていない…', image: 'images/status/status_6327.png'},
	noBlock: {id: '1107', type: statusType.debuff, name: 'ブロック不可', amount: '', effect: 'カードからブロックを得られない。{X}ターン有効。', image: 'images/status/status_6765.png'},
	Fading: {id: '1108', type: statusType.debuff, name: '死の宣告', amount: '', effect: '{X}ターン経過後、死亡する。', image: 'images/status/status_100.png'},
	drawReduction: {id: '1109', type: statusType.debuff, name: 'ドロー減少', amount: '', effect: 'ターン開始時に引くカードが1枚減る。{X}ターン有効。', image: 'images/status/status_3170.png'},

	// デバフ：1ターン限定（12xx）
	noDraw: {id: '1201', type: statusType.debuff, name: 'ショート', amount: '', effect: 'ターン終了時までカードが引けない。1ターン有効', image: 'images/status/status_1472.png'},
	invalidAttackUp: {id: '1202', type: statusType.debuff, name: '攻UP削除', amount: '', get effect(){ return `ターン終了時、${buffStatus.attackUp.name}を{X}下げる`; }, image: 'images/status/status_9999.png'},
	invalidAttackDown: {id: '1203', type: statusType.debuff, name: '攻Down削除', amount: '', get effect(){ return `ターン終了時、${buffStatus.attackDown.name}を{X}下げる`; }, image: 'images/status/status_9999_2.png'},
	suffocation: {id: '1204', type: statusType.debuff, name: '窒息', amount: '', effect: 'カードをプレイするたび、HPを{X}失う。1ターン有効', image: 'images/status/status_1103.png'},
	fainting: {id: '1205', type: statusType.debuff, name: '気絶', amount: '', effect: '行動を制限された状態。1ターン有効', image: 'images/status/status_1412.png'},
	invalidDexterity: {id: '1206', type: statusType.debuff, name: '回避率UP削除', get effect(){ return `ターン終了時、${buffStatus.dexterity.name}を{X}失う。`; }, image: 'images/status/status_9999.png'},
};

// ステータス：志望
const dead = {id: '9999', type: statusType.dead, name: '討伐', amount: 1, effect: '討伐状態', image: ''};

/*****************************************************************************/
/* プレイヤー情報
/*****************************************************************************/
const selectCharacter = {
	gran:	{name: 'グラン', maxHP: 80, money: 99},
	djeeta:	{name: 'ジータ', maxHP: 75, money: 99}
};

/*****************************************************************************/
/* グローバル定数
/*****************************************************************************/
const fixedStageBoss = 0;
const fixedStageRest = 1;
const fixedStageGift = 7;
const fixedStageNormal = 15;
const initialHandNum = 5;
const initialEnergy = 3;
const initialMap = {row: 16, column: 5};
const maxHandCardNum = 10;
const mapColumns = 7;
const mapRouteCount = 6;
const mapTopMargin = 105;
const mapRowHeight = 116;
const mapRows = 16;
const cardPlay = true;
const otherPaly = false;
const omenFadeInWaitTime = 1000;
const omenFadeOutWaitTime = 1000;
const moneyReward = {
	normal: {min: 10, max: 20},
	special: {min: 25, max: 35},
	boss: {min: 95, max: 105},
};
/*****************************************************************************/
/* ローカルストレージのキー
/*****************************************************************************/
const keySelectChara = 'Babu.Select.Chara';
const keyContinueFlag = 'Babu.Continue.Flag';// 途中プレイがあるかのフラグ
const keyContinueReady = 'Babu.Continue.Ready';
const keyContinueArtifact = 'Babu.Continue.Artifact';
const keyContinuePlayerStatus = 'Babu.Continue.Player.Status';
const keyContinueMap = 'Babu.Continue.Map';
const keyContinueCurrentMap = 'Babu.Continue.Current.Map';
const keyContinuePotions = 'Babu.Continue.Potions';
const keyContinueKeys = 'Babu.Continue.Tower.Keys';
const keyContinueClearedTowers = 'Babu.Continue.Tower.Cleared';
const keyContinueTowerStartCount = 'Babu.Continue.Tower.Start.Count';
const keyContinueTowerBoss = 'Babu.Continue.Tower.Boss';
const keyContinueBattleCount = 'Babu.Continue.Battle.Count';
const keyContinueOriginalDeck = 'Babu.Continue.Original.Deck';
const keyContinueShopLineup = 'Babu.Continue.Shop.Lineup';
const keyRoomHistory = 'Babu.Continue.RoomHistory';
const keyContinueEvent = 'Babu.Continue.Event';
const keyRoomNote = 'Babu.RoomNote';
const keyContinueTreasure = 'Babu.Continue.Treasure';
const keyContinueTemporary = 'Babu.Continue.Temporary';
const keyContinueArtifactPhase = 'Babu.Continue.Artifact.Phase';
const keyContinueArtifactReward = 'Babu.Continue.Artifact.Reward';
// 戦闘用ストレージキー
const keyContinueDeck = 'Babu.Continue.Deck';
const keyContinueHand = 'Babu.Continue.Hand';
const keyContinueTrash = 'Babu.Continue.Trash';
const keyContinuePlayArea = 'Babu.Continue.Play.Area';
const keyContinueDiscard = 'Babu.Continue.Discard';
const keyContinueStack = 'Babu.Continue.Stack';
const keyContinueTurn = 'Babu.Continue.Turn';
const keyContinueEnemy = 'Babu.Continue.Enemy';
const keyContinueLevel = 'Babu.Continue.Level';
const keyContinueReward = 'Babu.Continue.Reward';
const keyContinueHold = 'Babu.Continue.hold';
const keyContinuePhase = 'Babu.Continue.Phase';
const keyContinueChoice = 'Babu.Continue.Choice.Card';

/*****************************************************************************/
/* フェイズ定数
/*****************************************************************************/
const continueFlag = {
	ready: '初期ボーナス',
	outGame: '道中',
	inGame: 'バトル中',
	clear: 'クリア',
	defeat: '敗北',
	eventArea: 'イベントエリア',
	restArea: '休憩エリア',
	shopArea: 'ショップエリア',
	giftArea: '宝箱エリア',
};

const phase = {
	action: 'アクションフェイズ',
	enemy: 'エネミーフェイズ',
	trash: 'トラッシュフェイズ', // 手札を捨て札に
	twoTrash: '2トラッシュフェイズ', // 手札を捨て札に
	threeTrash: '3トラッシュフェイズ', // 手札を捨て札に
	selectTrashAndDraw: '好きなカードをトラッシュフェイズ', // 手札を捨て札に
	discard: '廃棄フェイズ', // 手札を廃棄
	threeDiscard: '3枚廃棄フェイズ', // 手札を廃棄
	fiveDiscard: '5枚廃棄フェイズ', // 手札を廃棄
	restore: 'レストアフェイズ', // 捨て札をデッキに
	reuseToHand: 'リユースフェイズ', // 廃棄札を手札に
	searchAttackToHand: 'アタックサーチフェイズ', // デッキから手札に
	searchSkillToHand: 'スキルサーチフェイズ', // デッキから手札に
	upGrade: 'アップグレードフェイズ', // 手札をアップグレード
	unshiftDeck: 'アンシフトデッキフェイズ', // 手札をデッキに
	unshiftDeckAndZero: 'アンシフトデッキアンドゼロフェイズ', // 手札をデッキに
	pushDeckAndZero: 'プッシュデッキアンドゼロフェイズ', // 手札をデッキに
	selectPushDeckAndZero: '好きなカードをプッシュデッキアンドゼロフェイズ', // 手札をデッキに
	reproductionToHand: '複製フェイズ', // 複製を手札に
	twoReproductionToHand: '2枚複製フェイズ', // 複製を手札に
	reproductionToNextTurn: 'ミラーフェイズ', // 複製をミラーエリアに
	repair: 'リペアフェイズ', // 保留カード選定
	caitSea: 'ケットシーフェイズ', // 捨てるカード選定
	choiceExclusiveCards: '専用3枚カード選択フェイズ', //3枚生成＆選択
	choiceCommonCards: '共通3枚カード選択フェイズ', //3枚生成＆選択
};

const artifactPhase = {
	twoRemove: 'ナーヴマテリアルフェイズ',
	changeAndUpgrade: '祖なる欠片フェイズ',
	reproduction: '魔獄のエンブレムフェイズ',
};
/*****************************************************************************/
/* グローバル変数
/*****************************************************************************/
let myArtifacts = [];
let tmpArea = [];
// アウトゲーム
let currentMap = {};
let map = [];
let myOriginalDeck = [];
const mapHistory = [];
let battleCount = 0;
// インゲーム
const playerStatus = {
	remainHP: 0,
	maxHP: 0,
	money: 0,
	remainEnergy: 0,
	maxEnergy: 3,
	block: 0,
	statuses: [],
	Count: {
		deleteServiceCount: 0,
		HPDownCount: 0,
		trashCountPerTurn: 0,
		playCardPerTurn: 0,
		playAttackPerTurn: 0,
		playSkillPerTurn: 0,
		playPowerPerTurn: 0,
	}
};
let myDeck = [];
let myHand = [];
let myTrash = [];
let playArea = [];
let discard = [];
let stackCards = [];
let holdCard = [];
let currentTurn = 0;
let isDefeated = false;
let currentEnemies = [];
let currentTarget = {};
let currentLevel = -1;
let rewards = [];
let currentPhase = phase.action;
// カード処理用キュー
const moonQueue = [];
const cannonQueue = [];
const drawCardQueue = [];
// 各種フラグ
let enemyAttackWaitFlag = false;
let allDefeatedFlag = false;
let attackTwiceFlag = false;
// promiseオブジェクト
let cardDrawPromise = Promise.resolve();
let cardTrashPromise = Promise.resolve();
let cardDiscardPromise = Promise.resolve();
let cardRestorePromise = Promise.resolve();
let cardRemovePromise;
let cardShowPromise = Promise.resolve();
let cardAddHandPromise = Promise.resolve();
let cardAddTrashPromise = Promise.resolve();
let cardAddDeckPromise = Promise.resolve();
let playerAttackPromise = Promise.resolve();
let playerAbnormalityPromise = Promise.resolve();
let playerGetBlockPromise = Promise.resolve();
let enemyAttackPromise = Promise.resolve();
let enemyAbnormalityPromise = Promise.resolve();
let enemyGetBlockPromise = Promise.resolve();
let enemyDefeatedPromise = Promise.resolve();
