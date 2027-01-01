// 敵の定義、編成、行動決定と戦闘処理

/*****************************************************************************/
/* エネミー情報
/*****************************************************************************/
const enemyList = {
	// 第1階層・通常戦（スライム系。ゴールドスライムの分裂先にも使用）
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

	// 第1階層・通常戦（弱プールから出現）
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

	// 第1階層・通常戦（強プールから出現）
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

	// 第1階層・通常戦（ゴブリン4体編成。第2階層のゴブリンキングも召喚）
	GoblinGuardian: createEnemy({
		name: 'ゴブリンガーディアン',
		size: 'middle',
		minHP: 12,
		maxHP: 15,
		image: 'images/enemy/middle/GoblinGuardian.png',
		actionAlgorithm: 'actionGoblinGuardian',
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	GoblinMonk: createEnemy({
		name: 'ゴブリンモンク',
		size: 'middle',
		minHP: 20,
		maxHP: 24,
		image: 'images/enemy/middle/GoblinMonk.png',
		actionAlgorithm: 'actionGoblinMonk',
		initialStatus: [{...buffStatus.anger, amount: 1}],
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	GoblinStranger: createEnemy({
		name: 'ゴブリンストレンジャー',
		size: 'small',
		minHP: 13,
		maxHP: 17,
		image: 'images/enemy/small/GoblinStranger.png',
		actionAlgorithm: 'actionGoblinStranger',
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	GoblinCleric: createEnemy({
		name: 'ゴブリンクレリック',
		size: 'small',
		minHP: 21,
		maxHP: 25,
		image: 'images/enemy/small/GoblinCleric.png',
		actionAlgorithm: 'actionGoblinCleric',
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	Goblin: createEnemy({
		name: 'ゴブリン',
		size: 'small',
		minHP: 10,
		maxHP: 14,
		image: 'images/enemy/small/Goblin.png',
		actionAlgorithm: 'actionGoblin',
		actionCount: {step: 0, last: '', repeats: 0},
	}),

	// 第1階層・エリート
	GoblinMonster: createEnemy({
		name: 'ゴブリンモンスター',
		size: 'middle',
		minHP: 82,
		maxHP: 86,
		image: 'images/enemy/tall/Sorcerer.png',
		actionAlgorithm: 'actionGoblinMonster',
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

	// 第2階層・通常戦（弱プールから出現）
	Branwen: createEnemy({
		name: 'ブランウェン',
		size: 'tall',
		minHP: 20,
		maxHP: 20,
		image: 'images/enemy/tall/Branwen.png',
		actionAlgorithm: 'actionBranwen',
		actionFirst: 'buffFirstBranwen',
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
	BelleSylphid: createEnemy({
		name: 'シルフィードベル',
		size: 'small',
		minHP: 68,
		maxHP: 72,
		image: 'images/enemy/small/BelleSylphid.png',
		actionAlgorithm: 'actionBelleSylphid',
		initialStatus: [{...buffStatus.armor, amount: 14}],
		actionCount: {step: 0, last: '', repeats: 0},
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

	// 第2階層・通常戦（強プールから出現）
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
	GoblinMagi: createEnemy({
		name: 'ゴブリンメイジ',
		size: 'middle',
		minHP: 48,
		maxHP: 56,
		image: 'images/enemy/middle/GoblinMagi.png',
		actionAlgorithm: 'actionGoblinMagi',
		actionCount: {step: 0, last: '', repeats: 0},
	}),
	Trold: createEnemy({
		name: 'トロール',
		size: 'middle',
		minHP: 76,
		maxHP: 80,
		image: 'images/enemy/middle/Trold.png',
		actionAlgorithm: 'actionTrold',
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

	// 第2階層・エリート
	GoblinKing: createEnemy({
		name: 'ゴブリンキング',
		size: 'tall',
		minHP: 140,
		maxHP: 148,
		image: 'images/enemy/tall/GoblinKing.png',
		actionAlgorithm: 'actionGoblinKing',
		actionCount: {last: ''},
	}),
	Setekh: createEnemy({
		name: 'セト',
		size: 'tall',
		minHP: 160,
		maxHP: 162,
		image: 'images/enemy/tall/setekh.png',
		actionAlgorithm: 'actionSetekh',
		initialStatus: [{...buffStatus.painfulStab}],
		actionCount: {step: 0, last: '', repeats: 0, multiUses: 0},
	}),
	Celeste: createEnemy({
		name: 'セレスト',
		size: 'tall',
		minHP: 54,
		maxHP: 60,
		image: 'images/enemy/tall/Celeste.png',
		actionAlgorithm: 'actionCeleste',
		actionCount: {step: 0, last: '', repeats: 0},
	}),

	// 第2階層・ボスの召喚敵（マフス、クイーンビー）
	Balthazar: createEnemy({
		name: 'バルタザール',
		size: 'small',
		minHP: 52,
		maxHP: 58,
		image: 'images/enemy/small/Balthazar.png',
		actionAlgorithm: 'actionOrb',
		initialStatus: [{...buffStatus.minion}],
		actionCount: {step: 0},
	}),
	Melchior: createEnemy({
		name: 'メルキオール',
		size: 'small',
		minHP: 52,
		maxHP: 58,
		image: 'images/enemy/small/Melchior.png',
		actionAlgorithm: 'actionOrb',
		initialStatus: [{...buffStatus.minion}],
		actionCount: {step: 0},
	}),
	AirDevil: createEnemy({
		name: 'エアデビル',
		size: 'small',
		minHP: 38,
		maxHP: 40,
		image: 'images/enemy/small/Bee_AirDevil.png',
		actionAlgorithm: 'actionAirDevil',
		initialStatus: [{...buffStatus.minion}],
		actionCount: {step: 0},
	}),

	// 第3階層・弱プールから出現
	BlackMist: createEnemy({
		name: '黒霧',
		size: 'middle',
		minHP: 48,
		maxHP: 56,
		image: 'images/enemy/middle/BlackMist.png',
		actionAlgorithm: 'actionBlackMist',
		actionFirst: 'setupBlackMist',
		initialStatus: [buffStatus.lifeLink],
		actionCount: {step: 0, last: ''},
	}),
	Hellhound: createEnemy({
		name: 'ヘルハウンド',
		size: 'middle',
		minHP: 90,
		maxHP: 96,
		image: 'images/enemy/middle/Hellhound.png',
		actionAlgorithm: 'actionHellhound',
		initialStatus: [{...buffStatus.rage, amount: 3}],
		actionCount: {step: 0, last: ''},
	}),
	WaterElemental: createEnemy({
		name: 'ウォーターエレメンタル',
		size: 'small',
		minHP: 29,
		maxHP: 35,
		image: 'images/enemy/small/WaterElemental.png',
		actionAlgorithm: 'actionWaterElemental',
		actionCount: {step: 0, last: ''},
	}),
	EarthElemental: createEnemy({
		name: 'アースエレメンタル',
		size: 'small',
		minHP: 30,
		maxHP: 30,
		image: 'images/enemy/small/EatthElemental.png',
		actionAlgorithm: 'actionEarthElemental',
		initialStatus: [{...buffStatus.explosive, amount: 3}],
		actionCount: {step: 0, last: ''},
	}),
	WindElemental: createEnemy({
		name: 'ウィンドエレメンタル',
		size: 'small',
		minHP: 42,
		maxHP: 56,
		image: 'images/enemy/small/WindElemental.png',
		actionAlgorithm: 'actionWindElemental',
		initialStatus: [{...buffStatus.counter, amount: 3}],
		actionCount: {step: 0, last: '', boosts: 0},
	}),

	// 第3階層・強プールから出現
	Zeuble: createEnemy({
		name: 'ゼーブル',
		size: 'tall',
		minHP: 300,
		maxHP: 300,
		image: 'images/enemy/tall/Zeuble.png',
		actionAlgorithm: 'actionZeuble',
		actionCount: {step: 0, last: ''},
	}),
	Basilisk: createEnemy({
		name: 'バジリスク',
		size: 'tall',
		minHP: 170,
		maxHP: 170,
		image: 'images/enemy/tall/Basilisk.png',
		actionAlgorithm: 'actionBasilisk',
		actionCount: {step: 0, last: ''},
	}),
	Gargoyle: createEnemy({
		name: 'ガーゴイル',
		size: 'small',
		minHP: 40,
		maxHP: 44,
		image: 'images/enemy/small/Gargoyle.png',
		actionAlgorithm: 'actionGargoyle',
	}),
	NecrosisBeacon: createEnemy({
		name: 'ネクロシスビーコン',
		size: 'tall',
		minHP: 999,
		maxHP: 999,
		image: 'images/enemy/tall/NecrosisBeacon.png',
		actionAlgorithm: 'actionNecrosisBeacon',
		initialStatus: [{...buffStatus.Fading, amount: 5}, buffStatus.shifting],
		actionCount: {step: 0, last: ''},
	}),
	Mining: createEnemy({
		name: '採掘機',
		size: 'tall',
		minHP: 160,
		maxHP: 160,
		image: 'images/enemy/tall/Mining.png',
		actionAlgorithm: 'actionMining',
		initialStatus: [{...buffStatus.training, amount: 3}, buffStatus.reactive],
		actionCount: {step: 0, last: ''},
	}),

	// 第3階層・エリートと召喚敵
	Reptomancer: createEnemy({
		name: 'レプトマンサー',
		size: 'small',
		minHP: 180,
		maxHP: 190,
		image: 'images/enemy/small/uinasu_dark.png',
		actionAlgorithm: 'actionReptomancer',
		actionCount: {step: 0, last: ''},
	}),
	Dagger: createEnemy({
		name: 'ダガー',
		size: 'small',
		minHP: 20,
		maxHP: 25,
		image: 'images/enemy/small/uinasu_dark.png',
		actionAlgorithm: 'actionDagger',
		initialStatus: [buffStatus.minion],
		actionCount: {step: 0, last: ''},
	}),
	GiantHead: createEnemy({
		name: 'ジャイアントヘッド',
		size: 'small',
		minHP: 500,
		maxHP: 500,
		image: 'images/enemy/small/uinasu_dark.png',
		actionAlgorithm: 'actionGiantHead',
		initialStatus: [buffStatus.slow],
		actionCount: {step: 0, last: ''},
	}),
	Nemesis: createEnemy({
		name: 'ネメシス',
		size: 'small',
		minHP: 185,
		maxHP: 185,
		image: 'images/enemy/small/uinasu_dark.png',
		actionAlgorithm: 'actionNemesis',
		actionCount: {step: 0, last: ''},
	}),

	// 第4階層・エリート
	SpireShield: createEnemy({
		name: '塔の盾',
		size: 'tall',
		minHP: 110,
		maxHP: 110,
		image: 'images/enemy/small/uinasu_dark.png',
		actionAlgorithm: 'actionSpireShield',
		initialStatus: [{...buffStatus.mount, amount: 1}, {...buffStatus.backAttack}],
		actionCount: {step: 0},
	}),
	SpireSpear: createEnemy({
		name: '塔の矛',
		size: 'tall',
		minHP: 160,
		maxHP: 160,
		image: 'images/enemy/small/uinasu_dark.png',
		actionAlgorithm: 'actionSpireSpear',
		initialStatus: [{...buffStatus.mount, amount: 1}],
		actionCount: {step: 0},
	}),

	BanditBear: createEnemy({
		name: 'ベア',
		size: 'middle',
		minHP: 38,
		maxHP: 41,
		image: 'images/enemy/middle/GoblinGuardian.png',
		actionAlgorithm: 'actionBandit',
		actionCount: {step: 0, role: 'Bear'},
	}),
	BanditPoint: createEnemy({
		name: 'ポインティ',
		size: 'small',
		minHP: 27,
		maxHP: 30,
		image: 'images/enemy/small/GoblinStranger.png',
		actionAlgorithm: 'actionBandit',
		actionCount: {step: 0, role: 'Point'},
	}),
	BanditRomeo: createEnemy({
		name: 'ロメオ',
		size: 'middle',
		minHP: 37,
		maxHP: 38,
		image: 'images/enemy/middle/GoblinMonk.png',
		actionAlgorithm: 'actionBandit',
		actionCount: {step: 0, role: 'Romeo'},
	}),

	// テスト用
	Test: createEnemy({
		name: 'ういなす',
		size: 'small',
		minHP: 10,
		maxHP: 15,
		image: 'images/enemy/small/uinasu_wind.png',
		actionAlgorithm: 'actionTEST',
	}),
};

const heartDamageLimit = 300;
const bossEnemyList = {
	// 第1階層・ボス
	GoldSlime: createEnemy({
		name: 'ゴールドスライム',
		isBoss: true,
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
		isBoss: true,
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
		isBoss: true,
		size: 'boss',
		minHP: 250,
		maxHP: 250,
		image: 'images/enemy/boss/Diablo.png',
		actionAlgorithm: 'actionDiablo',
		actionCount: {step: 0, inferno: false},
	}),

	// 第2階層・ボス
	Mahus: createEnemy({
		name: 'マギ',
		isBoss: true,
		size: 'tall',
		minHP: 300,
		maxHP: 300,
		image: 'images/enemy/boss/Mahus.png',
		actionAlgorithm: 'actionMahus',
		initialStatus: [{...buffStatus.mount, amount: 3}],
		actionCount: {step: 0},
	}),
	Hekatonkheir: createEnemy({
		name: 'ヘカトンケイル',
		isBoss: true,
		size: 'boss',
		minHP: 420,
		maxHP: 420,
		image: 'images/enemy/boss/Hekatonkheir.png',
		actionAlgorithm: 'actionHekatonkheir',
		actionCount: {step: 0, stances: 0, rageStep: 0},
	}),
	QueenBee: createEnemy({
		name: 'クイーンビー',
		isBoss: true,
		size: 'tall',
		minHP: 282,
		maxHP: 282,
		image: 'images/enemy/tall/QueenBee.png',
		actionAlgorithm: 'actionQueenBeeBoss',
		actionCount: {step: 0, last: ''},
	}),

	// 第3階層のボス
	Mammoth: createEnemy({
		name: 'マンモス',
		isBoss: true,
		size: 'tall',
		minHP: 300,
		maxHP: 300,
		image: 'images/enemy/boss/Mammoth.png',
		actionAlgorithm: 'actionMammoth',
		initialStatus: [buffStatus.sleepingBoss, {...buffStatus.curiosity, amount: 1}, {...buffStatus.bossRegen, amount: 10}],
		actionCount: {step: 0, last: '', awakened: false},
	}),
	Qilin: createEnemy({
		name: '黒麒麟',
		isBoss: true,
		size: 'tall',
		minHP: 250,
		maxHP: 250,
		image: 'images/enemy/boss/Qilin.png',
		actionAlgorithm: 'actionQilin',
		initialStatus: [{...buffStatus.mount, amount: 2}],
		actionCount: {step: 0},
	}),
	Huanglong: createEnemy({
		name: '黄龍',
		isBoss: true,
		size: 'tall',
		minHP: 250,
		maxHP: 250,
		image: 'images/enemy/boss/Huanglong.png',
		actionAlgorithm: 'actionHuanglong',
		initialStatus: [{...buffStatus.mount, amount: 2}],
		actionCount: {step: 0},
	}),
	Mithra: createEnemy({
		name: 'ミスラ',
		isBoss: true,
		size: 'boss',
		minHP: 456,
		maxHP: 456,
		image: 'images/enemy/boss/Mithra.png',
		actionAlgorithm: 'actionMithra',
		initialStatus: [buffStatus.timeWarp],
		actionCount: {step: 0, last: '', healed: false},
	}),

	// 第4階層・ボス
	CorruptHeart: createEnemy({
		name: '堕落の心臓',
		isBoss: true,
		size: 'boss',
		minHP: 750,
		maxHP: 750,
		image: 'images/enemy/small/uinasu_dark.png',
		actionAlgorithm: 'actionCorruptHeart',
		initialStatus: [{...buffStatus.beatOfDeath, amount: 1}, {...buffStatus.invincible, amount: heartDamageLimit}],
		actionCount: {step: 0, boosts: 0},
	}),
};

// 黒麒麟と黄龍は黒麒麟を代表キーとして1組で抽選する。
const defaultBossKeys = ['GoldSlime', 'Dogu', 'Diablo'];
const secondBossKeys = ['Mahus', 'Hekatonkheir', 'QueenBee'];
const thirdBossKeys = ['Mammoth', 'Qilin', 'Mithra'];
const fourthBossKeys = ['CorruptHeart'];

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
	{weight: 6250, enemiesFunc: decideGoblinGroup},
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
		return [enemyList.GoblinMonster];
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
		return [enemyList.GoblinMagi, enemyList.Trold];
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
// 第2階層のエリートは3編成から等確率で選ぶ。
const second_eliteEnemiesPool = [
	{weight: 1000, enemiesFunc: decideGoblinKingGroup},
	{weight: 1000, enemiesFunc(){
		return [enemyList.Setekh];
	}},
	{weight: 1000, enemiesFunc(){
		return [enemyList.Skeleton, enemyList.Celeste, enemyList.Purgatorian];
	}},
];

// 第3階層は弱3編成、強8編成、エリート3編成から各プール内で等確率に選ぶ。
const third_easyEnemiesPool = [
	{weight: 1, enemiesFunc(){
		return [enemyList.BlackMist, enemyList.BlackMist, enemyList.BlackMist];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.Hellhound];
	}},
	{weight: 1, enemiesFunc(){
		return decideElementals(3);
	}},
];
const third_strongEnemiesPool = [
	{weight: 1, enemiesFunc(){
		return decideElementals(4);
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.Zeuble];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.Branwen, ...decideElementals(2)];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.BlackMist, enemyList.BlackMist, enemyList.BlackMist];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.Basilisk];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.Gargoyle, enemyList.Gargoyle, enemyList.Gargoyle];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.NecrosisBeacon];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.Mining];
	}},
];
const third_eliteEnemiesPool = [
	{weight: 1, enemiesFunc(){
		return [enemyList.Dagger, enemyList.Reptomancer, enemyList.Dagger];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.GiantHead];
	}},
	{weight: 1, enemiesFunc(){
		return [enemyList.Nemesis];
	}},
];

// 第4階層に通常戦はないため、通常戦のテスト用編成は維持する。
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
		return [enemyList.SpireShield, enemyList.SpireSpear];
	}},
];

// 開幕と再召喚は同じ5種から1体ずつ独立に抽選する。
const goblinMinionList = [
	enemyList.GoblinGuardian, enemyList.GoblinMonk, enemyList.GoblinStranger,
	enemyList.GoblinCleric, enemyList.Goblin,
];
const goblinMinionLimit = 3;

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
	blockAndDebuff: 'ブロックとデバフ',
	blockAndBuff: 'ブロックとバフ',
	buffAndAttack: 'バフとアタック',
	debuffAndAttack: 'デバフとアタック',
};

// 予兆と実行処理は同じ行動データを使い、抽選結果は個体のnextActionに保存する。
const enemyMoves = {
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

	// ミノタウロス
	minotaurRage: {
		name: '激怒', func: 'enemyBuff', type: enemyActionType.buff, icon: 'Power2',
		damage: 0, buff: 3, buffType: 'rage',
	},
	minotaurStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 3,
	},

	// ランページシェル、ガーゴイル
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
	attackSealed: {
		name: '凍結', func: 'enemyAttackAndDebuf', type: enemyActionType.debuff, icon: 'Break',
		damage: 0, debuff: 2, debuffType: 'attackSealed',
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

	// 第1階層のゴブリン集団
	goblinGuard: {
		name: 'かばう', func: 'executeEnemyMove', type: enemyActionType.block, icon: 'Defense1',
		block: 7, detail: '仲間1体に7ブロックを付与する。',
	},
	guardianStrike: {
		name: '攻撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 6,
	},
	monkStrike: {
		name: '攻撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 4,
	},
	goblinSmash: {
		name: 'スマッシュ', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 4, debuffType: 'weak', debuff: 1,
	},
	clericCharge: {
		name: 'チャージ', func: 'executeEnemyMove', type: enemyActionType.none, icon: 'Power2',
		detail: '魔力を溜める。',
	},
	clericBlast: {
		name: 'アルティメットブラスト', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 25,
	},
	goblinStrike: {
		name: '攻撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 9,
	},

	// ゴブリンモンスター
	goblinMonsterStrategy: {
		name: '戦略', func: 'enemyBuff', type: enemyActionType.buff, icon: 'Power1',
		damage: 0, buff: 3, buffType: 'strategy',
	},
	goblinMonsterStrike: {
		name: '攻撃', func: 'enemyAttack', type: enemyActionType.attack, icon: 'Attack',
		damage: 6,
	},
	goblinMonsterSting: {
		name: '毒針', func: 'enemyAttackAndDebuf', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 6, debuff: 3, debuffType: 'defenseDown',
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

	// シルフィードベル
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
		detail: `${buffStatus.flight.name}を3回分回復する。`,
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

	// ゴブリンメイジ
	heal: {
		name: '癒やしの音色', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		heal: 16, detail: '生存している味方全体のHPを16回復する。',
	},
	chant: {
		name: '進軍の音色', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		partyPower: 2, detail: `味方全体に${buffStatus.attackUp.name}2を付与する。`,
	},
	chime: {
		name: '破砕の音色', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 8, debuffType: 'frail', debuff: 2,
	},

	// トロール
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

	// ゴブリンキング
	kingSmash: {
		name: 'スマッシュ', func: 'executeGoblinKing', type: enemyActionType.attack, icon: 'Attack',
		damage: 6, count: 3,
	},
	kingRally: {
		name: '鼓舞', func: 'executeGoblinKing', type: enemyActionType.blockAndBuff, icon: 'Defense2',
		partyPower: 3, block: 6,
		detail: `全体に${buffStatus.attackUp.name}3、${buffStatus.minion.name}に6ブロックを付与する。`,
	},
	kingCall: {
		name: 'みんな集まれ！', func: 'executeGoblinKing', type: enemyActionType.none, icon: 'Power2',
		summon: 2, detail: `${buffStatus.minion.name}を2体召喚する。`,
	},

	// セト
	setekhPierce: {
		name: '穿孔', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 21,
	},
	setekhDrill: {
		name: '連続穿孔', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 6, count: 2,
	},

	// セレスト
	celesteStrike: {
		name: '深淵の一撃', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 7, abnormal: 1, abnormalType: 'Injury',
	},

	// バルタザール・メルキオール
	orbStrike: {
		name: '攻撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 8,
	},
	orbGuard: {
		name: '護衛', func: 'executeEnemyMove', type: enemyActionType.block, icon: 'Defense1',
		guardBoss: 12,
	},
	orbStasis: {
		name: '停滞', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness2',
		steal: true,
	},

	// エアデビル
	airDevilStrike: {
		name: '突撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 7,
	},

	// 黒霧
	blackMistGuard: {
		name: '防御', func: 'executeEnemyMove', type: enemyActionType.block, icon: 'Defense1',
		block: 12,
	},
	blackMistStrike: {
		name: '強打', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 7,
	},
	blackMistDouble: {
		name: '連撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 8, count: 2,
	},

	// ヘルハウンド
	hellhoundBurn: {
		name: '灼熱弾', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 10, abnormal: 1, abnormalType: 'Burn', deckCard: 'Burn',
	},
	hellhoundBeam: {
		name: '光線', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 15,
	},

	// ウォーターエレメンタル
	repulse: {
		name: '反発', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		deckCard: 'Dizziness', deckCount: 2,
	},
	waterElementalStrike: {
		name: '突進', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 11,
	},

	// アースエレメンタル
	earthElementalStrike: {
		name: '突撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 9,
	},
	explode: {
		name: '自爆', func: 'executeEnemyMove', type: enemyActionType.none, icon: 'Power1',
		blast: 30,
	},

	// ウィンドエレメンタル
	windElementalStrike: {
		name: '刺突', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 7,
	},
	growSpikes: {
		name: '針の強化', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		thorns: 2,
	},

	// ゼーブル
	zeubleRoar: {
		name: '咆哮', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		debuff: 'weak', secondDebuff: 'frail', turns: 3,
	},
	zeublePower: {
		name: '強化', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		power: 3,
	},
	zeubleSmash: {
		name: '強打', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 25,
	},
	zeubleBite: {
		name: '噛みつき', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 5,
	},

	// バジリスク
	constrict: {
		name: '締め付け', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		constrict: 10,
	},
	basiliskStrike: {
		name: '打撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 16,
	},
	basiliskSmash: {
		name: '強打', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 22,
	},

	// ネクロシスビーコン
	necrosisBeaconStrike: {
		name: '崩壊の一撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 30,
	},

	// 採掘機
	miningGuard: {
		name: '防御攻撃', func: 'executeEnemyMove', type: enemyActionType.blockAndAttack, icon: 'PowerAttack',
		damage: 15, block: 15,
	},
	miningDebuff: {
		name: '弱体攻撃', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 10, debuff: 'defenseDown', secondDebuff: 'weak', turns: 2,
	},
	miningTriple: {
		name: '三連撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 7, count: 3,
	},
	miningSmash: {
		name: '強打', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 32,
	},
	implant: {
		name: '寄生', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
	},

	// レプトマンサー
	daggerCall: {
		name: 'ダガー召喚', func: 'executeEnemyMove', type: enemyActionType.none, icon: 'Power1',
	},
	snakeBite: {
		name: '蛇牙', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 13, count: 2, debuff: 'weak', turns: 2,
	},
	reptoStrike: {
		name: '強襲', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 30,
	},

	// ダガー
	daggerStab: {
		name: '刺傷', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 9, abnormal: 1, abnormalType: 'Injury',
	},
	daggerBurst: {
		name: '自爆', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 25,
	},

	// ジャイアントヘッド
	headStrike: {
		name: '打撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 13,
	},
	headWeak: {
		name: '凝視', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		debuff: 'weak', turns: 1,
	},
	giantAttack: {
		name: 'ジャイアントヘッドアタック', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 30,
	},

	// ネメシス
	nemesisTriple: {
		name: '三連撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 6, count: 3,
	},
	scythe: {
		name: '大鎌', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 45,
	},
	nemesisBurn: {
		name: '業火', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		abnormal: 3, abnormalType: 'Burn',
	},

	// 第4階層・塔の盾と塔の矛
	shieldBash: {
		name: '盾打ち', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 12, strengthLoss: 1,
	},
	shieldFortify: {
		name: '全体防御', func: 'executeEnemyMove', type: enemyActionType.block, icon: 'Defense1',
		partyBlock: 30,
	},
	shieldSmash: {
		name: '強打', func: 'executeEnemyMove', type: enemyActionType.blockAndAttack, icon: 'PowerAttack',
		damage: 34,
	},
	spearBurn: {
		name: '炎の連突', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 5, count: 2, abnormal: 2, abnormalType: 'Burn',
	},
	spearVolley: {
		name: '連続突き', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 10, count: 3,
	},
	spearPower: {
		name: '鼓舞', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		partyPower: 2,
	},

	// テスト用
	banditSnare: {
		name: '足止め', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		damage: 0,
	},
	banditGuard: {
		name: '盾打ち', func: 'executeEnemyMove', type: enemyActionType.blockAndAttack, icon: 'PowerAttack',
		damage: 9, block: 9,
	},
	banditSmash: {
		name: '粉砕', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 18,
	},
	banditDouble: {
		name: '二連撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 5, count: 2,
	},
	banditTaunt: {
		name: '挑発', func: 'executeEnemyMove', type: enemyActionType.none, icon: 'Power2',
		damage: 0,
	},
	banditCut: {
		name: '斬り崩し', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 10, debuffType: 'weak', debuff: 2,
	},
	banditSlash: {
		name: '斬撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 15,
	},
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

	// 第1階層・ボス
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
		detail: `${buffStatus.weak.name}と${buffStatus.defenseDown.name}を2ターン付与する。`,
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
		damage: 8, count: 2, detail: `攻撃後に${buffStatus.sharpArmor.name}を解除する。`,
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
		block: 12, buff: 2, buffType: 'attackUp', detail: `${buffStatus.attackUp.name}2と12ブロックを得る。`,
	},
	inferno: {
		name: '獄炎解放', func: 'executeDiablo', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 2, count: 6, detail: '火傷をすべて強化し、火傷＋を3枚捨て札に加える。',
	},

	// 第2階層・ボス
	// マフス
	mahusCall: {
		name: '双機召喚', func: 'executeEnemyMove', type: enemyActionType.none, icon: 'Power2',
		summons: ['Balthazar', 'Melchior'],
	},
	doubleBeam: {
		name: '二連砲', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 7, count: 2,
	},
	chargeBeam: {
		name: '充填', func: 'executeEnemyMove', type: enemyActionType.blockAndBuff, icon: 'Defense2',
		block: 9, power: 3,
	},
	hyperBeam: {
		name: 'ハイパービーム', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 45,
	},

	// ヘカトンケイル
	champSlap: {
		name: '平手打ち', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 12, debuffType: 'frail', secondDebuffType: 'defenseDown', debuff: 2,
	},
	champStrike: {
		name: '強撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 16,
	},
	champGuard: {
		name: '防御の構え', func: 'executeEnemyMove', type: enemyActionType.blockAndBuff, icon: 'Defense2',
		block: 15, barrier: 5,
	},
	champPower: {
		name: '力溜め', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power1',
		power: 2,
	},
	champTaunt: {
		name: '挑発', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness1',
		debuffType: 'weak', secondDebuffType: 'defenseDown', debuff: 2,
	},
	champRage: {
		name: '憤怒', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		power: 6,
	},
	champExecute: {
		name: '処刑', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 10, count: 2,
	},

	// クイーンビー（ボス）
	beeCall: {
		name: '眷属召喚', func: 'executeEnemyMove', type: enemyActionType.none, icon: 'Power2',
		summons: ['AirDevil', 'AirDevil'],
	},
	queenStrike: {
		name: '毒針', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 18,
	},
	queenRally: {
		name: '女王の号令', func: 'executeEnemyMove', type: enemyActionType.blockAndBuff, icon: 'Defense2',
		block: 15, partyPower: 3,
	},
	queenCurse: {
		name: '女王の呪縛', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Weakness2',
		debuffType: 'weak', secondDebuffType: 'defenseDown', thirdDebuff: 'frail', debuff: 3,
	},

	// マンモス
	mammothStrike: {
		name: '攻撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 20,
	},
	soulStrike: {
		name: 'ソウルストライク', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 6, count: 4,
	},
	darkEcho: {
		name: 'ダークエコー', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 40,
	},
	sludge: {
		name: '汚泥', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 18, deckCard: 'Void',
	},
	mammothTriple: {
		name: '連撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 10, count: 3,
	},

	// 黒麒麟と黄龍
	qilinBeam: {
		name: '光線', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 10, count: 2, abnormal: 2, abnormalType: 'Dizziness',
	},
	qilinGuard: {
		name: '全体防御', func: 'executeEnemyMove', type: enemyActionType.block, icon: 'Defense1',
		partyBlock: 16,
	},
	powerCircle: {
		name: 'パワーサークル', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		partyPower: 3,
	},
	huanglongBeam: {
		name: '光線', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 10, count: 2,
	},

	// ミスラ
	timeTriple: {
		name: '連撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 7, count: 3,
	},
	timeCrush: {
		name: '強打', func: 'executeEnemyMove', type: enemyActionType.debuffAndAttack, icon: 'Break',
		damage: 26, debuffType: 'drawReduction', debuff: 2,
	},
	timeGuard: {
		name: '防御と弱体', func: 'executeEnemyMove', type: enemyActionType.blockAndDebuff, icon: 'Defense2',
		block: 20, debuffType: 'defenseDown', secondDebuffType: 'weak', debuff: 1,
	},
	timeHaste: {
		name: 'ヘイスト', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
	},

	// 第4階層・堕落の心臓
	heartDebilitate: {
		name: '衰弱', func: 'executeEnemyMove', type: enemyActionType.debuff, icon: 'Break',
		debuffType: 'defenseDown', secondDebuffType: 'weak', thirdDebuff: 'frail', debuff: 2,
		deckCards: ['Injury', 'Mucus', 'Void', 'Burn', 'Dizziness'],
	},
	heartBlood: {
		name: '血の連撃', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 2, count: 12,
	},
	heartEcho: {
		name: '心震', func: 'executeEnemyMove', type: enemyActionType.attack, icon: 'Attack',
		damage: 40,
	},
	heartBoost: {
		name: '脈動', func: 'executeEnemyMove', type: enemyActionType.buff, icon: 'Power2',
		power: 2,
	},

	// 気絶（ホーンバード・シルフィードベル・マフス）
	stun: {
		name: '気絶', func: 'executeEnemyMove', type: enemyActionType.none, icon: 'Power1',
		detail: 'このターンは行動できない。',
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
/* createEnemy：通常敵・スライム・ボスに共通する初期状態を作る
/*******************************************************/
function createEnemy({
	name, size, minHP, maxHP, image, isBoss = false,
	actionAlgorithm, actionFirst = '', initialStatus = [], actionCount = {},
}){
	// 立ち絵のサイズに関係なくボスのHPは固定し、通常敵のHPは編成抽選後に設定する。
	const hp = isBoss ? maxHP : 0;
	return {
		name,
		size,
		isBoss,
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
	if(move.func === 'executeEnemyMove' || move.func === 'executeDiablo' || move.func === 'executeGoblinKing' || key.startsWith('crusher')){
		move.key = key;
	}
	// executeEnemyMove の実行用に弱体名と持続ターン数を分ける。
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
		const names = [move.debuff, move.secondDebuff, move.thirdDebuff].filter(Boolean).map(id => buffStatus[id].name);
		move.detail = `${names.join('・')}を${move.turns}ターン付与する。`;
	}
	if(move.power){
		move.detail = (move.detail ?? '') + `自身は${buffStatus.attackUp.name}${move.power}を得る。`;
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
/* executeEnemyHits：攻撃開始時の予兆を使い、どちらかが倒れた時点で連撃を止める
/*******************************************************/
function executeEnemyHits(enemy, player, animate, move){
	let damagingHits = 0;
	for(let i = 0; i < (move.count ?? 1) && player.remainHP > 0 && enemy.currentStatus.remainHP > 0; i++){
		const damage = enemyActionAttack(enemy, player, animate, move.damage);
		if(damage > 0){
			damagingHits++;
		}
	}
	// ブロックや幻影で防いだ分を除き、負傷の追加演出は連撃全体で1回にまとめる。
	if(damagingHits > 0 && enemy.currentStatus.status.some(item => item.id === buffStatus.painfulStab.id)){
		enemyActionAbnormal(animate, Array.from({length: damagingHits}, () => deepCopyCard(abnormalCardList.Injury)));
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
	// 召喚・寄生は演出用のコピーでは予約せず、編成更新時・勝利時に一度だけ処理する。
	if(move.key === 'daggerCall' && !animate){
		state.callDagger = true;
	}
	if(move.key === 'implant' && !animate){
		state.implanted = true;
	}
	if(move.thorns){
		state.boosts++;
		enemyActionStatusBuf(enemy, animate, buffStatus.counter, move.thorns);
	}
	if(move.constrict){
		enemyActionStatusDebuff(enemy, player, animate, buffStatus.constricted, move.constrict);
	}
	if(move.key === 'heartBoost'){
		strengthenHeart(enemy, animate);
	}
	if(move.deckCard || move.deckCards){
		const keys = move.deckCards ?? Array(move.deckCount ?? 1).fill(move.deckCard);
		const cards = keys.map(key => deepCopyCard(abnormalCardList[key]));
		if(animate){
			animatePlayerAddDeck(cards);
		} else {
			for(const card of cards){
				insertAbnormalCard(card);
			}
		}
	}
	// 爆発は攻撃力や反射の影響を受けず、ブロックで軽減できる。
	if(move.blast){
		const blocked = Math.min(player.block, move.blast);
		player.block -= blocked;
		if(move.blast > blocked){
			battleDamageHP(move.blast - blocked, player, animate, true);
		}
		if(animate){
			enemyAttackWaitFlag = true;
		}
		status.remainHP = 0;
		return;
	}
	// 予兆の再表示では進めず、実際に選んだ技の履歴だけを残す。
	if(move.summons && !animate){
		state.pendingBossSummons = move.summons;
	}
	if(move.steal && !animate){
		stealOrbCard(status);
	}
	if(move.guardBoss){
		const boss = enemies.find(ally => ally.isBoss && ally.currentStatus.remainHP > 0);
		if(boss){
			enemyActionBlock(boss, animate, move.guardBoss);
		}
	}
	if(move.barrier){
		state.stances++;
		enemyActionStatusBuf(enemy, animate, buffStatus.barrier, move.barrier);
	}
	if(move.key === 'timeHaste'){
		state.healed = true;
		status.remainHP = Math.floor(status.maxHP / 2);
		status.status = status.status.filter(item => item.type !== statusType.debuff);
	}
	if(move.key === 'champRage'){
		// 攻撃力アップやバリアを残し、弱体効果だけを解除する。
		status.status = status.status.filter(item => item.type !== statusType.debuff);
		state.rageStep = state.step;
	}
	if(move.key === 'setekhDrill'){
		state.multiUses++;
	}
	if(move.damage){
		const before = player.remainHP;
		executeEnemyHits(enemy, player, animate, move);
		releaseSpireSurround(enemies, player);
		if(move.key === 'daggerBurst'){
			status.remainHP = 0;
		}
		// 反射やカウンターで倒された場合は吸収で復活させない。
		if(status.remainHP <= 0){
			return;
		}
		if(move.key === 'shieldSmash' && before > player.remainHP){
			enemyActionBlock(enemy, animate, before - player.remainHP);
		}
		if(move.strengthLoss){
			enemyActionStatusDebuff(enemy, player, animate, buffStatus.attackDown, move.strengthLoss);
		}
		if(move.key === 'siphon'){
			status.remainHP = Math.min(status.maxHP, status.remainHP + Math.max(0, before - player.remainHP));
		}
		if(player.remainHP <= 0){
			return;
		}
	}
	// セレストの負傷はHP被害の有無にかかわらず、技ごとに指定枚数を加える。
	if(move.abnormal){
		enemyActionAbnormal(animate, Array.from({length: move.abnormal}, () => deepCopyCard(abnormalCardList[move.abnormalType])));
	}
	if(move.key === 'banditSnare'){
		enemyActionStatusDebuff(enemy, player, animate, buffStatus.dexterityDown, 2);
	}
	if(move.key === 'fly'){
		enemyActionStatusBuf(enemy, animate, buffStatus.flight, 3);
	}
	if(move.power){
		enemyActionStatusBuf(enemy, animate, buffStatus.attackUp, move.power);
	}
	for(const key of [move.debuff, move.secondDebuff, move.thirdDebuff]){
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
	if(move.key === 'goblinGuard'){
		// 防御予兆の後に全員倒された場合は自身を守り、次の予兆から攻撃に切り替える。
		const allies = getGoblinAllies(status, enemies);
		const target = allies[Math.floor(move.guardRoll * allies.length)] ?? enemy;
		enemyActionBlock(target, animate, move.block);
	} else if(move.block){
		enemyActionBlock(getGuardTarget(enemies) ?? enemy, animate, move.block);
	}
	if(move.heal || move.partyPower || move.partyBlock){
		for(const ally of enemies){
			const target = ally.currentStatus;
			if(target.remainHP <= 0 || target.status.some(item => item.id === dead.id)){
				continue;
			}
			if(move.partyBlock){
				enemyActionBlock(ally, animate, move.partyBlock);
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
/* strengthenHeart：脈動の共通強化に先立ち、攻撃力の負の部分を戻して回数別の効果を加える
/*******************************************************/
function strengthenHeart(enemy, animate){
	const status = enemy.currentStatus;
	const up = status.status.find(item => item.id === buffStatus.attackUp.id);
	const down = status.status.find(item => item.id === buffStatus.attackDown.id);
	if(down && down.amount > (up?.amount ?? 0)){
		down.amount = up?.amount ?? 0;
	}
	const count = ++status.actionCount.boosts;
	if(count === 1){
		enemyActionStatusBuf(enemy, animate, buffStatus.mount, 2);
	} else if(count === 2){
		enemyActionStatusBuf(enemy, animate, buffStatus.beatOfDeath, 1);
	} else if(count === 3){
		enemyActionStatusBuf(enemy, animate, buffStatus.painfulStab, 1);
	} else {
		enemyActionStatusBuf(enemy, animate, buffStatus.attackUp, count === 4 ? 10 : 50);
	}
}

/*******************************************************/
/* applyEnemyHitEffects：ブロックを貫通したアタックの各ヒットで被弾時の状態を更新する
/*******************************************************/
function applyEnemyHitEffects(enemy){
	const status = enemy.currentStatus;
	// 連撃でもHPを削ったヒットごとに、直前と異なる予兆へ変える。
	if(status.status.some(item => item.id === buffStatus.reactive.id)){
		status.nextAction = actionMining(status, true);
	}
	const flight = status.status.find(item => item.id === buffStatus.flight.id);
	const armor = status.status.find(item => item.id === buffStatus.armor.id);
	const training = status.status.find(item => item.id === buffStatus.training.id);
	const anger = status.status.find(item => item.id === buffStatus.anger.id);
	if(anger){
		enemyActionStatusBuf(enemy, false, buffStatus.attackUp, anger.amount);
	}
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
	if(flight?.amount === 0 || (armor?.amount === 0 && enemy.actionAlgorithm === 'actionBelleSylphid')){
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
/* 予兆の実行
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
/* エネミーの行動決定と固有処理
/*****************************************************************************/
// 第1階層・スライム系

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

	const rank = state.rank;
	const large = rank === 'L';
	const bronze = state.color === 'bronze';
	if(rank === 'S'){
		// アシッドSは攻撃力減少と攻撃を交互に使い、スパイクSは毎ターン攻撃する。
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
/* setupLargeSlime：通常戦の抽選または親からの引き継ぎで最大HPが確定してから分裂値を設定する
/*******************************************************/
function setupLargeSlime(enemy){
	const status = enemy.currentStatus;
	if(status.maxHP > 1){
		status.status.push({...buffStatus.slimeSplit, amount: Math.floor(status.maxHP / 2)});
	}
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

// 第1階層・弱プールから出現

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

// 第1階層・強プールから出現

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
	// アタック封印は2ターン目以降に一度だけ候補に加える。
	const state = status.actionCount;
	console.log(state);
	const attackSealed = !state.onceAttackFlag && currentTurn !== 1 ? 25 : 0;
	const move = selectEnemyMove({purgatoryStrike: 45, dread: 55, attackSealed}, true);
	if(move.name === enemyMoves.attackSealed.name){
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

// 第1階層・ゴブリン集団

/*******************************************************/
/* decideGoblinGroup：各種の出現上限を守って8枠から4体を抽選する
/*******************************************************/
function decideGoblinGroup(){
	const candidates = [
		enemyList.GoblinGuardian, enemyList.GoblinCleric,
		enemyList.GoblinMonk, enemyList.GoblinMonk,
		enemyList.GoblinStranger, enemyList.GoblinStranger,
		enemyList.Goblin, enemyList.Goblin,
	];
	return shuffleArray(candidates).slice(0, 4);
}

/*******************************************************/
/* getGoblinAllies：ガーディアン自身と討伐済みの敵を護衛候補から除く
/*******************************************************/
function getGoblinAllies(status, enemies){
	return enemies.filter(ally => ally.currentStatus !== status && ally.currentStatus.remainHP > 0 &&
		!ally.currentStatus.status.some(item => item.id === dead.id));
}

/*******************************************************/
/* actionGoblinGuardian：仲間がいればかばい、単独なら攻撃する
/*******************************************************/
function actionGoblinGuardian(status){
	if(getGoblinAllies(status, currentEnemies).length === 0){
		return createEnemyMove('guardianStrike');
	}
	// 行動時に生きている仲間から選び、実処理と演出で同じ相手を守るため抽選値を保存する。
	return createEnemyMove('goblinGuard', {guardRoll: Math.random()});
}

/*******************************************************/
/* actionGoblinMonk：怒りによる攻撃力補正を受ける通常攻撃を選ぶ
/*******************************************************/
function actionGoblinMonk(){
	return createEnemyMove('monkStrike');
}

/*******************************************************/
/* actionGoblinStranger：毎ターン弱体効果を伴うスマッシュを選ぶ
/*******************************************************/
function actionGoblinStranger(){
	return createEnemyMove('goblinSmash');
}

/*******************************************************/
/* actionGoblinCleric：初回は2回、以降は3回チャージしてから大技を放つ
/*******************************************************/
function actionGoblinCleric(status){
	const step = status.actionCount.step;
	return createEnemyMove(step % 4 === 2 ? 'clericBlast' : 'clericCharge');
}

/*******************************************************/
/* actionGoblin：毎ターン通常攻撃を選ぶ
/*******************************************************/
function actionGoblin(){
	return createEnemyMove('goblinStrike');
}

// 第1階層・エリート

/*******************************************************/
/* actionGoblinMonster：ゴブリンモンスターの次の行動を決定する
/*******************************************************/
function actionGoblinMonster(status){
	console.log('actionGoblinMonster');
	if(currentTurn === 1){
		return createEnemyMove('goblinMonsterStrategy');
	}
	return selectEnemyMove({goblinMonsterStrike: 67, goblinMonsterSting: 33});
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

// 第2階層・弱プールから出現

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
/* actionBelleSylphid：初手と甲殻砕きの直後は双鋏と吸収だけを抽選する
/*******************************************************/
function actionBelleSylphid(status){
	const last = status.actionCount.last;
	return selectEnemyMove({claws: 40, siphon: 40, crush: last && last !== 'crush' ? 20 : 0});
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

// 第2階層・強プールから出現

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
/* getGuardTarget：同じ編成で生きている護衛対象を取得する
/*******************************************************/
function getGuardTarget(enemies){
	return enemies.find(enemy => enemy.actionAlgorithm === 'actionGoblinMagi' && enemy.currentStatus.remainHP > 0);
}

/*******************************************************/
/* actionTrold：護衛対象がいなくなった後は護衛の代わりに三連撃を選ぶ
/*******************************************************/
function actionTrold(status){
	const support = getGuardTarget(currentEnemies) ? 'guard' : 'flurry';
	return selectEnemyMove({slash: 35, [support]: 65});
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

// 第2階層・エリート

/*******************************************************/
/* createGoblinMinions：通常戦の敵定義を変更せず、個体ごとにミニオン属性を付ける
/*******************************************************/
function createGoblinMinions(count){
	const minions = deepCopyEnemies(enemyRandomOrganize(count, goblinMinionList));
	for(const minion of minions){
		minion.currentStatus.status.push({...buffStatus.minion});
	}
	return minions;
}

/*******************************************************/
/* decideGoblinKingGroup：お供2体の後にキングが行動する編成を作る
/*******************************************************/
function decideGoblinKingGroup(){
	return [...createGoblinMinions(2), enemyList.GoblinKing];
}

/*******************************************************/
/* actionGoblinKing：生存するお供の数と直前に実行した技から次の行動を抽選する
/*******************************************************/
function actionGoblinKing(status){
	const count = currentEnemies.filter(enemy => enemy.currentStatus.remainHP > 0 && isMinion(enemy)).length;
	const last = status.actionCount.last;
	let weights;
	if(count === 0){
		weights = {kingSmash: 25, kingCall: 75};
	} else if(count === 1){
		// 直前が攻撃のときだけ、召喚と鼓舞を5対3で抽選する。
		weights = last === 'kingSmash' ? {kingCall: 5, kingRally: 3} : {kingSmash: 50, kingCall: 50};
	} else {
		weights = {kingSmash: 34, kingRally: 66};
	}
	// 同じ技を連続で使わない。予兆の表示や再開では履歴を更新しない。
	delete weights[last];
	return selectEnemyMove(weights);
}

/*******************************************************/
/* executeGoblinKing：確定した予兆に従い、連撃・鼓舞・召喚予約を処理する
/*******************************************************/
function executeGoblinKing(enemy, player, animate, enemies){
	const status = enemy.currentStatus;
	const move = status.nextAction;
	status.actionCount.last = move.key;
	if(move.key === 'kingSmash'){
		executeEnemyHits(enemy, player, animate, move);
	} else if(move.key === 'kingRally'){
		for(const ally of enemies){
			if(ally.currentStatus.remainHP <= 0 || ally.currentStatus.status.some(item => item.id === dead.id)){
				continue;
			}
			enemyActionStatusBuf(ally, animate, buffStatus.attackUp, move.partyPower);
			if(isMinion(ally)){
				enemyActionBlock(ally, animate, move.block);
			}
		}
	} else if(move.key === 'kingCall' && !animate){
		// 行動中は配列を変更せず、演出用のコピーでは再抽選しない。
		status.actionCount.pendingSummon = move.summon;
	}
}

/*******************************************************/
/* resolveGoblinSummons：敵の行動終了後に空いた枠へお供を追加し、次ターンから行動させる
/*******************************************************/
function resolveGoblinSummons(){
	const king = currentEnemies.find(enemy => enemy.actionAlgorithm === 'actionGoblinKing');
	if(!king || king.currentStatus.remainHP <= 0 || !king.currentStatus.actionCount.pendingSummon){
		return;
	}
	const state = king.currentStatus.actionCount;
	const survivors = currentEnemies.filter(enemy => enemy.currentStatus.remainHP > 0 && isMinion(enemy));
	const count = Math.min(state.pendingSummon, goblinMinionLimit - survivors.length);
	delete state.pendingSummon;
	const newcomers = createGoblinMinions(count);
	for(const minion of newcomers){
		const hp = minion.minHP + Math.floor(Math.random() * (minion.maxHP - minion.minHP + 1));
		minion.currentStatus.maxHP = hp;
		minion.currentStatus.remainHP = hp;
	}
	// 生き残った個体のHP・チャージ・ターゲットは維持し、倒された個体の枠を再利用する。
	currentEnemies = [...survivors, ...newcomers, king];
	currentEnemies.forEach((enemy, index) => {
		enemy.currentStatus.divId = `enemy${index}`;
	});
	if(!currentEnemies.includes(currentTarget)){
		targetingEnemy();
	}
}

/*******************************************************/
/* actionSetekh：単発は連続禁止、連撃は最大2回連続で選ぶ
/*******************************************************/
function actionSetekh(status){
	const state = status.actionCount;
	const move = selectEnemyMove({
		setekhPierce: state.last === 'setekhPierce' ? 0 : 15,
		setekhDrill: state.last === 'setekhDrill' && state.repeats >= 2 ? 0 : 85,
	});
	// 単発を挟んでも、実行済みの連撃回数だけ攻撃回数を増やす。
	if(move.key === 'setekhDrill'){
		move.count += state.multiUses;
	}
	return move;
}

/*******************************************************/
/* actionCeleste：毎ターン負傷を伴う攻撃を選ぶ
/*******************************************************/
function actionCeleste(){
	return createEnemyMove('celesteStrike');
}

// 第2階層・ボスの召喚敵

/*******************************************************/
/* actionOrb：カードを預かるまでは停滞を優先する
/*******************************************************/
function actionOrb(status){
	if(!status.actionCount.stolenCard && probability(75)){
		return createEnemyMove('orbStasis');
	}
	return selectEnemyMove({orbStrike: 30, orbGuard: 70});
}

/*******************************************************/
/* stealOrbCard：山札を優先し、最も希少なカードの中から1枚を隔離する
/*******************************************************/
function stealOrbCard(status){
	const pile = myDeck.length ? myDeck : myTrash;
	if(!pile.length || status.actionCount.stolenCard){
		return;
	}
	const ranks = [rarity.starter, rarity.common, rarity.uncommon, rarity.rare];
	const scores = pile.map(card => ranks.indexOf(card.rarity));
	const highest = Math.max(...scores);
	const candidates = scores.flatMap((score, index) => score === highest ? [index] : []);
	const index = candidates[Math.floor(Math.random() * candidates.length)];
	const card = pile === myDeck ? spliceDeck(index) : spliceTrash(index);
	status.actionCount.stolenCard = card;
	status.status.push({...buffStatus.stasis, effect: `撃破時に「${card.name}」を手札に戻す。手札が満杯なら捨て札に戻す。`});
}

/*******************************************************/
/* releaseOrbCard：撃破時に停滞を解除し、手札上限を超えたカードは捨て札に戻す
/*******************************************************/
function releaseOrbCard(status){
	const card = status.actionCount.stolenCard;
	delete status.actionCount.stolenCard;
	if(myHand.length < maxHandCardNum){
		pushHand(card);
	} else {
		pushTrash(card);
	}
}

/*******************************************************/
/* actionAirDevil：毎ターン突撃する
/*******************************************************/
function actionAirDevil(){
	return createEnemyMove('airDevilStrike');
}

// 第3階層・通常戦

/*******************************************************/
/* decideElementals：エレメンタル3種を各2体ずつ用意し、重複を許す上限を2体として抽選する
/*******************************************************/
function decideElementals(count){
	const elementals = [enemyList.WaterElemental, enemyList.EarthElemental, enemyList.WindElemental];
	return shuffleArray([...elementals, ...elementals]).slice(0, count);
}

/*******************************************************/
/* setupBlackMist：個体固有の打点と中央の個体を戦闘開始時に固定する
/*******************************************************/
function setupBlackMist(enemy){
	const state = enemy.currentStatus.actionCount;
	state.damage = 7 + Math.floor(Math.random() * 5);
	state.center = currentEnemies[1] === enemy;
}

/*******************************************************/
/* actionBlackMist：左右の個体だけ2手目以降に連撃を加え、防御と連撃の連続使用を防ぐ
/*******************************************************/
function actionBlackMist(status){
	const state = status.actionCount;
	const double = !state.center && state.step > 0;
	const weight = double ? 3 : 5;
	const move = selectEnemyMove({
		blackMistGuard: state.last === 'blackMistGuard' ? 0 : weight,
		blackMistStrike: weight,
		blackMistDouble: double && state.last !== 'blackMistDouble' ? 4 : 0,
	});
	if(move.key === 'blackMistStrike'){
		move.damage = state.damage;
	}
	return move;
}

/*******************************************************/
/* resolveEnemyRevivals：黒霧は2ターン後、マンモスは次の敵ターン終了時に復活する
/*******************************************************/
function resolveEnemyRevivals(){
	for(const enemy of currentEnemies){
		const status = enemy.currentStatus;
		const state = status.actionCount;
		if(!state.revive || --state.revive > 0){
			continue;
		}
		if(enemy.actionAlgorithm === 'actionMammoth'){
			status.remainHP = status.maxHP;
			status.actionCount = {awakened: true, step: 0, last: ''};
			status.status = [{...buffStatus.bossRegen, amount: 10}];
			if(state.power){
				enemyActionStatusBuf(enemy, false, buffStatus.attackUp, state.power);
			}
			targetingEnemy();
			continue;
		}
		status.remainHP = Math.floor(status.maxHP / 2);
		status.block = 0;
		status.status = [{...buffStatus.lifeLink}];
		state.last = '';
	}
}

/*******************************************************/
/* actionHellhound：火傷を加える攻撃と単発攻撃を抽選する
/*******************************************************/
function actionHellhound(){
	return selectEnemyMove({hellhoundBurn: 60, hellhoundBeam: 40});
}

/*******************************************************/
/* actionWaterElemental：通常攻撃の直後は必ずめまいを加える
/*******************************************************/
function actionWaterElemental(status){
	return selectEnemyMove({waterElementalStrike: status.actionCount.last === 'waterElementalStrike' ? 0 : 20, repulse: 80});
}

/*******************************************************/
/* actionEarthElemental：爆発までの残りターンで攻撃と自爆を切り替える
/*******************************************************/
function actionEarthElemental(status){
	return createEnemyMove(status.actionCount.step >= 2 ? 'explode' : 'earthElementalStrike');
}

/*******************************************************/
/* actionWindElemental：反撃の強化は6回までとし、それ以降は攻撃する
/*******************************************************/
function actionWindElemental(status){
	const state = status.actionCount;
	if(state.boosts >= 6){
		return createEnemyMove('windElementalStrike');
	}
	return createEnemyMove(state.last === 'windElementalStrike' || probability(50) ? 'growSpikes' : 'windElementalStrike');
}

/*******************************************************/
/* actionZeuble：初手に弱体を付与し、噛みつきの回数を奇数ターンごとに増やす
/*******************************************************/
function actionZeuble(status){
	const state = status.actionCount;
	if(state.step === 0){
		return createEnemyMove('zeubleRoar');
	}
	if(state.last === 'zeubleBite'){
		return createEnemyMove('zeublePower');
	}
	if(probability(50)){
		return createEnemyMove('zeubleBite', {count: Math.ceil(currentTurn / 2)});
	}
	return createEnemyMove(state.last === 'zeubleSmash' ? 'zeublePower' : 'zeubleSmash');
}

/*******************************************************/
/* actionBasilisk：締め付けの有無で強打と締め付けを切り替える
/*******************************************************/
function actionBasilisk(status){
	if(playerStatus.statuses.some(item => item.id === buffStatus.constricted.id)){
		return selectEnemyMove({basiliskStrike: 1, basiliskSmash: 1});
	}
	return selectEnemyMove({basiliskStrike: 1, constrict: status.actionCount.last === 'constrict' ? 0 : 1});
}

/*******************************************************/
/* actionGargoyle：ランページシェルと技を共有し、開幕の興奮を直前の行動として扱う
/*******************************************************/
function actionGargoyle(status){
	const state = status.actionCount;
	const move = selectEnemyMove({
		crusherStrike: state.last === 'crusherStrike' ? 0 : 25,
		crusherGuard: 30,
		crusherPower: state.last === 'crusherPower' ? 0 : 45,
	});
	state.last = move.key;
	return move;
}

/*******************************************************/
/* actionNecrosisBeacon：毎ターン基本打点を10増やし、変化による一時減少はダメージ計算で適用する
/*******************************************************/
function actionNecrosisBeacon(status){
	return createEnemyMove('necrosisBeaconStrike', {damage: enemyMoves.necrosisBeaconStrike.damage + 10 * status.actionCount.step});
}

/*******************************************************/
/* actionMining：初手を3種類に限定し、被弾時は現在の予兆を抽選から除く
/*******************************************************/
function actionMining(status, reroll = false){
	const state = status.actionCount;
	if(!reroll && state.step === 0){
		return selectEnemyMove({miningGuard: 1, miningDebuff: 1, miningTriple: 1});
	}
	const weights = {miningGuard: 30, miningDebuff: 20, miningTriple: 30, miningSmash: 10, implant: state.implanted ? 0 : 10};
	if(reroll){
		delete weights[status.nextAction.key];
	}
	return selectEnemyMove(weights);
}

// 第3階層・エリートと召喚敵

/*******************************************************/
/* actionReptomancer：初手は召喚し、以後は連続攻撃の制限とダガーの上限を考慮して抽選する
/*******************************************************/
function actionReptomancer(status){
	const state = status.actionCount;
	if(state.step === 0){
		return createEnemyMove('daggerCall');
	}
	const full = currentEnemies.filter(enemy => isMinion(enemy) && enemy.currentStatus.remainHP > 0).length >= 4;
	return selectEnemyMove({
		daggerCall: full ? 0 : 1,
		snakeBite: state.last === 'snakeBite' ? 0 : (full ? 2 : 1),
		reptoStrike: state.last === 'reptoStrike' ? 0 : 1,
	});
}

/*******************************************************/
/* resolveDaggerSummons：自爆したダガーを除き、本体の左右に最大2体ずつ配置する
/*******************************************************/
function resolveDaggerSummons(){
	const leader = currentEnemies.find(enemy => enemy.actionAlgorithm === 'actionReptomancer');
	if(!leader || leader.currentStatus.remainHP <= 0){
		return;
	}
	const state = leader.currentStatus.actionCount;
	const daggers = currentEnemies.filter(enemy => enemy !== leader && enemy.currentStatus.remainHP > 0);
	// 全員の行動が終わってから追加し、召喚ターンには攻撃させない。
	if(state.callDagger && daggers.length < 4){
		const [dagger] = deepCopyEnemies([enemyList.Dagger]);
		const hp = dagger.minHP + Math.floor(Math.random() * (dagger.maxHP - dagger.minHP + 1));
		dagger.currentStatus.maxHP = hp;
		dagger.currentStatus.remainHP = hp;
		daggers.push(dagger);
	}
	state.callDagger = false;
	daggers.splice(Math.ceil(daggers.length / 2), 0, leader);
	currentEnemies = daggers;
	currentEnemies.forEach((enemy, index) => {
		enemy.currentStatus.divId = `enemy${index}`;
	});
	if(!currentEnemies.includes(currentTarget)){
		currentTarget = leader;
	}
}

/*******************************************************/
/* actionDagger：初回は負傷を加え、次の行動で自爆する
/*******************************************************/
function actionDagger(status){
	return createEnemyMove(status.actionCount.step === 0 ? 'daggerStab' : 'daggerBurst');
}

/*******************************************************/
/* actionGiantHead：4ターンの猶予後に強攻撃を開始し、最大70まで上昇させる
/*******************************************************/
function actionGiantHead(status){
	const step = status.actionCount.step;
	if(step < 4){
		return selectEnemyMove({headStrike: 1, headWeak: 1});
	}
	return createEnemyMove('giantAttack', {damage: Math.min(70, enemyMoves.giantAttack.damage + (step - 4) * 5)});
}

/*******************************************************/
/* actionNemesis：初手の大鎌と、大鎌・火傷の連続使用を禁止する
/*******************************************************/
function actionNemesis(status){
	const state = status.actionCount;
	return selectEnemyMove({
		nemesisTriple: 35,
		scythe: state.step && state.last !== 'scythe' ? 30 : 0,
		nemesisBurn: state.last === 'nemesisBurn' ? 0 : 35,
	});
}

// 第4階層・エリート

/*******************************************************/
/* actionSpireShield：3ターンごとに強打し、残りの2手は盾打ちと全体防御を順不同で使う
/*******************************************************/
function actionSpireShield(status){
	const {step, last} = status.actionCount;
	if(step % 3 === 2){
		return createEnemyMove('shieldSmash');
	}
	if(step % 3 === 0){
		return selectEnemyMove({shieldBash: 1, shieldFortify: 1});
	}
	return createEnemyMove(last === 'shieldBash' ? 'shieldFortify' : 'shieldBash');
}

/*******************************************************/
/* actionSpireSpear：初手は炎の連突、2ターン目以降は連続突きを起点に3手で一巡する
/*******************************************************/
function actionSpireSpear(status){
	const {step, last} = status.actionCount;
	if(step === 0){
		return createEnemyMove('spearBurn');
	}
	if(step % 3 === 1){
		return createEnemyMove('spearVolley');
	}
	if(step % 3 === 2){
		return selectEnemyMove({spearBurn: 1, spearPower: 1});
	}
	return createEnemyMove(last === 'spearPower' ? 'spearBurn' : 'spearPower');
}

// テスト用

/*******************************************************/
/* actionBandit：盗賊の役割ごとに初手と以降の繰り返しを選ぶ
/*******************************************************/
function actionBandit(status){
	const {step, role} = status.actionCount;
	if(role === 'Point'){
		return createEnemyMove('banditDouble');
	}
	if(role === 'Bear'){
		return createEnemyMove(!step ? 'banditSnare' : step % 2 ? 'banditGuard' : 'banditSmash');
	}
	return createEnemyMove(!step ? 'banditTaunt' : step % 2 ? 'banditCut' : 'banditSlash');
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

// 第1階層・ボス（ゴールドスライムの行動決定はスライム共通の actionTowerSlime を使用）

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
/* setupDogu：攻撃態勢の開始時に次の変形までの必要ダメージを表示する
/*******************************************************/
function setupDogu(enemy){
	const status = enemy.currentStatus;
	status.status.push({...buffStatus.modeShift, amount: status.actionCount.threshold});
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

// 第2階層・ボス

/*******************************************************/
/* actionMahus：初手に随伴機を召喚し、以降は6手の周期を繰り返す
/*******************************************************/
function actionMahus(status){
	const step = status.actionCount.step;
	const cycle = ['doubleBeam', 'chargeBeam', 'doubleBeam', 'chargeBeam', 'hyperBeam', 'stun'];
	return createEnemyMove(step === 0 ? 'mahusCall' : cycle[(step - 1) % cycle.length]);
}

/*******************************************************/
/* actionHekatonkheir：前半の挑発と、憤怒後の処刑を通常行動より優先する
/*******************************************************/
function actionHekatonkheir(status){
	const state = status.actionCount;
	if(!state.rageStep){
		if(status.remainHP < status.maxHP / 2){
			return createEnemyMove('champRage');
		}
		if(state.step % 4 === 3){
			return createEnemyMove('champTaunt');
		}
	} else if((state.step - state.rageStep) % 3 === 0){
		return createEnemyMove('champExecute');
	}
	const weights = {champSlap: 25, champStrike: 45, champGuard: state.stances < 2 ? 15 : 0, champPower: 15};
	delete weights[state.last];
	return selectEnemyMove(weights);
}

/*******************************************************/
/* actionQueenBeeBoss：初手召喚、4手目の呪縛、空き枠に応じた再召喚を決める
/*******************************************************/
function actionQueenBeeBoss(status){
	const state = status.actionCount;
	if(state.step === 0){
		return createEnemyMove('beeCall');
	}
	if(state.step === 3){
		return createEnemyMove('queenCurse');
	}
	const count = currentEnemies.filter(enemy => isMinion(enemy) && enemy.currentStatus.remainHP > 0).length;
	const summon = count < enemyMoves.beeCall.summons.length ? 25 : 0;
	return selectEnemyMove({beeCall: summon, queenStrike: 70 - summon, queenRally: state.last === 'queenRally' ? 0 : 30});
}

/*******************************************************/
/* applySlowDamage：スローの倍率を予測値と実際のアタックに共通で適用する
/*******************************************************/
function applySlowDamage(damage, enemy){
	const slow = enemy?.currentStatus?.status.find(item => item.id === buffStatus.slow.id);
	return slow?.amount ? Math.floor(damage * (10 + slow.amount) / 10) : damage;
}

// 第3階層・ボス

/*******************************************************/
/* actionMammoth：形態ごとの初手と連続使用制限から攻撃を決める
/*******************************************************/
function actionMammoth(status){
	const state = status.actionCount;
	if(state.awakened){
		return state.step === 0 ? createEnemyMove('darkEcho') : selectEnemyMove({sludge: 1, mammothTriple: 1});
	}
	if(!state.step || state.last === 'soulStrike'){
		return createEnemyMove('mammothStrike');
	}
	return selectEnemyMove({mammothStrike: state.repeats >= 2 ? 0 : 75, soulStrike: 25});
}

/*******************************************************/
/* actionQilin：初手の連撃と全体防御を交互に使用する
/*******************************************************/
function actionQilin(status){
	return createEnemyMove(status.actionCount.step % 2 === 0 ? 'qilinBeam' : 'qilinGuard');
}

/*******************************************************/
/* actionHuanglong：初手の全体強化と連撃を交互に使用する
/*******************************************************/
function actionHuanglong(status){
	return createEnemyMove(status.actionCount.step % 2 === 0 ? 'powerCircle' : 'huanglongBeam');
}

/*******************************************************/
/* actionMithra：HPが半分を下回った次の予兆を一度だけ回復に固定する
/*******************************************************/
function actionMithra(status){
	const state = status.actionCount;
	if(!state.healed && status.remainHP < status.maxHP / 2){
		return createEnemyMove('timeHaste');
	}
	return selectEnemyMove({
		timeTriple: 45,
		timeCrush: state.last === 'timeCrush' ? 0 : 35,
		timeGuard: state.last === 'timeGuard' ? 0 : 20,
	});
}

// 第4階層・ボス

/*******************************************************/
/* actionCorruptHeart：初手の衰弱後、単発と連撃を1回ずつ行い、3手目に強化する
/*******************************************************/
function actionCorruptHeart(status){
	const {step, last} = status.actionCount;
	if(step === 0){
		return createEnemyMove('heartDebilitate');
	}
	if(step % 3 === 0){
		return createEnemyMove('heartBoost');
	}
	if(step % 3 === 1){
		return selectEnemyMove({heartBlood: 1, heartEcho: 1});
	}
	return createEnemyMove(last === 'heartBlood' ? 'heartEcho' : 'heartBlood');
}

/*******************************************************/
/* createBossParty：マップで固定したボスと開幕のお供を戦闘用に複製する
/*******************************************************/
function createBossParty(key){
	const party = deepCopyEnemies([bossEnemyList[key]]);
	if(key === 'Qilin'){
		party.push(...deepCopyEnemies([bossEnemyList.Huanglong]));
	} else if(key === 'Mammoth'){
		// 狂信者はミノタウロスのHPと行動を共有し、本体の最終撃破時だけ撤退する。
		const allies = deepCopyEnemies([enemyList.Minotaur, enemyList.Minotaur]);
		for(const ally of allies){
			ally.name = '狂信者';
			ally.size = 'small';
			ally.image = 'images/enemy/small/uinasu_dark.png';
			const hp = ally.minHP + Math.floor(Math.random() * (ally.maxHP - ally.minHP + 1));
			ally.currentStatus.maxHP = hp;
			ally.currentStatus.remainHP = hp;
			ally.currentStatus.status.push({...buffStatus.minion});
		}
		party.unshift(...allies);
	}
	party.forEach((enemy, index) => {
		enemy.currentStatus.divId = `enemy${index}`;
	});
	return party;
}

/*******************************************************/
/* prepareAwakening：復活待機中は攻撃対象から外し、正の攻撃力補正だけを記録する
/*******************************************************/
function prepareAwakening(status){
	const state = status.actionCount;
	const up = status.status.find(item => item.id === buffStatus.attackUp.id);
	const down = status.status.find(item => item.id === buffStatus.attackDown.id);
	state.power = Math.max(0, (up?.amount ?? 0) - (down?.amount ?? 0));
	state.revive = 1;
	status.remainHP = 0;
	status.block = 0;
	status.nextAction = {};
	status.status = [dead];
}

// 共通処理

/*******************************************************/
/* resolveBossSummons：全員の行動後、ボスの左右の空き枠だけを補充する
/*******************************************************/
function resolveBossSummons(){
	const boss = currentEnemies.find(enemy => enemy.currentStatus.actionCount.pendingBossSummons);
	if(!boss || boss.currentStatus.remainHP <= 0){
		return;
	}
	const state = boss.currentStatus.actionCount;
	const allies = state.pendingBossSummons.map((key, slot) => {
		// 生存中の個体はHP・状態・予兆の履歴ごと維持する。
		const ally = currentEnemies.find(enemy => enemy.currentStatus.actionCount.slot === slot);
		if(ally && ally.currentStatus.remainHP > 0){
			return ally;
		}
		const [unit] = deepCopyEnemies([enemyList[key]]);
		const hp = unit.minHP + Math.floor(Math.random() * (unit.maxHP - unit.minHP + 1));
		unit.currentStatus.maxHP = hp;
		unit.currentStatus.remainHP = hp;
		unit.currentStatus.actionCount.slot = slot;
		return unit;
	});
	delete state.pendingBossSummons;
	currentEnemies = [allies[0], boss, allies[1]];
	currentEnemies.forEach((enemy, index) => {
		enemy.currentStatus.divId = `enemy${index}`;
	});
	if(!currentEnemies.includes(currentTarget)){
		currentTarget = boss;
	}
}

/*******************************************************/
/* isMinion：召喚元の撃破時に逃走するお供を判定する
/*******************************************************/
function isMinion(enemy){
	return enemy.currentStatus.status.some(item => item.id === buffStatus.minion.id);
}

/*******************************************************/
/* isSummonerDefeated：召喚元が倒れたときだけミニオンを逃走させる
/*******************************************************/
function isSummonerDefeated(enemies){
	return enemies.some(enemy => enemy.currentStatus.remainHP <= 0 &&
		((enemy.actionAlgorithm === 'actionMammoth' && enemy.currentStatus.actionCount.awakened) ||
			['actionGoblinKing', 'actionMahus', 'actionQueenBeeBoss', 'actionReptomancer'].includes(enemy.actionAlgorithm)));
}

/*******************************************************/
/* applyEnemyHPDamage：ブロックを通過したダメージを反映し、ボスの予兆を更新する
/*******************************************************/
function applyEnemyHPDamage(enemy, damage){
	const status = enemy.currentStatus;
	// 毒や反射など、アタック以外のHP減少にもダメージカットと変化を適用する。
	if(damage > 0 && status.status.some(item => item.id === buffStatus.damageCut.id)){
		damage = 1;
	}
	if(damage > 0 && status.status.some(item => item.id === buffStatus.shifting.id)){
		enemyActionStatusBuf(enemy, false, buffStatus.attackDown, damage);
		enemyActionStatusBuf(enemy, false, buffStatus.invalidAttackDown, damage);
	}
	// 反射・毒を含め、実際に減るHPだけをそのターンの上限から差し引く。
	const limit = status.status.find(item => item.id === buffStatus.invincible.id);
	if(limit){
		damage = Math.min(damage, limit.amount);
		limit.amount -= damage;
	}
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
	// 攻撃力減少（アタックのダメージを25%軽減）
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
		magnification += ownedArtifact('roomMushroom') ? 0.25 : 0.5;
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
	// 予兆と実際の攻撃に同じ背面補正を適用し、ダメージカットは最後に処理する。
	if(enemyInfo.currentStatus.status.some(item => item.id === buffStatus.backAttack.id)){
		totalAttack = Math.floor(totalAttack * 1.5);
	}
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
		return 0;
	}
	let hpDamage = 0;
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
		hpDamage = battleDamageHP(totalAttack, playerInfo, animationFlag, true);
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
	return hpDamage;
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
	// 攻撃力減少にならない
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
