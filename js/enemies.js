// 敵の定義、編成、行動決定と戦闘処理

/*****************************************************************************/
/* エネミー情報
/*****************************************************************************/
const enemyList = {
	Test: {
		name: 'ういなす',
		size: 'small',
		minHP: 10,
		maxHP: 15,
		image: 'images/enemy/small/uinasu_wind.png',
		actionAlgorithm: 'actionTEST',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	AcidS: createSlimeEnemy('bronze', 'S', 8, 12),
	SpikeS: createSlimeEnemy('silver', 'S', 10, 14),
	AcidM: createSlimeEnemy('bronze', 'M', 28, 32),
	SpikeM: createSlimeEnemy('silver', 'M', 28, 32),
	AcidL: createSlimeEnemy('bronze', 'L', 65, 69),
	SpikeL: createSlimeEnemy('silver', 'L', 64, 70),
	Minotaur: {
		name: 'ミノタウロス',
		size: 'middle',
		minHP: 48,
		maxHP: 55,
		image: 'images/enemy/middle/Minotaur.png',
		actionAlgorithm: 'actionMinotaur',
		actionFirst: '',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	Crusher: {
		name: 'ランページシェル',
		size: 'small',
		minHP: 40,
		maxHP: 44,
		image: 'images/enemy/small/Crab_Crusher.png',
		actionAlgorithm: 'actionCrusher',
		actionFirst: '',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	Skewerfish: {
		name: 'ミートミキサー',
		size: 'small',
		minHP: 10,
		maxHP: 17,
		image: 'images/enemy/small/fish_Skewerfish.png',
		actionAlgorithm: 'actionSkewerfish',
		actionFirst: '',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	Rivacuda: {
		name: 'ウラザナ',
		size: 'small',
		minHP: 10,
		maxHP: 17,
		image: 'images/enemy/small/fish_Rivacuda.png',
		actionAlgorithm: 'actionRivacuda',
		actionFirst: '',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	Skeleton: {
		name: 'スケルトン',
		size: 'small',
		minHP: 46,
		maxHP: 50,
		image: 'images/enemy/small/Skeleton_Skeleton.png',
		actionAlgorithm: 'actionSkeleton',
		actionFirst: '',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	Purgatorian: {
		name: '辺獄の亡者',
		size: 'small',
		minHP: 46,
		maxHP: 50,
		image: 'images/enemy/small/Skeleton_Purgatorian.png',
		actionAlgorithm: 'actionPurgatorian',
		actionFirst: '',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {
				onceAttackFlag: false,
			},
			divId: ''
		}
	},
	Sleepyhead: {
		name: 'スリーピィ',
		size: 'small',
		minHP: 22,
		maxHP: 28,
		image: 'images/enemy/small/Sleepyhead.png',
		actionAlgorithm: 'actionSleepyhead',
		actionFirst: 'buffPollen',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	QueenBee: {
		name: 'クイーンビー',
		size: 'middle',
		minHP: 82,
		maxHP: 86,
		image: 'images/enemy/tall/QueenBee.png',
		actionAlgorithm: 'actionQueenBee',
		actionFirst: '',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	Ikelos: {
		name: 'イケロス',
		size: 'middle',
		minHP: 109,
		maxHP: 111,
		image: 'images/enemy/middle/Ikelos.png',
		actionAlgorithm: 'actionIkelos',
		actionFirst: 'buffBarrier',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {
				attackCount: 0,
				AwakeningFlag: false,
			},
			divId: ''
		}
	},
	Despair: {
		name: '絶望',
		size: 'small',
		minHP: 36,
		maxHP: 42,
		image: 'images/enemy/small/Despair.png',
		actionAlgorithm: 'actionDespair',
		actionFirst: 'buffMount',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	Grief: {
		name: '悲哀',
		size: 'small',
		minHP: 36,
		maxHP: 42,
		image: 'images/enemy/small/Grief.png',
		actionAlgorithm: 'actionGrief',
		actionFirst: 'buffMount',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
	Branwen: {
		name: 'ブランウェン',
		size: 'tall',
		minHP: 20,
		maxHP: 20,
		image: 'images/enemy/tall/Branwen.png',
		actionAlgorithm: 'actionBranwen',
		actionFirst: 'buffFirstBranwen',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {},
			divId: ''
		}
	},
};
const bossEnemyList = {
	GoldSlime: {
		name: 'ゴールドスライム',
		size: 'boss',
		minHP: 140,
		maxHP: 140,
		image: 'images/enemy/gifs/kinggold.gif',
		actionAlgorithm: 'actionTowerSlime',
		actionFirst: '',
		currentStatus: {
			remainHP: 140,
			maxHP: 140,
			block: 0,
			status: [{...buffStatus.slimeSplit, amount: 70}],
			nextAction: {},
			actionCount: {color: 'gold', step: 0},
			divId: 'enemy0',
		},
	},
	Dogu: {
		name: 'ドグー',
		size: 'boss',
		minHP: 240,
		maxHP: 240,
		image: 'images/enemy/boss/Dogu.png',
		actionAlgorithm: 'actionDogu',
		actionFirst: 'setupDogu',
		currentStatus: {
			remainHP: 240,
			maxHP: 240,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {step: 0, threshold: 30},
			divId: 'enemy0',
		},
	},
	Diablo: {
		name: 'ディアボロス',
		size: 'boss',
		minHP: 250,
		maxHP: 250,
		image: 'images/enemy/boss/Diablo.png',
		actionAlgorithm: 'actionDiablo',
		actionFirst: '',
		currentStatus: {
			remainHP: 250,
			maxHP: 250,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {step: 0, inferno: false},
			divId: 'enemy0',
		},
	},
};
const testEnemies = [
	{weight: 100, enemiesFunc(){
		return [enemyList.Test, enemyList.Test, enemyList.Test, enemyList.Test, enemyList.Test];
	}},
];
const easyEnemiesPool = [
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
const strongEnemiesPool = [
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
const eliteEnemiesPool = [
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

const goldSlimeActions = [
	{name: '粘液散布', type: enemyActionType.debuff, mucus: 3, image: 'images/enemy/omen/Weakness2.png', detail: '粘液を3枚捨て札に加える。'},
	{name: '溜め', type: enemyActionType.none, image: 'images/enemy/omen/Power2.png', detail: '次のターンに強打を放つ。'},
	{name: '強打', type: enemyActionType.attack, damage: 35, image: 'images/enemy/omen/Attack.png'},
];

/*******************************************************/
/* 絶望と悲哀の行動候補
/*******************************************************/
const emotionsActions = [
	{weight: 0,
		omen: {
			name: '攻撃',
			func: 'enemyAttack',
			type: enemyActionType.attack,
			damage: 9,
			image: 'images/enemy/omen/Attack.png'
		}
	},
	{weight: 0,
		omen: {
			name: 'めまい',
			func: 'enemyCardDebuf',
			type: enemyActionType.debuff,
			damage: 0,
			abnormal: 2,
			abnormalType: 'Dizziness',
			image: 'images/enemy/omen/Weakness1.png'
		}
	},
];

/*****************************************************************************/
/* エネミー編成生成関数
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
/* createSlimeEnemy：通常戦と分裂後に共通のスライムを種類・サイズ別に定義する
/*******************************************************/
function createSlimeEnemy(color, rank, minHP, maxHP){
	const species = color === 'bronze' ? 'アシッド' : 'スパイク';
	const sizes = {S: 'small', M: 'middle', L: 'tall'};
	return {
		name: `${species}スライム${rank}`,
		size: sizes[rank],
		minHP,
		maxHP,
		image: `images/enemy/gifs/king${color}.gif`,
		actionAlgorithm: 'actionTowerSlime',
		actionFirst: rank === 'L' ? 'setupLargeSlime' : '',
		currentStatus: {
			remainHP: 0,
			maxHP: 0,
			block: 0,
			status: [],
			nextAction: {},
			actionCount: {color, rank},
			divId: '',
		},
	};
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
/* エネミーアクション関数
/*****************************************************************************/
/*******************************************************/
/* enemyAttack：敵の単発攻撃を処理する
/*******************************************************/
function enemyAttack(enemyInfo, playerInfo, animationFlag){
	// アタック〇点ダメージ
	enemyActionAttack(
		enemyInfo,
		playerInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.damage,
	);
}

/*******************************************************/
/* enemyTimesAttack：敵の連続攻撃を処理する
/*******************************************************/
function enemyTimesAttack(enemyInfo, playerInfo, animationFlag){
	// アタック〇点ダメージを〇回
	for(let i = 0; i < enemyInfo.currentStatus.nextAction.count; i++){
		enemyActionAttack(
			enemyInfo,
			playerInfo,
			animationFlag,
			enemyInfo.currentStatus.nextAction.damage,
		);
	}
}

/*******************************************************/
/* enemyAttackAndBlock：敵の攻撃とブロック獲得を処理する
/*******************************************************/
function enemyAttackAndBlock(enemyInfo, playerInfo, animationFlag){
	// アタック+ブロック
	enemyActionAttack(
		enemyInfo,
		playerInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.damage,
	);
	enemyActionBlock(
		enemyInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.block,
	);
}

/*******************************************************/
/* enemyAttackAndBuff：敵の攻撃と強化を処理する
/*******************************************************/
function enemyAttackAndBuff(enemyInfo, playerInfo, animationFlag){
	// デバフ+アタック
	enemyActionAttack(
		enemyInfo,
		playerInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.damage,
	);
	enemyActionStatusBuf(
		enemyInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.buffType],
		enemyInfo.currentStatus.nextAction.buff,
	);
}

/*******************************************************/
/* enemyAttackAndDebuf：敵の攻撃とプレイヤーへの弱体化を処理する
/*******************************************************/
function enemyAttackAndDebuf(enemyInfo, playerInfo, animationFlag){
	// デバフ+アタック
	enemyActionAttack(
		enemyInfo,
		playerInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.damage,
	);
	enemyActionStatusDebuff(
		enemyInfo,
		playerInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.debuffType],
		enemyInfo.currentStatus.nextAction.debuff,
	);
}

/*******************************************************/
/* enemyBlock：敵がブロックを得る
/*******************************************************/
function enemyBlock(enemyInfo, playerInfo, animationFlag){
	// ブロック
	enemyActionBlock(
		enemyInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.block,
	);
}

/*******************************************************/
/* enemyBlockAndBuff：敵のブロック獲得と強化を処理する
/*******************************************************/
function enemyBlockAndBuff(enemyInfo, playerInfo, animationFlag){
	// バフ+ブロック
	enemyActionBlock(
		enemyInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.block,
	);
	enemyActionStatusBuf(
		enemyInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.buffType],
		enemyInfo.currentStatus.nextAction.buff,
	);
}

/*******************************************************/
/* enemyBlockAndDebuf：敵のブロック獲得とプレイヤーへの弱体化を処理する
/*******************************************************/
function enemyBlockAndDebuf(enemyInfo, playerInfo, animationFlag){
	// デバフ+ブロック
	enemyActionBlock(
		enemyInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.block,
	);
	enemyActionStatusDebuff(
		enemyInfo,
		playerInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.debuffType],
		enemyInfo.currentStatus.nextAction.debuff,
	);
}

/*******************************************************/
/* enemyBuff：敵に強化効果を付与する
/*******************************************************/
function enemyBuff(enemyInfo, playerInfo, animationFlag){
	// バフ
	enemyActionStatusBuf(
		enemyInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.buffType],
		enemyInfo.currentStatus.nextAction.buff,
	);
}

/*******************************************************/
/* enemyDoubleBuff：敵に2種類の強化効果を付与する
/*******************************************************/
function enemyDoubleBuff(enemyInfo, playerInfo, animationFlag){
	// バフ
	enemyActionStatusBuf(
		enemyInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.buffType1],
		enemyInfo.currentStatus.nextAction.buff1,
	);
	enemyActionStatusBuf(
		enemyInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.buffType2],
		enemyInfo.currentStatus.nextAction.buff2,
	);
}

/*******************************************************/
/* enemyDebuf：プレイヤーに弱体効果を付与する
/*******************************************************/
function enemyDebuf(enemyInfo, playerInfo, animationFlag){
	// デバフ
	enemyActionStatusDebuff(
		enemyInfo,
		playerInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.debuffType],
		enemyInfo.currentStatus.nextAction.debuff,
	);
}

/*******************************************************/
/* enemyDoubleDebuf：プレイヤーに2種類の弱体効果を付与する
/*******************************************************/
function enemyDoubleDebuf(enemyInfo, playerInfo, animationFlag){
	// デバフ
	enemyActionStatusDebuff(
		enemyInfo,
		playerInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.debuffType1],
		enemyInfo.currentStatus.nextAction.debuff1,
	);
	enemyActionStatusDebuff(
		enemyInfo,
		playerInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.debuffType2],
		enemyInfo.currentStatus.nextAction.debuff2,
	);
}

/*******************************************************/
/* enemyBuffAndDebuf：敵の強化とプレイヤーへの弱体化を処理する
/*******************************************************/
function enemyBuffAndDebuf(enemyInfo, playerInfo, animationFlag){
	// バフ+デバフ
	enemyActionStatusBuf(
		enemyInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.buffType],
		enemyInfo.currentStatus.nextAction.buff,
	);
	enemyActionStatusDebuff(
		enemyInfo,
		playerInfo,
		animationFlag,
		buffStatus[enemyInfo.currentStatus.nextAction.debuffType],
		enemyInfo.currentStatus.nextAction.debuff,
	);
}

/*******************************************************/
/* enemyCardDebuf：敵の行動で状態異常カードを追加する
/*******************************************************/
function enemyCardDebuf(enemyInfo, playerInfo, animationFlag){
	// 粘液1枚を捨て札に加える
	const cards = [];
	for(let i = 0; i < enemyInfo.currentStatus.nextAction.abnormal; i++){
		cards.push(abnormalCardList[enemyInfo.currentStatus.nextAction.abnormalType]);
	}
	enemyActionAbnormal(animationFlag, cards);
}

/*******************************************************/
/* enemyAttackAndCardDebuf：敵の攻撃と状態異常カードの追加を処理する
/*******************************************************/
function enemyAttackAndCardDebuf(enemyInfo, playerInfo, animationFlag){
	// 8ダメージ+粘液1枚を捨て札に加える
	enemyActionAttack(
		enemyInfo,
		playerInfo,
		animationFlag,
		enemyInfo.currentStatus.nextAction.damage
	);
	const cards = [];
	for(let i = 0; i < enemyInfo.currentStatus.nextAction.abnormal; i++){
		cards.push(abnormalCardList[enemyInfo.currentStatus.nextAction.abnormalType]);
	}
	enemyActionAbnormal(animationFlag, cards);
}

/*****************************************************************************/
/* エネミーアクション
/*****************************************************************************/
/*******************************************************/
/* actionTowerSlime：分裂を優先し、親は固定順、子は色と大きさで予兆を決める
/*******************************************************/
function actionTowerSlime(status){
	const split = status.status.find(item => item.id === buffStatus.slimeSplit.id);
	if(split && status.remainHP <= split.amount){
		return {
			name: '分裂', func: 'executeSlimeSplit', type: enemyActionType.none,
			image: 'images/enemy/omen/Power1.png',
			detail: '残りHPと同じHPの2体に分裂する。分裂前に倒すと阻止できる。',
		};
	}

	const state = status.actionCount;
	if(state.color === 'gold'){
		return {...goldSlimeActions[state.step], func: 'executeGoldSlime'};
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
		return {
			name: '体当たり', func: 'enemyAttack', type: enemyActionType.attack,
			damage: bronze ? 3 : 5, image: 'images/enemy/omen/Attack.png',
		};
	}

	const roll = Math.random();
	// MとLは両種とも粘液攻撃が30%。アシッドのみ通常攻撃を40%で行う。
	if(roll < 0.3){
		const mucus = large ? 2 : 1;
		return {
			name: '粘液弾', func: 'executeSlimeShot', type: enemyActionType.debuffAndAttack,
			damage: bronze ? (large ? 11 : 7) : (large ? 16 : 8), mucus,
			image: 'images/enemy/omen/Break.png', detail: `粘液を${mucus}枚捨て札に加える。`,
		};
	}
	if(bronze && roll < 0.7){
		return {
			name: '体当たり', func: 'enemyAttack', type: enemyActionType.attack,
			damage: large ? 16 : 10, image: 'images/enemy/omen/Attack.png',
		};
	}
	return createSlimeDebuff(bronze ? 'weak' : 'frail', large ? 2 : 1);
}

/*******************************************************/
/* createSlimeDebuff：種類に対応する弱体効果と有効ターンを予兆に表示する
/*******************************************************/
function createSlimeDebuff(debuffType, turns){
	return {
		name: '舐める', func: 'executeSlimeDebuff', type: enemyActionType.debuff,
		debuffType, debuff: turns, image: 'images/enemy/omen/Weakness1.png',
		detail: `${buffStatus[debuffType].name}を${turns}ターン付与する。`,
	};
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
	const doguActions = [
		{name: '蓄力', type: enemyActionType.block, block: 9, image: 'images/enemy/omen/Defense1.png', detail: '9ブロックを得る。'},
		{name: '巨腕粉砕', type: enemyActionType.attack, damage: 32, image: 'images/enemy/omen/Attack.png'},
		{name: '封印の咆哮', type: enemyActionType.debuff, image: 'images/enemy/omen/Weakness2.png', detail: '恐怖と防御力ダウンを2ターン付与する。'},
		{name: '回転掃打', type: enemyActionType.attack, damage: 5, count: 4, image: 'images/enemy/omen/Attack.png'},
		{name: '反撃装甲', type: enemyActionType.buff, image: 'images/enemy/omen/Power1.png', detail: 'アタックを1枚使うたびに3ダメージを返す装甲を展開する。'},
		{name: '迎撃', type: enemyActionType.attack, damage: 9, image: 'images/enemy/omen/Attack.png'},
		{name: '双拳解放', type: enemyActionType.attack, damage: 8, count: 2, image: 'images/enemy/omen/Attack.png', detail: '攻撃後に反撃装甲を解除する。'},
	];
	return {...doguActions[status.actionCount.step], func: 'executeDogu'};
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
		for(let i = 0; i < (action.count ?? 1) && player.remainHP > 0 && status.remainHP > 0; i++){
			enemyActionAttack(enemy, player, animate, action.damage);
		}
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
	const diabloActions = {
		wait: {name: '魔力収束', type: enemyActionType.none, image: 'images/enemy/omen/Power2.png', detail: 'このターンは何もしない。'},
		burst: {name: '六獄の呪弾', type: enemyActionType.attack, count: 6, image: 'images/enemy/omen/Attack.png'},
		burn: {name: '灼熱弾', type: enemyActionType.debuffAndAttack, damage: 6, image: 'images/enemy/omen/Break.png'},
		double: {name: '双爪', type: enemyActionType.attack, damage: 5, count: 2, image: 'images/enemy/omen/Attack.png'},
		power: {name: '魔炎の障壁', type: enemyActionType.blockAndBuff, block: 12, buff: 2, buffType: 'attackUp', image: 'images/enemy/omen/Defense2.png', detail: '攻撃力を2上げ、12ブロックを得る。'},
		inferno: {name: '獄炎解放', type: enemyActionType.debuffAndAttack, damage: 2, count: 6, image: 'images/enemy/omen/Break.png', detail: '火傷をすべて強化し、火傷＋を3枚捨て札に加える。'},
	};
	const diabloCycle = ['burn', 'double', 'burn', 'power', 'double', 'burn', 'inferno'];
	const state = status.actionCount;
	const key = state.step === 0 ? 'wait' : state.step === 1 ? 'burst' : diabloCycle[state.step - 2];
	const action = {...diabloActions[key], key, func: 'executeDiablo'};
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
		for(let i = 0; i < (action.count ?? 1) && player.remainHP > 0 && status.remainHP > 0; i++){
			enemyActionAttack(enemy, player, animate, action.damage);
		}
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
function actionTEST(statuses){
	const actions = [
		{
			weight: 30,
			omen: {
				name: 'Test1',
				func: 'enemyAttackAndDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 6,
				debuff: 2,
				debuffType: 'poison',
				image: 'images/enemy/omen/poison.png'
			}
		},
		{
			weight: 30,
			omen: {
				name: 'Test2',
				func: 'enemyDebuf',
				type: enemyActionType.debuff,
				damage: 0,
				debuff: 2,
				debuffType: 'defenseDown',
				image: 'images/enemy/omen/Weakness2.png'
			}
		},
		{
			weight: 30,
			omen: {
				name: 'Test3',
				func: 'enemyBuff',
				type: enemyActionType.buff,
				damage: 0,
				buff: 2,
				buffType: 'attackUp',
				image: 'images/enemy/omen/Power1.png'
			}
		},
		{
			weight: 30,
			omen: {
				name: 'Test3',
				func: 'enemyAttackAndCardDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 8,
				abnormal: 2,
				abnormalType: 'Mucus',
				image: 'images/enemy/omen/poison.png'
			}
		},
	];
	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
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
function actionBronze(statuses){
	console.log('actionBronze');
	const actions = [
		{weight: 0,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 6,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 0,
			omen: {
				name: '舐める',
				func: 'enemyDebuf',
				type: enemyActionType.debuff,
				damage: 0,
				debuff: 2,
				debuffType: 'weak',
				image: 'images/enemy/omen/Weakness1.png'
			}
		},
	];
	if(0 === currentTurn % 2){
		return actions[0].omen;
	} else {
		// 1ターン目に必ず使用する。
		return actions[1].omen;
	}
}

/*******************************************************/
/* actionBronzeBattle：スライム(バトル)の次の行動を決定する
/*******************************************************/
function actionBronzeBattle(statuses){
	console.log('actionBronzeBattle');
	const actions = [
		{weight: 0,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 5,
				image: 'images/enemy/omen/Attack.png'
			}
		},
	];
	return actions[0].omen;
}

/*******************************************************/
/* actionSilver：シルバースライムの次の行動を決定する
/*******************************************************/
function actionSilver(statuses){
	console.log('actionSilver');
	const actions = [
		{weight: 40,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 10,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 30,
			omen: {
				name: '腐食性の粘液',
				func: 'enemyAttackAndCardDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 7,
				abnormal: 1,
				abnormalType: 'Mucus',
				image: 'images/enemy/omen/poison.png'
			}
		},
		{weight: 30,
			omen: {
				name: '舐める',
				func: 'enemyDebuf',
				type: enemyActionType.debuff,
				damage: 0,
				debuff: 2,
				debuffType: 'weak',
				image: 'images/enemy/omen/Weakness1.png'
			}
		},
	];
	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
}

/*******************************************************/
/* actionSilverBattle：シルバースライム(バトル)の次の行動を決定する
/*******************************************************/
function actionSilverBattle(statuses){
	console.log('actionSilverBattle');
	const actions = [
		{weight: 30,
			omen: {
				name: '腐食性の粘液',
				func: 'enemyAttackAndCardDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 8,
				abnormal: 1,
				abnormalType: 'Mucus',
				image: 'images/enemy/omen/poison.png'
			}
		},
		{weight: 70,
			omen: {
				name: '舐める',
				func: 'enemyDebuf',
				type: enemyActionType.debuff,
				damage: 0,
				debuff: 2,
				debuffType: 'frail',
				image: 'images/enemy/omen/Weakness1.png'
			}
		},
	];
	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
}

/*******************************************************/
/* actionMinotaur：ミノタウロスの次の行動を決定する
/*******************************************************/
function actionMinotaur(statuses){
	console.log('actionMinotaur');
	const actions = [
		{weight: 0,
			omen: {
				name: '激怒',
				func: 'enemyBuff',
				type: enemyActionType.buff,
				damage: 0,
				buff: 3,
				buffType: 'rage',
				image: 'images/enemy/omen/Power2.png'
			}
		},
		{weight: 40,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 3,
				image: 'images/enemy/omen/Attack.png'
			}
		},
	];
	if(currentTurn === 1){ // 1ターン目に必ず使用する。
		return actions[0].omen;
	} else {
		return actions[1].omen;
	}
}

/*******************************************************/
/* actionCrusher：ランページシェルの次の行動を決定する
/*******************************************************/
function actionCrusher(statuses){
	console.log('actionCrusher');
	const actions = [
		{weight: 25,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 11,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 30,
			omen: {
				name: '攻撃+防御',
				func: 'enemyAttackAndBlock',
				type: enemyActionType.blockAndAttack,
				damage: 7,
				block: 5,
				image: 'images/enemy/omen/PowerAttack.png'
			}
		},
		{weight: 45,
			omen: {
				name: '興奮',
				func: 'enemyBlockAndBuff',
				type: enemyActionType.blockAndBuff,
				damage: 0,
				block: 6,
				buff: 3,
				buffType: 'attackUp',
				image: 'images/enemy/omen/Defense1.png'
			}
		},
	];
	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
}

/*******************************************************/
/* actionSkewerfish：ミートミキサーの次の行動を決定する
/*******************************************************/
function actionSkewerfish(statuses){
	console.log('actionSkewerfish');
	const actions = [
		{weight: 75,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 6,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 25,
			omen: {
				name: '威嚇',
				func: 'enemyDebuf',
				type: enemyActionType.debuff,
				damage: 0,
				debuff: 2,
				debuffType: 'weak',
				image: 'images/enemy/omen/Weakness1.png'
			}
		},
	];
	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
}

/*******************************************************/
/* actionRivacuda：ウラザナの次の行動を決定する
/*******************************************************/
function actionRivacuda(statuses){
	console.log('actionRivacuda');
	const actions = [
		{weight: 75,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 6,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 25,
			omen: {
				name: '成長',
				func: 'enemyBuff',
				type: enemyActionType.buff,
				damage: 0,
				buff: 3,
				buffType: 'attackUp',
				image: 'images/enemy/omen/Power1.png'
			}
		},
	];
	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
}

/*******************************************************/
/* actionSkeleton：スケルトンの次の行動を決定する
/*******************************************************/
function actionSkeleton(statuses){
	console.log('actionSkeleton');
	const actions = [
		{weight: 60,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 12,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 40,
			omen: {
				name: '畏怖',
				func: 'enemyAttackAndDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 7,
				debuff: 2,
				debuffType: 'weak',
				image: 'images/enemy/omen/Break.png'
			}
		},
	];
	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
}

/*******************************************************/
/* actionPurgatorian：辺獄の亡者の次の行動を決定する
/*******************************************************/
function actionPurgatorian(statuses){
	console.log('actionPurgatorian');
	console.log(statuses);
	const actions = [
		{weight: 45,
			omen: {name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 13,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 55,
			omen: {
				name: '畏怖',
				func: 'enemyAttackAndDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 8,
				debuff: 2,
				debuffType: 'defenseDown',
				image: 'images/enemy/omen/Break.png'
			}
		},
		{weight: 25,
			omen: {
				name: '凍結',
				func: 'enemyAttackAndDebuf',
				type: enemyActionType.debuff,
				damage: 0,
				debuff: 2,
				debuffType: 'frozen',
				image: 'images/enemy/omen/Break.png'
			}
		},
	];
	const selectActions = [];
	selectActions.push(actions[0]);
	selectActions.push(actions[1]);
	if(!statuses.actionCount.onceAttackFlag && currentTurn !== 1){
		selectActions.push(actions[2]);
	}
	console.log(statuses.actionCount);
	const totalWeight = selectActions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	console.log(random);
	for(const action of selectActions){
		if(random < action.weight){
			if(action.omen.name === actions[2].omen.name){
				statuses.actionCount.onceAttackFlag = true;
			}
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
}

/*******************************************************/
/* actionSleepyhead：スリーピィの次の行動を決定する
/*******************************************************/
function actionSleepyhead(statuses){
	console.log('actionSleepyhead');
	const actions = [
		{weight: 60,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 6,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 40,
			omen: {
				name: '成長',
				func: 'enemyBuff',
				type: enemyActionType.buff,
				damage: 0,
				buff: 3,
				buffType: 'attackUp',
				image: 'images/enemy/omen/Power1.png'
			}
		},
	];

	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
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
function actionQueenBee(statuses){
	console.log('actionQueenBee');
	const actions = [
		{weight: 0,
			omen: {
				name: '戦略',
				func: 'enemyBuff',
				type: enemyActionType.buff,
				damage: 0,
				buff: 3,
				buffType: 'strategy',
				image: 'images/enemy/omen/Power1.png'
			}
		},
		{weight: 67,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 6,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 33,
			omen: {
				name: '毒針',
				func: 'enemyAttackAndDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 6,
				debuff: 3,
				debuffType: 'defenseDown',
				image: 'images/enemy/omen/Break.png'
			}
		},
	];
	if(currentTurn === 1){
		return actions[0].omen;
	}
	const totalWeight = actions.reduce((sum, item) => sum + item.weight, 0);
	let random = Math.floor(Math.random() * totalWeight);
	for(const action of actions){
		if(random < action.weight){
			return action.omen;
		}
		random -= action.weight;
	}
	return false;
}

/*******************************************************/
/* actionIkelos：イケロスの次の行動を決定する
/*******************************************************/
function actionIkelos(statuses){
	console.log('actionIkelos');
	const actions = [
		{weight: 0,
			omen: {
				name: '睡眠中',
				func: '',
				type: enemyActionType.none,
				damage: 0,
				image: 'images/enemy/omen/Power2.png'
			}
		},
		{weight: 67,
			omen: {
				name: '攻撃',
				func: 'enemyAttack',
				type: enemyActionType.attack,
				damage: 18,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 33,
			omen: {
				name: '戦略',
				func: 'enemyAttackAndDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 0,
				debuff: 1,
				debuffType: 'attackDown',
				debuff: 1,
				debuffType: 'dexterityDown',
				image: 'images/enemy/omen/Break.png'
			}
		},
	];
	console.log(statuses);
	const sleep = statuses.status
		.find((status) => status.id === buffStatus.sleep.id);
	if(sleep){
		return actions[0].omen;
	}
	if(statuses.actionCount.attackCount >= 2){
		statuses.actionCount.attackCount = 0;
		return actions[2].omen;
	} else {
		statuses.actionCount.attackCount++;
		return actions[1].omen;
	}
	return false;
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
function actionDespair(statuses){
	console.log('actionDespair');

	if(0 === currentTurn % 2){
		return emotionsActions[0].omen;
	} else {
		// 1ターン目に必ず使用する。
		return emotionsActions[1].omen;
	}
	return false;
}

/*******************************************************/
/* actionGrief：悲哀の次の行動を決定する
/*******************************************************/
function actionGrief(statuses){
	console.log('actionGrief');

	if(0 === currentTurn % 2){
		return emotionsActions[1].omen;
	} else {
		// 1ターン目に必ず使用する。
		return emotionsActions[0].omen;
	}
	return false;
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
function actionBranwen(statuses){
	console.log('actionBranwen');
	const actions = [
		{weight: 0,
			omen: {
				name: '防御',
				func: 'enemyBlock',
				type: enemyActionType.block,
				damage: 0,
				block: 25,
				image: 'images/enemy/omen/Defense1.png'
			}
		},
		{weight: 0,
			omen: {
				name: '攻撃+戦略',
				func: 'enemyAttackAndDebuf',
				type: enemyActionType.debuffAndAttack,
				damage: 10,
				debuff: 5,
				debuffType: 'frail',
				image: 'images/enemy/omen/Break.png'
			}
		},
		{weight: 0,
			omen: {
				name: '攻撃',
				func: 'enemyTimesAttack',
				type: enemyActionType.attack,
				damage: 10,
				count: 2,
				image: 'images/enemy/omen/Attack.png'
			}
		},
		{weight: 0,
			omen: {
				name: '攻撃+防御',
				func: 'enemyAttackAndBlock',
				type: enemyActionType.blockAndAttack,
				damage: 10,
				block: 15,
				image: 'images/enemy/omen/Break.png'
			}
		},
	];
	if(currentTurn === 1){
		return actions[0].omen;
	}
	if(currentTurn === 2){
		return actions[1].omen;
	}
	if(0 === currentTurn % 2){
		// 偶数ターン
		return emotionsActions[3].omen;
	} else {
		// 奇数ターン
		return emotionsActions[2].omen;
	}
	return false;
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
/* カードアクション用システム関数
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
	const defenseUp = playerStatus.statuses
		.find((status) => status.id === buffStatus.defenseUp.id);
	if(defenseUp){
		magnification -= 0.5;
	}
	// 防御力アップ（被ダメ50%減少）
	const defenseDown = playerStatus.statuses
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
