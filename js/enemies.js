// 敵の定義、編成、行動決定と戦闘処理

/*****************************************************************************/
/* エネミー情報
/*****************************************************************************/
const enemyList = {
	Test: createEnemy({
		name: 'ういなす',
		size: 'small',
		minHP: 10,
		maxHP: 15,
		image: 'images/enemy/small/uinasu_wind.png',
		actionAlgorithm: 'actionTEST',
	}),
	AcidS: createEnemy({
		name: 'アシッドスライムS',
		size: 'small',
		minHP: 8,
		maxHP: 12,
		image: 'images/enemy/gifs/kingbronze.gif',
		actionAlgorithm: 'actionTowerSlime',
		actionCount: {color: 'bronze', rank: 'S'},
	}),
	SpikeS: createEnemy({
		name: 'スパイクスライムS',
		size: 'small',
		minHP: 10,
		maxHP: 14,
		image: 'images/enemy/gifs/kingsilver.gif',
		actionAlgorithm: 'actionTowerSlime',
		actionCount: {color: 'silver', rank: 'S'},
	}),
	AcidM: createEnemy({
		name: 'アシッドスライムM',
		size: 'middle',
		minHP: 28,
		maxHP: 32,
		image: 'images/enemy/gifs/kingbronze.gif',
		actionAlgorithm: 'actionTowerSlime',
		actionCount: {color: 'bronze', rank: 'M'},
	}),
	SpikeM: createEnemy({
		name: 'スパイクスライムM',
		size: 'middle',
		minHP: 28,
		maxHP: 32,
		image: 'images/enemy/gifs/kingsilver.gif',
		actionAlgorithm: 'actionTowerSlime',
		actionCount: {color: 'silver', rank: 'M'},
	}),
	AcidL: createEnemy({
		name: 'アシッドスライムL',
		size: 'tall',
		minHP: 65,
		maxHP: 69,
		image: 'images/enemy/gifs/kingbronze.gif',
		actionAlgorithm: 'actionTowerSlime',
		actionFirst: 'setupLargeSlime',
		actionCount: {color: 'bronze', rank: 'L'},
	}),
	SpikeL: createEnemy({
		name: 'スパイクスライムL',
		size: 'tall',
		minHP: 64,
		maxHP: 70,
		image: 'images/enemy/gifs/kingsilver.gif',
		actionAlgorithm: 'actionTowerSlime',
		actionFirst: 'setupLargeSlime',
		actionCount: {color: 'silver', rank: 'L'},
	}),
	Hornbird: createEnemy({
		name: 'ホーンバード',
		size: 'small',
		minHP: 25,
		maxHP: 31,
		image: 'images/enemy/small/Bird_Hornbird.png',
		actionAlgorithm: 'actionHornbird',
		initialStatus: [{...buffStatus.flight, amount: 3}],
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	BelleSylphid: createEnemy({
		name: 'シルフィードベル',
		size: 'small',
		minHP: 68,
		maxHP: 72,
		image: 'images/enemy/small/BelleSylphid.png',
		actionAlgorithm: 'actionPincer',
		initialStatus: [{...buffStatus.armor, amount: 14}],
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	Lamia: createEnemy({
		name: 'ラミア',
		size: 'middle',
		minHP: 95,
		maxHP: 99,
		image: 'images/enemy/middle/Lamia.png',
		actionAlgorithm: 'actionLamia',
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	Hitodama: createEnemy({
		name: 'ヒトダマ',
		size: 'tall',
		minHP: 114,
		maxHP: 120,
		image: 'images/enemy/tall/Hitodama.png',
		actionAlgorithm: 'actionHitodama',
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	Nopal: createEnemy({
		name: 'ノパル',
		size: 'small',
		minHP: 75,
		maxHP: 79,
		image: 'images/enemy/small/Nopal.png',
		actionAlgorithm: 'actionNopal',
		initialStatus: [{...buffStatus.training, amount: 3}],
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	GoblinStranger: createEnemy({
		name: 'ゴブリンストレンジャー',
		size: 'small',
		minHP: 76,
		maxHP: 80,
		image: 'images/enemy/small/GoblinStranger.png',
		actionAlgorithm: 'actionGoblinStranger',
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	GoblinMagi: createEnemy({
		name: 'ゴブリンメイジ',
		size: 'small',
		minHP: 48,
		maxHP: 56,
		image: 'images/enemy/small/GoblinMagi.png',
		actionAlgorithm: 'actionGoblinMagi',
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	Minotaur: createEnemy({
		name: 'ミノタウロス',
		size: 'middle',
		minHP: 48,
		maxHP: 55,
		image: 'images/enemy/middle/Minotaur.png',
		actionAlgorithm: 'actionMinotaur',
	}),
	Crusher: createEnemy({
		name: 'ランページシェル',
		size: 'small',
		minHP: 40,
		maxHP: 44,
		image: 'images/enemy/small/Crab_Crusher.png',
		actionAlgorithm: 'actionCrusher',
	}),
	Skewerfish: createEnemy({
		name: 'ミートミキサー',
		size: 'small',
		minHP: 10,
		maxHP: 17,
		image: 'images/enemy/small/fish_Skewerfish.png',
		actionAlgorithm: 'actionSkewerfish',
	}),
	Rivacuda: createEnemy({
		name: 'ウラザナ',
		size: 'small',
		minHP: 10,
		maxHP: 17,
		image: 'images/enemy/small/fish_Rivacuda.png',
		actionAlgorithm: 'actionRivacuda',
	}),
	Skeleton: createEnemy({
		name: 'スケルトン',
		size: 'small',
		minHP: 46,
		maxHP: 50,
		image: 'images/enemy/small/Skeleton_Skeleton.png',
		actionAlgorithm: 'actionSkeleton',
	}),
	Purgatorian: createEnemy({
		name: '辺獄の亡者',
		size: 'small',
		minHP: 46,
		maxHP: 50,
		image: 'images/enemy/small/Skeleton_Purgatorian.png',
		actionAlgorithm: 'actionPurgatorian',
		actionCount: {onceAttackFlag: false},
	}),
	Sleepyhead: createEnemy({
		name: 'スリーピィ',
		size: 'small',
		minHP: 22,
		maxHP: 28,
		image: 'images/enemy/small/Sleepyhead.png',
		actionAlgorithm: 'actionSleepyhead',
		actionFirst: 'buffPollen',
	}),
	QueenBee: createEnemy({
		name: 'クイーンビー',
		size: 'middle',
		minHP: 82,
		maxHP: 86,
		image: 'images/enemy/tall/QueenBee.png',
		actionAlgorithm: 'actionQueenBee',
	}),
	Ikelos: createEnemy({
		name: 'イケロス',
		size: 'middle',
		minHP: 109,
		maxHP: 111,
		image: 'images/enemy/middle/Ikelos.png',
		actionAlgorithm: 'actionIkelos',
		actionFirst: 'buffBarrier',
		actionCount: {attackCount: 0, AwakeningFlag: false},
	}),
	Despair: createEnemy({
		name: '絶望',
		size: 'small',
		minHP: 36,
		maxHP: 42,
		image: 'images/enemy/small/Despair.png',
		actionAlgorithm: 'actionDespair',
		actionFirst: 'buffMount',
	}),
	Grief: createEnemy({
		name: '悲哀',
		size: 'small',
		minHP: 36,
		maxHP: 42,
		image: 'images/enemy/small/Grief.png',
		actionAlgorithm: 'actionGrief',
		actionFirst: 'buffMount',
	}),
	Branwen: createEnemy({
		name: 'ブランウェン',
		size: 'tall',
		minHP: 20,
		maxHP: 20,
		image: 'images/enemy/tall/Branwen.png',
		actionAlgorithm: 'actionBranwen',
		actionFirst: 'buffFirstBranwen',
	}),
};

// 保存済みの行動名と、同じ戦闘能力を引き継いだ現在の敵の対応。
const legacyEnemyRoles = {
	actionAngelQueen: enemyList.GoblinMagi,
	actionGoblinMagi: enemyList.Lamia,
	actionLamia: enemyList.Hitodama,
};

const bossEnemyList = {
	GoldSlime: createEnemy({
		name: 'ゴールドスライム',
		size: 'boss',
		minHP: 140,
		maxHP: 140,
		image: 'images/enemy/gifs/kinggold.gif',
		actionAlgorithm: 'actionTowerSlime',
		initialStatus: [{...buffStatus.slimeSplit, amount: 70}],
		actionCount: {color: 'gold', step: 0},
	}),
	Dogu: createEnemy({
		name: 'ドグー',
		size: 'boss',
		minHP: 240,
		maxHP: 240,
		image: 'images/enemy/boss/Dogu.png',
		actionAlgorithm: 'actionDogu',
		actionFirst: 'setupDogu',
		actionCount: {step: 0, threshold: 30},
	}),
	Diablo: createEnemy({
		name: 'ディアボロス',
		size: 'boss',
		minHP: 250,
		maxHP: 250,
		image: 'images/enemy/boss/Diablo.png',
		actionAlgorithm: 'actionDiablo',
		actionCount: {step: 0, inferno: false},
	}),
};

const testEnemies = [
	{weight: 100, enemiesFunc(){
		return [enemyList.Test, enemyList.Test, enemyList.Test, enemyList.Test, enemyList.Test];
	}},
];
/*************************************************/
/* エネミープール設定
/*************************************************/
// 1階層目の敵プール
const first_easyEnemiesPool = [
	{weight: 25000, enemiesFunc(){
		return enemyComboOrganize(
			[enemyList.AcidM, enemyList.SpikeM],
			[enemyList.AcidS, enemyList.SpikeS]
		);
	}},
	{weight: 25000, enemiesFunc(){
		return [enemyList.Minotaur];
	}},
	{weight: 25000, enemiesFunc(){
		return [enemyList.Crusher];
	}},
	{weight: 25000, enemiesFunc(){
		return enemyRandomOrganize(
			2, [enemyList.Skewerfish, enemyList.Rivacuda]
		);
	}},
];
const first_strongEnemiesPool = [
	// Lの単体枠を抽選後、2種類のうち1体だけを等確率で選ぶ。
	{weight: 12500, enemiesFunc(){
		return enemyRandomOrganize(1, [enemyList.AcidL, enemyList.SpikeL]);
	}},
	{weight: 12500, enemiesFunc(){
		return [enemyList.Skeleton];
	}},
	{weight: 12500,
		enemiesFunc(){
			return enemyRandomOrganize(
				3, [enemyList.Skewerfish, enemyList.Rivacuda]
			);
		}
	},
	{weight: 12500, enemiesFunc(){
		return [enemyList.Sleepyhead, enemyList.Sleepyhead];
	}},
	{weight: 9375, enemiesFunc(){
		return enemyComboOrganize(
			[enemyList.Skewerfish, enemyList.Rivacuda, enemyList.AcidM, enemyList.SpikeM],
			[enemyList.Skeleton, enemyList.Purgatorian, enemyList.Minotaur]
		);
	}},
	{weight: 9375, enemiesFunc(){
		return enemyComboOrganize(
			[enemyList.Sleepyhead, enemyList.Crusher],
			[enemyList.Skewerfish, enemyList.Rivacuda, enemyList.AcidM, enemyList.SpikeM]
		);
	}},
	{weight: 6250, enemiesFunc(){
		return [enemyList.Purgatorian];
	}},
	{weight: 6250, enemiesFunc(){
		return [enemyList.SpikeS, enemyList.AcidS, enemyList.SpikeS, enemyList.AcidS, enemyList.SpikeS];
	}},
];
const first_eliteEnemiesPool = [
	{weight: 1000, enemiesFunc(){
		return [enemyList.QueenBee];
	}},
	{weight: 1000, enemiesFunc(){
		return [enemyList.Despair, enemyList.Grief, enemyList.Despair];
	}},
	{weight: 1000, enemiesFunc(){
		return [enemyList.Ikelos];
	}},
];

// 2階層目の敵プール
const second_easyEnemiesPool = [
	{weight: 20000, enemiesFunc(){
		return [enemyList.Branwen];
	}},
	{weight: 20000, enemiesFunc(){
		return [enemyList.Lamia];
	}},
	{weight: 20000, enemiesFunc(){
		return [enemyList.BelleSylphid];
	}},
	{weight: 20000, enemiesFunc(){
		return [enemyList.Hornbird, enemyList.Hornbird, enemyList.Hornbird];
	}},
];
const second_strongEnemiesPool = [
	{weight: 21000, enemiesFunc(){
		return [enemyList.Nopal];
	}},
	{weight: 21000, enemiesFunc(){
		return [enemyList.GoblinStranger, enemyList.GoblinMagi];
	}},
	{weight: 14000, enemiesFunc(){
		return [enemyList.Hitodama];
	}},
	{weight: 10000, enemiesFunc(){
		return [enemyList.Minotaur, enemyList.Minotaur, enemyList.Minotaur];
	}},
	{weight: 10000, enemiesFunc(){
		return [enemyList.BelleSylphid, enemyList.Sleepyhead];
	}},
	{weight: 10000, enemiesFunc(){
		return [enemyList.Lamia, enemyList.Minotaur];
	}},
	{weight: 7000, enemiesFunc(){
		return [enemyList.Lamia, enemyList.Hornbird];
	}},
	{weight: 7000, enemiesFunc(){
		return enemyComboOrganize(
			[enemyList.Branwen],
			[enemyList.Despair, enemyList.Grief]
		);
	}},
];
const second_eliteEnemiesPool = [
	{weight: 1000, enemiesFunc(){
		return [enemyList.QueenBee];
	}},
	{weight: 1000, enemiesFunc(){
		return [enemyList.Despair, enemyList.Grief, enemyList.Despair];
	}},
	{weight: 1000, enemiesFunc(){
		return [enemyList.Ikelos];
	}},
];

// 3階層目の敵プール（テスト用：正式な編成が決まるまでういなす1体を配置する）
const third_easyEnemiesPool = [
	{weight: 100, enemiesFunc(){
		return [enemyList.Test];
	}},
];
const third_strongEnemiesPool = [
	{weight: 100, enemiesFunc(){
		return [enemyList.Test];
	}},
];
const third_eliteEnemiesPool = [
	{weight: 100, enemiesFunc(){
		return [enemyList.Test];
	}},
];

// 4階層目の敵プール（テスト用：正式な編成が決まるまでういなす1体を配置する）
const fourth_easyEnemiesPool = [
	{weight: 100, enemiesFunc(){
		return [enemyList.Test];
	}},
];
const fourth_strongEnemiesPool = [
	{weight: 100, enemiesFunc(){
		return [enemyList.Test];
	}},
];
const fourth_eliteEnemiesPool = [
	{weight: 100, enemiesFunc(){
		return [enemyList.Test];
	}},
];

// 攻略済みの階層数を添字として、次に挑む階層の編成を参照する。
const towerEnemyPools = [
	{easy: first_easyEnemiesPool, strong: first_strongEnemiesPool, elite: first_eliteEnemiesPool},
	{easy: second_easyEnemiesPool, strong: second_strongEnemiesPool, elite: second_eliteEnemiesPool},
	{easy: third_easyEnemiesPool, strong: third_strongEnemiesPool, elite: third_eliteEnemiesPool},
	{easy: fourth_easyEnemiesPool, strong: fourth_strongEnemiesPool, elite: fourth_eliteEnemiesPool},
];

const enemyActionType = {
	none: '無し',
	attack: 'アタック',
	block: 'ブロック',
	buff: 'バフ',
	debuff: 'デバフ',
	blockAndAttack: 'ブロックとアタック',
	blockAndBuff: 'ブロックとバフ',
	buffAndAttack: 'バフとアタック',
	debuffAndAttack: 'デバフとアタック',
};

// 予兆と実行処理は同じ行動データを使い、抽選結果は個体のnextActionに保存する。
const enemyMoves = {
	// ホーンバード
	peck: {
		name: '連続ついばみ', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 1, count: 5,
	},
	dive: {
		name: '急降下', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 12,
	},
	cry: {
		name: '雄叫び', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		power: 1,
	},
	ground: {
		name: 'くちばし', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 3,
	},
	fly: {
		name: '飛び立つ', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		detail: '飛行を3回分回復する。',
	},
	stun: {
		name: '気絶', func: 'executeEnemyMove', type: enemyActionType.none, icon: 'Power1',
		detail: 'このターンは行動できない。',
	},

	// ピンサー
	claws: {
		name: '双鋏', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 6, count: 2,
	},
	siphon: {
		name: '吸収', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 10, detail: '与えたHPダメージ分、自身を回復する。',
	},
	crush: {
		name: '甲殻砕き', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 18, debuffType: 'frail', debuff: 2,
	},

	// ラミア
	bolts: {
		name: '双魔弾', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 5, count: 2,
	},
	hex: {
		name: '呪詛', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		debuffType: 'hex', detail: buffStatus.hex.effect,
	},
	blast: {
		name: '魔力砲', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 18,
	},
	rupture: {
		name: '破砕弾', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 10, debuffType: 'defenseDown', debuff: 2,
	},
	drain: {
		name: '魔力吸収', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		debuffType: 'weak', debuff: 3, power: 3,
	},

	// ヒトダマ
	gaze: {
		name: '惑乱の瞳', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		debuffType: 'confusion', detail: buffStatus.confusion.effect,
	},
	tail: {
		name: '尾撃', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 8, debuffType: 'defenseDown', debuff: 2,
	},
	bite: {
		name: '噛みつき', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 15,
	},

	// ノパル
	thorns: {
		name: '連棘', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 7, count: 3,
	},
	spores: {
		name: '衰弱の花粉', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		debuffType: 'frail', secondDebuffType: 'weak', debuff: 2,
	},

	// ゴブリンストレンジャー
	slash: {
		name: '斬撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 12,
	},
	flurry: {
		name: '乱れ斬り', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 6, count: 3,
	},
	guard: {
		name: '護衛', func: 'executeEnemyMove', type: enemyActionType.block, icon: 'Defense1',
		block: 15, detail: 'ゴブリンメイジに15ブロックを付与する。対象がいなければ自身を守る。',
	},

	// ゴブリンメイジ
	heal: {
		name: '癒やしの音色', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		heal: 16, detail: '生存している味方全体のHPを16回復する。',
	},
	chant: {
		name: '進軍の音色', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		partyPower: 2, detail: '味方全体の攻撃力を2上げる。',
	},
	chime: {
		name: '破砕の音色', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 8, debuffType: 'frail', debuff: 2,
	},

	// スライム共通（サイズによる数値は行動決定時に設定）
	split: {
		name: '分裂', func: 'executeSlimeSplit', type: enemyActionType.none, icon: 'Power1',
		detail: '残りHPと同じHPの2体に分裂する。分裂前に倒すと阻止できる。',
	},
	tackle: {
		name: '体当たり', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
	},
	mucusShot: {
		name: '粘液弾', func: 'executeSlimeShot', type: enemyActionType.debuffAndAttack, icon: 'Break',
	},
	lick: {
		name: '舐める', func: 'executeSlimeDebuff', type: enemyActionType.debuff, icon: 'Weakness1',
	},

	// ゴールドスライム
	spray: {
		name: '粘液散布', func: 'executeGoldSlime', type: enemyActionType.debuff, icon: 'Weakness2',
		mucus: 3, detail: '粘液を3枚捨て札に加える。',
	},
	charge: {
		name: '溜め', func: 'executeGoldSlime', type: enemyActionType.none, icon: 'Power2',
		detail: '次のターンに強打を放つ。',
	},
	slam: {
		name: '強打', func: 'executeGoldSlime', type: enemyActionType.attack, icon: 'Attack',
		damage: 35,
	},

	// ドグー
	storePower: {
		name: '蓄力', func: 'executeDogu', type: enemyActionType.block, icon: 'Defense1',
		block: 9, detail: '9ブロックを得る。',
	},
	smash: {
		name: '巨腕粉砕', func: 'executeDogu', type: enemyActionType.attack, icon: 'Attack',
		damage: 32,
	},
	roar: {
		name: '封印の咆哮', func: 'executeDogu', type: enemyActionType.debuff, icon: 'Weakness2',
		detail: '恐怖と防御力ダウンを2ターン付与する。',
	},
	sweep: {
		name: '回転掃打', func: 'executeDogu', type: enemyActionType.attack, icon: 'Attack',
		damage: 5, count: 4,
	},
	sharpArmor: {
		name: '反撃装甲', func: 'executeDogu', type: enemyActionType.buff, icon: 'Power1',
		detail: 'アタックを1枚使うたびに3ダメージを返す装甲を展開する。',
	},
	intercept: {
		name: '迎撃', func: 'executeDogu', type: enemyActionType.attack, icon: 'Attack',
		damage: 9,
	},
	twinFist: {
		name: '双拳解放', func: 'executeDogu', type: enemyActionType.attack, icon: 'Attack',
		damage: 8, count: 2, detail: '攻撃後に反撃装甲を解除する。',
	},

	// ディアボロス
	wait: {
		name: '魔力収束', func: 'executeDiablo', type: enemyActionType.none, icon: 'Power2',
		detail: 'このターンは何もしない。',
	},
	burst: {
		name: '六獄の呪弾', func: 'executeDiablo', type: enemyActionType.attack, icon: 'Attack',
		count: 6,
	},
	burn: {
		name: '灼熱弾', func: 'executeDiablo', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 6,
	},
	double: {
		name: '双爪', func: 'executeDiablo', type: enemyActionType.attack, icon: 'Attack',
		damage: 5, count: 2,
	},
	power: {
		name: '魔炎の障壁', func: 'executeDiablo', type: enemyActionType.blockAndBuff, icon: 'Defense2',
		block: 12, buff: 2, buffType: 'attackUp', detail: '攻撃力を2上げ、12ブロックを得る。',
	},
	inferno: {
		name: '獄炎解放', func: 'executeDiablo', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 2, count: 6, detail: '火傷をすべて強化し、火傷＋を3枚捨て札に加える。',
	},
	// テスト用
	testPoison: {
		name: 'Test1', func: 'enemyAttackAndDebuf', type: enemyActionType.debuffAndAttack, icon: 'poison',
		damage: 6, debuff: 2, debuffType: 'poison',
	},
	testDefenseDown: {
		name: 'Test2', func: 'enemyDebuf', type: enemyActionType.debuff, icon: 'Weakness2',
		damage: 0, debuff: 2, debuffType: 'defenseDown',
	},
	testPower: {
		name: 'Test3', func: 'enemyBuff', type: enemyActionType.buff, icon: 'Power1',
		damage: 0, buff: 2, buffType: 'attackUp',
	},
	testMucus: {
		name: 'Test3', func: 'enemyAttackAndCardDebuf', type: enemyActionType.debuffAndAttack, icon: 'poison',
		damage: 8, abnormal: 2, abnormalType: 'Mucus',
	},

	// 旧セーブ用 Bronze
	bronzeStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 6,
	},
	bronzeLick: {
		name: '舐める', func: 'enemyDebuf', type: enemyActionType.debuff, icon: 'Weakness1',
		damage: 0, debuff: 2, debuffType: 'weak',
	},

	// 旧セーブ用 BronzeBattle
	bronzeBattleStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 5,
	},

	// 旧セーブ用 Silver
	silverStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 10,
	},
	silverMucus: {
		name: '腐食性の粘液', func: 'enemyAttackAndCardDebuf', type: enemyActionType.debuffAndAttack, icon: 'poison',
		damage: 7, abnormal: 1, abnormalType: 'Mucus',
	},
	silverLick: {
		name: '舐める', func: 'enemyDebuf', type: enemyActionType.debuff, icon: 'Weakness1',
		damage: 0, debuff: 2, debuffType: 'weak',
	},

	// 旧セーブ用 SilverBattle
	silverBattleMucus: {
		name: '腐食性の粘液', func: 'enemyAttackAndCardDebuf', type: enemyActionType.debuffAndAttack, icon: 'poison',
		damage: 8, abnormal: 1, abnormalType: 'Mucus',
	},
	silverBattleLick: {
		name: '舐める', func: 'enemyDebuf', type: enemyActionType.debuff, icon: 'Weakness1',
		damage: 0, debuff: 2, debuffType: 'frail',
	},

	// ミノタウロス
	minotaurRage: {
		name: '激怒', func: 'enemyBuff', type: enemyActionType.buff, icon: 'Power2',
		damage: 0, buff: 3, buffType: 'rage',
	},
	minotaurStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 3,
	},

	// ランページシェル
	crusherStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 11,
	},
	crusherGuard: {
		name: '攻撃+防御', func: 'enemyAttackAndBlock', type: enemyActionType.blockAndAttack, icon: 'PowerAttack',
		damage: 7, block: 5,
	},
	crusherPower: {
		name: '興奮', func: 'enemyBlockAndBuff', type: enemyActionType.blockAndBuff, icon: 'Defense1',
		damage: 0, block: 6, buff: 3, buffType: 'attackUp',
	},

	// ミートミキサー
	skewerStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 6,
	},
	threaten: {
		name: '威嚇', func: 'enemyDebuf', type: enemyActionType.debuff, icon: 'Weakness1',
		damage: 0, debuff: 2, debuffType: 'weak',
	},

	// ウラザナ
	rivaStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 6,
	},
	growth: {
		name: '成長', func: 'enemyBuff', type: enemyActionType.buff, icon: 'Power1',
		damage: 0, buff: 3, buffType: 'attackUp',
	},

	// スケルトン
	skeletonStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 12,
	},
	fear: {
		name: '畏怖', func: 'enemyAttackAndDebuf', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 7, debuff: 2, debuffType: 'weak',
	},

	// 辺獄の亡者
	purgatoryStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 13,
	},
	dread: {
		name: '畏怖', func: 'enemyAttackAndDebuf', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 8, debuff: 2, debuffType: 'defenseDown',
	},
	freeze: {
		name: '凍結', func: 'enemyAttackAndDebuf', type: enemyActionType.debuff, icon: 'Break',
		damage: 0, debuff: 2, debuffType: 'frozen',
	},

	// スリーピィ
	sleepyStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 6,
	},
	sleepyGrowth: {
		name: '成長', func: 'enemyBuff', type: enemyActionType.buff, icon: 'Power1',
		damage: 0, buff: 3, buffType: 'attackUp',
	},

	// クイーンビー
	strategy: {
		name: '戦略', func: 'enemyBuff', type: enemyActionType.buff, icon: 'Power1',
		damage: 0, buff: 3, buffType: 'strategy',
	},
	beeStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 6,
	},
	sting: {
		name: '毒針', func: 'enemyAttackAndDebuf', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 6, debuff: 3, debuffType: 'defenseDown',
	},

	// イケロス
	sleep: {
		name: '睡眠中', func: '', type: enemyActionType.none, icon: 'Power2',
		damage: 0,
	},
	ikelosStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 18,
	},
	// 旧定義は同じ項目が重複していたため、実際に使われていた後者の回避率ダウンを維持する。
	weaken: {
		name: '戦略', func: 'enemyAttackAndDebuf', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 0, debuff: 1, debuffType: 'dexterityDown',
	},
	// 絶望・悲哀
	emotionStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 9,
	},
	emotionDaze: {
		name: 'めまい', func: 'enemyCardDebuf', type: enemyActionType.debuff, icon: 'Weakness1',
		damage: 0, abnormal: 2, abnormalType: 'Dizziness',
	},

	// ブランウェン
	branwenBlock: {
		name: '防御', func: 'enemyBlock', type: enemyActionType.block, icon: 'Defense1',
		damage: 0, block: 25,
	},
	branwenBreak: {
		name: '攻撃+戦略', func: 'enemyAttackAndDebuf', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 10, debuff: 5, debuffType: 'frail',
	},
	branwenDouble: {
		name: '攻撃', func: 'enemyTimesAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 10, count: 2,
	},
	branwenGuard: {
		name: '攻撃+防御', func: 'enemyAttackAndBlock', type: enemyActionType.blockAndAttack, icon: 'Break',
		damage: 10, block: 15,
	},
};

// 固定順の行動は技キーの順序だけを保持する。
const goldSlimeActions = ['spray', 'charge', 'slam'];
const doguActions = ['storePower', 'smash', 'roar', 'sweep', 'sharpArmor', 'intercept', 'twinFist'];
const diabloCycle = ['burn', 'double', 'burn', 'power', 'double', 'burn', 'inferno'];
const emotionsActions = ['emotionStrike', 'emotionDaze'];

/*****************************************************************************/
/* 敵・予兆の生成と行動抽選
/*****************************************************************************/
/*******************************************************/
/* getTowerBossKey：旧セーブの小文字始まりのボスキーも現在の表記で読み込む
/*******************************************************/
function getTowerBossKey(){
	const key = getLocalStorage(keyContinueTowerBoss);
	if(typeof key !== 'string'){
		return '';
	}
	return key.charAt(0).toUpperCase() + key.slice(1);
}

/*******************************************************/
/* createEnemy：通常敵・スライム・ボスに共通する初期状態を作る
/*******************************************************/
function createEnemy({
	name, size, minHP, maxHP, image,
	actionAlgorithm, actionFirst = '', initialStatus = [], actionCount = {},
}){
	// ボスは単体でHP確定済み。通常敵のHPと表示IDは編成抽選後に設定する。
	const isBoss = size === 'boss';
	const hp = isBoss ? maxHP : 0;
	return {
		name,
		size,
		minHP,
		maxHP,
		image,
		actionAlgorithm,
		actionFirst,
		currentStatus: {
			remainHP: hp,
			maxHP: hp,
			block: 0,
			status: initialStatus.map(item => ({...item})),
			nextAction: {},
			actionCount: {...actionCount},
			divId: isBoss ? 'enemy0' : '',
		},
	};
}

/*******************************************************/
/* createEnemyMove：行動の効果から予兆アイコンと説明を組み立てる
/*******************************************************/
function createEnemyMove(key, overrides = {}){
	// マスターを直接書き換えず、HPやサイズで変わる値を今回の予兆だけに反映する。
	const {icon, ...definition} = enemyMoves[key];
	const move = {...definition, ...overrides, image: `images/enemy/omen/${icon}.png`};
	// 技キーで効果を切り替える行動だけに従来どおりkeyを保存する。
	if(move.func === 'executeEnemyMove' || move.func === 'executeDiablo'){
		move.key = key;
	}
	// 既存セーブではこの実行関数だけ弱体名をdebuff、持続時間をturnsに格納する。
	if(move.func === 'executeEnemyMove' && move.debuffType){
		if(move.debuff){
			move.turns = move.debuff;
		}
		move.debuff = move.debuffType;
		delete move.debuffType;
		if(move.secondDebuffType){
			move.secondDebuff = move.secondDebuffType;
			delete move.secondDebuffType;
		}
	}
	if(move.turns){
		const names = [move.debuff, move.secondDebuff].filter(Boolean).map(id => buffStatus[id].name);
		move.detail = `${names.join('・')}を${move.turns}ターン付与する。`;
	}
	if(move.power){
		move.detail = (move.detail ?? '') + `自身の攻撃力を${move.power}上げる。`;
	}
	return move;
}

/*******************************************************/
/* selectEnemyMove：候補の定義順と重みを使って技を1つ抽選する
/*******************************************************/
function selectEnemyMove(weights, logRoll = false){
	const total = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
	let roll = Math.floor(Math.random() * total);
	if(logRoll){
		console.log(roll);
	}
	for(const [key, weight] of Object.entries(weights)){
		if(roll < weight){
			return createEnemyMove(key);
		}
		roll -= weight;
	}
	return false;
}

/*******************************************************/
/* actionHornbird：撃墜後は地上攻撃と再飛行を挟み、空中では直前と初手の制約を守る
/*******************************************************/
function actionHornbird(status){
	if(!status.status.some(item => item.id === buffStatus.flight.id)){
		return createEnemyMove(status.actionCount.last === 'ground' ? 'fly' : 'ground');
	}
	const last = status.actionCount.last;
	const dive = last && last !== 'dive' ? 20 : 0;
	const cry = last === 'cry' ? 0 : 30;
	return selectEnemyMove({peck: 50, dive, cry});
}

/*******************************************************/
/* actionPincer：初手と甲殻砕きの直後は双鋏と吸収だけを抽選する
/*******************************************************/
function actionPincer(status){
	const last = status.actionCount.last;
	return selectEnemyMove({claws: 40, siphon: 40, crush: last && last !== 'crush' ? 20 : 0});
}

/*******************************************************/
/* actionLamia：双魔弾と呪詛の後に弱体と攻撃を交互に選ぶ
/*******************************************************/
function actionLamia(status){
	const step = status.actionCount.step;
	if(step < 2){
		return createEnemyMove(step === 0 ? 'bolts' : 'hex');
	}
	if(step % 2 === 0){
		return selectEnemyMove({rupture: 50, drain: 50});
	}
	return selectEnemyMove({bolts: 60, blast: 40});
}

/*******************************************************/
/* actionHitodama：初手だけ混乱を付与し、その後は尾撃と噛みつきを抽選する
/*******************************************************/
function actionHitodama(status){
	if(status.actionCount.step === 0){
		return createEnemyMove('gaze');
	}
	return selectEnemyMove({tail: 40, bite: 60});
}

/*******************************************************/
/* actionNopal：通常難易度では花粉の連続使用だけを禁止する
/*******************************************************/
function actionNopal(status){
	if(status.actionCount.last === 'spores'){
		return createEnemyMove('thorns');
	}
	return selectEnemyMove({thorns: 65, spores: 35});
}

/*******************************************************/
/* getGuardTarget：同じ編成で生きている護衛対象を取得する
/*******************************************************/
function getGuardTarget(enemies){
	return enemies.find(enemy => enemy.actionAlgorithm === 'actionGoblinMagi' && enemy.currentStatus.remainHP > 0);
}

/*******************************************************/
/* actionGoblinStranger：護衛対象がいなくなった後は護衛の代わりに三連撃を選ぶ
/*******************************************************/
function actionGoblinStranger(status){
	const support = getGuardTarget(currentEnemies) ? 'guard' : 'flurry';
	return selectEnemyMove({slash: 35, [support]: 65});
}

/*******************************************************/
/* actionGoblinMagi：負傷時は回復を優先し、3回連続での回復は避ける
/*******************************************************/
function actionGoblinMagi(status){
	const state = status.actionCount;
	const wounded = currentEnemies.some(enemy => enemy.currentStatus.remainHP > 0 &&
		enemy.currentStatus.maxHP - enemy.currentStatus.remainHP >= enemyMoves.heal.heal);
	if(wounded && (state.last !== 'heal' || state.repeats < 2)){
		return createEnemyMove('heal');
	}
	return selectEnemyMove({chime: 60, chant: 40});
}

/*******************************************************/
/* executeEnemyHits：攻撃開始時の予兆を使い、どちらかが倒れた時点で連撃を止める
/*******************************************************/
function executeEnemyHits(enemy, player, animate, move){
	for(let i = 0; i < (move.count ?? 1) && player.remainHP > 0 && enemy.currentStatus.remainHP > 0; i++){
		enemyActionAttack(enemy, player, animate, move.damage);
	}
}

/*******************************************************/
/* executeEnemyMove：確定済みの予兆を使い、実戦と演出それぞれの編成に効果を適用する
/*******************************************************/
function executeEnemyMove(enemy, player, animate, enemies){
	const status = enemy.currentStatus;
	const state = status.actionCount;
	const move = status.nextAction;
	// 行動を実行した時だけ履歴を進める。気絶や再開による抽選のやり直しを防ぐ。
	state.step++;
	state.repeats = state.last === move.key ? state.repeats + 1 : 1;
	state.last = move.key;
	if(move.damage){
		const before = player.remainHP;
		executeEnemyHits(enemy, player, animate, move);
		// 反射やカウンターで倒された場合は吸収で復活させない。
		if(status.remainHP <= 0){
			return;
		}
		if(move.key === 'siphon'){
			status.remainHP = Math.min(status.maxHP, status.remainHP + Math.max(0, before - player.remainHP));
		}
		if(player.remainHP <= 0){
			return;
		}
	}
	if(move.key === 'fly'){
		enemyActionStatusBuf(enemy, animate, buffStatus.flight, 3);
	}
	if(move.power){
		enemyActionStatusBuf(enemy, animate, buffStatus.attackUp, move.power);
	}
	for(const key of [move.debuff, move.secondDebuff]){
		if(!key){
			continue;
		}
		const debuff = buffStatus[key];
		const active = player.statuses.some(item => item.id === debuff.id);
		// ターン制は初回のみ直後のターン開始で減る分を補う。永続効果は重ねない。
		if(move.turns || !active){
			const amount = move.turns ? move.turns + (active ? 0 : 1) : 1;
			enemyActionStatusDebuff(enemy, player, animate, debuff, amount);
		}
	}
	if(move.block){
		enemyActionBlock(getGuardTarget(enemies) ?? enemy, animate, move.block);
	}
	if(move.heal || move.partyPower){
		for(const ally of enemies){
			const target = ally.currentStatus;
			if(target.remainHP <= 0 || target.status.some(item => item.id === dead.id)){
				continue;
			}
			if(move.heal){
				target.remainHP = Math.min(target.maxHP, target.remainHP + move.heal);
			} else {
				enemyActionStatusBuf(ally, animate, buffStatus.attackUp, move.partyPower);
			}
		}
	}
}

/*******************************************************/
/* applyEnemyHitEffects：ブロックを貫通したアタックの各ヒットで飛行・ガード・鍛錬を更新する
/*******************************************************/
function applyEnemyHitEffects(enemy){
	const status = enemy.currentStatus;
	const flight = status.status.find(item => item.id === buffStatus.flight.id);
	const armor = status.status.find(item => item.id === buffStatus.armor.id);
	const training = status.status.find(item => item.id === buffStatus.training.id);
	if(training){
		// 連撃の途中で防がず、カード効果が完了した時点で合計値を反映する。
		const state = status.actionCount;
		state.pendingBlock = (state.pendingBlock ?? 0) + training.amount;
		training.amount++;
	}
	if(flight){
		flight.amount--;
	}
	if(armor){
		armor.amount--;
	}
	if(flight?.amount === 0 || (armor?.amount === 0 && enemy.actionAlgorithm === 'actionPincer')){
		status.nextAction = createEnemyMove('stun');
		status.status.push({...buffStatus.fainting, amount: 1});
	}
}

/*******************************************************/
/* resolveTrainingBlock：連撃終了後に鍛錬の獲得分を一度だけブロックに変える
/*******************************************************/
function resolveTrainingBlock(){
	for(const enemy of currentEnemies){
		const status = enemy.currentStatus;
		const amount = status.actionCount?.pendingBlock;
		if(amount){
			delete status.actionCount.pendingBlock;
			if(status.remainHP > 0){
				enemyActionBlock(enemy, true, amount);
			}
		}
	}
}

/*******************************************************/
/* setupLargeSlime：通常戦の抽選または親からの引き継ぎで最大HPが確定してから分裂値を設定する
/*******************************************************/
function setupLargeSlime(enemy){
	const status = enemy.currentStatus;
	if(status.maxHP > 1){
		status.status.push({...buffStatus.slimeSplit, amount: Math.floor(status.maxHP / 2)});
	}
}

/*******************************************************/
/* getTowerEnemyPool：現在の階層と戦闘種別から敵編成の抽選候補を返す
/*******************************************************/
function getTowerEnemyPool(isElite, towerBattles){
	const clearedTowers = getLocalStorage(keyContinueClearedTowers) ?? 0;
	const pools = towerEnemyPools[clearedTowers];
	if(isElite){
		return pools.elite;
	}

	// 入室時点で今回の戦闘も数えているため、各階層の1・2戦目は弱プールを使う。
	if(towerBattles < 3){
		return pools.easy;
	}
	return pools.strong;
}

/*******************************************************/
/* enemyRandomOrganize：敵候補から指定数の敵を抽選して編成する
/*******************************************************/
function enemyRandomOrganize(count, enemyArg = []){
	const enemiesOrganization = [];
	let randomIndex;
	for(let i = 0; i < count; i++){
		randomIndex = Math.floor(Math.random() * enemyArg.length);
		enemiesOrganization.push(enemyArg[randomIndex]);
	}
	return enemiesOrganization;
}

/*******************************************************/
/* enemyComboOrganize：2つの候補群からそれぞれ1体を選んで編成する
/*******************************************************/
function enemyComboOrganize(firstEnemyArg = [], secondEnemyArg = []){
	const enemiesOrganization = [];
	let randomIndex;
	randomIndex = Math.floor(Math.random() * firstEnemyArg.length);
	enemiesOrganization.push(firstEnemyArg[randomIndex]);

	randomIndex = Math.floor(Math.random() * secondEnemyArg.length);
	enemiesOrganization.push(secondEnemyArg[randomIndex]);

	return enemiesOrganization;
}

/*****************************************************************************/
/* 予兆の実行（旧セーブに保存される関数名を維持する）
/*****************************************************************************/
/*******************************************************/
/* enemyAttack：敵の単発攻撃を処理する
/*******************************************************/
function enemyAttack(enemy, player, animate){
	// アタック〇点ダメージ
	enemyActionAttack(
		enemy,
		player,
		animate,
		enemy.currentStatus.nextAction.damage,
	);
}

/*******************************************************/
/* enemyTimesAttack：敵の連続攻撃を処理する
/*******************************************************/
function enemyTimesAttack(enemy, player, animate){
	// アタック〇点ダメージを〇回
	for(let i = 0; i < enemy.currentStatus.nextAction.count; i++){
		enemyActionAttack(
			enemy,
			player,
			animate,
			enemy.currentStatus.nextAction.damage,
		);
	}
}

/*******************************************************/
/* enemyAttackAndBlock：敵の攻撃とブロック獲得を処理する
/*******************************************************/
function enemyAttackAndBlock(enemy, player, animate){
	enemyAttack(enemy, player, animate);
	enemyBlock(enemy, player, animate);
}

/*******************************************************/
/* enemyAttackAndBuff：敵の攻撃と強化を処理する
/*******************************************************/
function enemyAttackAndBuff(enemy, player, animate){
	enemyAttack(enemy, player, animate);
	enemyBuff(enemy, player, animate);
}

/*******************************************************/
/* enemyAttackAndDebuf：敵の攻撃とプレイヤーへの弱体化を処理する
/*******************************************************/
function enemyAttackAndDebuf(enemy, player, animate){
	enemyAttack(enemy, player, animate);
	enemyDebuf(enemy, player, animate);
}

/*******************************************************/
/* enemyBlock：敵がブロックを得る
/*******************************************************/
function enemyBlock(enemy, player, animate){
	// ブロック
	enemyActionBlock(
		enemy,
		animate,
		enemy.currentStatus.nextAction.block,
	);
}

/*******************************************************/
/* enemyBlockAndBuff：敵のブロック獲得と強化を処理する
/*******************************************************/
function enemyBlockAndBuff(enemy, player, animate){
	enemyBlock(enemy, player, animate);
	enemyBuff(enemy, player, animate);
}

/*******************************************************/
/* enemyBlockAndDebuf：敵のブロック獲得とプレイヤーへの弱体化を処理する
/*******************************************************/
function enemyBlockAndDebuf(enemy, player, animate){
	enemyBlock(enemy, player, animate);
	enemyDebuf(enemy, player, animate);
}

/*******************************************************/
/* enemyBuff：敵に強化効果を付与する
/*******************************************************/
function enemyBuff(enemy, player, animate){
	// バフ
	enemyActionStatusBuf(
		enemy,
		animate,
		buffStatus[enemy.currentStatus.nextAction.buffType],
		enemy.currentStatus.nextAction.buff,
	);
}

/*******************************************************/
/* enemyDoubleBuff：敵に2種類の強化効果を付与する
/*******************************************************/
function enemyDoubleBuff(enemy, player, animate){
	// バフ
	enemyActionStatusBuf(
		enemy,
		animate,
		buffStatus[enemy.currentStatus.nextAction.buffType1],
		enemy.currentStatus.nextAction.buff1,
	);
	enemyActionStatusBuf(
		enemy,
		animate,
		buffStatus[enemy.currentStatus.nextAction.buffType2],
		enemy.currentStatus.nextAction.buff2,
	);
}

/*******************************************************/
/* enemyDebuf：プレイヤーに弱体効果を付与する
/*******************************************************/
function enemyDebuf(enemy, player, animate){
	// デバフ
	enemyActionStatusDebuff(
		enemy,
		player,
		animate,
		buffStatus[enemy.currentStatus.nextAction.debuffType],
		enemy.currentStatus.nextAction.debuff,
	);
}

/*******************************************************/
/* enemyDoubleDebuf：プレイヤーに2種類の弱体効果を付与する
/*******************************************************/
function enemyDoubleDebuf(enemy, player, animate){
	// デバフ
	enemyActionStatusDebuff(
		enemy,
		player,
		animate,
		buffStatus[enemy.currentStatus.nextAction.debuffType1],
		enemy.currentStatus.nextAction.debuff1,
	);
	enemyActionStatusDebuff(
		enemy,
		player,
		animate,
		buffStatus[enemy.currentStatus.nextAction.debuffType2],
		enemy.currentStatus.nextAction.debuff2,
	);
}

/*******************************************************/
/* enemyBuffAndDebuf：敵の強化とプレイヤーへの弱体化を処理する
/*******************************************************/
function enemyBuffAndDebuf(enemy, player, animate){
	enemyBuff(enemy, player, animate);
	enemyDebuf(enemy, player, animate);
}

/*******************************************************/
/* enemyCardDebuf：敵の行動で状態異常カードを追加する
/*******************************************************/
function enemyCardDebuf(enemy, player, animate){
	// 予兆で指定した種類と枚数の状態異常カードを捨て札に加える
	const cards = [];
	for(let i = 0; i < enemy.currentStatus.nextAction.abnormal; i++){
		cards.push(abnormalCardList[enemy.currentStatus.nextAction.abnormalType]);
	}
	enemyActionAbnormal(animate, cards);
}

/*******************************************************/
/* enemyAttackAndCardDebuf：敵の攻撃と状態異常カードの追加を処理する
/*******************************************************/
function enemyAttackAndCardDebuf(enemy, player, animate){
	enemyAttack(enemy, player, animate);
	enemyCardDebuf(enemy, player, animate);
}

/*****************************************************************************/
/* スライム・ボス・通常敵の行動決定と固有処理
/*****************************************************************************/
/*******************************************************/
/* actionTowerSlime：分裂を優先し、親は固定順、子は色と大きさで予兆を決める
/*******************************************************/
function actionTowerSlime(status){
	const split = status.status.find(item => item.id === buffStatus.slimeSplit.id);
	if(split && status.remainHP <= split.amount){
		return createEnemyMove('split');
	}

	const state = status.actionCount;
	if(state.color === 'gold'){
		return createEnemyMove(goldSlimeActions[state.step]);
	}

	// 旧ボス戦の途中セーブではサイズをlargeだけで保持していた。
	const rank = state.rank ?? (state.large ? 'L' : 'M');
	const large = rank === 'L';
	const bronze = state.color === 'bronze';
	if(rank === 'S'){
		// アシッドSは恐怖と攻撃を交互に使い、スパイクSは毎ターン攻撃する。
		if(bronze && currentTurn % 2 === 1){
			return createSlimeDebuff('weak', 1);
		}
		return createEnemyMove('tackle', {damage: bronze ? 3 : 5});
	}

	const roll = Math.random();
	// MとLは両種とも粘液攻撃が30%。アシッドのみ通常攻撃を40%で行う。
	if(roll < 0.3){
		const mucus = large ? 2 : 1;
		return createEnemyMove('mucusShot', {
			damage: bronze ? (large ? 11 : 7) : (large ? 16 : 8), mucus,
			detail: `粘液を${mucus}枚捨て札に加える。`,
		});
	}
	if(bronze && roll < 0.7){
		return createEnemyMove('tackle', {damage: large ? 16 : 10});
	}
	return createSlimeDebuff(bronze ? 'weak' : 'frail', large ? 2 : 1);
}

/*******************************************************/
/* createSlimeDebuff：種類に対応する弱体効果と有効ターンを予兆に表示する
/*******************************************************/
function createSlimeDebuff(debuffType, turns){
	return createEnemyMove('lick', {
		debuffType, debuff: turns,
		detail: `${buffStatus[debuffType].name}を${turns}ターン付与する。`,
	});
}

/*******************************************************/
/* executeSlimeDebuff：直後のターン開始処理で減る1回分を初回だけ補う
/*******************************************************/
function executeSlimeDebuff(enemy, player, animate){
	const action = enemy.currentStatus.nextAction;
	const debuff = buffStatus[action.debuffType];
	const active = player.statuses.some(item => item.id === debuff.id);
	enemyActionStatusDebuff(enemy, player, animate, debuff, action.debuff + (active ? 0 : 1));
}

/*******************************************************/
/* executeGoldSlime：粘液散布、溜め、強打の順に行動する
/*******************************************************/
function executeGoldSlime(enemy, player, animate){
	const status = enemy.currentStatus;
	if(status.nextAction.mucus){
		executeSlimeShot(enemy, player, animate);
	} else if(status.nextAction.damage){
		enemyAttack(enemy, player, animate);
	}
	status.actionCount.step = (status.actionCount.step + 1) % goldSlimeActions.length;
}

/*******************************************************/
/* executeSlimeShot：攻撃の有無に応じてダメージを処理し、粘液を捨て札に加える
/*******************************************************/
function executeSlimeShot(enemy, player, animate){
	const action = enemy.currentStatus.nextAction;
	if(action.damage){
		enemyAttack(enemy, player, animate);
	}
	if(player.remainHP > 0){
		enemyActionAbnormal(animate, Array.from({length: action.mucus}, () => deepCopyCard(abnormalCardList.Mucus)));
	}
}

/*******************************************************/
/* executeSlimeSplit：実際に行動できた個体だけを編成の入れ替え対象にする
/*******************************************************/
function executeSlimeSplit(enemy, player, animate){
	enemy.currentStatus.actionCount.splitPending = true;
	if(animate){
		return animateSlimeSplit(enemy);
	}
}

/*******************************************************/
/* resolveSlimeSplits：行動済みの親を子に置き換え、同じターンの追加行動を防ぐ
/*******************************************************/
function resolveSlimeSplits(){
	if(!currentEnemies.some(enemy => enemy.currentStatus.actionCount?.splitPending)){
		return;
	}
	currentEnemies = currentEnemies.flatMap(enemy => {
		const status = enemy.currentStatus;
		const state = status.actionCount;
		if(!state.splitPending || status.remainHP <= 0){
			return [enemy];
		}
		// ボスは異種のLを1体ずつ、通常戦を含むLは同種のMを2体出す。
		const medium = state.color === 'bronze' ? enemyList.AcidM : enemyList.SpikeM;
		const children = state.color === 'gold' ? [enemyList.AcidL, enemyList.SpikeL] : [medium, medium];
		return deepCopyEnemies(children).map(child => {
			// 通常戦のHP抽選は行わず、親の残りHPを各個体の最大HPにも設定する。
			child.minHP = status.remainHP;
			child.maxHP = status.remainHP;
			child.currentStatus.maxHP = status.remainHP;
			child.currentStatus.remainHP = status.remainHP;
			if(child.currentStatus.actionCount.rank === 'L'){
				setupLargeSlime(child);
			}
			return child;
		});
	});
	// 片側だけ分裂しても選択中の別個体は維持し、表示順にIDを振り直す。
	currentEnemies.forEach((enemy, index) => {
		enemy.currentStatus.divId = `enemy${index}`;
	});
	if(!currentEnemies.includes(currentTarget)){
		targetingEnemy();
	}
}

/*******************************************************/
/* setupDogu：攻撃態勢の開始時に次の変形までの必要ダメージを表示する
/*******************************************************/
function setupDogu(enemy){
	const status = enemy.currentStatus;
	status.status.push({...buffStatus.modeShift, amount: status.actionCount.threshold});
}

/*******************************************************/
/* applyEnemyHPDamage：ブロックを通過したダメージを反映し、ボスの予兆を更新する
/*******************************************************/
function applyEnemyHPDamage(enemy, damage){
	const status = enemy.currentStatus;
	status.remainHP -= damage;
	// 反撃で攻撃中に半減した場合も、その場では分裂せず次の予兆だけを変更する。
	if(enemy.actionAlgorithm === 'actionTowerSlime' && status.remainHP > 0 &&
		status.status.some(item => item.id === buffStatus.slimeSplit.id && status.remainHP <= item.amount)){
		status.nextAction = actionTowerSlime(status);
	}
	const shift = status.status.find(item => item.id === buffStatus.modeShift.id);
	if(!shift || damage <= 0 || status.remainHP <= 0){
		return;
	}
	shift.amount -= damage;
	if(shift.amount > 0){
		return;
	}
	// 連撃の途中でも次の一撃からブロックを適用し、表示中の大技も取り消す。
	status.status = status.status.filter(item => item !== shift);
	status.block += 20;
	status.actionCount.step = 4;
	status.nextAction = actionDogu(status);
}

/*******************************************************/
/* actionDogu：現在の攻撃・防御態勢から予兆を決定する
/*******************************************************/
function actionDogu(status){
	return createEnemyMove(doguActions[status.actionCount.step]);
}

/*******************************************************/
/* executeDogu：予兆の行動を実行し、次の態勢と行動を記録する
/*******************************************************/
function executeDogu(enemy, player, animate){
	const status = enemy.currentStatus;
	const state = status.actionCount;
	const step = state.step;
	const action = status.nextAction;
	if(step === 0){
		enemyBlock(enemy, player, animate);
	} else if(step === 2){
		// 敵の行動直後に残りターンが1減るため、次の自ターン開始時に2となるようにする。
		enemyActionStatusDebuff(enemy, player, animate, buffStatus.weak, 3);
		enemyActionStatusDebuff(enemy, player, animate, buffStatus.defenseDown, 3);
	} else if(step === 4){
		enemyActionStatusBuf(enemy, animate, buffStatus.sharpArmor, 3);
	} else {
		// 反射で態勢が変わっても実行中の攻撃の威力と回数は変えない。
		executeEnemyHits(enemy, player, animate, action);
	}
	if(state.step !== step){
		return;
	}
	if(step === 6){
		status.status = status.status.filter(item => item.id !== buffStatus.sharpArmor.id);
		state.threshold += 10;
		setupDogu(enemy);
		state.step = 3;
	} else {
		state.step = step === 3 ? 0 : step + 1;
	}
}

/*******************************************************/
/* actionDiablo：初回の溜めとHP依存攻撃の後は7手を繰り返す
/*******************************************************/
function actionDiablo(status){
	const state = status.actionCount;
	const key = state.step === 0 ? 'wait' : state.step === 1 ? 'burst' : diabloCycle[state.step - 2];
	const action = createEnemyMove(key);
	if(key === 'burst'){
		// 予兆を出した時点のHPを使い、セーブ再開時も予告と実ダメージを一致させる。
		action.damage = Math.floor(playerStatus.remainHP / 12) + 1;
	} else if(key === 'burn'){
		action.detail = state.inferno ? '火傷＋を1枚捨て札に加える。' : '火傷を1枚捨て札に加える。';
	}
	return action;
}

/*******************************************************/
/* executeDiablo：攻撃・強化を実行し、獄炎解放以降の火傷を強化する
/*******************************************************/
function executeDiablo(enemy, player, animate){
	const status = enemy.currentStatus;
	const state = status.actionCount;
	const action = status.nextAction;
	if(action.key === 'power'){
		enemyBlockAndBuff(enemy, player, animate);
	} else if(action.damage){
		executeEnemyHits(enemy, player, animate, action);
	}
	if(player.remainHP <= 0){
		return;
	}
	if(action.key === 'inferno'){
		state.inferno = true;
		// 演出用の再実行では実際のカードに触れず、所有デッキと廃棄札も変更しない。
		if(!animate){
			for(const pile of [myDeck, myTrash, myHand, holdCard]){
				pile.forEach((card, index) => {
					if(card.No === abnormalCardList.Burn.No){
						pile[index] = createZoneCard(deepCopyCard(abnormalCardList.BurnPlus), card.id);
					}
				});
			}
		}
	}
	if(action.key === 'burn' || action.key === 'inferno'){
		const count = action.key === 'inferno' ? 3 : 1;
		const card = state.inferno ? abnormalCardList.BurnPlus : abnormalCardList.Burn;
		enemyActionAbnormal(animate, Array.from({length: count}, () => deepCopyCard(card)));
	}
	state.step = action.key === 'inferno' ? 2 : state.step + 1;
}

/*******************************************************/
/* actionTEST：テスト用の敵の行動を決定する
/*******************************************************/
function actionTEST(status){
	return selectEnemyMove({testPoison: 30, testDefenseDown: 30, testPower: 30, testMucus: 30});
}

/*******************************************************/
/* testFirst：テスト用の敵の戦闘開始時効果を処理する
/*******************************************************/
function testFirst(enemyInfo, playerInfo, animationFlag){
	// 開始時効果
	enemyActionStatusBuf(enemyInfo, animationFlag, buffStatus.defenseUp, 2);
}

// 旧セーブの通常戦には行動関数名が保存されているため、従来の4種類の行動も残す。
/*******************************************************/
/* actionBronze：スライムの次の行動を決定する
/*******************************************************/
function actionBronze(status){
	console.log('actionBronze');
	// 1ターン目に必ず舐める。
	return createEnemyMove(currentTurn % 2 === 0 ? 'bronzeStrike' : 'bronzeLick');
}

/*******************************************************/
/* actionBronzeBattle：スライム(バトル)の次の行動を決定する
/*******************************************************/
function actionBronzeBattle(status){
	console.log('actionBronzeBattle');
	return createEnemyMove('bronzeBattleStrike');
}

/*******************************************************/
/* actionSilver：シルバースライムの次の行動を決定する
/*******************************************************/
function actionSilver(status){
	console.log('actionSilver');
	return selectEnemyMove({silverStrike: 40, silverMucus: 30, silverLick: 30});
}

/*******************************************************/
/* actionSilverBattle：シルバースライム(バトル)の次の行動を決定する
/*******************************************************/
function actionSilverBattle(status){
	console.log('actionSilverBattle');
	return selectEnemyMove({silverBattleMucus: 30, silverBattleLick: 70});
}

/*******************************************************/
/* actionMinotaur：ミノタウロスの次の行動を決定する
/*******************************************************/
function actionMinotaur(status){
	console.log('actionMinotaur');
	// 1ターン目に必ず激怒を使用する。
	return createEnemyMove(currentTurn === 1 ? 'minotaurRage' : 'minotaurStrike');
}

/*******************************************************/
/* actionCrusher：ランページシェルの次の行動を決定する
/*******************************************************/
function actionCrusher(status){
	console.log('actionCrusher');
	return selectEnemyMove({crusherStrike: 25, crusherGuard: 30, crusherPower: 45});
}

/*******************************************************/
/* actionSkewerfish：ミートミキサーの次の行動を決定する
/*******************************************************/
function actionSkewerfish(status){
	console.log('actionSkewerfish');
	return selectEnemyMove({skewerStrike: 75, threaten: 25});
}

/*******************************************************/
/* actionRivacuda：ウラザナの次の行動を決定する
/*******************************************************/
function actionRivacuda(status){
	console.log('actionRivacuda');
	return selectEnemyMove({rivaStrike: 75, growth: 25});
}

/*******************************************************/
/* actionSkeleton：スケルトンの次の行動を決定する
/*******************************************************/
function actionSkeleton(status){
	console.log('actionSkeleton');
	return selectEnemyMove({skeletonStrike: 60, fear: 40});
}

/*******************************************************/
/* actionPurgatorian：辺獄の亡者の次の行動を決定する
/*******************************************************/
function actionPurgatorian(status){
	console.log('actionPurgatorian');
	console.log(status);
	// 凍結は2ターン目以降に一度だけ候補に加える。
	const state = status.actionCount;
	console.log(state);
	const freeze = !state.onceAttackFlag && currentTurn !== 1 ? 25 : 0;
	const move = selectEnemyMove({purgatoryStrike: 45, dread: 55, freeze}, true);
	if(move.name === enemyMoves.freeze.name){
		state.onceAttackFlag = true;
	}
	return move;
}

/*******************************************************/
/* actionSleepyhead：スリーピィの次の行動を決定する
/*******************************************************/
function actionSleepyhead(status){
	console.log('actionSleepyhead');
	return selectEnemyMove({sleepyStrike: 60, sleepyGrowth: 40});
}

/*******************************************************/
/* buffPollen：戦闘開始時に花粉を付与する
/*******************************************************/
function buffPollen(enemyInfo, playerInfo, animationFlag){
	// 花粉2を自身に付与
	enemyActionStatusBuf(enemyInfo, animationFlag, buffStatus.pollen, 2);
}

/*******************************************************/
/* actionQueenBee：クイーンビーの次の行動を決定する
/*******************************************************/
function actionQueenBee(status){
	console.log('actionQueenBee');
	if(currentTurn === 1){
		return createEnemyMove('strategy');
	}
	return selectEnemyMove({beeStrike: 67, sting: 33});
}

/*******************************************************/
/* actionIkelos：イケロスの次の行動を決定する
/*******************************************************/
function actionIkelos(status){
	console.log('actionIkelos');
	console.log(status);
	if(status.status.some(item => item.id === buffStatus.sleep.id)){
		return createEnemyMove('sleep');
	}
	// 起床後は通常攻撃2回と戦略を繰り返す。
	if(status.actionCount.attackCount >= 2){
		status.actionCount.attackCount = 0;
		return createEnemyMove('weaken');
	}
	status.actionCount.attackCount++;
	return createEnemyMove('ikelosStrike');
}

/*******************************************************/
/* buffBarrier：戦闘開始時にブロックを付与する
/*******************************************************/
function buffBarrier(enemyInfo, playerInfo, animationFlag){
	// ブロックを付与
	enemyActionBlock(
		enemyInfo,
		animationFlag,
		8,
	);
	// バリアを自身に付与
	enemyActionStatusBuf(enemyInfo, animationFlag, buffStatus.barrier, 8);
	// 睡眠を付与
	enemyActionStatusBuf(enemyInfo, animationFlag, buffStatus.sleep, 3);
}

/*******************************************************/
/* actionDespair：絶望の次の行動を決定する
/*******************************************************/
function actionDespair(status){
	console.log('actionDespair');
	// 1ターン目から絶望と悲哀が交互に攻撃とめまいを使う。
	return createEnemyMove(emotionsActions[currentTurn % 2 === 0 ? 0 : 1]);
}

/*******************************************************/
/* actionGrief：悲哀の次の行動を決定する
/*******************************************************/
function actionGrief(status){
	console.log('actionGrief');
	// 1ターン目から絶望と悲哀が交互に攻撃とめまいを使う。
	return createEnemyMove(emotionsActions[currentTurn % 2 === 0 ? 1 : 0]);
}

/*******************************************************/
/* buffMount：戦闘開始時に弱体無効を付与する
/*******************************************************/
function buffMount(enemyInfo, playerInfo, animationFlag){
	// 弱体無効1を自身に付与
	enemyActionStatusBuf(enemyInfo, animationFlag, buffStatus.mount, 1);
}

/*******************************************************/
/* actionBranwen：ブランウェンの次の行動を決定する
/*******************************************************/
function actionBranwen(status){
	console.log('actionBranwen');
	if(currentTurn === 1){
		return createEnemyMove('branwenBlock');
	}
	if(currentTurn === 2){
		return createEnemyMove('branwenBreak');
	}
	// 3ターン目以降は奇数ターンに2連撃、偶数ターンに攻撃と防御を繰り返す。
	return createEnemyMove(currentTurn % 2 === 1 ? 'branwenDouble' : 'branwenGuard');
}

/*******************************************************/
/* buffFirstBranwen：ブランウェンの戦闘開始時効果を適用する
/*******************************************************/
function buffFirstBranwen(enemyInfo, playerInfo, animationFlag){
	// ブロック40を自身に付与
	enemyActionBlock(
		enemyInfo,
		animationFlag,
		40,
	);
	// 弱体無効1を自身に付与
	enemyActionStatusBuf(enemyInfo, animationFlag, buffStatus.mount, 3);
	// 英雄の盾を自身に付与
	enemyActionStatusBuf(enemyInfo, animationFlag, buffStatus.tears, '');

}

/*************************************************************************************/
/* 敵のダメージ計算・ブロック・状態変化
/*************************************************************************************/
/*******************************************************/
/* calcEnemyDamage：与ダメージ計算関数
/*******************************************************/
function calcEnemyDamage(attackCount, enemyInfo, playerInfo){
	let totalAttack = attackCount;
	// 倍率計算
	let magnification = 1;
	// 恐怖（攻撃力25%減少）
	const weakness = enemyInfo.currentStatus.status
		.find((status) => status.id === buffStatus.weak.id);
	if(weakness){
		const powerfulWeak = ownedArtifact('powerfulWeak');
		if(powerfulWeak){
			magnification -= 0.4;
		} else {
			magnification -= 0.25;
		}
	}
	// 防御力ダウン（被ダメ50%上昇）
	const defenseUp = playerInfo.statuses
		.find((status) => status.id === buffStatus.defenseUp.id);
	if(defenseUp){
		magnification -= 0.5;
	}
	// 防御力アップ（被ダメ50%減少）
	const defenseDown = playerInfo.statuses
		.find((status) => status.id === buffStatus.defenseDown.id);
	if(defenseDown){
		magnification += 0.5;
	}
	totalAttack = Math.floor(totalAttack * magnification);

	// エネミーの状態異常の確認
	enemyInfo.currentStatus.status.forEach((status) => {
		switch(status.id){
			case buffStatus.attackUp.id:// 攻撃力アップ（攻撃ダメージが+X。）
				totalAttack += status.amount;
				break;
			case buffStatus.attackDown.id:// 攻撃力ダウン（攻撃ダメージがｰX。）
				if(totalAttack > status.amount){
					totalAttack -= status.amount;
				} else {
					totalAttack = 0;
				}
				break;
			default:
				break;
		}
	});
	// プレイヤーの状態異常を確認
	playerInfo.statuses.forEach((status) => {
		switch(status.id){
			// 「ダメージカット」の効果発動
			case buffStatus.damageCut.id:
				if(totalAttack > 0){
					totalAttack = 1;
				}
				break;
			default:
				break;
		}
	});
	return totalAttack;
}

/*******************************************************/
/* enemyActionAttack：与ダメージ関数
/*******************************************************/
function enemyActionAttack(enemyInfo, playerInfo, animationFlag, attackCount){
	if(isDefeated && !animationFlag){
		return;
	}
	let totalAttack = calcEnemyDamage(attackCount, enemyInfo, playerInfo);
	console.log(`totalAttack: ${totalAttack}`);
	const playerBlock = playerInfo.block;
	if(playerBlock > 0){
		if(playerBlock >= totalAttack){
			playerInfo.block -= totalAttack;
			totalAttack = 0;
		} else if(playerBlock < totalAttack){
			totalAttack -= playerBlock;
			playerInfo.block = 0;
		}
	}
	if(totalAttack > 0){
		// ブロックできなかった5以下のダメージを1に軽減する。
		const mitigation = ownedArtifact('mitigation');
		if(mitigation && totalAttack <= 5){
			totalAttack = 1;
		}
		const armor = playerInfo.statuses
			.find((status) => status.id === buffStatus.armor.id);
		if(armor){
			armor.amount--;
		}
		// 敗北の表示は、攻撃と被ダメージの演出が終わるまで待つ。
		battleDamageHP(totalAttack, playerInfo, animationFlag, true);
	}
	// 「反射」の効果
	const reflection = playerInfo.statuses
		.find((status) => status.id === buffStatus.reflection.id);
	if(reflection){
		let playerReflection = reflection.amount;
		const enemyBlock = enemyInfo.currentStatus.block;
		if(enemyBlock > 0){
			if(enemyBlock >= playerReflection){
				enemyInfo.currentStatus.block -= playerReflection;
				playerReflection = 0;
			} else if(enemyBlock < playerReflection){
				playerReflection -= enemyBlock;
				enemyInfo.currentStatus.block = 0;
			}
		}
		applyEnemyHPDamage(enemyInfo, playerReflection);
	}
	// 「カウンター」の効果
	const counter = playerInfo.statuses
		.find((status) => status.id === buffStatus.counter.id);
	if(counter){
		let playerCounter = counter.amount;
		const enemyBlock = enemyInfo.currentStatus.block;
		if(enemyBlock > 0){
			if(enemyBlock >= playerCounter){
				enemyInfo.currentStatus.block -= playerCounter;
				playerCounter = 0;
			} else if(enemyBlock < playerCounter){
				playerCounter -= enemyBlock;
				enemyInfo.currentStatus.block = 0;
			}
		}
		applyEnemyHPDamage(enemyInfo, playerCounter);
	}

	// ダメージを受けるたび、敵に3の反撃ダメージを与える。(アーティファクト)
	const counterValue = ownedArtifact('Counter');
	if(counterValue){
		let playerCounter = counterValue.amount.damage;
		const enemyBlock = enemyInfo.currentStatus.block;
		if(enemyBlock > 0){
			if(enemyBlock >= playerCounter){
				enemyInfo.currentStatus.block -= playerCounter;
				playerCounter = 0;
			} else if(enemyBlock < playerCounter){
				playerCounter -= enemyBlock;
				enemyInfo.currentStatus.block = 0;
			}
		}
		applyEnemyHPDamage(enemyInfo, playerCounter);
	}
	if(animationFlag){
		enemyAttackWaitFlag = true;
	}
}

/*******************************************************/
/* enemyActionBlock：ブロック関数
/*******************************************************/
function enemyActionBlock(enemyInfo, animationFlag, blockCount){
	enemyInfo.currentStatus.block += blockCount;
	if(animationFlag){
		animateEnemyBlocked(enemyInfo);
	}
}

/*******************************************************/
/* enemyActionStatusBuf：バフを与える関数
/*******************************************************/
function enemyActionStatusBuf(enemyInfo, animationFlag, buf, amountCount){
	// すでに同じデバフがかかってないか確認
	// 同じデバフは累積する
	let sameBufFlag = false;
	if(buf.id !== buffStatus.bomb40.id &&
		buf.id !== buffStatus.bomb50.id
	){
		// すでに同じバフがかかってないか確認
		// 同じバフは累積する
		for(const status of enemyInfo.currentStatus.status){
			// IDの数値と文字列を同一視する既存の判定を維持する。
			if(status.id == buf.id){
				status.amount += amountCount;
				sameBufFlag = true;
			}
		}
	}
	const receivedBuf = {...buf};
	receivedBuf.amount = amountCount;
	if(!sameBufFlag){
		enemyInfo.currentStatus.status.push(receivedBuf);
	}
	if(animationFlag){
		animateEnemyAbnormality(enemyInfo, receivedBuf);
	}
}

/*******************************************************/
/* enemyActionStatusDebuff：状態異常を与える関数
/*******************************************************/
function enemyActionStatusDebuff(enemyInfo, playerInfo, animationFlag, debuf, amountCount){
	let sameDebufFlag = false;
	// 弱体無効がついていれば、無効になる
	// 連続で弱体を付与する際も、演出ではコピー側の弱体無効だけを消費する。
	const mount = playerInfo.statuses
		.find((status) => status.id === buffStatus.mount.id);
	if(mount){
		mount.amount--;
		playerInfo.statuses = playerInfo.statuses.filter((status) => {
			return status.amount > 0;
		});
		return;
	}
	// 恐怖にならない
	const invalidWeak = ownedArtifact('invalidWeak');
	if(invalidWeak && debuf.id === buffStatus.weak.id){
		return;
	}
	// 脆弱化にならない。
	const invalidFrail = ownedArtifact('invalidFrail');
	if(invalidFrail && debuf.id === buffStatus.frail.id){
		return;
	}

	// すでに同じデバフがかかってないか確認
	// 同じデバフは累積する
	for(const status of playerInfo.statuses){
		// IDの数値と文字列を同一視する既存の判定を維持する。
		if(status.id == debuf.id){
			status.amount += amountCount;
			sameDebufFlag = true;
		}
	}
	const receivedDebuf = {...debuf};
	receivedDebuf.amount = amountCount;
	if(!sameDebufFlag){
		playerInfo.statuses.push(receivedDebuf);
	}
	if(animationFlag){
		enemyAttackWaitFlag = true;
		setTimeout(() => {
			animatePlayerAbnormality(receivedDebuf);
		}, enemyAttackGoWaitTime);
	}
}

/*******************************************************/
/* enemyActionAbnormal：状態異常カードを追加する関数
/*******************************************************/
function enemyActionAbnormal(animationFlag, cards){
	if(!animationFlag){
		// カードを追加する
		cards.forEach((card) => {
			pushTrash(card);
		});
	} else {
		animatePlayerAddTrash(cards);
	}
}
