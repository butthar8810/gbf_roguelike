// カードの定義、報酬抽選、効果と戦闘アクション

/*************************************************************************************/
/* 各カード情報
/*************************************************************************************/
const cardClass = {gran: 'グラン', djeeta: 'ジータ', common: '共通', abnormal: '状態異常', curse: '呪い'};
const rarity = {starter: '初期', common: 'レア', uncommon: 'スーパーレア', rare: 'SSレア'};
const type = {attack: 'アタック', skill: 'スキル', power: 'パワー', abnormal: '状態異常', curse: '呪い'};

/**************************************************************************/
/* グランカードリスト(強化前)
/**************************************************************************/
const granCardList = {
	/********************************************* スターター *********************************************/
	Wide: {
		No: 111001,
		key: 'Wide',
		name: 'ワイドブレード',
		class: cardClass.gran,
		rarity: rarity.starter,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Wide.jpg',
		effect: '{A}のダメージを与える。',
		amount: {
			cost: 1,
			attack: 6,
			discard: false,
		}
	},
	PowerSwing: {
		No: 111002,
		key: 'PowerSwing',
		name: 'パワースウィング',
		class: cardClass.gran,
		rarity: rarity.starter,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/gran_PowerSwing.jpg',
		effect: `{A}のダメージを与える。${buffStatus.defenseDown.name}{D}を与える。`,
		amount: {
			cost: 2,
			attack: 8,
			debuff: 2,
			debuffType: 'defenseDown',
			discard: false,
		}
	},
	Defense: {
		No: 112001,
		key: 'Defense',
		name: '防御',
		class: cardClass.gran,
		rarity: rarity.starter,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/gran_Defense.jpg',
		effect: '{B}ブロックを得る。',
		amount: {
			cost: 1,
			block: 5,
			discard: false,
		}
	},
	/********************************************* コモン *********************************************/
	// なぎ払い
	Ichimonji: {
		No: 121001,
		key: 'Ichimonji',
		name: '一文字切り',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/gran_Ichimonji.jpg',
		effect: '敵全体に{A}のダメージを与える。',
		amount: {
			cost: 1,
			attack: 8,
			discard: false,
		}
	},
	// アイアンウェーブ
	Swing: {
		No: 121002,
		key: 'Swing',
		name: 'スウィング',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDefense',
		image: 'images/card/gran_Swing.jpg',
		effect: '{B}のブロックを得る。{A}のダメージを与える。',
		amount: {
			cost: 1,
			attack: 5,
			block: 5,
			discard: false,
		}
	},
	// クラッシュ
	Straight: {
		No: 121003,
		key: 'Straight',
		name: '正拳突き',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Straight.jpg',
		effect: '手札が全て「アタック」の場合に使用可。{A}のダメージを与える。',
		amount: {
			conditions: 'conditionsStraight', // 発動条件
			cost: 0,
			attack: 14,
			discard: false,
		}
	},
	// サンダークラップ
	Pain: {
		No: 121004,
		key: 'Pain',
		name: 'ペインメロディ',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAllAttackAndDebuff',
		image: 'images/card/gran_Pain.jpg',
		effect: `敵全体に{A}のダメージと${buffStatus.defenseDown.name}{D}を与える。`,
		amount: {
			cost: 1,
			attack: 4,
			debuff: 1,
			debuffType: 'defenseDown',
			discard: false,
		}
	},
	// ソードブーメラン
	ThreeBurst: {
		No: 121005,
		key: 'ThreeBurst',
		name: 'スリーバースト',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectTimesRandomAttack',
		image: 'images/card/gran_ThreeBurst.jpg',
		effect: 'ランダムな敵に{A}のダメージを{C}回与える。',
		amount: {
			cost: 1,
			attack: 3,
			count: 3,
			discard: false,
		}
	},
	// ツインストライク
	CrossSlash: {
		No: 121006,
		key: 'CrossSlash',
		name: 'クロススラッシュ',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectTimesAttack',
		image: 'images/card/gran_CrossSlash.jpg',
		effect: '{A}のダメージを{C}回与える。',
		amount: {
			cost: 1,
			attack: 5,
			count: 2,
			discard: false,
		}
	},
	// ヘッドバット
	Heavy: {
		No: 121007,
		key: 'Heavy',
		name: 'ヘヴィショット',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndRestore',
		image: 'images/card/gran_Heavy.jpg',
		effect: '{A}のダメージを与える。捨て札のカードを1枚山札の一番上に置く。',
		amount: {
			cost: 1,
			attack: 9,
			discard: false,
		}
	},
	// ヘヴィブレード
	Dig: {
		No: 121008,
		key: 'Dig',
		name: 'クレイター・ディグ',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackMagnification',
		image: 'images/card/gran_Dig.jpg',
		effect: `{A}のダメージを与える。このカードには3倍の${buffStatus.attackUp.name}ボーナスが適用される。`,
		amount: {
			cost: 2,
			attack: 14,
			magnification: 3,
			discard: false,
		}
	},
	// ポンメルストライク
	Fire: {
		No: 121009,
		key: 'Fire',
		name: 'ファイアグライド',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDraw',
		image: 'images/card/gran_Fire.jpg',
		effect: '{A}のダメージを与える。カードを{Dr}枚引く。',
		amount: {
			cost: 1,
			attack: 9,
			draw: 1,
			discard: false,
		}
	},
	// ラリアット
	BrainShake: {
		No: 121010,
		key: 'BrainShake',
		name: 'ブレインシェイク',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/gran_BrainShake.jpg',
		effect: `{A}のダメージを与える。${buffStatus.weak.name}{D}を与える。`,
		amount: {
			cost: 2,
			attack: 12,
			debuff: 2,
			debuffType: 'weak',
			discard: false,
		}
	},
	// ワイルドストライク
	Crash: {
		No: 121011,
		key: 'Crash',
		name: 'クラッシュブロー',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndAbnormal',
		image: 'images/card/gran_Crash.jpg',
		effect: '{A}のダメージを与える。負傷を{C}枚山札に加える。',
		amount: {
			cost: 1,
			attack: 12,
			abnormal: 'Injury',
			count: 1,
			discard: false,
		}
	},
	// 怒り
	Bullet: {
		No: 121012,
		key: 'Bullet',
		name: '弾突拳',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndReproduction',
		image: 'images/card/gran_Bullet.jpg',
		effect: '{A}のダメージを与える。このカードの複製を捨て札に加える。',
		amount: {
			cost: 0,
			attack: 6,
			discard: false,
		}
	},
	// ******************************スキル******************************//
	// フレックス
	Stimulant: {
		No: 122001,
		key: 'Stimulant',
		name: '興奮剤',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectBuffAndSelfDebuff',
		image: 'images/card/gran_Stimulant.jpg',
		effect: `${buffStatus.attackUp.name}{F}を得る。ターン終了時に${buffStatus.attackUp.name}{D}を失う。`,
		amount: {
			cost: 0,
			buff: 2,
			buffType: 'attackUp',
			debuff: 2,
			debuffType: 'invalidAttackUp',
			discard: false,
		}
	},
	// 不屈の闘志
	Coat: {
		No: 122002,
		key: 'Coat',
		name: 'ナイトコート',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndRandomDiscard',
		image: 'images/card/gran_Coat.jpg',
		effect: '{B}ブロックを得る。手札をランダムで1枚廃棄する。',
		amount: {
			cost: 1,
			block: 7,
			discard: false,
		}
	},
	// 受け流し
	Smokescreen: {
		No: 122003,
		key: 'Smokescreen',
		name: '白煙弾',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndDraw',
		image: 'images/card/gran_Smokescreen.jpg',
		effect: '{B}ブロックを得る。カードを{Dr}枚引く。',
		amount: {
			cost: 1,
			block: 8,
			draw: 1,
			discard: false,
		}
	},
	// 武装
	Skillshard: {
		No: 122004,
		key: 'Skillshard',
		name: 'スキルシャード',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndUpGrade',
		image: 'images/card/gran_Skillshard.jpg',
		effect: '{B}ブロックを得る。戦闘終了まで手札のカード1枚をアップグレードする。',
		amount: {
			cost: 1,
			block: 5,
			discard: false,
		}
	},
	// 荒廃
	OverPower: {
		No: 122005,
		key: 'OverPower',
		name: 'オーバーパワー',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDeckTopPlay',
		image: 'images/card/gran_OverPower.jpg',
		effect: '山札の一番上にあるカードをプレイする。そのカードを廃棄する。',
		amount: {
			cost: 1,
			discard: false,
		}
	},
	// 雄叫び
	Bell: {
		No: 122006,
		key: 'Bell',
		name: '銅鈴の響',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDrawAndUnshiftDeck',
		image: 'images/card/gran_Bell.jpg',
		effect: 'カードを{Dr}枚引く。手札のカードを山札の1番上に置く。廃棄。',
		amount: {
			cost: 0,
			draw: 1,
			discard: true,
		}
	},

	/********************************************* アンコモン ********************************************/
	// アッパーカット
	Melee: {
		No: 131001,
		key: 'Melee',
		name: 'メレーブロウ',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndDoubleDebuff',
		image: 'images/card/gran_Melee.jpg',
		effect: `{A}のダメージを与える。${buffStatus.weak.name}{D1}と${buffStatus.defenseDown.name}{D2}を与える。`,
		amount: {
			cost: 2,
			attack: 13,
			debuff1: 1,
			debuffType1: 'weak',
			debuff2: 1,
			debuffType2: 'defenseDown',
			discard: false,
		}
	},
	// ドロップキック
	EarthKilling: {
		No: 131002,
		key: 'EarthKilling',
		name: '地烈斬',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndConditionsDefenseDown',
		image: 'images/card/gran_EarthKilling.jpg',
		effect: `{A}のダメージを与える。敵が「${buffStatus.defenseDown.name}」を受けている場合は{E}エナジーを得てカードを{Dr}枚引く。`,
		amount: {
			cost: 1,
			attack: 5,
			energy: 1,
			draw: 1,
			discard: false,
		}
	},
	// ヘモキネシス
	Zetsusen: {
		No: 131003,
		key: 'Zetsusen',
		name: '絶閃',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndSelfHarm',
		image: 'images/card/gran_Zetsusen.jpg',
		effect: 'HP{HP}を失う。{A}のダメージを与える。',
		amount: {
			cost: 1,
			attack: 15,
			harm: 2,
			discard: false,
		}
	},
	// ランページ
	Reaper: {
		No: 131004,
		key: 'Reaper',
		name: 'ヴァイスリーパー',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndPowerUp',
		image: 'images/card/gran_Reaper.jpg',
		effect: '{A}のダメージを与える。このカードを使用するたび、戦闘終了までダメージが5増加。',
		amount: {
			cost: 1,
			attack: 8,
			powerUp: 5,
			discard: false,
		}
	},
	// 大虐殺
	Shrieking: {
		No: 131005,
		key: 'Shrieking',
		name: '断切の慟哭',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Shrieking.jpg',
		effect: 'エセリアル。{A}のダメージを与える。',
		amount: {
			cost: 2,
			attack: 20,
			discard: false,
			ethereal: true,
		}
	},
	// 旋風刃
	Rush: {
		No: 131006,
		key: 'Rush',
		name: 'ラッシュスマイト',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAllAttackXTimes',
		image: 'images/card/gran_Rush.jpg',
		effect: '敵全体に{A}のダメージをX回与える。',
		amount: {
			cost: 'X',
			variable: 0,
			attack: 5,
			discard: false,
		}
	},
	// 無謀なる突進
	ArtilleryShell: {
		No: 131007,
		key: 'ArtilleryShell',
		name: '砲弾',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndAbnormal',
		image: 'images/card/gran_ArtilleryShell.jpg',
		effect: '{A}のダメージを与える。めまいを{C}枚山札に加える。',
		amount: {
			cost: 0,
			attack: 7,
			abnormal: 'Dizziness',
			count: 1,
			discard: false,
		}
	},
	// 猛撃
	Revision: {
		No: 131008,
		key: 'Revision',
		name: 'リビジョン',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAttack',
		image: 'images/card/gran_Revision.jpg',
		effect: '{A}のダメージを{C}回与える。廃棄。',
		amount: {
			cost: 1,
			attack: 2,
			count: 4,
			discard: true,
		}
	},
	// 血には血を
	Bloody: {
		No: 131009,
		key: 'Bloody',
		name: 'ブラッディ・ヴォウ',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Bloody.jpg',
		effect: '戦闘でHPを失うたび、使用コストが-1。{A}のダメージを与える。',
		amount: {
			cost: 4,
			originCost: 4,
			costChange: 'changeCostDownEveryDamage',
			attack: 18,
			discard: false,
		}
	},
	// 霊魂切断
	Tempest: {
		No: 131010,
		key: 'Tempest',
		name: 'テンペストブレード',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndNoAttackDiscard',
		image: 'images/card/gran_Tempest.jpg',
		effect: '「アタック」以外の手札を廃棄する。{A}のダメージを与える。',
		amount: {
			cost: 2,
			attack: 16,
			discard: false,
		}
	},
	// ******************************スキル******************************//
	// やせ我慢
	Mantle: {
		No: 132001,
		key: 'Mantle',
		name: '闇蕩外套',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndAbnormal',
		image: 'images/card/gran_Mantle.jpg',
		effect: '負傷を{C}枚手札に加える。{B}ブロックを得る。',
		amount: {
			cost: 1,
			block: 15,
			abnormal: 'Injury',
			count: 2,
			discard: false,
		}
	},
	// ゴーストアーマー
	Belief: {
		No: 132002,
		key: 'Belief',
		name: '戦士の信念',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/gran_Belief.jpg',
		effect: 'エセリアル。{B}ブロックを得る。',
		amount: {
			cost: 1,
			block: 10,
			discard: false,
			ethereal: true,
		}
	},
	// セカンドウィンド
	Helm: {
		No: 132003,
		key: 'Helm',
		name: 'ナイツヘルム',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndNoAttackDiscard',
		image: 'images/card/gran_Helm.jpg',
		effect: '「アタック」以外の手札を廃棄する。この方法で廃棄したカードの枚数×{B}ブロックを得る。',
		amount: {
			cost: 1,
			block: 5,
			discard: false,
		}
	},
	// バトルトランス
	Script: {
		No: 132004,
		key: 'Script',
		name: '探偵の台本',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDrawAndSelfDebuff',
		image: 'images/card/gran_Script.jpg',
		effect: 'カードを{Dr}枚引く。このターン、追加でカードを引くことができない。',
		amount: {
			cost: 0,
			draw: 3,
			debuff: '',
			debuffType: 'noDraw',
			discard: false,
		}
	},
	// 二刀流
	HangedMan: {
		No: 132005,
		key: 'HangedMan',
		name: 'ザ・ハングドマン',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectReproductionToHand',
		image: 'images/card/gran_HangedMan.jpg',
		effect: '手札にある「アタック」か「パワー」を複製し、1枚手札に加える。',
		amount: {
			cost: 1,
			discard: false,
		}
	},
	// 塹壕
	Scutum: {
		No: 132006,
		key: 'Scutum',
		name: 'スクトゥム',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectTwiceDefense',
		image: 'images/card/gran_Scutum.jpg',
		effect: '現在のブロックの値を2倍にする。',
		amount: {
			cost: 2,
			discard: false,
		}
	},
	// 威嚇
	KillKnife: {
		No: 132007,
		key: 'KillKnife',
		name: 'キルナイフ',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAllDebuff',
		image: 'images/card/gran_KillKnife.jpg',
		effect: `敵全体に${buffStatus.weak.name}{D}を与える。廃棄。`,
		amount: {
			cost: 0,
			debuff: 1,
			debuffType: 'weak',
			discard: true,
		}
	},
	// 弱点発見
	Headband: {
		No: 132008,
		key: 'Headband',
		name: '心眼鉢巻',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectBuffForAttack',
		image: 'images/card/gran_Headband.jpg',
		effect: `敵が攻撃を予定している場合、${buffStatus.attackUp.name}{F}を得る。`,
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'attackUp',
			discard: false,
		}
	},
	// 激怒
	Tiamat: {
		No: 132009,
		key: 'Tiamat',
		name: 'ティアマトシールド',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/gran_Tiamat.jpg',
		effect: 'このターン、「アタック」をプレイするたび{F}ブロックを得る。',
		amount: {
			cost: 0,
			buff: 3,
			buffType: 'wind',
			discard: false,
		}
	},
	// 武装解除
	Devil: {
		No: 132010,
		key: 'Devil',
		name: 'ザ・デビル',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDebuff',
		image: 'images/card/gran_Devil.jpg',
		effect: `敵に${buffStatus.attackDown.name}{D}を与える。廃棄。`,
		amount: {
			cost: 1,
			debuff: 2,
			debuffType: 'attackDown',
			discard: true,
		}
	},
	// 激昂
	Tamtam: {
		No: 132011,
		key: 'Tamtam',
		name: '汝、食い改めよ！',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectGetEnergy',
		image: 'images/card/gran_Tamtam.jpg',
		effect: '{E}エナジーを得る。廃棄。',
		amount: {
			cost: 1,
			energy: 2,
			discard: true,
		}
	},
	// 瀉血
	Stagnation: {
		No: 132012,
		key: 'Stagnation',
		name: '闇の淀み',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectGetEnergyAndSelfHarm',
		image: 'images/card/gran_Stagnation.jpg',
		effect: '{E}エナジーを得る。HP{HP}を失う。',
		amount: {
			cost: 0,
			energy: 2,
			harm: 3,
			discard: false,
		}
	},
	// 炎の障壁
	Rose: {
		No: 132013,
		key: 'Rose',
		name: 'ローズシールド',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndBuff',
		image: 'images/card/gran_Rose.jpg',
		effect: '{B}ブロックを得る。このターン攻撃を受けるたび、攻撃した敵に{F}ダメージを与える。',
		amount: {
			cost: 2,
			block: 12,
			buff: 4,
			buffType: 'reflection',
			discard: false,
		}
	},
	// 焦熱の契約
	Truce: {
		No: 132014,
		key: 'Truce',
		name: '一時休戦',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDrawAndDiscard',
		image: 'images/card/gran_Truce.jpg',
		effect: 'カードを1枚廃棄する。カードを{Dr}枚引く。',
		amount: {
			cost: 1,
			draw: 2,
			discard: false,
		}
	},
	// 衝撃波
	Cane: {
		No: 132015,
		key: 'Cane',
		name: 'カースドケーン',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectALLDoubleDebuff',
		image: 'images/card/gran_Cane.jpg',
		effect: `敵全体に${buffStatus.weak.name}{D1}と${buffStatus.defenseDown.name}{D2}を与える。廃棄。`,
		amount: {
			cost: 2,
			debuff1: 3,
			debuffType1: 'weak',
			debuff2: 3,
			debuffType2: 'defenseDown',
			discard: true,
		}
	},
	// 見張り
	Carbuncle: {
		No: 132016,
		key: 'Carbuncle',
		name: 'カーバンクル',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/gran_Carbuncle.jpg',
		effect: '5ブロックを得る。このカードを廃棄した時、{E}エナジーを得る。',
		amount: {
			cost: 1,
			block: 5,
			energy: 2,
			discard: false,
			discardFunc: 'effectGetEnergy'
		}
	},
	// 非道の刃
	Yorishiro: {
		key: 'Yorishiro',
		name: '依代の刃',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAddRandomCardAndCostDown',
		image: 'images/card/gran_Yorishiro.jpg',
		effect: 'ランダムな「アタック」を1枚手札に加える。このターンそのカードのコストは0。廃棄。',
		amount: {
			cost: 1,
			count: 1,
			type: type.attack,
			discard: true,
		}
	},

	// ******************************パワー******************************//
	// 炎の吐息
	Samsara: {
		No: 133001,
		key: 'Samsara',
		name: 'サンサーラ',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Samsara.jpg',
		effect: '状態異常か呪いを引くたび、敵全体に{F}ダメージを与える。',
		amount: {
			cost: 1,
			buff: 6,
			buffType: 'barrage',
		}
	},
	// 無痛
	Jasseron: {
		No: 133002,
		key: 'Jasseron',
		name: 'ジャセロン',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Jasseron.jpg',
		effect: 'カードを廃棄するたび、{F}ブロックを得る。',
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'painless',
		}
	},
	// 燃焼
	Stamp: {
		No: 133003,
		key: 'Stamp',
		name: 'ショロトルスタンプ',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Stamp.jpg',
		effect: 'ターン終了時にHPを1失い、すべての敵に{F}ダメージを与える。',
		amount: {
			cost: 1,
			buff: 5,
			buffType: 'madness',
		}
	},
	// 破裂
	Vamp: {
		No: 133004,
		key: 'Vamp',
		name: 'ヴァンプネイル',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Vamp.jpg',
		effect: `カードのプレイによってHPが失われるたび、${buffStatus.attackUp.name}{F}を得る。`,
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'compensation',
		}
	},
	// 発火
	Fist: {
		No: 133005,
		key: 'Fist',
		name: 'ダンディフィスト',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Fist.jpg',
		effect: `${buffStatus.attackUp.name}{F}を得る。`,
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'attackUp',
		}
	},
	// 進化
	Wander: {
		No: 133006,
		key: 'Wander',
		name: '彷徨の刃',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Wander.jpg',
		effect: '状態異常を引くたび、カードを{F}枚引く。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'adversity',
		}
	},
	// 金属化
	Holy: {
		No: 133007,
		key: 'Holy',
		name: 'ホーリーシールド',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Holy.jpg',
		effect: 'ターン終了時に{F}ブロックを得る。',
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'barrier',
		}
	},
	// 闇の抱擁
	Lynette: {
		No: 133008,
		key: 'Lynette',
		name: 'リネット',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Lynette.jpg',
		effect: 'カードを廃棄するたび、カードを{F}枚引く。',
		amount: {
			cost: 2,
			buff: 1,
			buffType: 'eye',
		}
	},
	/********************************************* レア *********************************************/
	// 捕食
	Ignorance: {
		No: 141001,
		key: 'Ignorance',
		name: '無明剣',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttackAndCapture',
		image: 'images/card/gran_Ignorance.jpg',
		effect: '{A}のダメージを与える。この攻撃で敵を倒すと、最大HPが3増える(戦闘終了後も有効)。廃棄。',
		amount: {
			cost: 1,
			attack: 10,
			maxHp: 3,
			discard: true,
		}
	},
	// 死神
	Meteor: {
		No: 141002,
		key: 'Meteor',
		name: 'ミーティアライト',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttackAndBloodsucking',
		image: 'images/card/gran_Meteor.jpg',
		effect: '敵全体に{A}のダメージを与える。防御されなかったダメージ分を回復する。廃棄。',
		amount: {
			cost: 2,
			attack: 4,
			discard: true,
		}
	},
	// 焼身
	Weke: {
		No: 141003,
		key: 'Weke',
		name: 'ローエンドヴェーク',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAllAttackAndAbnormal',
		image: 'images/card/gran_Weke.jpg',
		effect: '敵全体に{A}のダメージを与える。火傷を{C}枚捨て札に加える。',
		amount: {
			cost: 2,
			attack: 21,
			abnormal: 'Burn',
			count: 1,
			discard: false,
		}
	},
	// 脳天割り
	Cutting: {
		No: 141004,
		key: 'Cutting',
		name: '大切断',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Cutting.jpg',
		effect: '{A}のダメージを与える。',
		amount: {
			cost: 3,
			attack: 32,
			discard: false,
		}
	},
	// 鬼火
	Getsuga: {
		No: 141005,
		key: 'Getsuga',
		name: '月牙',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		block: 0,
		func: 'effectAttackAndAllDiscard',
		image: 'images/card/gran_Getsuga.jpg',
		effect: '手札を全て廃棄する。この方法で廃棄した枚数x{A}のダメージを与える。廃棄。',
		amount: {
			cost: 2,
			attack: 7,
			discard: true,
		}
	},
	// ******************************スキル******************************//
	// ダブルタップ
	Lyman: {
		No: 142001,
		key: 'Lyman',
		name: 'ライマンブレイク',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/gran_Lyman.jpg',
		effect: 'このターン、次の「アタック」を2回プレイする。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'attackCombo',
			discard: false,
		}
	},
	// リミットブレイク
	Lion: {
		No: 142002,
		key: 'Lion',
		name: 'フラム・デュ・リオン',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectTimesBuff',
		image: 'images/card/gran_Lion.jpg',
		effect: `「${buffStatus.attackUp.name}」を2倍にする。廃棄。`,
		amount: {
			cost: 1,
			buffType: 'attackUp',
			times: 2,
			discard: true,
		}
	},
	// 不動
	Solar: {
		No: 142003,
		key: 'Solar',
		name: '日輪の鈴',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/gran_Solar.jpg',
		effect: '{B}ブロックを得る。廃棄。',
		amount: {
			cost: 2,
			block: 30,
			discard: true,
		}
	},
	// 供物
	Naan: {
		No: 142004,
		key: 'Naan',
		name: 'ハッル・ラディーズ',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectGetEnergyAndDrawAndSelfHarm',
		image: 'images/card/gran_Naan.jpg',
		effect: 'HP{HP}を失う。{E}エナジーを得る。カードを{Dr}枚引く。廃棄。',
		amount: {
			cost: 0,
			energy: 2,
			draw: 3,
			harm: 6,
			discard: true,
		}
	},
	// 発掘
	Reuse: {
		No: 142005,
		key: 'Reuse',
		name: '再利用',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectReuseToHand',
		image: 'images/card/gran_Reuse.jpg',
		effect: '廃棄したカードから1枚選んで手札に加える。廃棄。',
		amount: {
			cost: 1,
			discard: true,
		}
	},
	// ******************************パワー******************************//
	// ジャガーノート
	Bahamut: {
		No: 143001,
		key: 'Lamentation',
		name: 'バハムートシールド',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Bahamut.jpg',
		effect: 'ブロックを得るたび、ランダムな敵に{F}ダメージを与える。',
		amount: {
			cost: 2,
			buff: 5,
			buffType: 'bahamut',
		}
	},
	// バリケード
	Hero: {
		No: 143002,
		key: 'Colossus',
		name: '英雄の盾',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Hero.jpg',
		effect: 'ターン開始時にブロック値を失わない。',
		amount: {
			cost: 3,
			buff: '',
			buffType: 'hero',
		}
	},
	// 堕落
	Manuscript: {
		No: 143003,
		key: 'Manuscript',
		name: '禁聖の写本',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Manuscript.jpg',
		effect: '「スキル」がエナジーを消費しない。プレイした「スキル」は廃棄する。',
		amount: {
			cost: 3,
			buff: 1,
			buffType: 'sacred',
		}
	},
	// 悪魔化
	Wear: {
		No: 143004,
		key: 'Wear',
		name: '十天光輝の佩剣',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Wear.png',
		effect: `ターン開始時に、${buffStatus.attackUp.name}{F}を得る。`,
		amount: {
			cost: 3,
			buff: 2,
			buffType: 'end',
		}
	},
	// 残虐
	Hrunting: {
		No: 143005,
		key: 'Hrunting',
		name: 'フルンティング',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Hrunting.jpg',
		effect: 'ターン開始時に、HPを1失いカードを{F}枚引く。',
		amount: {
			cost: 0,
			buff: 1,
			buffType: 'hrunting',
		}
	},
	// 狂戦士
	Lancet: {
		No: 143006,
		key: 'Lancet',
		name: 'ランセット',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuffAndSelfDebuff',
		image: 'images/card/gran_Lancet.jpg',
		effect: `${buffStatus.defenseDown.name}{D}を得る。ターン開始時、{F}エナジーを得る。`,
		amount: {
			cost: 0,
			buff: 1,
			buffType: 'energized',
			debuff: 2,
			debuffType: 'defenseDown',
		}
	},
};
/********************************************************************************************************/
/* グランカードリスト(強化後)
/********************************************************************************************************/
const granEnhancedCardList = {
	Wide: {
		No: 211001,
		name: '<span class="upgrade">ワイドブレード+</span>',
		class: cardClass.gran,
		rarity: rarity.starter,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Wide.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 1,
			attack: 9,
			discard: false,
		}
	},
	PowerSwing: {
		No: 211002,
		name: '<span class="upgrade">パワースウィング+</span>',
		class: cardClass.gran,
		rarity: rarity.starter,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/gran_PowerSwing.jpg',
		effect: `<span class="upgrade">{A}</span>のダメージを与える。${buffStatus.defenseDown.name}<span class="upgrade">{D}</span>を与える。`,
		amount: {
			cost: 2,
			attack: 10,
			debuff: 3,
			debuffType: 'defenseDown',
			discard: false,
		}
	},
	Defense: {
		No: 212001,
		name: '<span class="upgrade">防御+</span>',
		class: cardClass.gran,
		rarity: rarity.starter,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/gran_Defense.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。',
		amount: {
			cost: 1,
			block: 8,
			discard: false,
		}
	},
	/********************************************* コモン *********************************************/
	Ichimonji: {
		No: 221001,
		name: '<span class="upgrade">一文字切り+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/gran_Ichimonji.jpg',
		effect: '敵全体に<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 1,
			attack: 11,
			discard: false,
		}
	},
	Swing: {
		No: 221002,
		name: '<span class="upgrade">スウィング+</span>',
		class: cardClass.gran,
		cost: 1,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDefense',
		image: 'images/card/gran_Swing.jpg',
		effect: '<span class="upgrade">{B}</span>のブロックを得る。<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 1,
			attack: 7,
			block: 7,
			discard: false,
		}
	},
	Straight: {
		No: 221003,
		name: '<span class="upgrade">正拳突き+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		image: 'images/card/gran_Straight.jpg',
		func: 'effectAttack',
		effect: '手札が全て「アタック」の場合に使用可。<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			conditions: 'conditionsStraight', // 発動条件
			cost: 0,
			attack: 18,
			discard: false,
		}
	},
	Pain: {
		No: 221004,
		name: '<span class="upgrade">ペインメロディ+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAllAttackAndDebuff',
		image: 'images/card/gran_Pain.jpg',
		effect: `敵全体に<span class="upgrade">{A}</span>のダメージと${buffStatus.defenseDown.name}{D}を与える。`,
		amount: {
			cost: 1,
			attack: 7,
			debuff: 1,
			debuffType: 'defenseDown',
			discard: false,
		}
	},
	ThreeBurst: {
		No: 221005,
		name: '<span class="upgrade">スリーバースト+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectTimesRandomAttack',
		image: 'images/card/gran_ThreeBurst.jpg',
		effect: 'ランダムな敵に{A}のダメージを<span class="upgrade">{C}</span>回与える。',
		amount: {
			cost: 1,
			attack: 3,
			count: 4,
			discard: false,
		}
	},
	CrossSlash: {
		No: 221006,
		name: '<span class="upgrade">クロススラッシュ+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectTimesAttack',
		image: 'images/card/gran_CrossSlash.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを2回与える。',
		amount: {
			cost: 1,
			attack: 7,
			count: 2,
			discard: false,
		}
	},
	Heavy: {
		No: 221007,
		name: '<span class="upgrade">ヘヴィショット+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndRestore',
		image: 'images/card/gran_Heavy.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。捨て札のカードを1枚山札の一番上に置く。',
		amount: {
			cost: 1,
			attack: 12,
			discard: false,
		}
	},
	Dig: {
		No: 221008,
		key: 'Dig',
		name: '<span class="upgrade">クレイター・ディグ+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackMagnification',
		image: 'images/card/gran_Dig.jpg',
		effect: `{A}のダメージを与える。このカードには<span class="upgrade">5</span>倍の${buffStatus.attackUp.name}ボーナスが適用される。`,
		amount: {
			cost: 2,
			attack: 14,
			magnification: 5,
			discard: false,
		}
	},
	Fire: {
		No: 221009,
		name: '<span class="upgrade">ファイアグライド+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDraw',
		image: 'images/card/gran_Fire.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。カードを<span class="upgrade">{Dr}</span>枚引く。',
		amount: {
			cost: 1,
			attack: 10,
			draw: 2,
			discard: false,
		}
	},
	BrainShake: {
		No: 221010,
		name: '<span class="upgrade">ブレインシェイク+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/gran_BrainShake.jpg',
		effect: `<span class="upgrade">{A}</span>のダメージを与える。${buffStatus.weak.name}<span class="upgrade">{D}</span>を与える。`,
		amount: {
			cost: 2,
			attack: 14,
			debuff: 3,
			debuffType: 'weak',
			discard: false,
		}
	},
	Crash: {
		No: 221011,
		name: '<span class="upgrade">クラッシュブロー+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndAbnormal',
		image: 'images/card/gran_Crash.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。負傷を{C}枚山札に加える。',
		amount: {
			cost: 1,
			attack: 17,
			abnormal: 'Injury',
			count: 1,
			discard: false,
		}
	},
	Bullet: {
		No: 221012,
		name: '<span class="upgrade">弾突拳+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndReproduction',
		image: 'images/card/gran_Bullet.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。このカードの複製を捨て札に加える。',
		amount: {
			cost: 0,
			attack: 8,
			discard: false,
		}
	},
	// ******************************スキル******************************//
	Stimulant: {
		No: 222001,
		name: '<span class="upgrade">興奮剤+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectBuffAndSelfDebuff',
		image: 'images/card/gran_Stimulant.jpg',
		effect: `${buffStatus.attackUp.name}<span class="upgrade">{F}</span>を得る。ターン終了時に${buffStatus.attackUp.name}<span class="upgrade">4</span>を失う。`,
		amount: {
			cost: 0,
			buff: 4,
			buffType: 'attackUp',
			debuff: 4,
			debuffType: 'invalidAttackUp',
			discard: false,
		}
	},
	Coat: {
		No: 222002,
		name: '<span class="upgrade">ナイトコート+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndDiscard',
		image: 'images/card/gran_Coat.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。手札を1枚廃棄する。',
		amount: {
			cost: 1,
			block: 9,
			discard: false,
		}
	},
	Smokescreen: {
		No: 222003,
		name: '<span class="upgrade">白煙弾+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndDraw',
		image: 'images/card/gran_Smokescreen.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。カードを{Dr}枚引く。',
		amount: {
			cost: 1,
			block: 11,
			draw: 1,
			discard: false,
		}
	},
	Skillshard: {
		No: 222004,
		name: '<span class="upgrade">スキルシャード+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndAllUpGrade',
		image: 'images/card/gran_Skillshard.jpg',
		effect: '{B}ブロックを得る。戦闘終了まで手札のカード<span class="upgrade">すべて</span>をアップグレードする。',
		amount: {
			cost: 1,
			block: 5,
			discard: false,
		}
	},
	OverPower: {
		No: 222005,
		name: '<span class="upgrade">オーバーパワー+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDeckTopPlay',
		image: 'images/card/gran_OverPower.jpg',
		effect: '山札の一番上にあるカードをプレイする。そのカードを廃棄する。',
		amount: {
			cost: 0,
			discard: false,
		}
	},
	Bell: {
		No: 222006,
		name: '<span class="upgrade">銅鈴の響+</span>',
		class: cardClass.gran,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDrawAndUnshiftDeck',
		image: 'images/card/gran_Bell.jpg',
		effect: 'カードを<span class="upgrade">{Dr}</span>枚引く。手札のカードを山札の1番上に置く。廃棄。',
		amount: {
			cost: 0,
			draw: 2,
			discard: true,
		}
	},
	/********************************************* アンコモン *********************************************/
	Melee: {
		No: 231001,
		name: '<span class="upgrade">メレーブロウ+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		block: 0,
		func: 'effectAttackAndDoubleDebuff',
		image: 'images/card/gran_Melee.jpg',
		effect: `{A}のダメージを与える。${buffStatus.weak.name}<span class="upgrade">{D1}</span>と${buffStatus.defenseDown.name}<span class="upgrade">{D2}</span>を与える。`,
		amount: {
			cost: 2,
			attack: 13,
			debuff1: 2,
			debuffType1: 'weak',
			debuff2: 2,
			debuffType2: 'defenseDown',
			discard: false,
		}
	},
	EarthKilling: {
		No: 231002,
		name: '<span class="upgrade">地烈斬+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndConditionsDefenseDown',
		image: 'images/card/gran_EarthKilling.jpg',
		effect: `<span class="upgrade">{A}</span>のダメージを与える。敵が「${buffStatus.defenseDown.name}」を受けている場合は{E}エナジーを得てカードを{Dr}枚引く。`,
		amount: {
			cost: 1,
			attack: 8,
			energy: 1,
			draw: 1,
			discard: false,
		}
	},
	Zetsusen: {
		No: 231003,
		name: '<span class="upgrade">絶閃+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndSelfHarm',
		image: 'images/card/gran_Zetsusen.jpg',
		effect: 'HP{HP}を失う。<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 1,
			attack: 20,
			harm: 2,
			discard: false,
		}
	},
	Reaper: {
		No: 231004,
		name: '<span class="upgrade">ヴァイスリーパー+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndPowerUp',
		image: 'images/card/gran_Reaper.jpg',
		effect: '{A}のダメージを与える。このカードを使用するたび、戦闘終了までダメージが<span class="upgrade">8</span>増加。',
		amount: {
			cost: 1,
			attack: 8,
			powerUp: 8,
			discard: false,
		}
	},
	Shrieking: {
		No: 231005,
		name: '<span class="upgrade">断切の慟哭+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Shrieking.jpg',
		effect: 'エセリアル。<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 2,
			attack: 28,
			discard: false,
			ethereal: true,
		}
	},
	Rush: {
		No: 231006,
		name: '<span class="upgrade">ラッシュスマイト+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAllAttackXTimes',
		image: 'images/card/gran_Rush.jpg',
		effect: '敵全体に<span class="upgrade">{A}</span>のダメージをX回与える。',
		amount: {
			cost: 'X',
			variable: 0,
			attack: 8,
			discard: false,
		}
	},
	ArtilleryShell: {
		No: 231007,
		name: '<span class="upgrade">砲弾+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndAbnormal',
		image: 'images/card/gran_ArtilleryShell.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。めまいを{C}枚山札に加える。',
		amount: {
			cost: 0,
			attack: 10,
			abnormal: 'Dizziness',
			count: 1,
			discard: false,
		}
	},
	Revision: {
		No: 231008,
		name: '<span class="upgrade">リビジョン+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAttack',
		image: 'images/card/gran_Revision.jpg',
		effect: '{A}のダメージを<span class="upgrade">{C}</span>回与える。廃棄。',
		amount: {
			cost: 1,
			attack: 2,
			count: 5,
			discard: true,
		}
	},
	Bloody: {
		No: 231009,
		name: '<span class="upgrade">ブラッディ・ヴォウ+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Bloody.jpg',
		effect: '戦闘でHPを失うたび、エナジー消費が-1。<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 3,
			originCost: 3,
			costChange: 'changeCostDownEveryDamage',
			attack: 22,
			discard: false,
		}
	},
	Tempest: {
		No: 231010,
		name: '<span class="upgrade">テンペストブレード+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.attack,
		block: 0,
		func: 'effectAttackAndNoAttackDiscard',
		image: 'images/card/gran_Tempest.jpg',
		effect: '「アタック」以外の手札を廃棄する。<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 2,
			attack: 22,
			discard: false,
		}
	},
	// ******************************スキル******************************//
	Mantle: {
		No: 232001,
		name: '<span class="upgrade">闇蕩外套+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndAbnormal',
		image: 'images/card/gran_Mantle.jpg',
		effect: '負傷を{C}枚手札に加える。<span class="upgrade">{B}</span>ブロックを得る。',
		amount: {
			cost: 1,
			block: 20,
			abnormal: 'Injury',
			count: 2,
			discard: false,
		}
	},
	Belief: {
		No: 232002,
		name: '<span class="upgrade">戦士の信念+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/gran_Belief.jpg',
		effect: 'エセリアル。<span class="upgrade">{B}</span>ブロックを得る。',
		amount: {
			cost: 1,
			block: 13,
			discard: false,
			ethereal: true,
		}
	},
	Helm: {
		No: 232003,
		name: '<span class="upgrade">ナイツヘルム+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndNoAttackDiscard',
		image: 'images/card/gran_Helm.jpg',
		effect: '「アタック」以外の手札を廃棄する。この方法で廃棄したカードの枚数×<span class="upgrade">{B}</span>ブロックを得る。',
		amount: {
			cost: 1,
			block: 7,
			discard: false,
		}
	},
	Script: {
		No: 232004,
		name: '<span class="upgrade">探偵の台本+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDrawAndSelfDebuff',
		image: 'images/card/gran_Script.jpg',
		effect: 'カードを<span class="upgrade">{Dr}</span>枚引く。このターン、追加でカードを引くことができない。',
		amount: {
			cost: 0,
			draw: 4,
			debuff: '',
			debuffType: 'noDraw',
			discard: false,
		}
	},
	HangedMan: {
		No: 232005,
		name: '<span class="upgrade">ザ・ハングドマン+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectTwoReproductionToHand',
		image: 'images/card/gran_HangedMan.jpg',
		effect: '手札にある「アタック」か「パワー」を複製し、<span class="upgrade">2</span>枚手札に加える。',
		amount: {
			cost: 1,
			discard: false,
		}
	},
	Scutum: {
		No: 232006,
		name: '<span class="upgrade">スクトゥム+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectTwiceDefense',
		image: 'images/card/gran_Scutum.jpg',
		effect: '現在のブロックの値を2倍にする。',
		amount: {
			cost: 1,
			discard: false,
		}
	},
	KillKnife: {
		No: 232007,
		name: '<span class="upgrade">キルナイフ+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAllDebuff',
		image: 'images/card/gran_KillKnife.jpg',
		effect: `敵全体に${buffStatus.weak.name}<span class="upgrade">{D}</span>を与える。廃棄。`,
		amount: {
			cost: 0,
			debuff: 2,
			debuffType: 'weak',
			discard: true,
		}
	},
	Headband: {
		No: 232008,
		name: '<span class="upgrade">心眼鉢巻+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectBuffForAttack',
		image: 'images/card/gran_Headband.jpg',
		effect: `敵が攻撃を予定している場合、${buffStatus.attackUp.name}<span class="upgrade">{F}</span>を得る。`,
		amount: {
			cost: 1,
			buff: 4,
			buffType: 'attackUp',
			discard: false,
		}
	},
	Tiamat: {
		No: 232009,
		name: '<span class="upgrade">ティアマトシールド+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/gran_Tiamat.jpg',
		effect: 'このターン、「アタック」をプレイするたび<span class="upgrade">{F}</span>ブロックを得る。',
		amount: {
			cost: 0,
			buff: 5,
			buffType: 'wind',
			discard: false,
		}
	},
	Devil: {
		No: 232010,
		name: '<span class="upgrade">ザ・デビル+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDebuff',
		image: 'images/card/gran_Devil.jpg',
		effect: `敵に${buffStatus.attackDown.name}<span class="upgrade">{D}</span>を与える。廃棄。`,
		amount: {
			cost: 1,
			debuff: 3,
			debuffType: 'attackDown',
			discard: true,
		}
	},
	Tamtam: {
		No: 232011,
		name: '<span class="upgrade">汝、食い改めよ！+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectGetEnergy',
		image: 'images/card/gran_Tamtam.jpg',
		effect: '<span class="upgrade">{E}</span>エナジーを得る。廃棄。',
		amount: {
			cost: 0,
			energy: 2,
			discard: true,
		}
	}, //瀉血
	Stagnation: {
		No: 232012,
		name: '<span class="upgrade">闇の淀み+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectGetEnergyAndSelfHarm',
		image: 'images/card/gran_Stagnation.jpg',
		effect: '<span class="upgrade">{E}</span>エナジーを得る。HP{HP}を失う。',
		amount: {
			cost: 0,
			energy: 3,
			harm: 3,
			discard: false,
		}
	},
	// 炎の障壁
	Rose: {
		No: 232013,
		name: '<span class="upgrade">ローズシールド+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndBuff',
		image: 'images/card/gran_Rose.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。このターン攻撃を受けるたび、攻撃した敵に<span class="upgrade">{A}</span>ダメージを与える。',
		amount: {
			cost: 2,
			block: 16,
			buff: 6,
			buffType: 'reflection',
			discard: false,
		}
	},
	// 焦熱の契約
	Truce: {
		No: 232014,
		name: '<span class="upgrade">一時休戦+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDrawAndDiscard',
		image: 'images/card/gran_Truce.jpg',
		effect: 'カードを1枚廃棄する。カードを<span class="upgrade">{Dr}</span>枚引く。',
		amount: {
			cost: 1,
			draw: 3,
			discard: false,
		}
	},
	// 衝撃波
	Cane: {
		No: 232015,
		name: '<span class="upgrade">カースドケーン+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectALLDoubleDebuff',
		image: 'images/card/gran_Cane.jpg',
		effect: `敵全体に${buffStatus.weak.name}<span class="upgrade">{D1}</span>と${buffStatus.defenseDown.name}<span class="upgrade">{D2}</span>を与える。廃棄。`,
		amount: {
			cost: 2,
			debuff1: 5,
			debuffType1: 'weak',
			debuff2: 5,
			debuffType2: 'defenseDown',
			discard: true,
		}
	},
	// 見張り
	Carbuncle: {
		No: 232016,
		name: '<span class="upgrade">カーバンクル+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/gran_Carbuncle.jpg',
		effect: '<span class="upgrade">{D}</span>ブロックを得る。このカードを廃棄した時、<span class="upgrade">{E}</span>エナジーを得る。',
		amount: {
			cost: 1,
			block: 8,
			energy: 3,
			discard: false,
			discardFunc: 'effectGetEnergy'
		}
	},
	// 非道の刃
	Yorishiro: {
		key: 'Yorishiro',
		name: '<span class="upgrade">依代の刃+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAddRandomCardAndCostDown',
		image: 'images/card/gran_Yorishiro.jpg',
		effect: 'ランダムな「アタック」を1枚手札に加える。このターンそのカードのコストは0。廃棄。',
		amount: {
			cost: 0,
			count: 1,
			type: type.attack,
			discard: true,
		}
	},
	// ******************************パワー******************************//
	// 炎の吐息
	Samsara: {
		No: 233001,
		name: '<span class="upgrade">サンサーラ+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Samsara.jpg',
		effect: '状態異常か呪いを引くたび、敵全体に<span class="upgrade">{F}</span>ダメージを与える。',
		amount: {
			cost: 1,
			buff: 10,
			buffType: 'barrage',
		}
	},
	// 無痛
	Jasseron: {
		No: 233002,
		name: '<span class="upgrade">ジャセロン+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Jasseron.jpg',
		effect: 'カードを廃棄するたび、<span class="upgrade">{F}</span>ブロックを得る。',
		amount: {
			cost: 1,
			buff: 4,
			buffType: 'painless',
		}
	},
	// 燃焼
	Stamp: {
		No: 233003,
		name: '<span class="upgrade">ショロトルスタンプ+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Stamp.jpg',
		effect: 'ターン終了時にHPを1失い、すべての敵に<span class="upgrade">{F}</span>ダメージを与える。',
		amount: {
			cost: 1,
			buff: 7,
			buffType: 'madness',
		}
	},
	// 破裂
	Vamp: {
		No: 233004,
		name: '<span class="upgrade">ヴァンプネイル+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Vamp.jpg',
		effect: `カードのプレイによってHPが失われるたび、${buffStatus.attackUp.name}<span class="upgrade">{F}</span>を得る。`,
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'compensation',
		}
	},
	// 発火
	Fist: {
		No: 233005,
		name: '<span class="upgrade">ダンディフィスト+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Fist.jpg',
		effect: `${buffStatus.attackUp.name}<span class="upgrade">{F}</span>を得る。`,
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'attackUp',
		}
	},
	// 進化
	Wander: {
		No: 233006,
		name: '<span class="upgrade">彷徨の刃+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Wander.jpg',
		effect: '状態異常を引くたび、カードを<span class="upgrade">{F}</span>枚引く。',
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'adversity',
		}
	},
	// 金属化
	Holy: {
		No: 233007,
		name: '<span class="upgrade">ホーリーシールド+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Holy.jpg',
		effect: 'ターン終了時に<span class="upgrade">{F}</span>ブロックを得る。',
		amount: {
			cost: 1,
			buff: 4,
			buffType: 'barrier',
		}
	},
	// 闇の抱擁
	Lynette: {
		No: 233008,
		name: '<span class="upgrade">リネット+</span>',
		class: cardClass.gran,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Lynette.jpg',
		effect: 'カードを廃棄するたび、カードを{F}枚引く。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'eye',
		}
	},
	/********************************************* レア *********************************************/
	Ignorance: {
		No: 241001,
		name: '<span class="upgrade">無明剣+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttackAndCapture',
		image: 'images/card/gran_Ignorance.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。この攻撃で敵を倒すと、最大HPが<span class="upgrade">4</span>増える(戦闘終了後も有効)。廃棄。',
		amount: {
			cost: 1,
			attack: 12,
			maxHp: 4,
			discard: true,
		}
	},
	Meteor: {
		No: 241002,
		name: '<span class="upgrade">ミーティアライト+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttackAndBloodsucking',
		image: 'images/card/gran_Meteor.jpg',
		effect: '敵全体に<span class="upgrade">{A}</span>のダメージを与える。防御されなかったダメージ分を回復する。廃棄。',
		amount: {
			cost: 2,
			attack: 5,
			discard: true,
		}
	},
	Weke: {
		No: 241003,
		name: '<span class="upgrade">ローエンドヴェーク+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAllAttackAndAbnormal',
		image: 'images/card/gran_Weke.jpg',
		effect: '敵全体に<span class="upgrade">{A}</span>のダメージを与える。火傷を{C}枚捨て札に加える。',
		amount: {
			cost: 2,
			attack: 28,
			abnormal: 'Burn',
			count: 1,
			discard: false,
		}
	},
	Cutting: {
		No: 241004,
		name: '<span class="upgrade">大切断+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/gran_Cutting.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 3,
			attack: 42,
			discard: false,
		}
	},
	Getsuga: {
		No: 241005,
		name: '<span class="upgrade">月牙+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.attack,
		block: 0,
		func: 'effectAttackAndAllDiscard',
		image: 'images/card/gran_Getsuga.jpg',
		effect: '手札を全て廃棄する。この方法で廃棄した枚数x<span class="upgrade">{A}</span>のダメージを与える。廃棄。',
		amount: {
			cost: 2,
			attack: 10,
			discard: true,
		}
	},
	// ******************************スキル******************************//
	Lyman: {
		No: 242001,
		name: '<span class="upgrade">ライマンブレイク+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/gran_Lyman.jpg',
		effect: 'このターン、次の<span class="upgrade">2つの</span>「アタック」を2回プレイする。',
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'attackCombo',
			discard: false,
		}
	},
	Lion: {
		No: 242002,
		name: '<span class="upgrade">フラム・デュ・リオン+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectTimesBuff',
		image: 'images/card/gran_Lion.jpg',
		effect: `「${buffStatus.attackUp.name}」を2倍にする。`,
		amount: {
			cost: 1,
			buffType: 'attackUp',
			times: 2,
			discard: false,
		}
	},
	Solar: {
		No: 242003,
		name: '<span class="upgrade">日輪の鈴+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/gran_Solar.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。廃棄。',
		amount: {
			cost: 2,
			block: 40,
			discard: true,
		}
	},
	Naan: {
		No: 242004,
		name: '<span class="upgrade">ハッル・ラディーズ+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectGetEnergyAndDrawAndSelfHarm',
		image: 'images/card/gran_Naan.jpg',
		effect: 'HP{HP}を失う。{E}エナジーを得る。カードを<span class="upgrade">{Dr}</span>枚引く。廃棄。',
		amount: {
			cost: 0,
			energy: 2,
			draw: 5,
			harm: 6,
			discard: true,
		}
	},
	// 発掘
	Reuse: {
		No: 242005,
		name: '<span class="upgrade">再利用+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectReuseToHand',
		image: 'images/card/gran_Reuse.jpg',
		effect: '廃棄したカードから1枚選んで手札に加える。廃棄。',
		amount: {
			cost: 0,
			discard: true,
		}
	},
	// ******************************パワー******************************//
	// ジャガーノート
	Bahamut: {
		No: 243001,
		name: '<span class="upgrade">バハムートシールド+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Bahamut.jpg',
		effect: 'ブロックを得るたび、ランダムな敵に<span class="upgrade">{F}</span>ダメージを与える。',
		amount: {
			cost: 2,
			buff: 7,
			buffType: 'bahamut',
		}
	},
	// バリケード
	Hero: {
		No: 243002,
		name: '<span class="upgrade">英雄の盾+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Hero.jpg',
		effect: 'ターン開始時にブロック値を失わない。',
		amount: {
			cost: 2,
			buff: '',
			buffType: 'hero',
		}
	},
	// 堕落
	Manuscript: {
		No: 243003,
		name: '<span class="upgrade">禁聖の写本+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Manuscript.jpg',
		effect: '「スキル」がエナジーを消費しない。プレイした「スキル」は廃棄する。',
		amount: {
			cost: 2,
			buff: 1,
			buffType: 'sacred',
		}
	},
	// 悪魔化
	Wear: {
		No: 243004,
		name: '<span class="upgrade">十天光輝の佩剣+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Wear.png',
		effect: `ターン開始時に、${buffStatus.attackUp.name}<span class="upgrade">{F}</span>を得る。`,
		amount: {
			cost: 3,
			buff: 3,
			buffType: 'end',
		}
	},
	// 残虐
	Hrunting: {
		No: 243005,
		name: '<span class="upgrade">フルンティング+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/gran_Hrunting.jpg',
		effect: '<span class="upgrade">天賦。</span>ターン開始時に、HPを1失いカードを{F}枚引く。',
		amount: {
			gift: true,
			cost: 0,
			buff: 1,
			buffType: 'hrunting',
		}
	},
	// 狂戦士
	Lancet: {
		No: 243006,
		name: '<span class="upgrade">ランセット+</span>',
		class: cardClass.gran,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuffAndSelfDebuff',
		image: 'images/card/gran_Lancet.jpg',
		effect: `${buffStatus.defenseDown.name}<span class="upgrade">{D}</span>を得る。ターン開始時、{F}エナジーを得る。`,
		amount: {
			cost: 0,
			buff: 1,
			buffType: 'energized',
			debuff: 1,
			debuffType: 'defenseDown',
		}
	},
};
/*****************************************************************************************/
/* ジータカードリスト(強化前)
/*****************************************************************************************/
const djeetaCardList = {
	Wide: {
		No: 311001,
		key: 'Wide',
		name: 'ワイドブレード',
		class: cardClass.djeeta,
		rarity: rarity.starter,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Wide.jpg',
		effect: '{A}のダメージを与える。',
		amount: {
			cost: 1,
			attack: 6,
			discard: false,
		}
	},
	// 無力化
	Assassin: {
		No: 311002,
		key: 'Assassin',
		name: 'アサシンブレード',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/djeeta_Assassin.jpg',
		effect: `{A}ダメージを与える。${buffStatus.weak.name}{D}を与える。`,
		amount: {
			cost: 0,
			attack: 3,
			debuff: 1,
			debuffType: 'weak',
			discard: false,
		}
	},
	Defense: {
		No: 312001,
		key: 'Defense',
		name: '防御',
		class: cardClass.djeeta,
		rarity: rarity.starter,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/djeeta_Defense.jpg',
		effect: '{B}ブロックを得る。',
		amount: {
			cost: 1,
			block: 5,
			discard: false,
		}
	},
	// サバイバー
	Pulverizer: {
		No: 312002,
		key: 'Pulverizer',
		name: 'ライトバックラー',
		class: cardClass.djeeta,
		rarity: rarity.starter,
		type: type.skill,
		func: 'effectDefenseAndTrash',
		image: 'images/card/djeeta_Pulverizer.jpg',
		effect: '{B}ブロックを得る。カードを1枚捨てる。',
		amount: {
			cost: 1,
			block: 8,
			discard: false,
		}
	},
	/********************************************* コモン *********************************************/
	// はやぶさ斬り
	Removal: {
		No: 321001,
		key: 'Removal',
		name: '芽摘',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDraw',
		image: 'images/card/djeeta_Removal.jpg',
		effect: '{A}ダメージを与える。カードを{Dr}枚引く。',
		amount: {
			cost: 1,
			attack: 8,
			draw: 1,
			discard: false,
		}
	},
	// スライス
	Kill: {
		No: 321002,
		key: 'Kill',
		name: 'キリング・ダガー',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Kill.jpg',
		effect: '{A}ダメージを与える。',
		amount: {
			cost: 0,
			attack: 6,
			discard: false,
		}
	},
	// ダガースロー
	World: {
		No: 321003,
		key: 'World',
		name: 'アラウンドザワールド',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDrawAndTrash',
		image: 'images/card/djeeta_World.jpg',
		effect: '{A}ダメージを与える。カードを1枚引き、1枚捨てる。',
		amount: {
			cost: 1,
			attack: 9,
			draw: 1,
			discard: false,
		}
	},
	// 不意打ち
	Fast: {
		No: 321004,
		key: 'Fast',
		name: 'ファストスライサー',
		class: cardClass.djeeta,
		rarity: rarity.starter,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/djeeta_Fast.jpg',
		effect: `{A}ダメージを与える。${buffStatus.weak.name}{D}を与える。`,
		amount: {
			cost: 1,
			attack: 7,
			debuff: 1,
			debuffType: 'weak',
			discard: false,
		}
	},
	// 五月雨ダガー
	Rain: {
		No: 321005,
		key: 'Rain',
		name: 'アローレイン',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectTimesAllAttack',
		image: 'images/card/djeeta_Rain.jpg',
		effect: '全ての敵に{A}ダメージを{C}回与える。',
		amount: {
			cost: 1,
			attack: 4,
			count: 2,
			discard: false,
		}
	},
	// スニーキーストライク
	Kamaitachi: {
		No: 321006,
		key: 'Kamaitachi',
		name: '鎌鼬',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndGetEnergy',
		image: 'images/card/djeeta_Kamaitachi.jpg',
		effect: '{A}ダメージを与える。このターンにカードを捨てていれば、{E}エナジーを得る。',
		amount: {
			cost: 2,
			attack: 12,
			energy: 2,
			discard: false,
		}
	},
	// 毒の一刺し
	True: {
		No: 321007,
		key: 'True',
		name: 'ポイズンスラスト',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/djeeta_True.jpg',
		effect: `{A}ダメージを与える。${buffStatus.poison.name}{D}を与える。`,
		amount: {
			cost: 1,
			attack: 6,
			debuff: 3,
			debuffType: 'poison',
			discard: false,
		}
	},
	// 破滅
	Dead: {
		No: 321008,
		key: 'Dead',
		name: 'デッドウェッジ',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndConditionsPoison',
		image: 'images/card/djeeta_Dead.jpg',
		effect: `{A}ダメージを与える。敵が${buffStatus.poison.name}を受けている場合、さらに7ダメージを与える。`,
		amount: {
			cost: 1,
			attack: 7,
			additionalAttack: 7,
			discard: false,
		}
	},
	// 飛び膝蹴り
	Circle: {
		No: 321009,
		key: 'Circle',
		name: 'サークル',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndBuff',
		image: 'images/card/djeeta_Circle.jpg',
		effect: '{A}ダメージを与える。次のターン、{F}エナジーを得る。',
		amount: {
			cost: 1,
			attack: 8,
			buff: 1,
			buffType: 'activity',
			discard: false,
		}
	},
	// ******************************スキル******************************//
	// アクロバット
	Preparation: {
		No: 322001,
		key: 'Preparation',
		name: '戦闘準備',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		effect: 'カードを{Dr}枚引く。カードを1枚捨てる。',
		func: 'effectDrawAndTrash',
		image: 'images/card/djeeta_Preparation.jpg',
		amount: {
			cost: 1,
			draw: 3,
			discard: false,
		}
	},
	// ディフレクト
	Twill: {
		No: 322002,
		key: 'Twill',
		name: 'ツイルコート',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/djeeta_Twill.jpg',
		effect: '{B}ブロックを得る。',
		amount: {
			cost: 0,
			block: 4,
			discard: false,
		}
	},
	// ドッジロール
	Knight: {
		No: 322003,
		key: 'Knight',
		name: 'ナイトシールド',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndBuff',
		image: 'images/card/djeeta_Knight.jpg',
		effect: '{B}ブロックを得る。次のターン、{F}ブロックを得る。',
		amount: {
			cost: 1,
			block: 4,
			buff: 4,
			buffType: 'nextTurnBlock',
			discard: false,
		}
	},
	// バックフリップ
	Yggdrasil: {
		No: 322004,
		key: 'Yggdrasil',
		name: 'ユグドラシル・ミニステル',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndDraw',
		image: 'images/card/djeeta_Yggdrasil.jpg',
		effect: '{B}ブロックを得る。カードを{Dr}枚引く。',
		amount: {
			cost: 1,
			block: 5,
			draw: 2,
			discard: false,
		}
	},
	// 先読み
	Extinction: {
		No: 322005,
		key: 'Extinction',
		name: '滅尽の覇気',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/djeeta_Extinction.jpg',
		effect: '次のターン{F}エナジーを得る。',
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'activity',
			discard: false,
		}
	},
	// 剣の舞
	Leiomano: {
		No: 322006,
		key: 'Leiomano',
		name: 'レイオマノ',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectAddCommonCard',
		image: 'images/card/djeeta_Leiomano.jpg',
		effect: 'ナイフを{C}枚手札に加える。',
		amount: {
			cost: 1,
			commonCard: 'Knife',
			count: 3,
			discard: false,
		}
	},
	// 外套と短剣
	Rune: {
		No: 322007,
		key: 'Rune',
		name: 'ルーンナイフ',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndAddCommonCard',
		image: 'images/card/djeeta_Rune.jpg',
		effect: '{B}ブロックを得る。ナイフを1枚手札に加える。',
		amount: {
			cost: 1,
			block: 6,
			commonCard: 'Knife',
			count: 1,
			discard: false,
		}
	},
	// 準備
	Refrain: {
		No: 322008,
		key: 'Refrain',
		name: 'リフレイン',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDrawAndTrash',
		image: 'images/card/djeeta_Refrain.jpg',
		effect: 'カードを{Dr}枚引き、1枚捨てる。',
		amount: {
			cost: 0,
			draw: 1,
			discard: false,
		}
	},
	// 致死毒
	Cocktail: {
		No: 322009,
		key: 'Cocktail',
		name: 'ポイズンカクテル',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDebuff',
		image: 'images/card/djeeta_Cocktail.jpg',
		effect: `${buffStatus.poison.name}{D}を与える。`,
		amount: {
			cost: 1,
			debuff: 5,
			debuffType: 'poison',
			discard: false,
		}
	},
	// 金切り声
	Sleep: {
		No: 322010,
		key: 'Sleep',
		name: '催眠針',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectALLDoubleDebuff',
		image: 'images/card/djeeta_Sleep.jpg',
		effect: `ターン終了まで、敵全体に${buffStatus.attackDown.name}6を与える。廃棄。`,
		amount: {
			cost: 1,
			debuff1: 6,
			debuffType1: 'attackDown',
			debuff2: 6,
			debuffType2: 'invalidAttackDown',
			discard: true,
		}
	},
	// *********************************************アンコモン*********************************************//
	// とどめの一撃
	Shigure: {
		No: 331001,
		key: 'Shigure',
		name: '秋時雨',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAttackEveryAttack',
		image: 'images/card/djeeta_Shigure.jpg',
		effect: 'このターン使用した「アタック」の枚数ｘ{A}ダメージを与える。',
		amount: {
			cost: 1,
			attack: 6,
			discard: false,
		}
	},
	// ダッシュ
	Smash: {
		No: 331002,
		key: 'Smash',
		name: 'スマッシュライザー',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndDefense',
		image: 'images/card/djeeta_Smash.jpg',
		effect: '{B}ブロックを得る。{A}ダメージを与える。',
		amount: {
			cost: 2,
			attack: 10,
			block: 10,
			discard: false,
		}
	},
	// ハチの巣
	Doobie: {
		No: 331003,
		key: 'Doobie',
		name: 'ドゥービーショット',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAttack',
		image: 'images/card/djeeta_Doobie.jpg',
		effect: '{A}ダメージを{C}回与える。',
		amount: {
			cost: 2,
			attack: 3,
			count: 5,
			discard: false,
		}
	},
	// ヒールフック
	Wheel: {
		No: 331004,
		key: 'Wheel',
		name: 'セラフホウィール',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndConditionsWeak',
		image: 'images/card/djeeta_Wheel.jpg',
		effect: `{A}ダメージを与える。敵が${buffStatus.weak.name}を受けている場合は{E}エナジーを得てカードを{Dr}枚引く。`,
		amount: {
			cost: 1,
			attack: 5,
			energy: 1,
			draw: 1,
			discard: false,
		}
	},
	// フルアタック
	Blaze: {
		No: 331005,
		key: 'Blaze',
		name: 'セラフブレイズ',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAllAttackAndRandomTrash',
		image: 'images/card/djeeta_Blaze.jpg',
		effect: '敵全体に{A}ダメージを与える。手札をランダムに1枚捨てる。',
		amount: {
			cost: 1,
			attack: 10,
			discard: false,
		}
	},
	// フレシェット
	Instruction: {
		No: 331006,
		key: 'Instruction',
		name: '魔星の指南書',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAttackEverySkillCard',
		image: 'images/card/djeeta_Instruction.jpg',
		effect: '手札にある「スキル」の枚数ｘ{A}ダメージを与える。',
		amount: {
			cost: 1,
			attack: 4,
			discard: false,
		}
	},
	// 一撃必殺
	Perfeed: {
		No: 331007,
		key: 'Perfeed',
		name: 'ペルフィード',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Perfeed.jpg',
		effect: '{A}ダメージを与える。ダメージを受けるたび、このカードのコストが1増加。',
		amount: {
			cost: 0,
			originCost: 0,
			costChange: 'changeCostUpEveryDamage',
			attack: 12,
			discard: false,
		}
	},
	// 串刺し
	Agastia: {
		No: 331008,
		key: 'Agastia',
		name: 'アガスティア・ダブル',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackXTimes',
		image: 'images/card/djeeta_Agastia.jpg',
		effect: '{A}ダメージをX回与える。',
		amount: {
			cost: 'X',
			variable: 0,
			attack: 7,
			discard: false,
		}
	},
	// 略奪
	Mimic: {
		No: 331009,
		key: 'Mimic',
		name: 'ミニック',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndBuff',
		image: 'images/card/djeeta_Mimic.jpg',
		effect: '{A}ダメージを与える。次のターン開始時、カードを{F}枚引く。',
		amount: {
			cost: 2,
			attack: 15,
			buff: 2,
			buffType: 'nextTurnDraw',
			discard: false,
		}
	},
	// 窒息
	Leviathan: {
		No: 331010,
		key: 'Leviathan',
		name: 'リヴァイアサン',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/djeeta_Leviathan.jpg',
		effect: '{A}ダメージを与える。このターンでカードを使用するたび、ターゲットの敵がHP{D}を失う。',
		amount: {
			cost: 2,
			attack: 12,
			debuff: 3,
			debuffType: 'suffocation',
			discard: false,
		}
	},
	// 終わりなき苦痛
	Spada: {
		No: 331011,
		key: 'Spada',
		name: 'イルジオーネ・スパーダ',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Spada.jpg',
		effect: 'このカードを引くたび、「イルジオーネ・スパーダ」を手札に加える。{A}ダメージを与える。廃棄。',
		amount: {
			cost: 0,
			drawFanc: 'drawReproduction',
			attack: 4,
			discard: true,
		}
	},
	// 腹裂き
	GiveUp: {
		No: 331012,
		key: 'GiveUp',
		name: 'ネバーギブアップ',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAllAttack',
		image: 'images/card/djeeta_GiveUp.jpg',
		effect: 'このターンに捨てたカード1枚につき、使用コストが-1。{A}ダメージを3回与える。',
		amount: {
			cost: 3,
			originCost: 3,
			costChange: 'changeCostDownEveryTrash',
			attack: 7,
			count: 3,
			discard: false,
		}
	},
	// 騙し討ち
	Iai: {
		No: 331013,
		key: 'Iai',
		name: '居合スラッシュ',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Iai.jpg',
		effect: '{A}ダメージを与える。天賦。廃棄。',
		amount: {
			gift: true,
			cost: 0,
			attack: 11,
			discard: true,
		}
	},
	// ******************************スキル******************************//
	// イカサマ
	Branch: {
		No: 332001,
		key: 'Branch',
		name: '天導樹の枝',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAllTrashAndDraw',
		image: 'images/card/djeeta_Branch.jpg',
		effect: '手札をすべて捨て、同じ枚数だけカードを引く。廃棄。',
		amount: {
			cost: 0,
			discard: true,
		}
	},
	// セットアップ
	Justice: {
		No: 332002,
		key: 'Justice',
		name: 'ザ・ジャスティス',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectPutCardDeckTop',
		image: 'images/card/djeeta_Justice.jpg',
		effect: '手札のカード1枚を山札の1番上に置く。プレイされるまでそのコストは0',
		amount: {
			cost: 1,
			discard: false,
		}
	},
	// バウンドフラスコ
	BlackishPurple: {
		No: 332003,
		key: 'BlackishPurple',
		name: '黒紫羽',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectTimesRandomDebuff',
		image: 'images/card/djeeta_BlackishPurple.jpg',
		effect: `ランダムな敵に${buffStatus.poison.name}{D}を{C}回与える。`,
		amount: {
			cost: 2,
			debuff: 3,
			debuffType: 'invalidAttackUp',
			count: 3,
			discard: false,
		}
	},
	// 劇毒
	Cell: {
		No: 332004,
		key: 'Cell',
		name: '壊獣細胞',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectALLDoubleDebuff',
		image: 'images/card/djeeta_Cell.jpg',
		effect: `敵全体に${buffStatus.poison.name}{D1}と${buffStatus.weak.name}{D2}を与える。廃棄。`,
		amount: {
			cost: 2,
			debuff1: 4,
			debuffType1: 'poison',
			debuff2: 2,
			debuffType2: 'weak',
			discard: true,
		}
	},
	// 動揺
	Yorishiro: {
		key: 'Yorishiro',
		name: '依代の杖',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAddRandomCardAndCostDown',
		image: 'images/card/djeeta_Yorishiro.jpg',
		effect: 'ランダムな「スキル」を1枚手札に加える。このターンそのカードのコストは0。廃棄',
		amount: {
			cost: 1,
			count: 1,
			type: type.skill,
			discard: true,
		}
	},
	// 反射
	Tactics: {
		No: 332005,
		key: 'Tactics',
		name: '戦術',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: '',
		image: 'images/card/djeeta_Tactics.jpg',
		effect: '使用不可。このカードを捨てたとき、カードを{Dr}枚引く。',
		amount: {
			conditions: 'conditionsNotAvailable',
			cost: '',
			draw: 2,
			discard: false,
			trashFunc: 'effectDraw',
		}
	},
	// ペナルティ
	Penalty: {
		No: 332006,
		key: 'Penalty',
		name: 'ペナルティ',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDebuff',
		image: 'images/card/djeeta_Penalty.jpg',
		effect: `${buffStatus.defenseDown.name}99を与える。廃棄。`,
		amount: {
			cost: 1,
			debuff: 99,
			debuffType: 'defenseDown',
			discard: true,
		}
	},
	// 策士
	Supply: {
		No: 332007,
		key: 'Supply',
		name: '補給',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: '',
		image: 'images/card/djeeta_Supply.jpg',
		effect: '使用不可。このカードを捨てた時、{E}エナジーを得る。',
		amount: {
			conditions: 'conditionsNotAvailable',
			cost: '',
			energy: 1,
			discard: false,
			trashFunc: 'effectGetEnergy'
		}
	},
	// 職人技
	Sun: {
		No: 332008,
		key: 'Sun',
		name: 'ザ・サン',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectCountDraw',
		image: 'images/card/djeeta_Sun.jpg',
		effect: '手札が{C}枚になるまでカードを引く。',
		amount: {
			cost: 1,
			count: 6,
			discard: false,
		}
	},
	// 脱出計画
	Shell: {
		No: 332009,
		key: 'Shell',
		name: '執明真甲',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDrawAndSkillDefense',
		image: 'images/card/djeeta_Shell.jpg',
		effect: 'カードを{Dr}枚引く。引いたカードが「スキル」の場合、{B}ブロックを得る。',
		amount: {
			cost: 0,
			draw: 1,
			block: 3,
			discard: false,
		}
	},
	// 触媒
	Chain: {
		No: 332010,
		key: 'Chain',
		name: '凶毒の穿鎖',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectTimesDebuff',
		image: 'images/card/djeeta_Chain.jpg',
		effect: `敵の${buffStatus.poison.name}を2倍にする。廃棄。`,
		amount: {
			cost: 1,
			debuffType: 'poison',
			times: 2,
			discard: true,
		}
	},
	// 足払い
	LawWheel: {
		No: 332011,
		key: 'LawWheel',
		name: '転舞法輪',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndDebuff',
		image: 'images/card/djeeta_LawWheel.jpg',
		effect: `${buffStatus.weak.name}{D}を与える。{B}のブロックを得る。`,
		amount: {
			cost: 2,
			block: 11,
			debuff: 2,
			debuffType: 'weak',
			discard: false,
		}
	},
	// 集中
	Noodles: {
		No: 332012,
		key: 'Noodles',
		name: '替え玉一丁！',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectThreeTrashAndGetEnergy',
		image: 'images/card/djeeta_Noodles.jpg',
		effect: 'カードを3枚捨てる。{E}エナジーを得る。',
		amount: {
			cost: 0,
			energy: 2,
			discard: false,
		}
	},
	// ブラー
	LuWoh: {
		No: 332013,
		key: 'LuWoh',
		name: 'ル・オー・ミニステル',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndBuff',
		image: 'images/card/djeeta_LuWoh.jpg',
		effect: '{B}ブロックを得る。次のターン開始時にブロックを失わない。',
		amount: {
			cost: 1,
			block: 5,
			buff: '',
			buffType: 'lightWall',
			discard: false,
		}
	},

	// ******************************パワー******************************//
	// まきびし
	Aura: {
		No: 333001,
		key: 'Aura',
		name: '闇のオーラ',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Aura.jpg',
		effect: '攻撃を受けるたび、攻撃を行った敵に{F}ダメージを与える。',
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'counter',
		}
	},
	// フットワーク
	Runner: {
		No: 333002,
		key: 'Runner',
		name: 'ランナーズハイ',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Runner.jpg',
		effect: `${buffStatus.dexterity.name}{F}を得る。`,
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'dexterity',
		}
	},
	// 有毒ガス
	Grudge: {
		No: 333003,
		key: 'Grudge',
		name: '怨怨',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Grudge.jpg',
		effect: `ターン開始時に、敵全体に${buffStatus.poison.name}{F}を与える。`,
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'grudge',
		}
	},
	// 無限の刃
	FlyingBlade: {
		No: 333004,
		key: 'FlyingBlade',
		name: '無限の飛刃',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_FlyingBlade.jpg',
		effect: 'ターン開始時に、ナイフを{F}枚手札に加える。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'infinite',
		}
	},
	// 用意周到
	Decomposition: {
		No: 333005,
		key: 'Decomposition',
		name: '再構築',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Decomposition.jpg',
		effect: 'ターン終了時に、カードを{F}枚保留する。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'repair',
		}
	},

	// 精度上昇
	Telescope: {
		No: 333006,
		key: 'Telescope',
		name: '精度上昇',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Telescope.jpg',
		effect: 'ナイフが{F}の追加ダメージを与える。',
		amount: {
			cost: 1,
			buff: 4,
			buffType: 'hitRate',
		}
	},
	// *********************************************レア*********************************************//
	// アンロード
	Roses: {
		No: 341001,
		key: 'Roses',
		name: 'ブルー・ローゼス',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttackAndNoAttackTrash',
		image: 'images/card/djeeta_Roses.jpg',
		effect: '{A}ダメージを与える。「アタック」以外の全てのカードを捨てる。',
		amount: {
			cost: 1,
			attack: 14,
			discard: false,
		}
	},
	// ガラスのナイフ
	Ominous: {
		No: 341002,
		key: 'Ominous',
		name: 'ウルヴォルラーネ',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectTimesAttackAndDamageDown',
		image: 'images/card/djeeta_Ominous.jpg',
		effect: '{A}ダメージを2回与える。この戦闘中はウルヴォルラーネのダメージが-2低下する。',
		amount: {
			cost: 1,
			attack: 8,
			count: 2,
			attackDown: 2,
			discard: false,
		}
	},
	// グランドフィナーレ
	Blossom: {
		No: 341003,
		key: 'Blossom',
		name: 'デスブロッサム',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/djeeta_Blossom.jpg',
		effect: '山札にカードがない時だけ使用可能。敵全体に50ダメージを与える。',
		amount: {
			conditions: 'conditionsNoDeck', // 発動条件
			cost: 0,
			attack: 50,
			discard: false,
		}
	},
	// ダイ、ダイ、ダイ！
	Zetsu: {
		No: 341004,
		key: 'Zetsu',
		name: '絶',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/djeeta_Zetsu.jpg',
		effect: '敵全体に{A}ダメージを与える。廃棄。',
		amount: {
			cost: 1,
			attack: 13,
			discard: true,
		}
	},
	// ******************************スキル******************************//
	// アドレナリン
	Record: {
		No: 342001,
		key: 'Record',
		name: 'シーイング・レコード',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectGetEnergyAndDraw',
		image: 'images/card/djeeta_Record.jpg',
		effect: '{E}エナジーを得る。カードを{Dr}枚引く。廃棄',
		amount: {
			cost: 0,
			energy: 1,
			draw: 2,
			discard: true,
		}
	},
	// ドッペルゲンガー
	Aethos: {
		No: 342002,
		key: 'Aethos',
		name: 'アエトス・オブ・ワールド',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectGetEnergyAndDrawXTimes',
		image: 'images/card/djeeta_Aethos.jpg',
		effect: '次のターンにX枚のカードを引きXのエナジーを得る。廃棄。',
		amount: {
			cost: 'X',
			variable: 0,
			discard: true,
		}
	},
	// バレットタイム
	Bailout: {
		No: 342003,
		key: 'Bailout',
		name: 'ベイルアウト',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDebuffAndCostDown',
		image: 'images/card/djeeta_Bailout.jpg',
		effect: 'このターン、カードを引くことができない。このターン、あなたの手札のコストは0になる。',
		amount: {
			cost: 3,
			debuff: '',
			debuffType: 'noDraw',
			discard: false,
		}
	},
	// バースト
	Cat: {
		No: 342004,
		key: 'Cat',
		name: '新神気鋭・猫の印',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/djeeta_Cat.jpg',
		effect: 'このターン、次の「スキル」を2回プレイする。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'skillCombo',
			discard: true,
		}
	},
	// 不快感
	Petrification: {
		No: 342005,
		key: 'Petrification',
		name: 'フルグライト',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectXTimesDoubleDebuff',
		image: 'images/card/djeeta_Petrification.jpg',
		effect: `敵全体に${buffStatus.attackDown.name}Xと${buffStatus.weak.name}Xを与える。廃棄。`,
		amount: {
			cost: 'X',
			variable: 0,
			debuffType1: 'attackDown',
			debuffType2: 'weak',
			discard: true,
		}
	},
	// 幻影の暗殺者
	Ereshkigal: {
		No: 342006,
		key: 'Ereshkigal',
		name: 'エレシュキガル',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/djeeta_Ereshkigal.jpg',
		effect: '次のターン、「アタック」のダメージが2倍になる。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'Ereshkigal',
			discard: false,
		}
	},
	// 悪夢
	Cerberus: {
		No: 342007,
		key: 'Cerberus',
		name: 'ケルベロス',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectReproductionToNextTurn',
		image: 'images/card/djeeta_Cerberus.jpg',
		effect: '手札のカード1枚を選ぶ、次のターン、そのカードの複製を3枚手札に加える。廃棄。',
		amount: {
			cost: 3,
			buff: 3,
			buffType: 'mirror',
			discard: true,
		}
	},
	// 死体爆破
	Autophagy: {
		No: 342008,
		key: 'Autophagy',
		name: '自壊因子',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDoubleDebuff',
		image: 'images/card/djeeta_Autophagy.jpg',
		effect: `${buffStatus.poison.name}6を与える。対象の敵が死亡した時、その最大HPに等しいダメージをすべての敵に与える。`,
		amount: {
			cost: 2,
			debuff1: 6,
			debuffType1: 'poison',
			debuff2: 1,
			debuffType2: 'autophagy',
			discard: false,
		}
	},
	// 鋼の嵐
	Mirror: {
		No: 342009,
		key: 'Mirror',
		name: '刃鏡の短剣',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAllTrashAndGetCommonCard',
		image: 'images/card/djeeta_Mirror.jpg',
		effect: '手札をすべて捨てる。捨てたカード1枚につきナイフを1枚手札に加える。',
		amount: {
			cost: 3,
			commonCard: 'Knife',
			discard: false,
		}
	},
	// ******************************パワー******************************//
	// メッタ切り
	Parazonium: {
		No: 343001,
		key: 'Parazonium',
		name: 'パラゾニウム',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Parazonium.jpg',
		effect: 'カードをプレイするたび、敵全体に{F}ダメージを与える。',
		amount: {
			cost: 2,
			buff: 1,
			buffType: 'Parazonium',
		}
	},
	// 商売道具
	CaitSea: {
		No: 343002,
		key: 'CaitSea',
		name: 'ケット・シー',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_CaitSea.jpg',
		effect: 'ターン開始時に、カードを{F}枚引き、{F}枚捨てる。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'caitSea',
		}
	},
	// 死霊化
	NewWarld: {
		No: 343003,
		key: 'NewWarld',
		name: '新世界の盾',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuffAndSelfDebuff',
		image: 'images/card/djeeta_NewWarld.jpg',
		effect: `${buffStatus.damageCut.name}{F}を得る。ターン終了時ごとに${buffStatus.dexterityDown.name}{D}を得る。`,
		amount: {
			cost: 3,
			buff: 2,
			buffType: 'damageCut',
			debuff: 1,
			debuffType: 'slowing',
		}
	},
	// 残像
	Lamentation: {
		No: 343004,
		key: 'Archangel',
		name: '嘆きの盾',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Lamentation.jpg',
		effect: 'カードを1枚プレイするたび、{F}ブロックを得る。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'lamentation',
		}
	},
	// 猛毒の仕込み
	Lich: {
		No: 343005,
		key: 'Lich',
		name: 'リッチ',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Lich.jpg',
		effect: `「アタック」でダメージを与えるたび、${buffStatus.poison.name}1を与える。`,
		amount: {
			cost: 2,
			buff: 1,
			buffType: 'lich',
		}
	},
};
/********************************************************************************************************/
/* ジータカードリスト(強化後)
/********************************************************************************************************/
const djeetaEnhancedCardList = {
	Wide: {
		No: 411001,
		name: '<span class="upgrade">ワイドブレード+</span>',
		class: cardClass.djeeta,
		rarity: rarity.starter,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Wide.jpg',
		effect: '<span class="upgrade">{A}</span>のダメージを与える。',
		amount: {
			cost: 1,
			attack: 9,
			discard: false,
		}
	},
	// 無力化
	Assassin: {
		No: 411002,
		name: '<span class="upgrade">アサシンブレード+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/djeeta_Assassin.jpg',
		effect: `<span class="upgrade">{A}</span>ダメージを与える。${buffStatus.weak.name}<span class="upgrade">{D}</span>を与える。`,
		amount: {
			cost: 0,
			attack: 4,
			debuff: 2,
			debuffType: 'weak',
			discard: false,
		}
	},
	Defense: {
		No: 412001,
		name: '<span class="upgrade">防御+</span>',
		class: cardClass.djeeta,
		rarity: rarity.starter,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/djeeta_Defense.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。',
		amount: {
			cost: 1,
			block: 8,
			discard: false,
		}
	},
	// サバイバー
	Pulverizer: {
		No: 412002,
		name: '<span class="upgrade">ライトバックラー+</span>',
		class: cardClass.djeeta,
		rarity: rarity.starter,
		type: type.skill,
		func: 'effectDefenseAndTrash',
		image: 'images/card/djeeta_Pulverizer.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。カードを1枚捨てる。',
		amount: {
			cost: 1,
			block: 11,
			discard: false,
		}
	},
	/********************************************* コモン *********************************************/
	// はやぶさ斬り
	Removal: {
		No: 421001,
		name: '<span class="upgrade">芽摘+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDraw',
		image: 'images/card/djeeta_Removal.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。カードを{Dr}枚引く。',
		amount: {
			cost: 1,
			attack: 12,
			draw: 1,
			discard: false,
		}
	},
	// スライス
	Kill: {
		No: 421002,
		name: '<span class="upgrade">キリング・ダガー+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Kill.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。',
		amount: {
			cost: 0,
			attack: 9,
			discard: false,
		}
	},
	// ダガースロー
	World: {
		No: 421003,
		name: '<span class="upgrade">アラウンドザワールド+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDrawAndTrash',
		image: 'images/card/djeeta_World.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。カードを1枚引き、1枚捨てる。',
		amount: {
			cost: 1,
			attack: 12,
			draw: 1,
			discard: false,
		}
	},
	// 不意打ち
	Fast: {
		No: 421004,
		name: '<span class="upgrade">ファストスライサー+</span>',
		class: cardClass.djeeta,
		rarity: rarity.starter,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/djeeta_Fast.jpg',
		effect: `<span class="upgrade">{A}</span>ダメージを与える。${buffStatus.weak.name}<span class="upgrade">{D}</span>を与える。`,
		amount: {
			cost: 1,
			attack: 9,
			debuff: 2,
			debuffType: 'weak',
			discard: false,
		}
	},
	// 五月雨ダガー
	Rain: {
		No: 421005,
		name: '<span class="upgrade">アローレイン+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectTimesAllAttack',
		image: 'images/card/djeeta_Rain.jpg',
		effect: '全ての敵に<span class="upgrade">{A}</span>ダメージを{C}回与える。',
		amount: {
			cost: 1,
			attack: 6,
			count: 2,
			discard: false,
		}
	},
	// スニーキーストライク
	Kamaitachi: {
		No: 421006,
		name: '<span class="upgrade">鎌鼬+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndGetEnergy',
		image: 'images/card/djeeta_Kamaitachi.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。このターンにカードを捨てていれば、{E}エナジーを得る。',
		amount: {
			cost: 2,
			attack: 16,
			energy: 2,
			discard: false,
		}
	},
	// 毒の一刺し
	True: {
		No: 421007,
		name: '<span class="upgrade">ポイズンスラスト+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/djeeta_True.jpg',
		effect: `<span class="upgrade">{A}</span>ダメージを与える。${buffStatus.poison.name}<span class="upgrade">{D}</span>を与える。`,
		amount: {
			cost: 1,
			attack: 8,
			debuff: 4,
			debuffType: 'poison',
			discard: false,
		}
	},
	// 破滅
	Dead: {
		No: 421008,
		name: '<span class="upgrade">デッドウェッジ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndConditionsPoison',
		image: 'images/card/djeeta_Dead.jpg',
		effect: `<span class="upgrade">{A}</span>ダメージを与える。敵が${buffStatus.poison.name}を受けている場合、さらに<span class="upgrade">{A}</span>ダメージを与える。`,
		amount: {
			cost: 1,
			attack: 10,
			additionalAttack: 10,
			discard: false,
		}
	},
	// 飛び膝蹴り
	Circle: {
		No: 421009,
		name: '<span class="upgrade">サークル+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndBuff',
		image: 'images/card/djeeta_Circle.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。次のターン、{F}エナジーを得る。',
		amount: {
			cost: 1,
			attack: 11,
			buff: 1,
			buffType: 'activity',
			discard: false,
		}
	},
	// ******************************スキル******************************//
	// アクロバット
	Preparation: {
		No: 422001,
		name: '<span class="upgrade">戦闘準備+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDrawAndTrash',
		image: 'images/card/djeeta_Preparation.jpg',
		effect: 'カードを<span class="upgrade">{Dr}</span>枚引く。カードを1枚捨てる。',
		amount: {
			cost: 1,
			draw: 4,
			discard: false,
		}
	},
	// ディフレクト
	Twill: {
		No: 422002,
		name: '<span class="upgrade">ツイルコート+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/djeeta_Twill.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。',
		amount: {
			cost: 0,
			block: 7,
			discard: false,
		}
	},
	// ドッジロール
	Knight: {
		No: 422003,
		name: '<span class="upgrade">ナイトシールド+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndBuff',
		image: 'images/card/djeeta_Knight.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。次のターン、<span class="upgrade">{F}</span>ブロックを得る。',
		amount: {
			cost: 1,
			block: 6,
			buff: 6,
			buffType: 'nextTurnBlock',
			discard: false,
		}
	},
	// バックフリップ
	Yggdrasil: {
		No: 422004,
		name: '<span class="upgrade">ユグドラシル・ミニステル+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndDraw',
		image: 'images/card/djeeta_Yggdrasil.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。カードを{Dr}枚引く。',
		amount: {
			cost: 1,
			block: 8,
			draw: 2,
			discard: false,
		}
	},
	// 先読み
	Extinction: {
		No: 422005,
		name: '<span class="upgrade">滅尽の覇気+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/djeeta_Extinction.jpg',
		effect: '次のターン<span class="upgrade">{F}</span>エナジーを得る。',
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'activity',
			discard: false,
		}
	},
	// 剣の舞
	Leiomano: {
		No: 422006,
		name: '<span class="upgrade">レイオマノ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectAddCommonCard',
		image: 'images/card/djeeta_Leiomano.jpg',
		effect: 'ナイフを<span class="upgrade">{C}</span>枚手札に加える。',
		amount: {
			cost: 1,
			commonCard: 'Knife',
			count: 4,
			discard: false,
		}
	},
	// 外套と短剣
	Rune: {
		No: 422007,
		name: '<span class="upgrade">ルーンナイフ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDefenseAndAddCommonCard',
		image: 'images/card/djeeta_Rune.jpg',
		effect: '{B}ブロックを得る。ナイフを<span class="upgrade">{C}</span>枚手札に加える。',
		amount: {
			cost: 1,
			block: 6,
			commonCard: 'Knife',
			count: 2,
			discard: false,
		}
	},
	// 準備
	Refrain: {
		No: 422008,
		name: '<span class="upgrade">リフレイン+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDrawAndTrash',
		image: 'images/card/djeeta_Refrain.jpg',
		effect: 'カードを<span class="upgrade">{Dr}</span>枚引き、<span class="upgrade">2</span>枚捨てる。',
		amount: {
			cost: 0,
			draw: 2,
			discard: false,
		}
	},
	// 致死毒
	Cocktail: {
		No: 422009,
		name: '<span class="upgrade">ポイズンカクテル+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectDebuff',
		image: 'images/card/djeeta_Cocktail.jpg',
		effect: `${buffStatus.poison.name}<span class="upgrade">{D}</span>を与える。`,
		amount: {
			cost: 1,
			debuff: 7,
			debuffType: 'poison',
			discard: false,
		}
	},
	// 金切り声
	Sleep: {
		No: 422010,
		name: '<span class="upgrade">催眠針+</span>',
		class: cardClass.djeeta,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectALLDoubleDebuff',
		image: 'images/card/djeeta_Sleep.jpg',
		effect: `ターン終了まで、敵全体に${buffStatus.attackDown.name}<span class="upgrade">{D1}</span>を与える。廃棄。`,
		amount: {
			cost: 1,
			debuff1: 8,
			debuffType1: 'attackDown',
			debuff2: 8,
			debuffType2: 'invalidAttackDown',
			discard: true,
		}
	},
	// *********************************************アンコモン*********************************************//
	// とどめの一撃
	Shigure: {
		No: 431001,
		name: '<span class="upgrade">秋時雨+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAttackEveryAttack',
		image: 'images/card/djeeta_Shigure.jpg',
		effect: 'このターン使用した「アタック」の枚数ｘ<span class="upgrade">{A}</span>ダメージを与える。',
		amount: {
			cost: 1,
			attack: 8,
			discard: false,
		}
	},
	// ダッシュ
	Smash: {
		No: 431002,
		name: '<span class="upgrade">スマッシュライザー+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndDefense',
		image: 'images/card/djeeta_Smash.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。<span class="upgrade">{A}</span>ダメージを与える。',
		amount: {
			cost: 2,
			attack: 13,
			block: 13,
			discard: false,
		}
	},
	// ハチの巣
	Doobie: {
		No: 431002,
		name: '<span class="upgrade">ドゥービーショット+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAttack',
		image: 'images/card/djeeta_Doobie.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを{C}回与える。',
		amount: {
			cost: 2,
			attack: 4,
			count: 5,
			discard: false,
		}
	},
	// ヒールフック
	Wheel: {
		No: 431003,
		name: '<span class="upgrade">セラフホウィール+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndConditionsWeak',
		image: 'images/card/djeeta_Wheel.jpg',
		effect: `<span class="upgrade">{A}</span>ダメージを与える。敵が${buffStatus.weak.name}を受けている場合は{E}エナジーを得てカードを{Dr}枚引く。`,
		amount: {
			cost: 1,
			attack: 7,
			energy: 1,
			draw: 1,
			discard: false,
		}
	},
	// フルアタック
	Blaze: {
		No: 431004,
		name: '<span class="upgrade">セラフブレイズ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAllAttackAndRandomTrash',
		image: 'images/card/djeeta_Blaze.jpg',
		effect: '敵全体に<span class="upgrade">{A}</span>ダメージを与える。手札をランダムに1枚捨てる。',
		amount: {
			cost: 1,
			attack: 14,
			discard: false,
		}
	},
	// フレシェット
	Instruction: {
		No: 431005,
		name: '<span class="upgrade">魔星の指南書+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAttackEverySkillCard',
		image: 'images/card/djeeta_Instruction.jpg',
		effect: '手札にある「スキル」の枚数ｘ<span class="upgrade">{A}</span>ダメージを与える。',
		amount: {
			cost: 1,
			attack: 6,
			discard: false,
		}
	},
	// 一撃必殺
	Perfeed: {
		No: 431006,
		name: '<span class="upgrade">ペルフィード+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Perfeed.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。ダメージを受けるたび、このカードのコストが1増加。',
		amount: {
			cost: 0,
			originCost: 0,
			costChange: 'changeCostUpEveryDamage',
			attack: 16,
			discard: false,
		}
	},
	// 串刺し
	Agastia: {
		No: 431007,
		name: '<span class="upgrade">アガスティア・ダブル+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackXTimes',
		image: 'images/card/djeeta_Agastia.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージをX回与える。',
		amount: {
			cost: 'X',
			variable: 0,
			attack: 10,
			discard: false,
		}
	},
	// 略奪
	Mimic: {
		No: 431008,
		name: '<span class="upgrade">ミニック+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndBuff',
		image: 'images/card/djeeta_Mimic.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。次のターン開始時、カードを{F}枚引く。',
		amount: {
			cost: 2,
			attack: 20,
			buff: 2,
			buffType: 'nextTurnDraw',
			discard: false,
		}
	},
	// 窒息
	Leviathan: {
		No: 431009,
		name: '<span class="upgrade">リヴァイアサン+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndDebuff',
		image: 'images/card/djeeta_Leviathan.jpg',
		effect: '{A}ダメージを与える。このターンでカードを使用するたび、ターゲットの敵がHP<span class="upgrade">{D}</span>を失う。',
		amount: {
			cost: 2,
			attack: 12,
			debuff: 5,
			debuffType: 'suffocation',
			discard: false,
		}
	},
	// 終わりなき苦痛
	Spada: {
		No: 431010,
		name: '<span class="upgrade">イルジオーネ・スパーダ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Spada.jpg',
		effect: 'このカードを引くたび、「イルジオーネ・スパーダ」を手札に加える。<span class="upgrade">{A}</span>ダメージを与える。廃棄。',
		amount: {
			cost: 0,
			drawFanc: 'drawReproduction',
			attack: 6,
			discard: true,
		}
	},
	// 腹裂き
	GiveUp: {
		No: 431011,
		name: '<span class="upgrade">ネバーギブアップ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectTimesAllAttack',
		image: 'images/card/djeeta_GiveUp.jpg',
		effect: 'このターンに捨てたカード1枚につき、使用コストが-1。<span class="upgrade">{A}</span>ダメージを3回与える。',
		amount: {
			cost: 3,
			originCost: 3,
			costChange: 'changeCostDownEveryTrash',
			attack: 9,
			count: 3,
			discard: false,
		}
	},
	// 騙し討ち
	Iai: {
		No: 431012,
		name: '<span class="upgrade">居合スラッシュ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/djeeta_Iai.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。天賦。廃棄。',
		amount: {
			gift: true,
			cost: 0,
			attack: 15,
			discard: true,
		}
	},
	// ******************************スキル******************************//
	// イカサマ
	Branch: {
		No: 432001,
		name: '<span class="upgrade">天導樹の枝+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAllTrashAndDraw',
		image: 'images/card/djeeta_Branch.jpg',
		effect: '手札をすべて捨て、同じ枚数だけカードを引く。',
		amount: {
			cost: 0,
			discard: false,
		}
	},
	// セットアップ
	Justice: {
		No: 432002,
		name: '<span class="upgrade">ザ・ジャスティス+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectPutCardDeckTop',
		image: 'images/card/djeeta_Justice.jpg',
		effect: '手札のカード1枚を山札の1番上に置く。プレイされるまでそのコストは0',
		amount: {
			cost: 0,
			discard: false,
		}
	},
	// バウンドフラスコ
	BlackishPurple: {
		No: 432003,
		name: '<span class="upgrade">黒紫羽+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectTimesRandomDebuff',
		image: 'images/card/djeeta_BlackishPurple.jpg',
		effect: `ランダムな敵に${buffStatus.poison.name}{D}を<span class="upgrade">{C}</span>回与える。`,
		amount: {
			cost: 2,
			debuff: 3,
			debuffType: 'invalidAttackUp',
			count: 4,
			discard: false,
		}
	},
	// 劇毒
	Cell: {
		No: 432004,
		name: '<span class="upgrade">壊獣細胞+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectALLDoubleDebuff',
		image: 'images/card/djeeta_Cell.jpg',
		effect: `敵全体に${buffStatus.poison.name}<span class="upgrade">{D1}</span>と${buffStatus.weak.name}{D2}を与える。廃棄。`,
		amount: {
			cost: 2,
			debuff1: 7,
			debuffType1: 'poison',
			debuff2: 2,
			debuffType2: 'weak',
			discard: true,
		}
	},
	// 動揺
	Yorishiro: {
		key: 'Yorishiro',
		name: '<span class="upgrade">依代の杖+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAddRandomCardAndCostDown',
		image: 'images/card/djeeta_Yorishiro.jpg',
		effect: 'ランダムな「スキル」を1枚手札に加える。このターンそのカードのコストは0。廃棄',
		amount: {
			cost: 0,
			count: 1,
			type: type.skill,
			discard: true,
		}
	},
	// 反射
	Tactics: {
		No: 432005,
		name: '<span class="upgrade">戦術+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: '',
		image: 'images/card/djeeta_Tactics.jpg',
		effect: '使用不可。このカードを捨てたとき、カードを<span class="upgrade">{Dr}</span>枚引く。',
		amount: {
			conditions: 'conditionsNotAvailable',
			cost: '',
			draw: 3,
			discard: false,
			trashFunc: 'effectDraw',
		}
	},
	// ペナルティ
	Penalty: {
		No: 432006,
		name: '<span class="upgrade">ペナルティ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDebuff',
		image: 'images/card/djeeta_Penalty.jpg',
		effect: `${buffStatus.defenseDown.name}99を与える。廃棄。`,
		amount: {
			cost: 0,
			debuff: 99,
			debuffType: 'defenseDown',
			discard: true,
		}
	},
	// 策士
	Supply: {
		No: 432007,
		name: '<span class="upgrade">補給+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: '',
		image: 'images/card/djeeta_Supply.jpg',
		effect: '使用不可。このカードを捨てた時、<span class="upgrade">{E}</span>エナジーを得る。',
		amount: {
			conditions: 'conditionsNotAvailable',
			cost: '',
			energy: 2,
			discard: false,
			trashFunc: 'effectGetEnergy'
		}
	},
	// 職人技
	Sun: {
		No: 432008,
		name: '<span class="upgrade">ザ・サン+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectCountDraw',
		image: 'images/card/djeeta_Sun.jpg',
		effect: '手札が<span class="upgrade">{C}</span>枚になるまでカードを引く。',
		amount: {
			cost: 1,
			count: 7,
			discard: false,
		}
	},
	// 脱出計画
	Shell: {
		No: 432009,
		name: '<span class="upgrade">執明真甲+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDrawAndSkillDefense',
		image: 'images/card/djeeta_Shell.jpg',
		effect: 'カードを{Dr}枚引く。引いたカードが「スキル」の場合、<span class="upgrade">{B}</span>ブロックを得る。',
		amount: {
			cost: 0,
			draw: 1,
			block: 5,
			discard: false,
		}
	},
	// 触媒
	Chain: {
		No: 432010,
		name: '<span class="upgrade">凶毒の穿鎖+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectTimesDebuff',
		image: 'images/card/djeeta_Chain.jpg',
		effect: `敵の${buffStatus.poison.name}を<span class="upgrade">3</span>倍にする。廃棄。`,
		amount: {
			cost: 1,
			debuffType: 'poison',
			times: 3,
			discard: true,
		}
	},
	// 足払い
	LawWheel: {
		No: 432011,
		name: '<span class="upgrade">転舞法輪+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndDebuff',
		image: 'images/card/djeeta_LawWheel.jpg',
		effect: `${buffStatus.weak.name}<span class="upgrade">{D}</span>を与える。<span class="upgrade">{B}</span>のブロックを得る。`,
		amount: {
			cost: 2,
			block: 14,
			debuff: 3,
			debuffType: 'weak',
			discard: false,
		}
	},
	// 集中
	Noodles: {
		No: 432012,
		name: '<span class="upgrade">替え玉一丁！+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectTwoTrashAndGetEnergy',
		image: 'images/card/djeeta_Noodles.jpg',
		effect: 'カードを<span class="upgrade">2</span>枚捨てる。{E}エナジーを得る。',
		amount: {
			cost: 0,
			energy: 2,
			discard: false,
		}
	},
	// ブラー
	LuWoh: {
		No: 432013,
		name: '<span class="upgrade">ル・オー・ミニステル+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndBuff',
		image: 'images/card/djeeta_LuWoh.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。次のターン開始時にブロックを失わない。',
		amount: {
			cost: 1,
			block: 8,
			buff: '',
			buffType: 'lightWall',
			discard: false,
		}
	},

	// ******************************パワー******************************//
	// まきびし
	Aura: {
		No: 433001,
		name: '<span class="upgrade">闇のオーラ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Aura.jpg',
		effect: '攻撃を受けるたび、攻撃を行った敵に<span class="upgrade">{F}</span>ダメージを与える。',
		amount: {
			cost: 1,
			buff: 5,
			buffType: 'counter',
		}
	},
	// フットワーク
	Runner: {
		No: 433002,
		name: '<span class="upgrade">ランナーズハイ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Runner.jpg',
		effect: `${buffStatus.dexterity.name}<span class="upgrade">{F}</span>を得る。`,
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'dexterity',
		}
	},
	// 有毒ガス
	Grudge: {
		No: 433003,
		name: '<span class="upgrade">怨怨+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Grudge.jpg',
		effect: `ターン開始時に、敵全体に${buffStatus.poison.name}<span class="upgrade">{F}</span>を与える。`,
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'grudge',
		}
	},
	// 無限の刃
	FlyingBlade: {
		No: 433004,
		name: '<span class="upgrade">無限の飛刃+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_FlyingBlade.jpg',
		effect: '<span class="upgrade">天賦。</span>ターン開始時に、ナイフを{F}枚手札に加える。',
		amount: {
			gift: true,
			cost: 1,
			buff: 1,
			buffType: 'infinite',
		}
	},
	// 用意周到
	Decomposition: {
		No: 433005,
		name: '<span class="upgrade">再利用+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Decomposition.jpg',
		effect: 'ターン終了時に、カードを<span class="upgrade">{F}</span>枚保留する。',
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'repair',
		}
	},

	// 精度上昇
	Telescope: {
		No: 433006,
		name: '<span class="upgrade">精度上昇+</span>',
		class: cardClass.djeeta,
		rarity: rarity.uncommon,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Telescope.jpg',
		effect: 'ナイフが<span class="upgrade">{F}</span>の追加ダメージを与える。',
		amount: {
			cost: 1,
			buff: 6,
			buffType: 'hitRate',
		}
	},
	// *********************************************レア*********************************************//
	// アンロード
	Roses: {
		No: 441001,
		name: '<span class="upgrade">ブルー・ローゼス+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttackAndNoAttackTrash',
		image: 'images/card/djeeta_Roses.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。「アタック」以外の全てのカードを捨てる。',
		amount: {
			cost: 1,
			attack: 18,
			discard: false,
		}
	},
	// ガラスのナイフ
	Ominous: {
		No: 441002,
		name: '<span class="upgrade">ウルヴォルラーネ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectTimesAttackAndDamageDown',
		image: 'images/card/djeeta_Ominous.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを2回与える。この戦闘中はウルヴォルラーネのダメージが-2低下する。',
		amount: {
			cost: 1,
			attack: 12,
			count: 2,
			attackDown: 2,
			discard: false,
		}
	},
	// グランドフィナーレ
	Blossom: {
		No: 441003,
		name: '<span class="upgrade">デスブロッサム+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/djeeta_Blossom.jpg',
		effect: '山札にカードがない時だけ使用可能。敵全体に<span class="upgrade">{A}</span>ダメージを与える。',
		amount: {
			conditions: 'conditionsNoDeck', // 発動条件
			cost: 0,
			attack: 60,
			discard: false,
		}
	},
	// ダイ、ダイ、ダイ！
	Zetsu: {
		No: 441004,
		name: '<span class="upgrade">絶+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/djeeta_Zetsu.jpg',
		effect: '敵全体に<span class="upgrade">{A}</span>ダメージを与える。廃棄。',
		amount: {
			cost: 1,
			attack: 17,
			discard: true,
		}
	},
	// ******************************スキル******************************//
	// アドレナリン
	Record: {
		No: 442001,
		name: '<span class="upgrade">シーイング・レコード+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectGetEnergyAndDraw',
		image: 'images/card/djeeta_Record.jpg',
		effect: '<span class="upgrade">{E}</span>エナジーを得る。カードを{Dr}枚引く。廃棄',
		amount: {
			cost: 0,
			energy: 2,
			draw: 2,
			discard: true,
		}
	},
	// ドッペルゲンガー
	Aethos: {
		No: 442002,
		name: '<span class="upgrade">アエトス・オブ・ワールド+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectGetEnergyAndDrawXPlusOneTimes',
		image: 'images/card/djeeta_Aethos.jpg',
		effect: '次のターンに<span class="upgrade">X+1</span>枚のカードを引き<span class="upgrade">X+1</span>のエナジーを得る。廃棄。',
		amount: {
			cost: 'X',
			variable: 0,
			discard: true,
		}
	},
	// バレットタイム
	Bailout: {
		No: 442003,
		name: '<span class="upgrade">ベイルアウト+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDebuffAndCostDown',
		image: 'images/card/djeeta_Bailout.jpg',
		effect: 'このターン、カードを引くことができない。このターン、あなたの手札のコストは0になる。',
		amount: {
			cost: 2,
			debuff: '',
			debuffType: 'noDraw',
			discard: false,
		}
	},
	// バースト
	Cat: {
		No: 442004,
		name: '<span class="upgrade">新神気鋭・猫の印+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/djeeta_Cat.jpg',
		effect: 'このターン、次の<span class="upgrade">2つの</span>「スキル」を2回プレイする。',
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'skillCombo',
			discard: true,
		}
	},
	// 不快感
	Petrification: {
		No: 442005,
		name: '<span class="upgrade">フルグライト+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectXPlusOneTimesDoubleDebuff',
		image: 'images/card/djeeta_Petrification.jpg',
		effect: `敵全体に${buffStatus.attackDown.name}<span class="upgrade">X+1</span>と${buffStatus.weak.name}<span class="upgrade">X+1</span>を与える。廃棄。`,
		amount: {
			cost: 'X',
			variable: 0,
			debuffType1: 'attackDown',
			debuffType2: 'weak',
			discard: true,
		}
	},
	// 幻影の暗殺者
	Ereshkigal: {
		No: 442006,
		name: '<span class="upgrade">エレシュキガル+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/djeeta_Ereshkigal.jpg',
		effect: '次のターン、「アタック」のダメージが2倍になる。',
		amount: {
			cost: 0,
			buff: 1,
			buffType: 'Ereshkigal',
			discard: false,
		}
	},
	// 悪夢
	Cerberus: {
		No: 442007,
		name: '<span class="upgrade">ケルベロス+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectReproductionToNextTurn',
		image: 'images/card/djeeta_Cerberus.jpg',
		effect: '手札のカード1枚を選ぶ、次のターン、そのカードの複製を3枚手札に加える。廃棄。',
		amount: {
			cost: 2,
			buff: 3,
			buffType: 'mirror',
			discard: true,
		}
	},
	// 死体爆破
	Autophagy: {
		No: 442008,
		name: '<span class="upgrade">自壊因子+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDoubleDebuff',
		image: 'images/card/djeeta_Autophagy.jpg',
		effect: `${buffStatus.poison.name}<span class="upgrade">{D1}</span>を与える。対象の敵が死亡した時、その最大HPに等しいダメージをすべての敵に与える。`,
		amount: {
			cost: 2,
			debuff1: 9,
			debuffType1: 'poison',
			debuff2: 1,
			debuffType2: 'autophagy',
			discard: false,
		}
	},
	// 鋼の嵐
	Mirror: {
		No: 442009,
		name: '<span class="upgrade">刃鏡の短剣+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAllTrashAndGetUGCommonCard',
		image: 'images/card/djeeta_Mirror.jpg',
		effect: '手札をすべて捨てる。捨てたカード1枚につき<span class="upgrade">アップグレードした</span>ナイフを1枚手札に加える。',
		amount: {
			cost: 3,
			commonCard: 'Knife',
			discard: false,
		}
	},
	// ******************************パワー******************************//
	// メッタ切り
	Parazonium: {
		No: 443001,
		name: '<span class="upgrade">パラゾニウム+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Parazonium.jpg',
		effect: 'カードをプレイするたび、敵全体に<span class="upgrade">{F}</span>ダメージを与える。',
		amount: {
			cost: 2,
			buff: 2,
			buffType: 'Parazonium',
		}
	},
	// 商売道具
	CaitSea: {
		No: 443002,
		name: '<span class="upgrade">ケット・シー+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_CaitSea.jpg',
		effect: 'ターン開始時に、カードを{F}枚引き、{F}枚捨てる。',
		amount: {
			cost: 0,
			buff: 1,
			buffType: 'caitSea',
		}
	},
	// 死霊化
	NewWarld: {
		No: 443003,
		name: '<span class="upgrade">新世界の盾+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuffAndSelfDebuff',
		image: 'images/card/djeeta_NewWarld.jpg',
		effect: `${buffStatus.damageCut.name}<span class="upgrade">{F}</span>を得る。ターン終了時ごとに${buffStatus.dexterityDown.name}{D}を得る。`,
		amount: {
			cost: 3,
			buff: 3,
			buffType: 'damageCut',
			debuff: 1,
			debuffType: 'slowing',
		}
	},
	// 残像
	Lamentation: {
		No: 443004,
		name: '<span class="upgrade">嘆きの盾+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Lamentation.jpg',
		effect: '<span class="upgrade">天賦。</span>カードを1枚プレイするたび、{F}ブロックを得る。',
		amount: {
			gift: true,
			cost: 1,
			buff: 1,
			buffType: 'lamentation',
		}
	},
	// 猛毒の仕込み
	Lich: {
		No: 443005,
		name: '<span class="upgrade">リッチ+</span>',
		class: cardClass.djeeta,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/djeeta_Lich.jpg',
		effect: `「アタック」でダメージを与えるたび、${buffStatus.poison.name}1を与える。`,
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'lich',
		}
	},
};
/*****************************************************************************************/
/* 無色カードリスト(強化前)
/*****************************************************************************************/
const commonCardList = {
	Knife: {
		No: 511001,
		key: 'Knife',
		name: '投げナイフ',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/common_Knife.jpg',
		effect: '{A}ダメージを与える。廃棄。',
		amount: {
			cost: 0,
			attack: 4,
			originAttack: 4,
			knifeFlag: true,
			discard: true,
		}
	},
	CaveBat: {
		No: 511002,
		key: 'CaveBat',
		name: 'ケイブ・バット',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndRecovery',
		image: 'images/card/common_CaveBat.jpg',
		effect: '{A}ダメージを与える。HPを{R}回復する。',
		amount: {
			cost: 1,
			attack: 7,
			recovery: 2,
			discard: false,
		}
	},
	// ******************************スキル******************************//
	//J.A.X.
	Doping: {
		No: 512001,
		key: 'Doping',
		name: 'ドーピング',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectBuffAndSelfHarm',
		image: 'images/card/common_Doping.jpg',
		effect: `HPを{HP}失う。${buffStatus.attackUp.name}{F}を得る。`,
		amount: {
			cost: 1,
			buff: 2,
			buffType: 'attackUp',
			harm: 3,
			discard: false,
		}
	},
	// 幻姿
	Ghost: {
		No: 512001,
		key: 'Ghost',
		name: 'スピリット',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/common_Ghost.jpg',
		effect: `${buffStatus.damageCut.name}{F}を得る。廃棄。エセリアル。`,
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'damageCut',
			discard: true,
			ethereal: true,
		}
	},
	/********************************************* アンコモン *********************************************/
	// ******************************アタック******************************//
	// スイフトストライク
	Zangetsu: {
		No: 521001,
		key: 'Zangetsu',
		name: '残月',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/common_Zangetsu.jpg',
		effect: '{A}ダメージを与える。',
		amount: {
			cost: 0,
			attack: 7,
			discard: false,
		}
	},
	// マインドブラスト
	Cubism: {
		No: 521002,
		key: 'Cubism',
		name: 'キュービズム',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackByDeckNum',
		image: 'images/card/common_Cubism.jpg',
		effect: '天賦。山札にあるカードの枚数に等しいダメージを与える。',
		amount: {
			gift: true,
			cost: 2,
			discard: false,
		}
	},
	// 剣の一閃
	Meteoric: {
		No: 521003,
		key: 'Meteoric',
		name: 'コンドリュール',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndDraw',
		image: 'images/card/common_Meteoric.jpg',
		effect: '{A}ダメージを与える。カードを{Dr}枚引く。',
		amount: {
			cost: 0,
			attack: 3,
			draw: 1,
			discard: false,
		}
	},
	// 劇的な入場
	Star: {
		No: 521004,
		key: 'Star',
		name: 'ザ・スター',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/common_Star.jpg',
		effect: '天賦。敵全体に{A}ダメージを与える。廃棄。',
		amount: {
			gift: true,
			cost: 0,
			attack: 8,
			discard: true,
		}
	},
	// ******************************スキル******************************//
	// つまずき
	Celeste: {
		No: 522001,
		key: 'Celeste',
		name: 'セレスト',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDebuff',
		image: 'images/card/common_Celeste.jpg',
		effect: `${buffStatus.defenseDown.name}2を与える。`,
		amount: {
			cost: 0,
			debuff: 2,
			debuffType: 'defenseDown',
			discard: false,
		}
	},
	// よろず屋
	WhiteRabbit: {
		No: 522002,
		key: 'WhiteRabbit',
		name: 'ホワイトラビット',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectGetCommonCardRandom',
		image: 'images/card/common_WhiteRabbit.jpg',
		effect: 'ランダムな無色のカードを1枚手札に加える。廃棄。',
		amount: {
			cost: 0,
			count: 1,
			discard: true,
		}
	},
	// 万能薬
	Ointment: {
		No: 522003,
		key: 'Ointment',
		name: 'チスイの軟膏',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/common_Ointment.jpg',
		effect: `${buffStatus.mount.name}{F}を得る。廃棄。`,
		amount: {
			cost: 0,
			buff: 1,
			buffType: 'mount',
			discard: true,
		}
	},
	// 用心
	Luminiera: {
		No: 522004,
		key: 'Luminiera',
		name: 'シュヴァリエ',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectPutCardDeckBottom',
		image: 'images/card/common_Luminiera.jpg',
		effect: '手札のカード1枚を山札の底に置く。プレイするまでそのコストは0。',
		amount: {
			cost: 0,
			discard: false,
		}
	},
	// 包帯
	Bandage: {
		No: 522005,
		key: 'Bandage',
		name: '治療具',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectRecovery',
		image: 'images/card/common_Bandage.jpg',
		effect: 'HPを{R}回復する。廃棄。',
		amount: {
			cost: 0,
			recovery: 4,
			discard: true,
		}
	},
	// 啓発
	Dragonblood: {
		No: 522006,
		key: 'Dragonblood',
		name: '龍血の小瓶',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectCostDownInTurn',
		image: 'images/card/common_Dragonblood.jpg',
		effect: 'このターン、あなたのすべての手札のコストは1になる。',
		amount: {
			cost: 0,
			changeCost: 1,
			discard: false,
		}
	},
	// 技巧
	Judgement: {
		No: 522007,
		key: 'Judgement',
		name: 'ザ・ジャッジメント',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndDraw',
		image: 'images/card/common_Judgement.jpg',
		effect: '{B}ブロックを得る。カードを{Dr}枚引く。',
		amount: {
			cost: 0,
			block: 2,
			draw: 1,
			discard: false,
		}
	},
	// 深呼吸
	Truefeather: {
		No: 522008,
		key: 'Truefeather',
		name: '陵光真羽',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectReconfigureDeckAndDraw',
		image: 'images/card/common_Truefeather.jpg',
		effect: '捨て札のカードを山札に戻す。カードを{Dr}枚引く。',
		amount: {
			cost: 0,
			draw: 1,
			discard: false,
		}
	},
	// 焦燥
	Tiamat: {
		No: 522009,
		key: 'Tiamat',
		name: 'ティアマト',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDraw',
		image: 'images/card/common_Tiamat.jpg',
		effect: '手札にアタックカードが1枚も無い場合、カードを2枚引く。',
		amount: {
			conditions: 'conditionsNoAttack', // 発動条件
			cost: 0,
			draw: 2,
			discard: false,
		}
	},
	// 狂気
	Fireplime: {
		No: 522010,
		key: 'Fireplime',
		name: '火焔羽の化石',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectRandomCardCostDown',
		image: 'images/card/common_Fireplime.jpg',
		effect: '戦闘終了まで、手札のランダムなカード1枚のコストを0にする。廃棄。',
		amount: {
			cost: 1,
			discard: true,
		}
	},
	// 目くらまし
	Moon: {
		No: 522011,
		key: 'Moon',
		name: 'ザ・ムーン',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDebuff',
		image: 'images/card/common_Moon.jpg',
		effect: `${buffStatus.weak.name}{D}を与える。`,
		amount: {
			cost: 0,
			debuff: 3,
			debuffType: 'weak',
			discard: false,
		}
	},
	// 直感
	Sylphid: {
		No: 522013,
		key: 'Sylphid',
		name: 'シルフィードベル',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/common_Sylphid.jpg',
		effect: '{B}ブロックを得る。',
		amount: {
			cost: 0,
			block: 6,
			discard: false,
		}
	},
	// 祓い清め
	BlackRabbit: {
		No: 522014,
		key: 'BlackRabbit',
		name: 'ブラックラビット',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectThreeDiscardCard',
		image: 'images/card/common_BlackRabbit.jpg',
		effect: '手札から3枚まで選び、廃棄する。廃棄。',
		amount: {
			cost: 0,
			discard: true,
		}
	},
	// 闇の足枷
	Death: {
		No: 522015,
		key: 'Death',
		name: 'ザ・デス',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDoubleDebuff',
		image: 'images/card/common_Death.jpg',
		effect: `ターン終了時まで、敵が${buffStatus.attackDown.name}{D1}を与える。廃棄。`,
		amount: {
			cost: 0,
			debuff1: 9,
			debuffType1: 'attackDown',
			debuff2: 9,
			debuffType2: 'invalidAttackDown',
			discard: true,
		}
	},
	// 非常ボタン
	Tower: {
		No: 522016,
		key: 'Tower',
		name: 'ザ・タワー',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndSelfDebuff',
		image: 'images/card/common_Tower.jpg',
		effect: '{B}ブロックを得る。次の2ターンの間、カードからブロックを得ることができない。廃棄。',
		amount: {
			cost: 0,
			block: 30,
			debuff: 2,
			debuffType: 'noBlock',
			discard: true,
		}
	},
	// 発見
	Temperance: {
		No: 522012,
		key: 'Temperance',
		name: 'ザ・テンペランス',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectGetRandomCard',
		image: 'images/card/common_Temperance.jpg',
		effect: '3枚のランダムなカードから1枚選び、手札に加える。このターン、そのコストは0。廃棄。',
		amount: {
			cost: 1,
			discard: true,
		}
	},
	/********************************************* レア *********************************************/
	// 強欲の手
	Charm: {
		No: 531001,
		key: 'Charm',
		name: 'くるりん祈願の金箱お守り',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttackAndPayment',
		image: 'images/card/common_Charm.jpg',
		effect: `{A}ダメージを与える。この攻撃で${buffStatus.minion.name}以外の敵を倒すと、20ゴールドを得る。`,
		amount: {
			cost: 2,
			attack: 20,
			money: 20,
			discard: false,
		}
	},
	// ******************************スキル******************************//
	// シークレットウェポン
	Bright: {
		No: 532001,
		key: 'Bright',
		name: '白き魂',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAttackToHandInDeck',
		image: 'images/card/common_BrightSpirits.jpg',
		effect: '山札から「アタック」を1枚選び、手札に加える。廃棄。',
		amount: {
			conditions: 'conditionsAttackInDeck', // 発動条件
			cost: 0,
			discard: true,
		}
	},
	// シークレットテクニック
	Murky: {
		No: 532002,
		key: 'Murky',
		name: '黒き魂',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectSkillToHandInDeck',
		image: 'images/card/common_MurkySpirits.jpg',
		effect: '山札から「スキル」を1枚選び、手札に加える。廃棄。',
		amount: {
			conditions: 'conditionsSkillInDeck', // 発動条件
			cost: 0,
			discard: true,
		}
	},
	// 羽化
	Longxin: {
		No: 532003,
		key: 'Longxin',
		name: '無主の龍心',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAddRandomCardAndChangeCost',
		image: 'images/card/common_MasterlessLongxin.jpg',
		effect: 'ランダムな「アタック」を{C}枚山札に加える。この戦闘中それらのコストは0。廃棄',
		amount: {
			cost: 2,
			count: 3,
			type: type.attack,
			discard: true,
		}
	},
	// サナギ
	Yupei: {
		No: 532004,
		key: 'Yupei',
		name: '無主の玲瓏佩',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAddRandomCardAndChangeCost',
		image: 'images/card/common_MasterlessYupei.jpg',
		effect: 'ランダムな「スキル」を{C}枚山札に加える。この戦闘中それらのコストは0。廃棄',
		amount: {
			cost: 2,
			count: 3,
			type: type.skill,
			discard: true,
		}
	},
	// 予測
	Bangle: {
		No: 532005,
		key: 'Bangle',
		name: '預言者の腕輪',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDrawAndUnshiftDeck',
		image: 'images/card/common_Bangle.jpg',
		effect: 'カードを{Dr}枚引く。手札のカード1枚を山札の1番上に置く。廃棄。',
		amount: {
			cost: 0,
			draw: 2,
			discard: true,
		}
	},
	// 変異
	ImmaculateSoul: {
		No: 532006,
		key: 'ImmaculateSoul',
		name: '純然たる魂魄',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAddRandomCommonCard',
		image: 'images/card/common_ImmaculateSoul.jpg',
		effect: 'ランダムな無色のカードをX枚手札に加える。このターンそれらのカードのコストは0。廃棄。',
		amount: {
			cost: 'X',
			variable: 0,
			discard: true,
		}
	},
	// 戦略家
	NibelungGlas: {
		No: 532007,
		key: 'NibelungGlas',
		name: 'ニーベルングラス',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDraw',
		image: 'images/card/common_NibelungGlas.jpg',
		effect: 'カードを{Dr}枚引く。廃棄。',
		amount: {
			cost: 0,
			draw: 3,
			discard: true,
		}
	},
	// 暴力
	BahamutClaw: {
		No: 532008,
		key: 'BahamutClaw',
		name: 'バハムートの鉤爪',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectRandomAttackToHandInDeck',
		image: 'images/card/common_BahamutClaw.jpg',
		effect: '山札から{C}枚のランダムな「アタック」を手札に加える。廃棄。',
		amount: {
			cost: 0,
			count: 3,
			discard: true,
		}
	},
	// 爆弾
	PumpkinBomb: {
		No: 532009,
		key: 'PumpkinBomb',
		name: '爆弾カボチャ',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/common_PumpkinBomb.jpg',
		effect: '3ターン後、すべての敵に40ダメージを与える。',
		amount: {
			cost: 2,
			buff: 3,
			buffType: 'bomb40',
			discard: true,
		}
	},
	// 神格化
	Mantle: {
		No: 532010,
		key: 'Mantle',
		name: '雄偉者たちの羽織物',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAllCardsUpgrade',
		image: 'images/card/common_Mantle.jpg',
		effect: '戦闘終了まですべてのカードをアップグレードする。廃棄。',
		amount: {
			cost: 2,
			discard: true,
		}
	},
	// ******************************パワー******************************//
	// 加虐性
	Extinction: {
		No: 533001,
		key: 'Extinction',
		name: '滅尽の残気',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/common_ExtinctionVestige.jpg',
		effect: '敵1体にデバフを与えるたび、その敵に{F}ダメージを与える。',
		amount: {
			cost: 0,
			buff: 5,
			buffType: 'extinction',
		}
	},
	// 威風堂々
	CosmicSword: {
		No: 533002,
		key: 'CosmicSword',
		name: 'ソード・オブ・コスモス',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/common_CosmicSword.jpg',
		effect: '1回のターンで5枚のカードをプレイするたび、すべての敵に{F}ダメージを与える。',
		amount: {
			cost: 0,
			buff: 10,
			buffType: 'cosmic',
		}
	},
	// 磁性
	Reflection: {
		No: 533003,
		key: 'Reflection',
		name: 'リフレクトオブザムーン',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/common_Reflection.jpg',
		effect: 'ターン開始時に、ランダムな無色のカードを{F}枚手札に加える。',
		amount: {
			cost: 2,
			buff: 1,
			buffType: 'moon',
		}
	},
	// 騒乱
	Deathcannon: {
		No: 533004,
		key: 'Deathcannon',
		name: '禁栄の絶砲',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/common_Deathcannon.jpg',
		effect: 'ターン開始時、山札の一番上のカードをプレイする。',
		amount: {
			cost: 2,
			buff: 1,
			buffType: 'deathcannon',
		}
	},
};
/********************************************************************************************************/
/* 無色カードリスト(強化後)
/********************************************************************************************************/
const commonEnhancedCardList = {
	RitualDagger: {
		No: 611999,
		name: '<span class="upgrade">儀式の短剣+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectRoomDagger',
		image: 'images/card/gran_Wide.jpg',
		effect: '{A}ダメージ。ミニオン以外を倒すと永続的に威力＋5。廃棄。',
		amount: {cost: 1, attack: 15, growth: 5, discard: true},
	},
	Knife: {
		No: 611001,
		name: '<span class="upgrade">投げナイフ+</span>',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/common_Knife.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。廃棄。',
		amount: {
			cost: 0,
			attack: 6,
			originAttack: 6,
			knifeFlag: true,
			discard: true,
		}
	},
	CaveBat: {
		No: 611002,
		key: 'CaveBat',
		name: '<span class="upgrade">ケイブ・バット+</span>',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAttackAndRecovery',
		image: 'images/card/common_CaveBat.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。HPを<span class="upgrade">{R}</span>回復する。',
		amount: {
			cost: 1,
			attack: 8,
			recovery: 3,
			discard: false,
		}
	},
	// ******************************スキル******************************//
	//J.A.X.
	Doping: {
		No: 612001,
		key: 'Doping',
		name: '<span class="upgrade">ドーピング+</span>',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectBuffAndSelfHarm',
		image: 'images/card/common_Doping.jpg',
		effect: `HPを{HP}失う。${buffStatus.attackUp.name}<span class="upgrade">{F}</span>を得る。`,
		amount: {
			cost: 1,
			buff: 3,
			buffType: 'attackUp',
			harm: 3,
			discard: false,
		}
	},
	// 幻姿
	Ghost: {
		No: 612001,
		key: 'Ghost',
		name: '<span class="upgrade">スピリット+</span>',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/common_Ghost.jpg',
		effect: `${buffStatus.damageCut.name}{F}を得る。廃棄。`,
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'damageCut',
			discard: true,
		}
	},
	/********************************************* アンコモン *********************************************/
	// ******************************アタック******************************//
	// スイフトストライク
	Zangetsu: {
		No: 621001,
		key: 'Zangetsu',
		name: '<span class="upgrade">残月+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttack',
		image: 'images/card/common_Zangetsu.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。',
		amount: {
			cost: 0,
			attack: 10,
			discard: false,
		}
	},
	// マインドブラスト
	Cubism: {
		No: 621002,
		key: 'Cubism',
		name: '<span class="upgrade">キュービズム+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackByDeckNum',
		image: 'images/card/common_Cubism.jpg',
		effect: '天賦。山札にあるカードの枚数に等しいダメージを与える。',
		amount: {
			gift: true,
			cost: 1,
			discard: false,
		}
	},
	// 剣の一閃
	Meteoric: {
		No: 621003,
		key: 'Meteoric',
		name: '<span class="upgrade">コンドリュール+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAttackAndDraw',
		image: 'images/card/common_Meteoric.jpg',
		effect: '<span class="upgrade">{A}</span>ダメージを与える。カードを{Dr}枚引く。',
		amount: {
			cost: 0,
			attack: 6,
			draw: 1,
			discard: false,
		}
	},
	// 劇的な入場
	Star: {
		No: 621004,
		key: 'Star',
		name: '<span class="upgrade">ザ・スター+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/common_Star.jpg',
		effect: '天賦。敵全体に<span class="upgrade">{A}</span>ダメージを与える。廃棄。',
		amount: {
			gift: true,
			cost: 0,
			attack: 12,
			discard: true,
		}
	},
	// ******************************スキル******************************//
	// つまずき
	Celeste: {
		No: 622001,
		key: 'Celeste',
		name: '<span class="upgrade">セレスト+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAllDebuff',
		image: 'images/card/common_Celeste.jpg',
		effect: `<span class="upgrade">すべての敵に</span>${buffStatus.defenseDown.name}2を与える。`,
		amount: {
			cost: 0,
			debuff: 2,
			debuffType: 'defenseDown',
			discard: false,
		}
	},
	// よろず屋
	WhiteRabbit: {
		No: 622002,
		key: 'WhiteRabbit',
		name: '<span class="upgrade">ホワイトラビット+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectGetCommonCardRandom',
		image: 'images/card/common_WhiteRabbit.jpg',
		effect: 'ランダムな無色のカードを<span class="upgrade">2</span>枚手札に加える。廃棄。',
		amount: {
			cost: 0,
			count: 2,
			discard: true,
		}
	},
	// 万能薬
	Ointment: {
		No: 622003,
		key: 'Ointment',
		name: '<span class="upgrade">チスイの軟膏+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/common_Ointment.jpg',
		effect: `${buffStatus.mount.name}<span class="upgrade">{F}</span>を得る。廃棄。`,
		amount: {
			cost: 0,
			buff: 2,
			buffType: 'mount',
			discard: true,
		}
	},
	// 用心
	Luminiera: {
		No: 622004,
		key: 'Luminiera',
		name: '<span class="upgrade">シュヴァリエ+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectSelectCardDeckBottom',
		image: 'images/card/common_Luminiera.jpg',
		effect: '手札のカードを<span class="upgrade">好きな枚数</span>山札の底に置く。プレイするまでそのコストは0。',
		amount: {
			cost: 0,
			discard: false,
		}
	},
	// 包帯
	Bandage: {
		No: 622005,
		key: 'Bandage',
		name: '<span class="upgrade">治療具+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectRecovery',
		image: 'images/card/common_Bandage.jpg',
		effect: 'HPを<span class="upgrade">{R}</span>回復する。廃棄。',
		amount: {
			cost: 0,
			recovery: 6,
			discard: true,
		}
	},
	// 啓発
	Dragonblood: {
		No: 622006,
		key: 'Dragonblood',
		name: '<span class="upgrade">龍血の小瓶+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectCostDown',
		image: 'images/card/common_Dragonblood.jpg',
		effect: '<span class="upgrade">戦闘終了まで</span>、あなたのすべての手札のコストは1になる。',
		amount: {
			cost: 0,
			changeCost: 1,
			discard: false,
		}
	},
	// 技巧
	Judgement: {
		No: 622007,
		key: 'Judgement',
		name: '<span class="upgrade">ザ・ジャッジメント+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndDraw',
		image: 'images/card/common_Judgement.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。カードを{Dr}枚引く。',
		amount: {
			cost: 0,
			block: 4,
			draw: 1,
			discard: false,
		}
	},
	// 深呼吸
	Truefeather: {
		No: 622008,
		key: 'Truefeather',
		name: '<span class="upgrade">陵光真羽+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectReconfigureDeckAndDraw',
		image: 'images/card/common_Truefeather.jpg',
		effect: '捨て札のカードを山札に戻す。カードを<span class="upgrade">{Dr}</span>枚引く。',
		amount: {
			cost: 0,
			draw: 2,
			discard: false,
		}
	},
	// 焦燥
	Tiamat: {
		No: 622009,
		key: 'Tiamat',
		name: '<span class="upgrade">ティアマト+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDraw',
		image: 'images/card/common_Tiamat.jpg',
		effect: '手札にアタックカードが1枚も無い場合、カードを<span class="upgrade">{Dr}</span>枚引く。',
		amount: {
			conditions: 'conditionsNoAttack', // 発動条件
			cost: 0,
			draw: 3,
			discard: false,
		}
	},
	// 狂気
	Fireplime: {
		No: 622010,
		key: 'Fireplime',
		name: '<span class="upgrade">火焔羽の化石+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectRandomCardCostDown',
		image: 'images/card/common_Fireplime.jpg',
		effect: '戦闘終了まで、手札のランダムなカード1枚のコストを0にする。廃棄。',
		amount: {
			cost: 0,
			discard: true,
		}
	},
	// 目くらまし
	Moon: {
		No: 622011,
		key: 'Moon',
		name: '<span class="upgrade">ザ・ムーン+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectAllDebuff',
		image: 'images/card/common_Moon.jpg',
		effect: `<span class="upgrade">すべての敵に</span>${buffStatus.weak.name}{D}を与える。`,
		amount: {
			cost: 0,
			debuff: 3,
			debuffType: 'weak',
			discard: false,
		}
	},
	// 直感
	Sylphid: {
		No: 622013,
		key: 'Sylphid',
		name: '<span class="upgrade">シルフィードベル+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefense',
		image: 'images/card/common_Sylphid.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。',
		amount: {
			cost: 0,
			block: 9,
			discard: false,
		}
	},
	// 祓い清め
	BlackRabbit: {
		No: 622014,
		key: 'BlackRabbit',
		name: '<span class="upgrade">ブラックラビット+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectFiveDiscardCard',
		image: 'images/card/common_BlackRabbit.jpg',
		effect: '手札から<span class="upgrade">5</span>枚まで選び、廃棄する。廃棄。',
		amount: {
			cost: 0,
			discard: true,
		}
	},
	// 闇の足枷
	Death: {
		No: 622015,
		key: 'Death',
		name: '<span class="upgrade">ザ・デス+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDoubleDebuff',
		image: 'images/card/common_Death.jpg',
		effect: `ターン終了時まで、敵が${buffStatus.attackDown.name}<span class="upgrade">{D1}</span>を与える。廃棄。`,
		amount: {
			cost: 0,
			debuff1: 15,
			debuffType1: 'attackDown',
			debuff2: 15,
			debuffType2: 'invalidAttackDown',
			discard: true,
		}
	},
	// 非常ボタン
	Tower: {
		No: 622016,
		key: 'Tower',
		name: '<span class="upgrade">ザ・タワー+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectDefenseAndSelfDebuff',
		image: 'images/card/common_Tower.jpg',
		effect: '<span class="upgrade">{B}</span>ブロックを得る。次の2ターンの間、カードからブロックを得ることができない。廃棄。',
		amount: {
			cost: 0,
			block: 40,
			debuff: 2,
			debuffType: 'noBlock',
			discard: true,
		}
	},
	// 発見
	Temperance: {
		No: 622012,
		key: 'Temperance',
		name: '<span class="upgrade">ザ・テンペランス+</span>',
		class: cardClass.common,
		rarity: rarity.uncommon,
		type: type.skill,
		func: 'effectGetRandomCard',
		image: 'images/card/common_Temperance.jpg',
		effect: '3枚のランダムなカードから1枚選び、手札に加える。このターン、そのコストは0。',
		amount: {
			cost: 1,
			discard: false,
		}
	},
	/********************************************* レア *********************************************/
	// 強欲の手
	Charm: {
		No: 631001,
		key: 'Charm',
		name: '<span class="upgrade">くるりん祈願の金箱お守り+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.attack,
		func: 'effectAttackAndPayment',
		image: 'images/card/common_Charm.jpg',
		effect: `<span class="upgrade">{A}</span>ダメージを与える。この攻撃で${buffStatus.minion.name}以外の敵を倒すと、<span class="upgrade">25</span>ゴールドを得る。`,
		amount: {
			cost: 2,
			attack: 25,
			money: 25,
			discard: false,
		}
	},
	// ******************************スキル******************************//
	// シークレットウェポン
	Bright: {
		No: 632001,
		key: 'Bright',
		name: '<span class="upgrade">白き魂+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAttackToHandInDeck',
		image: 'images/card/common_BrightSpirits.jpg',
		effect: '山札から「アタック」を1枚選び、手札に加える。',
		amount: {
			conditions: 'conditionsAttackInDeck', // 発動条件
			cost: 0,
			discard: false,
		}
	},
	// シークレットテクニック
	Murky: {
		No: 632002,
		key: 'Murky',
		name: '<span class="upgrade">黒き魂+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectSkillToHandInDeck',
		image: 'images/card/common_MurkySpirits.jpg',
		effect: '山札から「スキル」を1枚選び、手札に加える。',
		amount: {
			conditions: 'conditionsSkillInDeck', // 発動条件
			cost: 0,
			discard: false,
		}
	},
	// 羽化
	Longxin: {
		No: 632003,
		key: 'Longxin',
		name: '<span class="upgrade">無主の龍心+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAddRandomCardAndChangeCost',
		image: 'images/card/common_MasterlessLongxin.jpg',
		effect: 'ランダムな「アタック」を<span class="upgrade">{C}</span>枚山札に加える。この戦闘中それらのコストは0。廃棄',
		amount: {
			cost: 2,
			count: 5,
			type: type.attack,
			discard: true,
		}
	},
	// サナギ
	Yupei: {
		No: 632004,
		key: 'Yupei',
		name: '<span class="upgrade">無主の玲瓏佩+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAddRandomCardAndChangeCost',
		image: 'images/card/common_MasterlessYupei.jpg',
		effect: 'ランダムな「スキル」を<span class="upgrade">{C}</span>枚山札に加える。この戦闘中それらのコストは0。廃棄',
		amount: {
			cost: 2,
			count: 5,
			type: type.skill,
			discard: true,
		}
	},
	// 予測
	Bangle: {
		No: 632005,
		key: 'Bangle',
		name: '<span class="upgrade">預言者の腕輪+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDrawAndUnshiftDeck',
		image: 'images/card/common_Bangle.jpg',
		effect: 'カードを{Dr}枚引く。手札のカード1枚を山札の1番上に置く。',
		amount: {
			cost: 0,
			draw: 2,
			discard: false,
		}
	},
	// 変異
	ImmaculateSoul: {
		No: 632006,
		key: 'ImmaculateSoul',
		name: '<span class="upgrade">純然たる魂魄+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAddRandomCommonEnhanceCard',
		image: 'images/card/common_ImmaculateSoul.jpg',
		effect: 'ランダムな<span class="upgrade">アップグレードした</span>無色のカードをX枚手札に加える。このターンそれらのカードのコストは0。廃棄。',
		amount: {
			cost: 'X',
			variable: 0,
			discard: true,
		}
	},
	// 戦略家
	NibelungGlas: {
		No: 632007,
		key: 'NibelungGlas',
		name: '<span class="upgrade">ニーベルングラス+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectDraw',
		image: 'images/card/common_NibelungGlas.jpg',
		effect: 'カードを<span class="upgrade">{Dr}</span>枚引く。廃棄。',
		amount: {
			cost: 0,
			draw: 4,
			discard: true,
		}
	},
	// 暴力
	BahamutClaw: {
		No: 632008,
		key: 'BahamutClaw',
		name: '<span class="upgrade">バハムートの鉤爪+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectRandomAttackToHandInDeck',
		image: 'images/card/common_BahamutClaw.jpg',
		effect: '山札から<span class="upgrade">{C}</span>枚のランダムな「アタック」を手札に加える。廃棄。',
		amount: {
			cost: 0,
			count: 4,
			discard: true,
		}
	},
	// 爆弾
	PumpkinBomb: {
		No: 632009,
		key: 'PumpkinBomb',
		name: '<span class="upgrade">爆弾カボチャ+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectBuff',
		image: 'images/card/common_PumpkinBomb.jpg',
		effect: '3ターン後、すべての敵に<span class="upgrade">50</span>ダメージを与える。',
		amount: {
			cost: 2,
			buff: 3,
			buffType: 'bomb50',
			discard: true,
		}
	},
	// 神格化
	Mantle: {
		No: 632010,
		key: 'Mantle',
		name: '<span class="upgrade">雄偉者たちの羽織物+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.skill,
		func: 'effectAllCardsUpgrade',
		image: 'images/card/common_Mantle.jpg',
		effect: '戦闘終了まですべてのカードをアップグレードする。廃棄。',
		amount: {
			cost: 1,
			discard: true,
		}
	},
	// ******************************パワー******************************//
	// 加虐性
	Extinction: {
		No: 633001,
		key: 'Extinction',
		name: '<span class="upgrade">滅尽の残気+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/common_ExtinctionVestige.jpg',
		effect: '敵1体にデバフを与えるたび、その敵に<span class="upgrade">{F}</span>ダメージを与える。',
		amount: {
			cost: 0,
			buff: 7,
			buffType: 'extinction',
		}
	},
	// 威風堂々
	CosmicSword: {
		No: 633002,
		key: 'CosmicSword',
		name: '<span class="upgrade">ソード・オブ・コスモス+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/common_CosmicSword.jpg',
		effect: '1回のターンで5枚のカードをプレイするたび、すべての敵に<span class="upgrade">{F}</span>ダメージを与える。',
		amount: {
			cost: 0,
			buff: 14,
			buffType: 'cosmic',
		}
	},
	// 磁性
	Reflection: {
		No: 633003,
		key: 'Reflection',
		name: '<span class="upgrade">リフレクトオブザムーン+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/common_Reflection.jpg',
		effect: 'ターン開始時に、ランダムな無色のカードを{F}枚手札に加える。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'moon',
		}
	},
	// 騒乱
	Deathcannon: {
		No: 633004,
		key: 'Deathcannon',
		name: '<span class="upgrade">禁栄の絶砲+</span>',
		class: cardClass.common,
		rarity: rarity.rare,
		type: type.power,
		func: 'effectBuff',
		image: 'images/card/common_Deathcannon.jpg',
		effect: 'ターン開始時、山札の一番上のカードをプレイする。',
		amount: {
			cost: 1,
			buff: 1,
			buffType: 'deathcannon',
		}
	},
};

// イベント専用。通常の無色カード報酬には含めない。
const roomDagger = {
	No: 511999,
	key: 'RitualDagger',
	name: '儀式の短剣',
	class: cardClass.common,
	rarity: rarity.rare,
	type: type.attack,
	func: 'effectRoomDagger',
	image: 'images/card/gran_Wide.jpg',
	effect: '{A}ダメージ。ミニオン以外を倒すと永続的に威力＋3。廃棄。',
	amount: {cost: 1, attack: 15, growth: 3, discard: true},
};

/********************************************************************************************************/
/* 呪いカードリスト
/********************************************************************************************************/
const curseCardList = {
	Injury: {
		No: 814003,
		name: '怪我',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true},
	},
	Writhe: {
		No: 814004,
		name: '苦悩',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。天賦。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true, gift: true},
	},
	Doubt: {
		No: 814005,
		name: '疑念',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。ターン終了時、手札にあると${buffStatus.weak.name}1を受ける。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true},
	},
	Shame: {
		No: 814006,
		name: '羞恥',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。ターン終了時、手札にあると${buffStatus.frail.name}1を受ける。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true},
	},
	Regret: {
		No: 814007,
		name: '後悔',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。ターン終了時、手札にあると手札枚数分のHPを失う。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true},
	},
	Decay: {
		No: 814008,
		name: '腐敗',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。ターン終了時、手札にあると2ダメージ。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true},
	},
	Pain: {
		No: 814009,
		name: '痛み',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。手札にある間、カードを使うたびHPを1失う。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true},
	},
	Normality: {
		No: 814010,
		name: '凡庸',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。手札にある間、1ターンに3枚までしかプレイできない。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true},
	},
	Necro: {
		No: 814011,
		name: 'ネクロノミカース',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: `使用不可。削除不可。廃棄すると手札に戻る。`,
		amount: {conditions: 'conditionsCurse', cost: 0, discard: true},
	},
	Parasite: {
		No: 814002,
		name: '寄生',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		// 専用画像が決まるまで福音の黒翼の画像を使用する。
		image: 'images/card/curse_Wings.jpg',
		effect: '使用不可。所有デッキから削除したとき、最大HPを3失う。',
		amount: {
			conditions: 'conditionsCurse',
			cost: 0,
			discard: true,
			removeMaxHP: 3,
		}
	},
	Wings: {
		No: 814001,
		name: '福音の黒翼',
		class: cardClass.curse,
		rarity: rarity.common,
		type: type.curse,
		func: 'effectPlayCurse',
		image: 'images/card/curse_Wings.jpg',
		effect: '使用不可。デッキから削除できない。',
		amount: {
			conditions: 'conditionsCurse',
			cost: 0,
			discard: true,
		}
	},
};
/********************************************************************************************************/
/* 状態異常カードリスト
/********************************************************************************************************/
const abnormalCardList = {
	Mucus: {
		No: 914001,
		name: '粘液',
		class: cardClass.abnormal,
		rarity: rarity.common,
		type: type.abnormal,
		func: '',
		image: 'images/card/abnormal_Mucus.jpg',
		effect: '廃棄。',
		amount: {
			cost: 1,
			discard: true,
		}
	},
	Injury: {
		No: 914001,
		name: '負傷',
		class: cardClass.abnormal,
		rarity: rarity.common,
		type: type.abnormal,
		func: '',
		image: 'images/card/abnormal_Injury.jpg',
		effect: '使用不可。',
		amount: {
			conditions: 'conditionsAbnormal',
			cost: 0,
			discard: true,
		}
	},
	Curse: {
		No: 914003,
		name: '呪いの紋章',
		class: cardClass.abnormal,
		cost: 99,
		rarity: rarity.common,
		type: type.abnormal,
		func: '',
		image: 'images/card/abnormal_Curse.jpg',
		effect: '使用不可。このカードを引いたとき、エナジーを1失う。エセリアル。',
		amount: {
			conditions: 'conditionsAbnormal',
			cost: 0,
			discard: true,
		}
	},
	Burn: {
		No: 914004,
		name: '火傷',
		class: cardClass.abnormal,
		rarity: rarity.common,
		type: type.abnormal,
		func: '',
		image: 'images/card/abnormal_Burn.jpg',
		effect: '使用不可。ターン終了時に2ダメージを受ける。',
		amount: {
			burnDamage: 2,
			conditions: 'conditionsAbnormal',
			cost: 0,
			discard: true,
		}
	},
	BurnPlus: {
		No: 914006,
		name: '<span class="upgrade">火傷＋</span>',
		class: cardClass.abnormal,
		rarity: rarity.common,
		type: type.abnormal,
		func: '',
		image: 'images/card/abnormal_Burn.jpg',
		effect: '使用不可。ターン終了時に4ダメージを受ける。',
		amount: {
			conditions: 'conditionsAbnormal',
			cost: 0,
			discard: true,
			burnDamage: 4,
		}
	},
	Void: {
		No: 914007,
		name: '空虚',
		class: cardClass.abnormal,
		rarity: rarity.common,
		type: type.abnormal,
		func: '',
		image: 'images/card/abnormal_Dizziness.jpg',
		effect: '使用不可。引いたとき、エナジーを1失う。エセリアル。',
		amount: {
			conditions: 'conditionsAbnormal',
			cost: 0,
			discard: true,
			ethereal: true,
			drawFanc: 'drawVoid',
		},
	},
	Dizziness: {
		No: 914005,
		name: 'めまい',
		class: cardClass.abnormal,
		rarity: rarity.common,
		type: type.abnormal,
		func: '',
		image: 'images/card/abnormal_Dizziness.jpg',
		effect: '使用不可。エセリアル。',
		amount: {
			conditions: 'conditionsAbnormal',
			cost: 0,
			discard: true,
			ethereal: true,
		}
	},
};

const testCardList = {
	testAttack: {
		No: 999999,
		name: 'テスト用一撃カード',
		class: cardClass.common,
		rarity: rarity.common,
		type: type.attack,
		func: 'effectAllAttack',
		image: 'images/card/common_Knife.jpg',
		effect: '天賦。敵全体に{A}ダメージを与える。廃棄。',
		amount: {
			gift: true,
			cost: 0,
			attack: 999,
			discard: true,
		}
	},
};
/*******************************************************/
/* 専用カードの抽選比率と価格帯
/*******************************************************/
const exclusiveLineupInfo = {
	common: {weight: 54, info: {rarity: rarity.common, minPrice: 48, maxPrice: 53}},
	uncommon: {weight: 37, info: {rarity: rarity.uncommon, minPrice: 71, maxPrice: 79}},
	rare: {weight: 9, info: {rarity: rarity.rare, minPrice: 143, maxPrice: 158}},
};
/*******************************************************/
/* 専用カードの販売枠
/*******************************************************/
const lineupType = [type.attack, type.attack, type.skill, type.skill, type.power];
/*******************************************************/
/* 共通カードの販売枠と価格帯
/*******************************************************/
const commonLineupInfo = [
	{rarity: rarity.uncommon, minPrice: 82, maxPrice: 90},
	{rarity: rarity.rare, minPrice: 164, maxPrice: 182},
];

/*******************************************************/
/* addCardToOriginalDeck：カードをオリジナルデッキに入れる
/*******************************************************/
function addCardToOriginalDeck(card, count = 1){
	let getCard = card;

	for(let i = 0; i < count; i++){
		// アーティファクトの効果
		// デッキにカードを追加するたび、9ゴールドを得る。
		const insertDeckMoney = ownedArtifact('insertDeckMoney');
		if(insertDeckMoney){
			getMoney(insertDeckMoney.amount.money);
		}
		// カードを獲得するたび、それをアップグレードする。
		const attackUpgrade = ownedArtifact('attackUpgrade');
		const skillUpgrade = ownedArtifact('skillUpgrade');
		const powerUpgrade = ownedArtifact('powerUpgrade');
		if((attackUpgrade && getCard.type === type.attack) ||
			(skillUpgrade && getCard.type === type.skill) ||
			(powerUpgrade && getCard.type === type.power)){
			if('key' in getCard && getCard.key !== undefined){
				if(getCard.class === cardClass.gran){
					getCard = granEnhancedCardList[card.key];
				} else if(getCard.class === cardClass.djeeta){
					getCard = djeetaEnhancedCardList[card.key];
				} else if(getCard.class === cardClass.common){
					getCard = commonEnhancedCardList[card.key];
				}
			}
		}
		const originalCard = deepCopyCard(getCard);
		if(originalCard.func === 'effectRoomDagger'){
			originalCard.amount.ritualId = Date.now() + '-' + Math.random();
			originalCard.amount.attack = card.amount.attack;
		}
		pushOriginalDeck(originalCard);
	}
	updateMoneyDom();
	return true;
}

/*******************************************************/
/* setupDeck：選択キャラクターの初期デッキを用意するか保存済みのデッキを復元する
/*******************************************************/
function setupDeck(){
	const continued = getLocalStorage(keyContinueFlag);
	const selectChara = getLocalStorage(keySelectChara);
	const lastDeck = getLocalStorage(keyContinueDeck);
	const lastOriginalDeck = getLocalStorage(keyContinueOriginalDeck);
	if(lastDeck !== null && continued === continueFlag.inGame){
		myDeck = lastDeck;
	}
	if(lastOriginalDeck && continued){
		// 続きからの場合
		myOriginalDeck = lastOriginalDeck;
	} else {
		// プレイヤーに初期デッキとなるカードを配る
		if(selectChara === selectCharacter.gran.name){
			addCardToOriginalDeck(granCardList.Wide, 5);
			addCardToOriginalDeck(granCardList.Defense, 4);
			addCardToOriginalDeck(granCardList.PowerSwing, 1);
			//テスト用カード
			addCardToOriginalDeck(testCardList.testAttack, 1);

		} else if(selectChara === selectCharacter.djeeta.name){
			addCardToOriginalDeck(djeetaCardList.Wide, 5);
			addCardToOriginalDeck(djeetaCardList.Assassin, 1);
			addCardToOriginalDeck(djeetaCardList.Defense, 5);
			addCardToOriginalDeck(djeetaCardList.Pulverizer, 1);
			//テスト用カード
			addCardToOriginalDeck(testCardList.testAttack, 1);
		}
		setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
	}
	setupOriginalDeckBtnDom();
}

/*************************************************************************************/
/* カード報酬抽選
/*************************************************************************************/
/*******************************************************/
/* decideCardReward：カード報酬決定関数
/*******************************************************/
function decideCardReward(lotteryLevel){
	const cardReward = {
		normal: {
			common: {weight: 60, rarity: rarity.common},
			uncommon: {weight: 37, rarity: rarity.uncommon},
			rare: {weight: 3, rarity: rarity.rare},
		},
		special: {
			common: {weight: 50, rarity: rarity.common},
			uncommon: {weight: 40, rarity: rarity.uncommon},
			rare: {weight: 10, rarity: rarity.rare},
		},
		boss: {
			common: {weight: 0, rarity: rarity.common},
			uncommon: {weight: 0, rarity: rarity.uncommon},
			rare: {weight: 100, rarity: rarity.rare},
		},
	};
	const mt = new MersenneTwister();
	const selectChara = getLocalStorage(keySelectChara);
	const selectCards = [];
	let level = {};
	let selectRarity = {};
	let selectCardList = [];
	switch(lotteryLevel){
		case stageLevel.test:
			level = cardReward.normal;
			break;
		case stageLevel.normal:
			level = cardReward.normal;
			break;
		case stageLevel.special:
			level = cardReward.special;
			break;
		case stageLevel.boss:
			level = cardReward.boss;
			break;
		default:
			break;
	}
	if(ownedArtifact('roomGift') && level.rare){
		level.rare.weight *= 3;
	}
	const totalWeight = Object.values(level).reduce((sum, item) => sum + item.weight, 0);

	const prism = ownedArtifact('prism');
	if(prism){
		selectCardList = [].concat(
			Object.values(granCardList),
			Object.values(djeetaCardList),
			Object.values(commonCardList)
		);
	} else {
		if(selectChara === selectCharacter.gran.name){
			selectCardList = deepCopyCardList(Object.values(granCardList));
		} else if(selectChara === selectCharacter.djeeta.name){
			selectCardList = deepCopyCardList(Object.values(djeetaCardList));
		} else {
			alert('キャラが選択されていません。');
			window.location.href = 'index.html';
		}
	}

	let index = 0;
	let choiceCardsNum = 3;
	const fourChoice = ownedArtifact('fourChoice');
	if(fourChoice){
		choiceCardsNum += 1;
	}
	const energyChooseOne = ownedArtifact('energyChooseOne');
	if(energyChooseOne){
		choiceCardsNum -= 2;
	}
	while(index < choiceCardsNum){
		// レアリティ抽選
		let random = Math.floor(Math.random() * totalWeight);
		for(const rarity of Object.values(level)){
			if(random < rarity.weight){
				selectRarity = rarity;
				break;
			}
			random -= rarity.weight;
		}
		const selectCard = shuffleArray(
			selectCardList
				.filter((card) => card.rarity === selectRarity.rarity)
				.filter((artifact) => {
					return !myArtifacts.find((myArtifact) => myArtifact.name === artifact.name);;
				})).shift();
		if(!selectCards.find((card) => card.name === selectCard.name)){
			selectCards.push(selectCard);
			index++;
		}
	}
	return {type: rewardType.card, getFlag: true, amount: selectCards};
}

/*************************************************************************************/
/* カードショップ抽選
/*************************************************************************************/
/*******************************************************/
/* decideShopExclusiveCardLineup：ショップのキャラクター専用カードと価格を抽選する
/*******************************************************/
function decideShopExclusiveCardLineup(){
	const selectChara = getLocalStorage(keySelectChara);
	const selectCards = [];
	let selectCardList = [];
	const totalWeight = Object.values(exclusiveLineupInfo).reduce((sum, item) => sum + item.weight, 0);
	let index = 0;
	let selectRarityInfo = {};
	// 専用カードのラインナップ
	if(selectChara === selectCharacter.gran.name){
		selectCardList = deepCopyCardList(Object.values(granCardList));
	} else if(selectChara === selectCharacter.djeeta.name){
		selectCardList = deepCopyCardList(Object.values(djeetaCardList));
	} else {
		alert('キャラが選択されていません。');
		window.location.href = 'index.html';
	}
	while(index < 5){
		// レアリティ抽選
		let random = Math.floor(Math.random() * totalWeight);
		for(const rarity of Object.values(exclusiveLineupInfo)){
			if(random < rarity.weight){
				selectRarityInfo = rarity.info;
				break;
			}
			random -= rarity.weight;
		}
		const randomPrice = Math.floor(
			Math.random() *
			(selectRarityInfo.maxPrice - selectRarityInfo.minPrice) + selectRarityInfo.minPrice
		);
		const filteringCardList = selectCardList
			.filter((card) => card.rarity === selectRarityInfo.rarity)
			.filter((card) => card.type === lineupType[index])
			.filter((card) => {
				return !selectCards.find((cardInfo) => cardInfo.card.name === card.name);
			});
		if(filteringCardList.length > 0){
			const selectCard = shuffleArray(filteringCardList).shift();
			if(selectCard !== undefined){
				selectCards.push({
					id: index,
					stock: true,
					card: selectCard,
					originPrice: randomPrice,
					price: randomPrice,
					discount: false,
				});
				index++;
			}
		}
	}
	const randomDiscount = Math.floor(Math.random() * 5);
	selectCards[randomDiscount].originPrice = Math.floor(selectCards[randomDiscount].originPrice / 2);
	selectCards[randomDiscount].discount = true;
	return selectCards;
}

/*******************************************************/
/* restockShopExclusiveCardLineup：ショップラインナップ再入荷関数
/*******************************************************/
function restockShopExclusiveCardLineup(cardsInfo){
	const selectChara = getLocalStorage(keySelectChara);
	let selectCardList = [];
	let selectRarityInfo = {};
	const totalWeight = Object.values(exclusiveLineupInfo).reduce((sum, item) => sum + item.weight, 0);
	// 専用カードのラインナップ
	if(selectChara === selectCharacter.gran.name){
		selectCardList = deepCopyCardList(Object.values(granCardList));
	} else if(selectChara === selectCharacter.djeeta.name){
		selectCardList = deepCopyCardList(Object.values(djeetaCardList));
	} else {
		alert('キャラが選択されていません。');
		window.location.href = 'index.html';
	}
	cardsInfo.forEach((cardInfo) => {
		while(!cardInfo.stock){
			// レアリティ抽選
			let random = Math.floor(Math.random() * totalWeight);
			for(const rarity of Object.values(exclusiveLineupInfo)){
				if(random < rarity.weight){
					selectRarityInfo = rarity.info;
					break;
				}
				random -= rarity.weight;
			}
			const randomPrice = Math.floor(
				Math.random() *
				(selectRarityInfo.maxPrice - selectRarityInfo.minPrice) + selectRarityInfo.minPrice
			);
			const filteringCardList = selectCardList
				.filter((card) => card.rarity === selectRarityInfo.rarity)
				.filter((card) => card.type === lineupType[cardInfo.id])
				.filter((card) => {
					return !cardsInfo.find((lineup) => lineup.card.name === card.name);
				});
			if(filteringCardList.length > 0){
				const selectCard = shuffleArray(filteringCardList).shift();
				if(selectCard !== undefined){
					cardInfo.stock = true;
					cardInfo.card = selectCard;
					cardInfo.originPrice = randomPrice;
					cardInfo.price = randomPrice;
					cardInfo.discount = false;
				}
			}
		}
	});
}

/*******************************************************/
/* decideShopCommonCardLineup：ショップの共通カードと価格を抽選する
/*******************************************************/
function decideShopCommonCardLineup(){
	const selectCommonCards = [];
	let index = 0;
	// 共通カードのラインナップ
	commonLineupInfo.forEach((info) => {
		const randomPrice = Math.floor(
			Math.random() * (info.maxPrice - info.minPrice) + info.minPrice
		);
		const copyCardList = deepCopyCardList(Object.values(commonCardList));
		const filteringCardList = copyCardList.filter((card) => card.rarity === info.rarity);
		if(filteringCardList.length > 0){
			const selectCard = shuffleArray(filteringCardList).shift();
			selectCommonCards.push({
				id: index,
				stock: true,
				card: selectCard,
				originPrice: randomPrice,
				price: randomPrice,
				discount: false,
			});
			index++;
		}
	});

	return selectCommonCards;
}

/*******************************************************/
/* restockShopCommonCardLineup：ショップラインナップ再入荷関数
/*******************************************************/
function restockShopCommonCardLineup(cardsInfo){
	const selectCardList = [];
	const selectRarityInfo = {};
	const totalWeight = Object.values(exclusiveLineupInfo).reduce((sum, item) => sum + item.weight, 0);
	// 共通カードのラインナップ
	cardsInfo.forEach((cardInfo) => {
		while(!cardInfo.stock){
			// レアリティ抽選
			const randomPrice = Math.floor(
				Math.random() *
				(commonLineupInfo[cardInfo.id].maxPrice - commonLineupInfo[cardInfo.id].minPrice) + commonLineupInfo[cardInfo.id].minPrice
			);
			const copyCardList = deepCopyCardList(Object.values(commonCardList));
			const filteringCardList = copyCardList.filter((card) => card.rarity === commonLineupInfo[cardInfo.id].rarity);
			if(filteringCardList.length > 0){
				const selectCard = shuffleArray(filteringCardList).shift();
				if(selectCard !== undefined){
					cardInfo.stock = true;
					cardInfo.card = selectCard;
					cardInfo.originPrice = randomPrice;
					cardInfo.price = randomPrice;
					cardInfo.discount = false;
				}
			}
		}
	});
}

/*************************************************************************************/
/* カードショップ抽選
/*************************************************************************************/
/*******************************************************/
/* getCurseToOriginalDeck：呪いの無効化を判定し、獲得時にデッキと最大HPを保存する
/*******************************************************/
function getCurseToOriginalDeck(curseName){
	const curseMount = ownedArtifact('curseMount');
	if(curseMount && curseMount.amount.Count > 0){
		curseMount.amount.Count--;
		setLocalStorage(keyContinueArtifact, myArtifacts);
		updateArtifactDom();
		return false;
	}
	addCardToOriginalDeck(curseCardList[curseName]);
	if(ownedArtifact('getcurseHP')){
		playerStatus.maxHP += 6;
		updateHPDom();
	}
	setupOriginalDeckBtnDom();
	setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	return true;
}

/*************************************************************************************/
/* 各カード効果関数(アタック)
/*************************************************************************************/
/*******************************************************/
/* effectDammy：効果を発動しないカード用の空処理
/*******************************************************/
function effectDammy(){}
/*******************************************************/
/* effectRoomDagger：同名の短剣が複数ある場合でも、倒した短剣だけを永続強化する
/*******************************************************/
function effectRoomDagger(amount){
	const target = currentTarget;
	const alive = target.currentStatus.remainHP > 0;
	actionAttack(amount);
	if(alive && target.currentStatus.remainHP <= 0 && !isMinion(target)){
		const original = myOriginalDeck.find(item => item.amount.ritualId === amount.ritualId && amount.ritualId);
		if(original){
			original.amount.attack += amount.growth;
			setLocalStorage(keyContinueOriginalDeck, myOriginalDeck);
			setupOriginalDeckBtnDom();
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttack：対象の敵を攻撃する
/*******************************************************/
function effectAttack(amount){
	// {A}のダメージを与える。
	console.log('effectAttack');
	if('attack' in amount){
		actionAttack(amount);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllAttack：敵全体を攻撃する
/*******************************************************/
function effectAllAttack(amount, attackCardFlag = true){
	// 敵全体に{A}のダメージを与える。
	console.log('effectAllAttack');
	if('attack' in amount){
		actionAllAttack(amount, attackCardFlag);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectRandomAttack：ランダムな敵を攻撃する
/*******************************************************/
function effectRandomAttack(amount, attackCardFlag = true){
	// ランダムな敵に{A}のダメージ与える。
	console.log('effectRandomAttack');
	if('attack' in amount){
		actionRandomAttack(amount, attackCardFlag);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackMagnification：攻撃力補正に倍率を掛けて攻撃する
/*******************************************************/
function effectAttackMagnification(amount){
	// {A}のダメージを与える。このカードには3倍の攻撃力アップボーナスが適用される。
	console.log('effectAttackMagnification');
	if('attack' in amount && 'magnification' in amount){
		actionAttack(amount);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesAttack：対象の敵を連続攻撃する
/*******************************************************/
function effectTimesAttack(amount){
	// {A}のダメージを2回与える。
	console.log('effectTimesAttack');
	if('attack' in amount && 'count' in amount){
		for(let i = 0; i < amount.count; i++){
			actionAttack(amount);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesAllAttack：敵全体を連続攻撃する
/*******************************************************/
function effectTimesAllAttack(amount){
	// {A}のダメージを2回与える。
	console.log('effectFourthAttack');
	if('attack' in amount && 'count' in amount){
		for(let i = 0; i < amount.count; i++){
			actionAllAttack(amount);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesRandomAttack：攻撃ごとに敵を抽選して連続攻撃する
/*******************************************************/
function effectTimesRandomAttack(amount){
	// ランダムな敵に{A}のダメージを3回与える。
	console.log('effectFourthAttack');
	if('attack' in amount && 'count' in amount){
		for(let i = 0; i < amount.count; i++){
			actionRandomAttack(amount, true);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndDefense：攻撃とブロック獲得を処理する
/*******************************************************/
function effectAttackAndDefense(amount){
	// {B}のブロックを得る。{A}のダメージを与える。
	console.log('effectAttackAndDefense');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	if('attack' in amount){
		actionAttack(amount);
	}

	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndBuff：攻撃と自身の強化を処理する
/*******************************************************/
function effectAttackAndBuff(amount){
	// {A}ダメージを与える。次のターン、{F}エナジーを得る。
	console.log('effectAttackAndBuff');
	console.log(amount);
	if('attack' in amount){
		actionAttack(amount);
	}
	if('buff' in amount && 'buffType' in amount){
		actionStatusBuf(buffStatus[amount.buffType], amount.buff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndDebuff：攻撃と弱体効果の付与を処理する
/*******************************************************/
function effectAttackAndDebuff(amount){
	// {A}のダメージを与える。防御力ダウン{D}を与える。
	console.log('effectAttackAndDebuff');
	if('attack' in amount){
		actionAttack(amount);
	}
	if('debuff' in amount && 'debuffType' in amount){
		actionStatusDebuf(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndDoubleDebuff：攻撃と2種類の弱体効果を処理する
/*******************************************************/
function effectAttackAndDoubleDebuff(amount){
	// {A}のダメージを与える。攻撃力減少{D1}と防御力ダウン{D2}を与える。
	console.log('effectAttackAndDebuff');
	if('attack' in amount){
		actionAttack(amount);
	}
	if('debuff1' in amount && 'debuffType1' in amount){
		actionStatusDebuf(buffStatus[amount.debuffType1], amount.debuff1);
	}
	if('debuff2' in amount && 'debuffType2' in amount){
		actionStatusDebuf(buffStatus[amount.debuffType2], amount.debuff2);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllAttackAndDebuff：敵全体に攻撃と弱体効果を適用する
/*******************************************************/
function effectAllAttackAndDebuff(amount){
	// 敵全体に{A}のダメージと防御力ダウン{D}を与える。
	console.log('effectAllAttackAndDebuff');
	if('attack' in amount){
		actionAllAttack(amount);
	}
	if('debuff' in amount && 'debuffType' in amount){
		actionStatusAllDebuff(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndAbnormal：攻撃して状態異常カードを追加する
/*******************************************************/
function effectAttackAndAbnormal(amount){
	// {A}のダメージを与える。負傷を1枚山札に加える。
	console.log('effectAttackAndAbnormal');
	if('attack' in amount){
		actionAttack(amount);
	}
	if('abnormal' in amount && 'count' in amount){
		const abnormal = [];
		for(let i = 0; i < amount.count; i++){
			pushTrash(abnormalCardList[amount.abnormal]);
			abnormal.push(abnormalCardList[amount.abnormal]);
		}
		animatePlayerAddTrash(abnormal);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllAttackAndAbnormal：敵全体への攻撃と状態異常カードの追加を処理する
/*******************************************************/
function effectAllAttackAndAbnormal(amount){
	// 敵全体に{A}のダメージを与える。abnormalを{C}枚捨て札に加える。
	console.log('effectAttackAndAbnormal');
	if('attack' in amount){
		actionAllAttack(amount);
	}
	if('abnormal' in amount && 'count' in amount){
		const abnormal = [];
		for(let i = 0; i < amount.count; i++){
			pushTrash(abnormalCardList[amount.abnormal]);
			abnormal.push(abnormalCardList[amount.abnormal]);
		}
		animatePlayerAddTrash(abnormal);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndDraw：攻撃とドローを処理する
/*******************************************************/
function effectAttackAndDraw(amount){
	//{A}のダメージを与える。カードを1枚引く。
	console.log('effectAttackAndDraw');
	if('attack' in amount){
		actionAttack(amount);
	}
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndRestore：攻撃と捨て札の回収を処理する
/*******************************************************/
function effectAttackAndRestore(amount){
	//{A}のダメージを与える。捨て札のカードを1枚山札の一番上に置く。
	console.log('effectAttackAndRestore');
	if('attack' in amount){
		actionAttack(amount);
	}
	actionRestoreCard();
	return true;
}

/*******************************************************/
/* effectAttackAndSelfHarm：HPを消費して攻撃する
/*******************************************************/
function effectAttackAndSelfHarm(amount){
	// HP{HP}を失う。{A}のダメージを与える。
	console.log('effectAttackAndSelfHarm');
	if('harm' in amount){
		actionLoseHP(amount.harm);
		if(isDefeated){
			return false;
		}
	}
	if('attack' in amount){
		actionAttack(amount);
	}
	endAction();
	return true;
}

/*************************************************************************************/
/* 各カード効果関数(スキル)
/*************************************************************************************/
/*******************************************************/
/* effectDefense：ブロックを得る
/*******************************************************/
function effectDefense(amount){
	// {B}ブロックを得る。
	console.log('effectDefense');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectTwiceDefense：現在のブロックを倍にする
/*******************************************************/
function effectTwiceDefense(amount){
	// 現在のブロックの値を2倍にする。
	console.log('effectDefenseDouble');
	actionBlock(playerStatus.block, cardPlay);
	endAction();
	return true;
}

/*******************************************************/
/* isSacredSkill：禁聖の効果で消費エナジーが無料になるスキルか判定する
/*******************************************************/
function isSacredSkill(card){
	return card.type === type.skill && playerStatus.statuses.some((status) =>
		status.id === buffStatus.sacred.id && status.amount > 0
	);
}

/*******************************************************/
/* effectBuff：自身に指定された強化効果を付与する
/*******************************************************/
function effectBuff(amount){
	console.log('effectBuff');
	if('buff' in amount && 'buffType' in amount){
		actionStatusBuf(buffStatus[amount.buffType], amount.buff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesBuff：強化効果の累積量を増やす
/*******************************************************/
function effectTimesBuff(amount){
	// 「攻撃力アップ」を2倍にする。廃棄。
	console.log('effectDefenseDouble');
	if('buffType' in amount && 'times' in amount){
		const buff = playerStatus.statuses
			.find((status) => status.id === buffStatus[amount.buffType].id);
		if(buff){
			buff.amount *= amount.times;
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectBuffAndSelfHarm：HPを消費して自身を強化する
/*******************************************************/
function effectBuffAndSelfHarm(amount){
	// HPを{HP}失う。攻撃力アップ{F}を得る。
	console.log('effectBuffAndSelfHarm');
	if('harm' in amount){
		actionLoseHP(amount.harm);
		if(isDefeated){
			return false;
		}
	}
	if('buff' in amount && 'buffType' in amount){
		actionStatusBuf(buffStatus[amount.buffType], amount.buff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseAndBuff：ブロック獲得と自身の強化を処理する
/*******************************************************/
function effectDefenseAndBuff(amount){
	// {B}ブロックを得る。
	console.log('effectDefenseAndBuff');
	console.log(amount);
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	if('buff' in amount && 'buffType' in amount){
		actionStatusBuf(buffStatus[amount.buffType], amount.buff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDebuff：対象に弱体効果を付与する
/*******************************************************/
function effectDebuff(amount){
	// 防御力ダウン{D}を与える。
	console.log('effectDebuff');
	if('debuff' in amount && 'debuffType' in amount){
		actionStatusDebuf(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDoubleDebuff：対象に2種類の弱体効果を付与する
/*******************************************************/
function effectDoubleDebuff(amount){
	// 対象の敵に指定された2種類のデバフを与える。
	console.log('effectALLDoubleDebuff');
	if('debuff1' in amount && 'debuffType1' in amount){
		actionStatusDebuf(buffStatus[amount.debuffType1], amount.debuff1);
	}
	if('debuff2' in amount && 'debuffType2' in amount){
		actionStatusDebuf(buffStatus[amount.debuffType2], amount.debuff2);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesDebuff：弱体効果の累積量を増やす
/*******************************************************/
function effectTimesDebuff(amount){
	faceSpireEnemy(currentTarget);
	// 敵の毒を2倍にする。廃棄。
	console.log('effectDefenseDouble');
	if('debuffType' in amount && 'times' in amount){
		const debuff = currentTarget.currentStatus.status
			.find((status) => status.id === buffStatus[amount.debuffType].id);
		if(debuff){
			debuff.amount *= amount.times;
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllDebuff：敵全体に弱体効果を付与する
/*******************************************************/
function effectAllDebuff(amount){
	// 敵全体に攻撃力減少{D}を与える。
	console.log('effectAllDebuff');
	if('debuff' in amount && 'debuffType' in amount){
		actionStatusAllDebuff(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectALLDoubleDebuff：敵全体に2種類の弱体効果を付与する
/*******************************************************/
function effectALLDoubleDebuff(amount){
	// 敵全体に毒4と攻撃力減少2を与える。廃棄。
	console.log('effectALLDoubleDebuff');
	if('debuff1' in amount && 'debuffType1' in amount){
		actionStatusAllDebuff(buffStatus[amount.debuffType1], amount.debuff1);
	}
	if('debuff2' in amount && 'debuffType2' in amount){
		actionStatusAllDebuff(buffStatus[amount.debuffType2], amount.debuff2);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseAndDebuff：ブロック獲得と敵の弱体化を処理する
/*******************************************************/
function effectDefenseAndDebuff(amount){
	// 攻撃力減少{D}を与える。{B}のブロックを得る。
	console.log('effectDefenseAndDebuff');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	if('debuff' in amount && 'debuffType' in amount){
		actionStatusDebuf(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectBuffAndSelfDebuff：自身に強化と弱体効果を付与する
/*******************************************************/
function effectBuffAndSelfDebuff(amount){
	// 攻撃力アップ{F}を得る。ターン終了時に攻撃力アップ2を失う。
	console.log('effectBuffAndSelfDebuff');
	if('buff' in amount && 'buffType' in amount){
		actionStatusBuf(buffStatus[amount.buffType], amount.buff);
	}
	if('debuff' in amount && 'debuffType' in amount){
		actionStatusBuf(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseAndDraw：ブロック獲得とドローを処理する
/*******************************************************/
function effectDefenseAndDraw(amount){
	// {B}ブロックを得る。カードを1枚引く。
	console.log('effectDefenseAndDraw');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseAndTrash：ブロック獲得と手札を捨てる処理を行う
/*******************************************************/
function effectDefenseAndTrash(amount){
	// {B}ブロックを得る。カードを1枚捨てる。
	console.log('effectDefenseAndTrash');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	actionTrashCard();
	return true;
}

/*******************************************************/
/* effectDefenseAndDiscard：ブロック獲得と手札の廃棄を処理する
/*******************************************************/
function effectDefenseAndDiscard(amount){
	// {B}ブロックを得る。手札を1枚廃棄する。
	console.log('effectDefenseAndDiscard');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	actionDiscardCard();
	return true;
}

/*******************************************************/
/* effectDefenseAndRandomDiscard：ブロック獲得とランダムな手札の廃棄を処理する
/*******************************************************/
function effectDefenseAndRandomDiscard(amount){
	// {B}ブロックを得る。手札をランダムで1枚廃棄する。
	console.log('effectDefenseAndRandomDiscard');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	actionDiscardRandomCard();
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseAndAbnormal：ブロック獲得と状態異常カードの追加を処理する
/*******************************************************/
function effectDefenseAndAbnormal(amount){
	// Abnormalを{C}枚手札に加える。{B}ブロックを得る。
	console.log('effectAttackAndAbnormal');
	if('abnormal' in amount && 'count' in amount){
		const abnormal = [];
		for(let i = 0; i < amount.count; i++){
			pushTrash(abnormalCardList[amount.abnormal]);
			abnormal.push(abnormalCardList[amount.abnormal]);
		}
		animatePlayerAddTrash(abnormal);
	}
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDraw：指定枚数のカードを引く
/*******************************************************/
function effectDraw(amount){
	// カードを1枚引く。
	console.log('effectDraw');
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectCountDraw：手札が指定枚数になるまで引く
/*******************************************************/
function effectCountDraw(amount){
	// 手札が{C}枚になるまでカードを引く。
	console.log('effectCountDraw');
	if('count' in amount){
		const drawNum = amount.count - myHand.length;
		if(drawNum > 0){
			const cards = drawCardFromDeck(drawNum);
			cards.forEach((card) => {
				animateDrawDeck(card);
			});
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergy：指定量のエナジーを得る
/*******************************************************/
function effectGetEnergy(amount){
	// 2エナジーを得る。廃棄。
	console.log('effectGetEnergy');
	if('energy' in amount){
		playerStatus.remainEnergy += amount.energy;
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyAndSelfHarm：HPを消費してエナジーを得る
/*******************************************************/
function effectGetEnergyAndSelfHarm(amount){
	// {E}エナジーを得る。HP{HP}を失う。
	console.log('effectGetEnergy');
	if('harm' in amount){
		actionLoseHP(amount.harm);
		if(isDefeated){
			return false;
		}
	}
	if('energy' in amount){
		playerStatus.remainEnergy += amount.energy;

	}
	endAction();
	return true;
}

/*******************************************************/
/* effectReuseToHand：廃棄札からカードを手札に戻す
/*******************************************************/
function effectReuseToHand(amount){
	console.log('effectReuseToHand');
	actionReuseCard();
}

/*******************************************************/
/* effectDrawAndSelfDebuff：ドローと自身への弱体効果を処理する
/*******************************************************/
function effectDrawAndSelfDebuff(amount){
	// カードを{Dr}枚引く。このターン、追加でカードを引くことができない。
	console.log('effectDrawAndSelfDebuff');
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	if('debuff' in amount && 'debuffType' in amount){
		actionStatusBuf(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDrawAndDiscard：カードを引いて手札を廃棄する
/*******************************************************/
function effectDrawAndDiscard(amount){
	// カードを2枚引く。カードを1枚廃棄する。
	console.log('effectDrawAndDiscard');
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	actionDiscardCard();
	return true;
}

/*******************************************************/
/* effectAddCommonCard：共通カードを手札に加える
/*******************************************************/
function effectAddCommonCard(amount){
	// CommonCardを{C}枚手札に加える。
	console.log('effectAddCommonCard');
	if('commonCard' in amount && 'count' in amount){
		const commonCard = [];
		for(let i = 0; i < amount.count; i++){
			pushHand(commonCardList[amount.commonCard]);
			commonCard.push(commonCardList[amount.commonCard]);
		}
		animatePlayerAddHand(commonCard);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseAndAddCommonCard：ブロックを得て共通カードを手札に加える
/*******************************************************/
function effectDefenseAndAddCommonCard(amount){
	// CommonCardを{C}枚手札に加える。
	console.log('effectDefenseAndAddCommonCard');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	if('commonCard' in amount && 'count' in amount){
		const commonCard = [];
		for(let i = 0; i < amount.count; i++){
			pushHand(commonCardList[amount.commonCard]);
			commonCard.push(commonCardList[amount.commonCard]);
		}
		animatePlayerAddHand(commonCard);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectRecovery：プレイヤーのHPを回復する
/*******************************************************/
function effectRecovery(amount){
	// 回復
	console.log('effectRecovery');
	if('recovery' in amount){
		battleRecoveryHP(amount.recovery);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAddRandomCardAndCostDown：ランダムなカードを加えてコストを下げる
/*******************************************************/
function effectAddRandomCardAndCostDown(amount){
	// ランダムな「アタック」を1枚手札に加える。このターンそのカードのコストは0。
	console.log('effectAddRandomCardAndChangeCost');
	const selectChara = getLocalStorage(keySelectChara);
	if('count' in amount && 'type' in amount){
		const displayCard = [];
		for(let i = 0; i < amount.count; i++){
			let selectCardList = [];
			if(selectChara){
				if(selectChara === selectCharacter.gran.name){
					selectCardList = Object.values(granCardList);
				} else if(selectChara === selectCharacter.djeeta.name){
					selectCardList = Object.values(djeetaCardList);
				} else {
					alert('別キャラが選択されています。');
					window.location.href = 'index.html';
				}
			} else {
				alert('キャラが選択されていません。');
				window.location.href = 'index.html';
			}
			let selectCard = shuffleArray(selectCardList)
				.filter((card) =>
					card.rarity === rarity.common ||
				card.rarity === rarity.uncommon ||
				card.rarity === rarity.rare
				).filter((card) =>
					card.type === amount.type
				).slice(0, 1)[0];
			console.log(selectCard);
			selectCard = deepCopyCard(selectCard);
			// この戦闘中それらのコストは0
			selectCard.tmpCost = 0;
			pushHand(selectCard);
			displayCard.push(selectCard);
		}
		animatePlayerAddHand(displayCard);
	}
	endAction();
	return true;
}

/*************************************************************************************/
/* グランのカード専用効果関数
/*************************************************************************************/
/*******************************************************/
/* effectAttackAndReproduction：攻撃とカードの複製を処理する
/*******************************************************/
function effectAttackAndReproduction(amount){
	// {A}のダメージを与える。このカードの複製を捨て札に加える。
	console.log('effectAttackAndReproduction');
	if('attack' in amount){
		actionAttack(amount);
	}
	pushTrash(granCardList.Bullet);
	animatePlayerAddTrash([granCardList.Bullet]);
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndConditionsDefenseDown：防御力ダウンの有無に応じて攻撃を処理する
/*******************************************************/
function effectAttackAndConditionsDefenseDown(amount){
	// {A}のダメージを与える。敵が「防御力ダウン」を受けている場合は{E}エナジーを得てカードを1枚引く。
	console.log('effectAttackAndConditionsDefenseDown');
	if('attack' in amount){
		actionAttack(amount);
	}
	// 敵が防御力ダウンを受けている場合
	if(
		currentTarget.currentStatus.status
			.find((status) => status.id === buffStatus.defenseDown.id)
	){
		if('energy' in amount){
			playerStatus.remainEnergy += amount.energy;
		}
		if('draw' in amount){
			const cards = drawCardFromDeck(amount.draw);
			cards.forEach((card) => {
				animateDrawDeck(card);
			});
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndNoAttackDiscard：攻撃とアタック以外の手札の廃棄を処理する
/*******************************************************/
function effectAttackAndNoAttackDiscard(amount){
	// 「アタック」以外の手札を廃棄する。{A}のダメージを与える。
	console.log('effectAttackAndNoAttackDiscard');
	const noAttack = myHand.filter((hand) => hand.type !== type.attack);
	myHand = myHand.filter((hand) => hand.type === type.attack);
	noAttack.forEach((card) => {
		discardCardProcess(card);
		animateHandToDiscard(card);
		updateDiscardDom();
	});

	if('attack' in amount){
		actionAttack(amount);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseAndNoAttackDiscard：アタック以外の手札を廃棄してブロックを得る
/*******************************************************/
function effectDefenseAndNoAttackDiscard(amount){
	// 「アタック」以外の手札を廃棄する。この方法で廃棄したカードの枚数×{B}ブロックを得る。
	console.log('effectAttackAndNoAttackDiscard');
	const noAttack = myHand.filter((hand) => hand.type !== type.attack);
	myHand = myHand.filter((hand) => hand.type === type.attack);
	noAttack.forEach((card) => {
		discardCardProcess(card);
		animateHandToDiscard(card);
		updateDiscardDom();
	});
	if('block' in amount){
		const totalBlock = amount.block * noAttack.length;
		actionBlock(totalBlock, cardPlay);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllAttackXTimes：Xの値に応じて敵全体を攻撃する
/*******************************************************/
function effectAllAttackXTimes(amount){
	// 敵全体に{A}のダメージをX回与える。
	console.log('effectAllAttackXTimes');
	if('attack' in amount && 'variable' in amount){
		console.log(`${amount.variable}回`);
		for(let i = 0; i < amount.variable; i++){
			actionAllAttack(amount);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndPowerUp：攻撃とカードの威力上昇を処理する
/*******************************************************/
function effectAttackAndPowerUp(amount){
	//{A}のダメージを与える。このカードを使用するたび、戦闘終了までダメージが5増加。
	console.log('effectAttackAndPowerUp');
	if('attack' in amount){
		actionAttack(amount);
		if('powerUp' in amount){
			amount.attack += amount.powerUp;
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectBuffForAttack：敵の攻撃予兆に応じて自身を強化する
/*******************************************************/
function effectBuffForAttack(amount){
	// 敵が攻撃を予定している場合、攻撃力アップ{F}を得る。
	console.log('effectBuffForAttack');
	let attackFlag = false;
	currentEnemies.forEach((enemy) => {
		switch(enemy.currentStatus.nextAction.type){
			case enemyActionType.attack:
			case enemyActionType.blockAndAttack:
			case enemyActionType.buffAndAttack:
			case enemyActionType.debuffAndAttack:
				attackFlag = true;
				break;
			default:
				break;
		}
	});
	if(attackFlag){
		if('buff' in amount && 'buffType' in amount){
			actionStatusBuf(buffStatus[amount.buffType], amount.buff);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndCapture：攻撃で敵を倒した場合に最大HPを増やす
/*******************************************************/
function effectAttackAndCapture(amount){
	// {A}のダメージを与える。この攻撃で敵を倒すと、最大HPが3増える(戦闘終了後も有効)。廃棄。
	console.log('effectAttackAndCapture');
	if('attack' in amount){
		actionAttack(amount);
	}
	if(currentTarget.currentStatus.remainHP <= 0 && 'maxHp' in amount){
		playerStatus.maxHP += amount.maxHp;
		recoveryHP(amount.maxHp);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndBloodsucking：敵へのダメージに応じてHPを吸収する
/*******************************************************/
function effectAttackAndBloodsucking(amount){
	// 敵全体に{A}のダメージを与える。防御されなかったダメージ分を回復する。廃棄。
	console.log('effectAttackAndBloodsucking');
	if('attack' in amount){
		actionAllAttackAndAbsorb(amount, true);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndAllDiscard：手札を全て廃棄して攻撃する
/*******************************************************/
function effectAttackAndAllDiscard(amount){
	// 手札を全て廃棄する。この方法で廃棄した枚数x7のダメージを与える。廃棄。
	console.log('effectAttackAndAllDiscard');
	if('attack' in amount){
		const discardCards = deleteAllHand();
		discardCards.forEach((card) => {
			discardCardProcess(card);
			actionAttack(amount);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyAndDraw：エナジー獲得とドローを処理する
/*******************************************************/
function effectGetEnergyAndDraw(amount){
	// HP6を失う。●●を得る。カードを3枚引く。廃棄。
	console.log('effectGetEnergyAndDrawAndSelfHarm');
	if('energy' in amount){
		playerStatus.remainEnergy += amount.energy;
	}
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}

	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyAndDrawAndSelfHarm：HP消費とエナジー獲得とドローを処理する
/*******************************************************/
function effectGetEnergyAndDrawAndSelfHarm(amount){
	// HP6を失う。●●を得る。カードを3枚引く。廃棄。
	console.log('effectGetEnergyAndDrawAndSelfHarm');
	if('harm' in amount){
		actionLoseHP(amount.harm);
		if(isDefeated){
			return false;
		}
	}
	if('energy' in amount){
		playerStatus.remainEnergy += amount.energy;
	}
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}

	endAction();
	return true;
}

/*******************************************************/
/* effectDeckTopPlay：山札の一番上のカードをプレイする
/*******************************************************/
function effectDeckTopPlay(amount){
	// 山札の一番上にあるカードをプレイする。そのカードを廃棄する。
	console.log('effectDeckTopPlay');
	actionDeckTopPlay();
	endAction();
	return true;
}

/*************************************************************************************/
/* ジータのカード専用効果関数
/*************************************************************************************/
/*******************************************************/
/* effectAttackAndDrawAndTrash：攻撃とドローと手札を捨てる処理を行う
/*******************************************************/
function effectAttackAndDrawAndTrash(amount){
	//{A}のダメージを与える。カードを1枚引く。
	console.log('effectAttackAndDraw');
	if('attack' in amount){
		actionAttack(amount);
	}
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	actionTrashCard();
	return true;
}

/*******************************************************/
/* effectAttackAndConditionsPoison：毒の有無に応じて攻撃を処理する
/*******************************************************/
function effectAttackAndConditionsPoison(amount){
	// {A}のダメージを与える。敵が「防御力ダウン」を受けている場合は{E}エナジーを得てカードを1枚引く。
	console.log('effectAttackAndConditionsDefenseDown');
	if('attack' in amount){
		actionAttack(amount);
	}
	// 敵が防御力ダウンを受けている場合
	if(
		currentTarget.currentStatus.status
			.find((status) => status.id === buffStatus.poison.id)
	){
		const tmpAmount = {...amount};
		tmpAmount.attack = amount.additionalAttack;
		actionAttack(tmpAmount);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndGetEnergy：攻撃とエナジー獲得を処理する
/*******************************************************/
function effectAttackAndGetEnergy(amount){
	// `12ダメージを与える。このターンにカードを捨てていれば、2エナジーを得る。
	console.log('effectKamaitachi');
	if('attack' in amount){
		actionAttack(amount);
	}
	if(playerStatus.Count.trashCountPerTurn > 0){
		playerStatus.remainEnergy += 2;
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesAttackEveryAttack：アタックの枚数に応じて連続攻撃する
/*******************************************************/
function effectTimesAttackEveryAttack(amount){
	// このターン使用した「アタック」の枚数ｘ{A}ダメージを与える。
	console.log('effectTimesAttackEveryAttack');
	if('attack' in amount){
		console.log(`${playerStatus.Count.playAttackPerTurn}回 - 1回`);
		for(let i = 0; i < playerStatus.Count.playAttackPerTurn - 1; i++){
			actionAttack(amount);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndConditionsWeak：攻撃力減少の有無に応じて攻撃を処理する
/*******************************************************/
function effectAttackAndConditionsWeak(amount){
	// {A}のダメージを与える。敵が「防御力ダウン」を受けている場合は{E}エナジーを得てカードを1枚引く。
	console.log('effectAttackAndConditionsWeak');
	if('attack' in amount){
		actionAttack(amount);
	}
	// 敵が攻撃力減少を受けている場合
	if(
		currentTarget.currentStatus.status
			.find((status) => status.id === buffStatus.weak.id)
	){
		if('energy' in amount){
			playerStatus.remainEnergy += amount.energy;
		}
		if('draw' in amount){
			const cards = drawCardFromDeck(amount.draw);
			cards.forEach((card) => {
				animateDrawDeck(card);
			});
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllAttackAndRandomTrash：敵全体への攻撃とランダムな手札の捨て札処理を行う
/*******************************************************/
function effectAllAttackAndRandomTrash(amount){
	// 敵全体に10ダメージを与える。手札をランダムに1枚捨てる。
	console.log('effectAllAttackAndRandomTrash');
	if('attack' in amount){
		actionAllAttack(amount);
	}
	actionTrashRandomCard();
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesAttackEverySkillCard：スキルの枚数に応じて連続攻撃する
/*******************************************************/
function effectTimesAttackEverySkillCard(amount){
	// 手札にある「スキル」の枚数ｘ{A}ダメージを与える。
	console.log('effectTimesAttackEverySkillCard');
	const skillCard = myHand.filter((hand) => {
		return hand.type === type.skill;
	});
	if('attack' in amount){
		console.log(`${skillCard.length}回`);
		for(let i = 0; i < skillCard.length; i++){
			actionAttack(amount);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackXTimes：Xの値に応じて攻撃する
/*******************************************************/
function effectAttackXTimes(amount){
	// 敵全体に{A}のダメージを与える。
	console.log('effectAttackXTimes');
	if('attack' in amount && 'variable' in amount){
		console.log(`${amount.variable}回`);
		for(let i = 0; i < amount.variable; i++){
			actionAttack(amount);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllTrashAndDraw：手札を全て捨てて引き直す
/*******************************************************/
function effectAllTrashAndDraw(amount){
	// 手札をすべて捨て、同じ枚数だけカードを引く。廃棄。
	console.log('effectAllTrashAndDraw');
	const allHand = deleteAllHand();
	allHand.forEach((card) => {
		trashCardProcess(card);
		animateHandToTrash(card);
	});
	$.when(cardTrashPromise).done(() => {
		hiddenHandDom();
		updateTrashDom();
	});
	if(allHand.length > 0){
		const cards = drawCardFromDeck(allHand.length);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
		$.when(cardDrawPromise).done(() => {
			updateHandDom();
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesRandomDebuff：ランダムに弱体効果を付与する
/*******************************************************/
function effectTimesRandomDebuff(amount){
	// ランダムな敵に毒3を3回与える。
	console.log('effectAllDebuff');
	if('debuff' in amount && 'debuffType' in amount && 'count' in amount){
		for(let i = 0; i < amount.count; i++){
			actionStatusRandomDebuf(buffStatus[amount.debuffType], amount.debuff);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDrawAndSkillDefense：ドローとスキルに応じたブロック獲得を処理する
/*******************************************************/
function effectDrawAndSkillDefense(amount){
	// カードを1枚引く。引いたカードが「スキル」の場合、3ブロックを得る。
	console.log('effectDrawAndSkillDefense');
	if('draw' in amount && 'block' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
			if(card.type === type.skill){
				actionBlock(amount.block, cardPlay);
			}
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndNoAttackTrash：攻撃とアタック以外の手札を捨てる処理を行う
/*******************************************************/
function effectAttackAndNoAttackTrash(amount){
	// 14ダメージを与える。「アタック」以外の全てのカードを捨てる。
	console.log('effectAttackAndNoAttackTrash');
	if('attack' in amount){
		actionAttack(amount);
	}
	const noAttack = myHand.filter((hand) => hand.type !== type.attack);
	myHand = myHand.filter((hand) => hand.type === type.attack);
	noAttack.forEach((card) => {
		trashCardProcess(card);
		animateHandToTrash(card);
		updateTrashDom();
	});
	endAction();
	return true;
}

/*******************************************************/
/* effectTimesAttackAndDamageDown：連続攻撃とダメージ減少を処理する
/*******************************************************/
function effectTimesAttackAndDamageDown(amount){
	// {A}ダメージを2回与える。この戦闘中はウルヴォルラーネのダメージが-2低下する。
	console.log('effectTimesAttackAndDamageDown');
	if('attack' in amount && 'count' in amount){
		console.log(`${amount.count}回`);
		for(let i = 0; i < amount.count; i++){
			actionAttack(amount);
		}
	}
	if('attack' in amount && 'attackDown' in amount){
		amount.attack -= amount.attackDown;
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyAndDrawXTimes：Xの値に応じてエナジー獲得とドローを処理する
/*******************************************************/
function effectGetEnergyAndDrawXTimes(amount){
	// 次のターンにX枚のカードを引きXのエナジーを得る。廃棄。
	console.log('effectAllAttackXTimes');
	if('variable' in amount){
		playerStatus.remainEnergy += amount.variable;

		const cards = drawCardFromDeck(amount.variable);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectGetEnergyAndDrawXPlusOneTimes：Xに1を加えた値でエナジー獲得とドローを処理する
/*******************************************************/
function effectGetEnergyAndDrawXPlusOneTimes(amount){
	// 次のターンにX枚のカードを引きXのエナジーを得る。廃棄。
	console.log('effectAllAttackXTimes');
	if('variable' in amount){
		playerStatus.remainEnergy += amount.variable + 1;

		const cards = drawCardFromDeck(amount.variable + 1);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectDebuffAndCostDown：弱体化とコスト低下を処理する
/*******************************************************/
function effectDebuffAndCostDown(amount){
	// このターン、カードを引くことができない。このターン、あなたの手札のコストは0になる。
	console.log('effectDebuffAndCostDown');
	myHand.forEach((hand) => {
		if(hand.amount.cost !== 'X'){
			hand.amount.tmpCost = 0;
		}
	});

	if('debuff' in amount && 'debuffType' in amount){
		actionStatusBuf(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectXTimesDoubleDebuff：Xの値に応じて2種類の弱体効果を付与する
/*******************************************************/
function effectXTimesDoubleDebuff(amount){
	// 敵全体に攻撃力ダウンXと攻撃力減少Xを与える。
	console.log('effectALLDoubleDebuff');
	if('variable' in amount){
		if('debuffType1' in amount){
			actionStatusAllDebuff(buffStatus[amount.debuffType1], amount.variable);
		}
		if('debuffType2' in amount){
			actionStatusAllDebuff(buffStatus[amount.debuffType2], amount.variable);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectXPlusOneTimesDoubleDebuff：Xに1を加えた値で2種類の弱体効果を付与する
/*******************************************************/
function effectXPlusOneTimesDoubleDebuff(amount){
	// 敵全体に攻撃力ダウンX+1と攻撃力減少X+1を与える。
	console.log('effectALLDoubleDebuff');
	if('variable' in amount){
		if('debuffType1' in amount){
			actionStatusAllDebuff(buffStatus[amount.debuffType1], amount.variable + 1);
		}
		if('debuffType2' in amount){
			actionStatusAllDebuff(buffStatus[amount.debuffType2], amount.variable + 1);
		}
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllTrashAndGetCommonCard：手札を全て捨てて共通カードを得る
/*******************************************************/
function effectAllTrashAndGetCommonCard(amount){
	// 手札をすべて捨てる。捨てたカード1枚につきナイフを1枚手札に加える。
	console.log('effectAllTrashAndGetCommonCard');
	const trashHand = deleteAllHand();
	trashHand.forEach((card) => {
		animateHandToTrash(card);
	});
	updateTrashDom();
	if('commonCard' in amount){
		const commonCard = [];
		for(let i = 0; i < trashHand.length; i++){
			pushHand(commonCardList[amount.commonCard]);
			commonCard.push(commonCardList[amount.commonCard]);
		}
		animatePlayerAddHand(commonCard);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllTrashAndGetUGCommonCard：手札を全て捨てて強化済み共通カードを得る
/*******************************************************/
function effectAllTrashAndGetUGCommonCard(amount){
	// 手札をすべて捨てる。捨てたカード1枚につきナイフを1枚手札に加える。
	console.log('effectAllTrashAndGetEnKnife');
	const trashHand = deleteAllHand();
	trashHand.forEach((card) => {
		animateHandToTrash(card);
	});
	updateTrashDom();
	if('commonCard' in amount){
		const commonCard = [];
		for(let i = 0; i < trashHand.length; i++){
			pushHand(commonEnhancedCardList[amount.commonCard]);
			commonCard.push(commonEnhancedCardList[amount.commonCard]);
		}
		animatePlayerAddHand(commonCard);
	}
	endAction();
	return true;
}

/*************************************************************************************/
/* 共通のカード専用効果関数
/*************************************************************************************/
/*******************************************************/
/* effectAttackAndRecovery：攻撃とHP回復を処理する
/*******************************************************/
function effectAttackAndRecovery(amount){
	// {A}ダメージを与える。HPを{R}回復する。
	console.log('effectAttackAndRecovery');
	if('attack' in amount){
		actionAttack(amount);
	}
	if('recovery' in amount){
		battleRecoveryHP(amount.recovery);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackByDeckNum：山札の枚数に応じて攻撃する
/*******************************************************/
function effectAttackByDeckNum(amount){
	// 山札にあるカードの枚数に等しいダメージを与える。
	console.log('effectAttack');
	const tmpAmount = {...amount};
	tmpAmount.attack = myDeck.length;
	actionAttack(tmpAmount);

	endAction();
	return true;
}

/*******************************************************/
/* effectGetCommonCardRandom：共通カードをランダムに選ぶ
/*******************************************************/
function effectGetCommonCardRandom(){
	const commonCards = shuffleArray(
		Object.values(commonCardList).filter((card) =>
			card.rarity === rarity.uncommon ||
			card.rarity === rarity.rare
		)
	);
	const randomCard = commonCards.shift();

	pushHand(randomCard);
	animatePlayerAddHand([randomCard]);
	endAction();
	return true;
}

/*******************************************************/
/* effectCostDownInTurn：このターンの手札コストを変更する
/*******************************************************/
function effectCostDownInTurn(amount){
	// このターン、あなたのすべての手札のコストは1になる。
	console.log('effectCostDownInTurn');
	myHand.forEach((hand) => {
		if(hand.amount.cost !== 'X' && hand.amount.cost > amount.changeCost){
			hand.amount.tmpCost = amount.changeCost;
		}
	});

	endAction();
	return true;
}

/*******************************************************/
/* effectCostDown：戦闘中の手札コストを変更する
/*******************************************************/
function effectCostDown(amount){
	// 戦闘終了まで、あなたのすべての手札のコストは1になる。
	console.log('effectCostDown');
	myHand.forEach((hand) => {
		console.log(`${hand.amount.cost} → ${amount.changeCost}`);
		if(hand.amount.cost !== 'X' && hand.amount.cost > amount.changeCost){
			hand.amount.changedCost = amount.changeCost;
		}
	});

	endAction();
	return true;
}

/*******************************************************/
/* effectReconfigureDeckAndDraw：山札を再構築してカードを引く
/*******************************************************/
function effectReconfigureDeckAndDraw(amount){
	// 捨て札のカードを山札に戻す。カードを1枚引く
	console.log('effectReconfigureDeckAndDraw');
	reconfigureDeck();
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectRandomCardCostDown：ランダムな手札のコストを下げる
/*******************************************************/
function effectRandomCardCostDown(amount){
	// 戦闘終了まで、手札のランダムなカード1枚のコストを0にする。廃棄。
	console.log('effectRandomCardCostDown');
	const randomIndex = Math.floor(Math.random() * myHand.length);
	const card = myHand[randomIndex];
	if(card === undefined){
		return false;
	}
	card.amount.changedCost = 0;
	updateHandDom();

	endAction();
	return true;
}

/*******************************************************/
/* effectDefenseAndSelfDebuff：ブロック獲得と自身への弱体効果を処理する
/*******************************************************/
function effectDefenseAndSelfDebuff(amount){
	// {B}ブロックを得る。
	console.log('effectDefenseAndSelfDebuff');
	console.log(amount);
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	if('debuff' in amount && 'debuffType' in amount){
		actionStatusBuf(buffStatus[amount.debuffType], amount.debuff);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAttackAndPayment：攻撃で敵を倒した場合のゴールド獲得を処理する
/*******************************************************/
function effectAttackAndPayment(amount){
	// {A}ダメージを与える。この攻撃でミニオン以外の敵を倒すと、20ゴールドを得る。
	console.log('effectAttackAndCapture');
	if('attack' in amount){
		actionAttack(amount);
	}
	if(currentTarget.currentStatus.remainHP <= 0 && !isMinion(currentTarget) && 'money' in amount){
		getMoney(amount.money);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectRandomAttackToHandInDeck：山札のアタックをランダムに手札へ加える
/*******************************************************/
function effectRandomAttackToHandInDeck(amount){
	console.log('effectAttackToHandInDeck');
	if('count' in amount){
		actionSearchRandomAttackCard(amount.count);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAddRandomCardAndChangeCost：ランダムなカードを追加してコストを変更する
/*******************************************************/
function effectAddRandomCardAndChangeCost(amount){
	// ランダムな「アタック」を3枚山札に加える。この戦闘中それらのコストは0。廃棄
	console.log('effectAddRandomCardAndChangeCost');
	const selectChara = getLocalStorage(keySelectChara);
	if('count' in amount && 'type' in amount){
		const displayCard = [];
		for(let i = 0; i < amount.count; i++){
			let selectCardList = [];
			if(selectChara){
				if(selectChara === selectCharacter.gran.name){
					selectCardList = Object.values(granCardList);
				} else if(selectChara === selectCharacter.djeeta.name){
					selectCardList = Object.values(djeetaCardList);
				} else {
					alert('別キャラが選択されています。');
					window.location.href = 'index.html';
				}
			} else {
				alert('キャラが選択されていません。');
				window.location.href = 'index.html';
			}
			let selectCard = shuffleArray(selectCardList)
				.filter((card) =>
					card.rarity === rarity.common ||
				card.rarity === rarity.uncommon ||
				card.rarity === rarity.rare
				).filter((card) =>
					card.type === amount.type
				).slice(0, 1)[0];
			console.log(selectCard);
			selectCard = deepCopyCard(selectCard);
			// この戦闘中それらのコストは0
			selectCard.changedCost = 0;
			pushHand(selectCard);
			displayCard.push(selectCard);
		}
		animatePlayerAddHand(displayCard);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAddRandomCommonCard：ランダムな共通カードを手札に加える
/*******************************************************/
function effectAddRandomCommonCard(amount){
	// ランダムな無色のカードをX枚手札に加える。このターンそれらのカードのコストは0。
	console.log('effectAddRandomCommonCard');
	const selectChara = getLocalStorage(keySelectChara);
	if('variable' in amount){
		const displayCard = [];
		for(let i = 0; i < amount.variable; i++){
			let selectCard = shuffleArray(Object.values(commonCardList))
				.filter((card) =>
					card.rarity === rarity.uncommon ||
					card.rarity === rarity.rare
				).slice(0, 1)[0];
			console.log(selectCard);
			selectCard = deepCopyCard(selectCard);
			// この戦闘中それらのコストは0
			selectCard.tmpCost = 0;
			pushHand(selectCard);
			displayCard.push(selectCard);
		}
		animatePlayerAddHand(displayCard);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAddRandomCommonEnhanceCard：ランダムな強化済み共通カードを手札に加える
/*******************************************************/
function effectAddRandomCommonEnhanceCard(amount){
	// ランダムなアップグレードした無色のカードをX枚手札に加える。このターンそれらのカードのコストは0。
	console.log('effectAddRandomCommonEnhanceCard');
	const selectChara = getLocalStorage(keySelectChara);
	if('variable' in amount){
		const displayCard = [];
		for(let i = 0; i < amount.variable; i++){
			let selectCard = shuffleArray(Object.values(commonEnhancedCardList).filter(item => item.func !== 'effectRoomDagger'))
				.filter((card) =>
					card.rarity === rarity.uncommon ||
					card.rarity === rarity.rare
				).slice(0, 1)[0];
			console.log(selectCard);
			selectCard = deepCopyCard(selectCard);
			// この戦闘中それらのコストは0
			selectCard.tmpCost = 0;
			pushHand(selectCard);
			displayCard.push(selectCard);
		}
		animatePlayerAddHand(displayCard);
	}
	endAction();
	return true;
}

/*******************************************************/
/* effectAllCardsUpgrade：戦闘中のカードを強化する
/*******************************************************/
function effectAllCardsUpgrade(amount){
	// 戦闘終了まですべてのカードをアップグレードする。廃棄。
	console.log('effectAllCardsUpgrade');
	// デッキすべてのカードをアップグレード
	const upgradeDeck = deleteAllDeck();
	upgradeDeck.forEach((card) => {
		if('key' in card && card.key !== undefined){
			let enhancedCard = {};
			if(card.class === cardClass.gran){
				enhancedCard = deepCopyCard(granEnhancedCardList[card.key]);
			} else if(card.class === cardClass.djeeta){
				enhancedCard = deepCopyCard(djeetaEnhancedCardList[card.key]);
			} else if(card.class === cardClass.common){
				enhancedCard = deepCopyCard(getReadyUpgrade(card));
			}
			pushDeck(enhancedCard);
		} else {
			pushDeck(card);
		}
	});
	setLocalStorage(keyContinueDeck, myDeck);
	// 手札すべてのカードをアップグレード
	const upgradeHand = deleteAllHand();
	upgradeHand.forEach((card) => {
		if('key' in card && card.key !== undefined){
			let enhancedCard = {};
			if(card.class === cardClass.gran){
				enhancedCard = deepCopyCard(granEnhancedCardList[card.key]);
			} else if(card.class === cardClass.djeeta){
				enhancedCard = deepCopyCard(djeetaEnhancedCardList[card.key]);
			} else if(card.class === cardClass.common){
				enhancedCard = deepCopyCard(getReadyUpgrade(card));
			}
			pushHand(enhancedCard);
		} else {
			pushHand(card);
		}
	});
	setLocalStorage(keyContinueHand, myHand);
	// 捨て札すべてのカードをアップグレード
	const upgradeTrash = deleteAllTrash();
	upgradeTrash.forEach((card) => {
		if('key' in card && card.key !== undefined){
			let enhancedCard = {};
			if(card.class === cardClass.gran){
				enhancedCard = deepCopyCard(granEnhancedCardList[card.key]);
			} else if(card.class === cardClass.djeeta){
				enhancedCard = deepCopyCard(djeetaEnhancedCardList[card.key]);
			} else if(card.class === cardClass.common){
				enhancedCard = deepCopyCard(getReadyUpgrade(card));
			}
			pushTrash(enhancedCard);
		} else {
			pushTrash(card);
		}
	});
	setLocalStorage(keyContinueTrash, myTrash);
	// 廃棄札すべてのカードをアップグレード
	const upgradeDiscard = deleteAllDiscard();
	upgradeDiscard.forEach((card) => {
		if('key' in card && card.key !== undefined){
			let enhancedCard = {};
			if(card.class === cardClass.gran){
				enhancedCard = deepCopyCard(granEnhancedCardList[card.key]);
			} else if(card.class === cardClass.djeeta){
				enhancedCard = deepCopyCard(djeetaEnhancedCardList[card.key]);
			} else if(card.class === cardClass.common){
				enhancedCard = deepCopyCard(getReadyUpgrade(card));
			}
			pushDiscard(enhancedCard);
		} else {
			pushDiscard(card);
		}
	});
	setLocalStorage(keyContinueDiscard, discard);
	endAction();
	return true;
}

/*************************************************************************************/
/* フェイズ跨ぎの効果関数
/*************************************************************************************/
/*******************************************************/
/* effectDefenseAndUpGrade：ブロックを得て強化する手札を選ぶ
/*******************************************************/
function effectDefenseAndUpGrade(amount){
	// {B}ブロックを得る。戦闘終了まで手札のカード1枚をアップグレードする。
	console.log('effectDefenseAndUpGrade');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	actionUpGradeCard();
	return true;
}

/*******************************************************/
/* effectDefenseAndAllUpGrade：ブロックを得て手札全体を強化する
/*******************************************************/
function effectDefenseAndAllUpGrade(amount){
	// {B}ブロックを得る。戦闘終了まで手札のカードすべてをアップグレードする。
	console.log('effectDefenseAndUpGrade');
	if('block' in amount){
		actionBlock(amount.block, cardPlay);
	}
	actionAllUpGradeCard();
	return true;
}

/*******************************************************/
/* effectDrawAndUnshiftDeck：カードを引いて山札の先頭に戻す手札を選ぶ
/*******************************************************/
function effectDrawAndUnshiftDeck(amount){
	// カードを{Dr}枚引く。手札のカードを山札の1番上に置く。廃棄。
	console.log('effectDeckTopPlay');
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	actionUnshiftDeck();
	return true;
}

/*******************************************************/
/* effectReproductionToHand：選んだカードの複製を手札に加える
/*******************************************************/
function effectReproductionToHand(amount){
	// 手札にある「アタック」か「パワー」を複製し、1枚手札に加える。
	console.log('effectReproductionToHand');
	actionReproductionToHand();

	return true;
}

/*******************************************************/
/* effectTwoReproductionToHand：選んだカードの複製を2枚手札に加える
/*******************************************************/
function effectTwoReproductionToHand(amount){
	// 手札にある「アタック」か「パワー」を複製し、2枚手札に加える。
	console.log('effectTwoReproductionToHand');
	actionTwoReproductionToHand();

	return true;
}

/*******************************************************/
/* effectDrawAndTrash：カードを引いて捨てる手札を選ぶ
/*******************************************************/
function effectDrawAndTrash(amount){
	// カードを3枚引く。カードを1枚捨てる。
	console.log('effectStorm');
	if('draw' in amount){
		const cards = drawCardFromDeck(amount.draw);
		cards.forEach((card) => {
			animateDrawDeck(card);
		});
	}
	actionTrashCard();
	return true;
}

/*******************************************************/
/* effectPutCardDeckTop：手札を山札の先頭に置く処理を開始する
/*******************************************************/
function effectPutCardDeckTop(amount){
	console.log('effectPutCardDeckTop');
	// 手札のカード1枚を山札の1番上に置く。プレイされるまでそのコストは0
	actionUnshiftDeckAndCostDown();

	return true;
}

/*******************************************************/
/* effectThreeTrashAndGetEnergy：手札を3枚捨ててエナジーを得る
/*******************************************************/
function effectThreeTrashAndGetEnergy(amount){
	// カードを3枚捨てる。{E}エナジーを得る。
	console.log('effectThreeTrashAndGetEnergy');
	if('energy' in amount){
		playerStatus.remainEnergy += amount.energy;
	}
	actionThreeTrashCard();
	return true;
}

/*******************************************************/
/* effectTwoTrashAndGetEnergy：手札を2枚捨ててエナジーを得る
/*******************************************************/
function effectTwoTrashAndGetEnergy(amount){
	// カードを2枚捨てる。{E}エナジーを得る。
	console.log('effectTwoTrashAndGetEnergy');
	if('energy' in amount){
		playerStatus.remainEnergy += amount.energy;
	}
	actionTwoTrashCard();
	return true;
}

/*******************************************************/
/* effectReproductionToNextTurn：次のターン用にカードを複製する
/*******************************************************/
function effectReproductionToNextTurn(amount){
	// 手札のカード1枚を選ぶ、次のターン、そのカードの複製を3枚手札に加える。
	console.log('effectReproductionToNextTurn');
	actionReproductionToNextTurn();
	return true;
}

/*******************************************************/
/* effectPutCardDeckBottom：山札の底に戻すカードを選ぶ
/*******************************************************/
function effectPutCardDeckBottom(amount){
	// 手札のカード1枚を山札の底に置く。プレイするまでそのコストは0。
	console.log('effectPutCardDeckBottom');
	actionPushDeckAndCostDown();
	return true;
}

/*******************************************************/
/* effectSelectCardDeckBottom：任意の枚数を山札の底に戻す
/*******************************************************/
function effectSelectCardDeckBottom(amount){
	// 手札のカードを好きな枚数山札の底に置く。プレイするまでそのコストは0。
	console.log('effectSelectCardDeckBottom');
	actionSelectPushDeckAndCostDown();
	return true;
}

/*******************************************************/
/* effectThreeDiscardCard：手札3枚の廃棄を処理する
/*******************************************************/
function effectThreeDiscardCard(amount){
	console.log('effectThreeDiscardCard');
	// 手札から3枚まで選び、廃棄する。廃棄。
	actionThreeDiscardCard();

	return true;
}

/*******************************************************/
/* effectFiveDiscardCard：手札5枚の廃棄を処理する
/*******************************************************/
function effectFiveDiscardCard(amount){
	console.log('effectFiveDiscardCard');
	// 手札から5枚まで選び、廃棄する。廃棄。
	actionFiveDiscardCard();

	return true;
}

/*******************************************************/
/* effectGetRandomCard：ランダムな専用カードの候補を提示する
/*******************************************************/
function effectGetRandomCard(amount){
	console.log('effectGetRandomCard');
	// 3枚のランダムなカードから1枚選び、手札に加える。
	// このターン、そのコストは0。
	actionGetRandomExclusiveCard();

	return true;
}

/*******************************************************/
/* effectGetRandomCommonCard：ランダムな共通カードの候補を提示する
/*******************************************************/
function effectGetRandomCommonCard(amount){
	console.log('effectGetRandomCommonCard');
	// 3枚のランダムな共通カードから1枚選び、手札に加える。
	actionGetRandomCommonCard();

	return true;
}

/*******************************************************/
/* effectAttackToHandInDeck：山札のアタックを手札に加える
/*******************************************************/
function effectAttackToHandInDeck(amount){
	console.log('effectAttackToHandInDeck');
	actionSearchAttackCard();
	return true;
}

/*******************************************************/
/* effectSkillToHandInDeck：山札のスキルを手札に加える
/*******************************************************/
function effectSkillToHandInDeck(amount){
	console.log('effectSkillToHandInDeck');
	actionSearchSkillCard();
	return true;
}

/*************************************************************************************/
/* 呪いのカード専用効果関数
/*************************************************************************************/
/*******************************************************/
/* effectPlayCurse：呪いを使用した際にHPを失う
/*******************************************************/
function effectPlayCurse(amount){
	battleDamageHP(1);
	endAction();
	return true;
}

/*****************************************************/
/* 発動条件用関数
/*****************************************************/
//使用不可
/*******************************************************/
/* conditionsNotAvailable：使用不可のカードについて常に偽を返す
/*******************************************************/
function conditionsNotAvailable(){
	return false;
}
//呪いは使用不可（アーティファクトで使用可）
/*******************************************************/
/* conditionsCurse：呪いをプレイできるアーティファクトの所持を確認する
/*******************************************************/
function conditionsCurse(){
	const playCurse = ownedArtifact('playCurse');
	if(playCurse){
		return true;
	}
	return false;
}
// 状態異常の使用可否は所持アーティファクトに従う
/*******************************************************/
/* conditionsAbnormal：状態異常をプレイできるアーティファクトの所持を確認する
/*******************************************************/
function conditionsAbnormal(){
	const playAbnormal = ownedArtifact('playAbnormal');
	if(playAbnormal){
		return true;
	}
	return false;
}

/*******************************************************/
/* conditionsStraight：手札にアタック以外のカードがないか調べる
/*******************************************************/
function conditionsStraight(){
	const noAttack = myHand.filter((card) => {
		return card.type !== type.attack;
	});
	console.log(`myHand noAttack: ${noAttack.length}`);
	return noAttack.length === 0 ? true : false;
}

/*******************************************************/
/* conditionsNoDeck：山札が空かどうかを判定する
/*******************************************************/
function conditionsNoDeck(){
	return myDeck.length === 0 ? true : false;
}

/*******************************************************/
/* conditionsNoAttack：手札にアタックがないか調べる
/*******************************************************/
function conditionsNoAttack(){
	const attack = myHand.filter((card) => {
		return card.type === type.attack;
	});
	console.log(`myHand Attack: ${attack.length}`);
	return attack.length === 0 ? true : false;
}

/*******************************************************/
/* conditionsAttackInDeck：山札にアタックがあるか調べる
/*******************************************************/
function conditionsAttackInDeck(){
	const attack = myDeck.filter((card) => {
		return card.type === type.attack;
	});
	console.log(`myDeck Attack: ${attack.length}`);
	return attack.length !== 0 ? true : false;
}

/*******************************************************/
/* conditionsSkillInDeck：山札にスキルがあるか調べる
/*******************************************************/
function conditionsSkillInDeck(){
	const skill = myDeck.filter((card) => {
		return card.type === type.skill;
	});
	console.log(`myDeck Skill: ${skill.length}`);
	return skill.length !== 0 ? true : false;
}

/*****************************************************/
/* コスト変動条件用関数
/*****************************************************/
/*******************************************************/
/* changeCostDownEveryDamage：HPを失った回数に応じてコストを下げる
/*******************************************************/
function changeCostDownEveryDamage(amount){
	if(amount.originCost > playerStatus.Count.HPDownCount){
		amount.cost = amount.originCost - playerStatus.Count.HPDownCount;
	} else {
		amount.cost = 0;
	}
}

/*******************************************************/
/* changeCostUpEveryDamage：HPを失った回数に応じてコストを上げる
/*******************************************************/
function changeCostUpEveryDamage(amount){
	amount.cost = amount.originCost + playerStatus.Count.HPDownCount;
}

/*******************************************************/
/* changeCostDownEveryTrash：このターンに手札を捨てた回数に応じてコストを下げる
/*******************************************************/
function changeCostDownEveryTrash(amount){
	if(amount.originCost > playerStatus.Count.trashCountPerTurn){
		amount.cost = amount.originCost - playerStatus.Count.trashCountPerTurn;
	} else {
		amount.cost = 0;
	}
}

/*****************************************************/
/* ドロー条件用関数
/*****************************************************/
/*******************************************************/
/* drawVoid：空虚を引いたときにエナジーを下限0まで減らす
/*******************************************************/
function drawVoid(){
	playerStatus.remainEnergy = Math.max(0, playerStatus.remainEnergy - 1);
	updateEnergyDom();
}

/*******************************************************/
/* drawReproduction：ドロー時にカードを複製する
/*******************************************************/
function drawReproduction(card){
	pushHand(card);
}

/*************************************************************************************/
/* カードアクション用システム関数
/*************************************************************************************/
/*******************************************************/
/* enemyRandomSelect：攻撃対象の敵をランダムに選ぶ
/*******************************************************/
function enemyRandomSelect(number){
	// 復活待機で全員が対象外の場合も抽選を終了する。
	console.log(currentEnemies[0]);
	const indices = [];
	for(let i = 0; i < number; i++){
		if(currentEnemies[i].currentStatus.remainHP > 0){
			indices.push(i);
		}
	}
	if(!indices.length){
		return -1;
	}
	const random = indices[Math.floor(Math.random() * indices.length)];
	console.log(`Random Hit: ${random}`);
	return random;
}

/*******************************************************/
/* calcDamage：攻撃倍率とステータスを反映したダメージを算出する
/*******************************************************/
function calcDamage(amount, targetEnemy){
	let totalAttack = amount.attack;
	let multiplier = 1;
	// 攻撃力減少（アタックのダメージを25%軽減）
	const weakness = playerStatus.statuses
		.find((status) => status.id === buffStatus.weak.id);
	if(weakness){
		multiplier -= 0.25;
	}
	// ダブルアタック（アタックのダメージが2倍になる）
	const doubleDamage = playerStatus.statuses
		.find((status) => status.id === buffStatus.doubleDamage.id);
	if(doubleDamage){
		multiplier += 1.0;
	}
	if(attackTwiceFlag){
		multiplier += 1.0;
		attackTwiceFlag = false;
	}
	if(Object.keys(targetEnemy).length !== 0){
		// 防御力アップ（被ダメ50%減少）
		const defenseUp = targetEnemy.currentStatus.status
			.find((status) => status.id === buffStatus.defenseUp.id);
		if(defenseUp){
			multiplier -= 0.5;
		}
		// 防御力ダウン（被ダメ50%上昇）
		const defenseDown = targetEnemy.currentStatus.status
			.find((status) => status.id === buffStatus.defenseDown.id);
		if(defenseDown){
			const powerfulDefenseDown = ownedArtifact('powerfulDefenseDown');
			if(powerfulDefenseDown){
				multiplier += 0.75;
			} else {
				multiplier += 0.5;
			}
		}
	}
	totalAttack = Math.floor(totalAttack * multiplier);

	// プレイヤーの状態異常の確認
	effectivePlayerStatuses(playerStatus).forEach((status) => {
		switch(status.id){
			case buffStatus.attackUp.id:// 攻撃力アップ（攻撃ダメージが+X。）
				let attackUpMultiplier = 1;
				if('magnification' in amount){
					attackUpMultiplier = amount.magnification;
				}
				totalAttack += status.amount * attackUpMultiplier;
				break;
			case buffStatus.attackDown.id:// 攻撃力ダウン（攻撃ダメージがｰX。）
				if(totalAttack > status.amount){
					totalAttack -= status.amount;
				} else {
					totalAttack = 0;
				}
				break;
			case buffStatus.hitRate.id://ナイフの追加ダメージ
				if('knifeFlag' in amount && amount.knifeFlag){
					totalAttack += status.amount;
				}
				break;
			default:
				break;
		}
	});
	if(Object.keys(targetEnemy).length !== 0){
		// エネミーの状態異常を確認
		targetEnemy.currentStatus.status.forEach((status) => {
			switch(status.id){
				case buffStatus.damageCut.id://ダメージカット
					if(totalAttack > 0){
						totalAttack = 1;
					}
					break;
				default:
					break;
			}
		});
	}
	const costZeroAttack = ownedArtifact('costZeroAttack');
	if(costZeroAttack){
		if('changedCost' in amount){
			if(amount.changedCost === 0){
				totalAttack += 4;
			}
		} else if('untilPlayCost' in amount){
			if(amount.untilPlayCost === 0){
				totalAttack += 4;
			}
		} else if('tmpCost' in amount){
			if(amount.tmpCost === 0){
				totalAttack += 4;
			}
		} else {
			if(amount.cost === 0){
				totalAttack += 4;
			}
		}

	}

	return totalAttack;
}

/*******************************************************/
/* calcAttackDamageToTarget：攻撃を処理し、ブロックされなかったダメージを返す
/*******************************************************/
function calcAttackDamageToTarget(attackDamage, target, attackCardFlag){
	// 全体攻撃や連撃では、討伐処理を待つHPゼロの敵にも追加効果を与えない。
	if(target.currentStatus.remainHP <= 0 || target.currentStatus.status.some(status => status.id === dead.id)){
		return 0;
	}
	let totalAttack = attackDamage;
	const firstAttackUp = playerStatus.statuses
		.find((status) => status.id === buffStatus.firstAttackUp.id);
	if(firstAttackUp && attackCardFlag){
		totalAttack += firstAttackUp.amount;
		firstAttackUp.amount = 0;
	}

	// スローはアタックにだけ適用し、トゲは命中ごとにブロック可能な反撃を行う。
	if(attackCardFlag){
		totalAttack = applySlowDamage(totalAttack, target);
		const counter = target.currentStatus.status.find(item => item.id === buffStatus.counter.id);
		if(counter && totalAttack > 0){
			takeBlockableDamage(counter.amount);
		}
	}
	// 飛行はカードのアタックだけをブロック計算前に半減する。
	if(attackCardFlag && target.currentStatus.status.some(item => item.id === buffStatus.flight.id)){
		totalAttack = Math.floor(totalAttack / 2);
	}
	const enemyBlock = target.currentStatus.block;
	if(enemyBlock > 0){
		if(enemyBlock > totalAttack){
			target.currentStatus.block -= totalAttack;
			totalAttack = 0;
		} else if(enemyBlock <= totalAttack){
			totalAttack -= enemyBlock;
			target.currentStatus.block = 0;
			const breakBlockWeak = myArtifacts.find((testArtifact) =>
				testArtifact.name === normalArtifact.breakBlockWeak.name);
			if(breakBlockWeak){
				actionStatusDebufToTarget(
					buffStatus[breakBlockWeak.amount.debuffType],
					breakBlockWeak.amount.debuff,
					target, true);
			}

		}
	}
	// 実ダメージを与えた場合
	if(totalAttack > 0){

		// 自分がアタックで与える、ブロックされなかった4以下のダメージを5ダメージに増加する。
		const damageBuff = myArtifacts.find((testArtifact) =>
			testArtifact.name === normalArtifact.damageBuff.name);
		if(damageBuff && attackCardFlag && totalAttack < 5){
			totalAttack = 5;
		}
		// HP吸収量にもダメージカット後の値を使う。
		if(target.currentStatus.status.some(item => item.id === buffStatus.damageCut.id)){
			totalAttack = Math.min(1, totalAttack);
		}
		// ダメージ発生
		// 無敵の残量を超えた分はHP吸収や命中時効果に含めない。
		const limit = target.currentStatus.status.find(item => item.id === buffStatus.invincible.id);
		if(limit){
			totalAttack = Math.min(totalAttack, limit.amount);
		}
		applyEnemyHPDamage(target, totalAttack);

		if(totalAttack > 0 && attackCardFlag && target.currentStatus.remainHP > 0){
			applyEnemyHitEffects(target);
		}
		const sleep = target.currentStatus.status
			.find((status) => status.id === buffStatus.sleep.id);
		if(sleep){
			sleep.amount = 0;
			actionStatusDebufToTarget(buffStatus.fainting, '', target);
			if('AwakeningFlag' in target.currentStatus.actionCount){
				target.currentStatus.actionCount.AwakeningFlag = true;
				const barrier = target.currentStatus.status
					.find((status) => status.id === buffStatus.barrier.id);
				if(barrier){
					barrier.amount = 0;
				}
			}
		}
		// リッチはブロックを超えたアタックのダメージにだけ毒を追加する。
		const lich = playerStatus.statuses
			.find((status) => status.id === buffStatus.lich.id);
		if(lich && attackCardFlag && totalAttack > 0){
			actionStatusDebufToTarget(buffStatus.poison, lich.amount, target);
		}
	}
	playerStatus.statuses = playerStatus.statuses.filter((status) => {
		return status.amount !== 0;
	});
	target.currentStatus.status = target.currentStatus.status.filter((status) => {
		return status.amount !== 0 || status.id === buffStatus.invincible.id;
	});

	// HP吸収には補正後のダメージを使い、全て防がれた場合は回復量を0にする。
	return totalAttack > 0 ? totalAttack : 0;
}

/*******************************************************/
/* actionAttack：与ダメージ関数
/*******************************************************/
function actionAttack(amount, attackCardFlag = true){
	faceSpireEnemy(currentTarget);
	const totalAttack = calcDamage(amount, currentTarget);
	// ブロック計算
	calcAttackDamageToTarget(totalAttack, currentTarget, attackCardFlag);
	// アニメーション
	animatePlayerAttack();
}

/*******************************************************/
/* actionAttackAndAbsorb：与ダメージ&吸収関数
/*******************************************************/
function actionAttackAndAbsorb(amount){
	faceSpireEnemy(currentTarget);
	const totalAttack = calcDamage(amount, currentTarget);
	// ブロック計算
	const actualDamage = calcAttackDamageToTarget(totalAttack, currentTarget, true);
	battleRecoveryHP(actualDamage);
	// アニメーション
	animatePlayerAttack();
}

/*******************************************************/
/* actionAllAttack：与ダメージ関数（全体ダメージ）
/*******************************************************/
function actionAllAttack(amount, attackCardFlag = true){
	currentEnemies.forEach((enemy) => {
		const totalAttack = calcDamage(amount, enemy);
		const actualDamage = calcAttackDamageToTarget(totalAttack, enemy, attackCardFlag);
	});
	// アニメーション
	animatePlayerAttack();
}

/*******************************************************/
/* actionAllAttackAndAbsorb：与ダメージ&吸収関数（全体ダメージ）
/*******************************************************/
function actionAllAttackAndAbsorb(amount, attackCardFlag = true){
	currentEnemies.forEach((enemy) => {
		const totalAttack = calcDamage(amount, enemy);
		const actualDamage = calcAttackDamageToTarget(totalAttack, enemy, attackCardFlag);
		battleRecoveryHP(actualDamage);
	});
	// アニメーション
	animatePlayerAttack();
}

/*******************************************************/
/* actionRandomAttack：与ダメージ関数（ランダムダメージ）
/*******************************************************/
function actionRandomAttack(amount, attackCardFlag = true){
	const enemy = currentEnemies[enemyRandomSelect(currentEnemies.length)];
	if(!enemy){
		return;
	}
	const totalAttack = calcDamage(amount, enemy);
	calcAttackDamageToTarget(totalAttack, enemy, attackCardFlag);
	// アニメーション
	animatePlayerAttack();
}

/*******************************************************/
/* actionAttackSimple：攻撃力などの補正を加えず対象にダメージを与える
/*******************************************************/
function actionAttackSimple(attackCount, attackCardFlag = true){
	const totalAttack = attackCount;
	// ブロック計算
	calcAttackDamageToTarget(totalAttack, currentTarget, attackCardFlag);
	// アニメーション
	animatePlayerAttack();
}

/*******************************************************/
/* actionRandomAttackSimple：補正を加えずランダムな敵にダメージを与える
/*******************************************************/
function actionRandomAttackSimple(attackCount, attackCardFlag = true){
	const enemy = currentEnemies[enemyRandomSelect(currentEnemies.length)];
	if(!enemy){
		return;
	}
	const totalAttack = attackCount;
	calcAttackDamageToTarget(totalAttack, enemy, attackCardFlag);
	// アニメーション
	animatePlayerAttack();
}

/*******************************************************/
/* actionAllAttackSimple：補正を加えず敵全体にダメージを与える
/*******************************************************/
function actionAllAttackSimple(attackCount, attackCardFlag = true){
	currentEnemies.forEach((enemy) => {
		// 選択中の敵に集中させず、各敵のブロックとHPに個別に反映する。
		calcAttackDamageToTarget(attackCount, enemy, attackCardFlag);
	});
	// アニメーション
	animatePlayerAttack();
}

/*******************************************************/
/* calcBlock：ブロック量にステータス補正を適用する
/*******************************************************/
function calcBlock(blockCount, is_card){
	let totalBlock = blockCount;
	// 回避率アップの効果
	const dexterity = playerStatus.statuses
		.find((status) => status.id === buffStatus.dexterity.id);
	if(dexterity){
		totalBlock += dexterity.amount;
	}
	// 回避率ダウンの効果
	const dexterityDown = playerStatus.statuses
		.find((status) => status.id === buffStatus.dexterityDown.id);
	if(dexterityDown){
		if(totalBlock > dexterityDown.amount){
			totalBlock -= dexterityDown.amount;
		} else {
			totalBlock = 0;
		}
	}
	let magnification = 1;
	// 脆弱化の効果
	const frail = playerStatus.statuses
		.find((status) => status.id === buffStatus.frail.id);
	if(frail){
		magnification -= 0.25;
	}

	totalBlock = Math.floor(totalBlock * magnification);

	const noBlock = playerStatus.statuses
		.find((status) => status.id === buffStatus.noBlock.id);
	if(noBlock && is_card){
		totalBlock = 0;
	}
	return totalBlock;
}

/*******************************************************/
/* actionBlock：ブロック関数
/*******************************************************/
function actionBlock(blockCount, is_card, animateFlag = true){
	playerStatus.block += calcBlock(blockCount, is_card);
	// 「創世の翼」の効果
	const bahamut = playerStatus.statuses
		.find((status) => status.id === buffStatus.bahamut.id);
	if(bahamut){
		actionRandomAttackSimple(bahamut.amount, false);
	}
	// アニメーション
	if(animateFlag){
		animatePlayerBlocked();
	}
}

/*******************************************************/
/* actionBlockSimple：ブロック関数(バフ無効)
/*******************************************************/
function actionBlockSimple(blockCount, animateFlag = true){
	playerStatus.block += blockCount;
	// 「創世の翼」の効果
	const bahamut = playerStatus.statuses
		.find((status) => status.id === buffStatus.bahamut.id);
	if(bahamut){
		actionRandomAttackSimple(bahamut.amount, false);
	}
	// アニメーション
	if(animateFlag){
		animatePlayerBlocked();
	}
}

/*******************************************************/
/* actionStatusBuf：バフを与える関数
/*******************************************************/
function actionStatusBuf(buf, amountCount){
	console.log(buf);
	console.log(amountCount);
	return actionStatusBufForAnimate(playerStatus, buf, amountCount, true);
}

/*******************************************************/
/* actionStatusBufForAnimate：対象のステータスを更新し、演出が必要な場合に表示する
/*******************************************************/
function actionStatusBufForAnimate(playerInfo, buf, amountCount, animateFlag = true){
	// 禁聖などの強化効果では弱体無効を消費しない。攻撃力ダウン等は弱体として扱う。
	const debuffFlag = buf.type !== statusType.buff;
	const mount = playerStatus.statuses
		.find((status) => status.id === buffStatus.mount.id);
	if(mount && debuffFlag){
		mount.amount--;
		playerStatus.statuses = playerStatus.statuses.filter((status) => {
			return status.amount > 0;
		});
		return;
	}

	let sameBufFlag = false;
	// 「爆弾」バフだけは例外
	if(buf.id !== buffStatus.bomb40.id &&
		buf.id !== buffStatus.bomb50.id
	){
		// すでに同じバフがかかってないか確認
		// 同じバフは累積する
		for(const status of playerInfo.statuses){
			if(status.id === buf.id){
				status.amount += amountCount;
				sameBufFlag = true;
			}
		}
	}
	const receivedBuf = {...buf};
	receivedBuf.amount = amountCount;
	if(!sameBufFlag){
		playerInfo.statuses.push(receivedBuf);
	}
	// アニメーション
	if(animateFlag){
		animatePlayerAbnormality(receivedBuf);
	}
	console.log(playerInfo.statuses);
}

/*******************************************************/
/* actionLoseHP：自傷
/*******************************************************/
function actionLoseHP(loseHP){
	battleDamageHP(loseHP, playerStatus);
	if(isDefeated){
		return;
	}
	// 「血の代償」の効果発動
	const compensation = playerStatus.statuses
		.find((status) => status.id === buffStatus.compensation.id);
	if(compensation){
		actionStatusBuf(buffStatus.attackUp, compensation.amount);
	}
}

/*******************************************************/
/* actionStatusDebufToTarget：状態異常を与える関数
/*******************************************************/
function actionStatusDebufToTarget(debuf, amountCount, target, animateFlag = true){
	if(target.currentStatus.actionCount.revive){
		return;
	}
	console.log(`${debuf.name}: ${amountCount}`);
	let totalAmount = amountCount;
	// 弱体無効がついていれば、無効になる
	const mount = target.currentStatus.status
		.find((status) => status.id === buffStatus.mount.id);
	if(mount && mount.amount > 0){
		mount.amount--;
		target.currentStatus.status = target.currentStatus.status.filter((status) => {
			return status.amount !== 0 || status.id === buffStatus.invincible.id;
		});
		return;
	}
	// 敵にデバフを与えると、{X}ダメージを与える。
	const extinction = target.currentStatus.status
		.find((status) => status.id === buffStatus.extinction.id);
	if(extinction){
		actionAttackSimple(extinction.amount, false);
	}
	// 毒の場合の追加効果
	if(debuf.id === buffStatus.poison.id){
		const additionalPoison = ownedArtifact('AdditionalPoison');
		if(additionalPoison){
			// 毒の付与数を1増やす
			totalAmount++;
		}
	}
	// 防御ダウンの場合の追加効果
	if(debuf.id === buffStatus.defenseDown.id){
		const defenseDownAndWeak = ownedArtifact('defenseDownAndWeak');
		if(defenseDownAndWeak){
			// 攻撃力減少を1付与する
			actionStatusDebufToTarget(buffStatus.weak, 1, target, animateFlag);
		}
	}
	// 名称変更後も同じデバフの残りターンを加算できるよう、IDで判定する。
	let sameDebufFlag = false;
	for(const status of target.currentStatus.status){
		if(status.id === debuf.id){
			status.amount += totalAmount;
			sameDebufFlag = true;
		}
	}
	const receivedDebuf = {...debuf};
	receivedDebuf.amount = totalAmount;
	if(!sameDebufFlag){
		target.currentStatus.status.push(receivedDebuf);
	}
	// アニメーション
	if(animateFlag){
		animateEnemyAbnormality(target, receivedDebuf);
	}
}

/*******************************************************/
/* actionStatusDebuf：状態異常を与える関数(単体デバフ)
/*******************************************************/
function actionStatusDebuf(debuf, amountCount){
	faceSpireEnemy(currentTarget);
	return actionStatusDebufToTarget(debuf, amountCount, currentTarget, true);
}

/*******************************************************/
/* actionStatusAllDebuff：状態異常を与える関数(全体デバフ)
/*******************************************************/
function actionStatusAllDebuff(debuf, amountCount){
	return actionStatusAllDebuffForAnimate(currentEnemies, debuf, amountCount, true);
}

/*******************************************************/
/* actionStatusAllDebuffForAnimate：演出の有無を指定して敵全体に弱体効果を適用する
/*******************************************************/
function actionStatusAllDebuffForAnimate(enemiesInfo, debuf, amountCount, animateFlag){
	enemiesInfo.forEach((enemy) => {
		actionStatusDebufToTarget(debuf, amountCount, enemy, animateFlag);
	});
}

/*******************************************************/
/* actionStatusRandomDebuf：状態異常を与える関数(ランダムデバフ)
/*******************************************************/
function actionStatusRandomDebuf(debuf, amountCount){
	console.log('actionStatusRandomDebuf');
	const enemy = currentEnemies[enemyRandomSelect(currentEnemies.length)];
	if(!enemy){
		return;
	}

	actionStatusDebufToTarget(debuf, amountCount, enemy, true);
}

/*******************************************************/
/* actionTrashCard：カードを捨てる関数
/*******************************************************/
function actionTrashCard(){
	startPhase(phase.trash);
}

/*******************************************************/
/* actionTwoTrashCard：手札を2枚捨てる選択に移る
/*******************************************************/
function actionTwoTrashCard(){
	startPhase(phase.twoTrash);
}

/*******************************************************/
/* actionThreeTrashCard：手札を3枚捨てる選択に移る
/*******************************************************/
function actionThreeTrashCard(){
	startPhase(phase.threeTrash);
}

/*******************************************************/
/* trashCard：選択した手札を捨て札に移す
/*******************************************************/
function trashCard(){
	console.log('trashCard');
	if(tmpArea.length === 0){
		return false;
	}
	closeHandDecideArea();
	const selectedCards = deleteAllTemporaryArea();
	setLocalStorage(keyContinueTemporary, tmpArea);
	// 戦術のドローで手札のIDが振り直される前に、選択したカードをすべて取り出す。
	const trashCards = [];
	selectedCards.forEach((selected) => {
		const index = findIndexHand('id', selected.id);
		if(index !== -1){
			trashCards.push(spliceHand(index));
		}
	});

	// 捨てた順に効果を発動し、途中で獲得した手札とエナジーもまとめて保存する。
	trashCards.forEach((card) => {
		trashCardProcess(card);
		animateHandToTrash(card);
	});
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	setLocalStorage(keyContinueHand, myHand);
	setLocalStorage(keyContinueTrash, myTrash);
	updateHandDom();
	$.when(cardTrashPromise).done(() => {
		updateTrashDom();
	});
	startPhase(phase.action);
	endAction();
}

/*******************************************************/
/* actionTrashRandomCard：手札をランダムに捨てる関数
/*******************************************************/
function actionTrashRandomCard(){
	const randomIndex = Math.floor(Math.random() * myHand.length);
	const card = spliceHand(randomIndex);
	if(card === undefined){
		return false;
	}
	trashCardProcess(card);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	animateHandToTrash(card);
	updateHandDom();
	$.when(cardTrashPromise).done(() => {
		updateTrashDom();
	});
}

/*******************************************************/
/* actionDiscardCard：カードを廃棄する関数
/*******************************************************/
function actionDiscardCard(){
	startPhase(phase.discard);
}

/*******************************************************/
/* actionThreeDiscardCard：手札の廃棄対象を3枚選ぶ
/*******************************************************/
function actionThreeDiscardCard(){
	startPhase(phase.threeDiscard);
}

/*******************************************************/
/* actionFiveDiscardCard：手札の廃棄対象を5枚選ぶ
/*******************************************************/
function actionFiveDiscardCard(){
	startPhase(phase.fiveDiscard);
}

/*******************************************************/
/* discardCard：選択した手札を廃棄する
/*******************************************************/
function discardCard(){
	console.log('discardCard');
	if(tmpArea.length === 0){
		return false;
	}
	closeHandDecideArea();
	const discardCards = deleteAllTemporaryArea();
	discardCards.forEach((discardCard) => {
		setLocalStorage(keyContinueTemporary, tmpArea);
		const index = findIndexHand('id', discardCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceHand(index);
		if(card === undefined){
			return false;
		}
		discardCardProcess(card);
		playerStatus.Count.discardCount++;
		setLocalStorage(keyContinuePlayerStatus, playerStatus);
		setLocalStorage(keyContinueHand, myHand);
		setLocalStorage(keyContinueTrash, discard);
		animateHandToDiscard(card);
	});

	updateHandDom();
	$.when(cardTrashPromise).done(() => {
		updateDiscardDom();
	});
	startPhase(phase.action);
	endAction();
}

/*******************************************************/
/* actionDiscardRandomCard：手札をランダムに廃棄する関数
/*******************************************************/
function actionDiscardRandomCard(){
	const randomIndex = Math.floor(Math.random() * myHand.length);
	const card = spliceHand(randomIndex);
	if(card === undefined){
		return false;
	}
	discardCardProcess(card);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	animateHandToDiscard(card);
	updateHandDom();
	$.when(cardDiscardPromise).done(() => {
		updateDiscardDom();
	});
}

/*******************************************************/
/* actionUnshiftDeck：手札をデッキの一番上に置く関数
/*******************************************************/
function actionUnshiftDeck(){
	startPhase(phase.unshiftDeck);
}

/*******************************************************/
/* actionUnshiftDeckAndCostDown：コストを下げて山札の先頭に戻すカードを選ぶ
/*******************************************************/
function actionUnshiftDeckAndCostDown(){
	startPhase(phase.unshiftDeckAndZero);
}

/*******************************************************/
/* unshiftDeckCard：選択した手札を山札の先頭に戻す
/*******************************************************/
function unshiftDeckCard(costZeroFlag = false){
	console.log('unshiftDeckCard');
	if(tmpArea.length === 0){
		return false;
	}
	$('.black-back-area').removeClass('active');
	$('.return-decide-area').removeClass('active');
	const removeCards = deleteAllTemporaryArea();
	removeCards.forEach((removeCard) => {
		setLocalStorage(keyContinueTemporary, tmpArea);
		const index = findIndexHand('id', removeCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceHand(index);
		if(card === undefined){
			return false;
		}
		if('tmpCost' in card.amount){
			delete card.amount.tmpCost;
		}
		if(costZeroFlag){
			card.amount.untilPlayCost = 0;
		}
		unshiftDeck(card);
		setLocalStorage(keyContinueDeck, myDeck);
		setLocalStorage(keyContinueTrash, myHand);
		animateHandToDeck(card);
	});
	updateHandDom();
	$.when(cardRemovePromise).done(() => {
		updateDeckDom();
	});
	startPhase(phase.action);
	endAction();
}

/*******************************************************/
/* actionPushDeckAndCostDown：手札をデッキの一番下に置く関数
/*******************************************************/
function actionPushDeckAndCostDown(){
	startPhase(phase.pushDeckAndZero);
}

/*******************************************************/
/* actionSelectPushDeckAndCostDown：コストを下げて山札の底に戻す手札を任意の枚数選ぶ
/*******************************************************/
function actionSelectPushDeckAndCostDown(){
	startPhase(phase.selectPushDeckAndZero);
}

/*******************************************************/
/* pushDeckCard：選択した手札を山札の底に戻す
/*******************************************************/
function pushDeckCard(costZeroFlag = false){
	console.log('pushDeckCard');
	if(tmpArea.length === 0){
		return false;
	}
	$('.black-back-area').removeClass('active');
	$('.return-decide-area').removeClass('active');
	const removeCards = deleteAllTemporaryArea();
	removeCards.forEach((removeCard) => {
		setLocalStorage(keyContinueTemporary, tmpArea);
		const index = findIndexHand('id', removeCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceHand(index);
		if(card === undefined){
			return false;
		}
		if('tmpCost' in card.amount){
			delete card.amount.tmpCost;
			delete card.amount.untilPlayCost;
		}
		if(costZeroFlag){
			card.amount.untilPlayCost = 0;
		}
		pushDeck(card);
		setLocalStorage(keyContinueDeck, myDeck);
		setLocalStorage(keyContinueTrash, myHand);
		animateHandToDeck(card);
	});
	updateHandDom();
	$.when(cardRemovePromise).done(() => {
		updateDeckDom();
	});
	startPhase(phase.action);
	endAction();
}

/*******************************************************/
/* actionUpGradeCard：手札をアップグレードする関数
/*******************************************************/
function actionUpGradeCard(){
	startPhase(phase.upGrade);
}

/*******************************************************/
/* actionAllUpGradeCard：手札全体を強化する
/*******************************************************/
function actionAllUpGradeCard(){
	myHand.forEach((hand) => {
		pushTemporaryArea(hand);
	});
	upGradeCard();
}

/*******************************************************/
/* upGradeCard：選択した手札を強化する
/*******************************************************/
function upGradeCard(){
	console.log('upGradeCard');
	if(tmpArea.length === 0){
		return false;
	}
	closeHandDecideArea();
	const upGradeCards = deleteAllTemporaryArea();
	const animateCards = [];
	setLocalStorage(keyContinueTemporary, tmpArea);
	upGradeCards.forEach((upGradeCard) => {
		const index = findIndexHand('id', upGradeCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceHand(index);
		if(card === undefined){
			return false;
		}
		console.log(card);
		if('key' in card && card.key !== undefined){
			if(card.class === cardClass.gran){
				pushHand(granEnhancedCardList[card.key]);
			} else if(card.class === cardClass.djeeta){
				pushHand(djeetaEnhancedCardList[card.key]);
			} else if(card.class === cardClass.common){
				pushHand(getReadyUpgrade(card));
			}
			animateCards.push(card);
		} else {
			pushHand(card);
		}
		setLocalStorage(keyContinueHand, myHand);
	});
	animatePlayerAddHand(animateCards);
	$.when(cardAddHandPromise).done(() => {
		updateHandDom();
	});
	startPhase(phase.action);
	endAction();
}

/*******************************************************/
/* actionReproductionToHand：手札1枚を複製する関数
/*******************************************************/
function actionReproductionToHand(){
	const attackCard = myHand.filter((card) => {
		return card.type === type.attack;
	});
	if(attackCard.length === 0){
		return true;
	}
	startPhase(phase.reproductionToHand);
	return true;
}

/*******************************************************/
/* actionTwoReproductionToHand：複製を2枚手札に加えるための選択に移る
/*******************************************************/
function actionTwoReproductionToHand(){
	const attackCard = myHand.filter((card) => {
		return card.type === type.attack;
	});
	if(attackCard.length === 0){
		return true;
	}
	startPhase(phase.twoReproductionToHand);
	return true;
}

/*******************************************************/
/* reproductionToHandCard：選んだカードの複製を手札に加える
/*******************************************************/
function reproductionToHandCard(count){
	console.log('reproductionToHandCard');
	if(tmpArea.length === 0){
		return false;
	}
	closeHandDecideArea();
	const reproductionCard = shiftTemporaryArea();
	const animateCards = [];
	if(reproductionCard !== undefined){
		setLocalStorage(keyContinueTemporary, tmpArea);
		const index = findIndexHand('id', reproductionCard.id);
		if(index === -1){
			return false;
		}
		const card = myHand[index];
		if(card === undefined){
			return false;
		}
		for(let i = 0; i < count; i++){
			pushHand(card);
			animateCards.push(card);
		}
		setLocalStorage(keyContinueHand, myHand);
	}
	animatePlayerAddHand(animateCards);
	$.when(cardAddHandPromise).done(() => {
		updateHandDom();
	});
	deleteAllTemporaryArea();
	startPhase(phase.action);
	endAction();
}

/*******************************************************/
/* actionReproductionToNextTurn：手札1枚を次のターンに複製する関数
/*******************************************************/
function actionReproductionToNextTurn(){
	startPhase(phase.reproductionToNextTurn);
	return true;
}

/*******************************************************/
/* reproductionToNextTurnCard：次のターンに受け取る複製を登録する
/*******************************************************/
function reproductionToNextTurnCard(count){
	console.log('mirrorCard');
	if(tmpArea.length === 0){
		return false;
	}
	closeHandDecideArea();
	const mirrorCard = shiftTemporaryArea();
	if(mirrorCard !== undefined){
		setLocalStorage(keyContinueTemporary, tmpArea);
		const index = findIndexHand('id', mirrorCard.id);
		if(index === -1){
			return false;
		}
		const card = myHand[index];
		if(card === undefined){
			return false;
		}
		for(let i = 0; i < count; i++){
			holdCard.push(card);
		}
		setLocalStorage(keyContinueHold, holdCard);
	}
	actionStatusBuf(buffStatus.reproduction, count);
	updatePlayerAreaDom(playerStatus);
	setLocalStorage(keyContinuePlayerStatus, playerStatus);
	startPhase(phase.action);
	endAction();
}

/*******************************************************/
/* repairCard：カードを保留する関数
/*******************************************************/
function repairCard(){
	console.log('repairCard');

	closeHandDecideArea();
	const mirrorCards = deleteAllTemporaryArea();
	setLocalStorage(keyContinueTemporary, tmpArea);
	mirrorCards.forEach((mirrorCard) => {
		const index = findIndexHand('id', mirrorCard.id);
		if(index === -1){
			return false;
		}
		// 再利用で選んだエセリアルは手札に残し、ターン終了時の廃棄処理に渡す。
		// 次ターン用に登録済みの複製は保留札に残す。
		if(myHand[index].amount.ethereal){
			return;
		}
		holdCard.push(spliceHand(index));
	});
	setLocalStorage(keyContinueHold, holdCard);
	startPhase(phase.enemy);
}

/*******************************************************/
/* actionDeckTopPlay：デッキトップのカードをプレイする関数
/*******************************************************/
function actionDeckTopPlay(){
	if(isTimeWarpPending()){
		return;
	}
	if(myDeck.length <= 0){
		// 捨て札をデッキに再構築する
		reconfigureDeck();
	}
	// デッキからカードを引く
	const card = shiftDeck();
	if(card !== undefined){
		// そのカードを廃棄する。
		card.amount.tmpDiscard = true;
		playEffectCard(card, false);
		animatePlayDeckCard([card]);
	} else {
		console.log('shiftDeck undefined');
	}
	// デッキと手札をローカルストレージに記憶
	setLocalStorage(keyContinueDeck, myDeck);
	setLocalStorage(keyContinueStack, stackCards);
}

/*******************************************************/
/* actionRestoreCard：捨て札1枚をデッキの一番上に戻す関数
/*******************************************************/
function actionRestoreCard(){
	startPhase(phase.restore);
}

/*******************************************************/
/* restoreCard：選択した捨て札を山札に戻す
/*******************************************************/
function restoreCard(){
	console.log('restoreCard');
	if(tmpArea.length === 0){
		return false;
	}
	const restoreCard = shiftTemporaryArea();
	if(restoreCard !== undefined){
		setLocalStorage(keyContinueTemporary, tmpArea);

		const index = findIndexTrash('id', restoreCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceTrash(index);
		if(card === undefined){
			return false;
		}
		unshiftDeck(card);
		setLocalStorage(keyContinueDeck, myDeck);
		setLocalStorage(keyContinueTrash, myTrash);
		$('.black-back-area').removeClass('active');
		$('.return-decide-area').removeClass('active');

		animateTrashToDeck(card);
		$.when(cardRestorePromise).done(() => {
			updateHandDom();
			updateTrashDom();
			updateDeckDom();
		});
		startPhase(phase.action);
	}
	endAction();
}

/*******************************************************/
/* actionReuseCard：廃棄札1枚を手札に戻す関数
/*******************************************************/
function actionReuseCard(){
	startPhase(phase.reuseToHand);
}

/*******************************************************/
/* reuseCard：選択した廃棄札を手札に戻す
/*******************************************************/
function reuseCard(){
	console.log('reuseCard');
	if(tmpArea.length === 0){
		return false;
	}
	$('.black-back-area').removeClass('active');
	$('.return-decide-area').removeClass('active');
	const reuseCard = shiftTemporaryArea();
	if(reuseCard !== undefined){
		setLocalStorage(keyContinueTemporary, tmpArea);

		const index = findIndexDiscard('id', reuseCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceDiscard(index);
		if(card === undefined){
			return false;
		}
		pushHand(card);
		setLocalStorage(keyContinueHand, myHand);
		setLocalStorage(keyContinueDiscard, discard);
		animatePlayerAddHand([card]);
		$.when(cardAddHandPromise).done(() => {
			updateHandDom();
		});

		updateDiscardDom();
		startPhase(phase.action);
	}
	endAction();
}

/*******************************************************/
/* actionSearchAttackCard：山札からカードをサーチする関数
/*******************************************************/
function actionSearchAttackCard(){
	startPhase(phase.searchAttackToHand);
}

/*******************************************************/
/* actionSearchSkillCard：山札からスキルを選ぶ
/*******************************************************/
function actionSearchSkillCard(){
	startPhase(phase.searchSkillToHand);
}

/*******************************************************/
/* searchCard：山札から選択したカードを手札に加える
/*******************************************************/
function searchCard(){
	console.log('searchCard');
	if(tmpArea.length === 0){
		return false;
	}
	$('.black-back-area').removeClass('active');
	$('.return-decide-area').removeClass('active');
	const searchCard = shiftTemporaryArea();
	if(searchCard !== undefined){
		setLocalStorage(keyContinueTemporary, tmpArea);

		const index = findIndexDeck('id', searchCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceDeck(index);
		if(card === undefined){
			return false;
		}
		pushHand(card);
		setLocalStorage(keyContinueHand, myHand);
		setLocalStorage(keyContinueDeck, myDeck);
		// 手札への追加でIDが振り直される。演出中のクリックも正しいカードを参照できるよう先に描画する。
		updateHandDom();
		updateDeckDom();
		animatePlayerAddHand([card]);
		// アクションフェイズの開始時に残りの効果を処理する。
		startPhase(phase.action);
	}
}

/*******************************************************/
/* actionSearchRandomAttackCard：山札からランダムなカードをサーチする関数
/*******************************************************/
function actionSearchRandomAttackCard(count){
	const filteringDeck = deepCopyCardList(myDeck)
		.filter((card) => card.type === type.attack);
	const cards = shuffleArray(filteringDeck).splice(0, count);
	if(cards === undefined){
		return false;
	}
	const displayCards = [];
	cards.forEach((searchCard) => {
		const index = findIndexDeck('id', searchCard.id);
		if(index === -1){
			return false;
		}
		const card = spliceDeck(index);
		if(card === undefined){
			return false;
		}
		pushHand(card);
		displayCards.push(card);
	});
	setLocalStorage(keyContinueHand, myHand);
	setLocalStorage(keyContinueDeck, myDeck);
	animatePlayerAddHand(displayCards);
	$.when(cardAddHandPromise).done(() => {
		updateHandDom();
	});
	updateDeckDom();

}

/*******************************************************/
/* actionGetRandomExclusiveCard：3枚のランダムなカードから1枚選び、手札に加える。このターン、そのコストは0。廃棄。
/*******************************************************/
function actionGetRandomExclusiveCard(){
	startPhase(phase.choiceExclusiveCards);
}

/*******************************************************/
/* actionGetRandomCommonCard：共通カードの候補を抽選して選択を開始する
/*******************************************************/
function actionGetRandomCommonCard(){
	startPhase(phase.choiceCommonCards);
}

/*******************************************************/
/* GetChoiceCard：選択したカードを手札に加える
/*******************************************************/
function GetChoiceCard(choiceCard){
	$('.black-back-area').removeClass('active');
	$('.choice-decide-area').removeClass('active');
	pushHand(choiceCard);
	setLocalStorage(keyContinueHand, myHand);
	removeLocalStorage(keyContinueChoice);
	animatePlayerAddHand([choiceCard]);
	$.when(cardAddHandPromise).done(() => {
		updateHandDom();
	});
	startPhase(phase.action);
}

/*******************************************************/
/* GetChoiceCardAndCostDown：選択したカードのコストを下げて手札に加える
/*******************************************************/
function GetChoiceCardAndCostDown(choiceCard){
	$('.black-back-area').removeClass('active');
	$('.choice-decide-area').removeClass('active');
	choiceCard.amount.tmpCost = 0;
	pushHand(choiceCard);
	setLocalStorage(keyContinueHand, myHand);
	removeLocalStorage(keyContinueChoice);
	animatePlayerAddHand([choiceCard]);
	$.when(cardAddHandPromise).done(() => {
		updateHandDom();
	});
	startPhase(phase.action);
}
